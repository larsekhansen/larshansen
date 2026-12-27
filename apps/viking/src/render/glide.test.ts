import { afterEach, describe, expect, test } from "bun:test";
import { view } from "@larshansen/pixelkit/paint";
import { RISE } from "../alive/midground";
import { PACE, come, comes, footAt, type Come } from "../alive/comes";
import type { LevelDef } from "../levels/types";
import { glideOn, left } from "./glide";

// Between two whole pixels (order 138, ADR 0117): a far canvas is drawn on whole pixels and moved by what is left. On the way up or down that
// is what is left of the layer's own place, so it goes as smoothly as its share says; at rest what it always was, so a still picture stays.

const def = { id: "test", art: {} } as unknown as LevelDef;
const was = { ...view };
afterEach(() => void (Object.assign(view, was), (RISE.now = 0), glideOn(def, 100, 0, 0, 0, true)));

/** The camera from row 100 up `by` rows a frame: where a canvas of the layer at `f` lies on the screen each frame, its drawing and its move. */
function climb(f: number, by: number, frames: number): number[] {
  Object.assign(view, { reduced: false, k: 5, dpr: 3 });
  const canvas = { f, off: 0, nth: -1 };
  const out: number[] = [];
  glideOn(def, 100, 0, 0, 1000 / 60, true);
  for (let n = 0; n < frames; n++) {
    const cam = 100 - n * by;
    Object.assign(view, { camYf: cam, camY: Math.floor(cam) });
    RISE.now = 100 - cam;
    glideOn(def, cam, 0, 0, 1000 / 60, n === 0);
    // The layer is drawn at a world row less the camera's, lifted by its share in whole pixels.
    out.push(200 - view.camY - Math.round((1 - f) * RISE.now) - left(canvas));
  }
  return out;
}

describe("a far layer between two whole pixels (order 138)", () => {
  test("goes its own share each frame of the way up, and never back", () => {
    for (const f of [0.12, 0.2, 0.4, 0.6, 0.8]) {
      const rows = climb(f, 0.37, 80);
      // After the few frames in which it leaves where it lay at rest.
      for (let n = 14; n < rows.length; n++) expect(Math.abs(rows[n] - rows[n - 1] - 0.37 * f), `the layer at ${f}, frame ${n}`).toBeLessThan(0.02);
    }
  });
  test("at rest lies where it always has: by what is left of the street's row", () => {
    const canvas = { f: 0.2, off: 0, nth: -1 };
    Object.assign(view, { camYf: 90.4, camY: 90, reduced: false });
    RISE.now = 9.6;
    for (let n = 0; n < 40; n++) glideOn(def, 90.4, 0, 0, 1000 / 60, n === 0), left(canvas);
    expect(left(canvas)).toBeCloseTo(0.4, 6);
  });
  test("with reduced motion, and for the street and what is nearer, nothing is changed", () => {
    Object.assign(view, { camYf: 90.4, camY: 90, reduced: true });
    glideOn(def, 90.4, 0, 0, 1000 / 60, false);
    expect(left({ f: 0.2, off: 0, nth: -1 })).toBeCloseTo(0.4, 6);
    view.reduced = false;
    for (const f of [1, 1.5]) expect(left({ f, off: 0, nth: -1 })).toBeCloseTo(0.4, 6);
  });
});

describe("what comes into the sky with the view's height (order 138)", () => {
  test("comes over its steps, and at once at a start, after a gap and with reduced motion", () => {
    view.reduced = false;
    const k = come();
    // A picture of one step: there or not.
    glideOn(def, 100, 0, 0, 1000 / 60, true);
    expect([comes(k, "a", 1, 8, 30), comes(k, "a", 0, 9, 30)]).toEqual([1, 0]);
    glideOn(def, 100, 0, 0, 1000 / 60, false);
    expect(comes(k, "a", 0, 10, 30)).toBe(0);
    expect(comes(k, "a", 1, 11, 30)).toBeCloseTo(1 / 30, 6);
    for (let t = 12; t < 45; t++) comes(k, "a", 1, t, 30);
    expect(comes(k, "a", 1, 45, 30)).toBe(1);
    // Drawn twice in one step it stands.
    expect(comes(k, "a", 0, 45, 30)).toBe(1);
    expect(comes(k, "a", 0, 400, 30)).toBe(0);
    expect(comes(k, "b", 1, 401, 30)).toBe(1);
    view.reduced = true;
    expect(comes(k, "b", 0, 402, 30)).toBe(0);
  });
  test("a lamp far off goes over a step of the street under it, and does not hop; in a picture of one step it stands there", () => {
    view.reduced = false;
    const feet = new Map<number, Come>();
    glideOn(def, 100, 0, 0, 1000 / 60, true);
    expect([footAt(feet, 1, 200), footAt(feet, 1, 160)]).toEqual([200, 160]);
    const rows: number[] = [];
    for (let n = 0; n < 20; n++) glideOn(def, 100, 0, 0, 1000 / 60, false), rows.push(footAt(feet, 1, 200));
    expect(rows.slice(0, 3)).toEqual([163, 166, 169]);
    expect(rows.at(-1)).toBe(200);
    // Out of the picture for a while: it stands where it should when it is seen again.
    for (let n = 0; n < 20; n++) glideOn(def, 100, 0, 0, 1000 / 60, false);
    expect(footAt(feet, 1, 100)).toBe(100);
    expect(PACE.on).toBe(true);
  });
});
