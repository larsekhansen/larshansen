// A tiny WebAudio synth. Every sound is generated; there are no audio files.
// Short and quiet, from one family: soft square and triangle blips for the person, noise bursts for
// water and wind, and a pentatonic set for pickups. Nothing plays before the first key or pointer
// event (browsers refuse it anyway), and the mute is shared by all the games.
//
// Order 78 (ADR 0061): the audio starts on every event a browser counts as a person's (a lifted finger, a tap's click, a key) and
// resumes in each; where sound is on, an iPhone is told it is playback (so its silent switch does not mute it); and every page's
// master goes through a limiter. The viking page's level, its low sounds' click for a phone's speaker and its voices' variation are
// its own options (`SfxOptions`): the front page and the maze sound as they did.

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

  function tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, delay = 0, vibrato = 0) {
    if (!ctx || !master) return;
    const t = ctx.currentTime + delay;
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
    }
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(vol, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(gain).connect(master);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  function hiss(f0: number, f1: number, dur: number, vol: number, delay = 0) {
    if (!ctx || !master || !noise) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(f0 * spread.noise, t);
    filter.frequency.exponentialRampToValueAtTime(f1 * spread.noise, t + dur);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(vol, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter).connect(gain).connect(master);
    // A sound that varies takes its noise from a random place in the half second (where it fits).
    if (spread.jitter && dur < 0.5) src.start(t, Math.random() * (0.5 - dur));
    else src.start(t);
    src.stop(t + dur);
  }

  /** A click for a phone's speaker (order 78, `bright`): a short, quiet tick of noise to 3 kHz over a low sound's start. */
  function click(vol: number, delay = 0) {
    if (opts.bright) hiss(3200, 1400, 0.018, vol, delay);
  }

  function play(name: SfxName, n = 0) {
    if (muted || !ctx) return;
    varied(VARIES.has(name));
    named(name, n);
    spread = still;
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

  return {
    play,
    voice(parts, vary = false) {
      if (muted || !ctx) return;
      varied(vary);
      for (const v of parts) v[0] === "t" ? tone(v[1], v[2], v[3], v[4], v[5], v[6]) : hiss(v[1], v[2], v[3], v[4], v[5]);
      spread = still;
    },
    get muted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      saveMuted(muted);
      if (!muted) playback();
      return muted;
    },
    hold(on) {
      holding = on;
      if (!ctx) return;
      if (on && ctx.state === "running") void ctx.suspend();
      else if (!on && asleep(ctx)) void ctx.resume();
    }
  };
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
