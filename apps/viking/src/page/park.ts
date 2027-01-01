import { DUSK, LAMP, LINE, NIGHT, VIOLET, neon, plumage, type Plumage } from "./colours";
import { Pen, Shape, dither, hex, mix, rnd, type Ink, type Plate, type Pt } from "./ink";
import { below, box, chair, lampPost, sky } from "./place";
import { BROTHERS, bird, head, type Face, type Who } from "./ravens";
import { HIS, fromBehind, hisHead, hisShoulders, type Lit, type Mien } from "./viking";
import type { Beside, Room as Box, Wide } from "./where";

// The last page (order 157, ADR 0156): the front row in Middelalderparken when the show is over. We stand on Loki's stage and look out, where he looked: the
// curtain hangs, the lamps in the truss are out, and in front of us are the two chairs from Ekeberg, and behind them the water and the hill they came from.
// Nothing blows. What is done here is put together in `homeward.ts`; this is how each of it looks.

/** The one lamp there is, by the path, behind them. */
export const BY_LAMP = plumage(mix(LAMP, DUSK, 0.18), [0.5, -1], NIGHT, 0.08);
const HIM: Lit = { over: NIGHT, much: 0.6, rim: mix(LAMP, DUSK, 0.25), light: [0.45, -1] };

/** A curtain of Loki's that hangs straight down (`wind` 0), or goes with the wind: its folds dark, a little of the lamp along each. */
function curtain(plate: Plate, x0: number, x1: number, y0: number, y1: number, u: number, edge: 1 | -1, wind: number) {
  const [velvet, deep, lit] = [mix(neon.plum, NIGHT, 0.72), mix(NIGHT, LINE, 0.62), mix(neon.plum, mix(LAMP, NIGHT, 0.5), 0.35)];
  const sway = (y: number) => wind * edge * u * (Math.sin(((y - y0) / (y1 - y0)) * 2.6) * 16 + Math.sin(y * 0.03) * 4) * ((y - y0) / (y1 - y0));
  const lip = edge > 0 ? x1 : x0;
  plate.fill(box(x0 - 30 * u, y0, x1 + 30 * u, y1), (x, y) => {
    const s = sway(y);
    const hem = Math.sin(y * 0.021 + edge) * 3 * u;
    if (edge > 0 ? x > lip + s + hem : x < lip + s + hem) return 0;
    const f = ((((x - s * ((x - (edge > 0 ? x0 : x1)) / (x1 - x0))) / (17 * u)) % 1) + 1) % 1;
    const near = Math.abs(x - (lip + s + hem)) < Math.max(1, 1.5 * u);
    return near ? lit : f < 0.16 ? deep : f > 0.82 ? (dither(x, y, 0.5) ? lit : velvet) : dither(x, y, f * 0.9) ? deep : velvet;
  });
}

/** The truss over the stage, and its lamps, which are out. */
function truss(plate: Plate, r: Box, y: number, u: number) {
  const [iron, glint] = [mix(NIGHT, LINE, 0.55), mix(VIOLET, DUSK, 0.35)];
  plate.fill(box(r.x, r.y, r.x + r.w, y - 20 * u), mix(NIGHT, LINE, 0.62));
  const pen = new Pen(plate, r.x, y, u);
  const w = r.w / u;
  for (const d of [-20, 0]) plate.fill(box(r.x, y + d * u, r.x + r.w, y + (d + 4) * u), iron), plate.fill(box(r.x, y + d * u, r.x + r.w, y + d * u + Math.max(1, u)), glint);
  for (let x = -6; x < w; x += 18) pen.stroke([[x, -18], [x + 9, 2], [x + 18, -18]], 2.2, iron);
  for (let k = 0, x = w * 0.5 - 132; k < 4; k++, x += 88) {
    const c = pen.from(x, 4, 1, (k - 1.5) * -0.16);
    c.stroke([[0, 0], [0, 8]], 3, iron);
    const can = c.shape([[-9, 8, 1], [9, 8, 1], [12, 27, 1], [-12, 27, 1]]);
    plate.fill(can, iron);
    plate.edge(can, 0.6, 0.2, Math.max(1, u), glint);
    plate.fill(c.oval(0, 28, 11, 3.4), mix(LINE, VIOLET, 0.3));
  }
}

/** The boards of the stage's own edge, at our feet, and the small lamps along it, out. */
function boards(plate: Plate, r: Box, y: number, u: number) {
  const [wood, lip] = [mix(NIGHT, LINE, 0.42), mix(DUSK, NIGHT, 0.5)];
  plate.fill(box(r.x, y, r.x + r.w, r.y + r.h), (x, yy) => {
    const k = ((x - (r.x + r.w / 2)) / (yy - y + 190 * u)) * 9.4;
    const f = k - Math.floor(k);
    if (yy < y + Math.max(1, 1.6 * u)) return lip;
    return f < 0.05 ? LINE : dither(x, yy, 0.25 + rnd(Math.floor(k), 9) * 0.3) ? mix(wood, VIOLET, 0.14) : wood;
  });
}

/** What is behind the chairs, and round them: all that stands still on the page, or blows once the wind is back (`wind` 1). */
export function park(plate: Plate, r: Box, at: Wide, wind: number) {
  const { u, X, Y, side } = at;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(at.horizon + 4)), { x: r.x + r.w / 2, y: Y(at.horizon - 4), band: (side ? 17 : 27) * u, wind: wind ? 0.85 : 0.09, light: wind ? 0.5 : 0.3, seed: 5 });
  below(plate, box(r.x, Y(at.horizon - 34), r.x + r.w, Y(at.floor) + 2), Y(at.horizon), Y(at.shore) + 30 * u, u, 0.22);
  ground(plate, r, at);
  // Two trees of the park's, black against the water, and not a leaf of them stirs.
  for (const [x, y, s] of side ? [[-176, 196, 0.8], [566, 198, 0.9]] as const : [[8, 474, 0.8], [392, 486, 1.1]] as const) tree(new Pen(plate, X(x), Y(y), s * u), wind);
  lampPost(plate, X(at.lamp[0]), Y(at.lamp[1]), at.lamp[2] * u, 0.8);
}
/** The park's own ground: grass, near black, with the lamp on it. */
interface Ground {
  u: number;
  X(x: number): number;
  Y(y: number): number;
  shore: number;
  lamp: readonly [number, number, number];
}
function ground(plate: Plate, r: Box, { u, X, Y, shore: water, lamp }: Ground) {
  const grass = [mix(hex("#2c3a34"), NIGHT, 0.66), mix(hex("#3d5142"), NIGHT, 0.6), mix(hex("#55694a"), NIGHT, 0.5)] as const;
  const [lx, ly] = [X(lamp[0]), Y(lamp[1])];
  const shore = (x: number) => Y(water) - (3 + 3 * Math.sin(x * 0.03)) * u;
  plate.fill(box(r.x, Y(water) - 8 * u, r.x + r.w, r.y + r.h), (x, y) => {
    if (y < shore(x)) return 0;
    const d = Math.hypot((x - lx) / (230 * u), (y - ly - 20 * u) / (78 * u));
    const blade = rnd(x, y >> 1) < 0.12;
    if (y < shore(x) + 1.5 * u) return mix(grass[2], DUSK, 0.4);
    if (d < 1.15 && dither(x, y, 1.05 - d)) return mix(blade ? grass[2] : grass[1], LAMP, 0.16 + 0.12 * (1 - Math.min(1, d)));
    return blade ? grass[1] : grass[0];
  });
}
function tree(pen: Pen, wind: number) {
  const { plate } = pen;
  const ink = mix(NIGHT, LINE, 0.4);
  pen.stroke([[0, 0], [-2, -46], [3 + wind * 3, -96]], [8, 6, 3], ink);
  for (let k = 0; k < 16; k++) {
    const a = rnd(k, 41) * Math.PI * 2;
    const d = Math.sqrt(rnd(k, 42)) * 42;
    plate.fill(pen.oval(Math.cos(a) * d + wind * (6 + d * 0.16), -112 + Math.sin(a) * d * 0.9, 14 + rnd(k, 43) * 12, 11 + rnd(k, 44) * 8, rnd(k, 45)), k % 4 ? ink : mix(ink, VIOLET, 0.35));
  }
}

export const WOOD = { wood: mix(hex("#4a3038"), NIGHT, 0.34), dark: mix(NIGHT, LINE, 0.5), rim: mix(LAMP, DUSK, 0.3) } as const;
export const chairs = (plate: Plate, { X, Y, u, ...at }: Wide) => {
  for (const x of [at.left, at.right]) {
    plate.fill(new Pen(plate, X(x + 4), Y(at.seat + 116 * at.chair), u).oval(0, 0, 76 * at.chair, 9), mix(NIGHT, LINE, 0.5));
    chair(plate, X(x), Y(at.seat), at.chair * u, WOOD);
  }
};

/**
 * The brother as somebody has set him there: on the seat, against the back of the chair, so that there should be somebody to play to. Nothing holds him up but the
 * chair: his head has fallen forward and hangs, both wings have slid off the seat, and his feet hang over its edge. (0, 0) is the middle of the seat where he sits.
 * `lifts` is how far the wind has lifted the feathers on his crown; a live bird holds his own.
 */
export function propped(pen0: Pen, p: Plumage, o: { lifts?: number; face?: Face } = {}): Shape {
  const pen = pen0.from(0, 0, 1, 0.1);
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
  const scales = (s: Shape, m: number, x0: number, y0: number, rows: number) => {
    for (let j = 0; j < rows; j++) for (let k = 0; k < 3; k++) {
      const [x, y] = [m * (x0 + k * 10 + (j % 2) * 4), y0 + j * 15 + k * 5];
      pen.stroke([[x - 5, y], [x, y + 5], [x + 5, y]], [0.4, 1.8, 0.4], j < 1 ? p.bright : j < 3 ? p.sheen : p.dim, s);
    }
    plate.edge(s, p.light[0], p.light[1], (x, y) => Math.max(1, pen.s * (1 + rnd(x >> 2, y >> 1))), p.rim);
  };
  // His feet, let go, over the edge of the seat: the toes shut, pointing at the ground.
  const leg = mix(p.bill, p.deep, 0.1);
  for (const [x, l, a] of [[-20, 34, 0.12], [8, 30, -0.14]] as const) {
    const q = pen.from(x, 2, 1, a);
    for (const w of [3, 0]) {
      const c = w ? p.deep : leg;
      q.stroke([[0, -6], [1, l * 0.5], [0, l]], [7 + w, 6 + w, 5 + w], c);
      for (const d of [-9, 0, 8]) q.stroke([[0, l - 2], [d, l + 12], [d * 0.6, l + 25]], [5 + w, 4.4 + w, 1 + w], c);
    }
    q.stroke([[-1.4, 0], [-1, l]], 1, p.billLit);
  }
  // One wing has slid off the seat and hangs open by its own weight. The other lies where it was put.
  let all = fan((k) => [44 + k * 4, -50 + k * 5], [[40, 66], [54, 82], [70, 90], [86, 86], [98, 68]], 8.6);
  const body = pen.shape([[-26, -112], [0, -118], [28, -110], [44, -78], [48, -38], [36, -8], [0, 5], [-36, -8], [-48, -38], [-42, -80]]);
  plate.fill(body, p.black);
  for (let j = 0; j < 7; j++) for (let k = -3; k <= 3; k++) {
    const [x, y] = [k * 11 + (j % 2) * 5, -88 + j * 12 - Math.abs(k)];
    pen.stroke([[x - 2, y - 5], [x, y], [x - 1, y + 7]], [0, 2, 0], (j + k + 9) % 3 ? p.dim : p.sheen, body);
  }
  plate.edge(body, p.light[0], p.light[1], Math.max(1, pen.s * 1.5), p.rim);
  const near = pen.shape([[28, -108], [48, -96], [64, -70], [68, -42], [58, -26], [42, -36], [36, -66]]);
  plate.fill(near, p.black);
  scales(near, 1, 36, -92, 4);
  const shut = pen.shape([[-26, -106], [-44, -92], [-56, -62], [-60, -24], [-54, 14], [-46, 34, 1], [-38, 8], [-30, -30], [-28, -68]]);
  plate.fill(shut, p.black);
  scales(shut, -1, 34, -84, 3);
  for (const k of [0, 1, 2]) pen.stroke([[-38 - k * 6, -34 + k * 3], [-43 - k * 5, -2], [-46 - k * 2, 26 - k * 8]], [0.6, 1.5, 0], k ? p.sheen : p.bright, shut);
  // The neck goes up over his shoulder and down again, and the head hangs from it beside him, its bill at the ground.
  const neck = pen.shape([[20, -104], [18, -126], [0, -144], [-26, -152], [-50, -142], [-60, -122], [-34, -112], [-22, -100], [-8, -90]]);
  plate.fill(neck, p.black);
  for (let k = 0; k < 8; k++) pen.stroke([[12 - k * 7, -124 - k * 2 + (k > 4 ? (k - 4) * 4 : 0)], [8 - k * 7, -116 - k * 2 + (k > 4 ? (k - 4) * 4 : 0)], [2 - k * 7, -110 - k + (k > 4 ? (k - 4) * 4 : 0)]], [0, 2, 0], k % 2 ? p.sheen : p.dim, neck);
  plate.edge(neck, p.light[0], p.light[1], Math.max(1, pen.s * 1.6), p.rim);
  const face = o.face ?? { ...BROTHERS.still, crown: -1 + (o.lifts ?? 0) };
  return all.or(body).or(near).or(shut).or(neck).or(head(pen.from(-56, -108, 1.06, -1.5, true), "brother", face, p, false));
}

/** Ours in the other chair, as he sits there: toward his brother, unless he looks elsewhere. */
export interface Sits {
  face: Face;
  turn?: number;
  at?: readonly [number, number];
  /** He has turned away. */
  away?: boolean;
}
export const sitting = (plate: Plate, { X, Y, u, ...at }: Wide, o: Sits, p: Plumage = BY_LAMP) => {
  const k = 0.6 * at.chair;
  const lit = o.away ? p : { ...p, light: [p.light[0], p.light[1]] as const };
  return bird(new Pen(plate, X(at.right + (o.away ? -4 : 14)), Y(at.seat) - 178 * k * u, k * u, 0, !o.away), "ours", { face: o.face, turn: o.turn ?? 0, at: o.at, lean: 0.06 }, lit);
};

/** The viking from behind, where he stood in the first picture on Ekeberg, with both hands at his mouth: one sees the elbows. */
export function calling(plate: Plate, { X, Y, u, ...at }: Wide, hands: boolean, blow = 0, up = 0) {
  const pen = new Pen(plate, X(at.him[0] - up * 0.4), Y(at.him[1] - up), at.him[2] * u, up * 0.008);
  const c = (i: Ink) => mix(i, HIM.over, HIM.much);
  if (hands)
    for (const m of [-1, 1]) {
      const sleeve: Pt[] = [[m * 30, 44], [m * 52, 40], [m * 66, 22], [m * 58, 4], [m * 30, 2], [m * 20, 10], [m * 26, 20], [m * 42, 20], [m * 34, 30]];
      const s = pen.shape(sleeve);
      plate.fill(s, c(HIS.tunicLit));
      plate.edge(s, -HIM.light[0], 0.6, pen.s * 7, c(HIS.tunicShade));
      plate.edge(s, HIM.light[0], HIM.light[1], Math.max(1, pen.s * 1.8), HIM.rim);
    }
  fromBehind(pen, HIM, blow);
}

/** Ours from near, at his brother's side: where he tries to call, and where he says what he thinks of it. */
/** The evening over the water, and the grass and the lamp, for a picture taken from near. */
export function evening(plate: Plate, r: Box, at: Ground & { horizon: number; floor: number }, wind: number, band = 30) {
  const { u, X, Y } = at;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(at.horizon + 4)), { x: r.x + r.w / 2, y: Y(at.horizon - 4), band: band * u, wind: wind ? 0.9 : 0.09, light: wind ? 0.56 : 0.3, seed: 5 });
  below(plate, box(r.x, Y(at.horizon - 40), r.x + r.w, Y(at.floor) + 2), Y(at.horizon), Y(at.shore) + 30 * u, 1.2 * u, wind ? 0.34 : 0.22);
  ground(plate, r, at);
  lampPost(plate, X(at.lamp[0]), Y(at.lamp[1]), at.lamp[2] * u, 0.8);
}
export function besideThere(plate: Plate, r: Box, at: Beside, wind: number, brother: boolean, own = true) {
  const { u, X, Y } = at;
  evening(plate, r, at, wind);
  if (!brother && !own) return;
  // His brother's chair, and his own behind him.
  const [ox, oy, big] = at.other;
  chair(plate, X(ox), Y(oy), 1.56 * big * u, WOOD);
  if (brother) propped(new Pen(plate, X(ox), Y(oy + 6), big * u), BY_LAMP);
  chair(plate, X(at.eye[0] + 62 * at.big), Y(at.eye[1]) + 200 * at.big * u, 1.3 * at.big * u, WOOD);
}
/** What he does with his head, his bill and his throat. */
export const near = (plate: Plate, at: Beside, o: Sits, p: Plumage = BY_LAMP) => perched(plate, "ours", at.X(at.eye[0]), at.Y(at.eye[1]), at.big * at.u, true, o, p);
/** One of them from near, his eye at (x, y): the breast and the back under him keep still while the head moves. */
export function perched(plate: Plate, who: Who, x0: number, y0: number, k: number, left: boolean, o: Sits, p: Plumage) {
  const [x, y] = o.at ?? [0, 0];
  const slim = who === "ours" ? 1 : 0.84;
  const way = left ? -1 : 1;
  const low = new Pen(plate, x0 + x * 0.4 * k * -way, y0, k, 0, left);
  const wide = (pts: readonly Pt[]): Pt[] => pts.map((q) => [q[0] * slim, q[1], q[2]] as unknown as Pt);
  const breast = low.shape(wide([[-34, 10], [-62, 40], [-90, 86], [-118, 150], [-130, 230], [20, 230], [44, 180], [50, 120], [40, 78], [22, 44], [6, 20]]));
  plate.fill(breast, p.black);
  for (let j = 0; j < 9; j++) for (let i = 0; i < 9; i++) low.stroke(wide([[-56 + i * 11 + (j % 2) * 5 - j * 3, 58 + j * 15], [-54 + i * 11 + (j % 2) * 5 - j * 3, 65 + j * 15], [-58 + i * 11 + (j % 2) * 5 - j * 3, 72 + j * 15]]), [0, 1.9, 0], (j + i) % 3 ? p.dim : p.sheen, breast);
  plate.edge(breast, p.light[0], p.light[1], (px, py) => Math.max(1, low.s * (0.8 + rnd(px >> 2, py >> 2))), p.rim);
  const wing = low.shape(wide([[-58, 60], [-84, 78], [-112, 130], [-128, 200], [-130, 240], [-66, 240], [-50, 170], [-46, 100]]));
  plate.fill(wing, p.black);
  for (let j = 0; j < 7; j++) for (let i = 0; i < 4; i++) {
    const [a, b] = [(-62 - i * 13 - j * 4 - (j % 2) * 6) * slim, 88 + j * 20 + i * 5];
    low.stroke([[a - 6, b], [a, b + 6], [a + 6, b]], [0.4, 1.9, 0.4], j < 2 ? p.bright : j < 4 ? p.sheen : p.dim, wing);
  }
  plate.edge(wing, p.light[0], p.light[1], (px, py) => Math.max(1, low.s * (1 + rnd(px >> 2, py >> 1))), p.rim);
  head(new Pen(plate, x0 + x * k, y0 + y * k, k, (o.turn ?? 0) * way, left), who, o.face, p);
}

/** The viking calls (his first word that is not "Hm?"): his head thrown back a little, both hands round his mouth. From the front of his side, toward the water. */
export const CALLS: Mien = { open: 0.78, brow: 0.75, tilt: 0.5, look: [0.5, -0.35], curve: 0, gape: 1.15, wide: 0.5, nod: -0.16 };
export const CALLED: Mien = { open: 1.05, brow: 0.55, tilt: 0.6, look: [0.6, -0.15], curve: -0.1, gape: 0, wide: 0.7, nod: -0.04 };
const NIGHTLY: Lit = { over: NIGHT, much: 0.2, rim: mix(LAMP, DUSK, 0.2), light: [0.6, -0.9] };
export function caller(plate: Plate, at: Beside, m: Mien, hands: boolean) {
  const { u, X, Y, side } = at;
  const pen = new Pen(plate, side ? X(-20) : X(118), side ? Y(176) : Y(486), (side ? 1.5 : 2.0) * u);
  const l = NIGHTLY;
  hisShoulders(pen, l, 240);
  if (hands) cupped(pen, l, false);
  hisHead(pen, m, l);
  if (hands) cupped(pen, l, true);
}
/** A hand held round his mouth, the fingers up along his cheek and the palm toward where he calls: the far one, or the one on our side, which leaves his mouth to be seen. */
function cupped(pen0: Pen, l: Lit, near: boolean) {
  const { plate } = pen0;
  const pen = near ? pen0.from(-21, 7, 0.96, -0.1) : pen0.from(-9, 2);
  const c = (i: Ink) => mix(i, l.over, l.much);
  const [skin, shade, ink] = [c(HIS.skin), c(HIS.skinShade), c(mix(HIS.skinShade, LINE, 0.45))];
  const sleeve = pen.shape(near
    ? [[-60, 110], [-34, 150], [4, 140], [34, 100], [30, 76], [8, 76], [-6, 96], [-26, 96]]
    : [[40, 120], [78, 124], [86, 92], [74, 62], [54, 62], [56, 84], [46, 92]]);
  plate.fill(sleeve, c(near ? HIS.tunicLit : HIS.tunicShade));
  plate.edge(sleeve, -l.light[0], 0.6, pen.s * 9, c(near ? HIS.tunic : mix(HIS.tunicShade, LINE, 0.3)));
  if (near) for (const [x, y] of [[-30, 118], [-10, 124], [10, 112], [22, 94]] as const) for (const [dx, dy] of [[0, -3.6], [3.6, 0], [0, 3.6], [-3.6, 0]] as const) plate.fill(pen.oval(x + dx, y + dy, 1.5), c(HIS.wool), sleeve);
  plate.edge(sleeve, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  const cuff = pen.shape(near ? [[2, 78], [12, 66], [38, 74], [34, 92]] : [[50, 66], [52, 54], [76, 54], [76, 68]]);
  plate.fill(cuff, c(HIS.wool));
  const finger = (path: Pt[], w: number) => {
    pen.stroke(path, [w + 2.6, w + 2.6, w], ink);
    const f = pen.stroke(path, [w, w, w - 2.4], near ? skin : shade);
    plate.edge(f, l.light[0], l.light[1], Math.max(1, pen.s * 1.2), near ? c(HIS.skinLit) : skin);
  };
  if (near) {
    for (const [x, y, mx, my, ex, ey, w] of [[30, 58, 34, 42, 30, 26, 9], [22, 58, 24, 38, 19, 20, 9.8], [13, 60, 13, 40, 8, 23, 9.8], [5, 64, 2, 47, -2, 32, 9]] as const) finger([[x, y], [mx, my], [ex, ey]], w);
    const palm = pen.shape([[0, 62], [12, 54], [34, 54], [40, 62], [36, 78], [12, 74]]);
    plate.fill(palm, skin);
    plate.edge(palm, -l.light[0], 0.7, pen.s * 6, shade);
    finger([[36, 70], [44, 64], [47, 54]], 8.6);
  } else {
    for (const [x, y, mx, my, ex, ey, w] of [[58, 50, 60, 36, 54, 20, 9], [66, 50, 68, 34, 61, 16, 9.4]] as const) finger([[x, y], [mx, my], [ex, ey]], w);
    plate.fill(pen.shape([[50, 56], [54, 44], [72, 44], [74, 58]]), shade);
  }
}

/** The wide picture with nobody in the free chair: what hangs over the stage, the park, the chairs and the dead one, and the viking with his back to us. */
export function row(plate: Plate, r: Box, at: Wide, wind: number, o: { propped: boolean; sits?: Sits; /** He has got a start. */ up?: number }) {
  const { u, X, Y } = at;
  park(plate, r, at, wind);
  chairs(plate, at);
  if (o.propped) propped(new Pen(plate, X(at.left), Y(at.seat + 4), 0.66 * at.chair * u), BY_LAMP);
  if (o.sits) sitting(plate, at, o.sits);
  truss(plate, r, Y(at.truss), u);
  curtain(plate, r.x, X(at.curtains[0]), r.y, Y(at.stage), u, 1, wind);
  curtain(plate, X(at.curtains[1]), r.x + r.w, r.y, Y(at.stage), u, -1, wind);
  boards(plate, r, Y(at.stage), u);
  calling(plate, at, false, wind, o.up);
}
