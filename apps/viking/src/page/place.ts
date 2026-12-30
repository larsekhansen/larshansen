import { DUSK, FIRE, HILL_BANDS, LAMP, LINE, NIGHT, VIOLET } from "./colours";
import { Pen, Plate, Shape, clamp, cut, dither, hex, mix, rnd, wander, type Ink, type Pt } from "./ink";

// Where it happens (order 147): Ekeberg's own evening as the level has it, seen closer. Munch's bands for a sky, the town and the fjord below, the
// railing out over the drop, the planks, the old lamp. Nothing of the painting is here but the bands the level already has.

/** A number for every pixel of a box, worked out for every fourth and drawn soft between them (a sky's waves need no more, and cost a sixteenth). */
export function field(x0: number, y0: number, w: number, h: number, f: (x: number, y: number) => number): (x: number, y: number) => number {
  const G = 4;
  const n = Math.ceil(w / G) + 2;
  const m = Math.ceil(h / G) + 2;
  const v = new Float32Array(n * m);
  for (let j = 0; j < m; j++) for (let i = 0; i < n; i++) v[j * n + i] = f(x0 + i * G, y0 + j * G);
  return (x, y) => {
    const u = (x - x0) / G;
    const t = (y - y0) / G;
    const i = Math.max(0, Math.min(n - 2, Math.floor(u)));
    const j = Math.max(0, Math.min(m - 2, Math.floor(t)));
    const [a, b] = [u - i, t - j];
    const k = j * n + i;
    return (v[k] * (1 - a) + v[k + 1] * a) * (1 - b) + (v[k + n] * (1 - a) + v[k + n + 1] * a) * b;
  };
}

export interface Sky {
  /** The sky's middle on the plate and how many pixels one of its bands is high there. */
  x: number;
  y: number;
  band: number;
  /** How hard it blows: how far the bands swing. */
  wind: number;
  /** How much of the light is left: 1 at its hottest, 0 night. */
  light: number;
  /** What else pulls at the bands (a scream): pixels up or down at (x, y). */
  pull?: (x: number, y: number) => number;
  seed?: number;
}
const BANDS = HILL_BANDS.map(hex);
/** The colours of the bands from the highest to the lowest: the evening's violet, then Munch's five, then the light over the ridge. */
const COURSE = [NIGHT, mix(NIGHT, VIOLET, 0.6), VIOLET, mix(VIOLET, DUSK, 0.7), DUSK, mix(DUSK, BANDS[0], 0.55), BANDS[0], BANDS[1], mix(BANDS[1], BANDS[2], 0.5), BANDS[0], BANDS[2], BANDS[1], BANDS[3], BANDS[2], mix(BANDS[3], FIRE, 0.5), BANDS[2], mix(BANDS[3], FIRE, 0.7), FIRE];

/** The sky's bands: each one tone with a paler crest and a dark seam under it, cut like grooves in a block of wood, wide here and thin there. */
export function sky(plate: Plate, s: Shape, o: Sky) {
  const { band, wind } = o;
  const seed = o.seed ?? 0;
  const at = field(s.x0, s.y0, s.w, s.h, (x, y) => {
    const u = (x - o.x) / band;
    const v = (y - o.y) / band;
    const swing = Math.sin(u * 0.21 + v * 0.16 + seed) * 1.5 + Math.sin(u * 0.47 - v * 0.33 + 1.7 + seed) * 0.6 + Math.sin(u * 0.1 - 0.9 + seed * 0.7) * 1.2;
    return v + swing * wind + wander(u * 0.5 + v * 0.8, 40 + seed) * 0.14 * wind + (o.pull ? o.pull(x, y) / band : 0);
  });
  const last = COURSE.length - 1;
  const cold = (c: Ink) => (o.light >= 1 ? c : mix(mix(c, NIGHT, (1 - o.light) * 0.8), VIOLET, (1 - o.light) * 0.15));
  const ramp = COURSE.map((c) => ({ c: cold(c), up: cold(mix(c, FIRE, 0.16)), low: cold(mix(c, NIGHT, 0.2)), seam: cold(mix(c, NIGHT, 0.48)) }));
  plate.fill(s, (x, y) => {
    const v = at(x, y) + last - 2.6;
    const i = clamp(Math.floor(v), 0, last);
    const f = v - Math.floor(v);
    const r = ramp[i];
    if (v < 0 || v >= last + 1) return r.c;
    // The seam is as thick as the block was cut deep there.
    const deep = 0.085 + 0.055 * Math.sin(x * 0.021 + i * 2.1 + seed);
    if (f > 1 - deep) return r.seam;
    if (f < deep * 0.8) return r.up;
    if (f > 0.66 - 0.12 * Math.sin(x * 0.013 + i)) return dither(x, y, (f - 0.6) * 2.4) ? r.low : r.c;
    return r.c;
  });
}

export const box = (x0: number, y0: number, x1: number, y1: number): Shape => {
  const s = new Shape(Math.round(x0), Math.round(y0), Math.max(0, Math.round(x1) - Math.round(x0)), Math.max(0, Math.round(y1) - Math.round(y0)));
  s.a.fill(1);
  return s;
};

/**
 * What lies under the hill, from the far ridge at `y` down to `foot`: the ridge, the fjord with the sky lying on it, and the town in its own dusk
 * with its lights, thicker toward the water. `x` is the picture's middle, `u` how large it all is (1 on a page the width of a phone).
 */
export function below(plate: Plate, s: Shape, y: number, foot: number, u: number, light = 1) {
  const cold = (c: Ink) => mix(c, NIGHT, (1 - light) * 0.75);
  const x1 = s.x0 + s.w;
  const water = [cold(mix(hex(HILL_BANDS[3]), FIRE, 0.35)), cold(hex(HILL_BANDS[2])), cold(mix(hex(HILL_BANDS[1]), DUSK, 0.35)), cold(mix(DUSK, VIOLET, 0.3))];
  const ridge = (x: number) => y - Math.max(1.5, 9 + 7 * Math.sin(x * 0.011 + 0.6) + 3 * Math.sin(x * 0.037) + wander(x * 0.3, 7) * 1.2) * u;
  const shore = (x: number) => y + (foot - y) * (0.52 - 0.3 * Math.sin((x - s.x0) / s.w * 3.4 + 0.35) + 0.05 * wander(x * 0.05, 11));
  // (What is the same down a whole column is worked out once for it.)
  const [ridges, shores] = [ridge, shore].map((f) => Float64Array.from({ length: s.w }, (_, i) => f(s.x0 + i)));
  const [crest, hills, dark, dusk] = [cold(mix(DUSK, FIRE, 0.2)), cold(mix(DUSK, VIOLET, 0.55)), cold(mix(NIGHT, VIOLET, 0.35)), cold(mix(VIOLET, DUSK, 0.25))];
  plate.fill(s, (x, yy) => {
    const top = ridges[x - s.x0];
    if (yy < top) return 0;
    if (yy < y) return yy < top + 2 * u ? crest : hills;
    const sh = shores[x - s.x0];
    if (yy < sh) {
      // The fjord: the sky's bands lying flat on it, broken by the wind.
      const t = (yy - y) / Math.max(1, foot - y);
      const n = wander(x * 0.045 + yy * 0.9, Math.floor(yy / (2 + t * 5)) + 3);
      const k = t * 4.2 + n * 0.9;
      return water[k < 0.7 ? 0 : k < 1.5 ? 1 : k < 2.3 ? 2 : 3];
    }
    const t = clamp((yy - sh) / Math.max(1, foot - sh));
    return dither(x, yy, t * 1.6) ? dark : dusk;
  });
  // The lights: small and many by the water, a few larger ones nearer.
  const n = Math.round((s.w * (foot - y)) / (170 * u * u));
  for (let k = 0; k < n; k++) {
    const x = Math.round(s.x0 + rnd(k, 61) * s.w);
    const sh = shore(x);
    const t = rnd(k, 62) ** 1.4;
    const yy = Math.round(sh + 2 * u + t * (foot - sh));
    if (x > x1 || !s.has(x, yy)) continue;
    const c = rnd(k, 63) < 0.72 ? mix(LAMP, cold(VIOLET), 0.15 + rnd(k, 64) * 0.5) : mix(FIRE, cold(VIOLET), 0.3);
    const big = t > 0.45 && rnd(k, 65) < 0.4 ? 2 : 1;
    plate.fill(box(x, yy, x + big, yy + big), c);
  }
}

/** The railing: a round steel tube on posts, two thinner ones under it. `y` its top, `foot` where the posts stand, `gap` from post to post. */
export function railing(plate: Plate, s: Shape, y: number, foot: number, gap: number, from: number, u: number, light = 1) {
  const steel = mix(hex("#2f3438"), NIGHT, 0.35 + (1 - light) * 0.4);
  const glint = mix(FIRE, NIGHT, 0.25 + (1 - light) * 0.6);
  const bar = (yy: number, h: number) => {
    plate.fill(box(s.x0, yy, s.x0 + s.w, yy + h), steel, s);
    plate.fill(box(s.x0, yy, s.x0 + s.w, yy + Math.max(1, h * 0.28)), glint, s);
  };
  for (let x = from; x < s.x0 + s.w + gap; x += gap) {
    plate.fill(box(x - 2.2 * u, y, x + 2.2 * u, foot), steel, s);
    plate.fill(box(x - 2.2 * u, y, x - 1.2 * u, foot), mix(glint, steel, 0.45), s);
  }
  const h = foot - y;
  bar(y + h * 0.36, Math.max(1, 2.4 * u));
  bar(y + h * 0.68, Math.max(1, 2.4 * u));
  bar(y, Math.max(2, 5 * u));
}

/** The old lamp at the end of the railing, lit: its iron post, its lantern, and the light it throws. `(x, y)` its foot. Gives the light's middle. */
export function lampPost(plate: Plate, x: number, y: number, u: number, lit: number): [number, number] {
  const pen = new Pen(plate, x, y, u);
  const iron = mix(hex("#2f3438"), NIGHT, 0.5);
  const glint = mix(LAMP, iron, 0.45);
  const [lx, ly] = pen.at(0, -236);
  if (lit > 0) {
    // The glow in the air: rings, dithered out.
    const far = 120 * u;
    plate.fill(box(lx - far, ly - far, lx + far, ly + far), (px, py) => {
      const d = Math.hypot(px - lx, py - ly) / far;
      const t = (1 - d) * (1 - d) * lit;
      return d < 1 && dither(px, py, t * 1.15) ? mix(plate.at(px, py), LAMP, 0.18 + t * 0.4) : 0;
    });
  }
  const put = (pts: readonly Pt[]) => {
    const s = pen.shape(pts);
    plate.fill(s, iron);
    plate.edge(s, -1, 0, Math.max(1, u * 1.4), glint);
  };
  put([[-14, 0, 1], [-11, -14], [-6, -22], [-4, -60], [-3.4, -206, 1], [3.4, -206, 1], [4, -60], [6, -22], [11, -14], [14, 0, 1]]);
  put([[-9, -206, 1], [9, -206, 1], [7, -214, 1], [-7, -214, 1]]);
  const glass = pen.flat([[-8, -214], [8, -214], [13, -250], [-13, -250]]);
  plate.fill(glass, lit > 0 ? mix(LAMP, 0xffffffff, 0.45) : mix(NIGHT, DUSK, 0.6));
  for (const [a, b] of [[-8, -13], [0, 0], [8, 13]] as const) pen.stroke([[a, -214], [b, -250]], 1.6, iron);
  put([[-17, -250, 1], [17, -250, 1], [8, -262], [3, -268], [0, -276, 1], [-3, -268], [-8, -262]]);
  return [lx, ly];
}

/** The deck: planks running out from us to where the sky goes on, their seams all to one point (vx, vy); the light lies on the far end. */
export function planks(plate: Plate, s: Shape, y: number, vx: number, vy: number, wide: number, light: number, near: Ink = NIGHT) {
  const far = mix(mix(DUSK, hex(HILL_BANDS[1]), 0.5), NIGHT, 0.35 + (1 - light) * 0.5);
  const lit = mix(FIRE, far, 0.35 + (1 - light) * 0.5);
  const y1 = s.y0 + s.h;
  plate.fill(s, (x, yy) => {
    // (The first row is the one its edge falls in: nobody else paints it.)
    if (yy < y - 1) return 0;
    const t = Math.max(0, yy - y) / Math.max(1, y1 - y);
    if (yy < y + 1.5) return lit;
    const k = ((x - vx) / (yy - vy)) * 100;
    const i = Math.floor(k / wide);
    const f = k / wide - i;
    const across = (wide / 100) * (yy - vy);
    if (f * across < 1 + t) return mix(near, LINE, 0.55);
    // Each board its own tone, its end sawn somewhere, the grain along it; the light on the far ones, less and less toward us.
    const own = rnd(i, 71) * 0.22;
    const grain = wander(k * 1.7 + i, i) > 0.45 && f * across > 2 ? 0.07 : 0;
    const d = clamp(t * 1.25 + own - 0.08 + grain);
    if (f * across < 2 + t && t < 0.6) return mix(lit, near, 0.35 + t);
    const c = [mix(far, lit, 0.12), far, mix(far, near, 0.35), mix(far, near, 0.62), mix(far, near, 0.85), near];
    const at = d * 5;
    const q = Math.min(4, Math.floor(at));
    return dither(x, yy, (at - q - 0.5) * 2.2 + 0.5) ? c[q + 1] : c[q];
  });
}

/** One of Loki's chairs: a plain wooden kitchen chair, seen a little from its side. `(x, y)` the middle of its seat's front edge, `u` its size, its back away from us or toward us. */
export function chair(plate: Plate, x: number, y: number, u: number, o: { back?: "far" | "near"; rim: Ink; wood?: Ink; dark?: Ink; turn?: number }): Shape {
  const pen = new Pen(plate, x, y, u, o.turn ?? 0);
  const wood = o.wood ?? hex("#4a3038");
  const dark = o.dark ?? mix(wood, LINE, 0.6);
  let all = new Shape(0, 0, 0, 0);
  const put = (pts: readonly Pt[], c: Ink, rim = true) => {
    const s = pen.flat(pts);
    plate.fill(s, c);
    if (rim) plate.edge(s, -0.5, -1, Math.max(1, u * 1.6), o.rim);
    all = all.or(s);
  };
  const far = o.back !== "near";
  // The legs behind, the back with its two boards, the seat, the legs in front.
  const back = () => {
    put([[-46, 6], [-52, -124], [-44, -126], [-37, 4]], wood);
    put([[44, 0], [47, -128], [55, -127], [53, 4]], wood);
    put([[-53, -128], [0, -134], [56, -131], [56, -108], [0, -110], [-52, -105]], wood);
    put([[-44, -34], [0, -37], [48, -35], [48, -22], [0, -24], [-43, -21]], mix(wood, dark, 0.35));
  };
  put([[-40, 6], [-44, 96], [-37, 97], [-31, 6]], dark, false);
  put([[42, 4], [48, 94], [55, 93], [51, 4]], dark, false);
  if (far) back();
  put([[-58, 14], [-48, -4], [52, -6], [66, 12], [64, 21], [-57, 23]], mix(wood, o.rim, 0.12));
  put([[-57, 15], [65, 13], [64, 21], [-57, 23]], dark, false);
  put([[-55, 22], [-59, 118], [-50, 119], [-44, 22]], wood);
  put([[52, 21], [58, 115], [67, 114], [63, 20]], wood);
  put([[-53, 66], [60, 64], [60, 71], [-53, 73]], dark, false);
  if (!far) back();
  return all;
}

export { cut };
