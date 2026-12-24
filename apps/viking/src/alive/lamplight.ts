// Lamps and lit windows after dark (order 126, ADR 0104): the shapes their light has in the air and on the ground, for the night's places.
// Each is a `sheet` of `alive/falling.ts`: painted once, a few clean steps, copied.
import { view } from "@larshansen/pixelkit/paint";
import { byColumn, lay, rgba, rnd, sheet, wave, whole, type Top } from "./falling";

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

export interface Washed {
  key: string;
  /** How far one round of the lamps is, and each lamp's middle in it with how much it gives (0 to 1). */
  round: number;
  lamps: readonly (readonly [number, number])[];
  h: number;
  /** The first row of the wall: over it is open air, that takes a cone's light but no shade. */
  wall: number;
  /** Half a full lamp's cone at the sheet's foot. */
  half: number;
  /** From the least to the most. */
  light: readonly string[];
  shade: readonly string[];
  /** The rows at the foot where things stand and walk: the shade there is held to its first `held` steps (none). */
  foot?: number;
  held?: number;
}
/**
 * A long wall with lamps over it: each lamp's cone a clean scallop on the wall, the cold between them deeper toward the top. One round of
 * the lamps, to be laid end to end (`across`).
 */
export function washed(w: Washed): HTMLCanvasElement {
  const S = w.shade.length;
  const L = w.light.length;
  // Each lamp's ragged rim goes by the row, asked once along it.
  const off = byColumn((x) => w.lamps.map(([cx]) => Math.abs(((x - cx + w.round * 1.5) % w.round) - w.round / 2)));
  let row = -1;
  let ragged: number[] = [];
  let wide: number[] = [];
  return sheet(`washed ${w.key}`, w.round, w.h, [...w.shade, ...w.light], (x, y) => {
    const l = y / w.h;
    if (row !== y) (row = y), (ragged = w.lamps.map(([cx]) => (wave(y / 11 + cx, 5) - 0.5) * 0.05)), (wide = w.lamps.map(([, gives]) => 5 + (w.half * (0.45 + 0.55 * gives) - 5) * l ** 0.72));
    let b = 0;
    const away = off(x);
    for (let i = 0; i < away.length; i++) {
      const gives = w.lamps[i][1];
      const u = away[i] / wide[i] + ragged[i];
      if (u < 1) b += gives * Math.min(1, (1 - u) * 2.6) * (1.05 - 0.55 * l);
    }
    if (y < w.wall) return b <= 0.12 ? 0 : S + Math.min(L, Math.max(1, Math.ceil(b * L * 0.7)));
    // The cold on the wall: most under its cornice and in the middle between two lamps.
    const top = 1 - (y - w.wall) / (w.h - w.wall);
    const k = b * 1.25 - 0.3 - 0.62 * top;
    if (k > 0.1) return S + Math.min(L, Math.ceil((k - 0.1) * L * 1.25));
    if (k > -0.02) return 0;
    const cold = Math.min(S, Math.ceil(-k * S * 1.15));
    return w.foot && y > w.h - w.foot ? Math.min(cold, w.held ?? 0) : cold;
  });
}

/** The ground of a night place seen toward him: the moon on its crest, a sheen going down it in uneven bands, then the dark. */
const crest = byColumn((x) => (wave(x / 5, 2) > 0.22 ? 1 : 2));
const lies = byColumn((x) => (wave(x / 23, 3) - 0.5) * 8 + (wave(x / 6, 5) - 0.5) * 3);
export const moonlit = (key: string, moon: readonly [string, number], sheen: string, dark: string, most = 0.34, deep = 110) =>
  sheet(`moonlit ${key}`, 384, deep, [rgba(moon[0], moon[1]), rgba(sheen, most), rgba(sheen, most * 0.66), rgba(sheen, most * 0.34), rgba(dark, 0.14), rgba(dark, 0.28), rgba(dark, 0.42), rgba(dark, 0.54)], (x, y) => {
    if (y < 1) return crest(x);
    const e = y + lies(x);
    const k = e < 5 ? 2 : e < 12 ? 3 : e < 21 ? 4 : e < 31 ? 0 : e < 44 ? 5 : e < 62 ? 6 : e < 86 ? 7 : 8;
    // A stone here and there takes more of it.
    return k > 1 && k < 5 && rnd(Math.floor((x + (Math.floor(y / 5) % 2) * 4) / 8), Math.floor(y / 5) + 9) > 0.8 ? k - 1 || 2 : k;
  });

/** Mist lying low: one long bank, uneven, its top torn. To be laid end to end over a ground, and drifted. */
export const mistBank = (key: string, steps: readonly string[], h: number) => {
  // Noise whose two ends meet: `n` waves in the sheet's length.
  const u = (x: number, n: number, s: number) => wave((x / 320) * n, s) * (1 - x / 320) + wave((x / 320) * n - n, s) * (x / 320);
  const top = byColumn((x) => h * (0.25 + 0.6 * u(x, 7, 3)) - (u(x, 31, 5) - 0.5) * 5);
  return sheet(`mist bank ${key}`, 320, h, steps, (x, y) => {
    const k = (y - top(x)) / (h * 0.55);
    return k <= 0 ? 0 : Math.min(steps.length, Math.ceil(k * steps.length * (0.7 + 0.5 * u(x, 17, 9 + (y >> 2)))));
  });
};
/** The same mist where a lamp stands in it: a low, ragged cloud of the lamp's own colour. */
export const mistBy = (key: string, steps: readonly string[], half: number, h: number) =>
  whole(
    sheet(`mist by ${key} ${half}`, half * 2 + 1, h, steps, (x, y) => {
      const d = Math.hypot((x - half) / half, (h - y) / h) + (wave(x / 7 + y / 3, 4) - 0.5) * 0.34 + (wave(x / 3, y + 2) - 0.5) * 0.12;
      return d >= 1 ? 0 : Math.ceil((1 - d) * steps.length);
    })
  );
