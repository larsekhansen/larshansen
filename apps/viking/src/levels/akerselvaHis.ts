import { ENEMY as E, LAND, PLANTS } from "@larshansen/pixelkit/palette";
import { ctx, mix, view } from "@larshansen/pixelkit/paint";
import { ALDER } from "../alive/craft";
import { crown } from "../alive/crown";
import type { LevelDef } from "./types";

// What Loki has done to Akerselva (order 133, ADR 0112): he has put the river's old mills back to work, on one thing only. It grows down the
// river, a flag at a time: the yarn, the first cloth out of a mill's door, a whole bolt of it over the flume, a gown on a tailor's dummy, a chimney
// laced up in it, and at the last flag the thing itself, a gown for somebody as large as a factory. Each flag undoes its own part of the work.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Pix = ReturnType<His["pix"]>;

/** Where the level's own things stand. */
export interface Places {
  /** The flume on its trestles: its top. */
  flume: number;
  /** The three terraces' ground and the last pool's water. */
  ground: readonly [number, number, number, number];
}

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
/** On its side a phone shows half as much over the lane: what is tall stands lower there, or is made smaller. */
const upright = () => view.h > view.w;

// --- His cloth -----------------------------------------------------------------------------------------------------------------------------------

const [PRINT_W, PRINT_H] = [120, 96];
/** Leopard as large as it must be to be seen across a river: 0 its ground, 1 a rosette's heart, 2 its broken ring. */
function spotAt(u: number, v: number): 0 | 1 | 2 {
  const row = Math.floor(v / 8);
  // (The last of a row and the first are the same one, so the print goes on round the cloth.)
  const across = (u + (row & 1) * 5) % PRINT_W;
  const col = Math.floor(across / 10);
  const dx = across - col * 10 - 4.5 - (rnd(col, row) - 0.5) * 2;
  const dy = (v - row * 8 - 3.5 - (rnd(row, col + 9) - 0.5) * 1.4) * 1.15;
  const r = Math.hypot(dx, dy);
  if (r < 1.4) return 1;
  if (r > 3.4) return 0;
  const a = Math.atan2(dy, dx) + rnd(col + 3, row + 5) * 6;
  return Math.sin(a * 1.5) > -0.72 ? 2 : 0;
}
/** The print, worked out once: a gown asks for thirty thousand places on it. */
let print: Uint8Array | null = null;
function rosette(u: number, v: number): number {
  if (!print) {
    print = new Uint8Array(PRINT_W * PRINT_H);
    for (let y = 0; y < PRINT_H; y++) for (let x = 0; x < PRINT_W; x++) print[y * PRINT_W + x] = spotAt(x, y);
  }
  const x = ((Math.floor(u) % PRINT_W) + PRINT_W) % PRINT_W;
  const y = ((Math.floor(v) % PRINT_H) + PRINT_H) % PRINT_H;
  return print[y * PRINT_W + x];
}
/** The cloth at its own place, `fold` from its crest (1) to its hollow (-1). `soft`: on the move, its spots a tenth in luminance from it, no more (ADR 0098). */
function cloth(u: number, v: number, fold = 0, soft = false): string {
  const k = rosette(u, v);
  if (soft) return k === 2 ? E.orangeLight : E.amber;
  if (k === 2) return E.line;
  if (k === 1) return E.orange;
  return fold < -0.45 ? E.orangeLight : E.amber;
}
/** The line round what is on the move: near the cloth itself, or every edge of it flashes as it goes by. */
const SOFT_RIM = E.orangeLight;
/** His pink, for hems and yarn, and the one shade of it that may go by beside it. */
const HEM = E.hotPink;
const HEM_SHADE = "#d726a4";
const YARN_LIT = "#f564bb";

/** A length of something along a path: `at(s)` its middle and its heading at `s` along it, `wide(s)` half its width, `ink(s, n)` its colour. */
function along(his: His, p: Pix, long: number, at: (s: number) => readonly [number, number, number], wide: (s: number) => number, ink: (s: number, n: number) => string | null) {
  for (let s = 0; s < long; s += 0.5) {
    const [x, y, a] = at(s);
    const w = wide(s);
    for (let n = -w; n <= w; n += 0.5) {
      const c = ink(s, n);
      if (c) his.put(p, x - Math.sin(a) * n, y + Math.cos(a) * n, c);
    }
  }
}

/** Two rows of yarn from one place to another, hanging `sag` in the middle. */
function strand(his: His, x0: number, y0: number, x1: number, y1: number, sag: number, R: (x: number, y: number, w: number, h: number, c: string) => void = his.R) {
  const n = Math.max(1, Math.ceil(Math.abs(x1 - x0) / 3));
  const at = (q: number) => Math.round(y0 + (y1 - y0) * q + sag * 4 * q * (1 - q));
  for (let i = 0; i < n; i++) {
    const a = Math.round(x0 + ((x1 - x0) * i) / n);
    const b = Math.round(x0 + ((x1 - x0) * (i + 1)) / n);
    const [y, z] = [at(i / n), at((i + 1) / n)];
    // (Where it hangs steeply each length reaches down to the next.)
    R(Math.min(a, b), Math.min(y, z), Math.max(1, Math.abs(b - a)), Math.max(1, Math.abs(z - y)), i % 2 ? YARN_LIT : HEM);
    R(Math.min(a, b), Math.max(y + 1, z), Math.max(1, Math.abs(b - a)), 1, HEM_SHADE);
  }
}

/** A ball of his yarn, `r` its radius, turned `turn` twelfths. */
const ball = (his: His, r: number, turn: number) => {
  const k = ((turn % 12) + 12) % 12;
  return his.once(`a ball of yarn ${r} ${k}`, () => {
    const S = r * 2 + 6;
    const p = his.pix(S, S);
    const c = S / 2 - 0.5;
    const a0 = (k / 12) * Math.PI * 2;
    for (let y = -r; y <= r; y++)
      for (let x = -r; x <= r; x++) {
        const d = Math.hypot(x, y);
        if (d > r + 0.2) continue;
        // Wound three ways: each third of it has its strands lying another way, bent as a ball bends them.
        const a = Math.atan2(y, x) - a0;
        const third = Math.floor(((a + d * 0.05 + 20) / (Math.PI * 2)) * 3) % 3;
        const lie = a0 + third * 2.1 + 0.6;
        const u = x * Math.cos(lie) + y * Math.sin(lie);
        const v = -x * Math.sin(lie) + y * Math.cos(lie);
        const w = Math.floor((u + (v * v) / (r * 2.2) + 40) / 1.7) % 2;
        const lit = -x * 0.6 - y * 0.8;
        his.put(p, c + x, c + y, w ? (lit < -r * 0.55 ? E.plum : HEM_SHADE) : lit > r * 0.45 ? YARN_LIT : HEM);
      }
    return p;
  });
};

/** A chimney's brick `up` px over its foot: it goes pale down by the river, as the mills there do, so what he takes and stands on is seen against it. */
const MIST = "#ccd2b8";
const misty = new Map<string, string>();
function brickAt(c: string, up: number): string {
  const k = Math.round(Math.max(0, Math.min(1, (120 - up) / 80)) * 10);
  if (!k) return c;
  const name = `${c} ${k}`;
  let m = misty.get(name);
  if (!m) misty.set(name, (m = mix(c, MIST, (k / 10) * 0.7)));
  return m;
}

// --- The cat --------------------------------------------------------------------------------------------------------------------------------------

const FUR = { n: "#4d4856", N: "#35313d", w: "#f2efe6", e: "#cfe08a" };
const CAT = {
  sit: [".........n..n.", ".........nnnn.", ".........nenen", ".........nnnww", "N.......nnnnw.", "N......nnnnww.", ".N....nnnnnww.", ".N...nnnnnnnw.", "..N..nNnnnnnn.", "..NNnnNnnnnnn.", "....nnnnnnwnww"],
  sit2: [".........n..n.", ".........nnnn.", ".........nenen", ".........nnnww", "........nnnnw.", ".......nnnnww.", "......nnnnnww.", "N....nnnnnnnw.", "NN...nNnnnnnn.", ".NNNnnNnnnnnn.", "....nnnnnnwnww"],
  run: ["..............", "N..........n.n", ".N.........nnn", "..Nnnnnnnnnnen", "...nnnnnnnnnnw", "...nnnnnnnnnw.", "...nnNnnnnNnn.", "..nn.......nn.", ".n..........nn"],
  run2: ["..............", "NN.........n.n", "..N........nnn", "...nnnnnnnnnen", "...nnnnnnnnnnw", "...nnnnnnnnnw.", "....nnNnnNnn..", ".....nnnnn....", ".....n..nn...."],
  lie: ["..........n.n.", "..nnnnnnn.nnn.", ".nnnnnnnnnnnnn", "nnnnnnnnnnnnww", "nnnnnnnnnnnnw.", "NNnnnnnnnnnww.", ".NNNNNNNwwww.."]
} as const;
/** The cat, its feet at (x, y), its middle there. */
function cat(his: His, how: keyof typeof CAT, x: number, y: number, left = false) {
  const rows = CAT[how];
  const f = his.once(`the mills' cat ${how}${left ? " left" : ""}`, () => {
    const p = his.pix(14, rows.length);
    his.rows(p, 0, 0, rows, FUR);
    return left ? his.flipped(p) : p;
  }, null);
  his.stamp(f, Math.round(x) - 7, Math.round(y) - rows.length);
}
const CATS = (his: His, left = false) => (Object.keys(CAT) as (keyof typeof CAT)[]).map((k) => () => his.once(`the mills' cat ${k}${left ? " left" : ""}`, () => {
  const p = his.pix(14, CAT[k].length);
  his.rows(p, 0, 0, CAT[k], FUR);
  return left ? his.flipped(p) : p;
}, null));

// --- 1. The yarn ----------------------------------------------------------------------------------------------------------------------------------

/**
 * It has got away already: a ball of it on a treetop, a cat on the ball, and the end of it off down the river. The mills pull: the ball spins under the
 * cat, who runs on it as a log driver does on his log, until there is just enough left for a cat.
 */
function yarn(his: His) {
  const { once, stamp, smooth, clamp, R, PLAIN } = his;
  const R1 = 16;
  const LEAF = ALDER.map((c) => mix(c, LAND.farHills, 0.12));
  const tree = (r: number, tall: number, loops: number) =>
    once(`the yarn's tree ${r} ${loops}`, () => {
      const p = his.pix(r * 2 + 8, tall + r * 2);
      const cx = r + 4;
      his.fill(p, cx - 1, r, 3, tall + r, mix(PLANTS.bark, LAND.farHills, 0.2));
      const g = crown(r * 2, r * 2 + 1, r * 7 + 3, { clump: 1 });
      for (let y = 0; y <= r * 2; y++) for (let x = 0; x < r * 2; x++) if (g[y * r * 2 + x] >= 0) his.put(p, 4 + x, y, LEAF[g[y * r * 2 + x]]);
      // Round and round it, each turn a little lower.
      for (let i = 0; i < loops; i++) {
        const y0 = 5 + i * (r * 0.42);
        const half = Math.sqrt(Math.max(0, r * r - (y0 - r) ** 2)) + 1;
        for (let x = -half; x <= half; x += 0.5) {
          const y = y0 + (1 - (x / half) ** 2) * 5 + (i % 2 ? x : -x) * 0.12;
          his.put(p, cx + x, y, (Math.floor(x + 40) >> 1) % 2 ? YARN_LIT : HEM), his.put(p, cx + x, y + 1, HEM_SHADE);
        }
      }
      return p;
    }, null);
  const BALLS = [14, 13, 12, 11, 10, 9, 8, 7, 6, 5];
  const RUN = 56;
  /** Its strands as they hang while it is his, one picture: `X - 10` and the treetop less 30 are its corner. */
  const strands = () =>
    once("the yarn's strands", () => {
      const p = his.pix(264, 80);
      const put = (x: number, y: number, w: number, h: number, c: string) => his.fill(p, x, y, w, h, c);
      const top = 30;
      strand(his, 10 + 14 - 2, top + 4 - 14 + 14 * 0.4, 10 + 44, top + 16, 12, put);
      strand(his, 10 + 52, top + 15, 10 + 250, top + 12, 22, put);
      return p;
    }, null);
  return {
    ends: 130,
    ahead: [strands, ...[4, 3, 2, 1, 0].map((n) => () => tree(13, 60, n)), () => tree(R1, 60, 0), ...BALLS.flatMap((r) => [0, 1].map((k) => () => ball(his, r, k))), ...CATS(his)],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= PLAIN || age >= 130;
      const X = Math.round(x);
      const high = upright() ? 0 : 16;
      const top = y - 92 + high;
      const two = top + 10;
      const k = clamp((age - 8) / RUN);
      const left = calm ? 0 : age < 8 ? 4 : Math.max(0, 4 - Math.floor((age - 8) / 13));
      stamp(tree(13, 60, left), X + 48 - 17, two);
      stamp(tree(R1, 60, 0), X - 20, top);
      const r = age < 0 ? 14 : BALLS[Math.min(9, Math.floor(smooth(k) * 9.99))];
      const cy = top + 4 - r;
      // Its strands: off the ball, over the other tree, and away to the mill down the river.
      if (age < 0) stamp(strands(), X - 10, top - 30);
      else if (!calm && age < 92) {
        const taut = 1 - smooth(age / 8);
        const gone = Math.max(0, age - 60) * 7;
        if (gone < 44) strand(his, X + r - 2 + gone, cy + r * 0.4, X + 44, two + 6, 3 + taut * 9);
        if (gone < 250) strand(his, Math.min(X + 250, X + 52 + Math.max(0, gone - 44)), two + 5, X + 250, two + 2, taut * 22 + (age > 60 ? Math.sin(age * 0.5) * 2 : 0));
      }
      if (calm || age > 96) {
        stamp(ball(his, 5, 0), X + 2, top + 5 - 8);
        return cat(his, "sit", X - 5, top + 4);
      }
      stamp(ball(his, r, age < 0 ? 0 : Math.floor(-k * 22)), X - r - 3, cy - r - 3);
      const feet = cy - r + 1;
      if (age < 8 || k >= 1) cat(his, age < 0 && !view.reduced && Math.floor(t / 26) % 3 === 0 ? "sit2" : "sit", X, k >= 1 ? feet - Math.max(0, Math.sin(((age - 64) / 10) * Math.PI)) * 4 * (age < 74 ? 1 : 0) : feet);
      else cat(his, Math.floor(age / 5) % 2 ? "run" : "run2", X + Math.sin(age * 0.2) * 2, feet);
      // Fluff.
      if (k > 0 && k < 1) for (let i = 0; i < 5; i++) if ((age + i * 5) % 18 < 12) R(X + Math.round((rnd(i, Math.floor(age / 18)) - 0.5) * 34), Math.round(cy + ((age + i * 5) % 18) * 0.9), 1, 1, YARN_LIT);
    }
  };
}

// --- 2. The first cloth ---------------------------------------------------------------------------------------------------------------------------

/** The weaving mill puts its tongue out: the first of the cloth, out of its loading door. It is told to stop, and swallows it. */
function tongue(his: His) {
  const { once, stamp, star, gull, clamp, R, PLAIN } = his;
  const W = 72;
  const H = 208;
  const WALL = ["#efe8d8", "#ddd4c1", "#c3b9a6", "#a49a8b"] as const;
  const TILE = ["#b9705a", "#a05c4a", "#84493d"] as const;
  const [DX, DY, DW, DH] = [23, 74, 26, 20];
  /** Its door: 0 open with the cloth's pink in it, 1 shut, 2 open with the lamp lit. */
  const front = (door: 0 | 1 | 2) =>
    once(`the weaving mill ${door}`, () => {
      const p = his.pix(W, H);
      for (let y = 30; y < H; y++)
        for (let x = 6; x < W - 6; x++) {
          const brick = (y % 4 === 3 || (x + (Math.floor(y / 4) % 2) * 4) % 8 === 7) && rnd(x >> 2, y >> 2) > 0.45;
          const edge = x < 8 ? 0 : x > W - 12 ? 2 : 1;
          his.put(p, x, y, brick ? WALL[Math.min(3, edge + 1)] : WALL[edge]);
        }
      // The gable, and its tiles; the string course at each floor.
      for (let y = 0; y < 34; y++) {
        const half = 4 + y * 0.98;
        for (let x = -half; x <= half; x++) {
          const roof = Math.abs(x) > half - 5;
          his.put(p, W / 2 + x, y, roof ? TILE[x < 0 ? (y % 3 ? 1 : 0) : y % 3 ? 2 : 1] : y > 6 ? WALL[x > half - 10 ? 2 : 1] : TILE[1]);
        }
      }
      for (const y of [100, 142, 184]) his.fill(p, 6, y, W - 12, 2, WALL[2]), his.fill(p, 6, y, W - 12, 1, WALL[0]);
      const sash = (x: number, y: number, w: number, h: number) => {
        for (let j = 0; j < h; j++)
          for (let i = 0; i < w; i++) {
            const arch = j < 3 && Math.abs(i - (w - 1) / 2) > w / 2 - 3 + j;
            if (arch) continue;
            const bar = i === Math.floor(w / 2) || j % 6 === 5;
            his.put(p, x + i, y + j, bar ? WALL[0] : j < h * 0.4 && i < w / 2 ? "#8fa9b4" : "#5f7986");
          }
        his.fill(p, x - 1, y + h, w + 2, 2, WALL[3]);
      };
      // Two windows, the hoist's beam between them, and the wide door under it.
      sash(13, 46, 13, 17), sash(W - 26, 46, 13, 17);
      for (const y of [112, 154]) for (const x of [13, 30, W - 25]) sash(x, y, 11, 17);
      his.fill(p, W / 2 - 3, 60, 6, 7, "#6e5a48"), his.fill(p, W / 2 - 3, 60, 6, 2, "#94795f"), his.fill(p, W / 2 - 1, 67, 2, 3, "#4a4440");
      his.fill(p, DX - 2, DY - 2, DW + 4, DH + 3, WALL[3]), his.fill(p, DX - 2, DY - 2, DW + 4, 1, WALL[0]);
      his.fill(p, DX, DY, DW, DH, door === 1 ? "#5d7f6c" : door === 2 ? "#4a3a34" : "#5a1f4c");
      if (door === 1) for (let i = 0; i < DW; i++) his.fill(p, DX + i, DY, 1, DH, i === DW / 2 ? "#33483d" : i % 4 === 0 ? "#4c6a5a" : "#658a76");
      else if (door === 2) his.fill(p, DX + 9, DY + 3, 8, DH - 3, "#a4794a"), his.fill(p, DX + 11, DY + 3, 4, 5, "#ffd98a");
      else his.fill(p, DX, DY, DW, 4, "#3c1438");
      his.fill(p, DX - 3, DY + DH, DW + 6, 3, WALL[3]), his.fill(p, DX - 3, DY + DH, DW + 6, 1, WALL[0]);
      return p;
    }, "#6a6460");
  const LONG = [156, 128, 100, 74, 50, 28, 12];
  const TW = 200;
  const TH = 96;
  /** The cloth, `n` how much of it is still out, `k` the wind in it. */
  const out = (n: number, k: number, soft: boolean) =>
    once(`the mill's tongue ${n} ${k} ${soft}`, () => {
      const p = his.pix(TW, TH);
      const long = LONG[n];
      // Over the sill and down, round, and out on the wind.
      const path: [number, number, number][] = [];
      let [x, y] = [16, 6];
      for (let s = 0; s <= long; s += 0.5) {
        const q = clamp((s - 8) / 30);
        const a = (1 - q * q * (3 - 2 * q)) * (Math.PI / 2) + clamp((s - 20) / 30) * Math.sin(s * 0.075 - k * 1.57) * 0.5 - clamp((s - 60) / 90) * 0.16;
        (x += Math.cos(a) * 0.5), (y += Math.sin(a) * 0.5);
        path.push([x, y, a]);
      }
      along(his, p, long, (s) => path[Math.floor(s * 2)], (s) => Math.min(11 - clamp(s / 60) * 2, Math.sqrt(Math.max(0, (long - s) * 11))), (s, n2) => {
        const w = 11 - clamp(s / 60) * 2;
        const near = Math.min(w - Math.abs(n2), long - s);
        if (near < 2.2) return n2 > 0 ? HEM_SHADE : HEM;
        return cloth(s, n2 + 12, Math.sin(s * 0.075 - k * 1.57), soft);
      });
      return p;
    }, soft ? SOFT_RIM : undefined);
  return {
    ends: 170,
    ahead: [() => front(0), () => front(1), () => front(2), ...[0, 1, 2, 3].map((k) => () => out(0, k, false)), ...LONG.map((_, n) => () => out(n, n % 4, true))],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= 170;
      const X = Math.round(x) - W / 2;
      const top = y - H;
      const gulp = age > 38 && age < 48 ? 1 : 0;
      const door = age < 38 ? 0 : age < 84 ? 1 : 2;
      stamp(front(door), X, top + gulp);
      const [sx, sy] = [X + DX + DW / 2 - 16, top + DY + DH - 8];
      if (age < 0) stamp(out(0, view.reduced ? 0 : Math.floor(t / 13) % 4, false), sx, sy);
      else if (age < 6) stamp(out(0, 0, false), sx, sy);
      else if (age < 38) stamp(out(Math.min(6, Math.floor((age - 6) / 4.6)), Math.min(6, Math.floor((age - 6) / 4.6)) % 4, true), sx, sy);
      // It shuts its mouth on it, and out of the gable comes what is left: one pink puff.
      if (age >= 38 && age < 47) star(X + W / 2, top + DY + 10, age - 38, 6, WALL[0]);
      if (age >= 58 && age < 80) for (let i = 0; i < 6; i++) R(Math.round(X + W / 2 - 4 + i * 3 + rnd(i, 1) * (age - 58) * 0.6), Math.round(top - 2 - (age - 58) * (0.5 + rnd(i, 2) * 0.5)), 2, 2, i % 2 ? HEM : YARN_LIT);
      if (age >= 84) {
        // What the hoist lowers is a bale of plain sailcloth, as it did before he came.
        const d = Math.round(clamp((age - 90) / 40) * 40);
        const bx = X + W / 2;
        R(bx, top + 69, 1, 6 + d, "#5c5650");
        R(bx - 8, top + 75 + d, 16, 11, "#8d8676"), R(bx - 7, top + 75 + d, 14, 10, "#ebe6d6"), R(bx - 7, top + 82 + d, 14, 3, "#cdc6b2");
        for (const i of [-4, 3]) R(bx + i, top + 75 + d, 1, 10, "#8d6a4a");
        his.glow(X + DX + 11, top + DY + 3, 4, 5, "lamp");
      }
      gull(X + W / 2, top + 1, -1, calm ? PLAIN : age - 104, t);
    }
  };
}

// --- 3. The bolt over the flume --------------------------------------------------------------------------------------------------------------------

/** A day's washing on its line, three lines of it. */
const wash = (his: His, kind: 0 | 1 | 2) =>
  his.once(`plain washing ${kind}`, () => {
    const L = kind === 2 ? 64 : 98;
    const p = his.pix(L, 30);
    const [W1, W2, B1, B2, G1, R1] = ["#f4f1e8", "#d4d3cc", "#7f9fb8", "#5f7f9a", "#8a9a7a", "#a8705e"];
    const line = (x: number) => 2 + Math.round((1 - ((x - L / 2) / (L / 2)) ** 2) * 4);
    for (let x = 0; x < L; x++) his.put(p, x, line(x), "#6b655c");
    const shirt = (x: number, c: string, d: string) => {
      const y = line(x + 7);
      his.fill(p, x + 3, y, 8, 15, c), his.fill(p, x, y + 1, 3, 7, d), his.fill(p, x + 11, y + 1, 3, 7, d), his.fill(p, x + 9, y + 2, 2, 13, d), his.fill(p, x + 5, y, 4, 2, d);
    };
    const sheet = (x: number, w: number, c: string, d: string, h: number) => {
      const y = line(x + w / 2);
      his.fill(p, x, y, w, h, c);
      for (let i = 4; i < w; i += 6) his.fill(p, x + i, y + 2, 1, h - 2, d);
      his.fill(p, x, y + h - 3, w, 1, d);
    };
    const johns = (x: number, c: string, d: string) => {
      const y = line(x + 5);
      his.fill(p, x, y, 10, 6, c), his.fill(p, x, y + 6, 4, 13, c), his.fill(p, x + 6, y + 6, 4, 13, c), his.fill(p, x + 3, y + 6, 1, 13, d), his.fill(p, x + 9, y, 1, 19, d);
    };
    const sock = (x: number, c: string) => {
      const y = line(x);
      his.fill(p, x, y, 3, 8, c), his.fill(p, x, y + 7, 5, 3, c), his.fill(p, x, y, 3, 1, W1);
    };
    if (kind === 2) sheet(5, 18, W1, W2, 17), johns(27, W1, W2), sheet(41, 18, B1, B2, 16);
    else if (kind) sheet(4, 24, W1, W2, 20), shirt(33, B1, B2), johns(51, W1, W2), sheet(66, 26, W1, W2, 21);
    else shirt(5, W1, W2), sock(23, R1), sock(30, R1), sheet(39, 17, B1, B2, 16), johns(60, W1, W2), shirt(76, G1, "#6f8062");
    return p;
  }, null);

/** A bolt of it over the flume, three pegs in it. They let go one after the other; it flies from the last like a flag, and is off over the town. */
function bolt(his: His) {
  const { once, stamp, star, clamp, smooth, turn, PLAIN } = his;
  const W = 104;
  const D = 64;
  const hang = (k: number) =>
    once(`a bolt over the flume ${k}`, () => {
      const p = his.pix(W + 8, D + 14);
      for (let x = 0; x < W; x++) {
        const fold = Math.sin(x * 0.36 + Math.sin(x * 0.11) * 1.6);
        const low = D + Math.round(fold * 1.4 + Math.sin(x * 0.07 + k * 1.6) * 1.6);
        for (let y = 0; y < low; y++) {
          const sway = Math.round((y / D) * Math.sin(k * 1.6 + x * 0.03) * 1.5);
          const c = y < 2 || (y > 9 && y < 11) ? E.orangeLight : y > low - 7 ? (y > low - 6 ? (fold < -0.3 ? HEM_SHADE : HEM) : E.line) : cloth(x, y, fold);
          his.put(p, 4 + x + sway, y, c);
        }
        if (x % 3 === 0) his.fill(p, 4 + x, low, 1, 4 + (x % 2), HEM);
      }
      return p;
    });
  /** Loose, held or not at its left end: `lie` how it slopes, `k` the wind in it. */
  const loose = (lie: number, k: number) =>
    once(`a bolt on the wind ${lie} ${k}`, () => {
      const p = his.pix(130, 150);
      const a = (lie * Math.PI) / 180;
      for (let u = 0; u < W; u += 0.5) {
        const wave = Math.sin(u * 0.085 - k * 1.57) * (2 + u * 0.075);
        const x = 6 + u * Math.cos(a);
        const y = 46 + u * Math.sin(a) + wave;
        const tall = 50 - Math.abs(lie) * 0.12;
        const under = Math.cos(u * 0.085 - k * 1.57) > 0.72;
        for (let v = 0; v < tall; v++) his.put(p, x - v * Math.sin(a) * 0.3, y + v, v > tall - 5 || u > W - 4 ? HEM : under ? E.orangeLight : cloth(u, v, 0, true));
      }
      return p;
    }, SOFT_RIM);
  const PEG = (deg: number) =>
    once(`a great clothes-peg ${deg}`, () => {
      const p = his.pix(5, 13);
      his.rows(p, 0, 0, ["ww.dd", "ww.dd", "ww.dd", "ww.dd", "mmmmm", "ww.dd", "wwwdd", "wwwdd", "ww.dd", "ww.dd", "ww.dd", "ww.dd", ".w.d."], { w: "#e6cfa6", d: "#b99a6c", m: "#6f757c" });
      return turn(p, deg, 2, 6, 20, 20, 10, 10);
    }, "#5a4a38");
  const PEGS = [[44, 1], [2, 5], [-46, 14]] as const;
  const FREE = 14;
  return {
    ends: 120,
    ahead: [() => hang(0), () => hang(1), () => hang(2), () => wash(his, 0), ...[[34, 0], [16, 1], [2, 2], [-8, 3], [-14, 0], [-14, 1], [-14, 2], [-14, 3]].map(([l, k]) => () => loose(l, k)), ...[0, 45, 90, 135].map((d) => () => PEG(d))],
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x);
      stamp(wash(his, 0), X - 47, y + 10);
      if (age >= 120 || age >= PLAIN) return;
      if (age < 3) stamp(hang(age >= 0 ? 0 : view.reduced ? 0 : [0, 1, 2, 1][Math.floor(t / 18) % 4]), X - W / 2 - 4, y - 1);
      else if (age < FREE) {
        const n = Math.min(3, Math.floor((age - 3) / 3));
        const [l, k] = [[34, 0], [16, 1], [2, 2], [-8, 3]][n];
        stamp(loose(l, k), X - W / 2 - 6, y - 46);
      } else {
        const k = age - FREE;
        // (As fast as he runs and a little over: it goes with him.)
        const [vx, up] = upright() ? [3.1, k * 0.7 + k * k * 0.012] : [4.2, k * 0.35 + k * k * 0.01];
        stamp(loose(-14, (3 + Math.floor((age - FREE) / 8)) % 4), Math.round(X - W / 2 - 6 + k * vx), Math.round(y - 46 - up));
      }
      for (const [px, at] of PEGS) {
        const k = age - at;
        if (k < 0) stamp(PEG(0), X + px - 10, y - 13);
        else if (k < 40) {
          if (k < 7) star(X + px, y - 2, k, 5);
          stamp(PEG([0, 45, 90, 135][Math.floor(k / 5) % 4]), Math.round(X + px - 10 + k * 1.3), Math.round(y - 13 - k * 2.6 + k * k * 0.1 * (0.8 + smooth(clamp(k / 40)))));
        }
      }
    }
  };
}

// --- 4. The tailor's dummy --------------------------------------------------------------------------------------------------------------------------

/** Cut out and pinned on a tailor's dummy as tall as the trees. The pins give way, and under it is what the tailor was making before he came. */
function dummy(his: His) {
  const { once, stamp, star, clamp, turn, PLAIN } = his;
  const W = 84;
  const H = 124;
  const C = W / 2;
  /** Half its width at a row: shoulders, waist, hips, and the skirt. */
  const half = (y: number) => (y < 16 ? 5 + Math.sqrt(clamp((y - 8) / 8)) * 12 : y < 44 ? 17 - ((y - 16) / 28) * 7 + Math.sin(((y - 16) / 28) * Math.PI) * 2 : 10 + Math.sin(clamp((y - 44) / 50) * Math.PI * 0.5) * 20 + (y - 44) * 0.06);
  const WOOL = ["#4d6f86", "#3b5a70", "#2c4457"] as const;
  const bunad = () =>
    once("a bunad on its dummy", () => {
      const p = his.pix(W, H);
      his.fill(p, C - 2, 90, 4, H - 90, "#8a6a4c"), his.fill(p, C - 2, 90, 1, H - 90, "#b08a64");
      his.rows(p, C - 5, 0, ["...oooo...", "..oOOOOd..", "..oOOOOd..", "...oOOd...", "....Od....", "...oOOd...", "..oOOOOd.."], { o: "#c79f74", O: "#a88058", d: "#7c5c3e" });
      for (let y = 8; y < 94; y++) {
        const w = half(y);
        for (let x = -w; x <= w; x++) {
          const q = x / w;
          const fold = y > 48 ? Math.sin(q * 9 + 0.6) : 0;
          let c: string = q < -0.45 ? WOOL[0] : q > 0.5 || fold < -0.75 ? WOOL[2] : WOOL[1];
          // The shirt's yoke, white, and its silver; the bodice's red edge; the belt.
          if (y < 24 && Math.abs(x) < 13 - (y - 8) * 0.55) c = q > 0.4 ? "#d9d8d0" : "#f4f2ea";
          else if (y < 26 && Math.abs(x) < 15 - (y - 8) * 0.55) c = "#a85f52";
          if (y >= 43 && y < 47) c = (Math.floor(x + 40) % 4 < 2) === (y % 2 === 0) ? "#d7d9dc" : "#8f979f";
          // Its hem, embroidered: small roses in leaves, on the dark.
          if (y > 74 && y < 90) {
            const u = Math.floor(x + 60 + Math.sin(q * 3)) % 9;
            const v = y - 76;
            const d = Math.hypot(u - 4, v - 6);
            if (v === 0 || v === 13) c = "#c9b48a";
            else if (d < 1.2) c = "#f0e2c4";
            else if (d < 3) c = "#b4685c";
            else if ((u + v) % 5 === 0 && v > 1 && v < 12) c = "#7f9f76";
          }
          his.put(p, C + x, y, c);
        }
      }
      his.fill(p, C - 1, 14, 2, 2, "#d7d9dc"), his.fill(p, C - 2, 17, 4, 4, "#c3c8cd"), his.fill(p, C - 1, 18, 2, 2, "#f4f2ea");
      return p;
    }, "#2e2a30");
  type Piece = "left" | "right" | "bust" | "sleeve";
  const HANG: Record<Piece, readonly [number, number, number]> = { sleeve: [-19, 17, 3], bust: [2, 24, 11], left: [-14, 50, 20], right: [13, 50, 29] };
  /** One cut of the gown, as it is pinned on (its pin at the picture's middle), or turned and falling. */
  const cut = (n: Piece, deg: number, soft: boolean) =>
    once(`a cut of the gown ${n} ${deg} ${soft}`, () => {
      const S = 110;
      const p = his.pix(S, S);
      const [px, py] = HANG[n];
      const M = S / 2;
      const at = (x: number, y: number, c: string) => his.put(p, M + x - px, M + y - py, c);
      if (n === "sleeve") {
        for (let y = -13; y <= 15; y++)
          for (let x = -14; x <= 12; x++) {
            const r = (x / 13) ** 2 + (y / 14) ** 2;
            if (r <= 1) at(px - 6 + x, py + 1 + y, r > 0.84 && y > 5 ? HEM : cloth(x + 20, y + 20, Math.sin(x * 0.7), soft));
          }
      } else
        for (let y = n === "bust" ? 13 : 45; y < (n === "bust" ? 47 : 101); y++) {
          const w = half(Math.min(y, 93)) + 3 + (n === "bust" ? 0 : (y - 45) * 0.1);
          for (let x = -w; x <= w; x++) {
            if (n === "left" ? x > 1 : n === "right" ? x < 0 : false) continue;
            // The neck of it, cut in a heart.
            if (n === "bust" && y < 19 + Math.abs(Math.abs(x) - 7) * 0.7 + (Math.abs(x) < 3 ? 3 : 0) - (Math.abs(x) > 12 ? 9 : 0)) continue;
            const seam = n === "left" ? 1 - x : n === "right" ? x : 99;
            const hem = n !== "bust" && y > 93;
            const fold = Math.sin((x / w) * 9 + 0.6);
            const c = hem ? (fold < -0.2 ? HEM_SHADE : HEM) : seam < 2 ? (soft ? E.orangeLight : HEM) : seam > 3 && seam < 5 && y % 5 < 3 ? (soft ? E.amber : E.white) : n === "bust" && Math.abs(x) > w - 2 && !soft ? HEM : cloth(x + 50, y, fold, soft);
            at(x, y, c);
          }
        }
      return deg ? turn(p, deg, M, M, S, S, M, M) : p;
    }, soft ? SOFT_RIM : undefined);
  const PIN = (deg: number) =>
    once(`a great pin ${deg}`, () => {
      const p = his.pix(7, 20);
      his.fill(p, 3, 5, 1, 14, "#dfe6ec"), his.fill(p, 4, 5, 1, 12, "#97a2ad");
      for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) if (Math.hypot(x - 2.5, y - 2.5) < 3) his.put(p, x, y, x + y < 4 ? E.poisonLight : E.poison);
      return turn(p, deg, 3, 19, 44, 44, 22, 22);
    });
  const tape = (n: number) =>
    once(`a tape measure ${n}`, () => {
      const p = his.pix(60, 64);
      along(his, p, 78 - n * 26, (s) => (s < 34 ? [13 + s, 12 + Math.sin((s / 34) * Math.PI) * 7, 0] : [47 + Math.sin((s - 34) * 0.12) * 1.5, 12 + s - 34, Math.PI / 2]), () => 1.5, (s, m) => (Math.floor(s) % 4 === 0 && m < 0.5 ? E.line : "#f4f2ea"));
      if (n === 0) along(his, p, 26, (s) => [13 - s * 0.05, 12 + s, Math.PI / 2], () => 1.5, (s, m) => (Math.floor(s) % 4 === 0 && m < 0.5 ? E.line : "#f4f2ea"));
      return p;
    });
  const ORDER: Piece[] = ["right", "left", "bust", "sleeve"];
  const FALLS = [0, 25, 50, 75];
  return {
    ends: 110,
    ahead: [bunad, ...ORDER.flatMap((n) => [() => cut(n, 0, false), ...FALLS.map((d) => () => cut(n, n === "left" || n === "sleeve" ? -d : d, true))]), ...[0, 1, 2].map((n) => () => tape(n)), ...[0, 40, 80, 120, 160].map((d) => () => PIN(d))],
    draw(x: number, y: number, age: number, t: number) {
      const X = Math.round(x);
      const top = y - H + (upright() ? 0 : 26);
      stamp(bunad(), X - C, top);
      if (age >= 110 || age >= PLAIN) return;
      for (const n of ORDER) {
        const [px, py, at] = HANG[n];
        const k = age - at;
        if (k >= 80) continue;
        if (k < 0) {
          stamp(cut(n, 0, false), X + px - 55, top + py - 55);
          continue;
        }
        // Down as a leaf comes down: over to its side, back a little, and in behind the bank.
        const s = n === "left" || n === "sleeve" ? -1 : 1;
        const d = FALLS[Math.min(3, Math.floor(k / 11))];
        stamp(cut(n, s * d, true), Math.round(X + px - 55 + s * (Math.sin(k * 0.11) * 12 + k * 0.5)), Math.round(top + py - 55 + k * 0.4 + k * k * 0.035));
      }
      if (age < 44) stamp(tape(age < 34 ? 0 : age < 39 ? 1 : 2), X - 30, top + (age < 34 ? 0 : -4));
      for (const n of ORDER) {
        const [px, py, at] = HANG[n];
        const k = age - at;
        const lean = n === "left" || n === "sleeve" ? -40 : 40;
        if (k < 0) stamp(PIN(lean), X + px - 22, top + py - 22);
        else if (k < 46) {
          if (k < 7) star(X + px, top + py, k, 6);
          stamp(PIN([40, 80, 120, 160][Math.floor(k / 6) % 4]), Math.round(X + px - 22 + k * (lean > 0 ? 2.4 : -1.7)), Math.round(top + py - 22 - k * 3 + k * k * 0.075));
        }
      }
      if (age < 0 && !view.reduced && t % 190 < 12) star(X + 14, top + 14, t % 190, 5);
    }
  };
}

// --- 5. The chimney, laced ----------------------------------------------------------------------------------------------------------------------------

/** A chimney laced up in the cloth so hard that it cannot smoke. The laces go, one by one; it breathes out. */
function laced(his: His) {
  const { once, stamp, star, clamp, turn, R, PLAIN } = his;
  const BRICK = ["#c08a74", "#a87060", "#8c5a4e", "#6d463f"] as const;
  const W = 64;
  const C = W / 2;
  const UP = 150;
  const LOW = 120;
  const [T0, T1] = [38, 122];
  /** Half its width at a row, `g` from laced (0) over itself again (4) to more than that (5). */
  const wide = (y: number, g: number) => {
    const own = 11 + y * 0.022;
    if (g === 4) return own;
    const u = (y - T0) / (T1 - T0);
    const waist = u > -0.35 && u < 1.25 ? Math.exp(-(((u - 0.52) / 0.24) ** 2)) : 0;
    const full = Math.exp(-(((u + 0.02) / 0.2) ** 2)) + Math.exp(-(((u - 1.06) / 0.16) ** 2)) * 0.8;
    if (g === 5) return own + 4.5 * Math.exp(-(((u - 0.5) / 0.5) ** 2));
    const hard = 1 - g / 4;
    return own + hard * (full * 6.5 - waist * 5.5);
  };
  const stack = (g: number) =>
    once(`a laced chimney ${g}`, () => {
      const p = his.pix(W, UP);
      for (let y = 0; y < UP; y++) {
        const w = wide(y, g) + (y < 5 ? 3 : y < 8 ? 2 : y > 13 && y < 16 ? 1.5 : 0);
        // (Its courses bend with it.)
        for (let x = -Math.round(w); x < Math.round(w); x++) {
          const q = x / w;
          const v = y + (g < 4 ? Math.round(q * q * -2) : 0);
          const course = Math.floor((v + 400) / 4);
          const joint = (v + 400) % 4 === 3 || (Math.round(q * 13) + (course % 2) * 3 + 60) % 6 === 0;
          const lit = q < -0.55 ? 0 : q < 0.25 ? 1 : q < 0.7 ? 2 : 3;
          his.put(p, C + x, y, joint ? BRICK[Math.min(3, lit + 1)] : BRICK[lit]);
        }
      }
      return p;
    }, "#86665c");
  const shaft = () =>
    once("the laced chimney's foot", () => {
      const p = his.pix(W, LOW);
      for (let y = 0; y < LOW; y++) {
        const w = 11 + (y + UP) * 0.022;
        for (let x = -Math.round(w); x < Math.round(w); x++) {
          const q = x / w;
          const course = Math.floor((y + UP + 400) / 4);
          const joint = (y + UP + 400) % 4 === 3 || (Math.round(q * 13) + (course % 2) * 3 + 60) % 6 === 0;
          const lit = q < -0.55 ? 0 : q < 0.25 ? 1 : q < 0.7 ? 2 : 3;
          his.put(p, C + x, y, brickAt(joint ? BRICK[Math.min(3, lit + 1)] : BRICK[lit], LOW - 22 - y));
        }
      }
      return p;
    }, "#86665c");
  const LACES = 5;
  /** The corset: `g` as the chimney's; the lacing gapes as it gives. `off`, sprung and flying, turned so many degrees. */
  const corset = (g: number, off?: number) =>
    once(`a chimney's corset ${g} ${off}`, () => {
      const soft = off !== undefined;
      const S = 110;
      const p = his.pix(S, S);
      const M = S / 2;
      for (let y = T0 - 4; y <= T1 + 10; y++) {
        const w = soft ? 24 - 5 * Math.sin(((y - T0) / (T1 - T0)) * Math.PI) : wide(y, g) + 2.5;
        const gap = soft ? 0 : 2 + g * 1.4;
        for (let x = -Math.round(w); x < Math.round(w); x++) {
          // Its top cut in a heart, its foot in a frill.
          if (y < T0 + 3 - Math.sin((Math.abs(x) / w) * Math.PI) * 6 + (Math.abs(x) < 3 ? 3 : 0)) continue;
          if (Math.abs(x) < gap && y < T1 - 2) continue;
          const q = x / w;
          const frill = y > T1 + Math.sin(x * 0.9) * 1.5;
          const bone = [0.36, 0.68].some((b) => Math.abs(Math.abs(q) - b) < 0.03);
          const edge = Math.abs(x) < gap + 2 || y < T0 + 1 || (y > T1 - 4 && !frill);
          his.put(p, M + x, M + y - (T0 + T1) / 2, frill ? (Math.sin(x * 0.9) > 0 ? HEM : HEM_SHADE) : edge || bone ? (soft && (bone || Math.abs(x) < gap + 2) ? E.orangeLight : q > 0.5 ? HEM_SHADE : HEM) : cloth(Math.asin(clamp(q, -1, 1)) * 24 + 40, y, q > 0.6 ? -1 : 0, soft));
        }
      }
      return soft ? turn(p, off, M, M, S, S, M, M) : p;
    }, off !== undefined ? SOFT_RIM : undefined);
  /** From here up, in steps from the ring's coming: the laces' own times. */
  const PING = [4, 11, 17, 22, 26];
  const BURST = 30;
  const puff = (x: number, y: number, k: number, r: number) => {
    const s = Math.round(r * clamp(k / 10 + 0.4));
    if (s < 1) return;
    for (let j = -s; j <= s; j++) {
      const h = Math.round(Math.sqrt(s * s - j * j));
      R(Math.round(x) - h, Math.round(y) + j, h * 2, 1, j < -s * 0.2 ? "#ffffff" : j < s * 0.5 ? "#f4f3ee" : "#e9e8e3");
    }
  };
  /** One lace, crossed over. */
  const lace = (g: number) =>
    once(`a lace ${g}`, () => {
      const gap = Math.round(3 + g * 1.4);
      const p = his.pix(21, 10);
      for (let j = -gap; j <= gap; j++) for (const d of [1, -1]) his.fill(p, 10 + j, 4 + d * Math.round((j / gap) * 4), 1, 2, E.white);
      return p;
    }, null);
  return {
    ends: 190,
    ahead: [shaft, ...[0, 1, 2, 3].map((g) => () => lace(g)), ...[0, 1, 2, 3, 4, 5].map((g) => () => stack(g)), ...[0, 1, 2, 3].map((g) => () => corset(g)), ...[0, 30, 60, 90, 120].map((d) => () => corset(0, d))],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= 190 || age >= PLAIN;
      const X = Math.round(x);
      const top = y - UP - LOW + 22 + (upright() ? 0 : 76);
      const gone = age < 0 ? 0 : PING.filter((s) => age >= s).length;
      const g = calm ? 4 : age < BURST ? Math.min(3, Math.floor(gone * 0.7)) : age < 42 ? 5 : 4;
      const jolt = !calm && age >= 0 && age < BURST && PING.some((s) => age >= s && age < s + 2) ? 1 : 0;
      // It holds its breath, and holds it.
      stamp(stack(g), X - C, top - jolt), stamp(shaft(), X - C, top + UP - 1);
      const cy = top + (T0 + T1) / 2;
      if (age < BURST) {
        stamp(corset(g), X - 55, cy - 55 - jolt);
        for (let i = 0; i < LACES; i++) {
          const ly = Math.round(T0 + 10 + i * 15);
          if (i >= gone) stamp(lace(g), X - 10, top + ly - 4);
          else if (age - PING[i] < 16) {
            const k = age - PING[i];
            if (k < 7) star(X, top + ly, k, 6);
            R(X + Math.round(k * 2), top + ly - Math.round(k * 1.6 - k * k * 0.09), 5, 2, E.white), R(X - 4 - Math.round(k * 2), top + ly - Math.round(k * 1.4 - k * k * 0.09), 5, 2, E.white);
          }
        }
        // The bow at its waist, for as long as it holds.
        if (gone < 5) R(X - 9, top + 80, 7, 5, E.white), R(X + 2, top + 80, 7, 5, E.white), R(X - 2, top + 81, 4, 4, E.whiteShade), R(X - 5, top + 85, 2, 8, E.white), R(X + 3, top + 85, 2, 10, E.white);
      } else if (age < BURST + 70) {
        const k = age - BURST;
        if (k < 9) star(X, cy, k, 16, E.white);
        stamp(corset(0, [0, 30, 60, 90, 120][Math.min(4, Math.floor(k / 9))]), Math.round(X - 55 + k * 2.6), Math.round(cy - 55 - k * 1.8 + k * k * 0.055));
      }
      // Everything it has had to keep in, at once; and then as it has always smoked.
      if (!calm && age >= 34 && age < 120)
        for (let i = 0; i < 7; i++) {
          const k = age - 34 - i * 3;
          if (k > 0 && k < 62) puff(X + (rnd(i, 1) - 0.4) * 16 * clamp(k / 24) + k * 0.36, top - 6 - k * (0.95 + (i % 3) * 0.1), k, (14 - i * 0.7) * (1 - clamp((k - 34) / 28)));
        }
      if (age >= 120)
        for (let i = 0; i < 3; i++) {
          const k = view.reduced ? i * 24 + 6 : (t * 0.35 + i * 24) % 72;
          if (calm || age - 120 > k * 2.8) puff(X + k * 0.3 + Math.sin(k * 0.12) * 2, top - 2 - k * 0.5, 10, 2 + (1 - k / 72) * 2.4);
        }
    }
  };
}

// --- 6. The gown ------------------------------------------------------------------------------------------------------------------------------------------

/**
 * The gown, for somebody as large as a factory: the factory has put its two chimneys through the sleeves. The cat from the first ball has the end of it.
 * It runs out from the hem up, a row at a time and faster and faster, onto a ball on the chimney, under the cat, until there is no gown.
 */
function gown(his: His) {
  const { once, stamp, star, smooth, clamp, R, PLAIN } = his;
  const BRICK = ["#b98570", "#a06a5a", "#84544a", "#6a443d"] as const;
  /** Its two sizes: upright, and on its side, where there is half the room. `arm`, how far out a chimney stands; `fat`, the ball when it is all wound. */
  const BIG = { s: 1, arm: 52, up: 54, hem: 126, fat: 18 };
  const SMALL = { s: 0.54, arm: 33, up: 29, hem: 71, fat: 10 };
  type Size = typeof BIG;
  const chimney = (z: Size) =>
    once(`the gown's chimney ${z.s}`, () => {
      const w = Math.round(8 * (z.s + 1) * 0.5);
      const p = his.pix(24, 250);
      for (let y = 0; y < 250; y++) {
        const h = Math.round(w - 1 + y * 0.014) + (y < 4 ? 2 : y < 6 ? 1 : 0);
        for (let x = -h; x < h; x++) {
          const q = x / h;
          const joint = y % 4 === 3 || (x + 40 + (Math.floor(y / 4) % 2) * 3) % 6 === 0;
          const lit = q < -0.5 ? 0 : q < 0.3 ? 1 : 2;
          his.put(p, 12 + x, y, brickAt(BRICK[joint ? lit + 1 : lit], (z.s === 1 ? 200 : 105) - y));
        }
      }
      return p;
    }, "#86665c");
  /** The gown's own picture: the row of its bust's top, and its middle. */
  const TOP = 64;
  const MID = 84;
  const onIt = (s: number) => (u: number, v: number, fold: number) => cloth(u / Math.max(0.75, s) + 60, v / Math.max(0.75, s) + 40, fold);
  /** Its sleeves, a picture of their own (the whole gown in one took a frame too long to make). */
  const sleeves = (z: Size) =>
    once(`the gown's sleeves ${z.s}`, () => {
      const { s } = z;
      const p = his.pix(MID * 2, Math.round(TOP + 30 * s));
      const print = onIt(s);
      // The sleeves: from the shoulders out and up onto the chimneys, wider and wider, and a boa round each cuff.
      for (const d of [-1, 1]) {
        const [x0, y0, x1, y1] = [15 * s * d, 7 * s, z.arm * d, -z.up * 0.62];
        const long = Math.hypot(x1 - x0, y1 - y0) + 6 * s;
        const a0 = Math.atan2(y1 - y0, x1 - x0);
        const path = (k: number): readonly [number, number, number] => {
          const q = clamp(k / long);
          // Out first, and then up.
          const e = Math.sin(q * Math.PI * 0.5);
          const f = 1 - Math.cos(q * Math.PI * 0.5);
          return [MID + x0 + (x1 - x0) * e, TOP + y0 + (y1 - y0) * f, a0 + d * (0.5 - q) * -1.1];
        };
        along(his, p, long, path, (k) => (8 + (k / long) ** 1.6 * 7) * s, (k, n) => print(k + (d > 0 ? 7 : 0), n + 13, Math.sin(k * 0.22 + n * 0.1)));
        const [cx, cy] = [MID + x1, TOP + y1 - 2 * s];
        for (let i = -3; i <= 3; i++) feather(p, cx + i * 5.2 * s, cy + Math.abs(i) * -0.6 + (i % 2) * 2, 5.2 * s + 1, i);
      }
      return p;
    });
  /** The gown's own work, and as much of it as is done: its cloth row by row, then its sash and its boa. Too much for one frame. */
  const sewn = new Map<Size, { p: ReturnType<His["pix"]>; y: number }>();
  const worked = new Set<Size>();
  const sew = (z: Size, to = z.hem) => {
    const { s } = z;
    const w0 = sewn.get(z) ?? { p: his.pix(MID * 2, Math.round(z.hem + 14 + 8)), y: -3 };
    sewn.set(z, w0);
    const { p } = w0;
    const print = onIt(s);
    // The body: a neck cut in a heart, a waist, and a skirt as wide as a street.
    const half = (y: number) => {
      const v = y / z.hem;
      return s * (v < 0.27 ? 22 - Math.sin((v / 0.27) * Math.PI * 0.5) ** 2 * 9 : 13 + Math.pow((v - 0.27) / 0.73, 0.72) * 52);
    };
    for (; w0.y < to; w0.y++) {
      const { y } = w0;
      const w = half(Math.max(0, y));
      for (let x = -Math.round(w); x <= w; x++) {
        const q = x / w;
        if (y < 7 * s - Math.sin(Math.abs(q) * Math.PI) * 9 * s + (Math.abs(q) < 0.16 ? 3 * s : 0)) continue;
        const v = y / z.hem;
        const fold = v > 0.3 ? Math.sin(q * 11 + Math.sin(q * 5) * 0.8) : 0;
        const rim = y < 10 * s - Math.sin(Math.abs(q) * Math.PI) * 9 * s + (Math.abs(q) < 0.16 ? 3 * s : 0);
        // A slip of pink where the skirt opens on one side.
        const slit = v > 0.42 && q > 0.3 - (v - 0.42) * 0.12 && q < 0.3 + (v - 0.42) * 0.42;
        const u = Math.asin(clamp(q, -1, 1)) * w * 0.86;
        // The small one has a tier of pink: there the last flag's pillar goes by before it, and its yellow edge is not seen against leopard.
        const tier = s < 1 && v > 0.5 && v < 0.88;
        his.put(p, MID + x, 8 + y, rim ? HEM : tier ? (fold > 0.55 ? E.magenta : fold < -0.45 ? HEM_SHADE : HEM) : slit ? (Math.floor(q * 40) % 4 === 0 ? E.magenta : Math.floor(q * 40) % 4 === 1 ? HEM_SHADE : HEM) : v > 0.25 && v < 0.31 ? (fold < 0 ? HEM_SHADE : HEM) : print(u, y, fold));
      }
    }
    if (to < z.hem) return;
    // The sash's bow on the hip, its two ends, and the boa along the hem.
    const by = 8 + z.hem * 0.28;
    for (const d of [-1, 1]) for (let i = 0; i < 12 * s; i++) his.fill(p, MID - 10 * s + d * i, by - 1 - i * 0.45, 1, 3 + i * 0.9, i > 9 * s ? HEM_SHADE : HEM);
    along(his, p, 34 * s, (k) => [MID - 11 * s - k * 0.24, by + k, Math.PI / 2 + 0.2], () => 2.6 * s, (_k, n) => (n > 1 ? HEM_SHADE : HEM));
    along(his, p, 27 * s, (k) => [MID - 9 * s + k * 0.2, by + k, Math.PI / 2 - 0.2], () => 2.6 * s, (_k, n) => (n > 1 ? HEM_SHADE : HEM));
    his.fill(p, MID - 12 * s, by - 2, 5 * s, 6 * s, E.plum);
    const n = Math.round(half(z.hem) / (4.4 * s));
    // Two rows of it on the great one: the last flag's pillar goes by just over the hem, and its yellow edge is seen against pink.
    if (s === 1) for (let i = -n + 1; i < n; i++) feather(p, MID + (i / n) * half(z.hem - 9), 8 + z.hem - 10 + (Math.abs(i) % 2) * 2 - Math.abs(i / n) ** 2 * 3, 6.4, i + 3);
    for (let i = -n; i <= n; i++) feather(p, MID + (i / n) * half(z.hem), 8 + z.hem - 1 + (Math.abs(i) % 2) * 2 - Math.abs(i / n) ** 2 * 3, 6.4 * s, i);
    sewn.delete(z), worked.add(z);
    return p;
  };
  const dress = (z: Size) => once(`the gown ${z.s}`, () => sew(z)!);
  const some = (z: Size, to: number) => () => void (worked.has(z) || sew(z, z.hem * to));
  /** A tuft of boa. */
  function feather(p: Pix, x: number, y: number, r: number, i: number) {
    for (let b = -r; b <= r; b++)
      for (let a = -r; a <= r; a++) {
        const k = Math.hypot(a, b) + Math.sin(Math.atan2(b, a) * 5 + i) * 1.1;
        if (k > r) continue;
        his.put(p, x + a, y + b, -a - b * 1.3 > r * 0.75 ? E.plumLight : a + b > r * 0.7 ? E.plum : HEM);
      }
  }
  const [START, WOUND] = [8, 112];
  const sizes = (z: Size) => Array.from({ length: 10 }, (_, i) => Math.round(4 + (z.fat - 4) * (i / 9)));
  const aheadOf = (z: Size) => [() => chimney(z), () => sleeves(z), some(z, 0.5), some(z, 0.8), () => dress(z), ...sizes(z).flatMap((r) => [() => ball(his, r, 0), () => ball(his, r, 4)])];
  return {
    ends: 220,
    ahead: [...aheadOf(BIG), ...aheadOf(SMALL), () => wash(his, 1), () => wash(his, 2), ...CATS(his, true)],
    draw(x: number, y: number, age: number, t: number) {
      const calm = age >= 220 || age >= PLAIN;
      const z = upright() ? BIG : SMALL;
      const X = Math.round(x);
      /** The bust's row. */
      const top = y - (upright() ? 146 : 76);
      const cap = top - z.up;
      if (age >= WOUND - 4) {
        // The line between the chimneys, let down as the last of it goes: other people's sheets.
        const f = calm ? 1 : clamp((age - WOUND + 4) / 20);
        if (f > 0.02) stamp(wash(his, z === BIG ? 1 : 2), X - (z === BIG ? 49 : 32), Math.round(cap + 16 + (1 - smooth(f)) * -10));
      }
      stamp(chimney(z), X - z.arm - 12, cap), stamp(chimney(z), X + z.arm - 12, cap);
      const f = dress(z);
      const H = Math.round(TOP + z.hem + 14);
      const q = age < START ? 0 : clamp((age - START) / (WOUND - START));
      // How many of its rows are gone, from the hem: slowly, and then not.
      const rows = calm ? H : H * (q * 0.35 + q * q * 0.65);
      const cut = Math.floor(H - rows);
      const bx = X + z.arm;
      if (cut > 0 && q < 1) {
        const both = () => (stamp(sleeves(z), X - MID, top - TOP), stamp(f, X - MID, top - 8));
        if (q === 0) both();
        else {
          const g = ctx();
          // The row that is running out, one way and then the other.
          const way = cut % 2 ? 1 : -1;
          const part = (rows % 1) * 2 - 1;
          const w = z.s * 62 * clamp((cut - TOP + 20) / z.hem + 0.3);
          for (const [cx, cy, cw, ch] of [[-MID, 0, MID * 2, cut - 3], way > 0 ? [Math.round(part * w), cut - 3, MID * 2, 3] : [-MID, cut - 3, MID + Math.round(-part * w), 3]]) {
            if (ch <= 0 || cw <= 0) continue;
            g.save(), g.beginPath(), g.rect(X + cx - view.camX, top - TOP + cy - view.camY, cw, ch), g.clip();
            both();
            g.restore();
          }
          const hx = X + Math.round(part * w * way);
          strand(his, hx, top - TOP + cut - 2, bx - 3, cap - 2, -6 * (1 - q));
        }
      }
      if (age < 0 && !view.reduced && t % 170 < 14) star(X + (t % 340 < 170 ? -20 : 26) * z.s, top + 60 * z.s, t % 170, 6);
      // The ball on its chimney, and the cat on the ball.
      const n = calm ? 9 : Math.min(9, Math.floor(q * 9.99));
      const r = sizes(z)[n];
      const turning = q > 0 && q < 1 ? Math.floor((age - START) * 0.24) : 0;
      stamp(ball(his, r, turning), bx - r - 3, cap + 3 - r * 2 - 3);
      const feet = cap + 4 - r * 2;
      const how = calm || age > WOUND + 34 ? "lie" : q > 0 && q < 1 ? (Math.floor(age / 5) % 2 ? "run" : "run2") : age < 0 && !view.reduced && Math.floor(t / 26) % 3 === 0 ? "sit2" : "sit";
      cat(his, how, bx, feet + (how === "lie" ? 2 : 0), true);
      // The other chimney may smoke again, and a gull has found out.
      if (age > WOUND + 10)
        for (let i = 0; i < 3; i++) {
          const k = view.reduced ? i * 24 + 6 : (t * 0.35 + i * 24) % 72;
          const s = Math.round(1 + (1 - k / 72) * 2.6);
          if (calm || age - WOUND - 10 > k * 1.2) for (let j = -s; j <= s; j++) R(Math.round(X - z.arm + k * 0.3) - Math.round(Math.sqrt(s * s - j * j)), Math.round(cap - 3 - k * 0.5) + j, Math.round(Math.sqrt(s * s - j * j)) * 2, 1, j < 0 ? "#f6f5f0" : "#d9dad8");
        }
    }
  };
}

// --- The list ----------------------------------------------------------------------------------------------------------------------------------------------

/** Akerselva, flag by flag: spun, woven, hung out, cut, tried on, worn. */
export function hisAkerselva(his: His, at: Places): ReturnType<NonNullable<LevelDef["art"]["dressed"]>> {
  const [T1, T2, T3, POOL] = at.ground;
  const [spun, woven, hung, tried, tight, worn] = [yarn(his), tongue(his), bolt(his), dummy(his), laced(his), gown(his)];
  const near = { at: 0.4 as const, own: true };
  return [
    // (Over the sign's words, which are said as he touches the first flag and the fifth.)
    { name: "yarn", flag: 0, ...near, x: 1040, y: T1 - 2, half: 260, ...spun },
    // It stands on the terrace under the fall, as the trees there do, and looks over the edge.
    { name: "tongue", flag: 1, ...near, x: 1530, y: T2 - 2, half: 190, ...woven },
    { name: "bolt", flag: 2, at: 1, x: 2204, y: at.flume, half: 420, ...hung },
    { name: "dummy", flag: 3, ...near, x: 2600, y: T3 - 2, half: 130, ...tried },
    { name: "laced", flag: 4, ...near, x: 3245, y: POOL, half: 240, ...tight },
    { name: "gown", flag: 5, ...near, x: 3570, y: POOL, half: 110, ...worn }
  ];
}
