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
