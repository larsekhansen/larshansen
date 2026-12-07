// The sounds as pictures (order 70): a sheet a family, each sound a row with its name, its waveform and its spectrogram, written
// as plain bytes by `tools/png.ts` (no canvas, no dependency). One time scale and one amplitude scale on every sheet of single
// sounds, so lengths and sizes compare across sheets; the tune's sheet has its own time scale, said on it.

import { writePng } from "../../../../tools/png.ts";
import { SR } from "./audio.ts";
import { fft } from "./fft.ts";

// A 3 x 5 font: enough for names and numbers.
const GLYPHS: Record<string, string> = {
  a: "010101111101101", b: "110101110101110", c: "011100100100011", d: "110101101101110", e: "111100110100111", f: "111100110100100",
  g: "011100101101011", h: "101101111101101", i: "111010010010111", j: "001001001101010", k: "101101110101101", l: "100100100100111",
  m: "101111111101101", n: "110101101101101", o: "010101101101010", p: "110101110100100", q: "010101101110011", r: "110101110101101",
  s: "011100010001110", t: "111010010010010", u: "101101101101111", v: "101101101101010", w: "101101111111101", x: "101101010101101",
  y: "101101010010010", z: "111001010100111", "0": "111101101101111", "1": "010110010010111", "2": "110001010100111", "3": "110001010001110",
  "4": "101101111001001", "5": "111100110001110", "6": "011100111101111", "7": "111001010010010", "8": "111101111101111", "9": "111101111001110",
  " ": "000000000000000", "-": "000000111000000", ".": "000000000000010", ",": "000000000010100", ":": "000010000010000", "(": "010100100100010",
  ")": "010001001001010", "/": "001001010100100", "+": "000010111010000", "=": "000111000111000", "%": "101001010100101", "'": "010010000000000",
  _: "000000000000111", "#": "101111101111101", ">": "100010001010100", "<": "001010100010001"
};

export class Sheet {
  readonly rgba: Uint8Array;
  constructor(
    readonly w: number,
    readonly h: number,
    bg: [number, number, number] = [18, 18, 24]
  ) {
    this.rgba = new Uint8Array(w * h * 4);
    for (let i = 0; i < w * h; i++) this.rgba.set([bg[0], bg[1], bg[2], 255], i * 4);
  }
  dot(x: number, y: number, c: readonly [number, number, number]) {
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    this.rgba.set([c[0], c[1], c[2], 255], (y * this.w + x) * 4);
  }
  rect(x: number, y: number, w: number, h: number, c: readonly [number, number, number]) {
    for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) this.dot(x + i, y + j, c);
  }
  /** Words at (x, y), `k` pixels a font pixel. */
  text(x: number, y: number, words: string, c: readonly [number, number, number] = [230, 230, 230], k = 2) {
    let cx = x;
    for (const ch of words.toLowerCase()) {
      const g = GLYPHS[ch] ?? GLYPHS["#"];
      for (let r = 0; r < 5; r++) for (let q = 0; q < 3; q++) if (g[r * 3 + q] === "1") this.rect(cx + q * k, y + r * k, k, k, c);
      cx += 4 * k;
    }
    return cx;
  }
  png() {
    return writePng({ w: this.w, h: this.h, rgba: this.rgba });
  }
}

/** A colour for a level in decibels from `lo` (black) to `hi` (white), through violet, red and yellow. */
function heat(dbv: number, lo: number, hi: number): [number, number, number] {
  const v = Math.max(0, Math.min(1, (dbv - lo) / (hi - lo)));
  const stops: [number, number, number, number][] = [
    [0, 0, 0, 0],
    [0.25, 60, 15, 110],
    [0.5, 190, 40, 70],
    [0.75, 250, 150, 30],
    [1, 255, 255, 230]
  ];
  for (let i = 1; i < stops.length; i++)
    if (v <= stops[i][0]) {
      const [a, b] = [stops[i - 1], stops[i]];
      const t = (v - a[0]) / (b[0] - a[0]);
      return [Math.round(a[1] + (b[1] - a[1]) * t), Math.round(a[2] + (b[2] - a[2]) * t), Math.round(a[3] + (b[3] - a[3]) * t)];
    }
  return [255, 255, 230];
}

/**
 * Its waveform into a strip, as an envelope in decibels: each column the largest sample of its stretch, drawn up and down from the
 * middle line, `lo` dB at the middle and `hi` dB at the strip's edge (red above `hi`). Quiet sounds keep their shape this way, and
 * every strip is on the same scale.
 */
export function waveform(s: Sheet, x0: number, y0: number, w: number, h: number, x: Float32Array, secs: number, lo = -90, hi = -10) {
  const mid = y0 + Math.floor(h / 2);
  s.rect(x0, y0, w, h, [28, 30, 40]);
  for (const d of [-70, -50, -30]) {
    const k = Math.round(((d - lo) / (hi - lo)) * (h / 2 - 1));
    for (let c = 0; c < w; c += 3) {
      s.dot(x0 + c, mid - k, [52, 54, 70]);
      s.dot(x0 + c, mid + k, [52, 54, 70]);
    }
  }
  s.rect(x0, mid, w, 1, [70, 70, 90]);
  const per = (secs * SR) / w;
  for (let c = 0; c < w; c++) {
    const a = Math.floor(c * per);
    const b = Math.min(x.length, Math.floor((c + 1) * per));
    if (a >= x.length) break;
    let m = 0;
    for (let i = a; i < Math.max(a + 1, b); i++) m = Math.max(m, Math.abs(x[i] ?? 0));
    if (m <= 0) continue;
    const d = 20 * Math.log10(m);
    const k = Math.round(Math.max(0, Math.min(1, (d - lo) / (hi - lo))) * (h / 2 - 1));
    s.rect(x0 + c, mid - k, 1, 2 * k + 1, d > hi ? [255, 80, 80] : [120, 200, 255]);
  }
}

/**
 * Its spectrogram into a strip: time across, pitch up on a log scale from 40 Hz to 20 kHz (lines at 250 and 2,000 Hz, the table's
 * bands), each cell the level of a 2,048-sample Hann window in dB from `lo` to `hi`.
 */
export function spectrogram(s: Sheet, x0: number, y0: number, w: number, h: number, x: Float32Array, secs: number, lo = -110, hi = -30) {
  const N = 2048;
  const win = new Float64Array(N);
  for (let i = 0; i < N; i++) win[i] = 0.5 - 0.5 * Math.cos((2 * Math.PI * i) / (N - 1));
  const per = (secs * SR) / w;
  const re = new Float64Array(N);
  const im = new Float64Array(N);
  const f0 = 40;
  const f1 = 20000;
  for (let c = 0; c < w; c++) {
    const centre = Math.floor((c + 0.5) * per);
    if (centre - N / 2 >= x.length) {
      s.rect(x0 + c, y0, 1, h, [0, 0, 0]);
      continue;
    }
    for (let i = 0; i < N; i++) {
      re[i] = (x[centre - N / 2 + i] ?? 0) * win[i];
      im[i] = 0;
    }
    fft(re, im);
    for (let r = 0; r < h; r++) {
      const fa = f0 * (f1 / f0) ** (r / h);
      const fb = f0 * (f1 / f0) ** ((r + 1) / h);
      const ka = Math.max(1, Math.floor((fa * N) / SR));
      const kb = Math.max(ka, Math.min(N / 2, Math.ceil((fb * N) / SR)));
      let p = 0;
      for (let k = ka; k <= kb; k++) p = Math.max(p, re[k] * re[k] + im[k] * im[k]);
      // Scaled so a sine of amplitude 1 reads 0 dB.
      const dbv = 10 * Math.log10(p / (N / 4) ** 2 + 1e-30);
      s.dot(x0 + c, y0 + h - 1 - r, heat(dbv, lo, hi));
    }
  }
  for (const f of [250, 2000]) {
    const r = Math.round((Math.log(f / f0) / Math.log(f1 / f0)) * h);
    for (let c = 0; c < w; c += 4) s.dot(x0 + c, y0 + h - 1 - r, [120, 255, 120]);
  }
}
