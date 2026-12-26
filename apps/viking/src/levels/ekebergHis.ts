import { ENEMY as E } from "@larshansen/pixelkit/palette";
import { ctx, view } from "@larshansen/pixelkit/paint";
import { crown } from "../alive/crown";
import type { LevelDef } from "./types";

// What Loki has done to Ekeberg (order 136, ADR 0112): the hill screams. Not in fear, as people do for a star: hands to the cheeks, mouth open, hearts for
// eyes, all of them turned the same way, toward the railing over the town. One spruce at the first flag, a whole crowd at the fifth; at each flag they
// fall silent as such a crowd does, one of them always a little late. At the last flag stands the one they scream for (`show/railing.ts`), and then it is
// his turn. The sculptures he can stand on, and the sheep, are left out of it (ADR 0044). There are no words.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;
type Worns = ReturnType<NonNullable<LevelDef["art"]["dressed"]>>;

/** Where the level's own things stand. */
export interface Places {
  /** The ground: the park's, the bank's, and the terrace's by the restaurant. */
  park: number;
  bank: number;
  terrace: number;
  /** The hill's own leaves as they are seen far off in the evening, dark to light. */
  leaves: readonly string[];
}

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};

// --- Somebody who screams ----------------------------------------------------------------------------------------------------------------------

/** Scream (in two pictures), struck dumb, a look to each side, a cough, a face that would rather not be there; and none, a tree or a lamp like any other. */
type Mood = "scream" | "more" | "stop" | "left" | "right" | "cough" | "shy" | "plain";
interface Fan {
  kind: "spruce" | "birch" | "oak" | "lamp";
  /** How wide and how tall it is without its arms, and its own chance. */
  w: number;
  h: number;
  seed: number;
  /** Further back in the crowd: darker. */
  back?: boolean;
  /** What each hand does as it screams: at the cheek, or up over its head, or out to the side for somebody else's. */
  hands?: readonly ["cheek" | "up" | "out", "cheek" | "up" | "out"];
  /** The lamp is lit. */
  lit?: boolean;
}

const RIM = "#1d1a2b";
const RAMPS = {
  spruce: ["#1f2c38", "#2b3f45", "#3c564f", "#567058", "#86935f"],
  birch: ["#434d31", "#58663b", "#707f47", "#8c9754", "#b3b573"],
  oak: ["#33402f", "#425035", "#55643e", "#6a7646", "#858857"]
} as const;
const IRON = ["#22242f", "#343845", "#4d5361", "#7d8494"] as const;
/** The dark of a mouth, its tongue; the white of an eye. */
const [THROAT, TONGUE, WHITE] = ["#3a1030", E.magenta, "#f4efe6"];
const HEARTS = {
  big: [".HH.HH.", "HWHHHHH", "HHHHHHH", ".HHHHH.", "..HHH..", "...H..."],
  small: [".H.H.", "HWHHH", ".HHH.", "..H.."]
} as const;
const INKS = { H: E.hotPink, W: "#ffd0e4", w: WHITE, k: RIM, p: "#c9747f" } as const;

/** A body without a face; its middle at `cx`, its foot's row `foot`. Gives where the face is: its middle, the eyes' row, the mouth's, and half the face's width. */
function body(his: His, p: Pix, f: Fan, cx: number, foot: number): { x: number; eyes: number; mouth: number; side: number } {
  const top = foot - f.h;
  const dim = (k: number) => Math.max(0, k - (f.back ? 1 : 0));
  if (f.kind === "lamp") {
    const [w, h] = [f.w, 21];
    his.fill(p, cx - 1, top + h, 3, f.h - h, IRON[1]), his.fill(p, cx - 1, top + h, 1, f.h - h, IRON[3]);
    his.fill(p, cx - 3, foot - 5, 7, 5, IRON[1]), his.fill(p, cx - 3, foot - 5, 7, 1, IRON[2]), his.fill(p, cx - 2, top + h + 12, 5, 2, IRON[2]);
    const half = (w - 1) / 2;
    his.fill(p, cx, top - 2, 1, 2, IRON[2]);
    for (let i = 0; i < 4; i++) his.fill(p, cx - 2 - i * 2, top + i, 5 + i * 4, 1, i ? IRON[1] : IRON[2]);
    his.fill(p, cx - half, top + 4, w, 1, IRON[3]);
    // The glass, a little narrower toward its foot.
    for (let y = 0; y < 14; y++) {
      const n = half - Math.floor(y / 5);
      his.fill(p, cx - n, top + 5 + y, n * 2 + 1, 1, IRON[1]);
      his.fill(p, cx - n + 1, top + 5 + y, n * 2 - 1, 1, f.lit ? (y < 3 ? "#ffe6b0" : "#ffd9a0") : y < 3 ? "#a9a3a4" : "#8d8690");
    }
    his.fill(p, cx - half + 2, top + 19, w - 4, 2, IRON[2]);
    return { x: cx + 1, eyes: top + 6, mouth: top + 15, side: half };
  }
  if (f.kind === "spruce") {
    const r = RAMPS.spruce;
    his.fill(p, cx - 2, foot - 6, 4, 6, "#3a2a2c"), his.fill(p, cx + 1, foot - 6, 1, 6, "#6b4a42");
    const tall = f.h - 4;
    const tier = tall / (f.h > 48 ? 7 : 5);
    for (let y = 0; y < tall; y++) {
      const [d, part] = [y / tall, (y % tier) / tier];
      const half = 0.8 + (f.w / 2) * (d * 0.8 + part * 0.2 * (0.3 + d));
      for (let x = -Math.ceil(half); x <= half; x++) {
        // Each bough ends in points, and hangs a little over the one under it.
        if (Math.abs(x) > half - rnd(x * 3 + f.seed, Math.floor(y / 2)) * 2.4 * d) continue;
        const u = x / half;
        const n = rnd(x + f.seed * 17, y);
        const lit = 1.7 + (u > 0.45 ? 1 : 0) - (u < -0.4 ? 0.8 : 0) + (part < 0.28 ? 0.8 : 0) - (part > 0.78 ? 1.2 : 0) + (n > 0.86 ? 1 : n < 0.16 ? -0.8 : 0);
        his.put(p, cx + x, top + y, r[dim(Math.max(0, Math.min(4, Math.round(lit))))]);
      }
    }
    // (At the back they stand on their toes: the face is over the ones in front.)
    if (f.back) return { x: cx + 2, eyes: top + Math.round(f.h * 0.35), mouth: top + Math.round(f.h * 0.56), side: 9 };
    return { x: cx + 2, eyes: top + Math.round(f.h * 0.41), mouth: top + Math.round(f.h * 0.7), side: f.h > 48 ? 11 : 8 };
  }
  // A crown of leaves on a trunk.
  const birch = f.kind === "birch";
  const high = Math.round(f.h * (birch ? 0.68 : 0.74));
  const [bark, dark, light] = birch ? ["#cfc6c0", "#4a4450", "#ece2d6"] : ["#4b3733", "#33272b", "#7a574a"];
  const t = birch ? 4 : 8;
  his.fill(p, cx - t / 2, top + high - 8, t, f.h - high + 8, bark), his.fill(p, cx + t / 2 - 1, top + high - 8, 1, f.h - high + 8, light), his.fill(p, cx - t / 2, top + high - 8, 1, f.h - high + 8, dark);
  for (let y = top + high - 4; y < foot; y += birch ? 5 : 4) his.fill(p, cx - t / 2 + (y % 2), y, birch ? 2 : 3, 1, dark);
  const g = crown(f.w, high, f.seed, { clump: birch ? 0.8 : 1, open: 0.3 });
  const r = RAMPS[f.kind];
  // (The crown is lit from its upper left; here the fire is on the right.)
  for (let y = 0; y < high; y++) for (let x = 0; x < f.w; x++) if (g[y * f.w + f.w - 1 - x] >= 0) his.put(p, cx - (f.w >> 1) + x, top + y, r[dim(g[y * f.w + f.w - 1 - x])]);
  return { x: cx + 2, eyes: top + Math.round(high * 0.3), mouth: top + Math.round(high * 0.7), side: 11 };
}

/** A hand, flat, its fingers up; `c` its two tones. */
function hand(his: His, p: Pix, x: number, y: number, c: readonly [string, string], small: boolean) {
  const rows = small ? ["m.m", "mmn", "mmn", ".n."] : ["m.m.m", "m.m.m", "mmmmn", "mmmmn", "mmmnn", ".nnn."];
  const [w, h] = [rows[0].length, rows.length];
  const [X, Y] = [Math.round(x - w / 2), Math.round(y - h / 2)];
  // Its own dark round it, or it is lost against the leaves.
  for (let j = -1; j <= h; j++) for (let i = -1; i <= w; i++) if ((i >= 0 && i < w) !== (j < 0 || j === h) || (i >= 0 && i < w)) his.put(p, X + i, Y + j, RIM);
  his.rows(p, X, Y, rows, { m: c[0], n: c[1] });
}
/** A thin arm from (x0, y0) by an elbow to (x1, y1). */
function arm(his: His, p: Pix, x0: number, y0: number, ex: number, ey: number, x1: number, y1: number, c: string, thick: number) {
  for (const [rim, k] of [[RIM, thick + 2], [c, thick]] as const)
    for (const [ax, ay, bx, by] of [[x0, y0, ex, ey], [ex, ey, x1, y1]] as const) {
      const n = Math.max(Math.abs(bx - ax), Math.abs(by - ay), 1);
      for (let i = 0; i <= n; i++) his.fill(p, Math.round(ax + ((bx - ax) * i) / n - k / 2 + 0.5), Math.round(ay + ((by - ay) * i) / n - k / 2 + 0.5), k, k, rim);
    }
}

/** Room round a body for its arms. */
const PAD = 16;
/** Somebody, in a mood: a picture as wide as it is and `PAD` more each way, its foot on its last row. */
function somebody(his: His, f: Fan, mood: Mood) {
  return his.once(`somebody ${f.kind} ${f.w} ${f.h} ${f.seed} ${f.back ? "b" : ""}${f.lit ? "l" : ""} ${f.hands ?? ""} ${mood}`, () => {
    const W = (f.w >> 1) * 2 + PAD * 2;
    const p = his.pix(W, f.h + PAD);
    const cx = W >> 1;
    const at = body(his, p, f, cx, f.h + PAD);
    if (mood === "plain") return p;
    const small = f.kind === "lamp" || f.h <= 48;
    const loud = mood === "scream" || mood === "more";
    const tone: readonly [string, string] = f.kind === "lamp" ? [IRON[3], IRON[2]] : [RAMPS[f.kind][4], RAMPS[f.kind][3]];
    const wood = f.kind === "lamp" ? IRON[2] : f.kind === "birch" ? "#cfc6c0" : "#6b4a42";
    const { x, eyes, mouth, side } = at;
    // The mouth, then the eyes.
    const [rx, ry] = loud ? (small ? [2.6, mood === "more" ? 3 : 3.7] : [4.6, mood === "more" ? 5.4 : 6.6]) : [small ? 1.4 : 2, small ? 1.6 : 2.6];
    if (loud || mood === "stop") {
      for (let j = -9; j <= 9; j++)
        for (let i = -7; i <= 7; i++) {
          const d = (i / rx) ** 2 + (j / ry) ** 2;
          const o = (i / (rx + 1)) ** 2 + (j / (ry + 1)) ** 2;
          if (o <= 1) his.put(p, x + i, mouth + j, d > 1 ? RIM : loud && j > ry * 0.25 ? TONGUE : THROAT);
        }
    } else if (mood !== "cough") {
      // A dark line, and the light on the lip under it, so it is seen on a dark tree too.
      const line = mood === "shy" ? ["kk..kk", "llkkll", "..ll.."] : small ? ["kkk", "lll"] : ["kkkkk", "lllll"];
      his.rows(p, x - 3 + (mood === "right" ? 2 : 0), mouth, line, { k: RIM, l: tone[0] });
    }
    const gap = 1;
    if (loud) {
      const h = small ? HEARTS.small : HEARTS.big;
      const n = h[0].length;
      for (const X of [x - n - (gap >> 1), x + gap]) {
        for (const [dx, dy] of [[-1, 0], [1, 0], [0, -1], [0, 1]] as const) h.forEach((r, j) => [...r].forEach((c, i) => c !== "." && his.put(p, X + i + dx, eyes + j + dy, RIM)));
        his.rows(p, X, eyes, h, INKS);
      }
    } else {
      const n = small ? 3 : 5;
      for (const [k, X] of [x - n - 1, x + 1].entries()) {
        if (mood === "cough") {
          // (Shut tight, in the light tone of its leaves.)
          his.rows(p, X, eyes + 1, k ? ["..k", ".k.", "k..", ".k.", "..k"].slice(small ? 1 : 0, small ? 4 : 5) : ["k..", ".k.", "..k", ".k.", "k.."].slice(small ? 1 : 0, small ? 4 : 5), { k: WHITE });
          continue;
        }
        his.fill(p, X - 1, eyes, n + 2, n + 1, RIM);
        his.fill(p, X, eyes + (mood === "shy" ? 2 : 1), n, n - (mood === "shy" ? 2 : 1), WHITE);
        const look = mood === "left" ? 0 : mood === "right" ? n - 2 : (n - 2) >> 1;
        his.fill(p, X + look, eyes + (mood === "shy" ? n - 2 : (n >> 1) + (small ? 0 : -1) + 1), small ? 1 : 2, small ? 1 : 2, RIM);
      }
      // Hot in the face.
      if (mood === "shy" || mood === "cough") for (const X of [x - side + 1, x + side - (small ? 3 : 4)]) his.fill(p, X, mouth - 2, small ? 2 : 3, small ? 1 : 2, INKS.p);
    }
    // The hands.
    const low = mouth + (small ? 5 : 9);
    for (const [k, s] of [-1, 1].entries()) {
      const does = loud ? (f.hands?.[k] ?? "cheek") : mood === "cough" && k === 1 ? "cough" : mood === "stop" ? "half" : "down";
      const reach = side + (small ? 1 : 2);
      const [hx, hy] = does === "cheek" ? [x + s * (rx + (small ? 2.6 : 4)), mouth + (mood === "more" ? 1 : 0)] : does === "up" ? [x + s * (reach + 3), eyes - (small ? 9 : 16)] : does === "out" ? [cx + s * ((f.w >> 1) + 9), mouth + 2] : does === "cough" ? [x + 1, mouth] : does === "half" ? [x + s * reach, mouth + (small ? 3 : 6)] : [x + s * (reach + 1), low + (small ? 3 : 6)];
      const from = [cx + s * (f.kind === "lamp" ? 1 : reach - 2), f.kind === "lamp" ? low + 4 : low + (small ? 2 : 4)] as const;
      arm(his, p, from[0], from[1], does === "up" ? cx + s * (reach + 6) : (from[0] + hx) / 2 + s * (small ? 2 : 3), does === "up" ? mouth : (from[1] + hy) / 2 + 2, hx, hy + (small ? 2 : 3), wood, small ? 1 : 2);
      hand(his, p, hx, hy, tone, small);
    }
    return p;
  }, f.back ? null : RIM);
}
/** Somebody, standing with the foot at (x, y); `up`, off the ground. */
const stand = (his: His, f: Fan, mood: Mood, x: number, y: number, up = 0) => his.stamp(somebody(his, f, mood), Math.round(x) - ((f.w >> 1) + PAD), Math.round(y - up) - f.h - PAD);
const all = (his: His, f: Fan, moods: readonly Mood[] = ["scream", "more", "stop", "left", "right", "cough", "shy", "plain"]) => moods.map((m) => () => somebody(his, f, m));

/** Up and down where it stands, not quite in time with the next one. */
const beat = (t: number, phase: number) => t * 0.105 + phase;
const hop = (t: number, phase: number, most = 3) => (view.reduced ? 0 : Math.abs(Math.sin(beat(t, phase))) * most);
const voice = (t: number, phase: number): Mood => (!view.reduced && Math.floor(beat(t, phase) / Math.PI) % 2 ? "more" : "scream");
/** What a mood is at an age: the last of the list that has begun. */
const moodAt = (age: number, list: readonly (readonly [number, Mood])[]): Mood => list.reduce<Mood>((m, [from, to]) => (age >= from ? to : m), "scream");

/** A heart that goes up from (x, y) and off toward the railing, one every second or so. */
function hearts(his: His, x: number, y: number, t: number, phase: number) {
  if (view.reduced) return;
  const k = (t + phase) % 78;
  if (k > 60) return;
  const heart = his.once("a heart in the air", () => {
    const p = his.pix(7, 6);
    his.rows(p, 1, 1, HEARTS.small, INKS);
    return p;
  }, RIM);
  const g = ctx();
  const a = g.globalAlpha;
  g.globalAlpha = a * (k < 8 ? k / 8 : k > 40 ? (60 - k) / 20 : 1);
  his.stamp(heart, Math.round(x + k * 0.55 + Math.sin(k * 0.16) * 2) - 3, Math.round(y - k * 0.5) - 3);
  g.globalAlpha = a;
}
/** Its breath, twice: a cough into its hand. */
function puff(his: His, x: number, y: number, k: number) {
  if (k < 0 || k > 12 || view.reduced) return;
  const r = 1 + Math.floor(k / 3);
  for (const [dx, dy] of [[0, 0], [3, -2], [4, 2]] as const) his.R(Math.round(x + dx + k * 0.8), Math.round(y + dy - k * 0.2), r > 3 ? 1 : 2, r > 2 ? 1 : 2, "#cfc6c0");
}
/** Leaves or needles that let go: `n` of them, from (x, y) down `h`. */
function fallen(his: His, x: number, y: number, h: number, k: number, n: number, c: readonly string[]) {
  if (k < 0 || view.reduced) return;
  for (let i = 0; i < n; i++) {
    const d = (k - i * 2) * (0.7 + rnd(i, 3) * 0.5);
    if (d > 0 && d < h) his.R(Math.round(x + (rnd(i, 1) - 0.5) * 30 + Math.sin(d * 0.2 + i) * 3 + d * 0.15), Math.round(y + d), 2, 1, c[i % c.length]);
  }
}

const BIRD = [["....bb..", "...bBBkk", "t.bbbb..", ".tbwwb..", "..bbb...", "...f.f.."], ["....bbkk", "...bBB..", "t.bbbb..", ".tbwwb..", "..bbb...", "...f.f.."], ["w......w", ".ww..ww.", "..bbbbbk", "...bbb..", "..t.....", "........"], ["........", "........", "..bbbbbk", ".wwbbw..", "ww.t.ww.", "........"]] as const;
const BLACK = { b: "#2b2724", B: "#3a3531", k: "#a09a6a", t: "#1d1b19", f: "#3a3531", w: "#34302c" } as const;
const bird = (his: His, k: number) =>
  his.once(`the hill's blackbird ${k}`, () => {
    const p = his.pix(10, 8);
    his.rows(p, 1, 1, BIRD[k], BLACK);
    return p;
  }, null);
const FLIES = 34;
/** The blackbird comes back, and sits on (x, y): `k` steps since it set out. */
function blackbird(his: His, x: number, y: number, k: number, t: number) {
  if (k < 0) return;
  if (k >= FLIES || view.reduced) return void his.stamp(bird(his, view.reduced || Math.floor(t / 70) % 3 ? 0 : 1), x - 5, y - 7);
  const q = 1 - his.smooth(k / FLIES);
  his.stamp(bird(his, 2 + (Math.floor(k / 4) % 2)), Math.round(x - q * 90) - 5, Math.round(y - q * 46 + Math.sin(q * 3) * 8) - 7);
}

/**
 * What grows about their feet on the near layer, `n` bushes of it, reaching well down behind the hill's edge: that layer rises a little as he climbs, and
 * nobody must be left hanging in the air. Low, under the coins: a brown coin before dark leaves is not seen (with what is behind it today it is).
 */
const bushes = (his: His, n: number) =>
  his.once(`undergrowth on the hill ${n}`, () => {
    const p = his.pix(n * 48 + 24, 58);
    const g = crown(72, 30, 77, { clump: 0.42, open: 0.5 });
    for (let x = 14; x < p.w - 14; x++) for (let y = 20; y < p.h; y++) his.put(p, x, y, RAMPS.spruce[rnd(x, y) > 0.86 ? 1 : 0]);
    for (let k = 0; k < n; k++)
      for (let y = 0; y < 30; y++)
        for (let x = 0; x < 72; x++) {
          const v = g[y * 72 + (k % 2 ? 71 - x : x)];
          if (v >= 0) his.put(p, k * 48 + x, y + 4 - (k % 3) * 2, RAMPS.spruce[Math.max(0, v - 1)]);
        }
    return p;
  }, null);
const growing = (his: His, n: number, x: number, y: number) => his.stamp(bushes(his, n), Math.round(x) - (n * 24 + 12), Math.round(y) + 9);
/** A trunk on down behind the hill's edge, under one who stands at (x, y). */
function trunk(his: His, f: Fan, x: number, y: number) {
  const [w, bark, dark, light] = f.kind === "birch" ? ([4, "#cfc6c0", "#4a4450", "#ece2d6"] as const) : f.kind === "oak" ? ([8, "#4b3733", "#33272b", "#7a574a"] as const) : ([f.h > 48 ? 4 : 3, "#3a2a2c", "#33272b", "#6b4a42"] as const);
  const X = Math.round(x) - (w >> 1);
  his.R(X, y, w, 46, bark), his.R(X, y, 1, 46, dark), his.R(X + w - 1, y, 1, 46, light);
  if (f.kind !== "spruce") for (let k = 2; k < 40; k += 5) his.R(X + (k & 1), y + k, w >> 1, 1, dark);
}

// --- Flag by flag ----------------------------------------------------------------------------------------------------------------------------------

/** 1. One spruce, all by itself. It hears itself, looks round, and coughs. */
function first(his: His) {
  const me: Fan = { kind: "spruce", w: 50, h: 68, seed: 3 };
  const ENDS = 128;
  return {
    ends: ENDS,
    ahead: [() => bushes(his, 1), ...all(his, me), () => bird(his, 0), () => bird(his, 1), () => bird(his, 2), () => bird(his, 3)],
    draw(x: number, y: number, age: number, t: number) {
      const mood = age < 0 ? voice(t, 0) : moodAt(age, [[4, "stop"], [14, "left"], [23, "right"], [32, "cough"], [41, "right"], [47, "cough"], [56, "shy"], [74, "plain"]]);
      stand(his, me, mood, x, y, age < 0 ? hop(t, 0) : 0);
      trunk(his, me, x, y), growing(his, 1, x, y);
      if (age < 0) hearts(his, x + 14, y - 50, t, 0);
      puff(his, x + 8, y - 20, age - 33), puff(his, x + 8, y - 20, age - 48);
      fallen(his, x, y - 34, 32, age - 70, 6, RAMPS.spruce.slice(2, 4));
      blackbird(his, x, y - 68, age - 74, t);
    }
  };
}

/** 2. The path's two lamps, a banner between them. It falls; the one is a lamp again at once, the other screams on until it sees that. */
function lamps(his: His) {
  const me = (k: 0 | 1, lit = false): Fan => ({ kind: "lamp", w: 17, h: 66, seed: k, lit, hands: k ? ["up", "cheek"] : ["cheek", "up"] });
  const ENDS = 100;
  const banner = () =>
    his.once("a banner with his shades on it", () => {
      const p = his.pix(46, 25);
      for (let x = 0; x < 44; x++) {
        const sag = Math.round(Math.sin((x / 43) * Math.PI) * 3);
        his.fill(p, 1 + x, 1 + sag, 1, 19, x % 11 < 2 ? "#dcd2cb" : "#efe6dc");
        his.fill(p, 1 + x, 19 + sag, 1, 1, E.magenta);
      }
      // His shades, and hearts either side.
      for (const [i, x] of [15, 25].entries()) his.fill(p, x - 1 + i, 8, 8, 1, E.line), his.fill(p, x + i, 9, 6, 4, E.line), his.fill(p, x + 1 + i, 13, 4, 1, E.line), his.fill(p, x + 1 + i, 10, 2, 1, E.plumLight);
      his.fill(p, 22, 8, 4, 1, E.line);
      for (const x of [5, 37]) his.rows(p, x, 8, HEARTS.small, INKS);
      return p;
    });
  return {
    ends: ENDS,
    ahead: [banner, ...([0, 1] as const).flatMap((k) => [...all(his, me(k), ["scream", "more", "stop", "left", "shy"]), ...all(his, me(k, true), ["plain"])])],
    draw(x: number, y: number, age: number, t: number) {
      const at = [x - 25, x + 25] as const;
      const up = age < 0 ? hop(t, 1, 2) : 0;
      const [a, b]: [Mood, Mood] = age < 0 ? [voice(t, 1), voice(t, 1)] : [moodAt(age, [[4, "stop"], [16, "shy"], [26, "plain"]]), age < 34 ? voice(t, 1) : moodAt(age, [[34, "stop"], [42, "left"], [54, "shy"], [66, "plain"]])];
      for (const [k, m] of [a, b].entries()) {
        const f = me(k as 0 | 1, m === "plain");
        // (Their posts go on down behind the hill's edge.)
        his.R(at[k] - 1, y - 2, 3, 40, IRON[1]), his.R(at[k] - 1, y - 2, 1, 40, IRON[3]);
        stand(his, f, m, at[k], y, k && age >= 0 && age < 34 ? hop(t, 1, 2) : up);
        if (m === "plain") his.glow(at[k] - 6, y - 60, 13, 12, "lamp");
      }
      const k = Math.max(0, age - 4);
      if (k * k * 0.16 < 90) his.stamp(banner(), Math.round(x) - 23, Math.round(y - 82 - up + k * k * 0.16));
      if (age < 0) hearts(his, x + 34, y - 62, t, 30);
    }
  };
}

/** 3. Two birches with the bench between them, hand in hand. They see it, let go, and look each its own way. */
function friends(his: His) {
  const me = (k: 0 | 1): Fan => ({ kind: "birch", w: 34, h: 62, seed: 11 + k * 4, hands: k ? ["out", "cheek"] : ["cheek", "out"] });
  const ENDS = 96;
  return {
    ends: ENDS,
    ahead: ([0, 1] as const).flatMap((k) => all(his, me(k), ["scream", "more", "stop", "left", "right", "shy", "plain"])),
    draw(x: number, y: number, age: number, t: number) {
      const [l, r] = [x - 26, x + 26];
      const loud = age < 5;
      const [a, b]: [Mood, Mood] = age < 0 ? [voice(t, 2), voice(t, 2)] : [moodAt(age, [[5, "stop"], [13, "right"], [27, "left"], [44, "shy"], [62, "plain"]]), moodAt(age, [[5, "stop"], [15, "left"], [29, "right"], [48, "shy"], [68, "plain"]])];
      const up = age < 0 ? hop(t, 2, 4) : 0;
      stand(his, me(0), a, l, y, up), stand(his, me(1), b, r, y, up);
      if (loud) hearts(his, x, y - 58, age < 0 ? t : 70, 12), age < 0 && hearts(his, r + 12, y - 52, t, 50);
      fallen(his, l, y - 26, 24, age - 26, 5, RAMPS.birch.slice(3)), fallen(his, r, y - 26, 24, age - 30, 5, RAMPS.birch.slice(3));
    }
  };
}

/** 4. An oak with a poster over its head. It lets it down in front of its face, looks over the edge, and has it behind its back; it never had a poster. */
function poster(his: His) {
  const me: Fan = { kind: "oak", w: 54, h: 66, seed: 21, hands: ["up", "up"] };
  const ENDS = 104;
  const sheet = () =>
    his.once("a poster of him, held up", () => {
      const p = his.pix(34, 40);
      his.fill(p, 1, 1, 32, 38, "#efe6dc"), his.fill(p, 1, 38, 32, 1, "#cbbfba"), his.fill(p, 3, 3, 28, 30, "#5a2f6e");
      his.wig(p, 17, 17, { up: 11, side: 11, down: 11, big: 0.55, locks: 13 });
      his.rows(p, 13, 14, ["fffffffff", "fffffffff", "fffffffff", ".fffffff.", ".fffffff.", "..fffff.."], { f: E.pale });
      his.rows(p, 12, 14, ["LLLLLLLLLLL", "kkkkkkkkkkk", "kkWkkfkkWkk", ".kkk.f.kkk."], { L: E.lime, k: E.line, W: E.plumLight, f: E.pale });
      his.rows(p, 15, 18, ["kkkkk"], { k: E.magenta });
      for (const x of [5, 25]) his.rows(p, x, 34, HEARTS.small.slice(0, 4), { H: E.magenta, W: E.hotPink });
      return p;
    });
  return {
    ends: ENDS,
    ahead: [sheet, () => bushes(his, 1), ...all(his, me, ["scream", "more", "stop", "left", "right", "shy", "plain"])],
    draw(x: number, y: number, age: number, t: number) {
      const up = age < 0 ? hop(t, 4) : 0;
      const [over, face] = [y - 104, y - 62];
      const mood = age < 0 ? voice(t, 4) : moodAt(age, [[5, "stop"], [34, "left"], [44, "right"], [56, "shy"], [76, "plain"]]);
      const down = his.smooth((age - 6) / 12);
      const peep = age >= 24 ? his.smooth((age - 24) / 8) * 12 : 0;
      // From here on it is behind it, a corner of it still to be seen, and then not.
      const behind = age >= 40;
      const slide = his.smooth((age - 40) / 26);
      if (behind && age < 66) his.stamp(sheet(), Math.round(x + 14 - slide * 14) - 17, Math.round(y - 50 + slide * 6));
      stand(his, me, mood, x, y, up);
      trunk(his, me, x, y), growing(his, 1, x, y);
      if (!behind) his.stamp(sheet(), Math.round(x) - 15, Math.round(over - up + (face - over) * Math.max(0, down) + peep));
      if (age < 0) hearts(his, x + 24, y - 60, t, 22);
    }
  };
}

/** 5. The whole wood's edge. It falls silent from the one end to the other, and the smallest is the last to know. */
function crowd(his: His) {
  const row = (back: boolean): readonly (Fan & { dx: number })[] =>
    back
      ? [[-78, 50, 80], [-42, 38, 78], [-8, 54, 90], [29, 40, 84], [64, 50, 82]].map(([dx, w, h], i) => ({ kind: i % 2 ? "birch" : "spruce", dx, w, h, seed: 30 + i, back: true }) as const)
      : [[-62, 30, 42], [-26, 30, 40], [12, 32, 44], [46, 28, 38], [82, 22, 32]].map(([dx, w, h], i) => ({ kind: i === 1 ? "birch" : "spruce", dx, w, h, seed: 40 + i }) as const);
  const both = [...row(true), ...row(false)];
  const LAST = both.length - 1;
  const ENDS = 126;
  const MOODS = ["scream", "more", "stop", "shy", "plain"] as const;
  return {
    ends: ENDS,
    ahead: [() => bushes(his, 4), ...both.flatMap((f, i) => all(his, f, i === LAST ? [...MOODS, "left"] : MOODS)), () => bird(his, 0), () => bird(his, 1), () => bird(his, 2), () => bird(his, 3)],
    draw(x: number, y: number, age: number, t: number) {
      for (const f of both) trunk(his, f, x + f.dx, y);
      both.forEach((f, i) => {
        // The scream goes through them like a wave, toward the railing; and so does the silence.
        const phase = -f.dx * 0.035;
        const from = 5 + (f.dx + 84) * 0.17;
        const late = i === LAST;
        const mood = age < 0 ? voice(t, phase) : late ? (age < 56 ? voice(t, phase) : moodAt(age, [[56, "stop"], [66, "left"], [80, "shy"], [100, "plain"]])) : moodAt(age, [[from, "stop"], [from + 16, "shy"], [from + 30, "plain"]]);
        stand(his, f, mood, x + f.dx, y, age < 0 || (late && age < 56) || age < from ? hop(t, phase, late ? 5 : 3) : 0);
      });
      growing(his, 4, x, y);
      if (age < 0) for (const [dx, p] of [[-50, 0], [-6, 30], [40, 55]] as const) hearts(his, x + dx, y - 60, t, p);
      blackbird(his, x - 8, y - 90, age - 84, t);
    }
  };
}

/** 6. A crag behind the restaurant, over the town, a railing on it. Both stay. */
const CRAG = { w: 128, h: 68 } as const;
function crag(his: His, leaves: readonly string[]) {
  const STONE = ["#3d3a4c", "#544f60", "#6d6673", "#877d84", "#a89a98"] as const;
  const rock = () =>
    his.once("a crag over the town", () => {
      const p = his.pix(CRAG.w, CRAG.h);
      const mid = CRAG.w / 2;
      for (let x = 0; x < CRAG.w; x++) {
        // Flat where he stands, and rounded off to both sides as the ice left it.
        const u = Math.abs(x - mid) / mid;
        const top = u < 0.62 ? 0 : Math.round(((u - 0.62) / 0.38) ** 2.2 * CRAG.h);
        for (let y = top; y < CRAG.h; y++) {
          const d = y - top;
          // Slabs that slope to the left, a crack between them, the fire's light on their right shoulders.
          const v = y + x * 0.32 + Math.sin(x * 0.09) * 3;
          const slab = ((v % 17) + 17) % 17;
          const k = Math.floor(v / 17);
          const joint = Math.floor((x + k * 23) / 31);
          const j = (((x + k * 23) % 31) + 31) % 31;
          const n = rnd(x + joint * 7, y + k);
          let tone = 2 + (d < 2 ? 1.6 : d < 5 ? 0.6 : 0) - (slab > 14 ? 1 : 0) + (slab < 2 ? 0.7 : 0) + (x > mid ? 0.5 : -0.4) - (d / CRAG.h) * 1.1 + (n > 0.9 ? 0.6 : n < 0.1 ? -0.6 : 0);
          if (slab > 16 || (j === 0 && slab > 3)) tone = 0;
          his.put(p, x, y, STONE[Math.max(0, Math.min(4, Math.round(tone)))]);
        }
        // Heather and grass in tufts along its shoulders.
        if (u > 0.5 && rnd(x, 7) > 0.35) his.fill(p, x, top - (rnd(x, 8) > 0.6 ? 2 : 1), 1, 2, RAMPS.oak[rnd(x, 9) > 0.5 ? 2 : 1]);
      }
      return p;
    }, null);
  const rail = (x: number, y: number) => {
    for (let dx = -36; dx <= 36; dx += 12) his.R(x + dx, y - 11, 2, 11, IRON[1]), his.R(x + dx + 1, y - 11, 1, 11, IRON[3]);
    for (const [dy, c] of [[-12, IRON[3]], [-11, IRON[1]], [-6, IRON[2]]] as const) his.R(x - 38, y + dy, 78, 1, c);
  };
  // The hill's own woods at its foot, in the haze they have there: it stands on something, and the coins and the grass before it are seen as they were.
  const woods = () =>
    his.once("the woods at the crag's foot", () => {
      const p = his.pix(CRAG.w + 20, 124);
      for (let x = 12; x < p.w - 12; x++) for (let y = 26; y < p.h; y++) his.put(p, x, y, leaves[rnd(x, y) > 0.8 ? 3 : 2]);
      for (let k = 0; k < 6; k++) {
        const [w, h] = [44, 40];
        const g = crown(w, h, 60 + k, { clump: 0.7, open: 0.2 });
        for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y * w + w - 1 - x] >= 0) his.put(p, k * 20 + x, y + ((k * 5) % 9), leaves[Math.min(4, g[y * w + w - 1 - x] + 1)]);
      }
      return p;
    }, null);
  const draw = (x: number, y: number) => (his.stamp(rock(), Math.round(x) - CRAG.w / 2, y), his.stamp(woods(), Math.round(x) - CRAG.w / 2 - 10, y + 24));
  return { ahead: [rock, woods], draw, rail };
}

/** Ekeberg's pieces, a flag each: a spruce, two lamps, two birches, an oak, the wood's edge, and he himself. All but the birches stand on the near layer: they are in view longer there. */
export function hisEkeberg(his: His, at: Places): Worns {
  const [one, two, three, four, five, six] = [first(his), lamps(his), friends(his), poster(his), crowd(his), crag(his, at.leaves)];
  // Himself: a file of its own (`show/railing.ts`). Until it is here, or if it does not come, nobody is there.
  let he: Awaited<ReturnType<His["outside"]>> | null = null;
  void his.outside().then((h) => void (he = h), () => undefined);
  return [
    { name: "a spruce that screams", flag: 0, at: 0.4, own: true, x: 981, y: at.park + 2, half: 48, ...one },
    { name: "two lamps that scream", flag: 1, at: 0.4, own: true, x: 1290, y: at.park + 2, half: 70, ...two },
    { name: "two birches hand in hand", flag: 2, at: 1, x: 2048, y: at.park, half: 70, ...three },
    { name: "an oak with a poster", flag: 3, at: 0.4, own: true, x: 2236, y: at.park + 2, half: 52, ...four },
    { name: "the wood's edge", flag: 4, at: 0.4, own: true, x: 2716, y: at.bank + 2, half: 120, ...five },
    {
      // (On its side a phone has less sky over the restaurant's roof: there he stands a little lower.)
      name: "the railing", flag: 5, at: 0.4, own: true, x: 3376, y: () => at.terrace - (view.h > view.w ? 66 : 56), half: 90, ends: 112,
      get ahead() {
        return [...six.ahead, ...(he?.ahead ?? [])];
      },
      draw(x: number, y: number, age: number, t: number) {
        if (age < 0) for (const [dx, p] of [[-78, 0], [-54, 40]] as const) hearts(his, x + dx, y + 4, t, p);
        he?.draw(x, y, age, t);
        six.draw(x, y);
        six.rail(Math.round(x), y);
      }
    }
  ];
}
