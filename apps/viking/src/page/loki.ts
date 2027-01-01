import { DUSK, FIRE, HILL_BANDS, LINE, NIGHT, VIOLET, neon, type Plumage } from "./colours";
import { Pen, Shape, clamp, dither, hex, mix, rnd, tuft, wander, type Ink, type Pt } from "./ink";
import { BROTHERS, carried } from "./ravens";
import type { Lit } from "./viking";

// Loki (order 147), as near as he has ever been: the man of the encore's portraits (`render/faces.ts`, ADR 0057) and no other: a long thin face with
// high cheekbones and a pointed chin, a long nose, wraparound shades, a hot pink wig teased as wide as he is, with a lime streak and a lime headband, a
// leopard jacket with white pads, white gloves; and under the wig his own thin hair. He is nobody real (ADR 0050, 0052).
//
// The head looks right, three quarters; (0, 0) is its middle, and a unit a hundredth of the face from the hair to the chin.

export type Mouth = "beams" | "out" | "still" | "shut";
export interface LokiHead {
  hair: "wig" | "own";
  mouth: Mouth;
  /** The brows over the shades: how high, 0 to 1. */
  brows: number;
  /** The wig put on askew: turned, and pushed down on one side. */
  askew?: number;
  blow?: number;
  /** What the shades have in them: the sky over us, or nothing. */
  shades?: "sky" | "dark";
  /** He has taken those off too (order 157): there are eyes behind them. */
  eyes?: Eyes;
}
/** His eyes, which nobody has seen: how open, which way (1 is where his nose points, and down), how far the inner ends of his brows have gone up, and what his mouth is open. */
export interface Eyes {
  open: number;
  look: readonly [number, number];
  worry: number;
  gape: number;
}

const tones = (l: Lit) => {
  const c = (i: Ink) => mix(i, l.over, l.much);
  return {
    c,
    lit: c(mix(neon.pale, FIRE, 0.35)),
    skin: c(mix(neon.pale, neon.pink, 0.36)),
    shade: c(mix(mix(neon.pale, neon.pink, 0.8), DUSK, 0.42)),
    deep: c(mix(neon.pink, VIOLET, 0.72)),
    line: mix(LINE, VIOLET, 0.12)
  };
};

/** The wig: locks teased out from the crown every way, longest up into two points and out to the sides, the lime streak, and the long hair down behind. */
export function wig(pen: Pen, l: Lit, o: { blow?: number; back?: boolean; face?: Shape | null; band?: boolean } = {}): Shape {
  const { plate } = pen;
  const { c } = tones(l);
  const blow = o.blow ?? 0;
  const [hot, mag, plum] = [c(neon.hot), c(mix(neon.magenta, neon.plum, 0.25)), c(mix(neon.plum, NIGHT, 0.25))];
  const reach = (a: number) => {
    // How long the hair is each way: two points up, wide at the sides, hanging behind.
    const up = Math.max(0, -Math.sin(a));
    return 66 + 26 * Math.exp(-(((a + 2.15) / 0.34) ** 2)) + 30 * Math.exp(-(((a + 1.02) / 0.32) ** 2)) + 12 * (1 - up);
  };
  const locks: { a: number; r: number; w: number; k: number }[] = [];
  const n = 40;
  for (let k = 0; k < n; k++) {
    const a = -Math.PI * 1.32 + (k / (n - 1)) * Math.PI * 1.62;
    locks.push({ a, r: reach(a) * (0.9 + rnd(k, 101) * 0.22), w: 11 + rnd(k, 102) * 7, k });
  }
  const lock = ({ a, r, w }: { a: number; r: number; w: number }, from = 20): Pt[] => {
    const [cx, cy] = [Math.cos(a), Math.sin(a)];
    const bend = 9 * Math.sin(a * 3 + r) + blow * 0.35;
    const [mx, my] = [cx * r * 0.62 - cy * bend + blow * 0.3, cy * r * 0.62 + cx * bend - 14];
    const [ex, ey] = [cx * r + blow, cy * r - 16 + Math.max(0, cy) * 14];
    return [[cx * from - cy * w, cy * from + cx * w - 14, 1], [mx - cy * w * 0.7, my + cx * w * 0.7], [ex, ey, 1], [mx + cy * w * 0.6, my - cx * w * 0.6], [cx * from + cy * w, cy * from - cx * w - 14, 1]];
  };
  const mass = pen.shape([[-52, 40], [-62, 10], [-56, -26], [-36, -54], [-4, -66], [28, -58], [48, -34], [52, -4], [30, 0], [-20, 30]], ...locks.map((q) => lock(q)));
  const seen = o.face ? mass.not(o.face) : mass;
  plate.fill(seen, mag);
  // The locks one by one: dark between them, hot where the light takes them.
  for (const q of locks) {
    const [cx, cy] = [Math.cos(q.a), Math.sin(q.a)];
    const bend = 9 * Math.sin(q.a * 3 + q.r) + blow * 0.35;
    const path = (off: number, to: number): Pt[] => [[cx * 24 - cy * off, cy * 24 + cx * off - 14], [cx * q.r * 0.62 - cy * (bend + off * 0.8) + blow * 0.3, cy * q.r * 0.62 + cx * (bend + off * 0.8) - 14], [cx * q.r * to + blow * to - cy * off * 0.2, cy * q.r * to - 16 + Math.max(0, cy) * 14 * to]];
    pen.stroke(path(7, 0.96), [3, 4.2, 0], plum, seen);
    pen.stroke(path(-3, 0.98), [2, 4.6 + (q.k % 3), 0], q.k % 3 === 1 ? c(mix(neon.hot, FIRE, 0.4)) : hot, seen);
    pen.stroke(path(2, 0.8), [0, 1.6, 0], q.k % 2 ? hot : plum, seen);
  }
  // The lime streak, swept back.
  for (const [off, w] of [[0, 6], [6, 3.4], [-6, 3]] as const) pen.stroke([[20 + off * 0.4, -44], [30 + off + blow * 0.4, -76], [46 + off + blow, -104 + Math.abs(off)]], [2, w, 0], c(off ? mix(neon.lime, neon.hot, 0.15) : neon.lime), seen);
  plate.edge(seen, l.light[0], l.light[1], (x, y) => Math.max(1, pen.s * (0.8 + rnd(x >> 1, y >> 1) * 1.6)), mix(c(neon.hot), l.rim, 0.62));
  return seen;
}

/** His own hair, under it: thin and lank, combed back over a crown one can see through it, some of it loose in the wind. */
function own(pen: Pen, l: Lit, skull: Shape, blow: number) {
  const { c } = tones(l);
  const [a, b, fair] = [c(hex("#6a5746")), c(hex("#45382d")), c(mix(hex("#6a5746"), FIRE, 0.45))];
  // The crown, bare, and the hair that is left at the side and behind his ear.
  const side = pen.shape([[-24, -10], [-31, -16], [-35, -30], [-29, -43], [-20, -48], [-22, -36], [-20, -24]]);
  const crown = pen.shape([[-33, -24], [-27, -44], [-10, -55], [8, -55], [22, -45], [0, -48], [-16, -42], [-26, -28]]);
  pen.plate.fill(crown, c(mix(neon.pink, DUSK, 0.3)));
  pen.plate.fill(side, b);
  for (let k = 0; k < 10; k++) pen.stroke([[18 - k * 3, -46 - Math.min(3, k) + k * 0.7], [-3 - k * 2.2, -55 + k * 2], [-32 + k * 0.7, -38 + k * 3.2]], [0.3, 1.5, 0.5], [a, b, a, fair][k % 4]);
  for (let k = 0; k < 7; k++) pen.stroke([[-29 + k * 1.2, -34 + k * 3], [-33 + k * 0.6, -18 + k * 3], [-35 + k * 0.6 + blow * 0.2, 2 + k * 3.4]], [1.2, 1.4, 0], k % 3 ? a : b);
  // Loose ones, standing up off him.
  for (let k = 0; k < 8; k++) pen.stroke([[6 - k * 4, -52 + k * 1.2], [6 - k * 4 + blow * 0.5, -60 + k * 1.6 - rnd(k, 7) * 4], [4 - k * 4 + blow * (1.2 + rnd(k, 5) * 0.7), -60 + k * 3 + rnd(k, 6) * 8 - 5]], [1, 0.9, 0], k % 2 ? a : fair);
  return side.or(crown).or(skull);
}

/** His head, looking right. */
export function lokiHead(pen: Pen, o: LokiHead, l: Lit): Shape {
  const { plate } = pen;
  const t = tones(l);
  const outline: Pt[] = [[20, -46], [31, -34], [34, -21], [31, -12], [35, -3], [35, 7], [30, 21], [22, 38], [14, 50], [7, 54], [-1, 51], [-12, 42], [-23, 27], [-28, 10], [-33, -8], [-33, -28], [-22, -46], [0, -54]];
  const skull = pen.shape(outline);
  if (o.hair === "wig") wig(o.askew ? pen.from(0, -20, 1, o.askew).from(0, 18) : pen, l, { blow: o.blow, face: null });
  // The neck.
  const neck = pen.shape([[-20, 20], [-20, 58], [-27, 84], [22, 84], [12, 60], [11, 40]]);
  plate.fill(neck, t.deep);
  plate.edge(neck, 1, 0.1, pen.s * 7, t.shade);
  plate.fill(skull, t.skin);
  // The planes of it: the light on his forehead, cheekbone and chin, the hollow under the bone, the far side of the jaw in the dusk.
  const plane = (pts: readonly Pt[], f: Ink) => plate.fill(pen.shape(pts), f, skull);
  plane([[-34, -10], [-24, -4], [-12, 8], [2, 24], [2, 40], [8, 56], [-10, 52], [-40, 20]], t.shade);
  plane([[-34, 4], [-22, 14], [-10, 28], [-4, 40], [-2, 54], [-20, 44], [-40, 20]], t.deep);
  plane([[28, 11], [22, 18], [21, 30], [25, 34], [34, 16]], t.shade);
  plane([[-2, -50], [16, -46], [28, -34], [30, -24], [12, -27], [-4, -30], [-10, -40]], t.lit);
  plane([[-18, 0], [-6, -1], [4, 6], [2, 12], [-8, 11], [-18, 6]], t.lit);
  plane([[5, 46], [12, 45], [13, 49], [7, 52]], t.lit);
  // His ear, on the side toward us.
  const ear = pen.shape([[-31, -12], [-38, -14], [-41, -5], [-38, 7], [-32, 15], [-28, 8], [-28, -6]]);
  plate.fill(ear, t.shade);
  pen.stroke([[-31, -9], [-37, -8], [-35, 4], [-31, 9]], [1.4, 1.8, 0.8], t.deep);
  // The long nose, lit down its ridge, its shadow falling on his lip.
  plane([[19, -13], [15, 4], [13, 14], [17, 20], [27, 22], [30, 18], [24, 4]], t.shade);
  const nose = pen.shape([[21, -16], [27, -2], [35, 12], [36, 17], [31, 19.5], [24, 18], [19, 15.5], [20, 4], [18, -10]]);
  plate.fill(nose, t.skin);
  plate.edge(nose, 1, -0.4, pen.s * 3, t.lit);
  pen.stroke([[18, 15], [22, 19.5], [28, 19.6]], [1.2, 2, 1], t.line);
  pen.stroke([[35.4, 12], [36.6, 16.5], [32, 20]], [0.5, 1.3, 0.8], t.deep);
  if (o.eyes) {
    eyes(pen, o.eyes, t, skull);
    says(pen, o.eyes, t, skull);
    const all = own(pen, l, skull.or(neck).or(nose).or(ear), 0);
    plate.edge(skull.or(ear), l.light[0], l.light[1], (x, yy) => Math.max(1, pen.s * (0.9 + rnd(x >> 2, yy >> 2) * 0.7)), l.rim);
    return all;
  }
  mouth(pen, o.mouth, t, skull);
  // The shades: one dark band across his face, the arm back to his ear, whatever is before him lying in the glass.
  const y = -9;
  const arm = pen.flat([[-34, y - 5], [-12, y - 7], [-12, y - 1], [-34, y]]);
  plate.fill(arm, t.c(neon.lime));
  plate.edge(arm, 0, 1, Math.max(1, pen.s * 1.6), t.c(mix(neon.lime, LINE, 0.5)));
  const frame = pen.shape([[-16, y - 9, 1], [4, y - 11], [22, y - 9], [38, y - 9, 1], [38.5, y - 1], [35, y + 8], [27, y + 10], [21, y + 1], [17, y + 1], [11, y + 12], [-3, y + 14], [-14, y + 6]]);
  plate.fill(frame, t.line);
  const glass = [pen.shape([[-13, y - 6.5, 1], [4, y - 8.5], [16, y - 7, 1], [14, y + 2], [9, y + 9.5], [-3, y + 11], [-11.5, y + 4]]), pen.shape([[22.5, y - 7, 1], [36, y - 6.8, 1], [36, y], [33, y + 6], [28, y + 7.5], [24, y + 1]])];
  for (const g of glass) {
    plate.fill(g, mix(LINE, neon.purpleDark, 0.3));
    if (o.shades !== "dark") {
      // The red sky, small and bent, along the top of the glass.
      const band = HILL_BANDS.map((b) => mix(hex(b), LINE, 0.18));
      plate.fill(g, (x, yy) => {
        const v = (yy - pen.at(4, y - 9)[1]) / pen.s + Math.sin(x * 0.12 / pen.s + 1) * 1.4;
        return v < 9.5 ? band[clamp(Math.floor(v / 1.9), 0, 4)] : 0;
      });
      plate.edge(g, 0, -1, Math.max(1, pen.s * 1), FIRE);
    }
  }
  pen.stroke([[-10, y + 5], [-5, y - 6]], [0, 1.8, 0.8], mix(FIRE, 0xffffffff, 0.6), glass[0]);
  // The brows, dyed to the wig: with it off, his own.
  const up = o.brows * 7;
  if (o.hair === "wig") {
    pen.stroke([[-15, y - 11 - up * 0.6], [-2, y - 17 - up], [14, y - 13.5 - up * 0.7]], [1, 3.4, 1.6], t.c(neon.magenta));
    pen.stroke([[23, y - 13.5 - up * 0.7], [30, y - 16.5 - up], [35.5, y - 12.5 - up * 0.5]], [1.6, 3, 0.8], t.c(neon.magenta));
  } else {
    // His own are thin and fair, and lie flat along the frame.
    pen.stroke([[-12, y - 12], [0, y - 13.4], [13, y - 12.4]], [0.3, 1.4, 0.5], t.c(hex("#7a6654")));
    pen.stroke([[24, y - 12.4], [30, y - 13.2], [35, y - 12]], [0.4, 1.3, 0.3], t.c(hex("#7a6654")));
  }
  let all = skull.or(neck).or(nose).or(ear);
  if (o.hair === "own") all = own(pen, l, all, o.blow ?? 0);
  else {
    // The fringe, and the headband over it.
    const top = o.askew ? pen.from(0, -20, 1, o.askew).from(0, 18) : pen;
    const fringe = top.shape(tuft([[36, -30], [20, -37], [0, -38], [-20, -34], [-36, -22]].reverse() as unknown as Pt[], 9, (_, k) => 5 + rnd(k, 8) * 4, 0.2).map(([a, b, k]) => [a, b, k] as Pt), [[-38, -22], [-34, -44], [-14, -60], [10, -62], [30, -50], [38, -32], [22, -31], [0, -32], [-20, -28]]);
    plate.fill(fringe, t.c(mix(neon.magenta, neon.plum, 0.3)));
    // (The hair over the crown goes back from the band; the band holds it down.)
  for (let k = 0; k < 16; k++) top.stroke([[-34 + k * 4.6, -40 - Math.sin((k / 15) * Math.PI) * 7], [-36 + k * 4.8, -52 - Math.sin((k / 15) * Math.PI) * 8], [-44 + k * 5.6, -62 - Math.sin((k / 15) * Math.PI) * 14]], [2.4, 4, 0], k % 3 === 1 ? t.c(mix(neon.plum, NIGHT, 0.2)) : k % 4 === 0 ? t.c(mix(neon.hot, FIRE, 0.35)) : t.c(neon.hot));
    for (let k = 0; k < 13; k++) top.stroke([[-30 + k * 5, -50 + Math.abs(k - 7) * 1.4], [-31 + k * 5.3, -40], [-32 + k * 5.4, -27 + (k % 3) * 4]], [1, 3.4, 0], k % 3 === 1 ? t.c(mix(neon.plum, NIGHT, 0.2)) : k % 4 === 0 ? t.c(mix(neon.hot, FIRE, 0.35)) : t.c(neon.hot));
    top.stroke([[8, -56], [10, -42], [8, -26]], [2, 4.6, 0], t.c(neon.lime));
    const band = top.shape([[-39, -33], [-20, -43], [4, -47], [26, -43], [38, -36, 1], [38, -30, 1], [25, -36.5], [4, -40], [-19, -36], [-38, -26]]);
    plate.fill(band, t.c(neon.lime));
    plate.edge(band, 0, 1, Math.max(1, pen.s * 2), t.c(mix(neon.lime, LINE, 0.4)));
    all = all.or(band).or(fringe);
  }
  plate.edge(o.hair === "wig" ? ear : skull.or(ear), l.light[0], l.light[1], (x, yy) => Math.max(1, pen.s * (0.9 + rnd(x >> 2, yy >> 2) * 0.7)), l.rim);
  return all;
}

/** A man of some years who has slept badly: pale eyes with nothing on them any more, the marks of the shades' pads at his nose, and under each a fold. */
function eyes(pen: Pen, e: Eyes, t: ReturnType<typeof tones>, skull: Shape) {
  const { plate } = pen;
  const lash = mix(t.line, t.deep, 0.15);
  const [white, grey, dark] = [t.c(hex("#eadfd6")), t.c(hex("#7e97a8")), t.c(hex("#2c2a38"))];
  const one = (x: number, y: number, k: number, near: boolean) => {
    const q = (dx: number, dy: number, n?: 1): Pt => (n ? [x + dx * k, y + dy, n] : [x + dx * k, y + dy]);
    plate.fill(pen.shape([q(-13, -5), q(-4, -11), q(8, -10), q(13, -3), q(8, 7), q(-5, 8)]), t.shade, skull);
    const up = -6.4 * e.open;
    const ball = pen.shape([q(-10.5, 0.8, 1), q(-5, up * 0.8), q(1.5, up), q(7, up * 0.72), q(10.5, 0, 1), q(5, 3.1), q(-4, 3.6)]);
    plate.fill(ball, white);
    plate.edge(ball, 0, -1, Math.max(1, pen.s * 1.5), t.c(mix(hex("#eadfd6"), DUSK, 0.45)));
    const [ix, iy] = [x + (0.4 + e.look[0] * 5) * k, y - 1.6 + e.look[1] * 3];
    plate.fill(pen.oval(ix, iy, 4.1 * Math.max(0.82, k)), grey, ball);
    plate.fill(pen.oval(ix, iy, 1.9 * Math.max(0.82, k)), dark, ball);
    plate.fill(pen.oval(ix + 1.5, iy - 1.7, 0.95), t.c(hex("#fff6e2")), ball);
    pen.stroke([q(-11.5, 1.6), q(-5, up * 0.8 - 0.4), q(1.5, up - 0.6), q(7, up * 0.72 - 0.4), q(11.4, 0.4)], [0.5, 2.1, 0.6], lash);
    pen.stroke([q(-8, 3.4), q(0, 4.6), q(7, 2.8)], [0, 0.8, 0], t.deep);
    // The lid over it, and the fold under.
    pen.stroke([q(-10, -4.4), q(0, up - 4.4), q(9, -4.6)], [0, 1, 0], t.deep);
    pen.stroke([q(-7, 8.4), q(1, 10.4), q(8, 7.6)], [0, 1.1, 0], t.deep, skull);
    if (near) for (const d of [-1, 1.4, 3.8]) pen.stroke([q(-14, 0.6 + d), q(-19, -1 + d * 2.4)], [0.8, 0.5, 0], t.deep, skull);
    const w = e.worry * 6;
    const brow = near ? [q(-13, -12.5 + w * 0.3), q(-2, -16.5 - w * 0.4), q(11, -13 - w)] : [q(-10, -13 - w), q(2, -16 - w * 0.4), q(10, -12 + w * 0.3)];
    pen.stroke(brow, [0.5, 2, 0.7], t.c(hex("#7a6654")));
  };
  one(0, -7, 1, true);
  one(28, -7.4, 0.66, false);
  pen.stroke([[14, -7], [15.4, -2]], [0.8, 1.4, 0.4], t.deep, skull);
  // One line over them, when they go up.
  if (e.worry > 0.3) pen.stroke([[-8, -31], [6, -33 - e.worry * 2], [22, -31]], [0, 1.1, 0], t.shade, skull);
}
/** His mouth with nobody to hold it up for. */
function says(pen: Pen, e: Eyes, t: ReturnType<typeof tones>, skull: Shape) {
  const { plate } = pen;
  const lip = t.c(mix(neon.plum, neon.pink, 0.35));
  if (e.gape > 0.05) {
    const d = e.gape * 11;
    // (The corners hang: with them up it is a smile.)
    const hole = pen.shape([[1, 33, 1], [5, 29.8], [11, 28.8], [16, 29.8], [19, 32.6, 1], [15, 32 + d], [9, 33 + d], [4, 32 + d]]);
    plate.fill(hole, t.line);
    plate.fill(pen.shape([[4, 29], [16, 29], [14, 31], [6, 31]]), t.c(hex("#fff6e2")), hole);
    pen.stroke([[3, 34 + d], [9, 35 + d], [15, 33.8 + d]], [0.3, 1.8, 0.3], lip);
  } else {
    pen.stroke([[-3, 33], [8, 31.2], [20, 32.4]], [0.8, 1.7, 0.8], t.line);
    pen.stroke([[2, 35.4], [10, 36], [17, 35]], [0.3, 1.5, 0.3], lip);
  }
  pen.stroke([[-7, 24], [-9, 30], [-7, 35]], [0.2, 1.2, 0.2], t.deep, skull);
}
/** What he has on under all of it: a grey wool sweater somebody has knitted him, a little too large at the neck. */
export function sweater(pen: Pen, l: Lit, foot: number): Shape {
  const { plate } = pen;
  const c = (i: string) => mix(hex(i), l.over, l.much);
  const wool = pen.shape([[-29, 70], [-8, 80], [12, 78], [26, 66], [52, 84], [72, 104], [80, foot], [-96, foot], [-86, 108], [-58, 84]]);
  plate.fill(wool, c("#85858c"));
  plate.edge(wool, -l.light[0], 0.3, pen.s * 18, c("#62626c"));
  // Row on row of the same stitch.
  for (let j = 0; j < 12; j++)
    for (let i = -14; i < 13; i++) {
      const [x, y] = [i * 7, 86 + j * 9 + (i * i) / 16];
      pen.stroke([[x - 2.6, y - 2.4], [x, y + 1.6], [x + 2.6, y - 2.4]], [0.5, 1.2, 0.5], (i + j) % 5 === 0 ? c("#a3a3a8") : c("#6e6e78"), wool);
    }
  const neck = pen.shape([[-32, 62], [-14, 74], [6, 75], [25, 62], [30, 68], [14, 84], [-10, 86], [-36, 74]]);
  plate.fill(neck, c("#9a9aa0"));
  for (let k = 0; k < 13; k++) {
    const a = k / 12;
    const [x, y] = [-32 + a * 58, 64 + Math.sin(a * Math.PI) * 12];
    pen.stroke([[x, y - 2], [x + (a - 0.5) * 3, y + 9]], 1.5, c("#6a6a74"), neck);
  }
  plate.edge(wool, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  return wool;
}

/** His mouth. It is the only thing in his face that moves: the rest is behind the glass. */
function mouth(pen: Pen, m: Mouth, t: ReturnType<typeof tones>, skull: Shape) {
  const { plate } = pen;
  const teeth = t.c(hex("#fff6e2"));
  const lip = t.c(mix(neon.plum, neon.pink, 0.35));
  if (m === "beams") {
    // All of his teeth, and both corners up in his cheeks.
    const open = pen.shape([[-13, 21, 1], [-4, 25.5], [8, 28], [20, 27], [30, 22, 1], [27.5, 31], [19, 39.5], [8, 41], [-3, 35.5]]);
    plate.fill(open, t.line);
    const row = pen.shape([[-11.5, 22.6, 1], [-3, 27], [8, 29.3], [20, 28.4], [29, 24, 1], [26, 30.5], [18, 35.2], [8, 36.2], [-3, 32.4]]);
    plate.fill(row, teeth);
    for (const x of [-6, -0.5, 5, 11, 16.5, 21.5, 25.5]) pen.stroke([[x, 23], [x + 0.6, 37]], 0.8, t.c(mix(hex("#fff6e2"), DUSK, 0.4)), row);
    pen.stroke([[-14, 21], [-4, 25], [8, 27.4], [20, 26.4], [31, 21.4]], [0.8, 2, 0.8], lip);
    pen.stroke([[-1, 38.5], [8, 42.4], [19, 41]], [0.4, 2.4, 0.4], lip);
    pen.stroke([[-16, 15], [-18.5, 21], [-16, 28]], [0.5, 1.8, 0.4], t.deep, skull);
    pen.stroke([[32, 17], [33, 21], [31, 26]], [0.5, 1.3, 0.4], t.deep, skull);
  } else if (m === "out") {
    // The smile gone out: the lips are still where it was, and nothing holds them there.
    pen.stroke([[-7, 31], [4, 31.6], [14, 31], [24, 31.4]], [0.8, 1.9, 0.8], t.line);
    pen.stroke([[-3, 29], [9, 28.4], [21, 29]], [0.3, 2, 0.3], lip);
    pen.stroke([[0, 34.4], [9, 35.8], [18, 34.2]], [0.3, 2, 0.3], lip);
    pen.stroke([[-10, 23], [-11.5, 28], [-8.5, 34]], [0.3, 1.2, 0.3], t.deep, skull);
  } else {
    pen.stroke([[-3, 31.5], [8, 32], [20, 31]], [0.8, 1.7, 0.8], t.line);
    pen.stroke([[2, 35], [10, 36], [17, 34.6]], [0.3, 1.5, 0.3], lip);
    pen.stroke([[-7, 25], [-8, 30], [-6, 34]], [0.2, 1, 0.2], t.deep, skull);
  }
}

/** Leopard print over a piece of his jacket: amber, the rosettes broken rings of the near-black round a darker heart. */
export function leopard(pen: Pen, s: Shape, l: Lit, size = 9) {
  const { plate } = pen;
  const { c } = tones(l);
  plate.fill(s, (x, y) => (dither(x, y, 0.35 + wander(x * 0.05 + y * 0.03, 12) * 0.5) ? c(mix(neon.amber, neon.orange, 0.5)) : c(neon.amber)));
  const d = size * pen.s;
  const see = plate.within ?? { x0: 0, y0: 0, w: plate.w, h: plate.h };
  for (let j = 0; j * d < s.h + d; j++)
    for (let i = 0; i * d < s.w + d; i++) {
      const [x, y] = [s.x0 + (i + (j % 2) * 0.5 + (rnd(i, j) - 0.5) * 0.5) * d, s.y0 + (j + (rnd(j, i) - 0.5) * 0.5) * d];
      // (What is outside the frame is not worth its strokes.)
      if (x < see.x0 - d || y < see.y0 - d || x > see.x0 + see.w + d || y > see.y0 + see.h + d) continue;
      const p = new Pen(plate, x, y, pen.s, rnd(i, j + 50) * 3);
      const r = size * (0.26 + rnd(i + 9, j) * 0.1);
      plate.fill(p.oval(0, 0, r, r * 0.8), c(mix(neon.orange, LINE, 0.35)), s);
      p.stroke([[-r, 0], [-r * 0.5, -r], [r * 0.6, -r]], r * 0.7, c(LINE), s);
      p.stroke([[r, r * 0.2], [r * 0.3, r], [-r * 0.6, r * 0.8]], r * 0.7, c(LINE), s);
    }
}

/** A white glove holding on to something: four fingers over an edge that runs along x at y = 0, the back of the hand above it, the cuff toward the arm at `(ax, ay)`. */
export function grip(pen: Pen, l: Lit, ax: number, ay: number): Shape {
  const { plate } = pen;
  const { c } = tones(l);
  const [white, shade, deep] = [c(hex("#f6f2ea")), c(mix(hex("#f6f2ea"), DUSK, 0.38)), c(mix(DUSK, VIOLET, 0.4))];
  const [d, e] = [ax / Math.hypot(ax, ay), ay / Math.hypot(ax, ay)];
  const back = pen.shape([[-17, -3], [-14, -18], [ax * 0.6 + e * 15, ay * 0.6 - d * 15], [ax + e * 13, ay - d * 13, 1], [ax - e * 13, ay + d * 13, 1], [ax * 0.6 - e * 14, ay * 0.6 + d * 14], [19, 2], [0, 5]]);
  plate.fill(back, white);
  plate.edge(back, -l.light[0], 1, pen.s * 5, shade);
  let all = back;
  for (let k = 0; k < 4; k++) {
    const x = -14 + k * 9.4;
    const f = pen.shape([[x - 4.6, -8], [x + 4.6, -8], [x + 5, 6], [x + 3.6, 14 - k * 0.9], [x - 1, 16 - k], [x - 5, 11], [x - 5.2, 2]]);
    plate.fill(f, white);
    plate.edge(f, 1, 0.3, pen.s * 2.4, shade);
    plate.edge(f, 1, 0, Math.max(1, pen.s * 0.9), deep);
    all = all.or(f);
  }
  // The three seams on the back of it.
  for (const k of [0, 1, 2]) pen.stroke([[-8 + k * 8, -5], [-7 + k * 8 + ax * 0.08, -11 + ay * 0.06], [-6 + k * 7 + ax * 0.2, -15 + ay * 0.2]], [1.4, 1.1, 0], shade, back);
  plate.edge(all, l.light[0], l.light[1], Math.max(1, pen.s * 1), l.rim);
  return all;
}

/** A white shoulder pad, as big as they go. (0, 0) its inner end by the neck. */
export function pad(pen: Pen, l: Lit): Shape {
  const { c } = tones(l);
  const s = pen.shape([[-6, 4], [2, -14], [26, -26], [54, -22], [68, -4], [64, 12], [40, 12], [14, 12]]);
  pen.plate.fill(s, c(hex("#efeae0")));
  pen.plate.edge(s, -l.light[0] * 0.3, 1, pen.s * 11, c(mix(hex("#efeae0"), DUSK, 0.45)));
  for (let k = 0; k < 4; k++) pen.stroke([[6 + k * 13, 8], [10 + k * 13, -8 - Math.sin(k) * 3], [16 + k * 12, -20]], [0.6, 1.2, 0], c(mix(hex("#efeae0"), DUSK, 0.55)), s);
  pen.plate.edge(s, l.light[0], l.light[1], Math.max(1, pen.s * 1.8), l.rim);
  return s;
}

/** The wig off his head and in somebody's beak at (0, 0): a great armful of hair, hanging and blown to one side, the headband round nothing. */
export function wigHeld(pen: Pen, l: Lit, blow: number): Shape {
  const { plate } = pen;
  const { c } = tones(l);
  const [hot, mag, plum, fair] = [c(neon.hot), c(mix(neon.magenta, neon.plum, 0.25)), c(mix(neon.plum, NIGHT, 0.2)), c(mix(neon.hot, FIRE, 0.45))];
  const n = 54;
  const locks = Array.from({ length: n }, (_, k) => {
    const t = (k / (n - 1)) * 2 - 1;
    const far = (52 + rnd(k, 111) * 26) * t;
    const drop = 26 + (1 - t * t) * 54 + rnd(k, 112) * 20;
    const up = 2 + rnd(k, 113) * 10;
    return { k, a: [t * 7, rnd(k, 114) * 5 - 3] as const, b: [far * 0.46 + blow * 0.1, up + drop * 0.16] as const, m: [far * 0.94 + blow * 0.5, drop * 0.68] as const, e: [far * 0.86 + blow * (0.95 + rnd(k, 115) * 0.4), drop * 1.16 + 6 - Math.abs(t) * 8] as const };
  });
  const line = (q: (typeof locks)[number], o: number): Pt[] => [[q.a[0], q.a[1]], [q.b[0] + o * 0.6, q.b[1] - Math.abs(o) * 0.3], [q.m[0] + o, q.m[1]], [q.e[0], q.e[1]]];
  let mass = pen.shape([[-8, -4], [8, -4], [24 + blow * 0.1, 12], [48 + blow * 0.4, 44], [40 + blow * 0.7, 76], [blow * 0.8, 96], [-42 + blow * 0.8, 76], [-52 + blow * 0.4, 42], [-26 + blow * 0.1, 10]]);
  plate.fill(mass, plum);
  for (const pass of [0, 1, 2])
    for (const q of locks) {
      if ((q.k * 7) % 3 !== pass) continue;
      mass = mass.or(pen.stroke(line(q, 0), [5, 8.5, 0], pass ? mag : plum));
      pen.stroke(line(q, 1.5), [2, 3.6, 0], pass === 2 && q.k % 5 === 0 ? fair : hot);
      if (q.k % 4 === 0) pen.stroke(line(q, -2.5), [1, 1.8, 0], plum);
    }
  // The lime streak, and the headband, slipping out of it.
  for (const o of [0, 4]) pen.stroke([[3, 0], [18 + blow * 0.1, 12 + o], [42 + blow * 0.45, 48 + o], [32 + blow, 86 + o * 2]], [3, 6, 0], c(neon.lime));
  mass = mass.or(pen.stroke([[-10, 20], [-34 + blow * 0.4, 52], [-22 + blow * 0.6, 92], [8 + blow * 0.7, 96], [16 + blow * 0.5, 66], [6, 34]], [4, 5, 4], c(mix(neon.lime, LINE, 0.12))));
  // Loose hairs, everywhere, as hair is.
  for (let k = 0; k < 16; k++) {
    const t = rnd(k, 121) * 2 - 1;
    pen.stroke([[t * 26, 16 + rnd(k, 122) * 26], [t * 62 + blow * 0.4, 22 + rnd(k, 123) * 30], [t * 78 + blow * (0.9 + rnd(k, 124) * 0.6), 34 + rnd(k, 125) * 60]], [1, 0.9, 0], k % 3 ? hot : fair);
  }
  plate.edge(mass, l.light[0], l.light[1], (x, y) => Math.max(1, pen.s * (0.6 + rnd(x >> 1, y >> 1) * 1.4)), mix(hot, l.rim, 0.6));
  return mass;
}

/** His shirt's collar round the foot of the neck, open, over whatever the neck ends in; the shirt under it down to where the jacket shuts. */
export function collar(pen: Pen, l: Lit, foot: number, body: Shape): void {
  const { plate } = pen;
  const { c } = tones(l);
  const [shirt, dark, lit] = [c(mix(neon.magenta, VIOLET, 0.42)), c(mix(neon.plum, NIGHT, 0.4)), c(mix(neon.hot, FIRE, 0.2))];
  plate.fill(pen.shape([[-24, 60], [-4, 84], [2, 96], [8, 84], [27, 58], [26, 100], [10, foot], [-6, foot], [-24, 104]]), shirt, body);
  for (const [a, b] of [[-15, -9], [12, 8]] as const) pen.stroke([[a, 96], [(a + b) / 2, 96 + (foot - 96) * 0.4], [b, foot - 6]], [0, 1.6, 0], dark, body);
  const wing = (m: number) => {
    const s = pen.shape([[m * 21, 50, 1], [m * 31, 60], [m * 30, 82], [m * 17, 98, 1], [m * 9, 84], [m * 2, 76, 1], [m * 13, 66]]);
    plate.fill(s, m > 0 ? mix(shirt, lit, 0.45) : shirt);
    plate.edge(s, 0, 1, Math.max(1, pen.s * 2), dark);
    plate.edge(s, l.light[0], l.light[1], Math.max(1, pen.s), lit);
  };
  wing(-1);
  wing(1);
  // The jacket's edges, turned out.
  pen.stroke([[-30, 66], [-32, 110], [-8, foot]], [2, 4, 2.4], LINE, body);
  pen.stroke([[33, 64], [33, 110], [11, foot]], [2, 4, 2.4], LINE, body);
}

/**
 * His wig when it hangs: he is bent over and there is no wind, so it falls straight down past his face, and nobody sees what he looks like. It is on a
 * little crooked: the band aslant, more of it on one side. (0, 0) is the crown of his head.
 */
export function wigHanging(pen: Pen, l: Lit): Shape {
  const { plate } = pen;
  const { c } = tones(l);
  const [hot, mag, plum] = [c(neon.hot), c(mix(neon.magenta, neon.plum, 0.25)), c(mix(neon.plum, NIGHT, 0.25))];
  let mass = pen.shape([[-30, -8], [-14, -24], [12, -26], [34, -12], [44, 14], [40, 44], [16, 58], [-12, 60], [-36, 42], [-40, 14]]);
  plate.fill(mass, plum);
  for (let k = 0; k < 34; k++) {
    const t = (k / 33) * 2 - 1;
    const x = t * 44 + 3;
    const down = 62 + rnd(k, 131) * 30 - Math.abs(t) * 18;
    const line: Pt[] = [[x * 0.3, -20 + Math.abs(t) * 8], [x * 1.02, 6], [x * 1.06 + 2, down * 0.6], [x * 0.94 + 3, down]];
    mass = mass.or(pen.stroke(line, [3, 7, 0], k % 3 === 1 ? plum : mag));
    pen.stroke(line.map(([a, b]) => [a + 1.4, b - 1] as Pt), [1, 2.8, 0], k % 4 === 0 ? mag : hot);
  }
  pen.stroke([[14, -24], [26, 4], [24, 40], [20, 76]], [2, 6, 0], c(neon.lime));
  mass = mass.or(pen.stroke([[-43, 10], [-10, -9], [22, -4], [47, 20]], [4, 5.4, 4], c(neon.lime)));
  plate.edge(mass, l.light[0], l.light[1], (x, y) => Math.max(1, pen.s * (0.8 + rnd(x >> 1, y >> 1) * 1.8)), mix(hot, l.rim, 0.6));
  return mass;
}

/**
 * Loki in his bow, from the side, looking left, the dead bird on his arm like a bouquet. One foot is drawn back, one arm is folded on his back, and of
 * his face there is only the corner of a smile under the wig. He stays there. (0, 0) is under his front foot; a unit is about a two-hundredth of him.
 */
export function bowing(pen: Pen, l: Lit, p: Plumage): void {
  const { plate } = pen;
  const { c } = tones(l);
  const rim = (s: Shape, d = 2.2) => plate.edge(s, l.light[0], l.light[1], (x, y) => Math.max(1, pen.s * d * (0.7 + rnd(x >> 2, y >> 2) * 0.6)), l.rim);
  const white = c(hex("#f4efe8"));
  const boot = (x: number, y: number, turn: number) => {
    const b = pen.from(x, y, 1, turn);
    const s = b.shape([[-13, -40], [13, -40], [14, -14], [15, 0, 1], [-30, 0, 1], [-34, -8], [-16, -16]]);
    plate.fill(s, white);
    plate.edge(s, -l.light[0], 1, pen.s * 7, c(mix(hex("#f4efe8"), DUSK, 0.6)));
    rim(s);
  };
  const leg = (pts: readonly Pt[], a: Ink, b: Ink) => {
    const s = pen.shape(pts);
    plate.fill(s, a);
    plate.edge(s, -l.light[0] || 1, 0.6, pen.s * 10, b);
    rim(s);
  };
  // The leg drawn back, hot pink; the one he stands on, lime; both far into the dark, or the picture is a costume and nothing else.
  leg([[66, -196], [102, -186], [118, -120], [136, -34], [108, -30], [90, -96], [62, -140]], c(mix(neon.hot, NIGHT, 0.5)), c(mix(neon.plum, NIGHT, 0.5)));
  boot(120, 2, 0.12);
  leg([[48, -200], [88, -196], [70, -118], [22, -34], [-6, -36], [22, -118]], c(mix(neon.lime, NIGHT, 0.55)), c(mix(neon.lime, NIGHT, 0.78)));
  boot(6, 0, 0);
  // The arm behind him is folded on his back, as one bows who has learned how; over his back there is the elbow. (Flung out it was a clown's.)
  const back = pen.shape([[-38, -222], [-24, -244], [-6, -266, 1], [10, -258], [20, -236], [0, -210]]);
  leopard(pen, back, l, 14);
  plate.edge(back, 1, 0.4, pen.s * 12, c(mix(neon.orange, NIGHT, 0.62)));
  rim(back);
  // His back, as flat as a table.
  const body = pen.shape([[100, -188], [92, -214], [62, -234], [20, -244], [-24, -242], [-62, -226], [-78, -200], [-66, -176], [-36, -170], [0, -172], [40, -166], [76, -168]]);
  leopard(pen, body, l, 17);
  plate.edge(body, -l.light[0] * 0.3, 1, pen.s * 17, c(mix(neon.orange, NIGHT, 0.62)));
  rim(body, 2.8);
  pen.stroke([[92, -212], [84, -190], [78, -166]], [7, 8, 7], LINE, body);
  for (let k = 0; k < 4; k++) plate.fill(pen.oval(91 - k * 4, -206 + k * 11, 1.8), white, body);
  // The forearm down along it, and the glove at the small of it, its back to us and its fingers hanging.
  const fore = pen.shape([[-10, -266], [-2, -271], [12, -268], [38, -256], [62, -243], [56, -226], [30, -236], [6, -246], [-8, -256]]);
  leopard(pen, fore, l, 14);
  plate.edge(fore, -0.3, 1, pen.s * 7, c(mix(neon.orange, NIGHT, 0.62)));
  rim(fore);
  const glove = c(mix(hex("#f4efe8"), DUSK, 0.5));
  for (let k = 0; k < 4; k++) {
    const f = pen.stroke([[76 - k * 4, -233 + k * 5], [89 - k * 5, -222 + k * 5.5], [93 - k * 6, -207 + k * 4.5]], [8, 8, 5.6], 0);
    plate.fill(f, white);
    plate.edge(f, -1, 0.5, pen.s * 2.4, glove);
    plate.edge(f, -1, 0.2, Math.max(1, pen.s * 0.9), c(mix(DUSK, VIOLET, 0.4)));
  }
  const hand = pen.shape([[58, -247], [68, -245], [82, -235], [82, -226], [70, -216], [60, -219], [53, -228]]);
  plate.fill(hand, white);
  plate.edge(hand, -0.3, 1, pen.s * 4, glove);
  rim(hand, 1.4);
  pen.stroke([[62, -250], [57, -238], [52, -225]], [5, 6, 5], c(mix(hex("#f4efe8"), DUSK, 0.25)));
  // The bird: over the forearm, his head toward the empty chairs.
  const arm = (pts: readonly Pt[]) => {
    const s = pen.shape(pts);
    leopard(pen, s, l, 14);
    plate.edge(s, 0, 1, pen.s * 8, c(mix(neon.orange, NIGHT, 0.6)));
    rim(s);
  };
  arm([[-60, -204], [-28, -206], [-14, -176], [-22, -140], [-48, -132], [-62, -160]]);
  carried(pen.from(-60, -126, 0.8), BROTHERS.still, p);
  arm([[-18, -152], [-14, -126], [-44, -112], [-78, -106], [-84, -120], [-54, -136]]);
  plate.fill(pen.stroke([[-80, -122], [-86, -113], [-83, -103]], [5, 7, 5], 0), white);
  const fist = pen.shape([[-86, -124], [-102, -126], [-114, -118], [-114, -104], [-100, -98], [-86, -102]]);
  plate.fill(fist, white);
  plate.edge(fist, 0, 1, pen.s * 6, c(mix(hex("#f4efe8"), DUSK, 0.5)));
  for (const y of [-119, -112.5, -106]) pen.stroke([[-114, y], [-105, y - 1.4], [-99, y - 1]], [1.6, 1.4, 0], c(mix(DUSK, VIOLET, 0.4)), fist);
  rim(fist, 1.6);
  // His head hangs, and the wig with it. The neck, the ear and the jaw are seen, so that there is somebody under it (a reader took it for a wig he
  // held in his hand); his eyes and his mouth are not.
  const [skin, shade, deep] = [c(mix(neon.pink, VIOLET, 0.38)), c(mix(neon.pink, VIOLET, 0.55)), c(mix(neon.pink, NIGHT, 0.62))];
  const neck = pen.shape([[-60, -212], [-60, -190], [-78, -178], [-106, -180], [-102, -200], [-82, -208]]);
  plate.fill(neck, shade);
  plate.edge(neck, 0, 1, pen.s * 6, deep);
  // The collar round it, and the pad on his shoulder, where a shoulder is.
  const round = pen.shape([[-56, -222], [-70, -217], [-76, -204], [-71, -188], [-60, -184], [-54, -200]]);
  plate.fill(round, c(neon.magenta));
  plate.edge(round, 1, 0.4, pen.s * 5, c(mix(neon.plum, NIGHT, 0.25)));
  rim(round, 1.6);
  pad(pen.from(-24, -224, 0.66, -0.42, true), l);
  const jaw = pen.shape([[-122, -196], [-92, -200], [-76, -188], [-67, -166], [-63, -146], [-67, -133], [-80, -131], [-94, -140], [-112, -150]]);
  plate.fill(jaw, skin);
  plate.edge(jaw, 1, 0.3, pen.s * 5, shade);
  wigHanging(pen.from(-126, -188, 0.78, 0.36), l);
  // The corner of his smile, under the hair: the one he had when he held the seat. He waits for them to clap.
  const smile = pen.shape([[-76, -166], [-73, -158], [-75, -148], [-82, -141], [-93, -140], [-98, -143], [-89, -146], [-81, -153]]);
  plate.fill(smile, hex("#c9bdb6"), jaw);
  for (const [x, y, ex, ey] of [[-73, -158, -81, -157], [-74, -151, -83, -152], [-78, -143, -86, -148], [-86, -139, -90, -146]] as const) pen.stroke([[x, y], [ex, ey]], [1, 0.9, 0.8], deep, smile);
  pen.stroke([[-78, -169], [-71, -159], [-73, -147], [-81, -139], [-93, -138]], [0.8, 1.8, 0.6], deep, jaw);
  const ear = pen.shape([[-95, -186], [-86, -190], [-79, -184], [-82, -176], [-92, -173], [-97, -178]]);
  plate.fill(ear, skin);
  pen.stroke([[-93, -183], [-86, -186], [-83, -181], [-90, -177]], [1, 1.6, 0.6], deep);
}
