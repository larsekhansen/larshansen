import { describe, expect, test } from "bun:test";
import type { Body } from "@larshansen/pixelkit/physics";
import { BJORVIKA } from "../levels/bjorvika";
import { SHOT, createEnemies, stepEnemies, untilThrow, type EnemyDef, type Shot } from "./enemies";
import { levelMap } from "./play";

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
