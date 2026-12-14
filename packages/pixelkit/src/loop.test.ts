import { afterEach, describe, expect, test } from "bun:test";
import { STEP_MS } from "./config";
import { createLoop } from "./scene";

// Order 78 (G83, ADR 0061): an error in a step or a draw does not stop the loop. The screen's frames are a stand-in, lent only while a
// test runs; the console's error is counted, and taken back after.

const g = globalThis as Record<string, unknown>;
let frames: ((now: number) => void)[] = [];
const keep = { raf: g.requestAnimationFrame, error: console.error };
afterEach(() => {
  g.requestAnimationFrame = keep.raf;
  console.error = keep.error;
});

describe("the loop goes on after an error (order 78, G83)", () => {
  test("a step that throws once: written to the console once, handed to the page, and the loop and its steps go on", () => {
    frames = [];
    g.requestAnimationFrame = (f: (now: number) => void) => (frames.push(f), frames.length);
    const errors: unknown[] = [];
    console.error = (e: unknown) => void errors.push(e);
    const failed: unknown[] = [];
    let steps = 0;
    let draws = 0;
    const loop = createLoop(
      () => {
        steps++;
        if (steps === 3) throw new Error("a broken step");
      },
      () => {
        draws++;
        if (draws === 2) throw new Error("a broken draw");
      },
      (e) => failed.push(e)
    );
    loop.start();
    let now = 1000;
    frames.shift()!(now);
    // Ten frames of a 60 Hz screen: each asks for the next, whatever threw in it.
    for (let i = 0; i < 10; i++) {
      expect(frames.length).toBe(1);
      now += STEP_MS;
      frames.shift()!(now);
    }
    expect(frames.length).toBe(1);
    expect(steps).toBe(10);
    expect(draws).toBe(10);
    expect(errors.map((e) => (e as Error).message)).toEqual(["a broken draw", "a broken step"]);
    expect(failed.length).toBe(2);
  });

  test("an error that comes on every step is written once, and the page hears of each", () => {
    frames = [];
    g.requestAnimationFrame = (f: (now: number) => void) => (frames.push(f), frames.length);
    const errors: unknown[] = [];
    console.error = (e: unknown) => void errors.push(e);
    let failed = 0;
    const loop = createLoop(
      () => {
        throw new Error("always");
      },
      () => {},
      () => failed++
    );
    loop.start();
    let now = 0;
    frames.shift()!(now);
    for (let i = 0; i < 5; i++) frames.shift()!((now += STEP_MS));
    expect(errors.length).toBe(1);
    expect(failed).toBe(5);
    expect(frames.length).toBe(1);
  });
});

// Order 90 (ADR 0072): two things a page may ask of the loop, and nothing changes for a page that asks neither (the front page).
// The screen's frames and the timers are stand-ins, a 60 Hz screen and a clock the test moves.
describe("the loop's record and its rest (order 90, #206, G53)", () => {
  const keepTimers = { set: globalThis.setTimeout, clear: globalThis.clearTimeout, now: performance.now };
  afterEach(() => {
    globalThis.setTimeout = keepTimers.set;
    globalThis.clearTimeout = keepTimers.clear;
    performance.now = keepTimers.now;
  });
  /** A pretended screen and clock: frames come every 1000/60 ms while one is asked for; timers fire when the clock passes them. */
  function screen() {
    let asked: ((now: number) => void) | null = null;
    let timers: { at: number; f: () => void; id: number }[] = [];
    let id = 0;
    let now = 0;
    g.requestAnimationFrame = (f: (now: number) => void) => ((asked = f), 1);
    globalThis.setTimeout = ((f: () => void, ms: number) => (timers.push({ at: now + ms, f, id: ++id }), id)) as unknown as typeof setTimeout;
    globalThis.clearTimeout = ((n: number) => void (timers = timers.filter((t) => t.id !== n))) as unknown as typeof clearTimeout;
    performance.now = () => now;
    return {
      /** Runs the screen for `ms`: each vsync, the timers due fire, then the frame asked for, if any. */
      run(ms: number) {
        for (const end = now + ms; now < end; ) {
          now += 1000 / 60;
          for (const t of timers.filter((x) => x.at <= now)) (timers = timers.filter((x) => x !== t)), t.f();
          const f = asked;
          asked = null;
          f?.(now);
        }
      },
      get pending() {
        return !!asked || timers.length > 0;
      }
    };
  }

  test("without `rest` every screen frame is drawn and asks for the next, as before; the draw is handed the frame's time unclamped", () => {
    const s = screen();
    const raws: number[] = [];
    let steps = 0;
    const loop = createLoop(() => steps++, (_a, elapsed, raw) => raws.push(raw) && expect(elapsed).toBe(Math.min(100, raw)));
    loop.start();
    s.run(1000);
    expect(raws.length).toBeGreaterThanOrEqual(59);
    expect(steps).toBeGreaterThanOrEqual(58);
    // A stall of a quarter of a second: the steps catch up at most five (the clamp, as before), the draw is told 250 ms.
    loop.frame(1000 + 250 + 1000 / 60);
    expect(Math.round(raws.at(-1)!)).toBe(250);
  });

  test("a page at rest draws at the rate it asks, and every wake gives the next frame at once", () => {
    const s = screen();
    let draws = 0;
    let steps = 0;
    let wait = 0;
    const loop = createLoop(
      () => steps++,
      () => draws++,
      undefined,
      () => wait
    );
    loop.start();
    s.run(1000);
    expect(draws).toBeGreaterThanOrEqual(59); // full rate
    draws = steps = 0;
    wait = 1000 / 15 - 1000 / 120; // a low rate (the viking page's `LOW`): a frame each 4 of the screen's
    s.run(2000);
    expect(draws).toBeGreaterThanOrEqual(29);
    expect(draws).toBeLessThanOrEqual(31);
    // The game's time is kept: the steps that fell due between frames are taken at the next, four a frame.
    expect(steps).toBeGreaterThanOrEqual(118);
    draws = 0;
    wait = Infinity; // nothing moves: no frame until woken
    s.run(2000);
    expect(draws).toBeLessThanOrEqual(1);
    expect(s.pending).toBe(false);
    draws = steps = 0;
    loop.wake();
    s.run(1000 / 60);
    expect(draws).toBe(1);
    // The two seconds rested are not stepped: the frame a wake (a press) brings takes a step at most, as at the full rate.
    expect(steps).toBeLessThanOrEqual(1);
    // A wake while a frame is already asked for asks for no second one.
    wait = 0;
    loop.wake();
    loop.wake();
    s.run(1000);
    expect(draws).toBe(1 + 60);
  });

  test("a wake before the loop is started (a stepped page, a file that came first) asks for nothing", () => {
    const s = screen();
    let draws = 0;
    const loop = createLoop(
      () => {},
      () => draws++,
      undefined,
      () => 0
    );
    loop.wake();
    s.run(500);
    expect(draws).toBe(0);
    expect(s.pending).toBe(false);
  });
});
