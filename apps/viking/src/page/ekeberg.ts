import { DARK, DUSK, FIRE, HILL_BANDS, LAMP, LINE, NIGHT, VIOLET, neon, plumage, type Plumage } from "./colours";
import { Pen, Plate, Shape, dither, hex, mix, rnd, wander, type Pt } from "./ink";
import { openHand } from "./hand";
import { bowing, collar, grip, leopard, lokiHead, pad, wigHeld } from "./loki";
import { below, box, chair, lampPost, planks, railing, sky } from "./place";
import { poster } from "./poster";
import { BROTHERS, OURS, bird, covered, feather, flying, front, lying, type Face } from "./ravens";
import { boot, fromBehind, whole, type Lit } from "./viking";
import { width } from "../render/letters";
import { mumble } from "./mumble";
import { nei } from "./nei";
import { balloon, letters } from "./words";
import { SAID, type Lang } from "./said";

// The page on Ekeberg (order 147, ADR 0133), a picture a function. Each is drawn into the box it is given, from the middle out: `u` is the size of what
// matters in it, and the sky and the planks fill what is left. What may never be shown is said where it is not drawn.

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
/**
 * A picture's own sizes: where its middle is on the plate, and how large a unit is when it was made for `w` by `h`. On a phone on its side a picture made
 * upright is not made smaller: it is looked at again from nearer, `wide` high, with (`wide[0]`, `wide[1]`) of it in the middle.
 */
function fit(r: Box, w: number, h: number, wide?: readonly [x: number, y: number, high: number]) {
  const [cx, cy] = [r.x + r.w / 2, r.y + r.h / 2];
  if (!wide || !lies(r)) return { cx, cy, u: Math.min(r.w / w, r.h / h) };
  const u = r.h / wide[2];
  return { cx: cx - (wide[0] - w / 2) * u, cy: cy - (wide[1] - h / 2) * u, u };
}
/** Whether a picture lies on its side. */
export const lies = (r: { w: number; h: number }) => r.w > r.h * 1.2;
const area = (r: Box) => box(r.x, r.y, r.x + r.w, r.y + r.h);
/** How many pixels one of the letters' cells is: never under two, or a phone cannot be read. */
const cell = (u: number) => Math.max(2, Math.round(u * 2));

/** The evening's light behind them: everything between us and the sky is dark, with fire along its edge. */
const EVENING = plumage(FIRE, [-0.35, -1]);
const FROM_RIGHT = { ...EVENING, light: [0.35, -1] as const };
const HIM: Lit = { over: NIGHT, much: 0.72, rim: FIRE, light: [0.3, -1] };
const LOKI: Lit = { over: VIOLET, much: 0.12, rim: FIRE, light: [0.5, -1] };

/** Where the two of them are on the screen, and how large: the same for the first frame and the sixth, or there is no point. */
export interface Place {
  cx: number;
  cy: number;
  u: number;
}
/** Ours beside him, his head down to him. The one drawing for both frames; only the eye is another. */
const beside = (plate: Plate, { cx, cy, u }: Place, eye: Face, p: Plumage) => bird(new Pen(plate, cx - 39 * u, cy - 18 * u, 0.7 * u), "ours", { face: eye, turn: 0.62, lean: 0.3, feet: [[-46, 140], [-14, 142]] }, p);

/** 1. The chair, the railing, the lights of the town. The two of them, their beaks laid together. */
export function together(plate: Plate, r: Box, at: Place) {
  const { cx, cy, u } = at;
  const s = area(r);
  const Y = (y: number) => cy + (y - 390) * u;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(316)), { x: cx, y: Y(300), band: 26 * u, wind: 1, light: 1 });
  below(plate, box(r.x, Y(270), r.x + r.w, Y(500)), Y(312), Y(500), u);
  planks(plate, box(r.x, Y(490), r.x + r.w, r.y + r.h), Y(490), cx, Y(300), 12, 1);
  railing(plate, s, Y(420), Y(500), 92 * u, cx - 140 * u, u);
  chair(plate, cx, Y(470), 1.34 * u, { rim: FIRE });
  beside(plate, at, OURS.rest, EVENING);
  bird(new Pen(plate, cx + 41 * u, Y(366), 0.7 * u, 0, true), "brother", { face: BROTHERS.rest, turn: 0.7, lean: 0.22, feet: [[-44, 148], [-14, 150]] }, FROM_RIGHT);
  fromBehind(lies(r) ? new Pen(plate, cx - 262 * u, Y(574), 1.6 * u) : new Pen(plate, cx - 106 * u, Y(686), 1.5 * u), HIM, -14);
}

/** 2. Loki, delighted and polite, sets out a second chair. Behind him his poster flaps. */
export function secondChair(plate: Plate, r: Box, lang: Lang) {
  const { cx, cy, u } = fit(r, 336, 410);
  const s = area(r);
  const X = (x: number) => cx + (x - 168) * u;
  const Y = (y: number) => cy + (y - 205) * u;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(262)), { x: cx - 200 * u, y: Y(250), band: 34 * u, wind: 1.15, light: 1, seed: 2 });
  below(plate, box(r.x, Y(225), r.x + r.w, r.y + r.h), Y(262), r.y + r.h, 1.4 * u, 0.86);
  railing(plate, s, Y(342), r.y + r.h + 60 * u, 150 * u, X(20), 1.7 * u, 0.9);
  poster(plate, X(86), Y(26), 1.12 * u, 0.62, lang, { over: DUSK, much: 0.16 });
  // The jacket, bent over the chair like a waiter's: leopard, the pads, the magenta shirt.
  const pen = new Pen(plate, X(234), Y(172), 1.12 * u);
  const body = pen.shape([[-30, 58], [-6, 48], [26, 50], [66, 60], [104, 96], [130, 170], [140, 280], [-70, 280], [-62, 160], [-52, 98]]);
  leopard(pen, body, LOKI, 17);
  plate.edge(body, -1, 0.6, 16 * u, mix(neon.orange, VIOLET, 0.62));
  chair(plate, X(92), Y(330), 1.05 * u, { rim: FIRE, back: "far", turn: -0.1 });
  // His arm down to it, and his glove on its back.
  const arm = pen.shape([[-40, 72], [-24, 88], [-40, 116], [-66, 112], [-88, 80], [-94, 46], [-72, 44], [-62, 68]]);
  leopard(pen, arm, LOKI, 15);
  plate.edge(arm, 0.4, 1, 7 * u, mix(neon.orange, VIOLET, 0.62));
  plate.edge(arm, 0, -1, 1.6 * u, FIRE);
  lokiHead(pen.from(0, 0, 1, -0.2, true), { hair: "wig", mouth: "beams", brows: 0.95, blow: 10 }, LOKI);
  collar(pen.from(-4, -4, 1, -0.06, true), LOKI, 210, body);
  pad(pen.from(30, 66, 1.05, 0.28), LOKI);
  pad(pen.from(-34, 70, 0.66, 0.05, true), LOKI);
  pen.stroke([[-97, 47], [-84, 42], [-69, 42]], [5, 7, 5], hex("#f6f2ea"));
  grip(new Pen(plate, X(122), Y(196), 1.0 * u, -0.1), LOKI, 16, 38);
  balloon(plate, { text: SAID.seat[lang], x: X(228), y: Y(368), cell: cell(u), most: 170 * u, to: [X(204), Y(224)] });
}

/** 3. "He only came for the wig." While the line stands, Loki's smile goes out; in front of him the brother tips his head. */
export function onlyTheWig(plate: Plate, r: Box, lang: Lang) {
  const { cx, cy, u } = fit(r, 336, 336);
  const s = area(r);
  const X = (x: number) => cx + (x - 168) * u;
  const Y = (y: number) => cy + (y - 168) * u;
  sky(plate, s, { x: cx, y: Y(300), band: 46 * u, wind: 0.9, light: 1, seed: 5 });
  // Loki, cut off over the mouth: what he thinks is all in that.
  const pen = new Pen(plate, X(258), Y(36), 1.95 * u);
  const him = { ...LOKI, much: 0.24 };
  const body = pen.shape([[-26, 62], [20, 56], [60, 74], [90, 110], [90, 200], [-60, 200], [-48, 96]]);
  leopard(pen, body, { ...him, much: 0.42 }, 15);
  plate.edge(body, -1, 0.4, 12 * u, mix(neon.orange, VIOLET, 0.7));
  lokiHead(pen.from(0, 0, 1, 0.05, true), { hair: "wig", mouth: "out", brows: 0.1, blow: 10 }, him);
  collar(pen.from(2, 2, 1, 0, true), { ...him, much: 0.4 }, 220, body);
  pad(pen.from(26, 68, 0.9, 0.3), { ...him, much: 0.35 });
  // The brother on the chair, his eye on the hair.
  bird(new Pen(plate, X(258), Y(250), 1.02 * u, 0, true), "brother", { face: { ...BROTHERS.tipped, look: [0.05, -0.55] }, turn: -0.42, lean: -0.1 }, FROM_RIGHT);
  // Ours, near.
  bird(new Pen(plate, X(70), Y(214), 1.6 * u), "ours", { face: OURS.bitter, turn: 0.04 }, EVENING);
  balloon(plate, { text: SAID.wig[lang], x: X(94), y: Y(44), cell: cell(u), most: 160 * u, to: [X(128), Y(180)] });
}

/** 4. Loki with his own thin hair and his shades on, under the red sky. The brother on the railing with the wig in his beak. He looks at ours: at us. */
export function mouthful(plate: Plate, r: Box, lang: Lang) {
  const { cx, cy, u } = fit(r, 336, 600, [168, 262, 420]);
  const s = area(r);
  const X = (x: number) => cx + (x - 168) * u;
  const Y = (y: number) => cy + (y - 300) * u;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(420)), { x: cx + 60 * u, y: Y(396), band: 40 * u, wind: 1.3, light: 1, seed: 8 });
  below(plate, box(r.x, Y(370), r.x + r.w, r.y + r.h), Y(410), r.y + r.h, 1.5 * u, 0.7);
  // He stands behind, quite still, and it is hard to say what he is looking at.
  const far: Lit = { over: VIOLET, much: 0.34, rim: FIRE, light: [-0.4, -1] };
  const pen = new Pen(plate, X(246), Y(168), 1.12 * u);
  const body = pen.shape([[-26, 60], [0, 54], [30, 60], [64, 78], [80, 130], [90, 470], [-76, 470], [-68, 130], [-58, 80]]);
  leopard(pen, body, far, 14);
  plate.edge(body, 1, 0.3, 20 * u, mix(neon.orange, VIOLET, 0.75));
  lokiHead(pen.from(0, 0, 1, 0.06, true), { hair: "own", mouth: "still", brows: 0, blow: 16 }, far);
  collar(pen.from(0, -2, 1, 0, true), far, 200, body);
  pad(pen.from(26, 68, 0.95, 0.2), far);
  pad(pen.from(-26, 68, 0.86, 0.16, true), far);
  railing(plate, s, Y(500), r.y + r.h + 90 * u, 190 * u, X(20), 2.6 * u, 0.8);
  // The brother.
  const b = new Pen(plate, X(140), Y(292), 1.75 * u, -0.1);
  const low = new Pen(plate, X(140), Y(292), 1.75 * u);
  const tail = low.shape([[10, 90], [34, 130], [52, 186, 1], [34, 190], [18, 180], [-4, 130]]);
  plate.fill(tail, EVENING.deep);
  const torso = low.shape([[-27, 26], [-38, 60], [-42, 92], [-30, 116], [0, 124], [30, 114], [42, 88], [38, 56], [27, 26]]);
  plate.fill(torso, EVENING.black);
  plate.edge(torso, -0.5, -1, 1.6 * u, FIRE);
  for (const x of [-15, 13]) {
    low.stroke([[x, 108], [x - 1, 118], [x, 121]], [7, 5, 5], mix(EVENING.bill, EVENING.deep, 0.35));
    for (const d of [-8, -1, 6]) low.stroke([[x + d * 0.6, 119], [x + d, 122], [x + d * 1.1, 128]], [3.6, 4, 2.4], mix(EVENING.bill, EVENING.deep, 0.2));
  }
  front(b, "brother", { ...BROTHERS.glad, open: 0.92, low: 0.42, brow: 0.7, look: [0.15, 0.02] }, { ...BROTHERS.glad, open: 0.74, low: 0.6, brow: 0.1, look: [0.15, 0.02] }, EVENING, { shoulders: 60 });
  wigHeld(b.from(0, 21, 0.86, 0.06), { ...LOKI, much: 0.02 }, -34);
  // The bill over it: he has it by the middle, and he is not going to let go.
  const bill = b.shape([[-9, 2], [0, -7], [9, 2], [11, 13], [8, 24], [2, 31, 1], [-2, 31, 1], [-8, 24], [-11, 13]]);
  plate.fill(bill, mix(EVENING.bill, EVENING.deep, 0.2));
  plate.edge(bill, -0.6, -1, 3 * u, EVENING.billLit);
  b.stroke([[0, -4], [0.8, 12], [0.4, 29]], [2.4, 4, 1.4], mix(EVENING.bill, EVENING.billLit, 0.55), bill);
  for (let k = 0; k < 9; k++) b.stroke([[(k - 4) * 1.8, -10], [(k - 4) * 2.2, -2], [(k - 4) * 2.4, 6 + rnd(k, 19) * 6]], [2.6, 2.6, 0], k % 3 === 1 ? EVENING.dim : EVENING.black);
  if (lies(r)) mumble(plate, X(-56), Y(176), 1.02 * u, [X(98), Y(252)], lang);
  else mumble(plate, X(86), Y(74), 0.92 * u, [X(118), Y(236)], lang);
}

/** 5. The hand. */
export function theHand(plate: Plate, r: Box, beyond?: Shape) {
  const { cx, cy, u } = fit(r, 300, 336);
  const [px, py] = [cx + 34 * u, cy - 20 * u];
  // The bands bend in round it, and it is dark where it comes from.
  sky(plate, area(r), { x: cx, y: cy + 150 * u, band: 44 * u, wind: 1.1, light: 0.4, seed: 11, pull: (x, y) => { const d = Math.hypot(x - px, y - py) / (150 * u); return ((y - py) * 0.55) / (0.5 + d * d); } });
  if (beyond && plate.within) plate.within = plate.within.or(beyond);
  openHand(new Pen(plate, px - 14 * u, py + 10 * u, 1.24 * u, -2.2), { over: NIGHT, much: 0.02, rim: FIRE, light: [-0.45, -1] });
}

/** The light when it has gone out of everything. */
const AFTER = plumage(mix(FIRE, DUSK, 0.45), [-0.35, -1], NIGHT, 0.12);

/**
 * 6. The same two in the same place. He lies on the planks and does not move; ours lays his bill to his as before, and nothing comes back. The poster
 * hangs straight down: the wind has stopped. No blood, no wound, no feather that falls.
 */
export function noAnswer(plate: Plate, r: Box, at: Place, lang: Lang) {
  const { cx, cy, u } = at;
  const s = area(r);
  const Y = (y: number) => cy + (y - 390) * u;
  // We stand nearer now, and look down.
  const deck = Y(334);
  sky(plate, box(r.x, r.y, r.x + r.w, Y(262)), { x: cx, y: Y(250), band: 26 * u, wind: 0.1, light: 0.5 });
  below(plate, box(r.x, Y(230), r.x + r.w, deck + 4), Y(258), deck + 4, u, 0.45);
  railing(plate, s, Y(272), deck + 2, 92 * u, cx - 140 * u - 92 * u * Math.ceil((cx - r.x) / (92 * u)), u, 0.45);
  planks(plate, box(r.x, deck, r.x + r.w, r.y + r.h), deck, cx + 20 * u, Y(110), 15, 0.4);
  // The last of the light has come to lie on the boards round him; the rest of the deck has none.
  const [gx, gy] = [cx + 58 * u, Y(424)];
  const [pale, warm] = [mix(hex(HILL_BANDS[2]), FIRE, 0.22), hex(HILL_BANDS[0])];
  plate.fill(box(r.x, deck, r.x + r.w, r.y + r.h), (x, y) => {
    const d = Math.hypot((x - gx) / (190 * u), (y - gy) / (92 * u));
    if (d > 1.3) return 0;
    const c = plate.at(x, y);
    return dither(x, y, 2.4 - d * 2.6) ? mix(c, pale, 0.62) : dither(x, y, 2.6 - d * 2) ? mix(c, warm, 0.36) : 0;
  });
  if (lies(r)) poster(plate, cx + 132 * u, Y(268), 0.62 * u, 0, lang, { over: NIGHT, much: 0.42 });
  else poster(plate, cx + 98 * u, Y(208), 0.72 * u, 0, lang, { over: NIGHT, much: 0.42 });
  const under = mix(hex("#3c2a3c"), NIGHT, 0.45);
  plate.fill(new Pen(plate, cx + 100 * u, Y(420), u).oval(0, 0, 74, 25), under);
  plate.fill(new Pen(plate, cx - 60 * u, Y(474), u).oval(0, 0, 86, 11), under);
  // His brother's bill rests on his, from above. (Tip to tip they were two who pull at something, to one reader of twelve.)
  lying(new Pen(plate, cx + 24 * u, Y(420), 0.68 * u, -0.14, true), BROTHERS.still, { ...AFTER, light: [0.2, -1] });
  beside(plate, at, { ...OURS.worried, look: [0.35, 0.35] }, AFTER);
  // He took one step.
  boot(new Pen(plate, lies(r) ? cx - 200 * u : cx - 152 * u, Y(lies(r) ? 566 : 586), 0.86 * u), { over: NIGHT, much: 0.6, rim: mix(FIRE, NIGHT, 0.45), light: [0.4, -1] });
}

/** Where he stands alone, in the scream and after it: the same place in both, so it is the sky that goes and not he. */
function alone(r: Box) {
  if (lies(r)) {
    const u = r.h / 360;
    const cx = r.x + r.w / 2;
    return { cx, u, foot: r.y + 250 * u, deck: r.y + 312 * u, gaze: r.y + 200 * u, rail: r.y + 264 * u, eyes: r.y + 268 * u, big: 0.62 * u, word: [cx - r.w * 0.45, r.y + 14 * u, r.w * 0.9, 206 * u] as const };
  }
  const { cx, cy, u } = fit(r, 360, 780);
  const Y = (y: number) => cy + (y - 390) * u;
  return { cx, u, foot: Y(560), deck: Y(640), gaze: Y(470), rail: Y(590), eyes: Y(556), big: 0.86 * u, word: [cx - 160 * u, Y(52), 312 * u, 384 * u] as const };
}

/** 7. NEI. Nothing leads from it to anybody. */
export function theScream(plate: Plate, r: Box) {
  const { cx, u, foot, deck, gaze, rail, eyes, big, word } = alone(r);
  if (plate.wordless) sky(plate, box(r.x, r.y, r.x + r.w, foot), { x: cx, y: foot, band: 24 * u, wind: 1.6, light: 0.9, seed: 4 });
  else nei(plate, box(r.x, r.y, r.x + r.w, foot), ...word);
  below(plate, box(r.x, foot - 20 * u, r.x + r.w, deck), foot, deck, u, 0.25);
  planks(plate, box(r.x, deck, r.x + r.w, r.y + r.h), deck, cx, gaze, 14, 0.3);
  railing(plate, area(r), rail, deck + 6 * u, 92 * u, cx - 140 * u - 92 * u * Math.ceil((cx - r.x) / (92 * u)), u, 0.3);
  covered(new Pen(plate, cx, eyes, big), true, OURS.shut, SCREAMED);
}
const SCREAMED = plumage(FIRE, [0, -1]);

/** And then, small: "Bróðir minn." */
export function myBrother(plate: Plate, r: Box, lang: Lang) {
  const { cx, u, foot, deck, gaze, rail, eyes, big } = alone(r);
  sky(plate, box(r.x, r.y, r.x + r.w, foot), { x: cx, y: foot - 10 * u, band: 30 * u, wind: 0.12, light: 0.16 });
  below(plate, box(r.x, foot - 20 * u, r.x + r.w, deck), foot, deck, u, 0.1);
  planks(plate, box(r.x, deck, r.x + r.w, r.y + r.h), deck, cx, gaze, 14, 0.08);
  railing(plate, area(r), rail, deck + 6 * u, 92 * u, cx - 140 * u - 92 * u * Math.ceil((cx - r.x) / (92 * u)), u, 0.08);
  covered(new Pen(plate, cx, eyes + 10 * big, big), false, OURS.empty, plumage(mix(FIRE, DUSK, 0.6), [0, -1], NIGHT, 0.25));
  balloon(plate, { text: SAID.brother[lang], x: cx + 86 * u, y: eyes - 78 * big, cell: cell(u), most: 200 * u, to: [cx + 15 * big, eyes + 20 * big] });
}

/**
 * 8. He has his wig on again, a little crooked. He bows, the dead bird in his arm like a bouquet, and he stays down, waiting. Two empty chairs. Nobody
 * claps. The lamp is his stage light now, and it is the only light there is.
 */
export function theBow(plate: Plate, r: Box, lang: Lang) {
  const { cx, cy, u } = fit(r, 336, 520, [168, 262, 460]);
  const s = area(r);
  const X = (x: number) => cx + (x - 168) * u;
  const Y = (y: number) => cy + (y - 260) * u;
  const deck = Y(300);
  sky(plate, box(r.x, r.y, r.x + r.w, Y(250)), { x: cx, y: Y(236), band: 27 * u, wind: 0.1, light: 0.22, seed: 3 });
  below(plate, box(r.x, Y(222), r.x + r.w, deck + 8 * u), Y(240), deck + 8 * u, u, 0.14);
  planks(plate, box(r.x, deck, r.x + r.w, r.y + r.h), deck, X(200), Y(170), 13, 0.2);
  railing(plate, s, Y(244), Y(306), 104 * u, X(30), 1.1 * u, 0.12);
  poster(plate, X(20), Y(56), 0.66 * u, 0, lang, { over: NIGHT, much: 0.62 });
  const [lx, ly] = lampPost(plate, X(306), Y(312), 1.0 * u, 0.9);
  // Its light on the boards, at its own foot and thinning out before it is under him: it is a lamp by a path and no stage's.
  const [mx, my] = [X(296), Y(330)];
  plate.fill(box(r.x, deck + 1, r.x + r.w, r.y + r.h), (x, y) => {
    const d = Math.hypot((x - mx) / (190 * u), (y - my) / (52 * u));
    if (d > 1.2) return 0;
    return dither(x, y, 1.1 - d) ? mix(plate.at(x, y), LAMP, 0.24 - d * 0.1) : 0;
  });
  // Under him his own shadow.
  plate.fill(new Pen(plate, X(176), Y(357), u).oval(0, 0, 78, 8), mix(NIGHT, LINE, 0.5));
  const by: Lit = { over: NIGHT, much: 0.55, rim: mix(LAMP, NIGHT, 0.12), light: [(lx - X(170)) / (100 * u), (ly - Y(250)) / (100 * u)] };
  bowing(new Pen(plate, X(168), Y(356), 0.9 * u), by, { ...plumage(LAMP, [0.55, -1], NIGHT, 0.1) });
  // The chairs, near us, their backs to us, dark. One for each of them.
  const wood = { rim: mix(LAMP, NIGHT, 0.2), wood: mix(hex("#4a3038"), NIGHT, 0.55), dark: mix(NIGHT, LINE, 0.6), back: "near" as const };
  chair(plate, X(84), Y(500), 1.02 * u, wood);
  chair(plate, X(240), Y(508), 1.06 * u, wood);
}

/** Before the page, and not part of it: the last flag, and he is not there who stood here a moment ago. The raven calls. (`gone`: the answer has come, from far out, and the raven is off before the word is over.) */
export function theCall(plate: Plate, r: Box, lang: Lang, gone: boolean) {
  const { cx, cy, u } = fit(r, 360, 780, [180, 216, 420]);
  const s = area(r);
  const X = (x: number) => cx + (x - 180) * u;
  const Y = (y: number) => cy + (y - 390) * u;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(560)), { x: cx - 80 * u, y: Y(540), band: 34 * u, wind: 1.45, light: 1, seed: 6 });
  below(plate, box(r.x, Y(520), r.x + r.w, r.y + r.h), Y(556), r.y + r.h, 1.1 * u, 0.8);
  // The roof's edge, where Loki stood, and nobody on it.
  const roof = new Pen(plate, X(0), Y(0), u);
  const edge = roof.flat([[-400, 662], [150, 636], [158, 640], [158, 650], [700, 660], [700, 1000], [-400, 1000]]);
  plate.fill(edge, mix(NIGHT, LINE, 0.35));
  plate.edge(edge, 0, -1, 2.4 * u, mix(FIRE, NIGHT, 0.3));
  for (let k = -8; k < 16; k++) roof.stroke([[k * 30 + 10, 652], [k * 42 - 60, 790]], 1.2, mix(NIGHT, VIOLET, 0.6), edge);
  // The flag on its pole, straight out in the wind.
  const pole = new Pen(plate, X(118), Y(0), u);
  plate.fill(pole.flat([[-3.4, 236], [3.4, 236], [4.4, 660], [-4.4, 660]]), mix(hex("#5a3d24"), NIGHT, 0.45));
  plate.fill(pole.flat([[-3.4, 236], [-1.2, 236], [-1.6, 660], [-4.4, 660]]), mix(FIRE, NIGHT, 0.35));
  const wave = (t: number, o: number) => Math.sin(t * 7 + o) * 9 * t;
  const cloth: Pt[] = [];
  for (let k = 0; k <= 10; k++) cloth.push([-3 - k * 12.4, 262 + wave(k / 10, 0) - k * 0.8]);
  for (let k = 10; k >= 0; k--) cloth.push([-3 - k * 12.4 + (k === 10 ? 16 : 0), 262 + 58 - k * 1.6 + wave(k / 10, 0.7)]);
  const flag = pole.shape(cloth);
  const red = mix(hex("#a8323a"), NIGHT, 0.12);
  plate.fill(flag, (x) => (Math.sin(((X(118) - x) / (124 * u)) * 7 - 1.1) > 0.35 ? mix(red, NIGHT, 0.3) : red));
  // The rune on it, sewn in white: this place's own.
  const rune = pole.from(-62, 288, 1, 0.05);
  for (const q of [[[-14, 18], [-14, -18]], [[14, 18], [14, -18]], [[-14, -18], [0, -4], [14, -18]]] as const) rune.stroke(q as unknown as Pt[], 4.2, mix(hex("#f4efe4"), red, 0.12), flag);
  plate.edge(flag, 0, -1, 2 * u, FIRE);
  plate.fill(pole.oval(0, 231, 7), mix(hex("#c8902a"), NIGHT, 0.2));
  plate.edge(pole.oval(0, 231, 7), -0.4, -1, 2 * u, FIRE);
  // Leaves, going by.
  for (let k = 0; k < 15; k++) {
    const p = new Pen(plate, X(rnd(k, 141) * 380 - 10), Y(330 + rnd(k, 142) * 330 + rnd(k, 143) * 30), (0.7 + rnd(k, 144) * 0.7) * u, rnd(k, 145) * 2 - 1);
    p.fill([[-8, 0, 1], [0, -3.4], [8, 0.6, 1], [0, 3]], k % 3 ? hex("#e2a23a") : hex("#c8572a"));
  }
  if (!gone) {
    bird(new Pen(plate, X(150), Y(116), 0.66 * u), "ours", { face: { ...OURS.worried, gape: 0.42, throat: 0.7, open: 0.95, look: [0.5, -0.1] }, turn: -0.2, at: [10, -4], lean: -0.06, feet: [[-46, 164], [-34, 166]] }, EVENING);
    balloon(plate, { text: SAID.call[lang], x: X(252), y: Y(56), cell: cell(u), most: 160 * u, to: [X(208), Y(102)] });
  } else {
    flying(new Pen(plate, X(236), Y(236), 0.6 * u, -0.12), EVENING);
    windWord(plate, SAID.answer[lang], X(lies(r) ? 470 : 262), Y(lies(r) ? 300 : 430), cell(u), u);
  }
  return s;
}

/** A word nobody we can see has said: no balloon and no tail, lying along the wind it came with, paler the further out. */
function windWord(plate: Plate, text: string, x: number, y: number, k: number, u: number) {
  if (plate.wordless) return;
  const w = width(text) * k;
  // Letter by letter a step up, as far as the wind lifts it; each letter whole and upright, or it is not a word any more.
  let far = 0;
  const top = hex("#fff4e2");
  [...text].forEach((ch, n) => {
    const [x0, y0] = [Math.round(x - w / 2 + far * k), Math.round(y - n * 2.2 * u)];
    letters(plate, ch, x0 + 1, y0 + 2, k, mix(NIGHT, hex(HILL_BANDS[0]), 0.2));
    letters(plate, ch, x0, y0, k, mix(top, hex(HILL_BANDS[2]), (n / text.length) * 0.35));
    far += width(ch) + 1;
  });
  // The wind itself, in three long hairs.
  for (const [dy, a, b] of [[-20, -0.9, 0.7], [28, -0.7, 1.1], [38, -0.2, 1.3]] as const) {
    const pen = new Pen(plate, x, y, 1);
    pen.stroke([0, 1, 2, 3, 4].map((q) => { const t = a + ((b - a) * q) / 4; return [t * w * 0.6, dy * u + Math.sin(t * 2.6 + 0.4) * 7 * u - t * 8 * u] as Pt; }), [0, 1.6 * u, 0], mix(FIRE, hex(HILL_BANDS[1]), 0.25));
  }
}

/** After the page, when he has the game back: the end of the deck, the chairs, a feather. He has his back to it all. */
export function theFeather(plate: Plate, r: Box) {
  const { cx, cy, u } = fit(r, 360, 780, [190, 540, 400]);
  const s = area(r);
  const X = (x: number) => cx + (x - 180) * u;
  const Y = (y: number) => cy + (y - 390) * u;
  sky(plate, box(r.x, r.y, r.x + r.w, Y(420)), { x: cx, y: Y(400), band: 34 * u, wind: 0.1, light: 0.4, seed: 1 });
  below(plate, box(r.x, Y(380), r.x + r.w, Y(500)), Y(408), Y(500), u, 0.4);
  planks(plate, box(r.x, Y(490), r.x + r.w, r.y + r.h), Y(490), X(210), Y(330), 13, 0.4);
  railing(plate, s, Y(424), Y(500), 96 * u, X(20), u, 0.35);
  // The stone with the rune, at the end of the railing, as the level has it.
  const stone = new Pen(plate, X(330), Y(512), u);
  const block = stone.flat([[-30, 0], [-28, -96], [60, -96], [60, 0]]);
  plate.fill(block, (x, y) => (dither(x, y, 0.45) ? mix(hex("#6c665e"), NIGHT, 0.55) : mix(hex("#6c665e"), NIGHT, 0.45)));
  for (const y of [-64, -32]) stone.stroke([[-30, y], [60, y]], 1.6, mix(NIGHT, LINE, 0.3), block);
  plate.edge(block, -0.5, -1, 2 * u, mix(FIRE, NIGHT, 0.35));
  // The rune he was running for, the same as on the flag, still to be taken.
  for (const q of [[[4, -22], [4, -76]], [[38, -22], [38, -76]], [[4, -76], [21, -56], [38, -76]]] as const) {
    stone.stroke(q as unknown as Pt[], 7, mix(NIGHT, LINE, 0.3), block);
    stone.stroke(q as unknown as Pt[], 2.6, mix(LAMP, NIGHT, 0.12), block);
  }
  const still: Lit = { over: NIGHT, much: 0.42, rim: mix(FIRE, DUSK, 0.35), light: [-0.2, -1] };
  whole(new Pen(plate, X(264), Y(540), 1.16 * u), still, { from: "side" });
  const wood = { rim: mix(FIRE, NIGHT, 0.4), wood: mix(hex("#4a3038"), NIGHT, 0.35) };
  chair(plate, X(40), Y(480), 0.84 * u, wood);
  chair(plate, X(136), Y(520), 1.0 * u, wood);
  // Leaves lie where they came down.
  for (let k = 0; k < 7; k++) new Pen(plate, X(20 + rnd(k, 151) * 330), Y(640 + rnd(k, 152) * 110), (0.7 + rnd(k, 154) * 0.5) * u, rnd(k, 155) * 3).fill([[-8, 0, 1], [0, -2.6], [8, 0.6, 1], [0, 2.4]], mix(k % 3 ? hex("#e2a23a") : hex("#c8572a"), NIGHT, 0.5));
  feather(new Pen(plate, X(128), Y(676), 0.92 * u, 0.12), plumage(FIRE, [-0.3, -1]), mix(NIGHT, LINE, 0.5));
}

export { DARK, HILL_BANDS, LAMP, Shape, rnd, wander, type Pt };
