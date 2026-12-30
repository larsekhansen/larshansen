import { beforeAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { TILE } from "@larshansen/pixelkit/config";
import { viewFor } from "@larshansen/pixelkit/stage";
import { CLOSER, closerView, lookDown } from "../alive/closer";
import { EASY } from "../alive/lead";
import { BUILT, ENCORE_STOP, loadLevel } from "../levels/index";
import type { LevelDef } from "../levels/types";
import { MIN_WIDTH } from "../view";
import { PROMISE_PHONES, dropsSeen, opens, promiseWalk, putOnHim, sightWalk } from "./framewalk";

// Order 130 (ADR 0109): on an upright phone a level that has earned it is drawn one whole step closer. What it must hold to keep that, on
// the three phones the pictures stand for and on the screens a browser's bars leave: ADR 0008's promise with no fault, as far ahead at a
// run as in the page's own view, and what he lands on seen as it is today. `apps/viking/docs/DESIGN.md` says what its author must look at.

const defs = new Map<string, LevelDef>();
beforeAll(async () => {
  for (const st of [...BUILT, ENCORE_STOP]) defs.set(st.id, await loadLevel(st.id));
});
const closers = () => [...defs].filter(([, d]) => d.closer).map(([id]) => id);

/** Screens with a browser's bars up, old phones, and phones at other ratios: every one is drawn closer. */
const OTHERS: [number, number, number][] = [
  [390, 664, 3], [393, 660, 3], [375, 629, 3], [360, 640, 3], [412, 732, 2.625], [390, 745, 3], [360, 740, 3],
  [375, 667, 2], [414, 896, 2], [393, 852, 3], [430, 932, 3]
];

/**
 * How much less far ahead a full run may see than in the page's own view, art px, by name: Akerselva at column 38, two places, where he lands
 * running from what threw him and the view is still coming round.
 */
const SHORT = 2;
const SHORT_NAMED: Record<string, number> = { akerselva: 14.5 };

/**
 * How much faster than in the page's own view on the same walk the view may go across in a step, art px, by name: Ekeberg at column 13 and
 * Vigelandsparken at column 176, where he turns round to an enemy and the view hurries to show it. No level's is over `FASTEST`, a little
 * over the most of any of them before (Stortinget, 18.4). Since order 138 the view comes to what can reach him by degrees, and at Rådhuset and
 * Akerselva that slowed the page's own view more than the closer one: 11.3 and 13.6 px, both 16 before; 11.7 and 12.6, before 16.5 and 13.5.
 */
const FASTER = 0.5;
const FASTER_NAMED: Record<string, number> = { ekeberg: 1.5, vigelandsparken: 3.2, radhuset: 2.6, akerselva: 1.4 };
const FASTEST = 18.5;
/**
 * Off a ride that goes his way he flies up to a tile further (order 148, ADR 0129), and what he comes down on is in view that much later: off
 * the school's banner (column 131) and off the local (column 93), 23 steps before he leaves it on the 390 x 844 phone, 27 at the least before.
 */
const SOON_NAMED: Record<string, number> = { slottet: 23, stortinget: 23 };

describe("a level drawn closer (order 130)", () => {
  test("which are: none with a boss, none whose furthest thrower reaches past the narrowest view", () => {
    expect(closers().sort()).toEqual(["akerselva", "ekeberg", "langkaia", "ostensjovannet", "radhuset", "slottet", "stortinget", "vigelandsparken"]);
    for (const id of closers()) {
      const def = defs.get(id)!;
      expect(def.boss, id).toBeUndefined();
      expect(def.rules?.lead, `${id}: leads the camera itself`).toBeUndefined();
    }
  });

  test("one step of the kit's pixels, on an upright phone alone", () => {
    for (const [w, h, d] of [...PROMISE_PHONES, ...OTHERS]) {
      const own = viewFor(w, h, d, MIN_WIDTH);
      const { min, less } = closerView(w, h, d, true);
      const v = viewFor(w, h, d, min);
      expect(v.k, `${w} x ${h} at ${d}`).toBe(own.k + 1);
      expect(v.w).toBeGreaterThanOrEqual(CLOSER);
      expect([less.w, less.h]).toEqual([own.w - v.w, own.h - v.h]);
      expect(closerView(w, h, d, false)).toEqual({ min: MIN_WIDTH, less: { w: 0, h: 0 } });
    }
    // On its side, a tablet, a desktop, and a screen too squat to show what he lands on.
    for (const [w, h, d] of [[844, 390, 3], [800, 360, 3], [820, 1180, 2], [768, 1024, 2], [1280, 800, 1], [800, 1280, 1], [360, 560, 3]]) expect(closerView(w, h, d, true), `${w} x ${h}`).toEqual({ min: MIN_WIDTH, less: { w: 0, h: 0 } });
  });

  test("ADR 0008's promise: no fault on any phone, and he is never under a button", async () => {
    const bad: string[] = [];
    for (const id of closers()) {
      const r = await promiseWalk(id, [...PROMISE_PHONES, ...OTHERS], true);
      bad.push(...r.fair.map((f) => `${id}: ${f}`), ...r.pad.filter((p) => !/under a button at 0 of/.test(p)).map((p) => `${id}: ${p.slice(0, 90)}`));
    }
    expect(bad).toEqual([]);
  }, 60_000);

  test("at a full run he sees as far ahead as in the page's own view; what he lands on is in view half a second before he leaves the ground, or he has just seen it", async () => {
    const bad: string[] = [];
    const said: string[] = [];
    for (const id of closers())
      for (const s of await sightWalk(id)) {
        said.push(`${id} ${s.phone}: ${s.run.least.map((n) => n.toFixed(0)).join(" to ")} ahead at the least, ${s.run.short.toFixed(1)} short at the worst; ${s.land.later.length} of ${s.land.all} landings later`);
        if (s.run.short > (SHORT_NAMED[id] ?? SHORT)) bad.push(`${id} ${s.phone}: ${s.run.short.toFixed(1)} px less ahead at ${s.run.where}`);
        if (s.pace.x[1] > Math.min(FASTEST, s.pace.x[0] + (FASTER_NAMED[id] ?? FASTER))) bad.push(`${id} ${s.phone}: the view goes ${s.pace.x[1].toFixed(1)} px in a step, ${s.pace.x[0].toFixed(1)} in the page's own (${s.pace.where})`);
        // Down, as it stops looking up at Stortinget (column 28) and Ekeberg (column 211): 12 at the most, 9.9 before.
        if (s.pace.y[1] > Math.max(12.1, s.pace.y[0])) bad.push(`${id} ${s.phone}: the view goes ${s.pace.y[1].toFixed(1)} px up or down in a step`);
        // A ledge behind him he turns round to: most of a second in view and more, out of it half a second (Langkaia at column 212: 31 steps,
        // 28 until the view came to a threat and left it by degrees, order 138; at column 156 it was in view for two seconds until order 148).
        for (const l of s.land.later) if (l.before < (SOON_NAMED[id] ?? 25) && !(l.had >= 54 && l.out < 32)) bad.push(`${id} ${s.phone}: ${l.said}`);
      }
    console.log(`Ahead of him, the page's own view to the closer one:\n  ${said.join("\n  ")}`);
    expect(bad).toEqual([]);
  }, 60_000);

  test("as it opens he sees as far ahead as in the page's own view, which is held at the world's edge there (Loki's board at Langkaia)", async () => {
    const bad: string[] = [];
    for (const id of closers()) for (const r of await opens(id, [...PROMISE_PHONES, ...OTHERS])) {
      // A phone at a ratio of 2 loses more than there is behind him: he stands at his least room there (`EASY`).
      if (r.near < r.own - 1 && r.behind > EASY + 0.5) bad.push(`${id} ${r.phone}: ${r.near.toFixed(0)} px ahead, ${r.own.toFixed(0)} in the page's own`);
    }
    expect(bad).toEqual([]);
  }, 60_000);

  test("what order 128 shows him from Langkaia's start stands as clear of the view's side as in the page's own view, and he 24 px from his", async () => {
    // Loki, his board and the tower he stands on are on the near layer (0.4). His hand, where the ring sets out, was cut off without `Closer.opens`.
    for (const r of await opens("langkaia")) {
      expect(r.far(0.4), r.phone).toBeGreaterThan(-2.5);
      expect(r.behind, r.phone).toBeGreaterThan(24);
    }
  });

  test("no edge anywhere in it hides a landing that the page's own view shows, on any phone", async () => {
    const bad: string[] = [];
    let edges = 0;
    for (const id of closers())
      for (const r of await dropsSeen(id, [...PROMISE_PHONES, ...OTHERS])) {
        edges += r.edges;
        bad.push(...r.only.map((o) => `${id} ${r.phone}: ${o}`));
      }
    expect(edges).toBeGreaterThan(1000);
    expect(bad).toEqual([]);
  }, 60_000);

  test("he is in the picture when the camera is put on him at once in the middle of a run or a dash (a browser's bars going away)", async () => {
    const out: string[] = [];
    for (const id of closers()) {
      const r = await putOnHim(id, [360, 800, 3]);
      // Half of him is 5 px. In the page's own view he was 8 px out of it, and 31 at Akerselva.
      if (r.least < 5.9) out.push(`${id}: his middle ${r.least.toFixed(1)} px from the side (${r.where})`);
    }
    expect(out).toEqual([]);
  }, 60_000);

  test("where it looks down it eases in, and only from up there", () => {
    const c = { down: [{ x0: 10 * TILE, x1: 12 * TILE, y: 5 * TILE, by: 16, short: 30 }] };
    expect(lookDown(undefined, 0, 0)).toBe(0);
    expect(lookDown(c, 11 * TILE, 5 * TILE)).toBe(16);
    expect(lookDown(c, 11 * TILE, 5 * TILE, true)).toBe(30);
    expect(lookDown(c, 11 * TILE, 7 * TILE)).toBe(0);
    expect(lookDown(c, 6 * TILE, 5 * TILE)).toBe(0);
    let last = 0;
    for (let x = 6 * TILE; x <= 10 * TILE; x += 4) {
      const by = lookDown(c, x, 5 * TILE);
      expect(by).toBeGreaterThanOrEqual(last);
      expect(by - last).toBeLessThan(1.6);
      last = by;
    }
  });

  test("the page knows a level's distance before its first frame", () => {
    // `main.ts` cannot run without a page: its lines are read. The view's file is there before a level opens, and `layout` asks it.
    const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    const layout = main.slice(main.indexOf("function layout("));
    expect(layout.indexOf("kit.minWidth = ")).toBeGreaterThan(0);
    expect(layout.indexOf("kit.minWidth = ")).toBeLessThan(layout.indexOf("kit.resize()"));
  });
});
