import { carrierAt, carrierShown } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { ctx, mix, seeded, target, view } from "@larshansen/pixelkit/paint";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { timedCarriers } from "@larshansen/pixelkit/timed";
import type { LevelDef } from "../levels/types";
import { custom, drawProp, type Piece } from "./ground";
import { hashed } from "./seeds";

// The near band (order 81, G41, ADR 0063): dark, plain shapes along the foot of the view, in front of the ground's fill and under
// where he stands, passing faster than the camera, as the foregrounds of the games Lars loves frame their play from below. Rocks and
// kelp at the quays, railings and bollards in the city, snow-laden branches and stumps in the woods, reeds at the lake, stones and
// grave rails at the old town: each level says which (`Art.band`, data in its own file; Langkaia's, the first script's level, here).
//
// Below the lane, so it never covers what he must read: no piece reaches his feet's line, nor the lowest top on the screen anything
// stands on (a street, a ledge, water), nor the top of anything he must read on the screen (an enemy, a pickup, the rune, something
// thrown: a coin under the water, a crab in a pit); where the screen has no room for it the whole band sinks out of the way at once
// and comes back slowly. On a touch screen nothing of it lies under the pad's buttons (ADR 0043). Near-silhouettes in the level's own air
// darkened, as order 23's things in front are, never a colour a pickup or an enemy uses (`render/palette.test.ts`). Each piece is
// painted once and copied (ADR 0036). With reduced motion it goes at the camera's speed, as every layer does then.
//
// It has its own canvas (the page's `BAND` depth, in front of the street's and behind him and the words), so it glides smoothly at
// its own speed, and its own share of the vertical: when the view rises above where it rests for the street, the band sinks faster
// than the ground (`BAND_RISE`); it never rises above where it rests.

/** How fast it goes across, as a share of the camera's speed (the order's 1.3 to 1.75). */
export const BAND_SPEED = 1.5;
/** Its share of the view's rise and fall: more than the ground's (1). */
export const BAND_RISE = 1.5;
/** Each of its pixels is this many art pixels: near things are drawn larger than the street. */
export const BAND_SCALE = 2;
/** How far under his feet's line (art pixels) its highest point stays, at the least. */
export const BAND_CLEAR = 6;
/** How far a piece's foot runs past the view's foot, so no gap shows under it when the canvas is nudged. */
const FOOT = 2;
/**
 * Order 86 (#245, ADR 0068 amending 0063): on an upright screen the band rests with its foot this far down the view, not at its foot,
 * standing on a near bank of its own darkest tone that runs on down to the view's foot: it frames the play, close under the lane, where
 * before it stood under a tall slab of ground fill. It still never crosses the room it keeps under him (it sinks as before).
 */
export const BAND_UP = 0.82;
/** A view this much taller than wide is upright (the band rises there). */
const UPRIGHT = 1.3;

export type BandKind =
  | "rock"
  | "kelp"
  | "bollard"
  | "railing"
  | "branch"
  | "stump"
  | "reeds"
  | "headstone"
  | "graverail"
  | "fern"
  | "grass"
  | "snowbank"
  | "barrier"
  | "bench"
  | "post";

/** A level's band: the kinds of its pieces as they come round (a kind twice comes twice as often), and where they stand. */
export interface Band {
  kinds: readonly BandKind[];
  /** Its own random numbers: the same pieces every visit. */
  seed: number;
  /** The mean gap between one piece and the next, art pixels (130 unless said). */
  gap?: number;
  /** Its pieces' height, a share of each kind's own (1 unless said): a level with little room under him asks for less. */
  tall?: number;
  /** Snow on what lies out in the open (a lighter tone along tops). */
  snow?: boolean;
}

/** Langkaia's (the first script's level, so its band is here, in feel's file, as its far view and its answers are: ADR 0053). */
export const LANGKAIA_BAND: Band = { kinds: ["rock", "kelp", "bollard", "rock", "kelp", "post"], seed: 11, gap: 120 };

/** One piece along the band: its left in the band's own pixels, its kind, its size in its own pixels and its shape's number. */
export interface BandPiece {
  x: number;
  kind: BandKind;
  w: number;
  h: number;
  v: number;
}

/** Each kind's size in its own pixels (width and height ranges) before `tall`. */
const SIZE: Record<BandKind, { w: [number, number]; h: [number, number] }> = {
  rock: { w: [9, 20], h: [4, 9] },
  kelp: { w: [9, 14], h: [8, 13] },
  bollard: { w: [6, 6], h: [7, 8] },
  railing: { w: [16, 28], h: [7, 8] },
  branch: { w: [18, 30], h: [8, 13] },
  stump: { w: [8, 12], h: [5, 8] },
  reeds: { w: [8, 14], h: [10, 15] },
  headstone: { w: [5, 8], h: [6, 9] },
  graverail: { w: [14, 22], h: [6, 7] },
  fern: { w: [10, 16], h: [5, 8] },
  grass: { w: [9, 16], h: [5, 9] },
  snowbank: { w: [14, 26], h: [3, 6] },
  barrier: { w: [16, 22], h: [8, 9] },
  bench: { w: [12, 16], h: [5, 6] },
  post: { w: [3, 4], h: [9, 13] }
};

const PIECES = new Map<string, BandPiece[]>();

/** The band's pieces along a level `width` art pixels wide, made once: from a little left of its start to a little past its end. */
export function bandPieces(id: string, band: Band, width: number): BandPiece[] {
  const key = `${id} ${width}`;
  let list = PIECES.get(key);
  if (list) return list;
  const r = seeded(band.seed * 7919 + 13);
  const gap = band.gap ?? 130;
  const tall = band.tall ?? 1;
  list = [];
  const end = width * BAND_SPEED + 600;
  for (let x = -600 + Math.floor(r() * gap), i = 0; x < end; i++) {
    const kind = band.kinds[Math.floor(r() * band.kinds.length)];
    const s = SIZE[kind];
    const w = Math.round(s.w[0] + r() * (s.w[1] - s.w[0]));
    const h = Math.max(2, Math.round((s.h[0] + r() * (s.h[1] - s.h[0])) * tall));
    list.push({ x, kind, w, h, v: Math.floor(r() * 1000) });
    // Sparse, so the ground reads: the next one at least its own width on, more often a gap of the band's mean.
    x += w * BAND_SCALE + Math.round(gap * (0.45 + r() * 1.1));
  }
  PIECES.set(key, list);
  return list;
}

/** Where a piece is drawn on the band's canvas: its left and top (art pixels), and its size. */
export interface Placed {
  piece: BandPiece;
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * The lowest top anything stands on that the view shows, as a row of the screen (art pixels), or the view's foot: over the columns
 * in view, the lowest solid, one-way or water top with open air over it, or `ground` (`groundTop`: what he can stand on that the map
 * does not hold) where that is lower. What stands, walks or floats in the view stands on or over it.
 */
export function lowestTop(map: TileMap, camX: number, camY: number, w: number, h: number, ground = -Infinity): number {
  let low = ground;
  const tops = topsOf(map);
  const c0 = Math.max(0, Math.floor(camX / TILE));
  const c1 = Math.min(map.cols - 1, Math.floor((camX + w) / TILE));
  const r0 = Math.min(map.rows - 1, Math.floor((camY + h) / TILE));
  const r1 = Math.max(1, Math.floor(camY / TILE) + 1);
  for (let c = c0; c <= c1; c++)
    // From the view's foot up: the first top with open air over it that is on the screen.
    for (const r of tops[c]) {
      if (r > r0) continue;
      if (r >= r1) {
        const y = r * TILE - camY;
        if (y < h && y > low) low = y;
      }
      break;
    }
  return low === -Infinity ? h : low;
}

const TOPS = new WeakMap<TileMap, number[][]>();

/** Each column's rows with a top he could stand on and open air over it (solid, one-way or water), the lowest first: once a map. */
function topsOf(map: TileMap): number[][] {
  let tops = TOPS.get(map);
  if (tops) return tops;
  tops = [];
  for (let c = 0; c < map.cols; c++) {
    const rows: number[] = [];
    for (let r = map.rows - 1; r >= 1; r--) {
      const top = map.isSolid(c, r) || map.isOneWay(c, r) || map.isWater(c, r);
      if (top && !map.isSolid(c, r - 1) && !map.isWater(c, r - 1)) rows.push(r);
    }
    tops.push(rows);
  }
  TOPS.set(map, tops);
  return tops;
}

/** What he must read, as the band keeps clear of it (order 81): each a box in world pixels. */
export interface Readable {
  enemies: readonly { x: number; y: number; w: number; h: number; alive: boolean }[];
  skilling: readonly { box: { x: number; y: number; w: number; h: number }; at: number | null }[];
  rune: { x: number; y: number; w: number; h: number } | null;
  runeAt: number | null;
  bracteate: { x: number; y: number; w: number; h: number } | null;
  bracteateAt: number | null;
  cheese: { box: { x: number; y: number; w: number; h: number }; at: number | null } | null;
  shots: readonly { x: number; y: number }[];
  /** The level, for what else he can stand on (its carriers, its ledges on a beat, its own ground), at step `t`. */
  def: Pick<LevelDef, "carriers" | "timed" | "grounds">;
  t: number;
}

/** A level's own ground everywhere it ever is, left to right, and the widest piece of it: once a level. */
const OWN = new WeakMap<object, { at: readonly { x: number; y: number; w: number }[]; widest: number }>();
const STANDING = new WeakMap<object, { t: number; at: { x: number; y: number; w: number }[] }>();

/** A level's carriers where they are at step `t` and its ledges on a beat that are there: once a step, however many views ask. */
function standing(r: Readable): readonly { x: number; y: number; w: number }[] {
  const had = STANDING.get(r.def);
  if (had && had.t === r.t) return had.at;
  const at: { x: number; y: number; w: number }[] = [];
  for (const d of r.def.carriers)
    if (carrierShown(d, r.t)) {
      const p = carrierAt(d, r.t);
      at.push({ x: p.x, y: p.y, w: d.w });
    }
  for (const c of timedCarriers(r.def.timed, r.t)) at.push(c);
  STANDING.set(r.def, { t: r.t, at });
  return at;
}

/**
 * The lowest top on the screen of what he can stand on that the map does not hold (art pixels from the view's top; -Infinity when none):
 * the level's carriers where they are at step `t`, its ledges on a beat that are there, and its own ground everywhere it ever is
 * (Korketrekkeren's run, a stair of ledges over columns the map leaves empty).
 */
export function groundTop(r: Readable, camX: number, camY: number, w: number, h: number): number {
  let low = -Infinity;
  const see = (x: number, y: number, cw: number) => {
    const sy = y - camY;
    if (x + cw > camX && x < camX + w && sy > 0 && sy < h && sy > low) low = sy;
  };
  for (const c of standing(r)) see(c.x, c.y, c.w);
  const g = r.def.grounds;
  if (g) {
    let own = OWN.get(g);
    if (!own) {
      const at = [...g.everywhere()].sort((a, b) => a.x - b.x);
      OWN.set(g, (own = { at, widest: at.reduce((m, c) => Math.max(m, c.w), 0) }));
    }
    // From the first that could reach into the view to the last that starts left of its right edge.
    const { at, widest } = own;
    let i = 0;
    for (let j = at.length; i < j; ) {
      const m = (i + j) >> 1;
      if (at[m].x + widest <= camX) i = m + 1;
      else j = m;
    }
    for (; i < at.length && at[i].x < camX + w; i++) see(at[i].x, at[i].y, at[i].w);
  }
  return low;
}

/**
 * The lowest foot on the screen of anything he must read under camera (`camX`, `camY`) and a view `w` x `h` (art pixels): an enemy
 * still up, a pickup still there, the rune, the bracteate, the cheese, something thrown. -Infinity when nothing is on the screen.
 */
export function readFoot(r: Readable, camX: number, camY: number, w: number, h: number): number {
  let foot = -Infinity;
  const see = (b: { x: number; y: number; w: number; h: number }) => {
    const x = b.x - camX;
    const y = b.y - camY;
    if (x + b.w > 0 && x < w && y < h && y + b.h > 0 && y + b.h > foot) foot = y + b.h;
  };
  for (const e of r.enemies) if (e.alive) see(e);
  for (const k of r.skilling) if (k.at === null) see(k.box);
  if (r.rune && r.runeAt === null) see(r.rune);
  if (r.bracteate && r.bracteateAt === null) see(r.bracteate);
  if (r.cheese && r.cheese.at === null) see(r.cheese.box);
  for (const s of r.shots) see({ x: s.x - 4, y: s.y - 4, w: 8, h: 8 });
  return foot;
}

/** A camera as the band reads it: its place across (`x`, unrounded) and the view's size; `reduced`: reduced motion. */
export interface BandView {
  x: number;
  w: number;
  h: number;
  reduced: boolean;
}

/**
 * Where the band's pieces are drawn now (art pixels of its canvas) under camera `cam`. `feet`: his feet's row on the screen; `low`: the
 * lowest top on the screen (`lowestTop`) or the foot of what he must read there (`readFoot`), whichever is lower; `rise`: how far the view stands above where it rests for the street (art pixels; the band
 * sinks by its share more than the ground, `BAND_RISE`, and never rises over where it rests); `sunk`: how far it was sunk at the last
 * frame (it comes back from there a pixel a frame). The band's highest point is never over his feet's line and `BAND_CLEAR` under
 * it, nor over `low`.
 */
export function bandLayout(id: string, band: Band, width: number, cam: BandView, feet: number, low: number, rise: number, sunk = 0): { placed: Placed[]; sink: number; bank?: number } {
  const list = bandPieces(id, band, width);
  const f = cam.reduced ? 1 : BAND_SPEED;
  const o = Math.floor((cam.x + cam.w / 2) * f - cam.w / 2);
  const shown: BandPiece[] = [];
  for (const p of list) {
    const x = p.x - o;
    if (x + p.w * BAND_SCALE < 0) continue;
    if (x > cam.w) break;
    shown.push(p);
  }
  // Its share of the vertical: below where it rests while the view is above it.
  const drop = cam.reduced ? 0 : Math.max(0, Math.round((BAND_RISE - 1) * rise));
  const up = cam.h > cam.w * UPRIGHT ? Math.min(cam.h + FOOT, Math.round(cam.h * BAND_UP)) : cam.h + FOOT;
  const foot = up + drop;
  const tallest = shown.reduce((m, p) => Math.max(m, p.h * BAND_SCALE), 0);
  // The row it keeps under: his feet's line and its clearance, the lowest top on the screen and the foot of what he must read there.
  const room = Math.max(feet + BAND_CLEAR, low);
  const need = Math.max(0, Math.ceil(room - (foot - tallest)));
  // Sunk at once where the room needs it; back up a pixel a frame.
  const sink = Math.max(need, sunk - 1);
  const placed = shown.map((p) => ({ piece: p, x: p.x - o, y: foot + sink - p.h * BAND_SCALE, w: p.w * BAND_SCALE, h: p.h * BAND_SCALE }));
  // Upright, the near bank it stands on, from its foot down (its top is under the room it keeps, as every piece's is).
  const bank = up < cam.h + FOOT && foot + sink < cam.h ? Math.max(foot + sink, Math.ceil(room)) : undefined;
  return { placed, sink, bank };
}

// --- The pieces' shapes ---------------------------------------------------------------------------------------------

/** A shape's tones: none, its deep shade, its body, the rim lit from the upper left, and the light along a top (snow). */
const T = { none: 0, deep: 1, body: 2, rim: 3, light: 4 } as const;
type T = (typeof T)[keyof typeof T];

/**
 * A kind's shape `w` x `h` in its own pixels: the tone at column x and row `u` counted from its foot (0 the lowest). `v` picks
 * among its forms; `snow` lays a lighter tone along what faces the sky.
 */
function shapeOf(kind: BandKind, w: number, h: number, v: number, snow: boolean): (x: number, u: number) => T {
  const r = seeded(hashed(v, w, h));
  const side = v % 2 ? 1 : -1;
  switch (kind) {
    case "rock":
    case "snowbank": {
      // A boulder (or a bank of snow): a rounded top with a bump or two, lit along its upper left, in shade down its right.
      const flat = kind === "snowbank" ? 0.5 : 0.75;
      const c = (w - 1) / 2 + (r() - 0.5) * w * 0.2;
      const bumps = [r() * 6, r() * 6];
      const top = (x: number) => {
        const d = Math.min(1, Math.abs(x - c) / (w / 2));
        return Math.max(1, Math.round(h * Math.pow(1 - Math.pow(d, 1.6), flat) + 0.8 * Math.sin(x * 0.9 + bumps[0]) + 0.5 * Math.sin(x * 2.1 + bumps[1])));
      };
      return (x, u) => {
        const t = top(x);
        if (u >= t) return T.none;
        // Order 82 (#244): a bank of snow is snow, plain: lit along its top, its body the rim's tone, in shade down its right only
        // (it was the boulder's dark body under a line of light, and read as a dark bar with pale tufts on it).
        if (kind === "snowbank") return u >= t - 2 ? T.light : x > c + w * 0.25 ? T.body : T.rim;
        if (u === t - 1) return snow ? T.light : x <= c ? T.rim : T.body;
        if (x > c + w * 0.22 && u < t - 2) return T.deep;
        return (x * 5 + u * 3 + v) % 11 === 0 ? T.deep : T.body;
      };
    }
    case "kelp": {
      // Kelp over a low stone at the water's edge: the stone, and two or three fronds rising from it as ribbons that sway.
      const c = (w - 1) / 2;
      const base = Math.max(2, Math.round(h * 0.3));
      const n = 2 + (v % 2);
      const fronds = Array.from({ length: n }, (_, i) => ({ x: Math.round(1 + ((i + 0.5) * (w - 3)) / n), up: Math.round(h * (0.65 + r() * 0.35)), ph: r() * 6, lean: r() < 0.5 ? -1 : 1 }));
      return (x, u) => {
        for (const f of fronds) {
          if (u >= f.up) continue;
          const at = f.x + Math.round(Math.sin(u * 0.45 + f.ph) * 1.4 + (u / h) * f.lean * 2);
          const wide = u < f.up - 2 ? 2 : 1;
          if (x >= at && x < at + wide) return x === at ? T.rim : T.body;
        }
        if (u < base && Math.abs(x - c) <= (w / 2) * Math.sqrt(1 - u / base)) return u === base - 1 ? T.rim : x > c + 1 ? T.deep : T.body;
        return T.none;
      };
    }
    case "bollard":
      // A mooring bollard: its post, a cap wider than it, a knob; lit down its left.
      return (x, u) => {
        if (u === h - 1) return x === 2 || x === 3 ? T.rim : T.none;
        if (u >= h - 3) return snow && u === h - 2 ? T.light : x === 0 ? T.rim : x === 5 ? T.deep : T.body;
        if (x < 1 || x > 4) return T.none;
        return x === 1 ? T.rim : x === 4 ? T.deep : T.body;
      };
    case "post":
      // A pile or a short post: tapering at its head, a band round it.
      return (x, u) => {
        if (u === h - 1 && (x === 0 || x === w - 1)) return T.none;
        if (u === Math.round(h * 0.6)) return T.deep;
        if (snow && u === h - 1) return T.light;
        return x === 0 ? T.rim : x === w - 1 ? T.deep : T.body;
      };
    case "railing":
    case "graverail": {
      // A railing: posts and two rails (in front of a grave, an iron one with spear tips on a stone kerb).
      const grave = kind === "graverail";
      const step = grave ? 4 : 7;
      const isPost = (x: number) => x % step === 0 || x === w - 1;
      const top = grave ? h - 2 : h - 1;
      const mid = Math.round(h * 0.45);
      return (x, u) => {
        if (grave && u < 2) return u === 1 ? T.rim : T.deep;
        if (grave && u === h - 1) return isPost(x) ? T.body : T.none;
        if (u === top) return snow ? T.light : T.rim;
        if (u === mid) return T.body;
        if (isPost(x) && u < top) return x === 0 ? T.rim : T.body;
        return T.none;
      };
    }
    case "branch": {
      // A spruce bough reaching in, low at one end and higher at the other: its limb thick where it comes from and thin at its tip,
      // needles hanging under it in slanting tufts, a few standing over it, snow lying along it.
      const from = side > 0 ? 0 : w - 1;
      const at = (x: number) => Math.round(h * 0.45 + ((side > 0 ? x : w - 1 - x) / (w - 1)) * (h * 0.4));
      return (x, u) => {
        const b = at(x);
        const th = Math.abs(x - from) < w * 0.4 ? 2 : 1;
        if (u >= b && u < b + th) return u === b + th - 1 ? T.rim : T.body;
        const over = u - (b + th);
        if (snow && over >= 0 && over < 1 + ((x * 7 + v) % 3 === 0 ? 1 : 0)) return T.light;
        if (!snow && over === 0 && (x + v) % 3 === 0) return T.rim;
        // Order 82 (#244): its needles one mass hanging under the limb, deepest where it comes from and ragged along its lower edge (they
        // were slanting tufts a pixel wide, and read as dark scraps), so it reads as a near bough.
        const reach = Math.abs(x - from) / (w - 1);
        const len = Math.max(1, Math.round((h * 0.45) * (1 - reach * 0.6)) - ((x * 5 + v) % 3 === 0 ? 1 : 0));
        const down = b - 1 - u;
        if (down >= 0 && down < len) return down === len - 1 ? T.deep : T.body;
        return T.none;
      };
    }
    case "stump": {
      // A stump: its cut lit (or under snow), its bark in furrows, its roots flaring, a splinter standing up at one side.
      const l = 2;
      const rr = w - 3;
      const spike = side > 0 ? l + 1 : rr - 1;
      return (x, u) => {
        if (u >= h - 1) return x === spike && u < h + 1 ? T.body : u === h - 1 && x >= l && x <= rr ? (snow ? T.light : T.rim) : T.none;
        if (u < 2) return x >= l - (2 - u) && x <= rr + (2 - u) ? (u === 1 && (x < l || x > rr) ? T.rim : T.deep) : T.none;
        if (x < l || x > rr) return T.none;
        return x === l ? T.rim : x === rr || (x - l) % 3 === 1 ? T.deep : T.body;
      };
    }
    case "reeds": {
      // Reeds: stalks of their own heights, a bulrush's head on some, a blade bending off one or two.
      const n = Math.max(3, Math.floor(w / 2));
      const stalks = Array.from({ length: n }, (_, i) => ({ x: Math.min(w - 1, i * 2 + (r() < 0.4 ? 1 : 0)), up: Math.round(h * (0.55 + r() * 0.45)), head: r() < 0.45 }));
      return (x, u) => {
        for (const s of stalks) {
          if (s.head && u >= s.up - 3 && u < s.up && (x === s.x || x === s.x + 1)) return x === s.x ? T.deep : T.body;
          if (x === s.x && u < s.up) return u === s.up - 1 ? T.rim : (u + s.x) % 5 === 0 ? T.deep : T.body;
          if (!s.head && u > s.up * 0.5 && u < s.up - 1 && x === s.x + Math.round((u - s.up * 0.5) * 0.5)) return T.deep;
        }
        return T.none;
      };
    }
    case "headstone": {
      // A headstone, its top rounded, lit down its left; now and then a cross.
      const cross = v % 3 === 0;
      const cx = Math.floor((w - 1) / 2);
      return (x, u) => {
        if (cross) {
          const bar = u >= h - 4 && u <= h - 3;
          if (Math.abs(x - cx) <= 0 || (x === cx + 1) || bar) return u === h - 1 || (bar && u === h - 3) ? (snow ? T.light : T.rim) : x === cx ? T.rim : T.body;
          return T.none;
        }
        const corner = u >= h - 2 && (x === 0 || x === w - 1);
        if (corner) return T.none;
        if (u === h - 1) return snow ? T.light : T.rim;
        return x === 0 ? T.rim : x === w - 1 ? T.deep : (x + u * 2) % 7 === 0 ? T.deep : T.body;
      };
    }
    case "fern": {
      // A fern: fronds arching out from its heart, leaflets hanging under each.
      const c = (w - 1) / 2;
      const fronds = [-1, -0.45, 0.45, 1].map((d) => ({ d, up: h * (0.7 + r() * 0.3) }));
      return (x, u) => {
        for (const f of fronds) {
          const t = (x - c) / (f.d * (w / 2));
          if (t < 0 || t > 1) continue;
          const at = Math.round(f.up * Math.sin(Math.PI * (0.15 + 0.75 * t)));
          if (u === at) return t < 0.5 && f.d < 0 ? T.rim : T.body;
          if (u === at - 1 && Math.round(x) % 2 === 0) return T.deep;
        }
        return u === 0 && Math.abs(x - c) < 2 ? T.deep : T.none;
      };
    }
    case "grass": {
      // A tuft of long grass: blades of their own heights from one root, leaning out from it, the longest bending at their tips.
      const c = (w - 1) / 2;
      const blades = Array.from({ length: Math.max(4, Math.round(w * 0.7)) }, () => {
        const x0 = Math.round(c + (r() - 0.5) * w * 0.5);
        return { x0, up: Math.max(2, Math.round(h * (0.4 + r() * 0.6))), lean: ((x0 - c) / (w / 2)) * 0.8 + (r() - 0.5) * 0.5 };
      });
      return (x, u) => {
        for (const b of blades) if (u < b.up && x === b.x0 + Math.round(b.lean * u * (1 + u / h))) return u === b.up - 1 ? T.rim : u < 2 ? T.deep : T.body;
        return T.none;
      };
    }
    case "barrier":
      // A building site's fence panel: its frame, a mesh, a concrete foot under each end.
      return (x, u) => {
        const end = x <= 1 || x >= w - 2;
        if (u < 2) return end || x === 2 || x === w - 3 ? (u === 1 ? T.rim : T.deep) : T.none;
        if (u === h - 1) return T.rim;
        if (end || u === 2) return x === 0 ? T.rim : T.body;
        return (x + u) % 2 === 0 ? T.deep : T.none;
      };
    case "bench":
      // A bench: its back, its seat, two legs.
      return (x, u) => {
        if (u >= h - 2) return u === h - 1 ? T.rim : T.body;
        if (u === h - 4) return T.body;
        if (u < h - 4 && (x === 1 || x === w - 2)) return T.deep;
        return T.none;
      };
  }
}

/** A piece of the band as drawn: its shape at `BAND_SCALE` in the given tones, painted once and kept by all of it. */
export function bandPiece(p: BandPiece, snow: boolean, tones: readonly string[]): Piece {
  const S = BAND_SCALE;
  const shape = shapeOf(p.kind, p.w, p.h, p.v, snow);
  return custom(`band ${p.kind} ${p.w}x${p.h} ${p.v} ${snow ? "s" : ""} ${tones.join(",")}`, p.w * S, p.h * S, (x, y) => {
    const t = shape(Math.floor(x / S), p.h - 1 - Math.floor(y / S));
    return t ? tones[t] : null;
  });
}

/** The game's near-black the band is drawn toward (order 23's things in front go toward it too). */
const NEAR = "#07080d";
/** The band's tones in a level's air: its deep shade, its body, its rim and its light, each the air darkened toward the near-black. */
export function bandTones(air: string): readonly string[] {
  return ["", mix(air, NEAR, 0.9), mix(air, NEAR, 0.82), mix(air, NEAR, 0.68), mix(air, NEAR, 0.3)];
}

/** The rectangles (art pixels of the band's canvas) the band keeps out of: on a touch screen, the pad's buttons. */
export type Keep = readonly { x: number; y: number; w: number; h: number }[];

/** How far the band was sunk at the last frame, by level (it comes back from there a pixel a frame). */
const SUNK = new Map<string, number>();

/**
 * Draws the band on `g` (its own canvas, the page's `BAND` depth): `read`, what he must read (the play: the band stays under the
 * highest of it on the screen as under the lowest top); `air`, the level's air now (`render/haze.ts`); `feet`, his feet's row on the
 * screen; `rise`, how far the view stands above where it rests; `keep`, what it keeps out of (the pad's buttons).
 */
export function drawBand(g: CanvasRenderingContext2D, id: string, band: Band, map: TileMap, read: Readable, air: string, feet: number, rise: number, keep: Keep) {
  const low = Math.max(lowestTop(map, view.camX, view.camY, view.w, view.h, groundTop(read, view.camX, view.camY, view.w, view.h)), readFoot(read, view.camX, view.camY, view.w, view.h) + 2);
  const { placed, sink, bank } = bandLayout(id, band, map.width, { x: view.camXf, w: view.w, h: view.h, reduced: view.reduced }, feet, low, rise, SUNK.get(id) ?? 0);
  SUNK.set(id, sink);
  if (!placed.length && bank === undefined) return;
  const tones = bandTones(air);
  const snow = !!band.snow;
  if (bank !== undefined) {
    // The near bank (order 86, upright): the band's darkest tone deepening in four steps down to the view's foot, a row of its body tone
    // along its top. A darkening, not a shape, so it runs on under the pad's buttons (they read better over it, not worse).
    const rows = view.h - bank;
    const was = g.globalAlpha;
    for (let k = 0; k < 4; k++) {
      const y0 = bank + Math.round((rows * k) / 4);
      const y1 = bank + Math.round((rows * (k + 1)) / 4);
      g.globalAlpha = was * [0.45, 0.65, 0.8, 0.9][k];
      g.fillStyle = tones[T.deep];
      g.fillRect(0, y0, view.w, y1 - y0);
    }
    g.globalAlpha = was * 0.7;
    g.fillStyle = tones[snow ? T.light : T.body];
    g.fillRect(0, bank, view.w, 1);
    g.globalAlpha = was;
  }
  g.save();
  if (keep.length) {
    g.beginPath();
    g.rect(0, 0, view.w, view.h);
    for (const k of keep) g.rect(k.x, k.y, k.w, k.h);
    g.clip("evenodd");
  }
  // The props kit's `drawProp` copies onto the canvas being drawn, in world pixels.
  const prev = ctx();
  target(g);
  for (const p of placed) if (p.y < view.h) drawProp(bandPiece(p.piece, snow, tones), p.x + view.camX, p.y + view.camY, p.w);
  target(prev);
  g.restore();
}
