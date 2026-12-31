import { describe, expect, test } from "bun:test";
import { DEAF, TELLS, createTurning } from "./turning";
import { OVER_LEVEL } from "./turns";

// How the page over the level is turned (order 153, ADR 0144): the first moment is his run's, not the page's.

describe("the page over the level is turned", () => {
  const n = OVER_LEVEL.length;
  test("at once, by one press each, and is over by the one after the last picture", () => {
    const t = createTurning(n);
    t.begin(1000);
    let now = 1000 + DEAF.least;
    for (let i = 1; i < n; i++) (expect(t.press((now += 20))).toBe("turned"), expect(t.at).toBe(i));
    expect(t.press(now + 20)).toBe("over");
  });
  test("by nothing in the first moment, nor by one who goes on hammering; and never deaf for long", () => {
    for (const beat of [60, 90, 140, 200, 300]) {
      const t = createTurning(n);
      t.begin(0);
      let first = 0;
      for (let now = 10; !first && now < 5000; now += beat) if (t.press(now) !== "deaf") first = now;
      expect(first).toBeGreaterThanOrEqual(DEAF.most);
      expect(first).toBeLessThan(DEAF.most + beat);
    }
    const t = createTurning(n);
    t.begin(0);
    expect([t.press(100), t.press(DEAF.least - 20), t.press(DEAF.least - 20 + DEAF.pause)]).toEqual(["deaf", "deaf", "turned"]);
  });
  test("with a small mark on the first picture for one who waits, till it is turned, and never again", () => {
    const t = createTurning(n);
    t.begin(0);
    for (let k = 1; k < TELLS; k++) expect(t.tells()).toBe(false);
    expect([t.tells(), t.tells(), t.tells()]).toEqual([true, true, true]);
    expect(t.press(5000)).toBe("turned");
    expect(t.tells()).toBe(false);
    t.back(null);
    expect([t.at, t.tells()]).toEqual([0, false]);
    t.begin(9000);
    expect(t.tells()).toBe(false);
  });
  test("back, by the history: to the picture before, and at the first it stays there", () => {
    const t = createTurning(n);
    t.begin(0);
    for (const now of [3000, 3001, 3002]) t.press(now);
    t.back(1);
    expect(t.at).toBe(1);
    t.back(null);
    expect(t.at).toBe(0);
    expect(t.press(3003)).toBe("turned");
    t.back(99);
    expect(t.at).toBe(n - 1);
  });
  test("opened again it begins from the first", () => {
    const t = createTurning(n);
    t.begin(0);
    t.press(5000);
    t.begin(6000);
    expect(t.at).toBe(0);
    expect(t.press(6001)).toBe("deaf");
  });
});
