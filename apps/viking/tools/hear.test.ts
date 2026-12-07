import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { Ctx, SR, mode, render, synth, waveScale } from "./hear/audio";
import { db, measure } from "./hear/measure";
import { KIT_IN_REACT } from "./hear/runs";
import { SFX_NAMES, WORST_FILE, catalogue, check, one, type WorstFile } from "./hear";

// Order 70: the sounds rendered without a speaker (`tools/hear.ts`). First the renderer proved on what can be known exactly; then
// that what it renders is the code's; then the worst cases found in the sloppy runs, rendered again from the real code, none over 1.0
// (clipping). `PLANT=loud` plants a fault (the synth's master eight times louder, as if the page set 1.12 for 0.14): the last test
// must fail on it.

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

describe("what it renders is the code's", () => {
  test("every name of the kit's SfxName and every voice of the page is in the table", async () => {
    const { VOICES } = await import("../src/render/feel");
    expect(SFX_NAMES.length).toBeGreaterThanOrEqual(26);
    const ids = catalogue().map((s) => s.id);
    for (const n of SFX_NAMES) expect(ids.some((id) => id === `kit ${n}` || id.startsWith(`kit ${n} `))).toBe(true);
    for (const n of Object.keys(VOICES)) expect(ids).toContain(`page ${n}`);
  });

  test("the record's copy of the page's react plays every kit sound main.ts plays", () => {
    const main = readFileSync(`${import.meta.dir}/../src/main.ts`, "utf8");
    const named = new Set([...main.matchAll(/sfx\.play\("(\w+)"/g)].map((m) => m[1]));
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

describe("the worst cases (order 70)", () => {
  test("no level's loudest moment in the sloppy runs, and not the encore's tune with its loudest effects, reaches 1.0", async () => {
    const file: WorstFile = JSON.parse(readFileSync(WORST_FILE, "utf8"));
    expect(file.levels.length).toBe(17);
    // On one noise seed here (`bun tools/hear.ts --check` renders four): the suite's time.
    const res = await check(file, process.env.PLANT === "loud", [1]);
    expect(res.length).toBe(18);
    // No limit of voices: everything asked for sums at the master, as the synth does.
    expect(res.filter((r) => r.peak >= 1)).toEqual([]);
  });
});
