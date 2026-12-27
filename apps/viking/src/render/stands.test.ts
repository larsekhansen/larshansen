import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { stands } from "../game/framewalk";
import { newPlay } from "../game/play";
import { BUILT, ENCORE_STOP, loadLevel } from "../levels/index";
import { keepsRoom } from "./pad";

// The view stands where it will stand (order 128, #451). The camera leaves room for the pad's buttons, and the pad said it was up only as
// a frame was drawn, after that frame's camera: so every stepped picture of a phone was taken 45 to 70 CSS px too low, and a visitor's
// first frames slid up by as much, at every place whose file was still on its way as he went in.

/** The iPhone's and the Android's screens, both ways up. */
const PHONES: [number, number, number][] = [
  [390, 844, 3],
  [844, 390, 3],
  [360, 800, 3],
  [800, 360, 3]
];

describe("the view stands where it will stand", () => {
  test("a still picture and thirty live frames agree, at every place's start, both ways up", async () => {
    let lifted = 0;
    for (const { id } of [...BUILT, ENCORE_STOP]) {
      const def = await loadLevel(id);
      const p = newPlay(def, { feather: false, pole: false });
      p.body.feel = SNAPPY;
      for (const phone of PHONES) {
        const { still, live, bare } = stands(p, phone, 30);
        const off = Math.hypot(live.x - still.x, live.y - still.y);
        expect(off, `${id} at ${phone.join(" ")}`).toBeLessThan(0.5);
        if (Math.abs(still.y - bare) > 20) lifted++;
      }
    }
    // The pad matters to it: most places stand well over where they would with no pad up.
    expect(lifted).toBeGreaterThan(20);
  });

  test("the page asks the pad before it puts the camera anywhere at once", () => {
    // `main.ts` cannot run without a page: its camera's first lines are read. The page itself is measured in a browser
    // (`tools/review/o128/after.md`).
    const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    const camera = main.slice(main.indexOf("function camera("), main.indexOf("const shake = "));
    const asked = camera.indexOf('if (snap && mode === "scene") inHand(scene.play);');
    expect(asked).toBeGreaterThan(0);
    // Before the bar is measured (it folds as a level is on) and before the room is asked for.
    expect(asked).toBeLessThan(camera.indexOf("header.getBoundingClientRect()"));
    expect(asked).toBeLessThan(camera.indexOf("at = room(at, cam"));
  });

  test("the room is kept while the buttons are up and under the pause, not under a level's other cards", () => {
    expect(keepsRoom({ on: true, level: true })).toBe(true); // in a level
    expect(keepsRoom({ on: true, level: false })).toBe(true); // on the map
    expect(keepsRoom({ on: false, level: true })).toBe(true); // paused
    expect(keepsRoom({ on: false, level: false })).toBe(false); // a card, a file on its way
  });
});
