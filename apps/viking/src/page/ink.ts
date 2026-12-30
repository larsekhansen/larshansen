// How a page of the story is drawn (order 147, ADR 0133). A plate is a grid of whole pixels, a CSS pixel or so each, a good deal finer than a
// level's art pixels; everything on it is a shape with a soft outline cut out of it with a hard edge: no pixel is ever half one thing and half
// another, so it is the same world as the game's, seen closer. No canvas is needed to draw on it, so the tests and the sheets draw what the phone does.

/** A colour as a canvas keeps it: alpha, blue, green, red, a byte each. 0 is nothing. */
export type Ink = number;
/** A point of an outline. With a third number that is not 0 it is a corner; without, the line goes softly through it. */
export type Pt = readonly [number, number, number?];
/** What a shape is filled with: one colour, or one for each pixel (0 leaves what is there). */
export type Fill = Ink | ((x: number, y: number) => Ink);

export const hex = (c: string): Ink => (0xff000000 | (parseInt(c.slice(5, 7), 16) << 16) | (parseInt(c.slice(3, 5), 16) << 8) | parseInt(c.slice(1, 3), 16)) >>> 0;
/** `t` of the way from `a` to `b`. */
export function mix(a: Ink, b: Ink, t: number): Ink {
  const [r, g, u] = [a & 255, (a >>> 8) & 255, (a >>> 16) & 255];
  return (0xff000000 | (Math.round(u + (((b >>> 16) & 255) - u) * t) << 16) | (Math.round(g + (((b >>> 8) & 255) - g) * t) << 8) | Math.round(r + ((b & 255) - r) * t)) >>> 0;
}
/** The same number, 0 to 1, for the same two numbers, every time. */
export function rnd(a: number, b = 0): number {
  let h = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263)) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
}
/** A soft wander between -1 and 1 along `x`. */
export function wander(x: number, seed = 0): number {
  const i = Math.floor(x);
  const f = x - i;
  const s = f * f * (3 - 2 * f);
  return (rnd(i, seed) * (1 - s) + rnd(i + 1, seed) * s) * 2 - 1;
}
export const clamp = (v: number, lo = 0, hi = 1) => (v < lo ? lo : v > hi ? hi : v);

const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);
/** Whether pixel (x, y) is among the share `t` of a dithered field. */
export const dither = (x: number, y: number, t: number) => t > BAYER[(y & 3) * 4 + (x & 3)];
/** A ramp's tone at `t` (0 the first, 1 the last), each step dithered into the next over `soft` of its width. */
export function tone(ramp: readonly Ink[], t: number, x: number, y: number, soft = 0.35): Ink {
  const at = clamp(t) * (ramp.length - 1);
  const i = Math.floor(at);
  if (i >= ramp.length - 1) return ramp[ramp.length - 1];
  const f = (at - i - 0.5) / Math.max(0.001, soft) + 0.5;
  return dither(x, y, f) ? ramp[i + 1] : ramp[i];
}

/** A line through its points, `closed` or not: soft through each but the corners. */
export function curve(pts: readonly Pt[], closed = true, fine = 7): [number, number][] {
  const n = pts.length;
  if (n < 3) return pts.map((p) => [p[0], p[1]]);
  const at = (i: number) => pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))];
  const out: [number, number][] = [];
  for (let i = 0; i < (closed ? n : n - 1); i++) {
    const b = at(i);
    const c = at(i + 1);
    const a = b[2] ? b : at(i - 1);
    const d = c[2] ? c : at(i + 2);
    const steps = Math.max(1, Math.min(24, Math.round((Math.hypot(c[0] - b[0], c[1] - b[1]) * fine) / 40) + 2));
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (p: number, q: number, r: number, s: number) => 0.5 * (2 * q + (r - p) * t + (2 * p - 5 * q + 4 * r - s) * t2 + (3 * q - p - 3 * r + s) * t3);
      out.push([f(a[0], b[0], c[0], d[0]), f(a[1], b[1], c[1], d[1])]);
    }
  }
  if (!closed) out.push([pts[n - 1][0], pts[n - 1][1]]);
  return out;
}

/** A shape on a plate: which pixels are in it, within its own box. */
export class Shape {
  constructor(readonly x0: number, readonly y0: number, readonly w: number, readonly h: number, readonly a: Uint8Array = new Uint8Array(Math.max(0, w * h))) {}
  /** The first pixel of each row that can be in it and the one after the last, where that is known: a hair on its slant is a small part of its box. */
  from: Int32Array | null = null;
  to: Int32Array | null = null;
  has(x: number, y: number): boolean {
    const i = x - this.x0;
    const j = y - this.y0;
    return i >= 0 && j >= 0 && i < this.w && j < this.h && this.a[j * this.w + i] !== 0;
  }
  each(f: (x: number, y: number) => void) {
    for (let j = 0; j < this.h; j++) for (let i = 0; i < this.w; i++) if (this.a[j * this.w + i]) f(this.x0 + i, this.y0 + j);
  }
  or = (o: Shape): Shape => {
    if (!o.w || !o.h) return this;
    if (!this.w || !this.h) return o;
    const [x0, y0] = [Math.min(this.x0, o.x0), Math.min(this.y0, o.y0)];
    const s = new Shape(x0, y0, Math.max(this.x0 + this.w, o.x0 + o.w) - x0, Math.max(this.y0 + this.h, o.y0 + o.h) - y0);
    for (let j = 0; j < this.h; j++) s.a.set(this.a.subarray(j * this.w, (j + 1) * this.w), (this.y0 - y0 + j) * s.w + this.x0 - x0);
    for (let j = 0; j < o.h; j++) {
      const at = (o.y0 - y0 + j) * s.w + o.x0 - x0;
      const from = j * o.w;
      for (let k = 0; k < o.w; k++) if (o.a[from + k]) s.a[at + k] = 1;
    }
    return s;
  };
  private kept(o: Shape, want: 0 | 1): Shape {
    const s = new Shape(this.x0, this.y0, this.w, this.h, want ? undefined : this.a.slice());
    const [x0, x1] = [Math.max(this.x0, o.x0), Math.min(this.x0 + this.w, o.x0 + o.w)];
    for (let y = Math.max(this.y0, o.y0); y < Math.min(this.y0 + this.h, o.y0 + o.h); y++) {
      const at = (y - this.y0) * this.w - this.x0;
      const from = (y - o.y0) * o.w - o.x0;
      for (let x = x0; x < x1; x++) if (o.a[from + x]) s.a[at + x] = want ? this.a[at + x] : 0;
    }
    return s;
  }
  and = (o: Shape) => this.kept(o, 1);
  not = (o: Shape) => this.kept(o, 0);
  /** How many pixels are in it. */
  get size() {
    let n = 0;
    for (const v of this.a) if (v) n++;
    return n;
  }
}

/** The pixels whose middles are inside any of the outlines (each closed), cut to a box. */
export function cut(given: readonly (readonly (readonly [number, number])[])[], w: number, h: number): Shape {
  // (All of them the same way round, so two that overlap are one shape and not a hole.)
  const outlines = given.map((o) => (o.reduce((n, [x, y], k) => n + x * o[(k + 1) % o.length][1] - o[(k + 1) % o.length][0] * y, 0) < 0 ? [...o].reverse() : o));
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const o of outlines)
    for (const [x, y] of o) {
      if (x < x0) x0 = x;
      if (x > x1) x1 = x;
      if (y < y0) y0 = y;
      if (y > y1) y1 = y;
    }
  x0 = Math.max(0, Math.floor(x0));
  y0 = Math.max(0, Math.floor(y0));
  x1 = Math.min(w, Math.ceil(x1) + 1);
  y1 = Math.min(h, Math.ceil(y1) + 1);
  if (!(x1 > x0 && y1 > y0)) return new Shape(0, 0, 0, 0);
  const s = new Shape(x0, y0, x1 - x0, y1 - y0);
  const rows: number[][] = Array.from({ length: s.h }, () => []);
  for (const o of outlines)
    for (let i = 0; i < o.length; i++) {
      const [ax, ay] = o[i];
      const [bx, by] = o[(i + 1) % o.length];
      if (ay === by) continue;
      const up = ay > by;
      const [tx, ty, ux, uy] = up ? [bx, by, ax, ay] : [ax, ay, bx, by];
      const k = (ux - tx) / (uy - ty);
      for (let y = Math.max(0, Math.ceil(ty - 0.5 - y0)); y < s.h; y++) {
        const m = y + y0 + 0.5;
        if (m >= uy) break;
        // The way the edge goes is kept in the number's sign of zero-free pair: x, then +1 or -1.
        rows[y].push(tx + (m - ty) * k, up ? -1 : 1);
      }
    }
  const [first, last] = [new Int32Array(s.h).fill(s.w), new Int32Array(s.h)];
  (s.from = first), (s.to = last);
  for (let y = 0; y < s.h; y++) {
    const r = rows[y];
    // In order from the left (there are few of them: put in place one by one).
    for (let i = 2; i < r.length; i += 2) {
      const [x, d] = [r[i], r[i + 1]];
      let k = i - 2;
      for (; k >= 0 && r[k] > x; k -= 2) (r[k + 2] = r[k]), (r[k + 3] = r[k + 1]);
      (r[k + 2] = x), (r[k + 3] = d);
    }
    let wind = 0;
    for (let i = 0; i + 2 < r.length; i += 2) {
      wind += r[i + 1];
      if (!wind) continue;
      const from = Math.max(0, Math.ceil(r[i] - 0.5 - x0));
      const to = Math.min(s.w, Math.ceil(r[i + 2] - 0.5 - x0));
      if (to <= from) continue;
      s.a.fill(1, y * s.w + from, y * s.w + to);
      if (from < first[y]) first[y] = from;
      if (to > last[y]) last[y] = to;
    }
  }
  return s;
}

/** A picture's pixels, and the part of it that is being drawn in. */
export class Plate {
  readonly px: Uint32Array;
  /** Only pixels in here are drawn (a frame of the page); all of them while it is null. */
  within: Shape | null = null;
  /** A page can be looked at with every word taken out of it: if the story does not come through then, it is the drawing that is wrong. */
  wordless = false;
  constructor(readonly w: number, readonly h: number, ground: Ink = 0) {
    this.px = new Uint32Array(w * h);
    if (ground) this.px.fill(ground);
  }
  set(x: number, y: number, c: Ink) {
    if (c && x >= 0 && y >= 0 && x < this.w && y < this.h && (!this.within || this.within.has(x, y))) this.px[y * this.w + x] = c;
  }
  at(x: number, y: number): Ink {
    return x >= 0 && y >= 0 && x < this.w && y < this.h ? this.px[y * this.w + x] : 0;
  }
  /** Fills a shape, only where it is in `clip` when one is given. */
  fill(s: Shape, f: Fill, clip?: Shape | null) {
    const { within } = this;
    let x0 = Math.max(0, s.x0);
    let x1 = Math.min(this.w, s.x0 + s.w);
    let y0 = Math.max(0, s.y0);
    let y1 = Math.min(this.h, s.y0 + s.h);
    for (const c of [clip, within]) if (c) [x0, x1, y0, y1] = [Math.max(x0, c.x0), Math.min(x1, c.x0 + c.w), Math.max(y0, c.y0), Math.min(y1, c.y0 + c.h)];
    const { a } = s;
    const [ca, wa] = [clip?.a, within?.a];
    for (let y = y0; y < y1; y++) {
      const row = (y - s.y0) * s.w - s.x0;
      const at = y * this.w;
      const cr = clip ? (y - clip.y0) * clip.w - clip.x0 : 0;
      const wr = within ? (y - within.y0) * within.w - within.x0 : 0;
      const [f0, f1] = s.from && s.to ? [Math.max(x0, s.x0 + s.from[y - s.y0]), Math.min(x1, s.x0 + s.to[y - s.y0])] : [x0, x1];
      for (let x = f0; x < f1; x++) {
        if (!a[row + x] || (ca && !ca[cr + x]) || (wa && !wa[wr + x])) continue;
        const c = typeof f === "number" ? f : f(x, y);
        if (c) this.px[at + x] = c;
      }
    }
  }
  /** The pixels of `s` within `deep` of its edge on the side (dx, dy) looks to: the light on it, or its shade. */
  edge(s: Shape, dx: number, dy: number, deep: number | ((x: number, y: number) => number), f: Fill, clip?: Shape | null) {
    const len = Math.hypot(dx, dy) || 1;
    const [ux, uy] = [dx / len, dy / len];
    const most = typeof deep === "number" ? deep : 0;
    const out = new Shape(s.x0, s.y0, s.w, s.h);
    const { a, w, h } = s;
    // The steps toward the light, as whole pixels, once for all of them.
    const steps = Math.ceil(most || 64);
    const [sx, sy] = [ux, uy].map((n) => Int32Array.from({ length: steps + 1 }, (_, k) => Math.round(n * k)));
    for (let j = 0; j < h; j++)
      for (let i = 0, at = j * w; i < w; i++, at++) {
        if (!a[at]) continue;
        const d = Math.min(steps, most || (deep as (x: number, y: number) => number)(s.x0 + i, s.y0 + j));
        for (let k = 1; k <= d; k++) {
          const p = i + sx[k];
          const q = j + sy[k];
          if (p < 0 || q < 0 || p >= w || q >= h || !a[q * w + p]) {
            out.a[at] = 1;
            break;
          }
        }
      }
    this.fill(out, f, clip);
    return out;
  }
}

/** A place on a plate to draw from: where its (0, 0) is, how large, how far turned, and mirrored or not. */
export class Pen {
  private readonly m: readonly [number, number, number, number, number, number];
  constructor(readonly plate: Plate, x: number, y: number, readonly s = 1, readonly turn = 0, readonly flip = false, m?: readonly [number, number, number, number, number, number]) {
    const [c, n] = [Math.cos(turn) * s, Math.sin(turn) * s];
    this.m = m ?? (flip ? [-c, -n, -n, c, x, y] : [c, n, -n, c, x, y]);
  }
  at(x: number, y: number): [number, number] {
    const m = this.m;
    return [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]];
  }
  /** A pen whose (0, 0) is this one's (x, y), turned and sized from this one. */
  from(x: number, y: number, s = 1, turn = 0, flip = false): Pen {
    const m = this.m;
    const [c, n] = [Math.cos(turn) * s, Math.sin(turn) * s];
    const k = flip ? [-c, -n, -n, c] : [c, n, -n, c];
    const [ox, oy] = this.at(x, y);
    return new Pen(this.plate, 0, 0, this.s * s, 0, this.flip !== flip, [m[0] * k[0] + m[2] * k[1], m[1] * k[0] + m[3] * k[1], m[0] * k[2] + m[2] * k[3], m[1] * k[2] + m[3] * k[3], ox, oy]);
  }
  /** The same place, with up turned to down: a head that lies on its crown. */
  mirrored(): Pen {
    const m = this.m;
    return new Pen(this.plate, 0, 0, this.s, 0, !this.flip, [m[0], m[1], -m[2], -m[3], m[4], m[5]]);
  }
  /** The shape inside a soft line through the points (or through each of several). */
  shape(...outlines: readonly (readonly Pt[])[]): Shape {
    return cut(outlines.map((o) => curve(o, true, 7 * this.s).map(([x, y]) => this.at(x, y))), this.plate.w, this.plate.h);
  }
  /** The shape of straight edges between the points. */
  flat(...outlines: readonly (readonly Pt[])[]): Shape {
    return cut(outlines.map((o) => o.map(([x, y]) => this.at(x, y))), this.plate.w, this.plate.h);
  }
  oval(x: number, y: number, rx: number, ry = rx, turn = 0): Shape {
    const [c, n] = [Math.cos(turn), Math.sin(turn)];
    const pts: [number, number][] = [];
    for (let k = 0; k < 28; k++) {
      const [u, v] = [Math.cos((k / 28) * Math.PI * 2) * rx, Math.sin((k / 28) * Math.PI * 2) * ry];
      pts.push(this.at(x + u * c - v * n, y + u * n + v * c));
    }
    return cut([pts], this.plate.w, this.plate.h);
  }
  /** Fills a soft shape and gives it back. */
  fill(pts: readonly Pt[], f: Fill, clip?: Shape | null): Shape {
    const s = this.shape(pts);
    this.plate.fill(s, f, clip);
    return s;
  }
  /**
   * A stroke along the points, as wide as `w` says (units; one number, or its start, middle and end, or a function of how far along), never thinner
   * than a pixel while it is there at all.
   */
  stroke(pts: readonly Pt[], w: number | readonly [number, number, number] | ((t: number) => number), f: Fill, clip?: Shape | null): Shape {
    const line = curve(pts, false, 7 * this.s).map(([x, y]) => this.at(x, y));
    const wide = typeof w === "number" ? () => w : typeof w === "function" ? w : (t: number) => (t < 0.5 ? w[0] + (w[1] - w[0]) * Math.sin(t * Math.PI) : w[2] + (w[1] - w[2]) * Math.sin(t * Math.PI));
    let len = 0;
    const far = line.map((p, i) => (len += i ? Math.hypot(p[0] - line[i - 1][0], p[1] - line[i - 1][1]) : 0));
    const [left, right]: [number, number][][] = [[], []];
    line.forEach((p, i) => {
      const a = line[Math.max(0, i - 1)];
      const b = line[Math.min(line.length - 1, i + 1)];
      const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const r = Math.max(0.28, (wide(len ? far[i] / len : 0) * this.s) / 2);
      const [nx, ny] = [(-(b[1] - a[1]) / d) * r, ((b[0] - a[0]) / d) * r];
      left.push([p[0] + nx, p[1] + ny]);
      right.push([p[0] - nx, p[1] - ny]);
    });
    const s = cut([[...left, ...right.reverse()]], this.plate.w, this.plate.h);
    // The thin parts: a pixel for each step of the line, so a hair is never broken.
    for (let i = 1; i < line.length; i++) {
      const n = Math.max(1, Math.ceil(Math.max(Math.abs(line[i][0] - line[i - 1][0]), Math.abs(line[i][1] - line[i - 1][1]))));
      for (let k = 0; k <= n; k++) {
        if (wide(len ? (far[i - 1] + ((far[i] - far[i - 1]) * k) / n) / len : 0) <= 0) continue;
        const [x, y] = [Math.floor(line[i - 1][0] + ((line[i][0] - line[i - 1][0]) * k) / n) - s.x0, Math.floor(line[i - 1][1] + ((line[i][1] - line[i - 1][1]) * k) / n) - s.y0];
        if (x < 0 || y < 0 || x >= s.w || y >= s.h) continue;
        s.a[y * s.w + x] = 1;
        if (s.from && x < s.from[y]) s.from[y] = x;
        if (s.to && x >= s.to[y]) s.to[y] = x + 1;
      }
    }
    this.plate.fill(s, f, clip);
    return s;
  }
}

/** The outline of a tuft: along the open line `root`, `n` points standing out of it by `long` (0 to 1 along it), each leaning `lean` of its length onward. Closed by the way back along the root. */
export function tuft(root: readonly Pt[], n: number, long: (t: number, k: number) => number, lean = 0.8): Pt[] {
  const line = curve(root, false, 10);
  const at = (t: number) => {
    const k = clamp(t) * (line.length - 1);
    const i = Math.min(line.length - 2, Math.floor(k));
    const f = k - i;
    return [line[i][0] + (line[i + 1][0] - line[i][0]) * f, line[i][1] + (line[i + 1][1] - line[i][1]) * f, line[i + 1][0] - line[i][0], line[i + 1][1] - line[i][1]] as const;
  };
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    const [x, y] = at(k / n);
    const [mx, my, dx, dy] = at((k + 0.55) / n);
    const d = Math.hypot(dx, dy) || 1;
    const l = long((k + 0.5) / n, k);
    out.push([x, y, 1], [mx + ((dy / d) * 1 + (dx / d) * lean) * l, my + ((-dx / d) * 1 + (dy / d) * lean) * l, 1]);
  }
  const [ex, ey] = at(1);
  out.push([ex, ey, 1]);
  return out;
}
