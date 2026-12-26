import { afterEach, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { PLAIN, forget, wornIn } from "../alive/dressed";
import "../alive/wardrobe";
import { AT } from "../show/railing";
import { loadLevel } from "./index";

// Order 136: Ekeberg screams as for a star, and he for whom it screams stands on a crag at the last flag. What holds: it grows; at each flag it is over;
// after it nothing on the hill is his; and his own scream is there to be seen by one who does not stop.

afterEach(() => (forget(), void Object.assign(view, { camX: 0, camY: 0, camXf: 0, camYf: 0, reduced: false })));
const HIS = new Set<string>([ENEMY.hotPink, ENEMY.magenta, ENEMY.lime]);
/** How many pixels of his pink, magenta and lime a piece draws at an age. */
function loud(w: ReturnType<typeof wornIn>[number], age: number, t = 400): number {
  Object.assign(view, { w: 4000, h: 4001, reduced: false });
  let n = 0;
  const g = { globalAlpha: 1, fillStyle: "", save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, fillRect: (_x: number, _y: number, a: number, b: number) => void (HIS.has(g.fillStyle) && (n += a * b)) };
  target(g as unknown as CanvasRenderingContext2D);
  w.draw(1000, 1000, age, t, { x: 0, y: 0 });
  return n;
}

describe("the hill screams (order 136)", () => {
  test("one spruce at the first flag, the whole wood at the fifth; and when each is over nothing of his is left in it", async () => {
    const list = wornIn(await loadLevel("ekeberg"));
    await new Promise((done) => setTimeout(done, 50));
    expect(list.map((w) => w.flag)).toEqual([0, 1, 2, 3, 4, 5]);
    const before = list.map((w) => loud(w, -1));
    expect(Math.min(...before)).toBeGreaterThan(40);
    expect(before[4]).toBeGreaterThan(before[0] * 3);
    expect(list.map((w) => loud(w, w.ends))).toEqual([0, 0, 0, 0, 0, 0]);
    expect(list.map((w) => loud(w, PLAIN))).toEqual([0, 0, 0, 0, 0, 0]);
  });

  test("somebody is always a little late: the second lamp and the smallest spruce still scream when the others have stopped", async () => {
    const list = wornIn(await loadLevel("ekeberg"));
    // (The birches and the first spruce have nobody to be late for.)
    for (const [flag, at] of [[1, 30], [4, 50]]) {
      expect(loud(list[flag], at)).toBeGreaterThan(0);
      expect(loud(list[flag], at)).toBeLessThan(loud(list[flag], -1) / 2);
    }
  });

  test("at the last flag it is quiet, he turns, he screams for a second, and in under two seconds he is gone", () => {
    expect(AT.turns - AT.quiet).toBeGreaterThanOrEqual(10);
    expect(AT.goes - AT.screams).toBeGreaterThanOrEqual(60);
    expect(AT.gone).toBeLessThan(120);
  });
});
