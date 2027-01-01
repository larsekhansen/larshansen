import { DUSK, LAMP, LINE, NIGHT, plumage } from "./colours";
import { Pen, Shape, dither, hex, mix, rnd, type Ink, type Plate, type Pt } from "./ink";
import { BY_LAMP, WOOD, evening, perched, propped, type Sits } from "./park";
import { box, chair } from "./place";
import { bird, feather, head as headOf, type Who } from "./ravens";
import { HIS, hisBelt, hisHead, hisShoulders, type Lit, type Mien } from "./viking";
import { belt, pair, table, type Bench, type Room as Box } from "./where";

// The last page, when the wind is back (order 157, ADR 0156): the feather in his belt, the two of them, the board, and who sits down on it.

/** The same lamp on the other side of a bird that looks the other way. */
const FROM_LEFT = plumage(mix(LAMP, DUSK, 0.18), [-0.5, -1], NIGHT, 0.08);
const LATE: Lit = { over: NIGHT, much: 0.2, rim: mix(LAMP, DUSK, 0.2), light: [-0.5, -0.9] };

/** His hip, with the belt; and behind him the chair with the one in it. What moves in it is `quill` and `dead`. */
export function hip(plate: Plate, r: Box) {
  const at = belt(r);
  evening(plate, r, at, 1);
  const [ox, oy, big] = at.other;
  chair(plate, at.X(ox), at.Y(oy), 1.3 * big * at.u, WOOD);
}
/** The feather stands `a` from where it hangs, and he has `lifts` of his crown's feathers up; or he has his eye open. */
export function stirs(plate: Plate, r: Box, a: number, o: { lifts?: number; wakes?: number }) {
  const at = belt(r);
  const [ox, oy, big] = at.other;
  const pen = new Pen(plate, at.X(ox), at.Y(oy + 5), 0.82 * big * at.u);
  const w = o.wakes ?? 0;
  propped(pen, FROM_LEFT, w ? { face: { open: w > 1 ? 1 : 0.34, low: 0.1, brow: 0.3, tilt: 0.3, pupil: 0.5, look: [0.1, -0.2], white: w > 1 ? 0 : 0.4, gape: 0, throat: 0, crown: 1.3, glint: w > 1 } } : { lifts: o.lifts });
  const [hx, hy, s] = at.him;
  hisBelt(new Pen(plate, at.X(hx), at.Y(hy), s * at.u), LATE, (q) => void feather(q.from(-46, 24, 1.3, -1.46 - a), plumage(mix(LAMP, DUSK, 0.1), [-0.4, -1]), LINE), at.side ? undefined : -400);
}

/** The two of them from near, awake, each in his chair. */
export function two(plate: Plate, r: Box) {
  const at = pair(r);
  evening(plate, r, at, 1);
  for (const [[x, y, k], d] of [[at.brother, -34], [at.ours, 34]] as const) chair(plate, at.X(x + d * k), at.Y(y + 196 * k), 1.22 * k * at.u, WOOD);
}
export function talks(plate: Plate, r: Box, brother: Sits, ours: Sits) {
  const at = pair(r);
  const [bx, by, bk] = at.brother;
  const [ox, oy, ok] = at.ours;
  perched(plate, "brother", at.X(bx), at.Y(by), bk * at.u, false, brother, FROM_LEFT);
  perched(plate, "ours", at.X(ox), at.Y(oy), ok * at.u, true, ours, BY_LAMP);
}

// --- The board ---
const N = 7;
const LIGHT = mix(hex("#d9bf8a"), NIGHT, 0.2);
const BROWN = mix(hex("#9a6a40"), NIGHT, 0.24);
const RIM = mix(hex("#5a3826"), NIGHT, 0.2);
/** What is on it, by column and row, the far row first: caps (two colours of enamel), stones, and the one of brass. He stands on the far edge; one step more, and he is nowhere. */
const CAPS = { red: [hex("#c8402f"), hex("#ff9478"), hex("#7a2018")], blue: [hex("#3b69ad"), hex("#8db4ea"), hex("#223f6c")] } as const;
type What = "red" | "blue" | "stone" | "king";
const GAME: readonly (readonly [number, number, What])[] = [
  [3, 0, "king"],
  [1, 0, "red"], [5, 1, "blue"], [2, 2, "red"], [4, 2, "stone"], [3, 3, "stone"], [0, 3, "blue"], [6, 4, "red"], [2, 4, "stone"], [4, 5, "red"], [1, 5, "stone"], [5, 6, "blue"], [3, 6, "red"]
];
/** A bottle cap the right way up: fluted round its edge, and a light on its enamel. */
function cap(pen: Pen, [c, lit, dark]: readonly Ink[], flat = 0.62) {
  const { plate } = pen;
  plate.fill(pen.oval(2, 7, 17, 17 * flat), mix(NIGHT, LINE, 0.4));
  const steel = mix(hex("#c9d2da"), NIGHT, 0.2);
  for (let k = 0; k < 18; k++) {
    const a = (k / 18) * Math.PI * 2;
    plate.fill(pen.oval(Math.cos(a) * 14, 3.4 + Math.sin(a) * 14 * flat, 2.5, 2.9), k % 2 ? steel : mix(steel, NIGHT, 0.35));
  }
  plate.fill(pen.oval(0, 1.4, 14, 14 * flat), dark);
  const top = pen.oval(0, -1, 12.6, 12.6 * flat);
  plate.fill(top, c);
  plate.edge(top, -0.5, -1, Math.max(1, pen.s * 2), lit);
  plate.fill(pen.oval(-4, -3.6, 3.6, 1.7), lit, top);
}
function stone(pen: Pen, n: number) {
  const { plate } = pen;
  const g = mix(hex(n % 2 ? "#8a8f9a" : "#a09a92"), NIGHT, 0.22);
  plate.fill(pen.oval(2, 7, 14, 8), mix(NIGHT, LINE, 0.4));
  const s = pen.shape([[-13, 3], [-10, -7], [0, -10 - (n % 3)], [10, -7], [13, 2], [8, 8], [-6, 9]]);
  plate.fill(s, g);
  plate.edge(s, 0.5, 1, pen.s * 4, mix(g, NIGHT, 0.45));
  plate.edge(s, -0.5, -1, Math.max(1, pen.s * 2), mix(g, hex("#ffe8cc"), 0.5));
}
/** A small thing of brass, turned, such as sits on the end of something. */
function king(pen: Pen) {
  const { plate } = pen;
  const [b, lit, dark] = [hex("#d8a03a"), hex("#ffe9a0"), hex("#7a501a")];
  plate.fill(pen.oval(4, 7, 16, 8), mix(NIGHT, LINE, 0.4));
  const foot = pen.shape([[-12, 4], [-11, -3], [0, -6], [11, -3], [12, 4], [6, 9], [-6, 9]]);
  plate.fill(foot, dark);
  plate.edge(foot, -0.4, -1, Math.max(1, pen.s * 2.4), b);
  const body = pen.shape([[-8, -2], [-5, -13], [-8, -20], [-6, -27], [0, -30], [6, -27], [8, -20], [5, -13], [8, -2], [0, 2]]);
  plate.fill(body, b);
  plate.edge(body, 1, 0.3, pen.s * 4, dark);
  plate.edge(body, -1, -0.5, Math.max(1, pen.s * 2), lit);
  pen.stroke([[-7, -14], [0, -12], [7, -14]], 2, dark, body);
}
const piece = (pen: Pen, what: What, n: number) => (what === "king" ? king(pen.from(0, 0, 1.15)) : what === "stone" ? stone(pen, n) : cap(pen, CAPS[what]));

/** All of it, seen from over it by one who bends down: `(c, r)` in squares from its far left corner, on the plate. */
export function whole(plate: Plate, r: Box) {
  const at = table(r);
  // What it lies on: the seat of a bench.
  const wood = mix(hex("#4a3038"), NIGHT, 0.3);
  plate.fill(box(r.x, r.y, r.x + r.w, r.y + r.h), (x, y) => {
    const k = (y - r.y) / (at.side ? 58 : 96) / at.u;
    const f = k - Math.floor(k);
    if (f < 0.045) return mix(LINE, NIGHT, 0.3);
    if (f < 0.075) return mix(wood, LAMP, 0.16);
    const grain = Math.sin(x * 0.02 + Math.floor(k) * 9 + Math.sin(y * 0.3 + x * 0.006) * 1.3);
    return dither(x, y, 0.34 + grain * 0.2) ? wood : mix(wood, LINE, 0.28);
  });
  const P = (c: number, q: number): [number, number] => {
    // Nearer is larger: the rows open toward us.
    const t = q / N;
    const e = t / (t + (1 - t) * (at.near[1] / at.far[1]));
    const half = at.far[1] + (at.near[1] - at.far[1]) * e;
    return [at.X(at.x + ((c / N) * 2 - 1) * half), at.Y(at.far[0] + (at.near[0] - at.far[0]) * e)];
  };
  const quad = (c0: number, q0: number, c1: number, q1: number) => new Pen(plate, 0, 0, 1).flat([P(c0, q0), P(c1, q0), P(c1, q1), P(c0, q1)].map(([x, y]) => [x, y] as unknown as Pt));
  const under = quad(-0.42, -0.4, N + 0.42, N + 0.34);
  plate.fill(new Shape(under.x0 + Math.round(5 * at.u), under.y0 + Math.round(12 * at.u), under.w, under.h, under.a), mix(NIGHT, LINE, 0.55));
  plate.fill(under, RIM);
  plate.edge(under, 0, 1, 7 * at.u, mix(RIM, LINE, 0.5));
  plate.edge(under, -0.4, -1, Math.max(1, at.u * 2), mix(RIM, LAMP, 0.5));
  for (let q = 0; q < N; q++) for (let c = 0; c < N; c++) {
    const light = (c + q) % 2 === 0;
    plate.fill(quad(c, q, c + 1, q + 1), (x, y) => {
      const g = rnd(x >> 3, (y >> 1) + c * 7 + q * 31);
      const base = light ? LIGHT : BROWN;
      return g < 0.16 ? mix(base, LINE, 0.16) : g > 0.9 ? mix(base, LAMP, 0.18) : base;
    });
  }
  for (const [c, q, what] of GAME) {
    const [x, y] = P(c + 0.5, q + 0.5);
    const size = (P(c + 1, q + 0.5)[0] - P(c, q + 0.5)[0]) / 42;
    piece(new Pen(plate, x, y, size), what, c * 3 + q);
  }
}
/** And their heads over it, one from each side, down toward the one at the edge. */
export function over(plate: Plate, r: Box, brother: Sits, ours: Sits) {
  const at = table(r);
  for (const [who, [x, y, k], left, o] of [["brother", at.brother, false, brother], ["ours", at.ours, true, ours]] as const) {
    const p = left ? BY_LAMP : FROM_LEFT;
    // From over the picture's edge: his neck and his back, and the head down in front.
    const pen = new Pen(plate, at.X(x), at.Y(y), k * at.u, 0, left);
    const s = pen.shape([[18, 20], [-4, -32], [-44, -62], [-110, -96], [-190, -84], [-190, 60], [-110, 64], [-50, 58], [-6, 50]]);
    plate.fill(s, p.black);
    for (let j = 0; j < 7; j++) for (let i = 0; i < 6; i++) {
      const [a, b] = [-22 - j * 17 - (i % 2) * 8, -34 - j * 5 + i * 17];
      pen.stroke([[a + 6, b - 4], [a, b + 4], [a - 7, b + 4]], [0, 2, 0], (i + j) % 3 ? p.dim : j < 3 ? p.sheen : p.dim, s);
    }
    plate.edge(s, 0.1, -1, (px, py) => Math.max(1, pen.s * (1 + rnd(px >> 2, py >> 1))), p.rim);
    perchedHead(plate, who, at.X(x), at.Y(y), k * at.u, left, o, p);
  }
}
function perchedHead(plate: Plate, who: Who, x: number, y: number, k: number, left: boolean, o: Sits, p: typeof BY_LAMP) {
  const [dx, dy] = o.at ?? [0, 0];
  headOf(new Pen(plate, x + dx * k, y + dy * k, k, (o.turn ?? 0) * (left ? -1 : 1), left), who, o.face, p);
}

// --- He sits ---
/** The bench, and the evening behind it. Its back is low, and behind him. */
export function seat(plate: Plate, r: Box, at: Bench) {
  const { X, Y, u, z } = at;
  evening(plate, r, at, 1);
  const [wood, rim, dark] = [mix(hex("#4a3038"), NIGHT, 0.2), mix(LAMP, DUSK, 0.3), mix(NIGHT, LINE, 0.5)];
  const [x0, x1] = [X(180 - at.half), X(180 + at.half)];
  const slat = (y: number, h: number, c: Ink) => {
    plate.fill(box(x0, Y(y), x1, Y(y + h)), (x, yy) => (dither(x, yy, 0.3 + 0.2 * Math.sin(x * 0.03 + y)) ? mix(c, LINE, 0.22) : c));
    plate.fill(box(x0, Y(y), x1, Y(y) + Math.max(1, 1.5 * u)), rim);
  };
  plate.fill(box(x0, Y(at.seat + 112 * z), x1, Y(at.seat + 132 * z)), mix(NIGHT, LINE, 0.6));
  for (const x of [180 - at.half + 40, 180 + at.half - 52]) plate.fill(box(X(x), Y(at.seat - 74 * z), X(x + 11 * z), Y(at.seat + 122 * z)), dark);
  slat(at.seat - 84 * z, 15 * z, wood);
  slat(at.seat - 58 * z, 15 * z, wood);
  plate.fill(box(x0, Y(at.seat - at.deep), x1, Y(at.seat)), (x, y) => (dither(x, y, 0.4) ? mix(wood, LAMP, 0.07) : wood));
  plate.fill(box(x0, Y(at.seat - at.deep), x1, Y(at.seat - at.deep) + Math.max(1, u)), dark);
  slat(at.seat, 11 * z, mix(wood, LINE, 0.2));
}
/** The board on the seat, from the front and a little over it, with what is left on it; and him on it. `away`, how far the brass one has gone. */
export function sits(plate: Plate, at: Bench, m: Mien, o: { brother: Sits; ours: Sits; puts?: 0 | 1 | 2 }) {
  const { X, Y, u } = at;
  const [hx, hy, hk] = at.him;
  const k = hk * u;
  const pen = new Pen(plate, X(hx), Y(hy), k);
  const c = (i: Ink) => mix(i, LATE.over, LATE.much);
  // The birds, one at each side, on the seat behind it; or both where the cap is, his brother on the back of the bench.
  const one = (who: Who) => {
    const [[x, y, k], left, q] = who === "brother" ? ([at.brother, at.brother[0] > hx, o.brother] as const) : ([at.ours, true, o.ours] as const);
    bird(new Pen(plate, X(x), Y(y) - 178 * k * u, k * u, 0, left), who, { face: q.face, turn: q.turn ?? 0, at: q.at, lean: 0.06 }, left ? BY_LAMP : FROM_LEFT);
  };
  one("brother");
  if (!o.puts) one("ours");
  // The board: its squares go in under him on both sides.
  const y1 = Y(at.seat - 1);
  const y0 = Y(at.seat - at.deep + 2);
  const [fw, nw] = [134 * hk * u, 148 * hk * u];
  const cx = X(hx);
  const Q = (a: number, b: number): [number, number] => [cx + (a * 2 - 1) * (fw + (nw - fw) * b), y0 - 8 * u + (y1 - y0) * b];
  const quad = (a0: number, b0: number, a1: number, b1: number) => new Pen(plate, 0, 0, 1).flat([Q(a0, b0), Q(a1, b0), Q(a1, b1), Q(a0, b1)].map(([x, y]) => [x, y] as unknown as Pt));
  const thick = 8 * u;
  const body = quad(-0.03, -0.06, 1.03, 1.06);
  const low = new Shape(body.x0, body.y0 + Math.round(thick), body.w, body.h, body.a);
  plate.fill(low, mix(RIM, LINE, 0.45));
  plate.fill(box(cx - nw * 1.06, Q(0, 1.06)[1], cx + nw * 1.06, Q(0, 1.06)[1] + thick), mix(RIM, LINE, 0.25));
  plate.fill(body, RIM);
  plate.edge(body, 0, -1, Math.max(1, u), mix(RIM, LAMP, 0.5));
  for (let b = 0; b < 3; b++) for (let a = 0; a < N + 2; a++) plate.fill(quad(a / (N + 2), b / 3, (a + 1) / (N + 2), (b + 1) / 3), (a + b) % 2 ? BROWN : LIGHT);
  plate.fill(box(cx - nw * 1.06, Q(0, 1.06)[1], cx + nw * 1.06, Q(0, 1.06)[1] + Math.max(1, u)), mix(RIM, LAMP, 0.55));
  const stands = (a: number, b: number, what: What, tip = 0) => piece(new Pen(plate, ...Q((a + 0.5) / (N + 2), (b + 0.5) / 3), 0.72 * u * (hk / 0.9), tip), what, a);
  if (!o.puts) stands(0, 1, "blue"), stands(1, 0, "stone", 0.3), stands(8, 2, "red", -0.3);
  // Him: the cape behind, the sweater, his thighs toward us and his boots on the ground.
  hisShoulders(pen, LATE, 178);
  const wool = [[-88, 150], [-94, 196], [-60, 214], [0, 218], [58, 214], [84, 194], [74, 150]] as const;
  const hem = pen.shape(wool as unknown as Pt[]);
  plate.fill(hem, c(HIS.tunic));
  for (let x = -90; x < 88; x += 6) pen.stroke([[x, 196], [x, 216]], 1.8, c(HIS.tunicShade), hem);
  const sash = pen.shape([[-92, 172], [0, 182], [78, 172], [80, 190], [0, 200], [-94, 190]]);
  plate.fill(sash, c(hex("#4a2f1a")));
  plate.edge(sash, 0, -1, Math.max(1, pen.s * 2), c(hex("#8a5c34")));
  const buckle = pen.shape([[10, 176, 1], [34, 175, 1], [35, 200, 1], [11, 201, 1]]);
  plate.fill(buckle, c(hex("#c8902a")));
  plate.fill(pen.shape([[16, 183, 1], [28, 182, 1], [29, 193, 1], [17, 194, 1]]), c(hex("#4a2f1a")));
  // The feather, in the belt, and it is not still.
  feather(pen.from(-70, 186, 1.06, -2.0), FROM_LEFT, LINE);
  plate.fill(pen.shape([[-94, 180], [-58, 184], [-56, 200], [-94, 192]]), c(hex("#4a2f1a")));
  const trews = c(hex("#4a3a34"));
  for (const d of [-1, 1]) {
    const q = pen.from(d * 44 - 4, 208);
    const shin = q.shape([[-27, 18], [-24, 96], [-21, 148], [21, 148], [24, 96], [29, 18]]);
    plate.fill(shin, c(mix(hex("#4a3a34"), LINE, 0.32)));
    for (let j = 0; j < 5; j++) q.stroke([[-27, 62 + j * 16], [0, 70 + j * 16], [27, 60 + j * 16]], [1, 3, 1], c(hex("#241a18")), shin);
    const thigh = q.shape([[-38, -6], [-36, 26], [-26, 50], [0, 56], [28, 48], [38, 24], [36, -8], [0, -14]]);
    plate.fill(thigh, trews);
    plate.edge(thigh, 0, 1, pen.s * 12, c(mix(hex("#4a3a34"), LINE, 0.4)));
    plate.edge(thigh, LATE.light[0], LATE.light[1], Math.max(1, pen.s * 1.6), LATE.rim);
    const shoe = q.shape([[-25, 138], [25, 138], [33, 158], [34, 174], [-34, 174], [-33, 158]]);
    plate.fill(shoe, c(hex("#3a2616")));
    q.stroke([[-33, 171], [33, 171]], 5, c(hex("#1c120c")), shoe);
    plate.edge(shoe, LATE.light[0], LATE.light[1], Math.max(1, pen.s * 1.6), LATE.rim);
  }
  // His arms down, a hand on each knee.
  for (const d of [-1, 1]) {
    const arm = pen.shape(d < 0 ? [[-74, 84], [-96, 130], [-100, 176], [-72, 218], [-44, 222], [-52, 196], [-74, 168], [-66, 128], [-54, 96]] : [[52, 84], [72, 96], [92, 140], [88, 184], [66, 220], [40, 222], [46, 198], [62, 172], [62, 132]]);
    plate.fill(arm, c(d < 0 ? HIS.tunicLit : HIS.tunic));
    plate.edge(arm, LATE.light[0], LATE.light[1], Math.max(1, pen.s * 1.8), LATE.rim);
    plate.edge(arm, 0.6, 0.6, pen.s * 7, c(HIS.tunicShade));
    const q = pen.from(d * 46 - 4, 224);
    const skin = c(HIS.skin);
    plate.fill(q.shape([[-17, -8], [-16, 12], [0, 20], [16, 12], [17, -8], [0, -14]]), skin);
    for (const x of [-11, -4, 4, 11]) q.stroke([[x, 2], [x * 1.1, 14], [x * 1.14, 25]], [8, 8, 6], skin), q.stroke([[x + 3.6, 6], [x * 1.1 + 4, 23]], 1.1, c(HIS.skinShade));
    const cuff = q.shape([[-19, -18], [18, -19], [19, -7], [-18, -6]]);
    plate.fill(cuff, c(HIS.wool));
  }
  hisHead(pen, m, LATE);
  // He has it in his bill, and sets it on its first square.
  if (!o.puts) return;
  const [ex, ey, ek] = at.ours;
  perched(plate, "ours", X(ex), Y(ey), ek * u, true, o.ours, BY_LAMP);
  // (The end of his bill, `turn`ed and moved as his head is.)
  const [dx, dy] = o.ours.at ?? [0, 0];
  const [s, k1] = [Math.sin(o.ours.turn ?? 0), Math.cos(o.ours.turn ?? 0)];
  const tip: [number, number] = [X(ex) - (dx + 68 * k1 - 12 * s) * ek * u, Y(ey) + (dy + 68 * s + 12 * k1) * ek * u];
  piece(new Pen(plate, ...(o.puts === 2 ? Q(8.5 / (N + 2), 0.84) : tip), 0.72 * u * (hk / 0.9), o.puts === 2 ? 0 : -0.35), "red", 8);
}
