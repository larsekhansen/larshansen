import { describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { BUILT, ENCORE_STOP, LINE, loadLevel } from "../levels/index";
import { KART_WORDS } from "../levels/kartArt";
import { SHIELD_WORDS } from "../game/shield";
import { strings } from "../game/i18n";
import { PLATE_EDGE, PLATE_PAD, STAY, besideBoss, fitLine, fitLines, lingering, placed, platesOf, roomAcross, standsClear, stayOf, type Across, type Box } from "./say";
import { widest } from "./widest";

// A bubble's words fitted to the screen and placed clear of the bar, him and the pad (order 60). The kit's bubble draws a line as one
// plate and does not break it, so a line wider than the screen ran off its edge (Gamle Oslo's first sign at 390 wide, order 59).
// Here every word the levels, the map and the page say in a bubble, in both languages, at the phones' widths.

const measure = (t: string) => widest(t, 12);

/** Every line said in a bubble: signs (with keys and on a touch screen), bosses' words, a padlocked door's, the mound's, a shut station's, his own. */
async function everyLine(): Promise<string[]> {
  const out: string[] = [];
  for (const st of [...BUILT, ENCORE_STOP]) {
    const def = await loadLevel(st.id);
    for (const sg of def.signs) for (const l of ["en", "nb"] as const) out.push(...sg.lines[l], ...(sg.touch?.[l] ?? []));
    for (const w of Object.values(def.bossWords ?? {})) for (const l of ["en", "nb"] as const) out.push(...w[l].split("\n"));
    for (const l of ["en", "nb"] as const) if (def.soon) out.push(def.soon[l]);
  }
  for (const l of ["en", "nb"] as const) {
    out.push(...KART_WORDS[l].moundNoFeather, KART_WORDS[l].featherLine, strings(l).locked, ...SHIELD_WORDS[l].given, ...SHIELD_WORDS[l].givenTouch);
    for (let i = 1; i < LINE.length; i++) out.push(KART_WORDS[l].closed(LINE[i - 1].name));
  }
  return out;
}

/** The room across at each phone width, upright and on its side with a notch on both sides. */
const ROOMS = [roomAcross(360, { left: 0, right: 0 }), roomAcross(390, { left: 0, right: 0 }), roomAcross(430, { left: 0, right: 0 }), roomAcross(667, { left: 47, right: 47 }), roomAcross(844, { left: 47, right: 47 })];

describe("a bubble's lines fitted to the screen (order 60)", () => {
  test("every line said in a bubble, in both languages, fits each phone's width; no word is broken, changed or moved", async () => {
    const lines = await everyLine();
    expect(lines.length).toBeGreaterThan(400);
    const bad: string[] = [];
    for (const room of ROOMS)
      for (const line of lines) {
        const out = fitLine(line, room, measure);
        // The same words in the same order, broken only where there was a space.
        if (out.join(" ") !== line) bad.push(`${room}: "${line}" became ${JSON.stringify(out)}`);
        for (const piece of out) if (measure(piece) + PLATE_PAD > room && piece.includes(" ")) bad.push(`${room}: "${piece}" is wider than ${room}`);
        // A line that fits is left whole.
        if (measure(line) + PLATE_PAD <= room && out.length !== 1) bad.push(`${room}: "${line}" fits and was broken`);
      }
    expect(bad).toEqual([]);
  });

  test("a line breaks at the end of a sentence where it can, else where its lines come out even", () => {
    const room = roomAcross(390, { left: 0, right: 0 });
    expect(fitLine("The roofs are slippery. The washing lines are not for hanging on.", room, measure)).toEqual(["The roofs are slippery.", "The washing lines are not for hanging on."]);
    expect(fitLine("Vannet er kaldt: det koster et hjerte. Flagget husker hvor du var.", room, measure)).toEqual(["Vannet er kaldt: det koster et hjerte.", "Flagget husker hvor du var."]);
    expect(fitLine("The children's parade walks up Karl Johan to the palace.", room, measure)).toEqual(["The children's parade walks", "up Karl Johan to the palace."]);
    // A word wider than the room stands alone on its line; it is never broken.
    expect(fitLine("Kværnertoppen Kværnertoppen", 60, measure)).toEqual(["Kværnertoppen", "Kværnertoppen"]);
    expect(fitLines(["Short.", "Also short."], room, measure)).toEqual(["Short.", "Also short."]);
  });
});

describe("a bubble placed clear of the bar, him and the pad (order 60)", () => {
  const a: Across = { w: 667, left: 0, right: 47, bar: 40 };
  const him: Box = { x0: 300, y0: 80, x1: 320, y1: 110 };
  const ok = (p: Box[], keep: Box[], on = a) => p.every((q) => q.y0 >= on.bar && q.x0 >= PLATE_EDGE + on.left && q.x1 <= on.w - on.right - PLATE_EDGE && !keep.some((k) => q.x0 < k.x1 && k.x0 < q.x1 && q.y0 < k.y1 && k.y0 < q.y1));

  test("clear of the bar already: where it was asked for", () => {
    const at = { lines: ["One line."], cx: 310, foot: 70 };
    expect(placed(at, measure, 24, a, him, 1)).toEqual(at);
  });

  test("its top under the bar: lowered to just under it, its foot over his head", () => {
    const p = placed({ lines: ["One line."], cx: 310, foot: 60 }, measure, 24, a, him, 1);
    expect(p.foot).toBe(a.bar + 4 + 24);
    expect(ok(platesOf(p, measure, 24, a), [him])).toBe(true);
  });

  test("no room over his head: beside him, behind him where it fits, clear of the pad", () => {
    const at = { lines: ["The tower is the last thing you climb tonight.", "Mind the gap."], cx: 310, foot: 60 };
    const low: Box[] = [{ x0: 520, y0: 178, x1: 590, y1: 244 }];
    for (const facing of [1, -1]) {
      const p = placed(at, measure, 24, a, him, facing, low);
      const plates = platesOf(p, measure, 24, a);
      expect(ok(plates, [him, ...low])).toBe(true);
      // Behind him: to his left when he faces right.
      expect(facing > 0 ? plates.every((q) => q.x1 <= him.x0) : plates.every((q) => q.x0 >= him.x1)).toBe(true);
      expect(p.lines.join(" ")).toBe(at.lines.join(" "));
    }
    // A control behind him where the words would reach: they end before it, fitted again.
    const high: Box[] = [{ x0: 520, y0: 110, x1: 590, y1: 176 }];
    const p = placed(at, measure, 24, a, him, -1, high);
    const plates = platesOf(p, measure, 24, a);
    expect(ok(plates, [him, ...high])).toBe(true);
    expect(plates.every((q) => q.x0 >= him.x1 && q.x1 <= 516)).toBe(true);
    // Right beside him: no room there at all, so ahead of him.
    const close: Box[] = [{ x0: 330, y0: 40, x1: 400, y1: 300 }];
    const q = platesOf(placed(at, measure, 24, a, him, -1, close), measure, 24, a);
    expect(ok(q, [him, ...close])).toBe(true);
    expect(q.every((r) => r.x1 <= him.x0)).toBe(true);
  });

  test("a boss's words where the page has always put them, when that is clear; else clear of him, its head, the pad and the bar", () => {
    const m = { measure, board: (t: string) => Math.ceil((widest(t, 11) / 2 + 8) / 2) * 2, x: (wx: number) => (wx - 1000) * 2, y: (wy: number) => (wy - 100) * 2, plateH: 24, a: { w: 844, left: 0, right: 0, bar: 40 } };
    const top = { x: 1200, y: 200, w: 40 };
    // He is to its left: beside it on its right, at its top, as `bossBubbleAt` did before order 60.
    const wide = Math.max(m.board("The snow plough wakes.")) + 6;
    expect(besideBoss(["The snow plough wakes."], top, { x: 1150, y: 230 }, PLAYER, m, [])).toEqual({ x: top.x + top.w / 2 + 6 + wide / 2, y: top.y + 2, lines: ["The snow plough wakes."], at: 0 });
    // At the screen's right edge there is no room on its right: the kit slid it back over its head. Now it stands clear.
    const edge = { ...top, x: 1400 };
    const r = besideBoss(["The snow plough wakes.", "The last thing between you and a quiet evening."], edge, { x: 1360, y: 230 }, PLAYER, m, []);
    const plates = platesOf({ lines: r.lines, cx: m.x(r.x), foot: m.y(r.y) - 8 }, measure, 24, m.a);
    const keep = [
      { x0: m.x(1358), y0: m.y(226), x1: m.x(1372), y1: m.y(244) },
      { x0: m.x(edge.x - 20), y0: m.y(200), x1: m.x(edge.x + 20), y1: m.y(216) }
    ];
    expect(ok(plates, keep, m.a)).toBe(true);
  });
});

describe("a sign's words stay up after he has passed it (order 75)", () => {
  // A sign spoke only while he stood within 28 px of it: at a full run 35 steps with the classic body and 28 with the snappy one.
  test("for a time that fits their length: a second and a half at least, 60 ms a character beyond 20, four seconds at most", () => {
    expect(stayOf([])).toBe(STAY.least);
    expect(stayOf(["Twenty characters, x"])).toBe(90);
    expect(stayOf(["Twenty characters, x", "y"])).toBe(94);
    expect(stayOf(["a".repeat(30), "b".repeat(20)])).toBe(Math.round(90 + 3.6 * 30));
    expect(stayOf(["a".repeat(200)])).toBe(STAY.most);
    // In seconds, at 60 steps a second.
    expect(STAY.least / 60).toBe(1.5);
    expect(STAY.each / 60).toBeCloseTo(0.06);
    expect(STAY.most / 60).toBe(4);
  });

  test("from the step it began to speak, on the sign, until their time is up; given way at once to anything else that speaks", () => {
    const sign = (x: number) => ({ x, y: 100, lines: ["The snow on the path has turned to ice."] });
    /** He stands at the sign at x this step: the page's bubble is the sign's. */
    const at = (x: number) => {
      const b = sign(x);
      return [b, b] as const;
    };
    const time = stayOf(sign(0).lines);
    // He stands at it for ten steps and runs on: the words stay, where the sign said them, until `time` from its first step.
    let words = lingering();
    for (let s = 1; s <= 10; s++) {
      const [b] = at(50);
      expect(words(b, b, s, false)).toBe(b);
    }
    for (let s = 11; s < 1 + time; s++) expect(words(null, null, s, false)?.x, `step ${s}`).toBe(50);
    expect(words(null, null, 1 + time, false)).toBeNull();
    expect(words(null, null, 2 + time, false)).toBeNull();
    // Standing at it longer than its time: its words show while he stands there, and go at once when he leaves.
    words = lingering();
    for (let s = 1; s <= time + 30; s++) words(...at(50), s, false);
    expect(words(null, null, time + 31, false)).toBeNull();
    // The next sign's words take them at once, with a time of their own.
    words = lingering();
    words(...at(50), 1, false);
    expect(words(null, null, 20, false)?.x).toBe(50);
    expect(words(...at(200), 21, false)?.x).toBe(200);
    expect(words(null, null, 21 + time - 1, false)?.x).toBe(200);
    // A boss's words, the shield given, a talk panel, a door or a card: at once, and the kept words do not come back after them.
    const boss = { x: 0, y: 0, lines: ["A boss speaks."] };
    for (const [said, other] of [[boss, false], [null, true]] as [typeof boss | null, boolean][]) {
      words = lingering();
      words(...at(50), 1, false);
      expect(words(said, null, 5, other)).toBe(said);
      expect(words(null, null, 6, false)).toBeNull();
    }
    // Where they no longer stand clear (the bar, the pad, the screen's foot), they go, and do not come back.
    words = lingering();
    words(...at(50), 1, false);
    expect(words(null, null, 5, false, () => false)).toBeNull();
    expect(words(null, null, 6, false, () => true)).toBeNull();
  });

  test("they stand clear where they were said: under the bar, over a control or past the screen's foot they do not; over him they may", () => {
    const a: Across = { w: 390, left: 0, right: 0, bar: 85, h: 844 };
    const measure = (t: string) => widest(t, 12);
    const said = (foot: number) => ({ lines: ["The snow on the path has turned to ice."], cx: 195, foot });
    expect(standsClear(said(400), measure, 24, a)).toBe(true);
    expect(standsClear(said(100), measure, 24, a)).toBe(false);
    expect(standsClear(said(900), measure, 24, a)).toBe(false);
    expect(standsClear(said(400), measure, 24, a, [{ x0: 0, y0: 380, x1: 100, y1: 420 }])).toBe(false);
  });
});
