import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { heard, type Heard } from "../src/game/score/heard";
import { CAP } from "../src/game/score/places";
import { BufferSrc, Ctx, Gain, Osc, PREDELAY, Panner, SR, busChain, compress, curveOf, mode, render, seeded, synth, waveScale, type Node, type Synth } from "./hear/audio";
import { db, loudness, measure } from "./hear/measure";
import { KIT_IN_REACT } from "./hear/runs";
import { PAGE, SFX_NAMES, WORST_FILE, catalogue, check, one, revOf, type WorstFile } from "./hear";
import { defOf } from "./hear/score";

// Order 70: the sounds rendered without a speaker (`tools/hear.ts`). First the renderer proved on what can be known exactly; then
// that what it renders is the code's; then the worst cases found in the sloppy runs, rendered again from the real code, none over 1.0
// (clipping). `PLANT=loud` plants a fault (the synth's master eight times louder, as if the page set 1.12 for 0.14): the last test
// must fail on it. Since order 78 the master goes through a limiter (`LIMIT` in the kit's `sfx.ts`), which the renderer models by
// Chromium's own kernel, and the worst cases must stay under -1 dBFS after it; the loudness of a stretch is BS.1770's.

const rms = (x: Float32Array, a: number, b: number) => {
  let e = 0;
  for (let i = a; i < b; i++) e += x[i] * x[i];
  return Math.sqrt(e / (b - a));
};
const peakOf = (x: Float32Array) => x.reduce((p, v) => Math.max(p, Math.abs(v)), 0);

/** A tone straight into the destination: `type` at `f` Hz, its gain `g`, for one second. */
function tone(type: OscillatorType, f: number, g: number, filter?: { f: number; q: number }) {
  const ctx = new Ctx();
  const o = ctx.createOscillator();
  o.type = type;
  o.frequency.value = f;
  const gain = ctx.createGain();
  gain.gain.value = g;
  if (filter) {
    const b = ctx.createBiquadFilter();
    b.frequency.value = filter.f;
    b.Q.value = filter.q;
    o.connect(b).connect(gain).connect(ctx.destination);
  } else o.connect(gain).connect(ctx.destination);
  o.start(0);
  o.stop(1);
  return render(ctx, 0, 1);
}

describe("the renderer, on what can be known exactly", () => {
  test("a sine of one frequency and gain has its peak and its RMS", () => {
    const x = tone("sine", 1000, 0.5);
    expect(peakOf(x)).toBeCloseTo(0.5, 4);
    expect(rms(x, 4410, 39690)).toBeCloseTo(0.5 / Math.SQRT2, 4);
  });

  test("an exponential ramp has its value at half time, a linear one its mean", () => {
    const ctx = new Ctx();
    const g = ctx.createGain().gain;
    g.setValueAtTime(1, 0).exponentialRampToValueAtTime(0.01, 1);
    expect(g.frames(SR / 2, 1)[0]).toBeCloseTo(0.1, 6);
    expect(g.frames(2 * SR, 1)[0]).toBe(0.01);
    const h = ctx.createGain().gain;
    h.setValueAtTime(0.2, 0).linearRampToValueAtTime(0.6, 1);
    expect(h.frames(SR / 2, 1)[0]).toBeCloseTo(0.4, 6);
    // The synth's tone rises from 0.0001 to its volume in 8 ms: at 4 ms it is their geometric mean.
    const s = new Ctx();
    const t = s.createGain().gain;
    t.setValueAtTime(0.0001, 0).exponentialRampToValueAtTime(0.25, 0.008);
    expect(t.frames(Math.round(0.004 * SR), 1)[0]).toBeCloseTo(Math.sqrt(0.0001 * 0.25), 4);
  });

  test("a ramp cancelled half way has sounded as it did until then, and holds what is set after (order 80, the duck)", () => {
    const ctx = new Ctx();
    const g = ctx.createGain().gain;
    g.setValueAtTime(1, 0).linearRampToValueAtTime(0, 1);
    ctx.currentTime = 0.5;
    g.cancelScheduledValues(0.5);
    g.setValueAtTime(g.at(0.5), 0.5);
    g.linearRampToValueAtTime(1, 1.5);
    // The past is the past: at a quarter second the ramp's own value; at the cancel the value it had; then up to 1 by 1.5 s.
    expect(g.frames(SR / 4, 1)[0]).toBeCloseTo(0.75, 6);
    expect(g.frames(SR / 2, 1)[0]).toBeCloseTo(0.5, 6);
    expect(g.frames(SR, 1)[0]).toBeCloseTo(0.75, 6);
    expect(g.frames(2 * SR, 1)[0]).toBe(1);
  });

  test("a panner is heard as its louder side: whole at either edge, 3 dB down in the middle (order 80, the places)", () => {
    const ctx = new Ctx();
    const p = ctx.createStereoPanner();
    expect(p.gain.frames(0, 1)[0]).toBeCloseTo(Math.SQRT1_2, 9);
    p.pan.value = -1;
    expect(p.gain.frames(0, 1)[0]).toBeCloseTo(1, 9);
    p.pan.value = 0.5;
    expect(p.gain.frames(0, 1)[0]).toBeCloseTo(Math.sin((0.75 * Math.PI) / 2), 9);
  });

  test("two sounds at once add, sample by sample", async () => {
    const [a, b, both] = [await synth(3), await synth(3), await synth(3)];
    a.sfx.play("jump");
    b.sfx.voice([["n", 2200, 200, 0.28, 0.45]]);
    both.sfx.play("jump");
    both.sfx.voice([["n", 2200, 200, 0.28, 0.45]]);
    const [xa, xb, xs] = [a, b, both].map((s) => render(s.ctx, 0, 0.4));
    let worst = 0;
    for (let i = 0; i < xs.length; i++) worst = Math.max(worst, Math.abs(xs[i] - xa[i] - xb[i]));
    expect(worst).toBeLessThan(1e-7);
    expect(peakOf(xs)).toBeGreaterThan(peakOf(xa));
  });

  test("the noise is the page's Math.random, not seeded: the same seed the same, another seed another, the spread measured", async () => {
    const splash = catalogue().find((s) => s.id === "page splash")!;
    const [a, b, c] = [await one(splash, 1), await one(splash, 1), await one(splash, 2)];
    expect(a.x).toEqual(b.x);
    expect(a.x).not.toEqual(c.x);
    const lafs: number[] = [];
    for (let s = 1; s <= 8; s++) lafs.push(measure((await one(splash, s)).x).lafmax);
    // Its loudness hardly moves with the noise; its peak moves more (sounds.md gives each noise sound's spread).
    expect(Math.max(...lafs) - Math.min(...lafs)).toBeLessThan(3);
  });

  test("a lowpass at its frequency passes a sine at Q's gain (Q in decibels, as the specification says)", () => {
    const x = tone("sine", 1000, 0.5, { f: 1000, q: 1 });
    expect(db(rms(x, 4410, 39690) / (0.5 / Math.SQRT2))).toBeCloseTo(1, 1);
    // An octave over its frequency a second-order lowpass is about 11 dB down.
    const y = tone("sine", 2000, 0.5, { f: 1000, q: 1 });
    expect(db(rms(y, 4410, 39690) / (0.5 / Math.SQRT2))).toBeLessThan(-9);
  });

  test("the basic waves are band-limited and scaled as Chromium scales them: a square's peak about 1, its RMS about 0.85", () => {
    expect(1 / waveScale("square")).toBeCloseTo(1.179, 2);
    expect(1 / waveScale("triangle")).toBeCloseTo(1, 2);
    const x = tone("square", 440, 1);
    expect(peakOf(x)).toBeGreaterThan(0.97);
    expect(peakOf(x)).toBeLessThan(1.03);
    expect(rms(x, 4410, 39690)).toBeCloseTo(0.848, 2);
    mode.naive = true;
    try {
      expect(rms(tone("square", 440, 1), 4410, 39690)).toBeCloseTo(1, 3);
    } finally {
      mode.naive = false;
    }
  });
});

describe("the limiter and the loudness, on what can be known exactly (order 78)", () => {
  /** A sine of amplitude `a` at `f` Hz for `secs`, through a limiter set as the kit sets it (no knee). */
  const limited = (a: number, f: number, secs: number, threshold = -4, ratio = 20) => {
    const ctx = new Ctx();
    const c = ctx.createDynamicsCompressor();
    c.threshold.value = threshold;
    c.knee.value = 0;
    c.ratio.value = ratio;
    c.attack.value = 0.002;
    c.release.value = 0.15;
    const x = new Float32Array(Math.round(secs * SR));
    for (let i = 0; i < x.length; i++) x[i] = a * Math.sin((2 * Math.PI * f * i) / SR);
    return { x, y: compress(x, c), makeup: curveOf(c).makeup };
  };

  test("under its threshold a sound passes as it was, 6 ms later, times the gain every browser's compressor adds", () => {
    const { x, y, makeup } = limited(0.3, 440, 0.5);
    expect(20 * Math.log10(makeup)).toBeCloseTo(2.28, 2);
    let worst = 0;
    for (let i = PREDELAY; i < x.length; i++) worst = Math.max(worst, Math.abs(y[i] - x[i - PREDELAY] * makeup));
    expect(worst).toBeLessThan(1e-6);
  });

  test("over it, a steady sound settles near where the curve puts it: the threshold, plus a twentieth of the rest, plus the makeup", () => {
    // A sine at +6 dBFS (amplitude 2): -4 + 10/20 = -3.5 dB, then +2.28: -1.22 dBFS, once the attack has come down.
    const { y } = limited(2, 440, 1);
    let p = 0;
    for (let i = Math.round(0.5 * SR); i < y.length; i++) p = Math.max(p, Math.abs(y[i]));
    // Within half a decibel: the detector lets go a little between a sine's peaks (2.5 ms), so a steady tone sits a little over the curve.
    expect(Math.abs(db(p) - (-4 + 10 / 20 + 2.28))).toBeLessThan(0.5);
  });

  test("a full-scale 997 Hz sine reads -3.01 LUFS on one channel, and a tenth of it 20 LU less (BS.1770)", () => {
    const sine = (a: number) => {
      const x = new Float32Array(5 * SR);
      for (let i = 0; i < x.length; i++) x[i] = a * Math.sin((2 * Math.PI * 997 * i) / SR);
      return x;
    };
    expect(loudness(sine(1)).integrated).toBeCloseTo(-3.01, 1);
    expect(loudness(sine(0.1)).integrated).toBeCloseTo(-23.01, 1);
    expect(loudness(new Float32Array(SR)).integrated).toBe(-Infinity);
  });

  test("a noise buffer started at an offset plays from there", () => {
    const ctx = new Ctx();
    const buf = ctx.createBuffer(1, SR, SR);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = i / SR;
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.connect(ctx.destination);
    src.start(0, 0.25);
    src.stop(0.5);
    const x = render(ctx, 0, 0.5);
    expect(x[0]).toBeCloseTo(0.25, 6);
    expect(x[SR / 10]).toBeCloseTo(0.35, 6);
  });
});

describe("what it renders is the code's", () => {
  test("every name of the kit's SfxName and every voice of the page is in the table", async () => {
    const { VOICES } = await import("../src/render/feel");
    expect(SFX_NAMES.length).toBeGreaterThanOrEqual(26);
    const ids = catalogue().map((s) => s.id);
    for (const n of SFX_NAMES) expect(ids.some((id) => id === `kit ${n}` || id.startsWith(`kit ${n} `))).toBe(true);
    for (const n of Object.keys(VOICES)) expect(ids).toContain(`page ${n}`);
  });

  test("the record's copy of the page's react plays every kit sound main.ts plays", () => {
    // A troll's and a boss's sounds are played by `bossHeard` in feel's file since order 98, called where they were in `react`.
    const feel = readFileSync(`${import.meta.dir}/../src/render/feel.ts`, "utf8");
    const heard = feel.slice(feel.indexOf("export function bossHeard"), feel.indexOf("\n}\n", feel.indexOf("export function bossHeard")));
    expect(heard.length).toBeGreaterThan(100);
    // The world's sounds of a step are played by feel's `heard` since order 106, called where they were in `react`.
    const world = feel.slice(feel.indexOf("    heard(p: Play, ev: Events) {"), feel.indexOf("\n    },\n", feel.indexOf("    heard(p: Play, ev: Events) {")));
    expect(world.length).toBeGreaterThan(100);
    const main = readFileSync(`${import.meta.dir}/../src/main.ts`, "utf8") + heard + world;
    const named = new Set([...main.matchAll(/sfx\.play(?:\?\.)?\("(\w+)"/g)].map((m) => m[1]));
    let tables = 0;
    for (const m of main.matchAll(/const sound: Record<[^=]*= \{([^}]*)\}/g)) {
      tables++;
      for (const v of m[1].matchAll(/"(\w+)"/g)) named.add(v[1]);
    }
    expect(tables).toBe(2);
    expect(named.size).toBeGreaterThan(15);
    expect([...named].filter((n) => !KIT_IN_REACT.includes(n))).toEqual([]);
  });
});

describe("the worst cases (orders 70, 78, 79 and 80)", () => {
  test("no level's loudest moment in the sloppy runs, and not the encore's tune with its loudest effects, reaches -1 dBFS after the limiter, with the music and the bed under each", async () => {
    const file: WorstFile = JSON.parse(readFileSync(WORST_FILE, "utf8"));
    expect(file.levels.length).toBe(17);
    // Since order 79 each level's music and bed are under its window, at their loudest (`--score --align`): every level's is there.
    // Since order 80 line 2's piece in its moods, and a boss's layer with its level's piece.
    // Since order 120 line 1's piece in its moods by place (the troll and the plough over the snow's).
    expect(Object.keys(file.score ?? {}).sort()).toEqual([
      "lake",
      "line1+harbour",
      "line1-city+street",
      "line1-city+tunnel",
      "line1-river+park",
      "line1-river+river",
      "line1-snow+line1+plough+snow",
      "line1-snow+line1+troll+forest",
      "line1-snow+snow",
      "line2+harbour",
      "line2+lake",
      "line2+park",
      "line2-night+line2+serpent+street",
      "line2-run+snow"
    ]);
    // On one noise seed here (`bun tools/hear.ts --check` renders four): the suite's time.
    const res = await check(file, process.env.PLANT === "loud", [1]);
    // Order 120: and each of the three stingers over the loudest of the levels' moments; order 121, the lost life's fall over it too; order
    // 134, what he plays with.
    expect(res.length).toBe(23);
    expect(res.filter((r) => r.name.includes("stinger")).length).toBe(3);
    expect(res.filter((r) => r.name.includes("lost life's fall")).length).toBe(1);
    expect(res.filter((r) => r.name.includes("what he plays with")).length).toBe(1);
    // No limit of voices: everything asked for sums at the master, as the synth does; then the limiter (order 78), at the page's level.
    expect(res.filter((r) => r.peak >= 10 ** (-1 / 20))).toEqual([]);
    expect(res.filter((r) => r.name.includes(" over ")).length).toBe(23);
  }, 30_000);
});

describe("the score as the tool reads it (order 93)", () => {
  test("every level's places, their heights with them, read from its source as the game has them", async () => {
    const { LINE, loadLevel } = await import("../src/levels/index");
    for (const id of [...LINE.map((l) => l.id), "encore"]) expect((await defOf(id)).places).toEqual([...((await loadLevel(id)).places ?? [])]);
  });
});

describe("the voices over a long run (order 93, #234 and #235)", () => {
  /** The sources that feed `n`, through anything. */
  const fed = (n: Node, seen = new Set<Node>()): Node[] => {
    if (seen.has(n)) return [];
    seen.add(n);
    return n instanceof Osc || n instanceof BufferSrc ? [n] : n.inputs.flatMap((m) => (m instanceof Gain || m instanceof Osc || m instanceof BufferSrc || "frequency" in m ? fed(m as Node, seen) : []));
  };
  test("twenty minutes at Akerselva's four falls, into the mound and out each minute: a few panners, reused; every ended layer let go; the cap never past", async () => {
    const s = await synth(1, PAGE);
    const def = await defOf("akerselva");
    const scene: Heard = { def, play: { lives: 3, body: { x: 0 } }, map: false };
    const state = { mode: "play" as string, finished: false, card: null };
    const real = Math.random;
    Math.random = seeded(5);
    const MIN = 20;
    try {
      for (let n = 0; n < MIN * 60 * 60; n++) {
        const t = n / 60;
        s.ctx.currentTime = t;
        // He walks the level from end to end and back every 40 s; 10 s of each minute in the mound.
        scene.play.body!.x = 3500 * (0.5 - 0.5 * Math.cos((2 * Math.PI * t) / 40));
        state.mode = t % 60 >= 50 ? "away" : "play";
        heard(s.sfx as never, scene, state as never);
      }
    } finally {
      Math.random = real;
    }
    const panners = s.ctx.nodes.filter((n) => n instanceof Panner);
    const calls = panners.flatMap((p) => fed(p)).length;
    // The places called hundreds of times, through a few panners (one per call at once, each layer its own: one a minute, out of the
    // mound): before order 93, a panner a call.
    expect(calls).toBeGreaterThan(300);
    expect(panners.length).toBeLessThanOrEqual(MIN * CAP);
    expect(panners.length / calls).toBeLessThan(0.15);
    // Every layer that ended (the music, the bed and the places into the mound, each minute) is let go of: what is still connected
    // to the bus is this minute's and the last's, not twenty minutes'.
    const bus = busChain(s.ctx)!.bus;
    expect(bus.inputs.length).toBeGreaterThanOrEqual(3 * MIN);
    if (process.env.SAY) console.log({ calls, panners: panners.length, layers: bus.inputs.length, connected: bus.inputs.filter((n) => n.cut === null).length });
    expect(bus.inputs.filter((n) => n.cut === null).length).toBeLessThanOrEqual(6);
    // And the cap: never more than the kit's at once.
    const ev: [number, number][] = [];
    for (const n of s.ctx.nodes) {
      if (!(n instanceof Osc || n instanceof BufferSrc)) continue;
      const a = n.startT ?? Infinity;
      const b = n.stopT ?? Infinity;
      if (b > a) ev.push([a, 1], [b, -1]);
    }
    ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
    let now = 0;
    let most = 0;
    for (const [, d] of ev) most = Math.max(most, (now += d));
    expect(most).toBeLessThanOrEqual(24);
  }, 60_000);
});

describe("the voices (order 107, ADR 0089)", () => {
  const FEEL = require("../src/render/feel.ts");
  const NEW = [...FEEL.HIS_VOICE, ...FEEL.UNDER] as string[];

  test("every new voice has most of its energy over 250 Hz, where a phone's speaker plays it (A2.2-3)", async () => {
    expect(NEW.length).toBe(25);
    const sounds = catalogue().filter((s) => NEW.includes(s.id.replace(/^page /, "")));
    expect(sounds.length).toBe(NEW.length);
    for (const s of sounds) {
      const m = measure((await one(s, 1)).x);
      expect(m.bands[0], s.id).toBeLessThan(0.2);
    }
  });

  test("his voice is calm: each sound under his own event's (the hurt's, the thud's at a phone, the lost life's) and a boss's hit", async () => {
    const laf = async (name: string) => measure((await one(catalogue().find((s) => s.id === `page ${name}`)!, 1)).x).lafmax;
    const hurt = await laf("hurt");
    for (const n of FEEL.HIS_VOICE as string[]) expect(await laf(n), n).toBeLessThan(hurt - 3);
    for (const n of FEEL.TAKES.sigh as string[]) expect(await laf(n), n).toBeLessThan((await laf("lifeLost")) - 3);
  });
});

describe("the mix in the player's hand (order 116, ADR 0097)", () => {
  const FEEL = require("../src/render/feel.ts");
  const sound = (id: string) => catalogue().find((s) => s.id === id)!;
  const over = async (id: string) => 1 - measure((await one(sound(id), 1)).x).bands[0];

  test("the door, the gate and the thud carry a body over 250 Hz, at least the cannon's share (#210)", async () => {
    const cannon = await over("kit cannon");
    expect(cannon).toBeGreaterThan(0.25);
    for (const id of ["kit door", "kit gate", "page thud"]) expect(await over(id), id).toBeGreaterThanOrEqual(cannon - 0.01);
  });

  test("the stone, the arrival, the boss's hit and the glug carry a body over 250 Hz too, within a point of the cannon's share (order 119, #415)", async () => {
    const cannon = await over("kit cannon");
    for (const id of ["kit stone", "page arrive", "page bossHit", "page glug"]) {
      expect(await over(id), id).toBeGreaterThanOrEqual(cannon - 0.01);
      expect(await over(id), id).toBeLessThan(0.4);
    }
  });

  test("the step, both landings and a ledge's rattle within 12 dB of their family's middle, as the table reads it (#211)", async () => {
    const lafs = new Map<string, number>();
    const fams = new Map<string, number[]>();
    for (const s of catalogue().filter((c) => (c.family === "he does" || c.family === "world") && c.repeat !== "never")) {
      const laf = measure((await one(s, 1)).x).lafmax;
      lafs.set(s.id, laf);
      fams.set(s.family, [...(fams.get(s.family) ?? []), laf]);
    }
    const mid = (f: string) => {
      const a = [...fams.get(f)!].sort((x, y) => x - y);
      return a.length % 2 ? a[(a.length - 1) / 2] : (a[a.length / 2 - 1] + a[a.length / 2]) / 2;
    };
    for (const [id, f] of [["kit step", "he does"], ["kit land", "he does"], ["page land", "he does"], ["page rattle", "world"]] as const)
      expect(lafs.get(id)! - mid(f), id).toBeGreaterThan(-12);
  });

  test("at both volumes' tens every sound is the sample it was without them; a volume of five is 12 dB down", async () => {
    // The page's synth as the tool makes it (its variation off, so a sound is the same sample each time).
    const { volumes, ...without } = PAGE as typeof FEEL.SFX_OPTS;
    expect(volumes).toEqual({ music: 1, effects: 1 });
    for (const make of [(s: Synth) => s.sfx.play("coin"), (s: Synth) => s.sfx.voice(FEEL.VOICES.hurt), (s: Synth) => s.sfx.play("door")]) {
      const a = await synth(1, PAGE);
      const b = await synth(1, without);
      make(a);
      make(b);
      expect(render(a.ctx, 0, 0.6)).toEqual(render(b.ctx, 0, 0.6));
    }
    const half = await synth(1, { ...PAGE, volumes: { music: 1, effects: 0.25 } });
    const full = await synth(1, PAGE);
    half.sfx.voice(FEEL.VOICES.freeze);
    full.sfx.voice(FEEL.VOICES.freeze);
    expect(db(measure(render(half.ctx, 0, 0.6)).peak) - db(measure(render(full.ctx, 0, 0.6)).peak)).toBeCloseTo(-12.04, 1);
  });
});

describe("the table's commit (order 121, #384 item 5)", () => {
  test("the last commit to touch what makes a sound, or \"unknown\" where there is no git checkout to ask", () => {
    expect(revOf("/nowhere", () => "abc1234\n")).toBe("abc1234");
    expect(
      revOf("/nowhere", () => {
        throw new Error("fatal: not a git repository");
      })
    ).toBe("unknown");
    expect(revOf("/nowhere", () => "")).toBe("unknown");
  });
});
