import { BILL, BILL_LIT, BLACK, BRIGHT, DEEP, DIM, PALE_EYE, SHEEN, type Plumage } from "../page/colours";
import { Pen, Plate, Shape, hex, mix, rnd, wander, type Fill, type Ink } from "../page/ink";
import { HIS, type Lit } from "../page/viking";

// Two faces by a small fire, at night (order 152, ADR 0141). The pages' drawings are lit from above, by the sky, and that light is painted into them. Here
// it is taken out again: a `Sitter` is a plate that keeps only what a thing is made of, and beside it goes, for every pixel, how far it stands out toward us
// (the relief). Then the fire is put where it is, low down between the two of them, and what faces it is lit, in a few clean steps, and the rest is the forest's.
// So the light lies on the under side of a brow, a nose, a bill; it goes with a head that turns; and it can move, as a fire does, without the face being drawn again.

/** What the fire does to a colour, from none of it to right before it: red, green and blue, each times this. */
const STEPS: readonly (readonly [number, number, number])[] = [
  [0.2, 0.22, 0.4],
  [0.36, 0.28, 0.36],
  [0.66, 0.41, 0.31],
  [1, 0.65, 0.38],
  [1.22, 0.92, 0.56]
];
const LAST = STEPS.length - 1;
const byte = (n: number) => (n > 255 ? 255 : n | 0);
const lit = (c: Ink, k: number): Ink => {
  const [r, g, b] = STEPS[k];
  return (0xff000000 | (byte(((c >>> 16) & 255) * b) << 16) | (byte(((c >>> 8) & 255) * g) << 8) | byte((c & 255) * r)) >>> 0;
};
/** What is black takes none of it but on its edges and where it shines: what each such colour is in each step. */
const OWN = new Map<Ink, readonly Ink[]>([
  [DEEP, ["#08070d", "#0b080d", "#120b0d", "#1c0f0c", "#2a150d"]],
  [BLACK, ["#0f0e17", "#171119", "#24151a", "#3a1f1a", "#5a2f1c"]],
  [DIM, ["#171a2b", "#221c2b", "#3e2526", "#6e3a22", "#a55a28"]],
  [SHEEN, ["#232a47", "#33293f", "#65382c", "#b0602a", "#e8913c"]],
  [BRIGHT, ["#36406a", "#4a3d56", "#8c5134", "#d9812f", "#ffc060"]],
  [BILL, ["#181b2c", "#251e2a", "#43292a", "#6f452c", "#ac6a34"]],
  [mix(BILL, DEEP, 0.45), ["#11131f", "#1d1721", "#382321", "#613b27", "#955a2c"]],
  [BILL_LIT, ["#3d466a", "#4f4350", "#7c5239", "#c07d40", "#f3b866"]],
  // Iron, and the blue of his sweater, which stays blue as long as it can.
  [HIS.iron, ["#1a2037", "#2a293b", "#473a3d", "#7d5e49", "#c4965f"]],
  [mix(HIS.iron, HIS.ironDark, 0.45), ["#171c32", "#262536", "#41353a", "#735544", "#b98c58"]],
  [HIS.ironDark, ["#10142a", "#1b1a2a", "#30262c", "#573c30", "#93683f"]],
  [HIS.ironLit, ["#2a3458", "#454252", "#7c5f4e", "#c08a54", "#ffd28c"]],
  [HIS.tunicLit, ["#1d2a55", "#2a3768", "#424b77", "#636684", "#8f8894"]],
  [HIS.tunic, ["#141d40", "#1f2850", "#32395f", "#4d4f6b", "#746b75"]],
  [HIS.tunicShade, ["#0f1632", "#171e3e", "#262a49", "#3a3a52", "#564f5b"]]
].map(([c, r]) => [c as Ink, (r as string[]).map(hex)]));
/** His eye is what one sees of him in the dark: it has the fire in it. */
const EYES = new Map<Ink, readonly Ink[]>([
  [PALE_EYE, ["#7d7a86", "#a8988c", "#d9b78a", "#f6d79c", "#ffeec0"]],
  [mix(PALE_EYE, DEEP, 0.42), ["#4a4754", "#5e4f50", "#7d5f4a", "#9a7448", "#b98a50"]],
  [hex("#e9ecee"), ["#7f8596", "#a29a9e", "#cdb096", "#efcf9e", "#ffe6b8"]],
  [0xffffffff, ["#ffedc0", "#ffedc0", "#fff1cc", "#fff6dc", "#ffffff"]]
].map(([c, r]) => [c as Ink, (r as string[]).map(hex)]));

/** What each colour is a part of. A line in a colour that is not here belongs to what it is drawn on. */
const enum Of { none, skin, neck, hair, iron, wool, cloth, cape, feather, bill, eye, mouth }
const PART = new Map<Ink, Of>([
  [HIS.skin, Of.skin], [mix(HIS.skinShade, HIS.tunicShade, 0.5), Of.neck], [HIS.hair, Of.hair], [HIS.hairDark, Of.hair], [HIS.iron, Of.iron], [HIS.ironDark, Of.iron], [HIS.ironLit, Of.iron],
  [HIS.wool, Of.wool], [HIS.tunic, Of.cloth], [HIS.tunicLit, Of.cloth], [HIS.tunicShade, Of.cloth], [HIS.cape, Of.cape], [HIS.capeDark, Of.cape],
  [BLACK, Of.feather], [BILL, Of.bill], [mix(BILL, DEEP, 0.45), Of.bill], [mix(BILL, DEEP, 0.25), Of.bill], [hex("#e9ecee"), Of.eye], [hex("#d9d4c8"), Of.eye], [hex("#4a2028"), Of.mouth], [hex("#5a2a38"), Of.mouth]
]);
/** The skin's planes in the drawing are the sky's light on it: here they are skin. */
const SKIN = new Set<Ink>([HIS.skinLit, HIS.skinShade, mix(HIS.skinShade, HIS.tunicShade, 0.45), mix(HIS.skinShade, HIS.skin, 0.35), mix(HIS.skinShade, HIS.skin, 0.45), mix(HIS.skinShade, HIS.skin, 0.25)]);

/** A plate that keeps what things are made of, and no light. */
export class Sitter extends Plate {
  readonly part: Uint8Array;
  constructor(w: number, h: number) {
    super(w, h);
    this.part = new Uint8Array(w * h);
  }
  override fill(s: Shape, f: Fill, clip?: Shape | null) {
    const { part, w } = this;
    const plane = typeof f === "number" && SKIN.has(f) && s.size > 3.6 * Math.max(s.w, s.h);
    const c = plane ? HIS.skin : f;
    super.fill(s, (x, y) => {
      const i = typeof c === "number" ? c : c(x, y);
      const p = PART.get(i);
      if (p !== undefined) part[y * w + x] = p;
      return i;
    }, clip);
  }
  /** The light along an edge is the fire's to give. */
  override edge() {
    return new Shape(0, 0, 0, 0);
  }
}
/** No light of the sky's on them. */
export const UNLIT: Lit = { over: 0, much: 0, rim: 0, light: [0, -1] };
export const unlit = (p: Plumage): Plumage => ({ ...p, rim: 0 });

// --- How they stand out toward us ------------------------------------------------------------------------------------------------------------

const bump = (x: number, y: number, cx: number, cy: number, rx: number, ry: number) => {
  const d = ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2;
  return d < 6 ? Math.exp(-d * 1.4) : 0;
};
const ball = (x: number, y: number, cx: number, cy: number, rx: number, ry: number, z: number) => {
  const d = 1 - ((x - cx) / rx) ** 2 - ((y - cy) / ry) ** 2;
  return d > 0 ? z * Math.sqrt(d) : 0;
};
/** How far (x, y) is from the line a to b, and how far along it. */
const from = (x: number, y: number, ax: number, ay: number, bx: number, by: number): [number, number] => {
  const [dx, dy] = [bx - ax, by - ay];
  const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy)));
  return [Math.hypot(x - ax - dx * t, y - ay - dy * t), t];
};
/** The viking's, in the units of `hisHead`: (0, 0) between his eyes and his cheek. */
function his(x: number, y: number, part: Of, jaw: number): number {
  switch (part) {
    case Of.skin: {
      let z = ball(x, y, 3, 0, 41, 56, 40);
      z += 5 * bump(x, y, -5, -16, 15, 5) + 4 * bump(x, y, 24, -17, 10, 5);
      z -= 5 * bump(x, y, -6, -5, 12, 7) + 5 * bump(x, y, 22, -6, 9, 7);
      const [d, t] = from(x, y, 13, -12, 18.5, 10);
      z += (3 + 7 * t) * Math.exp(-((d / (4 + 2.5 * t)) ** 2)) + 9 * bump(x, y, 19.5, 11, 9, 8);
      z += 5 * bump(x, y, -11, 10, 14, 9) + 3 * bump(x, y, 31, 9, 6, 8);
      z += 5 * bump(x, y, 15, 32 + jaw * 0.5, 14, 9) + 6 * bump(x, y, 14, 45 + jaw, 10, 6);
      z += 1.6 * bump(x, y, 15, 38 + jaw, 8, 2.4);
      return z;
    }
    case Of.eye:
      return ball(x, y, 3, 0, 41, 56, 40) - 1 + (x < 9 ? ball(x, y, -6, -4, 12, 11, 5) : ball(x, y, 22, -5, 9, 10, 5));
    case Of.mouth:
      return ball(x, y, 3, 0, 41, 56, 40) - 4;
    case Of.neck:
      return ball(x, 0, -8, 0, 30, 1, 24) - 6;
    case Of.hair:
      return ball(x, y, -8, -6, 42, 44, 30);
    case Of.iron:
      return ball(x, y + 9, -2, -26, 47, 64, 46) + (y > -45 + ((x - 4) / 24) ** 2 * -1.4 ? 4 : 0);
    case Of.wool:
      return y < -60 ? ball(x, y, -3, -110, 21, 20, 30) : 0;
    case Of.cloth:
      return ball(x, y, 6, 76, 100, 60, 34) - 26;
    case Of.cape:
      return ball(x, y, -70, 88, 40, 70, 30) - 24;
  }
  return 0;
}
/** The raven's, in the units of `head`: (0, 0) is his eye. */
function ravens(x: number, y: number, part: Of, gape: number): number {
  if (part === Of.bill) {
    const upper = y < 10 + (x - 10) * 0.02;
    if (upper) {
      const t = Math.max(0, Math.min(1, (x - 10) / 53));
      const mid = -2 + 12 * t * t;
      const wide = 12.5 - 8 * t * t;
      return 9 + 15 * (1 - 0.55 * t) * Math.sqrt(Math.max(0, 1 - ((y - mid) / wide) ** 2));
    }
    const [c, s] = [Math.cos(-gape), Math.sin(-gape)];
    const [u, v] = [10 + (x - 10) * c - (y - 10) * s, 10 + (x - 10) * s + (y - 10) * c];
    const t = Math.max(0, Math.min(1, (u - 10) / 45));
    return 7 + 10 * (1 - 0.5 * t) * Math.sqrt(Math.max(0, 1 - ((v - 12) / (10 - 6 * t)) ** 2));
  }
  if (part === Of.mouth) return 4;
  let z = Math.max(ball(x, y, -18, 6, 42, 34, 32), y > 0 ? 8 + ball(x, 0, -26, 0, 62, 1, 30) : 0);
  const [d] = from(x, y, 14, -5, -15, -7);
  z += 6 * Math.exp(-((d / 4) ** 2)) - 5 * bump(x, y, 0, 1, 10, 7) + 5 * bump(x, y, -8, 15, 14, 7);
  if (part === Of.eye) z += ball(x, y, 0, 0, 8, 8, 6);
  return z;
}

export interface Look {
  /** What the head was drawn with. */
  pen: Pen;
  who: "raven" | "viking";
  /** How far his mouth or his bill is open. */
  gape: number;
  /** The fire, in pixels: across, down, and how far in front of them. */
  fire: readonly [number, number, number];
}

/** Lights what the sitter is made of. `burns`: how the fire burns just now, 0 as it mostly does. */
export function byFire(p: Sitter, o: Look): (burns: number) => Uint32Array {
  const { w, h, px, part } = p;
  const n = w * h;
  const z = new Float32Array(n);
  const f = o.who === "raven" ? ravens : his;
  // Where a pixel is in the head's own units: the pen, the other way round.
  const [ox, oy] = o.pen.at(0, 0);
  const [[ax, ay], [bx, by]] = [o.pen.at(1, 0), o.pen.at(0, 1)].map(([x, y]) => [x - ox, y - oy]);
  const det = ax * by - ay * bx;
  const { s } = o.pen;
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    if (!part[i]) continue;
    const [dx, dy] = [x + 0.5 - ox, y + 0.5 - oy];
    z[i] = f((dx * by - dy * bx) / det, (dy * ax - dx * ay) / det, part[i], o.gape * (o.who === "raven" ? 1 : 10)) * s;
    // Every feather lies a little over the next, and every stitch.
    const c = px[i];
    if (c === SHEEN || c === BRIGHT) z[i] += 1.5;
    else if (c === DIM) z[i] += 0.8;
  }
  const soft = new Float32Array(n);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    if (!part[i]) continue;
    let [a, k] = [z[i] * 2, 2];
    for (const j of [x ? i - 1 : i, x < w - 1 ? i + 1 : i, y ? i - w : i, y < h - 1 ? i + w : i]) if (part[j]) (a += z[j]), k++;
    soft[i] = a / k;
  }
  const at = (x: number, y: number, or: number) => (x >= 0 && y >= 0 && x < w && y < h && part[y * w + x] ? soft[y * w + x] : or);
  // How each pixel faces, once; the light is asked again for each way the fire burns.
  const [nx, ny] = [new Float32Array(n), new Float32Array(n)];
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (part[i]) {
    const c = soft[i];
    // Past his own edge he turns away from us.
    nx[i] = Math.max(-2.4, Math.min(2.4, (at(x - 1, y, c - 2) - at(x + 1, y, c - 2)) / 2));
    ny[i] = Math.max(-2.4, Math.min(2.4, (at(x, y - 1, c - 2) - at(x, y + 1, c - 2)) / 2));
  }
  return (burns) => {
    const out = new Uint32Array(n);
    const [fx, fy, fz] = [o.fire[0] + burns * 3, o.fire[1] - burns * 4, o.fire[2]];
    const far = h * 0.95;
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      if (!part[i]) continue;
      const [lx, ly, lz] = [fx - x, fy - y, fz - soft[i]];
      const l = Math.hypot(lx, ly, lz);
      const face = (nx[i] * lx + ny[i] * ly + lz) / (l * Math.sqrt(1 + nx[i] * nx[i] + ny[i] * ny[i]));
      let shade = 1;
      if (face > 0) {
        // Something of his own stands between.
        const run = Math.hypot(lx, ly);
        const [sx, sy, sz] = [lx / run, ly / run, lz / run];
        for (let k = 3; k < 34; k += 2) {
          const j = Math.round(y + sy * k) * w + Math.round(x + sx * k);
          if (j < 0 || j >= n || !part[j]) break;
          if (soft[j] > soft[i] + sz * k + 2.5) {
            shade = 0.25;
            break;
          }
        }
      }
      const of = part[i] as Of;
      // Iron and a bill shine where they are turned right at it.
      const shine = of === Of.iron || of === Of.bill ? 0.9 * Math.max(0, face) ** 9 : 0;
      const much = ((Math.max(0, face) + shine) * shade * (1.55 + burns * 0.2)) / (0.35 + (l / far) ** 2);
      let k = much < 0.16 ? 0 : much < 0.42 ? 1 : much < 0.8 ? 2 : much < 1.62 ? 3 : 4;
      const c = px[i];
      if (of === Of.eye || of === Of.mouth) k = Math.max(1, Math.min(3, k));
      out[i] = (of === Of.eye ? EYES.get(c)?.[k] : undefined) ?? OWN.get(c)?.[k] ?? lit(c, Math.min(LAST, k));
    }
    return out;
  };
}

// --- What is behind them ------------------------------------------------------------------------------------------------------------------------

const HAZE = ["#0d1226", "#131428", "#1a172a", "#26192a", "#351f29"].map(hex);
const TRUNK = ["#090b17", "#0c0c18", "#130e18", "#1f1217", "#331a17"].map(hex);
const BARK = ["#0f1426", "#171525", "#2c1c21", "#4f2b1f", "#84491f"].map(hex);
const NIGHT = ["#223058", "#1b274a", "#151e3c"].map(hex);
/** The forest behind a face, by the light of the same fire: trunks, lit on the side that is toward it and gone in the dark higher up. `side`: the raven's (-1) or the viking's. */
export function wood(w: number, h: number, side: -1 | 1, fire: readonly [number, number, number]): (burns: number) => Uint32Array {
  // Where the trunks stand, from the fire outward: the middle, and half as wide.
  const toward = side < 0 ? 1 : -1;
  const trunks = (side < 0 ? [[0.95, 0.05], [0.7, 0.085], [0.44, 0.03], [0.2, 0.075]] : [[0.02, 0.07], [0.9, 0.085], [0.76, 0.03]]).map(([m, r]) => [m * w, r * w] as const);
  const which = new Uint8Array(w * h);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
    trunks.forEach(([m, r], k) => {
      const lean = (rnd(k, 71) - 0.5) * 0.06 * (h - y);
      const wide = r * (1 + 0.35 * (y / h) ** 3) + wander(y * 0.07, k + 3) * 1.2;
      const d = x - m - lean;
      if (Math.abs(d) > wide) return;
      const rim = wide - d * toward;
      which[i] = rim < 1.6 + 1.4 * rnd(y >> 1, k) ? 2 : rnd((x + k * 9) >> 1, (y + (x >> 1) * 5) >> 3) > 0.8 ? 3 : 1;
    });
    // The boughs over them, hanging: nothing of the fire gets up there.
    const hang = h * (0.1 + 0.075 * Math.abs(((x + side * 20) % 34) / 17 - 1) + 0.03 * wander(x * 0.5, 4));
    if (y < hang) which[i] = 4;
  }
  return (burns) => {
    const out = new Uint32Array(w * h);
    for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
      const d = Math.hypot((x - fire[0]) * 0.92, y - fire[1]) / h + wander(x * 0.05 + y * 0.03, 12) * 0.035 - burns * 0.028;
      const k = d < 0.42 ? 4 : d < 0.62 ? 3 : d < 0.84 ? 2 : d < 1.06 ? 1 : 0;
      const t = which[i];
      const sky = y < h * 0.46 && !t && wander(x * 0.045, 21) * 0.2 + 0.32 > y / h;
      out[i] = t === 4 ? TRUNK[0] : t === 1 ? TRUNK[k] : t === 2 ? BARK[k] : t === 3 ? (k > 1 ? BARK[k - 1] : TRUNK[k]) : sky && k < 2 ? NIGHT[Math.min(2, Math.floor((y / h) * 7))] : HAZE[k];
    }
    return out;
  };
}
