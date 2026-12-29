import { ctx } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { SHAPES } from "../render/sprite";
import { Shelf } from "./shelf";

// Pictures worked out as pixels and written in one go (order 125, ADR 0103), where they were painted a rectangle at a time: what a canvas is
// told costs far more than what it holds.

/** An opaque colour (#rrggbb) as its pixel's bytes in a canvas's data, low first, as every machine a browser runs on keeps them. */
export const pixel = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return (0xff000000 | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
};
const inks = new Map<string, number>();
/** Each colour's pixel, or 0 where it is see-through: a canvas keeps those multiplied, so they are painted, not written. */
export function inkOf(colour: string) {
  let b = inks.get(colour);
  if (b === undefined) inks.set(colour, (b = /^#[0-9a-f]{6}$/i.test(colour) ? pixel(colour) : 0));
  return b;
}
/** Room for a canvas's pixels; none where a page has none to give (a test's: there all is painted, and the test reads the paint). */
export const room = (g: CanvasRenderingContext2D, w: number, h: number): ImageData | null => {
  const d = g.createImageData?.(w, h);
  return d?.data ? d : null;
};
/** A canvas of these pixels, written in one go. */
export function written(px: Uint32Array, w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const d = room(g, w, h)!;
  new Uint32Array(d.data.buffer).set(px);
  g.putImageData(d, 0, 0);
  return c;
}
/**
 * The recorded shape and its outline worked out as pixels (order 125: a crowd's first frame made four canvases and eighteen copies for each
 * shape in it): the rim within two pixels of the shape, the near-black line within one, the shape. The outline alone and the shape alone are
 * made when they are first wanted, after dark. Null where a colour is see-through or a rectangle lies between pixels: those are painted.
 */
SHAPES.kept = new Shelf();
SHAPES.quick = (rects, colours, x0, y0, w, h, rim) => {
  const n = colours.length;
  const shape = new Uint32Array(w * h);
  const [red, line] = [inkOf(rim), inkOf(ENEMY.line)];
  if (!red || !room(ctx(), 1, 1)) return null;
  for (let i = 0; i < n; i++) {
    const c = inkOf(colours[i]);
    const [x, y, rw, rh] = [rects[i * 4] - x0, rects[i * 4 + 1] - y0, rects[i * 4 + 2], rects[i * 4 + 3]];
    if (!c || x % 1 || y % 1 || rw % 1 || rh % 1 || rw < 0 || rh < 0) return null;
    for (let j = y; j < y + rh; j++) shape.fill(c, j * w + x, j * w + x + rw);
  }
  // Two pixels are left clear all round, so what is looked at beside a pixel of the shape is always in the picture.
  const ring = new Uint32Array(w * h);
  for (let i = 0; i < w * h; i++) if (shape[i]) for (const d of [-2 * w, -w - 1, -w + 1, -2, 2, w - 1, w + 1, 2 * w]) ring[i + d] = red;
  const whole = ring.slice();
  for (let i = 0; i < w * h; i++) if (shape[i]) for (const d of [-w, -1, 0, 1, w]) (whole[i + d] = line), (ring[i + d] = 0);
  for (let i = 0; i < w * h; i++) if (shape[i]) whole[i] = shape[i];
  let [ringed, shaped]: (HTMLCanvasElement | null)[] = [null, null];
  return {
    whole: written(whole, w, h),
    get ring() {
      return (ringed ??= written(ring, w, h));
    },
    get shape() {
      return (shaped ??= written(shape, w, h));
    }
  };
};
