// Light that falls (order 124, ADR 0102). A place's sun, moon, lamps and windows were things; here their light falls on something: a
// glow round the source in the sky, shafts through the air, a lit edge on what faces the light and shade on what does not, shade laid on
// the ground in the shape of what casts it, a window's light laid out with its bars, a road of light on water, dapple, a caustic net.
//
// One system: this file is the tools, `alive/falls.ts` the first level's use of them; every other level names its light in its own file
// (`LevelDef.falls`, a `Fall` an hour) and calls the tools with what is its own. The page calls `fallen` three times a frame:
//   0  once the layers behind the street are drawn: the sky's glow, the water far out, the lit edges of the layers, the shafts;
//   1  on the street once its backdrop is drawn, before the boards and the tiles: walls, crowns, roofs, windows;
//   2  on the street once the tiles are drawn, before anything that moves, hurts or is taken: the ground.
// So nothing of it lies over a word, a board, the bar, the pad, him or anything he reads; what light touches him is feel's (`onHim`).
// Everything is laid after the hour's tint, in its own colour, and only on what is already painted where it must not stand in the air.
//
// Painted once and copied (ADR 0036): `sheet`s, kept for the place shown and let go with it. What is cast is copied live from the canvas
// it is cast by, so shade always has the shape of what stands there.
//
// Off (`falling.on = false`, `?debug&nolight`), every picture is as before order 124.
import { TILE } from "@larshansen/pixelkit/config";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { R, ctx, layerOrigin, lights, target, view } from "@larshansen/pixelkit/paint";
import type { Stage } from "@larshansen/pixelkit/stage";
import { FINISH } from "@larshansen/pixelkit/kept";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import type { Fall, LevelDef, View } from "../levels/types";
import { LIP, lipPaint, lipSides } from "../render/tiles";
import { quality } from "../view";
import { DRESS } from "./ground";
import { letGo } from "./shelf";
import { drawnOn } from "./drawnon";
import { RISE } from "./midground";
import { farDown, standsAt } from "../render/farpass";

export const falling = { on: typeof location === "undefined" || !((q) => q.has("debug") && q.has("nolight"))(new URLSearchParams(location.search)) };

type G = CanvasRenderingContext2D;
export type Rgb = readonly [number, number, number];

/** A colour's three channels. */
export const rgbOf = (hex: string): Rgb => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
export const rgba = (hex: string, a: number) => {
  const [r, g, b] = rgbOf(hex);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
};

/** The last numbers `rnd` was asked for, each at a place of its own: along a row a sheet asks the same two again and again (order 125). */
const [askedA, askedB, gave] = [0, 1, 2].map(() => new Float64Array(1024).fill(NaN));
/** A number from 0 to 1 for whole numbers, the same every visit. */
export const rnd = (a: number, b = 0) => {
  const at = (a * 31 + b * 197) & 1023;
  if (askedA[at] === a && askedB[at] === b) return gave[at];
  const n = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  askedA[at] = a;
  askedB[at] = b;
  return (gave[at] = n - Math.floor(n));
};
/** Slow, smooth noise along a line (0 to 1). */
export const wave = (x: number, seed = 0) => {
  const i = Math.floor(x);
  const f = x - i;
  const k = f * f * (3 - 2 * f);
  return rnd(i, seed) * (1 - k) + rnd(i + 1, seed) * k;
};

// --- What is painted once -----------------------------------------------------------------------------------------------------------------
interface Shelf {
  place: string;
  kept: Map<string, HTMLCanvasElement>;
}
/** A level's and the line map's: he goes out to the map and in again, and finds the level's as they were (order 126). */
const level: Shelf = { place: "", kept: new Map() };
const lineMap: Shelf = { place: "", kept: new Map() };
let { kept } = level;
/** The canvases kept now, by name, and their size (for the tools and the tests: under four megapixels together). */
export const sheets = () => [level, lineMap].flatMap((s) => [...s.kept]).map(([k, c]) => [k, c.width, c.height] as const);

const canvas = (w: number, h: number) => {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
};

/**
 * A piece of light or shade, painted once for the place shown: `at` gives each pixel's step (0 none, 1 the faintest), each step its colour
 * with how much of it lies there. A few clean steps with drawn edges, never a smooth gradient (the grain of ADR 0045).
 */
export function sheet(key: string, w: number, h: number, steps: readonly string[], at: Painter["at"], flat?: Painter["flat"]): HTMLCanvasElement {
  const c = kept.get(key);
  if (c) return c;
  const made = canvas(w, h);
  if (w > STRIP * 2) unpainted.set(made, { steps, at, flat, got: new Uint8Array(Math.ceil(w / STRIP)) });
  else painting(made, 0, w, { steps, at, flat });
  kept.set(key, made);
  return made;
}
/** A wide sheet is painted a strip of its columns at a time, when they are first copied (order 125): who copies one says which first (`need`). */
const STRIP = 32;
interface Painter {
  steps: readonly string[];
  at: (x: number, y: number) => number;
  /** The step a whole row has from column `a` up to `b` where that is known without asking each pixel; less than nothing: ask. */
  flat?: (y: number, a: number, b: number) => number;
}
const unpainted = new WeakMap<HTMLCanvasElement, Painter & { got: Uint8Array }>();
/** Sees that a sheet's columns from `a` up to `b` are painted. */
function need(c: HTMLCanvasElement, a: number, b: number) {
  const u = unpainted.get(c);
  if (!u) return;
  const last = Math.min(u.got.length, Math.ceil(b / STRIP));
  for (let i = Math.max(0, Math.floor(a / STRIP)); i < last; i++) {
    if (u.got[i]) continue;
    let end = i + 1;
    while (end < last && !u.got[end]) end++;
    painting(c, i * STRIP, Math.min(c.width, end * STRIP), u);
    u.got.fill(1, i, end);
    i = end - 1;
  }
  if (u.got.every(Boolean)) unpainted.delete(c);
}
/** A sheet painted whole, for one that is copied by hand and is never wider than a view. */
export const whole = (c: HTMLCanvasElement) => (need(c, 0, c.width), c);
/** What a sheet's painter asks of a column alone, worked out once for it: a sheet is painted along its rows. */
export function byColumn<T>(of: (x: number) => T): (x: number) => T {
  const got: T[] = [];
  return (x) => (got[x] ??= of(x));
}
/** A sheet that will be laid some frames from now, painted a strip a call until it is whole; whether there was one to paint. */
export function soon(c: HTMLCanvasElement): boolean {
  const i = unpainted.get(c)?.got.indexOf(0) ?? -1;
  if (i >= 0) need(c, i * STRIP, Math.min(c.width, (i + 1) * STRIP));
  return i >= 0;
}
/** The same sheet the other way round, copied from the first. */
export function turned(key: string, c: HTMLCanvasElement): HTMLCanvasElement {
  const was = kept.get(key);
  if (was) return was;
  const made = canvas(c.width, c.height);
  const g = made.getContext("2d")!;
  g.imageSmoothingEnabled = false;
  g.translate(c.width, 0);
  g.scale(-1, 1);
  g.drawImage(whole(c), 0, 0);
  kept.set(key, made);
  return made;
}
/** Columns `a` up to `b` of a sheet, painted. */
function painting(c: HTMLCanvasElement, a: number, b: number, { steps, at, flat }: Painter) {
  const g = c.getContext("2d")!;
  // Each pixel asked once; its runs of one step, joined down the rows where the next row's is the same, a rectangle each. None lies over
  // another, so a step's can be painted together: a colour set once.
  const rects: number[][] = steps.map(() => []);
  const above = new Int32Array(b).fill(-1);
  for (let y = 0; y < c.height; y++) {
    const all = flat ? flat(y, a, b) : -1;
    for (let x = a, s = all >= 0 ? all : at(a, y) | 0; x < b; ) {
      const from = x;
      const was = s;
      if (all >= 0) x = b;
      else while (++x < b && (s = at(x, y) | 0) === was);
      const i = above[from];
      above.fill(-1, from, x);
      if (was <= 0) continue;
      const q = rects[Math.min(was, steps.length) - 1];
      if (i >= 0 && q[i] === from && q[i + 2] === x - from && q[i + 1] + q[i + 3] === y) q[i + 3]++, (above[from] = i);
      else (above[from] = q.length), q.push(from, y, x - from, 1);
    }
  }
  rects.forEach((q, i) => {
    g.fillStyle = steps[i];
    for (let k = 0; k < q.length; k += 4) g.fillRect(q[k], q[k + 1], q[k + 2], q[k + 3]);
  });
}

/** `n` steps of one colour up to `most`: even to the eye. */
export const stepsOf = (hex: string, n: number, most: number, from = most / n) => Array.from({ length: n }, (_, i) => rgba(hex, +(from + ((most - from) * i) / Math.max(1, n - 1)).toFixed(3)));

let spare: G | null = null;
/** A spare canvas the size of the view, cleared where asked. */
function scratch(h = view.h): G {
  if (!spare || spare.canvas.width !== view.w || spare.canvas.height !== view.h) spare = canvas(view.w, view.h).getContext("2d")!;
  spare.setTransform(1, 0, 0, 1, 0, 0);
  spare.globalCompositeOperation = "source-over";
  spare.globalAlpha = 1;
  spare.imageSmoothingEnabled = false;
  spare.clearRect(0, 0, view.w, h);
  return spare;
}

// --- Where things are ---------------------------------------------------------------------------------------------------------------------
/** What a place's light is given each frame. */
export interface Lit {
  v: View;
  def: LevelDef;
  map: TileMap;
  phase: Phase;
  /** The light's own time (still with reduced motion, and at a rung that has dropped what moves). */
  t: number;
  /** Whether what moves is drawn (rung 3 and up), and what is small (rung 2 and up). */
  lively: boolean;
  /** The row of the screen he stands at (his middle's; not where he is in a jump). */
  him: number;
  /** The screen is held upright. */
  tall: boolean;
  stage: Stage;
  /** The far layers kept from an earlier frame (rung 2 and under): nothing may be laid on them again. */
  keep?: ReadonlySet<number>;
}

/** The screen row of world y `wy` on a far layer at `f` of the camera's speed (its share of the vertical, ADR 0063). */
export const farRow = (wy: number, f: number) => wy - view.camY - (view.reduced ? 0 : Math.round((1 - f) * RISE.now));

/**
 * The screen row of what a level itself puts at the world row `at()` on a far layer, where it reckons with how far he has climbed
 * (`climbed`): asked with the camera as the layer was drawn (`farPass` in main.ts).
 */
export function farAt(l: Lit, f: number, at: () => number) {
  const down = farDown(standsAt(l.v), l.def);
  const was = { camY: view.camY, camYf: view.camYf };
  const by = down + (view.reduced ? 0 : Math.round((1 - f) * RISE.now));
  view.camY += by;
  view.camYf += by;
  const y = at() - view.camY + down;
  Object.assign(view, was);
  return Math.round(y);
}

/** A stretch of ground seen from above: world x from `x0` to `x1`, its top at world y `y`, and how far down it is ground. */
export interface Top {
  x0: number;
  x1: number;
  y: number;
  deep: number;
}
const RIM_ROWS = 24;
/** What a map shows from one tile's view of it is looked up once, not every frame: a map's ground and water stand where they are. */
const seenFrom = new Map<string, readonly Top[]>();
let from: { map: TileMap | null; at: string } = { map: null, at: "" };
function found(map: TileMap, what: string, look: () => Top[]): readonly Top[] {
  const at = `${Math.floor(view.camX / TILE)} ${Math.floor((view.camX + view.w) / TILE)} ${Math.floor(view.camY / TILE)} ${Math.floor((view.camY + view.h) / TILE)}`;
  if (from.map !== map || from.at !== at) {
    from = { map, at };
    seenFrom.clear();
  }
  let t = seenFrom.get(what);
  if (!t) seenFrom.set(what, (t = look()));
  return t;
}
/** Every stretch of solid ground's top in view, water's bed left out: where light and shade can lie. */
export function tops(map: TileMap, only = ""): readonly Top[] {
  return found(map, `tops ${only}`, () => topsNow(map, only));
}
function topsNow(map: TileMap, only: string): Top[] {
  const out: Top[] = [];
  const c0 = Math.max(0, Math.floor(view.camX / TILE) - 1);
  const c1 = Math.min(map.cols - 1, Math.floor((view.camX + view.w) / TILE) + 1);
  const r0 = Math.max(0, Math.floor(view.camY / TILE) - 1);
  const r1 = Math.min(map.rows - 1, Math.floor((view.camY + view.h) / TILE));
  let open: (Top | undefined)[] = [];
  // A crate stands on the ground, and is none.
  const solid = (c: number, r: number) => map.isSolid(c, r) && map.tileAt(c, r) !== "B";
  for (let c = c0; c <= c1; c++) {
    // A wall that begins over the view goes down in its shade all the same.
    let from = r0;
    while (from > 0 && from > r0 - RIM_ROWS && solid(c, from)) from--;
    const last = open;
    open = [];
    for (let r = from; r <= r1; r++) {
      const top = solid(c, r) && (r === 0 || (!solid(c, r - 1) && !map.isWater(c, r - 1))) && (!only || only.includes(map.tileAt(c, r)));
      const was = last[r];
      if (!top) continue;
      let deep = 1;
      while (deep < RIM_ROWS && (r + deep >= map.rows || solid(c, r + deep))) deep++;
      if (was && was.deep === deep * TILE) {
        was.x1 = (c + 1) * TILE;
        open[r] = was;
        continue;
      }
      out.push((open[r] = { x0: c * TILE, x1: (c + 1) * TILE, y: r * TILE, deep: deep * TILE }));
    }
  }
  return out;
}

// --- Tools --------------------------------------------------------------------------------------------------------------------------------
/** What stands on a canvas between two rows turned one flat colour (never "source-in": that goes over the whole canvas each time). */
function dye(g: G, colour: string, y0: number, y1: number, x0 = 0, x1 = view.w) {
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = colour;
  g.fillRect(x0, y0, x1 - x0, y1 - y0);
  g.globalCompositeOperation = "source-over";
}
/** One colour with how much of it lies there, as a sheet to copy: a see-through rectangle is several times as slow. */
export const flat = (colour: string) => sheet(`flat ${colour}`, view.w, 256, [colour], () => 1);
function fill(g: G, colour: string, x: number, y0: number, w: number, y1: number) {
  const c = flat(colour);
  for (let y = Math.max(0, y0); y < Math.min(view.h, y1); y += 256) {
    const h = Math.min(256, y1 - y);
    if (w > 0 && h > 0) need(c, 0, w), g.drawImage(c, 0, 0, w, h, x, y, w, h);
  }
}

const NOWHERE = { x0: 0, y0: 0, x1: 0, y1: 0 };
/** One colour over all that a canvas shows, from row `y0` to `y1` (nothing where it is empty). */
export function over(g: G, colour: string, y0 = 0, y1 = view.h, x0 = 0, x1 = view.w) {
  const on = drawnOn(g) ?? NOWHERE;
  if (y1 <= y0 || x1 <= x0) return;
  // No more of it than there is something under (order 145), as in the two below.
  const [l, t] = [Math.round(x0), Math.round(y0)];
  const [a, b] = [Math.max(l, on.x0), Math.max(t, on.y0)];
  const [w, h] = [Math.min(l + Math.round(x1 - x0), on.x1) - a, Math.min(t + Math.round(y1 - y0), on.y1) - b];
  g.globalCompositeOperation = "source-atop";
  g.fillStyle = colour;
  if (w > 0 && h > 0) g.fillRect(a, b, w, h);
  g.globalCompositeOperation = "source-over";
}

/** A sheet laid on what a canvas shows (`atop`), or in the air too. */
export function lay(g: G, c: HTMLCanvasElement, x: number, y: number, a = 1, atop = true, w = c.width, h = c.height) {
  x = Math.round(x);
  y = Math.round(y);
  if (a <= 0 || x >= view.w || y >= view.h || x + w <= 0 || y + h <= 0) return;
  need(c, -x, Math.min(w, view.w - x));
  let [u, v] = [0, 0];
  if (atop) {
    const on = drawnOn(g) ?? NOWHERE;
    (u = Math.max(0, on.x0 - x)), (v = Math.max(0, on.y0 - y));
    (w = Math.min(w, on.x1 - x) - u), (h = Math.min(h, on.y1 - y) - v);
    g.globalCompositeOperation = "source-atop";
  }
  g.globalAlpha = a;
  if (w > 0 && h > 0) g.drawImage(c, u, v, w, h, x + u, y + v, w, h);
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
}

/** A sheet that repeats across the view, its own x 0 at screen x `x`. */
export function across(g: G, c: HTMLCanvasElement, x: number, y: number, a = 1, atop = false, x0 = 0, x1 = view.w) {
  const w = c.width;
  y = Math.round(y);
  const on = atop ? (drawnOn(g) ?? NOWHERE) : null;
  if (a <= 0 || y >= view.h || y + c.height <= 0) return;
  const v = on ? Math.max(0, on.y0 - y) : 0;
  const h = (on ? Math.min(c.height, on.y1 - y) : c.height) - v;
  if (on) (x0 = Math.max(x0, on.x0)), (x1 = Math.min(x1, on.x1));
  g.globalAlpha = a;
  if (atop) g.globalCompositeOperation = "source-atop";
  let at = Math.round(x) % w;
  if (at > 0) at -= w;
  for (; at < x1; at += w) {
    const a0 = Math.max(at, x0);
    const a1 = Math.min(at + w, x1);
    if (a1 > a0 && h > 0) need(c, a0 - at, a1 - at), g.drawImage(c, a0 - at, v, a1 - a0, h, a0, y + v, a1 - a0, h);
  }
  g.globalCompositeOperation = "source-over";
  g.globalAlpha = 1;
}

/** The glow round a light: rings, each fainter outward and a little ragged, `r` across its half and `flat` times as high. */
export function glow(key: string, r: number, steps: readonly string[], flat = 1, core = 0): HTMLCanvasElement {
  const h = Math.round(r * flat);
  return sheet(`glow ${key} ${r} ${flat}`, r * 2 + 1, h * 2 + 1, steps, (x, y) => {
    const dx = (x - r) / r;
    const dy = (y - h) / h;
    const a = Math.atan2(dy, dx);
    const d = Math.sqrt(dx * dx + dy * dy) + (wave(((a + Math.PI) / Math.PI) * 9, r) - 0.5) * 0.045;
    if (d >= 1) return 0;
    const k = d <= core ? 1 : 1 - (d - core) / (1 - core);
    return Math.ceil(k * k * steps.length + 0.0001);
  });
}

/** How shafts stand in a place's air (`shafts`). */
export interface Shafts {
  /** Names the sheet. */
  key: string;
  colour: string;
  /** The most of the colour a pixel gets. */
  most: number;
  /** How far a shaft leans: art pixels to the side for each one down; positive, the light comes from the right. */
  lean: number;
  /** The sheet's height; its foot is laid at the ground. */
  h: number;
  /** How many, over a stretch of `span` art pixels, and how wide each may be. */
  n: number;
  span: number;
  wide: readonly [number, number];
  /** Where a shaft may begin and end, as shares of the height (0 the top). */
  from: readonly [number, number];
  to: readonly [number, number];
  seed: number;
}
/**
 * Shafts of light, painted once: each a bundle of fibres one pixel wide that begin where a gap lets them through, brightest just there,
 * and fray out one after another before the ground; uneven in width, strength and length, and in a few steps, so no edge is a gradient.
 */
const beamsOf = (s: Shafts) =>
  Array.from({ length: s.n }, (_, i) => {
    const q = (k: number) => rnd(i * 7 + k, s.seed);
    const w = s.wide[0] + (s.wide[1] - s.wide[0]) * q(1) ** 1.6;
    return { c: ((i + 0.15 + 0.7 * q(2)) * s.span) / s.n, w, p: 0.45 + 0.55 * q(3), a: s.from[0] + (s.from[1] - s.from[0]) * q(4), b: s.to[0] + (s.to[1] - s.to[0]) * q(5) };
  });
let standing: { beams: ReturnType<typeof beamsOf>; s: Shafts; x: number; y: number } | null = null;
let beamsKept: [string, ReturnType<typeof beamsOf>] = ["", []];
/** Stands a place's shafts in the air, the sheet's x 0 at screen x `x`, its foot at row `y`: he is lit as he runs through one (`onHim`). `on`: only on what that canvas shows in these boxes (`within`). */
export function stand(g: G, s: Shafts, x: number, y: number, on?: readonly Box[]) {
  if (on) within(g, shafts(s), x, y - s.h, on);
  else across(g, shafts(s), x, y - s.h);
  if (beamsKept[0] !== s.key) beamsKept = [s.key, beamsOf(s)];
  standing = { beams: beamsKept[1], s, x, y };
}
/** A box on the screen: left, top, right, bottom. */
export type Box = readonly [number, number, number, number];
/** `across`, only on what the canvas shows inside the boxes: a whole view's width of empty air costs a millisecond on the Pi, a few crowns nothing. */
export function within(g: G, c: HTMLCanvasElement, x: number, y: number, boxes: readonly Box[]) {
  const w = c.width;
  x = Math.round(x);
  y = Math.round(y);
  g.globalCompositeOperation = "source-atop";
  for (const b of boxes) {
    const x1 = Math.min(view.w, b[2]);
    const y0 = Math.max(0, y, b[1]);
    const h = Math.min(view.h, y + c.height, b[3]) - y0;
    if (h <= 0) continue;
    for (let a = Math.max(0, b[0]); a < x1; ) {
      const u = (((a - x) % w) + w) % w;
      const n = Math.min(w - u, x1 - a);
      need(c, u, u + n);
      g.drawImage(c, u, y0 - y, n, h, a, y0, n, h);
      a += n;
    }
  }
  g.globalCompositeOperation = "source-over";
}
export function shafts(s: Shafts): HTMLCanvasElement {
  const key = `shafts ${s.key} ${s.h}`;
  const had = kept.get(key);
  if (had) return had;
  const beams = beamsOf(s);
  // Each fibre's strength and length, by where it meets the ground.
  const fib = Array.from({ length: s.span }, (_, u) => {
    const own = 0.72 + 0.28 * wave(u / 2.3, s.seed + 5);
    return beams.flatMap((b) => {
      const d = Math.abs(((u - b.c + s.span * 1.5) % s.span) - s.span / 2) / b.w;
      if (d >= 1) return [];
      return [{ p: b.p * own * (d < 0.45 ? 1 : 1 - ((d - 0.45) / 0.55) ** 1.4), a: b.a + 0.05 * (rnd(u, s.seed + 9) - 0.5), b: b.b - 0.16 * rnd(u >> 1, s.seed + 11) }];
    });
  });
  const n = 6;
  return sheet(key, s.span, s.h, stepsOf(s.colour, n, s.most, s.most / n), (x, y) => {
    const u = Math.floor(x - s.lean * (s.h - 1 - y));
    const at = y / s.h;
    let k = 0;
    for (const f of fib[((u % s.span) + s.span) % s.span]) {
      if (at < f.a || at > f.b) continue;
      const l = (at - f.a) / (f.b - f.a);
      k += f.p * (l < 0.06 ? l / 0.06 : (1 - (l - 0.06) / 0.94) ** 0.8);
    }
    return Math.floor(Math.min(1, k) * n + 0.25);
  });
}

/** A shape laid down on the ground by the light: how (`cast`). */
export interface Cast {
  /** What is laid down: the shade's colour (none: what stands there itself, upside down, as wet stone holds it), how much of it lies at the caster's foot, and how much of that is gone at its far end (in three steps). */
  colour?: string;
  a: number;
  gone: number;
  /** The canvases it is taken from, farthest first (the street's backdrop alone if not given). */
  from?: readonly HTMLCanvasElement[];
  /** How deep the ground lies toward the viewer: rows of shade under the ground's top. */
  deep: number;
  /** How tall a thing's shade is, for each pixel of its height; and how far it leans aside for each row down (negative: to the left). */
  long: number;
  lean: number;
}
let shape: G | null = null;
let strips: Top[] = [];
let much = 0;
/**
 * The shade of what stands behind the lane, thrown toward the viewer over the ground: the backdrop over each stretch of ground, turned over
 * at its foot, leaning away from the light. The gate's bars, a trunk, a gable, a tooth of the wall: whatever is there, in its shape. Taken
 * here, while only the backdrop stands on the street; `thrown` lays it on the ground once the ground is drawn.
 */
export function cast(l: Lit, g: G, c: Cast) {
  strips = [];
  much = c.a;
  if (!shape || shape.canvas.width !== view.w || shape.canvas.height !== view.h) shape = canvas(view.w, view.h).getContext("2d")!;
  const k = shape;
  k.imageSmoothingEnabled = false;
  const aside = Math.ceil(Math.abs(c.lean) * c.deep) + 1;
  for (const s of tops(l.map)) {
    const y = s.y - view.camY;
    const x0 = Math.max(0, s.x0 - view.camX);
    const x1 = Math.min(view.w, s.x1 - view.camX);
    if (x1 <= x0 || y < 4 || y >= view.h) continue;
    const deep = Math.min(c.deep, s.deep, view.h - y);
    const up = Math.min(y, Math.ceil(deep / c.long));
    k.save();
    k.beginPath();
    k.rect(x0, y, x1 - x0, deep);
    k.clip();
    k.clearRect(x0, y, x1 - x0, deep);
    // Each row up falls `long` rows down, and `lean` aside for each of them.
    const a = Math.max(0, x0 - aside);
    const b = Math.min(view.w, x1 + aside);
    k.setTransform(1, 0, -c.lean * c.long, -c.long, 0, y);
    for (const o of c.from ?? [g.canvas]) k.drawImage(o, a, y - up, b - a, up, a, -up, b - a, up);
    k.setTransform(1, 0, 0, 1, 0, 0);
    if (c.colour) dye(k, c.colour, y, y + deep, x0, x1);
    else {
      // Broken by what falls in it and by the stones' own unevenness.
      const cut = ripples192(c.deep);
      need(cut, 0, 192);
      k.globalCompositeOperation = "destination-out";
      for (let x = -Math.round((((l.t * 0.04 + view.camX) % 192) + 192) % 192); x < x1; x += 192) if (x + 192 > x0) k.drawImage(cut, 0, 0, 192, deep, x, y, 192, deep);
    }
    // Thinner the farther it falls, in two more steps.
    k.globalCompositeOperation = "destination-out";
    k.fillStyle = `rgba(0, 0, 0, ${c.gone / 2})`;
    for (const at of [0.45, 0.75]) k.fillRect(x0, y + Math.round(deep * at), x1 - x0, deep);
    k.restore();
    strips.push({ x0, x1, y, deep });
  }
}
/** Lays what `cast` took on the ground. */
export function thrown(g: G) {
  g.globalAlpha = much;
  for (const s of strips) g.drawImage(shape!.canvas, s.x0, s.y, s.x1 - s.x0, s.deep, s.x0, s.y, s.x1 - s.x0, s.deep);
  g.globalAlpha = 1;
}

/** The ground going down into shade under its top: `steps` of colour, each from so many rows down (its edge a little uneven). */
export function foot(g: G, key: string, ground: readonly Top[], colour: string, steps: readonly (readonly [number, number])[], span = 160, floor = 0) {
  const h = view.h;
  // What stands up from the place's own ground (a wall, a plinth) goes down in shade to it, and the ground under it as the ground beside it.
  if (floor) ground = ground.flatMap((s) => (s.y < floor && s.y + s.deep > floor ? [{ ...s, deep: floor - s.y }, { ...s, y: floor, deep: s.deep - floor + s.y }] : [s]));
  const last = Math.max(280, steps[steps.length - 1][0] + 6);
  const c = sheet(`foot ${key}`, span, last, steps.map(([, a]) => rgba(colour, a)), (() => {
    // Where each step begins in a column, worked out once a column.
    const from = new Float64Array(span * steps.length).fill(NaN);
    return (x: number, y: number) => {
      let k = 0;
      for (let i = 0; i < steps.length; i++) {
        const [d] = steps[i];
        const at = i * span + x;
        if (from[at] !== from[at]) from[at] = d + Math.round((wave(x / 9, d) - 0.5) * 5 + (rnd(x >> 1, d) - 0.5) * 2);
        if (y >= from[at]) k++;
      }
      return k;
    };
  })());
  for (const s of ground) {
    const y = s.y - view.camY;
    const x0 = Math.max(0, s.x0 - view.camX);
    const x1 = Math.min(view.w, s.x1 - view.camX);
    if (x1 <= x0 || y >= h) continue;
    const deep = s.y + s.deep >= view.camY + h || s.deep >= RIM_ROWS * TILE ? h - y : s.deep;
    for (let x = x0; x < x1; ) {
      const u = (((x + view.camX) % span) + span) % span;
      const w = Math.min(span - u, x1 - x);
      const m = Math.min(last, deep);
      if (y + m > 0) need(c, u, u + w), g.drawImage(c, u, 0, w, m, x, y, w, m);
      x += w;
    }
    if (deep > last) fill(g, rgba(colour, steps[steps.length - 1][1]), x0, y + last, x1 - x0, y + deep);
  }
}

/**
 * A sheet that repeats along a slope (world x its own x), in slices `step` wide that follow `surface`; under it `rest` to the view's foot.
 * For ground that is no tile: a sledge run, a stair, a bridge's bow.
 */
export function along(g: G, c: HTMLCanvasElement, surface: (x: number) => number | null, step: number, rest?: string, x0 = -Infinity, x1 = Infinity) {
  const a = Math.max(x0, Math.floor(view.camX / step) * step);
  const b = Math.min(x1, view.camX + view.w);
  for (let x = a; x < b; ) {
    const y0 = surface(x);
    // As many slices as stand at one height go in one copy.
    let n = step;
    while (x + n < b && n < 48 && surface(x + n) === y0 && (((x + n) % c.width) + c.width) % c.width !== 0) n += step;
    if (y0 !== null) {
      const y = y0 - view.camY;
      const u = ((x % c.width) + c.width) % c.width;
      const w = Math.min(n, c.width - u);
      if (y < view.h) need(c, u, u + w), g.drawImage(c, u, 0, w, c.height, x - view.camX, y, w, c.height);
      if (rest && y + c.height < view.h) fill(g, rest, x - view.camX, y + c.height, w, view.h);
    }
    x += n;
  }
}

/**
 * Snow or ground with trees behind it and the sun low behind them: each tree's shade comes down toward the viewer, widest at its foot,
 * boughed along both sides and drawn out to a point, leaning away from the light; between them the last light lies, and under it all the
 * ground goes down into shade in steps. `steps`: the light on the crest, the light between, then the shade from the faintest to the deepest.
 */
export function treeShade(key: string, w: number, h: number, steps: readonly string[], lean: number, n: number, seed: number, reach: readonly [number, number] = [26, 62]): HTMLCanvasElement {
  const m = steps.length - 2;
  const trees = Array.from({ length: n }, (_, i) => ({ c: ((i + 0.15 + 0.7 * rnd(i, seed)) * w) / n, w: 6 + 9 * rnd(i, seed + 1), l: reach[0] + (reach[1] - reach[0]) * rnd(i, seed + 2) ** 1.3 }));
  // Each tree marks its own shade once, row by row round its middle, where every pixel asked every tree (order 125).
  let shaded: Uint8Array | null = null;
  const marked = () => {
    const m = new Uint8Array(w * h);
    for (const t of trees)
      for (let y = 0; y < h && y / t.l < 1; y++) {
        // Boughs: the outline steps in and out every few rows.
        const l = y / t.l;
        const tier = 5 + (t.w > 10 ? 2 : 0);
        const wide = Math.max(0.6, t.w * (1 - l) + ((tier - (y % tier)) / tier) * 2.6 * (1 - l * 0.6) - 1);
        const c = t.c + lean * y;
        for (let i = Math.floor(c - wide - 1); i <= c + wide + 1; i++) {
          const x = ((i % w) + w) % w;
          if (Math.abs((((x - lean * y - t.c) % w) + w * 1.5) % w - w / 2) < wide) m[y * w + x] = 1;
        }
      }
    return m;
  };
  return sheet(`trees ${key}`, w, h, steps, (x, y) => {
    const in_ = (shaded ??= marked())[y * w + x];
    const e = y + (wave(x / 23, seed + 5) - 0.5) * 14 + (wave(x / 6, seed + 6) - 0.5) * 3;
    const deep = Math.max(0, Math.min(m - 1, Math.floor((e - 16) / ((h - 24) / m)) + 1));
    if (in_) return 2 + Math.min(m, Math.max(2, deep + 1));
    if (y < 2) return 1;
    return deep ? 2 + deep : e < 9 ? 2 : 0;
  });
}

/** A sheet laid over every stretch of ground in view, from its top down as far as it is ground; under the sheet `rest`. */
export function cover(g: G, c: HTMLCanvasElement, ground: readonly Top[], rest?: string) {
  for (const s of ground) {
    const y = s.y - view.camY;
    const x0 = Math.max(0, s.x0 - view.camX);
    const x1 = Math.min(view.w, s.x1 - view.camX);
    if (x1 <= x0 || y >= view.h) continue;
    const h = Math.min(c.height, s.deep);
    for (let x = x0; x < x1; ) {
      const u = (((x + view.camX) % c.width) + c.width) % c.width;
      const w = Math.min(c.width - u, x1 - x);
      if (y + h > 0) need(c, u, u + w), g.drawImage(c, u, 0, w, h, x, y, w, h);
      x += w;
    }
    const end = s.y + s.deep >= view.camY + view.h || s.deep >= RIM_ROWS * TILE ? view.h : y + s.deep;
    if (rest && end > y + c.height) fill(g, rest, x0, y + c.height, x1 - x0, end);
  }
}

/** Snow's own glints: single pixels that take the sun one after another as he goes by, never two frames' flicker. */
export function glints(g: G, l: Lit, surface: (x: number) => number | null, colour: string, deep = 20) {
  if (!l.lively) return;
  g.fillStyle = colour;
  for (let i = Math.floor(view.camX / 11); i < (view.camX + view.w) / 11; i++) {
    const x = i * 11 + Math.floor(9 * rnd(i, 61));
    const a = Math.sin(l.t * 0.02 + rnd(i, 63) * 40 + view.camX * 0.04);
    const y = a < 0.7 ? null : surface(x);
    if (y === null) continue;
    g.globalAlpha = (a - 0.7) * 3;
    g.fillRect(x - view.camX, y - view.camY + 3 + Math.floor(deep * rnd(i, 62) ** 2), 1, 1);
  }
  g.globalAlpha = 1;
}

/**
 * The ring round a low winter sun, where the air is full of ice: thin, broken, warm on its inner side, a bright mock sun on each side of it
 * at the sun's own height, a short arc over its top and a pillar of light over and under the sun.
 */
export function halo(key: string, r: number, colours: readonly [string, string, string, string]): HTMLCanvasElement {
  const R = r + 16;
  return sheet(`halo ${key}`, R * 2 + 1, R * 2 + 1, colours, (x, y) => {
    const dx = x - R;
    const dy = y - R;
    const d = Math.hypot(dx, dy);
    const a = Math.atan2(dy, dx);
    const thin = wave(((a + Math.PI) / Math.PI) * 11, 5);
    // The mock suns: short, a tail drawn outward.
    const m = Math.abs(dx) - r;
    if (Math.abs(dy) < 4 - Math.max(0, m) * 0.25 && m > -4 && m < 14) return m < 1 && Math.abs(dy) < 3 ? 4 : m < 6 ? 3 : 2;
    if (Math.abs(dx) < 1.5 && Math.abs(dy) < r * 0.62 && Math.abs(dy) > 9) return Math.abs(dy) < r * 0.4 ? 3 : 2;
    if (d > r - 1.2 && d < r + 0.6) return dy > r * 0.7 ? 0 : thin > 0.3 ? 3 : 2;
    if (d >= r + 0.6 && d < r + 3) return dy > r * 0.55 ? 0 : thin > 0.45 ? 2 : 1;
    // The arc that touches its top, opening upward.
    const up = dy + r - (dx * dx) / 70 + 3;
    if (Math.abs(up) < 1 && Math.abs(dx) < 26) return Math.abs(dx) < 15 ? 3 : 1;
    // Inside the ring the sky is a little darker than outside: only a breath of light outside it.
    return d > r + 3 && d < r + 9 && dy < r * 0.3 && thin > 0.5 ? 1 : 0;
  });
}

/** A bow in a fall's spray, on the side away from the sun: a quarter of a ring, its colours hardly there. */
export function bow(r: number, a: number): HTMLCanvasElement {
  const bands = ["#ffb0a0", "#c0e8d8", "#b8e8f0", "#c0b8f0"].map((c) => rgba(c, a));
  return sheet(`bow ${r}`, r, r, bands, (x, y) => {
    const d = Math.hypot(r - 1 - x, r - 1 - y);
    const k = Math.floor((r - 1 - d) / 2);
    return k < 0 || k > 3 || wave(x / 5 + y / 7, 3) < 0.18 ? 0 : k + 1;
  });
}

/**
 * Low light along a wall from its side: gold on the edge it meets first, breaking up over the stones as it goes in, each stone that stands
 * out lit on that side with a pixel of shade behind it, until the wall is in its own shade. Laid on each wall in view whose side is open to it.
 */
export function rake(g: G, l: Lit, walls: readonly Top[], key: string, lit: string, shade: string, side: 1 | -1, wide = 72, high = 208, where?: (x: number, y: number) => boolean) {
  const c = sheet(`rake ${key}`, wide, high, [rgba(shade, 0.3), rgba(lit, 0.16), rgba(lit, 0.3), rgba(lit, 0.48), rgba(lit, 0.7)], (x, y) => {
    const u = side < 0 ? x : wide - 1 - x;
    const reach = (0.62 + 0.38 * wave(y / 13, 5)) * (1 - (y / high) ** 2 * 0.6);
    const k = 1 - u / (wide * reach);
    if (k <= 0) return 0;
    if (u < 2) return 5;
    // The stones' own faces: courses eight rows high, each stone a little out or in.
    const row = Math.floor(y / 8);
    const off = (row % 2) * 7 + Math.floor(rnd(row, 3) * 4);
    const s = Math.floor((u + off) / 14);
    const out = rnd(s, row + 17);
    const at = (u + off) % 14;
    if (out > 0.45) {
      if (at < 2 && y % 8 > 0) return k > 0.55 ? 5 : k > 0.25 ? 4 : 3;
      if (at === 13) return y % 8 > 1 ? 1 : 0;
      if (y % 8 === 1 && at < 9) return k > 0.4 ? 4 : 3;
    }
    return k > 0.72 ? 4 : k > 0.45 ? 3 : k > 0.18 + 0.2 * out ? 2 : 0;
  });
  for (const s of walls) {
    const edge = side < 0 ? s.x0 : s.x1;
    const beside = side < 0 ? edge - 1 : edge;
    // How far down the wall's side stands open.
    let open = 0;
    while (open < s.deep && !l.map.isSolid(Math.floor(beside / TILE), Math.floor((s.y + open) / TILE))) open += TILE;
    if (!open || beside < 0 || (where && !where(beside, s.y))) continue;
    const w = Math.min(wide, s.x1 - s.x0);
    const h = Math.min(high, open);
    const x = Math.round((side < 0 ? s.x0 : s.x1 - w) - view.camX);
    const y = Math.round(s.y - view.camY);
    if (x < view.w && x + w > 0 && y < view.h && y + h > 0) need(c, 0, wide), g.drawImage(c, side < 0 ? 0 : wide - w, 0, w, h, x, y, w, h);
  }
}

/** A beam from a narrow opening in a wall, falling through a dark room to a patch on its far wall: `run` across, `fall` down, the opening `h` high. */
export function beam(key: string, run: number, fall: number, h: number, steps: readonly string[]): HTMLCanvasElement {
  return sheet(`beam ${key} ${run} ${fall} ${h}`, run, fall + h + 6, steps, (x, y) => {
    const l = x / run;
    const top = l * fall;
    const tall = h + l * 6;
    if (y < top || y >= top + tall) return 0;
    const n = steps.length;
    // The patch where it meets the wall, clean-edged; before it only the lit dust, in fibres.
    if (x >= run - 9 && y >= top + 1) return x >= run - 7 ? n : n - 1;
    const f = wave((y - top) / 1.7, 7) * 0.6 + wave(x / 31 + y / 9, 8) * 0.4;
    return Math.max(0, Math.ceil((n - 2) * (0.35 + 0.65 * f) * (1 - l * 0.45) - 0.2));
  });
}

/** The light of an opening laid down along the ground (`pane`): the window's shape, its bars, spreading and fading as it goes. */
export interface Pane {
  w: number;
  /** Rows of ground it reaches over, and how far it leans aside a row. */
  long: number;
  lean: number;
  /** Upright bars and cross bars. */
  bars: number;
  rows: number;
  steps: readonly string[];
  /** How much wider it is at its far end, art pixels a side. */
  spread?: number;
}
export function pane(p: Pane): HTMLCanvasElement {
  const spread = p.spread ?? 3;
  const off = Math.max(0, -p.lean * p.long) + spread;
  const W = Math.ceil(p.w + Math.abs(p.lean) * p.long + spread * 2);
  return sheet(`pane ${p.w} ${p.long} ${p.lean} ${p.bars} ${p.rows} ${p.steps[0]}`, W, p.long, p.steps, (x, y) => {
    const l = (y + 0.5) / p.long;
    const wide = p.w + spread * 2 * l;
    const u = (x + 0.5 - off - p.lean * y + spread * l) / wide;
    if (u < 0 || u >= 1) return 0;
    // The bars' shade, soft (a pixel) and wider the farther it falls.
    const bar = p.bars ? Math.abs(u * (p.bars + 1) - Math.round(u * (p.bars + 1))) * (wide / (p.bars + 1)) : 9;
    const b = Math.round(u * (p.bars + 1));
    if (b > 0 && b <= p.bars && bar < 0.7) return 0;
    if (p.rows) {
      const q = l ** 0.8 * (p.rows + 1);
      if (Math.round(q) > 0 && Math.round(q) <= p.rows && Math.abs(q - Math.round(q)) * p.long < 0.55 * (p.rows + 1)) return 0;
    }
    const side = Math.min(u, 1 - u) * wide;
    const k = (1 - l) ** 0.75 * p.steps.length;
    return Math.max(0, Math.ceil(k - (side < 1 ? 1 : 0) - (rnd(x, y) > 0.86 && l > 0.6 ? 1 : 0)));
  });
}
/** Where a pane's own left edge at its top stands in its sheet. */
export const paneLeft = (p: Pane) => Math.ceil(Math.max(0, -p.lean * p.long) + (p.spread ?? 3));

/**
 * A road of light on water, from the far shore toward him under the sun or the moon: dashes that lie closer and wider the nearer, each
 * coming and going on its own slow beat. `x` the light's column; rows from `y0` to `y1`; `wide` its half at the far and the near end.
 * Painted in `BEATS` pictures and copied one at a time: hundreds of dashes a frame were the dearest thing here.
 */
const BEATS = 10;
export function road(g: G, t: number, x: number, y0: number, y1: number, wide: readonly [number, number], colours: readonly string[], seed = 1, step = 2, atop = true, a = 1) {
  if (a <= 0) return;
  const y = Math.round(y0);
  const rows = Math.min(view.h, Math.round(y1)) - y;
  if (rows <= 0 || y >= view.h) return;
  // How far it runs changes as he climbs: in strides, so its pictures are few.
  const long = Math.max(8, Math.round(y1 - y0) <= 64 ? Math.round(y1 - y0) : Math.ceil((y1 - y0) / 64) * 64);
  const k = Math.floor(t / 13) % BEATS;
  const half = Math.ceil(Math.max(...wide) * 1.35) + 2;
  const key = `road ${seed} ${step} ${wide} ${long} ${colours[0]} ${k}`;
  let c = kept.get(key);
  if (!c) {
    kept.set(key, (c = canvas(half * 2, long)));
    const p = c.getContext("2d")!;
    // The nearer, the farther apart the waves that catch it.
    for (let i = 0, at = 0; at < long; i++, at += step + Math.floor(at / 56)) {
      const l = at / long;
      const h = wide[0] + (wide[1] - wide[0]) * l;
      const n = Math.min(12, 2 + Math.floor(h / 5));
      for (let m = 0; m < n; m++) {
        const q = rnd(i * 5 + m, seed);
        const beat = 0.5 + 0.5 * Math.sin((k / BEATS) * Math.PI * 2 * (q > 0.6 ? 2 : 1) + q * 40);
        const u = (rnd(m * 3 + i, seed + 2) - 0.5) * 2;
        const s = (1 - Math.abs(u)) * 0.75 + beat * 0.6 - 0.35 - (l > 0.6 ? (l - 0.6) * 1.4 : 0);
        if (s <= 0) continue;
        const w = Math.max(1, Math.round((1 + h * 0.45 * rnd(m + 9, i + seed)) * (0.5 + s)));
        p.fillStyle = colours[Math.min(colours.length - 1, Math.floor(s * colours.length))];
        p.fillRect(Math.round(half + u * h - w / 2 + Math.sin((k / BEATS) * Math.PI * 2 + i) * 0.8), at, w, 1);
      }
    }
  }
  lay(g, c, x - half, y, a, atop, c.width, Math.min(rows, long));
}

/**
 * Patches of light on the ground under crowns: light through leaves is round, so it lies as flat ovals, some together; two sheets go
 * slowly against each other as the crowns move.
 */
export function dapple(key: string, w: number, h: number, steps: readonly string[], seed: number, n: number): HTMLCanvasElement {
  const spots = Array.from({ length: n }, (_, i) => ({ x: ((i + rnd(i, seed)) * w) / n, y: rnd(i, seed + 1) * h, a: 2.5 + 6 * rnd(i, seed + 2) ** 2, s: 0.55 + 0.45 * rnd(i, seed + 3) }));
  // Each oval lights its own pixels, the strongest on each; not each pixel asking every oval.
  let lit: Float64Array | null = null;
  const laid = () => {
    const k = new Float64Array(w * h);
    for (const s of spots) {
      const tall = Math.max(1, s.a * 0.32);
      for (let y = Math.max(0, Math.floor(s.y - tall - 1)); y < Math.min(h, s.y + tall + 1); y++) {
        const dy = Math.abs(y + 0.5 - s.y) / tall;
        for (let i = Math.floor(s.x - s.a - 1); i <= s.x + s.a + 1; i++) {
          const x = ((i % w) + w) % w;
          const dx = Math.abs(((x - s.x + w * 1.5) % w) - w / 2) / s.a;
          const d = dx * dx + dy * dy;
          if (d < 1) k[y * w + x] = Math.max(k[y * w + x], s.s * (d < 0.5 ? 1 : 0.6));
        }
      }
    }
    return k;
  };
  return sheet(`dapple ${key} ${seed}`, w, h, steps, (x, y) => Math.ceil((lit ??= laid())[y * w + x] * steps.length - 0.15));
}

/** The net of light water throws on what stands by it: thin bright lines that meet and part (`k` of `NETS` frames, slowly one into the next). */
export const NETS = 8;
export function net(key: string, w: number, h: number, steps: readonly string[], k: number, cell = 13): HTMLCanvasElement {
  const nx = Math.round(w / cell);
  const ny = Math.max(1, Math.round(h / (cell * 0.6)));
  const turn = (k / NETS) * Math.PI * 2;
  // How far each point of the grid stands from its middle now, once a point (every pixel asks nine).
  const off = new Float64Array(nx * ny * 2).fill(NaN);
  return sheet(`net ${key} ${k}`, w, h, steps, (x, y) => {
    // The distance to the two nearest of a jittered grid of points: bright where they are as near.
    let a = 9;
    let b = 9;
    const gx = (x / w) * nx;
    const gy = (y / h) * ny;
    for (let j = -1; j <= 1; j++)
      for (let i = -1; i <= 1; i++) {
        const cx = Math.floor(gx) + i;
        const cy = Math.floor(gy) + j;
        const wx = ((cx % nx) + nx) % nx;
        const wy = ((cy % ny) + ny) % ny;
        const o = (wy * nx + wx) * 2;
        if (off[o] !== off[o]) {
          const p = rnd(wx * 13 + wy, 3) * Math.PI * 2;
          off[o] = 0.38 * Math.cos(turn + p);
          off[o + 1] = 0.38 * Math.sin(turn + p * 1.7);
        }
        const dx = cx + 0.5 + off[o] - gx;
        const dy = cy + 0.5 + off[o + 1] - gy;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < a) (b = a), (a = d);
        else if (d < b) b = d;
      }
    const e = b - a;
    return e < 0.07 ? steps.length : e < 0.14 ? Math.max(1, steps.length - 1) : e < 0.22 && steps.length > 2 ? 1 : 0;
  });
}

/** Dust that turns bright as it crosses the light: single pixels, each on its own slow way, seen only while `inLight` (0 to 1) says so. */
export function motes(g: G, t: number, n: number, colour: Rgb, most: number, y0: number, y1: number, speed: number, inLight: (x: number, y: number) => number, seed = 3) {
  const o = layerOrigin(speed);
  for (let i = 0; i < n; i++) {
    const w = view.w + 24;
    const x = Math.round(((((rnd(i, seed) * w * 3 + t * (0.04 + 0.05 * rnd(i, seed + 1)) - o) % w) + w) % w) - 12);
    const h = Math.max(1, y1 - y0);
    const y = Math.round(y0 + ((((rnd(i, seed + 2) * h + t * 0.03 * (rnd(i, seed + 3) - 0.35)) % h) + h) % h) + Math.sin(t * 0.02 + i) * 2);
    const a = most * inLight(x, y) * (0.6 + 0.4 * Math.sin(t * 0.03 + i * 2.1));
    if (a < 0.08) continue;
    g.fillStyle = `rgba(${colour[0]}, ${colour[1]}, ${colour[2]}, ${a.toFixed(2)})`;
    g.fillRect(x, y, 1, 1);
  }
}

/** What ripples take out of a picture in water, `n` rows deep: more the farther down, in uneven dashes. */
const ripples192 = (n: number) =>
  sheet(`ripples ${n}`, 192, n, [0.25, 0.5, 1].map((b) => `rgba(0, 0, 0, ${b})`), (x, r) => {
    const e = r / n + (wave(x / 9 + r * 1.7, 3) - 0.5) * 0.3;
    if (wave(x / 14 + rnd(r, 5) * 40, r) < 0.2 + 0.34 * (r / n)) return 3;
    return e > 0.8 ? 3 : e > 0.55 ? 2 : e > 0.3 ? 1 : 0;
  });

/** A part of what the ripples take out of a mirror `n` rows deep is painted, some frames before it is wanted (order 143). */
export const ripplesSoon = (n: number) => soon(ripples192(n));

/**
 * What stands over the row `y` on a canvas, turned over into the water under it: `h` rows of it, `long` times as long, thinning out, broken
 * by ripples that pass slowly through it.
 */
export function mirror(g: G, y: number, h: number, long: number, a: number, t: number, from: HTMLCanvasElement = g.canvas, foot = y, atop = true) {
  y = Math.round(y);
  foot = Math.round(foot);
  const rows = Math.min(Math.ceil(h * long), view.h - y);
  if (foot < h || rows <= 0) return;
  const k = scratch(rows);
  k.setTransform(1, 0, 0, -long, 0, 0);
  k.drawImage(from, 0, foot - h, view.w, h, 0, -h, view.w, h);
  k.setTransform(1, 0, 0, 1, 0, 0);
  const n = Math.ceil(h * long);
  const cut = ripples192(n);
  need(cut, 0, 192);
  k.globalCompositeOperation = "destination-out";
  for (let x = -Math.round((t * 0.05) % 192); x < view.w; x += 192) k.drawImage(cut, x, 0);
  lay(g, k.canvas, 0, y, a, atop, view.w, rows);
}

/** The stretches of open water in view, each with its surface's world y: where he runs over it. */
export const waters = (map: TileMap): readonly Top[] => found(map, "waters", () => watersNow(map));
function watersNow(map: TileMap): Top[] {
  const out: Top[] = [];
  const c0 = Math.max(0, Math.floor(view.camX / TILE));
  const c1 = Math.min(map.cols - 1, Math.floor((view.camX + view.w) / TILE));
  const r0 = Math.max(1, Math.floor(view.camY / TILE));
  const r1 = Math.min(map.rows - 1, Math.floor((view.camY + view.h) / TILE));
  for (let c = c0; c <= c1; c++)
    for (let r = r0; r <= r1; r++) {
      if (!map.isWater(c, r)) continue;
      const last = out[out.length - 1];
      if (last && last.y === r * TILE && last.x1 === c * TILE) last.x1 += TILE;
      else out.push({ x0: c * TILE, x1: (c + 1) * TILE, y: r * TILE, deep: 0 });
      break;
    }
  return out;
}
/** Draws only on the open water in view, each stretch `rows` deep. */
export function onlyWater(g: G, w: readonly Top[], rows: number, draw: (y: number) => void) {
  for (const s of w) {
    // One stretch at a time, and those in view alone: a clip of one rectangle costs nothing, a clip of many is a mask.
    const x0 = Math.max(0, s.x0 - view.camX);
    const x1 = Math.min(view.w, s.x1 - view.camX);
    const y = s.y - view.camY;
    if (x1 <= x0 || y >= view.h || y + rows <= 0) continue;
    g.save();
    g.beginPath();
    g.rect(x0, y, x1 - x0, rows);
    g.clip();
    draw(y);
    g.restore();
  }
}

/**
 * Where the street's own ground does not hide it, the land under the nearer layers (their bank, `alive/midground.ts`) goes down into shade from
 * world y `wy`: a lit edge, then steps with a hillside's uneven line. Nothing is drawn where the ground fills the view.
 */
export function bank(l: Lit, key: string, lit: string, shade: string, most: number, wy: number) {
  let open = view.w;
  // A terrace's thin floor hides nothing of what goes down behind it: only ground that is as deep as the view does.
  for (const s of tops(l.map)) if (s.y - view.camY < view.h - 110 && s.y + s.deep - view.camY > view.h - 110) open -= Math.max(0, Math.min(view.w, s.x1 - view.camX) - Math.max(0, s.x0 - view.camX));
  if (open < view.w * 0.3) return;
  const slope = sheet(`bank ${key}`, 192, 320, [lit, ...stepsOf(shade, 6, most, 0.3)], (x, r) => {
    const e = r + (wave(x / 24, 3) - 0.5) * 22 + (wave(x / 7, 5) - 0.5) * 5;
    return e < 9 ? 1 : e < 20 ? 2 : Math.min(7, 2 + Math.floor((e - 20) / 26));
  });
  for (const f of [0.6, 0.8]) across(l.stage.depth(f), slope, -layerOrigin(f), farRow(wy, f) + 20, 1, true);
}

/**
 * The sun or the moon where it stands in the sky, with its glow: on its side where the place's sky has it (`up` over the horizon at `x`
 * across); upright, where the far ridge would hide it, lifted to `tall` over him, as the far view is, and its disc drawn there.
 */
export interface Sun {
  x: number;
  up: number;
  tall: number;
  r: number;
  colour: string;
  glow: readonly string[];
  /** The glow's half across. */
  wide: number;
}
export function sun(l: Lit, s: Sun): { x: number; y: number } {
  const g = l.stage.g;
  const base = Math.max(10, l.map.height - 4 * TILE - 34 - view.camY - s.up);
  const x = Math.round(view.w * s.x);
  // As he climbs, upright, the sky's own sun goes down behind the far ridge. Then one is drawn above the ridge, coming as the other goes: never
  // two whole. On its side there is no ridge to hide it, and it sinks behind the hills by itself.
  const crest = Math.max(66, l.him - s.tall);
  const k = l.tall ? Math.max(0, Math.min(1, (base - (l.him - 72)) / 20)) : 0;
  const c = glow("sun", s.wide, s.glow, 1, s.r / s.wide);
  if (k < 1) lay(g, c, x - s.wide, base - s.wide, 1 - k, false);
  if (k > 0) {
    lay(g, c, x - s.wide, crest - s.wide, k, false);
    lay(g, glow(`disc ${s.colour}`, s.r, [s.colour], 1, 1), x - s.r, crest - s.r, k, false);
  }
  const y = Math.round(k < 0.5 ? base : crest);
  return { x, y };
}

/** The pools under the lamps of the layer between, on the ground in front of them: flat ovals of their light, a few steps. */
export function pools(g: G, ground: readonly Top[], from: readonly { x: number; y: number; w: number; kind: string }[], steps: readonly string[], half = 26, deep = 13) {
  const c = sheet(`pool ${half} ${deep} ${steps[0]}`, half * 2 + 1, deep, steps, (x, y) => {
    const d = Math.hypot((x - half) / half, (y + 0.5) / deep) + (wave(x / 5, 8) - 0.5) * 0.08;
    return d >= 1 ? 0 : Math.ceil((1 - d) * steps.length);
  });
  for (const w of from) {
    if (w.kind !== "lamp") continue;
    const x = Math.round(w.x + w.w / 2);
    const s = ground.find((q) => x + view.camX >= q.x0 && x + view.camX < q.x1 && q.y - view.camY > w.y);
    if (!s) continue;
    const a = Math.max(x - half, s.x0 - view.camX);
    const b = Math.min(x + half + 1, s.x1 - view.camX);
    if (b > a) need(c, 0, c.width), g.drawImage(c, a - x + half, 0, b - a, Math.min(deep, s.deep), a, s.y - view.camY, b - a, Math.min(deep, s.deep));
  }
}

/** The light off the water, on what stands in it or by it: a net that meets and parts, over the lowest rows of the hulls and the piles. */
export function ripples(l: Lit, g: G, steps: readonly string[], rows: number, w = waters(l.map)) {
  if (!w.length) return;
  const c = net("harbour", 78, rows, steps, l.lively ? Math.floor(l.t / 11) % NETS : 0, 13);
  for (const s of w) across(g, c, s.x0 - view.camX - (s.x0 % 78), s.y - view.camY - rows, 1, true, Math.max(0, s.x0 - view.camX), Math.min(view.w, s.x1 - view.camX));
}

/** The sun down in the water he runs over, where it is seen from the side: shafts from the surface that sway, thin out and are gone before the bed. */
export function sunken(l: Lit, g: G, colour: string, most: number, lean: number, rows: number, w = waters(l.map)) {
  if (!w.length) return;
  const h = rows;
  const c = shafts({ key: "sunken", colour, most, lean, h, n: 13, span: 280, wide: [1.5, 8], from: [0, 0.03], to: [0.45, 1], seed: 77 });
  const sway = l.lively ? Math.sin(l.t * 0.009) * 3 : 0;
  onlyWater(g, w, rows, (y) => across(g, c, sway - view.camX, y));
}

/** What is lit over the water he runs over, turned over in it: each window's colour in broken dashes, under it. */
export function inWater(l: Lit, g: G, colour: string, w = waters(l.map)) {
  g.fillStyle = colour;
  for (const q of windows) {
    if (q.own || q.h < 3 || q.w < 3) continue;
    const at = q.x + q.w / 2;
    const s = w.find((k) => at >= k.x0 && at < k.x1 && k.y >= q.y && k.y - q.y < 70);
    if (!s) continue;
    for (let i = 0; i < 18; i += 2) {
      const n = Math.max(1, Math.round(q.w * (0.9 - i * 0.035) - 2 * rnd(i, 5)));
      g.globalAlpha = 1 - i / 20;
      g.fillRect(Math.round(q.x + (q.w - n) / 2 + Math.sin(l.t * 0.04 + i * 1.3) * (0.5 + i * 0.07)) - view.camX, s.y - view.camY + 2 + i, n, 1);
    }
  }
  g.globalAlpha = 1;
}

// --- What faces the light -------------------------------------------------------------------------------------------------------------------
/**
 * How the pieces of a layer take the light (`Fall.edges`): a lit edge a pixel wide on the side the light comes from, a softer band inside
 * it, and the side away from it going into shade in two steps, painted once on a copy of each piece (a tree, a house, a statue), so it
 * costs nothing a frame.
 */
export interface Edges {
  /** From the right (1) or the left (-1); from above too (`top`: the crowns' and the roofs' tops are lit). */
  side: 1 | -1;
  top?: boolean;
  lit: string;
  /** The band inside the edge, and how wide. */
  soft?: readonly [string, number];
  /** The shade on the side away, each a colour and how wide. */
  shade?: readonly (readonly [string, number])[];
  /** Under what stands out (a cornice, a sill, an awning: any pale run over something darker) a line of shade, two pixels deep. */
  under?: string;
}
export type Layer = "sky" | "far" | "mid" | "between" | "back";
/** A piece wider than this is a stretch of something longer, laid end to end: its ends are not edges. */
const STRETCH = 150;

let small: G | null = null;
/** `of`: the piece here is columns `at` on of a wider one (`whole` wide), whose ends are the only ones that are edges (order 125). */
function finish(g: G, x: number, y: number, w: number, h: number, e: Edges, at = 0, whole = w) {
  if (!small || small.canvas.width < w || small.canvas.height < h) small = canvas(Math.max(w, small?.canvas.width ?? 96), Math.max(h, small?.canvas.height ?? 96)).getContext("2d")!;
  const s = small;
  const src = g.canvas;
  const m = g.getTransform();
  // A band `n` wide along one side, in `colour`: the piece less itself moved that far.
  const band = (colour: string, dx: number, dy: number) => {
    s.globalCompositeOperation = "source-over";
    s.clearRect(0, 0, w, h);
    s.drawImage(src, x, y, w, h, 0, 0, w, h);
    // This only takes away, so what it reaches past the piece on this canvas is no matter: each piece clears its own room first.
    s.globalCompositeOperation = "destination-out";
    s.drawImage(src, x, y, w, h, dx, dy, w, h);
    const [r, g_, b, a] = colour.slice(5, -1).split(",");
    dye(s, `rgb(${r}, ${g_}, ${b})`, 0, h, 0, w);
    if (whole > STRETCH && dx) s.clearRect(dx > 0 ? -at : whole - at + dx, 0, Math.abs(dx), h);
    g.globalCompositeOperation = "source-atop";
    g.globalAlpha = Number(a);
    g.drawImage(s.canvas, 0, 0, w, h, x, y, w, h);
    g.globalAlpha = 1;
    g.globalCompositeOperation = "source-over";
  };
  g.setTransform(1, 0, 0, 1, 0, 0);
  if (e.under && h > 30 && whole > 16) {
    const d = g.getImageData(x, y, w, h).data;
    const lum = new Float64Array(w * h);
    for (let i = 0, k = 0; k < lum.length; i += 4, k++) lum[k] = d[i + 3] < 200 ? -1 : d[i] * 0.3 + d[i + 1] * 0.59 + d[i + 2] * 0.11;
    g.fillStyle = e.under;
    for (let r = 1; r < h - 2; r++)
      for (let k = 0; k < w; ) {
        let n = 0;
        while (k + n < w && lum[(r - 1) * w + k + n] - lum[r * w + k + n] > 13 && lum[r * w + k + n] >= 0) n++;
        if (n >= 4) {
          g.fillRect(x + k, y + r, n, 1);
          g.fillRect(x + k, y + r + 1, n - 1, 1);
        }
        k += n + 1;
      }
  }
  for (const [colour, n] of e.shade ?? []) band(colour, e.side * n, 0);
  if (e.soft) band(e.soft[0], -e.side * e.soft[1], e.top ? 1 : 0);
  band(e.lit, -e.side, e.top ? 1 : 0);
  g.setTransform(m);
}

const dressed = new Map<string, NonNullable<typeof DRESS.now> & { tag: string; e: Edges }>();
/** How far into a piece from any of its columns the finish looks: its widest band, and the run of four that makes a line of shade. */
const reachOf = (e: Edges) => Math.max(1, e.soft?.[1] ?? 0, ...(e.shade ?? []).map((s) => s[1])) + 5;
/** A stretch of a large piece finished as the whole of it would be (order 125, `inParts` in `alive/ground.ts`): columns a to b, worked out from the plain piece `reach` further each way. */
let stretch: G | null = null;
function finishPart(plain: HTMLCanvasElement, c: HTMLCanvasElement, a: number, b: number, e: Edges, reach: number) {
  const l = Math.max(0, a - reach);
  const w = Math.min(plain.width, b + reach) - l;
  const h = plain.height;
  if (!stretch || stretch.canvas.width < w || stretch.canvas.height < h) stretch = canvas(Math.max(w, stretch?.canvas.width ?? 0), Math.max(h, stretch?.canvas.height ?? 0)).getContext("2d")!;
  stretch.clearRect(0, 0, w, h);
  stretch.drawImage(plain, l, 0, w, h, 0, 0, w, h);
  finish(stretch, 0, 0, w, h, e, l, plain.width);
  c.getContext("2d")!.drawImage(stretch.canvas, a - l, 0, b - a, h, a, 0, b - a, h);
}
/** From here the pieces drawn take the light of this layer of the place (none: as they were painted). */
export function dress(def: Pick<LevelDef, "id" | "falls"> | null, phase: Phase, layer: Layer) {
  const e = def && fallOf(def, phase)?.edges?.[layer];
  if (!e || typeof document === "undefined") {
    DRESS.now = null;
    FINISH.tag = "";
    FINISH.done = undefined;
    return;
  }
  const tag = `${def.id} ${phase} ${layer} `;
  let d = dressed.get(tag);
  if (!d) {
    // One place's pieces are kept at a time, and the line map's beside them.
    for (const [k, o] of dressed)
      if (!k.startsWith(`${def.id} ${phase}`) && k.startsWith("kart ") === (def.id === "kart")) {
        dressed.delete(k);
        o.kept.forEach(letGo);
        for (const p of o.parts.values()) letGo(p.c);
      }
    const reach = reachOf(e);
    dressed.set(
      tag,
      (d = {
        kept: new Map(),
        tag,
        e,
        done(plain) {
          const c = canvas(plain.width, plain.height);
          const g = c.getContext("2d")!;
          g.drawImage(plain, 0, 0);
          finish(g, 0, 0, c.width, c.height, e);
          return c;
        },
        parts: new Map(),
        part: (plain, c, a, b) => finishPart(plain, c, a, b, e, reach),
        reach
      })
    );
  }
  DRESS.now = d;
  FINISH.tag = tag;
  FINISH.done = (g, x, y, w, h) => finish(g, x, y, w, h, e);
}
let shown: [Parameters<typeof dress>[0], Phase] = [null, "day"];
/** The sky's own pieces (its clouds) take their light apart from the far land's, which is drawn next. */
export const skyDressed = <T>(draw: () => T, def?: NonNullable<Parameters<typeof dress>[0]>, phase?: Phase): T => {
  if (def) shown = [def, phase!];
  dress(shown[0], shown[1], "sky");
  const made = draw();
  dress(shown[0], shown[1], "far");
  return made;
};

/**
 * The air on the light's side: steps of its colour round where it stands, wide and low, thinning away; laid behind the shafts so a whole
 * side of the view is warmer than the other. A sheet as wide as the view, `h` rows, its foot at the ground.
 */
export function wash(key: string, colour: string, most: number, side: number, h: number, n = 5): HTMLCanvasElement {
  return sheet(`wash ${key}`, view.w, h, stepsOf(colour, n, most), (x, y) => {
    const dx = Math.abs(x / view.w - side) * 1.5;
    const dy = 1 - y / h;
    const r = Math.sqrt(dx * dx + dy * dy * 0.9);
    // Well inside a step its edge's own wave cannot matter, and is not asked.
    const sure = Math.ceil((1.026 - r) * n);
    if (sure === Math.ceil((0.962 - r) * n)) return Math.max(0, sure);
    const d = r + (wave((x + y * 0.6) / 17, n) - 0.5) * 0.05 + ((x + y * 2) % 4 === 0 ? 0.012 : 0);
    return d >= 1 ? 0 : Math.ceil((1 - d) * n);
  });
}

/** The shade of crowns on the ground, with the light that comes through between the leaves left open in it: `steps` a lighter and a darker shade. */
export function leaves(key: string, w: number, h: number, steps: readonly string[], seed: number, open = 0.42): HTMLCanvasElement {
  const holes = Array.from({ length: Math.round((w * h * open) / 26) }, (_, i) => ({ x: rnd(i, seed) * w, y: rnd(i, seed + 1) * (h + 2) - 1, a: 1.6 + 4.4 * rnd(i, seed + 2) ** 2 }));
  // Each hole marks the pixels it opens, not each pixel asking every hole (there are hundreds): the same test, where it can be true.
  let open_: Uint8Array | null = null;
  const marked = () => {
    const m = new Uint8Array(w * h);
    for (const s of holes) {
      const tall = Math.max(1, s.a * 0.36);
      for (let y = Math.max(0, Math.floor(s.y - tall - 1)); y < Math.min(h, s.y + tall + 1); y++) {
        const dy = Math.abs(y + 0.5 - s.y) / tall;
        for (let i = Math.floor(s.x - s.a - 1); i <= s.x + s.a + 1; i++) {
          const x = ((i % w) + w) % w;
          const dx = Math.abs(((x - s.x + w * 1.5) % w) - w / 2) / s.a;
          if (dx * dx + dy * dy < 1) m[y * w + x] = 1;
        }
      }
    }
    return m;
  };
  return sheet(`leaves ${key}`, w, h, steps, (x, y) => {
    // Under the thick of a crown darker; between two crowns the shade thins and is gone.
    const thick = wave(x / 34, seed) * 0.7 + wave(x / 13, seed + 4) * 0.3;
    if (thick < 0.33 || (open_ ??= marked())[y * w + x]) return 0;
    return thick > 0.55 && y < h * 0.75 ? 2 : 1;
  });
}

/**
 * Open ground farther in, seen low: shade lies over it but where the light comes down between what stands there, in leaning fields of
 * uneven width. `steps`: the shade's edge, and the shade.
 */
export function fields(key: string, w: number, h: number, steps: readonly string[], lean: number, n: number, open: number, seed: number): HTMLCanvasElement {
  const gaps = Array.from({ length: n }, (_, i) => ({ c: ((i + 0.2 + 0.6 * rnd(i, seed)) * w) / n, w: ((w / n) * open * (0.35 + 1.1 * rnd(i, seed + 1))) / 2 }));
  return sheet(`fields ${key}`, w, h, steps, (x, y) => {
    const u = x - lean * (h - y) + (wave(y / 3 + x / 40, seed + 2) - 0.5) * 2.5;
    let d = 99;
    for (const g of gaps) if ((d = Math.min(d, Math.abs((((u - g.c) % w) + w * 1.5) % w - w / 2) - g.w)) < 0) return 0;
    return d < 2 ? 1 : 2;
  });
}

const lipsOf = new WeakMap<TileMap, [number, number, number][]>();
/** The ground's lips again, their paint and the dark band down a fatal drop, over the light on the ground; where they are is looked up once a map. */
function lips(map: TileMap) {
  let at = lipsOf.get(map);
  if (!at) {
    at = [];
    for (let c = 0; c < map.cols; c++)
      for (let r = 1; r < map.rows; r++) for (const side of [-1, 1]) if ([side, 2].includes(lipSides(map, c, r))) at.push([c * TILE, r * TILE, side]);
    lipsOf.set(map, at);
  }
  for (const [x, y, side] of at) {
    if (x < view.camX - TILE || x > view.camX + view.w || y < view.camY - TILE || y > view.camY + view.h) continue;
    R(side > 0 ? x + TILE - 2 : x, y + 2, 2, TILE - 2, LIP);
    lipPaint(x, y, side);
  }
}

/** How near he is to a lit window or lamp of the street, 0 to 1: 1 before it, 0 farther than `reach` from its edge. For `Fall.him`. */
export function byWindow(x: number, y: number, reach = 30) {
  let k = 0;
  for (const w of windows) k = Math.max(k, 1 - Math.hypot(Math.max(0, w.x - x, x - w.x - w.w), 0.6 * Math.max(0, w.y - y, y - w.y - w.h)) / reach);
  return k;
}

// --- What touches him -----------------------------------------------------------------------------------------------------------------------
/** How much light he has now (0 to 1; under 0, shade), eased, so a row of trunks is no flicker. */
let onHimNow = 0;
let onHimAt = -1;
/**
 * The light on him, over his frame (`grid`: which of his cells are filled, `w` across): his edge on the side it comes from in the light's
 * colour, a softer cell inside it; in shade he goes down a step, his own dark line kept. A step or two of tone, nothing more.
 */
export function onHim(g: G, def: LevelDef, phase: Phase, t: number, grid: ArrayLike<number | string | boolean | null>, w: number, h: number, ox: number, oy: number, n: number, alpha: number) {
  const f = fallOf(def, phase)?.him;
  if (!f || !lit || !lit.lively) return;
  const x = lit.v.him.x;
  const y = lit.v.him.y;
  let k = f.at ? f.at(lit, x, y) : 0.5;
  if (standing && k >= 0) {
    const { s, beams } = standing;
    const row = y - view.camYf - (standing.y - s.h);
    const u = x - view.camXf - standing.x - s.lean * (s.h - 1 - row);
    const at = row / s.h;
    for (const b of beams) if (at > b.a && at < b.b + 0.1 && Math.abs(((((u - b.c) % s.span) + s.span * 1.5) % s.span) - s.span / 2) < b.w + 2) k = Math.min(1, k + 0.5 * b.p);
  }
  // Eased over a third of a second; at once where he has just come (a start, a flag) or nothing moves.
  onHimNow = onHimAt < 0 || t < onHimAt || t - onHimAt > 40 || view.reduced ? k : onHimNow + (k - onHimNow) * (1 - 0.9 ** (t - onHimAt));
  onHimAt = t;
  const a = Math.round(Math.abs(onHimNow) * 5) / 5;
  if (!a) return;
  const on = (r: number, c: number) => r >= 0 && r < h && c >= 0 && c < w && !!grid[r * w + c];
  if (onHimNow < 0) {
    g.globalAlpha = alpha * a * 0.34;
    g.fillStyle = f.shade;
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; ) {
        let m = 0;
        while (on(r, c + m)) m++;
        if (m) g.fillRect(ox + c * n, oy + r * n, m * n, n);
        c += m + 1;
      }
  } else {
    g.fillStyle = f.colour;
    // His own lamp's light comes back at him from ahead (order 126).
    const from = f.side || lit.v.facing;
    for (let r = 0; r < h; r++)
      for (let c = 0; c < w; c++) {
        if (!on(r, c)) continue;
        const side = !on(r, c + from);
        const top = !on(r - 1, c);
        if (!side && !top && on(r, c + 2 * from)) continue;
        g.globalAlpha = alpha * a * (side ? 0.62 : top ? 0.4 : 0.26);
        g.fillRect(ox + c * n, oy + r * n, n, n);
      }
  }
  g.globalAlpha = 1;
}
/** He, upside down in the wet stone he stands on (`Fall.wet`), broken by its ripples: `draw` draws him as he is; `foot` the ground's row on the overlay. */
export function inWet(g: G, def: LevelDef, phase: Phase, foot: number, n: number, draw: () => void) {
  const f = fallOf(def, phase);
  if (!f?.wet || !lit?.lively) return;
  g.save();
  g.beginPath();
  for (let r = 1; r < 15; r++) if (r % 4 !== 3 && (r < 8 || r % 2)) g.rect(-9999, foot + r * n, 29999, n);
  g.clip();
  g.translate(0, foot * 2);
  g.scale(1, -1);
  g.globalAlpha = f.wet;
  draw();
  g.restore();
}

// --- The page's three calls -----------------------------------------------------------------------------------------------------------------
/** A place's light in an hour, if it has one. */
export const fallOf = (def: Pick<LevelDef, "id" | "falls">, phase: Phase): Fall | undefined => (falling.on ? (def.falls?.[phase] ?? FIRST.falls?.(def.id, phase)) : undefined);
/** The first level's light, given by feel's file (its own is the page's first: `alive/falls.ts`). */
export const FIRST: { falls?: (id: string, phase: Phase) => Fall | undefined } = {};

/** The lit windows and lamps of the street's backdrop this frame, in world pixels, as it registered them (after dark only). */
export const windows: { x: number; y: number; w: number; h: number; kind: string; own: boolean }[] = [];
/** Called inside the backdrop's pass, once it is drawn: its lights, before the pass lights them and lets them go. */
export function noteWindows() {
  windows.length = 0;
  if (falling.on) for (const l of lights) if (l.x < view.camX + view.w + 40 && l.x + l.w > view.camX - 40) windows.push({ x: l.x, y: l.y, w: l.w, h: l.h, kind: l.kind, own: !!l.color });
}

/** The lamps of the layer between, as it registered them: in pixels of its canvas. */
export const lamps: { x: number; y: number; w: number; h: number; kind: string }[] = [];
export function noteLamps() {
  lamps.length = 0;
  // The layer is drawn moved down to where he stands on an upright screen (`farPass` in main.ts).
  const down = falling.on ? (ctx().getTransform?.().f ?? 0) : 0;
  if (falling.on) for (const l of lights) if (l.kind !== "soft") lamps.push({ x: l.x - view.camX, y: l.y - view.camY + down, w: l.w, h: l.h, kind: l.kind });
}

let lit: Lit | null = null;
/** What the place's light was given this frame, once it has been drawn behind the street: for what is drawn after (the dark, `alive/dark.ts`). */
export const litNow = () => lit;
export function fallen(n: number, stage: Stage, def: LevelDef, map: TileMap, v: View, keep?: ReadonlySet<number>) {
  const phase = v.sky.phase;
  const f = fallOf(def, phase);
  dress(n ? null : def, phase, "back");
  if (!f || typeof document === "undefined") return;
  const key = `${def.id} ${phase} ${view.w} ${view.h}`;
  const shelf = def.id === "kart" ? lineMap : level;
  kept = shelf.kept;
  if (key !== shelf.place) {
    shelf.place = key;
    kept.forEach(letGo);
    kept.clear();
  }
  const was = ctx();
  if (!n || !lit) {
    const lively = quality.rung > 3;
    lit = { v, def, map, phase, t: view.reduced || !lively ? 0 : v.t, lively, him: standsAt(v) - view.camYf, tall: view.h > view.w, stage, keep };
  }
  if (n === 0) {
    standing = null;
    f.air?.(lit);
    for (const d of stage.depths) d.g.globalCompositeOperation = "source-over";
  } else {
    const g = stage.depth(1);
    target(g);
    if (n === 1) f.wall?.(lit, g);
    else {
      f.ground?.(lit, g);
      // A ground's lip, its paint and the dark band down a fatal drop keep their own look, over what lies on the ground.
      if (f.ground) lips(map);
    }
  }
  target(was);
}
