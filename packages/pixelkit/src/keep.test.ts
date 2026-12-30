import { describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "./config";
import { keep } from "./keep";
import { createBody, stepBody, type Body, type Carrier, type World } from "./physics";
import { SNAPPY } from "./snappy";

// Orders 144 and 148 (ADR 0129): a jump keeps the speed of what it left, for a body that asks for it, and for no other.

const KEEPS = { ...SNAPPY, keep };
/** Open air over a floor at row 40, and a wall from column `wall` on. */
const world = (wall = Infinity): World => ({ width: 1e5, isSolid: (c, r) => r >= 40 || c >= wall, isOneWay: () => false, rampAt: () => null });
const FLOOR = 40 * TILE;

/** What he rides: where it is at a step. */
type Ride = (t: number) => { x: number; y: number };
const at = (ride: Ride, w: number, t: number): Carrier => ({ ...ride(t), w, dx: ride(t).x - ride(t - 1).x, dy: ride(t).y - ride(t - 1).y });
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };

/** Stands on it (his middle `off` from its left end) for `stand` steps, then jumps, held all the way, with `dir` pressed; every step of the jump, till he is on his feet again. */
function jump(ride: Ride, { feel = KEEPS as typeof SNAPPY, dir = 0, w = 64, off = 27, wall = Infinity, stand = 30 } = {}) {
  const b = createBody(ride(0).x + off, ride(0).y, feel);
  const W = world(wall);
  for (let t = 1; t <= stand; t++) stepBody(b, NONE, W, undefined, { carriers: [at(ride, w, t)] });
  const from = { x: b.x, y: b.y, on: b.x - ride(stand).x };
  const seen: { x: number; y: number; v: number }[] = [];
  let t = stand + 1;
  for (; t < stand + 300 && (t === stand + 1 || !b.onGround); t++) {
    const x = b.x;
    stepBody(b, { left: dir < 0, right: dir > 0, jumpHeld: true, jumpPressed: t === stand + 1 }, W, undefined, { carriers: [at(ride, w, t)] });
    seen.push({ x: b.x, y: b.y, v: b.x - x });
  }
  return { b, from, seen, steps: t - 1 - stand, on: b.x - ride(t - 1).x, landed: b.y + PLAYER.h === ride(t - 1).y };
}
const goes = (v: number): Ride => (t) => ({ x: 2000 + Math.round(v * t), y: 300 });
const still = goes(0);

describe("a jump keeps the speed of what it left", () => {
  test("straight up on it he comes down where he stood, whatever it goes at", () => {
    for (const v of [-3, -2, -1.05, -0.45, 0.3, 0.76, 1, 1.8, 2, 2.6, 3]) {
      const j = jump(goes(v));
      expect([v, j.landed, Math.abs(j.on - j.from.on) < 0.01]).toEqual([v, true, true]);
    }
  });

  test("also as it sets off, stops or turns under him", () => {
    const x = (t: number) => (t < 40 ? 0 : t < 55 ? 2 * (t - 40) : t < 60 ? 30 : 30 - 2 * (t - 60));
    const j = jump((t) => ({ x: 2000 + x(t), y: 300 }));
    expect([j.landed, Math.abs(j.on - j.from.on) < 0.01]).toEqual([true, true]);
  });

  test("off its edge the way it goes he comes farther than from still ground, the other way a little shorter", () => {
    const far = (v: number, dir: number, feel = KEEPS as typeof SNAPPY) => {
      const j = jump(goes(v), { feel, dir, off: dir > 0 ? 61 : 3 });
      return Math.abs(j.b.x - j.from.x);
    };
    const ground = far(0, 1);
    expect(far(2, 1)).toBeGreaterThan(ground + 16);
    expect(far(2, 1)).toBeLessThan(ground + 48);
    expect(far(2, -1)).toBeLessThan(ground);
    expect(far(2, -1)).toBeGreaterThan(ground - 24);
  });

  test("leaving it changes his speed over the ground by nothing: no jerk", () => {
    // Without it he stops dead in the air: the two pixels a step it had are gone in one step.
    expect(jump(goes(2)).seen[0].v).toBe(2);
    expect(jump(goes(2), { feel: SNAPPY }).seen[1].v).toBe(0);
    const v = jump(goes(2), { dir: 1, off: 61 }).seen.map((s) => s.v);
    for (let i = 1; i < v.length; i++) expect(Math.abs(v[i] - v[i - 1])).toBeLessThanOrEqual(SNAPPY.move.accel + 0.2);
  });

  test("a lift gives him nothing: he goes as high as from a floor, up or down", () => {
    const top = (vy: number, feel = KEEPS as typeof SNAPPY) => {
      const j = jump((t) => ({ x: 2000, y: 300 + vy * t }), { feel });
      return j.from.y - Math.min(...j.seen.map((s) => s.y));
    };
    for (const vy of [-2, -1, 1, 2]) expect([vy, top(vy)]).toEqual([vy, top(vy, SNAPPY)]);
  });

  test("a wall takes it, and so does being put somewhere else", () => {
    const j = jump(goes(2), { wall: (2144) / TILE });
    expect(j.b.x + PLAYER.w).toBe(2144);
    const b: Body = createBody(2030, 300, KEEPS);
    for (let t = 1; t < 20; t++) stepBody(b, NONE, world(), undefined, { carriers: [at(goes(2), 64, t)] });
    stepBody(b, { ...NONE, jumpHeld: true, jumpPressed: true }, world(), undefined, { carriers: [at(goes(2), 64, 20)] });
    b.x += 500;
    const x = b.x;
    stepBody(b, NONE, world(), undefined, { carriers: [at(goes(2), 64, 21)] });
    expect([b.x, b.kept]).toEqual([x, null]);
  });

  test("two alike that meet in one place (the chairs of a lift): he goes on with the one he left", () => {
    // The other goes the other way, at the same height, and is where his is in one step of the jump; it is asked about first.
    const his = goes(1);
    const other: Ride = (t) => ({ x: 2 * his(42).x - his(t).x, y: his(t).y });
    const b: Body = createBody(his(0).x + 11, his(0).y, KEEPS);
    const go = (t: number, jumps = false) => stepBody(b, { ...NONE, jumpHeld: jumps, jumpPressed: jumps }, world(), undefined, { carriers: t < 31 ? [at(his, 32, t)] : [at(other, 32, t), at(his, 32, t)] });
    const on = b.x - his(0).x;
    for (let t = 1; t <= 30; t++) go(t);
    go(31, true);
    let t = 31;
    while (!b.onGround && t < 90) go(++t);
    expect(t).toBeGreaterThan(42);
    expect([b.y + PLAYER.h, b.x - his(t).x]).toEqual([300, on]);
  });

  test("on still ground, and on what stands still, nothing is different to the last pixel", () => {
    const a = jump(still, { dir: 1 });
    const c = jump(still, { dir: 1, feel: SNAPPY });
    expect(a.seen).toEqual(c.seen);
    expect(FLOOR).toBe(a.b.y + PLAYER.h);
  });

  test("a copy of a body in the air is a body of its own: what looks ahead with one changes nothing for him", () => {
    const b: Body = createBody(2056, 300, KEEPS);
    const go = (q: Body, t: number, jumps = false) => stepBody(q, { ...NONE, right: true, jumpHeld: true, jumpPressed: jumps }, world(), undefined, { carriers: [at(goes(2), 64, t)] });
    for (let t = 1; t < 20; t++) stepBody(b, NONE, world(), undefined, { carriers: [at(goes(2), 64, t)] });
    go(b, 20, true);
    const alone = { ...b };
    for (let t = 21; t < 30; t++) {
      const ahead = { ...b };
      for (let k = 0; k < 5; k++) go(ahead, t + k);
      go(b, t);
      go(alone, t);
      expect([t, b.x, b.kept]).toEqual([t, alone.x, alone.kept]);
    }
  });

  test("a body that has not asked for it never has it", () => {
    const j = jump(goes(2), { feel: SNAPPY });
    expect([j.b.kept, SNAPPY.keep]).toEqual([undefined, undefined]);
  });
});
