import { ctx, view } from "@larshansen/pixelkit/paint";
import { RISE } from "./midground";
import type { Pix } from "./wig";

// What the large pieces of his are drawn with, an art pixel at a time (order 142, in a file of its own since order 143): a shape filled by a
// colour asked for pixel by pixel, a line, a band along a path; and where a thing on the near layer stands.

export type XY = readonly [number, number];
export type Paint = string | ((x: number, y: number) => string | null);

/** A shape filled, its colour one or asked for pixel by pixel: a row at a time, between where its edges cross the row's middle. */
export function shape(p: Pix, q: readonly XY[], c: Paint) {
  let [y0, y1] = [p.h, 0];
  for (const [, y] of q) (y0 = Math.min(y0, y)), (y1 = Math.max(y1, y));
  const xs: number[] = [];
  for (let y = Math.max(0, Math.floor(y0)); y < Math.min(p.h, Math.ceil(y1)); y++) {
    const m = y + 0.5;
    xs.length = 0;
    for (let i = 0, j = q.length - 1; i < q.length; j = i++) {
      const [a, b] = q[i];
      const [u, v] = q[j];
      if (b > m !== v > m) xs.push(((u - a) * (m - b)) / (v - b) + a);
    }
    xs.sort((a, b) => a - b);
    for (let n = 0; n + 1 < xs.length; n += 2)
      for (let x = Math.max(0, Math.ceil(xs[n] - 0.5)); x < Math.min(p.w, Math.ceil(xs[n + 1] - 0.5)); x++) {
        const k = typeof c === "string" ? c : c(x, y);
        if (k) p.c[y * p.w + x] = k;
      }
  }
}
/** A line `w` px thick. */
export function line(p: Pix, a: XY, b: XY, w: number, c: string) {
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))));
  for (let i = 0; i <= n; i++) {
    const [x, y] = [a[0] + ((b[0] - a[0]) * i) / n, a[1] + ((b[1] - a[1]) * i) / n];
    for (let j = 0; j < w; j++) for (let k = 0; k < w; k++) {
      const [X, Y] = [Math.round(x - (w - 1) / 2) + k, Math.round(y - (w - 1) / 2) + j];
      if (X >= 0 && X < p.w && Y >= 0 && Y < p.h) p.c[Y * p.w + X] = c;
    }
  }
}
/**
 * A band along a path, `half` as wide to each side as its place along it says; its colour by how far along (px of the picture) and how far across (-1 to 1,
 * the path's left first).
 */
export function band(p: Pix, q: readonly XY[], half: (s: number, of: number) => number, c: (s: number, t: number, of: number) => string | null) {
  const best = new Float32Array(p.w * p.h).fill(1e9);
  const put: (string | null)[] = Array(p.w * p.h).fill(null);
  let of = 0;
  for (let i = 1; i < q.length; i++) of += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]);
  let from = 0;
  for (let i = 1; i < q.length; i++) {
    const [ax, ay] = q[i - 1];
    const [dx, dy] = [q[i][0] - ax, q[i][1] - ay];
    const n = Math.hypot(dx, dy) || 1e-6;
    const most = Math.max(half(from, of), half(from + n, of)) + 1;
    for (let y = Math.max(0, Math.floor(Math.min(ay, ay + dy) - most)); y < Math.min(p.h, Math.max(ay, ay + dy) + most); y++)
      for (let x = Math.max(0, Math.floor(Math.min(ax, ax + dx) - most)); x < Math.min(p.w, Math.max(ax, ax + dx) + most); x++) {
        const [u, v] = [x + 0.5 - ax, y + 0.5 - ay];
        const along = Math.max(0, Math.min(1, (u * dx + v * dy) / (n * n)));
        const d = Math.hypot(u - dx * along, v - dy * along);
        const s = from + along * n;
        const w = half(s, of);
        const k = y * p.w + x;
        if (d > w || d >= best[k]) continue;
        best[k] = d;
        put[k] = c(s, ((u * dy - v * dx) / n < 0 ? 1 : -1) * (d / w), of);
      }
    from += n;
  }
  for (let k = 0; k < put.length; k++) if (put[k]) p.c[k] = put[k];
}
export const egg = (cx: number, cy: number, rx: number, ry: number, n = 28): XY[] => Array.from({ length: n }, (_, i) => [cx + Math.cos((i / n) * Math.PI * 2) * rx, cy + Math.sin((i / n) * Math.PI * 2) * ry] as const);
/** The step of a ramp for a share of it. */
export const tones = (list: readonly string[], s: number) => list[Math.max(0, Math.min(list.length - 1, Math.floor(s * list.length)))];

export const upright = () => view.h > view.w;
/** Clipped to a box of the world while `draw` draws. */
export function within(x: number, y: number, w: number, h: number, draw: () => void) {
  if (w <= 0 || h <= 0) return;
  const g = ctx();
  g.save();
  g.beginPath();
  g.rect(Math.round(x) - view.camX, Math.round(y) - view.camY, Math.round(w), Math.round(h));
  g.clip();
  draw();
  g.restore();
}
/** How far something has fallen `t` steps after it was let go, px. */
export const fell = (t: number) => (t <= 0 ? 0 : t * t * 0.16);
/** The near layer stands a little higher than the street once the view has climbed: this much lower, and a thing's foot is on the floor he runs on. */
export const lift = () => Math.round(0.6 * RISE.now);
/** The place on the near layer that is seen `dx` px past the middle of the view as he touches the flag at x. */
export const near = (flag: number, dx: number) => Math.round(flag + 52 + dx / 0.4);
