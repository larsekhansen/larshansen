// The sounds without a speaker (order 70): a pretended Web Audio that records every node, connection, start, stop and scheduled
// value the page's sound code asks for, and a renderer that turns that record into samples at 44,100 Hz by its own arithmetic.
//
// It drives the real code: `createSfx` (the kit's synth, `packages/pixelkit/src/sfx.ts`) is given this AudioContext through a
// pretended `window`, and plays, voices and the encore's tune go through it unchanged; what it asks for is rendered from the record.
// A change to a sound changes what is rendered. Anything the record does not know how to render (a compressor, a wave shaper, a
// curve, a looping buffer) throws, naming itself, rather than being rendered wrong.
//
// What it models, by the Web Audio specification (W3C, 2021):
// - AudioParam automation: setValueAtTime, linearRampToValueAtTime and exponentialRampToValueAtTime, as the specification computes
//   them, sample by sample (every parameter the code uses is a-rate); the value before any event is the parameter's default, or the
//   one given to `.value`; anything connected to a parameter (the bleat's vibrato) is added to it.
// - OscillatorNode: sine, square, sawtooth and triangle, from the specification's Fourier series, band-limited: only the harmonics
//   under half the sample rate, chosen afresh each sample from the pitch it is at, and scaled as Chromium (and Firefox, which shares
//   that code) scales its basic waves: by the peak of the series with 2,048 harmonics on a table of 4,096 points. So a square's and a
//   sawtooth's peak is about 1 (the Gibbs ripple at each edge) and their RMS about 0.85, where a naive +-1 square's is 1. `NAIVE`
//   renders the ideal waves instead, for the comparison in `hear.test.ts` and the table's note.
// - BiquadFilterNode: lowpass, highpass and bandpass by the specification's formulas (Q in decibels for lowpass and highpass, as the
//   specification says), the coefficients computed each sample from the frequency's ramp; it rings on 0.1 s after its input stops.
// - AudioBufferSourceNode: the buffer from its start, at rate 1, until its stop or the buffer's end (no loop: a loop throws).
// - GainNode: its inputs summed, times its gain.
// - The destination: the sum of what reaches it. Nothing after it: a sample over 1.0 is where a speaker's converter clips.
// What it does not model: a start between two samples (a source starts at the first sample at or after its time, with its phase
// as at that sample: the browsers interpolate a fraction of a sample); the browsers' own tables (Chromium picks a table a third of an
// octave wide and blends two; this picks the exact number of harmonics); the 128-sample blocks a browser renders in (the code
// schedules by time, so none of it falls on a block); the output's own limiter or a phone's speaker.

import { fft } from "./fft.ts";

export const SR = 44100;
const NYQUIST = SR / 2;
const TAIL = Math.round(0.1 * SR);

/** Render the ideal (not band-limited) waves: the comparison only. */
export const mode = { naive: false };

/** A parameter's scheduled change. */
interface Ev {
  kind: "set" | "lin" | "exp";
  v: number;
  t: number;
}

export class Param {
  events: Ev[] = [];
  /** What is connected to it: added to its value. */
  inputs: Node[] = [];
  constructor(
    private ctx: Ctx,
    public base: number,
    public readonly name: string
  ) {}
  get value() {
    return this.base;
  }
  set value(v: number) {
    // As the specification: with nothing scheduled the value is the intrinsic one; after, it is a setValueAtTime now.
    if (this.events.length) this.insert({ kind: "set", v, t: this.ctx.currentTime });
    else this.base = v;
  }
  private insert(e: Ev) {
    if (!Number.isFinite(e.v) || !Number.isFinite(e.t)) throw new TypeError(`${this.name}: a value or time that is not a number`);
    let i = this.events.length;
    while (i > 0 && this.events[i - 1].t > e.t) i--;
    this.events.splice(i, 0, e);
  }
  setValueAtTime(v: number, t: number) {
    this.insert({ kind: "set", v, t });
    return this;
  }
  linearRampToValueAtTime(v: number, t: number) {
    if (!this.events.length) this.insert({ kind: "set", v: this.base, t: this.ctx.currentTime });
    this.insert({ kind: "lin", v, t });
    return this;
  }
  exponentialRampToValueAtTime(v: number, t: number) {
    if (v === 0) throw new RangeError(`${this.name}: an exponential ramp to 0`);
    if (!this.events.length) this.insert({ kind: "set", v: this.base, t: this.ctx.currentTime });
    this.insert({ kind: "exp", v, t });
    return this;
  }
  setTargetAtTime(): never {
    throw new Error(`not modelled: setTargetAtTime on ${this.name}`);
  }
  setValueCurveAtTime(): never {
    throw new Error(`not modelled: setValueCurveAtTime on ${this.name}`);
  }
  cancelScheduledValues(): never {
    throw new Error(`not modelled: cancelScheduledValues on ${this.name}`);
  }
  cancelAndHoldAtTime(): never {
    throw new Error(`not modelled: cancelAndHoldAtTime on ${this.name}`);
  }

  /** Its own value (without what is connected to it) at frames a .. a+n-1, by the specification's automation. */
  frames(a: number, n: number): Float64Array {
    const out = new Float64Array(n);
    const ev = this.events;
    let j = -1; // the last event at or before the frame's time
    for (let i = 0; i < n; i++) {
      const t = (a + i) / SR;
      while (j + 1 < ev.length && ev[j + 1].t <= t) j++;
      const next = ev[j + 1];
      const v0 = j >= 0 ? ev[j].v : this.base;
      if (next && next.kind !== "set" && j >= 0) {
        const t0 = ev[j].t;
        const k = (t - t0) / (next.t - t0);
        if (next.kind === "lin") out[i] = v0 + (next.v - v0) * k;
        else out[i] = v0 * next.v > 0 ? v0 * (next.v / v0) ** k : v0;
      } else out[i] = v0;
    }
    return out;
  }

  /** Its value with what is connected to it, at frames a .. a+n-1. */
  full(a: number, n: number): Float64Array {
    const out = this.frames(a, n);
    for (const src of this.inputs) {
      const x = renderNode(src, a, n);
      for (let i = 0; i < n; i++) out[i] += x[i];
    }
    return out;
  }
}

/** Every node the record knows. */
export abstract class Node {
  inputs: Node[] = [];
  constructor(protected ctx: Ctx) {
    ctx.nodes.push(this);
  }
  connect<T extends Node | Param>(to: T): T {
    to.inputs.push(this);
    return to;
  }
  disconnect(): never {
    throw new Error("not modelled: disconnect");
  }
}

export class Gain extends Node {
  readonly kind = "gain";
  gain: Param;
  constructor(ctx: Ctx) {
    super(ctx);
    this.gain = new Param(ctx, 1, "gain");
  }
}

abstract class Source extends Node {
  startT: number | null = null;
  stopT: number | null = null;
  onended: (() => void) | null = null;
  start(t = 0) {
    if (this.startT !== null) throw new Error("a source started twice");
    this.startT = Math.max(t, this.ctx.currentTime);
  }
  stop(t = 0) {
    this.stopT = Math.max(t, this.ctx.currentTime);
  }
}

export class Osc extends Source {
  readonly kind = "osc";
  type: OscillatorType = "sine";
  frequency: Param;
  detune: Param;
  constructor(ctx: Ctx) {
    super(ctx);
    this.frequency = new Param(ctx, 440, "frequency");
    this.detune = new Param(ctx, 0, "detune");
  }
  setPeriodicWave(): never {
    throw new Error("not modelled: a periodic wave of the page's own");
  }
}

export class Biquad extends Node {
  readonly kind = "biquad";
  type: BiquadFilterType = "lowpass";
  frequency: Param;
  Q: Param;
  gain: Param;
  detune: Param;
  constructor(ctx: Ctx) {
    super(ctx);
    this.frequency = new Param(ctx, 350, "filter frequency");
    this.Q = new Param(ctx, 1, "Q");
    this.gain = new Param(ctx, 0, "filter gain");
    this.detune = new Param(ctx, 0, "filter detune");
  }
}

export class Buf {
  readonly data: Float32Array;
  constructor(
    public readonly numberOfChannels: number,
    public readonly length: number,
    public readonly sampleRate: number
  ) {
    if (numberOfChannels !== 1) throw new Error("not modelled: a buffer of more than one channel");
    if (sampleRate !== SR) throw new Error("not modelled: a buffer at another rate");
    this.data = new Float32Array(length);
  }
  get duration() {
    return this.length / this.sampleRate;
  }
  getChannelData(c: number) {
    if (c !== 0) throw new Error("one channel");
    return this.data;
  }
}

export class BufferSrc extends Source {
  readonly kind = "buffer";
  buffer: Buf | null = null;
  playbackRate: Param;
  detune: Param;
  private looped = false;
  constructor(ctx: Ctx) {
    super(ctx);
    this.playbackRate = new Param(ctx, 1, "playback rate");
    this.detune = new Param(ctx, 0, "buffer detune");
  }
  get loop() {
    return this.looped;
  }
  set loop(v: boolean) {
    if (v) throw new Error("not modelled: a looping buffer");
    this.looped = v;
  }
  override start(t = 0, offset?: number, duration?: number) {
    if (offset !== undefined || duration !== undefined) throw new Error("not modelled: a buffer started at an offset or for a duration");
    super.start(t);
  }
}

export class Dest extends Node {
  readonly kind = "destination";
}

const notModelled = (what: string) => (): never => {
  throw new Error(`not modelled: ${what}; the renderer must learn it before its numbers can be trusted`);
};

/** The pretended AudioContext: every node made is kept, the clock is the tool's. */
export class Ctx {
  nodes: Node[] = [];
  currentTime = 0;
  readonly sampleRate = SR;
  state: "running" | "suspended" = "running";
  readonly destination: Dest;
  constructor() {
    this.destination = new Dest(this);
  }
  resume() {
    this.state = "running";
    return Promise.resolve();
  }
  createGain() {
    return new Gain(this);
  }
  createOscillator() {
    return new Osc(this);
  }
  createBiquadFilter() {
    return new Biquad(this);
  }
  createBufferSource() {
    return new BufferSrc(this);
  }
  createBuffer(channels: number, length: number, rate: number) {
    return new Buf(channels, length, rate);
  }
  createDynamicsCompressor = notModelled("a compressor");
  createWaveShaper = notModelled("a wave shaper");
  createConvolver = notModelled("a convolver");
  createDelay = notModelled("a delay");
  createStereoPanner = notModelled("a panner");
  createPanner = notModelled("a panner");
  createIIRFilter = notModelled("an IIR filter");
  createPeriodicWave = notModelled("a periodic wave");
  createConstantSource = notModelled("a constant source");
  createChannelMerger = notModelled("a channel merger");
  createChannelSplitter = notModelled("a channel splitter");
  createScriptProcessor = notModelled("a script processor");
  createAnalyser = notModelled("an analyser");
  createMediaElementSource = notModelled("a media element");
}

// --- The renderer ----------------------------------------------------------------------------------------------------------

/** The first frame at or after time `t`, by the same arithmetic as a frame's time (`i / SR`), so a source and its parameters agree. */
const frameOf = (t: number) => {
  let i = Math.ceil(t * SR);
  while (i > 0 && (i - 1) / SR >= t) i--;
  while (i / SR < t) i++;
  return i;
};

/** The frames a node sounds in: [from, to). Empty when it never starts. */
export function span(node: Node): [number, number] {
  if (node instanceof Osc || node instanceof BufferSrc) {
    if (node.startT === null) return [0, 0];
    if (node.stopT === null) throw new Error("a source that never stops");
    const a = frameOf(node.startT);
    let b = frameOf(node.stopT);
    if (node instanceof BufferSrc) {
      if (!node.buffer) return [0, 0];
      b = Math.min(b, a + node.buffer.length);
    }
    return [a, Math.max(a, b)];
  }
  let a = Infinity;
  let b = -Infinity;
  for (const i of node.inputs) {
    const [x, y] = span(i);
    if (y <= x) continue;
    a = Math.min(a, x);
    b = Math.max(b, y);
  }
  if (!(b > a)) return [0, 0];
  return [a, node instanceof Biquad ? b + TAIL : b];
}

/** A node's output at frames a .. a+n-1 (0 outside its span). Stateful nodes are rendered from their own start and cut. */
export function renderNode(node: Node, a: number, n: number): Float64Array {
  const out = new Float64Array(n);
  const [s0, s1] = span(node);
  if (s1 <= s0 || s1 <= a || s0 >= a + n) return out;
  if (node instanceof Osc || node instanceof Biquad) {
    // From its own start, so its phase or its filter's state is right.
    const from = Math.min(a, s0);
    const len = Math.max(a + n, Math.min(s1, a + n)) - from;
    const whole = node instanceof Osc ? osc(node, from, len) : biquad(node, from, len);
    out.set(whole.subarray(a - from, a - from + n));
    return out;
  }
  if (node instanceof BufferSrc) {
    const d = node.buffer!.data;
    for (let i = Math.max(a, s0); i < Math.min(a + n, s1); i++) out[i - a] = d[i - s0];
    return out;
  }
  if (node instanceof Gain || node instanceof Dest) {
    for (const src of node.inputs) {
      const x = renderNode(src, a, n);
      for (let i = 0; i < n; i++) out[i] += x[i];
    }
    if (node instanceof Gain) {
      const g = node.gain.full(a, n);
      for (let i = 0; i < n; i++) out[i] *= g[i];
    }
    return out;
  }
  throw new Error("a node the renderer does not know");
}

// The basic waves, as the specification's Fourier series (sine terms only): b(n) for harmonic n.
const COEF: Record<string, (n: number) => number> = {
  sine: (n) => (n === 1 ? 1 : 0),
  square: (n) => (n % 2 ? 4 / (n * Math.PI) : 0),
  sawtooth: (n) => ((n % 2 ? 1 : -1) * 2) / (n * Math.PI),
  triangle: (n) => (n % 2 ? ((n % 4 === 1 ? 1 : -1) * 8) / (Math.PI * n) ** 2 : 0)
};
const TABLE = 4096;
const tables = new Map<string, Float32Array[]>();
const scales = new Map<string, number>();

/** Chromium's scale for a basic wave: 1 over the peak of its series with every harmonic a 4,096-point table holds (2,048). */
export function waveScale(type: string): number {
  let s = scales.get(type);
  if (s !== undefined) return s;
  const c = COEF[type];
  let peak = 0;
  // As Chromium makes it: the series' sine terms put into a spectrum and transformed back (the harmonic at 2,048 falls on the
  // table's points as zeros); every point of the table is looked at.
  const re = new Float64Array(TABLE);
  const im = new Float64Array(TABLE);
  for (let k = 1; k < TABLE / 2; k++) {
    im[k] = (-c(k) * TABLE) / 2;
    im[TABLE - k] = (c(k) * TABLE) / 2;
  }
  fft(re, im, true);
  for (let j = 0; j < TABLE; j++) peak = Math.max(peak, Math.abs(re[j]));
  s = 1 / peak;
  scales.set(type, s);
  return s;
}

/** The table of a wave with its first `k` harmonics, scaled. */
function table(type: string, k: number): Float32Array {
  let list = tables.get(type);
  if (!list) tables.set(type, (list = []));
  if (list[k]) return list[k];
  const scale = waveScale(type);
  const c = COEF[type];
  let from = k;
  while (from > 0 && !list[from]) from--;
  let prev = from > 0 ? list[from] : new Float32Array(TABLE);
  for (let h = from + 1; h <= k; h++) {
    const t = new Float32Array(prev);
    const b = c(h) * scale;
    if (b) for (let j = 0; j < TABLE; j++) t[j] += b * Math.sin((2 * Math.PI * ((h * j) % TABLE)) / TABLE);
    list[h] = t;
    prev = t;
  }
  return list[k];
}

/** One sample of a wave at phase `ph` (0 to 1) and pitch `f`. */
function wave(type: OscillatorType, ph: number, f: number): number {
  if (type === "sine") return Math.sin(2 * Math.PI * ph);
  if (mode.naive) {
    if (type === "square") return ph < 0.5 ? 1 : -1;
    if (type === "sawtooth") return ph < 0.5 ? 2 * ph : 2 * ph - 2;
    if (type === "triangle") return ph < 0.25 ? 4 * ph : ph < 0.75 ? 2 - 4 * ph : 4 * ph - 4;
  }
  if (!COEF[type]) throw new Error(`not modelled: an oscillator of type ${type}`);
  const k = Math.max(1, Math.min(TABLE / 2 - 1, Math.floor(NYQUIST / Math.max(Math.abs(f), 1e-6))));
  const t = table(type, k);
  const x = ph * TABLE;
  const i = Math.floor(x);
  const fr = x - i;
  return t[i % TABLE] * (1 - fr) + t[(i + 1) % TABLE] * fr;
}

function osc(node: Osc, a: number, n: number): Float64Array {
  const out = new Float64Array(n);
  const [s0, s1] = span(node);
  const f = node.frequency.full(a, n);
  const det = node.detune.events.length || node.detune.base || node.detune.inputs.length ? node.detune.full(a, n) : null;
  // The phase at its start is 0 at the start time; the first sample is a fraction of a sample after it.
  let ph = 0;
  const lead = s0 / SR - node.startT!;
  let first = true;
  for (let i = Math.max(a, s0); i < Math.min(a + n, s1); i++) {
    const fi = det ? f[i - a] * 2 ** (det[i - a] / 1200) : f[i - a];
    const fc = Math.max(-NYQUIST, Math.min(NYQUIST, fi));
    if (first) {
      ph = (((fc * lead) % 1) + 1) % 1;
      first = false;
    }
    out[i - a] = wave(node.type, ph, fc);
    ph += fc / SR;
    ph -= Math.floor(ph);
  }
  return out;
}

function biquad(node: Biquad, a: number, n: number): Float64Array {
  const x = new Float64Array(n);
  for (const src of node.inputs) {
    const y = renderNode(src, a, n);
    for (let i = 0; i < n; i++) x[i] += y[i];
  }
  const f = node.frequency.full(a, n);
  const q = node.Q.full(a, n);
  const det = node.detune.events.length || node.detune.base || node.detune.inputs.length ? node.detune.full(a, n) : null;
  if (node.gain.events.length || node.gain.base) throw new Error("not modelled: a filter's gain (its type does not use it here)");
  const out = new Float64Array(n);
  let x1 = 0;
  let x2 = 0;
  let y1 = 0;
  let y2 = 0;
  for (let i = 0; i < n; i++) {
    const f0 = Math.max(0, Math.min(NYQUIST, det ? f[i] * 2 ** (det[i] / 1200) : f[i]));
    const w0 = (2 * Math.PI * f0) / SR;
    const cw = Math.cos(w0);
    const sw = Math.sin(w0);
    let b0: number, b1: number, b2: number, a0: number, a1: number, a2: number;
    if (node.type === "lowpass" || node.type === "highpass") {
      // The specification's alpha for these two takes Q in decibels.
      const al = sw / (2 * 10 ** (q[i] / 20));
      if (node.type === "lowpass") {
        b0 = (1 - cw) / 2;
        b1 = 1 - cw;
        b2 = (1 - cw) / 2;
      } else {
        b0 = (1 + cw) / 2;
        b1 = -(1 + cw);
        b2 = (1 + cw) / 2;
      }
      a0 = 1 + al;
      a1 = -2 * cw;
      a2 = 1 - al;
    } else if (node.type === "bandpass") {
      const al = sw / (2 * q[i]);
      b0 = al;
      b1 = 0;
      b2 = -al;
      a0 = 1 + al;
      a1 = -2 * cw;
      a2 = 1 - al;
    } else throw new Error(`not modelled: a ${node.type} filter`);
    const y = (b0 * x[i] + b1 * x1 + b2 * x2 - a1 * y1 - a2 * y2) / a0;
    x2 = x1;
    x1 = x[i];
    y2 = y1;
    y1 = y;
    out[i] = y;
  }
  return out;
}

/** What reaches the destination from time `from` to `to` (seconds), summed. */
export function render(ctx: Ctx, from: number, to: number): Float32Array {
  const a = Math.floor(from * SR);
  const n = Math.max(0, Math.ceil(to * SR) - a);
  const out = new Float32Array(n);
  const add = (node: Node, gain: Float64Array | null) => {
    const [s0, s1] = span(node);
    const lo = Math.max(a, s0);
    const hi = Math.min(a + n, s1);
    if (hi <= lo) return;
    const x = renderNode(node, lo, hi - lo);
    for (let i = lo; i < hi; i++) out[i - a] += x[i - lo] * (gain ? gain[i - a] : 1);
  };
  // The master (a gain straight into the destination) is applied to each voice in turn: one voice rendered at a time.
  for (const d of ctx.destination.inputs) {
    if (d instanceof Gain && !d.gain.inputs.length) {
      const g = d.gain.frames(a, n);
      for (const v of d.inputs) add(v, g);
    } else add(d, null);
  }
  return out;
}

/** Each voice (what goes into the master) rendered alone over its own span, after the master: for its edges. */
export function voices(ctx: Ctx, from = 0, to = Infinity): { node: Node; from: number; x: Float32Array }[] {
  const out: { node: Node; from: number; x: Float32Array }[] = [];
  for (const d of ctx.destination.inputs) {
    const list = d instanceof Gain && !d.gain.inputs.length ? d.inputs : [d];
    for (const v of list) {
      const [s0, s1] = span(v);
      if (s1 <= s0 || s0 / SR < from || s0 / SR >= to) continue;
      const x = renderNode(v, s0, s1 - s0);
      const g = d instanceof Gain && v !== d ? d.gain.frames(s0, s1 - s0) : null;
      const y = new Float32Array(s1 - s0);
      for (let i = 0; i < y.length; i++) y[i] = x[i] * (g ? g[i] : 1);
      out.push({ node: v, from: s0, x: y });
    }
  }
  return out;
}

/** The pitches an oscillator sounds (its fundamental, with what is connected to its frequency), lowest and highest. */
export function pitchRange(node: Node): { tone: [number, number] | null; noise: [number, number] | null } {
  let tone: [number, number] | null = null;
  let noise: [number, number] | null = null;
  const walk = (m: Node) => {
    if (m instanceof Osc) {
      const [s0, s1] = span(m);
      if (s1 <= s0) return;
      const f = m.frequency.full(s0, s1 - s0);
      let lo = Infinity;
      let hi = -Infinity;
      for (const v of f) {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      tone = tone ? [Math.min(tone[0], lo), Math.max(tone[1], hi)] : [lo, hi];
      return;
    }
    if (m instanceof Biquad) {
      const [s0, s1] = span(m);
      const f = m.frequency.frames(s0, s1 - s0 - TAIL);
      let lo = Infinity;
      let hi = -Infinity;
      for (const v of f) {
        lo = Math.min(lo, v);
        hi = Math.max(hi, v);
      }
      noise = noise ? [Math.min(noise[0], lo), Math.max(noise[1], hi)] : [lo, hi];
    }
    for (const i of m.inputs) walk(i);
  };
  walk(node);
  return { tone, noise };
}

// --- The page's synth, given this context ---------------------------------------------------------------------------------

/** A generator of the numbers the code asks Math.random for, by seed (mulberry32). */
export function seeded(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Listener = () => void;
const listeners: Listener[] = [];
let installed = false;

/** A pretended `window` and `localStorage`, once: the synth looks for an AudioContext and the first key. */
function install() {
  if (installed) return;
  installed = true;
  const g = globalThis as Record<string, unknown>;
  const was = g.window as Record<string, unknown> | undefined;
  const win = (was ?? {}) as Record<string, unknown>;
  win.AudioContext = Ctx;
  win.addEventListener = (type: string, f: Listener) => {
    if (type === "keydown") listeners.push(f);
  };
  g.window = win;
  if (!g.localStorage) {
    const data = new Map<string, string>();
    g.localStorage = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
  }
}

export interface Synth {
  ctx: Ctx;
  /** The real synth (`createSfx`), unlocked, its noise made with `seed`. */
  sfx: import("@larshansen/pixelkit/sfx").Sfx;
}

/**
 * The kit's real synth on a fresh pretended context. Its noise buffer is filled by `Math.random` as the page fills it; here the
 * numbers come from `seed` (the page's are not seeded: each visit has its own noise).
 */
export async function synth(seed = 1): Promise<Synth> {
  install();
  const { createSfx } = await import("../../../../packages/pixelkit/src/sfx.ts");
  listeners.length = 0;
  const sfx = createSfx();
  let made: Ctx | null = null;
  const real = Math.random;
  const R = (window as unknown as { AudioContext: typeof Ctx }).AudioContext;
  (window as unknown as { AudioContext: unknown }).AudioContext = class extends R {
    constructor() {
      super();
      made = this;
    }
  };
  Math.random = seeded(seed);
  try {
    for (const f of listeners.splice(0)) f();
  } finally {
    Math.random = real;
    (window as unknown as { AudioContext: unknown }).AudioContext = R;
  }
  if (!made) throw new Error("the synth made no context");
  if (sfx.muted) throw new Error("the synth is muted");
  return { ctx: made, sfx };
}
