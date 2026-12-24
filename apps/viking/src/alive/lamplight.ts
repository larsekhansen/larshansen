// Lamps and lit windows after dark (order 126, ADR 0104): the shapes their light has in the air and on the ground, for the night's places.
// Each is a `sheet` of `alive/falling.ts`: painted once, a few clean steps, copied.
import { view } from "@larshansen/pixelkit/paint";
import { lay, rnd, sheet, wave, whole, type Top } from "./falling";

type G = CanvasRenderingContext2D;

/** The cone under a hanging or a standing lamp, its lens at the sheet's top middle: brightest at the lens, its sides soft, going out downward. `lens` half the lens, `half` half its foot. */
export function under(key: string, lens: number, half: number, h: number, steps: readonly string[], gone = 0.8): HTMLCanvasElement {
  const n = steps.length;
  return whole(
    sheet(`under ${key} ${lens} ${half} ${h}`, half * 2 + 1, h, steps, (x, y) => {
      const l = y / h;
      const wide = lens + (half - lens) * l ** 0.86;
      const u = Math.abs(x - half) / wide + (wave(y / 9 + (x > half ? 40 : 0), 4) - 0.5) * 0.07;
      if (u >= 1) return 0;
      const k = Math.min(1, (1 - u) * 2.4) * (1 - gone * l ** 0.75) * (0.86 + 0.28 * wave(x / 3.5 + l * 2, 7));
      return Math.min(n, Math.ceil(k * n - 0.3));
    })
  );
}
/** Lays a cone with its lens's middle at a screen point. */
export const hang = (g: G, c: HTMLCanvasElement, x: number, y: number, a = 1, atop = false) => lay(g, c, x - (c.width >> 1), y, a, atop);

/** The pool of a lamp on the ground, seen from the side: half an oval, its top along the ground's edge; brightest at its middle, a ragged rim. */
export function pool(key: string, half: number, deep: number, steps: readonly string[]): HTMLCanvasElement {
  const n = steps.length;
  return whole(
    sheet(`pool ${key} ${half} ${deep}`, half * 2 + 1, deep, steps, (x, y) => {
      const d = Math.hypot((x - half) / half, (y + 0.4) / deep) + (wave(x / 6, 8) - 0.5) * 0.1 + (wave(x / 2.3 + y, 3) - 0.5) * 0.05;
      return d >= 1 ? 0 : Math.ceil((1 - d) ** 0.85 * n);
    })
  );
}
/** Lays a pool under world x `wx` on the ground that is the first under row `wy`; no farther than that ground goes. */
export function poolOn(g: G, ground: readonly Top[], c: HTMLCanvasElement, wx: number, wy: number, a = 1) {
  const half = c.width >> 1;
  let s: Top | undefined;
  for (const q of ground) if (wx >= q.x0 && wx < q.x1 && q.y >= wy && (!s || q.y < s.y)) s = q;
  if (!s) return;
  const x0 = Math.max(wx - half, s.x0);
  const x1 = Math.min(wx + half + 1, s.x1);
  if (x1 <= x0 || x1 < view.camX || x0 > view.camX + view.w) return;
  g.globalAlpha = a;
  g.drawImage(c, x0 - wx + half, 0, x1 - x0, Math.min(c.height, s.deep), Math.round(x0 - view.camX), s.y - view.camY, x1 - x0, Math.min(c.height, s.deep));
  g.globalAlpha = 1;
}

/** Lays a sheet with its corner at a screen point, on the ground alone: never over a hole in it, nor on the air beside it. */
export function onto(g: G, ground: readonly Top[], c: HTMLCanvasElement, sx: number, sy: number, a = 1) {
  if (sx >= view.w || sx + c.width <= 0 || a <= 0) return;
  g.globalAlpha = a;
  for (const s of ground) {
    const x0 = Math.max(sx, s.x0 - view.camX, 0);
    const x1 = Math.min(sx + c.width, s.x1 - view.camX, view.w);
    const y0 = Math.max(sy, s.y - view.camY);
    const y1 = Math.min(sy + c.height, s.y - view.camY + s.deep);
    if (x1 > x0 && y1 > y0) g.drawImage(c, x0 - sx, y0 - sy, x1 - x0, y1 - y0, x0, y0, x1 - x0, y1 - y0);
  }
  g.globalAlpha = 1;
}

/**
 * A lit window laid out on the ground before it, as it is: its bars and whoever stands in it, drawn out and upside down as light throws
 * them, wider the farther it goes. `open(dx, dy)`: whether the window is open to its light there (its own pixels, from its top left).
 */
export function thrownWindow(key: string, w: number, h: number, long: number, spread: number, lean: number, steps: readonly string[], open: (dx: number, dy: number) => boolean): HTMLCanvasElement {
  const off = Math.ceil(spread + Math.max(0, -lean * long));
  const W = Math.ceil(w + spread * 2 + Math.abs(lean) * long);
  const n = steps.length;
  return whole(
    sheet(`thrown ${key}`, W, long, steps, (x, y) => {
      const l = (y + 0.5) / long;
      const wide = w + spread * 2 * l;
      const u = (x + 0.5 - off - lean * y + spread * l) / wide;
      if (u < 0 || u >= 1) return 0;
      const side = Math.min(u, 1 - u) * wide;
      const k = (1 - l) ** 0.7 * n;
      if (!open(Math.floor(u * w), Math.floor((1 - l ** 0.92) * (h - 0.01)))) return k > n * 0.72 ? 1 : 0;
      return Math.max(0, Math.ceil(k - (side < 1 ? 1 : 0) - (rnd(x, y) > 0.88 && l > 0.55 ? 1 : 0)));
    })
  );
}
/** Where a thrown window's own left edge stands in its sheet. */
export const thrownLeft = (long: number, spread: number, lean: number) => Math.ceil(spread + Math.max(0, -lean * long));

/** Snow that falls through a light: single flakes, seen only while they are in it (`inLight`, 0 to 1), in a box on the screen. */
export function flakes(g: G, t: number, key: number, x: number, y: number, w: number, h: number, n: number, colour: string, inLight: (dx: number, dy: number) => number) {
  if (x > view.w || x + w < 0) return;
  g.fillStyle = colour;
  for (let i = 0; i < n; i++) {
    const fall = 0.16 + 0.14 * rnd(i, key + 3);
    const dy = (rnd(i, key + 1) * h + t * fall) % h;
    const dx = (((rnd(i, key) * w + Math.sin(t * 0.017 + i * 2.3) * 3 - dy * 0.12) % w) + w) % w;
    const a = inLight(dx, dy);
    if (a < 0.08) continue;
    g.globalAlpha = Math.min(1, a);
    g.fillRect(Math.round(x + dx), Math.round(y + dy), 1, 1);
  }
  g.globalAlpha = 1;
}
