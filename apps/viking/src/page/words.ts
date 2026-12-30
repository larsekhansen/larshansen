import { inkOf, width } from "../render/letters";
import { LINE, PAPER } from "./colours";
import { Plate, curve, cut, rnd, Shape, type Ink, type Pt } from "./ink";

// Words on a page (order 147): the game's own letters (`render/letters.ts`), a whole number of the plate's pixels a cell, in a balloon cut out of
// paper whose tail goes to the bill or the mouth that says it.

/** A line in the game's letters, its box's top left at (x, y). */
export function letters(plate: Plate, text: string, x: number, y: number, cell: number, c: Ink) {
  inkOf(text, (px, py) => {
    for (let j = 0; j < cell; j++) for (let i = 0; i < cell; i++) plate.set(Math.round(x) + px * cell + i, Math.round(y) + py * cell + j, c);
  });
}

/** `text` in lines no wider than `most` cells, as even as they can be. */
export function lines(text: string, most: number): string[] {
  const words = text.split(" ");
  const fit = (wide: number) => {
    const out: string[] = [""];
    for (const w of words) {
      const next = out[out.length - 1] ? `${out[out.length - 1]} ${w}` : w;
      if (width(next) <= wide || !out[out.length - 1]) out[out.length - 1] = next;
      else out.push(w);
    }
    return out;
  };
  const n = fit(most).length;
  for (let wide = 20; wide < most; wide += 2) {
    const f = fit(wide);
    if (f.length === n && f.every((q) => width(q) <= wide)) return f;
  }
  return fit(most);
}

export interface Balloon {
  text: string;
  /** Its middle, and where its tail ends. */
  x: number;
  y: number;
  to?: readonly [number, number];
  /** Pixels a cell, and the widest a line may be, in pixels. */
  cell: number;
  most: number;
}

/** A balloon with its words. Gives back its shape. */
export function balloon(plate: Plate, b: Balloon): Shape {
  if (plate.wordless) return new Shape(0, 0, 0, 0);
  const said = lines(b.text, b.most / b.cell);
  const w = Math.max(...said.map(width)) * b.cell;
  const row = 12 * b.cell;
  const h = said.length * row - 3 * b.cell;
  const shape = bubble(plate, b.x, b.y, w / 2 + 6 * b.cell, h / 2 + 5 * b.cell, b.to, b.text.length);
  plate.fill(shape, PAPER);
  outline(plate, shape, LINE);
  said.forEach((q, k) => letters(plate, q, b.x - (width(q) * b.cell) / 2, b.y - h / 2 - 2 * b.cell + k * row, b.cell, LINE));
  return shape;
}

/** The paper itself: cut by hand, so no side is quite straight; the tail bends to where it is going. */
export function bubble(plate: Plate, x: number, y: number, rx: number, ry: number, to?: readonly [number, number], seed = 0): Shape {
  const pts: Pt[] = [];
  const n = 18;
  for (let k = 0; k < n; k++) {
    const a = (k / n) * Math.PI * 2;
    const [c, s] = [Math.cos(a), Math.sin(a)];
    const q = (v: number) => Math.sign(v) * Math.abs(v) ** 0.55;
    const j = 1 + (rnd(k, seed + 7) - 0.5) * 0.05;
    pts.push([x + q(c) * rx * j, y + q(s) * ry * j]);
  }
  const outlines = [curve(pts)];
  if (to) {
    const [dx, dy] = [to[0] - x, to[1] - y];
    const d = Math.hypot(dx, dy) || 1;
    const [nx, ny] = [-dy / d, dx / d];
    // It leaves the balloon at its edge, wide, and comes to a point.
    const k = Math.min(rx / (Math.abs(dx / d) || 0.001), ry / (Math.abs(dy / d) || 0.001)) * 0.72;
    const [ex, ey] = [x + (dx / d) * k, y + (dy / d) * k];
    const wide = Math.min(9, ry * 0.5);
    const bend = d * 0.06;
    outlines.push(curve([[ex + nx * wide, ey + ny * wide, 1], [(ex + to[0]) / 2 + nx * (wide * 0.45 + bend), (ey + to[1]) / 2 + ny * (wide * 0.45 + bend)], [to[0], to[1], 1], [(ex + to[0]) / 2 + nx * (bend - wide * 0.45), (ey + to[1]) / 2 + ny * (bend - wide * 0.45)], [ex - nx * wide, ey - ny * wide, 1]]));
  }
  return cut(outlines, plate.w, plate.h);
}

/** A line of `c` round a shape, a pixel wide, outside it. */
export function outline(plate: Plate, s: Shape, c: Ink) {
  for (let y = s.y0 - 1; y <= s.y0 + s.h; y++) for (let x = s.x0 - 1; x <= s.x0 + s.w; x++) if (!s.has(x, y) && (s.has(x + 1, y) || s.has(x - 1, y) || s.has(x, y + 1) || s.has(x, y - 1))) plate.set(x, y, c);
}
