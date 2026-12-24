import { describe, expect, test } from "bun:test";
import { CLIMB, FROM, HANG, OPENS, type Rocket, SLOT, UNTIL, aloft, bright, rocketOf, sparks, stillAt } from "./rockets";

// Order 127 (ADR 0105): New Year's night over the fjord, held fair to the eyes (ADR 0098) over the whole of it, and the same for
// everyone who looks at the same moment.
const night: Rocket[] = [];
for (let k = Math.floor(FROM / SLOT) - 50; k <= UNTIL / SLOT + 50; k++) {
  const r = rocketOf(k);
  if (r) night.push(r);
}
const between = (a: number, b: number) => night.filter((r) => r.opens >= a && r.opens < b).length;

describe("the rockets of New Year's night", () => {
  test("never more than three open in any second, and mostly fewer", () => {
    let most = 0;
    for (let i = 0; i < night.length; i++) {
      let n = 1;
      while (night[i + n] && night[i + n].opens < night[i].opens + 1) n++;
      most = Math.max(most, n);
    }
    expect(most).toBeLessThanOrEqual(3);
    expect(night.length).toBeGreaterThan(1500);
  });

  test("each opens over a third of a second or more, hangs, and goes out slowly", () => {
    expect(OPENS).toBeGreaterThanOrEqual(1 / 3);
    let least = Infinity;
    // From nothing to whole and from whole to nothing: how long the quickest tenth-to-nine-tenths takes, a frame at a time.
    const at = (want: number, from: number, by: number) => {
      let t = from;
      while (by > 0 ? bright(t) < want : bright(t) > want) t += Math.abs(by);
      return t;
    };
    least = at(0.9, 0, 1 / 60) - at(0.1, 0, 1 / 60);
    expect(least).toBeGreaterThanOrEqual(1 / 3);
    expect(at(0.1, 3, -1 / 60) - at(0.9, 3, -1 / 60)).toBeGreaterThan(1);
    expect(bright(HANG)).toBe(0);
  });

  test("none is wide: a rocket's sparks stay within thirty-six pixels, wherever they hang", () => {
    let wide = 0;
    let fell = 0;
    for (const r of night.slice(0, 400))
      for (let age = 0; age < HANG; age += 0.2) {
        const all = sparks(r, age);
        if (!all.length) continue;
        wide = Math.max(wide, Math.max(...all.map((s) => s.x)) - Math.min(...all.map((s) => s.x)) + 1);
        fell = Math.max(fell, ...all.map((s) => s.y));
      }
    expect(wide).toBeLessThanOrEqual(36);
    // The slow ones sink a good way, and not to the ridge.
    expect(fell).toBeLessThan(48);
  });

  test("from 18:00 to 02:00 and not a second outside it, more toward midnight, and the whole ridge for the ten minutes after", () => {
    expect(night[0].opens - CLIMB).toBeGreaterThan(FROM - CLIMB - 1);
    expect(night.at(-1)!.opens + HANG).toBeLessThanOrEqual(UNTIL);
    expect(aloft(FROM - 60)).toEqual([]);
    expect(aloft(UNTIL)).toEqual([]);
    const each = [between(FROM, FROM + 600), between(-3600, -3000), between(-600, 0), between(0, 600), between(1500, 2100), between(UNTIL - 600, UNTIL)];
    expect(each[0]).toBeLessThan(80);
    expect(each[1]).toBeGreaterThan(each[0]);
    expect(each[2]).toBeGreaterThan(each[1]);
    expect(each[3]).toBeGreaterThan(each[2] * 2);
    expect(each[4]).toBeLessThan(each[3] / 4);
    expect(each[5]).toBeLessThan(80);
  });

  test("the same moment has the same sky, and the sky goes on from one frame to the next over midnight", () => {
    expect(aloft(33.4)).toEqual(aloft(33.4));
    const ks = (s: number) => aloft(s).map((r) => r.k);
    // A frame later all that was in the air is there still, but what went out; nothing in the middle of its life comes from nowhere.
    for (let s = -3; s < 3; s += 1 / 60) {
      const now = ks(s);
      for (const r of aloft(s + 1 / 60)) if (!now.includes(r.k)) expect(s + 1 / 60 - (r.opens - CLIMB)).toBeLessThan(1 / 59);
      for (const k of now) if (!ks(s + 1 / 60).includes(k)) expect(s + 1 / 60 - (rocketOf(k)!.opens + HANG)).toBeGreaterThanOrEqual(0);
    }
  });

  test("with reduced motion it is one hanging picture: nothing in it moves, and no rocket of it comes or goes in less than half a minute", () => {
    expect(stillAt(FROM - 1)).toEqual([]);
    expect(stillAt(UNTIL + 1)).toEqual([]);
    expect([stillAt(-7200).length, stillAt(300).length, stillAt(3600).length]).toEqual([3, 7, 3]);
    let quick = 0;
    for (const from of [FROM - 5, -5, 1465, UNTIL - 40])
      for (let s = from; s < from + 45; s += 1 / 15) {
        const was = new Map(stillAt(s).map(([r, , a]) => [r.k, a]));
        for (const [r, age, a] of stillAt(s + 1 / 15)) {
          expect(age).toBe(1.5);
          quick = Math.max(quick, Math.abs(a - (was.get(r.k) ?? 0)));
        }
      }
    // A frame at rest is a fifteenth of a second.
    expect(quick).toBeLessThanOrEqual(1 / 15 / 30 + 1e-9);
  });
});
