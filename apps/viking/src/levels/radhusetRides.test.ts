import { describe, expect, test } from "bun:test";
import { carrierAt, rides } from "@larshansen/pixelkit/carrier";
import { TILE, type Feel } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { createBody, type Body } from "@larshansen/pixelkit/physics";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { playMoves } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { leavingSoon } from "../render/feel";
import { RADHUSET } from "./radhuset";
import { BELLS, CARILLON, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, LOW_BELLS, RIDE, RIDES, SWING } from "./radhusetRides";
import { RADHUSET_ROUTE } from "./routes/radhuset";
import type { View } from "./types";
import { stepThen, type Waits } from "./waits";

// Order 148 (ADR 0130): Rådhuset's rides wait for him. Every ride and bell of the level is one thing for the page and for every play of it; a
// play has where they are in its own state and puts them there as each of its steps begins.

const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const G = 48 * TILE;
const state = (p: Play) => p.grounds!.state as Waits;

/** The proved way through the level, and what he did on every step of it. */
function run(feel: Feel | undefined = SNAPPY, each?: (q: Play) => void) {
  const p = newPlay(RADHUSET, { feel });
  const seen: number[] = [];
  const r = playMoves(p, RADHUSET_ROUTE.map((m) => ({ name: m.name, keys: (q, s) => (each?.(q), seen.push(q.body.x, q.body.y, q.body.vx), m.keys(q, s)) })));
  return { r, p, seen };
}
const body = (x: number, foot: number): Body => Object.assign(createBody(x, foot, SNAPPY), { onGround: true });

describe("Rådhuset's rides wait for him", () => {
  test("the proved way is one movement: under fifty seconds, unhurt, and he stands still a fifth of it at most", () => {
    // Still: on his feet, no speed of his own and no key held (the careless player's measure too, `tools/review/sloppy.ts`).
    const still = new Map<number, boolean>();
    const p = newPlay(RADHUSET, { feel: SNAPPY });
    const r = playMoves(p, RADHUSET_ROUTE.map((m) => ({
      name: m.name,
      keys: (q, s) => {
        const k = m.keys(q, s);
        still.set(q.t, k !== "done" && !k.left && !k.right && !k.jumpHeld && !k.jumpPressed && q.body.onGround && Math.abs(q.body.vx) < 0.05);
        return k;
      }
    })));
    expect([r.done, r.hurt.length]).toEqual([true, 0]);
    expect(r.seconds).toBeLessThan(50);
    expect([...still.values()].filter(Boolean).length / still.size).toBeLessThanOrEqual(0.2);
  });

  test("the same presses give the same run, from whatever another run left behind", () => {
    const a = run();
    run(undefined);
    const b = run();
    expect(b.seen).toEqual(a.seen);
    expect(state(b.p)).toEqual(state(a.p));
  });

  test("two plays side by side, step about, are each what they are alone: the rides are put where each has them", () => {
    const keys = (t: number) => ({ ...NONE, right: true, jumpHeld: t % 50 < 12, jumpPressed: t % 50 === 0 });
    const alone = newPlay(RADHUSET, { feel: SNAPPY });
    for (let t = 0; t < 900; t++) stepPlay(alone, keys(t));
    const [a, b] = [newPlay(RADHUSET, { feel: SNAPPY }), newPlay(RADHUSET, { feel: SNAPPY })];
    for (let t = 0; t < 900; t++) {
      stepPlay(a, keys(t));
      stepPlay(b, t % 200 < 60 ? NONE : keys(t));
    }
    expect([a.body.x, a.body.y, a.hearts, state(a)]).toEqual([alone.body.x, alone.body.y, alone.hearts, state(alone)]);
  });

  test("what waits for him sets off half a second after his foot is on it, and says so all the while (ADR 0098)", () => {
    const off: { ride: number; steps: number; said: number }[] = [];
    let on = -1;
    let n = 0;
    let said = 0;
    run(SNAPPY, (q) => {
      const i = q.def.carriers.findIndex((d) => rides(d, q.t, q.body));
      if (i !== on) (on = i), (n = 0), (said = 0);
      if (i < 0 || i >= RIDE.hand || n < 0) return;
      const [a, b] = [carrierAt(q.def.carriers[i], q.t)!, carrierAt(q.def.carriers[i], q.t + 1)!];
      if (a.x !== b.x || a.y !== b.y) off.push({ ride: i, steps: n, said }), (n = -1);
      else n++, leavingSoon(q.def.carriers[i], q.t) && said++;
    });
    expect(off.map((x) => x.ride)).toEqual([RIDE.ferry, RIDE.lift, RIDE.swing]);
    for (const x of off) expect([x.ride, x.steps >= 30, x.steps <= 34, x.said >= x.steps - 1]).toEqual([x.ride, true, true, true]);
  });

  test("a bell he lands on stays its two seconds, warns for one, and goes; the next in its row is there by then and waits", () => {
    const [a, b] = LOW_BELLS;
    const s = RIDES.create();
    const him = body(a.x + a.w / 2, a.y);
    const was: string[] = [];
    for (let t = 500; t < 720; t++) {
      RIDES.after!(s, t, him as never);
      was.push(timedPhase(t + 1, a)[1] + timedPhase(t + 1, b)[1]);
    }
    const count = (k: string) => was.filter((x) => x[0] === k).length;
    expect([count("n") >= 118, count("a")]).toEqual([true, 60]);
    expect(was.slice(0, 178).every((x) => x[1] === "n")).toBe(true);
  });

  test("he never waits longer for one than if it went by its clock, from any place in its round", () => {
    const cases = [
      { name: "the ferry", i: RIDE.ferry, ride: FERRY, him: body(FERRY_QUAYS.from - 24, G), there: (x: number) => x === FERRY_QUAYS.from },
      { name: "the lift", i: RIDE.lift, ride: LIFT, him: body(LIFT.x - 24, G), there: (_x: number, y: number) => y === LIFT.bottom },
      { name: "the bell on its rod", i: RIDE.swing, ride: SWING, him: body(185 * TILE, 32 * TILE), there: (x: number) => x === SWING.points[0].x }
    ];
    for (const c of cases) {
      const worst = { clock: 0, now: 0 };
      for (let from = 0; from < 720; from += 7) {
        const wait = (waits: boolean) => {
          const s = RIDES.create();
          s.rides[c.i] = from;
          RIDES.put!(s);
          for (let n = 0; n < 1500; n++) {
            const at = carrierAt(c.ride, n)!;
            if (c.there(at.x, at.y)) return n;
            if (waits) RIDES.after!(s, n, c.him as never);
          }
          return Infinity;
        };
        const [clock, now] = [wait(false), wait(true)];
        expect([c.name, from, now <= clock + 1]).toEqual([c.name, from, true]);
        worst.clock = Math.max(worst.clock, clock);
        worst.now = Math.max(worst.now, now);
      }
      expect([c.name, worst.now < worst.clock]).toEqual([c.name, true]);
    }
  });

  test("the clock's hand comes to where he can step on it, waits there, and goes on at its own pace with him on it", () => {
    const s = RIDES.create();
    const last = CARILLON[CARILLON.length - 1];
    const him = body(last.x + last.w / 2, last.y);
    for (let t = 0; t < 170; t++) RIDES.after!(s, t, him as never);
    expect([carrierAt(HANDS[0], 300), HANDS[0].period]).toEqual([carrierAt(HANDS[0], 400), Infinity]);
    // One of its two tips stands low on the left, where he comes from.
    const tip = HANDS.find((h) => carrierAt(h, 300)!.x < CLOCK.cx - 40 && carrierAt(h, 300)!.y > CLOCK.cy)!;
    expect(tip).toBeDefined();
    const at = carrierAt(tip, 170)!;
    const aboard = body(at.x + tip.w / 2, at.y);
    RIDES.after!(s, 170, aboard as never);
    expect(HANDS.map((h) => h.period)).toEqual([CLOCK.period, CLOCK.period]);
    expect(Math.abs(carrierAt(tip, 171)!.y - at.y)).toBeLessThanOrEqual(1);
  });

  test("a clock that stands still does not move what happened before it stood: the funnel's rings are where she was (#501, item 8)", () => {
    // She comes in at the far quay with him aboard and waits for him there; where she was some steps ago is asked with `stepThen`.
    const p = newPlay(RADHUSET, { feel: SNAPPY });
    const been = new Map<number, number>();
    const i = RADHUSET_ROUTE.findIndex((m) => m.name === "the ferry across");
    let waited = 0;
    playMoves(p, [...RADHUSET_ROUTE.slice(0, i), { name: "stays aboard", keys: () => NONE }], {
      until: (q) => {
        been.set(q.t, carrierAt(FERRY, q.t)!.x);
        const held = state(q).held[RIDE.ferry];
        if (q.body.x < FERRY_QUAYS.to - 200 || !held) return false;
        waited = held;
        for (const ago of [1, 20, 60, 120]) if (been.has(q.t - ago)) expect(carrierAt(FERRY, stepThen(q.t - ago, q.t, held))!.x).toBe(been.get(q.t - ago)!);
        return held > 200;
      }
    });
    expect(waited).toBeGreaterThan(200);
  });

  test("he comes up between the gold and the rune, and touches neither on the way (order 148)", () => {
    let up = 0;
    const { p } = run(SNAPPY, (q) => {
      if (!up && q.body.onGround && q.body.y + 14 === 6 * TILE) up = q.body.x;
    });
    expect(p.rune!.x + p.rune!.w).toBeLessThan(up - 8);
    expect(p.bracteate!.x).toBeGreaterThan(up + 40);
    expect(p.runeAt).not.toBeNull();
  });

  test("every ride is drawn, waiting or not", () => {
    const eye = { ...view };
    let rects = 0;
    target({ fillRect: () => void rects++, drawImage: () => void rects++, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, fill() {}, stroke() {} } as unknown as CanvasRenderingContext2D);
    try {
      Object.assign(view, { w: 6000, h: 3000, camX: 0, camY: 0 });
      const p = newPlay(RADHUSET, { feel: SNAPPY });
      p.body.x = FERRY_QUAYS.from - 24;
      for (let t = 0; t < 400; t++) stepPlay(p, NONE);
      const drawn = (held: number[]) =>
        RADHUSET.carriers.map((d, i) => {
          const n = rects;
          const v = { t: p.t, him: { x: 0, y: 0 }, sky: { phase: "day" }, flourish: null, grounds: { ...state(p), held } } as unknown as View;
          RADHUSET.art.carrier!(i, carrierAt(d, p.t)!, v);
          return rects - n;
        });
      const [goes, waits] = [drawn(BELLS.map(() => 0)), drawn(BELLS.map(() => 100))];
      expect(goes.every((n) => n > 0)).toBe(true);
      // The rope at the ferry and the smoke of her funnel are more to draw.
      expect(waits[RIDE.ferry]).toBeGreaterThan(goes[RIDE.ferry]);
    } finally {
      Object.assign(view, eye);
    }
  });
});
