import { R, ctx, view } from "@larshansen/pixelkit/paint";
import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { DRESSED, PLAIN, nightWorn, since, type Worn } from "../alive/dressed";
import { across, byColumn, lay, rnd, sheet, soon, stepsOf, wave, type Lit } from "../alive/falling";
import { stamp } from "../alive/frames";
import type { LevelDef, View } from "./types";

// What Loki has done to Nordmarka (order 137, ADR 0116): he is afraid of the dark. Night-lights, each with his hair and his shades, all the way through
// the forest: a few at its edge, then more, and at the last flag his whole camp, still swinging, and nobody in it. At each flag they go out, each in its
// own way; it is dark for a moment; and then the dark's own light comes up, more of it for every flag. There was never anything to be afraid of.
//
// The headlamp's rule: nothing here lights anything he needs. A lamp lights itself, the bark it hangs on and a little mist; nothing is cut out of the
// dark for it (`lights` in the level's file), and it hangs clear of every coin, edge, hole and enemy.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;

/** His lamps' colours: warm white, soft violet, pale lime. No pink and no orange (what hurts glows so), no blue (the marks). */
export const LAMP_INK = {
  /** The glass, brightest first. */
  glow: ["#fffbe8", "#ffedbf", "#f3cf90", "#c39a6a"],
  hair: ["#e9dcff", "#c3a8f7", "#9474d8", "#5f4a9c"],
  band: ["#eaffb8", "#b7dc72"],
  dark: "#191029",
  lips: "#8a5a78"
} as const;
const I = LAMP_INK;
const HAIR: Record<string, string> = { [E.plumLight]: I.hair[0], [E.hotPink]: I.hair[1], [E.magenta]: I.hair[2], [E.plumDark]: I.hair[3], [E.lime]: I.band[0], [E.poison]: I.band[1] };

/** One of his night-lights: his head, round and lit from inside; `r` its face's half width. Its middle is the picture's middle, a little low. */
export function headLamp(his: His, r: number, o: { oh?: boolean; slip?: number; turn?: number } = {}): Pix {
  const w = Math.round(r * 5) | 1;
  const h = Math.round(r * 4.6) | 1;
  const p = his.pix(w, h);
  const cx = (w - 1) / 2;
  const cy = Math.round(h * 0.56);
  his.wig(p, cx, cy - r * 0.35, { up: r * 1.35, side: r * 1.5, down: r * 1.15, big: r / 8.5, locks: r < 6 ? 11 : 15, turn: o.turn });
  p.c = p.c.map((c) => (c ? (HAIR[c] ?? c) : c));
  // The face: a globe with the light in it.
  for (let y = -r; y <= r * 1.1; y++)
    for (let x = -r; x <= r; x++) {
      const d = Math.hypot(x / r, y / (r * 1.1));
      if (d <= 1) his.put(p, cx + x, cy + y, I.glow[d < 0.5 ? 0 : d < 0.86 ? 1 : 2]);
    }
  // The fringe, the band.
  const brow = cy - Math.round(r * 0.62);
  for (let x = -r; x <= r; x++) for (let y = cy - r; y < brow; y++) if (Math.hypot(x / r, (y - cy) / (r * 1.1)) <= 1) his.put(p, cx + x, y, I.hair[(x + y) % 3 ? 1 : 2]);
  const band = Math.round(r * 0.95);
  his.fill(p, cx - band, brow, band * 2 + 1, Math.max(1, Math.round(r / 6)), I.band[0]);
  glasses(his, p, cx, cy - Math.round(r * 0.3) + (o.slip ?? 0), r);
  const my = cy + Math.round(r * 0.5);
  const mw = Math.max(1, Math.round(r * 0.4));
  if (o.oh) his.fill(p, cx - 1, my, 3, 2, I.lips);
  else his.fill(p, cx - mw, my, mw * 2 + 1, 1, I.lips), his.put(p, cx - mw - 1, my - 1, I.lips), his.put(p, cx + mw + 1, my - 1, I.lips);
  return p;
}
/** His shades on anything `r` wide each way from `cx`, their top at `y`. */
function glasses(his: His, p: Pix, cx: number, y: number, r: number) {
  const [w, h] = [Math.max(2, Math.round(r * 0.8)), Math.max(r > 3 ? 3 : 2, Math.round(r * 0.62))];
  his.fill(p, cx - r, y, r * 2 + 1, 1, I.dark);
  for (const s of [-1, 1])
    for (let v = 0; v < h; v++)
      for (let u = 0; u < w; u++) {
        // Each glass: its inner foot rounded off, its outer one swept up.
        if ((v === h - 1 && (u === 0 || u >= w - 1)) || (h > 4 && v === h - 2 && u === w - 1)) continue;
        his.put(p, cx + s * (1 + u), y + v, h > 3 && v === 1 && u === (s < 0 ? w - 2 : 1) ? "#ffffff" : I.dark);
      }
}

// --- Lit, and out --------------------------------------------------------------------------------------------------------------------------

let kit: His | null = null;
/** A little lit mist round a lamp, on what stands behind it: a few clean steps, the outermost hardly there. */
const MIST = { warm: "#ffe2b0", worm: "#bdf59a", fox: "#8fe0b8" } as const;
type Mist = keyof typeof MIST;
const mistOf = (r: number, c: Mist) =>
  kit!.once(`${c} mist ${r}`, () => {
    const p = kit!.pix(r * 2 + 1, r * 2 + 1);
    const steps = stepsOf(MIST[c], 5, 0.3, 0.035);
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++) {
        const d = Math.hypot(x, y) / r + (wave(((Math.atan2(y, x) + Math.PI) / Math.PI) * 9, r) - 0.5) * 0.045;
        const k = Math.min(1, (1 - d) / 0.94);
        if (k > 0) kit!.put(p, r + x, r + y, steps[Math.min(4, Math.ceil(k * k * 5) - 1)]);
      }
    return p;
  }, null);
function mist(x: number, y: number, r: number, a: number, c: Mist = "warm") {
  if (a <= 0.02 || !kit || x + r < view.camX || x - r > view.camX + view.w) return;
  faint(a, () => stamp(mistOf(r, c), Math.round(x) - r, Math.round(y) - r));
}
const clamp = (v: number) => Math.max(0, Math.min(1, v));
const smooth = (v: number) => ((v = clamp(v)), v * v * (3 - 2 * v));
/** `a` of a picture. */
function faint(a: number, draw: () => void) {
  if (a <= 0.02) return;
  const g = ctx();
  const was = g.globalAlpha;
  g.globalAlpha = was * Math.min(1, a);
  draw();
  g.globalAlpha = was;
}
/** How much is left of a lamp that goes out at step `at`: it dies down over a few steps, as a filament does. */
const left = (age: number, at: number) => (age < at ? 1 : 1 - smooth((age - at) / 9));

export interface Places {
  /** The path's top. */
  g: number;
  /** The middle of Jernhaugen, and the top of the stone that stands on it. */
  mound: readonly [number, number];
}
const middle = (p: { w: number; h: number }): [number, number] => [(p.w - 1) / 2, Math.round(p.h * 0.56)];

/** Nordmarka, flag by flag: a string of lamps, a toadstool, a balloon, a house full, a lamp that turns, his camp; and small ones on the way between. */
export function hisNordmarka(his: His, { g, mound }: Places): Worn[] {
  kit = his;
  const { once } = his;
  const head = (r: number, o: Parameters<typeof headLamp>[2] = {}) => once(`night-light ${r} ${o.oh ? "oh" : ""}${o.slip ?? 0} ${o.turn ?? 0}`, () => headLamp(his, r, o), null);
  /** A head at (x, y), its middle, `a` lit. */
  const lampAt: LampAt = (x, y, r, a, o = {}) => {
    const p = { w: Math.round(r * 5) | 1, h: Math.round(r * 4.6) | 1 };
    const [cx, cy] = middle(p);
    mist(x, y, Math.min(34, Math.round(r * 3.2)), a);
    faint(a, () => stamp(head(r, o), Math.round(x) - cx, Math.round(y) - cy));
  };
  const cord: Cord = (x0, y0, x1, y1, sag, a) =>
    faint(a, () => {
      for (let x = x0; x <= x1; x++) {
        const u = (x - x0) / (x1 - x0);
        R(x, Math.round(y0 + (y1 - y0) * u + sag * 4 * u * (1 - u)), 1, 1, "#4a4680");
      }
    });
  const sway = (t: number, j: number, most = 1.2) => (view.reduced ? 0 : Math.sin(t / 38 + j * 1.7) * most);
  /** A string of lamps from one trunk to the next: where each hangs, and the step it goes out at. */
  const string = (name: string, flag: number, trunks: readonly [number, number][], sag: number, lamps: readonly [number, number, number][], late: number): Worn => ({
    name, dark: true, flag, at: 1, x: (trunks[0][0] + trunks[trunks.length - 1][0]) / 2, y: g, half: (trunks[trunks.length - 1][0] - trunks[0][0]) / 2 + 16, ends: late + 70, ahead: [() => head(5), () => head(4), () => head(5, { oh: true })],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      const a = age < 0 ? 1 : 1 - smooth((age - late - 10) / 40);
      trunks.slice(1).forEach(([x, y], k) => cord(trunks[k][0], trunks[k][1], x, y, sag, a));
      lamps.forEach(([x, r, out], j) => {
        const k = trunks.findIndex((q) => q[0] > x);
        const [[x0, y0], [x1, y1]] = [trunks[k - 1], trunks[k]];
        const u = (x - x0) / (x1 - x0);
        const y = y0 + (y1 - y0) * u + sag * 4 * u * (1 - u) + r * 2;
        const last = j === lamps.length - 1;
        // The last of them: out, and on again, a look round, and out.
        const lit = age < 0 ? 1 : !last || age < late ? left(age, out) : age < late + 26 ? 0.75 * left(age, late + 16) : age < late + 38 ? 0 : 0.4 * left(age, late + 50);
        lampAt(x + sway(t, j), y, r, lit, { oh: last && age >= late });
      });
    }
  });
  /** One small lamp on a trunk: his head, or something with his hair and his shades. */
  const HUNG = { paper: [9, 13, 13], jar: [9, 14, 14], star: [11, 14, 15] } as const;
  const hung = (kind: Hung) => once(`night-light ${kind}`, () => lampOf(his, kind), null);
  const small = (x: number, y: number, r: number | Hung, flag: number): Worn => ({
    name: typeof r === "number" ? "night-light" : `${r} lamp`, dark: true, way: true, flag, at: 1, x, y: g, half: 24, ends: 40, ahead: [() => (typeof r === "number" ? head(r) : hung(r))],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      const a = age < 0 ? 1 : left(age, 4);
      faint(a, () => R(x, y - 16, 1, 6, "#4a4680"));
      const at = x + sway(t, x, 0.8);
      if (typeof r === "number") return lampAt(at, y, r, a);
      const [cx, cy, wide] = HUNG[r];
      mist(at, y, wide + 3, a);
      faint(a, () => stamp(hung(r), Math.round(at) - cx, y - cy));
    }
  });
  return [
    small(392, 214, 5, 0),
    string("string of lamps", 0, [[519, 197], [600, 200], [661, 196]], 11, [[533, 5, 4], [558, 5, 10], [582, 5, 16], [617, 5, 23], [643, 5, 30]], 46),
    small(746, 206, "paper", 1), small(814, 194, "paper", 1),
    toadstool(his),
    small(1098, 212, "jar", 2), small(1181, 206, "jar", 2), small(1262, 208, "jar", 2),
    ...balloon(his, g, lampAt),
    small(1671, 208, "star", 3), small(1890, 206, "star", 3),
    house(his, g, lampAt),
    turning(his, g, mound, lampAt),
    { ...string("lamps from trunk to trunk", 5, [[2638, 204], [2691, 194], [2760, 197], [2790, 190]], 9, [[2653, 4, 6], [2674, 5, 6], [2712, 5, 6], [2738, 4, 6], [2772, 4, 6]], 20), way: true },
    small(2904, 172, "paper", 5), small(2958, 204, "jar", 5),
    camp(his, g, lampAt, cord)
  ];
}
type Cord = (x0: number, y0: number, x1: number, y1: number, sag: number, a: number) => void;
type LampAt = (x: number, y: number, r: number, a: number, o?: Parameters<typeof headLamp>[2]) => void;

// --- Ullevålseter: every lamp he could find -------------------------------------------------------------------------------------------------
type Kind = "table" | "lava" | "lantern" | "floor" | "candle" | Hung;
/** The small ones that hang on a trunk on the way between two flags: another kind on each stretch. */
type Hung = "paper" | "jar" | "star";
function lampOf(his: His, kind: Kind, k = 0): Pix {
  const G = I.glow;
  const H = I.hair;
  const metal = ["#8f86b8", "#5b547f", "#38335a"];
  if (kind === "table" || kind === "floor") {
    const [w, h] = kind === "table" ? [23, 26] : [23, 42];
    const p = his.pix(w, h);
    const c = 11;
    // The wig sits on the shade as on a head.
    his.wig(p, c, 7, { up: 7, side: 9, down: 3, big: 0.6, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    for (let y = 0; y < 11; y++) {
      const half = 5 + Math.round(y * 0.35);
      for (let x = -half; x <= half; x++) his.put(p, c + x, 8 + y, Math.abs(x) > half - 1 ? G[2] : y > 8 ? G[0] : Math.abs(x) < 4 ? G[0] : G[1]);
    }
    his.fill(p, c - 6, 8, 13, 1, I.band[0]);
    glasses(his, p, c, 10, 6);
    his.fill(p, c - 2, 16, 5, 1, I.lips);
    for (let x = -9; x <= 9; x += 2) if (Math.abs(x) <= 8) his.put(p, c + x, 19, G[2]);
    his.fill(p, c, 19, 1, h - 21, metal[0]), his.fill(p, c + 1, 19, 1, h - 21, metal[2]);
    his.fill(p, c - 4, h - 2, 10, 2, metal[1]), his.fill(p, c - 4, h - 2, 10, 1, metal[0]);
    return p;
  }
  if (kind === "lava") {
    const p = his.pix(19, 30);
    const c = 9;
    his.wig(p, c, 6, { up: 6, side: 8, down: 3, big: 0.5, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    for (let y = 0; y < 17; y++) {
      const half = 2 + Math.round(2.2 * Math.sin(((y + 5) / 22) * Math.PI));
      for (let x = -half; x <= half; x++) {
        const blob = Math.hypot(x + 1, y - (4 + k * 2)) < 2.4 || Math.hypot(x - 1, (y - (13 - k * 2)) * 0.8) < 2.6;
        his.put(p, c + x, 7 + y, blob ? H[0] : y < 8 ? G[0] : G[1]);
      }
    }
    his.fill(p, c - 3, 7, 7, 1, I.band[0]);
    glasses(his, p, c, 10, 4);
    his.fill(p, c - 3, 24, 7, 5, metal[1]), his.fill(p, c - 3, 24, 2, 5, metal[0]), his.fill(p, c - 4, 28, 9, 1, metal[2]);
    return p;
  }
  if (kind === "lantern") {
    const p = his.pix(19, 27);
    const c = 9;
    his.wig(p, c, 8, { up: 6, side: 8, down: 4, big: 0.5, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    his.fill(p, c - 3, 7, 7, 2, metal[0]);
    for (let y = 0; y < 10; y++) for (let x = -4; x <= 4; x++) if (!((y === 0 || y === 9) && Math.abs(x) === 4)) his.put(p, c + x, 10 + y, Math.abs(x) === 4 ? G[2] : Math.hypot(x, y - 6) < 2.6 ? G[0] : G[1]);
    his.fill(p, c - 4, 9, 9, 1, I.band[0]);
    glasses(his, p, c, 12, 4);
    his.fill(p, c - 4, 20, 9, 4, metal[1]), his.fill(p, c - 4, 20, 9, 1, metal[0]), his.fill(p, c - 5, 24, 11, 1, metal[2]);
    return p;
  }
  if (kind === "paper") {
    // A lantern of folded paper, with a tassel.
    const p = his.pix(19, 27);
    const c = 9;
    his.wig(p, c, 7, { up: 6, side: 8, down: 3, big: 0.5, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    for (let y = 0; y < 12; y++) {
      const half = Math.round(6.4 * Math.sin(((y + 2.6) / 16.2) * Math.PI));
      for (let x = -half; x <= half; x++) his.put(p, c + x, 8 + y, Math.abs(x) === half ? G[2] : y % 3 === 2 ? G[1] : G[0]);
    }
    his.fill(p, c - 3, 7, 7, 1, I.band[0]), his.fill(p, c - 2, 20, 5, 1, metal[0]);
    glasses(his, p, c, 11, 5);
    his.fill(p, c - 1, 17, 3, 1, I.lips);
    his.fill(p, c, 21, 1, 5, I.band[1]), his.fill(p, c - 1, 23, 1, 3, I.band[0]), his.fill(p, c + 1, 23, 1, 3, I.band[0]);
    return p;
  }
  if (kind === "jar") {
    // A jam jar with a light in it; his hair will not stay under the lid.
    const p = his.pix(19, 24);
    const c = 9;
    his.wig(p, c, 7, { up: 6, side: 9, down: 2, big: 0.5, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    for (let y = 0; y < 12; y++) for (let x = -5; x <= 5; x++) if (!((y === 0 || y === 11) && Math.abs(x) === 5)) his.put(p, c + x, 10 + y, x === -4 && y > 1 && y < 8 ? "#ffffff" : Math.abs(x) === 5 ? "#b9b2dc" : Math.hypot(x, (y - 7) * 0.9) < 3.4 ? G[0] : G[1]);
    his.fill(p, c - 5, 8, 11, 2, I.band[1]), his.fill(p, c - 5, 8, 11, 1, I.band[0]);
    glasses(his, p, c, 12, 5);
    his.fill(p, c - 1, 18, 3, 1, I.lips);
    return p;
  }
  if (kind === "star") {
    const p = his.pix(23, 25);
    const c = 11;
    his.wig(p, c, 8, { up: 6, side: 7, down: 3, big: 0.5, locks: 11 });
    p.c = p.c.map((q) => (q ? (HAIR[q] ?? q) : q));
    for (let y = -10; y <= 10; y++)
      for (let x = -10; x <= 10; x++) {
        // Five rounded points round a round middle.
        const a = Math.atan2(x, -y);
        const d = Math.hypot(x, y) / (6.1 + 3.9 * Math.cos(a * 5) ** 3 * (Math.cos(a * 5) > 0 ? 1 : 0.35));
        if (d <= 1) his.put(p, c + x, 14 + y, d < 0.55 ? G[0] : d < 0.85 ? G[1] : G[2]);
      }
    his.fill(p, c - 4, 9, 9, 1, I.band[0]);
    glasses(his, p, c, 11, 5);
    his.fill(p, c - 2, 17, 5, 1, I.lips);
    return p;
  }
  // A stout candle whose flame is his hair; `k`: how the flame leans.
  const p = his.pix(19, 27);
  const c = 9;
  for (let y = 0; y < 11; y++) {
    const half = [0, 1, 1, 2, 3, 3, 4, 4, 3, 2, 1][y];
    for (let x = -half; x <= half; x++) his.put(p, c + x + Math.round((k * (11 - y)) / 5), 1 + y, Math.abs(x) >= half - 0.5 ? (y < 4 ? H[1] : H[0]) : y > 5 ? G[0] : G[1]);
  }
  for (let y = 0; y < 14; y++) for (let x = -4; x <= 4; x++) his.put(p, c + x, 12 + y, x === -4 ? G[1] : x > 2 ? G[3] : y < 5 ? G[0] : y < 9 ? G[1] : G[2]);
  his.put(p, c + 4, 16, G[1]), his.put(p, c + 4, 17, G[1]), his.fill(p, c - 5, 25, 11, 2, metal[1]);
  glasses(his, p, c, 14, 4);
  his.fill(p, c - 1, 20, 3, 1, I.lips);
  return p;
}
export { lampOf };

/** Where each lamp stands on the hut (from its left end and the ground), and when it goes: from his end of it to the other, as if somebody went through the house. */
const HOUSE: readonly [Kind | number, number, number, number][] = [
  ["floor", 3, 0, 4], [4, 14, -52, 6], [5, 18, -88, 10], ["lantern", 20, -44, 13], ["table", 30, 0, 17], ["lava", 34, -44, 21], [5, 46, -88, 25],
  [4, 80, -52, 29], [5, 74, -88, 33], [4, 97, -52, 37], [7, 101, -104, 44], [4, 114, -52, 40]
];
/** Each kind's own mist, how far and how high over its foot; and its picture's middle and height. */
const LIT = { table: [12, 14, 11, 26], floor: [12, 31, 11, 42], lantern: [10, 12, 9, 25], lava: [9, 15, 9, 29], candle: [14, 15, 9, 27] } as const;
const HUT_X = 124 * 16;
function house(his: His, g: number, lampAt: LampAt): Worn {
  const pic = (k: Kind, n = 0) => his.once(`night-light ${k} ${n}`, () => lampOf(his, k, n), null);
  return {
    name: "house full of lamps", dark: true, flag: 3, at: 1, x: HUT_X + 64, y: g, half: 108, ends: 210,
    ahead: [() => pic("table"), () => pic("floor"), () => pic("lantern"), ...[0, 1, 2].map((n) => () => pic("lava", n)), ...[-2, 0, 2, 4].map((n) => () => pic("candle", n))],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      for (const [k, dx, dy, at] of HOUSE) {
        const a = age < 0 ? 1 : left(age, at);
        if (a <= 0) continue;
        const x = HUT_X + dx;
        const y = g + dy;
        if (typeof k === "number") lampAt(x, y, k, a);
        else {
          const f = pic(k, k === "lava" && !view.reduced ? [0, 1, 2, 1][Math.floor(t / 40) % 4] : 0);
          const [r, up, mid, h] = LIT[k as keyof typeof LIT];
          mist(x, y - up, r, a);
          faint(a, () => stamp(f, x - mid, y - h));
        }
      }
      // And a stout candle on the path's side of it, that has to be blown out: it leans, comes back, leans, and is gone in a curl of smoke.
      const x = HUT_X + 158;
      const out = 78;
      const blown = age < 50 ? 0 : age < 58 ? 2 : age < 66 ? 0 : 4;
      const a = age < 0 ? 1 : 1 - smooth((age - out) / 5);
      mist(x, g - 15, 14, a);
      faint(a, () => stamp(pic("candle", blown), x - 9, g - 27));
      if (age >= out && !view.reduced)
        for (let q = 0; q < 14; q++) {
          const up = (age - out) * 0.45 - q * 1.6;
          if (up > 0) faint(0.5 * (1 - up / 34), () => R(Math.round(x + Math.sin(up / 4 + 1) * (1 + up / 11)), Math.round(g - 15 - up), 1, 1, "#b9b4d8"));
        }
    }
  };
}

// --- The toadstool by his bed: a shy one ---------------------------------------------------------------------------------------------------
/** What it stands on, as on a shelf over a bed, is the forest's own: a bracket fungus on the spruce's bark, which glows a little by itself. */
const BRACKET = ["dbBBBBBBBBBBBBBBBBBBb......", "ddbbbBbbbbbbBbbbbbbBBBBb...", "dbbbbbbbbbbbbbbbbbbbbbbBBb.", "dttttTttttttTtttttTtttttTTb", ".dtttttttttttttttttttttTb..", "..ddttttttttttttttttdd.....", "....dddtttttttddd..........", ".......ddddd..............."];
const GLOWS = [[3, 4], [6, 5], [9, 4], [11, 6], [13, 5], [16, 4], [18, 5], [21, 4], [8, 6], [23, 3], [5, 3], [14, 3]] as const;
/** The spruce at 963, and how high on it. */
const SHELF = { x: 963, y: 236, on: 14 };
function toadstool(his: His): Worn {
  const shelf = () =>
    his.once("a bracket fungus", () => {
      const p = his.pix(27, 8);
      his.rows(p, 0, 0, BRACKET, { b: "#5a474a", B: "#7a6462", d: "#2e2630", t: "#a08a7a", T: "#c0ab94" });
      return p;
    }, null);
  const stem = () =>
    his.once("a toadstool's stem", () => {
      const p = his.pix(15, 18);
      for (let y = 0; y < 18; y++) {
        const half = y < 13 ? 5 : 6;
        for (let x = -half; x <= half; x++) his.put(p, 7 + x, y, I.glow[Math.abs(x) > half - 1 ? 2 : Math.abs(x) < 3 ? 0 : 1]);
      }
      glasses(his, p, 7, 4, 5);
      his.fill(p, 5, 11, 5, 1, I.lips), his.put(p, 4, 10, I.lips), his.put(p, 10, 10, I.lips);
      return p;
    }, null);
  const cap = () =>
    his.once("a toadstool's cap", () => {
      const p = his.pix(27, 21);
      // His hair stands up out of the cap, and the cap's rim is his headband.
      his.wig(p, 13, 8, { up: 7, side: 8, down: 3, big: 0.55, locks: 11 });
      p.c = p.c.map((c) => (c ? (HAIR[c] ?? c) : c));
      for (let y = 0; y < 11; y++) {
        const half = Math.round(12.4 * Math.sqrt(1 - ((10.5 - y) / 11) ** 2));
        for (let x = -half; x <= half; x++) {
          const u = x / 12;
          his.put(p, 13 + x, 8 + y, u < -0.45 && y < 7 ? I.hair[0] : u > 0.5 || y > 9 ? I.hair[2] : I.hair[1]);
        }
      }
      for (const [x, y, r] of [[5, 14, 2], [12, 11, 2], [18, 14, 2], [22, 16, 1], [10, 16, 1], [15, 16, 1]] as const) for (let v = -r; v <= r; v++) for (let u = -r; u <= r; u++) if (Math.abs(u) + Math.abs(v) <= r) his.put(p, x + u, y + v, I.glow[0]);
      his.fill(p, 1, 19, 25, 1, I.band[0]), his.fill(p, 3, 20, 21, 1, I.band[1]);
      return p;
    }, null);
  return {
    name: "toadstool", dark: true, flag: 1, at: 1, x: SHELF.x + SHELF.on, y: SHELF.y, half: 26, ends: 160, ahead: [shelf, stem, cap],
    draw(x, _y, age, t) {
      const y = SHELF.y;
      const own1 = own(1, x, y);
      if (age < 60) {
        // It is shy: down comes the cap over its face, a peep from under it, and down again; and the light goes in under there.
        const down = age < 0 ? 0 : age < 24 ? smooth((age - 3) / 9) : age < 36 ? 1 - 0.55 * smooth((age - 24) / 6) : 1;
        const a = age < 0 ? 1 : 1 - smooth((age - 38) / 14);
        mist(x, y - 18, 15, a * (1 - 0.6 * down));
        faint(a, () => stamp(stem(), x - 7, y - 18));
        faint(age < 0 ? 1 : 1 - smooth((age - 40) / 16), () => stamp(cap(), x - 13, Math.round(y - 35 + down * 12)));
      }
      stamp(shelf(), SHELF.x, y);
      if (own1 > 0) {
        const breath = view.reduced ? 1 : 0.8 + 0.2 * Math.sin(t / 47);
        mist(x - 1, y + 5, 12, own1 * breath, "fox");
        faint(own1 * breath, () => GLOWS.forEach(([u, v], n) => R(SHELF.x + u, y + v, n % 3 ? 1 : 2, 1, n % 4 ? "#7fe0b0" : "#d6ffe4")));
      }
    }
  };
}

// --- The marsh: a balloon with a lamp in it, his boot for a basket, and its likeness in the water ------------------------------------------
const BALLOON = { x: 1427, y: 216, r: 12 };
function balloon(his: His, g: number, lampAt: LampAt): Worn[] {
  const boot = () =>
    his.once("his boot, for a basket", () => {
      const p = his.pix(13, 13);
      his.rows(p, 0, 0, ["..hhhhh......", "..HHhhd......", "..HHhhd......", "..LLLLL......", "..HHhhd......", "..HHhhdhh....", "..HHhhhhhhd..", "..HHhhhhhhhd.", "..HhhhhhhhhD.", "..kkkkkkkkkk.", "..PPP.PPPPPP.", "..PPP.pppppp.", "..ppp.pppppp."], { H: I.hair[0], h: I.hair[1], d: I.hair[2], D: I.hair[2], L: I.band[0], k: I.dark, P: I.hair[1], p: I.hair[3] });
      return p;
    }, null);
  /** Where it is `age` steps after it is let go, and how large. */
  const at = (age: number, t: number) => {
    const k = Math.max(0, age - 6);
    const up = k * k * 0.022 + k * 0.25;
    return { x: BALLOON.x + (view.reduced ? 0 : Math.sin(t / 70) * 5 + Math.sin(k / 26) * 9 + k * 0.34), y: BALLOON.y + (view.reduced ? 0 : Math.sin(t / 44) * 1.6) - up, r: Math.max(1, Math.round(BALLOON.r * (1 - smooth(k / 92)))) };
  };
  return [{
    name: "balloon", dark: true, flag: 2, at: 1, x: BALLOON.x + 12, y: g, half: 56, ends: 170, ahead: [() => his.once("night-light 12 0 0", () => headLamp(his, 12), null), () => his.once("night-light 12 oh0 0", () => headLamp(his, 12, { oh: true }), null), boot],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      const b = at(age, t);
      // Off it goes over the trees, smaller and smaller, until it is a star among the stars.
      const a = age < 0 ? 1 : 1 - smooth((age - 88) / 18);
      if (b.r > 5) {
        for (const s of [-1, 1]) for (let q = 0; q < 9; q++) faint(a, () => R(Math.round(b.x + s * (5 - q * 0.35)), Math.round(b.y + b.r + q), 1, 1, "#6a62a8"));
        faint(a, () => stamp(boot(), Math.round(b.x) - 6, Math.round(b.y) + b.r + 8));
      }
      if (b.r > 2) lampAt(b.x, b.y, b.r, a, { oh: age >= 0 });
      else faint(a, () => (R(Math.round(b.x) - 1, Math.round(b.y), 3, 1, "#fffbe8"), R(Math.round(b.x), Math.round(b.y) - 1, 1, 3, "#fffbe8")));
    }
  }, {
    // Its likeness in the still water: the same colours the other way up, broken by the water.
    name: "likeness in the water", dark: true, light: true, flag: 2, at: 1, x: BALLOON.x + 12, y: g, half: 40, ends: 170, ahead: [() => mistOf(8, "warm")],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      const b = at(age, t);
      const a = age < 0 ? 1 : 1 - smooth((age - 88) / 18);
      const w = b.r;
      if (w < 2) return;
      const y = Math.round(Math.min(g + 15, g + 4 + (g - b.y) * 0.1));
      const row = (q: number, half: number, c: string, k: number) => {
        const wob = view.reduced ? 0 : Math.round(Math.sin(t / 19 + q * 1.3));
        const x0 = Math.max(89 * 16 + 1, Math.round(b.x) - half + wob);
        const x1 = Math.round(b.x) + half + wob;
        if (x1 > x0) faint(a * k, () => R(x0, y + q * 2, x1 - x0, 1, c));
      };
      row(0, w - 3, I.glow[1], 0.6), row(1, w - 1, I.glow[1], 0.7), row(2, w, I.dark, 0.7), row(3, w, I.band[0], 0.6), row(4, w + 3, I.hair[1], 0.6), row(5, w + 1, I.hair[1], 0.45), row(6, w - 3, I.hair[0], 0.35);
    }
  }];
}

/** His shape as a lamp with holes in it throws it: hair, shades, shoulders, flared legs and high soles, one arm up; `k`: where the hand is as it waves; `legs`: how long they are. */
export function himInLight(his: His, k: number, legs = 13): Pix {
  const p = his.pix(45, 45 + legs);
  const c = "w";
  const cx = 18;
  his.wig(p, cx, 14, { up: 13, side: 14, down: 10, big: 0.85, locks: 13 });
  p.c = p.c.map((q) => (q ? c : q));
  const wide = (y: number, l: number, r: number) => his.fill(p, cx - l, y, l + r + 1, 1, c);
  for (let y = 0; y < 13; y++) wide(9 + y, y < 9 ? 6 : 14 - y, y < 9 ? 6 : 14 - y);
  // Shoulders out to points, a waist, the jacket's skirts.
  for (let y = 0; y < 16; y++) wide(23 + y, y < 2 ? 5 + y * 3 : Math.round(9 - y * 0.38 + (y > 11 ? (y - 11) * 1.1 : 0)), y < 2 ? 5 + y * 2 : Math.round(8 - y * 0.32 + (y > 11 ? (y - 11) * 1.1 : 0)));
  // Two flared legs, and the soles.
  for (let y = 0; y < legs; y++) for (const s of [-1, 1]) his.fill(p, cx + s * 4 - 2 - Math.round((y * y) / 60) - (s < 0 ? 1 : 0), 39 + y, 5 + Math.round((y * y) / 34), 1, c);
  for (const s of [-1, 1]) his.fill(p, cx + (s < 0 ? -11 : 2), 39 + legs, 9, 4, c), his.fill(p, cx + (s < 0 ? -11 : 2), 40 + legs, 9, 1, null);
  // The arm at his side, a hand on his hip; and the one that waves.
  for (let y = 0; y < 6; y++) his.fill(p, cx - 11 - y * 0.8, 25 + y, 3, 1, c), his.fill(p, cx - 15 + y, 31 + y, 3, 1, c);
  const lean = [1.05, 0.62, 0.2][k];
  for (let y = 0; y < 17; y++) his.fill(p, cx + 7 + Math.round(3 + y * lean * 0.62), 26 - y, 4, 1, c);
  const [hx, hy] = [cx + 7 + Math.round(3 + 17 * lean * 0.62), 5];
  his.fill(p, hx - 1, hy, 6, 5, c);
  for (const q of [-2, 0, 2, 4]) his.fill(p, hx + q + Math.round(lean), hy - 3, 1, 4, c);
  // Where no light comes through: his shades, his grin, his belt.
  his.fill(p, cx - 7, 13, 15, 1, null), his.fill(p, cx - 6, 14, 5, 2, null), his.fill(p, cx + 2, 14, 5, 2, null), his.fill(p, cx - 5, 16, 3, 1, null), his.fill(p, cx + 3, 16, 3, 1, null);
  his.fill(p, cx - 3, 19, 7, 1, null), his.put(p, cx - 4, 18, null), his.put(p, cx + 4, 18, null), his.fill(p, cx - 6, 34, 13, 1, null);
  p.c = p.c.map((q, i) => (q ? (Math.floor(i / p.w) < 24 ? "rgba(222, 204, 255, 0.55)" : Math.floor(i / p.w) < 40 ? "rgba(214, 196, 250, 0.46)" : "rgba(206, 188, 246, 0.38)") : q));
  return p;
}

// --- Jernhaugen: a lamp that turns, and throws him on the mound and the trunks, waving to himself --------------------------------------------
function turning(his: His, g: number, [cx, top]: readonly [number, number], lampAt: LampAt): Worn {
  /** Him in light, as the lamp throws him: one arm up, the hand to one side and the other. */
  const shapes: Record<string, Pix> = {};
  // On its side there are fifty rows over the coins at the mound, and no more: he is thrown lower there, with shorter legs, or his hair and the hand that waves are out of the picture.
  const flat = () => view.w > view.h;
  const thrown = (k: number, dir: 1 | -1) => {
    const legs = flat() ? 6 : 13;
    return his.once(`him in light ${k} ${dir} ${legs}`, () => {
      const f = (shapes[`${k} ${legs}`] ??= himInLight(his, k, legs));
      return dir > 0 ? f : his.flipped(f);
    }, null);
  };
  const drum = (k: number) =>
    his.once(`a lamp that turns ${k}`, () => {
      const p = his.pix(17, 15);
      for (let y = 0; y < 11; y++) for (let x = 0; x < 15; x++) his.put(p, 1 + x, 2 + y, x < 2 || x > 12 ? I.glow[2] : x < 5 || x > 9 ? I.glow[1] : I.glow[0]);
      // Its cut-outs go round.
      for (let q = 0; q < 3; q++) {
        const x = 2 + ((k * 2 + q * 6) % 15);
        for (const [u, v] of [[0, 4], [1, 4], [0, 5], [1, 5], [0, 6], [1, 6], [0, 7], [1, 7], [0, 9], [1, 9], [-1, 4], [2, 3]]) if (x + u > 0 && x + u < 16) his.put(p, x + u, v + 1, I.hair[2]);
      }
      his.fill(p, 0, 1, 17, 1, I.band[0]), his.fill(p, 0, 13, 17, 2, I.hair[3]), his.fill(p, 0, 13, 17, 1, I.hair[2]);
      return p;
    }, null);
  const TURN = 760;
  return {
    name: "lamp that turns", dark: true, flag: 4, at: 1, x: cx + 54, y: g, half: 112, ends: 170, ahead: [...[0, 1, 2].flatMap((k) => [() => thrown(k, 1), () => thrown(k, -1)]), ...[0, 1, 2].map((k) => () => drum(k))],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      // It runs down like a musical box: slower and slower, and stands; a last wave; and out.
      const run = age < 0 ? 0 : Math.max(0, age);
      const s = view.reduced ? 90 : t - run + (run < 64 ? run - (run * run) / 128 : 32);
      const a = age < 0 ? 1 : 1 - smooth((age - 74) / 18);
      for (let q = 0; q < 6; q++) {
        const u = (((s / TURN + q / 6) % 1) + 1) % 1;
        // Round past the mound and the trunks to the right of it; behind him it falls on nothing.
        const v = u * 2;
        if (v > 1) continue;
        const x = cx - 30 + v * 172;
        const k = Math.min(1, Math.min(v, 1 - v) * 5);
        const wave3 = view.reduced ? 1 : [0, 1, 2, 1][Math.floor(t / 13 + q) % 4];
        faint(a * k * 0.9, () => stamp(thrown(wave3, q % 2 ? 1 : -1), Math.round(x) - 20, flat() ? 185 - Math.round(2 * Math.sin(v * Math.PI)) : 178 - Math.round(8 * Math.sin(v * Math.PI))));
      }
      mist(cx, top - 8, 24, a);
      faint(a, () => stamp(drum(view.reduced ? 0 : Math.floor(s / 14) % 3), cx - 8, top - 14));
      lampAt(cx, top - 20, 4, a, { oh: age >= 64 });
    }
  };
}

// --- The clearing: his camp -----------------------------------------------------------------------------------------------------------------
function camp(his: His, g: number, lampAt: LampAt, cord: Cord): Worn {
  const { pix, put, fill } = his;
  /** The hammock with his sleeping bag in it, thrown open, and the toy. */
  const bed = () =>
    his.once("his hammock", () => {
      const p = pix(86, 44);
      const sag = (x: number) => 6 + 22 * (1 - ((x - 42) / 42) ** 2);
      for (let x = 0; x < 86; x++) {
        const y = Math.round(sag(x));
        const deep = Math.round(9 * (1 - ((x - 42) / 44) ** 2));
        // The cloth, its hem, its weave.
        for (let k = 0; k <= deep; k++) put(p, x, y + k, k === 0 ? "#8d86c4" : k === deep ? "#2f2a55" : (x + k) % 5 === 0 ? "#4b4480" : "#5f579a");
      }
      // The bag: quilted, leopard outside, its lining lit, open at the head and hanging out over the side he left by.
      for (let x = 14; x < 74; x++) {
        const top = Math.round(sag(x)) - 5 - Math.round(3 * Math.sin((x - 14) / 9.5) ** 2);
        for (let y = top; y < Math.round(sag(x)) + 1; y++) put(p, x, y, y === top ? "#e9dcff" : his.leopard(x, y) ? "#3b2f66" : (x - 14) % 10 === 0 ? "#6d59b0" : "#9474d8");
      }
      for (let k = 0; k < 17; k++) for (let x = 0; x < 13 - Math.floor(k / 5); x++) put(p, 60 + x + Math.floor(k / 4), 22 + k, x === 0 ? "#e9dcff" : k > 14 ? "#6d59b0" : x < 4 ? "#ffedbf" : his.leopard(x, k) ? "#3b2f66" : "#9474d8");
      // A pillow with the dent of a head in it.
      fill(p, 12, 13, 13, 7, "#d8d0ee"), fill(p, 13, 12, 11, 1, "#fbf7ff"), fill(p, 16, 13, 5, 2, "#a79fcb"), fill(p, 12, 19, 13, 1, "#8d86c4");
      return p;
    }, null);
  /** A soft toy: a small elk with his shades on. */
  const toy = () =>
    his.once("his soft toy", () => {
      const p = pix(17, 19);
      const B = { b: "#a98a6a", B: "#cbb08c", d: "#6f5846", a: "#e2cfa8", k: I.dark, w: "#ffffff", n: "#4a3a34" };
      his.rows(p, 0, 0, [".a.a.......a.a...", ".aaa.......aaa...", "..aa.......aa....", "...adBBBBBda.....", "..ddBBBBBBBdd....", "...kkkkkkkkk.....", "...kwkkbkwkk.....", "...bkkbbbkkb.....", "...bBBBBBBBb.....", "....BBnBnBB......", "....bBBBBBb......", ".....bbbbb.......", "...bbBBBBBbb.....", "..bb.BBBBB.bb....", "..b..BBBBB..b....", ".....bBBBb.......", "....bb...bb......", "...dBb...bBd.....", "...dd.....dd....."], B);
      return p;
    }, null);
  /** His eye mask: two shut eyes with long lashes on it. */
  const mask = () =>
    his.once("his eye mask", () => {
      const p = pix(15, 9);
      his.rows(p, 0, 0, ["..HHHHHHHHHHH..", ".HhhhhhhhhhhhH.", "HhhhhhhhhhhhhhH", "HhkhhhkhkhhhkhH", "HhhkkkhhhkkkhhH", ".HkhkhkhkhkhkH.", "..HHHHH.HHHHH.."], { H: "#e9dcff", h: "#9474d8", k: I.dark });
      return p;
    }, null);
  const [x0, x1, top] = [3042, 3114, 194];
  const lamps = [[2996, 183, 2], [3018, 187, 5], [3055, 187, 8], [3105, 186, 11], [3134, 187, 14], [3157, 190, 17]] as const;
  return {
    name: "camp", dark: true, flag: 5, at: 1, x: 3084, y: g, half: 110, ends: 200, ahead: [bed, toy, mask],
    draw(_x, _y, age, t) {
      if (age >= PLAIN) return;
      if (age >= 0) age += hurried.by;
      // Still swinging: he has only just gone.
      const swing = view.reduced ? 0 : Math.sin(t / 24) * 2.2;
      const seen = age < 0 ? 1 : 1 - 0.7 * smooth((age - 6) / 20) - 0.3 * smooth((age - 28) / 12);
      cord(2984, 176, 3042, 178, 9, seen), cord(3042, 178, 3114, 176, 10, seen), cord(3114, 176, 3176, 180, 10, seen);
      for (const [j, [x, y, out]] of lamps.entries()) lampAt(x + (view.reduced ? 0 : Math.sin(t / 34 + j * 1.3)), y + 8, j % 2 ? 4 : 5, age < 0 ? 1 : left(age, out));
      faint(seen, () => {
        R(x0, top - 14, 1, 22, "#4a4680"), R(x1, top - 14, 1, 22, "#4a4680");
        stamp(bed(), Math.round(x0 - 7 + swing), top);
        stamp(toy(), Math.round(3070 + swing * 1.2), top + 6);
        stamp(mask(), Math.round(3027 + swing * 0.5), top + 20);
        R(Math.round(3034 + swing * 0.5), top + 4, 1, 16, "#8d86c4");
      });
      // The toy has one of its own in its lap, the smallest of them all, and it is the last.
      lampAt(3078 + swing * 1.2, top + 24, 3, age < 0 ? 1 : 1 - smooth((age - 24) / 9));
    }
  };
}

// --- The dark's own light ---------------------------------------------------------------------------------------------------------------------

/** How far what comes back at flag `i` has come, for something at (x, y): nothing until a moment after the last lamp is out. */
const LATER = [122, 80, 122, 128, 100, 56] as const;
const COMES = [80, 80, 80, 90, 80, 44] as const;
export function own(i: number, x: number, y: number, after = 0): number {
  if (!DRESSED.on) return 0;
  const age = since(i, x, y);
  if (age < 0) return 0;
  if (view.reduced) return clamp(age / 30);
  return smooth((age + (i === 5 ? hurried.by : 0) - LATER[i] - after) / COMES[i]);
}
/**
 * From the last flag it is fifty steps at a run to where the troll wakes, and from then on nothing of this may change: so what is left of the lamps and
 * all that comes after them comes the sooner the further he has gone, and is whole when he is there. While the troll is awake the dark holds its breath:
 * no glow-worm breathes, no owl blinks, no cloud drifts (`still.t`, the forest's own clock).
 */
const hurried = { by: 0 };
const still = { t: 0, last: -1 };
function hurry(v: View) {
  const awake = !!v.troll && v.troll.phase !== "asleep" && v.troll.phase !== "stone";
  if (v.t < still.last || still.last < 0) still.t = v.t;
  else if (!awake) still.t += v.t - still.last;
  still.last = v.t;
  if (!DRESSED.on || since(5, FLAG_X[5], 258) < 0) return void (hurried.by = 0);
  hurried.by = Math.max(hurried.by, Math.min(80, (v.him.x - FLAG_X[5] - 40) * 1.7));
}
const FLAG_X = [520, 936, 1384, 1944, 2456, 3080] as const;
/** What the flags have given back of something, after each of them so much (`to`). */
const given = (ground: number, to: readonly number[]) => to.reduce((k, v, i) => k + (v - (to[i - 1] ?? 0)) * own(i, FLAG_X[i], ground - 30), 0);

/** The sky's own sheets, painted a strip a frame from the level's first picture on, so that no flag has them to make. */
const SKY_H = 400;
const SHINE = { w: 512, h: 170 };
const NIGHT_SKY = ["#0d1340", "#10194b", "#142157", "#182a63", "#1d356f", "#24427a", "#2a4b80", "#335a87", "#426c91", "rgba(84, 127, 153, 0.72)", "rgba(110, 152, 165, 0.42)", "rgba(146, 180, 180, 0.2)", "rgba(188, 210, 196, 0.07)"];
const STARLIGHT = ["rgba(140, 176, 226, 0.15)", "rgba(164, 200, 236, 0.29)", "rgba(196, 220, 244, 0.55)", "rgba(228, 242, 252, 0.85)", "#ffffff"];
const SHINING = ["rgba(96, 170, 208, 0.14)", "rgba(112, 190, 222, 0.31)", "rgba(136, 212, 236, 0.54)", "rgba(166, 230, 246, 0.72)", "rgba(196, 244, 252, 0.88)", "#d8fbff"];
const SKY = {
  /** The clear night, from deep blue down to the pale north behind the trees; lowest, behind the lane, it thins away and leaves what coins and edges are seen against as it was. */
  night: () =>
    sheet("a clear night", view.w, SKY_H, NIGHT_SKY, (x, y) => {
      const q = y / SKY_H;
      const e = q * Math.sqrt(q) + (wave(x / 47 + y / 21, 3) - 0.5) * 0.05 * q + ((x + y * 3) % 4 === 0 ? 0.012 : 0);
      return Math.max(1, Math.min(NIGHT_SKY.length, Math.ceil(e * NIGHT_SKY.length)));
    }),
  /** Its stars, and the Milky Way: a band of dust down across it, with a dark lane. */
  stars: () =>
    sheet("the forest's stars", view.w, SKY_H, STARLIGHT, (x, y) => {
      const low = Math.max(0, 1 - Math.max(0, y - SKY_H + 90) / 80);
      if (!low) return 0;
      const d = (x - view.w * 0.55) * 0.62 + (y - SKY_H * 0.5) * 0.78 + 40 * (wave(x / 60 + y / 80, 4) - 0.5);
      const way = Math.exp(-((d / 36) ** 2));
      const n = rnd(x + 5, y + 901);
      if (n > 1 - (0.0011 + way * 0.002) * low) return 5;
      if (n > 1 - (0.0038 + way * 0.009) * low) return 4;
      if (n > 1 - (0.009 + way * 0.026) * low) return 3;
      if (low < 1 || way < 0.25) return 0;
      const dust = way * (0.35 + 0.5 * wave(x / 11 + 3, 6) + 0.5 * wave(y / 9 + x / 23, 8)) - Math.exp(-(((d - 5) / 6) ** 2)) * 0.5;
      return dust > 0.68 ? 2 : dust > 0.4 ? 1 : 0;
    }),
  /** The clouds that shine by themselves, far up in the north on a summer night: threads that drift apart and meet, each with a thin veil over it. */
  shining: () =>
    sheet("night clouds", SHINE.w, SHINE.h, SHINING, (x, y) => {
      let v = 0;
      let veil = 0;
      const col = threads(x);
      for (const c of col.at) {
        const d = y - c.m;
        if (d > c.w * 3 || d < -c.w * 9) continue;
        v = Math.max(v, c.k * Math.exp(-((d / (c.w * (d < 0 ? 1.1 : 0.8))) ** 2)));
        if (d < 0) veil = Math.max(veil, c.k * Math.exp(-((d / (c.w * 4)) ** 2)) * (0.65 + 0.35 * Math.sin(c.rip + d * 0.55)));
      }
      const e = Math.exp(-(((y - 88) / 60) ** 2));
      return Math.max(0, Math.min(SHINING.length, Math.round(Math.max(0.16 * e, Math.max(v, veil * 0.72) * (0.5 + 0.5 * e)) * 7 - 0.6 + ((x + y) % 2 ? 0.16 : -0.16))));
    })
};
const threads = byColumn((x: number) => {
  const u = (x / SHINE.w) * Math.PI * 2;
  return {
    at: Array.from({ length: 10 }, (_, i) => ({
      m: 30 + i * 11.5 + (14 - i * 0.7) * Math.sin(u + i * 0.55 + 1) + 5 * Math.sin(u * 3 + i * 1.7) + 1.6 * Math.sin(u * 8 + i * 2.3),
      w: 1 + 2.6 * (0.5 + 0.5 * Math.sin(u * 2 + i * 2.1)),
      k: 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(u * 2 + i * 1.3 + 0.8)) ** 1.5,
      rip: u * 34 + i * 2 + 2.4 * Math.sin(u * 5 + i)
    }))
  };
});
/** How clear the sky is after each flag, how many of its stars are out, and how much of the shining clouds. */
const CLEAR = [0.12, 0.24, 0.42, 0.66, 0.8, 1];
const OUT = [0.3, 0.45, 0.65, 0.8, 0.9, 1];
const UP = [0, 0, 0, 0.62, 0.76, 1];

/** Whether the forest has its own night, or is as it was before he came to it (`&undressed`). */
export const ownNight = () => DRESSED.on;

/** The sky over the forest as it is on such a night: at each flag clearer, with more stars; and from the fourth the clouds that shine by themselves. */
export function ownSky(l: Lit, ground: number, ridge: number, a: number, moon: readonly [number, number]) {
  const v = l.v as View;
  hurry(v);
  if (!DRESSED.on || a <= 0) return;
  const g = l.stage.g;
  const clear = given(ground, CLEAR) * a;
  if (clear <= 0) return;
  const top = ridge + 14 - SKY_H;
  if (top > 0) (g.globalAlpha = clear), (g.fillStyle = NIGHT_SKY[0]), g.fillRect(0, 0, view.w, top), (g.globalAlpha = 1);
  lay(g, SKY.night(), 0, top, clear, false);
  lay(g, SKY.stars(), 0, top, given(ground, OUT) * a, false);
  // The largest of them twinkle, slowly, each by itself.
  const big = given(ground, [0, 0, 0.25, 0.5, 0.7, 1]) * a;
  if (big > 0)
    for (let j = 0; j < 12; j++) {
      const x = Math.floor(rnd(j, 61) * view.w);
      const y = top + SKY_H - 150 - Math.floor(rnd(j, 62) * 230);
      const tw = l.t ? 0.62 + 0.38 * Math.sin(still.t / (34 + j * 3) + j * 2.3) : 0.8;
      g.globalAlpha = big * tw;
      g.fillStyle = "#ffffff";
      g.fillRect(x, y, 1, 1);
      g.globalAlpha = big * tw * 0.45;
      g.fillStyle = j % 3 ? "#cfe4ff" : "#ffe9cf";
      g.fillRect(x - 1, y, 3, 1), g.fillRect(x, y - 1, 1, 3);
    }
  g.globalAlpha = 1;
  // The moon, which was there all the time.
  const m = sheet("the forest's moon", 61, 61, ["rgba(214, 232, 250, 0.07)", "rgba(214, 232, 250, 0.14)", "rgba(214, 232, 250, 0.24)", "#8fa4cc", "#f4f8ff"], (x, y) => {
    const d = Math.hypot(x - 30, y - 30);
    if (d < 7.3) return Math.hypot(x - 33.4, y - 27.8) < 6.4 ? 0 : 5;
    return d < 12 ? 3 : d < 19 ? 2 : d < 29.5 ? 1 : 0;
  });
  lay(g, m, moon[0] - 30, moon[1] - 30, clear, false);
  across(g, SKY.shining(), -(view.camX * 0.05) - (l.t && still.t / 60) * 1.2, ridge - SHINE.h - 30, given(ground, UP) * a, false);
}

/** Glow-worms in the moss at a tree's foot and on its bark: the tree, its foot, how many, how high they climb, and the flag that lets them be seen. */
const WORMS: readonly (readonly [x: number, foot: number, n: number, up: number, flag: number])[] = [
  [519, 288, 5, 40, 0], [600, 288, 5, 60, 0], [672, 288, 5, 70, 0], [741, 272, 6, 50, 1], [822, 256, 5, 60, 1], [963, 288, 4, 40, 1], [1032, 288, 7, 40, 1], [1104, 288, 5, 40, 2], [1173, 288, 7, 44, 2], [1254, 288, 6, 44, 2],
  [1383, 288, 5, 60, 2], [1665, 288, 9, 70, 2], [1746, 288, 7, 60, 3], [1827, 288, 7, 70, 3], [1896, 288, 9, 80, 3], [2388, 288, 6, 40, 4], [2469, 288, 10, 80, 4],
  [2691, 288, 9, 80, 5], [2760, 288, 8, 70, 5], [2832, 288, 8, 90, 5], [2901, 288, 8, 110, 5], [2982, 288, 12, 90, 5], [3042, 288, 12, 110, 5], [3111, 288, 12, 100, 5], [3152, 256, 16, 130, 5]
];
/** Where there is something he looks for, no glow-worm sits (left, top, right, bottom): enemies as far as their glow reaches, coins, ledges, benches, a board. */
const KEEP_OFF: readonly (readonly [number, number, number, number])[] = [
  [350, 262, 466, 288], [606, 262, 754, 288], [584, 236, 664, 262], [788, 230, 884, 262], [847, 192, 962, 247], [972, 232, 1024, 274], [1140, 244, 1248, 282], [1694, 262, 1778, 288], [1760, 206, 1832, 258],
  [2364, 252, 2380, 288], [2394, 232, 2430, 270], [2648, 262, 2688, 288], [2702, 262, 2850, 288], [2782, 204, 2930, 272], [2908, 232, 2964, 288], [3000, 250, 3078, 288], [3088, 266, 3172, 288]
];
const free = (x: number, y: number) =>
  // (A trunk's own blue mark is a tile and a half over its foot; a flag's at the same height.)
  !KEEP_OFF.some(([x0, y0, x1, y1]) => x > x0 && x < x1 && y > y0 && y < y1) && !FLAG_X.some((f) => Math.abs(x - f - 2) < 16 && y > 250 && y < 282);
let sitting: { x: number; y: number; i: number; j: number }[] | null = null;
const seat = () =>
  WORMS.flatMap(([x, foot, n, up, i]) =>
    Array.from({ length: n }, (_, j) => {
      for (let q = 0; q < 9; q++) {
        const h = 9 + Math.round(rnd(x + 3, j + q * 31) ** 1.4 * up);
        const wx = x + Math.round((rnd(x, j + q * 31) - 0.5) * (h < 18 ? 34 : 18));
        if (free(wx, foot - h) && !(Math.abs(wx - x) < 15 && h > 10 && h < 40)) return { x: wx, y: foot - h, i, j };
      }
      return null;
    }).filter((w) => w !== null)
  );
function worms(t: number) {
  for (const { x, y, i, j } of (sitting ??= seat())) {
    if (x + 6 < view.camX || x - 6 > view.camX + view.w) continue;
    const k = own(i, x, y, i === 5 ? j * 0.7 : j * 7);
    if (k <= 0) continue;
    const breath = view.reduced ? 1 : 0.65 + 0.35 * Math.sin(t / 50 + j * 2.4 + x);
    mist(x, y, 6, k * breath, "worm");
    faint(k * (0.5 + 0.5 * breath), () => R(x, y, 1, 1, "#e6ffc4"));
  }
}

/** Fireflies over the bog from the third flag, and among the trunks by the clearing from the last: each its own slow way, a glow of a second and a rest. */
const FLIES: readonly (readonly [x: number, y: number, flag: number])[] = [
  ...Array.from({ length: 16 }, (_, i) => [1400 + i * 15, 232 - ((i * 37) % 70), 2] as const),
  ...Array.from({ length: 9 }, (_, i) => [2960 + i * 26, 206 - ((i * 53) % 90), 5] as const)
];
function flies(ground: number, t: number) {
  FLIES.forEach(([x0, y0, i], j) => {
    if (x0 + 60 < view.camX || x0 - 60 > view.camX + view.w) return;
    const k = own(i, x0, y0, i === 5 ? 0 : (j % 8) * 8);
    if (k <= 0) return;
    const x = Math.round(x0 + (view.reduced ? 0 : Math.sin(t / 83 + j * 2.1) * 20 + Math.sin(t / 37 + j) * 4));
    const y = Math.round(y0 + (view.reduced ? 0 : Math.sin(t / 61 + j * 1.3) * 11));
    const on = view.reduced ? 1 : smooth(1.5 * Math.sin(t / 27 + j * 2.6) + 0.55);
    if (on <= 0.03) return;
    mist(x, y, 8, k * on, "worm");
    faint(k * on, () => R(x, y, 1, 1, "#f4ffc0"));
    if (i === 2 && x > 1426 && x < 1630) faint(k * on * 0.5, () => R(x - 1, ground + 4 + Math.round((ground - y) * 0.14), 3, 1, "#d8f08a"));
  });
}

/** The stars in the marsh's still water, and the moon's own way across it. */
function inTheWater(ground: number, t: number) {
  const k = own(2, 1424, ground);
  if (k <= 0 || view.camX > 1632 || view.camX + view.w < 1424) return;
  for (let j = 0; j < 46; j++) {
    const x = 1427 + Math.floor(rnd(j, 71) * 202);
    const y = ground + 6 + Math.floor(rnd(j, 72) * 23);
    const tw = view.reduced ? 1 : 0.6 + 0.4 * Math.sin(t / 45 + j * 1.9);
    faint(k * tw * (j % 4 ? 0.5 : 0.95), () => R(x, y, 1, 1, "#e6f2ff"));
  }
}

/** The owl high in its spruce: its eyes, that shut slowly, and its shape against the bark. */
function owls(t: number) {
  for (const [x, y, i, after] of [[2478, 206, 4, 40], [3150, 128, 5, 0]] as const) {
    const k = own(i, x, y, after);
    if (k <= 0 || x + 10 < view.camX || x - 10 > view.camX + view.w) continue;
    const c = view.reduced ? 0 : (t + x) % 270;
    const open = c < 240 ? 2 : c < 246 || c > 260 ? 1 : 0;
    faint(k, () => {
      stampRows(OWL, x - 6, y - 5, { b: "#3a3946", B: "#5c5866", l: "#8a8590", d: "#26252f" });
      for (const dx of [-4, 1]) {
        if (open === 2) R(x + dx, y - 2, 3, 3, "#f3e08a"), R(x + dx + 1, y - 1, 1, 1, "#20180c");
        else if (open) R(x + dx, y - 1, 3, 1, "#cdbb68");
      }
    });
  }
}
const OWL = [".b........b.", ".bb.bbbb.bb.", ".bBBBBBBBBb.", "bBllBBBBllBb", "bBllBBBBllBb", "bBBBBddBBBBb", "bBlBBddBBlBb", "bbBlBBBBlBbb", "bbBBlBBlBBbb", ".bbBBllBBbb.", ".bbbBBBBbbb.", "..bbbbbbbb..", "...dd..dd..."];
function stampRows(rows: readonly string[], x: number, y: number, ink: Record<string, string>) {
  rows.forEach((r, v) => {
    for (let u = 0; u < r.length; ) {
      let n = 1;
      while (r[u + n] === r[u]) n++;
      if (r[u] !== ".") R(x + u, y + v, n, 1, ink[r[u]]);
      u += n;
    }
  });
}

/** Over the wood's dark: his night-lights, and then the dark's own, before what moves glows in it. `a`: how much of the night is left; `sky`: it is the night his forest has, with stars over the marsh for it to give back. */
export function hisNight(def: LevelDef, v: View, ground: number, a: number, sky: boolean) {
  hurry(v);
  nightWorn(def, v.t);
  if (a <= 0 || !DRESSED.on) return;
  // The sky's sheets, a strip a frame, ahead of the flags that let them be seen (here, once the sky is drawn: what draws it only draws).
  if (sky) void (soon(SKY.night()) || soon(SKY.stars()) || (v.him.x > FLAG_X[2] && soon(SKY.shining())));
  faint(a, () => {
    if (sky) inTheWater(ground, still.t);
    worms(still.t);
    owls(still.t);
    flies(ground, still.t);
  });
}
