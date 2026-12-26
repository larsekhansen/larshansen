import { afterEach, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { AT, IDLE, PATIENCE, QUAY_KEY, STILL_AT, createQuay, ringAt, seen, type Show } from "../alive/quay";
import { ring } from "../alive/ring";
import { autopilot } from "../game/bot";
import { newPlay, stepPlay, type Play, type PlayIntent, type PlayOptions } from "../game/play";
import { loadLevel } from "../levels/index";
import { LANGKAIA_ROUTE } from "../levels/routes";
import { deltaE, parseColour } from "../render/fields";
import { quality } from "../view";
import { PUFF, RING, TOWERS, meter, passed } from "./quay";

// The glamour starts at the quay (order 128, ADR 0106). What it must never do is fool him: whatever can hurt him has its glammed look, and
// so its red outline, long before he can come near it, however fast he goes and however late the show's file comes; and the level is
// today's for everyone else (a second visit, a debug address that did not ask, a test, a tool).

const def = await loadLevel("langkaia");
const none: Show = { ahead: () => undefined, far: () => undefined, over: () => undefined };
const world = globalThis as { location?: unknown; localStorage?: unknown };
const real = { location: world.location, localStorage: world.localStorage };
const put = (k: "location" | "localStorage", v: unknown) => Object.defineProperty(globalThis, k, { value: v, configurable: true, writable: true });
let kept: Record<string, string> = {};
const at = (search: string) => {
  kept = {};
  seen.it = false;
  put("location", { search });
  put("localStorage", { getItem: (k: string) => kept[k] ?? null, setItem: (k: string, v: string) => void (kept[k] = v) });
};
afterEach(() => {
  put("location", real.location);
  put("localStorage", real.localStorage);
  view.reduced = false;
  Object.assign(ring, { on: false, tubes: 9, fade: 1 });
  delete quality.show;
  seen.it = false;
});

/** As fast as anyone could go: right held from the first step, a dash whenever there is one (someone who has cleared the level long ago has the pole), up over whatever stops him or is in his way. */
const flatOut = (p: Play): PlayIntent => {
  const near = p.enemies.some((e) => e.x > p.body.x && e.x - p.body.x < 40);
  const jump = (p.body.vx === 0 && p.t > 3) || near || !p.body.onGround;
  return { left: false, right: true, jumpHeld: jump, jumpPressed: jump && p.body.onGround, dash: p.t % 30 === 1 };
};
/** A whole visit: the least distance he ever was from a thing still itself, and whether anything went back to being itself. */
function visit(keys: (p: Play) => PlayIntent | null, body: Pick<PlayOptions, "feather" | "pole" | "feel">, late: number) {
  at("");
  let bring: (s: Show) => void = () => undefined;
  const quay = createQuay(() => undefined, () => new Promise((r) => (bring = r)));
  const p = newPlay(def, body);
  quay.visit(p);
  expect(ring.on).toBe(true);
  quay.drawn();
  const done = new Set<number>();
  const out = { least: Infinity, back: 0, all: -1, steps: 0, calm: 0, far: 0, dashes: 0 };
  return { p, quay, done, out, bring: () => bring(none), run: async () => {
    for (let n = 0; n < 4000 && p.run.state !== "done" && p.run.state !== "over"; n++) {
      if (n === late) bring(none), await Promise.resolve(), await Promise.resolve(), await Promise.resolve();
      const ev = stepPlay(p, keys(p) ?? { left: false, right: true, jumpHeld: false, jumpPressed: false });
      if (ev.dash) out.dashes++;
      quay.step(p);
      out.steps = n;
      out.far = Math.max(out.far, p.body.x);
      if (!ring.on) {
        if (out.all < 0) out.all = n;
        continue;
      }
      p.enemies.forEach((e, i) => {
        // The ring's middle is his finger as drawn, which the view moves: a hundred pixels the wrong way is more than it can be off.
        const calm = ring.calm(e.x, e.y) || ring.calm(e.x + 100, e.y);
        if (calm) {
          out.calm++;
          if (done.has(i)) out.back++;
          out.least = Math.min(out.least, Math.abs(e.x - p.body.x));
        } else done.add(i);
      });
    }
    return out;
  } };
}

/** Where the first thing that can hurt him is. */
const p1 = Math.min(...newPlay(def).enemies.map((e) => e.x));
describe("he is never fooled (order 128)", () => {
  for (const [name, late] of [["at once", 0], ["as late as it is waited for", PATIENCE], ["never", 1e9]] as const)
    test(`from the first step, flat out: everything that can hurt him is glammed long before he is near it, the file here ${name}`, async () => {
      for (const body of [{}, { feel: SNAPPY }, { feel: SNAPPY, feather: true, pole: true }]) {
        const v = visit(flatOut, body, late);
        const out = await v.run();
        // It was played: he came past the first of them, and they were themselves for a while (but for the file that never came).
        expect(out.far).toBeGreaterThan(p1);
        expect(out.calm).toBeGreaterThan(100);
        if (body.pole) expect(out.dashes).toBeGreaterThan(5);
        // Over a screen's width of an upright phone away, always: he has never even had it in view.
        expect(out.least).toBeGreaterThan(235);
        expect(out.back).toBe(0);
        expect(out.all).toBeLessThan(1 + PATIENCE + AT.out + 2);
      }
    });
  test("over the level's whole route, as the suite plays it", async () => {
    const out = await visit(autopilot(LANGKAIA_ROUTE), {}, PATIENCE).run();
    expect(out.far).toBeGreaterThan(2000);
    expect(out.calm).toBeGreaterThan(100);
    expect(out.least).toBeGreaterThan(235);
    expect(out.back).toBe(0);
  });
  test("the ring only ever grows, and faster than he can go", () => {
    for (let a = 1; a < AT.out - AT.ring; a++) expect(ringAt(a) - ringAt(a - 1)).toBeGreaterThan(2.5);
  });
});

describe("shown once, and only where it is wanted", () => {
  const begins = (search: string, before?: Record<string, string>) => {
    at(search);
    Object.assign(kept, before);
    const quay = createQuay(() => undefined, async () => none);
    const p = newPlay(def);
    quay.visit(p);
    return { on: ring.on, quay, p };
  };
  test("no page at all (a test, a tool): today's level", () => {
    put("location", undefined);
    const quay = createQuay(() => undefined, async () => none);
    quay.visit(newPlay(def));
    expect(ring.on).toBe(false);
    expect(ring.calm(768, 240)).toBe(false);
  });
  test("a debug address that did not ask: today's; one that did: every time, and nothing remembered", async () => {
    expect(begins("?debug&told").on).toBe(false);
    expect(begins("?glamour", { [QUAY_KEY]: "1" }).on).toBe(false);
    const b = begins("?debug&glamour", { [QUAY_KEY]: "1" });
    expect(b.on).toBe(true);
  });
  test("a visitor: the first time, remembered as it begins, and never again", async () => {
    const b = begins("");
    expect(b.on).toBe(true);
    b.quay.drawn();
    await new Promise((r) => setTimeout(r, 0));
    for (let n = 0; n < IDLE + 2; n++) stepPlay(b.p, { left: false, right: false, jumpHeld: false, jumpPressed: false }), b.quay.step(b.p);
    expect(kept[QUAY_KEY]).toBe("1");
    const again = createQuay(() => undefined, async () => none);
    again.visit(newPlay(def));
    expect(ring.on).toBe(false);
  });
  test("another level, or not at its start: nothing", async () => {
    at("");
    const quay = createQuay(() => undefined, async () => none);
    quay.visit(newPlay(await loadLevel("akershus")));
    expect(ring.on).toBe(false);
  });
});

describe("nothing is written over him", () => {
  test("the place's name and a sign's words wait from the first picture until he has gone, and no longer", async () => {
    at("?debug&glamour");
    const quay = createQuay(() => undefined, async () => none);
    const p = newPlay(def);
    expect(quay.holds()).toBe(false);
    quay.visit(p);
    let held = 0;
    for (let n = 0; n < IDLE + AT.out + 2; n++) {
      if (quay.holds()) held++;
      else expect(n).toBeGreaterThan(IDLE + AT.snatch);
      stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false });
      quay.step(p);
    }
    expect(held).toBeGreaterThan(IDLE + AT.snatch);
    expect(quay.holds()).toBe(false);
  });
  test("the page asks before it lets a sign speak or the name come up", () => {
    const main = readFileSync(new URL("../main.ts", import.meta.url), "utf8");
    // (Since order 135 a sign's words are feel's file's.)
    expect(readFileSync(new URL("../render/feel.ts", import.meta.url), "utf8")).toContain("const s = quay.holds() ? undefined : signs.find(");
    expect(main).toContain("if (story?.isConnected || feel?.holds()) {");
  });
});

describe("no flashing (ADR 0098), and its colours", () => {
  test("the tubes come on one at a time; the towers' lights go up once and down once", () => {
    expect(AT.tube).toBeGreaterThanOrEqual(6);
    TOWERS.forEach((_, i) => {
      let turns = 0;
      let was = 0;
      for (let a = 1; a < AT.out; a++) {
        const d = Math.sign(meter(a, i) - meter(a - 1, i));
        if (d && d !== was) turns++, (was = d);
      }
      expect(turns).toBe(2);
    });
  });
  test("the ring passes each place once", () => {
    Object.assign(ring, { on: true, x: 200, y: 124 });
    for (const [x, y] of [[0, 80], [288, 240], [768, 244]]) {
      const a = [...Array(AT.out).keys()].filter((n) => Math.hypot(x - 200, y - 124) <= ringAt(n - AT.ring));
      expect(Math.abs(a[0] - (AT.out - a.length))).toBe(0);
      expect(Math.abs(passed(x, y, a[0]))).toBeLessThan(1.5);
    }
  });
  test("with reduced motion: no ring, everything faded in within a second and a bit, never a jump", async () => {
    at("?debug&glamour");
    view.reduced = true;
    const quay = createQuay(() => undefined, async () => none);
    const p = newPlay(def);
    quay.visit(p);
    let was = 0;
    for (let n = 0; n < IDLE + STILL_AT.end + 2; n++) {
      stepPlay(p, { left: false, right: false, jumpHeld: false, jumpPressed: false });
      quay.step(p);
      if (ring.on) expect(ring.fade - was).toBeLessThan(0.03), (was = ring.fade);
    }
    expect(was).toBe(1);
    expect(ring.on).toBe(false);
  });
  test("the ring and the puff: the glamour's own, nothing near what can hurt him, the now, the ledges or the doors", () => {
    const rgb = (c: string) => parseColour(c)!.rgb;
    const keep = { hurt: ROLES.hurt.edge, now: ROLES.now, ledges: STAND.top, doors: ROLES.use };
    for (const c of new Set([...RING, ...PUFF])) {
      expect(Object.values(ENEMY) as string[]).toContain(c);
      for (const k of Object.values(keep)) expect(deltaE(rgb(c), rgb(k))).toBeGreaterThan(15);
    }
  });
});
