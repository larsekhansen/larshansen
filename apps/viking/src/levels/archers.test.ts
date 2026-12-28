import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { TILE } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { NOTICE, posed } from "../alive/notice";
import { stepEnemies, untilThrow, windingUp, type Enemy, type Shot } from "../game/enemies";
import { newPlay } from "../game/play";
import { TURN, archerFrameAt } from "./gamlebyen";
import { loadLevel } from "./index";
import type { LevelDef } from "./types";

// Order 143: the two archers on the wall walk shoot by turns, and not at one who is within four tiles or past them. What they do with their forty free
// steps says so: whose turn it is, and that there is nothing they can do to him here. The bent bow is the wind-up's alone.

const was = { ...view };
let def: LevelDef;
let two: Enemy[];
beforeAll(async () => {
  Object.assign(view, { reduced: false });
  def = await loadLevel("gamlebyen");
  two = newPlay(def).enemies.filter((e) => e.def.look === "archer").map((e) => Object.assign(e, { dir: e.def.faces }));
});
afterAll(() => {
  Object.assign(view, was);
  posed.as = null;
  NOTICE.on = true;
});
const LOOK = { show: "look", age: 40, back: false, way: "down", hurry: false } as const;
const BENT = "archer, drawing";
/** What one does at step `t` with him so many tiles ahead of it (past it: less than nothing). */
const does = (e: Enemy, t: number, tiles: number) => archerFrameAt(e, t, e.x + e.dir * tiles * TILE);
const free = (e: Enemy) => Array.from({ length: 100 }, (_, i) => 1000 + i).filter((t) => !windingUp(e, t)).sort((a, b) => untilThrow(e, b) - untilThrow(e, a));

describe("the archers have seen him (order 143)", () => {
  test("the bent bow is the wind-up's, whatever he does and wherever he is, and at every step of it", () => {
    posed.as = LOOK as never;
    for (const e of two) for (const tiles of [-12, -3, 0.5, 2, 4.5, 8, 14]) for (let t = 1000; t < 1200; t++) expect(does(e, t, tiles).name === BENT, `${t}, ${tiles}`).toBe(windingUp(e, t));
  });

  test("he who has shot shows whose turn it is, on the side the other stands; then he finds an arrow, and then it is his bow that bends", () => {
    posed.as = LOOK as never;
    expect(two.length).toBe(2);
    for (const [i, e] of two.entries()) {
      const said = free(e).map((t) => does(e, t, 7).name);
      expect(said.filter((n, k) => n !== said[k - 1])).toEqual([`archer, your turn, ${i ? "there" : "here"}`, "archer, finding an arrow"]);
      expect(said.indexOf("archer, finding an arrow")).toBe(TURN.you - 1);
      // While he points, the other's bow is bent: it is true.
      for (const t of free(e).slice(0, TURN.you - 1)) expect(does(two[1 - i], t, 7).name).toBe(BENT);
      // The other is where he points: ahead of the one who points ahead.
      expect(Math.sign((two[1 - i].x - e.x) * e.dir)).toBe(i ? 1 : -1);
    }
  });

  test("his palms are up just where no arrow comes, and he waves just at one who is past: it is the rule's own four tiles", () => {
    posed.as = LOOK as never;
    const { map } = newPlay(def);
    for (const e of two) for (let tiles = -6; tiles < 9; tiles += 0.25) {
      const names = new Set(free(e).map((t) => does(e, t, tiles).name));
      const helpless = [...names].every((n) => /palms|goodbye/.test(n));
      const shots: Shot[] = [];
      const t = Array.from({ length: 100 }, (_, i) => 1000 + i).find((q) => untilThrow(e, q) === 0)!;
      stepEnemies([{ ...e }], shots, map, t, { x: e.x + e.dir * tiles * TILE - 5, y: e.y + 3 * TILE, vx: 0, vy: 0 } as never);
      expect(helpless, `${tiles} tiles`).toBe(shots.length === 0);
      expect([...names].some((n) => /goodbye/.test(n)), `${tiles} tiles`).toBe(tiles <= 0);
    }
  });

  test("nothing he does reaches as high as the bent bow or as far forward: three pixels and more", () => {
    for (const reduced of [false, true]) {
      view.reduced = reduced;
      const e = two[0];
      const bent = does(e, Array.from({ length: 100 }, (_, i) => 1000 + i).find((t) => windingUp(e, t))!, 7);
      for (const way of ["level", "up", "over", "down", "under"]) for (const back of [false, true]) for (const show of ["look", "start", "flinch", "pleased"]) {
        posed.as = { ...LOOK, way, back, show, age: 2 } as never;
        for (const t of free(e)) for (const tiles of [-3, 2, 7, 14]) {
          const f = does(e, t, tiles);
          expect(f.y0, f.name).toBeGreaterThanOrEqual(bent.y0 + 2);
          expect(f.x1, f.name).toBeLessThanOrEqual(bent.x1 - 2);
        }
      }
    }
    view.reduced = false;
  });

  test("with reduced motion he holds one of each, and one who has seen nobody is as he was", () => {
    posed.as = LOOK as never;
    view.reduced = true;
    for (const e of two) for (const tiles of [-3, 2]) expect(new Set(free(e).map((t) => does(e, t, tiles).name)).size).toBe(1);
    view.reduced = false;
    posed.as = null;
    NOTICE.on = false;
    for (const e of two) for (const tiles of [-3, 2, 7]) for (const t of free(e)) expect(does(e, t, tiles).name).toMatch(/^archer(, breathing)?$/);
    NOTICE.on = true;
    for (const e of two) for (const t of free(e)) expect(does(e, t, 14).name).toMatch(/^archer(, breathing)?$/);
  });
});
