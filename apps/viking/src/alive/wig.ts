import { ENEMY } from "@larshansen/pixelkit/palette";
import type { Frame } from "./frames";

// Loki's hair, lock by lock (drawn for order 128's `show/loki.ts`, here since order 129, so the city can wear it too), and a small grid of
// pixels to build a picture on before it is a frame: dots, rows of letters, a turn, a dark line round it.

const E = ENEMY;

/** A picture being built: `w` x `h`, a colour or nothing a pixel. */
export interface Pix {
  w: number;
  h: number;
  c: (string | null)[];
}
export const pix = (w: number, h: number): Pix => ({ w, h, c: Array(w * h).fill(null) });
export function put(p: Pix, x: number, y: number, c: string | null) {
  const X = Math.round(x);
  const Y = Math.round(y);
  if (X >= 0 && X < p.w && Y >= 0 && Y < p.h) p.c[Y * p.w + X] = c;
}
export function fill(p: Pix, x: number, y: number, w: number, h: number, c: string | null) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) put(p, x + i, y + j, c);
}
/** Rows of letters laid at (x, y), each letter a colour of `ink`; "." leaves what is there. */
export const rows = (p: Pix, x: number, y: number, art: readonly string[], ink: Record<string, string>) => art.forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && put(p, x + i, y + j, ink[ch])));

/** The picture turned `deg` clockwise about (ax, ay), that point landing at (bx, by) of a new picture `w` x `h`; `sx`, `sy` stretch it first. */
export function turn(p: Pix, deg: number, ax: number, ay: number, w: number, h: number, bx: number, by: number, sx = 1, sy = 1): Pix {
  const o = pix(w, h);
  const a = (deg * Math.PI) / 180;
  const c = Math.cos(a);
  const s = Math.sin(a);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const u = Math.round(((x - bx) * c + (y - by) * s) / sx + ax);
      const v = Math.round((-(x - bx) * s + (y - by) * c) / sy + ay);
      if (u >= 0 && u < p.w && v >= 0 && v < p.h) o.c[y * w + x] = p.c[v * p.w + u];
    }
  return o;
}
/** The other way round. */
export const flipped = (p: Pix): Pix => ({ ...p, c: p.c.map((_, i) => p.c[i - (i % p.w) + p.w - 1 - (i % p.w)]) });

/** The picture as a frame of runs, a dark line round it (`rim`; none when null). */
export function framed(p: Pix, name: string, rim: string | null = E.line): Frame {
  const { w, h, c: g } = p;
  const o = [...g];
  if (rim)
    for (let y = 0; y < h; y++)
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (g[i]) continue;
        if ((x > 0 && g[i - 1]) || (x + 1 < w && g[i + 1]) || (y > 0 && g[i - w]) || (y + 1 < h && g[i + w])) o[i] = rim;
      }
  const ink: string[] = [];
  const runs: number[] = [];
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; ) {
      const c = o[y * w + x];
      let n = 1;
      while (x + n < w && o[y * w + x + n] === c) n++;
      if (c) {
        let i = ink.indexOf(c);
        if (i < 0) i = ink.push(c) - 1;
        runs.push(x, y, n, i);
        (x0 = Math.min(x0, x)), (y0 = Math.min(y0, y)), (x1 = Math.max(x1, x + n)), (y1 = Math.max(y1, y + 1));
      }
      x += n;
    }
  return { name, runs: Int16Array.from(runs), ink, x0, y0, x1, y1 };
}

/** The wig: how long its locks are up, to the sides and down the back (px from the middle of his head), swept by `lean` (px at a lock's tip). */
export interface Hair {
  up: number;
  side: number;
  down: number;
  lean?: number;
  /** Turned: the locks start here round the star, so no two pictures in a turn have the same ones. */
  turn?: number;
  /** From behind it covers his face and his collar. */
  back?: boolean;
  /** How much larger than his own its locks' tips are (1), how many there are (15), and whether a shorter, teased crop stands over them. */
  big?: number;
  locks?: number;
  teased?: boolean;
}

const LOCKS = 15;
/** The lock that is lime. */
const STREAK = 13;
/** The wig round (cx, cy): a star of teased locks, each with its own dark side and light one, the light from the top left. */
export function wig(p: Pix, cx: number, cy: number, h: Hair) {
  const turned = h.turn ?? 0;
  const all = h.locks ?? LOCKS;
  const streak = Math.round((STREAK / LOCKS) * all);
  const k = h.big ?? 1;
  const most = 26 * k * Math.max(1, h.up / (16 * k), h.side / (18 * k));
  for (let y = 0; y < p.h; y++)
    for (let x = 0; x < p.w; x++) {
      const dy = y - cy;
      const dx = x - cx - ((h.lean ?? 0) * Math.min(1, Math.abs(dy) / (12 * k)) * (dy < 0 ? 1 : -0.6));
      const r = Math.hypot(dx, dy);
      // Further out than any lock reaches.
      if (r > most) continue;
      const a = Math.atan2(dy, dx); // up is negative
      const n = (a / (Math.PI * 2) + 1) * all + turned;
      const lock = Math.floor(n);
      const in01 = n - lock;
      // How far it goes this way: an egg on end, taller up than out, and what hangs down the back.
      const c = Math.cos(a);
      const s = Math.sin(a);
      const tall = s < 0 ? h.up : h.down;
      const far = 1 / Math.sqrt((c * c) / (h.side * h.side) + (s * s) / (tall * tall));
      // Two locks stand over the rest, either side of his parting: the two points of his poster.
      const horn = Math.max(0, 1 - Math.abs(Math.abs(a + Math.PI / 2) - 0.52) / 0.24) * 4.2 * k * (s < 0 ? 1 : 0);
      const tip = 1 - Math.abs(in01 - 0.5) * 2;
      const edge = far * 0.8 + horn + tip * (2.6 + ((lock * 7) % 3)) * k;
      if (r > edge) continue;
      const light = -0.6 * c - 0.8 * s;
      const deep = in01 < 0.2 && r > 4 * k;
      const tone = deep ? (light > 0.45 ? E.magenta : E.plumDark) : in01 < 0.5 ? (light > 0.62 && r > 7 * k ? E.plumLight : light > -0.35 ? E.hotPink : E.magenta) : light > 0.1 ? E.hotPink : E.magenta;
      put(p, x, y, (lock === streak || lock === streak + (all > 20 ? 1 : 0)) && r > 5 * k && !deep ? E.lime : tone);
    }
  // A larger head of it has a second, shorter crop standing over the first, its locks between the first ones' (order 129).
  if (h.teased) wig(p, cx, cy, { ...h, up: h.up * 0.7, side: h.side * 0.66, down: h.down * 0.6, turn: turned + 0.45, locks: all - 4, teased: false });
}
