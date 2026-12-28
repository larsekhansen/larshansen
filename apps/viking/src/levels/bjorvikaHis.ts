import { R, ctx, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { DRESSED, since, wornIn } from "../alive/dressed";
import { RISE } from "../alive/midground";
import { lay, sheet, stepsOf, wave } from "../alive/falling";
import type { Frame } from "../alive/frames";
import type { LevelDef } from "./types";

// What Loki has done to Bjørvika (order 142, ADR 0121): a great statue is being raised in Oslo's harbour. It is the Statue of Liberty, it is him, and it
// has come in parts, as the real one did. The site has room for none of them, and at each flag the ring shows what the part was standing in the way of:
// something the site was missing, of the same shape. Far out on the fjord, before the sun, the statue that is up already loses the same piece.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Worn = ReturnType<NonNullable<LevelDef["art"]["dressed"]>>[number];
type Pix = ReturnType<His["pix"]>;
export type XY = readonly [number, number];
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
type Paint = string | ((x: number, y: number) => string | null);

/** Copper that has stood in the rain, from its dark to its light; and the evening's rim on it. */
const PATINA = ["#10424e", "#1b6e6c", "#2f9c86", "#6accaa", "#c2f4cc"] as const;
const SUNLIT = "#ffd9ae";

// --- Large shapes, an art pixel at a time -----------------------------------------------------------------------------------------------------------

/** A shape filled, its colour one or asked for pixel by pixel: a row at a time, between where its edges cross the row's middle. */
function shape(p: Pix, q: readonly XY[], c: Paint) {
  let [y0, y1] = [p.h, 0];
  for (const [, y] of q) (y0 = Math.min(y0, y)), (y1 = Math.max(y1, y));
  const xs: number[] = [];
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(p.h, Math.ceil(y1)); y++) {
    const m = y + 0.5;
    xs.length = 0;
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
      const [a, b] = q[i];
      const [u, v] = q[j];
      if (b > m !== v > m) xs.push(((u - a) * (m - b)) / (v - b) + a);
    }
    xs.sort((a, b) => a - b);
    for (let n = 0; n + 1 < xs.length; n += 2)
      for (let x = Math.max(0, Math.ceil(xs[n] - 0.5)); x < Math.min(p.w, Math.ceil(xs[n + 1] - 0.5)); x++) {
        const k = typeof c === "string" ? c : c(x, y);
        if (k) p.c[y * p.w + x] = k;
      }
  }
}
/** A line `w` px thick. */
function line(p: Pix, a: XY, b: XY, w: number, c: string) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))));
  for (let i = 0; i <= n; i++) {
    const [x, y] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n];
    for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) {
      const [X, Y] = [Math.round(x - (w - 1) / 2) + k, Math.round(y - (w - 1) / 2) + j];
      if (X >= 0 && X < p.w && Y >= 0 && Y < p.h) p.c[Y * p.w + X] = c;
    }
  }
}
const egg = (cx: number, cy: number, rx: number, ry: number, n = 28): XY[] => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * rx, cy + Math.sin((i / n) * Math.PI * 2) * ry] as const);

// --- The parts: each drawn twice, as his and as what it is, in one and the same outline ----------------------------------------------------------------

interface Easel {
  p: Pix;
  k: number;
  poly(q: readonly XY[], c: Paint): void;
  bar(a: XY, b: XY, w: number, c: string): void;
  disc(u: number, v: number, r: number, c: Paint, ry?: number): void;
}
type Box = readonly [left: number, bottom: number, right: number, top: number];
interface Picture {
  frame(): Frame;
  at(x: number, y: number): void;
}
/** On its side a phone has half as much air over the lane: everything two thirds as large. */
const size = () => (upright() ? 1 : 0.66);
const upright = () => view.h > view.w;
const tones = (list: readonly string[], s: number) => list[Math.max(0, Math.min(list.length - 1, Math.floor(s * list.length)))];

const PINK = [E.plumDark, E.magenta, E.hotPink, "#ff7cc4", "#ffc2e2"] as const;
const LORRY = ["#26384f", "#35577c", "#4f7fa6", "#86b2c8", "#d6e6e2"] as const;
const GREEN = ["#1f4038", "#2f6650", "#4a8f68", "#7cba84", "#c8e2b0"] as const;
/** The netting moves in the wind for as long as it is looked at: its three greens are near one another. */
const NET = ["#3f8262", "#4a8f68", "#579b70"] as const;
const STEEL = ["#2c2a3c", "#4a4a5c", "#757a88", "#a7adb2", "#e2ded2"] as const;
const WOOD = ["#4a3034", "#74504a", "#a1765a", "#c99c72", "#ecd0a0"] as const;
const GOLD = ["#6a4030", "#a56c34", "#d9a04a", "#f2cd84", "#fff0c8"] as const;
const GLASS = ["#3c3a6a", "#7a5a80", "#c27c80", "#f0ac84", "#ffd9a2"] as const;

export function parts(his: His) {
  const { once, stamp, wig } = his;
  const picture = (name: string, [l, b, r, t]: Box, draw: (e: Easel) => void, rim: string | null = E.line, scale = 1, turned = false): Picture => {
    const frame = () => {
      const k = size() * scale;
      return once(`harbour ${name} ${k}`, () => {
        const p = his.pix(Math.ceil((r - l) * k) + 2, Math.ceil((t - b) * k) + 2);
        const at = ([u, v]: XY): XY => [(u - l) * k + 1, (t - v) * k + 1];
        const back = (c: Paint): Paint => (typeof c === "string" ? c : (x, y) => c((x - 0.5) / k + l, t - (y - 0.5) / k));
        draw({
          p, k,
          poly: (q, c) => shape(p, q.map(at), back(c)),
          bar: (a, z, w, c) => line(p, at(a), at(z), Math.max(1, Math.round(w * k)), c),
          disc: (u, v, rad, c, ry = rad) => shape(p, egg(...at([u, v]), rad * k, ry * k), back(c))
        });
        return turned ? his.flipped(p) : p;
      }, rim);
    };
    return { frame, at: (x, y) => { const k = size() * scale; stamp(frame(), Math.round(x + (turned ? -r : l) * k) - 1, Math.round(y - t * k) - 1); } };
  };
  const rect = (l: number, b: number, r: number, t: number): XY[] => [[l, b], [r, b], [r, t], [l, t]];

  // 1. A platform boot; a tipper with its body up.
  const lean = (v: number) => (v - 24) * 0.27;
  const boot = picture("boot", [-56, 0, 64, 130], (e) => {
    const across = (u: number, v: number) => (u + 48 - lean(v)) / 42;
    // The upper: a shaft, a foot, a toe.
    e.poly([[-10, 24], [58, 22], [61, 32], [54, 44], [36, 50], [14, 56], [6, 66], [-20, 70]], (u, v) => tones(PINK, 0.42 + (v - 30) * 0.012 + (u > 48 ? 0.16 : 0) - (v < 27 ? 0.2 : 0)));
    e.poly([[-48, 24], [-6, 24], [21, 122], [-22, 126]], (u, v) => {
      const t = across(u, v);
      return tones(PINK, t < 0.14 ? 0.05 : t < 0.42 ? 0.3 : t < 0.7 ? 0.5 : t < 0.84 ? 0.92 : 0.6);
    });
    // The top of it, turned down: his lining.
    e.poly([[-25, 116], [18, 112], [22, 125], [-22, 130]], (u, v) => (his.leopard(Math.floor(u), Math.floor(v)) ? E.line : across(u, v) > 0.7 ? "#ffd98a" : E.amber));
    // Three buckles, and the zip down his side with its ring.
    for (const v of [48, 70, 92]) {
      const x = -48 + lean(v);
      e.poly([[x, v], [x + 42, v - 2], [x + 43, v + 5], [x + 1, v + 7]], (u) => (u > x + 34 ? E.white : E.whiteShade));
      e.poly(rect(x + 25, v - 2, x + 34, v + 7), E.amber);
      e.poly(rect(x + 28, v + 1, x + 31, v + 4), E.plumDark);
    }
    for (let v = 26; v < 114; v += 3) { const x = -48 + lean(v) + 13; e.bar([x, v], [x + 2, v + 1], 1, v % 2 ? E.white : E.plumDark); }
    // A star on the ankle, and the sole he stands so tall on.
    e.poly(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + Math.PI / 2; const r = i % 2 ? 3.4 : 8.5; return [20 + Math.cos(a) * r, 40 + Math.sin(a) * r] as const; }), E.lime);
    e.poly([[-52, 14], [62, 12], [63, 23], [-50, 27]], (u, v) => (v > 21 ? E.white : u > 52 ? E.white : E.whiteShade));
    e.poly([[-52, 0], [-25, 0], [-22, 16], [-52, 16]], (u) => (u < -44 ? "#b8a4b8" : E.whiteShade));
    e.poly([[4, 0], [56, 0], [62, 14], [-3, 16]], (u, v) => (v > 9 ? E.white : u < 14 ? "#b8a4b8" : E.whiteShade));
    for (let u = -48; u < 60; u += 8) e.bar([u, 19], [u + 3, 19], 2, E.hotPink);
  }, E.line, 0.86, true);
  const wheel = (e: Easel, u: number, r = 11.5) => {
    e.disc(u, r, r, (x, y) => (y > r * 1.5 && x > u ? "#5a566a" : "#2b2836"));
    e.disc(u, r, r * 0.52, (x) => (x > u ? "#b9b4ac" : "#8a8790"));
    e.disc(u, r, r * 0.2, "#3a3646");
  };
  const lorry = picture("lorry", [-56, 0, 64, 130], (e) => {
    // The body, up: ribs, a rim, its tail open. The ram that holds it.
    e.bar([-2, 24], [4, 74], 5, STEEL[1]);
    e.bar([-1, 24], [4, 72], 2, STEEL[3]);
    e.poly([[-48, 25], [-6, 25], [21, 122], [-22, 126]], (u, v) => {
      const t = (u + 48 - lean(v)) / 42;
      const rib = (v + 400) % 16 < 3;
      return t > 0.94 ? LORRY[4] : rib ? tones(LORRY, t > 0.5 ? 0.75 : 0.5) : tones(LORRY, t < 0.12 ? 0.05 : t < 0.55 ? 0.3 : 0.5);
    });
    e.poly([[-26, 119], [23, 115], [24, 122], [-24, 127]], LORRY[3]);
    e.poly([[-48, 24], [-6, 24], [-5, 30], [-46, 30]], LORRY[1]);
    // The frame, the cab, its window, a lamp.
    e.poly(rect(-50, 14, 58, 22), (_u, v) => (v > 19 ? STEEL[2] : STEEL[0]));
    e.poly([[8, 16], [60, 16], [61, 32], [55, 46], [40, 56], [10, 56]], (u, v) => (v < 26 ? tones(LORRY, u > 54 ? 0.9 : 0.5) : v < 29 ? E.white : tones(LORRY, u > 46 ? 0.75 : 0.5)));
    e.poly([[28, 34], [54, 34], [50, 45], [38, 52], [28, 52]], (u, v) => (u + v > 86 ? GLASS[4] : u + v > 76 ? GLASS[3] : GLASS[1]));
    e.poly(rect(12, 34, 24, 51), (u, v) => (u + v > 64 ? GLASS[3] : GLASS[1]));
    e.poly(rect(56, 20, 62, 25), "#fff0c8");
    for (const u of [-40, -15, 38]) wheel(e, u);
  }, E.line, 0.86, true);

  // 2. An arm with an elbow, a hand hanging from the wrist; a digger with a grab.
  const crate = (e: Easel) => {
    e.poly(rect(12, 0, 62, 44), (u, v) => ((v + 100) % 11 < 1.4 ? WOOD[0] : tones(WOOD, u > 56 ? 0.75 : 0.45)));
    for (const u of [12, 57]) e.poly(rect(u, 0, u + 5, 44), (_u, v) => (v > 42 ? WOOD[4] : WOOD[3]));
    e.poly([[30, 14], [44, 14], [44, 24], [48, 24], [37, 34], [26, 24], [30, 24]], WOOD[0]);
  };
  const joint = (e: Easel, a: XY, b: XY, wa: number, wb: number, c: (t: number) => string) => {
    const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
    const n = Math.hypot(dx, dy);
    const [nx, ny] = [dy / n, -dx / n];
    e.poly([[a[0] - nx * wa, a[1] - ny * wa], [a[0] + nx * wa, a[1] + ny * wa], [b[0] + nx * wb, b[1] + ny * wb], [b[0] - nx * wb, b[1] - ny * wb]], (u, v) => {
      const s = ((u - a[0]) * dx + (v - a[1]) * dy) / (n * n);
      const w = wa + (wb - wa) * s;
      return c((((u - a[0]) * nx + (v - a[1]) * ny) / w + 1) / 2);
    });
  };
  const copper = (t: number) => tones(PATINA, t);
  const FINGERS: readonly (readonly [XY, XY, XY])[] = [[[-45, 50], [-56, 36], [-54, 17]], [[-37, 47], [-43, 30], [-40, 10]], [[-28, 46], [-27, 28], [-26, 9]], [[-20, 49], [-12, 34], [-13, 16]]];
  const hand = picture("hand", [-62, 0, 64, 124], (e) => {
    crate(e);
    // The sleeve it came in, bunched over the crate, and the arm out of it.
    joint(e, [40, 40], [2, 110], 12, 9.5, (t) => copper(1 - t * 0.9));
    e.poly([[8, 42], [64, 42], [60, 58], [50, 74], [34, 84], [20, 76], [12, 58]], (u, v) => tones(PATINA, 0.42 + Math.sin(u * 0.42 + v * 0.16) * 0.36));
    e.disc(1, 110, 11, (u, v) => copper(0.35 + (u + v - 104) * 0.02));
    joint(e, [0, 110], [-29, 66], 10, 7, (t) => copper(0.95 - t * 0.9));
    // A bracelet, the back of the hand, four fingers let hang, and what he has had done to his nails.
    joint(e, [-25, 74], [-29, 67], 10, 10, (t) => tones(GOLD, 1 - t));
    e.poly([[-38, 70], [-20, 64], [-14, 50], [-22, 44], [-44, 46], [-46, 56]], (u, v) => copper(0.5 + (u + 30) * 0.016 + (v - 55) * 0.01));
    for (const [a, b, c] of FINGERS) {
      joint(e, a, b, 5.4, 4.8, (t) => copper(0.95 - t * 0.8));
      joint(e, b, c, 4.8, 3.6, (t) => copper(0.95 - t * 0.8));
      joint(e, [b[0] + (c[0] - b[0]) * 0.55, b[1] + (c[1] - b[1]) * 0.55], [c[0], c[1] - 5], 4.4, 2, (t) => (t > 0.55 ? E.hotPink : "#ff9ad2"));
    }
  });
  const digger = (shut: boolean) => picture(`digger ${shut}`, [-62, 0, 64, 124], (e) => {
    // The tracks, the house with its window, the counterweight.
    e.poly([[10, 6], [16, 0], [58, 0], [64, 6], [62, 14], [12, 14]], (_u, v) => (v > 11 || v < 2 ? "#5a566a" : "#2b2836"));
    for (let u = 18; u < 60; u += 9) e.disc(u, 7, 3, "#8a8790");
    e.poly([[12, 16], [62, 16], [62, 36], [56, 44], [16, 44], [12, 40]], (u, v) => tones(GREEN, v > 41 ? 0.85 : u > 56 ? 0.75 : v < 20 ? 0.2 : 0.5));
    e.poly([[15, 22], [31, 22], [31, 42], [18, 42]], (u, v) => (u + v > 60 ? GLASS[4] : GLASS[2]));
    for (let v = 24; v < 36; v += 4) e.bar([42, v], [54, v], 1, GREEN[0]);
    // The boom, the stick, their rams.
    joint(e, [40, 40], [2, 110], 9, 6.5, (t) => tones(GREEN, 0.9 - t * 0.8));
    e.bar([30, 44], [14, 78], 3, STEEL[3]);
    joint(e, [6, 116], [-29, 64], 7, 4.5, (t) => tones(GREEN, 0.9 - t * 0.8));
    e.bar([14, 104], [-6, 112], 3, STEEL[3]);
    e.disc(1, 110, 5, STEEL[1]);
    e.disc(1, 110, 2, STEEL[3]);
    // The grab: a hub and its claws.
    e.poly([[-38, 70], [-20, 64], [-14, 52], [-22, 46], [-44, 48], [-44, 58]], (u) => tones(STEEL, 0.3 + (u + 40) * 0.016));
    for (const [a, b, c] of FINGERS) {
      const tip: XY = shut ? [-30 + (c[0] + 34) * 0.28, 9] : c;
      const elbow: XY = shut ? [b[0] * 1.02, b[1] - 3] : b;
      joint(e, a, elbow, 5.4, 4.8, (t) => tones(STEEL, 0.75 - t * 0.6));
      joint(e, elbow, tip, 4.8, 2.4, (t) => tones(STEEL, 0.75 - t * 0.6));
      joint(e, [elbow[0] + (tip[0] - elbow[0]) * 0.6, elbow[1] + (tip[1] - elbow[1]) * 0.6], [tip[0], tip[1] - 3], 3.6, 1.4, () => STEEL[4]);
    }
  });

  // 3. His robe hung over the scaffold; the scaffold's own netting.
  // Hips as wide as a door, as they had them at court: it is as stepped as the scaffold under it.
  const half = (v: number) => (v > 100 ? 12 + (114 - v) * 1.5 : v > 70 ? 33 - (100 - v) * 0.3 : v > 56 ? 24 + (70 - v) * 2.6 : 61 + (56 - v) * 0.03);
  const outline: XY[] = [[-11, 114], [0, 107], [11, 114], [32, 102], [34, 88], [24, 70], [40, 65], [57, 58], [62, 48], [64, 2], [-64, 2], [-62, 48], [-57, 58], [-40, 65], [-24, 70], [-34, 88], [-32, 102]];
  const robe = picture("robe", [-66, 0, 66, 122], (e) => {
    for (const u of [-31, 0, 31]) e.bar([u, 0], [u, 120], 2, STEEL[2]);
    e.poly(outline, (u, v) => {
      const w = u / half(v);
      const fold = v > 70 ? Math.sin((u * 0.9 + v * 1.1) * 0.3) : Math.sin(w * 13 + 0.5 + Math.sin(v * 0.06) * 0.6);
      return tones(PATINA, 0.44 + fold * (v > 70 ? 0.2 : 0.34) + w * 0.12 - (v < 70 && v > 60 ? 0.1 : 0));
    });
    // One side of it thrown open: what a robe like that is lined with.
    e.poly([[8, 66], [22, 52], [36, 30], [42, 3], [2, 3], [5, 34]], (u, v) => (his.leopard(Math.floor(u / 1.5), Math.floor(v / 1.5)) ? "#7c4424" : u > 24 + (40 - v) * 0.36 ? "#ffd98a" : E.amber));
    e.poly([[5, 66], [11, 66], [6, 34], [4, 3], [-4, 3], [0, 34]], (u) => tones(PATINA, u > 3 ? 0.95 : 0.7));
    // The sash over one shoulder, a cord at the waist, two pegs.
    e.poly([[-33, 100], [-20, 106], [22, 68], [20, 68], [10, 68]], (u, v) => tones(PATINA, 0.62 + Math.sin((u + v) * 0.55) * 0.18));
    e.poly([[-23, 67], [23, 67], [24, 73], [-24, 73]], (u) => ((u + 60) % 6 < 3 ? GOLD[3] : GOLD[2]));
    e.bar([-7, 68], [-11, 38], 2, GOLD[2]);
    for (const u of [-28, 25]) e.poly(rect(u, 98, u + 5, 114), WOOD[4]);
  });
  const nets = [0, 1, 2, 3];
  const scaffold = picture("scaffold", [-66, 0, 66, 122], (e) => {
    const top = (i: number) => (i === 0 || i === 3 ? 56 : 112);
    for (const i of nets) for (let v = 28; v <= top(i); v += 28) {
      e.poly(rect(-62 + i * 31, v - 1, -31 + i * 31, v + 2), WOOD[3]);
      e.bar([-62 + i * 31, v - 28], [-31 + i * 31, v], 1, STEEL[2]);
    }
    for (const u of [-62, -31, 0, 31, 62]) e.bar([u, 0], [u, Math.abs(u) > 40 ? 62 : 120], 2, STEEL[3]);
  });
  const net = (i: number, wind: number) => picture(`net ${i} ${wind}`, [-66, 0, 66, 122], (e) => {
    const [l, r] = [-61 + i * 31, -32 + i * 31];
    const top = i === 0 || i === 3 ? 58 : 114;
    e.poly([[l, 1], [r, 1], [r, top], [l, top]], (u, v) => {
      if (Math.floor(v + 200) % 3 === 0) return null;
      const s = Math.sin((u - l) * 0.24 + wind * 2.1 + v * 0.03);
      return tones(NET, 0.5 + s * 0.4);
    });
    e.bar([l, top], [r, top], 1, GREEN[4]);
  }, null);

  // 4. A tablet with a mirror in it and lamps round it; a pane of glass on its way up.
  const glass = (e: Easel, sun: number) => {
    e.poly([[-25, 6], [25, 6], [28, 90], [-28, 90]], (u, v) => {
      const r = Math.hypot(u - sun, v - 52);
      if (r < 9) return "#fff2d0";
      if (r < 13) return "#ffe2b0";
      return tones(["#46406e", "#7a5480", "#b86a80", "#e09080", "#f4b48c", "#e8b896"], 1 - (v - 6) / 86 + (r < 24 ? 0.12 : 0));
    });
    e.bar([-18, 70], [-2, 86], 2, "#ffeccc");
    e.bar([-20, 60], [2, 82], 1, "#ffeccc");
  };
  const tablet = picture("tablet", [-38, -2, 38, 102], (e) => {
    e.poly([[-33, 0], [33, 0], [37, 98], [-37, 98]], (u, v) => tones(PATINA, 0.45 + u * 0.008 + (v > 94 ? 0.3 : 0)));
    e.poly([[-29, 4], [29, 4], [32, 93], [-32, 93]], GOLD[2]);
    glass(e, 60);
    // Lamps all the way round it, as in a dressing room; a kiss for himself in a corner.
    for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const v = 9 + i * 16; e.disc(s * (29 + v * 0.04), v, 3.4, "#fff6dc"); }
    for (const u of [-18, -6, 6, 18]) for (const v of [4, 94]) e.disc(u, v, 3.2, "#fff6dc");
    e.poly([[2, 24], [7, 28], [10, 26], [13, 28], [18, 24], [10, 18]], E.hotPink);
    e.bar([4, 23], [16, 23], 1, E.magenta);
  });
  const pane = (turn: number, sun: number) => picture(`pane ${turn} ${sun}`, [-38, -2, 38, 102], (e) => {
    glass({ ...e, poly: (q, c) => e.poly(q.map(([u, v]) => [u * turn, v] as const), typeof c === "string" ? c : (u, v) => c(u / turn, v)), bar: (a, b, w, c) => e.bar([a[0] * turn, a[1]], [b[0] * turn, b[1]], w, c) }, sun);
    e.poly([[25 * turn, 6], [28 * turn, 90], [28 * turn - 2, 90], [25 * turn - 2, 6]], "#fff0d0");
  }, "#5a5578");

  // 5. A pair of round shades set down on the roof; two drums of cable.
  const LENS = [-33, 33] as const;
  const shades = (flat: number) => picture(`shades ${flat}`, [-68, 0, 68, 62], (e) => {
    const sq = (v: number) => v * flat;
    for (const [i, u] of LENS.entries()) {
      e.disc(u, sq(29), 29, (x, y) => tones(PINK, x > u + 12 || y > sq(46) ? 0.9 : 0.5), sq(29) || 1);
      e.disc(u, sq(29), 22, (x, y) => { const s = x - u + y / flat; return s > 34 && s < 40 ? "#d9a0b8" : s > 42 && s < 45 ? "#d9a0b8" : i ? "#2c2546" : "#251f3d"; }, sq(22) || 1);
      for (const [dx, dy] of [[-25, 20], [25, 20]]) e.disc(u + dx, sq(29 + dy), 4, E.lime, Math.max(1, sq(4)));
    }
    e.poly([[-8, sq(34)], [8, sq(34)], [7, sq(42)], [-7, sq(42)]], PINK[3]);
  });
  const drum = (turnBy: number) => picture(`drum ${turnBy}`, [-31, 0, 31, 60], (e) => {
    const a = (turnBy * Math.PI) / 12;
    e.disc(0, 29, 29, (u, v) => {
      const s = (u * Math.cos(a) + (v - 29) * Math.sin(a) + 100) % 11;
      const r = Math.hypot(u, v - 29);
      return r > 26.4 ? (u > 6 ? WOOD[4] : WOOD[2]) : s < 1.2 ? WOOD[0] : tones(WOOD, 0.62 + u * 0.006);
    });
    e.disc(0, 29, 12, (u) => (u > 3 ? WOOD[2] : WOOD[1]));
    e.disc(0, 29, 6, "#2c2433");
    for (let i = 0; i < 6; i++) { const b = a + (i * Math.PI) / 3; e.disc(Math.cos(b) * 18, 29 + Math.sin(b) * 18, 2.2, STEEL[3]); }
  });

  // 6. A crown with seven points; seven lengths of steel, tied.
  const POINTS = Array.from({ length: 7 }, (_, i) => 18 + i * 24);
  const diadem = picture("diadem", [-44, 0, 44, 30], (e) => {
    e.poly([[-40, 28], [-34, 8], [-20, 1], [20, 1], [34, 8], [40, 28], [30, 22], [16, 17], [-16, 17], [-30, 22]], (u, v) => tones(PATINA, 0.5 + u * 0.007 + (v > 14 ? 0.14 : 0)));
    for (let u = -26; u <= 26; u += 7.4) e.disc(u, 9 + Math.abs(u) * 0.16, 2.3, "#ffe9b8");
  });
  const cradle = picture("cradle", [-44, 0, 44, 30], (e) => {
    e.poly([[-40, 28], [-34, 8], [-20, 1], [20, 1], [34, 8], [40, 28], [34, 26], [28, 13], [16, 7], [-16, 7], [-28, 13], [-34, 26]], (u) => tones(STEEL, 0.5 + u * 0.007));
  });
  const point = (deg: number) => picture(`point ${deg}`, [-60, -60, 60, 60], (e) => {
    const a = (deg * Math.PI) / 180;
    joint(e, [-Math.cos(a) * 36, -Math.sin(a) * 36], [Math.cos(a) * 44, Math.sin(a) * 44], 5, 0.6, (t) => tones(PATINA, 0.95 - t * 0.6));
  });
  const rod = (deg: number) => picture(`rod ${deg}`, [-60, -60, 60, 60], (e) => {
    const a = (deg * Math.PI) / 180;
    e.bar([-Math.cos(a) * 58, -Math.sin(a) * 58], [Math.cos(a) * 58, Math.sin(a) * 58], 4, "#9c5a3c");
    e.bar([-Math.cos(a) * 58, -Math.sin(a) * 58 + 1], [Math.cos(a) * 58, Math.sin(a) * 58 + 1], 1, "#bd7a50");
  }, "#6e3f34");

  // 7. His hair, dressed as two hives; a garden on a roof, with two hives.
  const coils = (e: Easel, u: number, base: number, ink: readonly string[]) => {
    for (let i = 0; i < 6; i++) { const w = [17, 18, 16.5, 14, 10.5, 6][i]; e.disc(u, base + 4 + i * 7, w, (x, y) => tones(ink, 0.5 + ((x - u) / w) * 0.34 + (y - base - 4 - i * 7) * 0.05), 5); }
  };
  const HIVES = [-29, 27] as const;
  const bases = new Map<number, Pix>();
  /** The half star of locks all its pictures are pressed from: long to make, so it is made in a frame of its own. */
  const locks = (k = size()): Pix => {
    let p = bases.get(k);
    if (p) return p;
    p = his.pix(Math.ceil(140 * k) + 2, Math.ceil(100 * k) + 2);
    wig(p, 71 * k, p.h - 16 * k, { up: 40 * k, side: 56 * k, down: 20 * k, big: 1.9 * k, locks: 25, teased: true });
    bases.set(k, p);
    return p;
  };
  const hair = (tall: number) => picture(`hair ${tall}`, [-70, 0, 70, 100], (e) => {
    const { k } = e;
    if (tall === 1) for (const u of HIVES) coils(e, u, 46, PINK);
    // A half star of locks, sat on the roof: a wig on its stand, the lace of it round where a brow would be.
    const p = locks(k);
    for (let y = 0; y < p.h; y++) for (let x = 0; x < p.w; x++) {
      const from = Math.round(p.h - 1 - (p.h - 1 - y) / tall);
      const c = from >= 0 ? p.c[from * p.w + x] : null;
      if (c) e.p.c[y * p.w + x] = c;
    }
    if (tall < 1) return;
    e.poly([[-17, 0], [-19, 14], [-13, 25], [0, 29], [13, 25], [19, 14], [17, 0]], E.lime);
    e.poly([[-14, 0], [-16, 13], [-11, 22], [0, 26], [11, 22], [16, 13], [14, 0]], (u, v) => (v > 17 ? "#5a3050" : u > 4 ? "#e6cbb8" : "#c9a79c"));
    for (const u of HIVES) e.poly([[u - 10, 43], [u - 1, 47], [u + 1, 47], [u + 10, 43], [u + 10, 53], [u + 1, 49], [u - 1, 49], [u - 10, 53]], (x) => (Math.abs(x - u) < 2 ? E.poison : E.lime));
  });
  const garden = picture("garden", [-70, 0, 70, 60], (e) => {
    for (const u of HIVES) { e.poly(rect(u - 15, 6, u + 15, 11), WOOD[2]); coils(e, u, 11, GOLD); e.disc(u, 18, 3, "#3a2a30"); }
    e.poly([[-66, 0], [66, 0], [66, 7], [-66, 7]], GREEN[1]);
    for (let u = -66; u < 67; u += 1) { const h = 7 + Math.abs(Math.sin(u * 12.9898) * 43758.5453 % 1) * 6; e.bar([u, 4], [u, h], 1, tones(GREEN, 0.35 + (Math.abs(Math.sin(u * 78.233) * 12543.17) % 1) * 0.5)); }
    for (const [u, c] of [[-58, "#f0a0c8"], [-48, "#fff2d0"], [-8, "#b89ae0"], [2, "#fff2d0"], [50, "#f0a0c8"], [58, "#b89ae0"]] as const) { e.bar([u, 4], [u, 13], 1, GREEN[2]); e.disc(u, 14, 2.4, c); }
  });
  const beehives = picture("hives", [-70, 0, 70, 60], (e) => { for (const u of HIVES) coils(e, u, 0, PINK); });

  // 8. An arm that holds up a hair dryer; a mast with a floodlight.
  const TRUNK = 0;
  /** What it stands on, out of the picture below: a length that is laid on again and again. */
  const LENGTH = 126;
  const arm = picture("arm", [-44, TRUNK, 44, 150], (e) => {
    e.poly([[-13, TRUNK], [13, TRUNK], [12, 40], [9, 62], [-9, 62], [-12, 40]], (u, v) => ((v + 400) % 34 < 1.2 ? PATINA[0] : tones(PATINA, 0.5 + u * 0.034)));
    // The sleeve slid down it.
    e.poly([[-22, -2], [24, -2], [22, 8], [15, 24], [-14, 28], [-20, 10]], (u) => tones(PATINA, 0.46 + Math.sin(u * 0.6) * 0.36));
    joint(e, [0, 46], [0, 54], 13, 13, (t) => tones(GOLD, 1 - t));
    // A fist round a handle, painted nails; the gallery where a torch has one; what it is instead of a flame.
    e.poly([[-13, 60], [13, 60], [14, 82], [-13, 84]], (u) => tones(PATINA, 0.52 + u * 0.03));
    for (let i = 0; i < 4; i++) { e.poly(rect(-15, 61 + i * 6, 8, 66 + i * 6), (u) => tones(PATINA, 0.5 + (u + 6) * 0.03)); e.poly(rect(-16, 62 + i * 6, -9, 65 + i * 6), E.hotPink); }
    e.poly([[-7, 84], [8, 84], [9, 112], [-8, 112]], (u) => tones(PINK, 0.3 + u * 0.04));
    e.poly([[-24, 94], [24, 94], [18, 88], [-18, 88]], PATINA[2]);
    for (let u = -24; u <= 24; u += 6) e.bar([u, 94], [u, 104], 1, PATINA[3]);
    e.bar([-24, 104], [24, 104], 1, PATINA[4]);
    e.poly([[-38, 108], [14, 110], [24, 116], [30, 126], [26, 138], [14, 146], [-4, 144], [-16, 136], [-38, 138]], (_u, v) => tones(PINK, 0.2 + (v - 108) * 0.02));
    e.disc(14, 128, 11, (u, v) => (Math.floor(Math.hypot(u - 14, v - 128)) % 4 < 2 ? PINK[1] : PINK[3]));
    e.poly([[-43, 104], [-36, 106], [-36, 140], [-43, 142]], (_u, v) => (v > 124 ? E.white : E.whiteShade));
  });
  const sleeve = picture("sleeve", [-26, 0, 26, LENGTH], (e) => e.poly(rect(-22, -4, 24, LENGTH + 4), (u) => tones(PATINA, 0.46 + Math.sin(u * 0.6) * 0.36)));
  const lattice = picture("lattice", [-26, 0, 26, LENGTH], (e) => {
    for (const u of [-11, 9]) e.poly(rect(u, -4, u + 3, LENGTH + 4), u > 0 ? STEEL[4] : STEEL[2]);
    for (let v = 0; v < LENGTH; v += 21) { e.bar([-10, v], [10, v + 21], 2, STEEL[2]); e.bar([-10, v], [10, v], 2, STEEL[3]); }
  });
  const mast = (lit: boolean) => picture(`mast ${lit}`, [-44, TRUNK, 44, 150], (e) => {
    for (const u of [-11, 9]) e.poly(rect(u, TRUNK, u + 3, 92), u > 0 ? STEEL[4] : STEEL[2]);
    for (let v = TRUNK; v < 86; v += 20) { e.bar([-10, v], [10, v + 20], 2, STEEL[2]); e.bar([-10, v], [10, v], 2, STEEL[3]); }
    e.poly([[-24, 92], [24, 92], [18, 88], [-18, 88]], STEEL[2]);
    for (let u = -24; u <= 24; u += 8) e.bar([u, 94], [u, 104], 1, STEEL[3]);
    e.bar([-24, 104], [24, 104], 1, STEEL[4]);
    e.poly(rect(-4, 92, 5, 112), STEEL[1]);
    e.poly([[-38, 108], [14, 110], [24, 116], [30, 126], [26, 138], [14, 146], [-4, 144], [-16, 140], [-38, 140]], (u, v) => (Math.floor(u + 100) % 9 < 2 && u > -14 ? STEEL[0] : tones(STEEL, 0.2 + (v - 108) * 0.018)));
    e.poly([[-43, 104], [-35, 106], [-35, 140], [-43, 142]], lit ? "#fff6d8" : "#8a8694");
  });

  // 9. His head, on a hook.
  const head = picture("head", [-46, 0, 46, 122], (e) => {
    // The iron in his neck, a noble neck, a jaw, a brow, a dome with the evening on it.
    e.poly([[-17, 6], [18, 6], [16, 34], [-15, 34]], (u) => tones(PATINA, 0.36 + u * 0.02));
    for (let u = -14; u < 18; u += 6) e.bar([u, 0], [u, 8], 1, STEEL[1]);
    e.poly([[-30, 78], [-31, 52], [-24, 30], [-10, 18], [8, 18], [22, 28], [31, 50], [32, 78], [30, 92], [20, 105], [4, 111], [-12, 109], [-25, 98]], (u, v) => tones(PATINA, 0.45 + u * 0.011 + (v > 88 ? 0.1 : 0) - (v < 28 ? 0.14 : 0)));
    e.poly([[4, 108], [18, 102], [26, 92], [18, 96], [6, 102]], "#fff0cc");
    // Ears, one with a ring in it.
    e.disc(-31, 60, 4, PATINA[1], 8);
    e.disc(33, 60, 4, PATINA[4], 8);
    e.disc(35, 46, 5.5, GOLD[3]);
    e.disc(35, 46, 3, PATINA[1]);
    // Eyes shut, painted; a straight nose; a mouth as it is on a coin, but red. Not modest.
    for (const s of [-1, 1]) {
      e.poly([[s * 7, 62], [s * 24, 63], [s * 23, 71], [s * 14, 74], [s * 7, 69]], "#b06ad0");
      e.poly([[s * 6, 61], [s * 25, 62], [s * 27, 66], [s * 24, 64.5], [s * 6, 63.5]], E.line);
      for (const d of [12, 18, 24]) e.bar([s * d, 61], [s * (d + 1.5), 57], 1, E.line);
      e.poly([[s * 5, 76], [s * 24, 80], [s * 27, 77], [s * 16, 83], [s * 5, 80]], PATINA[0]);
    }
    e.poly([[-3, 78], [4, 78], [6, 48], [8, 44], [-6, 44], [-4, 50]], (u) => (u > 1 ? PATINA[4] : u < -2 ? PATINA[1] : PATINA[3]));
    e.poly([[-10, 34], [-4, 38], [1, 36], [6, 38], [12, 34], [1, 28]], E.hotPink);
    e.bar([-10, 34], [12, 34], 1, E.plumDark);
    e.disc(17, 40, 1.6, E.line);
  });
  const WREATH_RIM = "#27483a";
  const LEAVES = ["#33663f", "#437a48", "#578f50", "#74a85c"] as const;
  const wreath = picture("wreath", [-40, -40, 40, 40], (e) => leaves(e, 1), WREATH_RIM);
  const wreath3 = picture("wreath on his brow", [-40, -40, 40, 40], (e) => leaves(e, 0.32), WREATH_RIM);
  function leaves(e: Easel, flat: number) {
    for (let i = 0; i < 46; i++) {
      const a = (i / 46) * Math.PI * 2;
      const r = i % 2 ? 30 : 25;
      const [u, v] = [Math.cos(a) * r * (flat < 1 ? 1.12 : 1), Math.sin(a) * r * flat];
      if (flat < 1 && Math.sin(a) > 0.2) continue;
      const b = a + (i % 2 ? 0.9 : 2.1);
      joint(e, [u - Math.cos(b) * 5, v - Math.sin(b) * 5], [u + Math.cos(b) * 7, v + Math.sin(b) * 7], 3.6, 0.6, (t) => tones(LEAVES, 0.35 + (u + v) * 0.006 + t * 0.3));
    }
    for (const a of [0.6, 2.2, 3.7, 5.2]) if (flat === 1) e.disc(Math.cos(a) * 28, Math.sin(a) * 28, 2.2, "#fff0d8");
  }
  // Himself, who sat for it: a sheet off a bed, a crown of foil, the dryer up, a hand mirror for a tablet. A rig: an arm, a head, a face.
  const SITS = {
    up: { elbow: [-15, 56], hand: [-14, 73], turn: 0, chin: 1, mouth: "shut" },
    tired: { elbow: [-18, 51], hand: [-20, 65], turn: 0, chin: 0, mouth: "wry" },
    low: { elbow: [-20, 43], hand: [-30, 50], turn: 0, chin: -1, mouth: "oh" },
    down: { elbow: [-17, 33], hand: [-19, 20], turn: 0, chin: -2, mouth: "oh" },
    left: { elbow: [-17, 33], hand: [-19, 20], turn: -1, chin: 0, mouth: "wry", over: true },
    right: { elbow: [-17, 33], hand: [-19, 20], turn: 1, chin: 0, mouth: "wry", over: true },
    again: { elbow: [-13, 58], hand: [-12, 77], turn: 0, chin: 2, mouth: "grin" },
    sees: { elbow: [-19, 38], hand: [-27, 30], turn: -1, chin: -1, mouth: "oh", over: true, wild: true }
  } as const satisfies Record<string, { elbow: XY; hand: XY; turn: number; chin: number; mouth: "shut" | "wry" | "oh" | "grin"; over?: boolean; wild?: boolean }>;
  type Sits = keyof typeof SITS;
  const sitter = (how: Sits) => picture(`himself ${how}`, [-46, -2, 34, 100], (e) => {
    const o: { elbow: XY; hand: XY; turn: number; chin: number; mouth: string; over?: boolean; wild?: boolean } = SITS[how];
    const { k } = e;
    const hx = o.turn * 2;
    const hy = 55 + o.chin;
    wig(e.p, (hx + 46) * k + 1, (100 - hy) * k + 1, { up: (o.wild ? 18 : 13) * k, side: (o.wild ? 18 : 16) * k, down: 17 * k, big: 0.9 * k, lean: -o.turn * 3 * k });
    // The foil: seven points, each folded once.
    for (let i = 0; i < 7; i++) {
      const g = ((16 + i * 24.6) * Math.PI) / 180;
      const [c, d] = [Math.cos(g), Math.sin(g)];
      const at = (r: number, w: number): XY => [hx + c * r - d * w, hy + 5 + d * r * 0.96 + c * w];
      e.poly([at(7, 2.4), at(23, 0.4), at(7, -2.4)], (u, v) => ((u - hx) * d - (v - hy - 5) * c > 0 ? "#f4f8ff" : "#a3a8b4"));
    }
    // Boots, the sheet over one shoulder, its hem, a peg that holds it.
    for (const u of [-7, 6]) { e.poly([[u - 4, 3], [u + 4, 3], [u + 4, 10], [u - 3, 10]], E.hotPink); e.poly(rect(u - 5, 0, u + 6, 4), E.white); }
    e.poly([[3, 41], [12, 40], [14, 30], [9, 27]], (u, v) => (his.leopard(Math.floor(u), Math.floor(v)) ? E.line : E.amber));
    e.poly([[-11, 44], [2, 46], [12, 40], [10, 28], [16, 6], [-15, 6], [-10, 27]], (u, v) => {
      if (v < 8.4) return E.hotPink;
      const fold = v > 27 ? Math.sin((u + v) * 0.75) : Math.sin(u * (0.95 - (27 - v) * 0.012) + 0.6);
      return fold > 0.45 ? "#fffaf0" : fold > -0.45 ? "#e8dce6" : "#bfaac6";
    });
    e.poly(rect(-9, 41, -6, 48), WOOD[4]);
    // The mirror, held in to him, and the hand that holds it.
    e.poly([[9, 12], [21, 16], [18, 38], [7, 34]], E.amber);
    e.poly([[11, 15], [19, 18], [16.4, 35], [9.4, 32]], (u, v) => ((u + v) % 13 < 2.4 ? "#fffaf0" : v > 26 ? "#c0a8d0" : "#e0a898"));
    e.disc(9, 21, 2.6, E.pale);
    // His neck, his face: a chin, a mouth, the shades.
    e.poly(rect(hx * 0.5 - 2.5, 43, hx * 0.5 + 3, 50), E.pink);
    e.poly([[hx - 6.6, hy + 5], [hx + 6.6, hy + 5], [hx + 6.6, hy - 2], [hx + 3.4, hy - 8], [hx - 3.4, hy - 8], [hx - 6.6, hy - 2]], (u) => (u > hx + 3 ? "#ffe9d0" : u < hx - 4 ? E.pink : E.pale));
    const f = hx + o.turn;
    if (o.over) {
      // Down his nose, and two eyes over them that go the same way.
      for (const u of [-3.4, 2.6]) { e.poly(rect(f + u - 1.8, hy + 0.2, f + u + 2.2, hy + 4.2), E.white); e.poly(rect(f + u + o.turn - 0.7 / k, hy + 0.4, f + u + o.turn + 0.7 / k, hy + 0.4 + 1.6 / k), E.line); }
      e.poly(rect(f - 6.2, hy - 3.4, f + 6.2, hy - 0.4), E.line);
    } else {
      e.poly([[hx - 8, hy + 3.4], [hx + 8, hy + 3.4], [hx + 7.4, hy - 1.4], [hx + 1.4, hy - 1.4], [hx, hy + 0.6], [hx - 1.4, hy - 1.4], [hx - 7.4, hy - 1.4]], E.line);
      for (const u of [-5, 2.6]) e.poly(rect(hx + u, hy + 0.6, hx + u + 2.6, hy + 2.4), E.hotPink);
    }
    if (o.mouth === "grin") { e.poly(rect(f - 3, hy - 6, f + 3, hy - 3.8), E.line); e.poly(rect(f - 2, hy - 5.4, f + 2, hy - 4), E.white); }
    else if (o.mouth === "oh") e.poly(rect(f - 1.4, hy - 7, f + 1.6, hy - 4), E.magenta);
    else e.poly([[f - 2.6, hy - 4], [f + 2.6, hy - (o.mouth === "wry" ? 5.2 : 4)], [f + 2.4, hy - 6], [f - 2.6, hy - 5.6]], E.hotPink);
    // The band of the crown across his brow.
    e.poly([[hx - 9, hy + 5], [hx + 9, hy + 5], [hx + 8, hy + 9], [hx - 8, hy + 9]], (u) => (u > hx + 3 ? "#f4f8ff" : u > hx - 4 ? "#ccd8e8" : "#a3a8b4"));
    // The arm that all of this is for.
    const [sx, sy]: XY = [-8, 41];
    for (const [a, b] of [[[sx, sy], o.elbow], [o.elbow, o.hand]] as const) joint(e, a, b, 3.1, 2.6, (t) => (t > 0.66 ? "#ffd98a" : t > 0.3 ? E.amber : E.orange));
    for (let i = 1; i < 6; i++) { const q = i / 6; e.bar([o.elbow[0] + (o.hand[0] - o.elbow[0]) * q, o.elbow[1] + (o.hand[1] - o.elbow[1]) * q], [o.elbow[0] + (o.hand[0] - o.elbow[0]) * q + 1, o.elbow[1] + (o.hand[1] - o.elbow[1]) * q], 1, E.line); }
    e.poly([[sx - 6, 40], [sx - 5, 46], [sx + 3, 47], [sx + 2, 41]], E.white);
    e.disc(o.hand[0], o.hand[1], 3, E.pale);
    const [x, y] = o.hand;
    const s = y > sy ? 1 : -1;
    e.poly([[x - 1.6, y], [x + 1.8, y], [x + 2.6, y + 7 * s], [x - 1.8, y + 7 * s]], E.line);
    e.poly([[x + 6, y + 6 * s], [x + 8, y + 10 * s], [x + 5, y + 14 * s], [x - 8, y + 20 * s], [x - 12, y + 14 * s], [x - 2, y + 7 * s]], (u, v) => ((v - y) * s - (u - x) * 0.45 > 14 ? "#ff9ad2" : (v - y) * s - (u - x) * 0.45 > 10 ? E.hotPink : E.magenta));
    e.poly([[x - 9, y + 21 * s], [x - 13.6, y + 13 * s], [x - 11.6, y + 12 * s], [x - 7, y + 20 * s]], E.white);
  });
  return { boot, lorry, hand, digger, robe, scaffold, net, tablet, pane, shades, drum, diadem, cradle, point, rod, hair, locks, garden, beehives, arm, mast, sleeve, lattice, LENGTH, sitter, SITS, head, wreath, wreath3, POINTS, LENS };
}

// --- The far one, on the sky before the sun ------------------------------------------------------------------------------------------------------------

/** Its pieces in the order the flags take them; at the last flag the rest goes down behind the hills. */
export const FAR = { boot: 1, hand: 2, robe: 3, tablet: 4, shades: 5, crown: 6, wig: 7, arm: 8, rest: 9 } as const;
const DUSK = { deep: "#33405e", body: "#3d7478", lit: "#74bda4", rim: SUNLIT, wigDeep: "#7a2a6c", wig: "#b03a8c", wigLit: "#ee74ae", ink: "#2c2144", skin: "#8a6148", skinLit: "#e0a45a", white: "#f0dcd2", iron: "#5a4260" };
/** The far statue with `gone` of its pieces off, `k` px a unit: 70 units from his soles to the dryer's mouth, 40 of plinth. */
export function farPix(his: Pick<His, "pix">, k: number, gone: number): Pix {
  const [W, H] = [Math.round(60 * k), Math.round(118 * k)];
  const p = his.pix(W, H);
  const at = (q: readonly XY[]): XY[] => q.map(([u, v]) => [(u + 30) * k, (78 - v) * k]);
  const poly = (q: readonly XY[], c: string | ((u: number, v: number) => string | null)) => shape(p, at(q), typeof c === "string" ? c : (x, y) => c((x + 0.5) / k - 30, 78 - (y + 0.5) / k));
  const bar = (a: XY, b: XY, c: string) => { const [m, n] = at([a, b]); line(p, m, n, 1, c); };
  const on = (n: number) => gone < n;
  // The plinth, as tall as half of him; its scaffold.
  poly([[-13, 0], [13, 0], [13, -3], [15, -3], [15, -6], [12, -6], [13.6, -40], [-13.6, -40], [-12, -6], [-15, -6], [-15, -3], [-13, -3]], (u, v) => (u > 9.6 ? DUSK.lit : v < -5 && v > -6.2 ? DUSK.lit : u > 6 ? DUSK.body : DUSK.deep));
  for (const x of [-19, 19]) bar([x, -40], [x, 34], DUSK.iron);
  for (const y of [-28, -14, 1, 17, 34]) { bar([-19, y], [y < 0 ? -13 : -12, y], DUSK.iron); bar([y < 0 ? 13 : 12, y], [19, y], DUSK.iron); }
  bar([-19, 1], [-12, 17], DUSK.iron);
  bar([19, 17], [12, 34], DUSK.iron);
  if (gone >= 9) return p;
  if (on(7)) {
    const q: XY[] = Array.from({ length: 30 }, (_, i) => { const a = (i / 30) * Math.PI * 2; const r = i % 2 ? 7.6 : 11.4; return [Math.cos(a) * r, 50 + Math.sin(a) * r * 0.86 - (Math.sin(a) < 0 ? 1.5 : 0)] as const; });
    poly(q, (u, v) => (u > 6 || v > 57 ? DUSK.wigLit : u < -6 || v < 44 ? DUSK.wigDeep : DUSK.wig));
  }
  if (on(6)) for (let i = 0; i < 7; i++) {
    const a = ((18 + i * 24) * Math.PI) / 180;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    poly([[c * 7 - s * 1.7, 50 + s * 6 + c * 1.7], [c * 19, 50 + s * 18], [c * 7 + s * 1.7, 50 + s * 6 - c * 1.7]], i < 4 ? DUSK.lit : DUSK.body);
  }
  const leg = (x: number, foot: number) => poly([[x * 0.7 - 2.8, 29], [x * 0.7 + 2.8, 29], [foot + 2, 11], [foot - 2, 11]], (u, v) => ((Math.floor(v / 2.2) + (u > foot * 0.85 ? 1 : 0)) % 3 === 0 ? DUSK.wigDeep : u > foot ? DUSK.skinLit : DUSK.skin));
  const boot = (x: number) => {
    poly([[x - 3, 14], [x + 3, 14], [x + 3, 7], [x + 5.4, 5.6], [x + 5.4, 3], [x - 3, 3]], (u) => (u > x + 1.6 ? DUSK.wigLit : DUSK.wig));
    poly([[x - 3.6, 3.6], [x + 6, 3.6], [x + 6, 0], [x - 3.6, 0]], DUSK.white);
  };
  if (!on(3)) { leg(-5, -5); leg(5, 5); } else if (!on(1)) leg(-5, -5);
  if (!on(1)) poly([[-7, 11], [-3, 11], [-2, 7.5], [-6.4, 7.5]], DUSK.skinLit);
  else boot(-6);
  boot(4.4);
  if (!on(3)) poly([[-6.4, 45], [6.6, 45], [5, 36], [6.4, 27], [-6.4, 27], [-4.8, 36]], (u, v) => ((Math.floor(u * 1.1 + 40) * 3 + Math.floor(v / 1.8) * 5) % 7 === 0 ? DUSK.ink : u > 2 ? DUSK.skinLit : DUSK.skin));
  else poly([[-7, 45.4], [7, 45.4], [8, 40], [6.6, 34], [8.6, 26], [11.4, 10], [7, 8.6], [2.6, 10], [-1.6, 8.6], [-6, 10], [-10.4, 9], [-8.8, 26], [-6.4, 34], [-8, 40]], (u, v) => {
    if (u > 5.4 + (30 - v) * 0.16) return DUSK.lit;
    const s = v > 27 ? Math.sin((u * 1.1 + v) * 0.9) : Math.sin((u - (44 - v) * 0.13 * Math.sign(u)) * 1.3 + 0.7);
    return s > 0.5 ? DUSK.lit : s > -0.3 ? DUSK.body : DUSK.deep;
  });
  if (on(4)) poly([[6, 30], [13, 32], [16.4, 47], [9.4, 45]], (u, v) => (u - (v - 30) * 0.226 > 12 || v > 45.4 ? DUSK.rim : u - (v - 30) * 0.226 < 6.9 ? DUSK.body : DUSK.white));
  if (on(2)) poly([[6, 44], [9, 40.6], [10.8, 35], [15, 35], [15, 31.6], [8.4, 31], [6, 36]], (u, v) => (v < 33 || u > 12 ? DUSK.lit : DUSK.body));
  else poly([[6, 44], [9, 40.6], [9.6, 37], [6.4, 36]], DUSK.body);
  poly([[-4.2, 55], [4.2, 55], [4.4, 49.6], [2.8, 46], [2.2, 43], [-2.2, 43], [-2.8, 46], [-4.4, 49.6]], (u) => (u > 0.6 ? DUSK.skinLit : DUSK.lit));
  if (!on(7)) poly([[-4.2, 54.6], [-3, 57.4], [0, 58.4], [3, 57.4], [4.2, 54.6]], (u) => (u > 0.6 ? DUSK.rim : DUSK.lit));
  if (on(5)) poly([[-6.6, 52.6], [6.6, 52.6], [6, 49.4], [1.2, 49.6], [0, 50.8], [-1.2, 49.6], [-6, 49.4]], (u, v) => (v > 51.4 && (u + 20) % 5 < 1.2 ? DUSK.wigLit : DUSK.ink));
  if (on(6)) poly([[-7.4, 53.4], [7.4, 53.4], [7, 56.4], [-7, 56.4]], (u) => (u > 1 ? DUSK.rim : DUSK.lit));
  if (on(8)) {
    poly([[-7.6, 39], [-3.4, 45], [-10, 61], [-13.4, 61], [-14, 50]], (u, v) => (u + (v - 40) * 0.36 > -3.4 ? DUSK.lit : u + (v - 40) * 0.36 > -5.4 ? DUSK.body : DUSK.deep));
    // What he holds up: a grip in a ring as a torch's, and a barrel that opens upward as its flame does. A hair dryer.
    poly([[-15.4, 60.4], [-8, 60.4], [-8.8, 63.4], [-14.6, 63.4]], DUSK.lit);
    poly([[-13, 63], [-10.2, 63], [-9.4, 68], [-12.6, 68]], DUSK.ink);
    poly([[-8, 66], [-6.6, 69.4], [-8.4, 72], [-14.6, 77.6], [-18, 73.6], [-12.4, 67.4]], (u, v) => (v - u > 90.6 ? DUSK.rim : v + u > 61 ? DUSK.wigLit : DUSK.wig));
  } else if (!on(3)) poly([[-7.4, 40], [-6, 45], [-4.6, 45], [-4.6, 40]], DUSK.skin);
  return p;
}

/**
 * Where the far one stands: its foot behind the hills at `horizon`, near the sun, a little to its left, going past it as he walks. The sky is painted
 * before what is his on the site, so the level's first frame asks for all of it here: without that the statue was not in it.
 */
export function farStatue(def: LevelDef, g: CanvasRenderingContext2D, sun: { x: number; y: number }, horizon: number): void {
  if (!DRESSED.on) return;
  if (!far) wornIn(def);
  if (!far) return;
  const was = ctx();
  target(g);
  sunAt.x = sun.x;
  sunAt.y = sun.y;
  far(sun, horizon);
  target(was);
}
// --- The crew, small beside all of it ------------------------------------------------------------------------------------------------------------------

type Art = readonly string[];
const CLOTH: Record<string, string> = { w: "#f4ead8", W: "#c9bdb6", s: "#e6b08c", d: "#a8705e", v: "#e8743c", V: "#a84c38", r: "#fff0c0", t: "#46507a", T: "#2f3658", b: "#3a2c34", c: "#8fb4c4", k: "#2c2433", m: "#e8e0d4", g: "#6f8a5c", G: "#4a6348" };
const LEGS: Art = ["...tttt...", "...tttt...", "...t..T...", "...t..T...", "...t..T...", "..bb..bb.."];
const HEADS = {
  on: ["...www....", "..wwwwW...", ".wwwwwwW..", "...sssd...", "...skkd...", "....ss...."],
  left: ["....www...", "...wwwwW..", ".wwwwwwW..", "...sssd...", "...kssd...", "....ss...."],
  right: ["...www....", "..wwwwW...", "..wwwwwwW.", "...sssd...", "...sssk...", "....ss...."],
  up: ["....www...", "..wwwwwW..", "..wwwwW...", "...ssss...", "...kssd...", "....ss...."]
} as const satisfies Record<string, Art>;
const BODIES = {
  hips: ["..vvvvVV..", ".vvrvvrVV.", ".v.rvvr.V.", ".s.vvvV.s.", "..svvvVs.."],
  down: ["..vvvvVV..", ".vvrvvrVV.", ".v.rvvr.V.", ".v.vvvV.V.", ".s.vvvV.s."],
  wide: [".vvvvvVVV.", "svvrvvrVVs", "...rvvr...", "...vvvV...", "...vvvV..."],
  high: ["s.vvvvVV.s", "vvvrvvrVVV", "...rvvr...", "...vvvV...", "...vvvV..."]
} as const satisfies Record<string, Art>;
type Who = readonly [keyof typeof HEADS, keyof typeof BODIES];

// --- What moves ------------------------------------------------------------------------------------------------------------------------------------------

/** Clipped to a box of the world while `draw` draws. */
function within(x: number, y: number, w: number, h: number, draw: () => void) {
  if (w <= 0 || h <= 0) return;
  const g = ctx();
  g.save();
  g.beginPath();
  g.rect(Math.round(x) - view.camX, Math.round(y) - view.camY, Math.round(w), Math.round(h));
  g.clip();
  draw();
  g.restore();
}
/** How far something has fallen `t` steps after it was let go, px. */
const fell = (t: number) => (t <= 0 ? 0 : t * t * 0.16);
/** The near layer stands a little higher than the street once the view has climbed: this much lower, and a thing's foot is on the floor he runs on. */
const lift = () => Math.round(0.6 * RISE.now);
/** The place on the near layer that is seen `dx` px past the middle of the view as he touches the flag at x. */
const near = (flag: number, dx: number) => Math.round(flag + 52 + dx / 0.4);

export function hisBjorvika(plain: His, at: { quay: number; open: number; upper: number; roof: number; flags: readonly number[]; jib: number }): readonly Worn[] {
  /**
   * What the piece that is being drawn has covered in the picture. The layer's pass hazes, tints and copies no more of the view than its pieces
   * have marked. (What is out of the picture counts for nothing: the hand over it and the man beside it would else mark all there is between them.)
   */
  const got = { x0: 0, y0: 0, x1: 0, y1: 0 };
  const drew = (x: number, y: number, w: number, h: number) => {
    if (x + w <= view.camX || x >= view.camX + view.w || y + h <= view.camY || y >= view.camY + view.h) return;
    got.x0 = Math.min(got.x0, x);
    got.y0 = Math.min(got.y0, y);
    got.x1 = Math.max(got.x1, x + w);
    got.y1 = Math.max(got.y1, y + h);
  };
  const his: His = {
    ...plain,
    R: (x, y, w, h, c) => { drew(x, y, w, h); plain.R(x, y, w, h, c); },
    stamp: (f, x, y) => { drew(x, y, f.x1, f.y1); plain.stamp(f, x, y); }
  };
  const { R, once, stamp, smooth, clamp } = his;
  const P = parts(his);
  const told = (draw: Worn["draw"]): Worn["draw"] => (...a) => {
    Object.assign(got, { x0: 1e9, y0: 1e9, x1: -1e9, y1: -1e9 });
    draw(...a);
    if (got.x1 > got.x0) his.marks(got.x0, got.y0, got.x1 - got.x0, got.y1 - got.y0);
  };
  const crew = (who: Who) => once(`crew ${who}`, () => { const p = his.pix(12, 19); his.rows(p, 1, 1, [...HEADS[who[0]], ...BODIES[who[1]], ...LEGS], CLOTH); return p; }, "#2c2433");
  const man = (x: number, foot: number, who: Who) => stamp(crew(who), Math.round(x) - 6, Math.round(foot) - 18);
  /** One who looks at it and shakes his head, and is glad of what it was. */
  const looksOn = (age: number, t: number, glad: number, ends: number): Who => (age < 0 ? (view.reduced ? ["on", "hips"] : [(["on", "left", "on", "right"] as const)[Math.floor(t / 14) % 12 < 4 ? Math.floor(t / 14) % 4 : 0], "hips"]) : age < glad ? ["up", "down"] : age < ends && !view.reduced ? ["on", Math.floor((age - glad) / 8) % 2 ? "high" : "wide"] : ["on", "down"]);
  /** Sheets of what it was clad in, on their way down: `n` of them from a box, no two alike. */
  const shards = (x: number, y: number, w: number, h: number, age: number, n: number, ink: readonly string[]) => {
    if (view.reduced) return;
    const k = size();
    for (let i = 0; i < n; i++) {
      const t = age - rnd(i, 1) * 10;
      if (t < 0 || t > 40) continue;
      const wide = Math.max(2, Math.round((4 + rnd(i, 2) * 7) * k * Math.abs(Math.cos(t * 0.13 + i))));
      R(Math.round(x + (rnd(i, 3) - 0.5) * w + (rnd(i, 4) - 0.5) * t * 0.7), Math.round(y - rnd(i, 5) * h + fell(t)), wide, Math.round((3 + rnd(i, 6) * 4) * k), ink[i % ink.length]);
    }
  };
  /** Two pictures, one over the other as far as the ring has come: `from` above the line (or under it), `to` where it has been. */
  const down = (x: number, y: number, half: number, line: number, first: () => void, then: () => void) => {
    const k = size();
    within(x - half * k, y - 260 * k, half * 2 * k, (260 - line) * k, then);
    within(x - half * k, y - line * k, half * 2 * k, Math.max(0, line * k + 500), first);
  };

  // 1. The boot, unzipped. Its toe to the left: the shaft is what is seen longest.
  const boots: Worn["draw"] = (x, y, age, t) => {
    const k = size() * 0.86;
    // Gravel it has brought, once its tail is free.
    const heap = clamp((age - 34) / 60);
    const hx = Math.round(x + 62 * k);
    if (heap > 0) for (let i = 0; i < 20 * k; i++) { const h = Math.round((20 * k - i) * heap); if (h > 0) for (const s of [-1, 1]) R(hx + s * i * 2 - 1, y - h, 2, h, s < 0 ? "#8a7a7c" : "#c2aa9a"); }
    if (heap > 0) for (let i = 0; i < 14; i++) R(Math.round(hx + (rnd(i, 1) - 0.5) * 50 * k * heap), Math.round(y - 1 - rnd(i, 2) * 5 * k), 2, 1, i % 2 ? "#e2ccb4" : "#6c5e66");
    if (age < 0) P.boot.at(x, y);
    else if (age < 34) {
      const line = 128 - 128 * smooth(age / 32);
      const s = size() * 0.86;
      within(x - 70 * s, y - 260 * s, 140 * s, (260 - line) * s, () => P.lorry.at(x, y));
      within(x - 70 * s, y - line * s, 140 * s, line * s + 200, () => P.boot.at(x, y));
      // The leather fallen open to both sides of the zip, as far down as it has got.
      if (line > 26 && !view.reduced) { const l = (48 - (line - 24) * 0.27) * k; for (let i = 0; i < 11 * k; i++) { R(Math.round(x + l + i), Math.round(y - line * k + i * 0.8), 2, Math.round((16 - i) * k), i < 3 ? PINK[3] : PINK[1]); R(Math.round(x + l - 42 * k - 2 - i), Math.round(y - line * k + i * 0.8), 2, Math.round((16 - i) * k), i < 3 ? PINK[4] : PINK[2]); } }
    } else P.lorry.at(x, y);
    shards(x, y - 10 * k, 100 * k, 60 * k, age - 16, 9, [PINK[2], E.white, PINK[1]]);
    if (age > 34 && age < 100 && !view.reduced) for (let i = 0; i < 16; i++) { const q = ((age * 1.7 + i * 5.3) % 24) / 24; R(Math.round(x + (48 + q * 12 + rnd(i, 1) * 5) * k), Math.round(y - (24 - q * q * 20) * k), 2, 2, i % 3 ? "#c2aa9a" : "#8a7a7c"); }
    man(x + 88 * k, y, looksOn(age, t, 34, 92));
  };

  // 2. The hand, that takes what lies under it.
  /**
   * The crate with his arm comes down on its cables as the viking comes up in the hoist: seen from the quay it is not there yet. How high it
   * hangs is reckoned once, when it is placed (only then is the camera moved down as an upright screen has it), and the drawing goes by that.
   * The camera's rounding is taken off again first: made larger here, it shook the hand by two pixels as the camera came to rest.
   */
  let hung = 0;
  const lowered = () => {
    const from = view.camY - lift() + view.camYf - Math.floor(view.camYf);
    return (hung = Math.max(0, Math.round(upright() ? (Math.round(from) - 173) * 1.5 : (from - 194) * 2.7)));
  };
  const rubble = (x: number, y: number, less: number) => { const k = size(); for (let i = 0; i < 18 * k; i++) { const h = Math.round((12 - less) * k * Math.sqrt(1 - (i / (18 * k)) ** 2)); for (const s of [-1, 1]) R(Math.round(x - 32 * k) + s * i * 2, y - h, 2, h, s < 0 ? "#7a6a72" : (i * 7) % 5 < 2 ? "#d0a68c" : "#a88a82"); } };
  const hands: Worn["draw"] = (x, y, age, t) => {
    const k = size();
    const high = hung;
    // The man is on the ground all the time. The heap is there as the hand comes down to it: from the quay it would hang in the sky.
    const ground = y + high;
    const heap = (less: number) => { if (high < 60) rubble(x, ground, Math.max(less, high / 5)); };
    if (high > 0) for (const u of [16, 58]) R(Math.round(x + u * k), y - 400, 1, 400 - Math.round(44 * k), "#d8b8a4");
    if (age < 0) { P.hand.at(x, y); heap(0); }
    else {
      const shut = age >= 40;
      if (age < 26) {
        const cut = (64 - 128 * smooth(age / 24)) * k;
        within(x - 70 * k, y - 140 * k, 70 * k + cut, 300 * k, () => P.hand.at(x, y));
        within(x + cut, y - 140 * k, 70 * k - cut, 300 * k, () => P.digger(false).at(x, y));
      } else P.digger(shut).at(x, y);
      heap(shut ? 5 : 0);
      if (shut) for (let i = 0; i < 7; i++) R(Math.round(x + (-38 + i * 2.6) * k), Math.round(y - (17 + rnd(i, 1) * 6) * k), 3, 2, i % 2 ? "#d0a68c" : "#7a6a72");
      // His nails, one after another.
      if (!view.reduced) for (const [i, u] of [-54, -40, -26, -13].entries()) { const q = age - 14 - i * 5; if (q >= 0 && q < 30) R(Math.round(x + u * k + (i - 1.5) * q * 0.3), Math.round(y - 18 * k - q * 1.5 + fell(q) * 1.4), 3, q % 8 < 4 ? 5 : 2, i % 2 ? "#ff9ad2" : E.hotPink); }
    }
    shards(x + 10 * k, y - 50 * k, 90 * k, 50 * k, age, 12, PATINA.slice(1));
    man(x + 78 * k, ground, looksOn(age, t + 90, 40, 96));
  };

  // 3. The robe, let go a bay at a time.
  const robes: Worn["draw"] = (x, y, age) => {
    const k = size();
    if (age < 0) { P.scaffold.at(x, y); P.robe.at(x, y); return; }
    P.scaffold.at(x, y);
    for (let i = 0; i < 4; i++) {
      const q = view.reduced ? 99 : age - i * 8;
      const l = Math.round(x + (-64 + i * 31.5) * k);
      const open = clamp((q - 5) / 16);
      if (open > 0) within(l - 2, y - 118 * k, 36 * k, 118 * k * open + 1, () => P.net(i, q < 90 && age < 118 ? 1 + (Math.floor(q / 20) % 2) : 0).at(x, y));
      if (q < 34) within(l, y - 124 * k, 31.5 * k + 1, 200 * k, () => P.robe.at(x, y + Math.round(fell(q) * 1.4 * k)));
    }
  };

  // 4. The tablet, which was a mirror, which was a window.
  const top = () => (upright() ? at.jib + lift() : view.camY - 4);
  const slung = (x: number, foot: number, tall: number, wide: number) => {
    // His things hang on two thin pale cables from a bar; what carries the viking hangs on one thick dark one from a striped block.
    const k = size();
    const y = Math.round(foot - tall * k);
    const from = Math.min(top(), y - 14);
    for (const s of [-1, 1]) { R(Math.round(x + s * wide * k), y - 8, 1, 9, "#d8b8a4"); R(Math.round(x + s * wide * 0.6 * k), from, 1, y - 9 - from, "#d8b8a4"); }
    R(Math.round(x - wide * k) - 2, y - 10, Math.round(wide * 2 * k) + 5, 3, STEEL[1]);
    R(Math.round(x - wide * k) - 2, y - 10, Math.round(wide * 2 * k) + 5, 1, STEEL[3]);
  };
  const TURNS = [1, 0.86, 0.5, 0.14, 0.5, 0.86, 1] as const;
  const mirrors: Worn["draw"] = (x, y, age) => {
    const k = size();
    const up = view.reduced ? 14 : 14 * smooth((age - 46) / 70);
    const foot = Math.round(y - (age < 0 ? 0 : up) * k);
    slung(x, foot, 100, 24);
    if (age < 0) return P.tablet.at(x, foot);
    const q = Math.floor((age - 8) / 6);
    if (age < 8 || q >= TURNS.length || view.reduced) P.pane(1, age < 8 ? 34 : -34).at(x, foot);
    else P.pane(TURNS[q], 34 - q * 11).at(x, foot);
    // The frame comes apart down the middle.
    if (age < 34 && !view.reduced) for (const s of [-1, 1]) {
      const [dx, dy] = [s * age * 0.9, fell(age) * 1.2];
      const keep = (l: number, b: number, w: number, h: number) => within(x + l * k + dx, foot - (b + h) * k + dy, w * k, h * k, () => P.tablet.at(x + dx, foot + dy));
      keep(s < 0 ? -40 : 28, -3, 12, 107);
      keep(s < 0 ? -28 : 0, 92, 28, 12);
      keep(s < 0 ? -28 : 0, -3, 28, 8);
    }
  };

  // 5. The shades, that tip forward off two drums.
  const glasses: Worn["draw"] = (x, y, age, t) => {
    const k = size();
    const roll = age < 0 ? 0 : view.reduced ? 16 : 16 * (1 - Math.cos(Math.PI * clamp((age - 14) / 52))) * 0.5 + (age > 66 && age < 82 ? -Math.sin(((age - 66) / 16) * Math.PI) * 2 : 0);
    if (age >= 0) for (const u of P.LENS) P.drum(Math.round((roll / 29) * (12 / Math.PI)) % 24).at(Math.round(x + (u + roll) * k), y);
    if (age < 16) P.shades(age < 0 ? 1 : ([1, 0.8, 0.5, 0.22] as const)[Math.min(3, Math.floor(age / 4))]).at(x, y + (age < 0 ? 0 : Math.round(age * 0.5)));
    const who: Who = age < 0 ? looksOn(age, t + 40, 1, 2) : age < 14 ? ["left", "down"] : age < 90 && !view.reduced ? ["left", age < 66 ? "wide" : "high"] : ["on", "hips"];
    man(x + 90 * k, y, who);
  };

  // 6. The crown, a point at a time.
  const crowns: Worn["draw"] = (x, y, age) => {
    const k = size();
    const foot = y;
    slung(x, foot, 98, 38);
    for (const s of [-1, 1]) R(Math.round(x + s * 38 * k), Math.round(foot - 98 * k), 1, Math.round(72 * k), "#d8b8a4");
    const rest = (i: number): XY => [((i * 5) % 7) - 3, 13 + (i % 4) * 4.4 + (i > 3 ? 2 : 0)];
    const flying: number[] = [];
    for (const [i, a] of P.POINTS.entries()) {
      const r = (a * Math.PI) / 180;
      const q = age < 0 ? 0 : view.reduced ? 1 : clamp((age - i * 9) / 18);
      if (q === 0) { P.point(a).at(x + Math.cos(r) * 52 * k, foot - (26 + Math.sin(r) * 50) * k); continue; }
      if (q < 1) { flying.push(i); continue; }
      const [u, v] = rest(i);
      P.rod(0).at(x + u * k, foot - v * k);
    }
    if (age < 0 || (age < 76 && !view.reduced)) P.diadem.at(x, foot);
    else {
      P.cradle.at(x, foot);
      for (const u of [-40, 38]) R(Math.round(x + u * k), Math.round(foot - 34 * k), 2, Math.round(24 * k), "#efe2cc");
    }
    for (const i of flying) {
      const a = P.POINTS[i];
      const q = clamp((age - i * 9) / 18);
      const r = (a * Math.PI) / 180;
      const [u, v] = rest(i);
      const s = q * q;
      const deg = Math.round((a + ((a > 90 ? 180 : 0) - a) * smooth(q)) / 6) * 6;
      P.rod(deg).at(x + (Math.cos(r) * 52 * (1 - s) + u * s) * k, foot - ((26 + Math.sin(r) * 50) * (1 - s) + v * s) * k);
    }
    shards(x, y - 20 * k, 60 * k, 60 * k, age - 6, 8, PATINA.slice(1));
  };

  // 7. The wig on the next roof, and what grew under it.
  const roofs = (x: number, y: number) => {
    const k = size();
    const w = Math.round(74 * k);
    R(x - w, y, w * 2, 420, "#423d5c");
    R(x - w, y, w * 2, 6, "#574c6a");
    R(x + w - 5, y + 7, 5, 413, "#6e5870");
    for (let r = 0; r < 14; r++) for (let c = 0; c < 9; c++) if ((r * 5 + c * 3) % 7) R(Math.round(x - w + 8 + c * ((w * 2 - 20) / 9)), y + 18 + r * 24, Math.round(9 * k) + 1, 11, (r * 3 + c * 5) % 6 === 0 ? "#f0c07c" : "#353150");
  };
  const wigs: Worn["draw"] = (x, y, age, t) => {
    const k = size();
    roofs(x, y);
    if (age < 0) return P.hair(1).at(x, y);
    if (view.reduced || age >= 34) {
      P.garden.at(x, y);
      // Two of the hives' bees, out and in again.
      if (!view.reduced) for (let i = 0; i < 4; i++) { const a = t * (0.05 + i * 0.011) + i * 2; R(Math.round(x + (i % 2 ? 28 : -28) * k + Math.cos(a) * 17 * k), Math.round(y - 36 * k + Math.sin(a * 1.7) * 13 * k), 2, 1, "#3a2a30"); }
      return;
    }
    const q = Math.min(3, Math.floor(age / 7));
    const sink = smooth(age / 30);
    P.beehives.at(x, y - Math.round((46 - 35 * sink) * k));
    P.hair([0.8, 0.55, 0.35, 0.18][q]).at(x, y);
    shards(x, y - 30 * k, 110 * k, 30 * k, age, 10, PINK.slice(1));
  };

  // 8. The arm and what it held up for a light.
  const masts: Worn["draw"] = (x, y, age) => {
    const k = size();
    const foot = view.camY + view.h;
    const trunk = (what: { at(x: number, y: number): void }) => { for (let n = 1; y + (n - 1) * Math.round(P.LENGTH * k) < foot; n++) what.at(x, y + n * Math.round(P.LENGTH * k)); };
    if (age < 0) { trunk(P.sleeve); return P.arm.at(x, y); }
    const lit = view.reduced || age >= 74 || (age >= 40 && age < 46) || (age >= 60 && age < 64);
    if (age < 32 && !view.reduced) down(x, y, 48, 152 - 500 * smooth(age / 32), () => { trunk(P.sleeve); P.arm.at(x, y); }, () => { trunk(P.lattice); P.mast(false).at(x, y); });
    else { trunk(P.lattice); P.mast(lit).at(x, y); }
    shards(x, y - 60 * k, 40 * k, 90 * k, age, 16, [...PATINA.slice(1), PINK[2]]);
  };

  /** Up with the hook goes what was round his brow, and hangs still round the sun. (On its side the sun is under the picture: there it hangs over the fjord.) */
  const garland = (x: number, y: number, age: number) => {
    const k = size();
    const q = view.reduced ? 1 : smooth((age - 62) / 120);
    const [tx, ty] = upright() ? [view.camX + sunAt.x, view.camY + sunAt.y] : [view.camX + Math.round(view.w * 0.3), view.camY + 66];
    const sway = view.reduced ? 0 : Math.round(Math.sin((age - 62) * 0.03) * 2.4 * clamp((age - 62) / 30) * clamp(1 - (age - 62) / 300));
    const wx = Math.round(x + (tx - x) * q) + sway;
    const wy = Math.round(y + (ty - y) * q);
    const from = Math.min(24 + lift(), wy - Math.round(40 * k));
    for (const s of [-1, 1]) R(wx + s * 3, from, 1, wy - from - Math.round(31 * k), "#d8b8a4");
    P.wreath.at(wx, wy);
  };

  // 9. His head, set down behind the roof; the hook comes up with what was round its brow.
  const heads: Worn["draw"] = (x, y, age) => {
    const k = size();
    const q = age < 0 ? 0 : view.reduced ? 1 : clamp(age / 40);
    const drop = Math.round(136 * k * (q * q * (3 - 2 * q)));
    const bump = age > 39 && age < 43 && !view.reduced ? 1 : 0;
    const foot = y - Math.round(14 * k) + drop + bump;
    const cable = (cx: number, end: number) => { for (const s of [-3, 3]) R(cx + s, Math.min(top(), end - 10), 1, end - Math.min(top(), end - 10), "#d8b8a4"); R(cx - 6, end - 3, 13, 3, STEEL[1]); };
    if (q < 1 || (age < 62 && !view.reduced)) { cable(x, foot - Math.round(126 * k)); P.head.at(x, foot); P.wreath3.at(x, foot - Math.round(88 * k)); return; }
    garland(x, y + Math.round((136 - 14 - 88) * k), age);
  };

  // Himself, on a pallet under the crane, all the way over the gap.
  type Sits = Parameters<typeof P.sitter>[0];
  /** One round of it, in steps: he stands, his arm begins to shake, sinks, hangs; he looks whether anybody saw; and up again. */
  const ROUND: readonly (readonly [until: number, how: Sits])[] = [[170, "up"], [196, "up"], [212, "tired"], [226, "low"], [266, "down"], [290, "left"], [314, "right"], [330, "again"], [360, "up"]];
  const himself: Worn["draw"] = (x, y, age, t, me) => {
    const k = size();
    // The trolley he hangs from keeps abreast of the viking: where he is follows from where the viking is, and from nothing else.
    const { w } = view;
    const along = smooth((me.x - at.flags[7] + 60) / 190);
    const back = smooth((me.x - 251 * 16) / 110);
    const to = w * (upright() ? 0.47 - 0.2 * back : 0.52 - 0.12 * back);
    // (With reduced motion no layer lags: he stands still half way over. With nobody to keep abreast of, where the flag sees him.)
    const sx = me.x <= 0 ? x : view.reduced ? 244 * 16 : view.camX + Math.round(w + 50 + (to - w - 50) * along);
    const gone = age < 34 || view.reduced ? 0 : Math.round((age - 34) ** 2 * 0.07);
    const foot = y - (upright() ? 56 : 32) - gone;
    if (foot < view.camY - 14) return;
    const c = t % 360;
    let how: Sits = "up";
    if (!view.reduced && age < 0) how = (ROUND.find(([until]) => c < until) ?? ROUND[0])[1];
    else if (!view.reduced && age < 34) how = age < 6 ? "up" : age < 26 ? "sees" : "again";
    const shake = age < 0 && !view.reduced && c >= 170 && c < 212 ? Math.floor(c / 4) % 2 : 0;
    const top = Math.min(24 + lift(), foot - Math.round(100 * k));
    const sway = view.reduced ? 0 : Math.round(Math.sin(t * 0.021) * 1.4);
    // Two thin pale cables to a pallet: his kind of load, not the viking's.
    const half = Math.round(25 * k);
    for (const s of [-1, 1]) R(sx + sway + s * (half + 2), top, 1, foot - top, "#d8b8a4");
    R(sx + sway - half - 4, foot, half * 2 + 8, 2, WOOD[3]);
    for (const u of [-half - 3, -2, half - 3]) R(sx + sway + u, foot + 2, 6, 3, WOOD[1]);
    R(sx + sway - half - 4, foot + 5, half * 2 + 8, 2, WOOD[2]);
    P.sitter(how).at(sx + sway, foot + shake);
    // To a gull he is a statue. He may not shoo it.
    const o = P.SITS[how];
    if (how !== "sees") drew(sx + sway + Math.round(o.turn * 2 * k) - 14, foot - Math.round((83 + o.chin) * k) - 14, 28, 18), his.gull(sx + sway + Math.round(o.turn * 2 * k), foot - Math.round((83 + o.chin) * k) + shake, 1, 999, t);
  };

  // The end. Four of the crew on a beam with a thermos; the wreath against the last sun.
  const SEATS: readonly (readonly [Who[0], Who[0]])[] = [["on", "right"], ["right", "up"], ["left", "right"], ["on", "right"]];
  const seat = (who: Who[0], k: number) => once(`sits ${who} ${k}`, () => { const p = his.pix(12, 21); his.rows(p, 1, 1, [...HEADS[who], ...(k === 1 ? ["..vvvvVV..", ".vvrvvrVV.", ".v.rvvrVss", ".v.vvvV...", ".s.vvvV..."] : BODIES.down)], CLOTH); return p; }, "#2c2433");
  const LEGS_DOWN = (swing: number) => once(`legs ${swing}`, () => { const p = his.pix(12, 11); his.rows(p, 1, 1, ["..tttTTT..", "..tt..TT..", "..tt..TT..", ...(swing ? [".tt...TT..", ".bb...bbb."] : ["..tt..TT..", "..bbb.bbb."])], CLOTH); return p; }, "#2c2433");
  const beam: Worn["draw"] = (x, to, age, t) => {
    if (age < 0) return;
    // They come up from behind the roof as the head goes down there, and stay for the evening. (On its side there is no roof before them:
    // they come from under the picture.) The cables are let down for them first.
    const y = to + (view.reduced ? 0 : Math.round((upright() ? 140 : 180) * (1 - smooth((age - 40) / 110))));
    const paid = view.reduced ? 1 : clamp(age / 38);
    const rune = since(9, 265 * 16 + 8, 3 * 16);
    for (const s of [-34, 34]) R(x + s, Math.min(24, y - 40), 1, Math.round((y - Math.min(24, y - 40)) * paid), "#d8b8a4");
    if (paid < 1) return;
    R(x - 42, y, 84, 2, "#b0705c");
    R(x - 42, y + 2, 84, 3, "#7c4a4c");
    R(x - 42, y + 5, 84, 1, "#b0705c");
    for (const [i, u] of [-26, -11, 5, 21].entries()) {
      const turned = rune >= 40 + i * 24;
      stamp(seat(SEATS[i][turned ? 1 : 0], i === 1 ? 1 : 0), x + u - 6, y - 12);
      stamp(LEGS_DOWN(view.reduced ? 0 : Math.floor(t / 34 + i * 0.7) % 3 === 0 ? 1 : 0), x + u - 6, y - 1);
    }
    // The thermos between two of them, the cup, and what rises from it.
    R(x - 3, y - 9, 3, 9, "#6f9a94");
    R(x - 3, y - 11, 3, 2, "#e8e0d4");
    R(x - 5, y - 6, 1, 2, "#e8e0d4");
    if (!view.reduced) for (let i = 0; i < 5; i++) { const q = ((t * 0.5 + i * 7) % 34) / 34; if (q < 0.8) R(Math.round(x - 5 + Math.sin(t * 0.04 + i) * 1.5), Math.round(y - 9 - q * 16), 1, q > 0.5 ? 1 : 2, "#f6e6d8"); }
  };
  // The far one: a picture for each flag, and what falls off it between two of them. It answers a beat after the near one, when the eye is free to go there.
  const farAt = (gone: number): Frame => once(`the far one, ${gone} off`, () => farPix(his, upright() ? 1.05 : 0.8, gone), null);
  const offIt = (n: number): Frame =>
    once(`off the far one ${n}`, () => {
      const k = upright() ? 1.05 : 0.8;
      const [was, is] = [farPix(his, k, n - 1), farPix(his, k, n)];
      return { ...was, c: was.c.map((c, i) => (c && c !== is.c[i] ? c : null)) };
    }, null);
  far = (sun, horizon) => {
    const k = upright() ? 1.05 : 0.8;
    const ages = at.flags.map((x, i) => since(i, x, i < 1 ? at.quay : i < 3 ? at.open : i < 6 ? at.upper : at.roof));
    let gone = 0;
    for (const [i, age] of ages.entries()) if (age >= BEAT[i]) gone = i + 1;
    const age = gone ? ages[gone - 1] - BEAT[gone - 1] : 0;
    const x = Math.round(sun.x + 21 - view.camX * 0.004 - 30 * k) + view.camX;
    const y = Math.round(horizon + 8 - 118 * k) + view.camY;
    if (gone === 9) {
      const sunk = view.reduced ? 999 : Math.round(age * 1.1);
      if (sunk < 130 * k) stamp(farAt(8), x, y + sunk);
      return;
    }
    stamp(farAt(gone), x, y);
    if (gone && age < 70) {
      if (view.reduced) { const g = ctx(); g.save(); g.globalAlpha = Math.max(0, 1 - age / 30); stamp(offIt(gone), x, y); g.restore(); }
      else stamp(offIt(gone), x - Math.round(age * 0.12), y + Math.round(age * age * 0.028));
    }
  };
  const boat = () => once("the evening ferry", () => { const p = his.pix(49, 9); his.rows(p, 0, 0, FERRY, FERRY_INK); return p; }, null);
  ship = (age, water) => {
    const x = Math.round(view.reduced ? view.w * 0.5 : view.w + 14 - Math.max(0, age - 20) * 0.55);
    if (x < -52) return;
    stamp(boat(), x + view.camX, water + view.camY - 8);
    for (let i = 0; i < 12; i++) if ((i * 5) % 7 < 4) R(view.camX + x + 5 + i * 3, view.camY + water + 2 + (i % 3) * 2, 2, 1, "#ffcf8a");
  };
  const { flags: F } = at;
  const both = [0, 1] as const;
  const crewOf = (...who: Who[]) => who.map((w) => () => crew(w));
  const SEEN: Who[] = [["on", "hips"], ["left", "hips"], ["right", "hips"], ["up", "down"], ["on", "high"], ["on", "wide"], ["on", "down"]];
  const farAhead = Array.from({ length: 9 }, (_, n) => [() => farAt(n), ...(n ? [() => offIt(n)] : [])]);
  const AHEAD = {
    boot: [...farAhead[0], P.boot.frame, P.lorry.frame, ...farAhead[1], ...crewOf(...SEEN)],
    hand: [P.hand.frame, P.digger(false).frame, P.digger(true).frame, ...farAhead[2], ...crewOf(...SEEN)],
    robe: [P.scaffold.frame, P.robe.frame, ...both.flatMap((w) => [0, 1, 2, 3].map((i) => P.net(i, w).frame)), ...[0, 1, 2, 3].map((i) => P.net(i, 2).frame), ...farAhead[3]],
    tablet: [P.tablet.frame, P.pane(1, 34).frame, P.pane(1, -34).frame, ...TURNS.map((v, q) => P.pane(v, 34 - q * 11).frame), ...farAhead[4]],
    shades: [...[1, 0.8, 0.5, 0.22].map((v) => P.shades(v).frame), ...[0, 1, 2].map((v) => P.drum(v).frame), ...farAhead[5], ...crewOf(...SEEN, ["left", "down"], ["left", "wide"], ["left", "high"])],
    crown: [P.diadem.frame, P.cradle.frame, ...P.POINTS.map((a) => P.point(a).frame), ...Array.from({ length: 31 }, (_, i) => P.rod(i * 6).frame), ...farAhead[6]],
    wig: [() => void P.locks(), P.hair(1).frame, ...[0.8, 0.55, 0.35, 0.18].map((v) => P.hair(v).frame), P.beehives.frame, P.garden.frame, ...farAhead[7]],
    arm: [P.sleeve.frame, P.arm.frame, P.lattice.frame, P.mast(false).frame, P.mast(true).frame, ...farAhead[8]],
    himself: (Object.keys(P.SITS) as Sits[]).map((h) => P.sitter(h).frame),
    head: [P.head.frame, P.wreath3.frame, P.wreath.frame],
    beam: [...SEATS.flatMap((heads, i) => heads.map((h) => () => seat(h, i === 1 ? 1 : 0))), () => LEGS_DOWN(0), () => LEGS_DOWN(1), boat]
  };
  return [
    { name: "boot", flag: 0, at: 0.4, own: true, marked: true, half: 100, ends: 130, x: near(F[0], -75), y: () => at.quay + lift(), ahead: AHEAD.boot, draw: told(boots) },
    { name: "hand", flag: 1, at: 0.4, own: true, marked: true, half: 100, ends: 130, x: near(F[1], -34), y: () => at.open + lift() - lowered(), ahead: AHEAD.hand, draw: told(hands) },
    { name: "robe", flag: 2, at: 0.4, own: true, marked: true, half: 74, ends: 124, x: near(F[2], -34), y: () => at.open + lift(), ahead: AHEAD.robe, draw: told(robes) },
    { name: "tablet", flag: 3, at: 0.4, own: true, marked: true, half: 60, ends: 124, x: near(F[3], -34), y: () => at.upper + lift() - (upright() ? 42 : 26), ahead: AHEAD.tablet, draw: told(mirrors) },
    { name: "shades", flag: 4, at: 0.4, own: true, marked: true, half: 100, ends: 100, x: near(F[4], -47), y: () => at.upper + lift(), ahead: AHEAD.shades, draw: told(glasses) },
    { name: "crown", flag: 5, at: 0.4, own: true, marked: true, half: 84, ends: 110, x: near(F[5], -34), y: () => at.upper + lift() - (upright() ? 74 : 20), ahead: AHEAD.crown, draw: told(crowns) },
    { name: "wig", flag: 6, at: 0.4, own: true, marked: true, half: 84, ends: 90, x: near(F[6], -20), y: () => at.roof + 1 + lift(), ahead: AHEAD.wig, draw: told(wigs) },
    { name: "arm", flag: 7, at: 0.4, own: true, marked: true, half: 60, ends: 90, x: near(F[7], -12), y: () => at.roof + lift(), ahead: AHEAD.arm, draw: told(masts) },
    { name: "himself", flag: 8, at: 0.4, own: true, marked: true, get half() { return view.reduced ? 420 : 900; }, ends: 160, x: near(F[8], -88), y: () => at.roof + lift(), ahead: AHEAD.himself, draw: told(himself) },
    { name: "beam", flag: 8, at: 0.4, own: true, marked: true, half: 48, ends: 360, x: 4024, y: () => 96 + lift(), ahead: AHEAD.beam, draw: told(beam) },
    { name: "head", flag: 8, at: 0.4, own: true, marked: true, half: 120, ends: 380, x: near(F[8], 34), y: () => at.roof + lift(), ahead: AHEAD.head, draw: told(heads) }
  ];
}
/** The steps from each flag until the far statue loses the piece: a beat after the near one, and sooner where something is about to come before it. */
const BEAT = [16, 34, 40, 34, 34, 44, 8, 34, 24] as const;
/** The sun's place across the view: as he climbs to the rune, upright, it goes a hand's breadth clear of the hut, so the wreath hangs free round it. */
export function sunX(): number {
  const q = DRESSED.on && upright() ? Math.max(0, Math.min(1, (view.camX - 4040) / 77)) : 0;
  return 0.7 + 0.09 * q * q * (3 - 2 * q);
}
/**
 * Where the evening's warm air over the site has its foot (screen px): where he stands (`him`), as the ground hides its lower edge there. On the scaffold at
 * the end there is nothing under him but air, and the edge went straight across the wreath: while the level is dressed it stays on the roof.
 */
export function airFoot(him: number, roof: number): number {
  return DRESSED.on ? Math.max(him, roof - 7 - view.camYf) : him;
}
/**
 * And under him over the last crossing, where the mast and the far statue stand in the open, it thins away (`y`: the row its own sheet ends at). Its edge
 * was a line across them both: the statue's foot was in two colours. The same steps as the sheet's lowest row has (`wash`), drawn in to nothing. Not over
 * the whole level: it warms the air beside the floors' edges, and those are to be read. For the one there is at the end of the crossing it is a little weaker.
 */
export function airUnder(g: CanvasRenderingContext2D, y: number, colour: string, most: number, side: number, n = 5) {
  const on = DRESSED.on ? Math.max(0, Math.min(1, (view.camX - 3100) / 80)) * 0.85 : 0;
  if (!on) return;
  const foot = sheet("the air's foot", view.w, 30, stepsOf(colour, n, most), (x, r) => {
    const d = Math.hypot(Math.abs(x / view.w - side) * 1.5, (r + 1) / 30) + (wave((x + r * 0.6) / 17, n) - 0.5) * 0.05 + ((x + r * 2) % 4 === 0 ? 0.012 : 0);
    return d >= 1 ? 0 : Math.ceil((1 - d) * n);
  });
  lay(g, foot, 0, y, on, false);
}
/** Where the sun stood in the frame before (screen px): the wreath hangs round it. */
const sunAt = { x: 164, y: 66 };
/** The evening ferry, its lights on. */
const FERRY = [
  "...............l...............l...............",
  "............wwwlwwwwwwwwwwwwwwwwlwww............",
  "............wYwYwYwYwYwYwYwYwYwYwYww............",
  ".......wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww......",
  ".......wYYwYYwYYwYYwYYwYYwYYwYYwYYwYYwYYww......",
  "hhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhhh",
  ".hhyhhyhhyhhyhhyhhyhhyhhyhhyhhyhhyhhyhhyhhyhhh.",
  "...HHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHHH..."
];
const FERRY_INK: Record<string, string> = { l: "#6a5474", w: "#e6cfc8", Y: "#ffd27a", h: "#54486e", y: "#f0b868", H: "#3f3860" };
/** After the rune: it goes by where the statue stood, slowly, on the fjord's own canvas. `water` is the row the hills end on. */
export function ferry(g: CanvasRenderingContext2D, water: number): void {
  const age = DRESSED.on ? since(9, 265 * 16 + 8, 3 * 16) : -1;
  if (age < 0 || !ship) return;
  const was = ctx();
  target(g);
  ship(age, water);
  target(was);
}
let ship: ((age: number, water: number) => void) | null = null;
/** The windows of the tower under him, a row at a time from the top once the rune is his: it is evening in the town. */
export function eveningLights(): void {
  const age = DRESSED.on ? since(9, 265 * 16 + 8, 3 * 16) : -1;
  if (age < 0) return;
  for (let r = 0; r < 24; r++) {
    if (!view.reduced && age < 50 + r * 20) return;
    const row = 12 + r;
    if (r % 3 === 0 || row * 16 > view.camY + view.h) continue;
    for (let c = Math.max(256, Math.floor(view.camX / 16)); c < Math.min(272, (view.camX + view.w) / 16 + 1); c++) {
      if ((c * 5 + r * 7) % 4 < 2) R(c * 16 + 1, row * 16 + 3, 5, 9, (c + r) % 5 ? "#f2b45e" : "#ffd992");
      if ((c * 3 + r * 5) % 5 < 2) R(c * 16 + 9, row * 16 + 3, 6, 9, (c * 3 + r) % 4 ? "#ffcf80" : "#e89a58");
    }
  }
}
let far: ((sun: { x: number; y: number }, horizon: number) => void) | null = null;
