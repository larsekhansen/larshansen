// The measures of a rendered sound (order 70): its peak, RMS, an A-weighted loudness, where its energy is, its edges and its mean.
// Levels are in decibels of the sample value, 0 dB being a sample of 1.0 at the speaker (where a converter clips); on that scale a
// full-scale sine's RMS is -3.0 dB.

import { SR } from "./audio.ts";
import { fft, pow2 } from "./fft.ts";

export const db = (v: number) => (v > 0 ? 20 * Math.log10(v) : -Infinity);
export const dbPow = (p: number) => (p > 0 ? 10 * Math.log10(p) : -Infinity);

/** The A-weighting of IEC 61672-1 as a gain (1 at 1 kHz). */
export function aWeight(f: number): number {
  const f2 = f * f;
  const ra = (12194 ** 2 * f2 * f2) / ((f2 + 20.6 ** 2) * Math.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2));
  return ra * 10 ** (2.0 / 20);
}

/** The signal weighted, by its spectrum (no phase change), and its energy in three bands. */
export function spectral(x: Float32Array): { weighted: Float64Array; bands: [number, number, number] } {
  const n = pow2(x.length + Math.round(0.25 * SR));
  const re = new Float64Array(n);
  const im = new Float64Array(n);
  re.set(x);
  fft(re, im);
  const bands: [number, number, number] = [0, 0, 0];
  for (let k = 0; k <= n / 2; k++) {
    const f = (k * SR) / n;
    const p = re[k] * re[k] + im[k] * im[k];
    if (k > 0) bands[f < 250 ? 0 : f < 2000 ? 1 : 2] += p * (k === n / 2 ? 1 : 2);
    const g = aWeight(f);
    re[k] *= g;
    im[k] *= g;
    if (k > 0 && k < n / 2) {
      re[n - k] *= g;
      im[n - k] *= g;
    }
  }
  fft(re, im, true);
  const total = bands[0] + bands[1] + bands[2];
  return { weighted: re.subarray(0, x.length), bands: total > 0 ? [bands[0] / total, bands[1] / total, bands[2] / total] : [0, 0, 0] };
}

export interface Measures {
  /** Seconds from its first sample to the last within 60 dB of its peak. */
  length: number;
  peak: number;
  /** RMS over its length. */
  rms: number;
  /** A-weighted RMS over its length, dB. */
  laeq: number;
  /** A-weighted level with the Fast time weighting (125 ms), its highest, dB: what a sound level meter shows for it. */
  lafmax: number;
  /** Share of its energy under 250 Hz, 250 to 2,000 Hz, over 2,000 Hz. */
  bands: [number, number, number];
  /** Its mean over everything rendered (DC). */
  mean: number;
}

/** The measures of a rendered sound `x` (after the master), from its first frame. */
export function measure(x: Float32Array): Measures {
  let peak = 0;
  let sum = 0;
  for (let i = 0; i < x.length; i++) {
    peak = Math.max(peak, Math.abs(x[i]));
    sum += x[i];
  }
  let first = 0;
  while (first < x.length && x[first] === 0) first++;
  let last = x.length - 1;
  const floor = peak * 10 ** (-60 / 20);
  while (last > first && Math.abs(x[last]) < floor) last--;
  const { weighted, bands } = spectral(x);
  let e = 0;
  let ea = 0;
  for (let i = first; i <= last; i++) {
    e += x[i] * x[i];
    ea += weighted[i] * weighted[i];
  }
  const len = Math.max(1, last - first + 1);
  // The Fast time weighting: an exponential average of the weighted square with a time constant of 125 ms.
  const k = 1 - Math.exp(-1 / (0.125 * SR));
  let y = 0;
  let ymax = 0;
  for (let i = 0; i < weighted.length; i++) {
    y += (weighted[i] * weighted[i] - y) * k;
    if (y > ymax) ymax = y;
  }
  // And after it, the average falls; it has had its highest within the sound.
  return { length: len / SR, peak, rms: Math.sqrt(e / len), laeq: dbPow(ea / len), lafmax: dbPow(ymax), bands, mean: sum / Math.max(1, x.length) };
}

export interface Edge {
  /** The step from silence to its first sample and from its last to silence, after the master. */
  start: number;
  end: number;
  /** The largest step between two samples inside it. */
  body: number;
}

/** A voice's edges: its first and last sample, and its largest step inside. A click is an edge larger than every step inside. */
export function edges(x: Float32Array): Edge {
  let body = 0;
  for (let i = 1; i < x.length; i++) body = Math.max(body, Math.abs(x[i] - x[i - 1]));
  return { start: Math.abs(x[0] ?? 0), end: Math.abs(x[x.length - 1] ?? 0), body };
}

/** The largest step one sample makes against the steps round it, over a stretch: for a cut inside a voice. */
export function stepAt(x: Float32Array, at: number, around = Math.round(0.01 * SR)): { step: number; before: number } {
  let before = 0;
  for (let i = Math.max(1, at - around); i < at; i++) before = Math.max(before, Math.abs(x[i] - x[i - 1]));
  let step = 0;
  for (let i = Math.max(1, at); i < Math.min(x.length, at + 3); i++) step = Math.max(step, Math.abs(x[i] - x[i - 1]));
  return { step, before };
}

// --- Loudness (order 78) -------------------------------------------------------------------------------------------------------

/** A biquad (normalised) run over `x`. */
function biquadRun(x: Float64Array, [b0, b1, b2]: number[], [a1, a2]: number[]): Float64Array {
  const y = new Float64Array(x.length);
  let x1 = 0, x2 = 0, y1 = 0, y2 = 0;
  for (let i = 0; i < x.length; i++) {
    const v = b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2;
    x2 = x1;
    x1 = x[i];
    y2 = y1;
    y1 = v;
    y[i] = v;
  }
  return y;
}

/**
 * ITU-R BS.1770's K-weighting at this rate, from the analogue prototype that gives the standard's 48 kHz coefficients exactly
 * (libebur128's): a high shelf of +4 dB from about 1.7 kHz (the head), then a high pass at 38 Hz.
 */
function kWeight(x: Float64Array): Float64Array {
  {
    const f0 = 1681.974450955533, G = 3.999843853973347, Q = 0.7071752369554196;
    const K = Math.tan((Math.PI * f0) / SR);
    const Vh = 10 ** (G / 20);
    const Vb = Vh ** 0.4996667741545416;
    const a0 = 1 + K / Q + K * K;
    x = biquadRun(x, [(Vh + (Vb * K) / Q + K * K) / a0, (2 * (K * K - Vh)) / a0, (Vh - (Vb * K) / Q + K * K) / a0], [(2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0]);
  }
  const f0 = 38.13547087602444, Q = 0.5003270373238773;
  const K = Math.tan((Math.PI * f0) / SR);
  const a0 = 1 + K / Q + K * K;
  return biquadRun(x, [1, -2, 1], [(2 * (K * K - 1)) / a0, (1 - K / Q + K * K) / a0]);
}

/**
 * Integrated loudness in LUFS by ITU-R BS.1770-4 (EBU R 128): the K-weighting (a high shelf of +4 dB from about 1.7 kHz, a high pass at
 * 38 Hz), 400 ms blocks overlapping by 75 %, the absolute gate at -70 LUFS and the relative gate 10 LU under the gated mean. `x` is one
 * channel, counted as one channel (a phone playing it on two speakers would read 3 dB more). Also the loudest 400 ms block (momentary)
 * and the share of blocks over the absolute gate. -Infinity when nothing passes the gate.
 */
export function loudness(x: Float32Array): { integrated: number; momentary: number; gated: number; blocks: number } {
  const k = kWeight(Float64Array.from(x));
  const block = Math.round(0.4 * SR);
  const hop = Math.round(0.1 * SR);
  const z: number[] = [];
  // A running sum of the squares, for the blocks.
  const sq = new Float64Array(k.length + 1);
  for (let i = 0; i < k.length; i++) sq[i + 1] = sq[i] + k[i] * k[i];
  for (let a = 0; a + block <= k.length; a += hop) z.push((sq[a + block] - sq[a]) / block);
  const L = (m: number) => -0.691 + 10 * Math.log10(m);
  const mean = (xs: number[]) => xs.reduce((s, v) => s + v, 0) / xs.length;
  const abs = z.filter((m) => L(m) > -70);
  const momentary = z.length ? L(Math.max(...z)) : -Infinity;
  if (!abs.length) return { integrated: -Infinity, momentary, gated: 0, blocks: z.length };
  const rel = L(mean(abs)) - 10;
  const both = abs.filter((m) => L(m) > rel);
  return { integrated: L(mean(both)), momentary, gated: both.length / z.length, blocks: z.length };
}

/**
 * Loudness over short blocks (order 79): BS.1770's K-weighting and its formula over blocks of `secs` (50 ms by default), one every
 * 10 ms, in LUFS: how loud a short sound is while it sounds, and the music around it, on one scale.
 */
export function shortLoudness(x: Float32Array, secs = 0.05): number[] {
  const k = kWeight(Float64Array.from(x));
  const block = Math.round(secs * SR);
  const hop = Math.round(0.01 * SR);
  const sq = new Float64Array(k.length + 1);
  for (let i = 0; i < k.length; i++) sq[i + 1] = sq[i] + k[i] * k[i];
  const out: number[] = [];
  for (let a = 0; a + block <= k.length; a += hop) out.push(-0.691 + 10 * Math.log10((sq[a + block] - sq[a]) / block || 1e-20));
  return out;
}

/** The highest sample after 4x oversampling (a windowed sinc of 32 taps a phase): an estimate of the true peak a converter makes. */
export function truePeak(x: Float32Array): number {
  const TAPS = 32;
  const P = 4;
  const h: Float64Array[] = [];
  for (let p = 0; p < P; p++) {
    const f = new Float64Array(TAPS);
    for (let t = 0; t < TAPS; t++) {
      const n = t - TAPS / 2 + 1 - p / P;
      const sinc = n === 0 ? 1 : Math.sin(Math.PI * n) / (Math.PI * n);
      const w = 0.5 + 0.5 * Math.cos((Math.PI * n) / (TAPS / 2));
      f[t] = sinc * w;
    }
    h.push(f);
  }
  let peak = 0;
  for (let i = 0; i < x.length; i++) {
    peak = Math.max(peak, Math.abs(x[i]));
    for (let p = 1; p < P; p++) {
      let v = 0;
      for (let t = 0; t < TAPS; t++) {
        const j = i + t - TAPS / 2 + 1;
        if (j >= 0 && j < x.length) v += x[j] * h[p][t];
      }
      peak = Math.max(peak, Math.abs(v));
    }
  }
  return peak;
}
