import { expect, test } from "bun:test";
import { carrierAt, carrierPeriod, carrierShown, rides } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { SHIELD_RULES } from "./shield";
import { scenes } from "../render/uprightframe";
import { NONE, look, notched, shotOf } from "./framewalk";
import { newPlay, stepPlay } from "./play";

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

test("nor a jump on a ride that goes along, which he goes along with (order 148): the view follows the ride, and does not rise", async () => {
  const wrong: string[] = [];
  let jumped = 0;
  for (const { id, def } of await scenes()) {
    const bare = { ...def, enemies: [], cannons: [], hazards: [], zones: [], grounds: undefined };
    for (const [i, d] of def.carriers.entries()) {
      // The first moment of its round when it goes sideways and level the whole of the jump.
      const at = (t: number) => (carrierShown(d, t) ? carrierAt(d, t) : null);
      const level = (t: number) => Array.from({ length: 13 }, (_, k) => [at(t + 10 * k), at(t + 10 * k + 10)]).every(([a, b]) => a && b && a.y === b.y && Math.abs(b.x - a.x) > 5);
      const from = Array.from({ length: Math.ceil(carrierPeriod(d) / 20) }, (_, k) => 600 + 20 * k).find(level);
      if (from === undefined) continue;
      for (const [w, h, dpr] of PHONES) {
        // Twice: he stands and rides, and he jumps. The view's height is the same in both, step for step.
        const [rode, jumps] = [false, true].map((up) => {
          const p = newPlay(bare, { pole: true, shield: SHIELD_RULES, hasShield: true, feel: SNAPPY });
          const s = shotOf(w, h, dpr, "", notched(w, h), !!def.closer);
          p.t = from;
          Object.assign(p.body, { x: at(from)!.x + d.w / 2 - PLAYER.w / 2, y: at(from)!.y - PLAYER.h, onGround: true });
          const ys: number[] = [];
          for (let k = -70; k < 45; k++) {
            stepPlay(p, { left: false, right: false, jumpHeld: up && k >= 0 && k < 40, jumpPressed: up && k === 0 });
            look(s, p);
            if (k >= 0) ys.push(s.cam!.y);
          }
          return { ys, on: rides(d, p.t, p.body), name: s.name };
        });
        if (!rode.on || !jumps.on) continue;
        jumped++;
        const most = Math.max(...jumps.ys.map((y, k) => Math.abs(y - rode.ys[k])));
        if (most > 0.5) wrong.push(`${id} ride ${i}, ${rode.name}: ${most.toFixed(1)} pixels`);
      }
    }
  }
  expect(wrong).toEqual([]);
  expect(jumped).toBeGreaterThan(60);
}, 30_000);
