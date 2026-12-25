import { ENEMY as E, PAINT } from "@larshansen/pixelkit/palette";
import * as METRO from "@larshansen/pixelkit/swatches/metro";
import { mix, view } from "@larshansen/pixelkit/paint";
import type { LevelDef } from "./types";

// What Loki has done to Stortinget's station (order 133, ADR 0112): every train goes to Loki, or so its signs say. The name on the board, the T, the
// map of the lines and the mirror by the last platform are all his; at each flag one of them turns back as such a thing does. LOKI is the only word.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;

/** Where the level's own things stand. */
export interface Places {
  /** The lower platforms' floor, and the last one's. */
  floor: number;
  upper: number;
  /** The blue band's colour, and the left of its names, a flag's at a time. */
  band: string;
  names: readonly (readonly number[])[];
}

/** Letters two pixels thick, six by nine; `*` a heart. */
const FONT: Record<string, readonly string[]> = {
  S: [".####.", "##..##", "##....", "##....", ".####.", "....##", "....##", "##..##", ".####."],
  T: ["######", "######", "..##..", "..##..", "..##..", "..##..", "..##..", "..##..", "..##.."],
  O: [".####.", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", "##..##", ".####."],
  R: ["#####.", "##..##", "##..##", "##..##", "#####.", "####..", "##.##.", "##..##", "##..##"],
  I: ["######", "..##..", "..##..", "..##..", "..##..", "..##..", "..##..", "..##..", "######"],
  N: ["##..##", "###.##", "###.##", "######", "######", "##.###", "##.###", "##..##", "##..##"],
  G: [".####.", "##..##", "##....", "##....", "##.###", "##..##", "##..##", "##..##", ".####."],
  E: ["######", "##....", "##....", "##....", "#####.", "##....", "##....", "##....", "######"],
  L: ["##....", "##....", "##....", "##....", "##....", "##....", "##....", "######", "######"],
  K: ["##..##", "##..##", "##.##.", "####..", "###...", "####..", "##.##.", "##..##", "##..##"],
  "*": ["......", ".#..#.", "######", "######", "######", ".####.", "..##..", "......", "......"]
};
const letter = (his: His, p: Pix, ch: string, x: number, y: number, c: string, k = 1, lean = 0) =>
  FONT[ch].forEach((r, j) => [...r].forEach((on, i) => on === "#" && his.fill(p, x + i * k + Math.round(((8 - j) * k) * lean), y + j * k, k, k, c)));

/** His own on enamel, and the station's: letters, and what they are on. */
const NIGHT = "#1c2130";
const STEEL = [METRO.steel, METRO.steelDark] as const;
const CREAM = "#f1ecdd";

const TINY: Record<string, string> = { L: "#..#..#..#..###", O: "####.##.##.####", K: "#.##.###.#.##.#", I: "###.#..#..#.###" };
/** The band's own small names, his until the flag's ring has come: LOKI LOKI, over the station's. */
function renamed(his: His, at: Places, flag: number, floor: number, age: number) {
  if (age < 20)
    for (const nx of at.names[flag]) {
      his.R(nx - 1, floor - 51, 44, 5, at.band);
      for (let n = 0; n < 2; n++) [..."LOKI"].forEach((ch, i) => [...TINY[ch]].forEach((on, k) => on === "#" && his.R(nx + n * 22 + i * 4 + (k % 3), floor - 51 + Math.floor(k / 3), 1, 1, n ? E.plumLight : "#ffffff")));
    }
}

// --- 1. The name ---------------------------------------------------------------------------------------------------------------------------------

/** The station's name on a board of flaps, hung over the platform. It has said LOKI, with hearts; the flaps think again, letter by letter. */
function flaps(his: His, at: Places) {
  const { once, stamp, R, PLAIN } = his;
  const OURS = "STORTINGET";
  const HIS = "***LOKI***";
  const REEL = "NEGIROTS";
  const CW = 11;
  const W = 10 * CW + 6;
  const box = () =>
    once("a board of flaps", () => {
      const p = his.pix(W, 24);
      his.fill(p, 0, 0, W, 24, STEEL[1]), his.fill(p, 0, 0, W, 1, STEEL[0]), his.fill(p, 2, 2, W - 4, 20, "#10131c");
      return p;
    }, null);
  /** One flap: a letter, how it is lit (his, the station's, or going by), the seam across it. */
  const flap = (ch: string, how: 0 | 1 | 2) =>
    once(`a flap ${ch} ${how}`, () => {
      const p = his.pix(CW - 1, 18);
      his.fill(p, 0, 0, CW - 1, 18, how === 0 ? E.plumDark : NIGHT);
      letter(his, p, ch, 2, 5, how === 0 ? (ch === "*" ? E.plumLight : E.hotPink) : how === 1 ? CREAM : "#59627a");
      his.fill(p, 0, 9, CW - 1, 1, how === 0 ? "#5a1f58" : "#10131c");
      return p;
    }, null);
  const ENDS = 60;
  return {
    ends: ENDS,
    ahead: [box, ...[..."LOKI*"].map((c) => () => flap(c, 0)), ...[...new Set(OURS)].flatMap((c) => [() => flap(c, 1), () => flap(c, 2)])],
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x) - W / 2;
      const top = y - 122;
      renamed(his, at, 0, y, age);
      for (const wx of [X + 14, X + W - 15]) R(wx, top - 40, 1, 40, STEEL[1]);
      stamp(box(), X, top);
      for (let i = 0; i < 10; i++) {
        const [cx, stop] = [X + 3 + i * CW, 8 + i * 2.6];
        const cy = top + 3;
        if (age < i * 0.5) {
          // (Now and then one of the hearts turns over, and is a heart again.)
          const over = age < 0 && !view.reduced && HIS[i] === "*" && Math.floor(t / 7) % 60 === i * 3;
          stamp(flap(HIS[i], 0), cx, cy);
          if (over) R(cx, cy + 7, CW - 1, 4, E.plum);
        } else if (age >= stop || age >= PLAIN) stamp(flap(OURS[i], 1), cx, cy);
        else {
          const k = Math.floor((age - i) / 5);
          stamp(flap(REEL[(k + i * 3) % 8], 2), cx, cy);
          // The flap on its way down.
          const f = (age - i) % 5;
          if (f < 2) R(cx, cy + 4 + f * 6, CW - 1, 2, "#2b3246");
        }
      }
      his.glow(X + 3, top + 3, W - 6, 18, "soft");
    }
  };
}

// --- 2. The T ------------------------------------------------------------------------------------------------------------------------------------

/** The T on its bolt: a pair of lips, as large as they come. They blow a kiss, and the sign swings round on its bolt until it is a T. */
function tee(his: His, at: Places) {
  const { once, stamp, star, R, PLAIN } = his;
  const S = 36;
  const face = (kind: "grin" | "kiss" | "oh" | "T", wide: number) =>
    once(`the T ${kind} ${wide}`, () => {
      const p = his.pix(S, S);
      const c = S / 2 - 0.5;
      const lip = kind === "T" ? null : his.lips(kind);
      for (let y = -16; y <= 16; y++)
        for (let x = -16; x <= 16; x++) {
          const d = Math.hypot(x, y);
          if (d > 16.3) continue;
          let col: string = d > 12.6 ? (kind === "T" ? (x + y < -12 ? mix(PAINT.tbane, "#ffffff", 0.3) : PAINT.tbane) : x + y < -10 ? E.plumLight : E.hotPink) : kind === "T" ? "#f6f7f5" : "#ffe3ef";
          if (kind === "T" && ((y >= -8 && y < -4 && Math.abs(x) <= 8) || (y >= -8 && y < 9 && Math.abs(x) <= 2))) col = PAINT.tbane;
          if (lip) {
            const [u, v] = [Math.floor((x + 13) / 2), Math.floor((y + 8) / 2)];
            const l = u >= 0 && v >= 0 && u < lip.w && v < lip.h ? lip.c[v * lip.w + u] : null;
            if (l) col = l;
          }
          his.put(p, c + (x * wide) / 12, c + y, col);
        }
      return p;
    }, NIGHT);
  const ENDS = 56;
  return {
    ends: ENDS,
    ahead: [() => face("grin", 12), () => face("kiss", 12), () => face("oh", 12), ...[12, 9, 6, 2].flatMap((w) => [() => face("T", w), () => face("kiss", w)])],
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x);
      const cy = y - 100;
      R(X - 1, cy - 60, 2, 45, STEEL[1]), R(X - 1, cy - 60, 1, 45, STEEL[0]);
      renamed(his, at, 1, y, age);
      const show = (k: ReturnType<typeof face>) => stamp(k, X - S / 2, cy - S / 2);
      if (age < 0) show(face(view.reduced || t % 150 > 22 ? "grin" : "kiss", 12));
      else if (age < 5) show(face("oh", 12));
      else if (age < 12) show(face("kiss", 12));
      else if (age >= ENDS || age >= PLAIN) show(face("T", 12));
      else {
        // Three halves of a turn, slower and slower.
        const q = (age - 12) / (ENDS - 12);
        const turn = 1.5 * (1 - (1 - q) * (1 - q));
        const c = Math.abs(Math.cos(turn * Math.PI * 2));
        show(face(Math.floor(turn * 2 + 0.5) % 2 ? "T" : "kiss", c > 0.86 ? 12 : c > 0.6 ? 9 : c > 0.3 ? 6 : 2));
      }
      R(X - 2, cy - 18, 4, 3, STEEL[0]);
      // The kiss itself, off down the platform.
      const k = age - 5;
      if (k >= 0 && k < 44) {
        const h = Math.round(1 + Math.min(3, k * 0.2));
        const [hx, hy] = [Math.round(X + 14 + k * 1.7), Math.round(cy - k * 0.5 + Math.sin(k * 0.2) * 3)];
        R(hx - h, hy - h + 1, h, h, E.hotPink), R(hx + 1, hy - h + 1, h, h, E.hotPink);
        for (let j = 0; j <= h; j++) R(hx - h + j, hy + 1 + j, (h - j) * 2 + 1, 1, E.hotPink);
        if (k < 6) star(X + 16, cy, k, 4);
      }
      his.glow(X - 12, cy - 12, 24, 24, "soft");
    }
  };
}

// --- 3. The map ----------------------------------------------------------------------------------------------------------------------------------

/** The five lines, as the city has them, and as he has: every one of them bent into his own profile, hair and shades and all. */
const LINES: readonly { ink: string; net: readonly (readonly [number, number])[]; him: readonly (readonly [number, number])[] }[] = [
  { ink: "#2f9ad0", net: [[8, 7], [17, 16], [27, 27], [54, 27], [68, 40], [84, 44]], him: [[62, 13], [64, 20], [63, 23], [73, 31], [66, 33], [70, 36], [66, 39], [70, 42], [66, 45], [66, 50], [56, 53]] },
  { ink: "#d9822e", net: [[5, 25], [16, 25], [27, 30], [54, 30], [66, 20], [80, 8]], him: [[64, 14], [60, 4], [50, 8], [43, 2], [35, 9], [23, 4], [23, 15], [10, 17], [18, 25], [6, 33], [17, 38], [9, 48], [24, 47], [27, 54]] },
  { ink: "#8a5f96", net: [[6, 48], [16, 40], [27, 33], [54, 33], [62, 42], [62, 54]], him: [[60, 15], [48, 14], [39, 13], [31, 20], [33, 28], [24, 32], [31, 38], [27, 45], [36, 50], [40, 54]] },
  { ink: "#2a4f8f", net: [[27, 24], [27, 14], [36, 8], [48, 8], [56, 15], [54, 24], [27, 24]], him: [[42, 22], [66, 21], [66, 28], [57, 30], [53, 24], [50, 29], [44, 28], [42, 22]] },
  { ink: "#4a9a5c", net: [[36, 11], [45, 11], [58, 24], [70, 30], [86, 28]], him: [[65, 47], [57, 48], [48, 44], [44, 36], [41, 32], [38, 36], [41, 40]] }
];
function lines(his: His, at: Places) {
  const { once, stamp, star, clamp, R, PLAIN } = his;
  const W = 96;
  const H = 64;
  const N = 60;
  /** `n` places evenly along a line. */
  const spread = (pts: readonly (readonly [number, number])[]) => {
    const far = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    const all = far.reduce((a, b) => a + b, 0);
    return Array.from({ length: N + 1 }, (_, k) => {
      let d = (all * k) / N;
      let i = 0;
      while (i < far.length - 1 && d > far[i]) d -= far[i++];
      const q = clamp(d / far[i]);
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * q, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * q] as const;
    });
  };
  /** The map with its lines `q` of the way home (in eighths: 0 his, 8 the city's, over 8 a little too far). */
  const map = (q: number) =>
    once(`the map of the lines ${q}`, () => {
      const p = his.pix(W, H);
      his.fill(p, 0, 0, W, H, STEEL[1]), his.fill(p, 0, 0, W, 1, STEEL[0]), his.fill(p, 2, 2, W - 4, H - 4, "#efe9d8");
      // The fjord, for whoever knows the map.
      if (q >= 8) for (let y = 0; y < 14; y++) his.fill(p, 18 + Math.abs(y - 6), H - 3 - y, 30 - y * 1.6, 1, "#c9dbe0");
      for (const l of LINES) {
        const [a, b] = [spread(l.him), spread(l.net)];
        const k = q / 8;
        for (let i = 0; i < N; i++)
          for (let s = 0; s < 1; s += 0.25) {
            const go = (j: 0 | 1) => (a[i][j] + (a[i + 1][j] - a[i][j]) * s) * (1 - k) + (b[i][j] + (b[i + 1][j] - b[i][j]) * s) * k;
            his.fill(p, Math.round(go(0) + 1), Math.round(go(1) + 2), 2, 2, l.ink);
          }
      }
      // His glasses are filled in, and his lips; the city has its stations.
      if (q === 0) {
        for (let y = 0; y < 7; y++) his.fill(p, 45 + (y > 4 ? 1 : 0), 25 + y - 1, 7 - (y > 4 ? 3 : 0), 1, y < 3 ? E.plumDark : E.plum), his.fill(p, 57 + (y > 4 ? 2 : 0), 24 + y - 1, 9 - (y > 4 ? 3 : 0), 1, y < 3 ? E.plumDark : E.plum);
        his.fill(p, 68, 38, 4, 3, E.hotPink), his.fill(p, 67, 41, 4, 3, E.hotPink);
      }
      if (q === 8) for (const l of LINES) for (const [x, y] of l.net) his.fill(p, x, y + 1, 4, 4, "#39404e"), his.fill(p, x + 1, y + 2, 2, 2, "#ffffff");
      return p;
    }, null);
  const ENDS = 80;
  /** Back they spring: slowly from his face, past where they belong, and back. */
  const PATH = [0, 1, 0, 2, 4, 7, 9, 10, 9, 7, 8] as const;
  return {
    ends: ENDS,
    ahead: [...new Set(PATH)].map((q) => () => map(q)),
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x) - W / 2;
      const top = y - 128;
      renamed(his, at, 2, y, age);
      for (const wx of [X + 12, X + W - 13]) R(wx, top - 40, 1, 40, STEEL[1]);
      const n = age < 0 ? 0 : age >= ENDS || age >= PLAIN ? 10 : Math.min(10, Math.floor(age / 5));
      stamp(map(PATH[n]), X, top);
      if (age < 0 && !view.reduced && t % 180 < 12) star(X + 62, top + 26, t % 180, 5);
      // The pink of his lips and his glasses comes off as they go.
      if (age >= 6 && age < 46) for (let i = 0; i < 8; i++) R(X + 48 + i * 3 + Math.round((i - 4) * (age - 6) * 0.12), top + 30 + (i % 3) * 5 + Math.round((age - 6) ** 2 * 0.05), 2, 2, i % 2 ? E.plum : E.hotPink);
      his.glow(X + 2, top + 2, W - 4, H - 4, "soft");
    }
  };
}

// --- 4. The mirror ---------------------------------------------------------------------------------------------------------------------------------

/** A mirror with lamps round it, as in a dressing room; his name across it in lipstick, his hair on the shelf. A cloth on a pole wipes it, there and back. */
function mirror(his: His, at: Places) {
  const { once, stamp, star, clamp, R, PLAIN } = his;
  const W = 98;
  const H = 44;
  const BULBS = [...Array.from({ length: 9 }, (_, i) => [6 + i * 10.75, 3] as const), ...[0, 1, 2].flatMap((i) => [[3, 13 + i * 9] as const, [W - 4, 13 + i * 9] as const])];
  const glass = (mine: boolean) =>
    once(`a mirror ${mine}`, () => {
      const p = his.pix(W, H);
      his.fill(p, 0, 0, W, H, mine ? E.plum : "#7c8a94"), his.fill(p, 0, 0, W, 1, mine ? E.plumLight : "#b9c4ca");
      for (let y = 7; y < H - 5; y++)
        for (let x = 7; x < W - 7; x++) {
          const s = (x + y) % 46;
          his.put(p, x, y, s < 5 || (s > 8 && s < 10) ? "#dbe9ec" : y > H - 16 ? "#9db1b8" : "#b4c8ce");
        }
      return p;
    }, NIGHT);
  const name = () =>
    once("his name in lipstick", () => {
      const p = his.pix(W, H);
      [..."LOKI"].forEach((ch, i) => (letter(his, p, ch, 11 + i * 18, 10 + (i % 2) * 2, "#c21f72", 2, 0.12), letter(his, p, ch, 10 + i * 18, 9 + (i % 2) * 2, E.hotPink, 2, 0.12)));
      his.fill(p, 14, 33, 62, 2, E.hotPink);
      return p;
    }, null);
  const CROP = { up: 11, side: 13, down: 6, big: 1 };
  const hair = (deg: number) => once(`his hair on the shelf ${deg}`, () => (deg ? his.soft(his.looseWig(40, CROP, deg)) : his.looseWig(40, CROP, 0)));
  const ENDS = 104;
  return {
    ends: ENDS,
    ahead: [() => glass(true), () => glass(false), name, ...[0, 30, 60, 90].map((d) => () => hair(d))],
    draw(x: number, y: number, age: number) {
      const X = Math.round(x) - W / 2;
      const top = y - 80;
      renamed(his, at, 3, y, age);
      const calm = age >= ENDS || age >= PLAIN;
      const mine = age < 46;
      stamp(glass(mine), X, top);
      BULBS.forEach(([bx, by], i) => {
        const lit = mine ? age < 24 + i * 1.2 : calm || age > 50 + i * 2;
        R(X + Math.round(bx) - 1, top + by - 1, 4, 4, lit ? (mine ? "#ffd7ea" : "#ffe9c4") : "#8a8f98");
        R(X + Math.round(bx), top + by, 2, 2, lit ? "#ffffff" : "#a6abb2");
        if (lit) his.glow(X + Math.round(bx) - 1, top + by - 1, 4, 4, "lamp");
      });
      // Two strokes: the upper half going, the lower half coming back.
      const [a, b] = [clamp((age - 3) / 15), clamp((age - 19) / 15)];
      if (age < 34) {
        const g = name();
        const runs = g.runs;
        const [cut, back] = [7 + a * (W - 14), W - 7 - b * (W - 14)];
        for (let i = 0; i < runs.length; i += 4) {
          let [x0, x1] = [runs[i], runs[i] + runs[i + 2]];
          if (runs[i + 1] < 23) x0 = Math.max(x0, Math.ceil(cut));
          else x1 = Math.min(x1, Math.floor(back));
          if (x1 > x0) R(X + x0, top + runs[i + 1], x1 - x0, 1, g.ink[runs[i + 3]]);
        }
        if (age >= 2) {
          const upper = age < 19;
          const cx = Math.round(X + (upper ? cut : back));
          const cy = top + (upper ? 7 : 23);
          R(cx - 3, cy, 6, upper ? 16 : 16, "#e7dfcc"), R(cx - 3, cy, 2, upper ? 16 : 16, "#fbf6e8"), R(cx + 2, cy, 1, upper ? 16 : 16, "#b9ae96");
          R(cx - 1, cy + 16, 2, 50 - (upper ? 0 : 16), "#a48158");
        }
      }
      if (age > 34 && age < 43) star(X + 70, top + 18, age - 34, 6, "#ffffff");
      // The shelf, and what is on it: his hair, and then somebody's coffee and the paper.
      R(X - 4, top + H, W + 8, 3, STEEL[1]), R(X - 4, top + H, W + 8, 1, STEEL[0]);
      if (age < 0) stamp(hair(0), X + W - 30, top + H - 30);
      else if (age < 60) {
        const k = Math.max(0, age - 22);
        stamp(hair([0, 30, 60, 90][Math.min(3, Math.floor(k / 7))]), Math.round(X + W - 30 + k * 1.5), Math.round(top + H - 30 - k * 0.8 + k * k * 0.11));
      }
      if (age >= 74) {
        const h = calm ? 0 : Math.round((1 - clamp((age - 74) / 14)) * 9);
        R(X + W - 22, top + H - 7 + h, 6, 7 - h, "#f4f1e8"), R(X + W - 16, top + H - 5 + h, 2, Math.max(0, 3 - h), "#d4d3cc");
        R(X + 10, top + H - 3 + Math.min(3, h), 16, Math.max(0, 3 - h), "#e4e0d2"), R(X + 10, top + H - 2 + Math.min(2, h), 16, h ? 0 : 1, "#a9a698");
      }
    }
  };
}

// --- The list ----------------------------------------------------------------------------------------------------------------------------------------

/** Stortinget, flag by flag: the name, the T, the map, the mirror. */
export function hisStortinget(his: His, at: Places): ReturnType<NonNullable<LevelDef["art"]["dressed"]>> {
  return [
    { name: "flaps", flag: 0, at: 1, x: 1446, y: at.floor, half: 460, ...flaps(his, at) },
    { name: "tee", flag: 1, at: 1, x: 2194, y: at.floor, half: 150, ...tee(his, at) },
    { name: "map", flag: 2, at: 1, x: 2600, y: at.floor, half: 180, ...lines(his, at) },
    { name: "mirror", flag: 3, at: 1, x: 3926, y: at.upper, half: 250, ...mirror(his, at) }
  ];
}
