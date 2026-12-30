import { TILE } from "@larshansen/pixelkit/config";
import type { Sky } from "@larshansen/pixelkit/oslo";
import { MIXED, R, STONEWORK, ctx, light, mix, target, view } from "@larshansen/pixelkit/paint";
import { BRICK, DOORWAY, ENEMY, FACADE, INK, MASONRY, PAINT, PALETTE, ROLES, SNOW, STAND, STONE, WHITE, type Stone } from "@larshansen/pixelkit/palette";
import type { Door } from "@larshansen/pixelkit/doors";
import type { Board } from "@larshansen/pixelkit/text";
import { wdisc } from "@larshansen/pixelkit/paint";
import { shakeX } from "@larshansen/pixelkit/doors";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import type { Hazard } from "@larshansen/pixelkit/hazard";
import type { Art, Surface } from "../levels/types";
import { inkOf, room } from "./pixels";
import { Shelf, letGo } from "./shelf";
import { TEXTURED } from "../render/tiles";
import { guarded, held, kept, lch, step, valued } from "./ramp";

// The ground under him (order 26, ADR 0049): every surface of the lane drawn pixel by pixel as a small set of pieces,
// each drawn once and copied. A material (`Grain`) is three to five tones of one hue (its ramp, darkest first: the
// joint, the shade, the face, the light, a highlight) and a way of laying them (`kind`: blocks, planks, earth with its
// top, rock, snow, ice, steel, concrete, a crate). A tile's piece is picked by a hash of its column and row (one of
// four variants, so repeats do not show, and the same every visit) and by its edges: where the sky reaches its top it
// is lit a pixel lighter; an open end is closed by a dark line; where it meets something else below, a shadowed foot;
// an overhang's underside dark; in the corner under a step, the step's shadow; under a winter sky, snow on its top.
// Small things in another colour (moss in a wall's shadowed joints, salt at a quay's waterline, grass tufts over the
// edge of earth, rivets, a sparkle in snow) are accents on a few pixels.
//
// The first script carries only the hook (`TEXTURED` in `render/tiles.ts`); this file comes with `render/feel.ts`. Until
// it has come the tiles are drawn as before.

/** How the tones are laid. */
export type Kind = "blocks" | "planks" | "earth" | "rock" | "snow" | "ice" | "steel" | "concrete" | "crate" | "girder";

export interface Grain {
  /** Its name: the pieces are kept under it, and the test reads it. */
  name: string;
  kind: Kind;
  /** Three to five tones of one hue, darkest first: the joint, the shade, the face, the light (and a highlight). */
  ramp: readonly string[];
  /** The top band of earth (grass, sand, paving, gravel, moss, setts, snow): its own ramp, darkest first, laid as `top`. */
  band?: readonly string[];
  top?: "grass" | "sand" | "paving" | "gravel" | "moss" | "setts" | "snow" | "reed";
  /** Small things in another colour, each on a few pixels. */
  accent?: { moss?: string; salt?: string; tuft?: string; flower?: string; rivet?: string; sparkle?: string; snow?: string; snowShade?: string; weed?: string; pebble?: string; stone?: readonly [string, string] };
  /** Blocks: a course's height and a block's width with its joint, how far every other course is moved, a block split in two now and then, its corners rounded (setts), fine joints (marble). */
  h?: number;
  w?: number;
  off?: number;
  split?: number;
  round?: boolean;
  fine?: boolean;
  /** No lit row at the top of each block (marble's slabs until order 105). */
  flat?: boolean;
  /** Bricks (order 105): each brick's top lit, its right end in shade, the mortar under it the darkest. */
  brick?: boolean;
  /** Its edge where the sky reaches it: rows of the top in these tones (a quay's kerb), else the top row lit. */
  kerb?: readonly string[];
  /** Rows tall, when not a whole tile (a jetty's deck, 5). */
  rows?: number;
  /** Open ends closed by this colour, not the ramp's darkest (a fortress's outline). */
  end?: string;
  /** Earth: what lies under its band, when not earth (setts under a winter street's snow, a lawn under a park's path). */
  under?: "setts" | "lawn";
  /** Only these columns of the tile are painted (a ticket gate's post). */
  cols?: readonly [number, number];
  /** No speckle, crack or vein (glass). */
  smooth?: boolean;
  /** Its ramp and its band drawn as given, not hue-shifted (order 88): set on a material already shifted (`toned`). */
  even?: boolean;
  /** A shifted material's ramp as it was given (for the test). */
  given?: readonly string[];
}

// Order 88 (G35, ADR 0070): every material of the set is drawn hue-shifted. Its ramp keeps each tone's lightness, and each step from its
// face (the third tone) into shade turns cooler and each toward the light warmer (`alive/ramp.ts`): a stone's joints go a cool grey-green
// (blue would come near his helmet), an earth's shade toward red-brown, a lawn's shade toward teal. Snow, ice, steel
// and girders were drawn cool and lit already (their own ramps, order 26), and glass is smooth: they stay as they are.
//
// The ground may come no nearer what he plays with than it did (order 26: `render/palette.test.ts`), so each shifted tone is drawn back
// toward the tone it was, as little as it must be, until it is no nearer any role's colours than that tone stood, or as far as the
// farthest any level's ground stood from that role before order 26 (`alive/ground-before.json`'s greatest least distance a role, when
// order 88 was made: past it, no level's ground was nearer). Where a role's colour is near (a grey's cool shade and his helmet's
// blue-grey; an earth's warm light and a coin's copper) the shift is less; where none is, it is whole.
const TONED = new WeakMap<Grain, Grain>();
const AS_GIVEN = new Set<Kind>(["snow", "ice", "steel", "girder"]);
const NEONS = [ENEMY.hotPink, ENEMY.magenta, ENEMY.purple, ENEMY.purpleDark, ENEMY.blue, ENEMY.lime];
const FAR: Record<string, number> = { him: 20.7, enemy: 27.7, calm: 34.4, take: 20.4, now: 40.3, use: 36.8 };
// And a new tone never nearer than these, whatever it was: a tone painted before order 26 may stand nearer a role than the level's
// ground did (it was no field then), and its shifted tone is a new colour, measured as one (Slottet's ground nearest his helmet, 12.0;
// a coin's copper and the earth, 9.5; Vigelandsparken's lawn and an enemy's green, 19.3).
const LEAST: Record<string, number> = { him: 12.1, enemy: 19.4, take: 9.6 };
export const ROLE_GUARD = Object.entries(ROLES.COLOURS)
  .filter(([r]) => r in FAR)
  .map(([r, all]) => ({ colours: r === "enemy" ? all.filter((c) => !NEONS.includes(c)) : all, far: FAR[r], least: LEAST[r] }));
const tonedRamp = (ramp: readonly string[], o?: Parameters<typeof guarded>[3]) => guarded(ramp, Math.min(2, ramp.length - 1), ROLE_GUARD, o);
/** A top band (grass, moss, sand) turns less, and its shade loses more of its colour: a bright lawn's dark went a loud teal. */
const BAND = { turnBy: 9, shade: 0.75 };
/**
 * What a value step is held from (order 105, `held`): the roles as `ROLE_GUARD` has them (each no nearer than the tone stepped from, or
 * than the farthest any level's ground stood before order 26), and the enemies' neons and the warning red, no nearer than the colour
 * tests' least distance (10, and the warning walk's 12).
 */
export const ROLE_ALL = [...ROLE_GUARD, { colours: NEONS, far: 10 }, { colours: [ENEMY.red], far: 12 }];
/**
 * Stone that catches the light (order 105, #303 item 1, ADR 0087): dressed blocks (not the fortress's small stones, not marble or glass)
 * whose light could not turn warm (a coin's copper and his skin are near every warmer grey) get a value step instead: a fifth tone a
 * little lighter than their light, held no nearer any role than the light, on the corner of each block's lit top.
 */
const catches = (g: Grain) => g.kind === "blocks" && !g.flat && !g.fine && !g.brick && (g.h ?? 8) >= 6;
/** A material as it is drawn: its ramp and band hue-shifted (as far as the roles let them), worked out once. */
export function toned(g: Grain): Grain {
  if (g.even || g.smooth || AS_GIVEN.has(g.kind)) return g;
  let t = TONED.get(g);
  if (!t) {
    let ramp = tonedRamp(g.ramp);
    let given = g.ramp;
    if (catches(g) && ramp.length === 4) {
      const hi = held(ramp[3], valued(ramp[3], 5, 0.8), [...ramp, ...(g.kerb ?? [])], ROLE_ALL);
      if (hi !== ramp[3]) [ramp, given] = [[...ramp, hi], [...given, hi]];
    }
    TONED.set(g, (t = { ...g, even: true, ramp, band: g.band && tonedRamp(g.band, BAND), given }));
  }
  return t;
}

// Edges, as bits of a piece's key.
const TOP = 1;
const LEFT = 2;
const RIGHT = 4;
const FOOT = 8;
const UNDER = 16;
const CL = 32;
const CR = 64;
const SNOWY = 128;
/** A wall's end beside the water's surface: wet and dark at the waterline, weed in it. */
const WATERLINE = 256;
/** The row above that: salt stains. */
const SALT = 512;

/** A small repeatable number in [0, 1) from four integers. */
export function hash(a: number, b: number, c: number, d = 0): number {
  let h = Math.imul(a | 0, 374761393) ^ Math.imul(b | 0, 668265263) ^ Math.imul(c | 0, 1274126177) ^ Math.imul(d | 0, 2246822519);
  h = Math.imul(h ^ (h >>> 13), 3266489917);
  h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}

/** The pieces' rows above the tile (tufts over the edge) and how wide one is. */
const LIFT = 3;
const W = TILE;

/** A piece as it is worked out: a tone (an index into the ramp, -1 nothing) or a colour of its own, per pixel. */
interface Work {
  g: Grain;
  v: number;
  m: number;
  depth: number;
  /** Earth's stone (order 88): none (0), or one of three, each at its own height, so that a wide wall's do not stand in rows. */
  stone: number;
  rows: number;
  n: number;
  tone: Int8Array;
  acc: (string | null)[];
}
const idx = (_k: Work, x: number, y: number) => (y + LIFT) * W + x;
const inside = (k: Work, x: number, y: number) => x >= 0 && x < W && y >= -LIFT && y < k.rows;
function set(k: Work, x: number, y: number, t: number) {
  if (!inside(k, x, y)) return;
  const i = idx(k, x, y);
  k.tone[i] = Math.max(0, Math.min(k.n - 1, t));
  k.acc[i] = null;
}
function put(k: Work, x: number, y: number, c: string | null) {
  if (!inside(k, x, y)) return;
  const i = idx(k, x, y);
  k.acc[i] = c;
  if (!c) k.tone[i] = -1;
}
const toneAt = (k: Work, x: number, y: number) => (inside(k, x, y) && !k.acc[idx(k, x, y)] ? k.tone[idx(k, x, y)] : -1);
/** A tone moved by d where the pixel has one of the ramp's (not an accent, not empty). */
function shift(k: Work, x: number, y: number, d: number, least = 0) {
  const t = toneAt(k, x, y);
  if (t >= 0) set(k, x, y, Math.max(least, t + d));
}
/** A pixel a step darker: an accent of the band down its band, a tone down its ramp. */
function darken(k: Work, x: number, y: number) {
  if (!inside(k, x, y)) return;
  const a = k.acc[idx(k, x, y)];
  const band = k.g.band;
  if (a && band?.includes(a)) put(k, x, y, band[Math.max(0, band.indexOf(a) - 1)]);
  else shift(k, x, y, -1);
}
const F = (k: Work) => Math.min(2, k.n - 1);
const L = (k: Work) => Math.min(3, k.n - 1);

// --- How each kind lays its tones ------------------------------------------------------------------------------

/** Stone in courses (a quay's granite, a fortress, marble, bricks, setts, slabs): joints, each block's own shade, a lit top on each, chips, a crack, moss in the shadowed joints. */
function blocks(k: Work, c: number) {
  const { g, v } = k;
  const h = g.h ?? 8;
  const w = g.w ?? 16;
  const off = g.off ?? w / 2;
  const phase = w > W ? (c * W) % w : 0;
  const joint = g.fine ? 1 : 0;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      const course = Math.floor(y / h);
      const wy = y % h;
      const xx = x + phase + (course % 2 ? off : 0);
      const bx = Math.floor(xx / w);
      let wx = xx % w;
      // The block's own width: a split block's halves each their own.
      let wide = w;
      const half = Math.floor(w / 2) + (hash(v, course, bx, 9) < 0.5 ? -1 : 1);
      if (g.split && hash(v, course, bx, 8) < g.split) {
        if (wx >= half) {
          wx -= half;
          wide = w - half;
        } else wide = half;
      }
      if (wy === h - 1 || wx === 0) {
        set(k, x, y, joint);
        if (g.accent?.moss && wy === h - 1 && y >= k.rows / 2 && hash(v, x, y, 1) < 0.14) put(k, x, y, g.accent.moss);
        continue;
      }
      // Each block its own shade now and then (marble's slabs barely: a big wall of them would read as a board).
      const hb = hash(v, course, bx, 2);
      let t = hb < (g.fine ? 0 : 0.15) ? 1 : hb > (g.fine ? 0.93 : g.brick ? 0.95 : 0.88) ? L(k) : F(k);
      // Order 88: a block bevelled, its top and left edge lit and its bottom and right edge in shade (the light from the upper left), so
      // each reads as a stone with a face and not as a field between lines.
      if (g.brick) {
        // Order 105 (ADR 0087): a brick, its top catching the light and its right end in shade over the mortar's dark line, so a wall
        // reads in courses at a phone's size (a darker brick now and then, lit the same way).
        if (wy === 0 && wx < wide - 1) t++;
        else if (wx === wide - 1 && wy > 0) t--;
      } else if (!g.flat && h < 6) {
        // A small stone (the fortress's): its top lit, its right end in shade.
        if (wy === 0 && wx < wide - 1 && hb > 0.4) t++;
        else if (wx === wide - 1) t--;
      } else if (!g.flat) {
        if (wy === 0 || (wx === 1 && wy < h - 2)) t++;
        else if (wy === h - 2 || wx === wide - 1) t--;
        // Order 105: where the lit top meets the lit side, the stone catches the light (its fifth tone, `catches`).
        if (k.n > 4 && t === L(k) && ((wy === 0 && wx >= 2 && wx <= 4) || (wy === 1 && wx === 1))) t = 4;
        // Now and then a pit in its face: shaded on its upper left, lit on its lower right.
        const px = 2 + Math.floor(hash(v, course, bx, 10) * Math.max(1, wide - 5));
        const py = 1 + Math.floor(hash(v, course, bx, 11) * Math.max(1, h - 4));
        if (!g.fine && !g.smooth && hash(v, course, bx, 12) < 0.4) {
          if (wx === px && wy === py) t--;
          else if (wx === px + 1 && wy === py + 1) t++;
        }
      }
      if (g.round && (wy === 0 || wy === h - 2) && (wx === 1 || wx === w - 1)) t = 1;
      const hp = hash(v, x, y, 3);
      const speck = g.smooth ? 0 : g.fine || (!g.flat && h < 6) ? 0.015 : !g.flat ? 0.025 : 0.05;
      if (hp < speck) t--;
      else if (hp > 1 - speck * 0.6) t++;
      if (wy === 0 && wx === 1 && hash(v, course, bx, 4) < 0.3) t = 0;
      set(k, x, y, Math.max(1, Math.min(k.n - 1, t)));
    }
  // A vein across the marble's slabs: soft (order 105), broken now and then, as a vein fades into the stone.
  if (g.fine && !g.smooth && v % 2) {
    let cy = 2 + Math.floor(hash(v, 0, 0, 5) * 10);
    for (let x = 0; x < W && cy < k.rows - 1; x++) {
      if (toneAt(k, x, cy) > 1 && hash(v, x, cy, 17) < 0.72) set(k, x, cy, 1);
      if (hash(v, x, cy, 6) < 0.35) cy++;
    }
  }
  // A water stain down one variant's face in four (order 104): a few blocks' pixels a tone darker, ragged, under a joint.
  if ((v === 1 || v === 6) && !g.smooth && k.rows >= 8) {
    const sx = 2 + Math.floor(hash(v, 0, 0, 14) * (W - 6));
    const sy = 1 + Math.floor(hash(v, 0, 1, 15) * Math.max(1, k.rows - 8));
    for (let y = sy; y < sy + 5 && y < k.rows; y++)
      for (let x = sx; x < sx + 3 - (y > sy + 2 ? 1 : 0); x++) if (toneAt(k, x, y) > 1 && hash(v, x, y, 16) < 0.75) set(k, x, y, toneAt(k, x, y) - 1);
  }
  // A crack across one variant's face in four (two of the eight, each its own).
  if ((v === 3 || v === 4) && !g.fine && !g.smooth) {
    let cx = 3 + Math.floor(hash(v, 0, 0, 5) * 9);
    let cy = 1 + Math.floor(hash(v, 0, 0, 6) * Math.max(1, k.rows - 6));
    for (let i = 0; i < 3; i++) {
      if (toneAt(k, cx, cy) > 1) set(k, cx, cy, 1);
      cx += hash(v, i, 1, 7) < 0.5 ? 1 : 0;
      cy++;
    }
  }
}

/** Planks: boards with a lit top, grain, a knot, nail heads by each board's end, the gaps dark. */
function planks(k: Work) {
  const { v } = k;
  const h = k.g.h ?? 4;
  for (let y = 0; y < k.rows; y++) {
    const board = Math.floor(y / h);
    const wy = y % h;
    const end = board % 2 ? 7 : 15;
    for (let x = 0; x < W; x++) {
      if (wy === h - 1 || x === end) {
        set(k, x, y, 0);
        continue;
      }
      let t = F(k);
      if (wy === 0) t = L(k);
      if (hash(v, board, x >> 2, wy + 8) < 0.22 && wy > 0) t = 1;
      if (board === 1 && v === 1 && wy > 0) t = Math.min(t + 1, L(k));
      if (wy === 1 && (x === (end + 2) % W || x === (end + W - 2) % W)) t = 0;
      set(k, x, y, t);
    }
  }
  if (v === 2) {
    const kx = 4 + Math.floor(hash(v, 0, 0, 11) * 6);
    set(k, kx, 1, 0);
    set(k, kx + 1, 1, 1);
    set(k, kx, 2, 1);
  }
}

/** A crate: a frame of darker boards round boards with their grain, a brace across, nails at the frame's corners. */
function crate(k: Work) {
  const { v } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      const frame = x <= 1 || x >= W - 2 || y <= 1 || y >= W - 2;
      let t = frame ? 2 : 3;
      if (!frame && (y - 2) % 4 === 3) t = 1;
      if (!frame && hash(v, (y - 2) >> 2, x >> 2, 12) < 0.18) t = 2;
      // The brace, corner to corner, lit on its top.
      const d = x - y;
      if (!frame && (v % 2 ? x + y - (W - 1) : d) >= -1 && (v % 2 ? x + y - (W - 1) : d) <= 0) t = (v % 2 ? x + y - (W - 1) : d) === -1 ? 4 : 2;
      if (frame && (x === 0 || x === W - 1 || y === 0 || y === W - 1)) t = 1;
      set(k, x, y, t);
    }
  for (const [x, y] of [[1, 1], [W - 2, 1], [1, W - 2], [W - 2, W - 2]]) set(k, x, y, 0);
}

// Order 104 (V2.2, V2.4, ADR 0086): the ground under the lane carries its material all the way down. Under its top tile earth darkens
// the way a cut bank does: its shade comes in clods (a coarse noise, two to four pixels a clod, not a speckle) from the second tile down
// until it is most of it by the fourth (clods of its face stay), and the deepest tone comes into the shade under that; each step is the ramp's next, which is darker and
// cooler (`toned`), so the lane's top edge stays the lightest line. Its strata go on, fainter; its marks are its own and sparse, placed
// by the piece's key (variant, depth, stone): roots under the top, stones and pebbles, a seam of darker earth; sand gets ripples and a
// shell instead. Every mark is one tone from what is round it, so nothing under the lane is louder than its top two rows.
/** How far under the earth's top its shade has come in (0 to 1) and its deepest (0 to `DEEPEST`), at `deep` pixels under the top. */
const SHADE_FROM = 16;
const SHADE_BY = 56;
/** The most of the deep earth in shade: the rest stays in clods of its face, so it carries its grain all the way down. */
const SHADE_MOST = 0.68;
const DEEPEST_FROM = 56;
const DEEPEST = 0.35;
/** Each tone of a ramp's next darker and next lighter tone by its lightness (L*), not its place: a level's ramp is not always in order
 *  (Nordmarka's forest floor: its path's dark is lighter than its soil). */
const STEPS = new WeakMap<readonly string[], { down: number[]; up: number[] }>();
function steps(ramp: readonly string[]) {
  let s = STEPS.get(ramp);
  if (!s) {
    const order = ramp.map((c, i) => ({ i, L: lch(c).L })).sort((a, b) => a.L - b.L).map((o) => o.i);
    const down: number[] = [];
    const up: number[] = [];
    order.forEach((i, j) => {
      down[i] = order[Math.max(0, j - 1)];
      up[i] = order[Math.min(order.length - 1, j + 1)];
    });
    STEPS.set(ramp, (s = { down, up }));
  }
  return s;
}
/** A pixel a tone darker (`d` -1) or lighter (1) by lightness, where it has one of the ramp's tones. */
function stepL(k: Work, x: number, y: number, d: -1 | 1) {
  const t = toneAt(k, x, y);
  if (t >= 0) set(k, x, y, (d < 0 ? steps(k.g.ramp).down : steps(k.g.ramp).up)[t]);
}
function deepEarth(k: Work, x: number, y: number, deep: number): number {
  const { v } = k;
  const { down } = steps(k.g.ramp);
  const shade = SHADE_MOST * Math.max(0, Math.min(1, (deep - SHADE_FROM) / (SHADE_BY - SHADE_FROM)));
  const deepest = Math.max(0, Math.min(DEEPEST, ((deep - DEEPEST_FROM) / 64) * DEEPEST));
  // A coarse noise, so the darker earth comes in clods: cells of four by four, broken by cells of two.
  const n = hash(v, x >> 2, deep >> 2, 40) * 0.6 + hash(v, x >> 1, deep >> 1, 41) * 0.4;
  const face = F(k);
  let t = n < shade ? down[face] : face;
  if (t !== face && hash(v + 8, x >> 1, deep >> 1, 42) < deepest) t = down[t];
  // The strata go on down, fainter: a pixel of the next tone down along a wavering line, broken more often.
  if ((deep + Math.round(Math.sin((x * Math.PI) / 8 + v))) % 11 === 0 && hash(v, x >> 3, y, 22) < 0.3) t = down[t];
  return t;
}
/** The earth's own marks under its top tile, by its key: roots, a seam, ripples and a shell in sand. */
function deepMarks(k: Work) {
  const { g, v, depth } = k;
  const sand = g.top === "sand";
  const dark = (x: number, y: number) => stepL(k, x, y, -1);
  if (sand) {
    // Ripples: a short arc a tone down, lit (a tone up) on its upper side, in one tile of two, fewer deeper.
    if (hash(v, depth, 0, 43) < 0.6 - depth * 0.08) {
      const rx = 1 + Math.floor(hash(v, depth, 1, 44) * 9);
      const ry = 2 + Math.floor(hash(v, depth, 2, 45) * 11);
      const len = 4 + Math.floor(hash(v, depth, 3, 46) * 3);
      for (let i = 0; i < len; i++) {
        const yy = ry + (i === 0 || i === len - 1 ? 1 : 0);
        dark(rx + i, yy);
        if (i > 0 && i < len - 1) stepL(k, rx + i, yy - 1, 1);
      }
    }
    // A shell now and then: a pale pixel with its shadow under it.
    if (hash(v, depth, 4, 47) < 0.25) {
      const sx = 2 + Math.floor(hash(v, depth, 5, 48) * 11);
      const sy = 2 + Math.floor(hash(v, depth, 6, 49) * 11);
      const band = g.band ?? g.ramp;
      put(k, sx, sy, band[band.length - 1]);
      dark(sx, sy + 1);
      dark(sx + 1, sy + 1);
    }
    return;
  }
  // A root down from the top under it (the second tile), wandering, in about one tile of two; one deeper, thinner, in one of five.
  if ((depth === 1 && hash(v, 1, 0, 50) < 0.5) || (depth === 2 && hash(v, 2, 0, 50) < 0.2)) {
    let rx = 2 + Math.floor(hash(v, depth, 1, 51) * 12);
    const len = depth === 1 ? 6 + Math.floor(hash(v, depth, 2, 52) * 6) : 4;
    for (let y = 0; y < len && y < k.rows; y++) {
      dark(rx, y);
      const h = hash(v, depth, y, 53);
      if (h < 0.3) rx--;
      else if (h > 0.7) rx++;
      rx = Math.max(0, Math.min(W - 1, rx));
    }
  }
  // A seam of darker earth across the tile now and then: two rows a tone down, its edge ragged.
  if (depth >= 2 && hash(v, depth, 7, 54) < 0.25) {
    const sy = 3 + Math.floor(hash(v, depth, 8, 55) * 9);
    for (let x = 0; x < W; x++) {
      const yy = sy + (hash(v, x >> 2, depth, 56) < 0.5 ? 0 : 1);
      dark(x, yy);
      if (hash(v, x, depth, 57) < 0.4) dark(x, yy + 1);
    }
  }
}

/** Earth under its top band: the band (grass with tufts over its edge, sand, paving, gravel, moss, setts, snow), its dark line, then earth with pebbles, roots and strata. */
function earth(k: Work) {
  const { g, v, m } = k;
  const band = g.band ?? g.ramp;
  const top = (m & TOP) !== 0;
  const b0 = top ? 5 : 0;
  // The earth.
  for (let y = b0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      let t = F(k);
      if (g.under === "setts") {
        const wy = (y - b0) % 4;
        const wx = (x + (Math.floor((y - b0) / 4) % 2 ? 4 : 0)) % 8;
        t = wy === 3 || wx === 0 ? 0 : wy === 0 && wx === 1 ? L(k) : wx === 7 ? 1 : F(k);
        set(k, x, y, t);
        continue;
      }
      if (g.under === "lawn") {
        const hp = hash(v, x, y, 27);
        t = hp < 0.16 ? L(k) : hp < 0.32 ? 1 : F(k);
        if (y >= k.rows - 2) t = 1;
        set(k, x, y, t);
        continue;
      }
      // Order 88: strata a pixel up and down that meet at the tiles' seams, broken now and then; and the earth darker the deeper it lies
      // (the top tile's its face, the next with clods of shade, then more), so it is lightest where its top meets it.
      const hp = hash(v, x, y, 21);
      const deep = k.depth * TILE + y;
      if (k.depth >= 1) {
        set(k, x, y, deepEarth(k, x, y, deep));
        continue;
      }
      if ((deep + Math.round(Math.sin((x * Math.PI) / 8))) % 9 === 0 && hash(v, x >> 3, y, 22) < 0.45) t = 1;
      else if (deep > 12 && hash(v, x >> 1, y, 28) < Math.min(0.06, (deep - 12) / 200)) t = 1;
      if (hp < 0.012) t = 0;
      else if (hp > 0.985) t = L(k);
      set(k, x, y, t);
    }
  // A stone now and then (rounded, lit on its upper left, its shadow under it), at one of three heights; a pebble in two variants.
  if (k.stone && g.accent?.stone) {
    const [body, lit] = g.accent.stone;
    const px = 2 + Math.floor(hash(v, k.stone, k.depth, 23) * 10);
    const py = Math.max(b0 + 2, (k.stone - 1) * 4 + 1 + Math.floor(hash(v, k.stone, k.depth, 24) * 3));
    if (py + 3 < k.rows) {
      for (let yy = 0; yy < 2; yy++) for (let xx = 0; xx < 4; xx++) if (!((xx === 0 || xx === 3) && yy === 0)) put(k, px + xx, py + yy, (yy === 0 && xx < 3) || (xx === 0 && yy === 1) ? lit : body);
      for (let xx = 1; xx < 4; xx++) set(k, px + xx, py + 2, 0);
    }
  }
  for (let i = 0; i < (g.under ? 0 : g.accent?.stone ? (v === 1 || v === 3 ? 1 : 0) : 2); i++) {
    const px = 1 + Math.floor(hash(v, i, k.depth, 23) * 12);
    const py = Math.max(b0 + 1, 3 + Math.floor(hash(v, i, k.depth, 24) * 11));
    if (py + 1 >= k.rows) continue;
    if (g.accent?.pebble) {
      put(k, px, py, g.accent.pebble);
      put(k, px + 1, py, g.accent.pebble);
    } else {
      set(k, px, py, L(k));
      set(k, px + 1, py, L(k));
    }
    set(k, px, py + 1, 1);
    set(k, px + 1, py + 1, 0);
  }
  if (k.depth >= 1 && !g.under) deepMarks(k);
  if (top && k.depth === 0 && !g.under && g.top !== "paving" && g.top !== "setts") {
    // A root hanging from the band now and then.
    if (v % 2) {
      let rx = 2 + Math.floor(hash(v, 0, 3, 25) * 12);
      for (let y = 5; y < 8 && y < k.rows; y++) {
        set(k, rx, y, 1);
        if (hash(v, 0, y, 26) < 0.5) rx++;
      }
    }
  }
  if (!top) return;
  // The band.
  const T = (i: number) => band[Math.max(0, Math.min(band.length - 1, i))];
  const n = band.length;
  const face = Math.min(2, n - 1);
  const light = n - 1;
  for (let y = 0; y < 4; y++)
    for (let x = 0; x < W; x++) {
      const hp = hash(v, x, y, 31);
      let t = face;
      switch (g.top) {
        case "sand":
          if (y === 0) t = light;
          else if (hp < 0.16) t = 1;
          else if (hp > 0.9) t = light;
          // Order 105 (ADR 0087): ripples the wind laid (its hue cannot turn: a coin's gold), each a short ridge lit along its top and in
          // shade under it, every eight pixels and moved a variant's way, so a beach reads as sand and not as a band of speckle.
          if (y === 2 && (x + v * 3) % 8 < 3) t = light;
          if (y === 3 && (x + v * 3 + 7) % 8 < 3) t = 1;
          break;
        case "paving":
          if (y === 0) t = light;
          if (x === 7 || x === 15) t = 1;
          if (y === 3 && hp < 0.5) t = 1;
          break;
        case "setts": {
          const wx = (x + (y > 1 ? 4 : 0)) % 8;
          if (y === 0 || y === 2) t = wx === 0 ? 0 : wx === 1 ? light : face;
          else t = wx === 0 ? 0 : wx === 7 ? 1 : face;
          break;
        }
        case "gravel":
          t = hp < 0.22 ? 1 : hp > 0.78 ? light : face;
          if (y === 0 && hp > 0.4) t = light;
          if (hp > 0.985) t = 0;
          break;
        case "moss":
          t = hp < 0.18 ? light : hp < 0.3 ? 1 : face;
          if (y === 3) t = hp < 0.5 ? 1 : face;
          break;
        case "snow":
          t = y < 3 ? light : 1;
          if (y > 0 && y < 3 && hp < 0.12) t = face;
          break;
        default:
          // Grass (and reed stubble): blades lit at their tips, darker at their roots.
          if (y === 0) t = hp < 0.55 ? light : face;
          else if (hp < 0.2) t = 1;
          else if (hp > 0.9) t = light;
          if (y === 3) t = hp < 0.45 ? 1 : face;
      }
      set(k, x, y, t);
      k.acc[idx(k, x, y)] = T(t);
    }
  for (let x = 0; x < W; x++) {
    k.acc[idx(k, x, 4)] = T(0);
    k.tone[idx(k, x, 4)] = 0;
  }
  // A drain cover in the paving now and then: a grate of the band's dark in its own frame.
  if (g.top === "paving" && v === 2)
    for (let y = 1; y < 3; y++)
      for (let x = 3; x < 7; x++) {
        const t = y === 1 || x === 3 || x === 6 ? 1 : x % 2 ? 0 : 1;
        k.acc[idx(k, x, y)] = T(t);
      }
  if (g.top === "snow") {
    if (g.accent?.sparkle) for (let x = 0; x < W; x++) if (hash(v, x, 0, 33) < 0.07) put(k, x, 1, g.accent.sparkle);
    return;
  }
  // Grass tufts over the edge, and a flower now and then.
  if (g.top === "grass" || g.top === "reed" || g.top === undefined) {
    for (let i = 0; i < 3; i++) {
      if (hash(v, i, 0, 34) < 0.35) continue;
      const tx = 1 + Math.floor(hash(v, i, 1, 35) * 14);
      const hgt = 1 + Math.floor(hash(v, i, 2, 36) * (g.top === "reed" ? 3 : 2));
      for (let y = 1; y <= hgt; y++) put(k, tx + (y === hgt && hash(v, i, 3, 37) < 0.5 ? 1 : 0), -y, y === hgt ? T(light) : T(1));
    }
    if (g.accent?.flower && v === 1) {
      const fx = 3 + Math.floor(hash(v, 9, 1, 38) * 10);
      put(k, fx, -1, T(1));
      put(k, fx, -2, g.accent.flower);
    }
  }
}

/** Rock: facets each in its own tone, the cracks between them dark, each facet's upper edge lit; moss or grass on its top. */
function rock(k: Work) {
  const { g, v, m } = k;
  const seeds = Array.from({ length: 5 }, (_, i) => ({ x: hash(v, i, 0, 41) * W, y: hash(v, i, 1, 42) * k.rows, t: [1, 2, 2, 3, 2][i] }));
  const near = (x: number, y: number) => {
    let best = 0;
    let bd = Infinity;
    seeds.forEach((s, i) => {
      const d = (x - s.x) ** 2 * 0.55 + (y - s.y) ** 2;
      if (d < bd) {
        bd = d;
        best = i;
      }
    });
    return best;
  };
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      const s = near(x, y);
      let t = Math.min(seeds[s].t, k.n - 1);
      if ((x < W - 1 && near(x + 1, y) !== s) || (y < k.rows - 1 && near(x, y + 1) !== s)) t = hash(v, x, y, 43) < 0.75 ? 0 : 1;
      else if (y > 0 && near(x, y - 1) !== s) t = Math.min(t + 1, k.n - 1);
      if (hash(v, x, y, 44) < 0.05) t = Math.max(1, t - 1);
      set(k, x, y, t);
      if (g.accent?.moss && t > 1 && hash(v, x >> 1, y >> 1, 47) < 0.06) put(k, x, y, g.accent.moss);
    }
  if (m & TOP && g.band) {
    const T = g.band;
    for (let x = 0; x < W; x++) {
      const hp = hash(v, x, 0, 45);
      put(k, x, 0, T[hp < 0.5 ? T.length - 1 : Math.min(1, T.length - 1)]);
      put(k, x, 1, T[hp < 0.3 ? 0 : Math.min(1, T.length - 1)]);
      if (hash(v, x, 2, 46) < 0.3) put(k, x, 2, T[0]);
    }
  }
}

/** Snow: wind-packed layers, a bright crust with sparkles where the sky reaches it, its blue shadow side at an open right end. */
function snow(k: Work) {
  const { g, v, m } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      let t = F(k);
      const layer = (y + k.depth * 3 + (v & 1)) % 6;
      if (layer === 0 && hash(v, x >> 2, y, 51) < 0.8) t = L(k);
      else if (layer === 1 && hash(v, x >> 2, y, 52) < 0.8) t = 1;
      if (hash(v, x, y, 53) < 0.03) t = 1;
      set(k, x, y, t);
    }
  if (m & TOP) {
    for (let x = 0; x < W; x++) {
      set(k, x, 0, k.n - 1);
      set(k, x, 1, k.n - 1);
      set(k, x, 2, hash(v, x, 2, 54) < 0.7 ? k.n - 1 : L(k));
      set(k, x, 3, hash(v, x, 3, 55) < 0.6 ? 1 : F(k));
      if (g.accent?.sparkle && hash(v, x, 1, 56) < 0.07) put(k, x, 1, g.accent.sparkle);
    }
  }
  if (m & RIGHT) for (let y = (m & TOP) ? 1 : 0; y < k.rows; y++) for (let x = W - 3; x < W; x++) shift(k, x, y, -1);
}

/** Ice: a glassy sheet with streaks of light and a crack, its dark foot, over the snow it lies on. */
function ice(k: Work) {
  const { g, v } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      if (y > 8) {
        put(k, x, y, hash(v, x, y, 61) < 0.08 ? g.accent?.snowShade ?? g.ramp[1] : g.accent?.snow ?? g.ramp[L(k)]);
        continue;
      }
      let t = y === 8 ? 0 : F(k);
      if (y < 8 && (x - y * 2 + v * 5 + 33) % 11 === 0) t = L(k);
      if (y < 8 && (x - y * 2 + v * 5 + 34) % 11 === 0 && hash(v, x, y, 62) < 0.6) t = L(k);
      if (y === 0) t = k.n - 1;
      if (y > 0 && y < 8 && hash(v, x, y, 63) < 0.025) t = k.n - 1;
      set(k, x, y, t);
    }
  if (v === 1) {
    let cx = 4 + Math.floor(hash(v, 0, 0, 64) * 8);
    for (let y = 1; y < 7; y++) {
      set(k, cx, y, 1);
      cx += hash(v, y, 0, 65) < 0.5 ? -1 : 1;
    }
  }
}

/** Steel: a plate with its seams, a rivet at each corner (lit, its shadow under it), brushed streaks. */
function steel(k: Work) {
  const { g, v } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      let t = F(k);
      if (x === W - 1 || y === k.rows - 1) t = 0;
      else if (x === 0 || y === 0) t = L(k);
      if (hash(v, x >> 1, y, 71) < 0.1 && y > 0) t = 1;
      set(k, x, y, t);
    }
  for (const [x, y] of [[2, 2], [W - 4, 2], [2, k.rows - 4], [W - 4, k.rows - 4]]) {
    if (y < 1 || y >= k.rows - 2) continue;
    if (g.accent?.rivet) put(k, x, y, g.accent.rivet);
    else set(k, x, y, k.n - 1);
    set(k, x + 1, y + 1, 0);
  }
}

/** Concrete: the formwork's boards in its face, tie holes, a stain running from one, pits. */
function concrete(k: Work) {
  const { v } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      let t = F(k);
      // The formwork's joint every eight rows, a board's mark faint now and then, pits.
      if (y % 8 === 7) t = 1;
      else if (y % 8 === 0 && hash(v, x >> 2, y, 81) < 0.3) t = Math.max(1, F(k) - 1);
      if (hash(v, x, y, 82) < 0.03) t = 1;
      if (hash(v, x, y, 83) > 0.985) t = L(k);
      set(k, x, y, t);
    }
  const tx = 2 + Math.floor(hash(v, 0, 0, 84) * 10);
  const ty = 2 + Math.floor(hash(v, 0, 1, 85) * 4);
  if (ty + 1 < k.rows) {
    set(k, tx, ty, 0);
    set(k, tx + 1, ty, 0);
    if (v === 2) for (let y = ty + 1; y < ty + 5 && y < k.rows; y++) set(k, tx + (y > ty + 2 ? 1 : 0), y, 1);
  }
}

/** A steel girder: its flanges lit on top, its web in shade, a pair of bolts at every other tile, rust in a speck or two. */
function girder(k: Work, c: number) {
  const { v } = k;
  for (let y = 0; y < k.rows; y++)
    for (let x = 0; x < W; x++) {
      let t = y < 3 || y > 12 ? F(k) : 1;
      if (y === 0) t = k.n - 1;
      else if (y === 1 || y === 13) t = L(k);
      else if (y === 2 || y === 15 || y === 3) t = 0;
      if (y > 3 && y < 12 && (x === 1 || x === W - 2)) t = 0;
      if (y > 3 && y < 12 && x > 1 && x < W - 2 && hash(v, x, y, 75) < 0.05) t = F(k);
      set(k, x, y, t);
    }
  if (c % 2 === 0)
    for (const by of [5, 9]) {
      set(k, 4, by, L(k));
      set(k, 5, by + 1, 0);
      set(k, W - 5, by, L(k));
      set(k, W - 4, by + 1, 0);
    }
}

const KINDS: Record<Kind, (k: Work, c: number) => void> = { blocks, planks, earth, rock, snow, ice, steel, concrete, crate, girder };

/** The edges every kind gets: the lit top (or its kerb, or its snow), the dark ends, the shadowed foot, the underside, the shadow in a step's corner. */
function edges(k: Work) {
  const { g, m, v } = k;
  const last = k.rows - 1;
  const top = (m & TOP) !== 0;
  const banded = g.kind === "earth" || g.kind === "snow" || (g.kind === "rock" && g.band);
  if (top && !banded) {
    if (g.kerb) {
      g.kerb.forEach((c, y) => {
        for (let x = 0; x < W; x++) put(k, x, y, c);
      });
      // Chips in the kerb's face now and then.
      for (let x = 1; x < W - 1; x++) if (hash(v, x, 1, 91) < 0.08 && g.accent?.salt) put(k, x, 1, g.kerb[g.kerb.length - 1]);
    } else for (let x = 0; x < W; x++) shift(k, x, 0, 1, 1);
  }
  if (m & FOOT) for (let x = 0; x < W; x++) shift(k, x, last, -1);
  if (m & UNDER) {
    for (let x = 0; x < W; x++) {
      set(k, x, last, 0);
      shift(k, x, last - 1, -1);
    }
  }
  const below = top && g.kerb ? g.kerb.length : 0;
  if (m & CL) for (let y = 0; y < 2; y++) for (let x = 0; x < 3 - y; x++) darken(k, x, y + below);
  if (m & CR) for (let y = 0; y < 2; y++) for (let x = W - 3 + y; x < W; x++) darken(k, x, y + below);
  // An open end: a dark line (earth's band its own dark, its earth and snow a shade, not the darkest).
  const endTone = (x: number, y: number) => {
    if (g.end) put(k, x, y, g.end);
    else if (g.kind === "earth" && top && y < 5) put(k, x, y, (g.band ?? g.ramp)[0]);
    else set(k, x, y, g.kind === "earth" || g.kind === "snow" ? 1 : 0);
  };
  if (m & LEFT) for (let y = 0; y < k.rows; y++) if (toneAt(k, 0, y) >= 0 || k.acc[idx(k, 0, y)]) endTone(0, y);
  if (m & RIGHT) for (let y = 0; y < k.rows; y++) if (toneAt(k, W - 1, y) >= 0 || k.acc[idx(k, W - 1, y)]) endTone(W - 1, y);
  // Rounded where an end meets the sky: rock, earth and snow lose their outer corner.
  if (top && (g.kind === "rock" || g.kind === "earth" || g.kind === "snow")) {
    if (m & LEFT) {
      put(k, 0, 0, null);
      put(k, 1, 0, null);
      put(k, 0, 1, null);
    }
    if (m & RIGHT) {
      put(k, W - 1, 0, null);
      put(k, W - 2, 0, null);
      put(k, W - 1, 1, null);
    }
  }
  if (m & WATERLINE) {
    for (let y = 0; y < Math.min(4, k.rows); y++) for (let x = 0; x < W; x++) shift(k, x, y, -1, 1);
    if (g.accent?.weed) for (let x = 0; x < W; x++) if (hash(v, x, 0, 92) < 0.3) put(k, x, 2 + (x & 1), g.accent.weed);
  }
  if (m & SALT && g.accent?.salt)
    for (let y = Math.max(0, k.rows - 6); y < k.rows; y++)
      for (let x = 0; x < W; x++) if (toneAt(k, x, y) > 0 && hash(v, x, y, 93) < 0.08 + (y - (k.rows - 6)) * 0.05) put(k, x, y, g.accent.salt);
  // Tufts over a wall's worn top (the fortress's moss).
  if (top && g.accent?.tuft && !(m & SNOWY)) for (let x = 1; x < W - 1; x += 1) if (hash(v, x, -1, 97) < 0.22) put(k, x, -1, g.accent.tuft);
  if (m & SNOWY && !(g.kind === "snow" || g.top === "snow")) {
    for (let x = 0; x < W; x++) {
      put(k, x, 0, SNOW.lying);
      put(k, x, 1, hash(v, x, 1, 94) < 0.8 ? SNOW.lying : SNOW.shade);
      if (hash(v, x, 2, 95) < 0.25) put(k, x, 2, SNOW.shade);
      if (hash(v, x, 0, 96) < 0.06) put(k, x, 0, WHITE);
    }
    for (let y = -LIFT; y < 0; y++) for (let x = 0; x < W; x++) put(k, x, y, null);
  }
}

// --- The edge he can stand on (order 146, ADR 0128) ---------------------------------------------------------------
//
// One way of saying "you can stand here", on everything he can stand on: a light line two pixels high over a dark one as high, closed at
// each open end. What hangs, floats or moves has it in the paint's yellow (`render/stand.ts`, the ledges below); the ground, the roofs, the
// walls, the quays and the slopes in the level's own light (`Art.edge`). The light line is what is seen against something dark and the dark
// one against something pale, so no backdrop has to be drawn for it. It is part of the piece it lies on, painted once with it (`rim`), and
// where a level draws a top its own way (a ship, a roof, a slope) the same rows are laid over it, one kept piece a tile. `render/easy.test.ts`
// measures it in every level.

/** The rows of the edge: two light, two dark. */
export const RIM = 4;
/** The edge where a level says no other: a warm light and the game's dark. */
const EDGE_LIGHT: readonly [string, string] = ["#f6ecd8", "#1d1b22"];
/** The colours now, and as a key. Null: the tiles drawn are under the ground (the rows below the map), where nothing is a top. */
let rimInk: readonly [string, string] | null = EDGE_LIGHT;
/** Every colour a level's edge is painted in: its light and its dark, and a fleck of each. `render/palette.test.ts` holds them off every role's. */
export const edgeTones = ([light, dark]: readonly [string, string] = EDGE_LIGHT) => [light, mix(light, dark, 0.18), dark, mix(dark, light, 0.14)] as const;
let rimKey = "";
/** The last tile drew its edge itself, with its piece. */
let rimmed = false;
/** Ground at height y that a slope covers at x: right under it, or behind one that comes down to it (the Opera's). In the hollow under a jump he walks. */
export const underSlope = (map: TileMap, x: number, y: number) =>
  map.ramps.some(({ points: p }) => {
    const [a, b] = [p[0], p[p.length - 1]];
    if (x < a[0] || x > b[0]) return false;
    const over = y - (map.rampAt(x) ?? y);
    return over > 2 && (over < 3 * TILE || Math.abs(a[1] - y) < 3 || Math.abs(b[1] - y) < 3);
  });
/**
 * What of the edge tile (c, r) has: none (0), or 1, with 2 where its left end is open and 4 its right. Ground under a slope has none (he
 * walks the slope), nor ground that hurts him all the time (a live rail, a floor of rebar): the edge says he can stand there.
 */
export function rimAt(map: TileMap, c: number, r: number): number {
  const top = (cc: number) => map.isSolid(cc, r) && !map.isSolid(cc, r - 1) && !map.isWater(cc, r - 1) && !map.isWater(cc, r);
  if (!rimInk || !top(c)) return 0;
  const x = c * TILE;
  const y = r * TILE;
  if (underSlope(map, x + TILE / 2, y)) return 0;
  for (const h of (map as { hazards?: readonly Hazard[] }).hazards ?? []) if (!h.beat && h.x < x + TILE && h.x + h.w > x && h.y < y && h.y + h.h > y - 6) return 0;
  const open = (cc: number) => !map.isSolid(cc, r) && !map.isOneWay(cc, r);
  return 1 | (open(c - 1) ? 2 : 0) | (open(c + 1) ? 4 : 0);
}
/** The colour of the edge's pixel (x, y) along a top whose open ends are at `x === 0` and `x === w - 1`: a fleck in the light's lower row and in the dark's, so it is a worn edge and not a ruled line. */
function rimPixel(x: number, y: number, first: boolean, last: boolean, v: number): string {
  const [light, worn, dark, lifted] = edgeTones(rimInk ?? EDGE_LIGHT);
  if (first || last) return dark;
  if (y === 0) return light;
  if (y === 1) return hash(v, x, 1, 101) < 0.16 ? worn : light;
  return y === 3 && hash(v, x >> 1, 3, 102) < 0.3 ? lifted : dark;
}
/** The edge laid on a piece as it is worked out: last of all, over whatever its kind has at its top. */
function rim(k: Work, e: number) {
  const [from, to] = k.g.cols ?? [0, W - 1];
  for (let y = 0; y < RIM; y++)
    for (let x = from; x <= to; x++) put(k, x, y, rimPixel(x, y, x === from && (e & 2) > 0, x === to && (e & 4) > 0, k.v));
}
const variant = (c: number, r: number) => Math.floor(hash(c, r, 7) * 4);
/** The same rows alone, for a top a level draws its own way. */
function strip(c: number, r: number, x: number, y: number, e: number) {
  const v = variant(c, r);
  const key = `rim|${v}|${e}${rimKey}`;
  let p = pieces.get(key);
  if (!p) {
    const own = runsOf(W, RIM, (px, py) => rimPixel(px, py, px === 0 && (e & 2) > 0, px === W - 1 && (e & 4) > 0, v));
    for (let i = 1; i < own.runs.length; i += 4) own.runs[i] += LIFT;
    pieces.set(key, (p = { ...own, h: LIFT + RIM }));
  }
  draw(p, x, y);
}
/** What had an edge this frame, as its tiles were drawn: a tile (its column, row and ends) or a bit of a slope (its kept piece). */
const edged: ({ c: number; r: number; e: number } | { p: Piece; x: number; y: number; n: number })[] = [];
/** How long a bit of a slope's edge is: short, so a slope of one gradient is the same few kept pieces all along. */
const BIT = 32;
/**
 * The edge along a line that is not level: `at(x)` the surface's height at world x, from `x0` to `x1`; where it ends in the open says `ends`.
 */
export function edgeAlong(at: (x: number) => number, x0: number, x1: number, ends = 0, own?: Art["edge"]) {
  if (own) edgeInk(own);
  if (!rimInk) return;
  for (let a = x0 + Math.floor(Math.max(0, view.camX - x0) / BIT) * BIT; a < Math.min(x1, view.camX + view.w); a += BIT) {
    const n = Math.min(BIT, x1 - a);
    const ys = Array.from({ length: n }, (_, i) => Math.round(at(a + i + 0.5)));
    const top = Math.min(...ys);
    const e = (a === x0 ? ends & 2 : 0) | (a + n === x1 ? ends & 4 : 0);
    const h = Math.max(...ys) - top + RIM;
    const p = custom(`slope${rimKey} ${e} ${ys.map((y) => y - top).join(" ")}`, n, h, (px, py) => {
      const k = py - ys[px] + top;
      return k < 0 || k >= RIM ? null : rimPixel(px, k, px === 0 && (e & 2) > 0, px === n - 1 && (e & 4) > 0, 0);
    });
    drawProp(p, a, top, n);
    edged.push({ p, x: a, y: top, n });
  }
}
/** Every slope of the map in view, its edge along it. */
function slopes(map: TileMap) {
  for (const { points } of map.ramps) {
    const x0 = points[0][0];
    const x1 = points[points.length - 1][0];
    if (x1 > view.camX && x0 < view.camX + view.w) edgeAlong((x) => map.rampAt(x) ?? 0, x0, x1);
  }
}
const edgeInk = (own: typeof rimInk) => {
  if (own !== rimInk) (rimInk = own), (rimKey = own ? `|${own}` : "");
};
/** How many tiles of the long edge there are before it comes round again; it is kept twice as long, so what is in view is one copy. */
const ROUND = 16;
/** The long edge, one a level's colours. */
const bands = new Shelf<string, HTMLCanvasElement>(letGo);
/** The edge along `n` tiles from (c, r), copied from the long one, its open ends (as `rimAt` says them) closed. */
function along(g: CanvasRenderingContext2D, c: number, r: number, n: number, e: number) {
  if (typeof document === "undefined") {
    for (let i = 0; i < n; i++) strip(c + i, r, (c + i) * TILE, r * TILE, 1 | (i ? 0 : e & 2) | (i < n - 1 ? 0 : e & 4));
    return;
  }
  const long = 2 * ROUND * W;
  let b = bands.get(rimKey);
  if (!b) {
    bands.set(rimKey, (b = blank(long, RIM)));
    runsOnto(b.getContext("2d")!, runsOf(long, RIM, (x, y) => rimPixel(x % W, y, false, false, variant(Math.floor(x / W) % ROUND, 0))), 0, 0, long);
  }
  const y = r * TILE - view.camY;
  let x = c * W + (e & 2 ? 1 : 0);
  const to = (c + n) * W - (e & 4 ? 1 : 0);
  if (e & 2) R(c * W, r * TILE, 1, RIM, (rimInk ?? EDGE_LIGHT)[1]);
  if (e & 4) R(to, r * TILE, 1, RIM, (rimInk ?? EDGE_LIGHT)[1]);
  while (x < to) {
    const from = x % (ROUND * W);
    const w = Math.min(to - x, long - from);
    g.drawImage(b, from, 0, w, RIM, x - view.camX, y, w, RIM);
    x += w;
  }
}
/**
 * Every edge drawn this frame once more, for a part of its own light: the light that falls and the shade (order 124) lie over the ground
 * and evened the edge's two lines out, and after dusk the night's tint did. Kept pieces copied, over the light, under what moves (feel's `fall`).
 */
export const EDGE_AGAIN: Record<Sky["phase"], number> = { day: 0.9, evening: 0.85, twilight: 0.8, night: 0.75 };
/** The same over a level's own dark (Nordmarka's, the lane at Vålerenga): enough to find by, where his lamp does not reach. */
export const EDGE_IN_THE_DARK = 0.3;
export function edgesAgain(g: CanvasRenderingContext2D, share: number) {
  target(g);
  g.globalAlpha = share;
  for (let i = 0; i < edged.length; ) {
    const k = edged[i++];
    if ("p" in k) {
      drawProp(k.p, k.x, k.y, k.n);
      continue;
    }
    // Tiles side by side are one run: a copy a tile was three quarters of what the whole edge cost.
    let n = 1;
    let last = k;
    for (let q = edged[i]; q && "c" in q && q.r === k.r && q.c === k.c + n; q = edged[++i]) (last = q), n++;
    along(g, k.c, k.r, n, (k.e & 2) | (last.e & 4));
  }
  g.globalAlpha = 1;
}
/** A new frame: no edge drawn yet. */
export const noEdges = () => void (edged.length = 0);
/** The page's three calls (`render/tiles.ts`): the level's colours before its tiles are drawn (none under the ground); a tile whose level drew its top its own way; the slopes. */
TEXTURED.edge = (art) => {
  // (The page empties the list each frame, `noEdges`; where nothing does, it is kept short here.)
  if (edged.length > 999) edged.length = 0;
  edgeInk(art && (art.edge ?? EDGE_LIGHT));
};
TEXTURED.rim = (map, c, r, x, y) => {
  const e = rimAt(map, c, r);
  if (!e) return void (rimmed = false);
  edged.push({ c, r, e });
  if (!rimmed) strip(c, r, x, y, e);
  rimmed = false;
};
TEXTURED.slopes = slopes;

// --- Pieces, kept on sheets -----------------------------------------------------------------------------------

export interface Piece {
  /** Four numbers a run: x, y from the piece's top left (LIFT rows over the tile), its length, its colour's index. */
  runs: Int16Array;
  ink: string[];
  h: number;
  /** Where it is on its sheet. */
  sheet?: HTMLCanvasElement;
  sx?: number;
  sy?: number;
  /** A prop's own canvas, painted from its runs the first time it is drawn. */
  c?: HTMLCanvasElement;
  /** A large one on a page: made a part at a time (`inParts`). */
  parts?: Parts;
  /** Its runs joined down the rows where a run is the same as the one under it (x, y, w, h, colour), for drawing where there is no page. */
  rects?: Int16Array;
}

function work(g: Grain, v: number, m: number, depth: number, c: number, stone = 0, e = 0): Piece {
  const rows = g.rows ?? TILE;
  const k: Work = { g, v, m, depth, stone, rows, n: g.ramp.length, tone: new Int8Array(W * (rows + LIFT)).fill(-1), acc: Array<string | null>(W * (rows + LIFT)).fill(null) };
  KINDS[g.kind](k, c);
  edges(k);
  if (e) rim(k, e);
  if (g.cols) for (let y = -LIFT; y < rows; y++) for (let x = 0; x < W; x++) if (x < g.cols[0] || x > g.cols[1]) put(k, x, y, null);
  const ink: string[] = [];
  const at = new Map<string, number>();
  const runs: number[] = [];
  for (let y = 0; y < rows + LIFT; y++)
    for (let x = 0; x < W; ) {
      const i = y * W + x;
      const col = k.acc[i] ?? (k.tone[i] >= 0 ? g.ramp[k.tone[i]] : null);
      if (!col) {
        x++;
        continue;
      }
      let n = 1;
      while (x + n < W && (k.acc[i + n] ?? (k.tone[i + n] >= 0 ? g.ramp[k.tone[i + n]] : null)) === col) n++;
      if (!at.has(col)) {
        at.set(col, ink.length);
        ink.push(col);
      }
      runs.push(x, y, n, at.get(col)!);
      x += n;
    }
  return { runs: Int16Array.from(runs), ink, h: rows + LIFT };
}

const SHEET = 512;
const CELL_H = TILE + LIFT;
const pieces = new Map<string, Piece>();
let sheet: HTMLCanvasElement | null = null;
let slot = 0;
const PER_SHEET = (SHEET / W) * Math.floor(SHEET / CELL_H);

/** A piece's place on a sheet, painted there the first time. */
function onSheet(p: Piece) {
  if (p.sheet) return;
  if (!sheet || slot >= PER_SHEET) {
    sheet = document.createElement("canvas");
    sheet.width = sheet.height = SHEET;
    slot = 0;
  }
  p.sheet = sheet;
  p.sx = (slot % (SHEET / W)) * W;
  p.sy = Math.floor(slot / (SHEET / W)) * CELL_H;
  slot++;
  runsOnto(sheet.getContext("2d")!, p, p.sx, p.sy, W);
}
/** A piece's runs put where nothing is yet, `w` wide, its top left at (x, y): written in one go (order 125), what is see-through painted. */
function runsOnto(g: CanvasRenderingContext2D, p: Piece, x: number, y: number, w: number) {
  const r = p.runs;
  let wide = 0;
  for (let i = 0; i < r.length; i += 4) wide = Math.max(wide, r[i] + r[i + 2]);
  const data = wide > w ? null : room(g, w, p.h);
  const inks = p.ink.map((c) => (data ? inkOf(c) : 0));
  if (data) {
    const px = new Uint32Array(data.data.buffer);
    for (let i = 0; i < r.length; i += 4) px.fill(inks[r[i + 3]], r[i + 1] * w + r[i], r[i + 1] * w + r[i] + r[i + 2]);
    g.putImageData(data, x, y);
  }
  for (let i = 0; i < r.length; i += 4) {
    if (inks[r[i + 3]]) continue;
    g.fillStyle = p.ink[r[i + 3]];
    g.fillRect(x + r[i], y + r[i + 1], r[i + 2], 1);
  }
}

/** Draws a piece with its tile's top left at world (x, y): one copy (as runs where there is no page, for the tests). */
function draw(p: Piece, x: number, y: number) {
  const r = p.runs;
  if (typeof document === "undefined") {
    for (let i = 0; i < r.length; i += 4) R(x + r[i], y - LIFT + r[i + 1], r[i + 2], 1, p.ink[r[i + 3]]);
    return;
  }
  onSheet(p);
  ctx().drawImage(p.sheet!, p.sx!, p.sy!, W, p.h, Math.round(x) - view.camX, Math.round(y) - LIFT - view.camY, W, p.h);
}

/** A piece made by `custom` (no lift above it), its top left at world (x, y), copied from the sheets as a tile is (order 88: the water's
 *  top, drawn a tile at a time). */
export function drawFlat(p: Piece, x: number, y: number) {
  draw(p, x, y + LIFT);
}

/** The piece of `g` for a tile with edges `m` (bits), a variant from its place, at a depth (0 to 3) under its top. */
export function piece(given: Grain, c: number, r: number, m: number, depth = 0, e = 0): Piece {
  const g = toned(given);
  // Order 104 (#303 item 2, ADR 0086): a wall's blocks, and earth under its top, in eight variants, the even columns' four and the odd
  // columns' four, so no two side by side are ever the same face; the rest in four, as they were.
  const v = g.kind === "blocks" || (g.kind === "earth" && depth >= 1) ? (c & 1) * 4 + Math.floor(hash(c, r, 7) * 4) : Math.floor(hash(c, r, 7) * 4);
  const phase = (g.w ?? 0) > W ? ((c * W) % g.w!) / W : g.kind === "girder" ? c % 2 : 0;
  // Earth's stone, in about one tile in six (order 88).
  const stone = g.kind === "earth" && g.accent?.stone && !g.under && hash(c, r, 31) < 0.16 ? 1 + Math.floor(hash(c, r, 32) * 3) : 0;
  const key = `${g.name}|${v}|${m}|${depth}|${phase}|${stone}${e ? `|${e}${rimKey}` : ""}`;
  let p = pieces.get(key);
  if (!p) pieces.set(key, (p = work(g, v, m, depth, c, stone, e)));
  return p;
}

/** The edges of tile (c, r) as the map has them. `open` says what counts as nothing above (water, for a level whose banks are under it). */
export function edgesAt(map: TileMap, c: number, r: number, sky: Sky | null, open = (cc: number, rr: number) => !map.isSolid(cc, rr) && !map.isWater(cc, rr)) {
  const t = map.tileAt(c, r);
  let m = 0;
  if (open(c, r - 1)) m |= TOP;
  if (!map.isSolid(c - 1, r)) m |= LEFT;
  if (!map.isSolid(c + 1, r)) m |= RIGHT;
  if (r + 1 < map.rows && map.isSolid(c, r + 1) && map.tileAt(c, r + 1) !== t) m |= FOOT;
  if (r + 1 < map.rows && !map.isSolid(c, r + 1) && !map.isWater(c, r + 1)) m |= UNDER;
  if (m & TOP && map.isSolid(c - 1, r - 1)) m |= CL;
  if (m & TOP && map.isSolid(c + 1, r - 1)) m |= CR;
  if (m & TOP && sky?.snow) m |= SNOWY;
  for (const s of [-1, 1]) {
    if (map.isWater(c + s, r) && !map.isWater(c + s, r - 1)) m |= WATERLINE;
    if (map.isWater(c + s, r + 1) && !map.isWater(c + s, r) && !map.isSolid(c + s, r)) m |= SALT;
  }
  return m;
}

/** For the tests: every tile drawn from the textured set (its row times 4096 and its column), and every material that drew one. */
export const DRAWN: { tiles?: Set<number>; grains?: Set<Grain>; pieces?: Map<number, { p: Piece; g: Grain }> } = {};

/** A tile of `g` at (c, r), its top left at (x, y): its edges from the map, unless the level says them. */
export function tile(g: Grain, c: number, r: number, x: number, y: number, map: TileMap, sky: Sky | null, m = edgesAt(map, c, r, sky), depth = 0) {
  // Under the map's foot nothing is a top (order 146): the bed's sand, a quay's kerb, was painted again every sixteen pixels down a tall screen.
  if (!rimInk) m &= ~(TOP | CL | CR | SNOWY);
  // Order 104: a level's own earth or concrete knows how deep under its top it lies, as the shared ground does (the level gave none).
  if (!depth && (g.kind === "earth" || g.kind === "concrete") && g !== BED && !(m & TOP)) while (depth < DEPTHS && map.isSolid(c, r - depth - 1)) depth++;
  const e = m & TOP && g !== BED ? rimAt(map, c, r) : 0;
  const p = piece(g, c, r, m, depth, e);
  draw(p, x, y);
  rimmed ||= e > 0;
  DRAWN.pieces?.set(r * 4096 + c, { p, g });
  DRAWN.tiles?.add(r * 4096 + c);
  DRAWN.grains?.add(toned(g));
  return true;
}

/** How deep under its top a tile of earth or concrete is told it lies, at most (order 104: 3 until then, all of it at the fourth's). */
const DEPTHS = 6;

/** The edge bits, for a level that works its own out. */
export const EDGE = { TOP, LEFT, RIGHT, FOOT, UNDER, CL, CR, SNOWY, WATERLINE, SALT, WET: WATERLINE | SALT } as const;

// --- The shared tiles (`render/tiles.ts`'s letters) -----------------------------------------------------------

const P = PALETTE;
/** The quay's granite: dressed blocks in courses, a kerb of worn granite where the sky reaches it, salt at the waterline. */
export const QUAY: Grain = {
  name: "quay",
  kind: "blocks",
  ramp: [STONE.mortar, STONE.dark, STONE.base, STONE.light],
  h: 8,
  w: 16,
  off: 8,
  kerb: [mix(MASONRY.worn, WHITE, 0.25), MASONRY.worn, mix(MASONRY.worn, STONE.light, 0.5), STONE.mortar],
  accent: { salt: mix(STONE.light, WHITE, 0.35), weed: mix(P.grassDark, P.waterDeep, 0.45), moss: STONE.moss }
};
/** The Opera's marble: big slabs, fine seams, a sheen. Order 105 (ADR 0087): each slab lit along its top and left and in shade along its
 * foot and right, as order 88 bevelled stone (it was flat: its shade cannot turn cool, an enemy's mint is near). */
export const MARBLE: Grain = { name: "marble", kind: "blocks", ramp: [FACADE.marbleEdge, FACADE.marbleSeam, FACADE.marbleWall, FACADE.marble], h: 16, w: 48, off: 24, fine: true, kerb: [FACADE.marble, FACADE.marble, FACADE.marble, FACADE.marbleEdge] };
/** The fortress: rough stone in small courses, moss in its shadowed joints, worn on top. */
// Order 28: its joints quietened to halfway between the mortar and the dark stone (the busiest material of order 26, 8.3 of
// lightness between neighbours against a band of 6.4: `render/palette.test.ts`, "the lane's ground keeps a band of its own").
export const FORTRESS: Grain = { name: "fortress", kind: "blocks", ramp: [mix(STONE.mortar, STONE.dark, 0.5), STONE.dark, STONE.base, STONE.light], h: 4, w: 8, off: 4, split: 0.3, kerb: [MASONRY.edge, MASONRY.worn], end: MASONRY.edge, accent: { moss: STONE.moss, tuft: STONE.moss } };
/** What a wall of brick paints already: its mortar, its courses, its face and its kerb's worn light. */
const BRICK_OWN = [mix(BRICK.red, INK, 0.45), BRICK.course, BRICK.red, mix(BRICK.red, WHITE, 0.3)];
/** Brick: courses of bricks, a few darker, chipped corners. Order 105 (ADR 0087): its hue cannot turn (an enemy's red, a coin's copper),
 * so it has a value step instead: each brick's top lit in a lighter, greyer brick held no nearer any role than the brick (`held`). */
export const BRICKS: Grain = { name: "brick", kind: "blocks", ramp: [mix(BRICK.red, INK, 0.45), BRICK.course, BRICK.red, held(BRICK.red, valued(BRICK.red, 6, 0.8), BRICK_OWN, ROLE_ALL)], h: 4, w: 8, off: 4, brick: true, kerb: [mix(BRICK.red, INK, 0.45), mix(BRICK.red, WHITE, 0.3)] };
/** Planks: a jetty's deck, five rows. */
/** The longship's stern under its deck, and a jetty: planks five rows deep. */
export const JETTY: Grain = { name: "jetty", kind: "planks", ramp: [P.woodDark, mix(P.wood, P.woodDark, 0.45), P.wood, mix(P.wood, WHITE, 0.25)], h: 5, rows: 5 };
/** A deck as deep as a tile (the longship's stern). */
export const DECK: Grain = { name: "deck", kind: "planks", ramp: [P.woodDark, mix(P.wood, P.woodDark, 0.45), P.wood, mix(P.wood, WHITE, 0.25)], h: 4 };
/** Rock: grey facets, grass on top. */
export const ROCK: Grain = { name: "rock", kind: "rock", ramp: [mix(P.rockDark, INK, 0.5), P.rockDark, mix(P.rock, P.rockDark, 0.35), P.rock, mix(P.rock, WHITE, 0.15)], band: [P.grassDark, P.grass] };
/** A crate: the front page's colours, laid as boards in a frame. */
export const CRATE: Grain = { name: "crate", kind: "crate", ramp: [P.crateEdge, P.crate, P.crateShade, P.wood] };

/** Earth under a level's surface (`LevelDef.art.ground`), one material for each surface. */
const earths = new Map<string, Grain>();
export function earthOf(s: Surface): Grain {
  const key = `${s.top} ${s.dot} ${s.fill} ${s.kind ?? ""}`;
  let g = earths.get(key);
  if (!g) {
    // The pebble the kit draws in earth (a quarter black over it) is the earth's shade here.
    // No lighter earth (a lighter brown comes near the copper of a coin and the enemies' orange): its pebbles are lit
    // in its top's own dark (the grass's, the sand's, the paving's), a colour the level already paints.
    // Order 88: its two shades a step of lightness apart (they were both 8 under the face), hue-shifted as every material is (`toned`).
    const L = lch(s.fill).L;
    // (Its shade is not lightened: a lighter brown would come toward a coin's copper; its deepest goes deeper.)
    const body = [kept(mix(s.fill, INK, 0.38), step(s.fill, 0, { L: L - 15 }), ROLE_GUARD), mix(s.fill, "#000000", 0.25), s.fill];
    const band = s.kind === "snow" ? [SNOW.shade, mix(SNOW.shade, SNOW.lying, 0.5), SNOW.lying] : [s.dot, mix(s.top, s.dot, 0.5), s.top, mix(s.top, WHITE, 0.18)];
    earths.set(key, (g = { name: `earth ${key}`, kind: "earth", ramp: body, band, top: s.kind ?? "grass", accent: { pebble: s.dot, stone: [STONE.dark, STONE.base] } }));
  }
  return g;
}

/** The bed under the water: dark, sand on its top where the water is over it, stones in it. */
const DEEP_BED = "#195672";
export const BED: Grain = {
  name: "bed",
  kind: "earth",
  ramp: [mix(DEEP_BED, INK, 0.25), DEEP_BED, DEEP_BED, mix(P.rockDark, DEEP_BED, 0.6)],
  band: [mix(P.sandDark, DEEP_BED, 0.7), mix(P.sandDark, P.waterDeep, 0.45)],
  top: "sand"
};
/** Under the map's foot (order 146: the sand was painted again there every sixteen pixels, a floor under a floor): the same bed, deeper and greyer, its stones and no top. */
const UNDER_BED: Grain = { ...BED, name: "under-bed", ramp: ["#263f3c", "#3a534b", "#405a50", "#527060"] };
/** True when there is water somewhere above this ground tile in its column: it is the bed of a harbour or a moat. */
function underWater(map: TileMap, c: number, r: number) {
  for (let k = r - 1; k >= 0 && k >= r - 6; k--) {
    const t = map.tileAt(c, k);
    if (t === "~") return true;
    if (t !== "#") return false;
  }
  return false;
}

/** Draws the shared letters' tiles, and says whether it did. */
function shared(t: string, c: number, r: number, x: number, y: number, map: TileMap, art: Art, sky: Sky): boolean {
  switch (t) {
    case "#": {
      if (underWater(map, c, r)) return tile(rimInk ? BED : UNDER_BED, c, r, x, y, map, sky, map.tileAt(c, r - 1) === "~" ? TOP : 0);
      const top = !map.isSolid(c, r - 1);
      const s = art.ground(c);
      // How deep under its top it lies (0 to 3, order 88): the earth darker the deeper, its stones not in rows.
      let depth = 0;
      while (depth < DEPTHS && map.tileAt(c, r - depth - 1) === "#") depth++;
      return tile(earthOf(sky.snow && top ? { ...s, kind: "snow" } : s), c, r, x, y, map, sky, undefined, depth);
    }
    case "Q": {
      tile(QUAY, c, r, x, y, map, sky);
      // An iron bollard now and then on the kerb.
      if (!map.isSolid(c, r - 1) && map.tileAt(c, r - 1) !== "~" && c % 9 === 4) bollard(x + 5, y);
      return true;
    }
    case "M":
      return tile(MARBLE, c, r, x, y, map, sky);
    case "H":
      // Langkaia's stern, solid under its deck: the deck's planks, the hull behind.
      return tile(JETTY, c, r, x, y, map, sky, edgesAt(map, c, r, sky) & (TOP | SNOWY));
    case "W":
      return tile(FORTRESS, c, r, x, y, map, sky);
    case "X":
      return tile(BRICKS, c, r, x, y, map, sky);
    case "K":
      return tile(ROCK, c, r, x, y, map, sky);
    case "B":
      return tile(CRATE, c, r, x, y, map, sky, edgesAt(map, c, r, null) & ~(LEFT | RIGHT));
    case "P": {
      // The jetty stands in the water: the water's surface under its planks, its posts down into it.
      if (map.tileAt(c, r + 1) === "~") {
        R(x, y + 5, TILE, TILE - 5, P.water);
        R(x + ((c * 5) % 9), y + 9, 4, 1, mix(P.water, P.foam, 0.5));
      }
      if (map.tileAt(c - 1, r) !== "P" || map.tileAt(c + 1, r) !== "P" || c % 2 === 0) {
        R(x + 6, y + 5, 3, TILE * 2 - 5, mix(P.woodDark, P.water, 0.5));
        R(x + 4, y + 5, 7, 1, P.foam);
      }
      return tile(JETTY, c, r, x, y, map, sky, edgesAt(map, c, r, sky) & ~(FOOT | UNDER | WATERLINE | SALT) | (map.tileAt(c - 1, r) !== "P" ? LEFT : 0) | (map.tileAt(c + 1, r) !== "P" ? RIGHT : 0));
    }
  }
  return false;
}

// --- Props at arm's length (section 3) ------------------------------------------------------------------------

/** An iron bollard on a quay's kerb, 6 x 6 from its left at x, standing on y: lit on its left, its cap, a rope's groove. */
const BOLLARD_ROWS = [".aaaa.", "abccdd", ".bcdd.", ".bcdd.", ".bcdd.", "abcddd"];
const BOLLARD_INK: Record<string, string> = { a: P.ironDark, b: mix(P.iron, WHITE, 0.25), c: P.iron, d: P.ironDark };
let bollardPiece: Piece | null = null;
function bollard(x: number, y: number) {
  if (!bollardPiece) {
    const ink: string[] = [];
    const runs: number[] = [];
    BOLLARD_ROWS.forEach((row, ry) => {
      for (let rx = 0; rx < row.length; ) {
        const ch = row[rx];
        if (ch === ".") {
          rx++;
          continue;
        }
        let n = 1;
        while (row[rx + n] === ch) n++;
        const col = BOLLARD_INK[ch];
        if (!ink.includes(col)) ink.push(col);
        runs.push(rx, ry + LIFT - 6 + 3, n, ink.indexOf(col));
        rx += n;
      }
    });
    bollardPiece = { runs: Int16Array.from(runs), ink, h: LIFT + 3 };
  }
  // The bollard's six rows stand on the kerb: drawn from y - 6, so its piece's top is three rows over the lift.
  draw(bollardPiece, x, y - 3);
}

/**
 * A piece of any size from a function of its pixels (a colour, or null for nothing), kept by its key. `at` gives a pixel the same colour
 * whatever was asked before it: on a page a piece wider than two `PART`s is asked for a part at a time, as it comes into view (order 125);
 * `how`: what makes that cheaper, where something does.
 */
export function custom(key: string, w: number, h: number, at: (x: number, y: number) => string | null, how: How = {}): Piece {
  let p = props.get(key);
  if (!p) props.set(key, (p = typeof document === "undefined" || w <= PART * 2 ? runsOf(w, h, at) : inParts(w, h, at, how)));
  MADE.custom?.(key, w, h, at, how);
  return p;
}
/** The piece kept by a key, once it has been asked for. */
export const known = (key: string) => props.get(key);
/** How many pieces there are by now: more than a frame ago, and the frame has made one (order 137). */
export const piecesMade = () => props.size;
/** For the tests: told of each piece asked for, and of each painter's grid the first time (`game/making.test.ts`); and all pieces forgotten. */
export const MADE: {
  forget: () => void;
  custom?: (key: string, w: number, h: number, at: (x: number, y: number) => string | null, how: How) => void;
  grid?: (key: string, w: number, h: number, paint: (from: number, to: number) => readonly (string | null)[]) => void;
} = { forget: () => props.clear() };
/** The runs of a whole piece, row by row; each pixel asked once. */
function runsOf(w: number, h: number, at: (x: number, y: number) => string | null): Piece {
  const ink: string[] = [];
  const known = new Map<string, number>();
  const runs: number[] = [];
  for (let y = 0; y < h; y++) {
    let from = 0;
    let was: string | null = null;
    for (let x = 0; x <= w; x++) {
      const col = x < w ? at(x, y) || null : null;
      if (col === was && x < w) continue;
      if (was !== null) {
        let i = known.get(was);
        if (i === undefined) {
          known.set(was, (i = ink.length));
          ink.push(was);
        }
        runs.push(from, y, x - from, i);
      }
      from = x;
      was = col;
    }
  }
  return { runs: Int16Array.from(runs), ink, h };
}

// --- A large piece made a part at a time (order 125, ADR 0103) ------------------------------------------------
//
// A house front 600 wide was asked for and painted whole in the frame its first column came into view: a tenth of a second to a third,
// in the middle of a run. It comes into view two to four columns a frame, so it is made as it comes: `PART` columns at a time, those on
// the canvas being drawn on and no others, on the same canvas it always had. Whatever brings him somewhere at once (a door, a fall, the
// level's first frame) has the whole of what is seen there made at once, and what is not seen is not made.

/** The columns of a part. */
const PART = 16;
/** What a piece in parts may say of itself. */
interface How {
  /** Told first which columns are about to be asked for. */
  ready?: (from: number, to: number) => void;
  /** Its few pixels by their place (`y * w + x`), where most of it is nothing: only they are painted, and nothing is asked. */
  dots?: ReadonlyMap<number, string>;
  /** The row from which it is one solid colour down to its foot, and the colour. */
  solid?: [number, string];
}
interface Parts {
  w: number;
  /** Its pixels (null once every part is painted: what it drew them from is let go). */
  at: ((x: number, y: number) => string | null) | null;
  how: How;
  /** Drawn once: how much room it has is settled. */
  asked?: boolean;
  /** The piece as it is painted, and the parts of it that are. */
  c: HTMLCanvasElement;
  got: Uint8Array;
}
/** A piece finished by the light a part at a time (`DRESS`), as `Parts` is for the plain one. */
export type Finished = Pick<Parts, "c" | "got">;

function inParts(w: number, h: number, at: Parts["at"], how: How): Piece {
  // No runs: nothing the game draws reads a large piece's (where there is no page, the tests' and the tools' pieces are whole).
  return { runs: new Int16Array(0), ink: [], h, parts: { w, at, how, c: blank(w, h), got: new Uint8Array(Math.ceil(w / PART)) } };
}
function blank(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c;
}
/** Sees that the parts of a piece under columns x0 to x1 are painted: their pixels asked for and written in one go. */
function painted(p: Piece, x0: number, x1: number) {
  const { w, at, how, c, got } = p.parts!;
  if (!at) return;
  const last = Math.min(got.length, Math.ceil(x1 / PART));
  for (let i = Math.max(0, Math.floor(x0 / PART)); i < last; i++) {
    if (got[i]) continue;
    let end = i + 1;
    while (end < last && !got[end]) end++;
    const a = i * PART;
    const n = Math.min(w, end * PART) - a;
    how.ready?.(a, a + n);
    const g = c.getContext("2d")!;
    const data = room(g, n, p.h);
    const px = data && new Uint32Array(data.data.buffer);
    const clear: [number, number, string][] = [];
    let was = "";
    let b = 0;
    const put = (x: number, y: number, col: string) => {
      if (col !== was) {
        was = col;
        b = inkOf(col);
      }
      if (!b || !px) clear.push([a + x, y, col]);
      else px[y * n + x] = b;
    };
    const [from, sole] = px && how.solid ? how.solid : [p.h, ""];
    if (how.dots) {
      for (const [k, col] of how.dots) if (k % w >= a && k % w < a + n) put((k % w) - a, Math.floor(k / w), col);
    } else
      for (let y = 0; y < Math.min(from, p.h); y++)
        for (let x = 0; x < n; x++) {
          const col = at(a + x, y);
          if (col) put(x, y, col);
        }
    if (sole) px!.fill(inkOf(sole), from * n);
    if (data) g.putImageData(data, a, 0);
    for (const [x, y, col] of clear) {
      g.fillStyle = col;
      g.fillRect(x, y, 1, 1);
    }
    got.fill(1, i, end);
    i = end - 1;
  }
  if (got.every(Boolean)) (p.parts!.at = null), (p.parts!.how = {});
}
/**
 * Every piece by its key. What draws one asks for it each time (`custom`, `known`): one that was let go paints itself again from its runs,
 * but a large one made in parts has none, and held in a constant of a level's it would be empty when he comes back.
 */
const props = new Shelf<string, Piece>((p) => (letGo(p.c), letGo(p.parts?.c), (p.c = undefined)));
/**
 * A piece's runs joined down its rows (order 53): a run with the same start, length and colour as the one under it in the row before is
 * the same rectangle a row taller. The same pixels in fewer rectangles, made once a piece: where there is no page (the tests) a large
 * prop is drawn so, a wall of brick or plaster being mostly runs that repeat row after row.
 */
function rectsOf(p: Piece): Int16Array {
  if (p.rects) return p.rects;
  const r = p.runs;
  const open = new Map<number, number>();
  const out: number[] = [];
  for (let i = 0; i < r.length; i += 4) {
    const key = (r[i] * 32768 + r[i + 2]) * 65536 + r[i + 3];
    const at = open.get(key);
    if (at !== undefined && out[at + 1] + out[at + 3] === r[i + 1]) out[at + 3]++;
    else {
      open.set(key, out.length);
      out.push(r[i], r[i + 1], r[i + 2], 1, r[i + 3]);
    }
  }
  return (p.rects = Int16Array.from(out));
}

/**
 * The light on the pieces drawn now (order 124, `alive/falling.ts`): `kept` the pieces so finished, `done` the finish, painted once on a
 * copy of the piece; `parts` and `part` the same for a piece made in parts (order 125): columns a to b of it finished onto `c`, from
 * the plain one, which must be painted `reach` columns further each way. Null, and a piece is drawn plain.
 */
export const DRESS: {
  now: {
    kept: Map<Piece, HTMLCanvasElement>;
    done(plain: HTMLCanvasElement): HTMLCanvasElement;
    parts: Map<Piece, Finished>;
    part(plain: HTMLCanvasElement, c: HTMLCanvasElement, a: number, b: number): void;
    reach: number;
  } | null;
} = { now: null };
/** A prop's piece at world (x, y), its top left: one copy (where there is no page, its runs joined into rectangles: `rectsOf`). */
export function drawProp(p: Piece, x: number, y: number, w: number) {
  if (typeof document === "undefined") {
    const q = rectsOf(p);
    for (let i = 0; i < q.length; i += 5) R(x + q[i], y + q[i + 1], q[i + 2], q[i + 3], p.ink[q[i + 4]]);
    return;
  }
  const sx = Math.round(x) - view.camX;
  const sy = Math.round(y) - view.camY;
  if (p.parts) {
    // Its room is as wide as the first drawing of it asks, not as the piece (a streak of cloud of 46 is asked for as 80): the light's finish
    // looks at a piece's ends.
    const { w: own, at, how } = p.parts;
    if (!p.parts.asked && own !== w) p.parts = inParts(w, p.h, (x, y) => (x < own ? at!(x, y) : null), { ready: how.ready }).parts;
    p.parts!.asked = true;
    return drawParts(p, sx, sy);
  }
  let c = p.c;
  if (!c) {
    c = p.c = blank(w, p.h);
    runsOnto(c.getContext("2d")!, p, 0, 0, w);
  }
  // A slice of something longer (the sledge run's snow, four pixels a ledge) has no edges of its own.
  if (DRESS.now && w > 6) {
    const plain = c;
    c = DRESS.now.kept.get(p);
    if (!c) DRESS.now.kept.set(p, (c = DRESS.now.done(plain)));
  }
  ctx().drawImage(c, sx, sy);
}
/** A piece made in parts: those of it on the canvas being drawn on painted, and finished, if they were not; then one copy, as ever. */
function drawParts(p: Piece, sx: number, sy: number) {
  const { w, c, got } = p.parts!;
  const g = ctx();
  const x0 = Math.max(0, -sx);
  const x1 = Math.min(w, g.canvas.width - sx);
  if (x1 <= x0) return;
  const d = DRESS.now;
  let of: Finished = { c, got };
  if (d) {
    const had = d.parts.get(p);
    if (had) of = had;
    else d.parts.set(p, (of = { c: blank(w, p.h), got: new Uint8Array(got.length) }));
    const last = Math.ceil(x1 / PART);
    for (let i = Math.floor(x0 / PART); i < last; i++) {
      if (of.got[i]) continue;
      let end = i + 1;
      while (end < last && !of.got[end]) end++;
      const a = i * PART;
      const b = Math.min(w, end * PART);
      painted(p, a - d.reach, Math.min(w, b + d.reach));
      d.part(c, of.c, a, b);
      of.got.fill(1, i, end);
      i = end - 1;
    }
  } else painted(p, x0, x1);
  g.drawImage(of.c, sx, sy);
}

/** A sign board's wood (the words are the text layer's): two boards lit on their tops, the joint between them, grain, a nail at each end of each, the edge under; its post lit on the left. */
export const BOARD = [P.boardEdge, mix(P.board, P.boardEdge, 0.45), P.board, mix(P.board, WHITE, 0.12)];
function boards(list: Board[]) {
  for (const b of list) {
    const x = Math.round(b.cx - b.w / 2);
    // Ten art pixels tall, or taller for the game's own letters on a screen where they are larger than the art (order 91).
    const bh = b.h ?? 10;
    if (b.post !== undefined) {
      // Its post (order 28): lit on its left, a grain down it, its foot dark where it stands.
      const top = b.y + bh;
      const h = Math.round(b.post - top);
      if (h > 0)
        drawProp(
          custom(`sign post ${h}`, 2, h, (px, py) => (py >= h - 1 ? mix(P.woodDark, INK, 0.4) : px === 0 ? (hash(h, py >> 2, 0, 19) < 0.2 ? P.woodDark : mix(P.woodDark, P.wood, 0.3)) : hash(h, py >> 2, 1, 19) < 0.25 ? mix(P.woodDark, INK, 0.25) : P.woodDark)),
          b.cx - 1,
          top,
          2
        );
    }
    const w = Math.round(b.w);
    // Two planks (the upper one as tall as the lower, or a pixel shorter), its foot's edge under them.
    const half = bh >> 1;
    const p = custom(bh === 10 ? `board ${w}` : `board ${w} ${bh}`, w, bh + 1, (px, py) => {
      if (py === bh) return P.boardEdge;
      const plank = py < half ? 0 : 1;
      const wy = plank ? py - half : py;
      if (wy === half - 1 && plank === 0) return BOARD[1];
      if (px === 0 || px === w - 1) return BOARD[1];
      if (wy === 2 && (px === 2 || px === w - 3)) return BOARD[0];
      if (wy === 0) return BOARD[3];
      if (hash(w, plank, px >> 2, wy) < 0.18) return BOARD[1];
      return BOARD[2];
    });
    drawProp(p, x, b.y, w);
  }
}

/** The T-bane's entrance: steps going down between two cheeks of granite in courses, their tops lit, the steps' nosings lit; the round blue sign with its white T beside it. */
const CHEEK = [mix(FACADE.libraryFrame, INK, 0.3), mix(FACADE.libraryFrame, INK, 0.12), FACADE.libraryFrame, mix(FACADE.libraryFrame, WHITE, 0.4)];
function tbane(d: Door): boolean {
  const top = d.bottom - d.h;
  const w = d.w + 6;
  const h = d.h - 8;
  const hole = d.open ? DOORWAY.stage : mix(DOORWAY.stage, PAINT.tbane, 0.25);
  const p = custom(`tbane ${w} ${h} ${d.open ? 1 : 0}`, w, h, (px, py) => {
    const inner = px >= 3 && px < w - 3 && py >= 2;
    if (inner) {
      // The steps down: each a lit nosing over its dark riser.
      const k = h - 1 - py;
      if (k % 4 === 2 && k < 16 && px > 3 && px < w - 4) return mix(FACADE.libraryFrame, INK, 0.3);
      return hole;
    }
    if (py === 0) return CHEEK[3];
    if (py % 6 === 5) return CHEEK[0];
    const block = Math.floor(py / 6);
    if ((px + (block % 2) * 2) % 5 === 0 && px !== 0 && px !== w - 1) return CHEEK[1];
    if (px === 0 || px === w - 1) return CHEEK[1];
    return hash(w, block, px, 3) < 0.1 ? CHEEK[1] : CHEEK[2];
  });
  drawProp(p, d.x - 3, top + 8, w);
  const px = d.x - 8;
  const py = top + 16;
  wdisc(px, py, 5, PAINT.tbane);
  R(px - 3, py - 3, 7, 2, WHITE);
  R(px, py - 1, 1, 5, WHITE);
  // Oslo's T sign is lit from inside: after dark its white T is a light (order 32, ADR 0054). Its blue is not: lit, it would
  // come within 6 of his tunic.
  light(px - 3, py - 3, 7, 2, "window", WHITE);
  light(px, py - 1, 1, 5, "window", WHITE);
  return true;
}

/**
 * A plank door in its frame (the shed's on Langkaia, the mound's in Nordmarka): the frame lit on its top and left,
 * planks with their grain and a gap between them, two iron bands with their rivets, a ring for a handle. Open, a dark hole.
 */
export function plankDoor(d: Door, frame: string): boolean {
  const ox = shakeX(d.shake);
  const top = d.bottom - d.h;
  const w = d.w + 4;
  const h = d.h + 2;
  const wood = [P.woodDark, mix(P.wood, P.woodDark, 0.45), P.wood, mix(P.wood, WHITE, 0.18)];
  const p = custom(`door ${d.w} ${d.h} ${d.open ? 1 : 0} ${frame}`, w, h, (px, py) => {
    if (px < 2 || px >= w - 2 || py < 2) return px === 0 || py === 0 ? mix(frame, WHITE, 0.25) : px >= w - 1 ? mix(frame, INK, 0.3) : frame;
    if (d.open) return DOORWAY.wood;
    const x = px - 2;
    const y = py - 2;
    if (y === 6 || y === 7 || y === 22 || y === 23) return (x % 4 === 1 && y % 2 === 0) ? mix(P.iron, WHITE, 0.3) : y % 2 ? P.ironDark : P.iron;
    if (x > 0 && x % 4 === 0) return wood[0];
    if (x === d.w - 4 && (y === 15 || y === 17)) return P.iron;
    if (x === d.w - 5 && y === 16) return P.iron;
    if (y === 0) return wood[3];
    return hash(d.w, x, y >> 2, 17) < 0.2 ? wood[1] : wood[2];
  });
  drawProp(p, d.x - 2 + ox, top - 2, w);
  return true;
}

// --- One-way ledges: the platform's teal body under its paint ---------------------------------------------------

/**
 * A one-way ledge's tile, whole (order 146: the kit's rows and these were laid one over the other): the paint, the dark line under it, the
 * teal body lit under that with a rivet each side of every joint and a scuff now and then, its underside dark; its ends closed.
 */
const LEDGE_ROWS = 7;
function ledgeBody(x: number, y: number, c: number, first: boolean, last: boolean) {
  const v = Math.floor(hash(c, 0, 13) * 4);
  const key = `ledge|${v}|${first ? 1 : 0}${last ? 1 : 0}`;
  let p = pieces.get(key);
  if (!p) {
    const own = runsOf(W, LEDGE_ROWS, (rx, ry) => {
      const end = (first && rx === 0) || (last && rx === W - 1);
      if (ry < 2) return end ? STAND.under : ry === 0 && ((first && rx === 1) || (last && rx === W - 2)) ? STAND.worn : STAND.top;
      if (end || ry < 4 || ry === LEDGE_ROWS - 1) return STAND.under;
      const j = rx % 6;
      if (j === 3) return STAND.bodyDark;
      if (ry === 4) return j === 1 || j === 5 || hash(v, rx, 0, 14) < 0.3 ? STAND.bodyLight : STAND.body;
      return j === 1 || j === 5 || hash(v, rx, 1, 15) < 0.08 ? STAND.bodyDark : STAND.body;
    });
    for (let i = 1; i < own.runs.length; i += 4) own.runs[i] += LIFT;
    pieces.set(key, (p = { ...own, h: LIFT + LEDGE_ROWS }));
  }
  draw(p, x, y);
}

/**
 * A kept square of the kit's stonework, block by block (order 125): the square in mortar, then each block's face over it, some seven
 * hundred of them where the kit's own way asks each of its 16,384 pixels and paints it. The same pixels (`game/making.test.ts`).
 */
export function stones(g: CanvasRenderingContext2D, stone: Stone, x0: number, y0: number, side: number) {
  const inks = [stone.mortar, stone.dark, stone.base, stone.light].map(inkOf);
  const data = inks.every(Boolean) ? room(g, side, side) : null;
  const px = data && new Uint32Array(data.data.buffer);
  // Written where it can be, painted where not.
  const face = (x: number, y: number, w: number, h: number, i: number) => {
    if (px) for (let j = y; j < Math.min(side, y + h); j++) px.fill(inks[i], j * side + x, j * side + x + w);
    else (g.fillStyle = [stone.mortar, stone.dark, stone.base, stone.light][i]), g.fillRect(x, y, w, h);
  };
  face(0, 0, side, side, 0);
  for (let y = 0; y < side; y += 4) {
    const course = (y0 + y) / 4;
    const offset = (course * 5) % 7;
    // Over the world's top row a course has no mortar under it (the kit's `y % 4 === 3`).
    const rows = course < 0 ? 4 : 3;
    for (let b = Math.floor((x0 + offset) / 6); b * 6 - offset < x0 + side; b++) {
      const n = Math.sin(b * 12.9898 + course * 78.233) * 43758.5453;
      const shade = n - Math.floor(n);
      const x = b * 6 - offset + 1 - x0;
      const from = Math.max(0, x);
      if (x < side && x + 5 > 0) face(from, y, Math.min(side, x + 5) - from, rows, shade < 0.33 ? 1 : shade < 0.75 ? 2 : 3);
    }
  }
  if (data) g.putImageData(data, 0, 0);
}
STONEWORK.square = stones;

/**
 * Each mix of two colours worked out once (order 125): a wall's painter mixes two tones for every pixel of a darker brick, two
 * microseconds each. Let go all at once when there are many (what fades mixes new ones each step).
 */
const mixes = new Map<string, Map<string, Map<number, string>>>();
let mixCount = 0;
MIXED.by = (color, toward, t, work) => {
  let to = mixes.get(color);
  if (!to) mixes.set(color, (to = new Map()));
  let at = to.get(toward);
  if (!at) to.set(toward, (at = new Map()));
  let c = at.get(t);
  if (c === undefined) {
    c = work(color, toward, t);
    if (++mixCount > 6000) mixes.clear(), (mixCount = 0);
    else at.set(t, c);
  }
  return c;
};
TEXTURED.tile = shared;
TEXTURED.ledge = ledgeBody;
TEXTURED.boards = boards;
TEXTURED.tbane = tbane;
TEXTURED.door = plankDoor;
/**
 * The ground going on down under the map on a tall screen, row r past its foot: the level's own ground as it is drawn
 * under its surface, on a map whose bottom row goes on down (so each row is deeper, its own variant, nothing open over it).
 */
const buriedOf = new WeakMap<TileMap, TileMap>();
TEXTURED.deep = (c, r, x, y, map, art, sky) => {
  let buried = buriedOf.get(map);
  if (!buried) {
    const foot = map.rows - 1;
    buried = Object.create(map) as TileMap;
    buried.tileAt = (cc, rr) => map.tileAt(cc, Math.min(rr, foot));
    buried.isSolid = (cc, rr) => map.isSolid(cc, Math.min(rr, foot));
    buried.isWater = (cc, rr) => map.isWater(cc, Math.min(rr, foot));
    buried.isOneWay = (cc, rr) => map.isOneWay(cc, Math.min(rr, foot));
    buriedOf.set(map, buried);
  }
  if (!art.tile?.("#", c, r, x, y, buried, sky)) shared("#", c, r, x, y, buried, art, sky);
};
