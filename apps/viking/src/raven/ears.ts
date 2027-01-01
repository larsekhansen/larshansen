import { mix, type Pen, type Pt } from "../page/ink";
import { LINE } from "../page/colours";
import { HIS, type Lit } from "../page/viking";

// The viking with his hands over his ears (order 156): what the raven did on the railing (`covered` in `page/ravens.ts`), by somebody who has hands. It is his
// question, and it has no words. The far arm is drawn before his head and the near one after it. (0, 0) is his head's.

export function overEars(pen: Pen, l: Lit, near: boolean, shut = false) {
  const { plate } = pen;
  const c = (i: number) => mix(i, l.over, l.much);
  const [skin, shade, ink] = [c(HIS.skin), c(HIS.skinShade), c(mix(HIS.skinShade, LINE, 0.45))];
  // The sleeve up from his shoulder, out to the elbow, and in to the cuff at his wrist.
  const sleeve = pen.shape(near
    ? [[-44, 96], [-76, 92], [-98, 74], [-94, 56], [-66, 30], [-42, 38], [-52, 54], [-62, 64], [-34, 76]]
    : [[42, 94], [70, 84], [88, 60], [84, 44], [56, 26], [36, 32], [44, 46], [58, 56], [34, 72]]);
  plate.fill(sleeve, c(near ? HIS.tunicLit : HIS.tunic));
  plate.edge(sleeve, -l.light[0], 0.5, pen.s * 9, c(near ? HIS.tunic : HIS.tunicShade));
  for (const [x, y] of near ? [[-82, 66], [-72, 52], [-66, 78], [-78, 80]] : [[66, 58], [60, 46], [56, 74]]) for (const [dx, dy] of [[0, -3.6], [3.6, 0], [0, 3.6], [-3.6, 0]]) plate.fill(pen.oval(x + dx, y + dy, 1.5), c(HIS.wool), sleeve);
  plate.edge(sleeve, l.light[0], l.light[1], Math.max(1, pen.s * 1.6), l.rim);
  const cuff = pen.shape(near ? [[-69, 33], [-59, 21], [-34, 31], [-41, 45]] : [[62, 28], [50, 18], [33, 30], [40, 41]]);
  plate.fill(cuff, c(HIS.wool));
  for (let k = 0; k < 5; k++) pen.stroke(near ? [[-64 + k * 6, 25 + k * 2.2], [-61 + k * 4.8, 36 + k * 1.6]] : [[57 - k * 4.4, 23 + k * 3], [51 - k * 3, 34 + k * 2.2]], 1.3, c(HIS.woolShade), cuff);
  const finger = (path: Pt[], w: number) => {
    pen.stroke(path, [w + 2.6, w + 2.6, w], ink);
    const f = pen.stroke(path, [w, w, w - 2.4], skin);
    plate.edge(f, l.light[0], l.light[1], Math.max(1, pen.s * 1.1), c(HIS.skinLit));
  };
  if (!near) {
    // Of the far one only what comes round the side of his face: the back of it, close in to his head, and the fingers bent in over the iron.
    const edge = pen.shape([[30, 30], [43, 27], [47, 10], [46, -10], [43, -26], [36, -36], [28, -38], [30, 0]]);
    plate.fill(edge, ink);
    const inner = pen.shape([[30, 28], [41, 25], [45, 10], [44, -9], [41.4, -24.4], [35, -34], [28, -36], [30, 0]]);
    plate.fill(inner, skin);
    plate.edge(inner, l.light[0], l.light[1], Math.max(1, pen.s * 2), c(HIS.skinLit));
    plate.fill(pen.shape([[30, 30], [36, 27], [38, 6], [37, -14], [32, -26], [28, -20]]), shade, inner);
    pen.stroke([[43, -23], [38, -19], [33, -21]], [1.4, 1.2, 0], ink, edge);
    pen.stroke([[46, -10], [41, -7], [36, -10]], [1.4, 1.2, 0], ink, edge);
    return;
  }
  // His eyes are screwed up: it is loud.
  if (shut) for (const [x, y, ex, ey] of [[-16, -6, -21, -11], [-17, -3, -23, -4], [-16, 0, -21, 3], [30, -6, 33, -10], [30, -2, 34, -1]] as const) pen.stroke([[x, y], [ex, ey]], [1.8, 1.2, 0.3], ink);
  // Its back to us and its palm flat on his ear: the heel of it on his jaw, the fingers close together and bent in over the iron. Nothing of it stands up or stands
  // off: of those who had not seen the raven do it, three of four took the first hands for a hare's ears, and then four of four for hands held up to hear with.
  const back = pen.shape([[-56, 30], [-36, 35], [-21, 24], [-15, 8], [-19, -8], [-32, -15], [-48, -12], [-57, 2]]);
  plate.fill(back, ink);
  for (const [x, y, mx, my, ex, ey, w] of [[-50, -3, -54.5, -18, -50, -29, 8.8], [-42.5, -7, -46, -25, -40, -38, 9.6], [-34, -8, -36, -27, -29.5, -40, 9.8], [-25.5, -6, -26, -22, -20, -33, 9]] as const) finger([[x, y], [mx, my], [ex, ey]], w);
  // The thumb, down along his jaw.
  finger([[-26, 22], [-16, 27], [-7, 26]], 8.4);
  const hand = pen.shape([[-54.6, 28.6], [-36, 33], [-22.4, 23], [-17, 8], [-21, -6], [-33, -12], [-47, -9], [-55, 3]]);
  plate.fill(hand, skin);
  plate.edge(hand, -l.light[0], 0.8, pen.s * 7, shade);
  plate.edge(hand, l.light[0], l.light[1], Math.max(1, pen.s * 2), c(HIS.skinLit));
  // The knuckles, and the sinews from them: he presses.
  for (const [x, y, k] of [[-25.5, -6, 9], [-34, -9, 11], [-42.5, -7, 10], [-50, -1, 7]] as const) {
    pen.stroke([[x - 2.8, y + 1.4], [x, y - 1.2], [x + 2.8, y + 1.4]], [0.3, 1.7, 0.3], shade, hand);
    pen.stroke([[x - 0.4, y + 5], [x * 0.8 - 9, y + 7 + k]], [1, 0.9, 0], shade, hand);
  }
}
