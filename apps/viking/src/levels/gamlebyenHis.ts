import { TILE } from "@larshansen/pixelkit/config";
import { R, TINT, ctx, mix, target, view } from "@larshansen/pixelkit/paint";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { DRESSED, FADE, hourOf, since, standsNow } from "../alive/dressed";
import { band, egg, fell, lift, line, near, shape, tones, upright, within, type Paint, type XY } from "../alive/easel";
import { glow, lay, mirror, ripplesSoon, sheet, soon, stepsOf, whole } from "../alive/falling";
import type { Frame } from "../alive/frames";
import { Shelf, letGo } from "../alive/shelf";
import type { LevelDef } from "./types";

// What Loki has done to Gamlebyen (order 143, ADR 0122): a fair in the ruins, lit, all through the old town by night. At each flag one ride goes dark, and
// what is left when his lamps are out is a thing the town really had, of the same shape: a church's carved portal, a horse mill, a crane somebody walks
// in. The sky goes with them, from one lit by a fair to one full of stars.

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
type Worn = ReturnType<NonNullable<LevelDef["art"]["dressed"]>>[number];
type Pix = ReturnType<His["pix"]>;
const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};

// --- The night's own colours -------------------------------------------------------------------------------------------------------------------------------

/**
 * The rides are drawn over their layer's haze and its night, for their lamps to shine; so what is not lit on them is given the hour's colour here, as it
 * is painted. A player may choose another hour, and then it is that one's (`hourOf`).
 */
const TINTS = Object.fromEntries((["day", "evening", "night", "twilight"] as const).map((p) => {
  const t = TINT[p]?.match(/[\d.]+/g)?.map(Number);
  return [p, t ? { c: "#" + t.slice(0, 3).map((v) => v.toString(16).padStart(2, "0")).join(""), a: t[3] } : { c: "#000000", a: 0 }];
})) as Record<Phase, { c: string; a: number }>;
/** A colour as the hour has it; `k`: how much of the hour's dark lies on it. */
const night = (c: string, k = 1) => mix(c, TINTS[hourOf()].c, TINTS[hourOf()].a * k);

const BULB = "#fff3d2";
/** His pink as it is painted on wood and cloth: softer than the neon an enemy has. */
const PINK = ["#6c1c58", "#b43484", "#ee58a8", "#ff8ac8", "#ffc8e4"] as const;
const LIMES = ["#4c6c14", "#84b41c", "#b8e43c", "#dcf884", "#f6ffd0"] as const;
const TAR = ["#2c2830", "#453d42", "#62564f", "#857567", "#b3a48f"] as const;
const STONE = ["#3c4048", "#5a606a", "#7d848e", "#a4abb2", "#d2d6d8"] as const;
const SHINGLE = ["#33353e", "#4b4e58", "#686c74", "#8b9096", "#bcc2c4"] as const;
const MOON = "#a9bbee";

// --- The sky over the fair -------------------------------------------------------------------------------------------------------------------------------

/** The light of a whole fair on the air over it, from the ground up: the steps of one sheet. */
const DOME = ["rgba(255, 128, 176, 0.62)", "rgba(240, 104, 168, 0.54)", "rgba(214, 88, 162, 0.47)", "rgba(184, 76, 158, 0.40)", "rgba(152, 66, 152, 0.34)", "rgba(120, 58, 142, 0.27)", "rgba(92, 50, 130, 0.2)", "rgba(70, 44, 116, 0.13)", "rgba(56, 38, 102, 0.07)"] as const;
const DOME_H = 330;
/** Which step of it a place has: 0 none. `x` across the view, `y` down the sheet. */
function domeAt(x: number, y: number, w: number): number {
  const up = 1 - y / DOME_H;
  const side = Math.abs(x / w - 0.5) * 0.5;
  const soft = Math.sin(x * 0.045 + y * 0.03) * 0.012 + Math.sin(x * 0.017 - y * 0.05 + 2) * 0.016;
  const d = up + side * side * 0.8 + soft + ((x + y * 2) % 4 === 0 ? 0.02 : (x * 2 + y) % 4 === 1 ? -0.016 : 0);
  return d >= 1 ? 0 : Math.max(1, Math.ceil(Math.max(0, d) * DOME.length));
}
/** The steps a flag's part of it takes to go down. */
const DOWN = 64;
/** The stars that were there all the time: many small, few bright, and the Milky Way across them, dark lanes in it. */
const STARS = ["rgba(150, 168, 226, 0.13)", "rgba(168, 184, 236, 0.24)", "rgba(186, 200, 244, 0.5)", "rgba(224, 232, 255, 0.86)"] as const;
const STARS_H = 330;
function starAt(x: number, y: number): number {
  const h = rnd(x * 3 + 7, y);
  // How near the river's middle, across it; it leans over the sky and has shoals in it.
  const off = (x * 0.52 + y - 176 + Math.sin(x * 0.021) * 16) / 46;
  const river = Math.exp(-off * off) * (0.72 + 0.28 * Math.sin(x * 0.05 + y * 0.031) * Math.sin(y * 0.063 - x * 0.02)) - (Math.abs(off + 0.16 + Math.sin(x * 0.04) * 0.2) < 0.2 ? 0.42 : 0);
  const thin = Math.min(1, (STARS_H - y) / 130);
  if (h < (0.0012 + 0.0026 * Math.max(0, river)) * thin) return 4;
  if (h < (0.006 + 0.022 * Math.max(0, river)) * thin) return 3;
  const grain = (rnd(x >> 1, (y >> 1) + 400) - 0.5) * 0.34;
  const k = river * thin + grain;
  return k > 0.74 ? 2 : k > 0.42 ? 1 : 0;
}
/** Laid at (x, y) of the screen, `a` of it: a sheet painted once, or where there is no page to paint one for (the tests), pixel by pixel. */
function laid(name: string, w: number, h: number, steps: readonly string[], at: (x: number, y: number) => number, x: number, y: number, a: number) {
  if (a <= 0.004) return;
  const g = ctx();
  if (typeof document !== "undefined") return lay(g, sheet(name, w, h, steps, at), x, y, a, false);
  g.globalAlpha = a;
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const n = at(i, j); if (n) (g.fillStyle = steps[n - 1]), g.fillRect(x + i, y + j, 1, 1); }
  g.globalAlpha = 1;
}
/**
 * The sky over the town: a fair's light on the air, a seventh of it gone down at each flag, and the stars it hid. What is left of the fair is reckoned
 * from the flags alone.
 */
export const fairSky = (flags: readonly (readonly [x: number, y: number])[]): ReturnType<NonNullable<LevelDef["art"]["overhead"]>> => {
  let here = true;
  const footAt = () => Math.min(view.h * 0.62, 226 - view.camY);
  const dome = (b: number, a: number) => {
    const g = ctx();
    if (b <= 0 || a <= 0) return;
    g.fillStyle = `rgba(34, 22, 62, ${(0.78 * b ** 0.8 * a).toFixed(3)})`;
    g.fillRect(0, 0, view.w, view.h);
    const foot = footAt();
    laid("the fair on the sky", view.w, DOME_H, DOME, (x, y) => domeAt(x, y, view.w), 0, Math.round(foot - DOME_H * (0.42 + 0.58 * b)), (0.2 + b * 0.8) * a);
  };
  // Between two flags nothing in it changes: its three layers are then one picture, and a frame copies that.
  let one: CanvasRenderingContext2D | null = null;
  let [made, last] = ["", ""];
  const asOne = (key: string, draw: () => void) => {
    const again = key === last;
    last = key;
    if (!again || typeof document === "undefined") return draw();
    if (made !== key) {
      one ??= document.createElement("canvas").getContext("2d")!;
      Object.assign(one.canvas, { width: view.w, height: view.h });
      const to = ctx();
      target(one);
      draw();
      target(to);
      made = key;
    }
    ctx().drawImage(one!.canvas, 0, 0);
  };
  return {
    draw() {
      if (!here) return false;
      const ages = flags.map(([x, y], i) => since(i, x, y));
      const gone = (f: (age: number) => number) => ages.reduce((n, a) => n + (a < 0 ? 0 : f(a)), 0) / ages.length;
      const b = 1 - gone((a) => Math.min(1, a / (view.reduced ? FADE : DOWN)));
      const stars = () => laid("the stars it hid", view.w, STARS_H, STARS, starAt, 0, 0, (1 - b) ** 1.4);
      if (b > 0 && !view.reduced && ages.every((a) => a < 0 || a >= DOWN)) return asOne(`${b.toFixed(4)} ${view.w} ${view.h} ${footAt()}`, () => (stars(), dome(b, 1))), true;
      stars();
      if (!view.reduced) return dome(b, 1), true;
      // Nothing sinks: the one sky fades and the next is there.
      const [to, from] = [1 - gone(() => 1), 1 - gone((a) => (a >= FADE ? 1 : 0))];
      const f = from > to ? (from - b) / (from - to) : 1;
      dome(from, from > to ? 1 - f : 0);
      dome(to, f);
      return true;
    },
    // (The stars are first seen as the first flag goes: a strip of them a frame until then.)
    ahead: () => void (here && typeof document !== "undefined" && soon(sheet("the stars it hid", view.w, STARS_H, STARS, starAt))),
    hour: (now) => void (here = now)
  };
};

const SIDE = 0.56;

// --- Pictures: each asked for with its lamps on or off ---------------------------------------------------------------------------------------------------

interface Easel {
  p: Pix;
  k: number;
  on: boolean;
  poly(q: readonly XY[], c: Paint): void;
  bar(a: XY, b: XY, w: number, c: string): void;
  disc(u: number, v: number, r: number, c: Paint, ry?: number): void;
  band(q: readonly XY[], half: (s: number, of: number) => number, c: (s: number, t: number, of: number) => string | null): void;
  /** Where a place is in the picture's own pixels. */
  px(u: number, v: number): XY;
  /** A lamp: bright, or a bead of dark glass. */
  dot(u: number, v: number, c?: string): void;
  /** Unlit: the hour's own. */
  n(c: string, k?: number): string;
  /** Lit by the lamps near it, while they burn. */
  w(c: string, k?: number): string;
}
type Box = readonly [left: number, bottom: number, right: number, top: number];
interface Picture {
  /** The picture as pixels, new each time: for one pressed from another. */
  pixels(on?: boolean): Pix;
  /** Its making, a step a frame. */
  ahead(on?: boolean): readonly Step[];
  frame(on?: boolean): Frame;
  at(x: number, y: number, on?: boolean): void;
  box: Box;
  /** How it is painted: for one that stands, small, in another. */
  draw(e: Easel): void;
}
interface How {
  /** How large on its side, against upright. */
  side?: number;
  rim?: string | null;
  /**
   * How high over its foot the light of its lamps begins to fail, and how much of the night is there at the foot: what runs, falls and lies on the street
   * is read against the lower part of a ride.
   */
  low?: readonly [up: number, dark: number];
  /** The same for one that is dark: nothing lights it from below, and a moonlit stone in the street is to stand out from it. */
  deep?: readonly [up: number, dark: number];
}
const rect = (l: number, b: number, r: number, t: number): XY[] => [[l, b], [r, b], [r, t], [l, t]];

/** A picture by its name: its pixels are asked for the first time it is laid down, or some frames before that (`ahead`). */
interface Made {
  name: string;
  make(): Pix;
  rim: string | null;
}
/** Pictures half made. */
const halves = new Shelf<string, Pix>();
const painted = new Shelf<string, HTMLCanvasElement>(letGo);
const inks = new Map<string, number>();
/** A colour, `#rrggbb`, as a canvas has it in its memory. */
const inkOf = (c: string) => {
  let n = inks.get(c);
  if (n === undefined) {
    const v = Number.parseInt(c.slice(1), 16);
    inks.set(c, (n = (0xff000000 | ((v & 255) << 16) | (v & 0xff00) | (v >> 16)) >>> 0));
  }
  return n;
};
/**
 * A picture on a canvas of its own, a dark line round it as `framed` draws it, written pixel by pixel: 45,000 px laid as rectangles, as a frame is
 * (`stamp`), were a first sight of 13 ms (ADR 0103).
 */
function canvasOf({ name, make, rim }: Made): HTMLCanvasElement {
  const seen = painted.get(name);
  if (seen) return seen;
  const { w, h, c: px } = halves.get(name) ?? make();
  halves.delete(name);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const data = g.createImageData(w, h);
  const to = new Uint32Array(data.data.buffer);
  const edge = rim ? inkOf(rim) : 0;
  for (let y = 0, i = 0; y < h; y++)
    for (let x = 0; x < w; x++, i++) {
      const own = px[i];
      if (own) to[i] = inkOf(own);
      else if (rim && ((x > 0 && px[i - 1]) || (x + 1 < w && px[i + 1]) || (y > 0 && px[i - w]) || (y + 1 < h && px[i + w]))) to[i] = edge;
    }
  g.putImageData(data, 0, 0);
  painted.set(name, c);
  return c;
}
/** One frame's share of what is painted ahead; `DONE` where it is there already: ask the next. */
const DONE = "done";
type Step = () => void | typeof DONE;
/** A picture made ahead: a large one its pixels in one frame, its canvas in the next; a small one in one. Where there is no page (the tests), nothing. */
const steps = (of: () => Made, large: boolean): Step[] =>
  [...(large ? [(m: Made) => void (halves.has(m.name) || halves.set(m.name, m.make()))] : []), (m: Made) => void canvasOf(m)].map((f) => () => {
    if (typeof document === "undefined") return DONE;
    const m = of();
    return painted.has(m.name) ? DONE : f(m);
  });
/**
 * What stands still, one picture of all its parts (a frame that lays thirty pieces costs a millisecond): laid together the first time it stands so, and
 * copied after that. `half` px to each side of x, from `up` over y to `under` below it; `key` says what is to be seen.
 */
const rests = new Shelf<string, HTMLCanvasElement>(letGo);
let resting = false;
function atRest(key: string, x: number, y: number, [half, up, under]: readonly [number, number, number], draw: () => void) {
  if (typeof document === "undefined") return draw();
  const name = `${key} ${upright()} ${hourOf()}`;
  const [l, t] = [Math.round(x) - Math.ceil(half), Math.round(y) - Math.ceil(up)];
  let c = rests.get(name);
  if (!c) {
    c = document.createElement("canvas");
    c.width = Math.ceil(half) * 2;
    c.height = Math.ceil(up) + Math.ceil(under);
    const [to, camX, camY] = [ctx(), view.camX, view.camY];
    Object.assign(view, { camX: l, camY: t });
    resting = true;
    target(c.getContext("2d")!);
    draw();
    target(to);
    resting = false;
    Object.assign(view, { camX, camY });
    rests.set(name, c);
  }
  ctx().drawImage(c, l - view.camX, t - view.camY);
}
const flatSize = (side: number) => (upright() ? 1 : side);

export function rides(his: His) {
  const { once, stamp } = his;
  /** A picture laid down with its corner at (x, y): a copy of its canvas; where there is no page (the tests, which read the colours) as a frame. */
  const laidOut = (m: Made, x: number, y: number) => {
    if (typeof document === "undefined") return stamp(once(m.name, m.make, m.rim), x, y);
    const c = canvasOf(m);
    if (resting || (x + c.width > view.camX && x < view.camX + view.w)) ctx().drawImage(c, x - view.camX, y - view.camY);
  };
  const picture = (name: string, box: Box, draw: (e: Easel) => void, { side = SIDE, rim = "dark", low, deep }: How = {}): Picture => {
    const [l, b, r, t] = box;
    const size = () => (upright() ? 1 : side);
    const pixels = (on = false) => {
      const k = size();
      const p = his.pix(Math.ceil((r - l) * k) + 2, Math.ceil((t - b) * k) + 2);
      const lamps: [number, number, number, string][] = [];
      const at = ([u, v]: XY): XY => [(u - l) * k + 1, (t - v) * k + 1];
      const back = (c: Paint): Paint => (typeof c === "string" ? c : (x, y) => c((x + 0.5 - 1) / k + l, t - (y + 0.5 - 1) / k));
      const e: Easel = {
        p, k, on,
        poly: (q, c) => shape(p, q.map(at), back(c)),
        bar: (a, z, w, c) => line(p, at(a), at(z), Math.max(1, Math.round(w * k)), c),
        disc: (u, v, rad, c, ry = rad) => shape(p, egg(...at([u, v]), rad * k, ry * k), back(c)),
        band: (q, half, c) => band(p, q.map(at), (s, of) => half(s / k, of / k) * k, (s, t, of) => c(s / k, t, of / k)),
        px: (u, v) => at([u, v]),
        dot: (u, v, c = BULB) => void lamps.push([...(at([u, v]).map(Math.round) as [number, number]), k > 0.8 ? 3 : 2, c]),
        n: (c, dark = 1) => night(c, dark),
        w: (c, dark = 0.3) => night(c, on ? dark : 1)
      };
      draw(e);
      const [up, dark] = (on ? low : deep) ?? [0, 0];
      if (up) {
        const c = !on ? "#0a0e20" : TINTS[hourOf()].a ? TINTS[hourOf()].c : "#2a2440";
        const foot = Math.round(t * k) + 1;
        for (let y = Math.max(0, Math.floor(foot - up * k)); y < p.h; y++) for (let x = 0; x < p.w; x++) {
          const i = y * p.w + x;
          const s = Math.min(1, 1 - (foot - y) / (up * k)) * 5.4;
          // (A candle in a window is not put out by it.)
          if (p.c[i] && s >= 1 && (on || !/^#[d-f]/.test(p.c[i]!))) p.c[i] = mix(p.c[i]!, c, (Math.min(5, Math.floor(s)) / 5) * dark);
        }
      }
      for (const [x, y, w, c] of lamps) for (let j = 0; j < w; j++) for (let i = 0; i < w; i++) his.put(p, x - 1 + i, y - 1 + j, on ? (i === w - 1 && j === w - 1 ? mix(c, "#ff9a6a", 0.25) : c) : night(i + j ? "#4a4452" : "#8a8494"));
      return p;
    };
    const made = (on: boolean): Made => ({ name: `fair ${name} ${size()} ${on} ${hourOf()}`, make: () => pixels(on), rim: rim === "dark" ? night("#181420") : rim });
    return {
      box, draw, pixels,
      frame: (on = false) => { const m = made(on); return once(m.name, m.make, m.rim); },
      ahead: (on = false) => steps(() => made(on), (r - l) * (t - b) * size() ** 2 > 6000),
      at: (x, y, on = false) => { const k = size(); laidOut(made(on), Math.round(x + l * k) - 1, Math.round(y - t * k) - 1); }
    };
  };

  // 1. The gate: two dragons on two posts, nose to nose under a helmet; and the two they were, on a church's door, each with its teeth in the other's neck.
  const ARCH = { r: 56, up: 96, high: 54 } as const;
  const onArch = (deg: number, out = 0): XY => { const a = (deg * Math.PI) / 180; return [Math.cos(a) * (ARCH.r + out), ARCH.up + Math.sin(a) * (ARCH.high + out)]; };
  const SKIN = { "-1": ["#6a1450", "#b0247e", "#f0509c", "#ff8cc4", "#ffc8e4"], "1": ["#3c6418", "#6c9c20", "#a8d838", "#d0f070", "#eeffb8"] } as const;
  /** How far they have come at each other's necks: 0 nose to nose, 1 the teeth in. */
  const dragon = (e: Easel, side: -1 | 1, q: number, cool: boolean) => {
    const skin = SKIN[side];
    const to = 57 + 46 * q;
    const path: XY[] = [[56 * side, 0], [56 * side, 60], [56 * side, ARCH.up]];
    for (let d = 8; d <= to; d += 7) { const [u, v] = onArch(d); path.push([u * side, v]); }
    const end = path[path.length - 1];
    const neck: XY = [end[0] - side * (-2 + 4 * q), end[1] + 9 * (1 - q)];
    path.push(neck);
    e.band(path, (s, of) => 11 - (s / of) * 3.5, (s, t) => {
      // Scales on the back, plates on the belly; carved, a ribbon with a pearled edge.
      const back = t * side;
      if (!e.on) {
        const edge = Math.abs(t) > 0.72;
        const knot = Math.sin(s * 0.2 + t * 2.4) * Math.sin(s * 0.2 - t * 2.4);
        return e.n(edge ? (Math.floor(s / 3) % 2 ? TAR[4] : TAR[3]) : knot > 0.12 ? TAR[3] : knot < -0.3 ? TAR[0] : TAR[1], 0.72);
      }
      if (back < -0.42) return e.w(Math.floor(s / 5) % 2 ? skin[4] : skin[3], 0.1);
      const row = Math.floor(s / 6);
      const f = (s % 6) / 6;
      return e.w(tones(skin, 0.36 + (back < 0.2 ? 0.2 : 0) + ((row + Math.floor((t + 1) * 2.5)) % 2 ? 0.14 : -0.06) - (f > 0.8 ? 0.16 : 0)), 0.12);
    });
    // The head.
    const s = 1.02;
    const a = (-52 * q * Math.PI) / 180;
    const at = (x: number, y: number): XY => [neck[0] - side * (x * Math.cos(a) - y * Math.sin(a)) * s, neck[1] + (x * Math.sin(a) + y * Math.cos(a)) * s];
    const head = (list: readonly XY[], c: Paint) => e.poly(list.map(([x, y]) => at(x, y)), c);
    const ink = (n: number) => (e.on ? e.w(skin[n], 0.1) : e.n(TAR[Math.min(4, n + 1)], 0.62));
    for (const [x, y, h] of [[-14, -4, 9], [-15, 6, 11], [-9, 13, 12]] as const) head([[x + 6, y - 5], [x - h * 0.8, y + h * 0.7], [x + 7, y + 3]], ink(1));
    head([[-1, -9], [10, -6], [24, -5.5], [33, -6], [32, -11], [18, -14], [2, -14]], ink(1));
    head([[4, -7], [32, -5], [33, 2], [8, 0]], e.on ? "#5a1038" : e.n("#16131c"));
    head([[-9, -9], [-12, 4], [-6, 12], [4, 15], [14, 13], [23, 8], [30, 11], [36, 8], [36, 1], [26, -1], [12, -2], [6, -8]], (u, v) => ((v - neck[1]) * 0.05 + 0.1 > (u * 0) + Math.abs(rnd(Math.floor(u), 1) * 0.06) + 0.45 ? ink(4) : ink(2)));
    head([[4, 15], [14, 13], [23, 8], [30, 11], [36, 8], [30, 7], [23, 4.5], [13, 10], [3, 11]], ink(4));
    for (const x of [13, 19, 25, 31]) { head([[x, -1], [x + 4, -1], [x + 2, -6]], e.on ? "#fffaf0" : e.n("#d8d0c0", 0.5)); if (x < 30) head([[x + 2, -7], [x + 6, -7], [x + 4, -3]], e.on ? "#fffaf0" : e.n("#d8d0c0", 0.5)); }
    head([[30, 7], [33, 7], [33, 5], [30, 5]], e.on ? "#4a1030" : e.n(TAR[0]));
    if (cool) {
      // Sunglasses, at night.
      head([[-8, 2], [21, 1], [22, 12.6], [-7, 14]], e.on ? "#fffaf4" : e.n("#8a8494"));
      head([[-2, 3.4], [19, 2.8], [19.6, 11], [-1, 12.2]], (u, v) => (Math.abs((u * -side - v * 0.9 + 400) % 13) < 2.6 ? "#b8a8f0" : "#1c1434"));
    } else {
      // The eye they were carved with: large, an almond, and it has seen it all.
      head([[0, 6], [6, 11], [16, 7], [8, 3]], e.n(TAR[4], 0.4));
      head([[5, 6], [8, 9], [11, 7], [8, 5]], e.n(TAR[0]));
    }
  };
  const gate = (q: number, cool: boolean) => picture(`gate ${q} ${cool}`, [-84, 0, 84, 190], (e) => {
    for (const s of [-1, 1] as const) {
      e.poly(rect(s * 56 - 15, 0, s * 56 + 15, 7), e.on ? e.w("#e8c8dc", 0.3) : e.n(STONE[3], 0.8));
    }
    dragon(e, 1, q, cool);
    dragon(e, -1, q, cool);
  }, { side: 0.5, low: [84, 0.62] });
  /** The lamps round the gate: on its outside from the ground to their necks, and a row under the arch. */
  const LAMPS: XY[] = [];
  for (let v = 46; v < 96; v += 10) for (const s of [-1, 1]) LAMPS.push([s * 73, v]);
  for (let d = 4; d < 62; d += 8.5) for (const s of [-1, 1]) { const [u, v] = onArch(d, 17); LAMPS.push([u * s, v]); }
  for (let d = 0; d <= 180; d += 9) LAMPS.push(onArch(d, -15));
  const lamps = picture("gate lamps", [-84, 0, 84, 190], (e) => { for (const [i, [u, v]] of LAMPS.entries()) e.dot(u, v, i % 6 === 4 ? "#ffb0dc" : i % 6 === 1 ? "#e4ff9a" : BULB); }, { side: 0.5, rim: null });
  const helmet = picture("gate helmet", [-34, 0, 34, 40], (big) => {
    // (Drawn a little less wide than its box: their eyes are to be seen beside it.)
    const n = (q: readonly XY[]) => q.map(([u, v]) => [u * 0.78, v * 0.92] as XY);
    const e: Easel = { ...big, poly: (q, c) => big.poly(n(q), typeof c === "string" ? c : (u, v) => c(u / 0.78, v / 0.92)), dot: (u, v, c) => big.dot(u * 0.78, v * 0.92, c) };
    for (const s of [-1, 1]) e.poly([[s * 15, 8], [s * 26, 12], [s * 31, 24], [s * 29, 37], [s * 24, 25], [s * 15, 18]], (u) => (u * s > 25 ? "#fffaf0" : e.w("#e6d6dc", 0.1)));
    e.poly([[-18, 5], [-17, 16], [-10, 25], [0, 28], [10, 25], [17, 16], [18, 5]], (u, v) => (e.on ? tones(PINK, 0.42 + (v - u * 0.4) * 0.022) : e.n(tones(STONE, 0.3 + (u + v) * 0.02))));
    e.poly(rect(-20, 1, 20, 7), e.on ? "#c8f04a" : e.n(STONE[3]));
    e.poly(rect(-2, 0, 2, 28), e.on ? "#c8f04a" : e.n(STONE[3]));
    for (const u of [-16, -9, 9, 16]) e.dot(u, 4);
  }, { side: 0.5 });
  /** What stood behind his lamps all the time: the church's gable over its door, plank by plank, the moon on one side of it. */
  const stave = picture("stave church", [-104, 0, 104, 214], (e) => {
    const m = (c: string, u: number, k = 0.8) => e.n(u > 0 ? mix(c, MOON, 0.16) : c, k);
    // The wall of standing planks, and its two roofs of shingle, one over the other.
    e.poly([[-74, 0], [74, 0], [74, 108], [0, 172], [-74, 108]], (u) => m(Math.floor(u + 200) % 11 < 1 ? TAR[0] : TAR[1], u, 0.95));
    e.poly([[-30, 140], [30, 140], [30, 176], [0, 200], [-30, 176]], (u) => m(Math.floor(u + 200) % 9 < 1 ? TAR[0] : TAR[1], u, 0.95));
    for (const s of [-1, 1]) e.poly(rect(s * 15 - 2, 168, s * 15 + 2, 176), e.n("#0e0e18"));
    for (const [w, foot, top] of [[96, 92, 176], [44, 164, 204]] as const)
      for (const s of [-1, 1]) e.poly([[s * w, foot], [s * (w + 3), foot + 7], [0, top + 9], [0, top - 5]], (u, v) => m((Math.floor(v / 5) + Math.floor((u + 300) / 7 + (Math.floor(v / 5) % 2) * 0.5)) % 2 ? SHINGLE[1] : SHINGLE[2], s * 5, s > 0 ? 0.62 : 0.95));
    // A dragon's head on each end, small, looking out; the cross.
    for (const s of [-1, 1]) e.band([[s * 92, 98], [s * 101, 108], [s * 97, 119], [s * 103, 124]], () => 2.4, () => m(TAR[3], s, 0.7));
    e.bar([0, 200], [0, 214], 2, e.n(TAR[4], 0.6));
    e.bar([-4, 210], [4, 210], 2, e.n(TAR[4], 0.6));
    // The door: planks, iron in scrolls, a ring; light from within along its edge.
    e.poly([...rect(-38, 0, 38, 92).slice(0, 2), ...Array.from({ length: 13 }, (_, i) => { const a = (i / 12) * Math.PI; return [Math.cos(a) * 38, 92 + Math.sin(a) * 36] as XY; })], (u) => m(Math.floor(u + 200) % 15 < 1 ? TAR[0] : TAR[2], u, 0.9));
    for (const v of [30, 84]) { e.band([[-34, v], [0, v], [14, v + 7], [20, v], [13, v - 5]], () => 1.6, () => e.n("#1c1a24")); e.band([[0, v], [10, v - 9], [2, v - 14]], () => 1.4, () => e.n("#1c1a24")); }
    e.bar([37, 2], [37, 92], 1, "#e8a860");
    e.bar([-36, 1], [36, 1], 1, "#c98a50");
    e.disc(-24, 56, 4, e.n(STONE[3], 0.6));
    e.disc(-24, 56, 2.4, e.n(TAR[1]));
  }, { side: 0.5 });

  // 2. The bouncy castle, and the church it was pulled over.
  const arch = (u: number, v: number, half: number, up: number): XY[] => [[u - half, v], [u + half, v], ...Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI; return [u + Math.cos(a) * half, v + up + Math.sin(a) * half] as XY; })];
  const castle = (air: number) => picture(`castle ${air}`, [-92, 0, 92, 204], (e) => {
    const b = air * 1.4;
    const puff = (q: number, c = 0.5) => e.w(tones(PINK, c + q), 0.08);
    /** A tube lying across: round, a light along its top. */
    const tube = (l: number, r: number, v: number, h: number, ink: readonly string[] = PINK) => e.poly([[l, v + 2], [l + 3, v], [r - 3, v], [r, v + 2], [r, v + h - 2], [r - 3, v + h], [l + 3, v + h], [l, v + h - 2]], (u, y) => { const t = (y - v) / h; const pinch = Math.abs(((u + 200) % 17) - 8.5) > 7.6; return e.w(tones(ink, pinch ? 0.25 : t > 0.86 ? 0.55 : t > 0.6 ? 0.95 : t > 0.3 ? 0.62 : 0.3), 0.08); });
    // The gable, blown up: three tubes shorter and shorter, and a tip that nods.
    for (let i = 0; i < 6; i++) { const v = 96 + i * 12; const w = (58 - i * 9.6) + b; tube(-w, w, v, 13, i % 2 ? PINK : ["#8c7484", "#c4a8bc", "#ecd4e4", "#fff2fa", "#ffffff"]); }
    e.bar([0, 170], [0, 192], 2, e.w("#fff2fa", 0.05));
    e.disc(0, 174, 7 + b * 0.5, (u, v) => puff((v - 174) * 0.05 - u * 0.02, 0.6));
    e.disc(0, 191, 4.6, e.w("#c8f04a", 0.05));
    // The wall between, four tubes high.
    for (let i = 0; i < 8; i++) tube(-50 - b, 50 + b, i * 12, 13, i === 7 ? LIMES : PINK);
    // Two windows, with a net in them, and a way in like a mouth without teeth.
    for (const s of [-1, 1]) { e.poly(arch(s * 24, 46, 9.5, 20), "#3a1038"); for (let i = -8; i < 9; i += 4) e.bar([s * 24 + i, 46], [s * 24 + i, 73], 1, "#7c2c6c"); for (let i = 49; i < 74; i += 4) e.bar([s * 24 - 9, i], [s * 24 + 9, i], 1, "#7c2c6c"); }
    e.poly(arch(0, 0, 12, 22), "#3a1038");
    e.poly([[-9, 0], [9, 0], [12, 9], [-12, 9]], e.w("#c8f04a", 0.3));
    // Two towers as thick as sausages; their hats.
    for (const s of [-1, 1]) {
      const u0 = s * 60;
      for (let i = 0; i < 8; i++) tube(u0 - 16 - b, u0 + 16 + b, i * 14, 15, i % 2 ? ["#8c7484", "#c4a8bc", "#ecd4e4", "#fff2fa", "#ffffff"] : PINK);
      e.poly([[u0 - 21 - b, 112], [u0 + 21 + b, 112], [u0 + 14, 128], [u0 + 5, 148], [u0, 156 + b], [u0 - 5, 148], [u0 - 14, 128]], (u, v) => e.w(tones(LIMES, 0.7 - (u - u0) * 0.022 + (Math.floor((v - 112) / 9) % 2 ? 0.12 : -0.1)), 0.08));
      e.disc(u0, 158 + b, 4, e.w("#ff5cb0", 0.05));
    }
    for (let i = 0; i < 9; i++) e.dot(-44 + i * 11, 97);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) e.dot(s * 60 - 15 + i * 10, 112);
  }, { side: 0.5, low: [96, 0.66] });
  /** The air going out of it, `q` of the way: every column sinks at its own pace, and the skin creases. */
  const skins = new Shelf<string, Pix>();
  const skin = () => { const k = `${flatSize(0.5)} ${hourOf()}`; let p = skins.get(k); if (!p) skins.set(k, (p = castle(0).pixels(true))); return p; };
  const SAGS = [0.1, 0.26, 0.44, 0.62, 0.78, 0.9] as const;
  const sagged = (n: number): Pix => {
    const from = skin();
    const p = his.pix(from.w, from.h);
    const q = SAGS[n];
    for (let x = 0; x < p.w; x++) {
      const u = x / p.w;
      const f = Math.max(0.03, 1 - q * (1 + 0.2 * Math.sin(u * 19 + n) + 0.12 * Math.sin(u * 47 + n * 2)) * (0.86 + 0.28 * Math.abs(u - 0.5)));
      const crease = Math.sin(u * 60 + n * 1.7) * q;
      const wide = 1 + q * 0.14;
      for (let y = 0; y < p.h; y++) {
        const back = (p.h - 1 - y) / f;
        const sx = Math.round((x - p.w / 2) / (wide - 0.1 * (back / p.h)) + p.w / 2);
        const c = back < p.h && sx >= 0 && sx < p.w ? from.c[Math.round(p.h - 1 - back) * p.w + sx] : null;
        if (c) p.c[y * p.w + x] = mix(night(c, 0.25 + q * 0.4), TINTS.night.c, crease > 0.34 ? 0.34 : crease < -0.4 ? 0 : 0.14);
      }
    }
    return p;
  };
  const sagging = (n: number): Made => ({ name: `fair castle sagging ${n} ${flatSize(0.5)} ${hourOf()}`, make: () => sagged(n), rim: night("#181420") });
  const sag = (n: number, x: number, y: number) => { const k = flatSize(0.5); laidOut(sagging(n), Math.round(x - 92 * k) - 1, Math.round(y - 204 * k) - 1); };
  const sagAhead = (n: number): Step[] => [...(n ? [] : [() => void skin()]), ...steps(() => sagging(n), true)];
  /** `lit`: how many of its two windows have a candle in them. */
  const church = (lit: 0 | 1 | 2) => picture(`the church whole ${lit}`, [-92, 0, 92, 204], (e) => {
    const m = (c: string, u: number, dark = 0.92) => e.n(u > 0 ? mix(c, MOON, 0.18) : c, dark);
    const wall = (u: number, v: number, side = u) => { const r = Math.floor(v / 7); const c = Math.floor((u + 300 + (r % 2) * 7) / 14); return m(v % 7 < 0.9 || (u + 300 + (r % 2) * 7) % 14 < 0.9 ? STONE[0] : STONE[rnd(r, c) < 0.3 ? 1 : 2], side); };
    e.poly([[-52, 0], [52, 0], [52, 94], [0, 162], [-52, 94]], (u, v) => wall(u, v));
    // The roof seen from its end: a thick edge of shingle on each side, the bell under the ridge.
    for (const s of [-1, 1]) e.poly([[s * 62, 88], [s * 60, 98], [0, 174], [0, 158]], (u, v) => m((Math.floor(v / 5) + Math.floor((u + 300) / 6)) % 2 ? SHINGLE[1] : SHINGLE[3], s, s > 0 ? 0.6 : 0.95));
    e.poly(arch(0, 118, 7, 12), e.n("#0c0e16"));
    e.poly([[-4, 119], [4, 119], [2.4, 127], [-2.4, 127]], e.n("#c8a060", 0.55));
    e.bar([0, 172], [0, 190], 2, e.n(STONE[4], 0.5));
    e.bar([-5, 184], [5, 184], 2, e.n(STONE[4], 0.5));
    // A light in each window: a flame, and what it reaches of the stone round it.
    for (const [n, s] of ([-1, 1] as const).entries()) {
      const u0 = s * 24;
      const on = n < lit;
      e.poly(arch(u0, 44, 13, 20), (u, v) => (on && Math.hypot(u - u0, v - 52) < 20 ? mix(e.n(STONE[2], 0.5), "#ffb868", 0.34) : e.n(STONE[3], 0.7)));
      e.poly(arch(u0, 46, 9, 20), (u, v) => { const d = Math.hypot(u - u0, (v - 57) * 0.8); return !on ? e.n("#141624") : d < 5 ? "#ffe2a4" : d < 9 ? "#f0b060" : d < 14 ? "#a86a40" : "#5a3c3a"; });
      if (on) { e.bar([u0, 46], [u0, 54], 2, "#fff0d0"); e.poly([[u0 - 2, 55], [u0 + 2, 55], [u0, 62]], "#fffbe8"); }
      e.bar([u0 - 9, 45], [u0 + 9, 45], 2, e.n(STONE[4], 0.5));
    }
    e.poly(arch(0, 0, 15, 22), e.n(STONE[3], 0.7));
    e.poly(arch(0, 0, 11, 22), (u) => e.n(Math.floor(u + 200) % 6 < 1 ? TAR[0] : TAR[2], 0.8));
    // The two stair towers.
    for (const s of [-1, 1]) {
      const u0 = s * 60;
      e.poly(rect(u0 - 15, 0, u0 + 15, 112), (u, v) => wall(u + 40, v, u - u0 - 2));
      e.poly(rect(u0 - 2, 60, u0 + 2, 78), e.n("#0c0e16"));
      e.poly([[u0 - 20, 110], [u0 + 20, 110], [u0 + 9, 130], [u0, 152], [u0 - 9, 130]], (u, v) => m((Math.floor(v / 5) + Math.floor((u + 300) / 5)) % 2 ? SHINGLE[1] : SHINGLE[2], u - u0, u > u0 ? 0.62 : 0.95));
      e.bar([u0, 150], [u0, 160], 1, e.n(STONE[4], 0.5));
    }
  }, { side: 0.5, deep: [104, 0.72] });

  // 3. The carousel, and the horse mill.
  const CONE = { eaves: 116, top: 176, r: 88 } as const;
  const roofAt = (v: number) => { const t = (v - CONE.eaves) / (CONE.top - CONE.eaves); return CONE.r * (1 - t) ** 0.82; };
  const cone: XY[] = [...Array.from({ length: 13 }, (_, i) => { const v = CONE.eaves + ((CONE.top - CONE.eaves) * i) / 12; return [roofAt(v), v] as XY; }), ...Array.from({ length: 13 }, (_, i) => { const v = CONE.top - ((CONE.top - CONE.eaves) * i) / 12; return [-roofAt(v), v] as XY; }), ...Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return [Math.cos(a) * CONE.r, CONE.eaves + Math.sin(a) * 11] as XY; })];
  /** How far round the cone a place on it is, as it is seen: -1 at its left edge, 1 at its right. */
  const round = (u: number, v: number) => { const r = roofAt(Math.max(CONE.eaves, v + (v < CONE.eaves + 14 ? 11 * Math.sqrt(Math.max(0, 1 - (u / CONE.r) ** 2)) * 0.5 : 0))); return Math.asin(Math.max(-1, Math.min(1, u / Math.max(1, r)))) / (Math.PI / 2); };
  const carousel = picture("carousel roof", [-94, 0, 94, 200], (e) => {
    // Behind: the far side of the deck and the drum in the middle, all mirrors.
    e.poly(egg(0, 16, 84, 9), e.w("#b89cc0", 0.42));
    e.poly(rect(-24, 14, 24, 112), (u, v) => { const c = Math.floor((u + 24) / 9.6); const d = (u * 0.7 + v + c * 11) % 34; return (u + 24) % 9.6 < 1.2 ? e.w("#f2c0dc", 0.1) : d < 5 ? "#fff8e8" : d < 9 ? "#ffd0e8" : e.w(["#6c5a9c", "#8c70b4", "#a88cc8"][c % 3], 0.2); });
    e.poly(rect(-27, 98, 27, 106), e.w("#ff7cc4", 0.05));
    for (let u = -22; u <= 22; u += 11) e.dot(u, 102);
    // The roof: stripes to its point, a hem in scallops, lamps all round it.
    e.poly(cone, (u, v) => { const a = round(u, v); const w = Math.floor((a + 1) * 6.5); return e.w(w % 2 ? ["#c8a8c4", "#ecd4e6", "#fff4fa", "#fffafc"][Math.min(3, Math.floor((1 - Math.abs(a - 0.1)) * 4))] : tones(PINK, 0.24 + (1 - Math.abs(a - 0.1)) * 0.42), 0.12); });
    const hem = (a: number) => [Math.cos(a) * CONE.r, CONE.eaves + Math.sin(a) * 11] as XY;
    for (let i = 0; i < 16; i++) {
      const [a0, a1] = [Math.PI + (i / 16) * Math.PI, Math.PI + ((i + 1) / 16) * Math.PI];
      const [l, r] = [hem(a0), hem(a1)];
      const mid = [(l[0] + r[0]) / 2, (l[1] + r[1]) / 2 - 11] as XY;
      e.poly([l, r, [r[0], r[1] - 7], mid, [l[0], l[1] - 7]], e.w(i % 2 ? "#c8f04a" : "#ff6cb8", 0.08));
    }
    for (let i = 0; i <= 18; i++) { const [u, v] = hem(Math.PI + (i / 18) * Math.PI); e.dot(u, v + 2); }
    // A ball on top, and a flag of his.
    e.bar([0, 174], [0, 198], 2, e.w("#e8d4e4", 0.1));
    e.disc(0, 178, 4.5, e.w("#c8f04a", 0.05));
    e.poly([[1, 198], [22, 192], [1, 185]], e.w("#ff5cb0", 0.05));
  }, { low: [44, 0.72] });
  const deck = picture("carousel deck", [-94, 0, 94, 30], (e) => {
    e.poly([[-84, 16], ...Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return [Math.cos(a) * 84, 16 + Math.sin(a) * 9] as XY; }), [84, 16], [84, 9], ...Array.from({ length: 11 }, (_, i) => { const a = -(i / 10) * Math.PI; return [Math.cos(a) * 84, 6 + Math.sin(a) * 6] as XY; }), [-84, 9]], (u) => e.w(Math.floor((Math.asin(Math.max(-1, Math.min(1, u / 84))) + 2) * 7) % 2 ? "#7c3468" : "#a04a84", 0.6));
    for (let i = 1; i < 16; i++) { const a = Math.PI + (i / 16) * Math.PI; e.dot(Math.cos(a) * 84, 15 + Math.sin(a) * 9); }
  }, { rim: null });
  const mill = picture("mill roof", [-94, 0, 94, 200], (e) => {
    const m = (c: string, u: number, dark = 0.9) => e.n(u > 0 ? mix(c, MOON, 0.2) : c, dark);
    // The far posts, the great pole with its pin wheel; then the roof, course on course.
    for (const u of [-52, 0, 52]) e.poly(rect(u - 2, 10, u + 2, 112), e.n(TAR[0], 1));
    e.poly(rect(-5, 12, 6, 122), (u) => m(TAR[u > 2 ? 3 : 2], u - 1));
    e.poly(egg(0, 92, 34, 7), (u, v) => m(Math.floor(Math.atan2(v - 92, u) * 7) % 2 ? TAR[1] : TAR[2], u));
    e.poly(egg(0, 95, 34, 7), (u) => m(TAR[2], u));
    e.poly(cone, (u, v) => { const a = round(u, v); const row = Math.floor((v + (1 - a * a) * 8) / 7); const c = Math.floor((a + 1) * 16 + (row % 2) * 0.5); const lit = 1 - Math.abs(a - 0.55); return m((v + (1 - a * a) * 8) % 7 < 1.2 ? SHINGLE[0] : SHINGLE[rnd(row, c) < 0.25 ? 1 : 2], a > 0.12 ? 1 : -1, a > 0.12 ? 0.92 - lit * 0.32 : 0.95); });
    e.poly([[-88, 117], ...Array.from({ length: 11 }, (_, i) => { const a = Math.PI + (i / 10) * Math.PI; return [Math.cos(a) * 88, 116 + Math.sin(a) * 11] as XY; }), [88, 117], ...Array.from({ length: 11 }, (_, i) => { const a = -(i / 10) * Math.PI; return [Math.cos(a) * 88, 112 + Math.sin(a) * 11] as XY; }), [-88, 113]], (u) => m(Math.floor(u + 300) % 8 < 1 ? TAR[0] : TAR[3], u));
    e.bar([0, 174], [0, 192], 2, e.n(TAR[3], 0.6));
    e.poly([[-9, 188], [2, 194], [11, 190], [6, 186], [0, 188]], e.n(STONE[3], 0.6));
  });
  const millFloor = picture("mill floor", [-94, 0, 94, 118], (e) => {
    const m = (c: string, u: number, dark = 0.9) => e.n(u > 0 ? mix(c, MOON, 0.2) : c, dark);
    for (const u of [-84, 84]) e.poly(rect(u - 3, 8, u + 3, 110), (x) => m(TAR[x > u + 0.5 ? 3 : 1], u));
  });
  /** The stone it grinds with, on its bed, seen as it goes round. */
  const stones = picture("millstones", [-30, 0, 30, 36], (e) => {
    e.poly([[-26, 6], [-26, 12], [26, 12], [26, 6], ...Array.from({ length: 9 }, (_, i) => { const a = -(i / 8) * Math.PI; return [Math.cos(a) * 26, 6 + Math.sin(a) * 5] as XY; })], (u) => e.n(tones(STONE, 0.4 + u * 0.008)));
    e.poly(egg(0, 12, 26, 5), e.n(STONE[3], 0.8));
  });
  /** The bishop's wall goes on behind the water: what the mill stands on, and the way the horses go. `end`: where it has fallen. */
  const old = (n: number) => picture(`old wall ${n}`, [0, -112, 97, 8], (e) => {
    const top = (u: number) => (n === 3 ? Math.max(-112, -Math.floor((u + 6) / 13) * 15 - rnd(Math.floor(u / 13), 9) * 6) : (rnd(Math.floor(u / 12), n + 20) < 0.3 ? 5 : 0));
    e.poly([[0, -112], ...Array.from({ length: 98 }, (_, u) => [u, top(Math.min(96, u))] as XY), [97, -112]], (u, v) => { const r = Math.floor((v + 200) / 9); const o = (u + (r % 2) * 9 + 300) % 18; const c = Math.floor((u + (r % 2) * 9 + 300) / 18); return e.n(v > top(Math.min(96, Math.floor(u))) - 2 ? mix(STONE[1], MOON, 0.16) : (v + 200) % 9 < 1 || o < 1 ? "#24262e" : STONE[rnd(r + n * 7, c) < 0.3 ? 1 : 0], v > top(Math.floor(u)) - 2 ? 0.8 : 0.92); });
  }, { rim: null });
  type Coat = readonly [dark: string, body: string, light: string, mane: string];
  const COATS: readonly Coat[] = [["#a890b4", "#efe4f2", "#ffffff", "#ff5cb0"], ["#b03c80", "#ff86c6", "#ffd0e8", "#c8f04a"], ["#7c9830", "#c8e858", "#f0ffc0", "#ff5cb0"]];
  const REAL: readonly Coat[] = [["#6a5844", "#b09a78", "#d8c6a2", "#2e2824"], ["#3c3432", "#6e5c50", "#988470", "#221e20"], ["#747a80", "#aab0b4", "#d4d8d8", "#5a5e66"]];
  /** One horse, looking right: on a pole with eight legs, or on the ground with four (`step` of its walk). */
  const horse = (coat: number, legs: 8 | 4, step: number, painted = legs === 8, back = false) => picture(`horse ${coat} ${legs} ${step} ${painted} ${back}`, [-34, -2, 34, 52], (to) => {
    const m = back ? -1 : 1;
    const o = (q: readonly XY[]) => q.map(([u, v]) => [u * m, v] as XY);
    // (Going round behind, it looks the other way.)
    const e: Easel = back ? { ...to, poly: (q, c) => to.poly(o(q), typeof c === "string" ? c : (u, v) => c(-u, v)), bar: (a, b2, w, c) => to.bar([-a[0], a[1]], [-b2[0], b2[1]], w, c), disc: (u, v, r, c, ry) => to.disc(-u, v, r, typeof c === "string" ? c : (x, y) => c(-x, y), ry), band: (q, h, c) => to.band(o(q), h, c) } : to;
    const [dark, body, light, mane] = (painted ? COATS : REAL)[coat].map((c) => (e.on ? e.w(c, 0.14) : e.n(c, 0.62)));
    const [cu, cv] = [0, 24];
    const leg = (x: number, back: boolean, up: number, down: number, c: string) => { const a = (up * Math.PI) / 180, b2 = (down * Math.PI) / 180; const knee: XY = [x + Math.sin(a) * 10, cv - 4 - Math.cos(a) * 10]; const hoof: XY = [knee[0] + Math.sin(b2) * 11, knee[1] - Math.cos(b2) * 11]; e.bar([x, cv - 2], knee, back ? 4 : 3.4, c); e.bar(knee, hoof, 2.4, c); e.bar(hoof, [hoof[0] + 2, hoof[1]], 2.4, mane); };
    if (legs === 8) {
      for (const [i, a] of [-62, -30, 6, 40].entries()) leg(-11 + i * 1.2, true, a + 8, a - 34, i % 2 ? body : dark);
      for (const [i, a] of [70, 38, 6, -26].entries()) leg(10 - i * 1.2, false, a, a - 30 + i * 4, i % 2 ? body : dark);
    } else {
      const W = step < 0 ? [[0, 0], [0, 0], [0, 0], [0, 0]] : [[[22, 4], [-18, -30], [-8, -8], [10, 4]], [[8, 4], [4, -34], [-20, -30], [22, 6]], [[-8, -8], [22, 4], [10, 4], [-18, -30]], [[-20, -30], [8, 4], [22, 6], [4, -34]]][step];
      leg(-9, true, W[1][0], W[1][1], dark);
      leg(9, false, W[3][0], W[3][1], dark);
      leg(-11, true, W[0][0], W[0][1], body);
      leg(11, false, W[2][0], W[2][1], body);
    }
    e.band([[-14, cv + 5], [-22, cv + 3], [-25, cv - 6], [-23, cv - 14]], () => 2.6, () => mane);
    e.disc(cu, cv + 1, 15, (_u, v) => (v > cv + 5 ? light : v < cv - 3 ? dark : body), 8.5);
    e.poly([[7, cv + 1], [14, cv - 2], [21, cv + 15], [14, cv + 19], [8, cv + 10]], (u, v) => (u - (v - cv) * 0.4 > 11 ? light : body));
    e.poly([[13, cv + 18], [19, cv + 22], [23, cv + 19], [31, cv + 11], [29, cv + 7], [25, cv + 7], [18, cv + 12]], (_u, v) => (v > cv + 16 ? light : body));
    e.poly([[15, cv + 20], [17, cv + 27], [20, cv + 21]], body);
    e.band([[16, cv + 23], [11, cv + 18], [6, cv + 9]], () => 2.4, () => mane);
    e.bar([21, cv + 16], [22, cv + 16], 2, e.on ? "#2a1028" : e.n("#101018"));
    if (painted) { e.poly([[-6, cv + 4], [6, cv + 4], [7, cv + 9], [-7, cv + 10]], e.w("#c8f04a", 0.1)); e.bar([-2, cv + 9], [3, cv + 9], 1, "#ffffff"); }
  });

  // 4. The big wheel; the wheel of a crane, that somebody walks in.
  const WHEEL = 98;
  /** `step` twelfths of the way from one spoke to the next: it looks the same every thirty degrees. */
  const TURN = 12;
  /** The crane's goes round in as fine steps, and is the same again after sixty. */
  const TREAD = 24;
  const spin = (step: number, i: number, of: number) => ((i + step / TURN) / of) * Math.PI * 2;
  const rim = (r: number, w: number, e: Easel, c: (a: number, t: number) => string) => e.poly([...egg(0, 0, r + w / 2, r + w / 2, 72), ...egg(0, 0, r - w / 2, r - w / 2, 72).reverse(), [r - w / 2, 0], [r + w / 2, 0]], (u, v) => c(Math.atan2(v, u), (Math.hypot(u, v) - r) / (w / 2)));
  const wheel = (step: number) => picture(`wheel ${step}`, [-108, -108, 108, 108], (e) => {
    for (let i = 0; i < 12; i++) {
      const a = spin(step, i, 12);
      const b2 = spin(step, i + 1, 12);
      const pt = (r: number, d = a): XY => [Math.cos(d) * r, Math.sin(d) * r];
      e.bar(pt(8), pt(94), 2, e.w(i % 2 ? "#ff8ccc" : "#f4e4ee", 0.4));
      e.bar(pt(62), pt(62, b2), 1, e.w("#c890b8", 0.5));
      e.bar(pt(62), pt(94, b2), 1, e.w("#a87098", 0.55));
    }
    rim(WHEEL - 1, 8, e, (_a, t) => e.w(t > 0.4 ? "#ffd0e8" : t > -0.4 ? "#ff5cb0" : "#b0307c", 0.22));
    e.disc(0, 0, 17, (u, v) => e.w(tones(PINK, 0.6 + (v - u) * 0.012), 0.15));
    e.poly(Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2 + Math.PI / 2 + spin(step, 0, 12); const r = i % 2 ? 5.5 : 13; return [Math.cos(a) * r, Math.sin(a) * r] as XY; }), e.w("#d8ff5c", 0.02));
    for (let i = 0; i < 24; i++) { e.dot(Math.cos(((i + (step / TURN) * 2) / 24) * Math.PI * 2) * (WHEEL - 1), Math.sin(((i + (step / TURN) * 2) / 24) * Math.PI * 2) * (WHEEL - 1), i % 4 === 1 ? "#ffb0dc" : i % 4 === 3 ? "#e4ff9a" : BULB); }
  }, { side: 0.46 });
  const tread = (step: number) => picture(`treadwheel ${step}`, [-108, -108, 108, 108], (e) => {
    const m = (c: string, u: number, v: number, dark = 0.86) => e.n(u + v > 0 ? mix(c, MOON, 0.22) : c, dark);
    // The far rim, a little smaller; the boards one treads on, seen from their ends; the spokes; the near rim.
    rim(WHEEL - 9, 5, e, (a) => m(TAR[1], Math.cos(a), Math.sin(a), 0.95));
    // (What is between the boards is dark as they are: as he runs they go by quickly, and are not to flicker against the sky.)
    rim(WHEEL - 5, 12, e, (a) => m(TAR[0], Math.cos(a), Math.sin(a), 0.8));
    for (let i = 0; i < 48; i++) { const a = ((i + (step / TREAD) * 8) / 48) * Math.PI * 2; const [c, d] = [Math.cos(a), Math.sin(a)]; e.bar([c * (WHEEL - 11), d * (WHEEL - 11)], [c * (WHEEL + 1), d * (WHEEL + 1)], 2, m(TAR[i % 3 ? 2 : 3], c, d)); }
    // Six spokes and not twelve: they are as many as may go by in a second when he runs (ADR 0098).
    for (let i = 0; i < 6; i++) { const a = ((i + step / TREAD) / 6) * Math.PI * 2; const [c, d] = [Math.cos(a), Math.sin(a)]; e.bar([c * 8, d * 8], [c * 94, d * 94], 4, m(TAR[2], c, d)); }
    rim(40, 3, e, (a) => m(TAR[2], Math.cos(a), Math.sin(a)));
    rim(WHEEL, 5, e, (a, t) => m(t > 0.2 ? TAR[4] : TAR[2], Math.cos(a), Math.sin(a), 0.8));
    e.disc(0, 0, 9, (u, v) => m(TAR[3], u, v));
    e.disc(0, 0, 4, e.n(TAR[0]));
  }, { side: 0.46 });
  /** Its two legs, down to `foot` under the hub: on its side the wheel goes up a part of the way with him onto the wall, and the bank stays where it is. */
  const legsTo = (foot: number) => picture(`wheel legs ${foot}`, [-12 - foot * 0.29, -foot, 12 + foot * 0.29, 12], (e) => {
    for (const s of [-1, 1]) {
      e.band([[0, 4], [s * foot * 0.29, -foot]], () => 4.4, (d, t) => (e.on ? e.w(t * s > 0.3 ? "#ffd0e8" : Math.floor(d / 12) % 2 ? "#ff5cb0" : "#f4e4ee", 0.34 + d * 0.0022) : e.n(t * s > 0.3 ? mix(TAR[3], MOON, 0.2) : TAR[1], 0.88)));
      for (let d = 24; d < foot; d += 12) e.dot(s * foot * 0.29 * (d / (foot + 4)), 4 - d);
    }
    e.bar([-37, -128], [37, -128], 3, e.on ? e.w("#c890b8", 0.5) : e.n(TAR[2]));
  }, { side: 0.46 });
  const legs = legsTo(200);
  const stilts = legsTo(345);
  /** His own, deeper than the others: the yoke behind him, and the bowl he sits in. */
  const SEAT = 36;
  const yoke = picture("his yoke", [-24, -58, 24, 4], (e) => { for (const s of [-1, 1]) e.band([[0, 0], [s * 13, -6], [s * 16, -SEAT]], () => 1, () => e.w("#fff0dc", 0.12)); }, { side: 0.68 });
  const bowl = picture("his bowl", [-26, -58, 26, 4], (e) => {
    for (const s of [-1, 1]) e.poly([[s * 15, -SEAT - 3], [s * 21, -SEAT - 4], [s * 25, -SEAT - 11], [s * 24, -SEAT - 20], [s * 20, -SEAT - 12], [s * 15, -SEAT - 9]], (u) => e.w(u * s > 20 ? "#ffffff" : "#e0ccd8", 0.1));
    e.poly([[-17, -SEAT - 1], [17, -SEAT - 1], [15, -SEAT - 10], [9, -SEAT - 17], [0, -SEAT - 19], [-9, -SEAT - 17], [-15, -SEAT - 10]], (u, v) => e.w(tones(["#8c5a24", "#d08c34", "#ffc45c", "#ffe6a8"], 0.86 + (v + SEAT) * 0.034 + u * 0.01), 0.1));
    e.poly(rect(-18, -SEAT - 4, 18, -SEAT + 1), e.w("#ff5cb0", 0.08));
    for (const u of [-14, -5, 5, 14]) e.dot(u, -SEAT - 1);
  }, { side: 0.68 });
  const gondola = (i: number) => picture(`gondola ${i}`, [-24, -44, 24, 4], (e) => {
    const ink = [PINK, LIMES, ["#8c7484", "#c4a8bc", "#ecd4e4", "#fff2fa", "#ffffff"]][i];
    for (const s of [-1, 1]) e.band([[0, 0], [s * 11, -7], [s * 13, -24]], () => 0.8, () => e.w("#f4e4ee", 0.2));
    // A helmet upside down: its horns hang.
    for (const s of [-1, 1]) e.poly([[s * 12, -27], [s * 18, -29], [s * 22, -35], [s * 21, -43], [s * 17, -36], [s * 12, -33]], (u) => e.w(u * s > 18 ? "#ffffff" : "#e0ccd8", 0.12));
    e.poly([[-14, -26], [14, -26], [12, -34], [7, -40], [0, -42], [-7, -40], [-12, -34]], (u, v) => e.w(tones(ink, 0.86 + (v + 26) * 0.036 + u * 0.01), 0.14));
    e.poly(rect(-15, -29, 15, -24), e.w(i === 1 ? "#ff7cc4" : "#c8f04a", 0.1));
    for (const u of [-11, 0, 11]) e.dot(u, -26);
  }, { side: 0.62 });
  const jib = picture("crane jib", [-14, -200, 150, 142], (e) => {
    const m = (c: string, dark = 0.86) => e.n(mix(c, MOON, 0.16), dark);
    e.poly(rect(-5, -200, 5, 134), (u) => m(TAR[u > 2 ? 3 : 1]));
    e.poly([[-10, 126], [142, 132], [142, 139], [-10, 135]], (_u, v) => m(TAR[v > 134 ? 4 : 2]));
    e.bar([2, 84], [58, 130], 4, m(TAR[2]));
    e.disc(136, 130, 5, m(TAR[3]));
    e.disc(0, 130, 5, m(TAR[3]));
  }, { side: 0.46 });
  const tower = picture("wall tower", [-34, 0, 34, 130], (e) => {
    e.poly([[-30, 0], [30, 0], [30, 118], [14, 118], [14, 110], [-30, 110]], (u, v) => { const r = Math.floor(v / 9); const o = (u + 300 + (r % 2) * 9) % 18; const c = Math.floor((u + 300 + (r % 2) * 9) / 18); return e.n(v % 9 < 1 || o < 1 ? STONE[0] : mix(STONE[rnd(r, c) < 0.35 ? 0 : 1], MOON, u > 12 ? 0.16 : 0), 0.96); });
  }, { side: 0.46 });
  const mason = (up: boolean) => picture(`mason ${up}`, [-8, 0, 10, 28], (e) => {
    const c = (q: string) => e.n(q, 0.42);
    for (const u of [-2.6, 2.2]) e.bar([u, 1], [u * 0.7, 9], 2.6, c("#5c5048"));
    e.poly([[-4.6, 7], [4.4, 7], [3.6, 18], [-3.6, 18]], (u) => c(u > 1 ? "#c0a47c" : "#8c7458"));
    e.bar([-4, 11], [4, 11], 1, c("#4c3c34"));
    e.bar([-3.4, 17], [-6, 12], 2.2, c("#8c7458"));
    e.bar([-6, 12], [-3.6, 9.6], 2.2, c("#8c7458"));
    if (up) { e.bar([3.4, 17], [7, 20], 2.2, c("#c0a47c")); e.bar([7, 20], [6.6, 24], 2.2, c("#e4b8a0")); } else { e.bar([3.4, 17], [6, 12], 2.2, c("#c0a47c")); e.bar([6, 12], [3.6, 9.6], 2.2, c("#c0a47c")); }
    const v = up ? 21.6 : 21;
    e.disc(up ? -0.6 : 0, v, 3.4, c("#e8bca4"), 3.8);
    e.poly([[-4.2, v + 0.6], [4.2, v + 0.6], [3, v + 4.6], [-2, v + 5]], c("#8494a4"));
    e.bar([up ? 1 : 1.6, v - 0.4], [up ? 1 : 1.6, v - 0.4], 1, c("#201828"));
  }, { side: 0.76 });
  const block = (hung: boolean) => picture(`block ${hung}`, [-14, 0, 14, 20], (e) => {
    e.poly(rect(-12, 0, 12, 13), (u, v) => e.n(mix(v > 10 ? STONE[2] : STONE[1], MOON, u > 6 ? 0.2 : 0), 0.9));
    if (hung) for (const s of [-9, 9]) e.bar([s, 13], [0, 20], 1, e.n("#d8ccb0", 0.4));
  }, { side: 0.46 });

  // Himself. In his gondola, from the waist up; and all of him, for what comes after.
  const GOLD = "#ffb23c";
  const cloud = (e: Easel, u: number, v: number, r: number, c: (s: string) => string) => { e.disc(u, v, r, (x, y) => c(tones(["#d8589c", "#ff84c4", "#ffb4dc", "#ffe0f0"], 0.5 + ((y - v) - (x - u) * 0.6) / r * 0.36 + Math.sin(x * 1.3 + y * 0.8) * 0.1))); };
  const horned = (e: Easel, u: number, v: number, c: (s: string) => string, wide = 1) => {
    for (const s of [-1, 1]) e.poly([[u + s * 5.5 * wide, v + 1], [u + s * 10 * wide, v + 2], [u + s * 12.4 * wide, v + 7], [u + s * 11.4 * wide, v + 12], [u + s * 9.4 * wide, v + 7], [u + s * 5.5 * wide, v + 5]], c(s > 0 ? "#fffaf0" : "#e4d4dc"));
    e.poly([[u - 7.2 * wide, v], [u - 6.4 * wide, v + 5], [u - 3, v + 8.6], [u, v + 9.4], [u + 3, v + 8.6], [u + 6.4 * wide, v + 5], [u + 7.2 * wide, v]], (x, y) => c(tones(LIMES, 0.5 + (y - v) * 0.05 - (x - u) * 0.03)));
    e.poly(rect(u - 7.8 * wide, v - 1.6, u + 7.8 * wide, v + 1), c("#ff7cc4"));
  };
  const BUSTS = {
    great: { x: 0, y: 1, look: 0, eyes: "shut", mouth: "grin", hat: 0, floss: [13, 20] },
    bites: { x: 1, y: 0, look: 1, eyes: "shut", mouth: "none", hat: 0, floss: [7, 13] },
    sees: { x: -1, y: 0, look: -1, eyes: "wide", mouth: "oh", hat: 1, floss: [14, 12] },
    away: { x: 1, y: 1, look: 1, eyes: "up", mouth: "whistle", hat: 0, floss: [15, 9] },
    hides: { x: 0, y: -2, look: 0, eyes: "none", mouth: "wry", hat: -6.4, floss: null },
    peeks: { x: 0, y: -2, look: -1, eyes: "one", mouth: "wry", hat: -4.4, floss: null }
  } as const satisfies Record<string, { x: number; y: number; look: number; eyes: string; mouth: string; hat: number; floss: XY | null }>;
  type Bust = keyof typeof BUSTS;
  const bust = (how: Bust) => picture(`himself ${how}`, [-19, -3, 22, 40], (e) => {
    const o: { x: number; y: number; look: number; eyes: string; mouth: string; hat: number; floss: XY | null } = BUSTS[how];
    const c = (q: string) => (e.on ? e.w(q, 0.06) : e.n(q, 0.34));
    const [hu, hv] = [o.x, 14 + o.y];
    const { k } = e;
    his.wig(e.p, ...(e.px(hu, hv + 1) as [number, number]), { up: 11 * k, side: 11.5 * k, down: 12 * k, big: 0.72 * k, lean: -o.look * 2 * k });
    // A coat of leopard, a boa.
    e.poly([[-9, -3], [9, -3], [8, 5], [4, 8], [-4, 8], [-8, 5]], (u, v) => c(his.leopard(Math.floor(u * 1.2 + 40), Math.floor(v * 1.2 + 40)) ? "#5a3020" : GOLD));
    e.band([[-8, 3], [-4, 7], [0, 5.4], [5, 7], [9, 2]], () => 2.4, (d) => c(Math.floor(d / 2) % 2 ? "#ff8ccc" : "#ffc2e2"));
    // The face.
    e.poly([[hu - 5.6, hv + 5], [hu + 5.6, hv + 5], [hu + 6, hv], [hu + 3.6, hv - 5.4], [hu - 3.6, hv - 5.4], [hu - 6, hv]], (u) => c(u > hu + 3 ? "#ffeeda" : u < hu - 4 ? "#eeb8a0" : "#ffd8bc"));
    const f = hu + o.look * 1.4;
    if (o.eyes === "wide" || o.eyes === "up") for (const d of [-2.7, 2.7]) { const r = o.eyes === "wide" ? 2.2 : 1.7; e.disc(f + d, hv + 1.4, r, c("#ffffff")); const [x, y] = e.px(f + d + o.look * 0.9, hv + (o.eyes === "up" ? 2.6 : 0.9)).map(Math.floor); for (let i = 0; i < (k > 0.8 ? 2 : 1); i++) for (let j = 0; j < (k > 0.8 ? 2 : 1); j++) his.put(e.p, x + i, y + j, c("#24103c")); }
    if (o.eyes === "shut") for (const d of [-2.8, 2.8]) { e.bar([f + d - 1.6, hv + 1.2], [f + d, hv + 2.2], 1, c("#4a2050")); e.bar([f + d, hv + 2.2], [f + d + 1.6, hv + 1.2], 1, c("#4a2050")); }
    if (o.mouth === "grin") { e.poly([[f - 3.4, hv - 1.2], [f + 3.4, hv - 1.2], [f + 1.8, hv - 4], [f - 1.8, hv - 4]], c("#7c1848")); e.bar([f - 2.6, hv - 1.8], [f + 2.6, hv - 1.8], 1, c("#ffffff")); }
    else if (o.mouth === "oh") e.disc(f, hv - 3, 1.7, c("#7c1848"));
    else if (o.mouth === "whistle") { e.disc(f + 1.2, hv - 2.6, 1.2, c("#d8307c")); }
    else if (o.mouth === "wry") e.bar([f - 2, hv - 3], [f + 2, hv - 2.4], 1, c("#b0246c"));
    horned(e, hu, hv + 5 + o.hat, c);
    if (o.eyes === "one") { e.disc(f - 2, hv - 1.6, 2, c("#ffffff")); const [x, y] = e.px(f - 3, hv - 1.4).map(Math.floor); his.put(e.p, x, y, c("#24103c")); his.put(e.p, x, y + 1, c("#24103c")); }
    const arm = (a: XY, b2: XY, h: XY) => { e.bar(a, b2, 3, c(GOLD)); e.bar(b2, h, 3, c(GOLD)); e.disc(h[0], h[1], 1.7, c("#ffd8bc")); };
    if (o.floss) { const [x, y] = o.floss; e.bar([x, y - 5], [x + 0.6, y + 3], 1, c("#fff4e0")); cloud(e, x + 1, y + 7, 5.6, c); arm([7, 3], [12, y * 0.35], [x, y - 3]); }
    else { arm([-7, 3], [-10.5, 7], [-7.4, hv + 5 + o.hat]); arm([7, 3], [10.5, 7], [7.4, hv + 5 + o.hat]); }
  }, { side: 0.76 });

  /** All of him: where his joints are (degrees from straight down, forward to the right), how he leans, what his face does. */
  const POSES = {
    sits: { hip: [0, 6], lean: -8, legs: [[78, 62], [66, 40]], arms: [[-40, -20], [40, 60]], face: "oh" },
    walk0: { hip: [0, 12], lean: 10, legs: [[28, 6], [-24, -44]], arms: [[-34, 10], [36, 70]], face: "wry" },
    walk1: { hip: [0, 12.6], lean: 12, legs: [[6, 0], [6, -40]], arms: [[-10, 24], [12, 50]], face: "wry" },
    walk2: { hip: [0, 12], lean: 10, legs: [[-24, -44], [28, 6]], arms: [[36, 70], [-34, 10]], face: "wry" },
    walk3: { hip: [0, 12.6], lean: 12, legs: [[6, -40], [6, 0]], arms: [[12, 50], [-10, 24]], face: "wry" },
    run0: { hip: [0, 13], lean: 26, legs: [[62, 20], [-46, -96]], arms: [[-70, -10], [60, 130]], face: "oh" },
    run1: { hip: [0, 11.6], lean: 24, legs: [[14, -20], [20, -86]], arms: [[-20, 60], [20, 100]], face: "oh" },
    run2: { hip: [0, 13], lean: 26, legs: [[-46, -96], [62, 20]], arms: [[60, 130], [-70, -10]], face: "oh" },
    run3: { hip: [0, 11.6], lean: 24, legs: [[20, -86], [14, -20]], arms: [[20, 100], [-20, 60]], face: "oh" },
    star: { hip: [0, 10], lean: 0, legs: [[-38, -30], [38, 30]], arms: [[-118, -130], [118, 130]], face: "oh" }
  } as const satisfies Record<string, { hip: XY; lean: number; legs: readonly XY[]; arms: readonly XY[]; face: "oh" | "wry" }>;
  type Pose = keyof typeof POSES;
  const dir = (deg: number, n: number): XY => [Math.sin((deg * Math.PI) / 180) * n, -Math.cos((deg * Math.PI) / 180) * n];
  const stars = new Shelf<string, Pix>();
  const whole = (how: Pose, turned = 0) => {
    const name = `all of him ${how} ${turned}`;
    const flat = picture(name, [-22, -4, 22, 40], (e) => {
      const o: { hip: XY; lean: number; legs: readonly XY[]; arms: readonly XY[]; face: string } = POSES[how];
      const c = (q: string) => e.n(q, 0.3);
      const plus = (a: XY, d: XY): XY => [a[0] + d[0], a[1] + d[1]];
      const neck = plus(o.hip, [Math.sin((o.lean * Math.PI) / 180) * 9.6, Math.cos((o.lean * Math.PI) / 180) * 9.6]);
      const [hu, hv] = plus(neck, [Math.sin((o.lean * Math.PI) / 180) * 5, 5]);
      const { k } = e;
      const limb = (from: XY, [a, b2]: XY, n: number, w: number, far: boolean) => { const j = plus(from, dir(a, n)); const end = plus(j, dir(b2, n)); const q = c(far ? "#c87c2c" : GOLD); e.bar(from, j, w, q); e.bar(j, end, w, q); return end; };
      const foot = (at: XY, d: number) => { e.poly([[at[0] - 1.8, at[1] - 1.6], [at[0] + 3.4, at[1] - 1.6], [at[0] + 3, at[1] + 0.8], [at[0] + 1.4, at[1] + 2.6], [at[0] - 1.8, at[1] + 2.6]], c(d ? "#ff5cb0" : "#c83c88")); e.bar([at[0] - 1.6, at[1] - 1.8], [at[0] + 3, at[1] - 1.8], 1, c("#fff4fa")); };
      foot(limb(o.hip, o.legs[1], 6, 2.6, true), 0);
      limb(neck, o.arms[1], 5.4, 2.4, true);
      his.wig(e.p, ...(e.px(hu, hv + 0.4) as [number, number]), { up: 8 * k, side: 8.6 * k, down: 8.6 * k, big: 0.56 * k, lean: -Math.sign(o.lean) * 2 * k });
      e.poly([[o.hip[0] - 3, o.hip[1] - 1], [o.hip[0] + 3, o.hip[1] - 1], [neck[0] + 3.4, neck[1]], [neck[0] - 3.4, neck[1]]], (u, v) => c(his.leopard(Math.floor(u * 1.2 + 40), Math.floor(v * 1.2 + 40)) ? "#5a3020" : GOLD));
      foot(limb(o.hip, o.legs[0], 6, 2.8, false), 1);
      e.disc(hu, hv, 4.2, (u) => c(u > hu + 2 ? "#ffeeda" : "#ffd8bc"), 4.6);
      for (const d of [-1, 2.4]) e.disc(hu + d + 0.6, hv + 0.8, 1.2, c("#ffffff"));
      for (const d of [-0.6, 2.8]) { const [x, y] = e.px(hu + d + 0.6, hv + 0.8).map(Math.floor); his.put(e.p, x, y, c("#24103c")); }
      if (o.face === "oh") e.disc(hu + 1.4, hv - 2.4, 1.2, c("#7c1848")); else e.bar([hu, hv - 2.4], [hu + 2.6, hv - 2], 1, c("#b0246c"));
      horned(e, hu, hv + 3.6, c, 0.66);
      e.band([[neck[0] - 4, neck[1] - 0.6], [neck[0], neck[1] + 0.4], [neck[0] + 4, neck[1] - 0.6]], () => 1.7, (d) => c(Math.floor(d / 1.6) % 2 ? "#ff8ccc" : "#ffc2e2"));
      const hand = limb(neck, o.arms[0], 5.4, 2.4, false);
      e.disc(hand[0], hand[1], 1.3, c("#ffd8bc"));
    }, { side: 0.76 });
    if (!turned) return flat;
    // Turned over in the air: the same picture, round its middle.
    const lying = (on: boolean) => { const k = `${flatSize(0.76)} ${hourOf()} ${on}`; let p = stars.get(k); if (!p) stars.set(k, (p = flat.pixels(on))); return p; };
    const spun = (): Made => ({ name: `${name} ${flatSize(0.76)} ${hourOf()}`, make: () => { const p = lying(false); const m = Math.ceil(Math.hypot(p.w, p.h)); return his.turn(p, turned, p.w / 2, p.h / 2, m, m, m / 2, m / 2); }, rim: night("#181420") });
    return {
      ...flat,
      ahead: () => steps(spun, false),
      at: (x: number, y: number) => { const k = flatSize(0.76); const m = Math.ceil(Math.hypot(Math.ceil(44 * k) + 2, Math.ceil(44 * k) + 2)); laidOut(spun(), Math.round(x - m / 2), Math.round(y - 18 * k - m / 2)); }
    };
  };

  // 5. The shooting gallery, and the shields along a wall.
  const TARGETS = Array.from({ length: 7 }, (_, i) => -87 + i * 29);
  const gallery = picture("gallery", [-114, 0, 114, 128], (e) => {
    // A stall as long as a ship: its counter in the dark, a cloth over it, posts.
    for (const u of [-108, 104]) e.poly(rect(u, 0, u + 4, 112), e.w("#e8c8dc", 0.4));
    e.poly(rect(-104, 24, 104, 98), (_u, v) => e.n("#4a3358", 0.92 - (v - 24) * 0.002));
    e.poly(rect(-106, 0, 106, 24), (u, v) => e.n(v > 21 ? "#a87098" : Math.floor((u + 212) / 14) % 2 ? "#5c2c54" : "#6c3c64", 0.86));
    for (let i = 0; i < 16; i++) { const [l, r] = [-112 + i * 14, -98 + i * 14]; e.poly([[l + 2, 122], [r + 2 > 112 ? 112 : r + 2, 122], [r, 106], [(l + r) / 2, 100], [l, 106]], (_u, v) => e.w(i % 2 ? (v > 114 ? "#ffcce6" : "#e8a4cc") : v > 114 ? "#ff7cc4" : "#e0408c", 0.2)); }
    for (let u = -105; u <= 106; u += 14) e.dot(u, 103);
    e.poly(rect(-104, 78, 104, 80), e.w("#c8f04a", 0.35));
  }, { side: 0.6 });
  const target = (state: "round" | "edge" | number) => picture(`target ${state}`, [-17, -17, 17, 17], (e) => {
    const i = typeof state === "number" ? state : 0;
    if (state === "edge") { e.disc(0, 0, 15, e.n("#5c5450", 0.8)); for (let y = 0; y < e.p.h; y++) for (let x = 0; x < e.p.w; x++) if (Math.abs(x + 0.5 - e.p.w / 2) > 2.4) e.p.c[y * e.p.w + x] = null; return; }
    if (state === "round") { for (const [r, c] of [[15, "#ffb8dc"], [12, "#f04ca4"], [8.6, "#ffc4e2"], [5.2, "#f04ca4"], [2, "#ffe0f0"]] as const) e.disc(0, 0, r, e.w(c, 0.12)); return; }
    // Shields, each its own: a cross, quarters, a whirl, a ring. A boss of iron, a rim of hide.
    const [a, b2] = [["#c8b89c", "#4c5c74"], ["#8c6a50", "#d0c4a8"], ["#5c7468", "#c8bca0"], ["#d0c4ac", "#5a4a4c"], ["#6c7c90", "#d4c8b0"], ["#c0a888", "#44505c"], ["#7c6454", "#ccc0a4"]][i];
    const m = (c: string, u: number, v: number) => e.n(u + v > 7 ? mix(c, MOON, 0.24) : c, 0.7);
    e.disc(0, 0, 15.4, (u, v) => m("#4c4440", u, v));
    e.disc(0, 0, 13.6, (u, v) => { const g = Math.atan2(v, u); const r = Math.hypot(u, v); const q = i % 4 === 0 ? u * v > 0 : i % 4 === 1 ? Math.abs(u) < 2.4 || Math.abs(v) < 2.4 : i % 4 === 2 ? Math.sin(g * 4 + r * 0.32) > 0 : r > 9; return m(q ? a : b2, u, v); });
    e.disc(0, 0, 4.4, (u, v) => m("#8c929a", u, v));
    e.disc(1, 1, 1.8, e.n("#e4e8ec", 0.4));
  }, { side: 0.6 });
  const rampart = picture("rampart", [-114, 0, 114, 128], (e) => {
    // The town's wall in timber: logs on end, a walk along it with a rail, a roof over the walk.
    e.poly(rect(-108, 0, 108, 98), (u, v) => { const o = (u + 300) % 9; return e.n(o < 1 ? TAR[0] : mix(TAR[1], MOON, o > 6 ? 0.2 : 0), 0.94 - v * 0.0008); });
    for (let u = -108; u < 104; u += 9) e.poly([[u + 1, 98], [u + 9, 98], [u + 5, 105]], e.n(mix(TAR[2], MOON, 0.2), 0.8));
    e.poly(rect(-110, 78, 110, 82), e.n(mix(TAR[3], MOON, 0.2), 0.78));
    e.poly(rect(-110, 26, 110, 29), e.n(TAR[2], 0.86));
  }, { side: 0.6 });
  const duck = (real: boolean, wing: number) => picture(`duck ${real} ${wing}`, [-14, -4, 14, 18], (e) => {
    const c = (tin: string, live: string) => (real ? e.n(live, 0.5) : e.w(tin, 0.1));
    e.poly([[-11, 4], [-12, 9], [-7, 7], [2, 8], [8, 6], [9, 2], [5, -1], [-6, -1]], (_u, v) => (v > 4 ? c("#f8ffd0", "#b8b0a4") : c("#c8f04a", "#7c7468")));
    e.disc(7, 10, 4, c("#c8f04a", "#3c6454"));
    e.poly([[10, 11], [15, 9], [10, 8]], c("#ff8ccc", "#c8a45c"));
    e.bar([8, 11], [8, 11], 1.6, "#1c1430");
    if (real) e.poly(wing ? [[-5, 5], [3, 5], [-4, 17], [-9, 16]] : [[-5, 4], [3, 4], [-3, -4], [-10, -3]], e.n("#94a0a8", 0.45));
    else e.bar([0, -4], [0, -1], 2, e.w("#e8d4e4", 0.3));
  }, { side: 0.6 });

  // 6. The house of fun, and the hall.
  const front = [[-66, 0], [66, 0], [66, 74], [0, 152], [-66, 74]] as const;
  /** Where each ball of his hair sits over the roof, and where it lies as wool; its size (0 to 2). */
  const HAIR = Array.from({ length: 21 }, (_, i) => {
    const a = ((i % 13) / 12) * Math.PI;
    const inner = i > 12;
    const b2 = inner ? ((i - 12.5) / 8) * Math.PI : a;
    const r = inner ? 0.86 : 1;
    const side = Math.cos(b2) < 0 ? -1 : 1;
    const n = Math.floor(i / 2);
    return { u: Math.cos(b2) * 76 * r, v: 80 + Math.sin(b2) * 82 * r, big: inner ? 1 : i % 3 === 1 ? 2 : i % 2, side, to: [side * (80 + (n % 4) * 11 + (n > 3 ? 6 : 0) + (n > 7 ? 6 : 0)), n > 7 ? 25 : n > 3 ? 15 : 5] as XY };
  });
  const ball = (big: number, wool: boolean) => picture(`hair ${big} ${wool}`, [-28, -28, 28, 28], (e) => {
    const r = (15 + big * 3.4) * (wool ? 0.78 : 1);
    // Spun: three rounds of it, one in the other, their edges soft.
    e.disc(0, 0, r, (u, v) => {
      const d = Math.hypot(u, v) / r;
      const turn = Math.sin(Math.atan2(v, u) * 2 + d * 7 + big) * 0.13;
      const t = 0.5 + ((v - u * 0.5) / r) * 0.36 + turn;
      if (d > 0.92 && Math.sin(Math.atan2(v, u) * 11 + big * 2) > 0.3) return null;
      return wool ? e.n(tones(["#9c8c74", "#ccbc9c", "#f0e2c4", "#fffaec"], t), 0.54) : e.w(tones(["#a83c88", "#de5ca4", "#ff8cc8", "#ffb4dc", "#ffdcee"], t), 0.18);
    });
  }, { side: 0.52, rim: null });
  const fun = picture("house of fun", [-84, 0, 84, 160], (e) => {
    e.poly(front, (u, v) => e.w(tones(["#c88c74", "#e8b498", "#ffd4b8", "#ffe8d4"], 0.5 + (v - 60) * 0.004 - Math.abs(u) * 0.003), 0.3));
    // Eyes that have seen themselves in a mirror: shades up, lashes, brows.
    for (const s of [-1, 1]) {
      e.disc(s * 25, 88, 15, e.w("#ffffff", 0.05), 13);
      e.poly([[s * 25 - 17, 92], [s * 25 - 10, 102], [s * 25, 105], [s * 25 + 10, 102], [s * 25 + 17, 92], [s * 25 + 9, 97], [s * 25 - 9, 97]], e.w(LIMES[2], 0.15));
      e.band([[s * 40, 106], [s * 26, 114], [s * 10, 107]], () => 2.8, () => e.w("#7c2c6c", 0.2));
      e.disc(s * 48, 58, 9, e.w("#ff8cbc", 0.25), 6);
    }
    e.poly([[-7, 82], [7, 82], [11, 64], [6, 58], [-6, 58], [-11, 64]], (u) => e.w(u > 2 ? "#ffe8d4" : "#d89c84", 0.25));
    // The mouth he wants them to go in by: lips, teeth, a tongue for a carpet.
    e.poly([[-50, 50], [-30, 44], [0, 41], [30, 44], [50, 50], [42, 22], [28, 0], [-28, 0], [-42, 22]], e.w("#ff3c9c", 0.14));
    e.poly([[-42, 44], [0, 36], [42, 44], [34, 20], [22, 0], [-22, 0], [-34, 20]], "#2c0c30");
    for (let i = 0; i < 8; i++) { const u = -32 + i * 8.2; e.poly([[u, 39.6 - (1 - Math.abs(u + 4) / 40) * 3.4 + 2], [u + 7, 39.6 - (1 - Math.abs(u + 4) / 40) * 3.4 + 2], [u + 6.4, 29], [u + 0.6, 29]], e.w("#ffffff", 0.06)); }
    e.poly([[-14, 0], [14, 0], [10, 16], [0, 20], [-10, 16]], e.w("#ff7cb4", 0.3));
    for (let i = 0; i <= 12; i++) { const t = i / 12; const s = t < 0.5 ? -1 : 1; const q = Math.abs(t - 0.5) * 2; e.dot(s * 66 * q, 152 - 78 * q); }
    for (const s of [-1, 1]) for (let v = 44; v < 72; v += 10) e.dot(s * 64, v);
  }, { side: 0.52, low: [58, 0.62] });
  const pupil = picture("pupil", [-9, -10, 9, 10], (e) => { e.disc(0, 0, 7, e.on ? "#38205c" : e.n("#1c1230"), 8); e.disc(2, 3, 2.4, e.on ? "#ffffff" : e.n("#b8b0c0")); }, { side: 0.52, rim: null });
  /** `open`: how far the door's light has come out, 0 to 3. */
  const hall = (open: number) => picture(`the hall ${open}`, [-104, 0, 104, 196], (e) => {
    const m = (c: string, u: number, dark = 0.9) => e.n(u > 0 ? mix(c, MOON, 0.18) : c, dark);
    e.poly(front, (u) => m(Math.floor(u + 300) % 10 < 1 ? TAR[0] : TAR[1], u, 0.92));
    // Two round lights high in the gable, carved round; the door, as wide as a mouth, and what shines out of it.
    for (const s of [-1, 1]) { e.disc(s * 25, 88, 15, (u, v) => m(Math.floor(Math.atan2(v - 88, u - s * 25) * 4 + 20) % 2 ? TAR[3] : TAR[2], u, 0.8), 13); e.disc(s * 25, 88, 9.5, e.n("#0e0c14"), 8.5); for (const d of [0, 1, 2]) { const a = (d / 3) * Math.PI; e.bar([s * 25 - Math.cos(a) * 9, 88 - Math.sin(a) * 8], [s * 25 + Math.cos(a) * 9, 88 + Math.sin(a) * 8], 1, m(TAR[3], s, 0.8)); } }
    e.poly([[-50, 0], [50, 0], [50, 46], [30, 52], [0, 55], [-30, 52], [-50, 46]], (u, v) => { const n = Math.sin(u * 0.32 + v * 0.18) * Math.sin(v * 0.34 - u * 0.12); return m(n > 0.2 ? TAR[4] : n > -0.2 ? TAR[2] : TAR[0], u, 0.72); });
    e.poly([[-36, 0], [36, 0], [36, 38], [22, 43], [-22, 43], [-36, 38]], (u, v) => { const d = Math.hypot(u, (v - 14) * 1.1) + (3 - open) * 13; return d < 14 ? "#ffd894" : d < 24 ? "#e8a45c" : d < 33 ? "#a86840" : d < 44 ? "#6c4434" : e.n("#1c1620"); });
    for (const u of [-30, 28]) e.poly(rect(u - 2, 0, u + 3, 41), e.n(TAR[1], 0.7));
    // The roof's two boards, carved, crossing at the top, each a dragon's neck.
    for (const s of [-1, 1]) {
      e.poly([[s * 82, 58], [s * 78, 70], [-s * 10, 172], [-s * 10, 160]], (u, v) => { const d = (u * s * 0.6 + v * 0.8 + 400) % 12; return m(d < 2 ? TAR[1] : d < 7 ? TAR[4] : TAR[3], s, s > 0 ? 0.6 : 0.82); });
      e.band([[-s * 8, 166], [-s * 19, 178], [-s * 17, 189], [-s * 27, 191]], (d, of) => 4.6 - (d / of) * 2.6, () => m(TAR[4], -s, 0.66));
    }
  }, { side: 0.52 });
  /** She who sells it on a stick, and who spins it: the same stool, the same hand up. */
  const spinner = (wool: boolean) => picture(`spinner ${wool}`, [-14, 0, 18, 44], (e) => {
    const c = (q: string, dark = 0.42) => (e.on ? e.w(q, 0.4) : e.n(q, dark));
    e.poly([[-9, 0], [-7, 9], [7, 9], [9, 0], [6, 0], [4, 6], [-5, 6], [-6, 0]], c(TAR[2]));
    e.poly([[-8, 8], [8, 9], [13, 1], [10, 0], [-9, 0], [-10, 4]], (u) => c(u > 4 ? "#8ca0b8" : "#5c7490"));
    e.poly([[-6, 8], [5, 8], [4, 21], [-4, 21]], (u) => c(u > 1 ? "#9cb0c4" : "#6c84a0"));
    e.poly([[0, 6], [9, 7], [12, 1], [4, 2]], c("#e8e0d0"));
    e.disc(1, 25, 4.4, (u) => c(u > 3 ? "#ffe4cc" : "#e4b8a0"), 4.8);
    e.poly([[-4.6, 20], [-5, 27], [-1, 31.4], [4, 31], [5, 28], [0, 27.6], [-1.4, 22]], c("#f0ece4"));
    e.bar([4, 25], [5, 25], 1, c("#2a2030"));
    e.bar([2, 18], [9, 22], 2.4, c("#6c84a0"));
    e.disc(10, 22.6, 1.6, c("#e4b8a0"));
    e.bar([10, 14], [11, 36], 1, c("#c8a878"));
    if (wool) { e.disc(11, 36, 4.6, (u, v) => c(v - u > 27 ? "#fffaf0" : "#d8d0c0"), 6.4); e.bar([12, 30], [15, 8], 1, c("#f0eadc")); e.bar([15, 3], [15, 8], 2, c("#a88454")); }
    else cloud(e, 11.4, 37, 6, (q) => c(q));
  }, { side: 0.76 });

  // 7. The roller coaster: humps, lower and lower toward the quay; and what they are.
  const HUMPS = [[-78, 56, 140], [24, 44, 92], [101, 32, 54], [156, 22, 28], [196, 18, 15], [231, 17, 8]] as const;
  const hump = (i: number) => picture(`hump ${i}`, [-HUMPS[i][1] - 10, -12, HUMPS[i][1] + 10, HUMPS[i][2] + 14], (e) => {
    const [, half, up] = HUMPS[i];
    const pts = Array.from({ length: 21 }, (_, n) => { const a = Math.PI - (n / 20) * Math.PI; return [Math.cos(a) * half, -10 + Math.sin(a) ** 0.8 * (up + 6)] as XY; });
    if (e.on) {
      for (let u = -half + 8; u < half; u += 13) { const v = -10 + Math.sqrt(Math.max(0, 1 - (u / half) ** 2)) ** 0.8 * (up + 6); e.bar([u, -12], [u, v], 1, e.w("#c890b8", 0.62)); if (u + 13 < half) e.bar([u, -12], [u + 13, Math.max(-10, v - 12)], 1, e.w("#8c5c88", 0.7)); }
    }
    const w = 4.5 - i * 0.24;
    e.band(pts, () => w, (s, t) => (e.on ? e.w(t > 0.3 ? "#d8ff7c" : t > -0.3 ? "#7ca830" : "#486c20", 0.2) : e.n(t > 0.4 ? "#5c8c84" : (Math.floor(s / 4) + Math.floor((t + 1) * 2)) % 2 ? "#2c4c48" : "#3c6460", 0.62)));
    for (let n = 1; n < 20; n++) { const [u, v] = pts[n]; const a = Math.PI - (n / 20) * Math.PI; e.poly([[u - 2.6, v + w * 0.5], [u + 2.6, v + w * 0.5], [u + Math.cos(a) * 5, v + w + Math.sin(a) * 6]], e.on ? e.w("#ff5cb0", 0.12) : e.n("#1c3430", 0.7)); }
    let along = 0;
    for (let n = 1; n < pts.length; n++) { const [a, b2] = [pts[n - 1], pts[n]]; const d = Math.hypot(b2[0] - a[0], b2[1] - a[1]); for (let q = 11 - (along % 11); q <= d; q += 11) { const [u, v] = [a[0] + ((b2[0] - a[0]) * q) / d, a[1] + ((b2[1] - a[1]) * q) / d]; if (v > -4) e.dot(u, v, (Math.floor((along + q) / 11) % 4) === 1 ? "#ffb0dc" : BULB); } along += d; }
  }, { side: 0.6, low: [34, 0.74] });

  /** The train is a sea serpent: its head on a slope of `deg`, and one of its humps, that one sits in. */
  const head = (deg: number) => picture(`train head ${deg}`, [-22, -22, 26, 26], (e) => {
    const a = (deg * Math.PI) / 180;
    const at = (x: number, y: number): XY => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)];
    const q = (list: readonly XY[], c: Paint) => e.poly(list.map(([x, y]) => at(x, y)), c);
    for (const [x, h] of [[-10, 8], [-5, 11], [0, 11], [5, 8]] as const) q([[x - 3, 8], [x - 4, 9 + h], [x + 4, 9]], e.w("#ff4cb0", 0.03));
    q([[-14, -5], [-14, 8], [-4, 12], [6, 11], [14, 6], [22, 5], [23, 0], [14, -2], [2, -5]], (_u, v) => e.w(v > 5 ? "#a8e070" : "#5cae58", 0.12));
    q([[2, -4], [20, -2], [18, -6], [4, -9], [-8, -8]], e.w("#d8f8a0", 0.12));
    for (const x of [8, 13, 18]) q([[x, -1], [x + 3, -1], [x + 1.4, -4.4]], e.w("#ffffff", 0.05));
    q([[-5, 4], [13, 4], [12, 9.4], [-4, 10]], e.w("#fff4fa", 0.05));
    q([[-3, 5], [4, 5], [4, 9], [-2, 9]], e.on ? "#241a48" : e.n("#141020"));
    q([[6, 5], [11.6, 5], [11, 8.8], [6, 9]], e.on ? "#241a48" : e.n("#141020"));
  }, { side: 0.66 });
  const car = picture("train car", [-9, -8, 9, 14], (e) => {
    e.disc(0, 0, 7.4, (_u, v) => e.w(v > 2 ? "#a8e070" : v > -3 ? "#5cae58" : "#d8f8a0", 0.12));
    e.poly([[-3, 6], [3, 6], [0, 12]], e.w("#ff4cb0", 0.03));
    e.dot(0, 0);
  }, { side: 0.66 });
  /** The way over the humps, from the first one's foot to the last's: places along it, 4 px apart. */
  const TRACK: readonly XY[] = (() => {
    const all: XY[] = HUMPS.flatMap(([u, half, up]) => Array.from({ length: 41 }, (_, n) => { const a = Math.PI - (n / 40) * Math.PI; return [u + Math.cos(a) * half, -10 + Math.sin(a) ** 0.8 * (up + 6)] as XY; }));
    const out: XY[] = [all[0]];
    let left = 4;
    for (let i = 1; i < all.length; i++) {
      let [a, b2] = [all[i - 1], all[i]];
      let d = Math.hypot(b2[0] - a[0], b2[1] - a[1]);
      while (d >= left) { a = [a[0] + ((b2[0] - a[0]) * left) / d, a[1] + ((b2[1] - a[1]) * left) / d]; out.push(a); d -= left; left = 4; }
      left -= d;
    }
    return out;
  })();
  /** What falls out of a gate with taste: a pair of dark glasses. */
  const glasses = picture("dragon's glasses", [-16, -7, 16, 7], (e) => { e.poly(rect(-14, -5, 14, 5), e.n("#d8ccd8", 0.5)); for (const s of [-1, 1]) e.poly(rect(s * 7 - 5, -3.4, s * 7 + 5, 3.4), e.n("#1c1434")); });

  // The old town, the morning after (what the rune gives back): all he has seen by night, small, on the slope over the harbour, with the sun on it.
  /** The hour it stands in: its shadows, the sun's colour on what is turned to it (the right), the mist between the farther and the nearer. */
  const MORNING = { shade: "#3c3656", sun: "#ffb98c", mist: "#b8808c" } as const;
  /** An easel in another's: a thing's own painting, `k` as large, its foot at (u, v), `far` gone into the mist. */
  const small = (e: Easel, u0: number, v0: number, k: number, far: number): Easel => {
    const q = (list: readonly XY[]) => list.map(([u, v]) => [u0 + u * k, v0 + v * k] as XY);
    const back = (c: Paint): Paint => (typeof c === "string" ? c : (u, v) => c((u - u0) / k, (v - v0) / k));
    const m = (c: string, dark = 1) => mix(mix(c, MORNING.shade, 0.34 + dark * 0.2), MORNING.mist, far);
    return { p: e.p, k: e.k * k, on: false, poly: (l, c) => e.poly(q(l), back(c)), bar: (a, b2, w, c) => e.bar(...(q([a, b2]) as [XY, XY]), w * k, c), disc: (u, v, r, c, ry = r) => e.disc(u0 + u * k, v0 + v * k, r * k, back(c), ry * k), band: (l, half, c) => e.band(q(l), (s, of) => half(s / k, of / k) * k, (s, t, of) => c(s / k, t, of / k)), px: (u, v) => e.px(u0 + u * k, v0 + v * k), dot: () => undefined, n: m, w: m };
  };
  /** The slope's height at `u` of 1, from the shore's end of the town up to its church. */
  const slope = (q: number) => 58 * (1 - q) ** 1.25 + 5 * Math.sin(q * 11) * (1 - q) + 3;
  /** Where a house stands (along the slope, how far down it from its top to the shore), how wide, and whether it smokes. */
  const HOMES = [[0.02, 0.86, 17, 1], [0.13, 0.7, 15, 0], [0.4, 0.82, 16, 1], [0.52, 0.62, 15, 0], [0.3, 0.52, 19, 1], [0.03, 0.42, 20, 0], [0.62, 0.36, 19, 1], [0.46, 0.24, 22, 0], [0.1, 0.1, 25, 1], [0.78, 0.1, 20, 0]] as const;
  /** Down by the shore, where nothing on the quay stands before them: the house whose shutter opens, the horse, the child. */
  const shore = () => (upright() ? { house: 55, horse: 84, child: 103 } : { house: 166, horse: 197, child: 219 });
  const wideOf = () => (upright() ? 150 : 262);
  const home = (e: Easel, u: number, v: number, w: number, far: number, front: boolean) => {
    const m = (c: string, dark = 0.8) => mix(mix(c, MORNING.shade, 0.3 + dark * 0.2), MORNING.mist, far);
    const [wall, up] = [w * 0.3, w * 0.36];
    e.poly(rect(u - w * 0.42, v - 6, u + w * 0.42, v + wall), (x, y) => (x > u + w * 0.2 ? mix(m("#8c6c50"), MORNING.sun, 0.26) : m(Math.floor(y - v + 60) % 3 < 1 ? "#4c3a30" : "#6e5440")));
    e.poly([[u - w * 0.56, v + wall - 1], [u + w * 0.56, v + wall - 1], [u + w * 0.34, v + wall + up], [u - w * 0.34, v + wall + up]], (x, y) => { const h = (y - v - wall) / up; return h > 0.8 ? mix(m("#8c9c54"), MORNING.sun, 0.5) : x > u + w * 0.36 ? mix(m("#7c8c4c"), MORNING.sun, 0.34) : m(rnd(Math.floor(x), Math.floor(y)) < 0.24 ? "#6c7c44" : "#50603a"); });
    if (!front) e.poly(rect(u - w * 0.08, v, u + w * 0.08, v + wall * 0.74), m("#2c2428", 1));
  };
  const town = picture("the old town", [-34, -8, 270, 132], (e) => {
    const W = wideOf();
    const at = (q: number) => q * W;
    const ground = (u: number) => (u > W ? Math.max(-8, slope(1) - (u - W) * 1.4) : slope(Math.max(-0.3, u / W)));
    // From the top of the slope down, each a little less in the mist: the church; the carved one; the hall, the mill; the wall with its shields; the crane.
    const put = (p: Picture, q: number, down: number, k: number, far: number) => p.draw(small(e, at(q), Math.min(...[-0.62, 0, 0.62].map((s) => ground(at(q) + s * p.box[2] * k))) * down, k, far));
    const hill = (down: number, far: number) => e.poly([[-34, -8], ...Array.from({ length: 153 }, (_, i) => { const u = -34 + i * 2; return [u, ground(u) * down] as XY; }), [270, -8]], (u, v) => { const edge = ground(u) * down - v; return edge < 1.4 ? mix(mix("#7c8a50", MORNING.sun, 0.44), MORNING.mist, far) : mix(mix(rnd(Math.floor(u / 3), Math.floor(v / 2)) < 0.3 ? "#5c6a44" : "#4c5a40", MORNING.shade, 0.5), MORNING.mist, far + (edge < 12 ? 0 : 0.05)); });
    hill(1, 0.3);
    put(church(0), 0.2, 0.98, 0.29, 0.26);
    put(stave, 0.5, 0.97, 0.25, 0.24);
    for (const [q, d, w] of HOMES) if (d > 0.65) home(e, at(q), ground(at(q)) * d, w, 0.24, false);
    hill(0.62, 0.17);
    put(mill, 0.7, 0.6, 0.2, 0.15); put(millFloor, 0.7, 0.6, 0.2, 0.15);
    put(hall(0), 0.33, 0.5, 0.2, 0.13);
    for (const [q, d, w] of HOMES) if (d > 0.3 && d <= 0.65) home(e, at(q), ground(at(q)) * d, w, 0.13, false);
    hill(0.28, 0.07);
    for (const s of [0.16, 0.16 + 45 / W]) put(rampart, s, 0.2, 0.2, 0.05);
    for (const s of [0.16, 0.16 + 45 / W]) for (const [i, u] of TARGETS.entries()) e.disc(at(s) + u * 0.2, ground(at(s)) * 0.2 + 9, 2.4, mix(mix(["#4c7ca8", "#b08c5c", "#5c8c74"][i % 3], MORNING.shade, 0.3), MORNING.sun, 0.1));
    const c: XY = [at(0.93), 33];
    // (Its own few lines at this size, not the great one's many.)
    const wood = (q: string) => mix(mix(q, MORNING.shade, 0.34), MORNING.mist, 0.04);
    for (const s of [-1, 1]) e.bar([c[0], c[1]], [c[0] + s * 13, 1], 2, wood(TAR[1]));
    e.bar([c[0], c[1]], [c[0], c[1] + 34], 2, wood(TAR[2])); e.bar([c[0] - 3, c[1] + 34], [c[0] + 34, c[1] + 34], 2, wood(TAR[3])); e.bar([c[0], c[1] + 22], [c[0] + 13, c[1] + 33], 1, wood(TAR[2]));
    e.bar([c[0] + 33, c[1] + 34], [c[0] + 33, c[1] + 10], 1, wood("#d8ccb0")); e.poly(rect(c[0] + 30, c[1] + 6, c[0] + 36, c[1] + 10), wood(STONE[3]));
    for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2 + 0.2; e.bar([c[0], c[1]], [c[0] + Math.cos(a) * 23, c[1] + Math.sin(a) * 23], 1, wood(TAR[2])); }
    for (let i = 0; i < 90; i++) { const a = (i / 90) * Math.PI * 2; const [u, v] = [Math.cos(a), Math.sin(a)]; e.bar([c[0] + u * 21.6, c[1] + v * 21.6], [c[0] + u * 24, c[1] + v * 24], 1, u + v > 0.5 ? mix(wood(TAR[4]), MORNING.sun, 0.4) : wood(TAR[i % 4 ? 2 : 1])); }
    for (const [q, d, w] of HOMES) if (d <= 0.3) home(e, at(q), ground(at(q)) * d, w, 0.03, false);
    home(e, shore().house, 4, 27, 0, true);
    hill(0.06, 0);
    // The sun is low, to the right: what has nothing beside it there is lit along its edge.
    const { p } = e;
    const was = [...p.c];
    for (let y = 1; y < p.h; y++) for (let x = 0; x < p.w - 1; x++) if (was[y * p.w + x] && !was[y * p.w + x + 1]) p.c[y * p.w + x] = mix(was[y * p.w + x]!, MORNING.sun, 0.62);
  }, { side: 1, rim: null });
  /** The shutter in the house by the shore: `open` 0 to 3, and who has slept late enough. */
  const shutter = (open: number) => picture(`shutter ${open}`, [-7, -1, 8, 9], (e) => {
    const c = (q: string, sun = 0.12) => mix(mix(q, MORNING.shade, 0.24), MORNING.sun, sun);
    e.poly(rect(-3, 0, 3, 7), open ? c("#3c2a2c") : c("#6c5440", 0));
    if (open > 1) { e.disc(0.4, 3.4, 1.9, c("#f0c0a4", 0.2), 2.2); e.bar([-1, 5.4], [2, 5.4], 1.6, c("#e8dcc0", 0.2)); if (open > 2) e.bar([1, 0.6], [4.4, 0.6], 1, c("#8ca4bc", 0.3)); }
    if (open) e.poly(open > 1 ? rect(-6.4, -0.4, -3, 7.4) : rect(-4.6, 0, -2.6, 7), c("#a07c54", 0.3)); else e.bar([0, 0], [0, 6], 1, c("#4c3a30", 0));
  }, { side: 1, rim: null });
  /** By the shore: the horse that stayed; and a child that has got hold of the last thing left of the fair. */
  const grazing = (head: number) => picture(`grazing ${head}`, [-14, -1, 14, 22], (e) => horse(0, 4, -1, false).draw(small(e, 0, 0, 0.4 + head * 0, 0)), { side: 1, rim: null });
  const child = picture("child", [-4, 0, 5, 12], (e) => {
    const c = (q: string, sun = 0.14) => mix(mix(q, MORNING.shade, 0.24), MORNING.sun, sun);
    for (const u of [-1, 1]) e.bar([u, 0], [u, 3], 1, c("#5c5048"));
    e.poly([[-2.4, 2.6], [2.4, 2.6], [1.6, 7], [-1.6, 7]], (u) => c(u > 0.4 ? "#c8a878" : "#94704c"));
    e.bar([1, 6], [3.4, 8], 1, c("#c8a878"));
    e.disc(0, 9, 1.9, (u) => c(u > 0.6 ? "#ffe0c4" : "#e4b498"), 2.1);
    e.bar([-1.4, 10.4], [1, 10.8], 1.4, c("#a8683c", 0.3));
  }, { side: 1, rim: null });
  const balloon = picture("balloon", [-5, -1, 5, 11], (e) => { e.disc(0, 5.6, 4.2, (u, v) => (u > 1.6 && v > 6 ? "#ffd0e4" : u < -2 ? "#d8508c" : "#ff78b4"), 4.9); e.bar([0, 0.4], [0, 0.4], 1, "#d8508c"); }, { side: 1, rim: "#8c3c64" });

  return { town, shore, shutter, grazing, child, balloon, slope, HOMES, wideOf, picture, gate, lamps, helmet, stave, castle, church, carousel, deck, old, mill, millFloor, stones, horse, wheel, tread, legs, stilts, gondola, bust, BUSTS, whole, POSES, TREAD, jib, tower, block, WHEEL, TURN, gallery, target, rampart, duck, TARGETS, fun, pupil, HAIR, ball, hall, spinner, hump, HUMPS, sag, sagAhead, SAGS, yoke, bowl, SEAT, mason, head, car, TRACK, glasses, LAMPS };
}


// --- The list ------------------------------------------------------------------------------------------------------------------------------------------------

/** The steps his lamps take to go out over a ride, from its left to its right. */
const OUT = 16;
/** Where the wheel's hub stands over the still water, and once he is up on the wall (world y), upright and on its side: it is far enough off to rise only a part of the way with him. */
const HUBS = [[116, 71], [200, 121]] as const;

/** The air round a ride that is lit: a breath of its light, `r` px, in few steps. One to a ride, copied. */
const haze = (r: number, flat: number) => glow("fair", r, stepsOf("#ff90c4", 9, 0.17, 0.012), flat, 0.1);
const aglow = (x: number, y: number, r: number, a: number, flat = 1) => {
  if (a <= 0 || typeof document === "undefined") return;
  const [sx, sy] = [Math.round(x - view.camX - r), Math.round(y - view.camY - Math.round(r * flat))];
  // (A picture at rest is wider than the view, and `lay` paints no more than the view shows.)
  if (resting) ctx().drawImage(whole(haze(r, flat)), sx, sy);
  else lay(ctx(), haze(r, flat), sx, sy, a, false);
};

/**
 * The still water has all of it once more: what is on the near layer over the pool's edge, turned over (`falling.ts`'s `mirror`, from that layer's own
 * canvas). `y`: the water's row on the screen.
 */
const DEEP = { tall: 200, wide: 90 } as const;
export function fairInWater(g: CanvasRenderingContext2D, near: CanvasRenderingContext2D, y: number, tall: boolean, t: number) {
  if (DRESSED.on) mirror(g, y, tall ? DEEP.tall : DEEP.wide, 1, 0.56, view.reduced ? 0 : t, near.canvas, y);
}

/** Two of the coaster's humps are nearer than the rest, out in the water before the quay, and are never quite still. Lit as the others are; `up` px high. */
export function fairCoil(x: number, water: number, up: number) {
  if (since(6, x, water - 24) >= 0) return;
  for (let i = -11; i <= 11; i++) {
    const v = water - Math.round(up * Math.sqrt(1 - (i / 12) ** 2));
    R(x + i, v - 1, 1, 2, i % 5 === 0 ? BULB : "#a8d838");
    if (i % 5 === 0) R(x + i, v - 3, 1, 1, "#ff8cc4");
  }
}
/**
 * Where a moonlit stone in the street ends with one of the rides behind it: column, row, which side is open, how many tiles of it stand open. A
 * narrow dark seam is laid beside each, on the street's own canvas (behind the stone, over the ride): whatever is lit there, he sees where the
 * stone stops. (Denser where the church's lit windows go by, and narrow by the wall that rises.)
 */
const SEAMS = [[48, 9, -1, 8], [49, 9, 1, 8], [60, 17, -1, 6], [62, 15, -1, 2], [92, 15, 1, 4], [138, 10, -1, 7], [150, 7, -1, 1], [152, 7, 1, 1], [162, 7, -1, 1], [164, 7, 1, 1], [175, 10, 1, 4], [176, 8, -1, 3], [176, 8, 1, 4], [236, 13, -1, 1]] as const;
/** The seams, `a` of them (they go as the dawn comes); and the wheel's light on the corner of the town wall it stands behind, dark by itself there. */
export function besideTheRides(g: CanvasRenderingContext2D, a: number, risen: (c: number, r: number) => boolean) {
  if (!DRESSED.on || a <= 0) return;
  for (const [c, r, side, down] of SEAMS) {
    const x = (side < 0 ? c : c + 1) * TILE - view.camX;
    // (One of them is a wall that rises: nothing stands there before it has.)
    if (x < -8 || x > view.w + 8 || !risen(c, r)) continue;
    const y = r * TILE - view.camY;
    for (const [i, q] of (c === 176 ? [0.9] : c === 60 ? [0.94, 0.88, 0.76] : [0.9, 0.8, 0.62]).entries()) {
      g.fillStyle = `rgba(10, 14, 32, ${q * a})`;
      g.fillRect(side < 0 ? x - 2 - i * 2 : x + i * 2, y, 2, down * TILE - (down > 2 ? i * 6 : 0));
    }
    // (By the courses of the wall, four pixels of it at a time: a light on stone, and not a bar.)
    if (c === 138 && since(3, c * TILE, r * TILE) < 0) for (let k = 0; k < 11; k++) for (let i = 0; i < 6; i++) {
      const q = 0.5 * (1 - i / 6) * (1 - k / 11) - ((i + k) % 2) * 0.03;
      if (q < 0.03) continue;
      g.fillStyle = `rgba(255, 184, 220, ${q * a})`;
      g.fillRect(x + i * 3 + (k % 2), y + k * 8, 3, 7);
      if (k % 2 && !i) g.fillRect(x, y + k * 8, 1, 7);
    }
  }
}
export const fairOn = () => DRESSED.on;

/** The old town by the light of day (order 143): `d` how far the dawn has come; the level draws it on its near layer from the serpent's end on. `right`: the last picture's camera. */
export const morning = (d: number, t: number, row: number, right: number) => void (DRESSED.on && atDawn?.(d, t, row, right));
let atDawn: ((d: number, t: number, row: number, right: number) => void) | null = null;

export function hisGamlebyen(his: His, at: { street: number; wall: number; bank: number; town: number; market: number; quay: number; flags: readonly number[] }): readonly Worn[] {
  const P = rides(his);
  const { smooth, clamp } = his;
  const { flags: F } = at;
  const size = flatSize;
  /** Fainter: what the moon shows once the eye is used to the dark. In few steps. */
  const faint = (a: number, draw: () => void) => {
    const n = Math.round(clamp(a) * 6) / 6;
    if (n <= 0) return;
    const g = ctx();
    const was = g.globalAlpha;
    g.globalAlpha = was * n;
    draw();
    g.globalAlpha = was;
  };
  /** The lights go out from the left: what it was to the right of the line, what it is to the left. */
  const sweep = (x: number, y: number, half: number, q: number, was: () => void, is: () => void) => {
    if (q >= 1) return is();
    const cut = Math.round(x - half + clamp(q) * half * 2);
    within(cut, y - 400, x + half + 40 - cut, 900, was);
    within(x - half - 40, y - 400, cut - (x - half - 40), 900, is);
  };

  /** How much of a ride's light is in the air. */
  const dim = (age: number, n = OUT) => (age < 0 ? 1 : view.reduced ? 0 : Math.round((1 - clamp(age / n)) * 8) / 8);

  // 1. The gate.
  const gates: Worn["draw"] = (x, y, age) => {
    const s = size(0.5);
    const lit = (on: boolean) => { P.lamps.at(x, y, on); P.gate(0, true).at(x, y, on); };
    const cap = Math.round(y - 161 * s);
    const air = () => aglow(x, y - 96 * s, Math.round(118 * s), dim(age));
    if (age < 0) return atRest("gate lit", x, y, [120 * s, 216 * s, 24 * s], () => { air(); lit(true); P.helmet.at(x, cap, true); });
    if (view.reduced || age > 90) return atRest("gate dark", x, y, [108 * s, P.stave.box[3] * s + 3, 4], () => { P.stave.at(x, y); P.gate(1, false).at(x, y); });
    air();
    faint((age - 8) / 42, () => P.stave.at(x, y));
    const q = age >= 36 ? 1 : age < 24 ? 0 : Math.floor((age - 24) / 3 + 1) / 4;
    if (age < OUT) sweep(x, y, 84 * s, age / OUT, () => lit(true), () => lit(false));
    else P.gate(Math.min(1, q), age < 19).at(x, y);
    // The lamps come down like peas; two pairs of dark glasses; and the helmet, that had only their noses to stand on.
    if (age >= OUT) for (const [i, [u, v]] of P.LAMPS.entries()) { const f = age - OUT - rnd(i, 1) * 16; const h = v * s - fell(f); if (h > 0) R(Math.round(x + (u + (rnd(i, 2) - 0.5) * Math.max(0, f) * 0.6) * s), Math.round(y - h), 2, 2, i % 2 ? "#8c84a0" : "#c8c0d0"); }
    if (age >= 19) for (const d of [-1, 1]) P.glasses.at(Math.round(x + d * (20 + (age - 19) * 0.5) * s), Math.round(y - 158 * s + fell(age - 19)));
    const off = age - 26;
    P.helmet.at(Math.round(x + (off > 0 ? off * 0.24 : 0)), cap + Math.round(fell(off)), age < OUT);
  };

  // 2. The castle.
  const castles: Worn["draw"] = (x, y, age, t) => {
    const s = size(0.5);
    const air = () => aglow(x, y - 90 * s, Math.round(124 * s), dim(age));
    const full = view.reduced ? 1 : Math.round(1 + Math.sin(t * 0.045));
    if (age < 0) return atRest(`castle ${full}`, x, y, [126 * s, 216 * s, 36 * s], () => { air(); P.castle(full).at(x, y, true); });
    air();
    P.church(view.reduced || age >= 84 ? 2 : age >= 64 ? 1 : 0).at(x, y);
    if (view.reduced || age >= 62) return;
    if (age === 8 || age === 30) his.heard.x = x;
    if (age < 5) return P.castle(0).at(x, y, true);
    const n = Math.min(P.SAGS.length - 1, Math.floor((age - 5) / 8));
    P.sag(n, x, y + (age > 48 ? Math.round((age - 48) * 1.6) : 0));
  };

  // 3. The carousel.
  const HORSES = 5;
  const GO = 62;
  /** Where the last horse stands when it has walked, round the pole; and when all of them have gone where they are going. */
  const HALT = 1;
  const WALKED = 620;
  const carousels: Worn["draw"] = (x, y, age, t) => {
    const s = size(SIDE);
    atRest("the old wall", x + 124 * s, y, [246 * s, 12 * s + 3, 114 * s + 3], () => { for (let n = 0; n < 5; n++) P.old(n < 4 ? n % 3 : 3).at(Math.round(x - 116 * s) + n * Math.round(96 * s), y); });
    const ride = (i: number, at: number) => { const a = (i / HORSES) * Math.PI * 2 + (view.reduced ? 0.3 : at * 0.0088); return { a, u: Math.sin(a) * 68, d: Math.cos(a), up: 22 + (view.reduced ? 0 : Math.sin(at * 0.05 + i * 2.1) * 5) }; };
    aglow(x, y - 100 * s, Math.round(124 * s), dim(age));
    const lit = () => {
      P.carousel.at(x, y, true);
      const horses = (front: boolean) => { for (let i = 0; i < HORSES; i++) { const { u, d, up } = ride(i, t - Math.max(0, age)); if (d > 0 !== front) continue; const hx = Math.round(x + u * s); if (front || Math.abs(u) > 26) { R(hx, Math.round(y - 108 * s), 2, Math.round((108 - up + d * 6) * s), "#ffe6f4"); P.horse(i % 3, 8, 0, true, !front).at(hx, Math.round(y - (up - d * 6) * s), true); } } };
      horses(false);
      P.deck.at(x, y, true);
      horses(true);
    };
    if (age < 0) return lit();
    const dark = () => {
      const now = view.reduced ? PAST : age;
      const four = now >= 46;
      // Which goes first out from under the roof: the one farthest to the right. One of them stays, and goes to the pole: a round and a bit, and then
      // that is enough for tonight.
      const all = Array.from({ length: HORSES }, (_, i) => ({ i, ...ride(i, now >= WALKED ? 0 : t - age) })).sort((a, b2) => (a.i ? 0 : 1) - (b2.i ? 0 : 1) || b2.u - a.u);
      const place = all.map((h, rank) => {
        const stays = !h.i;
        const land = Math.max(0, h.up * (1 - clamp(now / 14) ** 2));
        const shake = now >= 36 && now < 58 ? (Math.floor(now / 3 + h.i) % 2 ? 1 : -1) : 0;
        if (stays) {
          const from = h.a % (Math.PI * 2);
          const to = HALT + (from > HALT - 2 ? Math.PI * 2 : 0);
          const a = now >= WALKED ? HALT : Math.min(to, from + Math.max(0, now - GO) * 0.0126);
          return { i: h.i, u: Math.sin(a) * (68 - 10 * clamp((now - GO) / 60)) * s + shake, v: (land - Math.cos(a) * 6) * s, back: Math.cos(a) < 0, step: now < GO || a >= to || now >= WALKED ? -1 : Math.floor(now / 9) % 4, stays };
        }
        const from = GO + rank * 15;
        const w = Math.max(0, now - from);
        return { i: h.i, u: h.u * s + shake + w * 0.8, v: (land - h.d * 6 * (1 - clamp(w / 30)) - 7 * clamp(w / 30)) * s, back: false, step: w > 0 ? Math.floor((now + rank * 5) / 8) % 4 : -1, stays };
      });
      const draw = (h: (typeof place)[number]) => {
        if (h.u > 330) return;
        P.horse(h.i % 3, four ? 4 : 8, four ? h.step : 0, false, h.back).at(Math.round(x + h.u), Math.round(y - h.v));
        // Four legs too many.
        if (four && now < 78 && !view.reduced) for (let n = 0; n < 4; n++) { const f = now - 46 - n * 2; const drop = 14 * s - fell(f) * 0.8; if (f >= 0 && drop > -6) R(Math.round(x + h.u + (n * 7 - 12 + f * (n - 1.5) * 0.24) * s), Math.round(y - h.v - drop), n % 2 ? 2 : 6, n % 2 ? 6 : 2, night(n % 2 ? "#ff8cc4" : "#f4e4ee", 0.45)); }
      };
      for (const h of place) if (h.back) draw(h);
      P.mill.at(x, y);
      P.stones.at(x, Math.round(y - 4 * s));
      for (const h of place) if (h.stays && now > GO) { const [bx, by] = [x + h.u, y - h.v - 30 * s]; for (let n = 0; n <= 12; n++) R(Math.round(x + ((bx - x) * n) / 12) - 2, Math.round(y - 40 * s + ((by - y + 40 * s) * n) / 12), Math.ceil(Math.abs(h.u) / 12) + 2, 2, night(TAR[3], 0.7)); }
      for (const h of place) if (!h.back) draw(h);
      P.millFloor.at(x, y);
    };
    if (view.reduced) return dark();
    sweep(x, y, 94 * s, age / OUT, lit, dark);
  };

  // 4. The wheel. He is in it himself.
  /** Where the wheel is in its round, degrees: nought as he hangs lowest. It has stood with him at the top until the flag before is raised. */
  const turned = (a3: number) => (view.reduced ? 140 : a3 < 0 ? -180 : ((((a3 - 300) * 0.6 + 180) % 360) + 360) % 360 - 180);
  const mood = (d: number, t: number): keyof typeof P.BUSTS => (d < -96 || d > 66 ? (t % 190 > 140 ? "bites" : "great") : d < -62 ? "sees" : d < -30 ? "away" : d < 36 ? "hides" : "peeks");
  const wheels: Worn["draw"] = (x, _y, age, t) => {
    const side = upright() ? 0 : 1;
    const s = size(0.46);
    const b2 = size(0.76);
    const [low, high] = HUBS[side];
    const y = Math.round(low + (high - low) * clamp((265 - standsNow()) / 112) - view.camYf) + view.camY;
    const a3 = since(2, F[2], at.bank - 30);
    const d = turned(age < 0 ? a3 : a3 - age);
    const FINE = 30 / P.TURN;
    const whole = Math.round(d / FINE);
    const place = (deg: number, r: number): XY => [Math.round(x + Math.sin((deg * Math.PI) / 180) * r * s), Math.round(y + Math.cos((deg * Math.PI) / 180) * r * s)];
    const frame = (n: number) => ((n % P.TURN) + P.TURN) % P.TURN;
    const cabins = (draw: (i: number, gx: number, gy: number) => void) => { for (let i = 1; i < 12; i++) draw(i, ...(place(whole * FINE + i * 30, 97) as [number, number])); };
    const air = () => aglow(x, y, Math.round(142 * s), dim(age));
    if (age >= 0) air();
    const legs = upright() || standsNow() > 260 ? P.legs : P.stilts;
    const fair = () => {
      if (age < 0) atRest(`wheel's legs ${legs.box[1]}`, x, y, [144 * s, 144 * s, 2 * s + 3 - legs.box[1] * s], () => { air(); legs.at(x, y, true); });
      else legs.at(x, y, true);
      P.wheel(frame(whole)).at(x, y, true);
      cabins((i, gx, gy) => P.gondola(i % 3).at(gx, gy, true));
      const [gx, gy] = place(whole * FINE, 97);
      P.yoke.at(gx, gy, true);
      if (age < 0) { const how = mood(d, t); P.bust(how).at(gx, gy + Math.round(P.SEAT * size(0.68)), true); }
      P.bowl.at(gx, gy, true);
    };
    if (age < 0) return fair();
    const now = view.reduced ? PAST : age;
    // How far the tread has gone round under him: he walks, then he runs.
    const gone = now < 40 ? 0 : now < 100 ? ((now - 40) ** 2 / 3600) * 84 : 84;
    const crane = () => {
      P.jib.at(x, y);
      const tower = (u: number, v: number): XY => [Math.round(x + u * s), Math.round(y + v * s)];
      P.tower.at(...(tower(134, 108) as [number, number]));
      // The stone: up as he walks, too far as he runs, and down where it was to be.
      const rest = 10;
      const top = 106;
      const v = now < 40 ? -110 : now < 100 ? -110 + (top + 110) * ((now - 40) / 60) ** 1.7 : now < 112 ? top : now < 126 ? top - (top - rest) * ((now - 112) / 14) ** 2 : rest;
      const [bx] = tower(136, 0);
      if (now < 126) R(bx, Math.round(y - 130 * s), 1, Math.max(0, Math.round((130 - v - 18) * s)), night("#d8ccb0", 0.4));
      P.block(now < 126).at(bx, Math.round(y - v * s));
      P.mason(now > 84 && now < 190).at(Math.round(x + 112 * s), Math.round(y - 2 * s));
      legs.at(x, y);
      P.tread((((Math.round((d - gone) / FINE) % P.TREAD) + P.TREAD) % P.TREAD)).at(x, y);
    };
    if (view.reduced || age > 320) return atRest(`crane ${legs.box[1]} ${Math.round((d - gone) / FINE) % P.TREAD}`, x, y, [176 * s, 146 * s, 2 * s + 3 - legs.box[1] * s], crane);
    sweep(x, y + 60, 110 * s, age / OUT, fair, crane);
    // The others' helmets drop, one after another.
    if (age < 80) cabins((i, gx, gy) => { const f = age - 10 - ((i * 5) % 11) * 2; const fy = gy + Math.round(fell(f)); if ((age >= OUT * 0.5 || f > 0) && fy < at.town + 10) P.gondola(i % 3).at(gx + Math.round(Math.max(0, f) * (i % 2 ? 0.3 : -0.3)), fy, false); });
    if (now < 8) { const [gx, gy] = place(whole * FINE, 97); P.bust("sees").at(gx, gy + Math.round(P.SEAT * size(0.68)), false); P.bowl.at(gx, gy, false); return; }
    // And he: down the inside of the rim, onto his seat; up, and walk; run; and then it stops and he does not.
    if (now < 40) { const q = clamp((now - 8) / 22); const [fx, fy] = place(d * (1 - q * q), 86); return P.whole("sits").at(fx, fy); }
    if (now < 100) { const step = Math.floor(gone / 5.2 + now / 14) % 4; const how = (now < 78 ? `walk${step}` : `run${step}`) as keyof typeof P.POSES; const [fx, fy] = place(0, 88); return P.whole(how).at(fx, fy); }
    if (now < 109) { const [fx, fy] = place((now - 100) * 6, 84); return P.whole(`run${now % 4}` as keyof typeof P.POSES).at(fx, fy); }
    const f = now - 109;
    const [fx, fy] = place(54, 84);
    const h = f * 5 - f * f * 0.034;
    if (h < -200) return;
    P.whole("star", (Math.floor(f / 7) * 45 + 45) % 360).at(Math.round(fx + f * 2.5 * b2), Math.round(fy - h * (upright() ? 1 : 0.6)));
  };

  // 5. The gallery.
  const galleries: Worn["draw"] = (x, y, age, t) => {
    const s = size(0.6);
    const DOWN = 24;
    const lane = (i: number, at: number) => (((i * 34 + at * 0.16) % 204) + 204) % 204 - 102;
    const tin = (at: number) => { for (let i = 0; i < 6; i++) { const u = lane(i, view.reduced ? 0 : at); if (Math.abs(u) < 96) P.duck(false, 0).at(Math.round(x + u * s), Math.round(y - 84 * s), true); } };
    const marks = (draw: (i: number, tx: number, ty: number) => void) => { for (const [i, u] of P.TARGETS.entries()) draw(i, Math.round(x + u * s), Math.round(y - 56 * s)); };
    const air = () => aglow(x, y - 66 * s, Math.round(140 * s), dim(age, DOWN), 0.7);
    const round = () => marks((_i, tx, ty) => P.target("round").at(tx, ty, true));
    const lit = () => { P.gallery.at(x, y, true); tin(t - Math.max(0, age)); round(); };
    if (age < 0) {
      atRest("gallery lit", x, y, [142 * s, 166 * s, 34 * s], () => { air(); P.gallery.at(x, y, true); });
      tin(t);
      return atRest("targets", x, y, [108 * s, 76 * s, 0], round);
    }
    air();
    const dark = () => { P.rampart.at(x, y); marks((i, tx, ty) => { const f = view.reduced ? 99 : age - (i + 0.5) * (DOWN / 7); P.target(f < 6 ? "round" : f < 10 ? "edge" : i).at(tx, ty); }); };
    if (view.reduced || age > 240) return atRest("gallery dark", x, y, [118 * s, P.rampart.box[3] * s + 3, 4], dark);
    sweep(x, y, 112 * s, age / DOWN, lit, dark);
    // The ducks have been waiting for this.
    for (let i = 0; i < 6; i++) {
      const u = lane(i, t - age);
      const f = age - ((u + 112) / 224) * DOWN - 5 - rnd(i, 3) * 14;
      if (Math.abs(u) >= 96 || age < ((u + 112) / 224) * DOWN) continue;
      const w = Math.max(0, f);
      if (w > 200) continue;
      P.duck(true, Math.floor(age / 5 + i) % 2).at(Math.round(x + u * s + w * (0.9 + rnd(i, 1) * 0.5)), Math.round(y - 84 * s - w * (0.7 + rnd(i, 2) * 0.4) - w * w * 0.004));
    }
  };

  // 6. The house of fun.
  const houses: Worn["draw"] = (x, y, age, _t, me) => {
    const s = size(0.52);
    const now = view.reduced && age >= 0 ? PAST : age;
    const air = () => aglow(x, y - 90 * s, Math.round(128 * s), dim(age));
    const hair = () => {
      for (const [i, h] of P.HAIR.entries()) {
        const f = now < 0 ? 0 : now >= PAST ? 1 : clamp((now - 10 - ((i * 8) % 21) * 1.1) / 28);
        const [tu, tv] = h.to;
        const u = h.u + (tu - h.u) * Math.min(1, f * 1.5);
        const v = f >= 1 ? tv : h.v + (tv - h.v) * f * f;
        const wool = now >= 0 && (now >= PAST || now > ((h.u + 104) / 208) * OUT);
        P.ball(h.big, wool).at(Math.round(x + u * s), Math.round(y - v * s), !wool);
      }
    };
    const eyes = (dx: number, dy: number, on: boolean) => { for (const d of [-1, 1]) P.pupil.at(Math.round(x + (d * 25 + dx) * s), Math.round(y - (87 + dy) * s), on); };
    const falling = now >= 0 && now < 60;
    if (now >= 0) air();
    if (now < 0) {
      atRest("house lit", x, y, [144 * s, 224 * s, 40 * s], () => { air(); hair(); P.fun.at(x, y, true); });
      // He follows whoever goes by with his eyes.
      const to = me.x <= 0 || view.reduced ? 0 : clamp((me.x - x) / 90, -1, 1);
      eyes(Math.round(to * 5), -2, true);
      P.spinner(false).at(Math.round(x - 80 * s), y, true);
      return;
    }
    if (now > 64) return atRest("house dark", x, y, [144 * s, 224 * s, 40 * s], () => { P.hall(3).at(x, y); hair(); P.spinner(true).at(Math.round(x - 64 * s), y); });
    if (!falling) { P.hall(3).at(x, y); hair(); P.spinner(true).at(Math.round(x - 64 * s), y); return; }
    if (now < OUT) sweep(x, y, 84 * s, now / OUT, () => { hair(); P.fun.at(x, y, true); eyes(0, -2, true); }, () => { hair(); P.fun.at(x, y); eyes(now % 10 < 5 ? 5 : -5, 0, false); });
    else {
      // The paint goes, from the top: a face for a moment more, then a gable.
      const line = Math.round((170 - 176 * smooth((now - 18) / 22)) * s);
      within(x - 110 * s, y - 400, 220 * s, 400 - line, () => P.hall(now < 40 ? 0 : now < 47 ? 1 : 2).at(x, y));
      if (line > 0) within(x - 110 * s, y - line, 220 * s, line + 20, () => { P.fun.at(x, y); eyes(now < 24 ? 5 : -5, 0, false); });
      hair();
    }
    P.spinner(now >= 8).at(Math.round(x - (80 - 16 * smooth((now - 8) / 40)) * s), y, now < 8);
  };

  // 7. The coaster.
  const CARS = 7;
  const coasters: Worn["draw"] = (x, y, age, t) => {
    const s = size(0.6);
    if (view.reduced ? age >= 0 : age > 130) return;
    const place = (n: number): XY => { const [u, v] = P.TRACK[Math.max(0, Math.min(P.TRACK.length - 1, n))]; return [Math.round(x + u * s), Math.round(y - v * s)]; };
    const humps = (on: boolean) => { for (const [i, [u, , up]] of P.HUMPS.entries()) { const sunk = age < 0 ? 0 : smooth((age - 20 - i * 7) / 26); if (sunk < 1) P.hump(i).at(Math.round(x + u * s), y + Math.round(sunk * (up + 30) * s), on); } };
    const air = () => aglow(x + 10 * s, y - 40 * s, Math.round(170 * s), dim(age, 20), 0.6);
    if (age >= 0) air();
    const N = P.TRACK.length + CARS * 4;
    const from = view.reduced ? 74 : Math.floor(((t - Math.max(0, age)) * 0.42) % N);
    const train = (on: boolean) => {
      const drop = age < 0 ? 0 : Math.round(fell(age - 14));
      if (drop > 200) return;
      for (let i = CARS; i >= 0; i--) {
        const n = from - i * 3;
        if (n < 1 || n > P.TRACK.length - 2) continue;
        const [cx, cy] = place(n);
        const [a, b3] = [P.TRACK[n - 1], P.TRACK[n + 1]];
        if (i) P.car.at(cx, cy - Math.round(9 * s) + drop, on);
        else P.head(Math.round((Math.atan2(b3[1] - a[1], b3[0] - a[0]) * 180) / Math.PI / 15) * 15).at(cx, cy - Math.round(12 * s) + drop, on);
      }
    };
    if (age < 0) { atRest("coaster", x, y, [264 * s, 158 * s, 66 * s], () => { air(); humps(true); }); train(true); return; }
    const half = 200 * s;
    sweep(x + 60 * s, y, half, age / 20, () => { humps(true); train(true); }, () => { humps(false); train(false); });
    for (const [i, [u, half2, up]] of P.HUMPS.entries()) for (const d of [-1, 1]) his.splash(Math.round(x + (u + d * half2) * s), y, Math.round(age - 24 - i * 7), Math.round(8 + up * 0.05));
  };

  // Their pictures, a step a frame, in the order they are wanted in by one who runs from the first step: a ride's lit self as it comes into view, what
  // it was before its flag. (What the first picture shows is made by it.)
  const all = <T,>(list: readonly T[], of: (v: T) => readonly Step[]) => list.flatMap(of);
  const upTo = (n: number) => Array.from({ length: n }, (_, i) => i);
  const [lit, unlit] = [true, false];
  /** A ride's glow, two strips of it a frame. */
  const airOf = (r: number, side: number, flat = 1): Step[] => {
    const wide = Math.round(r * size(side));
    return upTo(Math.ceil((wide * 2) / 64)).map(() => () => (typeof document === "undefined" || [0, 1].filter(() => soon(haze(wide, flat))).length ? undefined : DONE));
  };
  const busts = (list: readonly (keyof typeof P.BUSTS)[]) => all(list, (n) => P.bust(n).ahead(lit));
  const poses = (Object.keys(P.POSES) as (keyof typeof P.POSES)[]).filter((h) => h !== "star");
  /** A ride at rest laid together before it is in view (`atRest`): drawn once, far outside the picture. */
  const together = (draw: Worn["draw"], age: number, t = 0): Step[] => [() => (typeof document === "undefined" ? DONE : void draw(view.camX + 4000, view.camY, age, t, { x: 0, y: 0 }))];
  // The gate goes at the first flag. The castle is in view by then, and on its side from the first step, with the carousel close behind it.
  const gateDark = [...P.stave.ahead(), ...P.gate(0, true).ahead(), ...P.lamps.ahead(), ...P.helmet.ahead(), ...P.glasses.ahead()];
  const wayDown = all([0, 0.25, 0.5, 0.75, 1], (q) => P.gate(q, false).ahead()).concat(together(gates, PAST));
  const castleLit = [...all([2], (n) => P.castle(n).ahead(lit)), ...airOf(124, 0.5), ...all([1, 0], (n) => P.castle(n).ahead(lit)), ...[0, 35, 105].flatMap((t) => together(castles, -1, t))];
  const carouselLit = [...all(upTo(4), (n) => P.old(n).ahead()), ...airOf(124, SIDE), ...P.carousel.ahead(lit), ...P.deck.ahead(lit), ...all(upTo(6), (n) => P.horse(n % 3, 8, 0, true, n > 2).ahead(lit))];
  const queue: Step[] = [
    ...(upright() ? [...gateDark, ...castleLit, ...wayDown, ...carouselLit] : [...castleLit, ...carouselLit, ...gateDark, ...wayDown]),
    // The wheel as it stands until the third flag.
    ...airOf(142, 0.46), ...P.legs.ahead(lit), ...(upright() ? [] : P.stilts.ahead(lit)), ...P.wheel(0).ahead(lit), ...all(upTo(3), (n) => P.gondola(n).ahead(lit)), ...P.yoke.ahead(lit), ...P.bowl.ahead(lit), ...busts(["great", "bites"]), ...together(wheels, -1),
    ...P.church(0).ahead(), ...all(upTo(P.SAGS.length), P.sagAhead), ...all([1, 2] as const, (n) => P.church(n).ahead()),
    ...P.mill.ahead(), ...P.millFloor.ahead(), ...P.stones.ahead(), ...all(upTo(6), (n) => P.horse(n % 3, 8, 0, false, n > 2).ahead()), ...all(upTo(5), (k) => all(upTo(3), (n) => P.horse(n, 4, k - 1, false, false).ahead())), ...all(upTo(5), (k) => P.horse(0, 4, k - 1, false, true).ahead()),
    ...all(upTo(P.TURN), (n) => P.wheel(n).ahead(lit)), ...busts(["sees", "away", "hides", "peeks"]), ...upTo(6).map((): Step => () => (ripplesSoon(upright() ? DEEP.tall : DEEP.wide) ? undefined : DONE)),
    ...airOf(140, 0.6, 0.7), ...P.gallery.ahead(lit), ...P.duck(false, 0).ahead(lit), ...P.target("round").ahead(lit), ...together(galleries, -1),
    ...P.legs.ahead(), ...(upright() ? [] : P.stilts.ahead()), ...P.jib.ahead(), ...P.tower.ahead(), ...all([lit, unlit], (n) => P.block(n).ahead()), ...all([lit, unlit], (n) => P.mason(n).ahead()), ...all(upTo(P.TREAD), (n) => P.tread(n).ahead()), ...all(upTo(3), (n) => P.gondola(n).ahead()), ...P.bust("sees").ahead(), ...P.bowl.ahead(), ...all(poses, (h) => P.whole(h).ahead()), ...all(upTo(8), (n) => P.whole("star", n * 45).ahead()),
    ...airOf(128, 0.52), ...P.fun.ahead(lit), ...all([0, 1, 2], (n) => P.ball(n, false).ahead(lit)), ...P.pupil.ahead(lit), ...P.spinner(false).ahead(lit), ...together(houses, -1),
    ...P.rampart.ahead(), ...P.target("round").ahead(), ...P.target("edge").ahead(), ...all(P.TARGETS.map((_, i) => i), (n) => P.target(n).ahead()), ...all([0, 1], (n) => P.duck(true, n).ahead()),
    ...airOf(170, 0.6, 0.6), ...all(upTo(P.HUMPS.length), (n) => P.hump(n).ahead(lit)), ...P.car.ahead(lit), ...all(upTo(13), (n) => P.head((n - 6) * 15).ahead(lit)), ...together(coasters, -1),
    ...P.fun.ahead(), ...P.pupil.ahead(), ...all([0, 1, 2], (n) => P.ball(n, true).ahead()), ...all(upTo(4), (n) => P.hall(n).ahead()), ...P.spinner(true).ahead(), ...together(galleries, PAST), ...together(houses, PAST),
    ...all(upTo(P.HUMPS.length), (n) => P.hump(n).ahead()), ...P.car.ahead(), ...all(upTo(13), (n) => P.head((n - 6) * 15).ahead()),
    ...P.town.ahead(), ...all(upTo(4), (n) => P.shutter(n).ahead()), ...P.grazing(0).ahead(), ...P.child.ahead(), ...P.balloon.ahead()
  ];
  let asked = 0;
  const next = () => {
    while (asked < queue.length && queue[asked++]() === DONE);
  };
  /** Each ride's share of the frames: the queue is one, and is through it when the last of them is asked. */
  const AHEAD = Array.from({ length: Math.ceil(queue.length / 7) }, () => next);
  // The end. Nobody is joking.
  atDawn = (d, t, row, right) => {
    const a = smooth((d - 0.12) / 0.62);
    if (a <= 0) return;
    const g = ctx();
    const x = view.camX + Math.round((right - view.camX) * 0.4) + (upright() ? 2 : 14);
    const y = view.camY + Math.round(row);
    const W = P.wideOf();
    const place = (q: number, down: number): XY => [Math.round(x + q * W), Math.round(y - P.slope(q) * down)];
    g.globalAlpha = Math.round(a * 16) / 16;
    P.town.at(x, y);
    // Smoke, straight up: there is no wind.
    for (const [i, [q, down, w, smokes]] of P.HOMES.entries()) {
      if (!smokes) continue;
      const [hx, hy] = place(q, down);
      const top = hy - Math.round(w * 0.66);
      const go = view.reduced ? 0 : t * 0.12;
      for (let k = 0; k < 11; k++) {
        const up = k * 5 + (go % 5);
        const wide = up < 14 ? 1 : up < 34 ? 2 : 3;
        g.globalAlpha = a * 0.5 * Math.max(0, 1 - up / 55);
        R(hx - (wide >> 1) + (rnd(k - Math.floor(go / 5), i) < 0.3 ? 1 : 0), top - Math.round(up) - 5, wide, 5, "#f4dcd4");
      }
    }
    g.globalAlpha = a;
    const up = since(7, at.flags[6] + 400, at.quay - 30);
    const asked = P.shore();
    P.shutter(up < 40 ? 0 : view.reduced ? 3 : up < 52 ? 1 : up < 110 ? 2 : 3).at(x + asked.house + 2, y - 4);
    P.grazing(0).at(x + asked.horse, y - 2);
    const [cx, cy] = [x + asked.child, y - 2];
    const sway = view.reduced ? 0 : Math.round(Math.sin(t * 0.018) * 1.4);
    P.child.at(cx, cy);
    for (let k = 0; k < 14; k++) R(cx + 3 + Math.round((sway * k) / 14), cy - 9 - k, 1, 1, "#e8c8c0");
    P.balloon.at(cx + 3 + sway, cy - 22);
    g.globalAlpha = 1;
  };
  return [
    { name: "gate", flag: 0, at: 0.4, own: true, shines: true, half: 110, ends: 130, x: near(F[0], -10), y: () => at.street + lift(), ahead: AHEAD, draw: gates },
    { name: "castle", flag: 1, at: 0.4, own: true, shines: true, half: 100, ends: 130, x: near(F[1], 10), y: () => at.street + lift(), ahead: AHEAD, draw: castles },
    { name: "carousel", flag: 2, at: 0.4, own: true, shines: true, half: 330, ends: 620, x: near(F[2], 10), y: () => at.wall + lift(), ahead: AHEAD, draw: carousels },
    { name: "wheel", flag: 3, at: 0.4, own: true, shines: true, half: 460, ends: 330, x: near(F[3], -50), y: () => at.town, ahead: AHEAD, draw: wheels },
    { name: "gallery", flag: 4, at: 0.4, own: true, shines: true, half: 240, ends: 240, x: near(F[4], 10), y: () => at.market + lift(), ahead: AHEAD, draw: galleries },
    { name: "house", flag: 5, at: 0.4, own: true, shines: true, half: 130, ends: 130, x: near(F[5], 0), y: () => at.quay + lift(), ahead: AHEAD, draw: houses },
    { name: "coaster", flag: 6, at: 0.4, own: true, shines: true, half: 270, ends: 130, x: near(F[6], 60), y: () => at.quay + 16 + lift(), ahead: AHEAD, draw: coasters }
  ];
}
/** Long since. */
const PAST = 1e6;
