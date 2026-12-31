import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Action } from "@larshansen/pixelkit/input";
import { LANGKAIA, celAt, celsOf } from "./acts";
import { RAVEN, VIKING, lookOf } from "./cast";
import { paintTalk, type Painted } from "./painter";
import { setFor } from "./set";
import { GRACE, WAITS, createTalk, jobOf, type Panel } from "./talk";
import { FIRST } from "./words";

// The first talk (order 150, ADR 0137): its words to the letter, and how it is turned and left.

const painted = (kind: "cel" | "words" | "line", more: object): Painted => ({ kind, w: 1, h: 1, x: 0, y: 0, px: new Uint8ClampedArray(4), ...more }) as Painted;

/** The hand on the controls, as the kit's `createInput` keeps it, without a window to listen to. */
const createInput = () => {
  const held: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
  const started = new Set<Action>();
  return { held, pressed: (a: Action) => started.has(a), hold: (a: Action, down: boolean) => (down && !held[a] && started.add(a), void (held[a] = down)), endStep: () => started.clear() };
};

function stood(over: { calm?: boolean } = {}) {
  const input = createInput();
  const log: string[] = [];
  const said: string[] = [];
  let touch = false;
  const panel: Panel = { open: () => void log.push("open"), show: () => void log.push("show"), more: () => void log.push("more"), close: () => void log.push("close"), touched: () => { const t = touch; touch = false; return t; } };
  const talk = createTalk({ lines: FIRST, acts: LANGKAIA, lang: () => "nb", calm: () => !!over.calm, panel, say: (t) => void said.push(t), told: () => void log.push("told") });
  LANGKAIA.forEach((act, n) => {
    talk.take(painted("words", { n, turned: true }));
    for (const { who, cel } of celsOf(act, false)) talk.take(painted("cel", { who, cel }));
    talk.take(painted("line", { n }));
  });
  const run = (n: number) => {
    let g = "holds" as ReturnType<typeof talk.step>;
    for (let i = 0; i < n && g === "holds"; i++) g = talk.step(input);
    return g;
  };
  return { talk, input, log, said, run, touch: () => void (touch = true) };
}

describe("the words", () => {
  test("are the script's, to the letter, in both languages, and nobody else's", () => {
    const script = JSON.parse(readFileSync(join(import.meta.dir, "../../../../docs/games/story/script.json"), "utf8")) as { id: string; say: [string, string, string][] }[];
    const scene = script.find((s) => s.id === "langkaia")!;
    expect(FIRST.map((l) => [l.who, l.said.nb, l.said.en])).toEqual(scene.say.map(([who, nb, en]) => [who as "raven", nb, en]));
  });
  test("name nobody the story has not named", () => {
    for (const f of ["words.ts", "word.ts", "panel.ts", "stage.ts"]) expect(readFileSync(join(import.meta.dir, f), "utf8")).not.toMatch(/Munin|Muninn|Hugin|Odin/i);
  });
});

describe("the faces", () => {
  test("every look a line names there is, each line begins with one for each, and speaks from the first step", () => {
    expect(LANGKAIA.length).toBe(FIRST.length);
    LANGKAIA.forEach((act, n) => {
      expect(act.who).toBe(FIRST[n].who);
      for (const [step, look] of act.raven) (expect(RAVEN).toHaveProperty(look), expect(step).toBeLessThan(act.round));
      for (const [step, look] of act.viking) (expect(VIKING).toHaveProperty(look), expect(step).toBeLessThan(act.round));
      expect(act.raven[0][0] + act.viking[0][0]).toBe(0);
    });
  });
  test("they are alive: both faces change within every line, and blink while it stands", () => {
    for (const act of LANGKAIA)
      for (const who of ["raven", "viking"] as const) {
        const seen = new Set(Array.from({ length: 900 }, (_, t) => celAt(act, who, t, false)));
        expect([...seen].filter((c) => !/[~>]/.test(c)).length).toBeGreaterThan(1);
        expect([...seen].some((c) => c.endsWith("~"))).toBe(true);
      }
  });
  test("with less motion they still change, and nothing lies between two of them", () => {
    for (const act of LANGKAIA) for (const { cel } of celsOf(act, true)) expect(cel).not.toContain(">");
  });
  test("everything a line can show is among what is painted, and can be painted", () => {
    for (const act of LANGKAIA) {
      const all = celsOf(act, false);
      for (let t = 0; t < 2000; t++) for (const who of ["raven", "viking"] as const) expect(all.some((c) => c.who === who && c.cel === celAt(act, who, t, false))).toBe(true);
      for (const { who, cel } of all) for (const v of Object.values(lookOf(who, cel))) expect(v).not.toBeNaN();
    }
  });
  test("the painter has the first line's words and both faces ready before anything else", () => {
    const set = setFor({ w: 360, h: 780, dpr: 3, ground: 468, bar: 60, cell: 6 });
    const pieces = paintTalk(jobOf(FIRST, LANGKAIA, "nb", set, false, false));
    const first: string[] = [];
    for (const p of pieces) {
      first.push(p.kind);
      if (p.kind === "line") break;
      expect(p.px.length).toBe(p.w * p.h * 4);
    }
    expect(first).toEqual(["words", "words", "cel", "cel", "line"]);
  });
});

describe("how it is turned and left", () => {
  test("nothing turns by itself, and it stands as long as he likes", () => {
    const s = stood();
    s.talk.begin({ left: true });
    expect(s.run(WAITS - 1)).toBe("holds");
    expect(s.log).not.toContain("more");
    expect(s.run(60 * 60)).toBe("holds");
    expect(s.talk.at.n).toBe(0);
    // It says once that there is more.
    expect(s.log.filter((l) => l === "more").length).toBe(1);
  });

  test("a jump, up, enter or a touch turns a line; the last one says it is told and the game goes on, and what turned it does nothing else", () => {
    for (const by of ["jump", "up", "enter", "touch"] as const) {
      const s = stood();
      s.talk.begin({ left: true });
      s.run(GRACE + 5);
      for (let k = 0; k < FIRST.length; k++) {
        expect(s.talk.at.n).toBe(k);
        if (by === "touch") s.touch();
        else (s.input.hold(by, true), s.input.hold(by, false));
        expect(s.talk.step(s.input)).toBe(k < FIRST.length - 1 ? "holds" : "over");
        expect(s.input.pressed("jump") || s.input.pressed("up") || s.input.pressed("enter")).toBe(false);
        s.run(3);
      }
      expect(s.log.filter((l) => l !== "show")).toEqual(["open", "told", "close"]);
      expect(s.said).toEqual(FIRST.map((l) => `${l.who === "raven" ? "Ravnen" : "Vikingen"}: ${l.said.nb}`));
      expect(s.talk.due).toBe(false);
      s.talk.begin({ left: true });
      expect(s.talk.open).toBe(false);
    }
  });

  test("each key at each of the first sixty steps: left, right and the dash go on in that very step and are not eaten; a jump in the first fifteen is a jump, and after that turns; down does nothing", () => {
    for (let at = 1; at <= 60; at++)
      for (const key of ["left", "right", "dash", "jump", "up", "enter", "down"] as const) {
        const s = stood();
        s.talk.begin({ left: true });
        expect(s.run(at - 1)).toBe("holds");
        s.input.hold(key, true);
        const goes = s.talk.step(s.input);
        const leaves = key === "left" || key === "right" || key === "dash" || ((key === "jump" || key === "up") && at <= GRACE);
        expect([key, at, goes]).toEqual([key, at, leaves ? "moves" : "holds"]);
        // What leaves it is still there for the game's own step; what turned it is not, though it is still held.
        expect(s.input.pressed(key)).toBe(leaves);
        expect(s.talk.open).toBe(!leaves);
        // Gone in the first steps he had not seen that it began; later, it is an answer.
        expect(s.talk.left).toBe(leaves && at > GRACE);
        if (leaves) (expect(s.log).not.toContain("told"), expect(s.talk.due).toBe(true));
        else expect(s.talk.at.n).toBe(key === "down" || at <= GRACE ? 0 : 1);
      }
  });

  test("a direction he holds already as it comes up closes it at once: it never stops somebody on his way", () => {
    const s = stood();
    s.input.hold("right", true);
    s.input.endStep();
    s.talk.begin({ left: true });
    expect(s.talk.step(s.input)).toBe("moves");
  });

  test("said at the rune, the card comes when it is told, and when it is left too, once", () => {
    for (const leave of [true, false]) {
      const s = stood();
      let card = 0;
      s.talk.begin({ left: true, atEnd: () => void card++ });
      s.run(GRACE + 1);
      expect(card).toBe(0);
      if (leave) (s.input.hold("right", true), s.talk.step(s.input));
      else for (const _ of FIRST) (s.touch(), s.talk.step(s.input));
      expect(card).toBe(1);
      expect(s.talk.due).toBe(leave);
    }
  });

  test("a face that is not painted yet is the one before it: there is never a hole", () => {
    const s = stood();
    s.talk.anew();
    let last: unknown[] = [];
    const input = createInput();
    const talk = createTalk({ lines: FIRST, acts: LANGKAIA, lang: () => "en", calm: () => false, say: () => {}, told: () => {}, panel: { open() {}, more() {}, close() {}, touched: () => false, show: (...a) => void (last = a) } });
    for (const who of ["raven", "viking"] as const) talk.take(painted("cel", { who, cel: LANGKAIA[0][who][0][1] }));
    talk.take(painted("words", { n: 0, turned: true }));
    talk.take(painted("line", { n: 0 }));
    expect(talk.ready).toBe(true);
    talk.begin({ left: true });
    for (let i = 0; i < 400; i++) (talk.step(input), expect(last.every(Boolean)).toBe(true));
  });
});

describe("where it stands", () => {
  const SCREENS = [
    ["Galaxy S25", 360, 780, 3], ["iPhone", 390, 844, 3], ["small", 320, 568, 2], ["S25, side", 780, 360, 3], ["iPhone, side", 844, 390, 3], ["small, side", 568, 320, 2], ["tablet", 820, 1180, 2], ["desktop", 1280, 720, 1], ["wide", 2560, 1080, 1]
  ] as const;
  for (const [name, w, h, dpr] of SCREENS)
    test(name, () => {
      const bar = w > h ? 36 : 84;
      const s = setFor({ w, h, dpr, ground: h * 0.6, bar, cell: Math.round((h > w ? w : h) * dpr * 0.0056) });
      const css = s.scale / dpr;
      for (const f of [s.raven, s.viking]) {
        expect(f.x).toBeGreaterThanOrEqual(0);
        expect(f.y * css).toBeGreaterThanOrEqual(bar);
        expect((f.x + f.w) * css).toBeLessThanOrEqual(w);
        expect((f.y + f.h) * css).toBeLessThanOrEqual(h);
        expect(f.w).toBeGreaterThan(80);
      }
      // The same distance from the middle, so the two can change sides.
      expect(Math.abs(s.w - (s.viking.x + s.viking.w) - s.raven.x)).toBeLessThanOrEqual(2);
      expect(s.raven.x + s.raven.w).toBeLessThanOrEqual(s.viking.x);
      // Upright the two of them are still seen standing in the street over it.
      if (h > w) expect((s.words.y - 14 - 6 * s.words.cell) * css).toBeGreaterThan(h * 0.6);
    });
});
