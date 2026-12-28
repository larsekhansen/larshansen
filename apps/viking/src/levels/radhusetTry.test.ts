import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { carrierAt, rides } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { createBody, type Body } from "@larshansen/pixelkit/physics";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { playMoves } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { leavingSoon } from "../render/feel";
import { BELLS, CARILLON, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, LOW_BELLS, RADHUSET, SWING } from "./radhuset";
import { put, rest, tried, type Waits } from "./radhusetTry";
import { RADHUSET_SNAPPY_ROUTE, RADHUSET_TRY_ROUTE } from "./routes/radhuset";
import type { View } from "./types";

// Order 144 (ADR 0123): Rådhuset as a trial. The level's rides and bells are one set of things for the page and for every test, so each test
// here puts them back (`rest`), and the last thing done is that.

const G = 48 * TILE;
const AS_IT_IS = JSON.stringify([RADHUSET.carriers, BELLS]);
beforeEach(rest);
afterAll(rest);

/** The proved route through the level, and what he did on every step of it. */
function run(word: string | null) {
  const p = newPlay(word ? tried(word) : RADHUSET);
  p.body.feel = SNAPPY;
  const seen: number[] = [];
  const moves = word && word !== "jump" ? RADHUSET_TRY_ROUTE : RADHUSET_SNAPPY_ROUTE;
  const r = playMoves(p, moves.map((m) => ({ name: m.name, keys: (q, s) => (seen.push(q.body.x, q.body.y, q.body.vx), m.keys(q, s)) })));
  return { r, p, seen };
}
const body = (x: number, foot: number): Body => Object.assign(createBody(x, foot, SNAPPY), { onGround: true });

describe("Rådhuset as a trial", () => {
  test("the same way through is one movement: unhurt, in two thirds of the time", () => {
    const today = run(null).r;
    const { r } = run("moving");
    console.log(`Rådhuset ${today.seconds.toFixed(1)} s, in the trial ${r.seconds.toFixed(1)} s`);
    expect([r.done, r.hurt.length, r.seconds < today.seconds * 0.7]).toEqual([true, 0, true]);
    expect(run("ride").r.done).toBe(true);
    expect(run("jump").r.done).toBe(true);
  });

  test("the same presses give the same run, from whatever another run left behind", () => {
    const a = run("moving");
    run("jump");
    const b = run("moving");
    expect(b.seen).toEqual(a.seen);
    expect(b.p.grounds!.state).toEqual(a.p.grounds!.state);
  });

  test("put back, the level is as it was, and without the word it never was anything else", () => {
    run("moving");
    rest();
    expect(JSON.parse(JSON.stringify([RADHUSET.carriers.map((d) => ({ ...d, offset: d.offset ?? 0 })), BELLS]))).toEqual(
      (JSON.parse(AS_IT_IS) as [{ offset?: number }[], unknown]).map((l, i) => (i ? l : (l as { offset?: number }[]).map((d) => ({ ...d, offset: d.offset ?? 0 }))))
    );
    expect([RADHUSET.grounds, RADHUSET.rules?.intent]).toEqual([undefined, undefined]);
  });

  test("what waits for him sets off half a second after his foot is on it, and says so all the while (ADR 0098)", () => {
    const { p, r } = (() => {
      const p = newPlay(tried("moving"));
      p.body.feel = SNAPPY;
      return { p, r: [] as { ride: number; steps: number; said: number }[] };
    })();
    let on = -1;
    let n = 0;
    let said = 0;
    playMoves(p, RADHUSET_TRY_ROUTE.map((m) => ({ name: m.name, keys: (q, s) => {
      const i = q.def.carriers.findIndex((d) => rides(d, q.t, q.body));
      if (i !== on) (on = i), (n = 0), (said = 0);
      if (i >= 0 && i < 3 && n >= 0) {
        const [a, b] = [carrierAt(q.def.carriers[i], q.t)!, carrierAt(q.def.carriers[i], q.t + 1)!];
        if (a.x !== b.x || a.y !== b.y) r.push({ ride: i, steps: n, said }), (n = -1);
        else n++, leavingSoon(q.def.carriers[i], q.t) && said++;
      }
      return m.keys(q, s);
    } })));
    expect(r.map((x) => x.ride)).toEqual([0, 1, 2]);
    for (const x of r) expect([x.ride, x.steps >= 30, x.steps <= 34, x.said >= x.steps - 1]).toEqual([x.ride, true, true, true]);
  });

  test("a bell he lands on stays its two seconds, warns for one, and goes; the next in its row is there by then and waits", () => {
    const [a, b] = LOW_BELLS;
    const d = tried("ride");
    const s = d.grounds!.create() as Waits;
    const him = body(a.x + a.w / 2, a.y);
    const was: string[] = [];
    for (let t = 500; t < 720; t++) {
      d.grounds!.after!(s, t, him as never);
      was.push(timedPhase(t + 1, a)[1] + timedPhase(t + 1, b)[1]);
    }
    const count = (k: string) => was.filter((x) => x[0] === k).length;
    expect([count("n") >= 118, count("a")]).toEqual([true, 60]);
    expect(was.slice(0, 178).every((x) => x[1] === "n")).toBe(true);
  });

  test("he never waits longer for a ride than today, from any place in its round", () => {
    const d = tried("ride");
    const cases = [
      { i: 0, ride: FERRY, him: body(FERRY_QUAYS.from - 24, G), there: (x: number) => x === FERRY_QUAYS.from },
      { i: 1, ride: LIFT, him: body(LIFT.x - 24, G), there: (_x: number, y: number) => y === LIFT.bottom },
      { i: 2, ride: SWING, him: body(185 * TILE, 32 * TILE), there: (x: number) => x === SWING.points[0].x }
    ];
    for (const c of cases) {
      const worst = { today: 0, now: 0 };
      for (let from = 0; from < 720; from += 7) {
        const wait = (after: boolean) => {
          const s = d.grounds!.create() as Waits;
          s.rides[c.i] = from;
          put(s);
          for (let n = 0; n < 1500; n++) {
            const at = carrierAt(c.ride, n)!;
            if (c.there(at.x, at.y)) return n;
            if (after) d.grounds!.after!(s, n, c.him as never);
          }
          return Infinity;
        };
        const [today, now] = [wait(false), wait(true)];
        expect([c.i, from, now <= today + 1]).toEqual([c.i, from, true]);
        worst.today = Math.max(worst.today, today);
        worst.now = Math.max(worst.now, now);
      }
      console.log(`${["the ferry", "the lift", "the bell on its rod"][c.i]}: at worst ${(worst.today / 60).toFixed(1)} s away today, ${(worst.now / 60).toFixed(1)} s in the trial`);
      expect(worst.now).toBeLessThan(worst.today);
    }
  });

  test("the clock's hand comes to where he can step on it, waits there, and goes on at its own pace with him on it", () => {
    const { p } = run("moving");
    expect(p.run.state).not.toBe("dead");
    const d = tried("ride");
    const s = d.grounds!.create() as Waits;
    const last = CARILLON[CARILLON.length - 1];
    const him = body(last.x + last.w / 2, last.y);
    for (let t = 0; t < 170; t++) d.grounds!.after!(s, t, him as never);
    const [a, b] = [carrierAt(HANDS[0], 300)!, carrierAt(HANDS[0], 400)!];
    expect([a, HANDS[0].period]).toEqual([b, Infinity]);
    // One of its two tips stands low on the left, where he comes from.
    expect(HANDS.some((h) => carrierAt(h, 300)!.x < CLOCK.cx - 40 && carrierAt(h, 300)!.y > CLOCK.cy)).toBe(true);
  });

  test("the jump is only the body's: `try=ride` gives none, and no other level gets one", () => {
    const step = (p: Play) => (stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false } as never), p.body.feel?.keep !== undefined);
    const play = (word: string) => Object.assign(newPlay(tried(word)), {});
    expect(["moving", "jump", "ride"].map((w) => step(play(w)))).toEqual([true, true, false]);
    expect(step(newPlay(RADHUSET))).toBe(false);
    expect(SNAPPY.keep).toBeUndefined();
  });

  test("laid over the level as the page does it, every ride is still drawn, waiting or not", () => {
    const was = { ...RADHUSET };
    const eye = { ...view };
    const rects: number[] = [];
    target({ fillRect: (x: number, y: number) => void rects.push(x, y), drawImage: () => void rects.push(0), save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, fill() {}, stroke() {} } as unknown as CanvasRenderingContext2D);
    Object.assign(RADHUSET, tried("moving"));
    try {
      const v = { t: 100, him: { x: 0, y: 0 }, sky: { phase: "day" }, flourish: null } as unknown as View;
      const p = newPlay(RADHUSET);
      p.body.feel = SNAPPY;
      p.body.x = FERRY_QUAYS.from - 24;
      for (let t = 0; t < 400; t++) stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false } as never);
      Object.assign(view, { w: 6000, h: 3000, camX: 0, camY: 0 });
      RADHUSET.carriers.forEach((d, i) => {
        const n = rects.length;
        RADHUSET.art.carrier!(i, carrierAt(d, p.t)!, { ...v, t: p.t });
        expect(rects.length).toBeGreaterThan(n);
      });
    } finally {
      for (const k of Object.keys(RADHUSET)) delete (RADHUSET as unknown as Record<string, unknown>)[k];
      Object.assign(RADHUSET, was);
      Object.assign(view, eye);
    }
    expect(PLAYER.w).toBe(10);
  });
});
