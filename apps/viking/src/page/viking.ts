import { FIRE, LINE } from "./colours";
import { Pen, Shape, dither, hex, mix, rnd, tuft, wander, type Ink, type Pt } from "./ink";

// The viking (order 147): the man of the game, his iron helmet with the white wool pompom, his fair hair, his blue sweater with its white knit and his
// brown cape (`render/faces.ts`, the kit's `HIM_INK`), larger. No beard: his face waits for Lars's word on that, and this one follows it.

export const HIS = {
  iron: hex("#5d646e"),
  ironLit: hex("#9aa2ac"),
  ironDark: hex("#33383f"),
  wool: hex("#f4f2ec"),
  woolShade: hex("#b9bec9"),
  hair: hex("#b08a52"),
  hairDark: hex("#7a5a34"),
  skin: hex("#e8b48c"),
  skinLit: hex("#f6d2b0"),
  skinShade: hex("#b87f60"),
  tunic: hex("#3a5a9a"),
  tunicLit: hex("#5a80c8"),
  tunicShade: hex("#26396a"),
  cape: hex("#5a3d24"),
  capeDark: hex("#3a2616")
} as const;

/** The light he stands in: everything of his goes `much` of the way to `over`, and its edge toward the light is `rim`. */
export interface Lit {
  over: Ink;
  much: number;
  rim: Ink;
  light: readonly [number, number];
}

/** The wool ball on his helmet, its tufts out all round, pulled `blow` to the right by the wind. (0, 0) its middle. */
export function pompom(pen: Pen, r: number, l: Lit, blow = 0): Shape {
  const c = (i: Ink) => mix(i, l.over, l.much);
  const pts: Pt[] = [];
  const n = 26;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const out = k % 2 ? r * (1.12 + rnd(k, 81) * 0.14) : r * 0.94;
    const push = blow * Math.max(0, 0.5 + Math.cos(a) * Math.sign(blow || 1)) * 0.6;
    pts.push([Math.cos(a) * out + push, Math.sin(a) * out * 0.93, k % 2]);
  }
  const s = pen.shape(pts);
  pen.plate.fill(s, c(HIS.wool));
  for (let k = 0; k < 34; k++) {
    const a = rnd(k, 82) * Math.PI * 2;
    const d = Math.sqrt(rnd(k, 83)) * r * 0.85;
    const [x, y] = [Math.cos(a) * d + blow * 0.3, Math.sin(a) * d];
    pen.stroke([[x, y], [x + Math.cos(a) * r * 0.16, y + Math.sin(a) * r * 0.12], [x + Math.cos(a) * r * 0.3 + blow * 0.12, y + Math.sin(a) * r * 0.3]], [r * 0.09, r * 0.1, 0], y > -r * 0.15 || Math.abs(x) > r * 0.6 ? c(mix(HIS.woolShade, LINE, y > r * 0.35 ? 0.35 : 0.08)) : c(0xffffffff), s);
  }
  pen.plate.edge(s, l.light[0], l.light[1], Math.max(1, pen.s * r * 0.1), l.rim);
  return s;
}

/** His back, as we stand behind him: the helmet from behind, the hair under it, the cape over his shoulders. (0, 0) the helmet's rim at his nape; a unit is about a sixtieth of his shoulders. */
export function fromBehind(pen: Pen, l: Lit, blow = 0): Shape {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  const rim = (s: Shape, deep: number, f: Ink = l.rim, lx = l.light[0]) => plate.edge(s, lx, l.light[1], (x, y) => Math.max(1, pen.s * deep * (0.7 + rnd(x >> 2, y >> 2) * 0.6)), f);
  // The cape: a heavy fall of wool from his shoulders, lifted at its edge by the wind.
  const cape = pen.shape([[-13, 6], [-34, 14], [-52, 30], [-60, 62], [-66, 110], [-70, 170], [62 + blow * 1.4, 170], [60 + blow, 108], [54 + blow * 0.4, 58], [48, 30], [32, 14], [13, 6]]);
  plate.fill(cape, (x, y) => (dither(x, y, 0.4 + wander(x * 0.08, 3) * 0.5) ? c(HIS.capeDark) : c(HIS.cape)));
  for (const [x, w] of [[-44, 3.4], [-26, 2.4], [-8, 4], [12, 2.6], [28, 3.6], [44, 2.2]] as const) pen.stroke([[x * 0.55, 18], [x * 0.95, 60], [x * 1.12 + blow * (0.2 + x / 90), 170]], [0.5, w, w], c(mix(HIS.capeDark, LINE, 0.55)), cape);
  for (const x of [-36, 2, 38]) pen.stroke([[x * 0.6, 20], [x, 62], [x * 1.14 + blow * 0.4, 168]], [0, 1.4, 0.8], c(mix(HIS.cape, FIRE, 0.18)), cape);
  rim(cape, 2.6);
  // The collar's fur, and the hair over it.
  const fur = pen.shape(tuft([[-22, 14], [-8, 8], [8, 8], [23, 14]], 9, (_, k) => 5 + rnd(k, 5) * 3, 0.3).concat([[22, 21], [0, 17], [-21, 21]]));
  plate.fill(fur, c(mix(HIS.cape, HIS.hair, 0.4)));
  const hair = pen.shape([[-21, -7], [-23, 3], [-20, 11, 1], [-16, 6], [-12, 15, 1], [-7, 8], [-2, 17, 1], [4, 8], [9, 15, 1], [13, 7], [19, 12 , 1], [22 + blow * 0.2, 2], [21, -7]]);
  plate.fill(hair, c(HIS.hair));
  for (let k = 0; k < 11; k++) pen.stroke([[-18 + k * 3.6, -5], [-18.5 + k * 3.7, 3], [-18 + k * 3.7, 10]], [0.6, 1.3, 0], c(k % 2 ? HIS.hairDark : mix(HIS.hair, FIRE, 0.25)), hair);
  // The helmet: hammered iron, a ridge over it, the band with its rivets.
  const dome = pen.shape([[-25, -4, 1], [-26, -20], [-21, -36], [-10, -45], [0, -47], [10, -45], [21, -36], [26, -20], [25, -4, 1]]);
  plate.fill(dome, (x, y) => c(dither(x, y, 0.35 + wander(x * 0.11 + y * 0.07, 9) * 0.35) ? HIS.ironDark : HIS.iron));
  pen.stroke([[0, -47], [1, -26], [0, -5]], [3, 4.6, 5], c(mix(HIS.iron, HIS.ironDark, 0.6)), dome);
  pen.stroke([[-1.8, -46], [-1.2, -26], [-2, -5]], [0.8, 1, 0.8], c(HIS.ironLit), dome);
  rim(dome, 2.4);
  rim(dome, 1.6, mix(l.rim, l.over, 0.35), 0.9);
  const band = pen.shape([[-26.5, -9, 1], [0, -5], [26.5, -9, 1], [26, -1, 1], [0, 3], [-26, -1, 1]]);
  plate.fill(band, c(HIS.ironDark));
  plate.edge(band, 0, -1, Math.max(1, pen.s), c(HIS.ironLit));
  for (let x = -22; x <= 22; x += 7.3) plate.fill(pen.oval(x, -2.4 - (x * x) / 170 + 0.4, 1.3), c(HIS.ironLit));
  const ball = pompom(pen.from(1, -55), 12, l, blow);
  return cape.or(hair).or(dome).or(band).or(ball);
}

/** All of him, small, as he stands and walks: his back to us, or his side. (0, 0) is where his feet are; a unit is about a hundredth of him. */
export function whole(pen: Pen, l: Lit, o: { from: "behind" | "side"; step?: number; blow?: number; feather?: boolean }): Shape {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  const blow = o.blow ?? 0;
  const st = o.step ?? 0;
  let all = new Shape(0, 0, 0, 0);
  const put = (s: Shape, f: Ink, rim = 1.6) => {
    plate.fill(s, f);
    if (rim) plate.edge(s, l.light[0], l.light[1], Math.max(1, pen.s * rim), l.rim);
    all = all.or(s);
    return s;
  };
  const side = o.from === "side";
  // The legs in brown wool, wound below the knee, and his boots.
  for (const [k, x] of [[-1, -7], [1, 7]] as const) {
    const go = k * st;
    const hip: [number, number] = [side ? k * 2 : x, -34];
    const foot: [number, number] = [side ? go : x, k < 0 && st ? -5 : 0];
    put(pen.stroke([hip, [(hip[0] + foot[0]) / 2 + (side ? 3 : 0), -18], [foot[0], foot[1] - 5]], [12, 11, 9], 0), c(hex("#4a3a34")), 1.2);
    put(pen.shape([[foot[0] - 6, foot[1] - 9], [foot[0] + 5, foot[1] - 9], [foot[0] + (side ? 13 : 7), foot[1] - 2], [foot[0] + (side ? 13 : 7), foot[1], 1], [foot[0] - 7, foot[1], 1]]), c(hex("#3a2616")), 1);
  }
  if (side) {
    const tunic = put(pen.shape([[-13, -66], [0, -71], [12, -66], [16, -50], [16, -30], [-15, -30], [-17, -48]]), c(HIS.tunic));
    for (let x = -13; x < 16; x += 7) for (const [dx, dy] of [[0, 0], [2, 2], [-2, 2], [0, 4]] as const) plate.fill(pen.oval(x + dx, -60 + dy, 1), c(HIS.wool), tunic);
    plate.fill(pen.flat([[-18, -39], [18, -39], [18, -34.5], [-18, -34.5]]), c(hex("#3a2616")), tunic);
    plate.fill(pen.oval(13, -36.7, 2.4), c(hex("#c8902a")), tunic);
    put(pen.stroke([[0, -62], [5, -50], [13, -44]], [9, 8, 7], 0), c(HIS.tunicLit), 1.2);
    put(pen.oval(15, -43, 4), c(HIS.skin), 1);
  }
  const cape = put(pen.shape(side ? [[-12, -70], [2, -70], [-6, -46], [-14 + blow * 0.6, -14], [-34 + blow, -8], [-26 + blow * 0.5, -40]] : [[-14, -70], [0, -73], [14, -70], [23, -48], [25 + blow * 0.3, -10], [-25 + blow, -8], [-23, -48]]), c(HIS.cape));
  for (const x of side ? [-10, -17] : [-13, -4, 6, 15]) pen.stroke([[x * 0.6, -66], [x, -40], [x * 1.2 + blow * 0.7, -10]], [0.6, 2, 1.6], c(mix(HIS.capeDark, LINE, 0.4)), cape);
  if (o.feather) pen.stroke([[13, -38], [18, -52], [16, -68]], [4.6, 5.4, 0], mix(LINE, l.over, 0.2));
  // His head: the hair, the iron, the wool.
  if (side) {
    const f = put(pen.shape([[-10, -84], [8, -85], [12, -80], [15, -76, 1], [11, -74], [10, -69], [-2, -67], [-10, -73]]), c(HIS.skin), 1);
    plate.fill(pen.oval(7.6, -79, 1.3), LINE, f);
    pen.stroke([[6, -72], [10, -71.6]], 1, c(HIS.skinShade), f);
    put(pen.shape([[-12, -86], [-2, -86], [-3, -76], [-8, -66], [-14, -68]]), c(HIS.hair), 1);
  } else put(pen.shape([[-12, -86], [12, -86], [13, -72], [6, -67], [-6, -67], [-13, -72]]), c(HIS.hair), 1);
  const dome = put(pen.shape([[-15, -82, 1], [-14, -94], [-6, -102], [4, -102], [13, -95], [15, -82, 1]]), c(HIS.iron), 1.8);
  plate.fill(pen.flat([[-16, -86], [16, -86], [16, -81.5], [-16, -81.5]]), c(HIS.ironDark), dome.or(pen.flat([[-16, -86], [16, -86], [16, -81.5], [-16, -81.5]])));
  return all.or(pompom(pen.from(0, -108), 7.5, l, blow * 0.5));
}

/** His boot and the wool over it, as he takes a step in from the left; cut off above the knee. (0, 0) is under his heel. */
export function boot(pen: Pen, l: Lit): Shape {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  const leg = pen.shape([[-26, -40], [-34, -90], [-52, -150], [2, -168], [14, -110], [16, -44]]);
  plate.fill(leg, c(hex("#4a3a34")));
  for (let k = 0; k < 6; k++) pen.stroke([[-50 + k * 3.4, -138 + k * 17], [-18 + k, -132 + k * 17], [18, -146 + k * 17]], [1, 3, 1], c(hex("#241a18")), leg);
  const shoe = pen.shape([[-28, -46, 1], [18, -48, 1], [22, -30], [44, -20], [62, -10], [64, 0, 1], [-28, 0, 1], [-31, -20]]);
  plate.fill(shoe, c(hex("#3a2616")));
  pen.stroke([[-30, -5], [16, -5], [64, -4]], 5, c(hex("#1c120c")), shoe);
  for (let k = 0; k < 3; k++) pen.stroke([[-2 + k * 9, -42 + k * 7], [8 + k * 9, -36 + k * 6], [16 + k * 9, -36 + k * 7]], [1, 2, 1], c(hex("#8a6a48")), shoe);
  const all = leg.or(shoe);
  plate.edge(all, l.light[0], l.light[1], Math.max(1, pen.s * 1.8), l.rim);
  return all;
}

/** What his face does. He says little, so it is his eyes and his brows that answer. */
export interface Mien {
  /** How open his eyes are (1 as usual, 0 shut). */
  open: number;
  /** His brows: up, and which way they lean (over 0 the inner ends up, as one does who is sorry; under 0 down, as one does who will not have it). The near one alone, more. */
  brow: number;
  tilt: number;
  one?: number;
  look: readonly [number, number];
  /** His mouth: its corners up or down, how far open, how wide. */
  curve: number;
  gape: number;
  wide: number;
  /** His head, tipped forward or back. */
  nod?: number;
  /** His hands are over his ears (order 156, `raven/ears.ts`, which draws them where he talks). */
  ears?: boolean;
}

/** His head from the side of the front, looking right. (0, 0) between his eyes and his cheek; a unit is about an eightieth of it from the helmet's band to the chin. */
export function hisHead(pen0: Pen, m: Mien, l: Lit): Shape {
  const { plate } = pen0;
  const pen = pen0.from(-4, 34, 1, m.nod ?? 0).from(4, -34);
  const c = (i: Ink) => mix(i, l.over, l.much);
  const [lit, skin, shade, deep] = [c(HIS.skinLit), c(HIS.skin), c(HIS.skinShade), c(mix(HIS.skinShade, HIS.tunicShade, 0.45))];
  const ink = mix(LINE, l.over, 0.1);
  // The hair at the back of his neck, and the ear.
  const nape = pen.shape([[-30, -38], [-46, -26], [-48, 4], [-44, 24, 1], [-40, 16], [-36, 30, 1], [-31, 18], [-24, 26, 1], [-20, 0], [-16, -36]]);
  plate.fill(nape, c(HIS.hairDark));
  for (let k = 0; k < 8; k++) pen.stroke([[-44 + k * 3, -24], [-46 + k * 3.2, -2], [-42 + k * 2.4, 20 - (k % 3) * 4]], [0.8, 2.2, 0], c(k % 2 ? HIS.hair : mix(HIS.hair, HIS.hairDark, 0.5)), nape);
  const face = pen.shape([[-33, -34], [-34, -8], [-31, 14], [-25, 32], [-9, 46], [9, 51], [21, 47], [28, 35], [32, 18], [35, 4], [34, -8], [36, -20], [35, -42], [-33, -42]]);
  plate.fill(face, skin);
  // Three planes: the front of him in the light, the cheek, and the side of the jaw turned away.
  plate.fill(pen.shape([[-36, -44], [-19, -44], [-20, -12], [-15, 6], [-17, 22], [-4, 40], [6, 53], [-14, 48], [-30, 30], [-38, 4]]), shade, face);
  plate.fill(pen.shape([[-38, 6], [-27, 10], [-22, 28], [-8, 42], [8, 54], [-20, 50], [-36, 32]]), deep, face);
  plate.fill(pen.shape([[2, -44], [32, -44], [33, -25], [15, -22], [0, -26]]), lit, face);
  plate.fill(pen.shape([[-6, 8], [4, 5], [9, 12], [6, 22], [-3, 24], [-10, 16]]), lit, face);
  plate.fill(pen.shape([[10, 41], [18, 39], [22, 43], [17, 48], [10, 47]]), lit, face);
  const ear = pen.shape([[-31, -14], [-39, -14], [-42, -4], [-38, 9], [-31, 12], [-27, 2]]);
  plate.fill(ear, shade);
  pen.stroke([[-31, -10], [-37, -8], [-36, 2], [-32, 7]], [1, 2.4, 1], deep, ear);
  const lock = pen.shape([[-33, -44], [-19, -44], [-21, -20], [-27, 3, 1], [-28, -8], [-33, -2, 1]]);
  plate.fill(lock, c(HIS.hair));
  pen.stroke([[-27, -32], [-26, -18], [-27, -2]], [1, 2, 0], c(HIS.hairDark), lock);

  // The eyes: a white that is not white, his blue, a heavy lid with a line along it.
  const eye = (x: number, y: number, w: number, near: boolean) => {
    const o = Math.max(0, m.open);
    const up = 7.4 * o;
    const down = 3.6 * Math.min(1, 0.45 + o * 0.55);
    plate.fill(pen.shape([[x - w * 1.35, y - 2], [x, y - 10.5], [x + w * 1.3, y - 3], [x + w * 1.1, y + 6], [x, y + 8], [x - w * 1.1, y + 6]]), mix(shade, skin, near ? 0.45 : 0.25), face);
    if (o < 0.08) {
      pen.stroke([[x - w, y], [x, y + 3.4], [x + w, y + 0.4]], [1.4, 3, 1.2], ink);
      return;
    }
    const ball = pen.shape([[x - w, y + 1, 1], [x - w * 0.4, y - up * 0.86], [x + w * 0.35, y - up], [x + w, y - 0.4, 1], [x + w * 0.4, y + down], [x - w * 0.4, y + down]]);
    plate.fill(ball, c(hex("#e9ecee")));
    const [ix, iy] = [x + m.look[0] * w * 0.62, y - up * 0.34 + m.look[1] * 5.4 + 1];
    plate.fill(pen.oval(ix, iy, 5, 5.4), c(hex("#24456e")), ball);
    plate.fill(pen.oval(ix, iy + 0.6, 4, 4.3), c(hex("#4f8cc4")), ball);
    plate.fill(pen.oval(ix, iy, 2.2, 2.4), ink, ball);
    // The lid's own shadow over the ball, and the light in it.
    pen.stroke([[x - w, y], [x, y - up + 1.4], [x + w, y - 0.6]], [1.5, 2.6, 1.2], mix(ink, c(hex("#4f6a88")), 0.45), ball);
    plate.fill(pen.oval(ix + 1.9, iy - 2, 1.25), c(0xffffffff), ball);
    pen.stroke([[x - w - 1.2, y + 1.6], [x - w * 0.35, y - up * 0.94], [x + w * 0.4, y - up - 0.6], [x + w + 1, y]], [2, 3.4, 1.2], ink);
    pen.stroke([[x - w * 0.6, y + down + 0.4], [x, y + down + 1], [x + w * 0.7, y + down * 0.7]], [0, 1, 0], deep);
    // The fold over it: closer the wider he opens.
    pen.stroke([[x - w * 0.9, y - up - 1.4], [x, y - up - 4], [x + w * 0.9, y - up - 1.6]], [0, 1.3, 0], shade);
  };
  eye(-6, -4, 10, true);
  eye(22, -5, 7.4, false);
  // The brows.
  const brow = (x0: number, x1: number, inner: 0 | 1, lift: number) => {
    const y = -17.5 - Math.min(0.62, lift) * 6;
    const lean = m.tilt * 5.4;
    const [a, b] = inner ? [y + lean * 0.7, y - lean] : [y - lean, y + lean * 0.7];
    const pts: Pt[] = [[x0, a + 1.4], [x0 + (x1 - x0) * 0.55, (a + b) / 2 - 2.2 - Math.max(0, lift) * 1.4], [x1, b + 0.6]];
    const s = pen.stroke(pts, inner ? [2.4, 6, 5] : [5, 5.4, 2], c(mix(HIS.hairDark, LINE, 0.25)));
    pen.stroke(pts.map(([px, py]) => [px, py - 0.9] as Pt), [0.6, 2, 0.8], c(mix(HIS.hair, HIS.hairDark, 0.35)), s);
  };
  brow(-18, 4, 1, m.brow + (m.one ?? 0));
  brow(15, 32, 0, m.brow);
  // Between them, when they are drawn together.
  if (m.tilt < -0.3) for (const x of [8, 11.6]) pen.stroke([[x, -20], [x + 0.4, -15], [x - 0.2, -11]], [0, 1.6, 0], deep, face);
  if (m.tilt > 0.45) pen.stroke([[-4, -26], [6, -28], [17, -26]], [0, 1.5, 0], shade, face);
  // The nose: its far side against the cheek, the tip in the light.
  plate.fill(pen.shape([[8, -10], [11, 0], [7, 12], [8, 19], [15, 20], [14, 6], [13, -8]]), mix(shade, skin, 0.35), face);
  plate.fill(pen.shape([[13, -14], [17, -12], [22, 4], [26, 12], [22, 17], [15, 15], [14, 2]]), lit, face);
  pen.stroke([[18, -12], [21, 2], [28, 11], [26, 18], [18, 20]], [0.4, 2, 1.6], deep, face);
  pen.stroke([[8, 18], [11, 21], [16, 19.6]], [0.4, 2.4, 0.6], deep, face);

  // The mouth.
  const [mx, my] = [15, 32];
  const w = 11 * m.wide;
  const [left, right]: [Pt, Pt] = [[mx - w, my - m.curve * 3.4], [mx + w * 0.78, my - 0.6 - m.curve * 3]];
  if (m.gape > 0.05) {
    const g = m.gape * 13;
    const open = pen.shape([left, [mx - w * 0.3, my - 2.4 - g * 0.16], [mx + w * 0.3, my - 2.8 - g * 0.16], right, [mx + w * 0.4, my + g * 0.8], [mx - w * 0.3, my + g * 0.86]]);
    plate.fill(open, c(hex("#4a2028")));
    plate.fill(pen.shape([[mx - w * 0.5, my + g * 0.75], [mx, my + g * 0.42], [mx + w * 0.5, my + g * 0.7], [mx, my + g]]), c(hex("#9a4a4c")), open);
    pen.stroke([left, [mx - w * 0.3, my - 2.4 - g * 0.16], [mx + w * 0.3, my - 2.8 - g * 0.16], right], [1, 2.6, 1], ink);
    pen.stroke([[mx - w * 0.5, my + g * 0.96 + 1.4], [mx, my + g * 1.05 + 2], [mx + w * 0.5, my + g * 0.9 + 1.2]], [0.4, 2.4, 0.4], mix(shade, c(hex("#a8584e")), 0.5), face);
  } else {
    pen.stroke([left, [mx - w * 0.3, my + m.curve * 1.6], [mx + w * 0.35, my + m.curve * 1.4], right], [1.2, 2.6, 1], ink, face);
    pen.stroke([[mx - w * 0.5, my + 4.6 + m.curve], [mx, my + 6 + m.curve], [mx + w * 0.5, my + 4.4 + m.curve]], [0, 2.6, 0], mix(shade, c(hex("#a8584e")), 0.4), face);
  }
  // Its corner, where what he does not say goes.
  pen.stroke([[left[0] - 1.6, left[1] - 2.4], [left[0] - 2.4, left[1] + 0.6], [left[0] - 0.6, left[1] + 3]], [0, 1.6, 0], deep, face);
  pen.stroke([[7, 13], [1, 21], [0.6, 28]], [0, 1.2 + Math.abs(m.curve) * 0.6, 0], shade, face);
  pen.stroke([[9, 43], [15, 41.4], [20, 43]], [0, 1.2, 0], shade, face);
  plate.edge(face, l.light[0], l.light[1], Math.max(1, pen.s * 1.5), l.rim);

  // The iron: hammered, a ridge over it, its band low on his brow, and the wool on top.
  const cap = pen.from(0, -9);
  const dome = cap.shape([[-46, -26, 1], [-46, -48], [-35, -72], [-14, -86], [10, -86], [30, -73], [41, -50], [42, -28, 1]]);
  plate.fill(dome, (x, y) => c(dither(x, y, 0.32 + wander(x * 0.09 + y * 0.06, 9) * 0.35) ? mix(HIS.iron, HIS.ironDark, 0.45) : HIS.iron));
  plate.edge(dome, -l.light[0], -l.light[1] * 0.4, pen.s * 22, (x, y) => c(dither(x, y, 0.72) ? HIS.ironDark : mix(HIS.iron, HIS.ironDark, 0.5)));
  cap.stroke([[4, -87], [16, -62], [20, -30]], [5, 7, 8], c(mix(HIS.iron, HIS.ironDark, 0.5)), dome);
  cap.stroke([[7, -86], [19, -62], [23.4, -30]], [1, 1.8, 1.4], c(HIS.ironLit), dome);
  for (const [x, y, w2] of [[-20, -58, 13], [-30, -42, 9], [32, -50, 7]] as const) cap.stroke([[x - w2, y + 3], [x, y - 1], [x + w2, y + 3]], [0, 2, 0], c(mix(HIS.iron, HIS.ironLit, 0.35)), dome);
  plate.edge(dome, l.light[0], l.light[1], Math.max(1, pen.s * 2.4), l.rim);
  const band = cap.shape([[-48, -34, 1], [-10, -29], [20, -29.5], [44, -36, 1], [44, -25, 1], [20, -18.5], [-10, -18], [-48, -23, 1]]);
  plate.fill(band, c(HIS.ironDark));
  plate.edge(band, 0, -1, Math.max(1, pen.s * 1.3), c(HIS.ironLit));
  for (let x = -40; x <= 40; x += 11.4) plate.fill(cap.oval(x, -26 + (x < -10 ? (x + 10) * 0.07 : x > 20 ? -(x - 20) * 0.22 : 2), 2), c(HIS.ironLit));
  plate.fill(cap.shape([[-34, -22], [0, -17.5], [30, -20], [35, -17], [0, -13], [-33, -17]]).and(face), mix(shade, deep, 0.4), face);
  const ball = pompom(cap.from(-3, -101), 19, l, 0);
  return face.or(nape).or(ear).or(dome).or(band).or(ball);
}

/** His neck and shoulders, under his head: the sweater with its white knit, and the cape over the far one. `foot` is how far down they go. */
export function hisShoulders(pen: Pen, l: Lit, foot: number) {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  plate.fill(pen.shape([[-28, 14], [10, 34], [14, 66], [-34, 70]]), c(mix(HIS.skinShade, HIS.tunicShade, 0.5)));
  const wool = pen.shape([[-36, 58], [-10, 64], [16, 56], [44, 66], [66, 84], [74, foot], [-90, foot], [-80, 88], [-58, 68]]);
  plate.fill(wool, c(HIS.tunic));
  plate.edge(wool, -l.light[0], 0.3, pen.s * 20, c(HIS.tunicShade));
  // The knit: rows of white lozenges between rows of dots, bent over his chest.
  const at = (x: number, y: number): [number, number] => [x, y + (x * x) / 260 - 6];
  for (let row = 0; row < 5; row++) {
    const y = 84 + row * 17;
    for (let x = -84; x < 76; x += 13) {
      if (row % 2 === 0) {
        for (const [dx, dy] of [[0, -4.4], [4.4, 0], [0, 4.4], [-4.4, 0]] as const) plate.fill(pen.oval(...at(x + dx, y + dy), 1.9), c(HIS.wool), wool);
        plate.fill(pen.oval(...at(x, y), 1.3), c(HIS.wool), wool);
      } else for (const dx of [-3.2, 3.2]) plate.fill(pen.oval(...at(x + dx, y), 1.4), c(HIS.woolShade), wool);
    }
  }
  const neck = pen.shape([[-38, 54], [-12, 62], [18, 52], [21, 62], [-10, 74], [-42, 66]]);
  plate.fill(neck, c(HIS.tunicLit));
  for (let k = 0; k < 12; k++) pen.stroke([[-37 + k * 5, 56 + Math.sin(k / 3.6) * 5], [-38 + k * 5.2, 68 + Math.sin(k / 3.6) * 4]], 1.4, c(HIS.tunic), neck);
  plate.edge(wool, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  const cape = pen.shape([[-34, 58], [-58, 62], [-86, 80], [-100, foot], [-52, foot], [-56, 100], [-44, 74]]);
  plate.fill(cape, (x, y) => (dither(x, y, 0.45) ? c(HIS.capeDark) : c(HIS.cape)));
  pen.stroke([[-50, 66], [-72, 100], [-78, foot]], [1, 3.4, 3], c(mix(HIS.capeDark, LINE, 0.5)), cape);
  plate.edge(cape, 1, -0.3, Math.max(1, pen.s * 2.2), c(mix(HIS.cape, HIS.hair, 0.5)));
  plate.fill(pen.oval(-40, 70, 6), c(hex("#c8902a")));
  plate.fill(pen.oval(-40, 70, 3), c(hex("#7a5a1a")));
}

export const MIENS = {
  /** Something behind him, and he knows that voice. */
  startled: { open: 1.25, brow: 0.9, tilt: 0.15, look: [0.55, 0], curve: 0, gape: 0, wide: 0.72, nod: -0.05 },
  hm: { open: 1.02, brow: 0.25, tilt: 0.1, one: 0.85, look: [0.5, 0.05], curve: 0.05, gape: 0.34, wide: 0.5 },
  /** Did he say "again"? */
  blank: { open: 1.3, brow: 1.15, tilt: 0.35, look: [0.4, 0], curve: -0.35, gape: 0.16, wide: 0.62 },
  doubt: { open: 0.74, brow: 0.05, tilt: -0.3, one: 0.8, look: [0.55, 0.05], curve: -0.4, gape: 0, wide: 0.85 },
  aside: { open: 0.86, brow: 0.55, tilt: 0.1, one: 0.3, look: [-0.75, 0.1], curve: -0.15, gape: 0, wide: 1 },
  /** He is about to say something, and thinks better of it. */
  held: { open: 0.95, brow: 0.35, tilt: 0.55, look: [0.35, 0.3], curve: -0.2, gape: 0.13, wide: 0.7, nod: 0.03 },
  /** Then he understands who he is talking to. */
  sees: { open: 1, brow: 0.7, tilt: 1.05, look: [0.5, 0.1], curve: -0.35, gape: 0, wide: 0.78 },
  down: { open: 0.5, brow: 0.25, tilt: 0.95, look: [0.2, 0.9], curve: -0.55, gape: 0, wide: 0.82, nod: 0.12 },
  /** Loki. */
  set: { open: 0.7, brow: -0.35, tilt: -0.85, look: [0.5, 0], curve: -0.5, gape: 0, wide: 1.02, nod: 0.05 },
  coming: { open: 0.92, brow: 0.2, tilt: 0.3, look: [0.6, -0.1], curve: 0.55, gape: 0, wide: 0.95, nod: -0.02 }
} as const satisfies Record<string, Mien>;

/** Him from the side in the middle of a step, going right, large enough that one sees what he has in his belt. (0, 0) is under the foot he stands on. */
export function stride(pen: Pen, l: Lit): void {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  const put = (s: Shape, f: Ink, rim = 1.4) => {
    plate.fill(s, f);
    if (rim) plate.edge(s, l.light[0], l.light[1], Math.max(1, pen.s * rim), l.rim);
    return s;
  };
  const wool = c(hex("#4a3a34"));
  const leather = c(hex("#3a2616"));
  const shoe = (x: number, y: number, a: number) => {
    const b = pen.from(x, y, 1, a);
    put(b.shape([[-6, -10, 1], [5, -10, 1], [6, -5], [14, -3], [15, 0, 1], [-7, 0, 1]]), leather, 1);
  };
  // The far leg behind him, its heel up; the near one before him, not down yet.
  put(pen.shape([[-6, -38], [6, -38], [2, -22], [-10, -12], [-15, -6], [-21, -9], [-13, -22]]), mix(wool, LINE, 0.25), 0);
  shoe(-15, 0, 0.5);
  put(pen.shape([[-7, -40], [8, -40], [15, -26], [17, -13], [9, -12], [3, -22], [-5, -28]]), wool, 1.2);
  shoe(14, -5, -0.32);
  const tunic = put(pen.shape([[-12, -68], [0, -73], [12, -69], [16, -52], [15, -33], [-13, -33], [-15, -50]]), c(HIS.tunic));
  for (let x = -14; x < 17; x += 7) for (const [dx, dy] of [[0, -1.9], [1.9, 0], [0, 1.9], [-1.9, 0]] as const) plate.fill(pen.oval(x + dx, -60 + dy, 0.8), c(HIS.wool), tunic);
  for (let x = -15; x < 17; x += 3.6) plate.fill(pen.oval(x, -54.6, 0.7), c(HIS.woolShade), tunic);
  // The cape, hanging from his shoulders, hardly lifted.
  const cape = put(pen.shape([[-8, -72], [3, -71], [-3, -52], [-8, -30], [-13, -13], [-29, -11], [-25, -36], [-19, -60]]), c(HIS.cape));
  for (const x of [-10, -15]) pen.stroke([[x * 0.5, -68], [x * 0.95, -44], [x * 1.45, -13]], [0.6, 1.8, 1.4], c(mix(HIS.capeDark, LINE, 0.4)), cape);
  // The belt, and in it the feather (order 154): its quill bare over the leather, and the vane up and out behind him, clear of the cape, with the night behind
  // it. (Flat along his back from belt to shoulder, as it was, half of those who were asked took it for a wing under the cape.)
  put(pen.flat([[-13.4, -41], [16.4, -41], [16.2, -36], [-13.6, -36]]), leather, 0);
  plate.fill(pen.flat([[10, -42], [15, -42], [15, -35], [10, -35]]), c(hex("#c8902a")));
  const f = pen.from(-2, -34.5, 1, -0.72);
  // Bent, broad and round at its tip, and come apart in two places: straight and pointed, a newcomer saw a sword.
  const mid = (t: number): [number, number] => [-15 * t * t, -50 * t];
  const broad = (t: number, side: 1 | -1) => (side < 0 ? 7.4 : 5.6) * Math.sin(Math.PI * Math.min(1, ((t - 0.24) / 0.79) ** 0.75)) ** 0.7;
  const gaps = { "-1": 0.52, "1": 0.7 } as const;
  const side = (k: 1 | -1) =>
    Array.from({ length: 13 }, (_, i) => 0.25 + (i / 12) * 0.76).flatMap((t): [number, number, number?][] => {
      const [x, y] = mid(t);
      const gap = Math.abs(t - gaps[k]) < 0.033;
      return [[x + k * broad(t, k) * (gap ? 0.25 : 1), y - (gap ? 0 : 3.4), gap ? 1 : 0]];
    });
  const vane = f.shape([...side(1), ...side(-1).reverse()]);
  plate.fill(vane, mix(LINE, l.over, 0.1));
  for (let k = 0; k < 9; k++) {
    const [x, y] = mid(0.3 + k * 0.075);
    f.stroke([[x, y], [x + 3, y - 3.6], [x + 6, y - 5.6]], 0.7, mix(hex("#5a6492"), l.over, 0.2), vane);
    if (k % 2) f.stroke([[x, y], [x - 3.6, y - 3], [x - 7, y - 4.6]], 0.7, mix(hex("#4a527c"), l.over, 0.2), vane);
  }
  plate.edge(vane, 0.5, -1, Math.max(1, pen.s * 1.1), mix(hex("#8f97c4"), l.rim, 0.25));
  f.stroke([[0.6, 2], mid(0.15), mid(0.35), mid(0.6), mid(0.92)], [1.7, 1.1, 0.4], mix(hex("#e6e0ee"), l.over, 0.25));
  // The arm swinging forward, and his hand.
  put(pen.stroke([[4, -66], [10, -54], [18, -47]], [8.6, 8, 6.4], 0), c(HIS.tunicLit), 1.2);
  put(pen.oval(20, -46, 3.8), c(HIS.skin), 1);
  // His head, still turned to where he was going.
  const face = put(pen.shape([[-9, -90], [9, -91], [12, -85], [15.4, -80, 1], [11.6, -78.4], [11, -73], [5, -70], [-4, -71], [-9, -78]]), c(HIS.skin), 1);
  plate.fill(pen.shape([[-10, -80], [-2, -76], [4, -69], [-6, -69]]), c(HIS.skinShade), face);
  plate.fill(pen.oval(7.4, -84, 1.2, 1.5), LINE, face);
  pen.stroke([[5, -87.4], [9.6, -87.2]], 1, c(HIS.hairDark), face);
  pen.stroke([[6.6, -75.4], [10.6, -75.4]], 0.9, c(mix(HIS.skinShade, LINE, 0.4)), face);
  put(pen.shape([[-12, -91], [-2, -91], [-3, -81], [-7, -70, 1], [-9, -73], [-13, -70, 1], [-14, -80]]), c(HIS.hair), 1);
  const dome = put(pen.shape([[-15, -88, 1], [-14, -100], [-6, -108], [4, -108], [13, -101], [15, -88, 1]]), c(HIS.iron), 1.8);
  plate.edge(dome, -l.light[0], 0.4, pen.s * 7, c(HIS.ironDark));
  const band = pen.flat([[-16, -92], [16, -92], [16, -87.4], [-16, -87.4]]);
  plate.fill(band, c(HIS.ironDark));
  for (let x = -13; x < 15; x += 5.2) plate.fill(pen.oval(x, -89.7, 0.8), c(HIS.ironLit));
  pompom(pen.from(-1, -114), 7.4, l, -2);
}

/** The middle of him, near: the sweater's edge, the belt and its buckle, the cape behind, his hand that does not know where to be. `feathers` draws what is stuck in the belt, under it. (0, 0) is in the middle of the belt; `top` is how far up he goes, which is to be out of the picture: he has no shoulders here. */
export function hisBelt(pen: Pen, l: Lit, feathers: (pen: Pen) => void, top = -240) {
  const { plate } = pen;
  const c = (i: Ink) => mix(i, l.over, l.much);
  const cape = pen.shape([[-60, top], [-96, -120], [-112, 0], [-128, 240], [160, 240], [150, 0], [140, top]]);
  plate.fill(cape, (x, y) => (dither(x, y, 0.5) ? c(mix(HIS.capeDark, LINE, 0.3)) : c(HIS.capeDark)));
  for (const x of [-92, 128]) pen.stroke([[x * 0.8, -230], [x, -20], [x * 1.12, 230]], [2, 6, 6], c(mix(HIS.capeDark, LINE, 0.65)), cape);
  const legs = pen.shape([[-82, 10], [92, 10], [104, 240], [18, 240], [8, 120], [-4, 240], [-94, 240]]);
  plate.fill(legs, c(hex("#4a3a34")));
  for (let k = 0; k < 22; k++) pen.stroke([[-92 + k * 9.4, 24], [-96 + k * 9.7, 130], [-99 + k * 10, 240]], 1.6, c(hex("#3a2c28")), legs);
  const wool = pen.shape([[-72, top], [-80, -90], [-86, 6], [-80, 34], [0, 42], [84, 34], [96, 4], [92, -90], [86, top]]);
  plate.fill(wool, c(HIS.tunic));
  // Its knit, stitch by stitch: rows of lozenges, dots between, the ribbing at its hem.
  const at = (x: number, y: number): [number, number] => [x, y + (x * x) / 900];
  for (let y = -60; y > top + 8; y -= 52) {
    for (let x = -84; x < 100; x += 28) for (const [dx, dy] of [[0, -14], [7, -7], [14, 0], [7, 7], [0, 14], [-7, 7], [-14, 0], [-7, -7], [0, 0]] as const) plate.fill(pen.oval(...at(x + dx, y + dy), 3.3, 3), c(HIS.wool), wool);
    for (let x = -88; x < 100; x += 9.4) plate.fill(pen.oval(...at(x, y + 26), 2.3), c(HIS.woolShade), wool);
  }
  for (let x = -90; x < 100; x += 6.2) pen.stroke([at(x, 14), at(x, 40)], 1.8, c(HIS.tunicShade), wool);
  plate.edge(wool, -l.light[0], 0.2, pen.s * 30, (x, y) => (dither(x, y, 0.55) ? c(HIS.tunicShade) : 0));
  feathers(pen);
  // The belt goes over it.
  const belt = pen.shape([[-88, -14], [0, -6], [97, -14], [98, 12], [0, 20], [-89, 12]]);
  plate.fill(pen.shape([[-88, -10], [0, -2], [97, -10], [98, 18], [0, 26], [-89, 18]]), c(HIS.tunicShade), wool);
  plate.fill(belt, c(hex("#4a2f1a")));
  plate.edge(belt, 0, -1, Math.max(1, pen.s * 2), c(hex("#8a5c34")));
  plate.edge(belt, 0, 1, Math.max(1, pen.s * 3), c(hex("#2a190e")));
  for (let x = -80; x < 30; x += 8) pen.stroke([at(x, -5.6), at(x + 4, -5.4)], 1.3, c(hex("#8a5c34")), belt);
  const buckle = pen.shape([[34, -17, 1], [66, -19, 1], [67, 21, 1], [35, 23, 1]]);
  plate.fill(buckle.not(pen.shape([[41, -10, 1], [59, -11, 1], [60, 13, 1], [42, 15, 1]])), c(hex("#c8902a")));
  pen.stroke([[36, 3], [50, 2], [64, 1]], 4, c(hex("#ffd36b")));
  plate.edge(buckle, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  // His arm hangs there, the fingers a little out: he has stopped with it in the air.
  const arm = pen.shape([[72, top], [82, -120], [92, -34], [122, -36], [136, -130], [138, top]]);
  plate.fill(arm, c(HIS.tunicLit));
  plate.edge(arm, -l.light[0], 0.4, pen.s * 16, c(HIS.tunic));
  plate.edge(arm, l.light[0], l.light[1], Math.max(1, pen.s * 2), l.rim);
  const cuff = pen.shape([[88, -44], [124, -46], [122, -24], [92, -22]]);
  plate.fill(cuff, c(HIS.wool));
  for (let x = 92; x < 124; x += 5) pen.stroke([[x, -45], [x + 0.4, -23]], 1.4, c(HIS.woolShade), cuff);
  const skin = c(HIS.skin);
  const ink = c(mix(HIS.skinShade, LINE, 0.4));
  for (const [x, y, ex, ey, w] of [[118, 6, 124, 48, 11], [109, 8, 110, 54, 11.6], [100, 8, 96, 50, 11.4], [95, 2, 82, 28, 11]] as const) {
    const path: Pt[] = [[x, y - 6], [(x + ex) / 2 + 2, (y + ey) / 2], [ex, ey]];
    pen.stroke(path, [w + 3, w + 3, w], ink);
    const f = pen.stroke(path, [w, w, w - 3], skin);
    plate.edge(f, l.light[0], l.light[1], Math.max(1, pen.s * 1.4), l.rim);
  }
  const palm = pen.shape([[92, -26], [122, -26], [126, -4], [123, 14], [106, 18], [93, 12], [88, -6]]);
  plate.fill(palm, skin);
  plate.edge(palm, -l.light[0], 0.6, pen.s * 7, c(HIS.skinShade));
  plate.edge(palm, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
}
