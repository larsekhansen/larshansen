import { DUSK, LINE, NIGHT, VIOLET, neon } from "./colours";
import { Pen, Shape, clamp, dither, hex, mix, type Pt } from "./ink";
import { leopard } from "./loki";
import type { Lit } from "./viking";

// The hand (order 147), in its white glove. What it is for is not known: it is open, and its fingers are bent a little, as a hand is that is about to
// take hold, and as a hand is that is about to strike. It is alone in the frame. Nothing it could be meant for is drawn, and no line says it moves.

type Joint = readonly [x: number, y: number, r: number];
/** From the root to the tip, in a hand that stands with its fingers up: the wrist at (0, 104), the middle of the palm at (0, 20). The thumb first. */
const FINGERS: readonly (readonly Joint[])[] = [
  [[-26, 58, 20], [-62, 34, 18], [-93, 6, 16.5], [-104, -26, 16.5], [-95, -48, 14.5]],
  [[-37, -22, 15], [-58, -62, 15], [-74, -94, 14.5], [-75, -125, 15], [-62, -143, 13.5]],
  [[-12, -32, 15.5], [-19, -80, 15.5], [-23, -118, 15], [-17, -148, 15.5], [-3, -162, 13.5]],
  [[14, -28, 15], [28, -73, 15], [39, -107, 14.5], [45, -136, 15], [42, -153, 13]],
  [[36, -12, 13], [62, -43, 13], [83, -67, 12.5], [96, -91, 13], [95, -108, 11.5]]
];
const PALM: readonly Pt[] = [[-51, -26], [-38, -40], [-14, -47], [14, -44], [38, -32], [51, -12], [54, 16], [48, 52], [38, 82], [33, 106], [-32, 106], [-36, 88], [-50, 62], [-54, 24]];

export function openHand(pen: Pen, l: Lit): Shape {
  const { plate } = pen;
  const c = (i: number) => mix(i, l.over, l.much);
  const cloth = hex("#faf5ee");
  const line = c(mix(NIGHT, LINE, 0.4));
  // From the shade in its hollow to the light on its fingertips.
  const ramp = [c(mix(cloth, VIOLET, 0.68)), c(mix(cloth, DUSK, 0.52)), c(mix(cloth, DUSK, 0.32)), c(mix(cloth, DUSK, 0.15)), c(mix(cloth, DUSK, 0.04)), c(0xffffffff)];
  const [lx, ly] = (() => { const d = Math.hypot(...l.light); return [l.light[0] / d, l.light[1] / d]; })();

  // The sleeve and the cuff, going back into the dark it comes from.
  const sleeve = pen.shape([[-44, 128, 1], [-62, 190], [-90, 300, 1], [90, 300, 1], [62, 190], [46, 128, 1]]);
  // (Small spots: there is only a corner of it in the frame, and one large spot, cut off, was read as a "5".)
  leopard(pen, sleeve, { ...l, over: NIGHT, much: 0.42 }, 9);
  plate.edge(sleeve, -lx, -ly, pen.s * 34, mix(neon.orange, NIGHT, 0.78));
  plate.edge(sleeve, lx, ly, Math.max(1, pen.s * 1.4), mix(l.rim, NIGHT, 0.4));
  const cuff = pen.shape([[-37, 98], [-46, 112], [-52, 134, 1], [0, 142], [54, 134, 1], [46, 112], [38, 98]]);

  const wide = (f: readonly Joint[], t: number) => {
    const k = Math.min(f.length - 1.001, t * (f.length - 1));
    const i = Math.floor(k);
    return f[i][2] + (f[i + 1][2] - f[i][2]) * (k - i);
  };
  const shapeOf = (f: readonly Joint[], more: number) => {
    const [tx, ty, tr] = f[f.length - 1];
    return pen.stroke(f.map(([x, y]) => [x, y] as Pt), (t) => 2 * (wide(f, t) + more), 0).or(pen.oval(tx, ty, tr + more));
  };
  // The palm, and the cloth between two fingers.
  const palm = [[-29, -46], [1, -52], [29, -42]].reduce((s, [x, y]) => s.or(pen.oval(x, y, 9, 12)), pen.shape(PALM));
  // One line round all of it: a hand is one thing.
  const LW = 2.6;
  const grown = pen.shape(PALM.map(([x, y, k]) => { const d = Math.hypot(x, y - 30) || 1; return [x + (x / d) * LW, y + ((y - 30) / d) * LW, k] as Pt; }));
  plate.fill(cuff.or(pen.shape([[-40, 96], [-49, 110], [-55, 137, 1], [0, 145], [57, 137, 1], [49, 110], [41, 96]])), line);
  plate.fill(grown, line);
  for (const [x, y] of [[-29, -46], [1, -52], [29, -42]] as const) plate.fill(pen.oval(x, y, 9 + LW, 12 + LW), line);
  for (const f of FINGERS) plate.fill(shapeOf(f, LW), line);

  plate.fill(cuff, ramp[2]);
  plate.edge(cuff, -lx, -ly, pen.s * 15, ramp[1]);
  plate.edge(cuff, lx, ly, pen.s * 7, ramp[3]);
  pen.stroke([[-47, 122], [0, 130], [49, 122]], [1, 2, 1], ramp[0], cuff);
  plate.fill(palm, ramp[2]);
  // The hollow of it, in shade: soft, with no edge of its own.
  const [hx, hy] = pen.at(2, 22);
  plate.fill(palm, (x, y) => {
    const d = Math.hypot(x - hx, y - hy) / (pen.s * 62);
    return dither(x, y, clamp(1.25 - d * 1.5)) ? ramp[1] : 0;
  });

  FINGERS.forEach((f, n) => {
    const s = shapeOf(f, 0);
    const path = f.map(([x, y]) => pen.at(x, y));
    plate.fill(s, (x, y) => {
      // Where along it, and how far to the light's side of its middle.
      let [best, at, side] = [Infinity, 0, 0];
      for (let i = 0; i + 1 < path.length; i++) {
        const [ax, ay] = path[i];
        const [dx, dy] = [path[i + 1][0] - ax, path[i + 1][1] - ay];
        const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy));
        const [mx, my] = [x - ax - dx * t, y - ay - dy * t];
        const d = mx * mx + my * my;
        if (d < best) [best, at, side] = [d, (i + t) / (path.length - 1), (mx * lx + my * ly) / (f[i][2] * pen.s)];
      }
      const grow = clamp((at - 0.04) * 3.4);
      const v = 2.2 + (at * 1.9 + side * 1.3) * grow;
      const k = Math.floor(v);
      const c = clamp(dither(x, y, (v - k - 0.5) * 2 + 0.5) ? k + 1 : k, 0, 5);
      // It grows out of the palm: over the root the palm's own tone goes on into it.
      return at < 0.12 && palm.has(x, y) ? 0 : ramp[c];
    });
    // The creases over its joints, on the inside, and between it and the palm.
    const across = (i: number, off: number, half: number, w: number, ink: number) => {
      const [x, y, r] = f[i];
      const [px, py] = f[Math.max(0, i - 1)];
      const [qx, qy] = f[Math.min(f.length - 1, i + 1)];
      const d = Math.hypot(qx - px, qy - py);
      const [ux, uy] = [(qx - px) / d, (qy - py) / d];
      const [mx, my] = [x + ux * off, y + uy * off];
      const k = r * half;
      pen.stroke([[mx - uy * k, my + ux * k], [mx - ux * r * 0.22, my - uy * r * 0.22], [mx + uy * k, my - ux * k]], [0, w, 0], ink, s.or(palm));
    };
    across(1, 0, 0.86, 2.2, ramp[0]);
    across(1, 5, 0.6, 1.3, ramp[1]);
    if (n) across(2, 3, 0.86, 2.2, ramp[0]);
    if (n) across(2, 8, 0.6, 1.3, ramp[1]);
    // The seam round the tip, as a glove has it.
    if (n) across(3, 6, 0.7, 1.2, ramp[2]);
  });
  // The folds at the roots, the ball of the thumb, and the two long lines.
  for (const [x, y, k, a] of [[-35, -31, 13, -0.32], [-13, -39, 13, -0.06], [13, -36, 13, 0.16], [36, -22, 11, 0.55]] as const) {
    const q = pen.from(x, y, 1, a);
    q.stroke([[-k, 2], [0, 5], [k, 2]], [0, 2.4, 0], ramp[0], palm);
    q.stroke([[-k * 0.7, 6], [0, 9], [k * 0.7, 6]], [0, 1.2, 0], ramp[1], palm);
  }
  pen.stroke([[-48, 10], [-22, 4], [-4, 26], [-10, 62], [-16, 92]], [0.6, 3, 0.4], ramp[0], palm);
  pen.stroke([[-46, -2], [-14, -2], [18, 14], [34, 34]], [0.4, 2.2, 0], ramp[0], palm);
  pen.stroke([[50, 0], [24, -4], [-2, -14], [-20, -28]], [0.4, 2.2, 0], ramp[0], palm);
  // The light runs along the outside of all of it, and nowhere across.
  let all = palm.or(cuff);
  for (const f of FINGERS) all = all.or(shapeOf(f, 0));
  plate.edge(all, lx, ly, Math.max(1, pen.s * 1.7), l.rim);
  return all.or(grown);
}
