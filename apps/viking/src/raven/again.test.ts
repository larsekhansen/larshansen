import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { newPlay, stepPlay, type Play } from "../game/play";
import { AGAIN, NABOLAGET } from "../levels/nabolaget";
import { TALK } from "../page/said";
import { createAgain } from "./again";

// The lane behind the church, once (order 154, ADR 0147): he is stopped in the middle of a step, and when the page goes there is a black bird on the next flag,
// for one who runs and for one who stands; and all of it is only laid over the level.

const HANDS = { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1];
const RUNS = { ...HANDS, right: true };
const was = { ...view };
beforeEach(() => void Object.assign(view, { w: 181, h: 391, reduced: false }));
afterAll(() => (AGAIN.begins(newPlay(NABOLAGET), false), void Object.assign(view, was)));
const GROUND = AGAIN.stone.y + 16;
const FLAG = 2;

/** The scene over the level, with a page that only counts, from where he stands at `x`. */
function laid(o: { x?: number; ready?: boolean; p?: Play } = {}) {
  const p = o.p ?? newPlay(NABOLAGET, { feel: SNAPPY, pole: true });
  const x = o.x ?? 1330;
  Object.assign(p.body, { x: x - PLAYER.w / 2, y: GROUND - PLAYER.h, vx: 0, vy: 0, onGround: true }), Object.assign(p.lastGround, { x, bottom: GROUND });
  AGAIN.begins(p, true);
  const voices: (number | null)[] = [];
  const back: (number | undefined)[] = [];
  const sounds: number[] = [];
  let hushed = 0;
  let [at, told, open] = [-1, 0, false];
  const over = {
    ready: o.ready ?? true,
    get open() { return open; },
    get at() { return at; },
    look() {}, begin() { open = true; at = -1; again.turned(-1); }, press() { if (++at >= TALK.length) { again.closing(); open = false; } else again.turned(at); }, step: () => false, held: () => ({ left: false, right: false }), leave() { open = false; }
  };
  const again = createAgain({ sound: (parts) => void sounds.push(parts.length), hush: () => void hushed++, mute() {}, say() {}, lang: () => "en", over, told: () => void told++, still: false, voices: (n) => void voices.push(n), back: (i) => void back.push(i) });
  again.visit(p);
  const step = (hands = HANDS) => {
    if (over.open) return;
    stepPlay(p, hands);
    again.step(p, () => null);
  };
  const till = (f: () => boolean, hands: typeof HANDS | (() => typeof HANDS) = HANDS, most = 1200) => {
    let n = 0;
    while (n < most && !f()) (step(typeof hands === "function" ? hands() : hands), n++);
    return n;
  };
  /** Runs, and hops what stands in his way. */
  const runs = () => ({ ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround && p.body.vx < 0.5 });
  const state = () => again.state as { phase: string; bird: { x: number; y: number }; n: number };
  return { p, again, over, step, till, runs, state, voices, back, sounds, hushed: () => hushed, told: () => told, him: () => p.body.x + PLAYER.w / 2 };
}
const talked = (s: ReturnType<typeof laid>) => {
  s.till(() => s.over.open, s.runs);
  for (let k = 0; k <= TALK.length; k++) s.over.press();
};

describe("he is stopped", () => {
  test("just past the first stone, on the ground and on his feet, and nothing of his run is left", () => {
    const s = laid();
    s.till(() => s.over.open, s.runs);
    expect(s.over.open).toBe(true);
    expect(s.him()).toBeGreaterThanOrEqual(AGAIN.opens);
    expect(s.him()).toBeLessThan(AGAIN.opens + 40);
    expect([s.p.body.onGround, s.p.body.vx, s.p.dash]).toEqual([true, 0, null]);
    expect(s.p.body.y + PLAYER.h).toBe(GROUND);
    expect(s.told()).toBe(0);
  });
  test("not in the air: one who jumps, a few steps on, and before the flag", () => {
    const s = laid({ x: 1412 });
    s.till(() => s.over.open, () => ({ ...RUNS, jumpHeld: true, jumpPressed: s.p.body.onGround && s.him() > 1414 }), 300);
    expect([s.over.open, s.p.body.onGround]).toEqual([true, true]);
    expect(s.him()).toBeGreaterThan(AGAIN.opens + 20);
    expect(s.him()).toBeLessThan(AGAIN.late);
  });
  test("nor on top of the second stone, nor in a dash", () => {
    const s = laid();
    Object.assign(s.p.body, { x: 93 * 16 + 8 - PLAYER.w / 2, y: AGAIN.stone.y - PLAYER.h });
    s.till(() => s.over.open, HANDS, 30);
    expect([s.over.open, s.p.body.onGround]).toEqual([false, true]);
    const d = laid({ x: 1400 });
    d.p.dash = { left: 5 } as never;
    d.again.step(Object.assign(d.p, { t: d.p.t }), () => null);
    expect(d.over.open).toBe(false);
  });
  test("there is nobody in the lane, nor is there as he goes on; and the cat past the flag is where it was", () => {
    const ever = newPlay(NABOLAGET);
    const s = laid();
    const there = (p: Play) => p.enemies.filter((e) => e.x > 79 * 16 && e.x < 99 * 16).length;
    expect(there(ever)).toBe(2);
    expect(there(s.p)).toBe(0);
    for (let k = 0; k < 400; k++) stepPlay(s.p, HANDS);
    expect(there(s.p)).toBe(0);
    expect(s.p.enemies.length).toBe(ever.enemies.length);
    expect(s.p.enemies.filter((e) => e.x > 99 * 16).length).toBe(ever.enemies.filter((e) => e.x > 99 * 16).length);
  });
  test("not without a picture to show: past the flag the level is as ever, the raven in his places, and it is still to be told", () => {
    const s = laid({ ready: false });
    s.till(() => s.state().phase === "none", s.runs);
    expect(s.him()).toBeGreaterThan(AGAIN.late);
    expect([s.told(), s.back, s.voices.at(-1)]).toEqual([0, [undefined], null]);
  });
});

describe("whichever way he comes, from the last roof", () => {
  type Hands = typeof HANDS;
  const ways: Record<string, (p: Play, k: number) => Hands> = {
    "runs, and hops what stands in his way": (p) => ({ ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround && p.body.vx < 0.5 }),
    "hops all the way": (p) => ({ ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround }),
    "small hops": (p, k) => ({ ...RUNS, jumpHeld: k % 9 < 3, jumpPressed: p.body.onGround && k % 9 === 0 }),
    dashes: (p, k) => ({ ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround && p.body.vx < 0.5, dash: k % 50 === 0 }) as Hands,
    "dashes and hops": (p, k) => ({ ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround, dash: k % 40 === 20 }) as Hands,
    "stops before the stone, and goes on": (p, k) => (p.body.x > 1360 && k % 300 < 200 ? HANDS : { ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround && p.body.vx < 0.5 }),
    "goes back, and comes again": (p, k) => (k > 60 && k < 130 ? { ...HANDS, left: true } : { ...RUNS, jumpHeld: true, jumpPressed: p.body.onGround && p.body.vx < 0.5 })
  };
  for (const [how, hands] of Object.entries(ways))
    test(how, () => {
      const s = laid();
      Object.assign(s.p.body, { x: 1216 - PLAYER.w / 2, y: 128 - PLAYER.h });
      let k = 0;
      let dashed = 0;
      s.till(() => (s.p.dash && dashed++, s.over.open), () => hands(s.p, k++), 1500);
      if (how.includes("dash")) expect(dashed).toBeGreaterThan(10);
      expect(s.over.open).toBe(true);
      expect(s.him()).toBeGreaterThanOrEqual(AGAIN.opens);
      expect(s.him()).toBeLessThan(AGAIN.late);
      expect([s.p.body.onGround, s.p.body.vx, s.p.dash, s.p.hearts]).toEqual([true, 0, null, 3]);
      // And out again, the same way: the bird is on the flag before he is by it.
      for (let n = 0; n <= TALK.length; n++) s.over.press();
      s.till(() => s.state().phase === "flag" || s.him() > AGAIN.late + 8, () => hands(s.p, k++), 1500);
      expect(s.state().phase).toBe("flag");
    });
});

describe("what he hears", () => {
  test("one voice of the music till he is stopped, none while they talk, and nothing at all under the first word", () => {
    const s = laid();
    expect(s.voices).toEqual([1]);
    s.till(() => s.over.open, s.runs);
    expect(s.voices).toEqual([1, 0]);
    const input = { pressed: () => false };
    s.again.wait(input);
    expect(s.hushed()).toBe(0);
    s.over.press();
    s.again.wait(input);
    expect(s.hushed()).toBe(1);
    s.over.press();
    s.again.wait(input);
    expect(s.hushed()).toBe(1);
  });
  test("the raven's voice under each of his own lines, and under none of the viking's", () => {
    const s = laid();
    s.till(() => s.over.open, s.runs);
    const by: boolean[] = [];
    for (const _ of TALK) {
      const was = s.sounds.length;
      s.over.press();
      by.push(s.sounds.length > was);
    }
    expect(by).toEqual(TALK.map((l) => l.who !== "viking"));
  });
  test("and it comes back with him, a voice at a time, whole by the church's tower", () => {
    const s = laid();
    talked(s);
    s.till(() => s.state().phase === "flag", s.runs);
    expect(s.voices).toEqual([1, 0, 1, 2]);
    s.p.raisedAt[FLAG + 1] = s.p.t;
    s.till(() => s.state().phase === "done", s.runs);
    s.step();
    expect(s.voices).toEqual([1, 0, 1, 2, null]);
  });
});

describe("the raven on the next flag", () => {
  const flag = NABOLAGET.ravens!.perches[AGAIN.to].flag!;
  test("for one who runs at once: off the stone after him, past him, and sitting there before he is", () => {
    const s = laid();
    talked(s);
    expect(s.told()).toBe(1);
    expect(s.state().phase).toBe("stone");
    expect(s.state().bird).toEqual({ x: AGAIN.stone.x, y: AGAIN.stone.y });
    s.till(() => s.state().phase === "flies", RUNS, 30);
    expect(s.state().phase).toBe("flies");
    s.till(() => s.state().bird.x > s.him(), s.runs);
    const over = s.p.body.y - s.state().bird.y;
    expect(over).toBeGreaterThan(0);
    expect(over).toBeLessThan(28);
    s.till(() => s.state().phase === "flag", s.runs);
    expect(s.him()).toBeLessThan(s.p.flags[flag].x - 30);
    expect(s.state().bird.x).toBeCloseTo(s.p.flags[flag].x + 1, 0);
    s.till(() => s.state().phase === "done", s.runs);
    expect(s.back).toEqual([AGAIN.to]);
  });
  test("for one who stands: he waits a little, flies, and the view looks on to where he sits", () => {
    const s = laid();
    talked(s);
    const n = s.till(() => s.state().phase === "flies");
    expect(n).toBeGreaterThan(30);
    expect(n).toBeLessThan(60);
    s.till(() => s.state().phase === "flag");
    expect(s.again.looked).toBeCloseTo(s.p.flags[flag].x + 1, 0);
    expect(s.back).toEqual([]);
  });
  test("a life lost after it: the raven is the level's, and nothing is told again", () => {
    const s = laid();
    talked(s);
    s.p.lives--;
    s.step();
    expect([s.state().phase, s.back.length, s.told()]).toEqual(["done", 1, 1]);
    s.till(() => false, s.runs, 200);
    expect(s.over.open).toBe(false);
  });
});

test("laid over the level: every other time it is the level as it was, to the last enemy", () => {
  const a = newPlay(NABOLAGET);
  const b = newPlay(NABOLAGET);
  AGAIN.begins(b, false);
  expect(b.enemies.map((e) => [e.x, e.y, e.home])).toEqual(a.enemies.map((e) => [e.x, e.y, e.home]));
  expect(NABOLAGET.ravens!.call).toBeUndefined();
});
