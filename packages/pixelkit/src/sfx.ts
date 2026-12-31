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
//
// Order 93 (ADR 0075): on a page with a bus the cap takes a sounding source of a lower rank rather than refusing a new one (`RANK`),
// a panned note's panner comes from a small pool of the layer's own, and an ended layer is let go of once it is silent. And a page's
// own mix, each opt-in (the viking page's; the front page and the maze build their synth without them and play what they played): a
// duck's depth per sound (`depth`), a carve in the bus at a ducking sound's own pitch (`carve`), a low cut on the effects alone
// (`fxCut`), its own coin (`coin`) and its limiter's threshold (`limit`).
// Order 119 (ADR 0099): a page may ask for its named sounds to a side (`pan`): `play`'s and `voice`'s `at`, through a pool of panners
// into the effects, as each layer's. The viking page's alone.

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
  /**
   * A new layer at `level` (0 to start from nothing); null before the first person's event. `rank` (order 93): whose notes they are
   * when the cap is full, the music's (`RANK.music`, the default: a note's first part, its later parts the music's ornaments) or the
   * bed's (`RANK.bed`: a place's bed, its calls).
   */
  layer(level: number, rank?: Rank): Layer | null;
  /** What the cap has done since the page began (order 93), by rank (`RANK`): sources taken from the sounding to make room, and new ones not played. */
  readonly cap?: { taken: number[]; refused: number[] };
}

export interface Sfx {
  /**
   * `n` picks the note of the pentatonic set for "pickup" and "bell", so they can climb. `at` (order 119, where the page asked for
   * `pan`): where it happens, to a side and a little quieter (`Where`); unasked, or on a page that did not ask, in the middle as ever.
   */
  play(name: SfxName, n?: number, at?: Where): void;
  /** A sound of the page's own, from its parts; `vary`: a little different each time, where the page asked for variation; `at` as `play`'s. */
  voice(parts: readonly Voice[], vary?: boolean, at?: Where): void;
  readonly muted: boolean;
  /** Flips the mute, remembers it, and returns the new state. */
  toggleMute(): boolean;
  /** Holds every sound still (a paused game, order 78) and lets it go on: the context suspended and resumed. Optional: a page's own stand-in need not. */
  hold?(on: boolean): void;
  /** The music bus, where the page asked for one (`music`, order 79). */
  readonly bus?: Bus;
  /**
   * A part's volume (order 116, ADR 0097, where the page asked for `volumes`): the bus's (`music`) or every effect's (`effects`), a gain
   * from 0 to 1, reached by a short ramp (`VOLUME_RAMP`) from where it is. What the switch or a pause holds down stays down.
   */
  volume?(part: "music" | "effects", gain: number): void;
}

/**
 * Where a sound happens (order 119, ADR 0099, the page's `pan`): `pan` -1 left to 1 right, through a panner of a pool as each layer's
 * (order 93); `db` (0 or less) how much quieter, for a thing beyond the view's edge. The page says how far; the kit only plays it.
 */
export interface Where {
  pan: number;
  db: number;
}

/** The events a browser counts as a person's activation (a lifted finger, a tap's click, a key), and the press that starts them. */
/**
 * A panned effect's make-up (order 119): a panner sends one input to each side at 0.71 in the middle (the specification's equal power),
 * where an effect not panned plays at 1 on both; times this, a sound panned to 0 is the sound unpanned, and the two sides together
 * stay within 1 dB of it up to 0.6 to a side (`sides`).
 */
export const PANNED = Math.SQRT2;
/** Each side's gain for an effect panned to `pan` (left, right), the make-up in it: what a test holds the two sides' sum by. */
export const sides = (pan: number): [number, number] => {
  const x = ((Math.max(-1, Math.min(1, pan)) + 1) / 2) * (Math.PI / 2);
  return [PANNED * Math.cos(x), PANNED * Math.sin(x)];
};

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
/** How fast a volume moves (order 116, ADR 0097): a short ramp, so a change is heard at once and never clicks. */
export const VOLUME_RAMP = 0.05;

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

/**
 * Who keeps a source when the cap is full (order 93, ADR 0075, A3.1-2), lowest first: the bed and the places' calls (a bed's floor
 * is never taken), the music's ornaments (a note's parts after its first: a doubling, a partial for a phone), the music's own notes
 * (a note's first part), the world's sounds, and his own and a boss's. A new source past the cap takes one sounding at its start, of
 * the lowest rank no higher than its own: the quietest there by its envelope (one still rising counts at its height), the oldest of
 * equals, faded over `STEAL` just before
 * the new one starts (an effect, at once). With none to take, it is not played. A bus note still keeps `room` free for the effects.
 */
export const RANK = { bed: 0, ornament: 1, music: 2, world: 3, his: 4 } as const;
export type Rank = (typeof RANK)[keyof typeof RANK];
/** How fast a taken source goes, seconds (order 93): long enough not to click, over as the source that took its place starts. */
export const STEAL = 0.01;
/**
 * A carve's middle no lower than this, Hz (order 93): under it a phone's speaker plays nothing and the music's bass is its ground, so a
 * low sound (a growl, a boss's hit) is made room for where its upper partials are heard.
 */
export const CARVE_FLOOR = 250;

/** The kit's own sounds of the world (order 93), which give way before his own and a boss's when the cap is full: the rest are his. */
export const WORLD: ReadonlySet<SfxName> = new Set<SfxName>(["flag", "bell", "bleat", "hurra", "stone", "hiss"]);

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
  /** The page's own voices' ranks for the cap (order 93, `RANK`), the very lists it plays; a voice not named is his own. The viking page's. */
  rank?: ReadonlyMap<readonly Voice[], Rank>;
  /**
   * How deep the bus ducks under a sound (order 93, ADR 0075), decibels, by the kit's name or the page's voice (the very list it plays),
   * where not the kit's (`DUCK.db`, `DUCK.light` for `LIGHT`); a page's voice named here ducks though not in `duck`. 0: no duck. The
   * viking page's.
   */
  depth?: ReadonlyMap<SfxName | readonly Voice[], number>;
  /**
   * The carve (order 93, ADR 0075): under a sound that ducks the bus, the bus is also cut `db` in a band round that sound's own pitch
   * (its loudest part's middle), a peaking filter of `q`, coming in over `DUCK.attack` and going over `release`: the music makes room
   * where the sound is rather than going down whole. The viking page's.
   */
  carve?: { db: number; q: number; release: number };
  /**
   * A high-pass on the effects alone before the master, Hz (order 93, ADR 0075): what no phone's speaker plays of them (a cannon's,
   * a landing's, a door's boom) out of the limiter's way; the music's bass as it is. The viking page's.
   */
  fxCut?: number;
  /**
   * The coin as a page has it (order 93, ADR 0075): its volume (the kit's 0.18) and a sine an octave over it at `octave`, 20 ms
   * shorter, so it rings over the music on a phone's speaker. The viking page's; the front page and the maze keep the kit's.
   */
  coin?: { vol: number; octave: number };
  /**
   * The limiter's threshold, dB (order 93, ADR 0075): the kit's `LIMIT.threshold` unless asked. A page heard louder takes it lower so
   * its loudest moments stay under -1 dBFS (a sudden pile of effects over loud music comes through a little over the limiter's
   * ceiling before it has closed); the makeup is given back as ever, so what is under it is heard as before. The viking page's.
   */
  limit?: number;
  /**
   * The two volumes (order 116, ADR 0097): the bus's and the effects', gains from 0 to 1, as the page has them when the synth is made;
   * `volume` moves them. The effects' is a gain of its own between every effect and the low cut (or the master); the music's is the
   * bus's own (`hush`). A quieter effect ducks and carves the music less, and a silent one is not played. The viking page's.
   */
  volumes?: { music: number; effects: number };
  /**
   * Whether the page plays no music of its own now, asked each time an iPhone is told what it is (order 149, #204): it is then "ambient",
   * and the player's own music goes on under the effects (and the ring/silent switch mutes them, as it does any such page). The viking
   * page's "effects only"; the front page and the maze do not give it, and are "playback" as they were.
   */
  mixes?: () => boolean;
  /**
   * Named sounds to a side (order 119, ADR 0099): `play`'s and `voice`'s `at` heard where the page says, through a pool of panners into
   * the effects. The viking page's; the front page and the maze play every sound in the middle.
   */
  pan?: boolean;
  /**
   * A kit sound as a page has it (order 116, ADR 0097): `db` louder (or quieter), and `body`, parts played with it (as a page's voice's
   * are, at the sound's own variation and rank, and under the same duck). The viking page's door, gate, step and landing; the front page
   * and the maze keep the kit's.
   */
  named?: Partial<Record<SfxName, { db?: number; body?: readonly Voice[] }>>;
}

/**
 * A gain that only ever moves by ramps (order 79): to a level over some seconds. Since order 116 (#222, ADR 0097) a move asked while
 * another is under way starts at once from where the gain is now (on the straight line it is on), rather than after the first ends.
 */
export function fader(c: Pick<BaseAudioContext, "currentTime">, g: AudioParam, v: number) {
  let from = v;
  let t0 = 0;
  let end = 0;
  let at = v;
  g.value = v;
  return {
    get to() {
      return at;
    },
    /** Moves to `to` over `secs` from where it is now; returns when it is there, on the audio clock. */
    move(to: number, secs: number) {
      const now = c.currentTime;
      const here = now >= end ? at : from + ((at - from) * (now - t0)) / (end - t0);
      g.cancelScheduledValues(now);
      g.setValueAtTime(here, now);
      from = here;
      t0 = now;
      end = now + secs;
      at = to;
      g.linearRampToValueAtTime(to, end);
      return end;
    }
  };
}

/**
 * A source the cap keeps books of (order 93): it, a second source it needs (a vibrato), its gain and where that gain is at a time (and
 * whether along an exponential ramp), when it starts, when it would end (`to`) and when it does (`till`: sooner if taken or its layer
 * ends), its rank, its volume, whether it is the bus's, and how many sources it is.
 */
interface Live {
  s: AudioScheduledSourceNode;
  also?: AudioScheduledSourceNode;
  g?: AudioParam;
  env?: (t: number) => readonly [number, boolean];
  from: number;
  to: number;
  till: number;
  rank: number;
  vol: number;
  bus: boolean;
  n: number;
  /** Taken by the cap: no longer counted, though it may fade for `STEAL` more. */
  gone?: boolean;
}

/**
 * A pool of panners into `into` (order 93, each layer's; order 119, the effects'): one for each sound that sounds at once to a side, made
 * when none is free and kept, each free again once what it carried has ended (its pan set anew for the next).
 */
function panners(c: AudioContext, into: AudioNode) {
  const pans: { p: StereoPannerNode; free: number }[] = [];
  return (pan: number) => {
    let slot = pans.find((q) => q.free <= c.currentTime);
    if (!slot) {
      const p = c.createStereoPanner();
      p.connect(into);
      pans.push((slot = { p, free: 0 }));
    }
    slot.p.pan.value = Math.max(-1, Math.min(1, pan));
    return slot;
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
  let onto: { out: AudioNode; at: number; kept: Live[]; rank: number; end: number } | null = null;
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
  /**
   * The carve (order 93, `carve`): its filter between the bus and the duck; its gain's corners as the duck's are kept, and its pitch;
   * and while a sound is played, its loudest part and that part's middle (Hz).
   */
  let carver: BiquadFilterNode | null = null;
  let fx: BiquadFilterNode | null = null;
  let cut: [number, number][] = [];
  let cutHz = 1000;
  let loudest = { vol: 0, hz: 0 };
  /**
   * The volumes (order 116, `volumes`): the music's and the effects' gains; the effects' own gain and its fader, made with the context;
   * where every effect goes (that gain, else the low cut, else the master); and a kit sound's own factor while it is played (`named`).
   */
  let musicVol = opts.volumes?.music ?? 1;
  let fxVol = opts.volumes?.effects ?? 1;
  let fxFade: ReturnType<typeof fader> | null = null;
  let fxIn: AudioNode | null = null;
  let boost = 1;
  /**
   * The effects' panners (order 119, `pan`), made with the first sound to a side; and while an effect is played to a side, its panner
   * (where its sources go instead of the effects' input) and its slot (free again once it has ended).
   */
  let fxPans: ReturnType<typeof panners> | null = null;
  let aim: { p: StereoPannerNode; free: number } | null = null;
  /** Where the bus's gain should be: down with the switch or a pause, else at the music's volume. */
  const up = () => (muted || holding ? 0 : musicVol);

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
    if (!muted) playback(opts.mixes);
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
    const lim = typeof ctx.createDynamicsCompressor === "function" ? (LIMIT && opts.limit !== undefined ? { ...LIMIT, threshold: opts.limit } : LIMIT) : null;
    master.gain.value = (opts.level ?? LEVEL) / makeupOf(lim);
    if (opts.fxCut) {
      fx = ctx.createBiquadFilter();
      fx.type = "highpass";
      fx.frequency.value = opts.fxCut;
      // A high-pass's Q is in decibels (the specification's): -3.01 is a Butterworth's 0.707, flat with no bump.
      fx.Q.value = -3.01;
      fx.connect(master);
    }
    fxIn = fx ?? master;
    if (opts.volumes) {
      const g = ctx.createGain();
      g.connect(fxIn);
      fxFade = fader(ctx, g.gain, fxVol);
      fxIn = g;
    }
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

  /**
   * The cap's books (orders 80 and 93), on a page with a bus: every source not yet ended, in a heap by when it ends (`to`), so what has
   * ended is let go as the clock passes it and the count of what lives is a sum kept as they come and go; a bed's floor, which never
   * ends by itself, apart (`steady`) until its layer ends. Only near the cap is anything walked: the sources sounding at the new one's
   * start counted exactly, and the one to take found among them.
   */
  const live: Live[] = [];
  const steady = new Set<Live>();
  let allLive = 0;
  let busLive = 0;
  const cap = { taken: [0, 0, 0, 0, 0], refused: [0, 0, 0, 0, 0] };
  /** The rank of the effect being played now (order 93): the kit's from `WORLD`, the page's from `rank`. */
  let rankNow: number = RANK.his;
  function drop() {
    const top = live[0];
    const last = live.pop()!;
    if (live.length) {
      live[0] = last;
      for (let i = 0; ; ) {
        const l = 2 * i + 1;
        const r = l + 1;
        let m = i;
        if (l < live.length && live[l].to < live[m].to) m = l;
        if (r < live.length && live[r].to < live[m].to) m = r;
        if (m === i) break;
        [live[i], live[m]] = [live[m], live[i]];
        i = m;
      }
    }
    allLive -= top.n;
    if (top.bus) busLive -= top.n;
  }
  function enter(v: Live) {
    live.push(v);
    for (let i = live.length - 1; i > 0; ) {
      const p = (i - 1) >> 1;
      if (live[p].to <= live[i].to) break;
      [live[i], live[p]] = [live[p], live[i]];
      i = p;
    }
  }
  /** A source made: into the books (and its layer's list, and its note's end), and the end of the effect being played. */
  function keep(v: Live, sounds = v.till) {
    if (opts.music) {
      if (v.to === Infinity) steady.add(v);
      else enter(v);
      allLive += v.n;
      if (v.bus) busLive += v.n;
    }
    if (onto) {
      onto.kept.push(v);
      onto.end = Math.max(onto.end, v.till);
    } else loudTo = Math.max(loudTo, sounds);
  }
  /** A source sounding at `t` (and not taken). */
  const on = (v: Live, t: number) => !v.gone && v.from <= t && v.till > t;
  /**
   * Whether `n` sources of `rank` may start at `t` (order 93): yes under the cap (the bus's notes under it less `room`); past it, yes
   * if one of the sounding at `t` of a rank no higher can be taken (the lowest rank, the quietest there, the oldest of equals), which
   * it is; else no.
   */
  function admit(t: number, rank: number, bus: boolean, n: number): boolean {
    if (!opts.music || !ctx) return true;
    while (live.length && live[0].to <= ctx.currentTime) drop();
    const most = VOICES_CAP.all;
    const onBus = most - VOICES_CAP.room;
    if (allLive + n <= most && (!bus || busLive + n <= onBus)) return true;
    let all = 0;
    let busy = 0;
    const each = (f: (v: Live) => void) => {
      for (const v of live) f(v);
      for (const v of steady) f(v);
    };
    each((v) => {
      if (on(v, t)) (all += v.n), v.bus && (busy += v.n);
    });
    for (;;) {
      const full = bus && busy + n > onBus;
      if (all + n <= most && !full) return true;
      let pick: Live | null = null;
      let quiet = Infinity;
      each((v) => {
        if (!v.env || !on(v, t) || v.rank > rank || (full && !v.bus)) return;
        // How loud it is there: where its envelope is, or (still rising) its height, so a note just begun is not taken for a quiet one.
        const q = v.env(t + 0.02)[0] > v.env(t)[0] ? v.vol : v.env(t)[0];
        if (!pick || v.rank < pick.rank || (v.rank === pick.rank && (q < quiet || (q === quiet && v.from < pick.from)))) (pick = v), (quiet = q);
      });
      if (!pick) {
        cap.refused[Math.max(0, rank)]++;
        return false;
      }
      take(pick, t);
      all -= (pick as Live).n;
      if ((pick as Live).bus) busy -= (pick as Live).n;
    }
  }
  /** A sounding source taken (order 93): faded to nothing over `STEAL` from just before `t` (or now), and stopped there. */
  function take(v: Live, t: number) {
    const t0 = Math.max(ctx!.currentTime, t - STEAL);
    cap.taken[v.rank]++;
    v.gone = true;
    if (t0 <= v.from) {
      v.s.stop(t0);
      v.also?.stop(t0);
      v.till = t0;
      return;
    }
    const [x, exp] = v.env!(t0);
    const g = v.g!;
    g.cancelScheduledValues(t0);
    if (exp) g.exponentialRampToValueAtTime(Math.max(x, 1e-4), t0);
    else g.linearRampToValueAtTime(x, t0);
    g.linearRampToValueAtTime(0, t0 + STEAL);
    v.till = t0 + STEAL;
    v.s.stop(v.till);
    v.also?.stop(v.till);
  }
  /** The rank of a source being made: on the bus its layer's (its note's later parts the music's ornaments), else the effect's. */
  const rankHere = () => (onto ? onto.rank : rankNow);
  /** A decay from `vol` to nothing along the kit's exponential ramp, `t` to `t + dur` (for the cap: where a source is). */
  const decay = (t: number, dur: number, vol: number) => (x: number) => [vol * (0.0001 / vol) ** Math.min(1, Math.max(0, (x - t) / dur)), true] as const;

  function tone(type: OscillatorType, f0: number, f1: number, dur: number, vol: number, delay = 0, vibrato = 0) {
    if (!ctx || !master) return;
    vol *= boost;
    const t = (onto ? onto.at : ctx.currentTime) + delay;
    const rank = rankHere();
    if (!admit(t, rank, !!onto, vibrato ? 2 : 1)) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    f0 *= spread.tone;
    f1 *= spread.tone;
    osc.frequency.setValueAtTime(f0, t);
    osc.frequency.exponentialRampToValueAtTime(Math.max(f1, 1), t + dur);
    let lfo: OscillatorNode | undefined;
    if (vibrato) {
      lfo = ctx.createOscillator();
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
    osc.connect(gain).connect(onto ? onto.out : aim?.p ?? fxIn ?? master);
    osc.start(t);
    // A note of the bus stops where its sound ends (its gain is at -80 dB there), not 20 ms after: else every bar line had the last
    // bar's sources alive under the next bar's, and the cap counted them (order 80). An effect as before.
    const end = onto ? t + dur : t + dur + 0.02;
    osc.stop(end);
    // Where its gain is (order 93, for the cap): up from nothing over 8 ms, then down to nothing by its end, both exponential.
    const env = (x: number) => (x < t + 0.008 ? ([0.0001 * (vol / 0.0001) ** Math.max(0, (x - t) / 0.008), true] as const) : decay(t + 0.008, dur - 0.008, vol)(x));
    keep({ s: osc, also: lfo, g: gain.gain, env, from: t, to: end, till: end, rank, vol, bus: !!onto, n: vibrato ? 2 : 1 }, t + dur);
    if (!onto && vol > loudest.vol) loudest = { vol, hz: Math.sqrt(f0 * f1) };
  }

  function hiss(f0: number, f1: number, dur: number, vol: number, delay = 0) {
    if (!ctx || !master || !noise) return;
    vol *= boost;
    const t = (onto ? onto.at : ctx.currentTime) + delay;
    const rank = rankHere();
    if (!admit(t, rank, !!onto, 1)) return;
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
    src.connect(filter).connect(gain).connect(onto ? onto.out : aim?.p ?? fxIn ?? master);
    // A sound that varies takes its noise from a random place in the half second (where it fits); a long one from the long noise's
    // place that moves with the time, as the bus's swells do.
    if (spread.jitter && dur < 0.5) src.start(t, Math.random() * (0.5 - dur));
    else if (far && long) src.start(t, (t * 0.618) % LONG);
    else src.start(t);
    src.stop(t + dur);
    keep({ s: src, g: gain.gain, env: decay(t, dur, vol), from: t, to: t + dur, till: t + dur, rank, vol, bus: !!onto, n: 1 });
    if (!onto && vol > loudest.vol) loudest = { vol, hz: Math.sqrt(f0 * f1) };
  }

  /** A held tone on the bus (order 79, "h"): up over `rise`, held for its seconds, down over `fall`; through a lowpass where one is given. */
  function held(c: AudioContext, o: NonNullable<typeof onto>, type: OscillatorType, f: number, dur: number, vol: number, delay: number, rise: number, fall: number, cut: number) {
    const t = o.at + delay;
    const top = t + Math.max(rise, dur);
    if (!admit(t, o.rank, true, 1)) return;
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
    const env = (x: number) => [x < t + rise ? (vol * Math.max(0, x - t)) / rise : x < top ? vol : vol * Math.max(0, 1 - (x - top) / fall), false] as const;
    keep({ s: osc, g: gain.gain, env, from: t, to: top + fall, till: top + fall, rank: o.rank, vol, bus: true, n: 1 });
  }

  /** A swell of noise on the bus (order 79, "s"): the long noise, its lowpass from `f0` to `f1` as it rises over `rise`, back as it sinks. */
  function swell(c: AudioContext, o: NonNullable<typeof onto>, f0: number, f1: number, dur: number, vol: number, delay: number, rise: number) {
    const t = o.at + delay;
    const up = Math.min(rise, dur / 2);
    if (!admit(t, o.rank, true, 1)) return;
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
    const env = (x: number) => [x < t + up ? (vol * Math.max(0, x - t)) / up : vol * Math.max(0, (t + dur - x) / (dur - up)), false] as const;
    keep({ s: src, g: gain.gain, env, from: t, to: t + dur, till: t + dur, rank: o.rank, vol, bus: true, n: 1 });
  }

  /** The bus, made with its first layer (order 79): its gain into the master, down while paused or muted; its long noise; its duck. */
  function busOf(c: AudioContext, m: GainNode) {
    if (bus) return bus;
    bus = c.createGain();
    hush = fader(c, bus.gain, up());
    let out: AudioNode = bus;
    if (opts.carve) {
      carver = c.createBiquadFilter();
      carver.type = "peaking";
      carver.frequency.value = 1000;
      carver.Q.value = opts.carve.q;
      carver.gain.value = 0;
      out = out.connect(carver);
    }
    if (opts.duck) {
      duckGain = c.createGain();
      out = out.connect(duckGain);
    }
    out.connect(m);
    const len = Math.floor(c.sampleRate * LONG);
    long = c.createBuffer(1, len, c.sampleRate);
    const data = long.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    return bus;
  }

  /** Layers that have ended (order 93): each one's gain and when it fell silent, let go of (disconnected) once the clock is past it. */
  const ended: [GainNode, number][] = [];

  /** A new layer on the bus at `level` (order 79); its notes of `rank` (order 93) when the cap is full. */
  function layer(level: number, rank: Rank = RANK.music): Layer | null {
    if (!ctx || !master) return null;
    const c = ctx;
    const b = busOf(c, master);
    // What ended and is silent now is let go of: its gain, and with it its panners and anything else still fed into it.
    for (let i = ended.length - 1; i >= 0; i--)
      if (ended[i][1] <= c.currentTime) {
        ended[i][0].disconnect();
        ended.splice(i, 1);
      }
    const g = c.createGain();
    g.connect(b);
    const f = fader(c, g.gain, level);
    const kept: Live[] = [];
    /** Its panners (order 93, `panners`): they were one a panned note, never let go. */
    const pans = typeof c.createStereoPanner === "function" ? panners(c, g) : null;
    /** Forgets what has stopped. */
    const tidy = () => {
      for (let i = kept.length - 1; i >= 0; i--) if (kept[i].till <= c.currentTime) kept.splice(i, 1);
    };
    return {
      play(parts, at, pan) {
        if (muted) return;
        tidy();
        let out: AudioNode = g;
        let slot: { p: StereoPannerNode; free: number } | undefined;
        if (pan !== undefined && pans) {
          slot = pans(pan);
          out = slot.p;
        }
        const o = { out, at: Math.max(at, c.currentTime), kept, rank: rank as number, end: 0 };
        onto = o;
        try {
          // The cap (orders 80 and 93): a note's first part (its body) at the layer's rank, its later parts (a doubling, a partial for a
          // phone) the music's ornaments, so they give way first.
          parts.forEach((v, i) => {
            o.rank = i && rank === RANK.music ? RANK.ornament : rank;
            if (v[0] === "t") tone(v[1], v[2], v[3], v[4], v[5], v[6]);
            else if (v[0] === "n") hiss(v[1], v[2], v[3], v[4], v[5]);
            else if (v[0] === "h") held(c, o, v[1], v[2], v[3], v[4], v[5], v[6], v[7], v[8]);
            else swell(c, o, v[1], v[2], v[3], v[4], v[5], v[6]);
          });
        } finally {
          onto = null;
        }
        if (slot) slot.free = Math.max(slot.free, o.end);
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
        // Never taken by the cap (order 93), but counted: it sounds until its layer ends.
        onto = { out: g, at: t, kept, rank: -1, end: 0 };
        try {
          keep({ s: src, from: t, to: Infinity, till: Infinity, rank: -1, vol, bus: true, n: 1 });
        } finally {
          onto = null;
        }
      },
      fade(to, secs = FADE) {
        if (to !== f.to) f.move(to, secs);
      },
      end(secs = FADE) {
        const at = f.move(0, secs);
        for (const v of kept)
          if (v.till > at) {
            v.s.stop(at);
            v.also?.stop(at);
            v.till = at;
            // A floor (order 93): into the books' heap now that it has an end.
            if (steady.delete(v)) enter(Object.assign(v, { to: at }));
          }
        kept.length = 0;
        ended.push([g, at]);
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

  /** Where the carve's gain is at `t`, decibels (0 before its first corner and after its last). */
  function cutAt(t: number) {
    for (let i = 1; i < cut.length; i++) {
      const [t0, v0] = cut[i - 1];
      const [t1, v1] = cut[i];
      if (t < t0) return i === 1 ? 0 : v0;
      if (t <= t1) return t1 > t0 ? v0 + ((v1 - v0) * (t - t0)) / (t1 - t0) : v1;
    }
    return 0;
  }

  /**
   * The carve (order 93): the bus cut `carve.db` round `hz` until `until`, then back over its release. Its pitch goes to the new sound's
   * at once where the carve is out (as good as: within a tenth of a decibel), and glides there over the duck's attack where it is in.
   * Never less deep than it is; only straight lines from now on, as the duck's.
   */
  function carveAt(until: number, hz: number, k = 1) {
    if (!ctx || !carver || !opts.carve || !self.bus?.ducks || hz <= 0) return;
    const { db, release } = opts.carve;
    const now = ctx.currentTime;
    const v = cutAt(now);
    const f = carver.frequency;
    const to = Math.min(Math.max(hz, CARVE_FLOOR), ctx.sampleRate / 2.5);
    f.cancelScheduledValues(now);
    if (v > -0.1) f.setValueAtTime(to, now);
    else {
      f.setValueAtTime(cutHz, now);
      f.exponentialRampToValueAtTime(to, now + DUCK.attack);
    }
    cutHz = to;
    const g = carver.gain;
    const low = Math.min(db * k, v);
    const down = now + DUCK.attack;
    const from = Math.max(until, down);
    g.cancelScheduledValues(now);
    g.setValueAtTime(v, now);
    g.linearRampToValueAtTime(low, down);
    g.setValueAtTime(low, from);
    g.linearRampToValueAtTime(0, from + release);
    cut = [
      [now, v],
      [down, low],
      [from, low],
      [from + release, 0]
    ];
  }

  /** Under a sound that ducks the bus: the duck `db` deep (0: none) and the carve round its loudest part's pitch. */
  function under(db: number) {
    // The effects' volume (order 116): the music goes under a quieter effect less, as deep in decibels as the effect's gain is of full.
    if (db < 0) duck(loudTo, db * fxVol);
    carveAt(loudTo, loudest.hz, fxVol);
  }

  /** A click for a phone's speaker (order 78, `bright`): a short, quiet tick of noise to 3 kHz over a low sound's start. */
  function click(vol: number, delay = 0) {
    if (opts.bright) hiss(3200, 1400, 0.018, vol, delay);
  }

  /**
   * An effect to a side (order 119, `pan`): its panner taken from the pool and a beyond-the-edge sound's step down, before its sources
   * are made; `aimed(false)` after, the panner kept until the sound has ended.
   */
  function aimed(on: boolean, at?: Where) {
    if (!on) {
      if (aim) aim.free = Math.max(aim.free, loudTo + 0.05);
      aim = null;
      return;
    }
    if (!at || !opts.pan || !ctx) return;
    if (at.db < 0) boost *= 10 ** (at.db / 20);
    if (at.pan && typeof ctx.createStereoPanner === "function" && fxIn) (aim = (fxPans ??= panners(ctx, fxIn))(at.pan)), (boost *= PANNED);
  }

  function play(name: SfxName, n = 0, at?: Where) {
    if (muted || !ctx || !fxVol) return;
    varied(VARIES.has(name));
    loudTo = 0;
    loudest = { vol: 0, hz: 0 };
    rankNow = WORLD.has(name) ? RANK.world : RANK.his;
    const own = opts.named?.[name];
    boost = own?.db ? 10 ** (own.db / 20) : 1;
    aimed(true, at);
    try {
      named(name, n);
      for (const v of own?.body ?? []) v[0] === "t" ? tone(v[1], v[2], v[3], v[4], v[5], v[6]) : hiss(v[1], v[2], v[3], v[4], v[5]);
    } finally {
      boost = 1;
      aimed(false);
    }
    spread = still;
    const depth = opts.depth?.get(name);
    if (depth !== undefined || DUCKS.has(name) || LIGHT.has(name)) under(depth ?? (LIGHT.has(name) ? DUCK.light : DUCK.db));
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
      if (opts.coin?.octave) tone("sine", 2 * note(s), 2 * note(s), 0.05, opts.coin.octave);
      return tone("triangle", note(s), note(s), 0.07, opts.coin?.vol ?? 0.18);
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
    voice(parts, vary = false, at) {
      if (muted || !ctx || !fxVol) return;
      varied(vary);
      loudTo = 0;
      loudest = { vol: 0, hz: 0 };
      rankNow = opts.rank?.get(parts) ?? RANK.his;
      aimed(true, at);
      try {
        for (const v of parts) v[0] === "t" ? tone(v[1], v[2], v[3], v[4], v[5], v[6]) : hiss(v[1], v[2], v[3], v[4], v[5]);
      } finally {
        boost = 1;
        aimed(false);
      }
      spread = still;
      const depth = opts.depth?.get(parts);
      if (depth !== undefined || opts.duck?.has(parts)) under(depth ?? DUCK.db);
    },
    get muted() {
      return muted;
    },
    toggleMute() {
      muted = !muted;
      saveMuted(muted);
      if (!muted) playback(opts.mixes);
      // The bus comes down with the switch, and up again with it (order 79): what was scheduled on it is not heard.
      hush?.move(up(), FADE);
      return muted;
    },
    hold(on) {
      holding = on;
      if (!ctx) return;
      const c = ctx;
      clearTimeout(holdTimer);
      // With a bus (order 79) it comes down over `FADE` first, and the context is held after it; it comes up again as the context goes on.
      hush?.move(up(), FADE);
      if (on && c.state === "running") {
        if (hush) holdTimer = setTimeout(() => holding && c.state === "running" && void c.suspend(), FADE * 1000);
        else void c.suspend();
      } else if (!on && asleep(c)) void c.resume();
    },
    ...(opts.volumes
      ? {
          volume(part: "music" | "effects", gain: number) {
            const v = Math.max(0, Math.min(1, gain));
            if (part === "music") (musicVol = v), hush?.move(up(), VOLUME_RAMP);
            else (fxVol = v), fxFade?.move(v, VOLUME_RAMP);
            // The music on or off again changes what an iPhone is told; before the first press nothing is (it is told then).
            if (opts.mixes && ctx && !muted) playback(opts.mixes);
          }
        }
      : {}),
    ...(opts.music
      ? {
          bus: {
            get now() {
              return ctx ? ctx.currentTime : null;
            },
            ducks: true,
            layer,
            cap
          }
        }
      : {})
  };
  return self;
}

/**
 * On an iPhone (Safari 16.4 and later) Web Audio is "ambient" unless the page says otherwise, and the ring/silent switch mutes it: as
 * "playback" it sounds whatever the switch, as a video does. Set where sound is on, before the first sound; a browser without it
 * keeps its own rule (order 78; the fallback, a hint on the first card, was not needed where this is there). A page that `mixes` is
 * "ambient" while it does (order 149).
 */
function playback(mixes?: () => boolean) {
  try {
    const s = (navigator as unknown as { audioSession?: { type: string } }).audioSession;
    const type = mixes?.() ? "ambient" : "playback";
    if (s && s.type !== type) s.type = type;
  } catch {
    // An older browser, or one that refuses: its own rule stands.
  }
}
