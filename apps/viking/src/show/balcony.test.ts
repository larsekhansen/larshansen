import { beforeEach, describe, expect, test } from "bun:test";
import { AT, CLEAR, FADES, NEAR, PATIENCE, WAVES, begin, paceOf, state, step } from "./balcony";

// Order 131 (ADR 0110): Loki on the palace balcony. A near miss, not a meeting: he is seen waving, he sees who comes, and he is behind his
// curtain before anyone is near him, however fast. What he looks like is for the pictures; when he goes is held here.

const HIS = { x: 3645, y: 192 };
/** The view's right edge runs this far ahead of him at a run (upright, order 130). */
const AHEAD = 160;
/** Comes from `from` at `speed(step)` a step; what the show's clock was at each step, and how near he was. */
function comes(from: number, speed: (n: number) => number, ahead = AHEAD) {
  begin();
  const out: { n: number; x: number; a: number }[] = [];
  let x = from;
  for (let n = 0; x < HIS.x + 60 && n < 3000; n++) {
    x += speed(n);
    step(n, HIS.x + 6 < x + ahead, { x, y: 242 }, HIS.x, HIS.y);
    out.push({ n, x, a: state.a });
  }
  return out;
}
const WALKS: [string, (n: number) => number][] = [
  ["a run", () => 2],
  ["a run in the classic body", () => 1.9],
  ["a dash whenever he may", (n) => (n % 40 < 10 ? 4.8 : 2)],
  ["a dash just as he is seen", (n) => (n > 80 && n < 91 ? 4.8 : 2)]
];

beforeEach(begin);

describe("he waves from the balcony (order 131)", () => {
  test("and before the raven is on him too, who is quicker than any of them, whoever stands and looks (order 151)", () => {
    for (let n = 0; n < 60; n++) step(n, true, { x: 3540, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.back);
    let left = 28;
    for (let n = 60; left > 0; n++) (state.soon = --left), step(n, true, { x: 3540, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.gone - 5);
    begin();
    expect(state.soon).toBe(Infinity);
  });
  for (const [name, speed] of WALKS)
    test(`${name}: he is seen waving, sees who it is, and is gone before anyone is near`, () => {
      const walk = comes(3372, speed);
      const seen = walk.filter((w) => HIS.x + 6 < w.x + AHEAD);
      expect(seen.filter((w) => w.a < 0).length).toBeGreaterThanOrEqual(WAVES - 1);
      expect(walk.filter((w) => w.a >= 0 && w.a < AT.back).length).toBeGreaterThanOrEqual(5);
      expect(walk.filter((w) => w.a >= AT.stuck && w.a < AT.gone).length).toBeGreaterThanOrEqual(4);
      for (const w of walk) if (Math.abs(HIS.x - w.x) < CLEAR) expect(w.a, `at ${Math.round(w.x)}`).toBeGreaterThanOrEqual(AT.gone - 5);
    });

  test("one who stands and looks from far off sees him wave a good while; then he has seen him all the same", () => {
    for (let n = 0; n <= PATIENCE - 1; n++) step(n, true, { x: HIS.x - NEAR - 60, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeLessThan(0);
    for (let n = PATIENCE; n < PATIENCE + 200; n++) step(n, true, { x: HIS.x - NEAR - 60, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.still);
  });

  test("once a visit: he does not come out again, and a new visit begins again", () => {
    comes(3372, () => 2);
    for (let n = 3000; n < 3400; n++) step(n, true, { x: 3400, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.still);
    step(0, true, { x: 3400, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeLessThan(0);
  });

  test("already up there when it is first drawn, or out of the picture half way: there is nobody", () => {
    step(0, true, { x: HIS.x + 4, y: HIS.y - 14 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.still);
    begin();
    for (let n = 0; n < 30; n++) step(n, true, { x: HIS.x - 120, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThan(0);
    step(200, true, { x: HIS.x - 300, y: 242 }, HIS.x, HIS.y);
    expect(state.a).toBeGreaterThanOrEqual(AT.still);
  });

  test("the clock hurries for no more than five times its pace, and never goes slower than its own", () => {
    expect(paceOf(0, 400, 2)).toBe(1);
    expect(paceOf(0, 1, 4.8)).toBe(5);
    expect(FADES).toBeLessThan(AT.gone);
  });
});
