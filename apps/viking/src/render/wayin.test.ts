import { describe, expect, test } from "bun:test";
import { STORY } from "../game/story";
import { writes } from "./letters";
import { BAND, CLOSE_ART, EASE, FADE, OUT, SKIP, close, standFor, wrap } from "./wayin";

// The way in (order 108, ADR 0090): the story's words, every one, in beats; only the skip's label is new.

describe("the way in tells the story's own words", () => {
  for (const lang of ["en", "nb"] as const)
    test(`${lang}: each line broken where the screen needs, never a word changed, at any width`, () => {
      const s = STORY[lang];
      for (const line of [s.title, ...s.opening])
        for (const w of [60, 120, 240, 480, 960, 4000]) {
          const rows = wrap([line], 1, w);
          expect(rows.join(" ")).toBe(line);
        }
    });

  test("the skip's label in both languages, in the game's letters", () => {
    for (const label of [SKIP.en, SKIP.nb, STORY.en.onward, STORY.nb.onward]) for (const ch of label) expect(writes(ch)).toBe(true);
  });
});

describe("its pace", () => {
  test("left alone, every beat stands a few seconds, and the whole way in is over in under half a minute", () => {
    for (const lang of ["en", "nb"] as const) {
      const s = STORY[lang];
      const beats = [s.title, ...s.opening].map((l) => standFor(l.split(/\s+/).length));
      for (const b of beats) expect(b).toBeGreaterThanOrEqual(2 * 60);
      expect(beats.reduce((a, b) => a + b, 0) + OUT + EASE).toBeLessThan(30 * 60);
    }
    expect(FADE).toBeLessThan(20);
  });
});

describe("its picture", () => {
  test("close (two of the world's pixels a pixel) where the room allows, the world's own where it does not", () => {
    // An upright phone at a ratio of 3 (k 5): 390 CSS px across, about 640 of room under the bar.
    expect(close(390 * 3, 640 * 3, 200 * 3, false, 5)).toBe(2);
    // A desktop at 1 (k 4): the left half of 1280 is too narrow for the picture at twice the size.
    expect(close(620, 680, 200, true, 4)).toBe(1);
    // No room under it: the world's own.
    expect(close(390 * 3, 300 * 3, 200 * 3, false, 5)).toBe(1);
    expect(CLOSE_ART).toBeGreaterThanOrEqual(76);
    expect(BAND.ground).toBeLessThan(BAND.h);
  });
});
