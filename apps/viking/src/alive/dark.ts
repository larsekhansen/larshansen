// The dark in a lit place (order 126, ADR 0104). Order 33's night (`render/night.ts`) is one even veil over everything, as deep as the
// column it stands in: where the forest begins it came in as upright stripes from the top of the sky to the ground. Here the dark is a
// forest. It has three parts, all of them within the street's own canvas:
//   - behind the street, a veil over the sky that is one depth across the whole view (it follows him, so it never has an edge) and thinner
//     over the tree tops; and before it the wood itself: two ranks of spruces that stand in the level, small at the forest's edge and tall
//     inside it, as dark at their foot as the night was;
//   - over what stands on the street, the night's depth where that thing stands, its steps broken by boughs;
//   - his headlamp: a cone cut through it, soft at its rim, stopped a few pixels into the ground and lying on what faces him.
// Painted once and copied (ADR 0036, 0103): the wood is one sheet as long as the level, made a strip at a time.
import { TILE } from "@larshansen/pixelkit/config";
import type { Light } from "@larshansen/pixelkit/dark";
import { ctx, view } from "@larshansen/pixelkit/paint";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { byColumn, glow, lay, rgba, rnd, sheet, soon, stepsOf, tops, turned, wave, whole, type Lit } from "./falling";

type G = CanvasRenderingContext2D;

/** The night's own colour: a deep blue, never black. */
export const DEEP = "#060a20";

/** A wood at night. */
export interface Woods {
  key: string;
  /** How deep the night is at world x, 0 to 1. */
  night(x: number): number;
  /** Where the dark is, from world x `from` (0) and how wide, and the floor's row, world pixels. */
  from?: number;
  wide: number;
  foot: number;
  /** What the dark behind the street is the shape of: spruces, or a town's gables. */
  shape?: "roofs";
}
/** The deepest the night gets where a wood is as tall as it gets. */
const FULL = 0.88;

const pages: (G | null)[] = [null, null];
/** One of two spare canvases as big as the view, cleared. */
function page(i: number): G {
  let g = pages[i];
  if (!g || g.canvas.width !== view.w || g.canvas.height !== view.h) {
    const c = document.createElement("canvas");
    c.width = view.w;
    c.height = view.h;
    pages[i] = g = c.getContext("2d")!;
    g.imageSmoothingEnabled = false;
  }
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
  g.clearRect(0, 0, view.w, view.h);
  return g;
}

// --- The wood -------------------------------------------------------------------------------------------------------------------------------
const WOOD_H = 330;
interface Spruce {
  c: number;
  h: number;
  /** Rows to a tier, how far a bough reaches out a row of it, how much wider each tier is. */
  tier: number;
  out: number;
  more: number;
}
/** The spruces of a rank: `gap` apart, as tall as the night where they stand is deep: small at the wood's edge, none in the open. */
function rank(w: Woods, gap: number, low: number, high: number, seed: number): Spruce[] {
  return Array.from({ length: Math.ceil(w.wide / gap) + 1 }, (_, i) => {
    const c = Math.round((i + 0.1 + 0.8 * rnd(i, seed)) * gap);
    const k = Math.max(0, Math.min(1, (w.night(c + (w.from ?? 0)) - 0.42) / 0.36));
    return { c, h: Math.round((low + (high - low) * rnd(i, seed + 1)) * k ** 0.7), tier: 11 + Math.floor(5 * rnd(i, seed + 2)), out: 0.75 + 0.35 * rnd(i, seed + 3), more: 1.5 + 0.6 * rnd(i, seed + 4) };
  }).filter((s) => s.h > 24);
}
const woods = new Map<string, { far: Spruce[]; near: Spruce[]; young: Spruce[] }>();
/** The wood as one sheet, world x its own x: 0 the open sky, then the far rank, its boughs' lit tops, the near rank, and the dark at their foot. */
function wood(w: Woods): HTMLCanvasElement {
  if (w.shape === "roofs") return roofs(w);
  let s = woods.get(w.key);
  if (!s) woods.set(w.key, (s = { far: rank(w, 27, 104, 190, 11), near: rank(w, 61, 150, 262, 31), young: rank(w, 9, 62, 128, 51) }));
  const ranks = s;
  // The spruces that reach a column, looked up once for it: a sheet is painted along its rows, so every column comes back on each of them.
  const by = byColumn((x) => {
    const near = [ranks.far.filter((q) => Math.abs(q.c - x) < 34), ranks.near.filter((q) => Math.abs(q.c - x) < 50), ranks.young.filter((q) => Math.abs(q.c - x) < 24)];
    // Under the crowns, where the young ones stand close, it is as dark as the night was.
    return { near, top: Math.max(-1, ...near.flat().map((q) => q.h)), n: 0.5 + (0.5 * w.night(x + (w.from ?? 0))) / FULL };
  });
  const steps = [0.5, 0.6, 0.68, 0.76, 0.84, 0.9].map((a) => rgba(DEEP, a));
  return sheet(`wood ${w.key}`, w.wide, WOOD_H, steps, (x, y) => {
    const up = WOOD_H - 6 - y;
    const { near, top, n } = by(x);
    if (up > top) return 0;
    const inside = (q: Spruce) => {
      const k = q.h - up;
      if (k < 0) return 0;
      const half = k < 5 ? 0.6 : 1 + (k % q.tier) * q.out + Math.floor(k / q.tier) * q.more + (rnd(x, y >> 1) > 0.7 ? 1 : 0);
      if (Math.abs(x + 0.5 - q.c) > half) return 0;
      // The top of a tier takes what light the sky has.
      return k % q.tier < 2 && k > 6 ? 2 : 1;
    };
    const low = near[2].some((q) => inside(q));
    for (const q of near[1]) {
      const i = inside(q);
      if (i) return Math.max(1, Math.round((low ? 6 : i > 1 ? 4 : 5) * n));
      if (up < q.h * 0.5 && Math.abs(x + 0.5 - q.c) < 2.5) return 6;
    }
    for (const q of near[0]) {
      const i = inside(q);
      if (i) return Math.max(1, Math.round((low ? 5 : i > 1 ? 2 : 3) * n));
    }
    return low ? Math.round((up < 40 ? 5 : 4) * n) : 0;
  }, (y, a, b) => {
    // Over the tallest of these columns there is nothing.
    for (let x = a; x < b; x++) if (WOOD_H - 6 - y <= by(x).top) return -1;
    return 0;
  });
}

/**
 * A town's dark: two rows of gabled houses with nobody up, their roofs' edges and a chimney here and there against the sky, lower where the
 * night is thinner; a window's faint frame in some.
 */
function roofs(w: Woods): HTMLCanvasElement {
  const row = (gap: number, low: number, high: number, seed: number) =>
    Array.from({ length: Math.ceil(w.wide / gap) + 1 }, (_, i) => {
      const c = Math.round((i + 0.3 + 0.4 * rnd(i, seed)) * gap);
      const k = Math.max(0, Math.min(1, w.night(c + (w.from ?? 0)) / 0.7));
      return { c, half: Math.round(gap * (0.42 + 0.2 * rnd(i, seed + 1))), h: Math.round((low + (high - low) * rnd(i, seed + 2)) * k), rise: 12 + Math.floor(14 * rnd(i, seed + 3)), pipe: rnd(i, seed + 4) };
    });
  const far = row(47, 66, 104, 5);
  const near = row(66, 44, 80, 25);
  const by = byColumn((x) => ({ n: w.night(x + (w.from ?? 0)) / 0.72, near: [near, far].map((row) => row.filter((q) => Math.abs(x - q.c) <= Math.max(q.half, 11))) }));
  return sheet(`roofs ${w.key}`, w.wide, WOOD_H, [0.46, 0.56, 0.66, 0.74, 0.8].map((a) => rgba(DEEP, a)), (x, y) => {
    const up = WOOD_H - 6 - y;
    if (up > 140) return 0;
    const { n, near: [nears, fars] } = by(x);
    if (n <= 0.02) return 0;
    const inside = (q: (typeof far)[number]) => {
      const d = Math.abs(x - q.c);
      const top = q.h + q.rise * Math.max(0, 1 - d / q.half);
      if (q.pipe > 0.5 && x > q.c + 6 && x < q.c + 11 && up < q.h + q.rise + 5) return up > q.h + q.rise + 3 ? 2 : 1;
      if (d > q.half || up > top || q.h < 14) return 0;
      return top - up < 2 ? 2 : 1;
    };
    let k = 0;
    for (const q of nears) if (!k && inside(q)) k = inside(q) > 1 ? 4 : 5;
    for (const q of fars) if (!k && inside(q)) k = inside(q) > 1 ? 2 : 3;
    if (!k && up < 40) k = 4;
    return k && Math.max(1, Math.round(k * (0.3 + 0.7 * Math.min(1, n))));
  });
}

/** The veil over the sky: deepest at the top, thinner toward the trees, in steps whose edges run like thin cloud. */
function veil(): HTMLCanvasElement {
  return sheet("night's veil", view.w, WOOD_H, stepsOf(DEEP, 6, 0.62, 0.34), (x, y) => {
    const e = 1 - y / WOOD_H + (wave(x / 41 + y / 13, 3) - 0.5) * 0.1 + (wave(x / 9, 7) - 0.5) * 0.02;
    return Math.max(1, Math.min(6, Math.ceil(e * 6)));
  }, (y) => {
    // Well inside a step its edge's own wave cannot matter: the row is one.
    const sure = Math.ceil((1.061 - y / WOOD_H) * 6);
    return sure === Math.ceil((0.939 - y / WOOD_H) * 6) ? Math.max(1, Math.min(6, sure)) : -1;
  });
}

/** The night over what stands on the street: its depth where that stands, the steps' edges broken by boughs; it repeats down the view. */
const OVER_H = 96;
function overStreet(w: Woods): HTMLCanvasElement {
  const n = 12;
  return sheet(`street ${w.key}`, w.wide, OVER_H, stepsOf(DEEP, n, FULL), (x, y) => {
    const b = Math.sin((y / OVER_H) * Math.PI * 2);
    const t = y % 12;
    const wob = b * 13 + t * 0.7 + (wave(y / 5 + 40, 5) - 0.5) * 14 + (wave(x / 6 + y / 3, 8) - 0.5) * 16;
    return Math.round((w.night(x + (w.from ?? 0) + wob) / FULL) * n);
  }, (_y, a, b) => {
    // Out in the open, as far as the boughs reach, there is none.
    for (let x = a - 40; x < b + 40; x += 4) if (w.night(x + (w.from ?? 0)) > 0) return -1;
    return 0;
  });
}

// --- The headlamp ---------------------------------------------------------------------------------------------------------------------------
const CONE = { w: 140, h: 132, x: 8, y: 60 };
/** How bright the headlamp is at a point ahead of it (0 to 1): a cone that droops a little, soft at its rim, going out with distance. */
function beam(dx: number, dy: number): number {
  const x = dx;
  const y = dy - dx * 0.09;
  if (x < -5) return 0;
  const half = 6 + Math.max(0, x) * 0.56;
  const rim = 1 - Math.abs(y) / half;
  if (rim <= 0) return 0;
  const far = Math.hypot(x, y) / 128;
  if (far >= 1) return 0;
  const a = Math.min(1, rim * 2.1);
  return a * a * (3 - 2 * a) * (1 - far ** 2.2);
}
/** The beam over the cone's own box, its rim a little ragged: worked out once, for every sheet cut from it. */
let beams: Float64Array | null = null;
function ragged(u: number, y: number): number {
  if (!beams) {
    beams = new Float64Array(CONE.w * CONE.h);
    for (let v = 0; v < CONE.h; v++)
      for (let i = 0; i < CONE.w; i++) {
        const [dx, dy] = [i - CONE.x, v - CONE.y];
        // Outside the cone's widest there is nothing to work out.
        if (Math.abs(dy - dx * 0.09) < 7.6 + Math.max(0, dx) * 0.56) beams[v * CONE.w + i] = beam(dx, dy + (wave(Math.atan2(dy, dx + 9) * 9 + 20, 3) - 0.5) * 3);
      }
  }
  return beams[y * CONE.w + u];
}
/** The cone as a sheet, looking right: `steps` from its rim in. Its strips are painted when they are asked for. */
const ahead = (key: string, steps: readonly string[], at: (k: number, x: number, y: number) => number) =>
  sheet(`cone ${key}`, CONE.w, CONE.h, steps, (x, y) => {
    const k = ragged(x, y);
    return k <= 0 ? 0 : Math.ceil(at(k, x, y) * steps.length - 0.25);
  });
/** The cone the way he faces. */
function cone(key: string, facing: number, steps: readonly string[], at: (k: number, x: number, y: number) => number = (k) => k) {
  const c = whole(ahead(key, steps, at));
  return facing > 0 ? c : turned(`cone ${key} left`, c);
}
const CUT = [0.18, 0.36, 0.54, 0.7, 0.84, 0.94, 1].map((a) => rgba("#000000", a));
/** What spills off the lamp round him, so nothing he has just passed or stands under goes out at once. */
const spill = () =>
  whole(sheet("spill", 121, 121, [0.14, 0.28, 0.42, 0.56, 0.7].map((a) => rgba("#000000", a)), (x, y) => {
    const d = Math.hypot(x - 60, y - 60) / 60 + (wave(Math.atan2(y - 60, x - 60) * 3 + 11, 5) - 0.5) * 0.05;
    return d >= 1 ? 0 : Math.min(5, Math.ceil((1 - d) * 8));
  }));

/** The lamp's own warm white. */
export const LAMPLIGHT = "#ffdca8";
/** Where his headlamp is on the screen, and its cone's left edge and top. */
export function lampAt(x: number, y: number, facing: number) {
  const hx = Math.round(x) - view.camX;
  const hy = Math.round(y - 6) - view.camY;
  return { hx, hy, left: facing > 0 ? hx - CONE.x : hx + CONE.x + 1 - CONE.w, top: hy - CONE.y };
}

let small: G | null = null;
/**
 * The lit edge of what a canvas shows in a box: its pixels whose neighbour on the side the light comes from is empty, `wide` deep, in one
 * colour; under `mask` (laid at the box's corner) only as bright as that is there. Cut live, so whatever stands there takes it.
 */
export function facing(g: G, x: number, y: number, w: number, h: number, from: 1 | -1, colour: string, a: number, wide = 2, mask?: HTMLCanvasElement) {
  toward(g, x, y, w, h, from > 0 ? w : 0, colour, a, wide, mask);
}
/** The same on both sides of a low sun that stands at column `mid` of the box: what is left of it lit from the right, what is right of it from the left. */
export function toward(g: G, x: number, y: number, w: number, h: number, mid: number, colour: string, a: number, wide = 2, mask?: HTMLCanvasElement) {
  if (!small || small.canvas.width < w || small.canvas.height < h) {
    const c = document.createElement("canvas");
    c.width = Math.max(w, 140);
    c.height = Math.max(h, 132);
    small = c.getContext("2d")!;
  }
  const s = small;
  s.globalAlpha = 1;
  s.globalCompositeOperation = "source-over";
  s.clearRect(0, 0, w, h);
  s.drawImage(g.canvas, x, y, w, h, 0, 0, w, h);
  s.globalCompositeOperation = "destination-out";
  // Each pixel's neighbour toward the light and a row up, read from the canvas and not from the box, or the box's own ends would be lit.
  for (const [a0, a1, by] of [[0, mid, wide], [mid, w, -wide]]) {
    if (a1 <= a0) continue;
    const x0 = Math.max(a0, -x - by);
    const x1 = Math.min(a1, view.w - x - by);
    const up = y > 0 ? 0 : 1;
    if (x1 > x0) s.drawImage(g.canvas, x + x0 + by, y - 1 + up, x1 - x0, h - up, x0, up, x1 - x0, h - up);
    // What has its neighbour off the canvas is not lit: nobody knows what stands there.
    s.fillStyle = "#000000";
    if (x0 > a0) s.fillRect(a0, 0, x0 - a0, h);
    if (x1 < a1) s.fillRect(x1, 0, a1 - x1, h);
    if (up) s.fillRect(a0, 0, a1 - a0, 1);
  }
  s.globalCompositeOperation = "source-atop";
  s.fillStyle = colour;
  s.fillRect(0, 0, w, h);
  if (mask) {
    // Only as much as the mask leaves: its light taken out where it has none.
    s.globalCompositeOperation = "destination-in";
    s.drawImage(mask, 0, 0, w, h, 0, 0, w, h);
  }
  s.globalCompositeOperation = "source-over";
  g.globalAlpha = a;
  g.drawImage(s.canvas, 0, 0, w, h, x, y, w, h);
  g.globalAlpha = 1;
}

/** The headlamp on the street's backdrop: the cone's own light on it, and the side of each trunk and bough that faces him. */
export function lampOnTrees(l: Lit, g: G, a = 1) {
  const f = l.v.facing;
  const { left, top } = lampAt(l.v.him.x, l.v.him.y, f);
  lay(g, cone("light", f, stepsOf(LAMPLIGHT, 6, 0.3)), left, top, a);
  facing(g, left, top, CONE.w, CONE.h, f > 0 ? -1 : 1, LAMPLIGHT, 0.55 * a, 1, cone("cut", f, CUT));
}

/** How deep the lamp's light goes into the ground's top and into a wall that faces him. */
const TURF = 9;
const FACE = 8;
/** The ground's tops in the lamp's reach (`back`: what spills off it behind him too), each with the part of its side that stands open toward him. */
function reached(map: TileMap, at: { left: number; top: number }, f: number, back = 0) {
  const out: { x0: number; x1: number; y: number; deep: number; face: number; edge: number }[] = [];
  const [a, b] = f > 0 ? [at.left - back, at.left + CONE.w] : [at.left, at.left + CONE.w + back];
  for (const s of tops(map)) {
    const x0 = Math.max(a, s.x0 - view.camX);
    const x1 = Math.min(b, s.x1 - view.camX);
    const y = s.y - view.camY;
    if (x1 <= x0 || y > at.top + CONE.h || y + s.deep < at.top) continue;
    const edge = f > 0 ? s.x0 : s.x1;
    let face = 0;
    const beside = f > 0 ? edge - 1 : edge;
    while (face < s.deep && !map.isSolid(Math.floor(beside / TILE), Math.floor((s.y + face) / TILE))) face += TILE;
    out.push({ x0, x1, y, deep: s.deep, face, edge: edge - view.camX });
  }
  return out;
}
/** The headlamp on the ground: the turf ahead of him, and a pit's far wall or a step's face, warm and going into the soil in steps. */
export function lampOnGround(l: Lit, g: G, a = 1) {
  const f = l.v.facing;
  const { left, top } = lampAt(l.v.him.x, l.v.him.y, f);
  const c = cone("turf", f, stepsOf(LAMPLIGHT, 6, 0.42));
  g.globalAlpha = a;
  for (const s of reached(l.map, { left, top }, f)) {
    for (const [y0, y1, k] of [[0, 2, 1], [2, 5, 0.6], [5, TURF, 0.3]] as const) {
      const v0 = s.y + y0 - top;
      if (v0 < 0 || v0 + y1 - y0 > CONE.h) continue;
      g.globalAlpha = a * k;
      g.drawImage(c, s.x0 - left, v0, s.x1 - s.x0, y1 - y0, s.x0, s.y + y0, s.x1 - s.x0, y1 - y0);
    }
    if (!s.face) continue;
    for (const [e0, e1, k] of [[0, 1, 1], [1, 4, 0.6], [4, FACE, 0.3]] as const) {
      const x0 = f > 0 ? s.edge + e0 : s.edge - e1;
      const u = x0 - left;
      const v0 = Math.max(0, s.y + 2 - top);
      const h = Math.min(CONE.h - v0, s.y + s.face - top - v0);
      if (u < 0 || u + e1 - e0 > CONE.w || h <= 0) continue;
      g.globalAlpha = a * k;
      g.drawImage(c, u, v0, e1 - e0, h, x0, top + v0, e1 - e0, h);
    }
  }
  g.globalAlpha = 1;
}

/** The stamp that lets a round light through the dark: its rings' own depths, their edges a little ragged and each a step softer. */
function through(rings: readonly (readonly [number, number])[]) {
  const r = Math.max(...rings.map(([q]) => q)) + 2;
  const by = [...rings].sort((a, b) => b[0] - a[0]);
  const steps: string[] = [];
  let was = 0;
  for (const [, d] of by) {
    steps.push(rgba("#000000", +((was + (1 - d)) / 2).toFixed(3)), rgba("#000000", 1 - d));
    was = 1 - d;
  }
  return whole(sheet(`through ${rings.map((q) => q.join("/")).join(" ")}`, r * 2 + 1, r * 2 + 1, steps, (x, y) => {
    const d = Math.hypot(x - r, y - r) + (wave(Math.atan2(y - r, x - r) * 2.5 + 9, r) - 0.5) * 1.4;
    for (let i = by.length - 1; i >= 0; i--) {
      if (d <= by[i][0]) return i * 2 + 2;
      if (d <= by[i][0] + 2) return i * 2 + 1;
    }
    return 0;
  }));
}

/** How the dark goes up as a morning comes (`k`, 0 to 1): how much of it is left at a row of the view, the top first. */
export const left = (k: number, y: number) => 1 - Math.max(0, Math.min(1, k * 1.75 - 0.75 * (y / view.h)));

export interface Dark {
  woods: Woods;
  /** His headlamp's place in the world and the way he looks. */
  him: { x: number; y: number; facing: number };
  boards: readonly { x: number; y: number; w: number; h: number }[];
  lights: readonly Light[];
  map: TileMap;
  /** How far a morning has come (0 none, 1 the dark is gone). */
  dawn: number;
  /** What glows in the air behind the street, drawn between the dark and the street (`g` is set to draw under what is there). */
  air?(g: G, lamp: ReturnType<typeof lampAt>): void;
  /** What more is cut out of the dark (its column of dawn): on a page of it, in "destination-out". */
  cut?(g: G): void;
  t: number;
}
/** Draws the dark, on the street's canvas, after everything the street shows. */
export function drawDarkWood(d: Dark) {
  const g = ctx();
  const { camX, camY } = view;
  const { woods: w, him } = d;
  const f = him.facing;
  const from = w.from ?? 0;
  const at = lampAt(him.x, him.y, f);
  const y0 = w.foot + 6 - WOOD_H - camY;
  // The sky's depth is the night's round him, over a view's width: it goes down as he goes in, all of it at once.
  let deep = 0;
  for (let i = -4; i <= 4; i++) deep += w.night(him.x + i * 40) / 9;
  const lit = d.lights.filter((l) => {
    const [x, y, r] = "rect" in l ? [l.rect.x + l.rect.w / 2, l.rect.y + l.rect.h / 2, Math.max(l.rect.w, l.rect.h)] : [l.x, l.y, Math.max(...l.rings.map((q) => q[0]))];
    return x + r > camX && x - r < camX + view.w && y + r > camY && y - r < camY + view.h;
  });
  /** The level's own lights let through a page of the dark. */
  const open = (k: G, share: number) => {
    k.globalCompositeOperation = "destination-out";
    for (const l of lit) {
      if ("rect" in l) {
        k.fillStyle = `rgba(0, 0, 0, ${1 - l.dark})`;
        k.fillRect(Math.round(l.rect.x) - camX, Math.round(l.rect.y) - camY, l.rect.w, l.rect.h);
        continue;
      }
      const c = through(l.rings);
      k.globalAlpha = share;
      k.drawImage(c, Math.round(l.x) - camX - (c.width >> 1), Math.round(l.y) - camY - (c.height >> 1));
      k.globalAlpha = 1;
    }
    d.cut?.(k);
    k.globalCompositeOperation = "source-over";
  };
  /** A page laid on the street, going up from the top as a morning comes. */
  const down = (k: G) => {
    if (d.dawn <= 0) return void g.drawImage(k.canvas, 0, 0);
    for (let y = 0; y < view.h; y += 12) {
      const a = left(d.dawn, y);
      if (a <= 0) continue;
      g.globalAlpha = a;
      g.drawImage(k.canvas, 0, y, view.w, 12, 0, y, view.w, 12);
    }
    g.globalAlpha = 1;
  };

  // Over what stands on the street.
  if (deep > 0.01 || w.night(camX) + w.night(camX + view.w) > 0) {
    const s = page(0);
    const c = overStreet(w);
    const first = Math.floor(camY / OVER_H) * OVER_H - camY;
    const night = (y1: number, y2: number) => {
      for (let y = first; y < y2; y += OVER_H) if (y + OVER_H > y1) lay(s, c, from - camX, y, 1, false);
    };
    night(0, view.h);
    open(s, 1);
    s.globalCompositeOperation = "destination-out";
    s.drawImage(spill(), at.hx + f * 24 - 60, at.hy - 62);
    s.drawImage(cone("cut", f, CUT), at.left, at.top);
    // The boards catch the light: their words can always be read.
    for (const b of d.boards) (s.fillStyle = "rgba(0, 0, 0, 0.75)"), s.fillRect(b.x - camX, b.y - camY, b.w, b.h);
    s.globalCompositeOperation = "source-over";
    // It lies on the ground and on what faces him, and does not go down into the soil.
    for (const q of reached(d.map, at, f, 40)) {
      const a = f > 0 && q.face ? Math.max(q.x0, q.edge + FACE) : q.x0;
      const b = f < 0 && q.face ? Math.min(q.x1, q.edge - FACE) : q.x1;
      const end = Math.min(view.h, q.y + q.deep);
      const strip = (x0: number, x1: number, y1: number, y2: number, k: number) => {
        if (x1 <= x0 || y2 <= y1) return;
        // The night as it was there, the more of it the deeper.
        s.globalAlpha = k;
        for (let y = first; y < y2; y += OVER_H) {
          const v0 = Math.max(y1, y);
          const v1 = Math.min(y2, y + OVER_H);
          const u0 = Math.max(x0, from - camX);
          const u1 = Math.min(x1, from + w.wide - camX);
          if (v1 > v0 && u1 > u0) s.drawImage(c, u0 + camX - from, v0 - y, u1 - u0, v1 - v0, u0, v0, u1 - u0, v1 - v0);
        }
        s.globalAlpha = 1;
      };
      strip(a, b, q.y + 3, q.y + 6, 0.4);
      strip(a, b, q.y + 6, q.y + TURF + 1, 0.7);
      // An edge less than a face's depth inside the reach: all there is of it is its face. (A canvas clears a negative width the other way round.)
      if (b > a) s.clearRect(a, q.y + TURF + 1, b - a, end - q.y - TURF - 1);
      strip(a, b, q.y + TURF + 1, end, 1);
      if (!q.face) continue;
      for (const [e0, e1, k] of [[2, 5, 0.4], [5, FACE, 0.7]] as const) strip(f > 0 ? q.edge + e0 : q.edge - e1, f > 0 ? q.edge + e1 : q.edge - e0, q.y + 3, end, k);
    }
    g.globalCompositeOperation = "source-atop";
    down(s);
  }

  // Behind the street: what glows in the air, and under it the wood and the sky's veil.
  g.globalCompositeOperation = "destination-over";
  d.air?.(g, at);
  const b = page(1);
  const k = Math.min(1, deep / FULL);
  if (k > 0) {
    const v = whole(veil());
    b.globalAlpha = k;
    if (y0 > 0) (b.fillStyle = rgba(DEEP, 0.62)), b.fillRect(0, 0, view.w, y0);
    b.drawImage(v, 0, y0);
    const foot = y0 + WOOD_H;
    if (foot < view.h) (b.fillStyle = rgba(DEEP, 0.34)), b.fillRect(0, foot, view.w, view.h - foot);
    b.globalAlpha = 1;
  }
  lay(b, wood(w), from - camX, y0, 1, false);
  const foot = y0 + WOOD_H;
  if (foot < view.h) {
    // Under the floor (a pit, a bog's bed): as deep as over it.
    b.globalAlpha = Math.max(0, w.night(him.x)) / FULL;
    b.fillStyle = rgba(DEEP, 0.84);
    b.fillRect(0, foot, view.w, view.h - foot);
    b.globalAlpha = 1;
  }
  open(b, 0.6);
  g.globalCompositeOperation = "destination-over";
  down(b);
  g.globalCompositeOperation = "source-over";
}

/** The mist in the cone in the `n`th of its eight pictures: thickest by the lamp, going out before the cone does. */
const mist = (n: number): [string, readonly string[], (b: number, x: number, y: number) => number] => {
  const turn = (n / 8) * Math.PI * 2;
  const [cos, sin] = [Math.cos(turn) * 0.4, Math.sin(turn) * 0.4];
  return [`mist ${n}`, stepsOf(LAMPLIGHT, 8, 0.46, 0.035), (b, x, y) => {
    const m = wave(x / 23 + cos + y / 31, 4) * 0.6 + wave(x / 9 - sin + y / 6, 9) * 0.4;
    return b ** 1.3 * (0.55 + 0.6 * m) * Math.max(0.08, 1 - x / 128);
  }];
};
/** The lamp's light seen in the air ahead of him: mist drifting through the cone, thicker low down. For `Dark.air`. */
export function lampMist(g: G, at: ReturnType<typeof lampAt>, f: number, t: number, a = 1) {
  const k = Math.floor(t / 14) % 8;
  g.globalAlpha = a;
  g.drawImage(cone(mist(k)[0], f, mist(k)[1], mist(k)[2]), at.left, at.top);
  g.globalAlpha = 1;
  // The picture after this one is known: a strip of it is painted each frame, and it is whole when it is due.
  if (t % 14) soon(ahead(...mist((k + 1) % 8)));
}
/** Whether a screen point is in the lamp's cone, and how much of it there is there. */
export const inLamp = (at: ReturnType<typeof lampAt>, f: number, x: number, y: number) => beam((x - at.hx) * f, y - at.hy);

/** A soft glow behind the street round a small light. For `Dark.air`. */
export function halo(g: G, key: string, colour: string, most: number, r: number, x: number, y: number, a = 1) {
  const c = whole(glow(key, r, stepsOf(colour, 4, most), 1, 0.06));
  g.globalAlpha = a;
  g.drawImage(c, Math.round(x) - r, Math.round(y) - r);
  g.globalAlpha = 1;
}
