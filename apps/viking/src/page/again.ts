import { DARK, DUSK, LAMP, LINE, NIGHT, VIOLET, plumage } from "./colours";
import { lies, type Box } from "./ekeberg";
import { Pen, clamp, dither, hex, mix, rnd, wander, type Ink, type Plate, type Pt } from "./ink";
import { frame } from "./frame";
import { box, field, lampPost } from "./place";
import { OURS, bird, feather, front, head, type Face } from "./ravens";
import { TALK, type Lang } from "./said";
import { HIS, MIENS, hisBelt, hisHead, hisShoulders, stride, type Lit, type Mien } from "./viking";
import { balloon } from "./words";

// "Again" (order 147, ADR 0133): the talk in the dark lane behind the church, a minute after Ekeberg. First the lane, with nobody speaking; then a face on
// each side and the words between them, one picture a line, as the panel at the encore has it (ADR 0057), only nearer. In one of them nobody says
// anything.

const SNOW = hex("#a9b8d8");
const SNOW_DARK = hex("#56648e");
const NIGHT_BLUE = hex("#141a34");
const STONE = [hex("#4a4f62"), hex("#383c50"), hex("#282b3e")] as const;
/** The church's own glass (`levels/nabolaget.ts`): ruby, a band of blue, gold up the middle, with the light behind it. */
const GLASS = { ruby: hex("#c23a3e"), blue: hex("#4a78c0"), gold: hex("#ffd070") };

/** One tall window, lit from inside: (x, y) the middle of its sill, `h` high. */
function window(plate: Plate, x: number, y: number, w: number, h: number) {
  const pen = new Pen(plate, x, y, 1);
  const arch = (d: number): Pt[] => [[-w / 2 - d, d, 1], [-w / 2 - d, -h * 0.66], [-w * 0.32 - d * 0.6, -h * 0.88], [0, -h - d * 1.4, 1], [w * 0.32 + d * 0.6, -h * 0.88], [w / 2 + d, -h * 0.66], [w / 2 + d, d, 1]];
  plate.fill(pen.shape(arch(w * 0.16)), STONE[2]);
  const pane = pen.shape(arch(0));
  plate.fill(pane, (px, py) => {
    const u = (px - x) / w;
    const v = (y - py) / h;
    const cell = Math.floor((u + 0.5) * 6) + Math.floor(v * 16) * 7;
    const c = Math.abs(u) < 0.17 ? GLASS.gold : v > 0.3 && v < 0.52 ? GLASS.blue : GLASS.ruby;
    // Brightest where the candles are, low down.
    return mix(mix(c, GLASS.gold, clamp(0.42 - v * 0.55) + rnd(cell, 9) * 0.16), NIGHT, 0.05 + v * 0.32);
  });
  // The leads.
  const lead = mix(LINE, VIOLET, 0.2);
  for (const u of [-0.17, 0.17]) pen.stroke([[u * w, 0], [u * w, -h * 0.94]], Math.max(1, w * 0.06), lead, pane);
  for (let k = 1; k < 8; k++) pen.stroke([[-w / 2, (-h * k) / 8], [w / 2, (-h * k) / 8]], Math.max(1, w * 0.045), lead, pane);
}

/** A gravestone with the snow on it. (x, y) the middle of its foot; gives where the top of its snow is. */
function gravestone(plate: Plate, x: number, y: number, w: number, h: number, lean: number, light: readonly [number, number]) {
  const pen = new Pen(plate, x, y, 1, lean);
  const s = pen.shape([[-w / 2, 6, 1], [-w * 0.49, -h * 0.7], [-w * 0.42, -h * 0.92], [0, -h], [w * 0.42, -h * 0.92], [w * 0.49, -h * 0.7], [w / 2, 6, 1]]);
  plate.fill(s, (px, py) => (dither(px, py, 0.3 + wander(px * 0.11 + py * 0.05, 5) * 0.35 + (y - py) / h * 0.25) ? STONE[1] : STONE[2]));
  plate.edge(s, light[0], light[1] * 0.2, Math.max(2, w * 0.05), mix(STONE[0], LAMP, 0.25));
  // What was cut in it has gone. A few strokes are left.
  for (let k = 0; k < 4; k++) for (let i = 0; i < 5; i++) if (rnd(k * 7 + i, 77) < 0.62) pen.stroke([[-w * 0.28 + i * w * 0.14, -h * 0.68 + k * h * 0.13], [-w * 0.28 + i * w * 0.14 + (rnd(i, k) - 0.5) * 5, -h * 0.6 + k * h * 0.13]], [0.6, 1.8, 0.4], STONE[2], s);
  const cap = pen.shape([[-w * 0.5, -h * 0.8], [-w * 0.47, -h * 0.95], [-w * 0.2, -h * 1.05], [w * 0.16, -h * 1.06], [w * 0.46, -h * 0.96], [w * 0.52, -h * 0.79], [w * 0.4, -h * 0.87], [w * 0.2, -h * 0.94], [-w * 0.12, -h * 0.94], [-w * 0.36, -h * 0.88]]);
  plate.fill(cap, SNOW);
  plate.edge(cap, 0, 1, Math.max(1, w * 0.06), SNOW_DARK);
  return pen.at(0, -h * 1.03);
}

const FROM_CHURCH = [0.75, -0.8] as const;

/** Where the raven sits: the snow on top of the near stone, and the scale there. */
export interface Stone {
  x: number;
  y: number;
  u: number;
}

/** The lane: the church and its windows, the wall, the stones in the snow; him in the middle of a step. Gives where the one who has stopped him sits. */
export function lane(plate: Plate, r: Box): Stone {
  const side = lies(r);
  const u = side ? r.h / 400 : Math.min(r.w / 360, r.h / 700);
  const X = side ? (x: number) => r.x + r.w / 2 + (x - 190) * u : (x: number) => r.x + r.w / 2 + (x - 180) * u;
  const Y = side ? (y: number) => r.y + (y - 26) * u : (y: number) => r.y + (y - 12) * u;
  const ground = Y(302);
  // The night, and the snow in it far off.
  plate.fill(box(r.x, r.y, r.x + r.w, ground + 8), (x, y) => {
    const t = (y - r.y) / (ground - r.y);
    return dither(x, y, clamp(t * 1.3 - 0.2)) ? mix(NIGHT_BLUE, VIOLET, 0.42) : mix(NIGHT_BLUE, LINE, 0.25);
  });
  // The old town's gables behind the wall, with one window awake.
  for (let k = -3; k < 9; k++) {
    const [gx, gw, gh] = [X(-150 + k * 74 + rnd(k, 4) * 20), (62 + rnd(k, 5) * 26) * u, (74 + rnd(k, 6) * 34) * u];
    const pen = new Pen(plate, gx, ground, 1);
    const g = pen.flat([[0, 0], [0, -gh * 0.62], [gw / 2, -gh], [gw, -gh * 0.62], [gw, 0]]);
    plate.fill(g, mix(NIGHT_BLUE, LINE, 0.55));
    pen.stroke([[-3 * u, -gh * 0.6], [gw / 2, -gh, 1], [gw + 3 * u, -gh * 0.6]].map(([a, b, c]) => [a, b, c] as unknown as Pt), 3.4 * u, SNOW_DARK);
    if (k === 1 || k === 6) plate.fill(pen.flat([[gw * 0.4, -gh * 0.5], [gw * 0.56, -gh * 0.5], [gw * 0.56, -gh * 0.32], [gw * 0.4, -gh * 0.32]]), mix(LAMP, NIGHT_BLUE, 0.45));
  }
  // The church: grey stone, course on course, its roof white, its windows alight.
  const c0 = X(142);
  const c1 = side ? r.x + r.w : r.x + r.w + 4;
  const eave = Y(70);
  const roof = new Pen(plate, 0, 0, 1).flat([[c0 - 12 * u, eave + 4 * u], [c0 + 46 * u, r.y - 20 * u], [c1 + 10, r.y - 20 * u], [c1 + 10, eave + 4 * u]]);
  plate.fill(roof, (x, y) => (dither(x, y, 0.55 + (y - eave) / (190 * u)) ? SNOW_DARK : mix(SNOW_DARK, NIGHT_BLUE, 0.45)));
  plate.fill(box(c0 - 12 * u, eave, c1, eave + 7 * u), SNOW);
  plate.fill(box(c0, eave + 7 * u, c1, ground + 6), (x, y) => {
    const row = Math.floor((y - eave) / (15 * u));
    const k = Math.floor((x - c0) / (27 * u) + (row % 2) * 0.5);
    const inX = ((x - c0) / (27 * u) + (row % 2) * 0.5) % 1;
    const inY = ((y - eave) / (15 * u)) % 1;
    if (inY < 0.09 || inX < 0.05) return STONE[2];
    return rnd(k, row + 3) < 0.3 ? mix(STONE[1], STONE[0], 0.4) : rnd(k, row + 9) < 0.35 ? mix(STONE[1], STONE[2], 0.45) : STONE[1];
  });
  plate.fill(box(c0, eave + 7 * u, c0 + 3 * u, ground), mix(STONE[0], SNOW, 0.2));
  const sills: number[] = [];
  for (let k = 0; k < (side ? 7 : 3); k++) {
    const wx = X(188 + k * 72);
    if (wx > c1 + 20) break;
    // The light lies on the stones round it, and in the air.
    const wy = Y(238);
    plate.fill(box(wx - 34 * u, wy - 150 * u, wx + 34 * u, wy + 30 * u), (x, y) => {
      if (x < c0) return 0;
      const d = Math.hypot((x - wx) / (34 * u), (y - (wy - 58 * u)) / (88 * u));
      return d < 1 && dither(x, y, (1 - d) * 0.9) ? mix(plate.at(x, y), LAMP, 0.26) : 0;
    });
    window(plate, Math.round(wx), wy, 28 * u, 122 * u);
    sills.push(wx);
  }
  // The wall along the lane, low, under its snow.
  plate.fill(box(r.x, Y(272), c0 - 4 * u, ground + 6), (x, y) => {
    const row = Math.floor((y - Y(272)) / (10 * u));
    const i = ((x - r.x) / (21 * u) + (row % 2) * 0.5) % 1;
    return ((y - Y(272)) / (10 * u)) % 1 < 0.14 || i < 0.07 ? LINE : mix(STONE[2], LINE, rnd(Math.floor((x - r.x) / (21 * u) + (row % 2) * 0.5), row) * 0.5);
  });
  plate.fill(new Pen(plate, 0, 0, 1).shape([[r.x - 6, Y(264)], [X(30), Y(261)], [X(90), Y(265)], [c0 - 2 * u, Y(263)], [c0 - 2 * u, Y(273), 1], [r.x - 6, Y(274), 1]]), SNOW_DARK);
  // The snow on the ground, and the windows lying in it.
  const lie = field(r.x, ground, r.w, r.y + r.h - ground, (x, y) => {
    const t = (y - ground) / u;
    let glow = 0;
    for (const s of sills) {
      const at = s - (y - ground) * 0.34;
      glow = Math.max(glow, Math.exp(-(((x - at) / ((13 + t * 0.16) * u)) ** 2)) * clamp(1.1 - t / 190));
    }
    return glow;
  });
  const drift = (x: number, y: number) => wander(x * 0.012 / u + y * 0.05 / u, 21) * 0.5 + wander(x * 0.03 / u - y * 0.09 / u, 22) * 0.25;
  plate.fill(box(r.x, ground, r.x + r.w, r.y + r.h), (x, y) => {
    const t = (y - ground) / Math.max(1, r.y + r.h - ground);
    const g = lie(x, y);
    const base = tone3(x, y, 0.62 - t * 0.75 + drift(x, y) * 0.5);
    return g > 0.1 && dither(x, y, g * 1.15) ? mix(base, mix(LAMP, GLASS.ruby, 0.28), 0.42) : base;
  });
  // His tracks, up to where he stands.
  for (let k = 0; k < 6; k++) plate.fill(new Pen(plate, X(204 - k * 40), Y(420 + (k % 2) * 13 + k * 3), u).oval(0, 0, 9, 3.4), mix(SNOW_DARK, NIGHT_BLUE, 0.72));
  lampPost(plate, X(side ? -92 : 20), Y(330), 0.86 * u, 0.75);
  gravestone(plate, X(126), Y(342), 40 * u, 56 * u, -0.05, FROM_CHURCH);
  gravestone(plate, X(326), Y(352), 44 * u, 60 * u, 0.07, FROM_CHURCH);
  // Him: one foot in the air, his head not turned yet.
  const dim: Lit = { over: NIGHT_BLUE, much: 0.24, rim: mix(LAMP, GLASS.gold, 0.5), light: [0.3, -1] };
  plate.fill(new Pen(plate, X(238), Y(426), u).oval(0, 0, 40, 6), mix(SNOW_DARK, NIGHT_BLUE, 0.7));
  stride(new Pen(plate, X(236), Y(424), 1.62 * u), dim);
  // The near stone, for the one who spoke.
  const [sx, sy] = gravestone(plate, X(74), Y(500), 104 * u, 132 * u, -0.035, FROM_CHURCH);
  return { x: sx, y: sy, u };
}
/** The raven on it. */
export const sits = (plate: Plate, { x, y, u }: Stone) =>
  void bird(new Pen(plate, x + 2 * u, y - 112 * u, 0.74 * u), "ours", { face: OURS.empty, turn: 0.1, lean: 0.04 }, plumage(mix(LAMP, GLASS.gold, 0.4), FROM_CHURCH));
/** Whether he is on the stone in picture `n` (-1 the lane alone). In the one without words he is down, and there is only one of him. */
export const onStone = (n: number) => n < 0 || !!TALK[n].who;
/** A whole picture of the talk, from nothing (the page keeps the lane and lays the rest over it, `show.ts`). */
export function talk(plate: Plate, n: number, lang: Lang) {
  const stone = lane(plate, { x: 0, y: 0, w: plate.w, h: plate.h });
  if (onStone(n)) sits(plate, stone);
  if (n >= 0) line(plate, n, lang);
}
const tone3 = (x: number, y: number, t: number): Ink => {
  const ramp = [mix(NIGHT_BLUE, LINE, 0.3), mix(NIGHT_BLUE, SNOW_DARK, 0.28), mix(SNOW_DARK, NIGHT_BLUE, 0.42), SNOW_DARK, mix(SNOW_DARK, SNOW, 0.35)];
  const v = clamp(t) * 4;
  const i = Math.min(3, Math.floor(v));
  return dither(x, y, (v - i - 0.5) * 2 + 0.5) ? ramp[i + 1] : ramp[i];
};

/** What stands behind a face: the dark of the lane, and the church's light from the side the other one stands on. */
function behind(plate: Plate, r: Box, from: -1 | 1) {
  plate.fill(box(r.x, r.y, r.x + r.w, r.y + r.h), (x, y) => {
    const u = (x - r.x) / r.w;
    const t = from < 0 ? 1 - u : u;
    const v = t * 0.8 - Math.abs((y - r.y) / r.h - 0.35) * 0.7;
    return dither(x, y, v * 1.5) ? mix(NIGHT_BLUE, DUSK, 0.55) : mix(NIGHT_BLUE, VIOLET, 0.3);
  });
  for (let k = 0; k < 22; k++) {
    const [x, y] = [Math.round(r.x + rnd(k, 31 + from) * r.w), Math.round(r.y + rnd(k, 33 + from) * r.h)];
    const d = rnd(k, 35) < 0.3 ? 2 : 1;
    plate.fill(box(x, y, x + d, y + d), mix(SNOW, NIGHT_BLUE, 0.35 + rnd(k, 36) * 0.4));
  }
}

/** How he holds his head for a line: his face, and the head itself turned, drawn back or put forward. With `both` he looks straight at one. */
interface Pose {
  face: Face;
  turn?: number;
  at?: readonly [number, number];
  both?: boolean;
}
/** One face each a line, in the order of `TALK`. The turn is in these: it starts where Ekeberg ended, grows, goes out, and then he is afraid. */
export const PLAY: readonly { raven: Pose; viking: Mien }[] = [
  { raven: { face: OURS.empty, both: true }, viking: MIENS.startled },
  { raven: { face: OURS.dry }, viking: MIENS.hm },
  { raven: { face: OURS.peeved, turn: 0.02, at: [4, 0] }, viking: MIENS.blank },
  { raven: { face: OURS.annoyed, turn: -0.09 }, viking: MIENS.doubt },
  { raven: { face: OURS.loud, turn: 0.08, at: [10, 4] }, viking: MIENS.aside },
  { raven: { face: OURS.beside, turn: -0.26, at: [-4, 4] }, viking: MIENS.held },
  { raven: { face: OURS.quiet, turn: 0.3, at: [-6, 12] }, viking: MIENS.sees },
  { raven: { face: OURS.far, turn: 0.06, at: [-4, 6] }, viking: MIENS.down },
  { raven: { face: OURS.afraid, turn: -0.03, at: [-10, 16] }, viking: MIENS.set },
  { raven: { face: OURS.dry }, viking: MIENS.sees },
  { raven: { face: OURS.brisk, turn: -0.1, at: [6, -4] }, viking: MIENS.coming }
];

function ravenFace(plate: Plate, r: Box, o: Pose, speaks: boolean) {
  behind(plate, r, 1);
  const u = Math.min(r.w / 164, r.h / 200);
  const p = plumage(mix(LAMP, GLASS.gold, 0.4), [0.6, -1], speaks ? undefined : NIGHT_BLUE, 0.35);
  const [x, y] = o.at ?? [0, 0];
  if (o.both) front(new Pen(plate, r.x + r.w / 2 + 2 * u, r.y + r.h * 0.42, 1.62 * u), "ours", o.face, o.face, p, { bill: true, shoulders: 110 });
  else {
    // The breast and the back under him, still while the head moves.
    const low = new Pen(plate, r.x + r.w * 0.36 + x * u * 0.4, r.y + r.h * 0.45, 1.36 * u);
    const breast = low.shape([[-34, 10], [-62, 40], [-84, 90], [-90, 180], [44, 180], [50, 120], [40, 78], [22, 44], [6, 20]]);
    plate.fill(breast, p.black);
    for (let j = 0; j < 4; j++) for (let k = 0; k < 9; k++) low.stroke([[-56 + k * 11 + (j % 2) * 5, 58 + j * 15], [-54 + k * 11 + (j % 2) * 5, 65 + j * 15], [-58 + k * 11 + (j % 2) * 5, 72 + j * 15]], [0, 1.9, 0], (j + k) % 3 ? p.dim : p.sheen, breast);
    plate.edge(breast, p.light[0], p.light[1], (px, py) => Math.max(1, low.s * (0.8 + rnd(px >> 2, py >> 2))), p.rim);
    head(new Pen(plate, r.x + r.w * 0.36 + x * u, r.y + r.h * 0.45 + y * u, 1.36 * u, o.turn ?? 0), "ours", o.face, p);
  }
}
function vikingFace(plate: Plate, r: Box, m: Mien, speaks: boolean) {
  behind(plate, r, -1);
  const u = Math.min(r.w / 164, r.h / 200);
  const l: Lit = { over: NIGHT_BLUE, much: speaks ? 0.1 : 0.22, rim: mix(LAMP, GLASS.gold, 0.4), light: [-1, -0.5] };
  const pen = new Pen(plate, r.x + r.w * 0.5, r.y + r.h * 0.54, 1.42 * u, 0, true);
  hisShoulders(pen, l, 190);
  hisHead(pen, m, l);
}

/** Where the faces and the words stand on a screen of this size. */
export function panel(plate: { w: number; h: number }): { raven: Box; viking: Box; words: Box; both: Box } {
  const M = 10;
  if (lies(plate)) {
    const w = Math.round(Math.min(plate.w * 0.27, plate.h * 0.62));
    const h = plate.h - 2 * M;
    return { raven: { x: M, y: M, w, h }, viking: { x: plate.w - M - w, y: M, w, h }, words: { x: M + w + 8, y: Math.round(plate.h * 0.72), w: plate.w - 2 * (M + w + 8), h: Math.round(plate.h * 0.25) }, both: { x: Math.round(plate.w * 0.2), y: M, w: Math.round(plate.w * 0.6), h } };
  }
  const w = Math.round((plate.w - 2 * M - 8) / 2);
  const h = Math.round(Math.min(plate.h * 0.305, w * 1.5));
  const y = plate.h - M - h;
  return { raven: { x: M, y, w, h }, viking: { x: M + w + 8, y, w, h }, words: { x: M, y: y - 90, w: plate.w - 2 * M, h: 80 }, both: { x: M, y: Math.round(plate.h * 0.44), w: plate.w - 2 * M, h: Math.round(plate.h * 0.56) - M } };
}

/**
 * The picture without words: he has hopped down, and pushes the feather in tighter under the belt, as if it were in the way. He has the quill in the
 * end of his bill and his whole neck behind it, and the feather gives. (Drawn with him only standing beside it, three readers saw him wait.)
 */
export function tighter(plate: Plate, r: Box) {
  const u = 1.3 * Math.max(Math.min(r.w / 340, r.h / 420), Math.min(r.w / 480, r.h / 330));
  const X = (x: number) => r.x + r.w / 2 + (x - 170) * u;
  const Y = (y: number) => r.y + r.h / 2 + (y - 205) * u;
  behind(plate, r, 1);
  const l: Lit = { over: NIGHT_BLUE, much: 0.14, rim: mix(LAMP, GLASS.gold, 0.4), light: [0.8, -0.7] };
  const [bx, by] = [230, 226];
  hisBelt(new Pen(plate, X(bx), Y(by), u), l, (pen) => {
    // It has slipped up and out to the side. Where he presses, the wool gives, and the feather bends.
    for (const [x, y, d] of [[-30, -20, 24], [-24, -26, 34], [-40, -18, 15]] as const) pen.stroke([[x - d * 0.5, y - d * 0.5], [x, y - 3], [x + d, y - d * 0.16]], [0, 2.4, 0], mix(HIS.tunicShade, NIGHT_BLUE, 0.2));
    feather(pen.from(-46, 26, 1.24, -1.32), plumage(mix(LAMP, GLASS.gold, 0.35), [0.5, -1]), LINE);
  });
  const his = plumage(mix(LAMP, GLASS.gold, 0.4), [0.5, -1]);
  bird(new Pen(plate, X(128), Y(131), 1.2 * u, 0.1), "ours", { face: { ...OURS.dry, look: [0.7, 0.5], open: 0.62, gape: 0.06 }, turn: 0.62, lean: -0.12, at: [2, 4] }, his);
  // What of the quill is this side of his bill: he has hold of it.
  const quill = new Pen(plate, X(bx - 46), Y(by + 26), 1.24 * u, -1.32);
  quill.stroke([[30, 1.4], [44, 1.2], [58, 1.4]], [2, 2.2, 1.6], mix(his.billLit, his.bright, 0.3));
}

/** One picture of the talk: `n` of `TALK`. The lane is there already; this lays the panel over it. */
export function line(plate: Plate, n: number, lang: Lang) {
  const { who, said } = TALK[n];
  const at = panel(plate);
  const { raven, viking } = PLAY[n];
  if (!who || !said) {
    frame(plate, at.both, 30, (b) => tighter(plate, b));
    return;
  }
  // The lane goes back into the dark behind them.
  plate.fill(lies(plate) ? box(0, at.words.y - 18, plate.w, plate.h) : box(0, at.words.y - 30, plate.w, plate.h), (x, y) => {
    const t = (y - (at.words.y - (lies(plate) ? 18 : 30))) / 26;
    return dither(x, y, t) ? DARK : 0;
  });
  frame(plate, at.raven, 21, (b) => ravenFace(plate, b, raven, who === "raven"));
  frame(plate, at.viking, 22, (b) => vikingFace(plate, b, viking, who === "viking"));
  const { x, y, w, h } = at.words;
  const cell = 2;
  const [bx, by] = [x + w / 2 + (lies(plate) ? 0 : who === "raven" ? -14 : -6), y + h / 2 - 2];
  const f = who === "raven" ? at.raven : at.viking;
  // The tail stops short of the one who speaks: over his bill, or beside the viking's mouth, never across an eye.
  const side = lies(plate);
  const to: [number, number] = who === "viking" ? [f.x + f.w * 0.12, f.y + f.h * 0.68] : raven.both ? (side ? [f.x + f.w * 0.84, f.y + f.h * 0.5] : [f.x + f.w * 0.56, f.y + f.h * 0.1]) : side ? [f.x + f.w - 8, f.y + f.h * 0.58] : [f.x + f.w * 0.86, f.y + f.h * 0.33];
  balloon(plate, { text: said[lang], x: bx, y: by, cell, most: Math.min(w - 36, 300), to });
}
/** Where the snow falls in front of picture `n` (-1 the lane alone), for the page to keep it falling: what of the lane is not under a face or a word. */
export function open(plate: { w: number; h: number }, n: number): Box {
  if (n < 0) return { x: 0, y: 0, w: plate.w, h: plate.h };
  const at = panel(plate);
  if (!TALK[n].who) return lies(plate) ? { x: 0, y: 0, w: at.both.x - 4, h: plate.h } : { x: 0, y: 0, w: plate.w, h: at.both.y - 4 };
  return lies(plate) ? { x: at.raven.x + at.raven.w + 4, y: 0, w: at.viking.x - at.raven.x - at.raven.w - 8, h: at.words.y - 14 } : { x: 0, y: 0, w: plate.w, h: at.words.y - 26 };
}
