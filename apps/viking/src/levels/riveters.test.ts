import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { view } from "@larshansen/pixelkit/paint";
import { posed } from "../alive/notice";
import { newPlay } from "../game/play";
import { untilThrow, windingUp, type Enemy } from "../game/enemies";
import { RIVETS, riveterFrameAt } from "./bjorvika";
import { loadLevel } from "./index";
import type { LevelDef } from "./types";

// Order 142: there are two riveters at each place, and one winds up while the other has his sixty steps. What he does with them says who is next:
// he looks after the bolt he threw, digs in his bag, weighs the next one. The raised arm is the wind-up's alone.

const was = { ...view };
let def: LevelDef;
let pairs: Enemy[][];
beforeAll(async () => {
  Object.assign(view, { reduced: false });
  def = await loadLevel("bjorvika");
  const all = newPlay(def).enemies.filter((e) => e.def.look === "riveter");
  pairs = [all.slice(0, 2), all.slice(2, 4)];
});
afterAll(() => {
  Object.assign(view, was);
  posed.as = null;
});
const LOOK = { show: "look", age: 40, back: false, way: "level", hurry: false } as const;
const at = (e: Enemy, t: number, stopped?: number) => riveterFrameAt(e, t, stopped);

describe("the riveters have seen him (order 142)", () => {
  test("one raises his arm, and the other is free: never both, never neither", () => {
    posed.as = LOOK as never;
    for (const two of pairs) for (let t = 1000; t < 1240; t++) {
      const up = two.map((e) => at(e, t).name === "riveter, a bolt raised");
      expect(up.filter(Boolean).length, `at ${t}`).toBe(1);
    }
  });

  test("he who is free looks, then digs, then weighs it, and then it is his arm that goes up", () => {
    posed.as = LOOK as never;
    const e = pairs[0][0];
    const from = Array.from({ length: 120 }, (_, i) => 1000 + i).find((t) => untilThrow(e, t) === 119)!;
    const said = Array.from({ length: 119 }, (_, i) => at(e, from + i).name).map((n) => (/digs/.test(n) ? "digs" : /weighs/.test(n) ? "weighs" : /raised/.test(n) ? "raised" : "looks"));
    expect(said.filter((n, i) => n !== said[i - 1])).toEqual(["looks", "digs", "weighs", "raised"]);
    expect(said.indexOf("digs")).toBe(RIVETS.looks - 1);
    expect(said.indexOf("weighs")).toBe(RIVETS.digs - 1);
    expect(said.indexOf("raised")).toBe(59);
  });

  test("nothing he does before it reaches as high as the raised arm, by three pixels and more", () => {
    posed.as = LOOK as never;
    const e = pairs[0][0];
    const top = (n: string, y: number, tops: Map<string, number>) => tops.set(n, Math.min(tops.get(n) ?? 99, y));
    for (const reduced of [false, true]) {
      view.reduced = reduced;
      const tops = new Map<string, number>();
      for (const way of ["level", "up", "down", "under"]) for (const back of [false, true]) {
        posed.as = { ...LOOK, way, back } as never;
        for (let t = 1000; t < 1120; t++) { const f = at(e, t); top(f.name, f.y0, tops); }
        for (let t = 1000; t < 1120; t++) { const f = at(e, t, t - 5); top(f.name, f.y0, tops); }
      }
      const raised = tops.get("riveter, a bolt raised")!;
      for (const [n, y] of tops) if (n !== "riveter, a bolt raised") expect(y, n).toBeGreaterThanOrEqual(raised + 3);
    }
    view.reduced = false;
  });

  test("a bolt the shield has stopped gets an opinion, for half a second, and not over the wind-up", () => {
    posed.as = LOOK as never;
    const e = pairs[1][0];
    for (let t = 1000; t < 1120; t++) {
      const n = at(e, t, t - 5).name;
      if (/raised/.test(at(e, t).name)) expect(n).toBe("riveter, a bolt raised");
      else expect(n).toMatch(/^riveter cross/);
      // Over, and before it: nothing. (An old one from before the clock began again is not shown.)
      expect(at(e, t, t - RIVETS.cross).name).toBe(at(e, t).name);
      expect(at(e, t, t + 5).name).toBe(at(e, t).name);
    }
  });

  test("the wind-up is the step it always was, and one who has seen nobody is as he was", () => {
    posed.as = null;
    for (const e of pairs.flat()) for (let t = 0; t < 240; t++) {
      expect(at(e, t).name).toMatch(windingUp(e, t) ? /raised/ : /^riveter(, breathing)?$/);
    }
  });
});
