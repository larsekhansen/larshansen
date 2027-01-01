import { ctx, view } from "@larshansen/pixelkit/paint";
import { room } from "../alive/pixels";
import { Shelf, letGo } from "../alive/shelf";
import type { LevelDef } from "./types";

// What Loki has done to Gamle Oslo (order 136, ADR 0115): the northern lights are his head. His hair in curtains of light, his shades two holes in
// them, a grin. It is not him, it is a thing he has hung up: it looks at nobody and does nothing. At each flag one part of it lets go and is what such
// a light is, and by the last flag the real ones stand over the town.
//
// All of it is strands. A strand is a curve of light, brightest at its foot; his hair and a ray of the northern lights are the same strand in two
// states, so what lets go does not change into something else: it hangs straight. The sky's own sheets are worked out as pixels, a small part a frame,
// ahead of when they are wanted (ADR 0103), a few poses of each, and one fades into the next (ADR 0098: nothing up there is quick).

const rnd = (i: number, k: number) => {
  const v = Math.sin(i * 91.7 + k * 217.3) * 43758.5453;
  return v - Math.floor(v);
};
const clamp = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const smooth = (v: number) => {
  const x = clamp(v);
  return x * x * (3 - 2 * x);
};
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// --- Strands ------------------------------------------------------------------------------------------------------------------------------

/** A strand as it stands: its curve from its foot to its top (four points), how far its foot curls out and up, how bright, how wide, hair or ray. */
export interface State {
  p: readonly number[];
  curl: number;
  b: number;
  wide: number;
  ray: boolean;
}
export interface Strand {
  his: State;
  sky: State;
  /** 0 his pink, 1 his lime. */
  hue: 0 | 1;
  /** How far from where it begins to let go (0 to 1): the pink runs out from there. */
  far: number;
}
/** A part of him: the flag that lets it go. */
export interface Part {
  name: string;
  flag: number;
  strands: readonly Strand[];
}

/** Light gathered: his pink, his lime, the green and the blue it thins into high up, and what is dark in them. The middle of his shades is (0, 0), `x0`, `y0` the first pixel's place. */
export interface Light {
  w: number;
  h: number;
  x0: number;
  y0: number;
  lit: [Float32Array, Float32Array, Float32Array, Float32Array];
  /** 0 nothing, 1 a hole, 2 its edge, 3 a glint, 4 a dark cloud, 5 its top. */
  dark: Uint8Array;
}
export const lightOf = (w: number, h: number, x0: number, y0: number): Light => ({ w, h, x0, y0, lit: [new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h), new Float32Array(w * h)], dark: new Uint8Array(w * h) });

/** How bright a strand is along itself, in 64 steps: a hair evenly, thinning into the parting; a ray most a little over its foot, and less all the way up. */
const table = (f: (s: number) => number) => Float32Array.from({ length: 65 }, (_, i) => f(i / 64));
const HAIR = table((s) => Math.min(1, s * 14) * (s < 0.75 ? 1 - s * 0.25 : (1 - s) * 3.25));
const RAY = table((s) => (s < 0.05 ? s * 20 : ((1 - s) / 0.95) ** 1.8));
/** How a foot curls: out, and up. */
const OUT = table((s) => (1 - Math.cos(s * 3.6)) * 0.9);
const UP = table((s) => (s * 3.6 - Math.sin(s * 3.6)) * 0.42);
const SIN = Float32Array.from({ length: 1024 }, (_, i) => Math.sin((i / 1024) * Math.PI * 2));
const TURN = 1024 / (Math.PI * 2);

/** Lays strands `from` to `to` into the light: `q` 0 his, 1 the sky's; `wave` where in their swaying (0 to 2 pi). */
export function gather(l: Light, strands: readonly Strand[], from: number, to: number, q: number, wave: number) {
  const { w, h, x0, y0, lit } = l;
  for (let i = from; i < to; i++) {
    const { his, sky, hue, far } = strands[i];
    const k = clamp(q * 1.7 - far * 0.7);
    const m = smooth(k);
    const b = mix(his.b, sky.b, m) * (0.82 + 0.18 * Math.sin(i * 0.42 + wave)) * (1 - 0.3 * Math.sin(Math.PI * m));
    if (b < 0.01) continue;
    const [p, o] = [his.p, sky.p];
    const ax = mix(p[0], o[0], m), ay = mix(p[1], o[1], m), bx = mix(p[2], o[2], m), by = mix(p[3], o[3], m);
    const cx = mix(p[4], o[4], m), cy = mix(p[5], o[5], m), dx = mix(p[6], o[6], m), dy = mix(p[7], o[7], m);
    const curl = mix(his.curl, sky.curl, smooth(k * 1.8));
    const lift = Math.abs(curl);
    const half = mix(his.wide, sky.wide, m) / 2;
    const fade = 1 / (half + 1.5);
    const sway = 1.6 + 2.8 * m;
    const steps = Math.ceil(Math.abs(dy - ay) * 1.1 + Math.abs(dx - ax) * 0.8 + 10);
    // The green climbs it from its foot as the pink runs out, and thins into blue high up.
    const green = k * 3 - 0.5;
    let wasX = ax;
    let wasY = ay;
    for (let n = 0; n <= steps; n++) {
      const s = n / steps;
      const r = 1 - s;
      const ka = r * r * r, kb = 3 * r * r * s, kc = 3 * r * s * s, kd = s * s * s;
      let x = ka * ax + kb * bx + kc * cx + kd * dx;
      let y = ka * ay + kb * by + kc * cy + kd * dy;
      if (lift > 0.1 && s < 0.34) {
        const f = ((1 - s / 0.34) * 64) | 0;
        x += curl * OUT[f];
        y -= lift * UP[f];
      }
      // As much light a pixel of its length, however its curve is walked, shared between the two rows it lies on.
      const lx = x - wasX, ly = y - wasY;
      const long = n ? Math.min(1.5, Math.sqrt(lx * lx + ly * ly)) : 0;
      wasX = x;
      wasY = y;
      x += SIN[((wave + y * 0.02 + i * 0.03 + 63) * TURN) & 1023] * sway * (0.35 + 0.65 * r) - x0;
      const fy = y - y0;
      const row = Math.floor(fy);
      if (row < 0 || row >= h - 1) continue;
      const at = (s * 64) | 0;
      const v = b * long * ((1 - m) * (his.ray ? RAY : HAIR)[at] + m * RAY[at]);
      if (v < 0.004) continue;
      const low = v * (fy - row);
      const high = v - low;
      const first = Math.max(0, Math.round(x - half));
      const last = Math.min(w - 1, Math.round(x + half));
      if (green > s) {
        const blue = s < 0.34 ? 0 : s > 0.8 ? 1 : (s - 0.34) / 0.46;
        const [g1, g2] = [lit[2], lit[3]];
        for (let c = first; c <= last; c++) {
          const e = 1 - Math.abs(c - x) * fade;
          const d = row * w + c;
          g1[d] += high * e * (1 - blue), g1[d + w] += low * e * (1 - blue);
          if (blue) (g2[d] += high * e * blue), (g2[d + w] += low * e * blue);
        }
      } else {
        const g = lit[hue];
        for (let c = first; c <= last; c++) {
          const e = 1 - Math.abs(c - x) * fade;
          const d = row * w + c;
          g[d] += high * e, g[d + w] += low * e;
        }
      }
    }
  }
}

// --- The northern lights ------------------------------------------------------------------------------------------------------------------

/** How much wider than an upright phone's the sky is, and how much of its height there is: the lights reach across it, his head does not. */
let across = 1;
let height = 1;
export const reaching = (w: number) => void ((across = w > 330 ? w / 380 : 1), (height = w > 330 ? 0.62 : 1));
/**
 * The band the lights stand on: from the hills in the west along the horizon, back on itself over the town, and away overhead to the east. Its foot
 * (x, y about his nose) and how tall the light stands over it: the nearer, the taller.
 */
const BAND = [
  [-168, 104, 34], [-120, 98, 44], [-60, 86, 56], [0, 92, 62], [56, 84, 72], [90, 58, 80], [70, 34, 88], [16, 30, 96], [-44, 22, 108], [-84, -4, 124], [-66, -34, 140], [-8, -46, 150], [58, -38, 150], [118, -58, 150], [176, -80, 150]
] as const;
/** The place `u` (0 to 1) along the band. */
function onBand(u: number): [number, number, number] {
  const n = clamp(u) * (BAND.length - 3) + 1;
  const i = Math.min(BAND.length - 3, Math.floor(n));
  const f = n - i;
  const at = (k: 0 | 1 | 2) => {
    const [a, b, c, d] = [BAND[i - 1][k], BAND[i][k], BAND[i + 1][k], BAND[i + 2][k]];
    return b + 0.5 * f * (c - a + f * (2 * a - 5 * b + 4 * c - d + f * (3 * (b - c) + d - a)));
  };
  return [at(0), at(1), at(2)];
}
/** A ray at `u` along the band; `i` its own chance. `far`: on the far curtain instead, low and thin along the hills. */
function ray(u0: number, i: number, far = false): State {
  const s = Math.sin;
  // Never evenly set: a curtain is no comb. And its foot goes in small folds of its own.
  const u = u0 + (rnd(i, 9) - 0.5) * 0.014;
  let [x, y, h] = onBand(u);
  let b = 0.19;
  if (far) [x, y, h, b] = [-140 + 280 * u, 78 - 12 * s(u * 5 + 1), 58 + 18 * s(u * 13), 0.09];
  x += 5 * s(u * 47 + 1);
  y += 3 * s(u * 47);
  const [X, Y] = [x * across, y * height];
  const tall = h * height * (0.82 + 0.36 * rnd(i, 3));
  const lean = x * 0.12 + (rnd(i, 5) - 0.5) * 3;
  // Broad bands of light along it, and fine ones in them.
  const band = 0.8 + 0.3 * s(u * 31 + 2) + 0.16 * s(u * 83 + 1) + 0.3 * (rnd(i, 7) - 0.5);
  return { p: [X, Y, X + lean * 0.25, Y - tall * 0.33, X + lean * 0.6, Y - tall * 0.66, X + lean, Y - tall], curl: 0, b: b * Math.max(0.2, band), wide: 3.2, ray: true };
}

// --- His head -----------------------------------------------------------------------------------------------------------------------------

/** A lock's strands, and the lime one. */
const LOCK = 18;
const LIME = 3;
/** The hair on one side: five locks from the parting out over the temple and down, each to a point that curls out; the outer ones shorter. */
function fall(side: -1 | 1, locks: readonly number[], name: string, flag: number, from: number, to: number): Part {
  const LOW = [92, 86, 74, 58, -12] as const;
  const strands: Strand[] = [];
  for (const lock of locks)
    for (let j = 0; j < LOCK; j++) {
      const i = lock * LOCK + j;
      const v = (j + 0.5) / LOCK - 0.5;
      const u = (lock + v + 0.5) / 5;
      const [tx, ty] = [55 + lock * 14 + rnd(lock, 2) * 5, LOW[lock] + rnd(lock, 4) * 8];
      const p = [side * (tx + v * 5), ty - Math.abs(v) * 10, side * (tx - 8 + v * 16), ty - 52, side * (58 + u * 64 + v * 6), -68 - u * 30, side * (lock === 4 ? 56 : 3 + u * 20), lock === 4 ? -84 : -46 - u * 24];
      // A lock is a curtain folded: brightest along its outer edge, thinner across.
      const b = 0.62 * (0.5 + v) ** 2.4 + 0.07 + 0.05 * rnd(i, 1);
      const along = strands.length / (locks.length * LOCK - 1);
      strands.push({ his: { p, curl: side * (9 + lock * 1.5), b, wide: 1.4, ray: false }, sky: ray(mix(from, to, along), i), hue: side > 0 && lock === LIME ? 1 : 0, far: along });
    }
  return { name, flag, strands };
}
/** The hair that stands up on one side of the parting: locks from the brow to a point each, the first of them the horn of his poster. */
function crown(side: -1 | 1, locks: readonly number[], name: string, flag: number, from: number, to: number): Part {
  const TIPS = [[26, -100], [58, -90], [88, -68]] as const;
  const n = 22;
  const strands: Strand[] = [];
  for (const lock of locks)
    for (let j = 0; j < n; j++) {
      const i = lock * n + j;
      const u = (lock + j / (n - 1)) / 3;
      const v = j / (n - 1) - 0.5;
      const a = -Math.PI / 2 + 0.06 + u * 0.95;
      const [rx, ry] = [side * 47 * Math.cos(a), 46 * Math.sin(a) - 2];
      const [tx, ty] = [side * (TIPS[lock][0] + v * 3), TIPS[lock][1] + Math.abs(v) * 14];
      const p = [rx, ry, mix(rx, tx, 0.35) - side * 3, mix(ry, ty, 0.35) - 7, mix(rx, tx, 0.72) + side * 2, mix(ry, ty, 0.72) - 5, tx, ty];
      const along = strands.length / (locks.length * n - 1);
      strands.push({ his: { p, curl: 0, b: 0.55 * (0.5 - v) ** 2 + 0.1, wide: 1.8, ray: true }, sky: ray(mix(from, to, along), i + 90), hue: 0, far: Math.abs(v) * 2 });
    }
  return { name, flag, strands };
}
/** What is only the sky's, and comes as he goes: more of the band from `from` to `to`, or of the far curtain. */
function only(flag: number, n: number, from: number, to: number, far = false): Part {
  const strands = Array.from({ length: n }, (_, i): Strand => {
    const sky = ray(mix(from, to, i / (n - 1)), i + 300 + flag * 150, far);
    return { his: { ...sky, b: 0 }, sky, hue: 0, far: i / (n - 1) };
  });
  return { name: `the sky's ${flag}`, flag, strands };
}
/**
 * His head, a part a flag, and what comes for each. The face is `face`'s, and lets go at the fourth, with nearly all there is. What is left after it is
 * high up and short: it hangs over no roof of the last street.
 */
export const FACE = 3;
export const head = (): Part[] => [
  fall(1, [LIME], "the lime lock", 0, 0.34, 0.44), only(0, 24, 0.3, 0.46),
  crown(-1, [0, 1, 2], "the horn", 1, 0.72, 0.56), only(1, 30, 0.54, 0.74),
  fall(-1, [0, 1, 2, 3], "the hair on the left", 2, 0.3, 0), only(2, 50, 0.32, 0), only(2, 40, 0, 0.5, true),
  crown(1, [0], "the other horn", FACE, 0.72, 0.82), fall(1, [0, 1, 2, 4], "the hair on the right", FACE, 0.4, 0.62), only(FACE, 60, 0.7, 0.86), only(FACE, 40, 0.5, 1, true),
  crown(1, [1, 2], "the spikes on the right", 4, 0.84, 1), only(4, 40, 0.84, 1),
  fall(-1, [4], "the last lock", 5, 0.5, 0.66), only(5, 70, 0.42, 0.78), only(5, 90, 0, 1)
];

/** How far outside a lens (x, y) is, from the bridge of his nose; `loose` 1 it is a cloud, `apart` how far each has drifted. */
export function lens(x: number, y: number, apart: number, loose: number) {
  const X = Math.abs(x) - 29 - apart;
  const box = Math.max(Math.abs(X) - 22 + Math.max(0, y) * 0.28, -13 - X * 0.13 - y, y - 15 + Math.max(0, X) * 0.12 + Math.max(0, -X - 6) * 0.35);
  if (!loose) return box;
  const cloud = Math.hypot(X / (27 + 8 * loose), (y + 3 * Math.sin(X * 0.21)) / (13 - 4 * loose)) * 13 - 13 + 2.4 * Math.sin(X * 0.45 + 1);
  return mix(box, cloud, loose);
}
/**
 * Whether he grins. He does, but not the first time anybody comes here from Ekeberg (order 154, ADR 0148): then his hair and his shades hang there with no mouth,
 * and there is none in the glass that has the sky in it. Set as the level begins (`begins` in `nabolaget.ts`), and not changed while it is played.
 */
const grin = { on: true };
export const grins = (on: boolean) => void (on !== grin.on && ((grin.on = on), (job = null)));
/** His face, rows `from` to `to`: a veil of light, the two holes in it, their glint, and his grin. `q`: the holes drift apart into cloud, and the rest goes out. */
export function face(l: Light, from: number, to: number, q: number, wave: number) {
  const [apart, loose, left] = [smooth(q) * 40, smooth(q * 1.3), 1 - smooth(q * 1.3)];
  const pink = l.lit[0];
  for (let j = from; j < to; j++)
    for (let i = 0; i < l.w; i++) {
      const [x, y] = [i + l.x0, j + l.y0];
      if (Math.abs(x) > 112 || y < -60 || y > 80) continue;
      const at = j * l.w + i;
      const e = (x / 54) ** 2 + ((y - 12) / 66) ** 2;
      if (e < 1) pink[at] += 0.2 * left * (1 - e * 0.5) * (0.88 + 0.24 * rnd(x >> 1, 31)) * (0.9 + 0.1 * Math.sin(x * 0.2 + wave));
      const d = lens(x, y, apart, loose);
      const X = x - Math.sign(x) * (29 + apart);
      const g = X + y * 0.9 + 6;
      if (d < 0.5 && q > 0.45) l.dark[at] = lens(x, y - 1, apart, loose) >= 0.5 ? 5 : 4;
      else if (d < 0.5) l.dark[at] = d < -4 && left > 0.5 && ((g > 0 && g < 4) || (g > 6 && g < 7.5)) ? 3 : 1;
      else if (d < 2 && left > 0.5) l.dark[at] = 2;
      if (left > 0.5 && Math.abs(x) < 9 && y > -12 && y < -8) l.dark[at] = 1;
      const m = x / 27;
      if (!grin.on || Math.abs(m) >= 1) continue;
      const mid = 50 - m * m * 11;
      const up = mid - (1 - m * m) * (5.5 - 2.6 * Math.exp(-((x / 4) ** 2)));
      const lo = mid + (1 - m * m) * 7.5;
      if (y >= up && y <= lo && Math.abs(y - mid + 0.5) >= 0.9) pink[at] += (0.55 + (0.25 * (y - up)) / (lo - up)) * left;
    }
}

// --- To colours ---------------------------------------------------------------------------------------------------------------------------

/**
 * Six steps each of his pink, his lime, the green and its blue, and how much of the night each lets through. Softer than the invaders' own pink and lime by a
 * third and more in chroma, and never beside their red line or their near-black: `levels/nabolagetHis.test.ts` holds them apart.
 */
export const RAMPS = [
  ["#3a2a66", "#5b3480", "#8a4192", "#b9559b", "#dd7cab", "#f2b1c4"],
  ["#2f4a45", "#4f6f45", "#7c9548", "#a9ba5a", "#ccd685", "#e8edbe"],
  ["#17405a", "#176a66", "#238f70", "#45bb84", "#86dca2", "#cdf5d2"],
  ["#1c3068", "#274a83", "#326a98", "#4a90ab", "#7cb8bf", "#b9dfdc"]
] as const;
export const ALPHA = [0.3, 0.46, 0.62, 0.74, 0.84, 0.92] as const;
const STEP = [0.07, 0.17, 0.33, 0.56, 0.9, 1.45] as const;
/** A hole in the light, its edge, a glint in it; and what it is when he has gone, a dark cloud, and that cloud's top. */
const DARK = [["#04060f", 0.82], ["#dd7cab", 0.85], ["#8a4192", 0.6], ["#121a3a", 0.86], ["#4a5480", 0.8]] as const;
/** Every ink of the sky's, by its number in a sheet (0 is nothing). */
export const INKS: readonly (readonly [string, number])[] = [["#000000", 0], ...RAMPS.flatMap((r) => r.map((c, i) => [c, ALPHA[i]] as const)), ...DARK];

/** The soft light round the light: gathered two by two, and spread five each way. */
export function* bloom(l: Light, k: 0 | 1 | 2 | 3): Generator<void, Float32Array> {
  const [w, h] = [l.w >> 1, l.h >> 1];
  const src = l.lit[k];
  const a = new Float32Array(w * h);
  let any = 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const o = y * 2 * l.w + x * 2; any += a[y * w + x] = (src[o] + src[o + 1] + src[o + l.w] + src[o + l.w + 1]) / 4; }
  // (No light of that colour in this sky: no glow of it either.)
  if (!any) return a;
  yield;
  const t = new Float32Array(w * h);
  const [R, f] = [4, 1 / 9];
  for (let y = 0; y < h; y++) for (let x = -R, s = 0; x < w; x++) { if (x + R < w) s += a[y * w + x + R]; if (x > R) s -= a[y * w + x - R - 1]; if (x >= 0) t[y * w + x] = s * f; }
  yield;
  for (let x = 0; x < w; x++) for (let y = -R, s = 0; y < h; y++) { if (y + R < h) s += t[(y + R) * w + x]; if (y > R) s -= t[(y - R - 1) * w + x]; if (y >= 0) a[y * w + x] = s * f; }
  return a;
}
/** Each pixel its ink, rows `from` to `to`: the strongest of the lights there gives the colour, all of them how bright. */
export function inked(l: Light, glow: readonly Float32Array[], out: Uint8Array, from: number, to: number) {
  const half = l.w >> 1;
  for (let y = from; y < to; y++) {
    // It thins out toward the sheet's top, so there is no edge up there.
    const thin = Math.min(1, (y + 2) / 40);
    for (let x = 0; x < l.w; x++) {
      const at = y * l.w + x;
      const d = l.dark[at];
      if (d) {
        out[at] = 24 + d;
        continue;
      }
      const g = Math.min((l.h >> 1) - 1, y >> 1) * half + Math.min(half - 1, x >> 1);
      const p = l.lit[0][at] + glow[0][g] * 0.5;
      const m = l.lit[1][at] + glow[1][g] * 0.5;
      const n = l.lit[2][at] + glow[2][g] * 0.5;
      const u = l.lit[3][at] + glow[3][g] * 0.5;
      const all = (p + m + n + u) * thin;
      let i = 0;
      while (i < 6 && all >= STEP[i]) i++;
      out[at] = i ? (n + u > p + m ? (u > n ? 18 : 12) : m > p ? 6 : 0) + i : 0;
    }
  }
}

// --- The sheets ---------------------------------------------------------------------------------------------------------------------------

/** How many flags there are, how long each part takes to let go (in steps: two seconds and more), in how many poses, and how it waves. */
const FLAGS = 6;
export const TAKES = [150, 200, 220, 300, 200, 160] as const;
const POSES = 7;
const WAVES = 4;
/** Steps from one pose of the waving to the next: four of them are eight seconds. */
const WAVE = 120;
/** How far the lights drift at most, upright and on a phone on its side: a sheet has room for it on both sides. */
const DRIFT = [36, 96] as const;
/** A sheet's height, and how far over the middle of his shades it begins: on its side there is little sky. */
const HIGH = [260, 168] as const;
const OVER = [130, 72] as const;
const lying = () => (view.h > view.w ? 0 : 1);

/** One picture of the whole sky: after `state` flags, the next part `q` of the way (in eighths), at one place in its waving. */
interface Sheet {
  c: HTMLCanvasElement | null;
  ink: Uint8Array;
  w: number;
  h: number;
  /** How far over the middle of his shades it begins. */
  over: number;
}
let parts: Part[] | null = null;
let wide = 0;
let scratch: Light | null = null;
/** What does not move while a part lets go, gathered once for all the poses of it: which part, and the light. */
let rest: { of: number; l: Light } | null = null;
const clear = (l: Light) => (l.lit.forEach((f) => f.fill(0)), l.dark.fill(0), l);
const TOP = (POSES + 1) as number;
/** The work on one sheet, a small part at a time. */
function* making(w: number, state: number, q: number, wave: number): Generator<void, Sheet> {
  const [h, over] = [HIGH[lying()], OVER[lying()]];
  if (!parts || w !== wide || scratch!.h !== h) reaching(w), (parts = head()), (wide = w), (rest = null), (scratch = lightOf(w, h, -(w >> 1), -over));
  const l = scratch!;
  const a = (wave / WAVES) * Math.PI * 2;
  function* lay(to: Light, which: (p: Part) => boolean, at: (p: Part) => number): Generator<void> {
    for (const p of parts!)
      if (which(p))
        for (let i = 0; i < p.strands.length; i += 6) {
          gather(to, p.strands, i, Math.min(p.strands.length, i + 6), at(p), a);
          yield;
        }
  }
  const stands = (p: Part) => (p.flag < state ? 1 : 0);
  if (q) {
    if (rest?.of !== state) {
      const still = clear(rest?.l ?? lightOf(w, h, -(w >> 1), -over));
      rest = null;
      yield* lay(still, (p) => p.flag !== state, stands);
      rest = { of: state, l: still };
    }
    l.lit.forEach((f, i) => f.set(rest!.l.lit[i]));
    l.dark.fill(0);
    yield;
    yield* lay(l, (p) => p.flag === state, () => q / TOP);
  } else {
    clear(l);
    yield* lay(l, () => true, stands);
  }
  const gone = state < FACE ? 0 : state === FACE ? q / TOP : 1;
  if (state < FLAGS)
    for (let y = Math.max(0, over - 62); y < Math.min(h, over + 84); y += 12) {
      face(l, y, Math.min(h, y + 12), gone, a);
      yield;
    }
  const glow: Float32Array[] = [];
  for (const k of [0, 1, 2, 3] as const) {
    glow.push(yield* bloom(l, k));
    yield;
  }
  const ink = new Uint8Array(w * h);
  for (let y = 0; y < h; y += 20) {
    inked(l, glow, ink, y, Math.min(h, y + 20));
    yield;
  }
  // (Where there is a canvas its inks are not kept.)
  const c = written(ink, w, h);
  return { c, ink: c ? NONE : ink, w, h, over };
}
const NONE = new Uint8Array(0);
let lut: Uint32Array | null = null;
/** The sheet as a canvas; none where a page has none to give (a test's: it is drawn from its inks). */
function written(ink: Uint8Array, w: number, h: number): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const c = document.createElement("canvas");
  (c.width = w), (c.height = h);
  const g = c.getContext("2d")!;
  const d = room(g, w, h);
  if (!d) return null;
  lut ??= Uint32Array.from(INKS, ([c2, a]) => {
    const n = parseInt(c2.slice(1), 16);
    return ((Math.round(a * 255) << 24) | ((n & 0xff) << 16) | (n & 0xff00) | (n >> 16)) >>> 0;
  });
  const px = new Uint32Array(d.data.buffer);
  for (let i = 0; i < px.length; i++) px[i] = lut[ink[i]];
  g.putImageData(d, 0, 0);
  return c;
}

type Key = readonly [state: number, q: number, wave: number];
const name = (w: number, k: Key) => `${w} ${k.join(" ")}${grin.on ? "" : " shut"}`;
const kept = new Shelf<string, Sheet>((s) => letGo(s.c));
let wanted: Key[] = [];
let wantedW = 0;
let job: { name: string; run: Generator<void, Sheet> } | null = null;
/** What is wanted soon, the soonest first: this sky, the next part letting go, the sky after that, and their waving. What is not is let go of. */
function want(w: number, state: number, still: boolean) {
  const waves = (s: number): Key[] => (still || s > FLAGS ? [] : [1, 2, 3].map((i) => [s, 0, i] as const));
  const next: Key[] = state >= FLAGS ? [] : [...(still ? [] : Array.from({ length: POSES }, (_, i): Key => [state, i + 1, 0])), [state + 1, 0, 0]];
  wanted = [[state, 0, 0], ...next, ...waves(state), ...waves(state + 1)];
  wantedW = w;
  const keep = new Set(wanted.map((k) => name(w, k)));
  for (const n of kept.keys()) if (!keep.has(n)) kept.delete(n);
}
/** The next small part of the first sheet that is wanted and not made; false when there is nothing to do. */
function work(): boolean {
  if (!job) {
    const k = wanted.find((q) => !kept.has(name(wantedW, q)));
    if (!k) return false;
    job = { name: name(wantedW, k), run: making(wantedW, ...k) };
  }
  const r = job.run.next();
  if (!r.done) return true;
  kept.set(job.name, r.value);
  job = null;
  return true;
}
/** A sheet now, whole, whatever it takes: the first one of a level, before anybody has moved. */
export function sheet(w: number, k: Key): Sheet {
  const had = kept.get(name(w, k));
  if (had) return had;
  job = null;
  const run = making(w, ...k);
  let r = run.next();
  while (!r.done) r = run.next();
  kept.set(name(w, k), r.value);
  return r.value;
}

/** Laid on the sky, `a` of it, his shades' middle at (cx, cy). */
function lay(s: Sheet, cx: number, cy: number, a: number) {
  if (a <= 0.01) return;
  const g = ctx();
  const was = g.globalAlpha;
  g.globalAlpha = was * a;
  const [x, y] = [cx - (s.w >> 1), cy - s.over];
  if (s.c) g.drawImage(s.c, x, y);
  else
    for (let j = 0; j < s.h; j++)
      for (let i = 0; i < s.w; ) {
        const n = s.ink[j * s.w + i];
        let to = i + 1;
        while (to < s.w && s.ink[j * s.w + to] === n) to++;
        if (n) {
          const [c, o] = INKS[n];
          g.globalAlpha = was * a * o;
          g.fillStyle = c;
          g.fillRect(x + i, y + j, to - i, 1);
        }
        i = to;
      }
  g.globalAlpha = was;
}
/** How much of a sheet that is fading into another there is, `f` of the way: both are see-through, so together they are as bright as one. */
const left = (f: number) => Math.cos((f * Math.PI) / 2) ** 1.35;

/**
 * Where the middle of his shades is: under the words that stand below the page's bar, over the roofs; lower as he climbs, so on the tower they are face
 * to face, and there, upright, to the right of the tower, which would stand before his nose: lights drift.
 */
export function eyes(): { x: number; y: number } {
  const upright = view.h > view.w;
  const mid = Math.floor(view.w / 2);
  // How far he has climbed: from where the camera stands over the street.
  const up = Math.max(0, 272 - view.h * (upright ? 0.6 : 0.54) - view.camYf);
  // On its side: over the street as he sets out, and past the tower as he climbs it. Along Kruttverket it is out of sight behind the page's bar.
  const hidden = 60 * (smooth((view.camXf - 1960) / 160) - smooth((view.camXf - 2480) / 260));
  if (!upright) return { x: mid + Math.round(-75 + 171 * clamp(view.camXf / 1850) - 96 * smooth((view.camXf - 2050) / 900)), y: Math.round(view.h * 0.3 + Math.min(12, up * 0.05) - hidden) };
  return { x: mid + Math.round(DRIFT[0] * (smooth((view.camXf - 1100) / 750) - 1.3 * smooth((view.camXf - 2150) / 900))), y: Math.round(view.h * 0.32 + Math.min(12, up * 0.06)) };
}

/** The step the lights were last drawn at. */
export const hung = { t: -1, here: true };
/** Whether it hangs over the town in the picture of this step. */
export const hanging = (t: number) => hung.here && hung.t === t;
/** The part that is letting go, and how far it has come (0 to 1): never farther than its poses are made, and it catches up when they are. */
const going = { flag: -1, at: 1 };
/** The step they came up at: as he comes to the place they are made in small parts, and then they light up, over `RISES` steps; null while they are not made. */
let lit: number | null = 0;
const RISES = 40;
/** When this frame's sky was drawn, and how long a frame takes from there to the end: one that takes longer has something else new in it, and the sky waits (ADR 0103). */
const frame = { from: -1, usual: 0 };
function full(): boolean {
  if (frame.from < 0) return false;
  const took = performance.now() - frame.from;
  const more = frame.usual > 0 && took > frame.usual * 1.2 + 2;
  frame.usual = frame.usual ? frame.usual + (Math.min(took, frame.usual * 1.5) - frame.usual) * 0.05 : took;
  frame.from = -1;
  return more;
}
export const northern: ReturnType<NonNullable<LevelDef["art"]["overhead"]>> = {
  low: true,
  draw(ages, t, still) {
    frame.from = performance.now();
    const w = (view.w + 3 + DRIFT[lying()] * 2) & ~1;
    const { x, y } = eyes();
    // Come here at once (a level begun, a picture asked for): what is wanted is made whole. Else nothing is, in the middle of a run.
    const by = t - hung.t;
    const come = by < 0 || by > 30 || w !== wantedW;
    hung.t = t;
    // The last flag that is up lets go of its part, and all before it have; but one part at a time: what the fight held half way is done first.
    let last = -1;
    ages.forEach((a, i) => a >= 0 && (last = i));
    const goal = last < 0 ? 1 : clamp(ages[last] / (view.reduced ? 30 : TAKES[last]));
    if (come || going.flag > last) (going.flag = last), (going.at = goal);
    else if (going.flag < last && going.at >= 1) going.flag++, (going.at = 0);
    const flag = going.flag;
    const poses = still ? 1 : TOP;
    const has = (s: number, q: number) => kept.has(name(w, [s, q, 0]));
    // As the level begins, the first of them is made while its name is up, not all in his first frame.
    if (come) lit = t < 4 && !has(flag + 1, 0) ? null : 0;
    const ready = (i: number) => (i >= poses ? has(flag + 1, 0) : has(flag, i));
    if (!come && flag >= 0) {
      going.at = Math.min(flag < last ? 1 : goal, going.at + (Math.max(0, by) * 1.7) / TAKES[flag]);
      while (going.at < 1 && Math.ceil(going.at * poses) > 0 && !ready(Math.ceil(going.at * poses))) going.at = Math.max(0, (Math.ceil(going.at * poses) - 1) / poses);
      if (going.at >= 1 && !ready(poses)) going.at = (poses - 1) / poses;
    }
    const on = flag >= 0 && going.at < 1;
    const state = on ? flag : flag + 1;
    want(w, state, still);
    if (lit === null && !has(state, 0)) return true;
    lit ??= t;
    const up = t - lit < RISES && lit ? smooth((t - lit) / RISES) : 1;
    /** The sky after `s` flags, waving, `a` of it. */
    const waving = (s: number, a: number) => {
      const f = t / WAVE;
      const [p, q] = [0, 1].map((k) => (still ? undefined : kept.get(name(w, [s, 0, (Math.floor(f) + k) % WAVES]))));
      if (p && q) lay(p, x, y, up * a * left(f % 1)), lay(q, x, y, up * a * left(1 - (f % 1)));
      else lay(sheet(w, [s, 0, 0]), x, y, up * a);
    };
    if (!on) return waving(state, 1), true;
    // From his, by the poses between, to what it is after.
    const k = going.at * poses;
    const pose = (i: number, a: number) => (i <= 0 || i >= poses ? waving(i <= 0 ? flag : flag + 1, a) : lay(sheet(w, [flag, i, 0]), x, y, up * a));
    pose(Math.floor(k), left(k % 1));
    if (k % 1) pose(Math.floor(k) + 1, left(1 - (k % 1)));
    return true;
  },
  // As much as there is room for in a frame; more of it while they are not up yet, and for the first flag, which comes soon.
  ahead() {
    if (full() && lit !== null) return;
    const from = performance.now();
    const most = lit === null ? 6 : hung.t < 150 ? 2.5 : 1.2;
    while (work() && performance.now() - from < most);
  },
  hour: (here) => void (hung.here = here)
};

// --- Near him ------------------------------------------------------------------------------------------------------------------------------

type His = Parameters<NonNullable<LevelDef["art"]["dressed"]>>[0];
/** Where the level's own things stand. */
export interface Places {
  street: number;
  /** The first house's roof: its two eaves and its ridge. */
  roof: readonly [number, number, number, number];
  /** The block's flat roof. */
  block: number;
  /** The lantern in the lane. */
  lantern: number;
  /** The church tower's top: its left, its right, its row. */
  tower: readonly [number, number, number];
  /** The red house's window on the street. */
  pane: readonly [number, number];
}
const see = (c: string, a: number) => `rgba(${[1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)).join(", ")}, ${a.toFixed(2)})`;
/**
 * What the sky lays on the snow and in the glass by each flag: his pink until the ring has come, then for two seconds less and less of it, and the
 * green coming. In ten steps each, so nothing is new every frame.
 */
const share = (age: number): [his: number, sky: number] => {
  if (!hung.here) return [0, 0];
  const k = Math.round(smooth(age / 130) * 10) / 10;
  return age < 0 ? [1, 0] : [Math.max(0, 1 - k * 1.6), clamp(k * 1.6 - 0.6)];
};
/** A row of light on snow, `n` wide from (x, y), of the hour's two colours. */
function row(his: His, x: number, y: number, n: number, age: number, most: number) {
  const [p, g] = share(age);
  if (p > 0.05) his.R(x, y, n, 1, see(RAMPS[0][4], most * p));
  if (g > 0.05) his.R(x, y, n, 1, see(RAMPS[2][4], most * g));
}

/** Gamle Oslo, flag by flag: a roof's snow, a skylight, a lantern, a spire, a window, the snow in the street. Each has the sky in it. */
export function hisNabolaget(his: His, at: Places): ReturnType<NonNullable<LevelDef["art"]["dressed"]>> {
  const { once, stamp, R } = his;
  const ENDS = 140;
  const [r0, r1, eave, ridge] = at.roof;
  const [t0, t1, top] = at.tower;
  /** Glass with the sky in it, `w` by `h`: his shades, small, over a grin; or the green, in three folds. */
  const mirror = (w: number, h: number, mine: boolean) =>
    once(`the sky in a pane ${w} ${h} ${mine}${mine && !grin.on ? " shut" : ""}`, () => {
      const p = his.pix(w, h);
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const u = ((x + 0.5) / w - 0.5) * 2;
          const v = ((y + 0.5) / h - 0.5) * 2;
          if (mine) {
            const lensed = Math.abs(Math.abs(u) - 0.42) < 0.32 && Math.abs(v + 0.12) < 0.3;
            const hair = Math.hypot(u, v * 0.9) > 0.86;
            his.put(p, x, y, lensed ? "#0b0d1c" : hair ? (u > 0.2 && v < -0.5 ? RAMPS[1][4] : RAMPS[0][4]) : grin.on && v > 0.44 && v < 0.75 && Math.abs(u) < 0.4 ? RAMPS[0][5] : RAMPS[0][2]);
          } else {
            const f = Math.sin(u * 4.2 + v * 0.6) * 0.5 + 0.1;
            const d = v - f * 0.7;
            his.put(p, x, y, d > 0.42 ? "#14294a" : d > 0.16 ? RAMPS[2][5] : d > -0.3 ? RAMPS[2][4] : d > -0.8 ? RAMPS[2][3] : RAMPS[2][2]);
          }
        }
      return p;
    }, null);
  /** A pane that turns: his, then the green, the one let through the other in ten steps. */
  const pane = (x: number, y: number, w: number, h: number, age: number) => {
    if (!hung.here) return;
    const g = ctx();
    const a = g.globalAlpha;
    const k = age < 0 ? 0 : Math.round(smooth(age / 130) * 10) / 10;
    if (k < 1) stamp(mirror(w, h, true), x, y);
    if (k > 0) (g.globalAlpha = a * k), stamp(mirror(w, h, false), x, y);
    g.globalAlpha = a;
  };
  const panes = (w: number, h: number) => [() => mirror(w, h, true), () => mirror(w, h, false)];
  const mid = (r0 + r1) / 2;
  return [
    {
      name: "the first roof", light: true, flag: 0, at: 1, x: mid, y: eave, half: (r1 - r0) / 2 + 4, ends: ENDS, ahead: panes(4, 4),
      draw(x, y, age) {
        for (let dx = -(r1 - r0) / 2; dx < (r1 - r0) / 2; dx += 2) {
          const sy = Math.round(y - (eave - ridge) * (1 - Math.abs(dx) / ((r1 - r0) / 2)));
          for (const [j, a] of [0.95, 0.9, 0.7, 0.4].entries()) row(his, x + dx, sy + j, 2, age, a);
        }
      }
    },
    {
      name: "the skylight", flag: 1, at: 1, x: 744, y: at.block, half: 24, ends: ENDS, ahead: panes(22, 9),
      draw(x, y, age) {
        // A skylight on the block's roof, its glass leaning to the sky.
        R(x - 13, y - 12, 26, 12, "#4a4e58"), R(x - 13, y - 13, 26, 1, "#e6ebf4"), R(x - 13, y - 1, 26, 1, "#3a3e46");
        R(x - 11, y - 11, 22, 9, "#2c3a55"), pane(x - 11, y - 11, 22, 9, age);
        R(x, y - 11, 1, 9, "#4a4e58");
      }
    },
    {
      name: "the lantern", light: true, late: true, flag: 2, at: 1, x: at.lantern, y: at.street, half: 16, ends: ENDS, ahead: panes(5, 5),
      draw(x, y, age) {
        const [p] = share(age);
        // Its glass: his pink over the lamp's own light, and then the lamp's own light (the level's lamp lights itself).
        for (const dx of [-1, 2]) if (p > 0.05) R(x + dx, y - 45, 2, 6, see(RAMPS[0][4], 0.95 * p));
      }
    },
    {
      name: "the spire", light: true, flag: 3, at: 1, x: (t0 + t1) / 2, y: top, half: 44, ends: ENDS, ahead: panes(4, 4),
      draw(x, y, age) {
        // Copper takes the light along its left edge, and the snow at its foot.
        for (let i = 0; i < 52; i++) {
          const half = Math.max(1, Math.round((i / 52) * 30));
          row(his, x - half, y - 52 + i, Math.max(2, Math.round(half * 0.3)), age, 0.9), row(his, x - half + Math.max(2, Math.round(half * 0.3)), y - 52 + i, Math.round(half * 0.3), age, 0.35);
        }
        for (const [j, a] of [0.95, 0.8].entries()) row(his, t0 - 2, y - 2 + j, t1 - t0 + 4, age, a);
      }
    },
    {
      name: "the window", light: true, flag: 4, at: 1, x: at.pane[0] + 6, y: at.pane[1] + 12, half: 12, ends: ENDS, ahead: panes(12, 12),
      draw(x, y, age) {
        pane(x - 6, y - 12, 12, 12, age);
        R(x, y - 12, 1, 12, "#e9e2d2"), R(x - 6, y - 6, 12, 1, "#e9e2d2");
      }
    },
    {
      name: "the snow by the slot", light: true, flag: 5, at: 1, x: 3358, y: at.street, half: 142, ends: ENDS, ahead: panes(4, 4),
      draw(x, y, age) {
        // Both sides of the tram's slot, and not a pixel before the yellow house.
        for (const [from, to] of [[-142, -46], [-14, 14]])
          for (let dx = from; dx < to; dx += 4) {
            const n = Math.sin(dx * 0.21) + Math.sin(dx * 0.083 + 2);
            row(his, x + dx, y - 1, 4, age, 0.86 + n * 0.07);
            if (n > -0.8) row(his, x + dx, y - 2, 4, age, 0.7 + n * 0.1);
            if (n > 0.5) row(his, x + dx, y - 3, 4, age, 0.5);
          }
      }
    }
  ];
}
