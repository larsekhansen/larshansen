import { describe, expect, test } from "bun:test";
import type { Body } from "@larshansen/pixelkit/physics";
import { SLOTTET } from "../levels/slottet";
import { STORTINGET } from "../levels/stortinget";
import { createEnemies, leap, stepEnemies, untilThrow, type EnemyDef } from "./enemies";
import { levelMap } from "./play";

// Order 101 (ADR 0083): an enemy's phase puts it where it would be that many steps on, in everything: a walker's patrol, a flyer's way
// across and its wave, a jumper's leap. A ride made shorter gives what follows it its phase, so he meets it as he did before.

/** Him far off, so no thrower throws. */
const AWAY = { x: -9999, y: -9999, vx: 0, vy: 0 } as unknown as Body;

describe("an enemy's phase (order 101)", () => {
  for (const def of [STORTINGET, SLOTTET]) {
    test(`at ${def.id}, every enemy with a phase of n is, step for step, where it is n steps on without one`, () => {
      const map = levelMap(def);
      // Each level's own phases (order 101's cuts) taken off first.
      const defs = (def.enemies as EnemyDef[]).map((d) => ({ ...d, phase: undefined }));
      const n = 437;
      const plain = createEnemies(defs, map);
      const ahead = createEnemies(
        defs.map((d) => ({ ...d, phase: n })),
        map
      );
      for (let t = 0; t < n; t++) stepEnemies(plain, [], map, t, AWAY);
      for (let t = 0; t < 400; t++) {
        stepEnemies(plain, [], map, t + n, AWAY);
        stepEnemies(ahead, [], map, t, AWAY);
        if (t % 50 !== 0) continue;
        ahead.forEach((e, i) => {
          const o = plain[i];
          expect([e.x, e.y, e.dir]).toEqual([o.x, o.y, o.dir]);
          if (e.def.kind === "jumper") expect(leap(e, t)).toEqual(leap(o, t + n));
          if (e.def.kind === "thrower") expect(untilThrow(e, t)).toBe(untilThrow(o, t + n));
        });
      }
    });
  }

  test("a phase of 0 is no phase", () => {
    const map = levelMap(STORTINGET);
    const defs = (STORTINGET.enemies as EnemyDef[]).map((d) => ({ ...d, phase: undefined }));
    const a = createEnemies(defs, map);
    const b = createEnemies(
      defs.map((d) => ({ ...d, phase: 0 })),
      map
    );
    for (let t = 0; t < 300; t++) {
      stepEnemies(a, [], map, t, AWAY);
      stepEnemies(b, [], map, t, AWAY);
    }
    expect(b.map((e) => [e.x, e.y, e.dir])).toEqual(a.map((e) => [e.x, e.y, e.dir]));
  });
});
