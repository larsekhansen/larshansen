import { describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { placeBody, type Body } from "@larshansen/pixelkit/physics";
import { BJORVIKA } from "../levels/bjorvika";
import { HOLMENKOLLEN } from "../levels/holmenkollen";
import { SHOT, createEnemies, stepEnemies, untilThrow, type EnemyDef, type Shot } from "./enemies";
import { levelMap, newPlay, stepPlay } from "./play";

// A shot aimed where he will be (`lead`) is worked out from his speed. At just the shot's own speed that divided by nothing, and past it, right
// under or over the thrower, it took the root of less than nothing: a shot that is not anywhere, which drawing threw on (order 125's find).

/** The shot a straight, leading thrower facing left throws at one `dx`, `dy` pixels from it who moves at `vx`. */
function thrownAt(dx: number, dy: number, vx: number): Shot {
  const def = (BJORVIKA.enemies as EnemyDef[]).find((e) => e.kind === "thrower" && e.straight && e.lead)!;
  const map = levelMap(BJORVIKA);
  const [e] = createEnemies([def], map);
  let t = 0;
  while (untilThrow(e, t) !== 0) t++;
  const shots: Shot[] = [];
  stepEnemies([e], shots, map, t, { x: e.x + dx, y: e.y + dy, vx, vy: 0 } as unknown as Body);
  expect(shots.length).toBe(1);
  return shots[0];
}

describe("a shot aimed where he will be", () => {
  test("is thrown somewhere, at its own speed, however fast he goes", () => {
    const lost: string[] = [];
    for (let dx = -150; dx <= -72; dx += 13)
      for (const dy of [-60, -20, 0, 20, 60])
        for (let vx = -6; vx <= 6; vx += 0.25) {
          const s = thrownAt(dx, dy, vx);
          if (!(Math.abs(Math.hypot(s.vx, s.vy) - SHOT.fast) < 1e-9)) lost.push(`${dx}, ${dy} at ${vx}: ${s.vx}, ${s.vy}`);
        }
    expect(lost).toEqual([]);
  });

  test("at just the shot's own speed it goes where it goes a hair under it", () => {
    for (const vx of [-SHOT.fast, SHOT.fast])
      for (const dy of [-60, 0, 60]) {
        const at = thrownAt(-100, dy, vx);
        const under = thrownAt(-100, dy, vx * (1 - 1e-7));
        expect(at.vx).toBeCloseTo(under.vx, 1);
        expect(at.vy).toBeCloseTo(under.vy, 1);
      }
  });
});

// Order 146 (#129, "fix it"): Holmenkollen's second snowball kid stands in the hollow under the jump. A shot was gone wherever it was lower
// than the slope at its x, and there it was from the step it was thrown, so nothing had ever left that hand (order 10; found in order 59 and
// kept in `game/faults.test.ts` until Lars had answered). A slope takes a shot that comes down onto it, as a ledge does.
describe("a shot and a slope", () => {
  const KID = 5;
  test("Holmenkollen's kid under the jump throws as the others do: the ball flies, is met, and hurts", () => {
    for (const side of [-1, 1]) {
      const p = newPlay(HOLMENKOLLEN, { pole: true });
      const kid = p.enemies[KID];
      expect(kid.def).toMatchObject({ kind: "thrower", look: "kid", r: 24 });
      p.enemies.forEach((e, i) => i !== KID && (e.alive = false));
      placeBody(p.body, kid.x + side * 3 * TILE - PLAYER.w / 2, kid.y);
      // It stands under the inrun's slope.
      expect(p.map.rampAt(kid.x + 3)).toBeLessThan(kid.y - 4 * TILE);
      let flown = 0;
      let hurt = false;
      for (let n = 0; n < 2 * (kid.def.period ?? 170) + 5 && !hurt; n++) {
        hurt = stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false }).hurt;
        if (p.shots.some((s) => s.by === KID)) flown++;
      }
      expect(flown).toBeGreaterThan(20);
      expect(hurt).toBe(true);
    }
  });

  test("one that comes down onto a slope is gone there, and none goes through it", () => {
    const map = levelMap(HOLMENKOLLEN);
    const [x0, y0] = map.ramps[0].points[0];
    const [x1] = map.ramps[0].points[map.ramps[0].points.length - 1];
    for (let x = x0 + 8; x < x1 - 8; x += 40)
      for (const [vx, vy] of [[0, 0.5], [0, 4], [1.9, 0], [-1.9, 0], [3, 0.5], [-3, 0.5]]) {
        const shots: Shot[] = [{ x, y: map.rampAt(x)! - 12, vx, vy, born: 0 } as Shot];
        for (let t = 1; t < 90 && shots.length; t++) {
          stepEnemies([], shots, map, t, { x: -999, y: y0, vx: 0, vy: 0 } as unknown as Body);
          for (const s of shots) expect(s.y + SHOT.h / 2).toBeLessThan((map.rampAt(s.x) ?? Infinity) + 0.001);
        }
        expect(shots.length).toBe(0);
      }
  });
});
