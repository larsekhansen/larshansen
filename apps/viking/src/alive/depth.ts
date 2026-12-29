import { ctx, layerOrigin, mix, view } from "@larshansen/pixelkit/paint";
import { frame, stamp } from "./frames";
import { pixel, room } from "./pixels";
import { Shelf, letGo } from "./shelf";
import { PALETTE } from "@larshansen/pixelkit/palette";
import { sped } from "./speeds";

// Depth (order 23, section 3). What Open Surge's sea does, within the rule that what never changes is drawn once and
// copied (ADR 0036): a band of water or snow running from the horizon to the lane, cut into thin strips, each a little
// faster than the one above it and (water) drifting a little faster, so the band reads as a plane running away from
// him. Each strip is drawn once into a kept texture and copied each frame: a few copies a strip, no rectangles.
//
// And `at`, for a piece of a far layer drawn at a speed of its own on that layer's canvas: so a level's layers can be
// split (the near trees from the far ones, a row of houses from the skyline) into more speeds than its three canvases.

/** A receding plane: where it runs on its layer's canvas, how fast its strips go, and what it is made of. */
export interface Plane {
  /** The factor of the canvas it is drawn on (0.12, 0.2 or 0.4). */
  layer: number;
  /** Its top (the horizon) and its foot, in world pixels as its layer draws them. */
  top: number;
  bottom: number;
  /** The factor of its top strip and of its foot's (a share of the camera's speed). */
  from: number;
  to: number;
  /** Its tones from the far strip to the near one; its glints (foam, a sparkle on snow); how fast its near strip drifts (pixels a step; 0 for snow). */
  tones: readonly string[];
  glint: string;
  drift: number;
  /** A strip's height at the top and at the foot (pixels): nearer strips are taller, as the swell is. 3 and 3 unless given. */
  strip?: number;
  near?: number;
  /**
   * A band the far layers have lifted on an upright screen (order 45: `climbed` upright), hundreds of pixels tall: its strips grow by
   * half each toward him, as a plane's do, so it is a dozen strips where the even ones were two hundred (each strip is three copies),
   * and one texture serves every height (the band's height changes as he climbs).
   */
  tall?: boolean;
}

/** The width a strip's texture repeats over. */
const PERIOD = 192;
interface Texture {
  /** The strips across the view and a period more (order 90, #248): each strip of a plane is one copy, not one for each period across. */
  across: HTMLCanvasElement;
  rows: number[];
  heights: number[];
}
/**
 * The textures kept, oldest first. A band whose foot is not lifted is as tall as the view shows of it, so each row the camera rises is
 * a texture of its own: `KEPT` of them, and then the oldest one's canvas is painted over (order 125: they were all kept, 127 megapixels
 * of them by the end of Rådhuset seen wide).
 */
const textures = new Shelf<string, Texture>((t) => letGo(t.across));
const KEPT = 24;

/** How tall a lifted band's texture is: deeper than any level's view goes under its horizon. */
const TALL = 1024;
/** A lifted band's strips (`Plane.tall`): from the top strip's height, each half again as tall, to `TALL`. */
function tallStrips(p: Plane): number[] {
  const out: number[] = [];
  let h = p.strip ?? 3;
  for (let y = 0; y < TALL; ) {
    const s = Math.min(TALL - y, Math.round(h));
    out.push(s);
    y += s;
    h *= 1.5;
  }
  return out;
}

/** A plane's strips: their heights, top to foot, filling it. */
function strips(p: Plane): number[] {
  if (p.tall) {
    const out: number[] = [];
    let y = 0;
    for (const h of tallStrips(p)) {
      if (y >= p.bottom - p.top) break;
      out.push(Math.min(h, p.bottom - p.top - y));
      y += h;
    }
    return out;
  }
  const a = p.strip ?? 3;
  const b = p.near ?? a;
  const total = p.bottom - p.top;
  const out: number[] = [];
  for (let y = 0; y < total; ) {
    const h = Math.max(1, Math.min(total - y, Math.round(a + (b - a) * (y / total))));
    out.push(h);
    y += h;
  }
  return out;
}

/** One period of a texture as its pixels, and the canvas it is written on: the same for all, painted over. */
let period: { g: CanvasRenderingContext2D; data: ImageData; px: Uint32Array } | null = null;
const blend = (a: number, b: number, t: number) => {
  const c = (i: number) => Math.round(((a >> i) & 255) + (((b >> i) & 255) - ((a >> i) & 255)) * t) << i;
  return (0xff000000 | c(0) | c(8) | c(16)) >>> 0;
};

/** A plane's texture: each strip its tone, with glints that grow longer and more frequent toward the near strip. Written once. */
function texture(p: Plane, w: number): Texture {
  const heights = p.tall ? tallStrips(p) : strips(p);
  const id = `${p.tones.join()}${p.glint}${heights.join()}`;
  const need = (Math.ceil(w / PERIOD) + 1) * PERIOD;
  let t = textures.get(id);
  if (t && t.across.width >= need) return t;
  const n = heights.length;
  const tall = Math.floor(p.tall ? TALL : p.bottom - p.top);
  if (!period || period.data.height < tall) {
    const c = document.createElement("canvas");
    c.width = PERIOD;
    c.height = Math.max(tall, 512);
    const g = c.getContext("2d")!;
    const data = g.createImageData(PERIOD, c.height);
    period = { g, data, px: new Uint32Array(data.data.buffer) };
  }
  const { g, data, px } = period;
  const tones = p.tones.map(pixel);
  const glint = pixel(p.glint);
  const rows: number[] = [];
  let y0 = 0;
  for (let k = 0; k < n; k++) {
    const s = heights[k];
    rows.push(y0);
    const f = n > 1 ? k / (n - 1) : 1;
    const i = f * (tones.length - 1);
    // The last strip may be cut between two rows, where his height puts the plane's foot: that one is painted, below, as the canvas blends it.
    if (s % 1) break;
    const tone = blend(tones[Math.floor(i)], tones[Math.min(tones.length - 1, Math.floor(i) + 1)], i - Math.floor(i));
    px.fill(tone, y0 * PERIOD, (y0 + s) * PERIOD);
    // Glints: more and longer nearer him, each at its own place (a fixed hash, so the same every visit).
    const count = 3 + Math.round(f * 6);
    const len = 1 + Math.round(f * 3);
    for (let j = 0; j < count; j++) {
      const x = (j * 97 + k * 61 + ((k * 13) % 7)) % PERIOD;
      const row = (y0 + ((j + k) % s)) * PERIOD;
      px.fill(glint, row + x, row + Math.min(PERIOD, x + len));
    }
    // A strip's lower edge a touch lighter: the swell's crest seen from above.
    if (s > 1) px.fill(blend(tone, glint, 0.12), (y0 + s - 1) * PERIOD, (y0 + s) * PERIOD);
    y0 += s;
  }
  g.putImageData(data, 0, 0, 0, 0, PERIOD, tall);
  const s = heights[n - 1];
  if (s % 1) {
    const tone = p.tones[p.tones.length - 1];
    const box = (x: number, y: number, w: number, h: number, c: string) => ((g.fillStyle = c), g.fillRect(x, y, w, h));
    const top = rows[n - 1];
    box(0, top, PERIOD, s, tone);
    for (let j = 0; j < 9; j++) box((j * 97 + (n - 1) * 61 + (((n - 1) * 13) % 7)) % PERIOD, top + ((j + n - 1) % s), 4, 1, p.glint);
    if (s > 1) box(0, top + s - 1, PERIOD, 1, mix(tone, p.glint, 0.12));
  }
  // The oldest kept is let go, its canvas painted over where it is as large.
  let across: HTMLCanvasElement | null = null;
  if (textures.size >= KEPT) {
    const old = textures.keys().next().value!;
    const was = textures.get(old)!;
    textures.delete(old);
    if (was.across.width >= need) across = was.across;
  }
  across ??= document.createElement("canvas");
  if (across.width < need) across.width = need;
  // Just as tall as the texture: a plane drawn between two rows is smoothed with the row past its last, and there must be none.
  if (across.height !== tall) across.height = tall;
  const to = across.getContext("2d")!;
  for (let x = 0; x < across.width; x += PERIOD) to.drawImage(g.canvas, 0, 0, PERIOD, tall, x, 0, PERIOD, tall);
  t = { across, rows, heights };
  textures.set(id, t);
  return t;
}

/**
 * Draws a receding plane on the canvas being drawn (its layer's pass, so the haze and the night's tint go over it as
 * over the rest of the layer). `t`: the level's clock, for the drift (none with reduced motion).
 */
export function plane(p: Plane, t: number) {
  // One plane, one speed in the speeds test (order 103), whatever its strips' range.
  if (!sped(`plane ${p.layer} ${p.from}-${p.to}`)) return;
  // Where there is no page (the tests, which read what each level paints), its strips as plain bands of their tones.
  if (typeof document === "undefined" || !room(ctx(), 1, 1)) {
    const hs = strips(p);
    let y = p.top;
    hs.forEach((h, k) => {
      const f = hs.length > 1 ? k / (hs.length - 1) : 1;
      const i = f * (p.tones.length - 1);
      ctx().fillStyle = mix(p.tones[Math.floor(i)], p.tones[Math.min(p.tones.length - 1, Math.floor(i) + 1)], i - Math.floor(i));
      ctx().fillRect(0, y - view.camY, view.w, h);
      y += h;
    });
    return;
  }
  const tex = texture(p, view.w);
  const { across } = tex;
  const n = tex.heights.length;
  const total = p.bottom - p.top;
  const g = ctx();
  const o = layerOrigin(p.layer);
  const frac = o - Math.floor(o);
  const tt = view.reduced ? 0 : t;
  for (let k = 0; k < n; k++) {
    const share = n > 1 ? k / (n - 1) : 1;
    const f = p.from + (p.to - p.from) * share;
    // Where the strip's texture starts on this canvas: its own speed, less the canvas's own nudge, and its drift.
    const x0 = Math.round(-layerOrigin(f) + frac + tt * p.drift * (0.35 + 0.65 * share));
    const start = (((x0 % PERIOD) + PERIOD) % PERIOD) - PERIOD;
    const y = p.top + tex.rows[k] - view.camY;
    // A lifted band (`tall`) is the first strips of its texture, the last cut at the band's foot.
    if (tex.rows[k] >= total) break;
    const s = Math.min(tex.heights[k], total - tex.rows[k]);
    // As many whole periods as reach across the view from `start`, in one copy (each period its own copy before order 90).
    const w = Math.ceil((view.w - start) / PERIOD) * PERIOD;
    g.drawImage(across, 0, tex.rows[k], w, s, start, y, w, s);
  }
}

/**
 * Where world x goes on a far layer's canvas (factor `layer`) for a piece drawn at its own factor `f` (order 23): within
 * half a pixel of where a canvas of its own would put it, so a layer's pieces can go at more speeds than its canvas.
 */
export function spedX(wx: number, f: number, layer: number): number {
  // Held back in the speeds test while another speed is drawn (order 103): far off the screen.
  if (!sped(f)) return -1e6;
  const o = layerOrigin(layer);
  const fo = view.reduced ? 1 : f;
  return Math.round(wx * fo - layerOrigin(f) + (o - Math.floor(o)));
}

/** The fjord's band where nothing lifts it: from the far shore's water line to `deep` (`drawFjord`, `render/backdrop.ts`). */
const FJORD_BAND = 26;

/**
 * The fjord's water as a plane (`drawFjord`'s, on the middle canvas): from the far shore's water line, at the layer's
 * own speed, to well past it nearer the quay; and a sailing boat far out on it, going its own way at its own pace.
 */
export function fjord(t: number, top: number, bottom: number) {
  // Lifted on an upright screen (order 45: the far layers rise with him there as on a wide one), the band runs hundreds of pixels down.
  const tall = view.h > view.w && bottom - top > FJORD_BAND;
  plane({ layer: 0.2, top, bottom, from: 0.2, to: 0.5, tones: [WATER_FAR, PALETTE.water, WATER_NEAR], glint: PALETTE.foam, drift: 0.12, strip: 2, near: 4, tall }, t);
  // The boat: on the strip a third of the way down, a white sail and a dark hull, crossing in about four minutes.
  const f = 0.3;
  const span = view.w + 400;
  const x = Math.round(((((900 * f - layerOrigin(f) + (view.reduced ? 0 : t) * 0.06) % span) + span) % span) - 200);
  if (x < -8 || x > view.w) return;
  const y = Math.round(top + (bottom - top) / 3) - view.camY;
  const g = ctx();
  g.fillStyle = "#3a3f4a";
  g.fillRect(x, y, 7, 1);
  g.fillRect(x + 1, y + 1, 5, 1);
  g.fillStyle = "#f4f2ea";
  for (let k = 0; k < 5; k++) g.fillRect(x + 3, y - 5 + k, 1 + (k >> 1), 1);
}
const WATER_FAR = mix(PALETTE.water, PALETTE.foam, 0.22);
const WATER_NEAR = mix(PALETTE.water, "#1d4f6e", 0.25);

// --- Water lapping at a quay (order 24, section 2) -----------------------------------------------------------------
const LAP_INK: Record<string, string> = { a: mix(PALETTE.foam, "#ffffff", 0.4), f: PALETTE.foam, w: mix(PALETTE.water, PALETTE.foam, 0.45) };
/**
 * The water against a wall, 6 x 5 from the wall out, its top two rows above the water's line: the swell climbing the
 * wall in foam, falling back, drawing away; three frames, drawn once and copied. Facing the other way, mirrored.
 */
const LAPS = [
  ["......", "a.....", "aaff..", "ffww..", "w....."],
  ["a.....", "af....", "fffa..", "wwf...", "......"],
  ["......", "......", "fa....", "ffaw..", "ww...."]
];
const LAP_FRAMES = { [-1]: LAPS.map((rows, k) => frame(`lap ${k + 1}`, LAP_INK, [rows])), [1]: LAPS.map((rows, k) => frame(`lap ${k + 1}, the other way`, LAP_INK, [rows.map((r) => [...r].reverse().join(""))])) } as Record<number, ReturnType<typeof frame>[]>;
/** The water lapping at a wall at x (its face), the water's line at y, the wall on `side` (-1 its left, 1 its right). */
export function lap(x: number, y: number, side: number, t: number) {
  stamp(LAP_FRAMES[side][Math.floor(t / 16) % 3], side < 0 ? x : x - 6, y - 2);
}
