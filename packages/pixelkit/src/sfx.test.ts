import { afterEach, describe, expect, test } from "bun:test";
import { CARVE_FLOOR, DUCK, FADE, LEVEL, LIMIT, PANNED, RANK, STEAL, UNLOCK_EVENTS, VOICES_CAP, makeupOf, sides, type SfxName, type Voice } from "./sfx";

// Order 78 (ADR 0061): the synth starts on every event a browser counts as a person's and resumes a suspended context in each; where
// sound is on it tells an iPhone it is playback; every page's master goes through the limiter, its gain given back what the limiter
// adds, so a sound below the threshold is heard at the page's level; and a page that asks for it hears its repeated sounds vary.
// The page, the context and the navigator are stand-ins, lent only while a test runs and taken back after (lessons, order 71).

type Listener = () => void;

class Param {
  value: number;
  events: [string, number, number][] = [];
  constructor(v: number) {
    this.value = v;
  }
  setValueAtTime(v: number, t: number) {
    this.events.push(["set", v, t]);
  }
  exponentialRampToValueAtTime(v: number, t: number) {
    this.events.push(["exp", v, t]);
  }
  linearRampToValueAtTime(v: number, t: number) {
    this.events.push(["lin", v, t]);
  }
  /** As the specification: every event at or after `t` is gone (order 80, the duck). */
  cancelScheduledValues(t: number) {
    this.events = this.events.filter(([, , at]) => at < t);
  }
}
/** A gain's value at `t` from its events: held after a set, along a line toward a ramp's end. */
function valueAt(p: Param, t: number) {
  let v = p.value;
  let at = -Infinity;
  for (const [kind, to, when] of p.events) {
    if (when > t) return kind === "lin" && at > -Infinity ? v + ((to - v) * (t - at)) / (when - at) : v;
    v = to;
    at = when;
  }
  return v;
}
class FakeNode {
  to: FakeNode[] = [];
  started: [number, number?][] = [];
  stopped: number[] = [];
  /** When it was let go of (order 93), on the context's clock. */
  cut: number | null = null;
  connect(n: FakeNode) {
    this.to.push(n);
    return n;
  }
  disconnect() {
    this.cut = 0;
  }
}
class FakeCtx {
  static made: FakeCtx[] = [];
  state: "suspended" | "running" = "suspended";
  resumes = 0;
  suspends = 0;
  currentTime = 0;
  sampleRate = 48000;
  destination = new FakeNode();
  gains: (FakeNode & { gain: Param })[] = [];
  limiters: (FakeNode & Record<"threshold" | "knee" | "ratio" | "attack" | "release", Param>)[] = [];
  filters: (FakeNode & { type: string; frequency: Param; Q: Param; gain: Param })[] = [];
  sources: FakeNode[] = [];
  constructor() {
    FakeCtx.made.push(this);
  }
  resume() {
    this.resumes++;
    this.state = "running";
    return Promise.resolve();
  }
  suspend() {
    this.suspends++;
    this.state = "suspended";
    return Promise.resolve();
  }
  createGain() {
    const g = Object.assign(new FakeNode(), { gain: new Param(1) });
    this.gains.push(g);
    return g;
  }
  createDynamicsCompressor() {
    const c = Object.assign(new FakeNode(), { threshold: new Param(-24), knee: new Param(30), ratio: new Param(12), attack: new Param(0.003), release: new Param(0.25) });
    this.limiters.push(c);
    return c;
  }
  oscillators: FakeNode[] = [];
  createOscillator() {
    const o: FakeNode = Object.assign(new FakeNode(), { type: "sine", frequency: new Param(440), start: (t: number) => void o.started.push([t]), stop: (t: number) => void o.stopped.push(t) });
    this.oscillators.push(o);
    return o;
  }
  panners: (FakeNode & { pan: Param })[] = [];
  createStereoPanner() {
    const p = Object.assign(new FakeNode(), { pan: new Param(0) });
    this.panners.push(p);
    return p;
  }
  createBiquadFilter() {
    const f = Object.assign(new FakeNode(), { type: "lowpass", frequency: new Param(350), Q: new Param(1), gain: new Param(0) });
    this.filters.push(f);
    return f;
  }
  wakes = 0;
  createBufferSource() {
    const s = new FakeNode();
    const ctx = this;
    // A sample of silence straight to the speaker is the wake, not a sound: counted apart.
    s.connect = (n: FakeNode) => {
      s.to.push(n);
      if (n === ctx.destination) (ctx.wakes++, ctx.sources.splice(ctx.sources.indexOf(s), 1));
      return n;
    };
    this.sources.push(s);
    return Object.assign(s, {
      buffer: null,
      loop: false,
      start(t: number, offset?: number) {
        s.started.push(offset === undefined ? [t] : [t, offset]);
      },
      stop: (t: number) => void s.stopped.push(t)
    });
  }
  createBuffer(_c: number, len: number) {
    const data = new Float32Array(len);
    return { getChannelData: () => data };
  }
}

const g = globalThis as Record<string, unknown>;
const lent: Record<string, unknown> = {};
let listeners: Map<string, Listener[]>;
let session: { type: string } | undefined;

/** Lends the synth a page: a window with this AudioContext, a navigator with (or without) an audio session, a localStorage. */
function lend(opts: { session?: boolean; stored?: string } = {}) {
  // What the page had, kept once a test (a second lending in one test keeps the first's).
  if (!Object.keys(lent).length) for (const k of ["window", "navigator", "localStorage"]) lent[k] = g[k];
  listeners = new Map();
  FakeCtx.made = [];
  session = opts.session ? { type: "auto" } : undefined;
  const store = new Map<string, string>(opts.stored ? [["larshansen.muted", opts.stored]] : []);
  g.window = { AudioContext: FakeCtx, addEventListener: (ev: string, f: Listener) => listeners.set(ev, [...(listeners.get(ev) ?? []), f]) };
  g.navigator = session ? { audioSession: session } : {};
  g.localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
}
afterEach(() => {
  for (const k of Object.keys(lent)) {
    if (lent[k] === undefined) delete g[k];
    else g[k] = lent[k];
    delete lent[k];
  }
});
const fire = (ev: string) => listeners.get(ev)?.forEach((f) => f());

describe("the audio starts on a person's first event (order 78, G70)", () => {
  test("it listens to the press and every event a browser counts as activation, and each resumes a suspended context", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    createSfx();
    expect([...listeners.keys()].sort()).toEqual([...UNLOCK_EVENTS].sort());
    expect([...UNLOCK_EVENTS].sort()).toEqual(["click", "keydown", "pointerdown", "pointerup", "touchend"]);
    // The first event makes the context; a stand-in context starts suspended (as one made in a touch's pointerdown does): resumed.
    fire("pointerdown");
    expect(FakeCtx.made.length).toBe(1);
    const ctx = FakeCtx.made[0];
    expect(ctx.resumes).toBe(1);
    // With a sample of silence started in the event, as older iPhones need.
    expect(ctx.wakes).toBe(1);
    // Each later event resumes it if the browser suspended it again (a phone's call, a lock), however it comes.
    for (const ev of UNLOCK_EVENTS) {
      ctx.state = "suspended";
      const was = ctx.resumes;
      fire(ev);
      expect({ ev, resumed: ctx.resumes - was }).toEqual({ ev, resumed: 1 });
    }
    // An iPhone's own "interrupted" (after a call, or another app's sound) is woken the same way.
    (ctx as { state: string }).state = "interrupted";
    const before = ctx.resumes;
    fire("touchend");
    expect(ctx.resumes).toBe(before + 1);
    // A running context is left alone, and no second context is made.
    const was = ctx.resumes;
    fire("touchend");
    expect(ctx.resumes).toBe(was);
    expect(FakeCtx.made.length).toBe(1);
  });

  test("an iPhone is told it is playback where sound is on, before the first sound; not while the front page waits for its visitor", async () => {
    lend({ session: true });
    const { createSfx } = await import("./sfx");
    createSfx();
    fire("pointerup");
    expect(session!.type).toBe("playback");
    // The front page: silent until chosen, the session left as the browser had it; the visitor's choice sets it.
    lend({ session: true });
    const front = createSfx({ mutedUntilChosen: true });
    fire("pointerup");
    expect(session!.type).toBe("auto");
    expect(front.toggleMute()).toBe(false);
    expect(session!.type).toBe("playback");
    // Without an audio session (most browsers) nothing is asked of it and the synth works as before.
    lend();
    createSfx();
    fire("click");
    expect(FakeCtx.made.length).toBe(1);
  });

  test("a page that mixes (order 149, #204) is ambient while it plays no music of its own: as it opens, and each time the choice changes", async () => {
    let off = true;
    const { createSfx } = await import("./sfx");
    const page = () => {
      lend({ session: true });
      return createSfx({ music: true, volumes: { music: 1, effects: 1 }, mixes: () => off });
    };
    // Opened with "effects only" kept: nothing is asked for before a press, then ambient.
    let sfx = page();
    expect(session!.type).toBe("auto");
    fire("pointerup");
    expect(session!.type).toBe("ambient");
    // The music on, by the card or its slider (both move the music's volume), and off again.
    off = false;
    sfx.volume!("music", 1);
    expect(session!.type).toBe("playback");
    off = true;
    sfx.volume!("music", 0);
    expect(session!.type).toBe("ambient");
    // The effects' slider says nothing new; nor does the sound turned off (it is left as it was), and on again it is what the choice is then.
    sfx.volume!("effects", 0.5);
    expect(session!.type).toBe("ambient");
    sfx.toggleMute();
    off = false;
    sfx.volume!("music", 1);
    expect(session!.type).toBe("ambient");
    sfx.toggleMute();
    expect(session!.type).toBe("playback");
    // Opened with the music on: playback from the first press. A change before it waits for the press.
    sfx = page();
    sfx.volume!("music", 1);
    expect(session!.type).toBe("auto");
    fire("pointerup");
    expect(session!.type).toBe("playback");
  });

  test("a paused game holds the sound still: suspended, and no press resumes it until the hold is let go", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const sfx = createSfx();
    fire("keydown");
    const ctx = FakeCtx.made[0];
    sfx.hold!(true);
    expect(ctx.state).toBe("suspended");
    fire("pointerup");
    expect(ctx.state).toBe("suspended");
    sfx.hold!(false);
    expect(ctx.state).toBe("running");
  });
});

describe("the limiter, and the level as heard (order 78, G71, G103)", () => {
  test("every page's master goes through a limiter to the speaker, given back the gain the limiter adds", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    createSfx();
    fire("keydown");
    const ctx = FakeCtx.made[0];
    const [master] = ctx.gains;
    const [lim] = ctx.limiters;
    expect(LIMIT).not.toBeNull();
    expect(master.to).toEqual([lim]);
    expect(lim.to).toEqual([ctx.destination]);
    expect({ threshold: lim.threshold.value, knee: lim.knee.value, ratio: lim.ratio.value }).toEqual({ threshold: LIMIT!.threshold, knee: 0, ratio: LIMIT!.ratio });
    // As heard it starts near -3 dBFS: its threshold plus the gain a browser's compressor adds after it.
    const heard = LIMIT!.threshold + 20 * Math.log10(makeupOf(LIMIT));
    expect(heard).toBeGreaterThanOrEqual(-3.5);
    expect(heard).toBeLessThanOrEqual(-2);
    expect(LIMIT!.attack).toBeLessThanOrEqual(0.003);
    // The front page's and the maze's level: 0.14 as heard, as before (the master 0.14 over the limiter's own gain).
    expect(master.gain.value * makeupOf(LIMIT)).toBeCloseTo(LEVEL, 9);
    expect(LEVEL).toBe(0.14);
    // Every browser's compressor adds (1 / its curve at full scale) ^ 0.6: with no knee, -0.6 x threshold x (1 - 1/ratio) dB.
    expect(20 * Math.log10(makeupOf({ threshold: -4, ratio: 20 }))).toBeCloseTo(2.28, 6);
    // A page's own level (the viking page's) is heard at that level.
    lend();
    createSfx({ level: 1.1 });
    fire("keydown");
    expect(FakeCtx.made[0].gains[0].gain.value * makeupOf(LIMIT)).toBeCloseTo(1.1, 9);
  });
});

describe("sounds that vary (order 78, G48)", () => {
  const filterOf = (ctx: FakeCtx, i: number) => (ctx.filters[i].frequency.events[0] ?? [])[1];
  test("asked to, a repeated sound is a little different each time; else exactly as before; the front page is never asked", async () => {
    lend();
    const { createSfx, VARY } = await import("./sfx");
    const plain = createSfx();
    fire("keydown");
    plain.play("step");
    plain.play("step");
    const p = FakeCtx.made[0];
    expect(filterOf(p, 0)).toBe(700);
    expect(filterOf(p, 1)).toBe(700);
    expect(p.sources.map((s) => s.started[0].length)).toEqual([1, 1]);
    lend();
    const varied = createSfx({ vary: true });
    fire("keydown");
    for (let i = 0; i < 40; i++) varied.play("step");
    const v = FakeCtx.made[0];
    const fs = v.filters.map((_, i) => filterOf(v, i));
    expect(new Set(fs).size).toBeGreaterThan(30);
    for (const f of fs) expect(Math.abs(f / 700 - 1)).toBeLessThanOrEqual(VARY.noise + 1e-9);
    // Its noise from a random place in the half second, so the burst itself is not the same either.
    const offsets = v.sources.map((s) => s.started[0][1]!);
    expect(new Set(offsets).size).toBeGreaterThan(30);
    for (const o of offsets) expect(o + 0.04).toBeLessThanOrEqual(0.5);
    // A fanfare does not vary; a page's voice varies only when it is marked.
    v.filters.length = 0;
    varied.voice([["n", 1000, 500, 0.1, 0.1]]);
    varied.voice([["n", 1000, 500, 0.1, 0.1]], true);
    expect(filterOf(v, 0)).toBe(1000);
    expect(filterOf(v, 1)).not.toBe(1000);
  });

  test("the low sounds' click for a phone's speaker is the viking page's: the front page's door is the door it was", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const front = createSfx();
    fire("keydown");
    front.play("door");
    expect(FakeCtx.made[0].sources.length).toBe(1);
    lend();
    const bright = createSfx({ bright: true });
    fire("keydown");
    bright.play("door");
    const c = FakeCtx.made[0];
    expect(c.sources.length).toBe(2);
    // The click: a tick of noise from 3.2 kHz, under 20 ms.
    expect(filterOf(c, 0)).toBe(3200);
  });
});

describe("the music bus (order 79, ADR 0062)", () => {
  /** The viking page's synth with a bus, unlocked; its context running at `at` seconds. */
  async function withBus(stored?: string, at = 10) {
    lend({ stored });
    const { createSfx } = await import("./sfx");
    const sfx = createSfx({ music: true });
    expect(sfx.bus!.now).toBeNull();
    expect(sfx.bus!.layer(1)).toBeNull();
    fire("keydown");
    const ctx = FakeCtx.made[0];
    ctx.currentTime = at;
    return { sfx, ctx, bus: sfx.bus! };
  }
  /** Every change of a gain after its first: a ramp, or a set to where it already is (a ramp's anchor), never a jump. */
  function noJump(p: Param) {
    let v = p.value;
    for (const [kind, to] of p.events) {
      if (kind === "set") expect(to).toBe(v);
      else expect(kind).toBe("lin");
      v = to;
    }
  }

  test("only a page that asks has one: the front page and the maze do not", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    expect(createSfx().bus).toBeUndefined();
    expect(createSfx({ mutedUntilChosen: true }).bus).toBeUndefined();
    const { bus, ctx } = await withBus();
    expect(bus.now).toBe(10);
    expect(bus.layer(0)).not.toBeNull();
    // Its gain into the master: the bus, then the layer, a gain each, made with the first layer.
    expect(ctx.gains.length).toBe(3);
  });

  test("a layer comes up, goes under, and ends by ramps of FADE, never a cut; a move in a move starts from where it is (order 116, #222)", async () => {
    const { bus, ctx } = await withBus();
    const l = bus.layer(0)!;
    const g = ctx.gains[2].gain;
    expect(g.value).toBe(0);
    l.fade(1);
    expect(g.events).toEqual([["set", 0, 10], ["lin", 1, 10 + FADE]]);
    expect(l.level).toBe(1);
    // Asked again for where it is going: nothing more.
    l.fade(1);
    expect(g.events.length).toBe(2);
    // Under a card, asked while it still comes up (a card straight after a level starts): at once, from where it is on its way up, and
    // there a fade's length after (before order 116 it waited for the first to end: 0.2 s late here, there at 10.6 s).
    ctx.currentTime = 10.1;
    const was = valueAt(g, 10.1);
    expect(was).toBeCloseTo(1 / 3, 9);
    l.fade(0.25);
    expect(g.events.length).toBe(3);
    expect(g.events[1][0]).toBe("set");
    expect(g.events[1][1]).toBeCloseTo(was, 9);
    expect(g.events[1][2]).toBe(10.1);
    expect(g.events[2][0]).toBe("lin");
    expect(g.events[2][1]).toBe(0.25);
    expect(g.events[2][2]).toBeCloseTo(10.1 + FADE, 9);
    // Turned again halfway down: from where it is then.
    ctx.currentTime = 10.25;
    const half = valueAt(g, 10.25);
    l.fade(1);
    expect(g.events.slice(-2).map(([k, v]) => [k, +v.toFixed(9)])).toEqual([["set", +half.toFixed(9)], ["lin", 1]]);
    ctx.currentTime = 12;
    l.end();
    expect(g.events.slice(-2)).toEqual([["set", 1, 12], ["lin", 0, 12 + FADE]]);
  });

  test("its notes start on the audio clock and its end stops what still sounds where the fade ends; a floor runs until then", async () => {
    const { bus, ctx } = await withBus();
    const l = bus.layer(1)!;
    l.play([["h", "triangle", 587.3, 1, 0.05, 0, 0.03, 0.15, 0], ["t", "triangle", 293.7, 293.7, 0.6, 0.04], ["s", 300, 900, 4, 0.03, 0.5, 1.5]], 10.5);
    l.floor("lowpass", 400, -3, 0.02);
    expect(ctx.oscillators.length).toBe(2);
    // The held note rises from nothing at its time, holds, and falls to nothing.
    const held = ctx.gains[3].gain.events;
    expect(held).toEqual([["set", 0, 10.5], ["lin", 0.05, 10.53], ["set", 0.05, 11.5], ["lin", 0, 11.65]]);
    // The swell and the floor loop the long noise (the wake's sample of silence is not a source of the bus).
    const noise = ctx.sources.filter((s) => (s as unknown as { loop: boolean }).loop);
    expect(noise.length).toBe(2);
    expect(noise[0].started[0][0]).toBe(11);
    ctx.currentTime = 10.6;
    l.end();
    // Everything that would still sound where the fade ends is stopped there: the swell (to 15 s), the floor (no end), the held note
    // (to 11.65 s) and the plucked one (to 11.1 s: a bus note stops where its sound ends, order 80).
    const at = 10.6 + FADE;
    expect(noise[0].stopped.at(-1)).toBeCloseTo(at, 9);
    expect(noise[1].stopped).toEqual([at]);
    expect(ctx.oscillators[0].stopped.at(-1)).toBeCloseTo(at, 9);
    expect(ctx.oscillators[1].stopped).toEqual([11.1, at]);
    // A layer that has ended is not ended twice over what has stopped.
    l.end();
    expect(noise[1].stopped).toEqual([at]);
  });

  test("muted, nothing is scheduled on it, and the switch brings the bus down and up by FADE", async () => {
    const { sfx, bus, ctx } = await withBus("1");
    expect(sfx.muted).toBe(true);
    const l = bus.layer(1)!;
    l.play([["h", "triangle", 587.3, 1, 0.05, 0, 0.03, 0.15, 0]], 10.5);
    l.floor("lowpass", 400, -3, 0.02);
    expect(ctx.oscillators.length).toBe(0);
    expect(ctx.sources.length).toBe(0);
    // The bus was made down, and comes up with the switch.
    const g = ctx.gains[1].gain;
    expect(g.value).toBe(0);
    expect(sfx.toggleMute()).toBe(false);
    expect(g.events).toEqual([["set", 0, 10], ["lin", 1, 10 + FADE]]);
    ctx.currentTime = 11;
    expect(sfx.toggleMute()).toBe(true);
    expect(g.events.slice(2)).toEqual([["set", 1, 11], ["lin", 0, 11 + FADE]]);
    noJump(g);
  });

  test("a pause brings the bus down over FADE before the context is held; going on, it comes up as the context runs", async () => {
    const { sfx, bus, ctx } = await withBus();
    bus.layer(1);
    const g = ctx.gains[1].gain;
    sfx.hold!(true);
    expect(g.events).toEqual([["set", 1, 10], ["lin", 0, 10 + FADE]]);
    // Not held yet: the bus is on its way down.
    expect(ctx.state).toBe("running");
    await Bun.sleep(FADE * 1000 + 60);
    expect(ctx.state).toBe("suspended");
    // Its clock stood still where it was held.
    ctx.currentTime = 10.35;
    sfx.hold!(false);
    expect(ctx.state).toBe("running");
    expect(g.events.slice(2)).toEqual([["set", 0, 10.35], ["lin", 1, 10.35 + FADE]]);
    // Let go before the wait is over, it is never held.
    sfx.hold!(true);
    sfx.hold!(false);
    await Bun.sleep(FADE * 1000 + 60);
    expect(ctx.state).toBe("running");
    noJump(g);
  });
  test("the duck (order 80): a key sound takes the bus down a few dB in its attack, holds while it sounds, and is back at unity after its release", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const thud: readonly Voice[] = [["t", "sine", 90, 45, 0.2, 0.3]];
    const tap: readonly Voice[] = [["t", "sine", 900, 450, 0.05, 0.3]];
    const sfx = createSfx({ music: true, duck: new Set([thud]) });
    fire("keydown");
    const ctx = FakeCtx.made[0];
    ctx.currentTime = 10;
    sfx.bus!.layer(1);
    // The master, the bus, the duck, the layer: the duck a gain between the bus and the master.
    expect(ctx.gains.length).toBe(4);
    const d = ctx.gains[2].gain;
    const deep = 10 ** (DUCK.db / 20);
    const curve = (from: number, to: number) => Array.from({ length: Math.round((to - from) * 1000) + 1 }, (_, i) => valueAt(d, from + i / 1000));
    sfx.play("hurt");
    const one = curve(10, 12);
    expect(Math.min(...one)).toBeCloseTo(deep, 6);
    expect(valueAt(d, 10 + DUCK.attack)).toBeCloseTo(deep, 6);
    expect(Math.max(...one)).toBeLessThanOrEqual(1);
    // Down, held, up: never up and down again in one dip; at unity once its release is over, exactly.
    const turn = one.indexOf(Math.min(...one));
    expect(one.slice(0, turn + 1).every((v, i, a) => i === 0 || v <= a[i - 1] + 1e-12)).toBe(true);
    expect(one.slice(turn).every((v, i, a) => i === 0 || v >= a[i - 1] - 1e-12)).toBe(true);
    expect(one.at(-1)).toBe(1);
    // A coin (and the kit's stomp, a drum's throw) dips it less; a lighter sound in a deeper dip never lifts it.
    ctx.currentTime = 20;
    sfx.play("coin");
    expect(Math.min(...curve(20, 21))).toBeCloseTo(10 ** (DUCK.light / 20), 6);
    ctx.currentTime = 30;
    sfx.play("hurt");
    ctx.currentTime = 30.05;
    sfx.play("coin");
    expect(valueAt(d, 30.06)).toBeCloseTo(deep, 6);
    expect(valueAt(d, 40)).toBe(1);
    // The page's own voices: those it names duck the bus, the others do not.
    ctx.currentTime = 50;
    sfx.voice(tap);
    expect(valueAt(d, 50.05)).toBe(1);
    sfx.voice(thud);
    expect(valueAt(d, 50.05)).toBeCloseTo(deep, 6);
    expect(valueAt(d, 60)).toBe(1);
    // A scene may turn it off (the encore): then nothing moves it.
    sfx.bus!.ducks = false;
    ctx.currentTime = 70;
    const n = d.events.length;
    sfx.play("hurt");
    sfx.voice(thud);
    expect(d.events.length).toBe(n);
  });

  test("the duck is only where a page asks for it: a bus without it is the bus it was, and the front page and the maze have neither", async () => {
    const { sfx, ctx } = await withBus();
    sfx.bus!.layer(1);
    sfx.play("stomp");
    expect(ctx.gains.slice(0, 3).every((g) => g.gain.events.every(([kind]) => kind === "set" || kind === "lin"))).toBe(true);
    expect(ctx.gains[0].to[0]).toBe(ctx.limiters[0]);
    expect(ctx.gains[1].to[0]).toBe(ctx.gains[0]);
  });
  /** The oscillators that are heard at `t`: started at or before it and stopped after it (the last stop is the one that holds). */
  const heardAt = (ctx: FakeCtx, t: number) => ctx.oscillators.filter((o) => o.started[0][0] <= t && (o.stopped.at(-1) ?? Infinity) > t);
  /** An oscillator taken (order 93): its gain cancelled and ramped to nothing over STEAL, or stopped before it began. */
  const taken = (ctx: FakeCtx, o: FakeNode) => (o.stopped.at(-1) ?? Infinity) <= o.started[0][0] || ctx.gains.some((g) => o.to[0] === g && g.gain.events.at(-1)?.[0] === "lin" && g.gain.events.at(-1)?.[1] === 0);

  test("the cap (orders 80 and 93): past it a note takes one of a rank no higher, faded or never begun; the bus keeps room for the effects", async () => {
    const { sfx, bus, ctx } = await withBus();
    const layer = bus.layer(1)!;
    // Forty notes at once on the music's layer: eighteen are heard (the room kept for the effects); the others were taken before they
    // began, the newest kept.
    for (let i = 0; i < 40; i++) layer.play([["t", "sine", 440 + i, 440, 1, 0.1]], 11);
    expect(heardAt(ctx, 11).length).toBe(VOICES_CAP.all - VOICES_CAP.room);
    expect(heardAt(ctx, 11).every((o) => ctx.oscillators.indexOf(o) >= 40 - 18)).toBe(true);
    // An effect over the full bus is heard, and takes nothing while there is room under the cap.
    const n = ctx.oscillators.length + ctx.sources.length;
    ctx.currentTime = 11;
    sfx.play("hurt");
    expect(ctx.oscillators.length + ctx.sources.length).toBe(n + 2);
    expect(bus.cap!.taken[RANK.music]).toBe(22);
    expect(bus.cap!.taken[RANK.his]).toBe(0);
    // Where they end, room again: a bus note stops where its sound ends.
    ctx.currentTime = 11.6;
    const k = ctx.oscillators.length;
    layer.play([["t", "sine", 440, 440, 1, 0.1]], 12);
    expect(heardAt(ctx, 12).length).toBe(1);
    expect(ctx.oscillators.length).toBe(k + 1);
  });

  test("the ranks (order 93): the bed gives way first, then a note's ornaments, then the music; an effect takes from the lowest; a lower never takes a higher", async () => {
    const { sfx, bus, ctx } = await withBus();
    const music = bus.layer(1)!;
    const bed = bus.layer(1, RANK.bed)!;
    // Twelve notes of the bed, then six of the music with a doubling each: twenty-four on the bus, which holds eighteen. The music's
    // last six sources take six of the bed's.
    for (let i = 0; i < 12; i++) bed.play([["t", "sine", 200 + i, 200, 2, 0.1]], 10.1);
    for (let i = 0; i < 6; i++) music.play([["t", "triangle", 300 + i, 300, 2, 0.1], ["t", "sine", 600 + i, 600, 2, 0.05]], 10.2);
    expect(heardAt(ctx, 10.2).length).toBe(VOICES_CAP.all - VOICES_CAP.room);
    expect(ctx.oscillators.slice(0, 12).filter((o) => taken(ctx, o)).length).toBe(6);
    expect(bus.cap!.taken[RANK.bed]).toBe(6);
    // Six more music notes, a doubling each: the rest of the bed first, then the ornaments (the quietest: the older ones, decayed;
    // not those just begun), never the music's own notes.
    for (let i = 0; i < 6; i++) music.play([["t", "triangle", 400 + i, 400, 2, 0.1], ["t", "sine", 800 + i, 800, 2, 0.05]], 10.4);
    expect(bus.cap!.taken[RANK.bed]).toBe(12);
    expect(bus.cap!.taken[RANK.ornament]).toBe(6);
    expect(bus.cap!.taken[RANK.music]).toBe(0);
    expect(heardAt(ctx, 10.4).length).toBe(VOICES_CAP.all - VOICES_CAP.room);
    const old = ctx.oscillators.slice(12, 24).filter((_, i) => i % 2 === 1);
    expect(old.every((o) => taken(ctx, o))).toBe(true);
    // A taken source that was sounding fades over STEAL just before the note that took it, from where its gain was (on its own
    // exponential curve), and stops there.
    const g = ctx.gains.find((x) => old[0].to[0] === x)!;
    expect(old[0].stopped.at(-1)).toBeCloseTo(10.4, 9);
    expect(g.gain.events.at(-1)).toEqual(["lin", 0, 10.4]);
    expect(g.gain.events.at(-2)![0]).toBe("exp");
    expect(g.gain.events.at(-2)![2]).toBeCloseTo(10.4 - STEAL, 9);
    // A note of the bed now finds nothing of its own rank or lower: it is not played.
    bed.play([["t", "sine", 210, 210, 2, 0.1]], 10.5);
    expect(bus.cap!.refused[RANK.bed]).toBe(1);
    // Effects past the whole cap take from the music (its ornaments first) and are never refused.
    ctx.currentTime = 10.45;
    for (let i = 0; i < 8; i++) sfx.voice([["t", "square", 900 + i, 900, 1, 0.1]]);
    expect(bus.cap!.refused[RANK.his]).toBe(0);
    expect(bus.cap!.taken[RANK.ornament]).toBe(8);
    expect(heardAt(ctx, 10.46).length).toBeLessThanOrEqual(VOICES_CAP.all);
  });

  test("the mix's own (order 93): a depth per sound, the carve round a ducked sound's pitch, a low cut on the effects alone, the page's coin and limiter threshold; none unless asked", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const swan: readonly Voice[] = [["n", 5200, 2400, 0.3, 0.1]];
    const tap: readonly Voice[] = [["t", "sine", 900, 450, 0.05, 0.3]];
    const growl: readonly Voice[] = [["t", "sawtooth", 70, 130, 0.7, 0.12]];
    // Unasked (the front page, the maze, a bus without them): no filter on the master or the bus.
    const unasked = createSfx({ music: true, duck: new Set([swan]) });
    fire("keydown");
    const plain = FakeCtx.made[0];
    plain.currentTime = 1;
    expect(plain.filters.length).toBe(0);
    expect(plain.limiters[0].threshold.value).toBe(LIMIT!.threshold);
    // And the kit's coin: one triangle at 0.18.
    plain.currentTime = 2;
    const before = plain.oscillators.length;
    unasked.play("coin");
    expect(plain.oscillators.slice(before).map((o) => (o as unknown as { type: string }).type)).toEqual(["triangle"]);
    expect(Math.max(...plain.gains.at(-1)!.gain.events.map((e) => e[1]))).toBeCloseTo(0.18, 6);
    lend();
    const sfx = createSfx({ music: true, duck: new Set([swan]), depth: new Map<SfxName | readonly Voice[], number>([["coin", -1], [tap, -3], ["hurt", 0], [growl, -6]]), carve: { db: -9, q: 1.4, release: 0.2 }, fxCut: 90, coin: { vol: 0.22, octave: 0.14 }, limit: -7, level: 1.1 });
    fire("keydown");
    const ctx = FakeCtx.made[0];
    // The page's own limiter threshold, its makeup given back: under it, heard at the level asked.
    expect(ctx.limiters[0].threshold.value).toBe(-7);
    expect(ctx.gains[0].gain.value * makeupOf({ threshold: -7, ratio: LIMIT!.ratio })).toBeCloseTo(1.1, 9);
    // The effects' low cut: a Butterworth high-pass between the effects and the master; the master straight to the limiter.
    const [cut] = ctx.filters;
    expect([cut.type, cut.frequency.value, cut.Q.value]).toEqual(["highpass", 90, -3.01]);
    expect(cut.to).toEqual([ctx.gains[0]]);
    expect(ctx.gains[0].to).toEqual([ctx.limiters[0]]);
    ctx.currentTime = 5;
    sfx.play("hurt");
    expect(ctx.gains.at(-1)!.to).toEqual([cut]);
    ctx.currentTime = 10;
    sfx.bus!.layer(1);
    // The carve: a peaking filter between the bus and the duck, flat until a ducked sound.
    const carve = ctx.filters.find((f) => f.type === "peaking")!;
    const duck = ctx.gains.find((g) => carve.to[0] === g)!;
    const d = duck.gain;
    // The bus goes to the master past the effects' cut: its bass as it is.
    expect(duck.to).toEqual([ctx.gains[0]]);
    expect(carve.type).toBe("peaking");
    expect(valueAt(carve.gain, 10)).toBe(0);
    // A coin: its own depth (1 dB, not the kit's 2) and the carve round its pitch (C5, its first), held while it sounds, then back;
    // the page's coin, a sine an octave over the triangle and the triangle at 0.22.
    const o0 = ctx.oscillators.length;
    sfx.play("coin");
    const made = ctx.oscillators.slice(o0) as unknown as { type: string; frequency: Param }[];
    expect(made.map((o) => o.type)).toEqual(["sine", "triangle"]);
    expect(made[0].frequency.events[0][1] / made[1].frequency.events[0][1]).toBeCloseTo(2, 6);
    expect(valueAt(d, 10.02)).toBeCloseTo(10 ** (-1 / 20), 6);
    expect(valueAt(carve.frequency, 10.001)).toBeCloseTo(523, 0);
    expect(valueAt(carve.gain, 10.02)).toBeCloseTo(-9, 6);
    expect(valueAt(carve.gain, 11)).toBe(0);
    // The swan's hiss: the page's ducked voice at the kit's depth, carved round its filter's middle.
    ctx.currentTime = 20;
    sfx.voice(swan);
    expect(valueAt(d, 20.05)).toBeCloseTo(10 ** (DUCK.db / 20), 6);
    expect(valueAt(carve.frequency, 20.001)).toBeCloseTo(Math.sqrt(5200 * 2400), 0);
    // A voice not in `duck` but given a depth ducks; a depth of 0 carves and does not duck.
    ctx.currentTime = 30;
    sfx.voice(tap);
    expect(valueAt(d, 30.03)).toBeCloseTo(10 ** (-3 / 20), 6);
    ctx.currentTime = 40;
    sfx.play("hurt");
    expect(valueAt(d, 40.05)).toBe(1);
    expect(valueAt(carve.gain, 40.05)).toBeCloseTo(-9, 6);
    // A carve in a carve glides to the new pitch and never lifts it.
    ctx.currentTime = 40.06;
    sfx.play("coin");
    expect(valueAt(carve.gain, 40.07)).toBeCloseTo(-9, 6);
    expect(carve.frequency.events.at(-1)![0]).toBe("exp");
    // A low sound is carved where a phone hears it, not under 250 Hz (`CARVE_FLOOR`).
    ctx.currentTime = 50;
    sfx.voice(growl);
    expect(valueAt(carve.frequency, 50.001)).toBe(CARVE_FLOOR);
  });

  test("a panned note's panner comes from a pool (order 93): one for calls one after another, one more for two at once", async () => {
    const { bus, ctx } = await withBus();
    const layer = bus.layer(1, RANK.bed)!;
    for (let i = 0; i < 100; i++) {
      ctx.currentTime = 10 + i;
      layer.play([["t", "sine", 1000, 900, 0.5, 0.1]], 10 + i + 0.05, i % 2 ? -0.5 : 0.5);
    }
    expect(ctx.panners.length).toBe(1);
    expect(ctx.panners[0].pan.value).toBe(-0.5);
    ctx.currentTime = 200;
    layer.play([["t", "sine", 1000, 900, 2, 0.1]], 200.05, 0.3);
    layer.play([["t", "sine", 1000, 900, 2, 0.1]], 200.1, -0.3);
    expect(ctx.panners.length).toBe(2);
  });

  test("an ended layer is let go of once it is silent (order 93): its gain disconnected when the next layer is made", async () => {
    const { bus, ctx } = await withBus();
    const a = bus.layer(1)!;
    const ga = ctx.gains.at(-1)!;
    a.end();
    bus.layer(1);
    expect(ga.cut).toBeNull();
    ctx.currentTime = 10 + FADE;
    bus.layer(1);
    expect(ga.cut).not.toBeNull();
  });
});

describe("the mix in the player's hand (order 116, ADR 0097)", () => {
  test("two volumes where a page asks: the effects' own gain before the low cut, the bus's at the music's; ramps from where they are; none unasked", async () => {
    lend();
    const { createSfx, VOLUME_RAMP } = await import("./sfx");
    // Unasked (the front page, the maze, the viking page before): no volume, and every effect straight to the master.
    const plain = createSfx({ music: true });
    expect(plain.volume).toBeUndefined();
    fire("keydown");
    const p = FakeCtx.made[0];
    p.currentTime = 1;
    plain.play("hurt");
    expect(p.gains.at(-1)!.to).toEqual([p.gains[0]]);
    lend();
    const sfx = createSfx({ music: true, fxCut: 150, volumes: { music: 0.49, effects: 0.25 } });
    fire("keydown");
    const ctx = FakeCtx.made[0];
    const [cut] = ctx.filters;
    // The effects' gain: made with the context, at the volume the page had, into the low cut.
    const fx = ctx.gains[1];
    expect(fx.gain.value).toBe(0.25);
    expect(fx.to).toEqual([cut]);
    ctx.currentTime = 2;
    sfx.play("hurt");
    expect(ctx.gains.at(-1)!.to).toEqual([fx]);
    // The bus at the music's volume when it is made.
    ctx.currentTime = 3;
    sfx.bus!.layer(1);
    const bus = ctx.gains[ctx.gains.findIndex((g) => g === fx) + 3]!;
    expect(bus.gain.value).toBe(0.49);
    // Each moved by a short ramp from where it is.
    ctx.currentTime = 4;
    sfx.volume!("effects", 1);
    expect(fx.gain.events.slice(-2)).toEqual([["set", 0.25, 4], ["lin", 1, 4 + VOLUME_RAMP]]);
    ctx.currentTime = 4 + VOLUME_RAMP / 2;
    sfx.volume!("effects", 0.5);
    expect(fx.gain.events.at(-2)![1]).toBeCloseTo(0.625, 9);
    sfx.volume!("music", 0.09);
    expect(bus.gain.events.slice(-2).map((e) => e[1])).toEqual([0.49, 0.09]);
  });

  test("the switch and a pause hold the music down at any volume; it comes back at its volume", async () => {
    lend();
    const { createSfx, FADE } = await import("./sfx");
    const sfx = createSfx({ music: true, volumes: { music: 0.36, effects: 1 } });
    fire("keydown");
    const ctx = FakeCtx.made[0];
    ctx.currentTime = 1;
    sfx.bus!.layer(1);
    const bus = ctx.gains.find((g) => g.gain.value === 0.36)!;
    ctx.currentTime = 2;
    sfx.hold!(true);
    expect(bus.gain.events.at(-1)).toEqual(["lin", 0, 2 + FADE]);
    // Turned up while held: still held down.
    ctx.currentTime = 3;
    sfx.volume!("music", 1);
    expect(bus.gain.events.at(-1)![1]).toBe(0);
    ctx.currentTime = 4;
    sfx.hold!(false);
    expect(bus.gain.events.at(-1)).toEqual(["lin", 1, 4 + FADE]);
    sfx.toggleMute();
    expect(bus.gain.events.at(-1)![1]).toBe(0);
    sfx.toggleMute();
    expect(bus.gain.events.at(-1)![1]).toBe(1);
  });

  test("a quieter effect ducks the music less, and a silent one is not played and ducks nothing", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const sfx = createSfx({ music: true, duck: new Set(), carve: { db: -9, q: 1.4, release: 0.2 }, volumes: { music: 1, effects: 0.5 } });
    fire("keydown");
    const ctx = FakeCtx.made[0];
    ctx.currentTime = 10;
    sfx.bus!.layer(1);
    const carve = ctx.filters.find((f) => f.type === "peaking")!;
    const d = ctx.gains.find((g) => carve.to[0] === g)!.gain;
    sfx.play("hurt");
    expect(valueAt(d, 10.05)).toBeCloseTo(10 ** ((0.5 * DUCK.db) / 20), 6);
    expect(valueAt(carve.gain, 10.05)).toBeCloseTo(-4.5, 6);
    ctx.currentTime = 20;
    sfx.volume!("effects", 0);
    const made = ctx.oscillators.length + ctx.sources.length;
    sfx.play("hurt");
    sfx.voice([["t", "sine", 440, 440, 0.1, 0.2]]);
    expect(ctx.oscillators.length + ctx.sources.length).toBe(made);
    expect(valueAt(d, 20.05)).toBe(1);
  });

  test("a kit sound as a page has it: louder by its decibels, with a body of its own; the kit's own unasked", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const peak = (ctx: FakeCtx, from: number) => ctx.gains.slice(from).map((g) => Math.max(...g.gain.events.map((e) => e[1])));
    const kit = createSfx({});
    fire("keydown");
    const a = FakeCtx.made[0];
    const n0 = a.gains.length;
    kit.play("door");
    const own = peak(a, n0);
    lend();
    const body: readonly Voice[] = [["t", "sine", 440, 240, 0.25, 0.07]];
    const page = createSfx({ named: { door: { db: 6, body }, step: { db: -6 } } });
    fire("keydown");
    const b = FakeCtx.made[0];
    const m0 = b.gains.length;
    const o0 = b.oscillators.length;
    page.play("door");
    const louder = peak(b, m0);
    // The kit's parts, each 6 dB louder, then the body's sine at its own volume as louder.
    expect(louder.length).toBe(own.length + 1);
    own.forEach((v, i) => expect(louder[i]).toBeCloseTo(v * 10 ** (6 / 20), 6));
    expect(louder.at(-1)).toBeCloseTo(0.07 * 10 ** (6 / 20), 6);
    expect((b.oscillators.at(-1) as unknown as { frequency: Param }).frequency.events[0][1]).toBe(440);
    expect(b.oscillators.length - o0).toBe(2);
    // And after it, every other sound as the kit has it.
    const m1 = b.gains.length;
    page.play("coin");
    const c0 = a.gains.length;
    kit.play("coin");
    expect(peak(b, m1)).toEqual(peak(a, c0));
  });
});

describe("sound where it happens (order 119, ADR 0099)", () => {
  test("a page that asks for `pan` plays a named sound to its side through a pool of panners into the effects, made up to the sound unpanned", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const peak = (ctx: FakeCtx, from: number) => ctx.gains.slice(from).map((g) => Math.max(...g.gain.events.map((e) => e[1])));
    const page = createSfx({ pan: true });
    fire("keydown");
    const c = FakeCtx.made[0];
    const g0 = c.gains.length;
    page.play("cannon");
    const middle = peak(c, g0);
    expect(c.panners.length).toBe(0);
    const g1 = c.gains.length;
    page.play("cannon", 0, { pan: 0.5, db: 0 });
    expect(c.panners.length).toBe(1);
    expect(valueAt(c.panners[0].pan, 0)).toBe(0.5);
    // Its sources go to the panner, each made up by PANNED; a sound beyond the edge quieter by its decibels too.
    peak(c, g1).forEach((v, i) => expect(v).toBeCloseTo(middle[i] * PANNED, 6));
    const g2 = c.gains.length;
    page.voice([["t", "sine", 440, 440, 0.1, 0.2]], false, { pan: -0.5, db: -4 });
    // The first panner is still carrying the cannon: a second is made; once both have ended, the pool's are used again.
    expect(c.panners.length).toBe(2);
    expect(peak(c, g2)[0]).toBeCloseTo(0.2 * PANNED * 10 ** (-4 / 20), 6);
    c.currentTime = 5;
    page.play("bell", 0, { pan: 0.3, db: 0 });
    expect(c.panners.length).toBe(2);
    // In the middle, but beyond the edge: quieter and no panner.
    const g3 = c.gains.length;
    page.play("cannon", 0, { pan: 0, db: -4 });
    expect(c.panners.length).toBe(2);
    peak(c, g3).forEach((v, i) => expect(v).toBeCloseTo(middle[i] * 10 ** (-4 / 20), 6));
  });

  test("the front page and the maze, which do not ask, play every sound in the middle as before", async () => {
    lend();
    const { createSfx } = await import("./sfx");
    const kit = createSfx({});
    fire("keydown");
    const c = FakeCtx.made[0];
    const g0 = c.gains.length;
    kit.play("cannon");
    const plain = c.gains.slice(g0).map((g) => g.gain.events.map((e) => e[1]));
    const g1 = c.gains.length;
    kit.play("cannon", 0, { pan: 0.6, db: -4 });
    expect(c.panners.length).toBe(0);
    expect(c.gains.slice(g1).map((g) => g.gain.events.map((e) => e[1]))).toEqual(plain);
  });

  test("gently: the two sides added stay within 1 dB of the sound unpanned up to 0.55 (the page's most), and the power is the same", () => {
    const db = (pan: number) => 20 * Math.log10((sides(pan)[0] + sides(pan)[1]) / 2);
    expect(sides(0)[0]).toBeCloseTo(1, 9);
    expect(sides(0)[1]).toBeCloseTo(1, 9);
    for (let p = -0.55; p <= 0.55 + 1e-9; p += 0.05) {
      expect(db(p)).toBeGreaterThan(-1);
      expect(sides(p)[0] ** 2 + sides(p)[1] ** 2).toBeCloseTo(2, 9);
    }
    expect(db(0.55)).toBeCloseTo(-0.84, 2);
    // At 0.6 the sum would be just over 1 dB under: why the page's most is 0.55.
    expect(db(0.6)).toBeLessThan(-1);
  });
});
