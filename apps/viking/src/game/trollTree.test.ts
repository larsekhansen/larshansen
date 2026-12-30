import { describe, expect, test } from "bun:test";
import { loadLevel } from "../levels/index";
import { SPRUCE, SPRUCE_STEPS, TROLL, WAVE, createTroll, logAt, spruces, stepTroll, trollHurts, type Troll, type TrollDef } from "./troll";
import { PLAYER } from "@larshansen/pixelkit/config";
import { ANSWERED } from "./unanswered";

// The troll's last tree (order 149, ADR 0135): its last round only, seen before it is thrown, one at each end, slower than he runs, gone at the
// clearing's edge, and the whole of it off under `?debug&unanswered`.

const { TROLL_DEF: D } = (await loadLevel("nordmarka"), await import("../levels/nordmarka"));
const body = (x: number, up = 0) => ({ x: x - PLAYER.w / 2, y: D.floor - PLAYER.h - up, vx: 0, vy: 0, facing: 1, onGround: up === 0 }) as never;
/** In its last round, backing off from the light to the right end; he stands at `x`, `up` over the floor. */
const last = (hits = 2): Troll => ({ ...createTroll(D as TrollDef), phase: "retreat", x: D.x1 - 140, dir: 1, fleeing: true, hits, since: 0 });
/** Steps it with him at x(step); the events with their steps, and what `see` returns each step. */
function run(t: Troll, steps: number, x: (s: number) => number, up: (s: number) => number = () => 0, see?: (s: number) => void) {
  const evs: [string, number][] = [];
  for (let s = 1; s <= steps; s++) {
    const ev = stepTroll(t, s, body(x(s), up(s)));
    if (ev) evs.push([ev, s]);
    see?.(s);
  }
  return evs;
}
const near = D.x1 - 150;

describe("the troll's last tree", () => {
  test("it pulls up the spruce at the end it has fled to, holds it, and throws it: more than a second from the first tug, and it hurts nobody till it is down", () => {
    const t = last();
    let hurt = 0;
    const evs = run(t, 200, () => near, () => 0, (s) => {
      if (t.phase === "pull" && trollHurts(t, s, body(t.x))) hurt++;
      if (t.log && !logAt(t, s)!.down && trollHurts({ ...t, phase: "retreat" }, s, body(logAt(t, s)!.x))) hurt++;
    });
    const at = (n: string) => evs.find((e) => e[0] === n)?.[1] ?? NaN;
    expect(at("throw") - at("pull")).toBe(SPRUCE_STEPS);
    expect(SPRUCE_STEPS).toBeGreaterThanOrEqual(60);
    expect(at("down") - at("throw")).toBe(SPRUCE.air);
    expect(hurt).toBe(0);
  });
  test("not in the rounds before, and not with the word off", () => {
    for (const hits of [0, 1]) expect(run(last(hits), 300, () => near).map((e) => e[0])).not.toContain("pull");
    ANSWERED.on = false;
    try {
      const t = last();
      expect(run(t, 300, () => near).map((e) => e[0])).not.toContain("pull");
      expect(t.felled).toBe(0);
    } finally {
      ANSWERED.on = true;
    }
  });
  test("never while he is too far off to see it: it waits, two seconds at the most, and then comes without it; the spruce still stands", () => {
    const t = last();
    const evs = run(t, 400, () => D.x1 - 300);
    expect(evs.map((e) => e[0])).not.toContain("pull");
    expect(t.felled).toBe(0);
    expect(t.phase).not.toBe("retreat");
    // He comes near while it waits: then it does.
    const u = last();
    const seen = run(u, 300, (s) => (s < 90 ? D.x1 - 300 : near)).find((e) => e[0] === "pull");
    expect(seen![1]).toBeGreaterThanOrEqual(90);
    // Near enough for an upright phone's view (181 px at the narrowest, he and the tree's end both in it).
    expect(SPRUCE.near).toBeLessThan(181 - 30);
  });
  test("one at each end: a third time there is none", () => {
    const t = last();
    const [l, r] = spruces(D as TrollDef);
    expect([l - D.x0, D.x1 - r]).toEqual([28, 28]);
    run(t, 400, () => near);
    expect(t.felled).toBe(2);
    Object.assign(t, { phase: "retreat", since: 400, dir: 1, log: null });
    const again: string[] = [];
    for (let s = 401; s < 700; s++) again.push(String(stepTroll(t, s, body(near))));
    expect(again).not.toContain("pull");
  });
  test("the trunk is quicker than the wave, slower than either body runs, lower than a jump, and gone at the clearing's edge", () => {
    expect(SPRUCE.speed).toBeGreaterThan(WAVE.speed);
    // (The slower body, the classic, runs 1.6 px a step.)
    expect(SPRUCE.speed).toBeLessThan(1.6);
    expect(SPRUCE.h).toBeLessThan(16);
    const t = last();
    const xs: number[] = [];
    // He is up on something the whole time: it rolls under him.
    const evs = run(t, 700, () => near, () => 60, (s) => {
      const log = logAt(t, s);
      if (log) xs.push(log.x), expect(trollHurts({ ...t, phase: "retreat" }, s, body(near, 60))).toBeNull();
    });
    expect(evs.map((e) => e[0])).toContain("split");
    expect(Math.min(...xs)).toBeGreaterThan(D.x0 - 4);
    expect(t.log).toBeNull();
    const steps = xs.slice(1).map((x, i) => Math.abs(x - xs[i]));
    expect(Math.max(...steps.slice(SPRUCE.air))).toBeCloseTo(SPRUCE.speed, 5);
  });
  test("standing still it hits him, a jump clears it; and it does not walk on into him in the air over it", () => {
    const stands = last();
    let hit = 0;
    run(stands, 300, () => near, () => 0, (s) => stands.log && trollHurts({ ...stands, phase: "retreat" }, s, body(near)) && hit++);
    expect(hit).toBeGreaterThan(0);
    const t = last();
    let from = -1;
    let hurt = 0;
    run(t, 330, () => near, (s) => {
      const log = logAt(t, s - 1);
      if (from < 0 && log?.down && (near - log.x) * t.log!.dir < 24) from = s;
      const k = from < 0 ? 0 : (s - from) / 34;
      return k > 0 && k < 1 ? 46 * 4 * k * (1 - k) : 0;
    }, (s) => t.log && s < from + 40 && trollHurts(t, s, body(near, from < 0 ? 0 : Math.max(0, 46 * 4 * ((s - from) / 34) * (1 - (s - from) / 34)))) && hurt++);
    expect(from).toBeGreaterThan(0);
    expect(hurt).toBe(0);
    expect(Math.abs(t.x - near)).toBeGreaterThan(TROLL.w / 2 + PLAYER.w);
  });
  test("its last round is no longer for it: from the light's second blow to its club raised, the tree and all, as soon as without", () => {
    const till = (on: boolean) => {
      ANSWERED.on = on;
      try {
        // He follows as it backs off, and waits for it: at the light's near edge, or (to see the tree) a little into it.
        const t: Troll = { ...createTroll(D as TrollDef), phase: "hit", x: D.dawn[1][1] - 20, hits: 2, since: 0 };
        const at = D.dawn[2][0] + (on ? 26 : -8);
        for (let s = 1; s < 900; s++) if (stepTroll(t, s, body(s < (on ? 62 : 82) ? D.dawn[1][0] : at)) === "windup") return s;
        return NaN;
      } finally {
        ANSWERED.on = true;
      }
    };
    expect(till(true)).toBeLessThanOrEqual(till(false));
  });
  test("the light stills the trunk, and a run copied from it goes the same", () => {
    const t = last();
    run(t, 160, () => near);
    const a = structuredClone(t);
    const b = { ...t };
    const step = (q: Troll) => Array.from({ length: 200 }, (_, i) => (stepTroll(q, 161 + i, body(near)), [q.x, q.phase, logAt(q, 161 + i)?.x]));
    expect(step(a)).toEqual(step(b));
  });
});
