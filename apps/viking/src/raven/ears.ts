import { mix, type Pen, type Pt } from "../page/ink";
import { LINE } from "../page/colours";
import { HIS, type Lit } from "../page/viking";

// The viking with his hands over his ears (order 156): what the raven did on the railing (`covered` in `page/ravens.ts`), by somebody who has hands. It is his
// question, and it has no words. The far arm is drawn before his head and the near one after it. (0, 0) is his head's.

export function overEars(pen: Pen, l: Lit, near: boolean) {
  const { plate } = pen;
  const c = (i: number) => mix(i, l.over, l.much);
  const [skin, shade, ink] = [c(HIS.skin), c(HIS.skinShade), c(mix(HIS.skinShade, LINE, 0.45))];
  // The sleeve up from his shoulder, out to the elbow, and in to the cuff at his wrist.
  const sleeve = pen.shape(near
    ? [[-50, 92], [-74, 82], [-90, 58], [-84, 40], [-60, 22], [-42, 30], [-46, 46], [-56, 56], [-34, 78]]
    : [[46, 92], [64, 84], [76, 62], [72, 44], [54, 26], [38, 32], [42, 48], [52, 58], [34, 76]]);
  plate.fill(sleeve, c(near ? HIS.tunicLit : HIS.tunic));
  plate.edge(sleeve, -l.light[0], 0.5, pen.s * 9, c(near ? HIS.tunic : HIS.tunicShade));
  for (const [x, y] of near ? [[-80, 56], [-70, 44], [-66, 72], [-76, 68]] : [[66, 58], [60, 46], [56, 74]]) for (const [dx, dy] of [[0, -3.6], [3.6, 0], [0, 3.6], [-3.6, 0]]) plate.fill(pen.oval(x + dx, y + dy, 1.5), c(HIS.wool), sleeve);
  plate.edge(sleeve, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  const cuff = pen.shape(near ? [[-68, 22], [-56, 12], [-38, 26], [-46, 38]] : [[60, 26], [50, 16], [35, 28], [41, 40]]);
  plate.fill(cuff, c(HIS.wool));
  for (let k = 0; k < 5; k++) pen.stroke(near ? [[-64 + k * 5, 19 + k * 3.4], [-58 + k * 4, 31 + k * 2]] : [[56 - k * 4, 21 + k * 3], [50 - k * 3, 32 + k * 2.4]], 1.3, c(HIS.woolShade), cuff);
  const finger = (path: Pt[], w: number) => {
    pen.stroke(path, [w + 2.6, w + 2.6, w], ink);
    const f = pen.stroke(path, [w, w, w - 2.4], skin);
    plate.edge(f, l.light[0], l.light[1], Math.max(1, pen.s * 1.1), c(HIS.skinLit));
  };
  if (!near) {
    // Of the far one only what comes round the side of his face: the heel of it, and the ends of the fingers.
    plate.fill(pen.shape([[34, 26], [52, 24], [54, 4], [46, -12], [34, -10]]), shade);
    for (const [x, y, ex, ey] of [[48, -2, 50, -28], [42, -4, 43, -32], [37, -4, 36, -30]] as const) finger([[x, y], [(x + ex) / 2 + 1, (y + ey) / 2], [ex, ey]], 7);
    return;
  }
  // Its back to us and its palm on his ear: then the thumb is behind, in his hair, and the little finger toward his face.
  finger([[-54, 14], [-64, 8], [-73, -3]], 9);
  const back = pen.shape([[-62, 16], [-48, 28], [-32, 22], [-23, 6], [-24, -10], [-36, -15], [-52, -13], [-62, 0]]);
  plate.fill(back, ink);
  // The fingers lie up over his hair and the rim of the iron.
  for (const [x, y, ex, ey, w] of [[-55, -4, -64, -34, 9.4], [-46, -8, -52, -42, 9.6], [-37, -9, -40, -42, 9.4], [-28.5, -6, -29, -32, 8]] as const) finger([[x, y], [(x + ex) / 2 - 1, (y + ey) / 2], [ex, ey]], w);
  const hand = pen.shape([[-60, 15], [-48, 26], [-33, 20], [-25, 6], [-26, -9], [-36, -13], [-52, -11], [-60, 0]]);
  plate.fill(hand, skin);
  plate.edge(hand, -l.light[0], 0.8, pen.s * 8, shade);
  plate.edge(hand, l.light[0], l.light[1], Math.max(1, pen.s * 2), c(HIS.skinLit));
  // The knuckles, and the sinews from them: he presses.
  for (const [x, y, k] of [[-54, -7, 7], [-46, -10, 9], [-37.5, -10, 9], [-29.5, -7, 6]] as const) {
    pen.stroke([[x - 2.8, y + 1.4], [x, y - 1.2], [x + 2.8, y + 1.4]], [0.3, 1.7, 0.3], shade, hand);
    pen.stroke([[x + 0.3, y + 5], [x * 0.9 - 4, y + 5 + k]], [1, 0.9, 0], shade, hand);
  }
}
