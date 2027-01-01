import { afterAll, beforeEach, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { newPlay, stepPlay } from "../game/play";
import { LOKI_STEPS, type Loki } from "../game/loki";
import { ENCORE } from "../levels/encore";
import { lokiFrame } from "../render/loki";
import { createFront } from "./front";

// The front row (order 157, ADR 0158): drawn, and nothing but drawn.

const was = { ...view, g: ctx() };
beforeEach(() => void Object.assign(view, { w: 181, h: 391, reduced: false }));
afterAll(() => (front.leave(), target(was.g), void Object.assign(view, { w: was.w, h: was.h, reduced: was.reduced, camX: was.camX })));
const HANDS = { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1];
const LAST = ENCORE.last!;
const front = createFront({ ruffle() {} });

/** From the start to the right, the view after him as the camera has it, more or less. */
function walk(steps: number, hands: (x: number) => typeof HANDS) {
  const p = newPlay(ENCORE);
  front.visit(p);
  for (let k = 0; k < steps; k++) {
    stepPlay(p, hands(p.body.x));
    // (And the lean the view has to whoever is looked at, `company.leans`.)
    view.camX = Math.max(0, p.body.x + PLAYER.w / 2 + 22 - view.w / 2 + (front.looked === null ? 0 : Math.max(0, Math.min(60, front.looked + 20 - p.body.x - view.w / 2))));
    front.step(p);
  }
  return p;
}

test("they stand under the edge of the stage, off it and apart, and he stands beside them before he sits", () => {
  expect(LAST.floor - 30).toBeGreaterThanOrEqual(ENCORE.boss ? 12 * TILE : 0);
  expect(LAST.chairs[1] - LAST.chairs[0]).toBeGreaterThan(22);
  expect(LAST.perch - LAST.chairs[1]).toBeGreaterThan(18);
});

test("he is there first, and looks a while, and has sat down by the time the show begins, for one who runs; and for one who stands and watches he sits down too", () => {
  const p = walk(400, (x) => ({ ...HANDS, right: x < 300 }));
  const s = front.state;
  expect(s.seen).toBeGreaterThan(0);
  expect(s.hops - s.seen).toBeGreaterThan(44);
  expect((p.boss!.state as Loki).phase).not.toBe("asleep");
  walk(600, (x) => ({ ...HANDS, right: x < 200 }));
  expect(front.state.hops).toBeGreaterThan(front.state.seen + 150);
});

test("Loki looks at them as he speaks and as he poses, whichever side of him they are, and as a piece comes off: there first, and then at the viking", () => {
  const p = newPlay(ENCORE);
  const s = p.boss!.state as Loki;
  const look = (phase: Loki["phase"], age: number, hits = 0) => lokiFrame(Object.assign(s, { phase, since: 1000, hits }), 1000 + age);
  const says = [["waking", 60, 0], ["pose", 10, 0], ["pose", 40, 1], ["reel", 50, 1]] as const;
  front.leave();
  const today = says.map(([a, b, c]) => look(a, b, c));
  front.visit(p);
  says.forEach(([a, b, c], k) => expect(look(a, b, c)).not.toBe(today[k]));
  const after = look("reel", LOKI_STEPS.reel - 6, 1);
  const strut = look("strut", 20, 1);
  front.leave();
  // And where he only fights, and when he has turned to the viking, he is as he always was; and without them, all of it.
  expect([look("reel", LOKI_STEPS.reel - 6, 1), look("strut", 20, 1)]).toEqual([after, strut]);
  expect(says.map(([a, b, c]) => look(a, b, c))).toEqual(today);
});

test("when it is over nobody sits there, and another level never knew", () => {
  const p = newPlay(ENCORE);
  front.visit(p);
  expect([LAST.house.at, typeof LAST.house.draw]).toEqual([327, "function"]);
  front.leave();
  expect([LAST.house.at, LAST.house.draw, LAST.house.quiet]).toEqual([null, null, false]);
});
