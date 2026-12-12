import { afterEach, describe, expect, test } from "bun:test";
import { DUCK, FADE, LEVEL, LIMIT, UNLOCK_EVENTS, VOICES_CAP, makeupOf, type Voice } from "./sfx";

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
  connect(n: FakeNode) {
    this.to.push(n);
    return n;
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
  filters: (FakeNode & { frequency: Param })[] = [];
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
    const o: FakeNode = Object.assign(new FakeNode(), { type: "sine", frequency: new Param(440), start() {}, stop: (t: number) => void o.stopped.push(t) });
    this.oscillators.push(o);
    return o;
  }
  createBiquadFilter() {
    const f = Object.assign(new FakeNode(), { type: "lowpass", frequency: new Param(350), Q: new Param(1) });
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

  test("a layer comes up, goes under, and ends by ramps of FADE, never a cut; a move in a move follows it", async () => {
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
    // Under a card, asked while it still comes up: from where that ends.
    ctx.currentTime = 10.1;
    l.fade(0.25);
    expect(g.events[2][0]).toBe("lin");
    expect(g.events[2][1]).toBe(0.25);
    expect(g.events[2][2]).toBeCloseTo(10 + 2 * FADE, 9);
    ctx.currentTime = 12;
    l.end();
    expect(g.events.slice(3)).toEqual([["set", 0.25, 12], ["lin", 0, 12 + FADE]]);
    noJump(g);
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
  test("the cap (order 80): the bus's notes give way past it, the effects never; what has stopped no longer counts", async () => {
    const { sfx, bus, ctx } = await withBus();
    const layer = bus.layer(1)!;
    for (let i = 0; i < 40; i++) layer.play([["t", "sine", 440 + i, 440, 1, 0.1]], 11);
    expect(ctx.oscillators.length).toBe(VOICES_CAP.all - VOICES_CAP.room);
    const before = ctx.oscillators.length + ctx.sources.length;
    sfx.play("hurt");
    expect(ctx.oscillators.length + ctx.sources.length).toBeGreaterThan(before);
    // A note of two parts where one fits plays its first (its body), not its doubling.
    const { bus: bus2, ctx: ctx2 } = await withBus();
    const l2 = bus2.layer(1)!;
    for (let i = 0; i < VOICES_CAP.all - VOICES_CAP.room - 1; i++) l2.play([["t", "sine", 440 + i, 440, 1, 0.1]], 11);
    l2.play([["t", "square", 73, 73, 1, 0.1], ["t", "triangle", 147, 147, 1, 0.1]], 11);
    expect(ctx2.oscillators.length).toBe(VOICES_CAP.all - VOICES_CAP.room);
    expect((ctx2.oscillators.at(-1) as unknown as { type: string }).type).toBe("square");
    // On the bar line where they end, the next bar's note plays: a bus note stops where its sound ends.
    ctx.currentTime = 11.6;
    const k = ctx.oscillators.length;
    layer.play([["t", "sine", 440, 440, 1, 0.1]], 12);
    expect(ctx.oscillators.length).toBe(k + 1);
    // Later, when those have stopped: room again.
    ctx.currentTime = 20;
    const n = ctx.oscillators.length;
    layer.play([["t", "sine", 440, 440, 1, 0.1]], 20.1);
    expect(ctx.oscillators.length).toBe(n + 1);
  });
});
