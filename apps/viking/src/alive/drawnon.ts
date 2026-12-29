import { WATCHED } from "@larshansen/pixelkit/paint";

// A canvas that knows where it has been drawn on (order 145, ADR 0126): so a frame hazes, tints and copies it there and nowhere else, and draws
// nothing beside it.
//
// Most of what a frame lays over a whole canvas falls on nothing: a far layer is hills along the foot of the view and sky over them. A haze and an
// hour's tint are laid `source-atop` and a pass is copied: on a pixel nobody has drawn on none of them does anything. And in many a level more
// than half of what was drawn fell past the view's edge. So the picture is the same, to the pixel.
//
// It is known by asking: a canvas so watched notes the box of each thing drawn on it as it is drawn. A shape whose box is not plain (a path, a
// line of text) counts as the whole canvas; so does everything on a page that cannot say how it is turned (the tests' stand-ins).

type G = CanvasRenderingContext2D;
/** A box in the canvas's own pixels; nothing where it ends before it begins. */
export interface Box {
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
/** What is known of a watched canvas: where it is drawn on, how large it is, and how it is turned (`known`: since it was last turned; `plain`: not aslant). */
interface Watched extends Box {
  W: number;
  H: number;
  known: boolean;
  plain: boolean;
  a: number;
  d: number;
  e: number;
  f: number;
}
const watched = new WeakMap<G, Watched>();
/** The browser's own `fillRect`. */
let fillRect: G["fillRect"];
/** The ways of laying that take away what lies beside what is drawn too (none is used on a watched canvas today). */
const UNBOUND = /^(copy|source-in|source-out|destination-in|destination-atop)$/;

const turn = (g: G, b: Watched) => {
  const m = g.getTransform();
  b.known = true;
  b.plain = !m.b && !m.c;
  (b.a = m.a), (b.d = m.d), (b.e = m.e), (b.f = m.f);
  return m;
};
/** A rectangle is about to be drawn: its place is noted; false where it falls wholly beside the canvas, and need not be. */
function note(g: G, b: Watched, x: number, y: number, w: number, h: number): boolean {
  if (!b.known) turn(g, b);
  if (!b.plain) return all(g, b), true;
  let x0 = b.a * x + b.e;
  let x1 = b.a * (x + w) + b.e;
  let y0 = b.d * y + b.f;
  let y1 = b.d * (y + h) + b.f;
  let t: number;
  // Mirrored, or a size given backwards.
  if (x1 < x0) (t = x0), (x0 = x1), (x1 = t);
  if (y1 < y0) (t = y0), (y0 = y1), (y1 = t);
  if ((x1 <= 0 || y1 <= 0 || x0 >= b.W || y0 >= b.H) && !UNBOUND.test(g.globalCompositeOperation)) return false;
  if (x0 < b.x0) b.x0 = x0;
  if (y0 < b.y0) b.y0 = y0;
  if (x1 > b.x1) b.x1 = x1;
  if (y1 > b.y1) b.y1 = y1;
  return true;
}
const size = (g: G, b: Watched) => void ((b.W = g.canvas.width), (b.H = g.canvas.height));
const all = (g: G, b: Watched) => (size(g, b), (b.x0 = b.y0 = 0), (b.x1 = b.W), void (b.y1 = b.H));

/** The kit's `R`, on a canvas that is watched: some thousand times a frame, so asked and noted in one. */
WATCHED.fill = (g, x, y, w, h, colour) => {
  const b = watched.get(g);
  if (!b) return false;
  if (note(g, b, x, y, w, h)) (g.fillStyle = colour), fillRect.call(g, x, y, w, h);
  return true;
};

/** From here the canvas notes where it is drawn on, until it is wiped whole. */
export function watch(g: G) {
  if (watched.has(g) || typeof g.getTransform !== "function") return;
  const P = CanvasRenderingContext2D.prototype;
  const { clearRect } = P;
  fillRect = P.fillRect;
  const b: Watched = { x0: 0, y0: 0, x1: 0, y1: 0, W: 0, H: 0, known: false, plain: true, a: 1, d: 1, e: 0, f: 0 };
  watched.set(g, b);
  // Whatever stands there already.
  all(g, b);
  const own = g as unknown as Record<string, unknown>;
  for (const k of ["setTransform", "transform", "translate", "scale", "rotate", "restore", "resetTransform"] as const) {
    const f = P[k] as (...a: unknown[]) => unknown;
    own[k] = function (this: G, ...a: unknown[]) {
      b.known = false;
      return f.apply(this, a);
    };
  }
  for (const k of ["fill", "stroke", "fillText", "strokeText", "strokeRect", "putImageData"] as const) {
    const f = P[k] as (...a: unknown[]) => unknown;
    own[k] = function (this: G, ...a: unknown[]) {
      all(g, b);
      return f.apply(this, a);
    };
  }
  const drawImage = P.drawImage as (this: G, s: HTMLCanvasElement, ...a: number[]) => void;
  g.fillRect = (x, y, w, h) => void (note(g, b, x, y, w, h) && fillRect.call(g, x, y, w, h));
  // (Told apart by how many it is given, without gathering them: this too is asked some hundred times a frame.)
  g.drawImage = function (s: HTMLCanvasElement, u: number, v: number, c: number, d: number, x: number, y: number, w: number, h: number) {
    const n = arguments.length;
    if (n === 9) note(g, b, x, y, w, h) && drawImage.call(g, s, u, v, c, d, x, y, w, h);
    else if (n === 3) note(g, b, u, v, s.width, s.height) && drawImage.call(g, s, u, v);
    else if (note(g, b, u, v, c, d)) drawImage.call(g, s, u, v, c, d);
  } as unknown as G["drawImage"];
  // Wiped as it was, all of it: a browser that is told to wipe a canvas whole need not first copy what it is showing of it.
  g.clearRect = (x, y, w, h) => {
    clearRect.call(g, x, y, w, h);
    // (Read anew: a canvas given another size is turned back without a word.)
    turn(g, b);
    size(g, b);
    const whole = b.plain && b.a * x + b.e <= 0 && b.d * y + b.f <= 0 && b.a * (x + w) + b.e > b.W - 0.01 && b.d * (y + h) + b.f > b.H - 0.01;
    if (whole) (b.x0 = b.y0 = Infinity), (b.x1 = b.y1 = -Infinity);
  };
}

/** Where it has been drawn on since it was wiped, in whole pixels of its own; null where nothing has. A canvas nobody watches: all of it. */
export function drawnOn(g: G): Box | null {
  const b = watched.get(g);
  const { width, height } = g.canvas;
  if (!b) return { x0: 0, y0: 0, x1: width, y1: height };
  // An edge between two pixels falls on both.
  const x0 = Math.max(0, Math.floor(b.x0));
  const y0 = Math.max(0, Math.floor(b.y0));
  const x1 = Math.min(width, Math.ceil(b.x1));
  const y1 = Math.min(height, Math.ceil(b.y1));
  return x1 > x0 && y1 > y0 ? { x0, y0, x1, y1 } : null;
}
