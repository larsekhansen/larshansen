import { afterEach, describe, expect, test } from "bun:test";
import { sides } from "@larshansen/pixelkit/sfx";
import { PAN, mono, placePan, whereOf } from "./pan";

// Order 119 (ADR 0099, A3.4): the world's named sounds heard where they happen.
describe("sound where it happens (order 119)", () => {
  afterEach(() => void (mono.on = false));

  test("in the middle of the view, the sound as it always was; at its edge, PAN.most to that side; never further", () => {
    expect(whereOf(200, 100, 200)).toBeUndefined();
    expect(whereOf(300, 100, 200)).toEqual({ pan: PAN.most, db: -0 });
    expect(whereOf(100, 100, 200)).toEqual({ pan: -PAN.most, db: -0 });
    expect(whereOf(250, 100, 200)!.pan).toBeCloseTo(PAN.most / 2, 9);
    for (let x = -2000; x <= 2000; x += 37) expect(Math.abs(whereOf(x, 0, 385)?.pan ?? 0)).toBeLessThanOrEqual(PAN.most);
    expect(PAN.most).toBeLessThanOrEqual(0.6);
  });

  test("upright the view is narrower: a thing at its edge is as far to its side as at a wide screen's edge", () => {
    // 390 x 844 shows about 98 art pixels across at 4; 1280 x 800 about 320 at 4.
    expect(whereOf(98, 0, 98)!.pan).toBe(whereOf(320, 0, 320)!.pan);
    expect(whereOf(98 * 0.75, 0, 98)!.pan).toBeCloseTo(whereOf(320 * 0.75, 0, 320)!.pan, 9);
  });

  test("beyond the view's edge a little quieter, PAN.far dB at half a view past it and further; never silent", () => {
    expect(whereOf(300, 100, 200)!.db).toBeCloseTo(0, 9);
    expect(whereOf(350, 100, 200)!.db).toBeCloseTo(-PAN.far / 2, 9);
    expect(whereOf(400, 100, 200)!.db).toBeCloseTo(-PAN.far, 9);
    expect(whereOf(5000, 100, 200)!.db).toBeCloseTo(-PAN.far, 9);
    expect(whereOf(-5000, 100, 200)).toEqual({ pan: -PAN.most, db: -PAN.far });
  });

  test("gently: at the most, the two sides added are within 1 dB of the sound unpanned (a phone's one speaker loses nothing)", () => {
    const [l, r] = sides(PAN.most);
    expect(20 * Math.log10((l + r) / 2)).toBeGreaterThan(-1);
  });

  test("Mono: every named sound and a place's own in the middle; beyond the edge still a little quieter", () => {
    mono.on = true;
    expect(whereOf(300, 100, 200)).toBeUndefined();
    expect(whereOf(400, 100, 200)).toEqual({ pan: 0, db: -PAN.far });
    expect(placePan(0.9)).toBe(0);
    mono.on = false;
    expect(placePan(0.9)).toBeCloseTo(0.9 * PAN.most, 9);
    expect(placePan(-3)).toBe(-PAN.most);
  });

  test("no number, no side: a thing that is not there is heard in the middle", () => {
    expect(whereOf(NaN, 0, 200)).toBeUndefined();
    expect(whereOf(10, 0, 0)).toBeUndefined();
  });
});
