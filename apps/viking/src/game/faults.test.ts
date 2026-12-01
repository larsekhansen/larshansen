import { describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { placeBody } from "@larshansen/pixelkit/physics";
import { HOLMENKOLLEN } from "../levels/holmenkollen";
import { WINDUP, windingUp } from "./enemies";
import { newPlay, stepPlay, type PlayIntent } from "./play";

// Faults found and kept as they are until Lars says (order 59). Lars has not played, and every run file must stay byte-identical,
// so a fault in the rules is not mended by an order that may change nothing he plays: it is written down here as today's
// behaviour, with the mend beside it, and asked in `docs/games/handbook/for-lars.md` and `conversations.md`. When he answers,
// apply the mend (or not), turn the test round (or delete it), and say which run files changed.

const idle: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };

describe("a fault kept until Lars says", () => {
  // Holmenkollen's second snowball kid (`ENEMIES[5]`: column J + 22, row 24, in the hollow under the jump) winds up for its full
  // second and throws, with the throw's sound, but its snowball is gone in the very step it is thrown, so nothing ever leaves its
  // hand. A shot stops where it meets a slope (`map.rampAt`), and the shots' hit test in `game/enemies.ts` asks only whether the
  // shot is lower than the slope at its x, never whether it came down onto it: the kid stands under the inrun, so every shot is
  // "under the slope" at once. Since the level was built (order 10, PR #50); found in order 59
  // (`apps/viking/tools/review/o59/kids.md`). No other thrower in the game is under a slope.
  //
  // The one-line mend (`game/enemies.ts`, the shots' `hit`): count a slope only when the shot came down onto it this step,
  //   (ramp !== null && s.y + SHOT.h / 2 >= ramp && s.y + SHOT.h / 2 - s.vy <= ramp)
  // where it reads `(ramp !== null && s.y + SHOT.h / 2 >= ramp)`. With it the kid's snowballs fly and hurt as the other kids' do
  // (tried on a scratch copy in order 59).
  test("A FAULT KEPT UNTIL LARS SAYS: Holmenkollen's kid under the jump winds up and throws, and nothing leaves its hand", () => {
    const KID = 5;
    for (const side of [-1, 1]) {
      const p = newPlay(HOLMENKOLLEN, { pole: true });
      const kid = p.enemies[KID];
      expect(kid.def).toMatchObject({ kind: "thrower", look: "kid", r: 24 });
      // Only the kid acts; he stands still on its ground three tiles to one side, well inside its reach.
      p.enemies.forEach((e, i) => i !== KID && (e.alive = false));
      placeBody(p.body, kid.x + side * 3 * TILE - PLAYER.w / 2, kid.y);
      // The inrun's slope stands over it: that is the whole of the fault.
      expect(p.map.rampAt(kid.x + 3)).toBeLessThan(kid.y - 4 * TILE);
      let throws = 0;
      let wound = 0;
      for (let n = 0; n < 2 * (kid.def.period ?? 170) + 5; n++) {
        if (windingUp(kid, p.t + 1)) wound++;
        const ev = stepPlay(p, idle);
        expect(ev.hurt).toBe(false);
        if (!ev.thrown.includes(KID)) continue;
        throws++;
        // Thrown, and gone in the same step: no shot of its own is in the air.
        expect(p.shots.filter((s) => s.by === KID)).toEqual([]);
      }
      expect(throws).toBe(2);
      expect(wound).toBeGreaterThanOrEqual(2 * WINDUP);
    }
  });
});
