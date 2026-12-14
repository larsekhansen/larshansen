import { describe, expect, test } from "bun:test";
import { CLASSIC, DASH, JUMP, LAUNCH, MOVE, PLAYER, TILE, type Feel } from "./config";
import { launch, bounce, createBody, dashStep, stepBody, type Body, type Intent, type World } from "./physics";
import { FEELS, RULES, SNAPPY, without } from "./snappy";
import { ICE } from "./surface";

// Order 71 (ADR 0059): two bodies. The classic one is today's numbers to the bit and every page's unless it asks; the snappy one
// is the classic one with time run 1.25 times faster (its arcs the same shape in space) and his keys answered at once. What the
// world gives him (a throw, a bounce, a push, a ride, the inrun's speed) moves him as it did, in px a step.

const FLOOR = 20 * TILE;
const flat: World = { width: 4000, isSolid: (_c, r) => r >= 20, isOneWay: () => false, rampAt: () => null };
const sky: World = { width: 4000, isSolid: () => false, isOneWay: () => false, rampAt: () => null };
const keys = (o: Partial<Intent> = {}): Intent => ({ left: false, right: false, jumpHeld: false, jumpPressed: false, ...o });
/** The snappy body as order 71 made it: order 89's four rules off (`arc.test.ts` holds what each one changes). */
const BEFORE = without(SNAPPY, RULES);

/** A jump from standing or from a run on the flat: its height, how far it went, and its steps from the press to landing. */
function arc(feel: Feel, o: { run?: boolean; hold?: number; second?: number } = {}) {
  const b = createBody(100, FLOOR, feel);
  if (o.run) b.vx = feel.move.run;
  const x0 = b.x;
  let top = b.y;
  let steps = 0;
  for (let i = 0; i < 400; i++) {
    const second = o.second !== undefined && i === o.second;
    const held = i < (o.hold ?? 40) || (o.second !== undefined && i >= o.second && i < o.second + 40);
    stepBody(b, keys({ right: !!o.run, jumpHeld: held, jumpPressed: i === 0 || second }), flat, { doubleJump: o.second !== undefined });
    top = Math.min(top, b.y);
    steps = i + 1;
    if (i > 0 && b.onGround) break;
  }
  return { height: FLOOR - PLAYER.h - top, far: b.x - x0, steps };
}

/** The highest second jump with the feather (its press at the best step), and the farthest from a run. */
function feather(feel: Feel) {
  let high = 0;
  let far = 0;
  for (let s = 1; s < 40; s++) {
    high = Math.max(high, arc(feel, { second: s }).height);
    far = Math.max(far, arc(feel, { run: true, second: s }).far);
  }
  return { high, far };
}

/** Steps until `done` holds, stepping with `k` on the flat (with a surface, on it). */
function stepsUntil(b: Body, k: Intent, done: (b: Body) => boolean, world: World = flat, surface: typeof ICE | null = null) {
  let n = 0;
  while (!done(b) && n < 999) {
    stepBody(b, k, world, undefined, surface ? { surfaceAt: () => surface } : undefined);
    n++;
  }
  return n;
}

describe("the classic body is today's body", () => {
  test("its numbers are today's constants, the very objects, and a body given it steps as one given none", () => {
    expect(CLASSIC.move).toBe(MOVE);
    expect(CLASSIC.jump).toBe(JUMP);
    expect(CLASSIC.launch).toBe(LAUNCH);
    expect(CLASSIC.dash).toBe(DASH);
    expect([MOVE.run, MOVE.accel, MOVE.decel, MOVE.airAccel, JUMP.speed, JUMP.gravityUp, JUMP.gravityDown, JUMP.cut, JUMP.maxFall, JUMP.coyoteSteps, JUMP.bufferSteps, LAUNCH.steer, DASH.speed, DASH.steps]).toEqual([1.6, 0.22, 0.32, 0.14, 5, 0.26, 0.42, 0.45, 5.5, 10, 6, 0.05, 4.8, 10]);
    expect(FEELS).toEqual({ classic: CLASSIC, snappy: SNAPPY });
    const none = createBody(100, FLOOR);
    const given = createBody(100, FLOOR, CLASSIC);
    for (let i = 0; i < 300; i++) {
      const k = keys({ right: i % 90 < 60, left: i % 90 >= 75, jumpHeld: i % 50 < 20, jumpPressed: i % 50 === 0 });
      stepBody(none, k, flat);
      stepBody(given, k, flat);
      if (i === 120) [none, given].forEach((b) => bounce(b, 6));
      if (i === 200) [none, given].forEach((b) => launch(b, 4, -6));
      expect([given.x, given.y, given.vx, given.vy]).toEqual([none.x, none.y, none.vx, none.vy]);
    }
  });
});

describe("the snappy body: time run 1.25 times faster", () => {
  test("its numbers: the classic ones by its two knobs", () => {
    expect(SNAPPY.move.run).toBe(2);
    expect(SNAPPY.jump.speed).toBe(6.25);
    expect(SNAPPY.jump.gravityUp).toBeCloseTo(0.26 * 1.25 * 1.25, 12);
    expect(SNAPPY.jump.gravityDown).toBeCloseTo(0.42 * 1.25 * 1.25, 12);
    expect(SNAPPY.jump.maxFall).toBe(6.875);
    expect(SNAPPY.jump.cut).toBe(JUMP.cut);
    expect(SNAPPY.jump.coyoteSteps).toBe(10);
    expect(SNAPPY.jump.bufferSteps).toBe(8);
    expect(SNAPPY.launch.steer).toBe(0.0625);
    expect([SNAPPY.dash.speed, SNAPPY.dash.steps]).toEqual([6, 8]);
  });

  test("his arcs keep their shape in space: the held jump, its running reach, the short hop, the feather's, the dash (order 89's hang at the top off)", () => {
    const [c, s] = [CLASSIC, BEFORE].map((f) => arc(f));
    expect(c.height).toBeCloseTo(45.6, 6);
    expect(Math.abs(s.height - 46)).toBeLessThanOrEqual(1);
    expect(Math.abs(s.height - c.height)).toBeLessThanOrEqual(1);
    const [cr, sr] = [CLASSIC, BEFORE].map((f) => arc(f, { run: true }));
    expect(Math.abs(sr.far - 54)).toBeLessThanOrEqual(2);
    expect(Math.abs(sr.far - cr.far)).toBeLessThanOrEqual(2);
    // In fewer steps: a jump from the press to landing, 34 steps for the classic body, 27 for the snappy one.
    expect([c.steps, s.steps]).toEqual([34, 27]);
    const [ch, sh] = [CLASSIC, BEFORE].map((f) => arc(f, { hold: 1 }));
    expect(Math.abs(sh.height - ch.height)).toBeLessThanOrEqual(1);
    const [cf, sf] = [CLASSIC, BEFORE].map(feather);
    expect(Math.abs(cf.high - 91)).toBeLessThanOrEqual(1);
    expect(Math.abs(sf.high - 91)).toBeLessThanOrEqual(2);
    expect(Math.abs(sf.far - cf.far)).toBeLessThanOrEqual(2);
    for (const f of [CLASSIC, SNAPPY]) {
      const b = createBody(100, FLOOR - 40, f);
      const x0 = b.x;
      const y0 = b.y;
      for (let i = 0; i < f.dash.steps; i++) dashStep(b, 1, f.dash.speed, flat);
      expect(b.x - x0).toBeCloseTo(48, 9);
      expect(b.y).toBe(y0);
    }
  });

  test("his keys answer at once: a full run in 2 steps, a stop in 2, a turn in 3 (classic 8, 5, 15); a turn in the air in 6 (classic 23)", () => {
    const ground = (f: Feel) => {
      const b = createBody(100, FLOOR, f);
      const top = stepsUntil(b, keys({ right: true }), (q) => q.vx >= f.move.run - 1e-9);
      const rest = stepsUntil(b, keys(), (q) => Math.abs(q.vx) < 1e-9);
      const t = createBody(100, FLOOR, f);
      t.vx = f.move.run;
      const turn = stepsUntil(t, keys({ left: true }), (q) => q.vx <= -f.move.run + 1e-9);
      const a = createBody(100, 0, f);
      a.onGround = false;
      a.vx = f.move.run;
      const air = stepsUntil(a, keys({ left: true }), (q) => q.vx <= -f.move.run + 1e-9, sky);
      return [top, rest, turn, air];
    };
    expect(ground(CLASSIC)).toEqual([8, 5, 15, 23]);
    expect(ground(SNAPPY)).toEqual([2, 2, 3, 6]);
  });

  test("a jump pressed a little before landing still happens, two steps longer than the classic body's (8 steps of buffer, 6); off an edge the same forgiveness", () => {
    /** The most steps before the landing step a press may come and he still jumps again on landing. */
    const early = (f: Feel) => {
      const drop = () => {
        const b = createBody(100, FLOOR - 120, f);
        b.onGround = false;
        return b;
      };
      const probe = drop();
      let land = 0;
      while (!stepBody(probe, keys(), flat).landed) land++;
      let most = -1;
      for (let n = 0; n <= 12; n++) {
        const b = drop();
        let jumped = false;
        for (let i = 0; i < land + 3 && !jumped; i++) jumped = stepBody(b, keys({ jumpPressed: i === land - n, jumpHeld: i >= land - n }), flat).jumped;
        if (jumped) most = n;
      }
      return most;
    };
    expect(early(SNAPPY) - early(CLASSIC)).toBe(SNAPPY.jump.bufferSteps - CLASSIC.jump.bufferSteps);
    // The press counts as the buffer's first step and the landing step as another: 4 steps before the step he lands in (6 snappy).
    expect([early(CLASSIC), early(SNAPPY)]).toEqual([CLASSIC.jump.bufferSteps - 2, SNAPPY.jump.bufferSteps - 2]);
    // Walked off an edge: the same steps of forgiveness with either body (coyote, ADR 0048: ten steps on the ground's count).
    const edge: World = { width: 4000, isSolid: (c, r) => r >= 20 && c < 10, isOneWay: () => false, rampAt: () => null };
    const latest = (f: Feel) => {
      let most = -1;
      for (let n = 0; n <= 14; n++) {
        const b = createBody(10 * TILE - 6, FLOOR, f);
        let off = -1;
        let jumped = false;
        for (let i = 0; i < 60 && !jumped; i++) {
          if (off < 0 && !b.onGround) off = i;
          jumped = stepBody(b, keys({ right: true, jumpPressed: off >= 0 && i === off + n, jumpHeld: true }), edge).jumped;
        }
        if (jumped) most = n;
      }
      return most;
    };
    expect(latest(SNAPPY)).toBe(latest(CLASSIC));
    expect(latest(CLASSIC)).toBe(CLASSIC.jump.coyoteSteps - 2);
  });

  test("on ice he still slides: grip scales his keys as it scaled the classic body's, a stop five times longer and more than on firm ground", () => {
    for (const f of [CLASSIC, SNAPPY]) {
      const firm = createBody(100, FLOOR, f);
      firm.vx = f.move.run;
      const onFirm = stepsUntil(firm, keys(), (q) => Math.abs(q.vx) < 1e-9);
      const ice = createBody(100, FLOOR, f);
      ice.vx = f.move.run;
      const x0 = ice.x;
      const onIce = stepsUntil(ice, keys(), (q) => Math.abs(q.vx) < 1e-9, flat, ICE);
      expect(onIce).toBeGreaterThanOrEqual(5 * onFirm);
      expect(ice.x - x0).toBeGreaterThan(8);
    }
  });
});

describe("the world is the world's: what it gives him moves him as it did, in px a step (order 89's clock off; `arc.test.ts` holds it on)", () => {
  test("a throw (a cannon's) flies the same path, step for step, whichever body he has; his keys lean on it 1.25 times as hard", () => {
    const paths = [CLASSIC, BEFORE].map((f) => {
      const b = createBody(200, FLOOR, f);
      launch(b, 4, -6);
      const out: number[] = [];
      for (let i = 0; i < 200 && (i === 0 || !b.onGround); i++) {
        stepBody(b, keys(), flat);
        out.push(b.x, b.y);
      }
      return out;
    });
    expect(paths[1]).toEqual(paths[0]);
    const lean = [CLASSIC, BEFORE].map((f) => {
      const b = createBody(200, FLOOR, f);
      launch(b, 4, -6);
      stepBody(b, keys({ left: true }), flat);
      return 4 - b.vx;
    });
    expect(lean[1] / lean[0]).toBeCloseTo(1.25, 9);
  });

  test("a bounce (a sheep, an enemy, a drum) rises as high, and his keys carry him across no faster than the classic run", () => {
    const peaks = [CLASSIC, BEFORE].map((f) => {
      const b = createBody(200, FLOOR, f);
      bounce(b, 7);
      let top = b.y;
      let fastest = 0;
      for (let i = 0; i < 200 && (i === 0 || !b.onGround); i++) {
        stepBody(b, keys({ right: true }), flat);
        top = Math.min(top, b.y);
        fastest = Math.max(fastest, b.vx);
      }
      return { top, fastest };
    });
    expect(peaks[1].top).toBe(peaks[0].top);
    expect(peaks[1].fastest).toBeCloseTo(MOVE.run, 9);
  });

  test("where the world holds his speed (an inrun's ground, no grip; the sledge), his jump is the world's: the classic one's arc", () => {
    const flights = [CLASSIC, SNAPPY, BEFORE].map((f) => {
      const b = createBody(200, FLOOR, f);
      b.vx = 3.8;
      const out: number[] = [];
      for (let i = 0; i < 80 && (i === 0 || !b.onGround); i++) {
        stepBody(b, keys({ jumpHeld: true, jumpPressed: i === 0 }), flat, undefined, i === 0 ? { surfaceAt: () => ({ grip: 0, belt: 4.5, cap: 3.8 }) } : undefined);
        out.push(b.x, b.y);
      }
      return out;
    });
    expect(flights[1]).toEqual(flights[0]);
    // With order 89's rules or without: the world holds his speed there, so the flight stays on the world's clock.
    expect(flights[2]).toEqual(flights[0]);
  });
});
