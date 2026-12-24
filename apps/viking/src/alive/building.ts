import { mix } from "@larshansen/pixelkit/paint";
import { hash } from "./ground";
import { box, dot, prop, sculpt, silhouette, tone, type Grid, type Stuff } from "./props";

// The props kit's building parts (order 53): what orders 51 and 52 drew inside one building's piece at a time (Slottet's palace,
// its town houses, Akershus castle), made reusable for any building a level puts behind the lane, and for the levels if they are
// rebuilt: a pen on a piece's grid in world coordinates; walls of plaster, brick in courses, cut stone and weathered concrete,
// each lit from the top left; framed windows (square or round-headed, sashes or an iron frame of small panes) with their sills
// and shadows; hoods and small pediments over them; cornices; columns shaded as round with their capitals and bases; a pediment;
// a banded brick chimney; and a statue, a plain bronze figure on a plinth (nobody's likeness, no name on it). Everything here
// paints into a piece that the level keeps and copies (`prop`); nothing here draws in the frame. Its tones come from the
// materials (`Stuff`) the level passes, so the props test holds them as it holds every prop.

/** Where a piece's pixels go: world coordinates in, the grid's out. */
export interface Pen {
  /** The world columns painted now (`Grid.from` and `to`): a wall's loop keeps to them. */
  from: number;
  to: number;
  at(x: number, y: number, c: string | null): void;
  run(x: number, y: number, w: number, h: number, c: string | null): void;
}
/** A pen on `g` whose top left is world (x0, y0). */
export function pen(g: Grid, x0 = 0, y0 = 0): Pen {
  return {
    from: g.from + x0,
    to: g.to + x0,
    at: (x, y, c) => dot(g, Math.round(x) - x0, Math.round(y) - y0, c),
    run: (x, y, w, h, c) => box(g, Math.round(x) - x0, Math.round(y) - y0, w, h, c)
  };
}
const T = tone;
/** The first and the last column of a wall at x, `w` wide, that is painted now: its pixels are each worked out, and the rest are not wanted yet. */
const first = (p: Pen, x: number) => Math.max(0, Math.floor(p.from - x));
const last = (p: Pen, x: number, w: number) => Math.min(w, Math.ceil(p.to - x) + 1);

// --- Walls -----------------------------------------------------------------------------------------------------------------

/** Plaster over a rectangle: its face with a little render in it, lit down its left edge and shaded at its right (`edges`). */
export function plaster(p: Pen, s: Stuff, x: number, y: number, w: number, h: number, seed = 0, edges = true) {
  for (let j = 0; j < h; j++)
    for (let i = first(p, x); i < last(p, x, w); i++)
      p.at(x + i, y + j, edges && i === 0 ? T(s, 3) : edges && i === w - 1 ? T(s, 1) : hash((x + i) >> 1, y + j, seed, 61) < 0.025 ? T(s, 1) : T(s, 2));
}

/**
 * Brick in courses over a rectangle: each course `course` rows (its last row the bed joint), the head joints staggered by half a
 * brick of `brick` pixels; a brick here and there a tone darker, a few catching the light along their top; lit down the wall's left
 * edge and shaded at its right. Tones: the deepest shade, the joint, the face, the light.
 */
export function brickwork(p: Pen, s: Stuff, x: number, y: number, w: number, h: number, seed = 0, course = 3, brick = 8, edges = true) {
  for (let j = 0; j < h; j++) {
    const k = Math.floor((y + j) / course);
    const bed = (y + j) % course === course - 1;
    for (let i = first(p, x); i < last(p, x, w); i++) {
      const wx = x + i;
      const bx = wx + (k % 2) * (brick >> 1);
      const head = bx % brick === 0;
      let c = bed || head ? T(s, 1) : T(s, 2);
      if (!bed && !head) {
        const v = hash(Math.floor(bx / brick), k, seed, 62);
        if (v < 0.16) c = mix(T(s, 2), T(s, 1), 0.55);
        else if (v > 0.93 && (y + j) % course === 0) c = mix(T(s, 2), T(s, 3), 0.5);
      }
      if (edges && i === 0) c = bed ? T(s, 2) : T(s, 3);
      else if (edges && i === w - 1) c = T(s, 0);
      p.at(wx, y + j, c);
    }
  }
}

/**
 * Cut stone in courses over a rectangle (a dam, a tower, a plinth, a smithy): blocks `block` wide and `course` high, staggered, each
 * lit along its top and left and shaded along its right and under (the mortar's line), its face one of the ramp's tones by the
 * place; `wet` darkens the blocks toward the foot where water stands or runs.
 */
export function ashlar(p: Pen, s: Stuff, x: number, y: number, w: number, h: number, seed = 0, course = 8, block = 14, wet = 0) {
  for (let j = 0; j < h; j++) {
    const k = Math.floor(j / course);
    const r = j % course;
    for (let i = first(p, x); i < last(p, x, w); i++) {
      const bx = i + (k % 2 ? block >> 1 : 0);
      const n = Math.floor(bx / block);
      const q = bx % block;
      const v = hash(n, k, seed, 63);
      let c: string;
      if (r === course - 1 || q === block - 1) c = T(s, 0);
      else if (r === 0 || q === 0) c = T(s, 3);
      else if (q === block - 2 || r === course - 2) c = T(s, 1);
      else c = v < 0.3 ? T(s, 1) : v > 0.8 ? mix(T(s, 2), T(s, 3), 0.4) : T(s, 2);
      if (wet && j > h - wet && c !== T(s, 0) && hash(i >> 1, j >> 2, seed, 64) < (j - (h - wet)) / wet) c = T(s, 1);
      p.at(x + i, y + j, c);
    }
  }
}

/**
 * Concrete over a rectangle (a silo, a slab): the lifts of its formwork every `lift` rows as a faint line lit under it, the ties'
 * holes in rows, and the weather's stains running down from its top and from under every ledge, darker where they start; lit down its
 * left edge, its right in shade.
 */
export function concrete(p: Pen, s: Stuff, x: number, y: number, w: number, h: number, seed = 0, lift = 12, edges = true) {
  const streak = new Array<number>(w).fill(0).map((_, i) => (hash(x + i, 0, seed, 65) < 0.16 ? 4 + Math.floor(hash(x + i, 1, seed, 65) * (h * 0.6)) : hash(x + i, 2, seed, 65) < 0.3 ? 2 + Math.floor(hash(x + i, 3, seed, 65) * 8) : 0));
  for (let j = 0; j < h; j++)
    for (let i = first(p, x); i < last(p, x, w); i++) {
      let c = T(s, 2);
      if (j % lift === lift - 1) c = T(s, 1);
      else if (j % lift === 0 && j > 0) c = mix(T(s, 2), T(s, 3), 0.5);
      if (j % lift === lift >> 1 && (i + (Math.floor(j / lift) % 2) * 6) % 12 === 3) c = T(s, 0);
      const st = streak[i];
      if (st && j < st) c = j < st >> 1 ? T(s, 0) : T(s, 1);
      if (edges && i === 0) c = T(s, 3);
      else if (edges && i === w - 1) c = T(s, 0);
      p.at(x + i, y + j, c);
    }
}

// --- Windows ---------------------------------------------------------------------------------------------------------------

/** A window's materials: its frame (or surround), its glass, and the wall it is set in (for the sill's shadow). */
export interface Sash {
  frame: Stuff;
  glass: Stuff;
  wall: Stuff;
}

/**
 * A window `w` x `h` with its top left at (x, y): its frame lit on the left and over its head, shaded to the right and under; the
 * glass dark under the head and down the right reveal, a glint at its top left; a mullion down the middle (`mullion`) and a
 * transom `transom` rows down; a round head (`arch`); or an iron frame of small panes `panes` pixels apart (`panes`, the mills'
 * windows); the sill lit along its top and its shadow on the wall (`sill`).
 */
export function sash(p: Pen, k: Sash, x: number, y: number, w: number, h: number, o: { transom?: number; arch?: boolean; mullion?: boolean; panes?: number; sill?: boolean } = {}) {
  const r = (w - 1) / 2;
  const inside = (i: number, j: number) => i >= 0 && i < w && j >= 0 && j < h && (!o.arch || j >= r || (i - r) ** 2 + (j - r) ** 2 <= (r + 0.5) ** 2);
  for (let j = 0; j < h; j++)
    for (let i = 0; i < w; i++) {
      if (!inside(i, j)) continue;
      let c: string;
      const up = !inside(i, j - 1);
      const left = !inside(i - 1, j);
      const right = !inside(i + 1, j);
      const down = !inside(i, j + 1);
      if (up || left) c = right ? T(k.frame, 1) : T(k.frame, 3);
      else if (right || down) c = T(k.frame, 1);
      else if (o.panes && (i % o.panes === 0 || j % (o.panes + 1) === 0)) c = T(k.frame, 2);
      else if (!o.panes && o.mullion !== false && w >= 5 && i === Math.floor(w / 2)) c = T(k.frame, 2);
      else if (o.transom !== undefined && j === o.transom) c = T(k.frame, 2);
      else if (!inside(i, j - 2) || !inside(i + 2, j)) c = T(k.glass, 0);
      else if (!inside(i - 2, j) && !inside(i, j - 3)) c = T(k.glass, 2);
      else c = T(k.glass, 1);
      p.at(x + i, y + j, c);
    }
  if (o.sill !== false) {
    p.run(x - 1, y + h, w + 2, 1, T(k.frame, 3));
    p.at(x + w, y + h, T(k.frame, 1));
    p.run(x - 1, y + h + 1, w + 2, 1, T(k.wall, 0));
  }
}

/** A cornice hood over a window `w` wide, on row `y`: lit along its top, its face, the shadow it throws. */
export function hood(p: Pen, dress: Stuff, wall: Stuff, x: number, y: number, w: number) {
  p.run(x - 1, y, w + 2, 1, T(dress, 3));
  p.run(x - 1, y + 1, w + 2, 1, T(dress, 2));
  p.at(x + w, y + 1, T(dress, 1));
  p.run(x, y + 2, w, 1, T(wall, 0));
}

/** A small pediment over a window `w` wide, its base on row `y`: in two pixels a row, its left slope lit, its right in shade, its shadow under it. */
export function gable(p: Pen, dress: Stuff, wall: Stuff, x: number, y: number, w: number) {
  const a0 = x - 1;
  const b0 = x + w;
  for (let r = 0; a0 + 2 * r <= b0 - 2 * r; r++) {
    const a = a0 + 2 * r;
    const b = b0 - 2 * r;
    for (let px = a; px <= b; px++) p.at(px, y - r, r === 0 ? (px === b0 ? T(dress, 1) : T(dress, 2)) : b - a <= 2 || px <= a + 1 ? T(dress, 3) : px >= b - 1 ? T(dress, 1) : T(wall, 1));
  }
  p.run(x, y + 1, w, 1, T(wall, 0));
}

/** A round arch of brick or stone over an opening `w` wide whose head is round from row `y`: a ring two pixels deep, lit on its left half and in shade on its right, its keystone lit at the crown. */
export function voussoirs(p: Pen, s: Stuff, x: number, y: number, w: number) {
  const r = (w - 1) / 2;
  const cx = x + r;
  const cy = y + r;
  for (let j = y - 3; j <= cy; j++)
    for (let i = x - 3; i <= x + w + 2; i++) {
      const d = Math.hypot(i - cx, j - cy);
      if (d <= r + 0.5 || d > r + 2.5) continue;
      const outer = d > r + 1.6;
      p.at(i, j, Math.abs(i - cx) < 1 ? T(s, 3) : i < cx ? (outer ? T(s, 2) : T(s, 3)) : outer ? T(s, 0) : T(s, 1));
    }
}

// --- Cornices, columns, pediments ----------------------------------------------------------------------------------------

/**
 * A cornice along a front at row `y`, `w` wide, seven rows: its crown lit along its top and in shade under it, a bed of dentils (or
 * brackets every eight pixels), the frieze's shade and the shadow it throws on the wall.
 */
export function cornice(p: Pen, dress: Stuff, wall: Stuff, x: number, y: number, w: number, kind: "dentils" | "brackets" | "plain" = "dentils") {
  for (let i = 0; i < w; i++) {
    const px = x + i;
    p.at(px, y, T(dress, 3));
    p.at(px, y + 1, T(dress, 2));
    p.at(px, y + 2, T(dress, 1));
    p.at(px, y + 3, kind === "dentils" ? (px % 3 === 2 ? T(dress, 0) : T(dress, 2)) : kind === "brackets" ? (px % 8 < 2 ? T(dress, 3) : px % 8 === 2 ? T(dress, 1) : T(wall, 0)) : T(dress, 2));
    p.at(px, y + 4, kind === "brackets" ? (px % 8 < 2 ? T(dress, 2) : T(wall, 0)) : T(dress, 1));
    p.at(px, y + 5, T(wall, 0));
    p.at(px, y + 6, px % 2 ? T(wall, 1) : T(wall, 2));
  }
}

/** A column's shaft `w` wide from row y0 to y1, shaded as round (lit a third from its left, in shade to its right), its shadow on the wall to its right (`wall`). */
export function shaft(p: Pen, s: Stuff, wall: Stuff | null, x: number, y0: number, y1: number, w = 6) {
  for (let y = y0; y < y1; y++) {
    for (let i = 0; i < w; i++) {
      const u = (i + 0.5) / w;
      p.at(x + i, y, u < 0.17 ? T(s, 2) : u < 0.5 ? T(s, 3) : u < 0.72 ? T(s, 2) : u < 0.9 ? T(s, 1) : T(s, 0));
    }
    if (wall) {
      p.at(x + w, y, T(wall, 0));
      p.at(x + w + 1, y, y % 2 ? T(wall, 0) : T(wall, 1));
    }
  }
}

/**
 * A capital on a shaft `w` wide whose top is row `y` (it stands over it, `y - 4` to `y - 1`): Tuscan (a plain echinus and abacus),
 * Ionic (the volutes curling at both ends) or Corinthian (two rows of leaves under the abacus).
 */
export function capital(p: Pen, s: Stuff, x: number, y: number, w: number, kind: "tuscan" | "ionic" | "corinthian") {
  p.run(x - 1, y - 4, w + 2, 1, T(s, 3));
  p.at(x + w, y - 4, T(s, 1));
  if (kind === "tuscan") {
    p.run(x - 1, y - 3, w + 2, 1, T(s, 2));
    p.at(x + w, y - 3, T(s, 1));
    p.run(x, y - 2, w, 1, T(s, 1));
    p.run(x, y - 1, w, 1, T(s, 2));
  } else if (kind === "ionic") {
    for (let i = -2; i < w + 2; i++) p.at(x + i, y - 3, i === -2 || i === w + 1 ? T(s, 1) : T(s, 2));
    for (const [vx, lit] of [[x - 2, true], [x + w, false]] as const) {
      p.at(vx, y - 2, lit ? T(s, 3) : T(s, 1));
      p.at(vx + 1, y - 2, T(s, 0));
      p.at(vx, y - 1, T(s, 1));
      p.at(vx + 1, y - 1, lit ? T(s, 2) : T(s, 1));
    }
    p.run(x, y - 2, w, 1, T(s, 2));
    p.run(x, y - 1, w, 1, T(s, 1));
  } else {
    for (let i = -1; i <= w; i++) p.at(x + i, y - 3, i === -1 || i === w ? T(s, 0) : T(s, 2));
    for (let i = 0; i < w; i++) p.at(x + i, y - 2, i % 2 === 0 ? T(s, 3) : T(s, 1));
    for (let i = 0; i < w; i++) p.at(x + i, y - 1, i % 2 === 1 ? T(s, 3) : T(s, 1));
  }
}

/** A column's base under a shaft `w` wide ending on row `y` (rows y to y + 2): a torus lit along its top, the plinth under it. */
export function columnBase(p: Pen, s: Stuff, x: number, y: number, w: number) {
  p.run(x - 1, y, w + 2, 1, T(s, 3));
  p.at(x + w, y, T(s, 1));
  p.run(x - 1, y + 1, w + 2, 1, T(s, 2));
  p.run(x - 1, y + 2, w + 2, 1, T(s, 0));
}

/**
 * A pediment on a front: its apex at (axis, apex), its base on row `base`, `half` wide each side: the raking cornices lit along the
 * left slope and in shade along the right, the tympanum recessed in the shade they throw, a little render in it; an oculus in it
 * (`oculus`, its radius) where the building has one.
 */
export function pediment(p: Pen, dress: Stuff, wall: Stuff, axis: number, apex: number, base: number, half: number, seed = 0, oculus = 0, glass?: Stuff) {
  const rise = base - apex;
  for (let y = apex; y < base; y++) {
    const hw = ((y - apex) / rise) * half;
    for (let x = Math.ceil(axis - hw); x < axis + hw; x++) {
      const d = Math.min(x - (axis - hw), axis + hw - x) * (rise / half);
      const left = x < axis;
      let c: string;
      if (d < 1.1) c = left ? T(dress, 3) : T(dress, 1);
      else if (d < 2.2) c = T(dress, 2);
      else if (d < 3.1) c = T(dress, 0);
      else if (d < 4.6) c = left ? T(wall, 0) : T(wall, 1);
      else c = hash(x, y, seed, 66) < 0.04 ? T(wall, 2) : T(wall, 1);
      p.at(x, y, c);
    }
  }
  if (oculus && glass) {
    const cy = apex + Math.round(rise * 0.62);
    for (let j = -oculus - 1; j <= oculus + 1; j++)
      for (let i = -oculus - 1; i <= oculus + 1; i++) {
        const d = Math.hypot(i, j);
        if (d > oculus + 1.2) continue;
        p.at(axis + i, cy + j, d > oculus + 0.2 ? (i + j < 0 ? T(dress, 3) : T(dress, 1)) : j < 0 || i > 0 ? T(glass, 0) : T(glass, 1));
      }
  }
}

/** A balustrade between two rows (y to y + h - 1): a coping lit along its top, balusters every three pixels lit on their left, the plinth under them. */
export function balustrade(p: Pen, s: Stuff, wall: Stuff, x: number, y: number, w: number, h = 7) {
  for (let i = 0; i < w; i++) {
    const px = x + i;
    p.at(px, y, T(s, 3));
    p.at(px, y + 1, T(s, 1));
    for (let j = 2; j < h - 2; j++) p.at(px, y + j, px % 3 === 0 ? T(s, 3) : px % 3 === 1 ? (j === 3 || j === h - 3 ? T(s, 2) : T(s, 1)) : T(wall, 0));
    p.at(px, y + h - 2, T(s, 2));
    p.at(px, y + h - 1, T(s, 1));
  }
}

// --- A chimney, a statue -------------------------------------------------------------------------------------------------

/**
 * A mill's chimney `w` wide from `top` to `base`, as a piece of its own kept by its size and brick: tapering a pixel each side over its
 * height, brick in courses lit down its left, iron bands every `band` rows, a corbelled crown with its soot, and the soot that has run
 * down from the top in streaks.
 */
export function chimneyStack(kind: string, brick: Stuff, iron: Stuff, x: number, top: number, base: number, w = 10, band = 18) {
  const h = base - top;
  // Painted in the piece's own coordinates (its bond and soot read nothing of where it stands), so its key is all it reads.
  prop(kind, [brick, iron], `${brick.name}|${iron.name}|${w}|${h}|${band}`, w + 2, h, x - 1, top, (g) => {
    const q = pen(g, -1, 0);
    for (let j = 0; j < h; j++) {
      const inset = j < 6 ? 0 : Math.round((1 - (j - 6) / Math.max(1, h - 6)) * 1);
      const ww = w - inset * 2 + (j < 6 ? 2 : 0);
      const xs = j < 6 ? -1 : inset;
      for (let i = 0; i < ww; i++) {
        const k = Math.floor(j / 3);
        const bed = j % 3 === 2;
        let c = bed || (i + (k % 2) * 3) % 6 === 0 ? T(brick, 1) : T(brick, 2);
        if (i === 0) c = T(brick, 3);
        else if (i >= ww - 2) c = T(brick, i === ww - 1 ? 0 : 1);
        // The crown: an iron cap, the brick corbelled out under it, black with soot; the soot run down in streaks under it.
        if (j === 0) c = i === 0 ? T(iron, 3) : T(iron, 2);
        else if (j === 1) c = T(iron, 0);
        else if (j < 5) c = i === 0 ? T(brick, 1) : i === ww - 1 ? T(iron, 0) : j === 2 ? T(iron, 0) : T(brick, 0);
        else if (j === 5) c = T(iron, 0);
        else if (j < 6 + ((i * 7 + 3) % 11) && i > 0 && i < ww - 1) c = j < 8 ? T(brick, 0) : T(brick, 1);
        q.at(xs + i, j, c);
      }
      if (j > 8 && j % band === band - 4)
        for (let i = 0; i < ww; i++) q.at(xs + i, j, i === 0 ? T(iron, 2) : i === ww - 1 ? T(iron, 0) : T(iron, 1));
    }
  });
}

/**
 * A statue: a plain bronze figure on a plinth (nobody's likeness, no name on it), `facing` right (1) or left (-1), its plinth's foot on
 * `ground` with its middle at `cx`. The figure stands in a long coat, one hand on its chest and the other at its side, its weight on one
 * leg; lit from the top left by its own outline (`sculpt`), the plinth's die lit on its left with a moulded cap and base. 16 x 40.
 */
export function statue(bronze: Stuff, stone: Stuff, cx: number, ground: number, facing: 1 | -1 = 1) {
  const W = 16;
  const H = 40;
  prop("statue", [bronze, stone], `${bronze.name}|${stone.name}|${facing}`, W, H, Math.round(cx) - W / 2, ground - H, (g) => {
    // The plinth: a base moulding, the die, a cap moulding; 15 rows.
    const P0 = H - 15;
    for (let j = P0; j < H; j++)
      for (let i = 0; i < W; i++) {
        const cap = j < P0 + 3;
        const foot = j >= H - 3;
        const inset = cap ? (j === P0 ? 1 : 0) : foot ? (j === H - 3 ? 1 : 0) : 2;
        if (i < inset || i >= W - inset) continue;
        let c = i === inset ? T(stone, 3) : i === W - inset - 1 ? T(stone, 0) : T(stone, 2);
        if (cap) c = j === P0 ? T(stone, 3) : j === P0 + 1 ? (i === W - inset - 1 ? T(stone, 0) : T(stone, 2)) : T(stone, 1);
        else if (foot) c = j === H - 3 ? (i === inset ? T(stone, 3) : T(stone, 2)) : T(stone, 1);
        else if (j === P0 + 3) c = T(stone, 0);
        dot(g, i, j, c);
      }
    // The figure, drawn facing right and mirrored for the left.
    const s = silhouette(W, P0 + 1);
    s.oval(8, 3, 2, 2.5);
    s.rect(7, 5, 3, 2);
    // The coat: shoulders, the body widening to its hem at the knees.
    for (let j = 7; j < 19; j++) {
      const half = 2.6 + (j - 7) * 0.12;
      for (let x = Math.round(8.2 - half); x <= Math.round(8.2 + half); x++) s.set(x, j);
    }
    s.limb(5, 8, 5, 17, 2);
    s.limb(11, 8, 11, 11, 2);
    s.limb(11, 11, 9, 13, 2);
    s.limb(7, 19, 7, 24, 2);
    s.limb(10, 19, 10, 24, 2);
    s.rect(6, 24, 6, 1);
    // A crease down the coat's front, its hem's shade, under the arm across it: marks at the edges, none near the face.
    for (let j = 14; j < 19; j++) s.mark(9, j, "s");
    s.mark(8, 18, "s");
    s.mark(10, 14, "s");
    const rows = s.rows().map((r) => (facing > 0 ? r : [...r].reverse().join("")));
    sculpt(g, rows, bronze, 0, 0);
  });
}

// --- An old wooden house (order 67) --------------------------------------------------------------------------------------------

/** The materials of an old wooden house: its trim's white paint, its glass, its roof's tiles, its chimney's brick, its footing's stone. */
export interface WoodenHouse {
  trim: Stuff;
  glass: Stuff;
  tiles: Stuff;
  brick: Stuff;
  stone: Stuff;
}
/**
 * An old wooden house (order 53 drew Vaterland's so at Akerselva; order 67 made it the kit's, for Ekeberg's at the hill's foot): boards
 * four pixels wide in their paint with their joints and a streak of grain now and then, the frieze under the eaves, white corner boards,
 * a footing of stone; two windows framed in white, six panes, a sill; a gable of tiles in courses the right way up, its barge boards white
 * along both slopes (lit on the left), the ridge's end; a brick chimney. Painted into a piece `w + 6` wide and `h + roof + 7` high, the
 * wall's top left at (3, roof + 7); `n` keeps one house's grain apart from another's.
 */
export function woodenHouse(g: Grid, w: number, h: number, boards: Stuff, n: number, m: WoodenHouse, roof = 15) {
  const p = pen(g, -3, -roof - 7);
  const B = (i: number) => tone(boards, i);
  const Tr = (i: number) => tone(m.trim, i);
  // The walls: boards four pixels wide, their joints, a streak of grain now and then; the frieze under the eaves; the corner boards;
  // a footing of stone.
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      let c = (x - 2) % 4 === 3 ? B(1) : hash(n * 50 + (x >> 2), (x - 2) % 4, y >> 2, 76) < 0.12 ? B(3) : B(2);
      if (y < 3) c = y === 2 ? Tr(0) : Tr(2);
      if (x < 2) c = x === 0 ? Tr(3) : Tr(2);
      else if (x >= w - 2) c = x === w - 1 ? Tr(1) : Tr(2);
      if (y >= h - 3) c = y === h - 3 ? tone(m.stone, 3) : x === w - 1 ? tone(m.stone, 0) : tone(m.stone, 2);
      p.at(x, y, c);
    }
  // Its windows: white frames, six panes, a sill.
  for (const wx of [7, w - 15]) sash(p, { frame: m.trim, glass: m.glass, wall: boards }, wx - 1, 9, 9, 11, { transom: 4 });
  // The roof: a gable of tiles in courses, its barge boards white along both slopes (lit on the left), the ridge's end; a chimney.
  const cx = (w - 1) / 2;
  const half = (w + 6) / 2;
  for (let r = 0; r < roof; r++) {
    const hw = ((r + 1) / roof) * half;
    for (let x = Math.ceil(cx - hw); x <= Math.floor(cx + hw); x++) {
      const edge = x < cx - hw + 2 || x > cx + hw - 2;
      const left = x < cx;
      p.at(x, r - roof, edge ? (left ? Tr(3) : Tr(1)) : r % 2 === 1 ? tone(m.tiles, 1) : (x + (r >> 1) * 2) % 4 === 0 ? tone(m.tiles, 0) : left ? tone(m.tiles, 3) : tone(m.tiles, 2));
    }
  }
  const chx = Math.round(cx + half * 0.45);
  for (let y = -roof - 6; y < -roof * 0.45 + 1; y++) for (let i = 0; i < 5; i++) p.at(chx + i, y, i === 0 ? tone(m.brick, 3) : i === 4 ? tone(m.brick, 0) : y % 3 === 0 ? tone(m.brick, 1) : tone(m.brick, 2));
  p.run(chx - 1, -roof - 7, 7, 1, tone(m.stone, 2));
}
