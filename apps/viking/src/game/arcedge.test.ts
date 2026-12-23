import { describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { createBody, stepBody, type Body, type Intent, type World } from "@larshansen/pixelkit/physics";
import { SNAPPY } from "@larshansen/pixelkit/snappy";

// The ledge's lift at the float's edge (order 123, #309 item 6). The kit's `round` (`packages/pixelkit/src/assist.ts`) lifts him onto a
// ledge only if his feet have been as high as its top since he left the ground, with 1e-6 px of slack for what a float's sums leave
// (`peak` reached by steps of 0.26 px is seldom the top to the last bit). Held here, in the viking page's suite, so the kit and the front
// page are untouched: a peak a hair above the top (under the slack) still lifts him; one past the slack, as order 89's 304.5, does not.
const keys = (o: Partial<Intent> = {}): Intent => ({ left: false, right: false, jumpHeld: false, jumpPressed: false, ...o });
/** A ledge from column 10, its top at y 304, over a pit (order 89's `pillar` in the kit's `arc.test.ts`). */
const rows = Array.from({ length: 30 }, (_, r) => (r < 19 ? "" : ".".repeat(10) + "###"));
const pillar: World = { width: 40 * TILE, isSolid: (c, r) => (r >= rows.length ? true : rows[r]?.[c] === "#"), isOneWay: () => false, rampAt: () => null };
/** His right side a pixel short of the ledge, his feet 2 px under its top, falling and moving right; his feet at most `peak` this flight. */
function fall(peak: number) {
  const b: Body = createBody(0, 0, SNAPPY);
  Object.assign(b, { x: 10 * TILE - PLAYER.w - 1, y: 306 - PLAYER.h, vx: 2, vy: 0.5, onGround: false, peak: peak - PLAYER.h });
  for (let i = 0; i < 6; i++) stepBody(b, keys({ right: true }), pillar);
  return { feet: b.y + PLAYER.h, onGround: b.onGround };
}

describe("the ledge's lift at the float's edge (order 123)", () => {
  test("a peak within 1e-6 px under the top (as sums of small steps leave it) lifts him; one past it does not", () => {
    for (const hair of [0, 1e-9, 1e-7, 9e-7, 304 - (304 - 0.1 - 0.2 + 0.3)]) expect(fall(304 + hair)).toEqual({ feet: 304, onGround: true });
    for (const past of [2e-6, 1e-5, 0.5]) expect(fall(304 + past).feet).toBeGreaterThan(304);
  });
});
