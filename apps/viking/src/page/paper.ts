import { DARK, NIGHT } from "./colours";
import { mix, rnd, wander, type Plate } from "./ink";

// What the pictures lie on (order 153, #513): the evening's own sheets of paper, cut in the same long waves and with the light gone out of them, out to the edge
// of the screen. It was one plain dark, and two of five took that for a page that was not finished. `gone`, 0 to 1: how far the dark has come; at the end it is all there is.
export function paper(p: Plate, seed: number, gone: number) {
  const [u, high] = [Math.min(p.w, p.h) / 360, 58];
  const n = Math.ceil(p.h / (high * u)) + 3;
  const sheet = (k: number) => mix(DARK, NIGHT, (0.5 + 0.55 * rnd(k, seed)) * (1 - gone * 0.72));
  const edges: Float32Array[] = [];
  for (let k = 0; k <= n; k++) {
    const e = new Float32Array(p.w);
    for (let x = 0; x < p.w; x++) e[x] = (k - 1) * high * u + (Math.sin(x / (74 * u) + k * 0.7 + seed) * 11 + wander(x / (52 * u), seed * 31 + k) * 12 + wander(x / 5, seed + k * 7) * 0.7) * u;
    edges.push(e);
  }
  for (let k = 0; k < n; k++) {
    const [face, lit, shade] = [sheet(k), mix(sheet(k), NIGHT, 0.8 - gone * 0.4), mix(sheet(k), DARK, 0.75)];
    for (let x = 0; x < p.w; x++) {
      const [a, b] = [Math.round(edges[k][x]), Math.round(edges[k + 1][x])];
      for (let y = Math.max(0, a); y < Math.min(p.h, b); y++) p.px[y * p.w + x] = y === a ? lit : y > b - 4 * u ? shade : face;
    }
  }
}
