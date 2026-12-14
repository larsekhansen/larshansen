import { describe, expect, test } from "bun:test";
import { BUCKETS, bucketOf, count, createRecord, line, middleOf, percentile, summary, tally } from "./record";

// The game's own record of its frames (order 90, ADR 0072, G51, #206): counts in buckets, read back as percentiles.

describe("the record of frames (order 90)", () => {
  test("a bucket holds its time: a quarter of a ms under 100, 10 ms under 2 s, one for longer", () => {
    for (const ms of [0, 0.1, 8.3, 16.7, 16.9, 33.4, 99.9, 100, 150, 1999, 2000, 60000]) {
      const b = bucketOf(ms);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(BUCKETS);
      const width = ms < 100 ? 0.25 : ms < 2000 ? 10 : Infinity;
      if (width < Infinity) expect(Math.abs(middleOf(b) - ms)).toBeLessThanOrEqual(width / 2);
    }
    expect(bucketOf(60000)).toBe(BUCKETS - 1);
  });

  test("a 60 Hz screen with one stall: the percentiles, the worst unclamped, the shares late", () => {
    const t = tally();
    for (let i = 0; i < 999; i++) count(t, 1000 / 60, 6, 1);
    count(t, 450, 30, 5);
    const s = summary(t);
    expect(s.frames).toBe(1000);
    expect(Math.abs(s.p50 - 16.67)).toBeLessThan(0.2);
    expect(Math.abs(s.p99 - 16.67)).toBeLessThan(0.2);
    // A stall the loop clamps to 100 ms is counted as it was (#206).
    expect(s.worst).toBe(450);
    expect(s.over20).toBeCloseTo(0.001, 6);
    expect(s.over33).toBeCloseTo(0.001, 6);
    expect(Math.abs(s.draw50 - 6)).toBeLessThan(0.2);
    expect(s.steps).toBeCloseTo(1.004, 6);
  });

  test("a phone dropping every other frame reads late at the 95th percentile, and its line says so", () => {
    const t = tally();
    for (let i = 0; i < 100; i++) count(t, i % 2 ? 33.3 : 16.7, 12);
    const s = summary(t);
    expect(s.p95).toBeGreaterThan(33);
    expect(s.over20).toBeCloseTo(0.5, 6);
    expect(s.over33).toBe(0);
    expect(line("Akershus", s, "draw")).toBe("Akershus: 100 · 16.6 / 33.4 / 33.4 / 33.3 ms · 50 % / 0 % · draw 12.1 / 12.1 ms");
  });

  test("an empty tally reads nought, and the percentile of nothing is nought", () => {
    expect(summary(tally()).p95).toBe(0);
    expect(percentile(new Uint32Array(BUCKETS), 0, 0.5)).toBe(0);
  });

  test("places in the order first played, each its own", () => {
    const r = createRecord();
    count(r.at("akershus", "Akershus"), 16, 5);
    count(r.at("kart", "T-banen"), 17, 4);
    count(r.at("akershus", "Akershus"), 18, 5);
    expect([...r.places.keys()]).toEqual(["akershus", "kart"]);
    expect(r.places.get("akershus")!.t.frames).toBe(2);
  });
});
