import { describe, expect, test } from "bun:test";
import { BUDGET, CALM, HOLD, RUNGS, TOP, WINDOW, createLadder } from "./ladder";

// The quality ladder (order 90, ADR 0072, G52): a rung at a time, measured, and never flickering between two.

/** Plays `seconds` of frames `gap` ms apart through the ladder, from `t` (ms); the clock after. */
function play(l: ReturnType<typeof createLadder>, gap: number | ((i: number) => number), seconds: number, t: number): number {
  const n = Math.round((seconds * 1000) / (typeof gap === "number" ? gap : 1000 / 60));
  for (let i = 0; i < n; i++) {
    const g = typeof gap === "number" ? gap : gap(i);
    t += g;
    l.frame(g, t);
  }
  return t;
}

describe("the quality ladder (order 90)", () => {
  test("five rungs, the game as drawn at the top; the least-noticed go first", () => {
    expect(RUNGS.length).toBe(5);
    expect(TOP).toBe(4);
    expect(RUNGS[3]).toBe("the air");
    expect(RUNGS[0]).toBe("the fewest depth canvases");
  });

  test("a phone that keeps up stays at the top, and one frame in a hundred late moves nothing", () => {
    const l = createLadder();
    play(l, (i) => (i % 100 === 50 ? 45 : 1000 / 60), 60, 0);
    expect(l.rung).toBe(TOP);
    expect(l.moves.length).toBe(0);
  });

  test("a phone at 30 frames a second steps down one rung at a time, each held at least HOLD", () => {
    const l = createLadder();
    play(l, 1000 / 30, 30, 0);
    expect(l.rung).toBe(0);
    expect(l.moves.map((m) => m.to)).toEqual([3, 2, 1, 0]);
    for (let i = 1; i < l.moves.length; i++) expect(l.moves[i].at - l.moves[i - 1].at).toBeGreaterThanOrEqual(HOLD);
    for (const m of l.moves) expect(m.p95).toBeGreaterThan(BUDGET);
  });

  test("a rung down that is enough: the ladder stays there, then climbs back once calm for CALM", () => {
    const l = createLadder();
    // Late at the top; then, as soon as a rung has gone, on time and calm.
    let t = 0;
    while (l.rung === TOP) t = play(l, 25, 0.5, t);
    expect(l.rung).toBe(3);
    t = play(l, 1000 / 60, (CALM - 1000) / 1000, t);
    expect(l.rung).toBe(3);
    t = play(l, 1000 / 60, 4, t);
    expect(l.rung).toBe(TOP);
  });

  test("it never flickers: a rung up that is too much comes back down, and the next try waits twice as long", () => {
    const l = createLadder();
    let t = 0;
    // A phone that keeps up at rung 3 and not at 4: over a long play, the climbs back to 4 grow rarer.
    for (let k = 0; k < 400; k++) t = play(l, l.rung === TOP ? 25 : 1000 / 60, 0.5, t);
    const ups = l.moves.filter((m) => m.to > m.from).map((m) => m.at);
    expect(ups.length).toBeGreaterThan(1);
    for (let i = 2; i < ups.length; i++) expect(ups[i] - ups[i - 1]).toBeGreaterThan(ups[i - 1] - ups[i - 2]);
    // Never a move sooner than HOLD after the one before.
    for (let i = 1; i < l.moves.length; i++) expect(l.moves[i].at - l.moves[i - 1].at).toBeGreaterThanOrEqual(HOLD);
    // Two hundred seconds: four climbs at most, the rest held.
    expect(ups.length).toBeLessThanOrEqual(5);
  });

  test("the window starts again after frames that do not count", () => {
    const l = createLadder();
    let t = play(l, 30, ((WINDOW - 10) * 30) / 1000, 0);
    l.restart();
    t = play(l, 30, ((WINDOW - 10) * 30) / 1000, t);
    expect(l.rung).toBe(TOP);
  });

  test("a ladder started low (the address held it) climbs from there", () => {
    const l = createLadder(1);
    play(l, 1000 / 60, 40, 0);
    expect(l.rung).toBeGreaterThan(1);
  });
});
