import { LINE, PAPER, neon } from "./colours";
import { Pen, Plate, mix, rnd, type Pt } from "./ink";
import { bubble, outline } from "./words";
import type { Lang } from "./said";

// «Følll mmed.» (order 147), said through a beak full of wig. The letters are not set but drawn, each a bundle of hairs pulled into the shape of the
// letter: thick in the middle, loose at the ends, some of them on the way out of the balloon again. So it looks like somebody who talks with his mouth
// full, and like nothing else. The words are Lars's (`said.ts`); this file only has the letters they need.

/** The strokes of a letter in a box 10 wide or so and 14 high, its line at 14. */
const HAND: Record<string, { w: number; s: readonly (readonly Pt[])[] }> = {
  F: { w: 9, s: [[[1.4, 0], [1, 7], [1.6, 14.4]], [[0.6, 0.6], [5, -0.4], [9, 0.8]], [[1, 6.8], [4, 6.2], [7, 6.8]]] },
  "ø": { w: 9, s: [[[4.6, 4.6], [1, 6.4], [0.8, 11], [4, 14.2], [7.8, 11.6], [7.6, 6.6], [4.4, 4.6]], [[0.2, 15.6], [4, 9.6], [8.8, 3]]] },
  h: { w: 9, s: [[[1.4, -1], [1, 7], [1.2, 14.2]], [[1.2, 8.4], [4.4, 4.8], [7.4, 7.6], [7.6, 14.4]]] },
  K: { w: 9, s: [[[1.4, -0.4], [1, 7], [1.5, 14.4]], [[8.6, -0.2], [4.6, 4], [1.4, 8]], [[3, 6.6], [6, 10.4], [9.4, 14.4]]] },
  d: { w: 10.4, s: [[[7.2, 6.4], [3.8, 4.6], [0.8, 8.2], [1.4, 12.8], [5, 14], [7.4, 10.8]], [[7.6, -1.2], [7.4, 7], [8.2, 14.4]]] },
  l: { w: 3.6, s: [[[1.6, -1.2], [1.2, 6], [1.3, 11.6], [3.4, 14.2]]] },
  p: { w: 9, s: [[[1.2, 4.4], [1, 12], [1.4, 19]], [[1.2, 7], [4.6, 4.6], [7.8, 7.6], [7, 12.4], [3.6, 14], [1.2, 11.6]]] },
  m: { w: 13, s: [[[1, 4.6], [1.2, 9], [1, 14.2]], [[1.2, 7.6], [3.8, 4.6], [6, 7.4], [6, 14]], [[6, 7.6], [8.8, 4.6], [11.2, 7.4], [11.4, 14.4]]] },
  e: { w: 9, s: [[[0.8, 9.4], [4.6, 9], [7.6, 8.6], [6.4, 5], [3, 4.8], [0.8, 8.8], [2, 13], [5.4, 14.4], [8.4, 12.4]]] },
  u: { w: 9, s: [[[1, 4.4], [0.9, 10.6], [3.6, 14.2], [7, 11.4], [7.4, 4.4]], [[7.4, 4.6], [7.5, 10], [8.4, 14.4]]] },
  ".": { w: 4, s: [] },
  " ": { w: 6, s: [] }
};
export const LETTERS: Record<Lang, string> = { nb: "Følll mmed.", en: "Keeph uph." };

export function mumble(plate: Plate, x: number, y: number, u: number, to: readonly [number, number], lang: Lang) {
  if (plate.wordless) return;
  const text = LETTERS[lang];
  const rows = text.split(" ");
  const wide = (q: string) => [...q].reduce((n, c) => n + HAND[c].w + 2.4, -2.4);
  const k = 2.5 * u;
  const most = Math.max(...rows.map(wide)) * k;
  const s = bubble(plate, x, y, most / 2 + 18 * u, (rows.length * 21 * k) / 2 + 6 * u, to, 4);
  plate.fill(s, PAPER);
  outline(plate, s, LINE);
  const [hot, mag, dark] = [neon.hot, mix(neon.magenta, neon.plum, 0.35), mix(neon.plum, LINE, 0.5)];
  rows.forEach((row, j) => {
    let at = x - (wide(row) * k) / 2 + (j ? 2 * u : -2 * u);
    const top = y + (j - rows.length / 2) * 21 * k + 1.6 * k;
    [...row].forEach((c, i) => {
      const seed = j * 40 + i * 7;
      const pen = new Pen(plate, at, top + (rnd(seed, 1) - 0.5) * 2.4 * k, k, (rnd(seed, 2) - 0.5) * 0.2);
      if (c === ".") {
        // A tangle, wound up small.
        plate.fill(pen.oval(2, 13, 1.7), dark);
        plate.fill(pen.oval(2.2, 12.7, 1), hot);
        for (let q = 0; q < 4; q++) pen.stroke([[2, 13], [2 + Math.cos(q * 1.7) * 1.8, 13 + Math.sin(q * 1.7) * 1.8], [2 + Math.cos(q * 1.7 + 0.5) * 2.9, 13 + Math.sin(q * 1.7 + 0.5) * 2.7]], [0.4, 0.5, 0.05], q % 2 ? mag : hot);
      }
      HAND[c].s.forEach((line, n) => {
        // The body of the stroke, then its hairs: each goes its own way at the ends.
        pen.stroke(line, [1.6, 2.7, 1.2], dark);
        for (let q = 0; q < 6; q++) {
          const o = (q - 2.5) * 0.5;
          const [a, b] = [line[0], line[line.length - 1]];
          const [m1, m2] = [line[1], line[line.length - 2]];
          const out = (p: Pt, from: Pt, t: number): Pt => {
            const d = Math.hypot(p[0] - from[0], p[1] - from[1]) || 1;
            const l = 0.8 + rnd(seed + n, q + t) * 2.6;
            return [p[0] + ((p[0] - from[0]) / d) * l + o * 1.1, p[1] + ((p[1] - from[1]) / d) * l + (rnd(seed + q, n + t) - 0.5) * 1.6];
          };
          pen.stroke([out(a, m1, 1), ...line.map(([px, py]) => [px + o * 0.55, py + o * 0.3] as Pt), out(b, m2, 2)], [0.1, 0.62, 0.05], [hot, mag, hot, dark, mix(hot, PAPER, 0.35), mag][q]);
        }
      });
      at += (HAND[c].w + 2.4) * k;
    });
  });
  return s;
}
