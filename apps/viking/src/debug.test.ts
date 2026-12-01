import { afterEach, describe, expect, test } from "bun:test";
import { debugProgress, expose } from "./debug";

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

  test("what it staged is on window.__staged for a checker, beside window.__game", () => {
    g.localStorage = store();
    debugProgress(new URLSearchParams("debug&untold"));
    const w: { __game?: unknown; __staged?: string[] } = {};
    g.window = w;
    const game = { play: null };
    expose(game);
    expect(w.__game).toBe(game);
    expect(w.__staged).toContain("untold");
  });
});
