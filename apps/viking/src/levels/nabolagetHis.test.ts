import { afterEach, describe, expect, test } from "bun:test";
import { view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { agesOver, forget } from "../alive/dressed";
import { deltaE, type Rgb } from "../render/fields";
import { INKS, RAMPS, TAKES, eyes, sheet } from "./nabolagetHis";
import type { LevelDef } from "./types";

// Order 136 (ADR 0115): the northern lights of Gamle Oslo are Loki's head until the last flag. What holds: each flag lets go of something and nothing
// of his is left after the last; nothing up there is an invader's colour; and while the plough is awake the sky stands still.

const rgb = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as Rgb;
const chroma = ([r, g, b]: Rgb) => Math.max(r, g, b) - Math.min(r, g, b);
/** How many pixels of a sheet are his (pink, lime, or a hole), and how many are the green. */
function count(state: number, q = 0) {
  let [his, green] = [0, 0];
  for (const n of sheet(236, [state, q, 0]).ink) if (n >= 13 && n <= 18) green++; else if (n) his++;
  return { his, green };
}
afterEach(() => {
  forget();
  Object.assign(view, { w: 217, h: 481, camYf: 0 });
});

describe("the northern lights are his head (order 136)", () => {
  test("each flag lets go of some of him, and after the last nothing of his is left and the green stands over the town", () => {
    const all = Array.from({ length: TAKES.length + 1 }, (_, i) => count(i));
    console.log(all.map((c, i) => `after ${i}: his ${c.his}, green ${c.green}`).join("\n"));
    for (let i = 1; i < all.length; i++) {
      expect(all[i].his, `after flag ${i}`).toBeLessThan(all[i - 1].his);
      expect(all[i].green, `after flag ${i}`).toBeGreaterThan(all[i - 1].green);
    }
    expect(all[0].green).toBe(0);
    expect(all.at(-1)!.his).toBe(0);
  }, 30_000);

  test("nothing up there is an invader's colour: his pink and lime are paler or darker than theirs, by 25 and more, and never as strong", () => {
    const theirs = [ENEMY.hotPink, ENEMY.lime, ENEMY.warning, ENEMY.magenta];
    for (const c of RAMPS.flat()) for (const e of theirs) expect(deltaE(rgb(c), rgb(e)), `${c} and ${e}`).toBeGreaterThanOrEqual(25);
    for (const c of [...RAMPS[0], ...RAMPS[1]]) expect(chroma(rgb(c)), c).toBeLessThan(0.7 * Math.min(chroma(rgb(ENEMY.hotPink)), chroma(rgb(ENEMY.lime))));
    expect(INKS.length).toBe(30);
  });

  test("while the plough is awake nothing in the sky changes: a part on its way waits, and goes on when it is beaten", () => {
    const def = { id: "nabolaget" } as unknown as LevelDef;
    const at = (t: number, raised: (number | null)[], awake = false) => [...agesOver(def, raised, t, awake)];
    expect(at(1000, [900, null])).toEqual([100, -1]);
    expect(at(1010, [900, 1010])).toEqual([110, 0]);
    expect(at(1040, [900, 1010])).toEqual([140, 30]);
    expect(at(1041, [900, 1010], true)).toEqual([140, 30]);
    expect(at(3000, [900, 1010], true)).toEqual([140, 30]);
    expect(at(3010, [900, 1010])).toEqual([150, 40]);
    // A kept run come back: long since.
    forget();
    expect(at(5, [-999, null])[0]).toBeGreaterThan(Math.max(...TAKES));
  });

  test("on the tower he is lower: face to face", () => {
    Object.assign(view, { w: 217, h: 481, camYf: 272 - 481 * 0.592 });
    const low = eyes().y;
    view.camYf -= 240;
    expect(eyes().y).toBeGreaterThan(low + 20);
  });
});
