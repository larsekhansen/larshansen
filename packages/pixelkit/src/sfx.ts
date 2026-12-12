// A tiny WebAudio synth. Every sound is generated; there are no audio files.
// Short and quiet, from one family: soft square and triangle blips for the person, noise bursts for
// water and wind, and a pentatonic set for pickups. Nothing plays before the first key or pointer
// event (browsers refuse it anyway), and the mute is shared by all the games.
//
// Order 78 (ADR 0061): the audio starts on every event a browser counts as a person's (a lifted finger, a tap's click, a key) and
// resumes in each; where sound is on, an iPhone is told it is playback (so its silent switch does not mute it); and every page's
// master goes through a limiter. The viking page's level, its low sounds' click for a phone's speaker and its voices' variation are
// its own options (`SfxOptions`): the front page and the maze sound as they did.
//
// Order 79 (ADR 0062): a music bus, opt-in (`music`, the viking page's): the page's music and its places' beds play through a gain of
// their own, in layers that only ever move by ramps (no hard cuts), on the audio clock; a pause or the sound switch brings the bus
// down over `FADE` before the context is held. The front page and the maze have no bus.
//
// Order 80 (ADR 0062): the bus can duck (`duck`, the viking page's): it dips a few decibels under a loud sound and comes back, so the
// music can sit near its written level and a stomp still stands over it. A noise longer than the half second's buffer loops it (on
// the viking page, the bus's long noise), where it went silent at half a second.

import { readMuted, saveMuted } from "./mute";

export type SfxName =
  | "step"
  | "jump"
  | "land"
  | "door"
  | "pickup"
  | "splash"
  | "bleat"
  | "fanfare"
  | "curse"
  | "stone"
  | "gate"
  | "hiss"
  | "teleport"
  | "flag"
  | "cannon"
  | "bell"
  | "clear"
  | "gold"
  | "coin"
  | "stomp"
  | "hurt"
  | "life"
  | "dash"
  | "bench"
  | "over"
  | "hurra";

const PENTATONIC = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21];
const note = (semitones: number, base = 523) => base * 2 ** (semitones / 12);

/**
 * A sound given as its parts, for a game that has sounds of its own (the viking game's, order 19): a tone
 * ("t": wave, start and end frequency, seconds, volume, delay) or a burst of filtered noise ("n": start and
 * end of the filter, seconds, volume, delay). The named sounds above are not made of these.
 */
export type Voice = readonly ["t", OscillatorType, number, number, number, number, number?] | readonly ["n", number, number, number, number, number?];

/**
 * A part of a note on the music bus (order 79, ADR 0062): a voice's part, or one of two the bus alone plays. A held tone ("h": wave,
 * Hz, seconds held, volume, delay, its rise and its fall in seconds, a lowpass in Hz or 0) rises, holds and falls as a bowed or sung
 * note does, where the kit's tone only dies away. A swell of noise ("s": its filter from, at its height, seconds, volume, delay, its
 * rise) comes up to its height and sinks to nothing by its end, as a wave or a gust does, from the bus's own long noise.
 */
export type Part = Voice | readonly ["h", OscillatorType, number, number, number, number, number, number, number] | readonly ["s", number, number, number, number, number, number];

/** One layer of the bus (a piece, a place's bed): its own gain, which only ever moves by ramps. */
export interface Layer {
  /**
   * A note's parts at `at` on the audio clock (their delays from there); nothing while the sound is off. `pan` (order 80, a place's
   * sound to its side): -1 left to 1 right, through a panner of its own, where the browser has one.
   */
  play(parts: readonly Part[], at: number, pan?: number): void;
  /** A bed's floor: the long noise, looped without end, through a filter (`type`, Hz, Q) at a volume, from now until the layer ends. */
  floor(type: BiquadFilterType, hz: number, q: number, vol: number): void;
  /** To a level (1 as written) over `secs` (`FADE`), from where it is, or from where a move it is in ends. */
  fade(to: number, secs?: number): void;
  /** Down to nothing over `secs`, and every sound of it stopped there. */
  end(secs?: number): void;
  /** The level it is at or moving to. */
  readonly level: number;
}

/** The music bus (order 79): the audio clock, and layers on it. */
export interface Bus {
  /** The audio clock in seconds; null before the first person's event (no context yet). */
  readonly now: number | null;
  /** Whether the key sounds duck it, where the page asked for the duck (order 80): a scene whose music is its own fight turns it off. */
  ducks: boolean;
  /** A new layer at `level` (0 to start from nothing); null before the first person's event. */
  layer(level: number): Layer | null;
}

export interface Sfx {
  /** `n` picks the note of the pentatonic set for "pickup" and "bell", so they can climb. */
  play(name: SfxName, n?: number): void;
  /** A sound of the page's own, from its parts; `vary`: a little different each time, where the page asked for variation. */
  voice(parts: readonly Voice[], vary?: boolean): void;
  readonly muted: boolean;
  /** Flips the mute, remembers it, and returns the new state. */
  toggleMute(): boolean;
  /** Holds every sound still (a paused game, order 78) and lets it go on: the context suspended and resumed. Optional: a page's own stand-in need not. */
  hold?(on: boolean): void;
  /** The music bus, where the page asked for one (`music`, order 79). */
  readonly bus?: Bus;
}

/** The events a browser counts as a person's activation (a lifted finger, a tap's click, a key), and the press that starts them. */
export const UNLOCK_EVENTS = ["keydown", "pointerdown", "pointerup", "touchend", "click"] as const;

/**
 * The limiter on every page's master (order 78): a DynamicsCompressorNode with no knee, the highest ratio it has and its fastest
 * attack. Its threshold is of what comes in; a browser's compressor adds its own gain after it (`makeupOf`), so as heard it starts
 * at -6 + 3.4 = -2.6 dBFS. The front page and the maze never reach it; on the viking page what piles up is held under it, and its
 * loudest sounds alone touch it. Undo: `LIMIT = null` (the master straight to the speaker, as before).
 */
export const LIMIT: { threshold: number; ratio: number; attack: number; release: number } | null = { threshold: -6, ratio: 20, attack: 0.001, release: 0.15 };

/**
 * The gain a compressor adds by itself (every browser's, the same code: `(1 / its curve at full scale) ^ 0.6`), which the master gives
 * back so a level below the threshold is heard as asked: with no knee the curve at 1.0 is `threshold * (1 - 1 / ratio)` dB.
 */
export const makeupOf = (l: { threshold: number; ratio: number } | null) => (l ? 10 ** ((-0.6 * l.threshold * (1 - 1 / l.ratio)) / 20) : 1);

/** The master's gain as heard below the limiter: the front page's and the maze's, and every page's before order 78. */
export const LEVEL = 0.14;

/** How far a sound that varies goes up or down (order 78): its tones by up to 3 %, its noise's filter by up to 5 %. */
export const VARY = { tone: 0.03, noise: 0.05 };

/** How long the music bus takes to come up or go down (order 79): a level starting, a card, a pause, the sound switch. No hard cuts. */
export const FADE = 0.3;

/** The bus's own noise, in seconds (order 79): long enough that a bed's floor, looped, has no beat of its own to be heard. */
const LONG = 4.3;

/**
 * The duck (order 80, ADR 0062): under a key sound (the kit's `DUCKS`; the page's own voices it names in `duck`), the bus goes `db`
 * down over `attack` seconds, stays down while the sound sounds, and comes back to as written over `release`; under a coin
 * (`LIGHT`), only `light` down. A gain of its own between the bus and the master, driven by the sounds, not a compressor: it only
 * goes down as far as it is asked, and only while one plays.
 */
export const DUCK = { db: -6, light: -2, attack: 0.01, release: 0.25 };

/**
 * The kit's named sounds the bus ducks under (order 80): what happens to him and what he wins, not what he does all the time (a
 * step, a jump, a landing, the dash).
 */
export const DUCKS: ReadonlySet<SfxName> = new Set<SfxName>(["hurt", "life", "pickup", "fanfare", "over", "clear", "gold", "cannon", "gate", "curse", "stone", "splash", "door", "bench"]);
/**
 * The coin comes thirty or forty times a minute, the kit's stomp (a bass drum's throw, the plough's line) twenty where there are drums:
 * the bus dips under them only `DUCK.light`, under the depth a pumping would be heard at.
 */
export const LIGHT: ReadonlySet<SfxName> = new Set<SfxName>(["coin", "stomp"]);
/**
 * At most this many sources (oscillators and noises) at once on a page with a music bus (order 80, A3.1-2): a note of the bus is not
 * played past `all` less `room` sources sounding at its start (the room kept for the effects that come after the music is scheduled,
 * half a second ahead): a note plays the parts that fit, its first (its body) first, so a doubling an octave up goes before a note
 * does. The music gives way (the newest note), the effects never. A bus note's sources
 * stop where its sound ends, so a bar's last notes are not counted under the next bar's first.
 */
export const VOICES_CAP = { all: 24, room: 6 };

/** The kit's sounds that repeat, which vary when a page asks (footsteps first): not the notes that climb, nor the fanfares. */
const VARIES = new Set<SfxName>(["step", "jump", "land", "stomp", "coin", "dash", "bleat", "splash"]);

export interface SfxOptions {
  /** The front page: silent until the visitor turns sound on; the games start with it on. */
  mutedUntilChosen?: boolean;
  /** The master's gain as heard (below the limiter): `LEVEL` unless a page asks for its own (the viking page, order 78). */
  level?: number;
  /** A quiet click at 1 to 3 kHz on the kit's low sounds (steps, landings, the door, the gate, the cannon, a stone), for a phone's speaker. */
  bright?: boolean;
  /** The kit's repeating sounds, and a page's voices it marks, a little different each time: pitch and the noise's place. */
  vary?: boolean;
  /** A music bus (order 79, ADR 0062): the viking page's music and beds. Undo: `music` out of the page's options. */
  music?: boolean;
  /**
   * The bus ducks under the key sounds (order 80, `DUCK`): the kit's `DUCKS`, and these of the page's own voices (the very lists it
   * plays). The viking page's. Undo: `duck` out of the page's options.
   */
  duck?: ReadonlySet<readonly Voice[]>;
}

/** A gain that only ever moves by ramps (order 79): to a level over some seconds, from where it is, or from where a move it is in ends. */
function fader(c: AudioContext, g: AudioParam, v: number) {
  let end = 0;
  let at = v;
  g.value = v;
  return {
    get to() {
      return at;
    },
    /** Moves to `to` over `secs`; returns when it is there, on the audio clock. */
    move(to: number, secs: number) {
      const now = c.currentTime;
      if (now >= end) g.setValueAtTime(at, now);
      end = Math.max(now, end) + secs;
      at = to;
      g.linearRampToValueAtTime(to, end);
      return end;
    }
  };
}

/** The synth: silent until a person's first event, then every sound through the master and the limiter (`SfxOptions` for a page's own). */
export function createSfx(opts: SfxOptions = {}): Sfx {
  let ctx: AudioContext | null = null;
  let master: GainNode | null = null;
  let noise: AudioBuffer | null = null;
  let muted = readMuted(!!opts.mutedUntilChosen);
  /** A paused game's hold on the sound (order 78): no resume while it holds. */
  let holding = false;
  /** The sound being played now: its tones' and its noise's factor, and whether its noise starts from a random place (order 78). */
  let spread = { tone: 1, noise: 1, jitter: false };
  const still = spread;
  /**
   * The music bus (order 79, `music`): its gain, which a pause and the sound switch bring down (`hush`), and its long noise; made with
   * the first layer. Where a note is being played onto it: the layer's gain, the note's time on the audio clock, and the layer's list of
   * what it started (each with its stop), so the layer can stop them when it ends.
   */
  let bus: GainNode | null = null;
  let hush: ReturnType<typeof fader> | null = null;
  let long: AudioBuffer | null = null;
  let onto: { out: AudioNode; at: number; kept: [AudioScheduledSourceNode, number][] } | null = null;
  /** The pause's wait before the context is held, while the bus comes down (order 79). */
  let holdTimer: ReturnType<typeof setTimeout> | undefined;
  /**
   * The duck (order 80, `duck`): its gain between the bus and the master, made with the bus; its curve from its last change on, as
   * [time, gain] corners joined by straight lines (so where it is now is known without asking the browser); and, while a sound is
   * played, where it ends.
   */
  let duckGain: GainNode | null = null;
  let dip: [number, number][] = [];
  let loudTo = 0;

  /** Suspended, or (an iPhone's own state, after a call or another app's sound) "interrupted": either is woken by a person's event. */
  const asleep = (c: AudioContext) => c.state === "suspended" || (c.state as string) === "interrupted";

  /** Resumes a suspended context in a person's event, with a sample of silence started in it (the way older iPhones are woken). */
  function wake(c: AudioContext) {
    void c.resume();
    try {
      const s = c.createBufferSource();
      s.buffer = c.createBuffer(1, 1, c.sampleRate);
      s.connect(c.destination);
      s.start(0);
    } catch {
      // Nothing more to wake it with.
    }
  }

  function unlock() {
    if (!muted) playback();
    if (ctx) {
      if (asleep(ctx) && !holding) wake(ctx);
      return;
    }
    const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!Ctor) return;
    try {
      ctx = new Ctor();
    } catch {
      return;
    }
    master = ctx.createGain();
    // (A browser without a compressor, none known, plays the master straight, as before.)
    const lim = typeof ctx.createDynamicsCompressor === "function" ? LIMIT : null;
    master.gain.value = (opts.level ?? LEVEL) / makeupOf(lim);
    if (lim) {
      const limit = ctx.createDynamicsCompressor();
      limit.threshold.value = lim.threshold;
      limit.knee.value = 0;
      limit.ratio.value = lim.ratio;
      limit.attack.value = lim.attack;
      limit.release.value = lim.release;
      master.connect(limit).connect(ctx.destination);
    } else master.connect(ctx.destination);
    const len = Math.floor(ctx.sampleRate * 0.5);
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    // Made in a press that does not count as a person's (a touch's pointerdown), it waits suspended: resumed here, or by the next.
    if (ctx.state === "suspended") wake(ctx);
  }
  for (const ev of UNLOCK_EVENTS) window.addEventListener(ev, unlock, { passive: true });

  /** A sound now: a little different if it varies (`vary`), else exactly as written. */
  function varied(on: boolean) {
    spread = on && opts.vary ? { tone: 1 + (Math.random() * 2 - 1) * VARY.tone, noise: 1 + (Math.random() * 2 - 1) * VARY.noise, jitter: true } : still;
  }

  /** Every source made on a page with a bus, and when it sounds (order 80, the cap): forgotten once it has stopped. */
  const sounding = new Map<AudioScheduledSourceNode, [number, number]>();
  function counted(src: AudioScheduledSourceNode, from: number, to: number) {
    if (opts.music) sounding.set(src, [from, to]);
  }
  /** How many sources sound at `t` (and the finished ones forgotten). */
  function busyAt(t: number) {
    const now = ctx?.currentTime ?? 0;
    let n = 0;
    for (const [src, [a, b]] of sounding)
      if (b <= now) sounding.delete(src);
      else if (a <= t && b > t) n++;
    return n;
  }

  function tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, delay = 0, vibrato = 0) {
    if (!ctx || !master) return;
    const t = (onto ? onto.at : ctx.currentTime) + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    f0 *= spread.tone;
    f1 *= spread.tone;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    if (vibrato) {
      const lfo = ctx.createOscillator();
      const depth = ctx.createGain();
      lfo.frequency.value = 22;
      depth.gain.value = vibrato;
      lfo.connect(depth).connect(osc.frequency);
      lfo.start(t);
      lfo.stop(t + dur);
      counted(lfo, t, t + dur);
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(onto ? onto.out : master);
    osc.start(t);
    // A note of the bus stops where its sound ends (its gain is at -80 dB there), not 20 ms after: else every bar line had the last
    // bar's sources alive under the next bar's, and the cap counted them (order 80). An effect as before.
    const end = onto ? t + dur : t + dur + 0.02;
    osc.stop(end);
    onto?.kept.push([osc, end]);
    counted(osc, t, end);
    if (!onto) loudTo = Math.max(loudTo, t + dur);
  }

  function hiss(f0: number, f1: number, dur: number, vol: number, delay = 0) {
    if (!ctx || !master || !noise) return;
    const t = (onto ? onto.at : ctx.currentTime) + delay;
    const src = ctx.createBufferSource();
    // Longer than the half second (order 80: the encore's crash, the plough's rev, a boss's fall): the bus's long noise where the page
    // has one, looped; else the half second, looped. It went silent at half a second.
    const far = dur > 0.5;
    src.buffer = far && long ? long : noise;
    src.loop = far;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(f0 * spread.noise, t);
    filter.frequency.exponentialRampToValueAtTime(f1 * spread.noise, t + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(gain).connect(onto ? onto.out : master);
    // A sound that varies takes its noise from a random place in the half second (where it fits); a long one from the long noise's
    // place that moves with the time, as the bus's swells do.
    if (spread.jitter && dur < 0.5) src.start(t, Math.random() * (0.5 - dur));
    else if (far && long) src.start(t, (t * 0.618) % LONG);
    else src.start(t);
    src.stop(t + dur);
    onto?.kept.push([src, t + dur]);
    counted(src, t, t + dur);
    if (!onto) loudTo = Math.max(loudTo, t + dur);
  }

  /** A held tone on the bus (order 79, "h"): up over `rise`, held for its seconds, down over `fall`; through a lowpass where one is given. */
  function held(c: AudioContext, o: NonNullable<typeof onto>, type: OscillatorType, f: number, dur: number, vol: number, delay: number, rise: number, fall: number, cut: number) {
    const t = o.at + delay;
    const top = t + Math.max(rise, dur);
    const osc = c.createOscillator();
    osc.type = type;
    osc.frequency.value = f;
    const gain = c.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + rise);
    gain.gain.setValueAtTime(vol, top);
    gain.gain.linearRampToValueAtTime(0, top + fall);
    let from: AudioNode = osc;
    if (cut) {
      const lp = c.createBiquadFilter();
      lp.type = "lowpass";
      lp.frequency.value = cut;
      from = osc.connect(lp);
    }
    from.connect(gain).connect(o.out);
    osc.start(t);
    // Its gain is at nothing at the end of its fall: it stops there (order 80; 20 ms later before).
    osc.stop(top + fall);
    o.kept.push([osc, top + fall]);
    counted(osc, t, top + fall);
  }

  /** A swell of noise on the bus (order 79, "s"): the long noise, its lowpass from `f0` to `f1` as it rises over `rise`, back as it sinks. */
  function swell(c: AudioContext, o: NonNullable<typeof onto>, f0: number, f1: number, dur: number, vol: number, delay: number, rise: number) {
    const t = o.at + delay;
    const up = Math.min(rise, dur / 2);
    const src = c.createBufferSource();
    src.buffer = long;
    src.loop = true;
    const lp = c.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(f0, t);
    lp.frequency.exponentialRampToValueAtTime(f1, t + up);
    lp.frequency.exponentialRampToValueAtTime(f0, t + dur);
    const gain = c.createGain();
    gain.gain.setValueAtTime(0, t);
    gain.gain.linearRampToValueAtTime(vol, t + up);
    gain.gain.linearRampToValueAtTime(0, t + dur);
    src.connect(lp).connect(gain).connect(o.out);
    // From a place in the long noise that moves with the time, so two swells are never the same noise.
    src.start(t, (t * 0.618) % LONG);
    src.stop(t + dur);
    o.kept.push([src, t + dur]);
    counted(src, t, t + dur);
  }

  /** The bus, made with its first layer (order 79): its gain into the master, down while paused or muted; its long noise; its duck. */
  function busOf(c: AudioContext, m: GainNode) {
    if (bus) return bus;
    bus = c.createGain();
    hush = fader(c, bus.gain, muted || holding ? 0 : 1);
    if (opts.duck) {
      duckGain = c.createGain();
      bus.connect(duckGain).connect(m);
    } else bus.connect(m);
    const len = Math.floor(c.sampleRate * LONG);
    long = c.createBuffer(1, len, c.sampleRate);
    const data = long.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return bus;
  }

  /** A new layer on the bus at `level` (order 79). */
  function layer(level: number): Layer | null {
    if (!ctx || !master) return null;
    const c = ctx;
    const b = busOf(c, master);
    const g = c.createGain();
    g.connect(b);
    const f = fader(c, g.gain, level);
    const kept: [AudioScheduledSourceNode, number][] = [];
    /** Forgets what has stopped. */
    const tidy = () => {
      for (let i = kept.length - 1; i >= 0; i--) if (kept[i][1] <= c.currentTime) kept.splice(i, 1);
    };
    return {
      play(parts, at, pan) {
        if (muted) return;
        tidy();
        // The cap (order 80): a note plays only the parts that fit under it, its first (its body) first; none, it is not played. The
        // music gives way, the effects never.
        const fits = VOICES_CAP.all - VOICES_CAP.room - busyAt(Math.max(at, c.currentTime));
        if (fits <= 0) return;
        if (fits < parts.length) parts = parts.slice(0, fits);
        let out: AudioNode = g;
        if (pan !== undefined && typeof c.createStereoPanner === "function") {
          const p = c.createStereoPanner();
          p.pan.value = Math.max(-1, Math.min(1, pan));
          out = p;
          p.connect(g);
        }
        const o = { out, at: Math.max(at, c.currentTime), kept };
        onto = o;
        try {
          for (const v of parts) {
            if (v[0] === "t") tone(v[1], v[2], v[3], v[4], v[5], v[6]);
            else if (v[0] === "n") hiss(v[1], v[2], v[3], v[4], v[5]);
            else if (v[0] === "h") held(c, o, v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8]);
            else swell(c, o, v[1], v[2], v[3], v[4], v[5], v[6]);
          }
        } finally {
          onto = null;
        }
      },
      floor(type, hz, q, vol) {
        if (muted || !long) return;
        const t = c.currentTime;
        const src = c.createBufferSource();
        src.buffer = long;
        src.loop = true;
        const filter = c.createBiquadFilter();
        filter.type = type;
        filter.frequency.value = hz;
        filter.Q.value = q;
        const gain = c.createGain();
        gain.gain.value = vol;
        src.connect(filter).connect(gain).connect(g);
        src.start(t, (t * 0.618) % LONG);
        kept.push([src, Infinity]);
        counted(src, t, Infinity);
      },
      fade(to, secs = FADE) {
        if (to !== f.to) f.move(to, secs);
      },
      end(secs = FADE) {
        const at = f.move(0, secs);
        for (const [s, stop] of kept)
          if (stop > at) {
            s.stop(at);
            const span = sounding.get(s);
            if (span) span[1] = Math.min(span[1], at);
          }
        kept.length = 0;
      },
      get level() {
        return f.to;
      }
    };
  }

  /** Where the duck's curve is at `t` (1 before its first corner and after its last). */
  function dipAt(t: number) {
    for (let i = 1; i < dip.length; i++) {
      const [t0, v0] = dip[i - 1];
      const [t1, v1] = dip[i];
      if (t < t0) return i === 1 ? 1 : v0;
      if (t <= t1) return t1 > t0 ? v0 + ((v1 - v0) * (t - t0)) / (t1 - t0) : v1;
    }
    return 1;
  }

  /**
   * The bus ducks `db` until `until` (order 80): from where it is now down (as quickly as `attack` takes the whole way to `DUCK.db`),
   * held there until the later of `until` and a hold it is already in, then back to 1 over `release`. Never less deep than it is, or
   * than a hold it is in. Only straight lines, from now on: what is scheduled after now is replaced, from the value it has now, so
   * there is never a jump.
   */
  function duck(until: number, db: number) {
    if (!ctx || !duckGain || !self.bus?.ducks) return;
    const g = duckGain.gain;
    const now = ctx.currentTime;
    const v = dipAt(now);
    const hold = dip.length === 4 && dip[2][0] > now ? dip[2] : null;
    const low = Math.min(10 ** (db / 20), v, hold ? hold[1] : 1);
    const down = now + (DUCK.attack * (v - low)) / (1 - 10 ** (DUCK.db / 20));
    const from = Math.max(until, hold ? hold[0] : 0, down);
    g.cancelScheduledValues(now);
    g.setValueAtTime(v, now);
    if (down > now) g.linearRampToValueAtTime(low, down);
    g.setValueAtTime(low, from);
    g.linearRampToValueAtTime(1, from + DUCK.release);
    dip = [
      [now, v],
      [down, low],
      [from, low],
      [from + DUCK.release, 1]
    ];
  }

  /** A click for a phone's speaker (order 78, `bright`): a short, quiet tick of noise to 3 kHz over a low sound's start. */
  function click(vol: number, delay = 0) {
    if (opts.bright) hiss(3200, 1400, 0.018, vol, delay);
  }

  function play(name: SfxName, n = 0) {
    if (muted || !ctx) return;
    varied(VARIES.has(name));
    loudTo = 0;
    named(name, n);
    spread = still;
    if (DUCKS.has(name) || LIGHT.has(name)) duck(loudTo, LIGHT.has(name) ? DUCK.light : DUCK.db);
  }

  function named(name: SfxName, n: number) {
    switch (name) {
      case "step":
        click(0.05);
        return hiss(700, 200, 0.04, 0.12);
      case "jump":
        return tone("square", 260, 480, 0.1, 0.12);
      case "land":
        click(0.08);
        return hiss(500, 100, 0.07, 0.25);
      case "door":
        click(0.1);
        hiss(300, 1200, 0.25, 0.25);
        return tone("sine", 110, 60, 0.3, 0.3);
      case "coin": {
      // A skilling: one short triangle blip, a step up the pentatonic set for each one taken in a row.
      const s = PENTATONIC[n % PENTATONIC.length] + 12 * Math.floor(n / PENTATONIC.length);
      return tone("triangle", note(s), note(s), 0.07, 0.18);
    }
    case "stomp":
      // Coming down on something: a soft thump and a short squeak up.
      hiss(800, 150, 0.06, 0.25);
      return tone("square", 220, 440, 0.07, 0.1);
    case "hurt":
      // A heart lost: a falling square and a burst of noise.
      tone("square", 330, 110, 0.18, 0.12);
      return hiss(1500, 200, 0.12, 0.2);
    case "life":
      // A life: the pickup's two notes and a third above them.
      [0, 7, 12].forEach((s, i) => tone("triangle", note(s), note(s), 0.12, 0.22, i * 0.08));
      return;
    case "dash":
      // The ski pole: a quick rush of high noise.
      return hiss(6000, 1200, 0.14, 0.18);
    case "bench":
      // Sitting down: two low, slow notes.
      tone("triangle", note(-5), note(-5), 0.25, 0.2);
      return tone("triangle", note(0), note(0), 0.4, 0.18, 0.18);
    case "over":
      // Game over: four notes going down, quietly.
      [7, 4, 0, -5].forEach((s, i) => tone("triangle", note(s, 392), note(s, 392), i === 3 ? 0.5 : 0.16, 0.18, i * 0.16));
      return;
    case "hurra":
      // A crowd's cheer, far off: noise rising and falling three times.
      for (let i = 0; i < 3; i++) hiss(900, 2600, 0.3, 0.12, i * 0.42);
      return;
    case "pickup": {
        const s = PENTATONIC[n % PENTATONIC.length];
        tone("triangle", note(s), note(s), 0.1, 0.3);
        return tone("triangle", note(s + 7), note(s + 7), 0.2, 0.22, 0.06);
      }
      case "splash":
        return hiss(2200, 200, 0.28, 0.45);
      case "bleat":
        return tone("sawtooth", 520, 430, 0.22, 0.1, 0, 40);
      case "fanfare":
        [0, 4, 7, 12, 7, 12, 16].forEach((s, i) => tone("square", note(s, 392), note(s, 392), i === 6 ? 0.45 : 0.11, 0.12, i * 0.1));
        return;
      case "curse":
        tone("sawtooth", 150, 55, 0.25, 0.16);
        return hiss(900, 120, 0.2, 0.2);
      case "stone":
        click(0.1);
        tone("triangle", 220, 130, 0.14, 0.3);
        return hiss(600, 150, 0.06, 0.15);
      case "hiss":
        // A snake: 120 ms of filtered noise.
        return hiss(5200, 2400, 0.12, 0.1);
      case "gate":
        click(0.1);
        hiss(300, 900, 0.3, 0.25);
        return tone("sine", 90, 50, 0.3, 0.3);
      case "teleport":
        // A teleport stone in the maze: a quick climb of two triangle blips and a thin shimmer of noise.
        tone("triangle", note(4), note(16), 0.12, 0.2);
        tone("triangle", note(9), note(21), 0.12, 0.14, 0.06);
        return hiss(7000, 3000, 0.16, 0.05);
      case "flag":
        // A flag going up: three rising square notes.
        [0, 4, 7].forEach((s, i) => tone("square", note(s, 392), note(s, 392), 0.09, 0.1, i * 0.09));
        return;
      case "cannon":
        // A thump of low noise and a falling sine under it.
        click(0.14);
        hiss(900, 60, 0.35, 0.5);
        return tone("sine", 120, 40, 0.3, 0.35);
      case "bell": {
        // One of the carillon's bells: a soft triangle note with a long tail, an octave below the pickups.
        const s = PENTATONIC[n % PENTATONIC.length];
        tone("triangle", note(s, 262), note(s, 262), 0.6, 0.24);
        return tone("sine", note(s + 12, 262), note(s + 12, 262), 0.35, 0.08, 0.01);
      }
      case "clear":
        // The end of a level: a short climbing phrase, quieter and shorter than the fanfare.
        [0, 2, 4, 7, 12].forEach((s, i) => tone("triangle", note(s, 392), note(s, 392), i === 4 ? 0.4 : 0.1, 0.22, i * 0.08));
        return;
      case "gold":
        // The bracteate: two high, bright blips.
        tone("square", note(12), note(12), 0.06, 0.08);
        return tone("triangle", note(19), note(19), 0.18, 0.2, 0.05);
    }
  }

  const self: Sfx = {
    play,
    voice(parts, vary = false) {
      if (muted || !ctx) return;
      varied(vary);
      loudTo = 0;
      for (const v of parts) v[0] === "t" ? tone(v[1], v[2], v[3], v[4], v[5], v[6]) : hiss(v[1], v[2], v[3], v[4], v[5]);
      spread = still;
      if (opts.duck?.has(parts)) duck(loudTo, DUCK.db);
    },
    get muted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      saveMuted(muted);
      if (!muted) playback();
      // The bus comes down with the switch, and up again with it (order 79): what was scheduled on it is not heard.
      hush?.move(muted || holding ? 0 : 1, FADE);
      return muted;
    },
    hold(on) {
      holding = on;
      if (!ctx) return;
      const c = ctx;
      clearTimeout(holdTimer);
      // With a bus (order 79) it comes down over `FADE` first, and the context is held after it; it comes up again as the context goes on.
      hush?.move(on || muted ? 0 : 1, FADE);
      if (on && c.state === "running") {
        if (hush) holdTimer = setTimeout(() => holding && c.state === "running" && void c.suspend(), FADE * 1000);
        else void c.suspend();
      } else if (!on && asleep(c)) void c.resume();
    },
    ...(opts.music
      ? {
          bus: {
            get now() {
              return ctx ? ctx.currentTime : null;
            },
            ducks: true,
            layer
          }
        }
      : {})
  };
  return self;
}

/**
 * On an iPhone (Safari 16.4 and later) Web Audio is "ambient" unless the page says otherwise, and the ring/silent switch mutes it: as
 * "playback" it sounds whatever the switch, as a video does. Set where sound is on, before the first sound; a browser without it
 * keeps its own rule (order 78; the fallback, a hint on the first card, was not needed where this is there).
 */
function playback() {
  try {
    const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    if (s && s.type !== "playback") s.type = "playback";
  } catch {
    // An older browser, or one that refuses: its own rule stands.
  }
}
