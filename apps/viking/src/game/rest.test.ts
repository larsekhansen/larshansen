import { describe, expect, test } from "bun:test";
import { BEAT, LOW, SETTLE, createRest, type Screen } from "./rest";

// Idle screens rest (order 90, ADR 0072, G53): which screen asks what.

const at = (screen: Screen, moving = false, camX = 10, camY = 20, x = 100, y = 50) => ({ screen, moving, camX, camY, x, y });

describe("the rest (order 90)", () => {
  test("a level being played, the mound and a scene on its way draw every frame", () => {
    for (const s of ["play", "maze", "away"] as const) {
      const r = createRest();
      for (let i = 0; i < 100; i++) expect(r(at(s))).toBe(0);
    }
  });

  test("the map rests at LOW once he and the camera have stood SETTLE frames with nothing of the page's moving", () => {
    const r = createRest();
    const got = Array.from({ length: SETTLE + 5 }, () => r(at("map")));
    expect(got.slice(0, SETTLE - 1).every((v) => v === 0)).toBe(true);
    expect(got.at(-1)).toBe(LOW);
    // He moves: every frame again at once, and SETTLE more before resting.
    expect(r(at("map", false, 10, 20, 101))).toBe(0);
    expect(r(at("map", false, 10, 20, 101))).toBe(0);
    // The camera moves, or something of the page's own (a walk to a click, the name fading): the same.
    for (let i = 0; i < SETTLE; i++) r(at("map", false, 10, 20, 101));
    expect(r(at("map", false, 10, 20, 101))).toBe(LOW);
    expect(r(at("map", false, 11, 20, 101))).toBe(0);
    expect(r(at("map", true, 11, 20, 101))).toBe(0);
  });

  test("a card over a level draws at LOW once it has stood, though the world behind it moves", () => {
    const r = createRest();
    let last = 0;
    for (let i = 0; i < SETTLE + 2; i++) last = r(at("card", true, i, i, i, i));
    expect(last).toBe(LOW);
  });

  test("the pause and the broken card: a frame a second once the picture stands; a camera still easing keeps every frame", () => {
    const r = createRest();
    for (let i = 0; i < 40; i++) expect(r(at("halt", false, i))).toBe(0);
    let last = 0;
    for (let i = 0; i < SETTLE + 1; i++) last = r(at("halt", false, 40));
    expect(last).toBe(BEAT);
    // Out of the pause, into play: every frame at once.
    expect(r(at("play", false, 40))).toBe(0);
  });
});
