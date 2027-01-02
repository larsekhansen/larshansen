import { LINE, neon, plumage, type Plumage } from "./colours";
import { Pen, Plate, Shape, clamp, dither, hex, mix, rnd, wander, type Ink, type Pt } from "./ink";
import { BROTHERS, OURS, bird, flying, type Face, type Who } from "./ravens";
import type { High, Near } from "./high";
import { perched } from "./park";
import { balloon } from "./words";

// The ledge over the town (order 158, ADR 0160), and the two of them on it with the board between. It is the board of Ekeberg and of the way home, with the
// same pieces on the same squares; here it is seen as they have it, from the side and a little over it, its far edge out over the drop.

export type Light = "night" | "neon" | "morning";

const C = hex;
/** Who has the light on him, and from where. He who looks at it has all of it. */
const MOON = mix(C("#a9bbe0"), C("#2b4068"), 0.3);
const HOT = mix(neon.hot, 0xffffffff, 0.16);
const DAY = C("#ffe9c8");
const HAZE = C("#8f9db4");
export const COLD: Plumage = plumage(MOON, [-0.5, -1], C("#16223f"), 0.1);
/** Out of the town: on his breast and under his bill. */
export const PINK: Plumage = { ...plumage(HOT, [1, 0.1], C("#3a1240"), 0.1), sheen: mix(C("#3f4468"), neon.magenta, 0.5), bright: mix(C("#7079ab"), neon.hot, 0.55), billLit: mix(neon.hot, 0xffffffff, 0.35) };
/** The same light on his back who does not look at it. */
export const TURNED: Plumage = plumage(mix(neon.purple, C("#2b4068"), 0.45), [-0.2, -1], C("#16122e"), 0.12);
export const DAWN: Plumage = plumage(DAY, [-0.3, -1], HAZE, 0.16);

// --- The board ---
const N = 7;
type What = "red" | "blue" | "stone";
/** As it lies at the end of the way home (`GAME` in `board.ts`; the king is his own). */
const GAME: readonly (readonly [number, number, What])[] = [[1, 0, "red"], [5, 1, "blue"], [2, 2, "red"], [4, 2, "stone"], [3, 3, "stone"], [0, 3, "blue"], [6, 4, "red"], [2, 4, "stone"], [4, 5, "red"], [1, 5, "stone"], [5, 6, "blue"], [3, 6, "red"]];
/** Where the king stands before, and where he is put: one step more, and he is nowhere. */
export const KING = { from: [4, 3], to: [3, 0] } as const;
const CAPS = { red: [C("#c8402f"), C("#ff9478"), C("#7a2018")], blue: [C("#3b69ad"), C("#8db4ea"), C("#223f6c")] } as const;

interface Tones {
  over: Ink;
  much: number;
  /** What lights the top of things. */
  top: Ink;
  stone: Ink;
  face: Ink;
  joint: Ink;
}
const TONES: Record<Light, Tones> = {
  night: { over: C("#121a34"), much: 0.42, top: mix(MOON, C("#2b4068"), 0.35), stone: C("#3a4160"), face: C("#1d2238"), joint: C("#12162a") },
  neon: { over: C("#2a1038"), much: 0.36, top: HOT, stone: C("#4a3a62"), face: C("#1f1a34"), joint: C("#130f24") },
  morning: { over: HAZE, much: 0.14, top: DAY, stone: C("#b3aeb0"), face: C("#868a9a"), joint: C("#6c7183") }
};

/** A square's middle, in its own units: (0, 0) the far left corner. */
export function square(v: High, c: number, q: number): [number, number] {
  const [x, half] = v.board;
  const [y0, y1] = [v.ledge[0] + 2, v.ledge[1] - 9];
  const t = (q + 0.5) / N;
  const e = t * (0.86 + 0.14 * t);
  return [v.X(x + (((c + 0.5) / N) * 2 - 1) * half * (0.8 + 0.2 * e)), v.Y(y0 + (y1 - y0) * e)];
}

/** The ledge from one side of the picture to the other, and the board on it with everything but the king. */
export function ledge(plate: Plate, v: High, light: Light) {
  const T = TONES[light];
  const { u } = v;
  const { w, h } = plate;
  const [y0, y1] = [Math.round(v.Y(v.ledge[0])), Math.round(v.Y(v.ledge[1]))];
  const lip = Math.max(2, Math.round(7 * u));
  // The top of it: worn stone, lighter where the two of them always sit.
  for (let y = y0; y < y1; y++) for (let x = 0; x < w; x++) {
    const t = (y - y0) / (y1 - y0);
    const seat = [v.brother[0], v.ours[0]].some((q) => Math.abs(x - v.X(q)) < (34 + 7 * wander(y * 0.3, 3)) * u * (0.6 + t * 0.5));
    const q = wander(x * 0.06 / u, 21 + (y >> 2)) + wander(x * 0.5, y) * 0.25;
    let c = dither(x, y, 0.45 + q * 0.3 + (seat ? 0.42 : 0)) ? T.stone : mix(T.stone, T.joint, 0.26);
    if (y === y0) c = light === "neon" ? T.top : mix(T.stone, T.top, 0.75);
    else if (light === "neon" && dither(x, y, 0.95 - t * 2.2 - Math.abs(x - v.X(190)) / (420 * u))) c = mix(T.stone, neon.hot, 0.42);
    plate.set(x, y, c);
  }
  // The lip, and the wall under it: blocks, and every night of it scratched into them.
  const course = Math.round(31 * u);
  for (let y = y1; y < h; y++) for (let x = 0; x < w; x++) {
    if (y < y1 + lip) {
      plate.set(x, y, y === y1 ? mix(T.stone, T.top, light === "neon" ? 0.16 : 0.4) : y === y1 + lip - 1 ? T.joint : mix(T.stone, T.face, 0.5));
      continue;
    }
    const row = Math.floor((y - y1 - lip) / course);
    const at = (x - v.X(0)) / (74 * u) + (row % 2) * 0.5 + 20;
    const [fx, fy] = [(at % 1) * 74 * u, (y - y1 - lip) % course];
    const own = mix(T.face, T.stone, 0.06 + rnd(Math.floor(at), row) * 0.12);
    const deep = clamp((y - y1) / (150 * u));
    plate.set(x, y, fx < 1.2 || fy < 1.2 ? T.joint : fy < 2.4 ? mix(own, T.stone, 0.24) : dither(x, y, 0.28 + deep * 0.6 + wander(x * 0.09, y >> 1) * 0.12) ? mix(own, T.joint, 0.42) : own);
  }
  tallies(plate, v, T);
  board(plate, v, T, light);
}

/** Fives of strokes: who wins, and how long it has been going on. Both of them have their own half of the wall; they never got to the end of it. */
function tallies(plate: Plate, v: High, T: Tones) {
  const pen = new Pen(plate, v.X(0), v.Y(v.ledge[1]), v.u);
  const c = mix(T.stone, T.top, 0.3);
  const row = (x: number, y: number, n: number, back: 1 | -1, seed: number) => {
    for (let k = 0; k < n; k++) {
      const x0 = x + back * (Math.floor(k / 5) * 19 + (k % 5) * 3.4);
      const q = rnd(k, seed) * 1.6;
      if (k % 5 < 4) pen.stroke([[x0, y + q], [x0 + 0.5, y + 9.5 - q * 0.5]], 1, c);
      else pen.stroke([[x + back * (Math.floor(k / 5) * 19 - 1.6), y + 7.5], [x + back * (Math.floor(k / 5) * 19 + 11.6), y + 2.5]], 1, c);
    }
  };
  for (let k = 0; k < 2; k++) row(v.side ? 246 : 228, 11.5 + k * 13.4, v.side ? 33 : [34, 31][k], 1, 5 + k), row(v.side ? 114 : 132, 11.5 + k * 13.4, v.side ? 34 : [32, 34][k], -1, 9 + k);
}

function board(plate: Plate, v: High, T: Tones, light: Light) {
  const c = (i: Ink) => mix(i, T.over, T.much);
  const u = v.u;
  const Q = (a: number, b: number): [number, number] => {
    const [x, half] = v.board;
    const [y0, y1] = [v.ledge[0] + 2, v.ledge[1] - 9];
    const t = b / N;
    const e = t * (0.86 + 0.14 * t);
    return [v.X(x + ((a / N) * 2 - 1) * half * (0.8 + 0.2 * e)), v.Y(y0 + (y1 - y0) * e)];
  };
  const quad = (a0: number, b0: number, a1: number, b1: number) => new Pen(plate, 0, 0, 1).flat([Q(a0, b0), Q(a1, b0), Q(a1, b1), Q(a0, b1)].map(([x, y]) => [x, y] as unknown as Pt));
  const [wood, brown, rim] = [C("#d9bf8a"), C("#9a6a40"), C("#5a3826")].map(c);
  const body = quad(-0.34, -0.3, N + 0.34, N + 0.3);
  plate.fill(new Shape(body.x0 + Math.round(2 * u), body.y0 + Math.round(6 * u), body.w, body.h, body.a), mix(T.stone, T.joint, 0.75));
  plate.fill(new Shape(body.x0, body.y0 + Math.round(3.4 * u), body.w, body.h, body.a), mix(rim, LINE, 0.4));
  plate.fill(body, rim);
  plate.edge(body, 0, -1, Math.max(1, u), light === "neon" ? T.top : mix(rim, T.top, 0.55));
  for (let q = 0; q < N; q++) for (let a = 0; a < N; a++) plate.fill(quad(a, q, a + 1, q + 1), (x, y) => {
    const base = (a + q) % 2 ? brown : wood;
    const g = rnd(x >> 2, y + a * 7 + q * 31);
    return g < 0.14 ? mix(base, LINE, 0.2) : light === "neon" && dither(x, y, 0.6 - q * 0.2) ? mix(base, neon.hot, 0.3) : base;
  });
  const own = (pen: Pen, what: What, n: number) => {
    plate.fill(pen.oval(1.5, 4, 15, 6), mix(rim, LINE, 0.5));
    if (what === "stone") {
      const s = pen.shape([[-12, 3], [-10, -7], [0, -11 - (n % 3)], [10, -7], [12, 2], [7, 6], [-6, 6]]);
      const g = c(C(n % 2 ? "#8a8f9a" : "#a09a92"));
      plate.fill(s, g);
      plate.edge(s, 0.3, 1, pen.s * 4, mix(g, LINE, 0.4));
      return plate.edge(s, -0.3, -1, Math.max(1, pen.s * 2), mix(g, T.top, 0.5));
    }
    const [k, lit, dark] = CAPS[what].map(c);
    plate.fill(pen.oval(0, 2.4, 15, 6.6), c(C("#8d969f")));
    plate.fill(pen.oval(0, 0, 14.4, 6.4), dark);
    const top = pen.oval(0, -2, 13.4, 6);
    plate.fill(top, k);
    plate.edge(top, -0.3, -1, Math.max(1, pen.s * 2), lit);
  };
  const size = ((v.board[1] * 2) / N / 36) * u;
  for (const [a, q, what] of GAME) own(new Pen(plate, ...square(v, a, q), size * (0.86 + 0.02 * q)), what, a * 3 + q);
  // What is off it: theirs in a row, and his in a heap.
  const off = (x: number, y: number, what: What, tip = 0) => own(new Pen(plate, v.X(x), v.Y(y), size * 0.95, tip), what, Math.round(x));
  const [bx, half] = v.board;
  const y = v.ledge[1] - 4;
  for (const [k, what] of (["red", "red", "stone"] as const).entries()) off(bx + half + 9 + k * 13, y - 2, what);
  for (const [dx, dy, what, tip] of [[-15, 0, "blue", 0], [-27, -1, "stone", 0.2], [-21, -5, "blue", -0.3]] as const) off(bx - half + dx + 3, y + dy, what, tip);
}

/** The brass one at (x, y), standing, or `tip`ped as he is carried. */
export function king(plate: Plate, v: High, [x, y]: readonly [number, number], light: Light, tip = 0): Shape {
  const T = TONES[light];
  const c = (i: Ink) => mix(i, T.over, T.much * 0.5);
  const pen = new Pen(plate, x, y, ((v.board[1] * 2) / N / 30) * v.u, tip);
  const [b, lit, dark] = [C("#d8a03a"), C("#ffe9a0"), C("#7a501a")].map(c);
  const foot = pen.shape([[-13, 3], [-12, -4], [0, -7], [12, -4], [13, 3], [6, 7], [-6, 7]]);
  plate.fill(foot, dark);
  plate.edge(foot, -0.4, -1, Math.max(1, pen.s * 2.6), b);
  const body = pen.shape([[-8, -3], [-5, -14], [-9, -22], [-7, -31], [0, -35], [7, -31], [9, -22], [5, -14], [8, -3], [0, 1]]);
  plate.fill(body, b);
  plate.edge(body, 1, 0.3, pen.s * 5, dark);
  plate.edge(body, light === "neon" ? 1 : -1, -0.5, Math.max(1, pen.s * 2.4), light === "neon" ? HOT : lit);
  plate.fill(pen.oval(0, -38, 3.6), lit);
  return foot.or(body);
}

// --- The two of them ---
export interface Pose {
  face: Face;
  turn?: number;
  at?: readonly [number, number];
  lean?: number;
  /** All of him moved over his feet, which stand where they stood. */
  go?: readonly [number, number];
}
const f = (b: Face, o: Partial<Face>): Face => ({ ...b, ...o });
/** Ours thinks about his move. He has thought about it for a while, and the town is not part of it. */
export const OUR = {
  thinks: { face: f(OURS.dry, { look: [0.45, 0.55], open: 0.6 }), turn: 0.34, at: [6, 12], lean: 0.05 },
  blinks: { face: f(OURS.dry, { open: 0, low: 0.2, glint: false }), turn: 0.34, at: [6, 12], lean: 0.05 },
  /** He looks at where the brass one is now. */
  sees: { face: f(OURS.dry, { look: [0.6, 0.15], open: 0.84, brow: 0.35, tilt: 0.1 }), turn: 0.24, at: [6, 9], lean: 0.05 },
  /** And then at who did it. */
  asks: { face: f(OURS.dry, { look: [0.6, -0.1], open: 0.72, brow: 0.1, tilt: -0.2 }), turn: 0.02, at: [2, 2], lean: 0 },
  /** Down after him. */
  after: { face: f(OURS.worried, { look: [0.35, 0.55], open: 1, brow: 0.5 }), turn: 0.3, at: [10, 4], lean: 0.08 },
  /** Morning: at the place on the other side; and at the board. */
  waits: { face: f(OURS.dry, { look: [0.55, 0.05], open: 0.7, brow: 0.2, tilt: 0.2, pupil: 0.56 }), turn: 0.06, at: [2, 6], lean: 0.03 },
  waitsBlinks: { face: f(OURS.dry, { open: 0, low: 0.1, glint: false }), turn: 0.06, at: [2, 6], lean: 0.03 },
  looksOut: { face: f(OURS.worried, { look: [0.5, -0.25], open: 0.9, brow: 0.5, tilt: 0.4 }), turn: -0.14, at: [0, 0], lean: 0 }
} as const satisfies Record<string, Pose>;
/** The other has stopped thinking about his. */
export const HIS = {
  plays: { face: f(BROTHERS.glad, { look: [0.5, 0.5], open: 0.72, low: 0.25 }), turn: 0.3, at: [2, 6], lean: 0.02 },
  blinks: { face: f(BROTHERS.glad, { open: 0, glint: false }), turn: 0.3, at: [2, 6], lean: 0.02 },
  /** At ours, and whether he is ever going to. */
  bored: { face: f(BROTHERS.glad, { look: [0.6, 0.02], open: 0.86, low: 0.3, brow: 0.2, crown: 0.6 }), turn: 0.1, at: [2, 1], lean: 0.02 },
  /** Something is another colour: the eye first, and then all of him. */
  glances: { face: f(BROTHERS.glad, { look: [0.45, -0.6], open: 1, low: 0, brow: 0.5, crown: 0.9 }), turn: 0.22, at: [2, 4], lean: 0.02 },
  looks: { face: f(BROTHERS.tipped, { look: [0.45, -0.4], open: 1.2, crown: 1.1 }), turn: -0.2, at: [4, -6], lean: 0.06 },
  /** His bill does the move, and his eye is on the lights all the while. */
  takes: { face: f(BROTHERS.tipped, { look: [0, -0.95], open: 1.25, gape: 0.14, crown: 1 }), turn: 0.78, at: [6, 12], lean: 0.44, go: [54, 74] },
  lifts: { face: f(BROTHERS.tipped, { look: [0.1, -0.9], open: 1.25, gape: 0.14, crown: 1 }), turn: 0.5, at: [6, 4], lean: 0.38, go: [52, 62] },
  puts: { face: f(BROTHERS.tipped, { look: [0.1, -0.9], open: 1.25, gape: 0.14, crown: 1 }), turn: 0.66, at: [8, 8], lean: 0.42, go: [56, 68] },
  /** All of him toward it, up on his toes. */
  leans: { face: f(BROTHERS.tipped, { look: [0.5, -0.35], open: 1.3, brow: 0.9, pupil: 0.3, crown: 1.3, gape: 0.1 }), turn: -0.3, at: [12, -10], lean: 0.2 },
  leansBlinks: { face: f(BROTHERS.tipped, { open: 0, crown: 1.3, gape: 0.1, glint: false }), turn: -0.3, at: [12, -10], lean: 0.2 }
} as const satisfies Record<string, Pose>;

/** Where his eye is, standing on the ledge. */
export function eyeOf(v: High, who: Who): [x: number, y: number, s: number] {
  const [x, big] = who === "ours" ? v.ours : v.brother;
  return [v.X(x), v.Y(v.ledge[1] - 11 - (who === "ours" ? 186 : 218) * big), big * v.u];
}
const FEET = { ours: [[-58, 184], [-28, 184]], brother: [[-42, 216], [-16, 216]] } as const;
export function one(plate: Plate, v: High, who: Who, pose: Pose, p: Plumage): Shape {
  const [x, y, s] = eyeOf(v, who);
  const [gx, gy] = pose.go ?? [0, 0];
  return bird(new Pen(plate, x + gx * s * (who === "ours" ? -1 : 1), y + gy * s, s, 0, who === "ours"), who, { ...pose, feet: FEET[who].map(([a, b]) => [a - gx, b - gy] as const) }, p);
}
/** The end of the brother's bill in this pose: what he carries hangs there. */
export function billOf(v: High, pose: Pose): [number, number] {
  const [x, y, s] = eyeOf(v, "brother");
  const [dx, dy] = pose.at ?? [0, 0];
  const [gx, gy] = pose.go ?? [0, 0];
  const pen = new Pen(new Plate(1, 1), x + gx * s, y + gy * s, s).from(-18 + dx, 26 + dy, 1, pose.turn ?? 0).from(18, -26);
  return pen.at(64, 13);
}
export const plumeOf = (who: Who, light: Light): Plumage => (light === "morning" ? DAWN : light === "night" ? COLD : who === "brother" ? PINK : TURNED);

/** He has gone: out from the edge, down, and in along the long street between the lights, seen from over him and smaller each time. `k`: 0 as he leaves it, 1 as good as away. */
export function away(plate: Plate, v: High, k: number) {
  const [x0, y0] = [v.brother[0] + 62, v.ledge[0] - 66];
  const [x1, y1] = [v.cx, v.horizon + (v.side ? 34 : 62)];
  const e = k * k * 0.35 + k * 0.65;
  const x = x0 + (x1 - x0) * Math.min(1, k * 1.7);
  const y = y0 + (y1 - y0) * e + 30 * Math.sin(Math.min(1, k * 2) * Math.PI) * (1 - k);
  const s = (0.74 * (1 - k) ** 1.7 + 0.055) * v.u;
  return flying(new Pen(plate, v.X(x), v.Y(y), s, -0.5 - 1.07 * Math.min(1, k * 2.2)), { ...PINK, light: [0, -1] });
}

// --- From near ---
/** He tips his head at all that light: the head he tips at Ekeberg. With `says` it is said, and he has not looked away from it. */
export function tips(plate: Plate, v: Near, says: string | null) {
  const { u, X, Y } = v;
  const [ox, oy, ok] = v.other;
  // His brother is behind him, and his eye is where it was.
  perched(plate, "ours", X(ox), Y(oy), ok * u, true, { face: f(OURS.dry, { look: [0.4, 0.6], open: 0.56 }), turn: 0.42, at: [4, 8] }, TURNED);
  const [x, y, k] = v.eye;
  const face = f(BROTHERS.tipped, { look: [0.55, -0.2], open: 1.25, pupil: 0.3, crown: 1.25, gape: says ? 0.34 : 0.05 });
  // (His throat, stretched: the breast that keeps still has no room for it.)
  const throat = new Pen(plate, X(x), Y(y), k * u).shape([[-10, 20], [24, 24], [37, 48], [42, 84], [40, 140], [-20, 140]]);
  plate.fill(throat, PINK.black);
  plate.edge(throat, 1, 0.1, Math.max(1, 1.4 * k * u), PINK.rim);
  perched(plate, "brother", X(x), Y(y), k * u, false, { face, turn: -0.42, at: [2, 0] }, PINK);
  if (!says) return;
  const [bx, by, most, tx, ty] = v.says;
  balloon(plate, { text: says, x: X(bx), y: Y(by), cell: Math.max(2, Math.round(u * 3)), most: most * u, to: [X(tx), Y(ty)] });
}
