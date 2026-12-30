import { GOLD_EYE, LID, MOUTH, PALE_EYE, type Plumage } from "./colours";
import { Pen, Shape, mix, rnd, tuft, type Ink, type Pt } from "./ink";

// The two ravens (order 147, ADR 0133), large. They are brothers and nobody may mix them up, as a shape alone either. Ours is the one from the
// mound (`packages/maze/src/talk.ts`): broad, low, a flat heavy head sunk in its shoulders, a deep bill, a beard of throat feathers, a pale eye with
// a fold under it. The other is quicker: a narrow head on a long neck, a longer, thinner bill, two or three feathers at the back that will not lie
// down, a warm eye. A raven's face is an eye, a brow of feathers, a bill and a throat; what each of them does is a `Face`, and nothing else says what
// they feel: no eyebrow, no tear, no human mouth.
//
// A head is drawn looking right with its eye at (0, 0); a unit is about a sixtieth of the head's length with its bill.

export type Who = "ours" | "brother";

export interface Face {
  /** How far the upper lid is up: 0 shut, 1 as he always has it, 1.3 wide. */
  open: number;
  /** How far the lower lid comes up: 0 to 1. */
  low: number;
  /** The brow: raised (over 0) or pressed down (under), and which end: over 0 the end by the bill is up, as in worry; under 0 it is down, as in anger. */
  brow: number;
  tilt: number;
  /** The pupil's share of the eye. A bird's grows in fright and in the dark, and shrinks to a point when he is roused. */
  pupil: number;
  look: readonly [number, number];
  /** The white lid that goes over the eye from the front: 0 to 1. */
  white: number;
  /** How far the bill is open. */
  gape: number;
  /** The throat's feathers: under 0 they hang, 0 lie, 1 stand out. And the crown's. */
  throat: number;
  crown: number;
  /** A light in the eye. */
  glint: boolean;
}

const REST: Face = { open: 0.8, low: 0, brow: 0, tilt: -0.25, pupil: 0.5, look: [0.1, 0], white: 0, gape: 0, throat: 0.15, crown: 0, glint: true };
const face = (f: Partial<Face>): Face => ({ ...REST, ...f });

/** What ours can show. */
export const OURS = {
  /** As he always is: a fact, and the next fact spoils it. */
  dry: face({ open: 0.56, low: 0.12, brow: -0.1, tilt: -0.1, look: [0.35, 0.05] }),
  worried: face({ open: 1.12, brow: 0.9, tilt: 0.75, pupil: 0.66, look: [0.35, 0.1], throat: -0.2, crown: -0.5 }),
  /** Laid against his brother: the eye shut, and nothing held up any more. */
  rest: face({ open: 0, low: 0, brow: 0.2, tilt: 0.12, throat: 0.3, crown: 0.15, glint: false }),
  bitter: face({ open: 0.62, low: 0.3, brow: -0.7, tilt: -0.95, pupil: 0.3, look: [0.45, 0], gape: 0.07, throat: 0.45 }),
  /** Squeezed shut, against a sound. */
  shut: face({ open: 0, low: 0.9, brow: -1, tilt: 0.5, throat: 1, crown: 0.8, glint: false }),
  empty: face({ open: 0.66, low: 0, brow: 0.6, tilt: 0.5, pupil: 0.62, look: [-0.1, 0.55], white: 0.26, throat: -0.8, crown: 0.3, glint: false }),
  annoyed: face({ open: 0.7, low: 0.35, brow: -0.35, tilt: -0.55, pupil: 0.4, look: [-0.5, -0.45], gape: 0.16, throat: 0.8, crown: 0.4 }),
  /** What the talk behind the church needs besides: how it grows, */
  peeved: face({ open: 0.6, low: 0.25, brow: -0.25, tilt: -0.35, pupil: 0.44, look: [0.42, 0], gape: 0.1, throat: 0.35, crown: 0.1 }),
  loud: face({ open: 0.92, low: 0.25, brow: -0.6, tilt: -0.8, pupil: 0.32, look: [0.5, 0.05], gape: 0.5, throat: 1, crown: 0.7 }),
  beside: face({ open: 1.15, low: 0.1, brow: -0.2, tilt: -0.9, pupil: 0.26, look: [0.15, -0.5], gape: 0.6, throat: 1.05, crown: 1.1 }),
  /** how it goes out of him, */
  quiet: face({ open: 0.52, low: 0, brow: 0.55, tilt: 0.55, pupil: 0.6, look: [0.15, 0.62], throat: -0.35, crown: -0.2, glint: true }),
  far: face({ open: 0.7, low: 0.05, brow: 0.35, tilt: 0.3, pupil: 0.56, look: [0.62, -0.05], throat: -0.2, crown: -0.3 }),
  /** that he is afraid (a bird who is lays everything flat and is all eye), */
  afraid: face({ open: 1.34, low: 0, brow: 0.6, tilt: 1, pupil: 0.34, look: [0.35, 0.05], gape: 0.07, throat: -1.1, crown: -0.8 }),
  /** and that they are going now. */
  brisk: face({ open: 0.86, low: 0.12, brow: 0, tilt: -0.22, pupil: 0.46, look: [0.5, -0.05], gape: 0.13, throat: 0.1, crown: 0.15 })
} as const satisfies Record<string, Face>;
/** What the brother can. */
export const BROTHERS = {
  /** Glad, and too proud to say so. */
  glad: face({ open: 0.66, low: 0.55, brow: 0.35, tilt: -0.2, pupil: 0.46, look: [0.3, 0], crown: 0.8 }),
  /** Something new. */
  tipped: face({ open: 1.15, brow: 0.7, tilt: 0.1, pupil: 0.36, look: [0.3, -0.1], crown: 1 }),
  rest: face({ open: 0, low: 0.15, brow: 0.2, tilt: 0, crown: 0.5, glint: false }),
  /** Lying still: the white lid half over an eye that looks at nothing. */
  still: face({ open: 0.5, low: 0, brow: 0.2, tilt: 0.1, pupil: 0.7, look: [0, 0], white: 1, throat: -0.5, crown: -1, glint: false })
} as const satisfies Record<string, Face>;
interface Build {
  crown: readonly Pt[];
  nape: readonly Pt[];
  throat: readonly Pt[];
  /** The bill's upper half from the brow to the tip and back along its edge to the gape; its lower half. */
  upper: readonly Pt[];
  lower: readonly Pt[];
  /** The feathers over the bill's root. */
  bristle: number;
  eye: number;
  iris: Ink;
}
const BUILD: Record<Who, Build> = {
  ours: {
    crown: [[17, -11], [10, -17], [-2, -21], [-17, -23], [-32, -20], [-44, -10], [-52, 5]],
    nape: [[-60, 24], [-70, 46], [-80, 70]],
    throat: [[34, 70], [31, 52], [26, 36], [19, 19]],
    upper: [[12, -11], [22, -14], [34, -14], [46, -10], [56, -2], [62, 8], [63, 15, 1], [57, 11], [46, 9], [30, 9], [12, 10, 1]],
    lower: [[8, 10, 1], [30, 9.5], [46, 10], [55, 12, 1], [48, 17], [36, 21], [22, 22], [12, 20]],
    bristle: 21,
    eye: 6.6,
    iris: PALE_EYE
  },
  brother: {
    crown: [[15, -8], [10, -15], [1, -21], [-10, -23], [-20, -20], [-28, -11], [-31, 1]],
    nape: [[-31, 18], [-32, 38], [-40, 62]],
    throat: [[12, 62], [7, 42], [10, 27], [15, 14]],
    upper: [[11, -8], [22, -9.5], [36, -9], [50, -5], [61, 1], [69, 8], [70, 12, 1], [62, 9.5], [48, 7.5], [30, 7], [10, 8, 1]],
    lower: [[8, 8, 1], [30, 7.5], [50, 8.5], [63, 10.5, 1], [52, 13], [36, 15.5], [20, 15.5], [11, 14]],
    bristle: 15,
    eye: 6,
    iris: GOLD_EYE
  }
};

const along = (pts: readonly Pt[], f: (x: number, y: number, k: number) => Pt): Pt[] => pts.map((p, k) => f(p[0], p[1], k));

/** A raven's head on its neck, in one light. Gives back the whole of it as a shape. */
export function head(pen: Pen, who: Who, f: Face, p: Plumage, neck = true): Shape {
  const b = BUILD[who];
  const { plate } = pen;
  const ours = who === "ours";

  // The bill first, for the head's feathers lie over its root. The lower half turns about the gape.
  const [gx, gy] = [10, 10];
  const jaw = along(b.lower, (x, y, k) => {
    const [c, s] = [Math.cos(f.gape), Math.sin(f.gape)];
    return [gx + (x - gx) * c - (y - gy) * s, gy + (x - gx) * s + (y - gy) * c, b.lower[k][2]];
  });
  const lower = pen.shape(jaw);
  const upper = pen.shape(b.upper);
  // Inside it: dark along the line where it shuts; open, the mouth's own dusky red as far as the eye goes in, and the tongue.
  const tip = jaw[3];
  const edge = (k: number) => b.upper[k];
  if (f.gape > 0.05) {
    pen.fill([[gx - 3, gy - 3, 1], [edge(9)[0], edge(9)[1] - 1], [edge(8)[0] - 2, edge(8)[1] - 1, 1], [(edge(8)[0] + tip[0]) / 2 - 7, (edge(8)[1] + tip[1]) / 2], [tip[0] - 8, tip[1] + 1, 1], [jaw[2][0], jaw[2][1] + 1], [jaw[1][0], jaw[1][1] + 1], [gx, gy + 3, 1]], MOUTH);
    pen.fill([[gx, gy - 3, 1], [30, gy - 1.5], [40, gy + f.gape * 10], [30, gy + f.gape * 20 + 1], [gx, gy + 4, 1]], mix(MOUTH, p.deep, 0.6));
  } else pen.fill([[gx - 3, gy - 2, 1], [edge(9)[0], edge(9)[1] - 1, 1], [edge(8)[0], edge(8)[1] - 1, 1], [edge(7)[0], edge(7)[1] - 1, 1], [tip[0], tip[1] + 0.5, 1], [jaw[2][0], jaw[2][1] + 1, 1], [gx, gy + 3, 1]], p.deep);
  plate.fill(lower, mix(p.bill, p.deep, 0.45));
  plate.edge(lower, -p.light[0] * 0.3, -Math.abs(p.light[1]) - 0.2, Math.max(1, pen.s * 1.1), mix(p.bill, p.billLit, 0.25));
  plate.fill(upper, p.bill);
  plate.edge(upper, p.light[0], p.light[1], pen.s * 5, mix(p.bill, p.billLit, 0.28));
  plate.edge(upper, p.light[0], p.light[1], Math.max(1, pen.s * 1.5), p.billLit);
  plate.edge(upper, -p.light[0] * 0.2, 1, pen.s * 4.5, mix(p.bill, p.deep, 0.35));
  plate.edge(upper, -p.light[0], 1, Math.max(1, pen.s * 1.5), mix(p.bill, p.deep, 0.75));
  // Worn: a few fine lines along it; ours has a nick in the ridge.
  for (let k = 0; k < 5; k++) pen.stroke([[20 + k * 6, -5 + k * 1.2], [30 + k * 6, -4 + k * 1.9], [38 + k * 4.5, -1 + k * 2.2]], [0, 0.7, 0], k % 2 ? p.billLit : mix(p.bill, p.deep, 0.5), upper);
  if (ours) pen.stroke([[41, -13.5], [43, -8]], [2.4, 1.6, 0.4], p.deep, upper);

  // The head and the neck: one black shape, tufted where his feathers stand.
  const up = f.crown;
  const crown = along(b.crown, (x, y, k) => [x - up * 0.4 * k, y - up * (k > 0 && k < 6 ? 2.2 : 0)]);
  const body: Pt[] = [...crown, ...(neck ? [...b.nape, ...b.throat] : [[b.crown[6][0] + 2, b.crown[6][1] + 22], [b.throat[2][0] - 26, b.throat[2][1] + 18], b.throat[2], b.throat[3]] as Pt[])];
  let whole = pen.shape(body);
  // The beard: long pointed feathers down the throat, one over another: hanging, lying, or standing out.
  const raise = f.throat;
  const quills: [number, number, number, number][] = [];
  const rows = ours ? [[17, 19, 13], [20, 25, 16], [21, 32, 18], [23, 40, 18], [24, 48, 17], [12, 24, 14], [15, 36, 16]] : [[11, 15, 8], [8, 23, 10], [6, 32, 10], [5, 41, 9]];
  rows.forEach(([x, y, l], k) => {
    // (With no neck under them the lowest would hang on nothing.)
    if (!neck && y > 26) return;
    const a = Math.PI * (0.5 - (0.12 + raise * (ours ? 0.27 : 0.2))) + (rnd(k, 3) - 0.5) * 0.25;
    const long = l * (0.85 + Math.max(0, raise) * 0.35 + rnd(k, 4) * 0.25);
    quills.push([x, y, x + Math.cos(a) * long, y + Math.sin(a) * long]);
  });
  const leaf = ([x, y, ex, ey]: [number, number, number, number]) => pen.shape([[x - 6, y - 3, 1], [(x + ex) / 2 + (ey - y) * 0.2, (y + ey) / 2 - (ex - x) * 0.2 - 1], [ex, ey, 1], [(x + ex) / 2 - (ey - y) * 0.22, (y + ey) / 2 + (ex - x) * 0.22 + 1], [x - 9, y + 5, 1]]);
  const skull = whole;
  for (const q of quills) whole = whole.or(leaf(q));
  // The nape: ours lies like thatch; the brother's has feathers that will not.
  if (ours) whole = whole.or(pen.shape(tuft([[-34, -18], [-47, -4], [-55, 14], [-63, 34]].reverse() as unknown as Pt[], 6, (_, k) => 3 + up * 6 + rnd(k, 9) * 2, -1.4)));
  else {
    const stand = 0.75 + up * 0.5;
    for (const [x, y, dx, dy, w] of [[-20, -17, -20, -13, 5], [-25, -11, -23, -4, 4.5], [-13, -21, -13, -14, 4]] as const) {
      const [ex, ey] = [x + dx * stand, y + dy * stand];
      whole = whole.or(pen.shape([[x + 7, y + 1, 1], [x + dx * 0.45 * stand + 1, y + dy * 0.75 * stand], [ex, ey, 1], [x + dx * 0.4 * stand - 1, y + dy * 0.35 * stand + w * 0.7], [x - 4, y + 8, 1]]));
    }
  }
  plate.fill(whole, p.black);
  const lit = skull.w ? whole : skull;
  // The beard's feathers one by one, each with the sheen down its middle.
  for (const [x, y, ex, ey] of quills) pen.stroke([[x - 3, y - 1], [(x + ex) / 2, (y + ey) / 2 - 0.5], [ex - 0.8, ey - 1]], [0.5, ours ? 2 : 1.5, 0], y < 34 ? p.sheen : p.dim, whole);
  return finish(pen, who, f, p, lit, skull).or(upper).or(lower);
}

function finish(pen: Pen, who: Who, f: Face, p: Plumage, whole: Shape, skull: Shape): Shape {
  const b = BUILD[who];
  const { plate } = pen;
  const ours = who === "ours";
  const [lx, ly] = p.light;
  // The sheen: strokes that lie as the feathers do, brighter toward the light.
  const strand = (x: number, y: number, dx: number, dy: number, w: number, c: Ink) => pen.stroke([[x, y], [x + dx * 0.5 + dy * 0.12, y + dy * 0.5 - dx * 0.06], [x + dx, y + dy]], [w * 0.5, w, 0], c, whole);
  for (let k = 0; k < (ours ? 26 : 20); k++) {
    const t = rnd(k, 21);
    const u = rnd(k, 22);
    const x = -8 - t * (ours ? 34 : 18);
    const y = -16 + u * 26 + t * 6;
    strand(x, y, -8 - rnd(k, 23) * 7, 3 + t * 6, 1.4, u < 0.45 ? p.sheen : p.dim);
  }
  // The cheek behind the gape, swept back; the throat's long feathers.
  for (let k = 0; k < 7; k++) strand(6 - k * 2.5, 12 + (k % 3) * 3, -12 - (k % 2) * 4, 5 + k, 1.6, k % 2 ? p.dim : p.sheen);
  // The light round the edge of him.
  const lit = plate.edge(whole, lx, ly, (x, y) => Math.max(1, pen.s * (0.9 + rnd(x >> 2, y >> 2) * 1.1)), p.rim, skull.or(whole.not(pen.flat([[4, 8], [90, 8], [90, 90], [4, 90]]))));
  // It goes in between the feathers here and there, so the edge is his and not a line round him.
  const warm = mix(p.rim, p.black, 0.68);
  let n = 0;
  lit.each((x, y) => {
    n++;
    if (rnd(x, y) > 0.055 / Math.max(1, pen.s)) return;
    const l = pen.s * (4 + rnd(y, x) * 6);
    const back = pen.flip ? 1 : -1;
    new Pen(plate, x, y, 1).stroke([[0, 0], [back * l * 0.6, l * 0.2], [back * l * 1.1, l * 0.6]], [pen.s * 1.1, pen.s * 0.9, 0], n % 3 ? warm : p.sheen, whole);
  });

  // The bristles over the bill's root.
  for (let k = 0; k < 8; k++) {
    const y = -10 + k * 1.7;
    pen.stroke([[6, y - 1], [12 + rnd(k, 31) * 4, y - 1.6], [b.bristle - k * 0.8 + rnd(k, 32) * 5, y + 1]], [3, 2.6, 0.4], k % 3 === 1 ? p.dim : p.black);
  }
  // The bill's corner, into the cheek.
  pen.stroke([[14, 9.6], [7, 10.4], [0, 13 - f.gape * 4]], [1.8, 1.4, 0], p.deep);
  eye(pen, who, f, p);
  return whole;
}

/** The eye, what is round it, and the brow over it: where all of it is told. */
function eye(pen: Pen, who: Who, f: Face, p: Plumage) {
  const b = BUILD[who];
  const { plate } = pen;
  const r = b.eye;
  const ours = who === "ours";
  // The socket, darker than the head.
  pen.fill([[12, 1], [5, -9], [-6, -9], [-12, 0], [-6, 9], [5, 9]], p.deep);
  const ball = pen.oval(0, 0, r);
  // The lids: a line each, across the ball; between them he sees.
  const lid = (x: number) => -r * (2.1 * f.open - 1.05) - f.tilt * x * 0.42 + (x * x) / (r * 9);
  const under = (x: number) => r * (1 - f.low * 1.1) - (x * x) / (r * 9);
  const gapOf = pen.shape([[-r - 1, lid(-r - 1), 1], [-r / 2, lid(-r / 2)], [r / 2, lid(r / 2)], [r + 1, lid(r + 1), 1], [r + 1, Math.max(under(r + 1), lid(r + 1)), 1], [r / 2, Math.max(under(r / 2), lid(r / 2))], [-r / 2, Math.max(under(-r / 2), lid(-r / 2))], [-r - 1, Math.max(under(-r - 1), lid(-r - 1)), 1]]);
  const seen = ball.and(gapOf);
  plate.fill(seen, b.iris);
  plate.edge(seen, 0, -1, pen.s * 1.8, mix(b.iris, p.deep, 0.42));
  const [px, py] = [f.look[0] * r * 0.5, f.look[1] * r * 0.5];
  plate.fill(pen.oval(px, py, r * f.pupil), p.deep, seen);
  if (f.glint) plate.fill(pen.oval(px - r * 0.28, py - r * 0.34, Math.max(0.9, r * 0.17)), 0xffffffff, seen);
  if (f.white > 0) {
    // The white lid comes from the bill's side.
    const x = r - f.white * r * 2.1;
    plate.fill(pen.shape([[r + 2, -r - 2, 1], [x + 2, -r], [x - 1.5, 0], [x + 2, r], [r + 2, r + 2, 1]]), mix(LID, p.lid, 0.6), seen);
  }
  if (f.open <= 0.05) {
    // Shut: the lid's own skin, grey and bare, over the round of the eye. At rest its line hangs like a hammock; squeezed, it is short and hard,
    // and the skin is drawn in to it from both ends.
    const hard = f.low > 0.5;
    const skin = pen.shape([[-r - 1.5, 0], [-r * 0.6, -r * (hard ? 0.7 : 0.95)], [r * 0.6, -r * (hard ? 0.7 : 0.95)], [r + 1.5, 0], [r * 0.6, r * 0.8], [-r * 0.6, r * 0.8]]);
    plate.fill(skin, mix(p.sheen, p.lid, 0.3));
    plate.edge(skin, 0, -1, pen.s * 2.4, p.sheen);
    if (hard) {
      pen.stroke([[-r - 3, 1.6 + f.tilt * 2], [0, 0.2], [r + 3, 1.6 - f.tilt * 3]], [1, 2.6, 1], p.deep);
      for (const [x, d] of [[-r - 1, -1], [r + 1, 1]] as const) for (const k of [-1, 0, 1]) pen.stroke([[x - d * 3, 0.6 + k], [x + d * 2, 0.5 + k * 3.4], [x + d * 6.5, k * 6.4]], [1.6, 1.2, 0], k ? p.bright : p.sheen);
    } else pen.stroke([[-r - 2.5, -0.6], [-r * 0.5, 3.2], [r * 0.4, 3.6], [r + 2.5, 0]], [0.8, 2, 0.8], p.deep);
  }
  // The fold under it (ours has carried it long), and the lower lid's edge.
  pen.stroke([[-r - 1, under(-r) + 1.2], [0, under(0) + 1.6], [r + 1, under(r) + 0.6]], [0.6, 1.2, 0.6], p.sheen);
  if (ours) pen.stroke([[-r + 1, r + 3.4], [1, r + 5.2], [r + 2, r + 3]], [0.4, 1.1, 0.3], p.dim);
  // The brow: the feathers over the eye, a ridge with the light on its top.
  const h = f.brow * 4;
  const y = (x: number) => Math.min(lid(x), under(x)) - 0.4;
  const top = (x: number, up: number) => y(x) - up - Math.max(0, h * 0.4);
  const ridge: Pt[] = [[15, y(13) + 1.5, 1], [7, top(7, 4.6)], [-2, top(-2, 6.2)], [-10, top(-9, 5)], [-17, y(-13) + 1, 1], [-8, y(-8)], [0, y(0)], [8, y(8)]];
  pen.fill(ridge, p.black);
  // (Short feathers one over another along it, not a line: a line is an eyebrow.)
  for (let k = 5; k >= 0; k--) {
    const x = 13 - k * 4.6;
    pen.stroke([[x, top(x, k === 0 ? 1.6 : 3.4)], [x - 3.5, top(x - 3.5, 5)], [x - 8, top(x - 8, 3.2 + (k % 2))]], [0.5, 1.9, 0], k < 1 ? p.bright : k < 3 ? p.sheen : p.dim);
  }
  pen.stroke([[12, y(12) + 0.6], [4, y(4)], [-5, y(-5)], [-12, y(-11) + 0.6]], [0.4, 1.3, 0.4], p.deep);
}

/** How a bird stands: its body's outline from the nape down its back to the tail and round to the breast, in the head's own units. */
interface Stance {
  body: readonly Pt[];
  /** The folded wing's outline, from the shoulder; and where its long feathers point. */
  wing: readonly Pt[];
  tail: readonly Pt[];
  legs: readonly (readonly [number, number, number, number, number, number])[];
}
const STANDS: Record<Who, Stance> = {
  // Low and broad, his weight on his whole foot, his head in his shoulders.
  ours: {
    body: [[-30, 0], [-62, 12], [-92, 38], [-118, 74], [-138, 112], [-142, 136], [-118, 150], [-84, 156], [-48, 152], [-12, 138], [14, 112], [28, 80], [26, 40], [4, 10]],
    wing: [[-44, 30], [-84, 40], [-112, 76], [-136, 122], [-160, 168], [-172, 192, 1], [-146, 176], [-112, 152], [-76, 134], [-44, 108], [-28, 72], [-30, 42]],
    tail: [[-118, 118], [-150, 164], [-176, 204], [-184, 222, 1], [-164, 220], [-150, 212], [-124, 172], [-104, 146]],
    legs: [[-62, 146, -52, 166, -58, 184], [-34, 142, -22, 164, -28, 184]]
  },
  // Up on his toes, long and narrow, about to be somewhere else.
  brother: {
    body: [[-24, 0], [-36, 28], [-50, 58], [-72, 96], [-92, 132], [-98, 150], [-78, 156], [-50, 150], [-22, 130], [0, 100], [8, 66], [6, 30], [0, 8]],
    wing: [[-38, 48], [-58, 72], [-82, 112], [-106, 156], [-130, 200, 1], [-104, 178], [-74, 148], [-42, 118], [-26, 86], [-26, 60]],
    tail: [[-82, 130], [-112, 184], [-132, 224], [-134, 238, 1], [-120, 234], [-108, 222], [-88, 178], [-70, 148]],
    legs: [[-46, 144, -34, 180, -42, 216], [-24, 136, -10, 172, -16, 216]]
  }
};

export interface Bird {
  face: Face;
  /** How the head is turned about the neck, and moved. */
  turn?: number;
  at?: readonly [number, number];
  legs?: boolean;
  /** The body turned under the head, and where the feet stand then. */
  lean?: number;
  feet?: readonly (readonly [number, number])[];
}

/** A point of the body where it is when he leans. */
function turned([x, y]: readonly [number, number], lean: number): [number, number] {
  const [c, s] = [Math.cos(lean), Math.sin(lean)];
  return [-20 + (x + 20) * c - (y - 40) * s, 40 + (x + 20) * s + (y - 40) * c];
}

/** A foot on something: three toes forward, one back, each with its claw. */
function foot(pen: Pen, x: number, y: number, c: Ink) {
  for (const [dx, dy] of [[17, 1.5], [15, -1], [12, 3], [-9, 1.5]] as const) pen.stroke([[x, y - 3], [x + dx * 0.55, y - 2.5 + dy * 0.3], [x + dx, y + dy]], [3.4, 3, 0.8], c);
}

/** A whole raven, standing, looking right. */
export function bird(pen: Pen, who: Who, o: Bird, p: Plumage): Shape {
  const st = STANDS[who];
  const { plate } = pen;
  const under = o.lean ? pen.from(-20, 40, 1, o.lean).from(20, -40) : pen;
  const [lx, ly] = p.light;
  let all = new Shape(0, 0, 0, 0);
  if (o.legs !== false)
    st.legs.forEach(([x0, y0, x1, y1, x2, y2], k) => {
      // The hips go with the body when it leans; the feet stay where they stand (`feet`).
      const c = mix(p.bill, p.deep, 0.35);
      const [hx, hy] = turned([x0, y0], o.lean ?? 0);
      const [fx, fy] = o.feet?.[k] ?? [x2, y2];
      const [kx, ky] = o.feet ? [(hx + fx) / 2 + 6, (hy + fy) / 2] : [x1, y1];
      all = all.or(pen.stroke([[hx, hy], [kx, ky], [fx, fy]], [7, 4.4, 4], c));
      foot(pen, fx, fy + 2, c);
      pen.stroke([[kx - 1, ky], [fx - 1.5, fy - 3]], 1, p.billLit);
    });
  const tail = under.shape(st.tail);
  plate.fill(tail, p.deep);
  for (let k = 0; k < 3; k++) under.stroke([[st.tail[0][0] + k * 5, st.tail[0][1] + 6 + k * 4], [st.tail[2][0] + 8 + k * 7, st.tail[2][1] + 4 + k * 3]], [0.6, 1.3, 0], k ? p.dim : p.sheen, tail);
  plate.edge(tail, lx, ly, Math.max(1, pen.s * 1.2), p.rim);
  const body = under.shape(st.body);
  plate.fill(body, p.black);
  // The breast: feathers lying down it in rows.
  for (let j = 0; j < 7; j++)
    for (let k = 0; k < 4; k++) {
      const x = -14 + k * 11 - j * 6 + (j % 2) * 5;
      const y = 52 + j * 13 + k * 2;
      under.stroke([[x, y], [x + 1.5, y + 6], [x - 2, y + 12]], [0, 2, 0], (j + k) % 3 ? p.dim : p.sheen, body);
    }
  plate.edge(body, lx, ly, Math.max(1, pen.s * 1.6), p.rim);
  // The wing over it: small feathers like scales at the shoulder, then the long ones, each with the light along its edge.
  const wing = under.shape(st.wing);
  plate.fill(wing, p.black);
  const [sx, sy] = st.wing[0];
  const [tx, ty] = st.wing.find((q) => q[2])!;
  const [ax, ay] = [tx - sx, ty - sy];
  const len = Math.hypot(ax, ay);
  const [ux, uy] = [ax / len, ay / len];
  for (let j = 0; j < 6; j++)
    for (let k = -1; k < 4; k++) {
      const a = 14 + j * 12;
      const s = k * 12 + (j % 2) * 6;
      const [x, y] = [sx + ux * a + uy * -s * -1, sy + uy * a - ux * s * -1];
      under.stroke([[x + uy * 5, y - ux * 5], [x + ux * 5, y + uy * 5], [x - uy * 5, y + ux * 5]], [0.4, 1.8, 0.4], j < 2 ? p.bright : j < 4 ? p.sheen : p.dim, wing);
    }
  for (let k = 0; k < 7; k++) {
    const s = -4 + k * 7;
    const from = len * (0.42 + k * 0.02);
    const to = len * (0.99 - k * 0.075);
    under.stroke([[sx + ux * from + uy * s, sy + uy * from - ux * s + 0], [sx + ux * (from + to) * 0.5 + uy * s * 0.75, sy + uy * (from + to) * 0.5 - ux * s * 0.75], [sx + ux * to + uy * s * 0.35, sy + uy * to - ux * s * 0.35]], [0.8, 1.5, 0], k < 2 ? p.bright : k < 5 ? p.sheen : p.dim, wing);
  }
  plate.edge(wing, lx, ly, (x, y) => Math.max(1, pen.s * (1.2 + rnd(x >> 2, y >> 1))), p.rim);
  plate.edge(wing, -lx, 1, Math.max(1, pen.s * 1.6), p.deep);
  const up = pen.from(-18 + (o.at?.[0] ?? 0), 26 + (o.at?.[1] ?? 0), 1, o.turn ?? 0).from(18, -26);
  return all.or(tail).or(body).or(wing).or(head(up, who, o.face, p, false));
}

/**
 * A raven's head seen from the front, as he looks straight at us: both eyes, a brow over each. (0, 0) is between the eyes. What the bill does is drawn
 * by whoever asks (it may be full of something); `bill` draws it shut, pointing down toward us.
 */
export function front(pen: Pen, who: Who, left: Face, right: Face, p: Plumage, o: { bill?: boolean; shoulders?: number } = {}): Shape {
  const { plate } = pen;
  const ours = who === "ours";
  const w = ours ? 34 : 27;
  const deep = o.shoulders ?? 90;
  let whole = pen.shape([[-w, 2], [-w * 0.92, -14], [-w * 0.55, -28], [0, ours ? -31 : -35], [w * 0.55, -28], [w * 0.92, -14], [w, 2], [w * 1.02, 18], [w * 0.92, 36], [w * (ours ? 1.5 : 1.05), deep], [-w * (ours ? 1.5 : 1.05), deep], [-w * 0.92, 36], [-w * 1.02, 18]]);
  const crown = Math.max(left.crown, right.crown);
  if (!ours) {
    for (const [x, dx, dy, b] of [[-8, -9, -26, 5], [2, 1, -31, 5], [10, 13, -22, 4.5]] as const) {
      const k = 0.7 + crown * 0.45;
      whole = whole.or(pen.shape([[x - b, -27, 1], [x - b * 0.5 + dx * 0.4 * k, -30 + dy * 0.55 * k], [x + dx * k, -31 + dy * k, 1], [x + b * 0.8 + dx * 0.4 * k, -30 + dy * 0.4 * k], [x + b, -26, 1]]));
    }
  } else whole = whole.or(pen.shape(tuft([[-32, -8], [-22, -25], [0, -31], [22, -25], [32, -8]], 9, (_, k) => 3 + crown * 8 + rnd(k, 13) * 3, 0)));
  // The cheeks' feathers, standing out past the face.
  for (const m of [1, -1]) whole = whole.or(pen.shape(tuft([[m * w * 0.96, 8], [m * w * 1.03, 24], [m * w * 1.02, 46]].reverse().map(([x, y]) => [x, y] as Pt).sort((a, b) => (m > 0 ? a[1] - b[1] : b[1] - a[1])), 4, (_, k) => 4 + Math.max(0, left.throat) * 8 + rnd(k, 17) * 3, m > 0 ? 0.9 : -0.9)));
  plate.fill(whole, p.black);
  const strand = (x: number, y: number, dx: number, dy: number, t: number, c: Ink) => pen.stroke([[x, y], [x + dx * 0.5, y + dy * 0.45], [x + dx, y + dy]], [t * 0.4, t, 0], c, whole);
  for (let k = 0; k < 26; k++) {
    const m = k % 2 ? 1 : -1;
    const [a, b] = [rnd(k, 41), rnd(k, 42)];
    strand(m * (3 + a * w * 0.7), -10 - b * 17, m * (3 + a * 6), -5 - b * 3, 1.5, k % 5 === 0 ? p.bright : k % 2 ? p.sheen : p.dim);
    strand(m * (10 + a * w * 0.6), 14 + b * 30, m * (5 + a * 4), 9 + b * 4, 1.6, k % 3 ? p.dim : p.sheen);
  }
  plate.edge(whole, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1 + rnd(x >> 2, y >> 2) * 1.2)), p.rim);
  const at = ours ? 17 : 15;
  eye(pen.from(-at, 0), who, left, p);
  eye(pen.from(at, 0, 1, 0, true), who, right, p);
  if (o.bill) {
    // Foreshortened: broad at the root, the ridge lit down its middle, the edges gone in the dark.
    const bill = pen.shape([[-9, 0], [0, -6], [9, 0], [12, 13], [9, 28], [3, 42], [0, 46, 1], [-3, 42], [-9, 28], [-12, 13]]);
    plate.fill(bill, mix(p.bill, p.deep, 0.25));
    plate.edge(bill, -1, 0.2, pen.s * 5, mix(p.bill, p.deep, 0.6));
    pen.stroke([[0, -3], [0.6, 18], [0.2, 43]], [2, 4.6, 1], mix(p.bill, p.billLit, 0.4), bill);
    pen.stroke([[-0.8, 0], [-0.4, 18], [-0.4, 40]], [0.6, 1.5, 0.4], p.billLit, bill);
    for (let k = 0; k < 9; k++) {
      const x = -8 + k * 2;
      pen.stroke([[x * 0.8, -9], [x, -1], [x * 1.15, 7 + rnd(k, 19) * 6]], [2.6, 2.6, 0], k % 3 === 1 ? p.dim : p.black);
    }
    whole = whole.or(bill);
  }
  return whole;
}

/**
 * A raven who lies where he fell, seen from above and a little from the side: half on his side, his head fallen over with its bill toward the other's,
 * one wing fallen open on the boards, the feet let go behind him. (0, 0) is his eye. No blood, no wound, nothing torn: only a bird no live bird lies like.
 * (His feet in the air were tried: a reader found them a little funny, and here nothing may be.)
 */
export function lying(pen: Pen, f: Face, p: Plumage): Shape {
  const { plate } = pen;
  const fan = (root: (k: number) => readonly [number, number], tips: readonly (readonly [number, number])[], w: number) => {
    let all = new Shape(0, 0, 0, 0);
    tips.forEach(([x, y], k) => {
      const [ax, ay] = root(k);
      const [dx, dy] = [x - ax, y - ay];
      const d = Math.hypot(dx, dy);
      const [nx, ny] = [(-dy / d) * w, (dx / d) * w];
      const q = pen.shape([[ax + nx, ay + ny, 1], [ax + dx * 0.62 + nx, ay + dy * 0.62 + ny], [x, y, 1], [ax + dx * 0.62 - nx, ay + dy * 0.62 - ny], [ax - nx, ay - ny, 1]]);
      plate.fill(q, k % 2 ? p.deep : p.black);
      plate.edge(q, p.light[0], p.light[1], Math.max(1, pen.s * 1.2), k % 2 ? p.dim : p.sheen);
      pen.stroke([[ax, ay], [ax + dx * 0.55, ay + dy * 0.55], [x, y]], [1.2, 1, 0], p.dim, q);
      all = all.or(q);
    });
    return all;
  };
  const scales = (s: Shape, x0: number, y0: number, dx: number, rows: number, n: number) => {
    for (let j = 0; j < rows; j++) for (let k = 0; k < n; k++) {
      const [x, y] = [x0 - k * dx + (j % 2) * 5, y0 + j * 11];
      pen.stroke([[x - 5, y], [x, y + 5], [x + 5, y]], [0.4, 1.8, 0.4], j < 1 ? p.bright : j < 2 ? p.sheen : p.dim, s);
    }
  };
  const tail = fan((k) => [-128, -2 + k * 7], [[-204, -18], [-216, 0], [-216, 18], [-206, 36]], 7);
  // The far wing, fallen back over the boards.
  let all = tail.or(fan((k) => [-58 - k * 9, -20 - k * 2], [[-92, -58], [-114, -64], [-136, -62], [-156, -54], [-172, -42]], 8));
  const upper = pen.shape([[-34, -8], [-46, -26], [-68, -38], [-98, -40], [-124, -32], [-118, -14], [-80, -4]]);
  plate.fill(upper, p.black);
  scales(upper, -54, -34, 11, 2, 7);
  plate.edge(upper, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1 + rnd(x >> 2, y >> 1))), p.rim);
  // The near one, toward us.
  all = all.or(upper).or(fan((k) => [-50 - k * 9, 36 + k * 2], [[-62, 78], [-84, 92], [-110, 100], [-136, 100], [-158, 90], [-172, 74]], 8.5));
  const lower = pen.shape([[-26, 14], [-32, 34], [-50, 50], [-84, 60], [-116, 58], [-126, 34], [-76, 14]]);
  plate.fill(lower, p.black);
  scales(lower, -42, 34, 11, 3, 7);
  // The breast between them, up, and quite still.
  const body = pen.shape([[-8, -12], [-34, -20], [-70, -26], [-108, -22], [-136, -8], [-146, 8], [-134, 26], [-104, 36], [-66, 36], [-30, 28], [-6, 14]]);
  plate.fill(body, p.black);
  for (let j = 0; j < 7; j++) for (let k = 0; k < 4; k++) {
    const [x, y] = [-28 - j * 14 - (k % 2) * 7, -14 + k * 12];
    pen.stroke([[x + 6, y - 4], [x, y], [x + 6, y + 4]], [0, 1.9, 0], (j + k) % 3 ? p.dim : p.sheen, body);
  }
  plate.edge(body, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1.2 + rnd(x >> 2, y >> 2) * 1.4)), p.rim);
  // The legs, let go, lie on the boards along his tail: the toes closed. Dark, so that nobody looks at them: pale, they were a bird's with its feet up.
  const leg = mix(p.bill, p.deep, 0.35);
  for (const [x, y, lean, l] of [[-128, 6, -1.62, 1], [-122, 24, -1.86, 0.96]] as const) {
    const q = pen.from(x, y, l, lean);
    q.fill([[-8, 8], [-7, -5], [0, -13], [7, -5], [8, 8]], p.deep);
    for (const c of [p.deep, leg] as const) {
      const w = c === leg ? 0 : 2.6;
      q.stroke([[0, -8], [1, -22], [-3, -36]], [5 + w, 4.2 + w, 3.8 + w], c);
      for (const [ax, ay, bx, by] of [[-12, -42, -15, -33], [-7, -48, -11, -39], [0, -47, -3, -39], [5, -39, 6, -31]] as const) q.stroke([[-3, -35], [ax, ay], [bx, by]], [3.2 + w, 3.2 + w, 1 + w], c);
    }
  }
  // The neck, slack, and the head fallen over on its crown.
  const neck = pen.shape([[0, 14], [-16, 20], [-40, 26], [-56, 12], [-52, -10], [-34, -20], [-10, -15]]);
  plate.fill(neck, p.black);
  for (let k = 0; k < 5; k++) pen.stroke([[-10 - k * 8, -9 + k], [-16 - k * 8, -1 + k], [-24 - k * 7, 4 + k]], [0, 2, 0], k % 2 ? p.sheen : p.dim, neck);
  return all.or(lower).or(body).or(neck).or(head(pen.mirrored(), "brother", f, p, false));
}

/** Ours from the front with his wings over his ears (`up`), or come down again. It is Loki's pose at the last flag (`show/railing.ts`) turned inside out: the elbows out, whatever is on his head on end, and his mouth shut. (0, 0) is between his eyes. */
export function covered(pen: Pen, up: boolean, f: Face, p: Plumage): Shape {
  const { plate } = pen;
  const body = pen.shape(up
    ? [[-36, 30], [-48, 60], [-50, 92], [-36, 132], [-22, 172], [-26, 206], [26, 212], [40, 178], [52, 138], [60, 96], [52, 60], [36, 30]]
    : [[-40, 30], [-60, 58], [-70, 100], [-66, 150], [-48, 190], [-30, 210], [30, 210], [50, 188], [68, 148], [70, 100], [58, 56], [40, 30]]);
  for (const m of [-1, 1]) {
    pen.stroke([[m * 17, 200], [m * 19, 226], [m * 20, 238]], [8, 5, 5], mix(p.bill, p.deep, 0.35));
    for (const d of [-15, -2, 12]) pen.stroke([[m * 20, 236], [m * 20 + d * 0.6, 240], [m * 20 + d, 246]], [4, 3.6, 1.2], mix(p.bill, p.deep, 0.35));
  }
  plate.fill(body, p.black);
  for (let j = 0; j < 9; j++) for (let k = -3; k <= 3; k++) {
    const x = k * 11 + (j % 2) * 5;
    const y = 62 + j * 15 + Math.abs(k) * -1.5;
    pen.stroke([[x - 3, y - 5], [x, y + 1], [x - 1, y + 8]], [0, 2, 0], (j + k + 9) % 3 ? p.dim : p.sheen, body);
  }
  plate.edge(body, p.light[0], p.light[1], Math.max(1, pen.s * 1.4), p.rim);
  let all = body;
  const wing = (m: number) => {
    // Up: out from the shoulder to the elbow, and in again, the long feathers laid over the side of his head like the fingers of a hand. Down: shut.
    const arm = pen.shape(up ? [[m * 40, 66], [m * 62, 84], [m * 84, 78], [m * 86, 54], [m * 66, 26], [m * 50, 4], [m * 34, 10], [m * 42, 36]] : [[m * 42, 44], [m * 66, 62], [m * 80, 100], [m * 78, 150], [m * 62, 190], [m * 40, 220, 1], [m * 48, 170], [m * 50, 110]]);
    const quills = up ? ([[58, 34, 26, -22], [62, 30, 31, -36], [68, 30, 40, -45], [74, 34, 52, -46], [80, 42, 66, -38]] as const) : ([[62, 130, 40, 226], [68, 126, 52, 220], [74, 120, 64, 206]] as const);
    let s = arm;
    quills.forEach(([ax, ay, bx, by], k) => {
      const [dx, dy] = [m * (bx - ax), by - ay];
      const d = Math.hypot(dx, dy);
      const [nx, ny] = [(-dy / d) * 8, (dx / d) * 8];
      const q = pen.shape([[m * ax + nx, ay + ny, 1], [m * ax + dx * 0.65 + nx, ay + dy * 0.65 + ny], [m * bx, by, 1], [m * ax + dx * 0.65 - nx, ay + dy * 0.65 - ny], [m * ax - nx, ay - ny, 1]]);
      plate.fill(q, k % 2 ? p.deep : p.black);
      plate.edge(q, p.light[0], p.light[1], Math.max(1, pen.s * 1.3), k % 2 ? p.sheen : p.bright);
      pen.stroke([[m * ax, ay], [m * ax + dx * 0.6, ay + dy * 0.6], [m * bx, by]], [1.2, 1, 0], p.dim, q);
      s = s.or(q);
    });
    plate.fill(arm, p.black);
    for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) {
      const x = m * (44 + k * 11 + (j % 2) * 5);
      const y = (up ? 20 : 66) + j * (up ? 14 : 20) + k * 3;
      pen.stroke([[x - 5, y], [x, y + 5], [x + 5, y]], [0.4, 1.8, 0.4], j < 1 ? p.bright : j < 3 ? p.sheen : p.dim, arm);
    }
    plate.edge(arm, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1 + rnd(x >> 2, y >> 1))), p.rim);
    all = all.or(s);
  };
  all = all.or(front(pen, "ours", f, f, p, { bill: true, shoulders: 70 }));
  wing(-1);
  wing(1);
  return all;
}

/** The brother carried: over a forearm at (0, 0), his head and one wing hanging down on this side of it, his tail on the other. */
export function carried(pen: Pen, f: Face, p: Plumage): Shape {
  const { plate } = pen;
  const tail = pen.shape([[34, -6], [64, 4], [96, 24], [118, 48, 1], [104, 52], [80, 40], [50, 22], [30, 14]]);
  plate.fill(tail, p.deep);
  for (let k = 0; k < 3; k++) pen.stroke([[44, 2 + k * 5], [76, 18 + k * 7], [108, 44 + k * 2]], [0.6, 1.4, 0], k ? p.dim : p.sheen, tail);
  plate.edge(tail, p.light[0], p.light[1], Math.max(1, pen.s * 1.4), p.rim);
  for (const [x, y] of [[24, -22], [34, -18]] as const) {
    pen.stroke([[x, y + 10], [x + 7, y - 6], [x + 3, y - 20]], [6, 4, 3], mix(p.bill, p.deep, 0.35));
    for (const d of [-8, -1, 6]) pen.stroke([[x + 3, y - 20], [x + 3 + d * 0.7, y - 27], [x + d * 1.1 - 3, y - 28]], [2.8, 2.4, 0.6], mix(p.bill, p.deep, 0.35));
  }
  const up = pen.from(-64, 62, 0.92, 1.92);
  const neck = pen.shape([[-26, -12], [-46, 6], [-60, 32], [-76, 56], [-50, 76], [-38, 60], [-24, 36], [-4, 24]]);
  plate.fill(neck, p.black);
  const h = head(up, "brother", f, p, false);
  const body = pen.shape([[-44, 6], [-30, -18], [0, -26], [32, -18], [48, 2], [40, 24], [10, 34], [-22, 36], [-42, 26]]);
  plate.fill(body, p.black);
  for (let j = 0; j < 6; j++) for (let k = 0; k < 4; k++) pen.stroke([[34 - j * 13 + (k % 2) * 5, -14 + k * 11], [29 - j * 13 + (k % 2) * 5, -11 + k * 11], [26 - j * 13 + (k % 2) * 5, -4 + k * 11]], [0, 2, 0], (j + k) % 3 ? p.dim : p.sheen, body);
  plate.edge(body, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1.2 + rnd(x >> 2, y >> 2) * 1.4)), p.rim);
  // The wing, hanging open by its own weight.
  let wing = pen.shape([[-26, 6], [4, 2], [28, 12], [30, 34], [14, 50], [-10, 48], [-26, 30]]);
  plate.fill(wing, p.black);
  ([[-20, 98], [-8, 116], [6, 126], [20, 122], [32, 106], [38, 84]] as const).forEach(([x, y], k) => {
    const [ax, ay] = [-14 + k * 7.5, 34 - Math.abs(k - 2)];
    const [dx, dy] = [x - ax, y - ay];
    const d = Math.hypot(dx, dy);
    const [nx, ny] = [(-dy / d) * 6.6, (dx / d) * 6.6];
    const q = pen.shape([[ax + nx, ay + ny, 1], [ax + dx * 0.6 + nx, ay + dy * 0.6 + ny], [x, y, 1], [ax + dx * 0.6 - nx, ay + dy * 0.6 - ny], [ax - nx, ay - ny, 1]]);
    plate.fill(q, k % 2 ? p.deep : p.black);
    plate.edge(q, p.light[0], p.light[1], Math.max(1, pen.s * 1.2), k % 2 ? p.sheen : p.bright);
    wing = wing.or(q);
  });
  for (let j = 0; j < 3; j++) for (let k = 0; k < 5; k++) {
    const [x, y] = [-18 + k * 10 + (j % 2) * 5, 12 + j * 12];
    pen.stroke([[x - 5, y], [x, y + 5], [x + 5, y]], [0.4, 1.8, 0.4], j < 1 ? p.bright : p.sheen, wing);
  }
  return tail.or(neck).or(h).or(body).or(wing);
}

/** One black feather, lying: `(0, 0)` its quill's end, its tip along x. */
export function feather(pen: Pen, p: Plumage, dark: Ink): Shape {
  const { plate } = pen;
  plate.fill(pen.shape([[-4, 5], [30, 11], [72, 11], [104, 6], [70, 4], [30, 4]]), dark);
  const vane = pen.shape([[14, 1], [30, -7], [58, -10], [84, -7], [104, 2, 1], [86, 7], [60, 9], [34, 7], [18, 4]]);
  plate.fill(vane, p.black);
  plate.edge(vane, p.light[0], p.light[1], Math.max(1, pen.s * 2), p.bright);
  for (let k = 0; k < 9; k++) {
    pen.stroke([[22 + k * 8.4, 1], [27 + k * 8.4, -4], [34 + k * 8, -7]], [0.6, 0.9, 0], k % 3 ? p.sheen : p.dim, vane);
    pen.stroke([[22 + k * 8.4, 1.6], [28 + k * 8.4, 4], [35 + k * 8, 6]], [0.6, 0.9, 0], p.dim, vane);
  }
  // Two places where it has come apart, as a feather does.
  for (const x of [46, 74]) pen.stroke([[x, 9.5], [x - 3, 5], [x - 6, 2]], [2.4, 1.2, 0], dark, vane);
  return vane.or(pen.stroke([[-6, 3], [40, 1.2], [100, 1.8]], [2, 1.8, 0.6], mix(p.billLit, p.bright, 0.3)));
}

/** A raven going, seen from behind and under: gone before the word is over. (0, 0) his middle; he goes to the right. */
export function flying(pen: Pen, p: Plumage): Shape {
  const { plate } = pen;
  let all = pen.shape([[-52, 14], [-84, 26], [-92, 20], [-86, 10], [-50, 0], [-10, -12], [28, -14], [44, -22], [60, -21], [70, -15], [92, -10, 1], [70, -6], [58, -2], [40, 8], [4, 18]]);
  const fan = (root: readonly [number, number], tips: readonly (readonly [number, number])[], arm: readonly Pt[]) => {
    let s = pen.shape(arm);
    tips.forEach(([x, y], k) => {
      const [ax, ay] = [root[0] - k * 5, root[1]];
      const [dx, dy] = [x - ax, y - ay];
      const d = Math.hypot(dx, dy);
      const [nx, ny] = [(-dy / d) * 7, (dx / d) * 7];
      s = s.or(pen.shape([[ax + nx, ay + ny, 1], [ax + dx * 0.7 + nx, ay + dy * 0.7 + ny], [x, y, 1], [ax + dx * 0.7 - nx, ay + dy * 0.7 - ny], [ax - nx, ay - ny, 1]]));
    });
    return s;
  };
  const far = fan([34, -50], [[74, -122], [58, -130], [40, -130], [22, -122], [6, -108], [-8, -88]], [[8, -8], [36, -20], [52, -48], [44, -72], [14, -66], [-12, -34], [-20, -6]]);
  const near = fan([-6, 52], [[8, 130], [-10, 138], [-30, 138], [-48, 130], [-62, 114], [-70, 92]], [[20, 4], [24, 34], [14, 66], [-12, 74], [-36, 56], [-38, 20], [-20, 2]]);
  for (const [s, c] of [[far, p.deep], [all, p.black], [near, p.black]] as const) {
    plate.fill(s, c);
    plate.edge(s, p.light[0], p.light[1], Math.max(1, pen.s * 1.6), p.rim);
  }
  for (let k = 0; k < 6; k++) pen.stroke([[-4 - k * 6, 40], [-14 - k * 9, 76], [-4 - k * 11, 112 - k * 3]], [0.5, 1.6, 0], k % 2 ? p.sheen : p.bright, near);
  all = all.or(far).or(near);
  return all;
}
