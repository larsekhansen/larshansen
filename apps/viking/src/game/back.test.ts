import { afterEach, describe, expect, test } from "bun:test";
import { placeBody } from "@larshansen/pixelkit/physics";
import { PLAYER, STEP_MS, TILE } from "@larshansen/pixelkit/config";
import { LANGKAIA } from "../levels/langkaia";
import { loadLevel } from "../levels/index";
import { createBack, keptLevel } from "../alive/back";
import { BACK_KEY, BACK_MS, BACK_VERSION, OWN, fallsOut, keepRun, readRun, resumeRun, shapeOf, type Kept } from "./back";
import { HEARTS, HELP_HEARTS, LIVES, SAFE_STEPS, elapsedMs, newPlay, stepPlay, type Play } from "./play";
import { PROGRESS_KEY, clearLevel, fresh, readProgress, writeProgress } from "./progress";

// Where he was (order 111, ADR 0093): a run kept through a killed tab or a closed page, never better than playing on.

const NOW = 1_800_000_000_000;
const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const RIGHT = { ...STILL, right: true };
const LANGKAIA_FLAG2 = newPlay(LANGKAIA).flags[1].x;

/** Langkaia played to its `i`th flag (from 0): a step to the right (the clock starts), then put at the flag and a step to raise it. */
function atFlag(i: number, p = newPlay(LANGKAIA)): Play {
  stepPlay(p, RIGHT);
  for (let f = 0; f <= i; f++) {
    placeBody(p.body, p.flags[f].x, p.flags[f].bottom);
    stepPlay(p, STILL);
  }
  return p;
}
const keep = (p: Play, now = NOW) => keepRun(p, now)!;
const back = (k: Kept | null, p = newPlay(LANGKAIA), now = NOW) => {
  const r = readRun(k && JSON.stringify(k), p, now);
  if (r) resumeRun(p, r);
  return { p, r };
};

describe("the play's own numbers", () => {
  test("written out for the first script's room, held alike", () => {
    expect(OWN).toEqual({ lives: LIVES, helpHearts: HELP_HEARTS, safe: SAFE_STEPS });
  });
});

describe("a run kept and read back", () => {
  test("at the second flag: the place, hearts, lives, the clock, the skilling and the flags, in well under a kilobyte", () => {
    const p = atFlag(1);
    p.run.steps = 1234;
    p.hearts = 2;
    p.hurt = true;
    p.lives = 2;
    p.skilling[3].at = 40;
    p.found = 1;
    p.paid.add(3);
    const k = keep(p);
    expect(JSON.stringify(k).length).toBeLessThan(1024);
    const { p: q, r } = back(k);
    expect(r).not.toBeNull();
    expect(q.body.x + PLAYER.w / 2).toBe(p.flags[1].x);
    expect(q.body.onGround).toBe(true);
    expect(q.save).toEqual({ x: p.flags[1].x, bottom: p.flags[1].bottom });
    expect(q.checkpoints.reached).toBe(1);
    expect(q.raisedAt[1]).not.toBeNull();
    expect([q.hearts, q.lives, q.hurt, q.run.steps, q.found]).toEqual([2, 2, true, 1234, 1]);
    expect(q.skilling[3].at).not.toBeNull();
    expect(q.skilling[4].at).toBeNull();
    expect([...q.paid]).toEqual([3]);
    // He blinks a moment, as after a lost life, and the clock waits for his first move.
    expect(q.safeUntil).toBe(SAFE_STEPS);
    expect(q.run.state).toBe("idle");
  });

  test("before the first flag: what starting again keeps (lives, the purse), at the start with the clock at nought", () => {
    const p = newPlay(LANGKAIA);
    stepPlay(p, RIGHT);
    p.run.steps = 500;
    p.lives = 1;
    p.purse = 42;
    p.hearts = 1;
    const k = keep(p);
    expect(k.save).toBeNull();
    const { p: q } = back(k);
    expect([q.lives, q.purse, q.hearts, q.run.steps, q.run.state]).toEqual([1, 42, HEARTS, 0, "idle"]);
    expect(q.body.x).toBe(newPlay(LANGKAIA).body.x);
  });

  test("nothing to keep: the map, a run not begun with nothing lost, a Game over, a level cleared", () => {
    expect(keepRun(atFlag(1, newPlay({ ...LANGKAIA, id: "kart" })), NOW)).toBeNull();
    expect(keepRun(newPlay(LANGKAIA), NOW)).toBeNull();
    const over = atFlag(1);
    over.run.state = "over";
    expect(keepRun(over, NOW)).toBeNull();
    const done = atFlag(1);
    done.run.state = "done";
    expect(keepRun(done, NOW)).toBeNull();
  });

  test("keeping moves nothing: the play is as it was (a stepped page plays exactly as before)", () => {
    const p = atFlag(1);
    placeBody(p.body, p.flags[1].x + 40, p.flags[1].bottom - 30);
    p.body.onGround = false;
    const before = JSON.stringify({ b: p.body, t: p.t, h: p.hearts, l: p.lives, s: p.run, e: p.enemies.map((e) => [e.x, e.alive]) });
    keepRun(p, NOW);
    expect(JSON.stringify({ b: p.body, t: p.t, h: p.hearts, l: p.lives, s: p.run, e: p.enemies.map((e) => [e.x, e.alive]) })).toBe(before);
  });
});

describe("forgiving (ADR 0012)", () => {
  test("missing, broken, of another version or another shape: today's start, never an error", () => {
    const k = keep(atFlag(1));
    for (const raw of [null, undefined, "", "{", "null", "[]", "42", '"x"', "{}", JSON.stringify({ ...k, v: BACK_VERSION + 1 }), JSON.stringify({ ...k, v: undefined })])
      expect(readRun(raw, newPlay(LANGKAIA), NOW)).toBeNull();
    for (const bad of [{ hearts: 0 }, { hearts: 4 }, { hearts: 2.5 }, { lives: 0 }, { steps: -1 }, { save: [1, 2] }, { save: "x" }, { flags: "1" }, { coins: "x".repeat(79) }, { paid: [0.5] }, { feel: "snappy" }])
      expect(readRun(JSON.stringify({ ...k, ...bad }), newPlay(LANGKAIA), NOW)).toBeNull();
  });

  test("the progress is read as before: its key, its version, its contents untouched by a kept run", () => {
    expect(BACK_KEY).not.toBe(PROGRESS_KEY);
    const pr = clearLevel(fresh(), "langkaia", 41000, true).progress;
    expect(readProgress(writeProgress(pr))).toEqual(pr);
    // A kept run is not progress, and progress is not a kept run.
    expect(readProgress(JSON.stringify(keep(atFlag(1))))).toEqual(fresh());
    expect(readRun(writeProgress(pr), newPlay(LANGKAIA), NOW)).toBeNull();
  });

  test("a level changed since (its map, its enemies) drops the run, not misplaces it", () => {
    const k = keep(atFlag(1));
    const map = [...LANGKAIA.map];
    map[3] = map[3].replace(/.$/, map[3].endsWith(".") ? "#" : ".");
    expect(shapeOf({ ...LANGKAIA, map })).not.toBe(shapeOf(LANGKAIA));
    expect(readRun(JSON.stringify(k), newPlay({ ...LANGKAIA, map }), NOW)).toBeNull();
    expect(readRun(JSON.stringify(k), newPlay({ ...LANGKAIA, enemies: (LANGKAIA.enemies ?? []).slice(1) }), NOW)).toBeNull();
    // Another level is not this one's.
    expect(readRun(JSON.stringify({ ...k, id: "akershus" }), newPlay(LANGKAIA), NOW)).toBeNull();
  });

  test("the hour: kept for an interrupted visit, not the next one", () => {
    const k = keep(atFlag(1));
    expect(readRun(JSON.stringify(k), newPlay(LANGKAIA), NOW + BACK_MS - 1)).not.toBeNull();
    expect(readRun(JSON.stringify(k), newPlay(LANGKAIA), NOW + BACK_MS)).toBeNull();
    expect(readRun(JSON.stringify(k), newPlay(LANGKAIA), NOW - 1)).toBeNull();
    expect(keptLevel(JSON.stringify(k), NOW + 1000)).toBe("langkaia");
    expect(keptLevel(JSON.stringify(k), NOW + BACK_MS)).toBeNull();
    expect(keptLevel("{", NOW)).toBeNull();
    expect(keptLevel(null, NOW)).toBeNull();
  });

  test("another body: the run is dropped (its time would be kept under the other's key)", () => {
    const k = keep(atFlag(1));
    expect(readRun(JSON.stringify({ ...k, feel: "snappy" }), newPlay(LANGKAIA), NOW)).toBeNull();
  });
});

describe("a reload is never better than playing on", () => {
  test("a lost heart and a lost life stay lost; a Game over keeps nothing", () => {
    const p = atFlag(2);
    p.hearts = 1;
    p.lives = 1;
    const { p: q } = back(keep(p));
    expect([q.hearts, q.lives]).toEqual([1, 1]);
    p.run.state = "over";
    expect(keepRun(p, NOW)).toBeNull();
  });

  test("mid-fall into a pit: what landing would give (a heart; the last heart a life; the last life nothing kept)", () => {
    // A column past the second flag whose first tile from the top is water: dropped over it, he goes in.
    const m = atFlag(1).map;
    const c0 = Math.ceil(LANGKAIA_FLAG2 / TILE);
    const top = (c: number) => [...Array(200).keys()].find((r) => m.isSolid(c, r) || m.isWater(c, r) || m.isOneWay(c, r)) ?? 0;
    const c = [...Array(400).keys()].map((i) => c0 + i).find((c) => m.isWater(c, top(c)) && m.isWater(c - 1, top(c - 1)) && m.isWater(c + 1, top(c + 1)))!;
    const fall = (hearts: number, lives: number) => {
      const p = atFlag(1);
      p.hearts = hearts;
      p.lives = lives;
      p.safeUntil = 0;
      placeBody(p.body, c * TILE + TILE / 2, top(c) * TILE - 2 * TILE);
      p.body.onGround = false;
      p.body.vy = 1;
      return p;
    };
    expect(fallsOut(fall(3, 3))).not.toBeNull();
    expect(keep(fall(3, 3))).toMatchObject({ hearts: 2, lives: 3, hurt: true });
    expect(keep(fall(1, 3))).toMatchObject({ hearts: HEARTS, lives: 2 });
    expect(keepRun(fall(1, 1), NOW)).toBeNull();
    // Over ground the jump lands, and costs nothing.
    const p = atFlag(1);
    placeBody(p.body, p.flags[1].x + 8, p.flags[1].bottom - 30);
    p.body.onGround = false;
    expect(fallsOut(p)).toBeNull();
    expect(keep(p)).toMatchObject({ hearts: HEARTS, lives: LIVES, hurt: false });
  });

  test("the place is never ahead of the last flag or bench, and the clock never behind", () => {
    const p = atFlag(1);
    for (let i = 0; i < 90; i++) stepPlay(p, RIGHT);
    const steps = p.run.steps;
    const { p: q } = back(keep(p));
    expect(q.body.x).toBeLessThan(p.body.x);
    expect(q.run.steps).toBe(steps);
  });

  test("a boss's fight: back at the bench before it, the boss as a lost life leaves it (its hits kept, asleep)", async () => {
    const def = await loadLevel("nordmarka");
    const p = newPlay(def);
    stepPlay(p, RIGHT);
    const bench = p.benches.at(-1)!;
    placeBody(p.body, bench.x + 60, bench.bottom);
    p.troll!.phase = "walk" as never;
    p.troll!.hits = 1;
    const k = keep(p);
    expect(k.save).toEqual([bench.x, bench.bottom]);
    const { p: q } = back(k, newPlay(def));
    expect(q.troll!.hits).toBe(1);
    expect(q.troll!.phase).toBe("asleep");
    expect(q.body.x + PLAYER.w / 2).toBe(bench.x);
  });
});

describe("best times stay honest", () => {
  test("the clock carries to the step, waits for his first move, then runs as ever", () => {
    const p = atFlag(1);
    p.run.steps = 3000;
    const { p: q } = back(keep(p));
    for (let i = 0; i < 30; i++) stepPlay(q, STILL);
    expect(q.run.steps).toBe(3000);
    for (let i = 0; i < 60; i++) stepPlay(q, RIGHT);
    expect(q.run.state).toBe("running");
    expect(elapsedMs(q)).toBeCloseTo((3000 + 59) * STEP_MS, 5);
  });
});

describe("the page's half (alive/back.ts)", () => {
  // Every file of the suite runs in one process: the page's globals stubbed here are taken away after each test.
  const g = globalThis as Record<string, unknown>;
  const had = { location: g.location, localStorage: g.localStorage };
  afterEach(() => {
    for (const [k, v] of Object.entries(had)) if (v === undefined) delete g[k];
    else g[k] = v;
  });
  const page = (search: string, store: Record<string, string> | "refused") => {
    g.location = { search, hash: "" };
    g.localStorage =
      store === "refused"
        ? {
            getItem: () => {
              throw new Error("refused");
            },
            setItem: () => {
              throw new Error("refused");
            },
            removeItem: () => {
              throw new Error("refused");
            }
          }
        : { getItem: (k: string) => store[k] ?? null, setItem: (k: string, v: string) => void (store[k] = v), removeItem: (k: string) => void delete store[k] };
    return createBack();
  };
  const session = () => ({ lives: 3, purse: 0, cheese: new Set<string>(), paid: new Map<string, number[]>() });
  const noPause = () => false;

  test("refused storage: a level opens and plays as today, nothing thrown", () => {
    const b = page("", "refused");
    const p = newPlay(LANGKAIA);
    expect(() => b.open(p, noPause, session())).not.toThrow();
    expect(p.body.x).toBe(newPlay(LANGKAIA).body.x);
    expect(() => b.react(p, { ...stepPlay(p, RIGHT), flag: 0 })).not.toThrow();
  });

  test("a ?debug page (every stepped page) neither reads, writes nor drops a kept run", () => {
    const store: Record<string, string> = {};
    const k = JSON.stringify({ ...keep(atFlag(1)), at: Date.now() });
    store[BACK_KEY] = k;
    const b = page("?debug&steps=40", store);
    const p = newPlay(LANGKAIA);
    b.open(p, noPause, session());
    expect(p.body.x).toBe(newPlay(LANGKAIA).body.x);
    b.react(p, { ...stepPlay(p, RIGHT), flag: 0 });
    expect(store[BACK_KEY]).toBe(k);
  });

  test("ended: the rune, a Game over or the map drop it; another level opened drops it", () => {
    const store: Record<string, string> = {};
    const b = page("", store);
    const p = newPlay(LANGKAIA);
    b.open(p, noPause, session());
    const ev = stepPlay(p, RIGHT);
    placeBody(p.body, p.flags[0].x, p.flags[0].bottom);
    b.react(p, stepPlay(p, STILL));
    expect(JSON.parse(store[BACK_KEY]).save).toEqual([p.flags[0].x, p.flags[0].bottom]);
    b.react(p, { ...ev, rune: true });
    expect(store[BACK_KEY]).toBeUndefined();
    b.again(p);
    expect(store[BACK_KEY]).toBeDefined();
    b.react(p, { ...ev, over: true });
    expect(store[BACK_KEY]).toBeUndefined();
  });
});
