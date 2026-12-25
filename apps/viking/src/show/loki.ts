import { ENEMY } from "@larshansen/pixelkit/palette";
import type { Frame } from "../alive/frames";

// Loki from afar (order 128, ADR 0106): the man of the encore (`render/loki.ts`) as he is seen across the water, for a few seconds and never
// close enough to be studied. What there is of him is the hair, the shades and the shoulders: a wig teased as wide as he is tall, white
// shoulder pads, a leopard jacket, one leg pink and one lime, white boots. He is nobody real (ADR 0050, 0052). A file of its own, asked for
// after a level's first picture; the encore's is not fetched for it.
//
// He is built from a rig, one picture a pose: the wig is a star of teased locks round his head (`Hair`: how long each way, how far it is
// swept), his limbs are lines two pixels thick, and a dark line goes round all of it so he reads against a pale sky and a dark one.

const E = ENEMY;
type Pt = readonly [number, number];

/** A pose's picture: 48 x 46, his feet on the row `FOOT`, his middle at `MID`. */
export const SIZE = { w: 48, h: 48 };
export const MID = 24;
export const FOOT = 46;

type Grid = (string | null)[];
const at = (x: number, y: number) => Math.round(y) * SIZE.w + Math.round(x);
const put = (g: Grid, x: number, y: number, c: string) => {
  const X = Math.round(x);
  const Y = Math.round(y);
  if (X >= 0 && X < SIZE.w && Y >= 0 && Y < SIZE.h) g[at(X, Y)] = c;
};
const rows = (g: Grid, x: number, y: number, art: readonly string[], ink: Record<string, string>) => art.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && put(g, x + i, y + j, ink[ch])));

/** A limb from `a` through `b` to `c`, two pixels thick, lit on its left. */
function limb(g: Grid, pts: readonly Pt[], lit: string, shade: string, stripe?: string) {
  let n = 0;
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, ay] = pts[i];
    const [bx, by] = pts[i + 1];
    const len = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
    const steep = Math.abs(by - ay) >= Math.abs(bx - ax);
    for (let k = 0; k <= len; k++, n++) {
      const x = ax + ((bx - ax) * k) / len;
      const y = ay + ((by - ay) * k) / len;
      const s = stripe && n % 4 === 2 ? stripe : null;
      put(g, x, y, s ?? lit);
      put(g, x + (steep ? 1 : 0), y + (steep ? 0 : 1), s ?? shade);
    }
  }
}

/** The wig: how long its locks are up, to the sides and down the back (px from the middle of his head), swept by `lean` (px at a lock's tip). */
export interface Hair {
  up: number;
  side: number;
  down: number;
  lean?: number;
  /** Turned: the locks start here round the star, so no two pictures in a turn have the same ones. */
  turn?: number;
  /** From behind it covers his face and his collar. */
  back?: boolean;
}

const LOCKS = 15;
/** The lock that is lime. */
const STREAK = 13;
function wig(g: Grid, cx: number, cy: number, h: Hair) {
  const turn = h.turn ?? 0;
  for (let y = 0; y < SIZE.h; y++)
    for (let x = 0; x < SIZE.w; x++) {
      const dy = y - cy;
      const dx = x - cx - ((h.lean ?? 0) * Math.min(1, Math.abs(dy) / 12) * (dy < 0 ? 1 : -0.6));
      const r = Math.hypot(dx, dy);
      // Further out than any lock reaches.
      if (r > 26) continue;
      const a = Math.atan2(dy, dx); // up is negative
      const k = (a / (Math.PI * 2) + 1) * LOCKS + turn;
      const lock = Math.floor(k);
      const in01 = k - lock;
      // How far it goes this way: an egg on end, taller up than out, and what hangs down the back.
      const c = Math.cos(a);
      const s = Math.sin(a);
      const tall = s < 0 ? h.up : h.down;
      const far = 1 / Math.sqrt((c * c) / (h.side * h.side) + (s * s) / (tall * tall));
      // Two locks stand over the rest, either side of his parting: the two points of his poster.
      const horn = Math.max(0, 1 - Math.abs(Math.abs(a + Math.PI / 2) - 0.52) / 0.24) * 4.2 * (s < 0 ? 1 : 0);
      const tip = 1 - Math.abs(in01 - 0.5) * 2;
      const edge = far * 0.8 + horn + tip * (2.6 + ((lock * 7) % 3));
      if (r > edge) continue;
      // Each lock has its own dark side and its own light one; the light comes from the top left.
      const light = -0.6 * c - 0.8 * s;
      const deep = in01 < 0.2 && r > 4;
      const tone = deep ? (light > 0.45 ? E.magenta : E.plumDark) : in01 < 0.5 ? (light > 0.62 && r > 7 ? E.plumLight : light > -0.35 ? E.hotPink : E.magenta) : light > 0.1 ? E.hotPink : E.magenta;
      put(g, x, y, lock === STREAK && r > 5 && !deep ? E.lime : tone);
    }
}

const INK: Record<string, string> = { f: E.pale, F: E.pink, k: E.line, W: E.white, w: E.whiteShade, Y: E.amber, y: E.orange, L: E.lime, l: E.poison, H: E.hotPink, h: E.magenta, d: E.plumDark, U: E.purple };

export interface Pose {
  /** How far his hips are to the side, and his head. */
  hip?: number;
  head?: number;
  /** All of him this much lower (a knee bent), or higher (off his toes). */
  dip?: number;
  hair: Hair;
  /** His face: turned away, to us, to his right in the picture; the shades tipped down his nose; what his mouth does. */
  face: "back" | "front" | "side";
  shades?: "on" | "down";
  mouth?: "grin" | "oh" | "kiss";
  /** Elbow and hand from each shoulder: the picture's left and right. */
  left: readonly [Pt, Pt];
  right: readonly [Pt, Pt];
  /** Knee and foot from each hip. */
  legL: readonly [Pt, Pt];
  legR: readonly [Pt, Pt];
  /** The arm drawn over the head (a hand at his mouth, at his cheeks). */
  over?: "left" | "right" | "both";
}

/** One pose drawn, facing right where it has a side. */
export function draw(p: Pose, name: string): Frame {
  const g: Grid = Array(SIZE.w * SIZE.h).fill(null);
  const dip = p.dip ?? 0;
  const hx = MID + (p.hip ?? 0);
  const hipY = FOOT - 13 + dip;
  const shY = hipY - 9;
  const nx = MID + (p.head ?? 0);
  const headY = shY - 6;
  const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
  // The wig behind his head; from behind it goes on last.
  if (!p.hair.back) wig(g, nx, headY, p.hair);
  const legs = (side: Pose["legL"], from: Pt, lit: string, shade: string) => {
    const foot = add(from, side[1]);
    limb(g, [from, add(from, side[0]), foot], lit, shade, E.line);
    const out = side[1][0] >= 0 ? 0 : -2;
    rows(g, foot[0] + out, foot[1] - 1, out ? [".WW", "WWw", "www"] : ["WW.", "WWw", "www"], INK);
  };
  legs(p.legL, [hx - 3, hipY], E.lime, E.poison);
  legs(p.legR, [hx + 2, hipY], E.hotPink, E.magenta);
  const arm = (side: Pose["left"], from: Pt) => {
    const hand = add(from, side[1]);
    limb(g, [from, add(from, side[0]), hand], E.amber, E.orange, E.line);
    rows(g, hand[0], hand[1], ["ff", "fF"], INK);
  };
  const sl: Pt = [MID - 6 + (p.hip ?? 0) * 0.3, shY + 1];
  const sr: Pt = [MID + 5 + (p.hip ?? 0) * 0.3, shY + 1];
  if (p.over !== "left" && p.over !== "both") arm(p.left, sl);
  if (p.over !== "right" && p.over !== "both") arm(p.right, sr);
  // The jacket: leopard over a magenta shirt (its back whole), a studded belt.
  for (let y = 0; y < 10; y++) {
    const t = y / 9;
    const mx = MID + (p.hip ?? 0) * t;
    const half = 5 - t * 1.6;
    for (let x = Math.round(mx - half); x <= Math.round(mx + half); x++) {
      const spot = (x * 5 + y * 7) % 11 < 2;
      const open = p.face !== "back" && Math.abs(x - mx) < 1.6 - t * 0.4;
      put(g, x, shY + y, y === 9 ? ((x & 1) === 0 ? E.white : E.line) : open ? E.magenta : spot ? E.line : x > mx + half * 0.45 ? E.orange : E.amber);
    }
  }
  // The shoulders: white pads out past everything.
  rows(g, MID - 10, shY - 1, [".WWWWW", "WWWWWw", "WwWww."], INK);
  rows(g, MID + 4, shY - 1, ["WWWWW.", "WWWWWw", ".wWwww"], INK);
  if (p.face !== "back") {
    const face = p.face === "front" ? [".fffff.", "fffffff", "ffffffF", "fffffFF", ".fffFF.", "..fFF.."] : ["..ffff.", ".fffffF", ".ffffff", ".fffffF", "..fffF.", "...fF.."];
    const fx = nx - 3;
    const fy = headY - 2;
    rows(g, fx, fy, face, INK);
    // The headband, the shades across him, and his mouth.
    rows(g, fx - 1, fy - 1, ["LLLLLLLLL"], INK);
    const down = p.shades === "down" ? 1 : 0;
    if (p.face === "front") rows(g, fx - 1, fy + 1 + down, ["kkkkkkkkk", ".kHk.kHk."], INK);
    else rows(g, fx, fy + 1 + down, ["kkkkkkkk", "...kkHkk"], INK);
    if (down) rows(g, p.face === "front" ? fx + 1 : fx + 3, fy + 1, ["k..k"], INK);
    const mx = p.face === "front" ? fx + 2 : fx + 4;
    if (p.mouth === "grin") rows(g, mx, fy + 4, ["kWk"], INK);
    else if (p.mouth === "oh") rows(g, mx, fy + 4, ["kk", "kk"], INK);
    else if (p.mouth === "kiss") rows(g, mx + 1, fy + 4, ["HH"], INK);
  }
  if (p.hair.back) {
    wig(g, nx, headY, p.hair);
    // The headband goes round behind, knotted, its ends down his back; the pads stand out from under the wig.
    rows(g, nx - 9, headY - 2, ["LLLLLLLLLLLLLLLLLL", ".......LLL........", "......LL.LL.......", "......L...L.......", ".....LL...LL......", ".....L.....L......"], INK);
    rows(g, MID - 11, shY - 1, [".WWWW", "WWWWw", "WwWw."], INK);
    rows(g, MID + 6, shY - 1, ["WWWW.", "WWWWw", ".wWww"], INK);
  }
  if (p.over === "left" || p.over === "both") arm(p.left, sl);
  if (p.over === "right" || p.over === "both") arm(p.right, sr);
  return framed(g, name);
}

/** What he leaves behind (the hair and the shades, hanging where his head was, and the air between them where his face should be). */
export function leftBehind(h: Hair, name: string): Frame {
  const g: Grid = Array(SIZE.w * SIZE.h).fill(null);
  const y = FOOT - 28;
  wig(g, MID, y, h);
  // His face's place, a rounded gap down to the collar: the sky shows through it, no dark line round it but the hair's own.
  const gap = [[-3, 3], [-4, 4], [-4, 4], [-4, 4], [-4, 4], [-3, 3], [-3, 3], [-2, 2]];
  gap.forEach(([a, b], j) => {
    for (let x = a; x <= b; x++) g[at(MID + x, y - 2 + j)] = null;
  });
  rows(g, MID - 4, y - 3, ["LLLLLLLLL"], INK);
  rows(g, MID - 5, y, ["kkkkkkkkkkk", ".kHk...kHk.", ".kkk...kkk."], INK);
  return framed(g, name);
}

/** The grid as a frame of runs, a dark line round it. */
export function framed(g: Grid, name: string, rim: string | null = E.line): Frame {
  const o = [...g];
  if (rim)
    for (let y = 0; y < SIZE.h; y++)
      for (let x = 0; x < SIZE.w; x++) {
        if (g[at(x, y)]) continue;
        if ((x > 0 && g[at(x - 1, y)]) || (x + 1 < SIZE.w && g[at(x + 1, y)]) || (y > 0 && g[at(x, y - 1)]) || (y + 1 < SIZE.h && g[at(x, y + 1)])) o[at(x, y)] = rim;
      }
  const ink: string[] = [];
  const runs: number[] = [];
  let [x0, y0, x1, y1] = [SIZE.w, SIZE.h, 0, 0];
  for (let y = 0; y < SIZE.h; y++)
    for (let x = 0; x < SIZE.w; ) {
      const c = o[at(x, y)];
      let n = 1;
      while (x + n < SIZE.w && o[at(x + n, y)] === c) n++;
      if (c) {
        let i = ink.indexOf(c);
        if (i < 0) i = ink.push(c) - 1;
        runs.push(x, y, n, i);
        (x0 = Math.min(x0, x)), (y0 = Math.min(y0, y)), (x1 = Math.max(x1, x + n)), (y1 = Math.max(y1, y + 1));
      }
      x += n;
    }
  return { name, runs: Int16Array.from(runs), ink, x0, y0, x1, y1 };
}

// --- The poses ------------------------------------------------------------------------------------------------------------------

const STAND = { legL: [[-1, 6], [-2, 12]], legR: [[1, 6], [2, 12]] } as const;
const WIDE = { legL: [[-4, 6], [-8, 12]], legR: [[2, 6], [4, 12]] } as const;
const AKIMBO_L: readonly [Pt, Pt] = [[-6, 5], [-1, 8]];
const AKIMBO_R: readonly [Pt, Pt] = [[6, 5], [0, 8]];
const BIG: Hair = { up: 14, side: 13, down: 15 };

export const POSES: Record<string, Pose> = {
  // His back: hands on his hips, his weight on one leg and then on the other.
  back1: { face: "back", hip: -2, head: -1, hair: { ...BIG, back: true, down: 12, lean: -1 }, left: AKIMBO_L, right: AKIMBO_R, legL: [[0, 6], [1, 12]], legR: [[4, 6], [4, 12]] },
  back2: { face: "back", hip: 2, head: 1, hair: { ...BIG, back: true, down: 12, lean: 1, turn: 0.2 }, left: AKIMBO_L, right: AKIMBO_R, legL: [[-4, 6], [-4, 12]], legR: [[0, 6], [-1, 12]] },
  // The spin: the wig comes round after him.
  spin1: { face: "side", head: 0, dip: 1, hair: { up: 12, side: 17, down: 9, lean: -7, turn: 0.4 }, left: [[-2, 5], [2, 9]], right: [[2, 5], [-2, 9]], legL: [[1, 6], [1, 11]], legR: [[-1, 6], [-3, 11]], mouth: "grin" },
  spin2: { face: "front", head: 0, dip: 1, hair: { up: 11, side: 18, down: 8, lean: 8, turn: 0.7 }, left: [[-5, 3], [-9, 1]], right: [[5, 3], [9, 1]], legL: [[-1, 5], [1, 11]], legR: [[1, 5], [-2, 11]], mouth: "oh" },
  // The pose.
  pose1: { face: "front", hip: 2, head: -2, hair: { up: 16, side: 14, down: 12, turn: 0.1, lean: -4 }, left: AKIMBO_L, right: [[7, -7], [13, -19]], ...WIDE, mouth: "grin" },
  pose2: { face: "front", hip: 2, head: -2, hair: { up: 14, side: 13, down: 13, turn: 0.1, lean: -3 }, left: AKIMBO_L, right: [[8, -6], [13, -17]], ...WIDE, mouth: "grin" },
  // He sees the viking: bent over the edge, the shades down his nose.
  sees: { face: "side", hip: -4, head: 6, dip: 2, hair: { up: 12, side: 14, down: 10, lean: 4 }, left: AKIMBO_L, right: [[5, 0], [4, -5]], legL: [[0, 6], [-2, 11]], legR: [[4, 5], [4, 11]], shades: "down", mouth: "oh", over: "right" },
  // Delighted: both hands to his cheeks.
  joy: { face: "front", head: 0, hair: { up: 16, side: 13, down: 12 }, left: [[-3, 3], [2, -3]], right: [[3, 3], [-2, -3]], legL: [[2, 6], [-1, 12]], legR: [[-2, 6], [2, 12]], mouth: "oh", over: "both" },
  kiss1: { face: "side", hip: -1, head: 1, hair: { up: 14, side: 13, down: 13, lean: -1 }, left: AKIMBO_L, right: [[5, 2], [2, -3]], ...STAND, mouth: "kiss", over: "right" },
  kiss2: { face: "side", hip: -2, head: 2, hair: { up: 14, side: 14, down: 13, lean: -3 }, left: [[-5, 3], [-9, 5]], right: [[7, -1], [14, -3]], legL: [[-2, 6], [-4, 12]], legR: [[3, 6], [4, 12]], mouth: "grin" }
};
