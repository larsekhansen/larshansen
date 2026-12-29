import { lit } from "@larshansen/pixelkit/backdrop";
import { INK, WHITE } from "@larshansen/pixelkit/palette";
import { mix, view } from "@larshansen/pixelkit/paint";
import { custom, drawProp } from "./ground";
import { Shelf } from "./shelf";

// The far view's landmarks (order 43, "the far view"): what a person who knows Oslo looks for from a place, drawn in its far
// layers as a silhouette of its own, by the methods of orders 24 to 28: three or four tones of its material, lit on its left
// and its top (the light comes from the top left), shaded on its right, painted once and copied (ADR 0036). The layer's
// haze washes it toward the level's air with the rest of the layer, so it stays behind the play; its windows are noted as
// it is painted and about half of them come on after dusk, the same ones every night (ADR 0054), as the map's skylines'
// do. Each level paints its own in its own file; this is only the brush. In `feel`'s file, as the props kit is.

/** A window of a far piece: x from its left, rows `from` to `to` counted up from its foot (1 is the row on the ground). */
interface Pane {
  x: number;
  w: number;
  from: number;
  to: number;
}

/** A far piece: its pixels, kept, and its windows, of which those marked come on after dusk. */
export interface Far {
  key: string;
  w: number;
  h: number;
  paint(b: Brush): void;
  /** Its pixels as they were painted for its windows, until its piece has taken them. */
  a: Pixels | null;
  panes: (Pane & { on: boolean })[];
}

type Pixels = (string | null)[];
/** What a far piece is painted with: x from its left, `up` counted from its foot (1 is the row on the ground). */
export interface Brush {
  dot(x: number, up: number, c: string): void;
  /** Columns x to x + w - 1, rows `from` to `to`. */
  fill(x: number, w: number, from: number, to: number, c: string): void;
  /** A block of a material: its face, its left column and top row lit, its right column shaded. */
  block(x: number, w: number, from: number, to: number, c: string): void;
  /** A window: its glass, noted so that it can come on after dusk. */
  pane(x: number, w: number, from: number, to: number, c: string): void;
}

/** A tone lit toward white or shaded toward the game's dark: the ramps every far piece is drawn in. */
export const lighter = (c: string, k = 0.2) => mix(c, WHITE, k);
export const darker = (c: string, k = 0.2) => mix(c, INK, k);

const FARS = new Shelf<string, Far>();

/** A far piece `w` x `h`, painted once by `paint` and kept by `key`. */
export function farPiece(key: string, w: number, h: number, paint: (b: Brush) => void): Far {
  let f = FARS.get(key);
  if (!f) FARS.set(key, (f = { key, w, h, paint, a: null, panes: [] })), (f.a = painted(f));
  return f;
}
/** Its pixels, and its windows noted. */
function painted(f: Far): Pixels {
  const { key, w, h } = f;
  const a: Pixels = new Array(w * h).fill(null);
  const panes: Far["panes"] = (f.panes = []);
  const dot = (x: number, up: number, c: string) => {
    const y = h - up;
    if (x >= 0 && x < w && y >= 0 && y < h) a[y * w + x] = c;
  };
  const fill = (x: number, ww: number, from: number, to: number, c: string) => {
    for (let k = 0; k < ww; k++) for (let u = from; u <= to; u++) dot(x + k, u, c);
  };
  f.paint({
    dot,
    fill,
    block(x, ww, from, to, c) {
      fill(x, ww, from, to, c);
      fill(x, 1, from, to, lighter(c));
      if (ww > 2) fill(x + ww - 1, 1, from, to, darker(c, 0.16));
      fill(x, ww - 1, to, to, lighter(c, 0.3));
    },
    pane(x, ww, from, to, c) {
      fill(x, ww, from, to, c);
      // About half of them, the same ones every night.
      panes.push({ x, w: ww, from, to, on: ((x * 7 + from * 13 + key.length) % 5) < 3 });
    }
  });
  return a;
}
/** What its piece asks for its pixels: painted anew if the piece was let go and he is here again. */
function cells(f: Far) {
  let a: Pixels | null = null;
  return (x: number, y: number) => {
    if (!a) (a = f.a ?? painted(f)), (f.a = null);
    return a[y * f.w + x];
  };
}

/**
 * A far piece in a far layer: its left at the layer's x, its foot on world y `foot`; one copy, its windows lit after dusk. `above`: a
 * world y under which no window is lit (order 86: a piece sinking behind the mid-ground's bank, clipped there, keeps its lit windows above it).
 */
export function drawFar(f: Far, x: number, foot: number, above = Infinity) {
  x = Math.round(x);
  if (x + f.w < 0 || x > view.w) return;
  drawProp(custom(`far ${f.key}`, f.w, f.h, cells(f)), x + view.camX, Math.round(foot) - f.h, f.w);
  for (const p of f.panes) if (p.on && Math.round(foot) - p.from + 1 <= above) lit(x + p.x, Math.round(foot) - p.to, p.w, p.to - p.from + 1);
}
