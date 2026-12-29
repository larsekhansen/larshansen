import { expect, test } from "bun:test";
import { BJORVIKA } from "../levels/bjorvika";
import { numberless, playMoves, walk } from "./bot";
import { newPlay } from "./play";

// Every number in the play is a number (order 145, #443 item 5). `playMoves`, which every test that follows a route goes through, asks on its way
// and the careless player (`tools/review/sloppy.ts`) with it: here, that they would notice.

test("a number that is not one is found by its name, wherever in the play it stands, and one that never comes is not", () => {
  const p = newPlay(BJORVIKA);
  expect(numberless(p)).toBeNull();
  p.enemies[1].x = NaN;
  expect(numberless(p)).toBe("enemies.1.x");
  p.enemies[1].x = Infinity;
  expect(numberless(p)).toBeNull();
});

test("a run with a shot that is nowhere stops there and says so", () => {
  const p = newPlay(BJORVIKA);
  const run = () => playMoves(p, [walk(p.body.x + 200)], { max: 40 });
  run();
  p.shots.push({ x: NaN, y: 0, vx: 0, vy: 0, from: 0, born: p.t } as unknown as (typeof p.shots)[number]);
  expect(run).toThrow(/^bjorvika, step \d+: shots\.0\.x is not a number$/);
});
