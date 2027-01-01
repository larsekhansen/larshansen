import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Action } from "@larshansen/pixelkit/input";
import { AWAY, CRANES, EARS, HUSH, LAKE, LANGKAIA, LISTENS, SLOTTET, THINKS, celAt, celsOf, type Acted } from "./acts";
import { LOKI, RAVEN, VIKING, lookOf, paintWords, type RavenLook } from "./cast";
import type { Mien } from "../page/viking";
import { paintTalk, type Painted } from "./painter";
import { NOT_YET, ON } from "./panel";
import { SCENES, type Scene } from "./scenes";
import { setFor } from "./set";
import { TALKS } from "./story";
import { GRACE, READ, UNSEEN, createTalk, jobOf, readBy, type Panel, type Press, type Rests } from "./talk";
import { NAME, OR_MAYBE } from "./word";
import { FIRST, type Line } from "./words";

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
  const does: Press[] = [];
  const panel: Panel = { open: () => void log.push("open"), show: () => void log.push("show"), more: () => void log.push("more"), press: (d) => void does.push(d), close: () => void log.push("close"), touched: () => { const t = touch; touch = false; return t; } };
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
  return { talk, input, log, said, does, run, touch: () => void (touch = true) };
}

/** What the script calls a level by another name. */
const ID: Record<string, string> = { vigelandsparken: "vigeland", encore: "show" };
describe("the words", () => {
  test("are the script's, to the letter, in both languages, and nobody else's", () => {
    const script = JSON.parse(readFileSync(join(import.meta.dir, "../../../../docs/games/story/script.json"), "utf8")) as { id: string; say: [string, string, string][] }[];
    // (A level's own talk first, then what else there is in it, as the script has them: the board on the bench comes after the ship there.)
    for (const id of new Set(Object.keys(SCENES).map((name) => name.split("/")[0]))) {
      // (Gamlebyen's first line is said by his bill, in letters of its own.)
      const first: Scene = { lines: [{ who: "raven", said: { nb: OR_MAYBE.nb.join(" "), en: OR_MAYBE.en.join(" ") } }], acts: [] };
      const own: Scene = TALKS[id] === "passing" ? first : SCENES[id] ?? { lines: [], acts: [] };
      const all = [own, ...Object.entries(SCENES).filter(([name]) => name.startsWith(`${id}/`)).map(([, s]) => s)].flatMap((s) => s.lines);
      expect(all.map((l) => [l.who, l.said.nb, l.said.en]), id).toEqual(script.find((s) => s.id === (ID[id] ?? id))!.say.filter(([who]) => who).slice(own.after ?? 0).map(([who, nb, en]) => [who as "raven", nb, en]));
    }
  });
  test("each scene there is a name for has its lines and its faces, and no other; the first line of one that begins with his call is the call", () => {
    // (`once` is no talk: it happens, `once.ts`; nor is `passing`, which is said by his bill.)
    // (And Loki's question, order 157, is no scene by itself: it is asked again of whoever did not get home after it.)
    expect(Object.keys(SCENES).filter((id) => id !== "encore/asks").sort()).toEqual(Object.keys(TALKS).filter((id) => TALKS[id] !== "once" && TALKS[id] !== "passing").sort());
    for (const [id, how] of Object.entries(TALKS)) if (how === "call") expect(SCENES[id].lines[0].said).toEqual({ nb: NAME, en: NAME });
    expect(FIRST).toBe(SCENES.langkaia.lines);
  });
  test("name nobody the story has not named", () => {
    for (const f of ["words.ts", "word.ts", "panel.ts", "stage.ts", "scenes.ts", "raven.ts", "once.ts", "wind.ts", "brother.ts", "../alive/chair.ts", "../alive/dent.ts"]) expect(readFileSync(join(import.meta.dir, f), "utf8")).not.toMatch(/Munin|Muninn|Hugin|Odin/i);
  });
});

describe("the faces", () => {
  const EVERY = Object.values(SCENES).flatMap((s) => s.acts).filter((act) => !act.near);
  test("he misses him only while the viking looks somewhere else (order 151)", () => {
    const last = SLOTTET[2];
    let seen = 0;
    for (let t = 0; t < 3000; t++) if (celAt(last, "raven", t, false).startsWith("misses")) (seen++, expect(celAt(last, "viking", t, false)).toMatch(/^out|>out/));
    expect(seen).toBeGreaterThan(60);
  });
  test("every look a line names there is, each line begins with one for each, and speaks from the first step", () => {
    for (const { lines, acts } of Object.values(SCENES)) expect(acts.length).toBe(lines.length);
    for (const { lines, acts } of Object.values(SCENES)) acts.forEach((act, n) => {
      // (Loki has the viking's place in the picture, order 157, and his own looks.)
      expect<string>(act.who).toBe(lines[n].who === "loki" ? "viking" : lines[n].who);
      for (const [step, look] of act.raven) (expect(/^ring\d$/.test(look) || look in RAVEN, look).toBe(true), expect(step).toBeLessThan(act.round));
      for (const [step, look] of act.viking) (expect(look.startsWith("l_") ? LOKI : VIKING).toHaveProperty(look), expect(step).toBeLessThan(act.round));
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
      for (const { who, cel } of all) if (who !== "near") for (const v of Object.values(lookOf(who, cel))) expect(v).not.toBeNaN();
    }
  });
  test("what Loki asks is painted to its end: every look of his, and what is between two of them (order 157)", () => {
    const { lines, acts, place } = SCENES["encore/asks"];
    const done: number[] = [];
    for (const p of paintTalk(jobOf(lines, acts, "nb", setFor({ w: 360, h: 780, dpr: 1, ground: 468, bar: 60, cell: 6 }), false, false, place))) if (p.kind === "line") done.push(p.n);
    expect(done).toEqual([0, 1, 2]);
  }, 30000);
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
    const read = readBy(FIRST[0].said.nb);
    expect(s.run(read - 1)).toBe("holds");
    expect(s.log).not.toContain("more");
    expect(s.run(1)).toBe("holds");
    expect(s.log).toContain("more");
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
    for (let i = 0; i < 400; i++) (talk.step(input), expect(last.slice(0, 3).every(Boolean)).toBe(true));
  });
});

describe("what the large button says (order 156)", () => {
  const over = (lines: readonly Line[], acts: readonly Acted[], rests?: Rests) => {
    const input = createInput();
    let now: Press | null = null;
    let words: Painted | null = null;
    const talk = createTalk({ lines, acts, rests, lang: () => "nb", calm: () => false, say: () => {}, told: () => {}, panel: { open() {}, show: (_r, _v, w) => void (words = w), more() {}, press: (d) => void (now = d), close: () => void (now = "jumps"), touched: () => false } });
    acts.forEach((act, n) => {
      talk.take(painted("words", { n, turned: true }));
      for (const { who, cel } of celsOf(act, false)) talk.take(painted("cel", { who, cel }));
      talk.take(painted("line", { n }));
    });
    talk.begin({ left: true });
    return { talk, input, does: () => now, words: () => words };
  };
  test("what the next press comes to, at each step of every talk there is: a jump in the first steps, then the next line, and nothing where nothing is said", () => {
    for (const [scene, { lines, acts, rests }] of Object.entries(SCENES)) {
      const s = over(lines, acts, rests);
      const seen = new Set<Press>();
      const near = !!acts[0].near;
      for (let k = 1, g = "holds"; k < 6000 && g === "holds"; k++) {
        const was = s.talk.at;
        const said = s.does()!;
        seen.add(said);
        const press = k % 130 === 0;
        if (press) (s.input.hold("jump", true), s.input.hold("jump", false));
        g = s.talk.step(s.input);
        if (said === "turns") expect([scene, !!s.words() || was.t < 2 || press]).toEqual([scene, true]);
        if (press && g === "holds") expect([scene, k, s.talk.at.n > was.n]).toEqual([scene, k, said === "turns" && was.n < lines.length - 1]);
        if (said === "jumps") expect(was.age).toBeLessThan(GRACE);
      }
      expect([scene, s.does()]).toEqual([scene, "jumps"]);
      expect([scene, seen.has("jumps")]).toEqual([scene, !near]);
      expect([scene, seen.has("nothing")]).toEqual([scene, near || !!rests || acts.some((a) => a.late)]);
    }
  });
  test("it says «Videre» in Norwegian and Next in English, and a line says that it waits as soon as it can have been read, and never after three seconds", () => {
    expect(ON).toEqual({ nb: "Videre", en: "Next" });
    // In a silence: not yet. (Empty, one newcomer of two took it for a picture that had stuck.)
    expect(NOT_YET).toBe("…");
    for (const { lines } of Object.values(SCENES)) for (const { said } of lines) for (const lang of ["nb", "en"] as const) {
      const r = readBy(said[lang]);
      expect(r).toBeLessThanOrEqual(READ.most);
      // Twenty-four letters a second and half a second to find it: nobody has been told before they have read it.
      expect(r).toBeGreaterThanOrEqual(Math.min(READ.most, 30 + (said[lang].length / 25) * 60));
    }
  });
});

describe("by the fire (order 152)", () => {
  const { lines, acts, rests } = SCENES.nordmarka;
  const sat = () => {
    const input = createInput();
    const log: string[] = [];
    let shown: (Painted | null | undefined)[] = [];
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

describe("into the feather (order 155)", () => {
  const { lines, acts } = SCENES.bygdoy;
  const bent = (next = true) => {
    const input = createInput();
    const log: string[] = [];
    const said: string[] = [];
    const turns: number[] = [];
    let shown: (Painted | null | undefined)[] = [];
    const talk = createTalk({ lines, acts, lang: () => "nb", calm: () => false, say: (s) => void said.push(s), told: () => void log.push("told"), panel: { open() {}, show: (...a) => void (shown = a), more: () => void log.push("more"), close: () => void log.push("close"), touched: () => false } });
    const fill = (n: number) => {
      for (const turned of [true, false]) talk.take(painted("words", { n, turned }));
      for (const { who, cel } of celsOf(acts[n], false)) talk.take(painted("cel", { who, cel }));
      talk.take(painted("line", { n }));
    };
    fill(0);
    if (next) (fill(1), fill(2));
    const press = () => (input.hold("jump", true), input.hold("jump", false), talk.step(input));
    const run = (n: number) => { let g = "holds" as ReturnType<typeof talk.step>; for (let k = 0; k < n && g === "holds"; k++) g = talk.step(input); return g; };
    talk.begin({ left: true, turns: (n) => void turns.push(n) });
    return { talk, input, log, said, turns, press, run, fill, near: () => shown[3] as { cel: string } | null, words: () => shown[2], faces: () => shown.slice(0, 2) };
  };
  const { gone, goes } = acts[0];
  test("one picture stands in place of the two faces, in two looks: he calls, and then he listens, and blinks once, as anybody alive does", () => {
    const s = bent();
    const seen: string[] = [];
    for (let t = 0; t < goes!; t++) {
      expect(s.faces()).toEqual([null, null]);
      if (seen.at(-1) !== s.near()!.cel) seen.push(s.near()!.cel);
      expect(!!s.words()).toBe(t < gone!);
      s.run(1);
    }
    expect(seen).toEqual(["calls", "listens", "shuts", "listens"]);
  });
  test("then nothing for two seconds and more: nothing is said, no music, and no press shortens it or is kept; it goes on by itself", () => {
    for (const presses of [false, true]) {
      const s = bent();
      let quiet = 0;
      for (let t = 1; t < 400 && s.talk.at.n === 0; t++) {
        expect(s.talk.hushed).toBe(true);
        if (t > GRACE && presses) s.press();
        else s.run(1);
        if (s.talk.at.n === 0 && !s.words()) quiet++;
      }
      expect(quiet).toBeGreaterThanOrEqual(120);
      expect(s.said).toEqual(["Ravnen: Vindr.", "Ravnen: Det pleier å virke."]);
      expect(s.talk.at).toMatchObject({ n: 1, t: 0 });
      expect([!!s.words(), ...s.faces().map(Boolean), s.near()]).toEqual([true, true, true, null]);
      expect(s.log).toEqual([]);
      expect(s.turns).toEqual([1]);
    }
  });
  test("whoever presses in the silence is looked at, and then he is back at the feather; before it nobody is, and it lasts as long as ever", () => {
    const s = bent();
    s.run(gone! - 10);
    s.press();
    expect(s.near()!.cel).toBe("calls");
    s.run(14);
    expect(s.near()!.cel).toBe("listens");
    s.press();
    for (let k = 1; k < HUSH.looks; k++) {
      expect([s.near()!.cel, s.words()]).toEqual(["hushes", null]);
      // Nobody is stared at for pressing again and again.
      s.press();
    }
    expect(s.near()!.cel).toBe("hushes");
    for (let k = 0; k < HUSH.again; k++) s.press(), expect(s.near()!.cel).not.toBe("hushes");
    s.press();
    expect(s.near()!.cel).toBe("hushes");
    s.run(goes! - s.talk.at.t - 1);
    expect(s.talk.at.n).toBe(0);
    s.run(1);
    expect(s.talk.at).toMatchObject({ n: 1, t: 0 });
  });
  test("it waits for the faces that come after it rather than show none", () => {
    const s = bent(false);
    s.run(goes! + 200);
    expect(s.talk.at.n).toBe(0);
    s.fill(1);
    s.run(1);
    expect(s.talk.at.n).toBe(1);
  });
  test("whoever wants on can go at any step of it, and has not heard it", () => {
    for (const at of [UNSEEN.till, gone!, goes! - 1]) {
      const s = bent();
      s.run(at);
      s.input.hold("right", true);
      expect(s.talk.step(s.input)).toBe("moves");
      expect([s.talk.due, s.log.includes("told")]).toEqual([true, false]);
    }
  });
  test("a press that was on its way before the picture can have been seen is not heard: not a jump, and not a step to the side, till it is let go or has been held long", () => {
    for (const key of ["jump", "right", "left", "dash"] as const) for (const at of [0, 9, UNSEEN.till - 1]) {
      const s = bent();
      s.run(at);
      s.input.hold(key, true);
      expect(s.run(UNSEEN.long - 5)).toBe("holds");
      s.input.hold(key, false);
      expect(s.run(20)).toBe("holds");
      s.input.hold("right", true);
      expect(s.talk.step(s.input)).toBe("moves");
      expect(s.talk.left).toBe(true);
    }
    const s = bent();
    s.input.hold("right", true);
    expect(s.run(UNSEEN.long)).toBe("holds");
    expect(s.run(1)).toBe("moves");
  });
  test("«Han hører dårlig når han er død.» comes after a breath, which no press shortens, and the music with it", () => {
    const s = bent();
    s.run(goes! + 30);
    expect([s.talk.at.n, s.talk.hushed]).toEqual([1, true]);
    expect(s.press()).toBe("holds");
    const { late } = acts[2];
    expect(late).toBeGreaterThanOrEqual(30);
    for (let t = 1; t < late!; t++) {
      expect(s.press()).toBe("holds");
      expect([s.talk.at.n, s.words(), s.talk.hushed]).toEqual([2, null, true]);
    }
    expect(s.said.length).toBe(2);
    s.run(1);
    expect([!!s.words(), s.talk.hushed, s.said.length]).toEqual([true, false, 3]);
    s.run(20);
    expect(s.press()).toBe("over");
    expect(s.log).toEqual(["told", "close"]);
  });
  test("the picture can be painted, by day and by night, on every screen; its two looks are two, and his word is in it and never the other way round", () => {
    for (const [w, h, dpr] of [[360, 780, 3], [780, 360, 3], [320, 568, 2], [1280, 720, 1]] as const) {
      const set = setFor({ w, h, dpr, ground: h * 0.6, bar: w > h ? 36 : 84, cell: 6 });
      for (const night of [false, true]) {
        const pieces: Painted[] = [];
        for (const p of paintTalk({ ...jobOf(lines, acts, "nb", set, night, false, "hall"), acts: acts.slice(0, 1) })) pieces.push(p);
        const cels = pieces.filter((p) => p.kind === "cel");
        expect(cels.map((p) => p.who + "/" + p.cel)).toEqual(["near/calls", "near/listens", "near/shuts", "near/hushes"]);
        expect(Buffer.compare(Buffer.from(cels[0].px), Buffer.from(cels[1].px))).not.toBe(0);
        // It can begin when the two are there; the blink may come after.
        expect(pieces.findIndex((p) => p.kind === "line")).toBe(pieces.indexOf(cels[2]) - 1);
        for (const p of pieces) if (p.kind === "words") {
          const x0 = p.turned ? set.w - set.near.x - set.near.w : set.near.x;
          expect(p.x).toBeGreaterThanOrEqual(x0);
          expect(p.x + p.w).toBeLessThanOrEqual(x0 + set.near.w + 1);
          expect(p.y).toBeGreaterThanOrEqual(set.near.y - 2);
        }
      }
      expect(set.near.x).toBeGreaterThanOrEqual(0);
      expect(set.near.x + set.near.w).toBeLessThanOrEqual(set.w);
      expect(set.near.y + set.near.h).toBeLessThanOrEqual(set.h);
    }
  });
});

/** A talk with everything painted, begun; and what there is of it to see. */
function told(scene: string) {
  const { lines, acts, rests } = SCENES[scene];
  const input = createInput();
  const log: string[] = [];
  let does: Press | null = null;
  let shown: (Painted | null | undefined)[] = [];
  const talk = createTalk({ lines, acts, rests, lang: () => "nb", calm: () => false, say: () => {}, told: () => void log.push("told"), panel: { open() {}, show: (...a) => void (shown = a), more: () => void log.push("more"), press: (d) => void (does = d), close: (slowly) => void log.push(slowly ? "fades" : "close"), touched: () => false } });
  acts.forEach((act, n) => {
    talk.take(painted("words", { n, turned: true }));
    for (const { who, cel } of celsOf(act, false)) talk.take(painted("cel", { who, cel }));
    talk.take(painted("line", { n }));
  });
  const press = () => (input.hold("jump", true), input.hold("jump", false), talk.step(input));
  const run = (n: number) => { let g = "holds" as ReturnType<typeof talk.step>; for (let k = 0; k < n && g === "holds"; k++) g = talk.step(input); return g; };
  talk.begin({ left: true });
  const cel = (k: 0 | 1) => (shown[k] as { cel: string } | null)?.cel ?? "";
  return { talk, input, log, press, run, does: () => does, words: () => shown[2], raven: () => cel(0), viking: () => cel(1) };
}
/** What his face is at, without what is between two and without a blink. */
const plain = (cel: string) => cel.replace(/~$/, "").replace(/^.*>(.*):\d$/, "$1");

describe("with his back to him (order 156)", () => {
  test("the looks that are painted so are the ones the page knows of, and nothing lies between one of them and one that is not", () => {
    expect(Object.entries(RAVEN).filter(([, l]) => (l as RavenLook).away).map(([k]) => k).sort()).toEqual([...AWAY].filter((k) => !k.startsWith("ring")).sort());
    for (let k = 0; k < 10; k++) expect([AWAY.has(`ring${k}`), (lookOf("raven", `ring${k}`) as RavenLook).away]).toEqual([true, true]);
    for (const { acts } of Object.values(SCENES)) for (const act of acts) for (const { who, cel } of celsOf(act, false)) if (who === "raven" && cel.includes(">")) {
      const [a, b] = cel.replace(/:\d~?$/, "").split(">");
      expect([cel, AWAY.has(a)]).toEqual([cel, AWAY.has(b)]);
    }
  });
  test("a picture between two looks faces as they do: straight at one, with his back to him, or from the side (it was from the side between two that were straight at one)", () => {
    let ahead = 0;
    for (const [name, { acts }] of Object.entries(SCENES)) for (const act of acts) for (const { who, cel } of celsOf(act, false)) if (who === "raven" && cel.includes(">")) {
      const faces = (n: string) => { const l = lookOf("raven", n) as RavenLook; return l.both ? "ahead" : l.away ? "away" : "side"; };
      for (const end of cel.replace(/:\d~?$/, "").split(">")) expect([name, cel, faces(cel)]).toEqual([name, cel, faces(end)]);
      if (faces(cel) === "ahead") ahead++;
    }
    expect(ahead).toBeGreaterThan(0);
  });
  test("Bjørvika: he says it to the town; then it is quiet for longer than by the ship, no press shortens it, and he looks at whoever presses; he begins to say something and does not", () => {
    const s = told("bjorvika");
    s.run(80);
    expect([s.talk.away, s.talk.hushed, s.does()]).toEqual([true, true, "turns"]);
    s.press();
    const { late, hushes } = CRANES[1];
    expect(late).toBeGreaterThan(LISTENS);
    const seen: string[] = [];
    for (let t = 1; t < late!; t++) {
      expect(t === 30 || t === 200 ? s.press() : s.run(1)).toBe("holds");
      expect([t, s.talk.at.n, s.words(), s.does(), s.talk.away, s.talk.hushed]).toEqual([t, 1, null, "nothing", true, true]);
      const now = plain(s.raven());
      if (t >= 36 && t < 66) expect(now).toBe(hushes!);
      if (now !== seen.at(-1)) seen.push(now);
    }
    // His bill is open in it, twice, with no word; and then it is shut.
    const opens = seen.map((l) => (RAVEN[l as "would"].face.gape ?? 0) > 0.05);
    expect(opens.filter((o, k) => o && !opens[k - 1]).length).toBeGreaterThanOrEqual(1);
    expect(opens.at(-1)).toBe(false);
    s.run(1);
    expect([!!s.words(), s.does(), s.talk.away]).toEqual([true, "turns", false]);
    expect((RAVEN[plain(s.raven()) as "whoelse"] as RavenLook).both).toBe(true);
  });
  test("Bjørvika: the viking has the answer on his tongue and keeps it, and that is the last there is of it, however soon the line is turned", () => {
    for (const soon of [2, 60, 600]) {
      const s = told("bjorvika");
      s.run(40);
      s.press();
      s.run(THINKS + soon);
      const mouths = new Set<string>();
      expect(s.press()).toBe("holds");
      expect(s.log).toContain("told");
      expect(s.does()).toBe("nothing");
      let g = "holds";
      while (g === "holds") (g = s.run(1)), mouths.add(plain(s.viking()));
      expect(plain(s.viking())).toBe("keepsit");
      if (soon < 60) expect(mouths.has("wouldsay")).toBe(true);
      expect(VIKING.keepsit.gape).toBe(0);
      expect(s.log.at(-1)).toBe("fades");
    }
  });
});

describe("by the lake (order 156)", () => {
  test("the viking asks with his hands over his ears, before there is a word; the raven answers, and looks out over the water while his bill is still open", () => {
    const s = told("ostensjovannet");
    const hands = (cel: string) => !!(VIKING[plain(cel) as "ears"] as Mien).ears;
    for (let t = 1; t < EARS; t++) {
      // (A jump in the first steps is still a jump, and no press brings the answer sooner.)
      expect(t > 20 && t % 9 === 0 ? s.press() : s.run(1)).toBe("holds");
      expect([t, s.words(), hands(s.viking()), s.does() === "turns"]).toEqual([t, null, true, false]);
    }
    expect(s.talk.away).toBe(false);
    s.run(1);
    expect([!!s.words(), s.does(), hands(s.viking())]).toEqual([true, "turns", true]);
    let away = 0;
    while (!s.talk.away) s.run(1), away++;
    expect(away).toBeLessThan(60);
    expect(RAVEN[plain(s.raven()) as "lightly"].face.gape).toBeGreaterThan(0.05);
    s.run(200);
    expect([hands(s.viking()), s.talk.hushed, s.talk.laps]).toEqual([false, false, true]);
  });
  test("then only the lake is heard, and a ring spreads on it; whoever presses is looked at, and it is no shorter; what he says is small, and nobody looks at anybody", () => {
    const s = told("ostensjovannet");
    s.run(EARS + 80);
    s.press();
    const rings: number[] = [];
    let plips = 0;
    for (let t = 1; t < LAKE; t++) {
      expect(t === 180 ? s.press() : s.run(1)).toBe("holds");
      expect([t, s.talk.at.n, s.words(), s.does(), s.talk.hushed, s.talk.laps, s.talk.away]).toEqual([t, 1, null, "nothing", true, true, true]);
      plips += Number(s.talk.plips);
      rings.push((lookOf("raven", s.raven()) as RavenLook).ring ?? 0);
      if (t > 190 && t < 210) expect(plain(s.raven())).toBe("notyet");
    }
    expect(plips).toBe(1);
    const spread = rings.filter((r) => r > 0);
    expect(spread).toEqual([...spread].sort((a, b) => a - b));
    expect(spread.at(-1)).toBeGreaterThan(0.85);
    s.run(1);
    expect([!!s.words(), plain(s.raven()), s.talk.away]).toEqual([true, "no", true]);
    s.run(70);
    expect(s.press()).toBe("holds");
    expect(s.log).toContain("told");
    let g = "holds";
    for (let k = 0; g === "holds"; k++) (g = s.run(1)), expect([s.talk.away || g === "over", k < 90]).toEqual([true, true]);
    expect([plain(s.raven()), plain(s.viking())]).toEqual(["still0", "outtoo"]);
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
