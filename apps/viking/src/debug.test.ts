import { readFileSync } from "node:fs";
import { afterEach, describe, expect, test } from "bun:test";
import { carriedNear, debugProgress, expose, groundNear, landNear } from "./debug";
import { newPlay } from "./game/play";
import { loadLevel } from "./levels/index";

// `?debug`'s own options that Lars's links use (order 59, `docs/games/handbook/for-lars.md`, checked in a browser by
// `tools/links.ts`): here only what needs no page.

const g = globalThis as unknown as { localStorage?: unknown; window?: unknown };
const was = { localStorage: g.localStorage, window: g.window };
afterEach(() => {
  g.localStorage = was.localStorage;
  g.window = was.window;
});

/** A browser's localStorage, kept in a map. */
function store() {
  const m = new Map<string, string>();
  return { m, getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, String(v)), removeItem: (k: string) => void m.delete(k) };
}

describe("?debug for Lars's links", () => {
  test("untold shows the opening card as on a first visit in a browser that has read it; told marks it read; neither keeps progress", () => {
    const s = store();
    g.localStorage = s;
    s.setItem("viking.told", "1");
    expect(debugProgress(new URLSearchParams("debug&untold"))).toBeNull();
    expect(s.getItem("viking.told")).toBeNull();
    expect(debugProgress(new URLSearchParams("debug&told"))).toBeNull();
    expect(s.getItem("viking.told")).toBe("1");
    // Nothing else is written: no progress, no best time.
    expect([...s.m.keys()]).toEqual(["viking.told"]);
    // With pretended progress it is pretended, never stored.
    expect(debugProgress(new URLSearchParams("debug&untold&cleared=all"))?.cleared.length).toBe(16);
    expect([...s.m.keys()]).toEqual([]);
  });

  test("`&kept=` pretends the times under one key alone (order 123, #384 item 6): a picture of #379's two bugs", () => {
    g.localStorage = store();
    const every = debugProgress(new URLSearchParams("debug&cleared=langkaia&seen"))!;
    expect(Object.keys(every.best).sort()).toEqual(["encore", "help:encore", "help:langkaia", "help:snappy:encore", "help:snappy:langkaia", "langkaia", "snappy:encore", "snappy:langkaia"]);
    expect(debugProgress(new URLSearchParams("debug&cleared=langkaia&seen&kept=snappy:"))!.best).toEqual({ "snappy:langkaia": 41300, "snappy:encore": 31400 });
    expect(debugProgress(new URLSearchParams("debug&cleared=langkaia&kept=classic"))!.best).toEqual({ langkaia: 41300 });
  });

  test("`&x=` on a level's carried ground (order 123, #418 item 5): Korketrekkeren's sledge run, where the map has no tiles", async () => {
    const def = await loadLevel("korketrekkeren");
    const map = newPlay(def).map;
    const pieces = def.grounds!.everywhere();
    for (const x of [1000, 2000, 3500]) {
      expect(groundNear(map, x)).toBeNull();
      const at = carriedNear(pieces, x)!;
      expect(at.x).toBe(x);
      expect(pieces.some((p) => p.x <= x && x < p.x + p.w && p.y === at.bottom)).toBe(true);
    }
    expect(carriedNear([{ x: 100, y: 200, w: 16 }], 150)).toEqual({ x: 115, bottom: 200 });
    expect(carriedNear([{ x: 100, y: 200, w: 16 }], 180)).toBeNull();
  });

  test("what it staged is on window.__staged for a checker, beside window.__game", () => {
    g.localStorage = store();
    debugProgress(new URLSearchParams("debug&untold"));
    const w: { __game?: unknown; __staged?: string[] } = {};
    g.window = w;
    // Since order 106 the page gives its scene, him as drawn and the maze as one function, `now`; the names the tools read are made of it.
    const scene = { play: { body: { x: 3 } }, def: { id: "langkaia" }, doors: [] };
    const game = { now: () => [scene, { x: 4 }, null] as never };
    expose(game);
    expect(w.__game).toBe(game);
    const seen = w.__game as Record<string, unknown>;
    expect([seen.play, seen.body, seen.level, seen.shown, seen.doors, seen.maze]).toEqual([scene.play, scene.play.body, scene.def, { x: 4 }, [], null]);
    expect(w.__staged).toContain("untold");
  });
});

// Order 60: at Nordmarka `?debug&x=1000` and `x=1150` left him at the start. Both are pools of the bog: the map's `surfaceBelow`
// meets water first in those columns and says there is nothing to stand on, and the page then does not move him. Under `?debug`
// he is now put on the nearest ground either way (never more than four tiles off), and an `x` over ground is as it was.
describe("?debug&x over water (order 60)", () => {
  test("Nordmarka's pools: the nearest ground, within two tiles; over ground, x itself", async () => {
    const def = await loadLevel("nordmarka");
    const map = newPlay(def, { pole: true }).map;
    for (const x of [1000, 1150]) {
      expect(map.surfaceBelow(x, 0)).toBeNull();
      const at = groundNear(map, x)!;
      expect(Math.abs(at.x - x)).toBeLessThanOrEqual(32);
      expect(at.bottom).toBe(map.surfaceBelow(at.x, 0)!);
    }
    expect(groundNear(map, 1050)).toEqual({ x: 1050, bottom: 288 });
  });

  test("he is moved only where x has no ground and no y was given (the debug file comes only with ?debug)", async () => {
    const def = await loadLevel("nordmarka");
    const play = newPlay(def, { pole: true });
    const shown = { x: 0, y: 0 };
    g.window = { __game: { play, shown } };
    const start = { ...play.body };
    expect(landNear(new URLSearchParams("debug&level=nordmarka&x=1050"))).toBe(false);
    expect(landNear(new URLSearchParams("debug&level=nordmarka&x=1000&y=200"))).toBe(false);
    expect(play.body.x).toBe(start.x);
    expect(landNear(new URLSearchParams("debug&level=nordmarka&x=1000"))).toBe(true);
    expect(Math.abs(play.body.x + 5 - 1000)).toBeLessThanOrEqual(32);
    expect(play.body.onGround).toBe(true);
    expect(shown.x).toBe(play.body.x);
  });
});

describe("order 121 (#421 item 2): no word of the debug strip under 12 px, as the page's own since order 118", () => {
  test("every canvas font debug.ts sets is 12 px or more", () => {
    const src = readFileSync(new URL("./debug.ts", import.meta.url), "utf8");
    const sizes = [...src.matchAll(/\.font = [`"](?:bold )?(\d+)px/g)].map((m) => Number(m[1]));
    expect(sizes.length).toBeGreaterThan(0);
    expect(sizes.filter((n) => n < 12)).toEqual([]);
  });
});
