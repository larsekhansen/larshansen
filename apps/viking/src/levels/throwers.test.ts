import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { view } from "@larshansen/pixelkit/paint";
import type { Frame } from "../alive/frames";
import { NOTICE, posed } from "../alive/notice";
import { untilThrow, windingUp, type Enemy } from "../game/enemies";
import { newPlay } from "../game/play";
import { STONES_OF_HIS, slingerFrameAt } from "./bygdoy";
import { loadLevel } from "./index";
import { RINGS, ringerFrameAt } from "./vigelandsparken";

// Order 143: the three slingers at Bygdøy and the two ring-throwers in Vigelandsparken have seen him, and what they do between two throws comes in the
// order it has: a look after him, the next one found, the next one weighed, or looked through. The arm over the head is the wind-up's alone.

const was = { ...view };
const LOOK = { show: "look", age: 40, back: false, way: "level", hurry: false } as const;
let slingers: Enemy[];
let ringers: Enemy[];
beforeAll(async () => {
  Object.assign(view, { reduced: false });
  const of = async (id: string, look: string) => newPlay(await loadLevel(id)).enemies.filter((e) => e.def.look === look);
  slingers = await of("bygdoy", "slinger");
  ringers = await of("vigelandsparken", "ringer");
});
afterAll(() => {
  Object.assign(view, was);
  posed.as = null;
  NOTICE.on = true;
});
/** Its steps from one throw to the next, the last the throw itself. */
const beat = (e: Enemy) => {
  const n = e.def.period!;
  const from = Array.from({ length: n }, (_, i) => 1000 + i).find((t) => untilThrow(e, t) === n - 1)!;
  return Array.from({ length: n }, (_, i) => from + i);
};
const free = (e: Enemy) => beat(e).filter((t) => !windingUp(e, t) && untilThrow(e, t) > 0);
/** What it shows, run by run. A pose is made once and named by whoever draws it first (`poseFrame`): here ("slinger weighs") or a test that goes
 * through `SEEING` ("slinger, weighing"), so the names asked for are what the two have in common. */
const kinds = (e: Enemy, at: (e: Enemy, t: number) => Frame, names: [RegExp, string][]) => {
  const said = free(e).map((t) => { const n = at(e, t).name; return names.find(([r]) => r.test(n))?.[1] ?? "looks"; });
  return { said, runs: said.filter((n, i) => n !== said[i - 1]) };
};

describe("the slingers and the ring-throwers have seen him (order 143)", () => {
  test("a slinger looks, has his nose in the bag, weighs the stone, and then it is his arm that goes up", () => {
    posed.as = LOOK as never;
    expect(slingers.length).toBe(3);
    for (const e of slingers) {
      const { said, runs } = kinds(e, slingerFrameAt, [[/digs/, "digs"], [/weigh/, "weighs"]]);
      expect(runs).toEqual(["looks", "digs", "weighs"]);
      expect(said.indexOf("digs")).toBe(STONES_OF_HIS.looks - 1);
      expect(said.indexOf("weighs")).toBe(STONES_OF_HIS.digs - 1);
      for (const t of beat(e)) expect(/going round/.test(slingerFrameAt(e, t).name), `${t}`).toBe(windingUp(e, t));
    }
  });

  test("a ring-thrower looks, finds the next ring, looks at him through it; at one who has gone by it only turns its head", () => {
    expect(ringers.length).toBe(2);
    for (const e of ringers) {
      posed.as = LOOK as never;
      const { said, runs } = kinds(e, ringerFrameAt, [[/through/, "through it"], [/in its hand/, "has the next"]]);
      expect(runs).toEqual(["looks", "has the next", "through it"]);
      expect(said.indexOf("has the next")).toBe(RINGS.looks - 1);
      expect(said.indexOf("through it")).toBe(RINGS.finds - 1);
      for (const t of beat(e)) expect(/pose 4/.test(ringerFrameAt(e, t).name), `${t}`).toBe(windingUp(e, t));
      posed.as = { ...LOOK, back: true } as never;
      expect(free(e).some((t) => /through/.test(ringerFrameAt(e, t).name))).toBe(false);
    }
  });

  test("nothing they do reaches over their own heads, where the wind-up's arm is; with reduced motion one drawing of each", () => {
    for (const [all, at] of [[slingers, slingerFrameAt], [ringers, ringerFrameAt]] as const) for (const e of all) {
      const raised = at(e, beat(e).find((t) => windingUp(e, t))!);
      expect(raised.y0).toBeLessThan(0);
      for (const reduced of [false, true]) for (const way of ["level", "up", "down", "under"]) for (const back of [false, true]) {
        view.reduced = reduced;
        posed.as = { ...LOOK, way, back } as never;
        const names = new Set(free(e).map((t) => { const f = at(e, t); expect(f.y0, f.name).toBeGreaterThanOrEqual(0); return f.name; }));
        if (reduced) expect(names.size).toBeLessThanOrEqual(3);
      }
      view.reduced = false;
    }
  });

  test("one who has seen nobody is as it was", () => {
    posed.as = null;
    for (const e of slingers) for (const t of free(e)) expect(slingerFrameAt(e, t).name).toMatch(/^slinger, still(, breathing)?$/);
    for (const e of ringers) for (const t of free(e)) expect(ringerFrameAt(e, t).name).toMatch(/^wokenGranite figure, pose 3(, breathing)?$/);
  });
});
