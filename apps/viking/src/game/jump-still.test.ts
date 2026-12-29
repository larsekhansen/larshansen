import { expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { SHIELD_RULES } from "./shield";
import { scenes } from "../render/uprightframe";
import { NONE, look, notched, shotOf } from "./framewalk";
import { newPlay } from "./play";

// Lars (#133): "the background bobbed up and down very agressively with the player jumping." Order 138 had the far layers stand still upright.
// On its side the camera itself went with every jump, 5 to 10 pixels, and 36 at a level's end: it let the buttons' room go as he rose clear of
// them (order 146, `held` in `frame.ts`). A plain jump on the spot moves the view by nothing, on every screen. `PLANT=bob` is the fault.

const PHONES: [number, number, number][] = [
  [360, 780, 3],
  [780, 360, 3],
  [844, 390, 3],
  [667, 375, 2]
];
/** A plain jump: 46 pixels up and down again in this many steps. */
const AIR = 31;
const over = (t: number) => (t < AIR ? 46 * (1 - ((t - AIR / 2) / (AIR / 2)) ** 2) : 0);

test("a plain jump on the spot moves the view by nothing, wherever he stands", async () => {
  const wrong: string[] = [];
  for (const { id, def } of await scenes()) {
    const p = newPlay(def, { pole: true, shield: SHIELD_RULES, hasShield: true });
    const { map: m, body: b } = p;
    const stands = (c: number, r: number) => m.isSolid(c, r) && !m.isWater(c, r - 1) && (m.rampAt(c * TILE + TILE / 2) ?? Infinity) >= r * TILE && [1, 2, 3, 4].every((k) => !m.isSolid(c, r - k));
    for (const [w, h, dpr] of PHONES)
      for (const safe of [NONE, notched(w, h)])
        for (let c = 2; c < m.cols - 1; c += c > m.cols - 24 ? 3 : 17) {
          const r = Array.from({ length: m.rows }, (_, k) => k).find((k) => k > 2 && stands(c, k));
          if (r === undefined) continue;
          const s = shotOf(w, h, dpr, "", safe, !!def.closer);
          const y = r * TILE - PLAYER.h;
          Object.assign(b, { x: c * TILE, y, vx: 0, vy: 0, facing: 1, onGround: true });
          for (let i = 0; i < 90; i++) look(s, p);
          const at = s.cam!.y;
          let most = 0;
          for (let t = 1; t < AIR + 40; t++) {
            Object.assign(b, { y: y - Math.max(0, over(t)), vy: t < AIR ? over(t - 1) - over(t) : 0, onGround: t >= AIR });
            look(s, p);
            most = Math.max(most, Math.abs(s.cam!.y - at));
          }
          if (most > 0.5) wrong.push(`${id}, ${s.name}: ${most.toFixed(1)} pixels at ${c},${r}`);
        }
  }
  expect(wrong).toEqual([]);
}, 30_000);
