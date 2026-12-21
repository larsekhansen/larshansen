// The sounds without a speaker (order 70): a pretended Web Audio that records every node, connection, start, stop and scheduled
// value the page's sound code asks for, and a renderer that turns that record into samples at 44,100 Hz by its own arithmetic.
//
// It drives the real code: `createSfx` (the kit's synth, `packages/pixelkit/src/sfx.ts`) is given this AudioContext through a
// pretended `window`, and plays, voices and the encore's tune go through it unchanged; what it asks for is rendered from the record.
// A change to a sound changes what is rendered. Anything the record does not know how to render (a wave shaper, a curve, a delay
// line) throws, naming itself, rather than being rendered wrong.
//
// What it models, by the Web Audio specification (W3C, 2021):
// - AudioParam automation: setValueAtTime, linearRampToValueAtTime and exponentialRampToValueAtTime, as the specification computes
//   them, sample by sample (every parameter the code uses is a-rate); the value before any event is the parameter's default, or the
//   one given to `.value`; anything connected to a parameter (the bleat's vibrato) is added to it. Since order 80
//   cancelScheduledValues (the kit's duck), with what was played before the clock kept as it was played.
// - OscillatorNode: sine, square, sawtooth and triangle, from the specification's Fourier series, band-limited: only the harmonics
//   under half the sample rate, chosen afresh each sample from the pitch it is at, and scaled as Chromium (and Firefox, which shares
//   that code) scales its basic waves: by the peak of the series with 2,048 harmonics on a table of 4,096 points. So a square's and a
//   sawtooth's peak is about 1 (the Gibbs ripple at each edge) and their RMS about 0.85, where a naive +-1 square's is 1. `NAIVE`
//   renders the ideal waves instead, for the comparison in `hear.test.ts` and the table's note.
// - BiquadFilterNode: lowpass, highpass and bandpass by the specification's formulas (Q in decibels for lowpass and highpass, as the
//   specification says), the coefficients computed each sample from the frequency's ramp; it rings on 0.1 s after its input stops.
//   Since order 93 also peaking and the two shelves, their gain in decibels (a-rate, as the frequency).
// - disconnect() (order 93): a node cut from what it feeds from the clock on; what it sent before is kept.
// - AudioBufferSourceNode: the buffer from its start (or the offset it is started at, order 78), at rate 1, until its stop or the
//   buffer's end; looped (order 79: the music bus's long noise, from loopStart 0 to loopEnd 0, the whole buffer) round again until its
//   stop.
// - DynamicsCompressorNode (order 78: the kit's limiter on the master): by Chromium's own kernel, its pre-delay, attack, adaptive
//   release and makeup gain (`compress`, below); only where it is the destination's input, as the synth connects it.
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
  /**
   * As the specification (order 80, the kit's duck): every event at or after `t` removed. What a browser has already played stays as
   * it was played: a ramp in progress at the clock (`currentTime`) and removed is kept up to the clock, as a ramp of its kind to the
   * value it had reached there. (After the clock the specification puts the value back where it was before the ramp; the kit always
   * sets it at once, at the clock, to where it was.)
   */
  cancelScheduledValues(t: number) {
    const now = this.ctx.currentTime;
    const cut = this.events.findIndex((e) => e.t >= t);
    if (cut < 0) return this;
    const gone = this.events[cut];
    const kept = this.events.slice(0, cut);
    if (gone.kind !== "set" && kept.length && kept[kept.length - 1].t < now && gone.t > now) kept.push({ kind: gone.kind, v: this.at(now), t: now });
    this.events = kept;
    return this;
  }
  /** Its own value at a time, by the same arithmetic as `frames`. */
  at(t: number): number {
    const ev = this.events;
    let j = -1;
    while (j + 1 < ev.length && ev[j + 1].t <= t) j++;
    const next = ev[j + 1];
    const v0 = j >= 0 ? ev[j].v : this.base;
    if (next && next.kind !== "set" && j >= 0) {
      const k = (t - ev[j].t) / (next.t - ev[j].t);
      return next.kind === "lin" ? v0 + (next.v - v0) * k : v0 * next.v > 0 ? v0 * (next.v / v0) ** k : v0;
    }
    return v0;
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
    if (this.cut !== null) throw new Error("not modelled: a node connected again after it was disconnected");
    to.inputs.push(this);
    return to;
  }
  /**
   * Order 93: disconnected from everything it feeds, from the clock on (`cut`): what it sent before is kept, as a browser has already
   * played it; nothing after. Only the whole node (no argument) is modelled.
   */
  cut: number | null = null;
  disconnect(...args: unknown[]) {
    if (args.length) throw new Error("not modelled: a disconnect from one output");
    this.cut = this.ctx.currentTime;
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

/**
 * A stereo panner (order 80: a place's sound to its side) as one channel hears it: the louder side's gain, equal power as the
 * specification has it for one input (1 at either edge, 0.71 in the middle). Its pan set before it first sounds holds from the start;
 * since order 93 (the kit's pool of panners) a pan set again holds from the clock on, what it carried before kept as it was.
 */
export class Panner extends Gain {
  readonly pan: { value: number };
  constructor(ctx: Ctx) {
    super(ctx);
    const g = this.gain;
    let at = 0;
    let once = false;
    g.value = Math.SQRT1_2;
    this.pan = {
      get value() {
        return at;
      },
      set value(p: number) {
        at = Math.max(-1, Math.min(1, p));
        const x = ((at + 1) / 2) * (Math.PI / 2);
        const v = Math.max(Math.cos(x), Math.sin(x));
        if (once) g.setValueAtTime(v, ctx.currentTime);
        else g.value = v;
        once = true;
      }
    };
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
    this.looped = v;
  }
  /** Where in the buffer it starts (order 78: the synth's noise from a random place, `vary`), in frames. */
  offset = 0;
  override start(t = 0, offset?: number, duration?: number) {
    if (duration !== undefined) throw new Error("not modelled: a buffer started for a duration");
    if (offset !== undefined && !(offset >= 0)) throw new Error("not modelled: a negative offset");
    this.offset = Math.round((offset ?? 0) * SR);
    super.start(t);
  }
}

/**
 * The limiter (order 78): a DynamicsCompressorNode, rendered by Chromium's own kernel (`dynamics_compressor_kernel.cc`, which Firefox's
 * `dom/media/webaudio/blink` copies and WebKit's shares): the input's absolute value through the static curve (linear to the threshold,
 * the knee, then the ratio), a detector with a 2.5 ms release, the gain's envelope by 32-frame divisions (attack from the largest
 * difference met, release adaptive by a fourth-order curve over the release time), sine-warped, times the makeup gain
 * ((1 / the curve at 1.0) ^ 0.6), read from a pre-delay of 6 ms (the output is that much later than the input). Mono only.
 */
export class Comp extends Node {
  readonly kind = "compressor";
  threshold: Param;
  knee: Param;
  ratio: Param;
  attack: Param;
  release: Param;
  readonly reduction = 0;
  constructor(ctx: Ctx) {
    super(ctx);
    this.threshold = new Param(ctx, -24, "threshold");
    this.knee = new Param(ctx, 30, "knee");
    this.ratio = new Param(ctx, 12, "ratio");
    this.attack = new Param(ctx, 0.003, "attack");
    this.release = new Param(ctx, 0.25, "release");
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
  createDynamicsCompressor() {
    return new Comp(this);
  }
  createWaveShaper = notModelled("a wave shaper");
  createConvolver = notModelled("a convolver");
  createDelay = notModelled("a delay");
  createStereoPanner() {
    return new Panner(this);
  }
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
  const [a, b] = spanOf(node);
  if (node.cut === null || b <= a) return [a, b];
  return [a, Math.max(a, Math.min(b, frameOf(node.cut)))];
}
function spanOf(node: Node): [number, number] {
  if (node instanceof Osc || node instanceof BufferSrc) {
    if (node.startT === null) return [0, 0];
    if (node.stopT === null) throw new Error("a source that never stops");
    const a = frameOf(node.startT);
    let b = frameOf(node.stopT);
    if (node instanceof BufferSrc) {
      if (!node.buffer) return [0, 0];
      if (!node.loop) b = Math.min(b, a + node.buffer.length - node.offset);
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
  return [a, node instanceof Biquad ? b + TAIL : node instanceof Comp ? b + PREDELAY : b];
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
    const len = d.length;
    if (node.loop) for (let i = Math.max(a, s0); i < Math.min(a + n, s1); i++) out[i - a] = d[(i - s0 + node.offset) % len];
    else for (let i = Math.max(a, s0); i < Math.min(a + n, s1); i++) out[i - a] = d[i - s0 + node.offset];
    return out;
  }
  if (node instanceof Gain || node instanceof Dest) {
    // Each input over its own span only (order 79: a bus of layers of many notes; the same sum, without rendering silence).
    for (const src of node.inputs) {
      const [x0, x1] = span(src);
      const lo = Math.max(a, x0);
      const hi = Math.min(a + n, x1);
      if (hi <= lo) continue;
      const x = renderNode(src, lo, hi - lo);
      for (let i = lo; i < hi; i++) out[i - a] += x[i - lo];
    }
    if (node instanceof Gain) {
      const g = node.gain.full(a, n);
      for (let i = 0; i < n; i++) out[i] *= g[i];
    }
    return out;
  }
  if (node instanceof Comp) {
    // Order 93 (a bus's own compressor, tried): what reaches it from its own start, then the kernel over the whole, as the limiter.
    // (The limiter's gain, `limited`, is rendered after it and so is the limiter's.)
    const from = Math.min(a, s0);
    const len = a + n - from;
    const pre = new Float32Array(len);
    for (const src of node.inputs) {
      const x = renderNode(src, from, len);
      for (let i = 0; i < len; i++) pre[i] += x[i];
    }
    const post = compress(pre, node);
    for (let i = 0; i < n; i++) out[i] = post[a - from + i];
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
  // Each input over its own span only, as a gain's (order 93: the effects' low cut gathers every effect of a minute; rendered whole, each
  // was a minute of silence summed). The same sum.
  const x = new Float64Array(n);
  for (const src of node.inputs) {
    const [x0, x1] = span(src);
    const lo = Math.max(a, x0);
    const hi = Math.min(a + n, x1);
    if (hi <= lo) continue;
    const y = renderNode(src, lo, hi - lo);
    for (let i = lo; i < hi; i++) x[i - a] += y[i - lo];
  }
  return biquadOver(node, x, a);
}

/**
 * A filter's output for its input `x` from frame `a` (its state from silence there), by the specification's formulas: lowpass and
 * highpass (Q in decibels), bandpass, and since order 93 peaking (Q as a ratio) and the two shelves (their slope 1), whose `gain` is in
 * decibels; every parameter a-rate.
 */
export function biquadOver(node: Biquad, x: Float64Array, a: number): Float64Array {
  const n = x.length;
  const f = node.frequency.full(a, n);
  const q = node.Q.full(a, n);
  const det = node.detune.events.length || node.detune.base || node.detune.inputs.length ? node.detune.full(a, n) : null;
  const shelf = node.type === "peaking" || node.type === "lowshelf" || node.type === "highshelf";
  if (!shelf && (node.gain.events.length || node.gain.base)) throw new Error("not modelled: a filter's gain (its type does not use it here)");
  const gdb = shelf ? node.gain.full(a, n) : null;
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
    } else if (node.type === "peaking") {
      const A = 10 ** (gdb![i] / 40);
      const al = sw / (2 * q[i]);
      b0 = 1 + al * A;
      b1 = -2 * cw;
      b2 = 1 - al * A;
      a0 = 1 + al / A;
      a1 = -2 * cw;
      a2 = 1 - al / A;
    } else if (node.type === "lowshelf" || node.type === "highshelf") {
      const A = 10 ** (gdb![i] / 40);
      const al = sw / Math.SQRT2;
      const r = 2 * Math.sqrt(A) * al;
      if (node.type === "lowshelf") {
        b0 = A * (A + 1 - (A - 1) * cw + r);
        b1 = 2 * A * (A - 1 - (A + 1) * cw);
        b2 = A * (A + 1 - (A - 1) * cw - r);
        a0 = A + 1 + (A - 1) * cw + r;
        a1 = -2 * (A - 1 + (A + 1) * cw);
        a2 = A + 1 + (A - 1) * cw - r;
      } else {
        b0 = A * (A + 1 + (A - 1) * cw + r);
        b1 = -2 * A * (A - 1 + (A + 1) * cw);
        b2 = A * (A + 1 + (A - 1) * cw - r);
        a0 = A + 1 - (A - 1) * cw + r;
        a1 = 2 * (A - 1 - (A + 1) * cw);
        a2 = A + 1 - (A - 1) * cw - r;
      }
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
    if (d instanceof Comp) {
      // Since order 78 the master goes through the limiter: what reaches it, summed as above, then the limiter over the whole.
      const pre = new Float32Array(n);
      for (const m of d.inputs) {
        const part = render({ destination: { inputs: [m] } } as unknown as Ctx, from, to);
        for (let i = 0; i < n; i++) pre[i] += part[i];
      }
      const post = compress(pre, d);
      for (let i = 0; i < n; i++) out[i] += post[i];
    } else if (d instanceof Gain && !d.gain.inputs.length) {
      const g = d.gain.frames(a, n);
      for (const v of d.inputs) add(v, g);
    } else add(d, null);
  }
  return out;
}

/** The limiter's pre-delay in frames (Chromium's 6 ms, `kDefaultPreDelayFrames` at this rate). */
export const PREDELAY = Math.round(0.006 * SR);
const dbOf = (v: number) => 20 * Math.log10(v);
const linOf = (d: number) => 10 ** (d / 20);

/** The limiter's static curve and its makeup gain, as Chromium computes them from the threshold, knee and ratio. */
export function curveOf(c: Comp) {
  const threshold = c.threshold.value;
  const knee = c.knee.value;
  const ratio = c.ratio.value;
  const linT = linOf(threshold);
  const kneeCurve = (x: number, k: number) => (x < linT ? x : linT + (1 - Math.exp(-k * (x - linT))) / k);
  const slopeAt = (x: number, k: number) => {
    if (x < linT) return 1;
    const x2 = x * 1.001;
    return (dbOf(kneeCurve(x2, k)) - dbOf(kneeCurve(x, k))) / (dbOf(x2) - dbOf(x));
  };
  // kAtSlope: the knee's k, by a geometric bisection of fifteen steps.
  const xk = linOf(threshold + knee);
  let lo = 0.1;
  let hi = 10000;
  let k = 5;
  for (let i = 0; i < 15; i++) {
    if (slopeAt(xk, k) < 1 / ratio) hi = k;
    else lo = k;
    k = Math.sqrt(lo * hi);
  }
  const kneeT = linOf(threshold + knee);
  const yKneeDb = dbOf(kneeCurve(kneeT, k));
  const saturate = (x: number) => (x < kneeT ? kneeCurve(x, k) : linOf(yKneeDb + (dbOf(x) - (threshold + knee)) / ratio));
  return { saturate, makeup: (1 / saturate(1)) ** 0.6 };
}

/**
 * The limiter's own gain in the last render (order 93): per frame, what it took off (1 none), its makeup aside, aligned with the output
 * (the frame it is applied to there). How much the limiter works in a minute of play is read from it.
 */
export const limited: { gain: Float32Array | null } = { gain: null };

/** `pre` (what reaches the limiter, from its first frame, silence before) through the limiter: Chromium's kernel, mono. */
export function compress(pre: Float32Array, c: Comp): Float32Array {
  const { saturate, makeup } = curveOf(c);
  const attackFrames = Math.max(0.001, c.attack.value) * SR;
  const releaseFrames = c.release.value * SR;
  const satReleaseFrames = 0.0025 * SR;
  const [y1, y2, y3, y4] = [0.09, 0.16, 0.42, 0.98].map((z) => releaseFrames * z);
  const kA = 0.9999999999999998 * y1 + 1.8432219684323923e-16 * y2 - 1.9373394351676423e-16 * y3 + 8.824516011816245e-18 * y4;
  const kB = -1.5788320352845888 * y1 + 2.3305837032074286 * y2 - 0.9141194204840429 * y3 + 0.1623677525612032 * y4;
  const kC = 0.5334142869106424 * y1 - 1.272736789213631 * y2 + 0.9258856042207512 * y3 - 0.18656310191776226 * y4;
  const kD = 0.08783463138207234 * y1 - 0.1694162967925622 * y2 + 0.08588057951595272 * y3 - 0.00429891410546283 * y4;
  const kE = -0.042416883008123074 * y1 + 0.1115693827987602 * y2 - 0.09764676325265872 * y3 + 0.028494263462021576 * y4;
  const out = new Float32Array(pre.length);
  const took = (limited.gain = new Float32Array(pre.length));
  // As the kernel stands after a moment of silence (a browser's starts at 0 and comes up to 1 in its first 50 ms or so: the first
  // sound of a context made in the same press as it is a little lower than modelled).
  let detector = 1;
  let gain = 1;
  let maxAttackDiff = -1;
  for (let d0 = 0; d0 < pre.length; d0 += 32) {
    if (!Number.isFinite(detector)) detector = 1;
    const desired = detector;
    const scaled = Math.asin(desired) / (Math.PI / 2);
    const releasing = scaled > gain;
    let diff = dbOf(gain / scaled);
    let rate: number;
    if (releasing) {
      maxAttackDiff = -1;
      if (!Number.isFinite(diff)) diff = -1;
      let x = Math.min(0, Math.max(-12, diff));
      x = 0.25 * (x + 12);
      const frames = kA + kB * x + kC * x * x + kD * x ** 3 + kE * x ** 4;
      rate = linOf(5 / frames);
    } else {
      if (!Number.isFinite(diff)) diff = 1;
      if (maxAttackDiff === -1 || maxAttackDiff < diff) maxAttackDiff = diff;
      const eff = Math.max(0.5, maxAttackDiff);
      rate = 1 - (0.25 / eff) ** (1 / attackFrames);
    }
    for (let i = d0; i < Math.min(pre.length, d0 + 32); i++) {
      const input = Math.abs(pre[i]);
      const shaped = saturate(input);
      const attenuation = input <= 0.0001 ? 1 : shaped / input;
      const attDb = Math.max(2, -dbOf(attenuation));
      const satRelease = linOf(attDb / satReleaseFrames) - 1;
      detector += (attenuation - detector) * (attenuation > detector ? satRelease : 1);
      detector = Math.min(1, detector);
      if (!Number.isFinite(detector)) detector = 1;
      if (rate < 1) gain += (scaled - gain) * rate;
      else gain = Math.min(1, gain * rate);
      const own = Math.sin((Math.PI / 2) * gain);
      const total = makeup * own;
      took[i] = own;
      // The pre-delay: what comes out now went in PREDELAY frames ago.
      out[i] = (i >= PREDELAY ? pre[i - PREDELAY] : 0) * total;
    }
  }
  return out;
}

/** Each voice (what goes into the master) rendered alone over its own span, after the master: for its edges. */
export function voices(ctx: Ctx, from = 0, to = Infinity): { node: Node; from: number; x: Float32Array }[] {
  const out: { node: Node; from: number; x: Float32Array }[] = [];
  for (const top of ctx.destination.inputs) {
    // Through the limiter (order 78), a voice alone is under its threshold: only its makeup gain (and its pre-delay, left out here).
    const lim = top instanceof Comp ? top : null;
    const after = lim ? curveOf(lim).makeup : 1;
    let d = lim ? lim.inputs[0] : top;
    // Order 93: a page's low cut between the master and the limiter is left out, as the pre-delay is: each voice as it is made.
    while (d instanceof Biquad && d.inputs.length === 1) d = d.inputs[0];
    // Order 116: the effects' volume, one gain before their low cut, holds every voice (its gain is applied as the master's is).
    const open = (v: Node): { v: Node; by: Gain | null }[] => {
      if (!(v instanceof Biquad)) return [{ v, by: null }];
      if (v.inputs.length > 1) return v.inputs.map((u) => ({ v: u, by: null }));
      const w = v.inputs[0];
      return w instanceof Gain && w.inputs.length > 1 ? w.inputs.map((u) => ({ v: u, by: w })) : [{ v, by: null }];
    };
    const list = (d instanceof Gain && !d.gain.inputs.length ? d.inputs : [d]).flatMap(open);
    for (const { v, by } of list) {
      const [s0, s1] = span(v);
      if (s1 <= s0 || s0 / SR < from || s0 / SR >= to) continue;
      const x = renderNode(v, s0, s1 - s0);
      const g = d instanceof Gain && v !== d ? d.gain.frames(s0, s1 - s0) : null;
      const k = by ? by.gain.frames(s0, s1 - s0) : null;
      const y = new Float32Array(s1 - s0);
      for (let i = 0; i < y.length; i++) y[i] = x[i] * (g ? g[i] : 1) * (k ? k[i] : 1) * after;
      out.push({ node: v, from: s0, x: y });
    }
  }
  return out;
}

/** The synth's master gain: straight into the destination, or (since order 78) into the limiter there. */
export function masterOf(ctx: Ctx): Gain | undefined {
  let d = ctx.destination.inputs[0];
  if (d instanceof Comp) d = d.inputs[0];
  // Order 93: a page's low cut between the master and the limiter.
  while (d instanceof Biquad && d.inputs.length === 1) d = d.inputs[0];
  return d as Gain | undefined;
}

/**
 * The music bus as it reaches the master (order 93): the bus (the gain its layers meet in; with one layer, that layer) and the nodes
 * between it and the master, from the bus up (the duck's gain; since order 93 what the page puts there), the last the master's input.
 * Found as the one input of the master that is not an effect's own gain (a gain over one source or one filter), followed down through
 * nodes of one input each. Null on a synth with no bus, or before it has sounded.
 */
export function busChain(ctx: Ctx): { bus: Node; chain: Node[] } | null {
  const m = masterOf(ctx);
  // A sound's own gain: over its oscillator or noise, or over its filter over one (not the bus's carve over the bus, order 93).
  const src = (n: Node) => n instanceof Osc || n instanceof BufferSrc;
  const own = (n: Node) => n instanceof Gain && n.inputs.length === 1 && (src(n.inputs[0]) || (n.inputs[0] instanceof Biquad && n.inputs[0].inputs.some(src)));
  for (const top of m?.inputs ?? []) {
    // (A filter gathering many sources is the effects' own low cut, order 93: not the bus. Since order 116 the low cut may have one
    // input, the effects' own volume: a high-pass is never the bus's.)
    if (own(top) || !(top instanceof Gain || top instanceof Biquad) || (top instanceof Biquad && (top.inputs.length !== 1 || top.type === "highpass"))) continue;
    const chain: Node[] = [];
    let n: Node = top;
    while (n.inputs.length === 1 && (n.inputs[0] instanceof Gain || n.inputs[0] instanceof Biquad) && !own(n.inputs[0])) {
      chain.push(n);
      n = n.inputs[0];
    }
    return { bus: n, chain: chain.reverse() };
  }
  return null;
}

/** A gain's or a filter's output for its input `x` from frame `a` (order 93): the bus's chain applied to the bus rendered once. */
export function through(node: Node, x: Float64Array, a: number): Float64Array {
  if (node instanceof Biquad) return biquadOver(node, x, a);
  if (node instanceof Gain) {
    const g = node.gain.full(a, x.length);
    const out = new Float64Array(x.length);
    for (let i = 0; i < x.length; i++) out[i] = x[i] * g[i];
    return out;
  }
  throw new Error("not modelled: a node of the bus's chain that is neither a gain nor a filter");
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

/** The options a page gives the synth (order 78: the viking page's level and its voices that vary); none is the front page's and the maze's. */
export type SynthOpts = Parameters<typeof import("../../../../packages/pixelkit/src/sfx.ts").createSfx>[0];

export interface Synth {
  ctx: Ctx;
  /** The real synth (`createSfx`), unlocked, its noise made with `seed`. */
  sfx: import("@larshansen/pixelkit/sfx").Sfx;
}

/**
 * The kit's real synth on a fresh pretended context. Its noise buffer is filled by `Math.random` as the page fills it; here the
 * numbers come from `seed` (the page's are not seeded: each visit has its own noise).
 */
export async function synth(seed = 1, opts?: SynthOpts): Promise<Synth> {
  install();
  const { createSfx } = await import("../../../../packages/pixelkit/src/sfx.ts");
  listeners.length = 0;
  const sfx = createSfx(opts ?? {});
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
