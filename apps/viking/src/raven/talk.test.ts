import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Action } from "@larshansen/pixelkit/input";
import { LANGKAIA, SLOTTET, celAt, celsOf } from "./acts";
import { RAVEN, VIKING, lookOf, paintWords } from "./cast";
import { paintTalk, type Painted } from "./painter";
import { SCENES } from "./scenes";
import { setFor } from "./set";
import { TALKS } from "./story";
import { GRACE, WAITS, createTalk, jobOf, type Panel } from "./talk";
import { NAME } from "./word";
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
    for (const [id, { lines, after }] of Object.entries(SCENES)) expect(lines.map((l) => [l.who, l.said.nb, l.said.en]), id).toEqual(script.find((s) => s.id === id)!.say.filter(([who]) => who).slice(after ?? 0).map(([who, nb, en]) => [who as "raven", nb, en]));
  });
  test("each scene there is a name for has its lines and its faces, and no other; the first line of one that begins with his call is the call", () => {
    // (`once` is no talk: it happens, `once.ts`.)
    expect(Object.keys(SCENES).sort()).toEqual(Object.keys(TALKS).filter((id) => TALKS[id] !== "once").sort());
    for (const [id, how] of Object.entries(TALKS)) if (how === "call") expect(SCENES[id].lines[0].said).toEqual({ nb: NAME, en: NAME });
    expect(FIRST).toBe(SCENES.langkaia.lines);
  });
  test("name nobody the story has not named", () => {
    for (const f of ["words.ts", "word.ts", "panel.ts", "stage.ts", "scenes.ts", "raven.ts", "once.ts", "wind.ts", "brother.ts", "../alive/chair.ts", "../alive/dent.ts"]) expect(readFileSync(join(import.meta.dir, f), "utf8")).not.toMatch(/Munin|Muninn|Hugin|Odin/i);
  });
});

describe("the faces", () => {
  const EVERY = Object.values(SCENES).flatMap((s) => s.acts);
  test("he misses him only while the viking looks somewhere else (order 151)", () => {
    const last = SLOTTET[2];
    let seen = 0;
    for (let t = 0; t < 3000; t++) if (celAt(last, "raven", t, false).startsWith("misses")) (seen++, expect(celAt(last, "viking", t, false)).toMatch(/^out|>out/));
    expect(seen).toBeGreaterThan(60);
  });
  test("every look a line names there is, each line begins with one for each, and speaks from the first step", () => {
    for (const { lines, acts } of Object.values(SCENES)) expect(acts.length).toBe(lines.length);
    for (const { lines, acts } of Object.values(SCENES)) acts.forEach((act, n) => {
      expect(act.who).toBe(lines[n].who);
      for (const [step, look] of act.raven) (expect(RAVEN).toHaveProperty(look), expect(step).toBeLessThan(act.round));
      for (const [step, look] of act.viking) (expect(VIKING).toHaveProperty(look), expect(step).toBeLessThan(act.round));
      expect(act.raven[0][0] + act.viking[0][0]).toBe(0);
    });
  });
  test("while a loudspeaker says something nobody else has his mouth open (order 152), and its balloon is another's than theirs", () => {
    const set = setFor({ w: 360, h: 780, dpr: 3, ground: 468, bar: 60, cell: 6 });
    let n = 0;
    for (const { acts, lines } of Object.values(SCENES)) acts.forEach((act, k) => {
      if (act.who !== "speaker") return;
      n++;
      for (const [, look] of act.raven) expect((RAVEN[look as keyof typeof RAVEN] as { face: { gape?: number } }).face.gape ?? 0, look).toBeLessThan(0.06);
      const blare = paintWords(set, "speaker", lines[k].said.nb, true);
      const [theirs, colours] = [paintWords(set, "raven", lines[k].said.nb, true), (b: typeof blare) => new Set(b.plate.px).size];
      expect([...new Set(blare.plate.px)].some((c) => ![...new Set(theirs.plate.px)].includes(c))).toBe(true);
      expect(colours(blare)).toBeGreaterThan(2);
      // It points up, out of the picture of the two, and never into a face.
      expect(blare.y + blare.plate.h).toBeLessThan(Math.min(set.raven.y, set.viking.y));
    });
    expect(n).toBe(1);
  });
  test("they are alive: both faces change within every line, and blink while it stands", () => {
    for (const act of EVERY)
      for (const who of ["raven", "viking"] as const) {
        const seen = new Set(Array.from({ length: 900 }, (_, t) => celAt(act, who, t, false)));
        expect([...seen].filter((c) => !/[~>]/.test(c)).length).toBeGreaterThan(1);
        expect([...seen].some((c) => c.endsWith("~"))).toBe(true);
      }
  });
  test("with less motion they still change, and nothing lies between two of them", () => {
    for (const act of EVERY) for (const { cel } of celsOf(act, true)) expect(cel).not.toContain(">");
  });
  test("everything a line can show is among what is painted, and can be painted", () => {
    for (const act of EVERY) {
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
  test("one that goes on from his call is not ready before the second line is, and begins with it", () => {
    const { lines, acts } = SCENES.slottet;
    const said: string[] = [];
    const talk = createTalk({ lines, acts, first: 1, lang: () => "nb", calm: () => false, say: (s) => void said.push(s), told: () => {}, panel: { open() {}, show() {}, more() {}, close() {}, touched: () => false } });
    talk.take(painted("line", { n: 0 }));
    expect(talk.ready).toBe(false);
    talk.take(painted("line", { n: 1 }));
    expect(talk.ready).toBe(true);
    talk.begin({ left: false, from: 1 });
    expect(talk.at.n).toBe(1);
    expect(said).toEqual(["Ravnen: Da skal han svare «Váfuðr»."]);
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

describe("by the fire (order 152)", () => {
  const { lines, acts, rests } = SCENES.nordmarka;
  const sat = () => {
    const input = createInput();
    const log: string[] = [];
    let shown: (Painted | null)[] = [];
    let burns = 0;
    const talk = createTalk({ lines, acts, rests, fire: true, lang: () => "nb", calm: () => false, say: () => {}, told: () => void log.push("told"), panel: { open() {}, show: (...a) => void (shown = a), more: () => void log.push("more"), close: (slowly) => void log.push(slowly ? "fades" : "close"), touched: () => false, burn: () => void burns++ } });
    acts.forEach((act, n) => {
      talk.take(painted("words", { n, turned: true }));
      for (const { who, cel } of celsOf(act, false)) talk.take(painted("cel", { who, cel }));
      talk.take(painted("line", { n }));
    });
    const press = () => (input.hold("jump", true), input.hold("jump", false), talk.step(input));
    const run = (n: number) => { let [g, k] = ["holds" as ReturnType<typeof talk.step>, 0]; while (k < n && g === "holds") (g = talk.step(input)), k++; return { g, k }; };
    talk.begin({ left: true });
    run(GRACE + 1);
    for (let i = 0; i < lines.length - 1; i++) (press(), run(20));
    expect(talk.at.n).toBe(lines.length - 1);
    return { talk, input, log, press, run, words: () => shown[2], faces: () => shown.slice(0, 2), burns: () => burns };
  };
  test("he looks at nobody while «Jeg bar ham.» stands, and nobody has the last look: they come to rest on the fire, both of them", () => {
    const last = acts.at(-1)!;
    for (const [, look] of last.raven) expect(RAVEN[look as "bore"].face.look[1]).toBeGreaterThan(0.4);
    expect(VIKING[last.viking.at(-1)![1] as "there"].look[1]).toBeGreaterThan(0.4);
    // And in the five before it he does look at him.
    for (const act of acts.slice(0, -1)) expect(act.raven.some(([, look]) => RAVEN[look as "bore"].face.look[0] >= 0.6 && Math.abs(RAVEN[look as "bore"].face.look[1]) < 0.2)).toBe(true);
  });
  test("«Akershus festning» stands till it is turned, as every line; the last one is let be quiet: its words go, they sit there, and then it fades", () => {
    const s = sat();
    expect(s.run(4000).g).toBe("holds");
    expect(s.press()).toBe("holds");
    expect(s.log).toEqual(["more", "told"]);
    expect(s.words()).toBeNull();
    expect(s.faces().every(Boolean)).toBe(true);
    const { g, k } = s.run(4000);
    expect([g, k]).toEqual(["over", rests!.quiet]);
    expect(s.log.at(-1)).toBe("fades");
    expect(s.burns()).toBeGreaterThan(100);
  });
  test("turned sooner than it is read, it stands its time; pressed once more, or with a step to the side, it is over at once", () => {
    const early = sat();
    early.press();
    expect(early.words()).not.toBeNull();
    expect(early.run(4000)).toEqual({ g: "over", k: rests!.least + rests!.quiet - 21 });
    const twice = sat();
    twice.press();
    twice.run(3);
    expect(twice.press()).toBe("over");
    const goes = sat();
    goes.press();
    goes.input.hold("right", true);
    expect(goes.talk.step(goes.input)).toBe("moves");
    for (const s of [early, twice, goes]) (expect(s.log.filter((l) => l === "told").length).toBe(1), expect(s.talk.due).toBe(false));
  });
  test("both faces are painted by the fire, with what is another colour when it burns lower and higher; less than a third of them", () => {
    const set = setFor({ w: 360, h: 780, dpr: 3, ground: 468, bar: 60, cell: 6 });
    let n = 0;
    for (const p of paintTalk({ ...jobOf(lines, acts, "nb", set, false, true, "fire"), acts: acts.slice(0, 1) })) {
      if (p.kind !== "cel") continue;
      n++;
      expect(p.burns!.length).toBe(2);
      for (const b of p.burns!) (expect(b.length / 2).toBeGreaterThan(200), expect(b.length / 2).toBeLessThan((p.w * p.h) / 3));
    }
    expect(n).toBeGreaterThan(3);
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
