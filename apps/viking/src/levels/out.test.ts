import { expect, test } from "bun:test";
import { newPlay, stepPlay } from "../game/play";
import { SLOTTET } from "./slottet";

// Whoever falls in gets out again (order 151). The chamber under Karl Johan had a ledge with the street right over it: of a hundred and fifty who ran and
// jumped about down there without a plan ninety-eight were there yet after twenty seconds, and one who played it thought that Jump had stopped working.

const rnd = (s: number) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/** Steps till one who has no plan stands on the street again, or `most`. */
function outIn(seed: number, most: number) {
  const r = rnd(seed * 7919 + 13);
  const p = newPlay(SLOTTET);
  Object.assign(p.body, { x: 2100 + r() * 112, y: 418, vx: 0, vy: 0, onGround: true });
  let [dir, turns, holds, gap] = [0, 0, 0, 20];
  for (let i = 0; i < most; i++) {
    if (--turns <= 0) {
      const q = r();
      dir = q < 0.42 ? 1 : q < 0.84 ? -1 : 0;
      turns = 12 + r() * 50;
    }
    const press = holds <= 0 && --gap <= 0;
    if (holds > 0) holds--;
    else if (press) (holds = 8 + r() * 26), (gap = 6 + r() * 40);
    stepPlay(p, { left: dir < 0, right: dir > 0, jumpHeld: holds > 0, jumpPressed: press });
    if (p.body.onGround && p.body.y + 14 <= 369) return i;
  }
  return most;
}

test("whoever falls into the chamber under Karl Johan and jumps about without a plan is soon out of it", () => {
  const most = 1200;
  const all = Array.from({ length: 40 }, (_, k) => outIn(k, most)).sort((a, b) => a - b);
  expect(all.filter((n) => n === most).length).toBeLessThanOrEqual(1);
  expect(all[20]).toBeLessThan(6 * 60);
});
