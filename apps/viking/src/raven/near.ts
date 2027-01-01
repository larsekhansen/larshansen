import { LINE, plumage } from "../page/colours";
import { frame } from "../page/frame";
import { Pen, Plate, dither, hex, mix, rnd, type Ink } from "../page/ink";
import { OURS, feather, head, type Face } from "../page/ravens";
import { HIS, hisBelt, type Lit } from "../page/viking";
import type { Air } from "./cast";

// The one picture where he calls into the feather (order 155): the viking's belt, the feather that is stuck in it, and his bill close to it. In place of
// the two faces, in the talk's own frame. He calls; and then he listens, and that is all there is.

export type Near = "calls" | "listens";

const LOOKS: Readonly<Record<Near, { face: Face; turn: number; at: readonly [number, number] }>> = {
  // Low, so that nobody else hears it: his bill hardly open and bent to it, and his eye on what he says it to.
  calls: { face: { ...OURS.dry, open: 0.84, low: 0.1, brow: 0.1, tilt: 0.1, pupil: 0.54, look: [0.9, 0.5], gape: 0.3, throat: 0.5, crown: 0.2 }, turn: 0.3, at: [100, 60] },
  // Nearer, his bill all but against it, his eye wide and on it, and everything of him still: as if it had been about to say something.
  listens: { face: { ...OURS.dry, open: 1.02, low: 0, brow: 0.5, tilt: 0.3, pupil: 0.62, look: [0.8, 0.5], gape: 0, throat: -0.25, crown: -0.2 }, turn: 0.26, at: [122, 62] }
};

export function paintNear(look: Near, w: number, h: number, a: Air): Plate {
  const plate = new Plate(w, h);
  const u = Math.min(w / 344, h / 160);
  const X = (x: number) => w / 2 + (x - 172) * u;
  const Y = (y: number) => h / 2 + (y - 80) * u;
  frame(plate, { x: 3, y: 3, w: w - 6, h: h - 6 }, 30, () => {
    hall(plate, w, h, -1, a);
    const l: Lit = { over: a.over, much: a.much, rim: a.rim, light: [-0.8, -0.7] };
    const his = plumage(a.rim, [0.5, -1], a.much > 0.1 ? a.over : undefined, 0.25);
    const o = LOOKS[look];
    const s = 1.42 * u;
    const [hx, hy] = [X(o.at[0]), Y(o.at[1])];
    hisBelt(new Pen(plate, X(252), Y(118), 0.92 * u), l, (pen) => {
      for (const [x, y, d] of [[-52, -16, 16], [-44, -22, 22]] as const) pen.stroke([[x - d * 0.5, y - d * 0.5], [x, y - 3], [x + d, y - d * 0.16]], [0, 2.2, 0], mix(HIS.tunicShade, a.over, a.much));
      feather(pen.from(-40, 22, 1.2, -1.66), plumage(a.rim, [-0.6, -1], a.much > 0.1 ? a.over : undefined, 0.25), LINE);
    });
    const low = new Pen(plate, hx, hy, s);
    const breast = low.shape([[-34, 10], [-70, 22], [-130, 44], [-190, 70], [-190, 180], [30, 180], [36, 120], [30, 78], [18, 44], [6, 20]]);
    plate.fill(breast, his.black);
    for (let j = 0; j < 3; j++) for (let k = 0; k < 8; k++) low.stroke([[-56 + k * 11 + (j % 2) * 5, 46 + j * 14], [-54 + k * 11 + (j % 2) * 5, 53 + j * 14], [-58 + k * 11 + (j % 2) * 5, 60 + j * 14]], [0, 1.9, 0], (j + k) % 3 ? his.dim : his.sheen, breast);
    plate.edge(breast, his.light[0], his.light[1], Math.max(1, low.s), his.rim);
    head(new Pen(plate, hx, hy, s, o.turn), "ours", o.face, his);
  });
  edge(plate);
  return plate;
}

/** A line of near-black round what has been painted. */
export function edge(p: Plate) {
  const { w, h, px } = p;
  const was = px.slice();
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && was[y * w + x] !== 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1) || on(x + 2, y) || on(x - 2, y) || on(x, y + 2) || on(x, y - 2))) px[y * w + x] = LINE;
}

/** The hall the ship from the grave lies in (order 155): its wall's grey boards, and the light from a window high up. `side`: the raven's (-1), or the viking's. */
export function hall(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const far = (c: Ink) => mix(c, a.over, a.much);
  const [board, seam, light] = [hex("#7d85a4"), hex("#656c8c"), hex("#c9cfdc")];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = x + (side < 0 ? 0 : w);
    const row = Math.floor(y / 15);
    const c = y % 15 === 0 || Math.floor(rnd(row, 3) * 90 + X) % 90 === 0 ? seam : rnd(row, 8) < 0.4 ? mix(board, seam, 0.25) : board;
    plate.set(x, y, far((X - y * 0.42 + 300) % 150 < 44 && dither(x, y, 0.62) ? mix(c, light, 0.5) : c));
  }
}
/** And the one the polar ship stands in: pale boards on end, a mast, and a line from it. */
export function deck(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const far = (c: Ink) => mix(c, a.over, a.much);
  const [board, seam, mast, rope] = [hex("#ddd6c2"), hex("#c3b9a0"), hex("#6d5844"), hex("#8f8473")];
  const at = side < 0 ? w * 0.86 : w * 0.96;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const n = Math.floor((x + (side < 0 ? 0 : w)) / 17);
    const c = (x + (side < 0 ? 0 : w)) % 17 === 0 ? seam : rnd(n, 5) < 0.35 ? mix(board, seam, 0.3) : board;
    const d = Math.abs(x - at);
    plate.set(x, y, far(side < 0 && d < 5 ? (x < at - 2 ? mix(mast, board, 0.25) : mast) : side < 0 && Math.abs(d - y * 0.5) < 1 ? rope : c));
  }
}
