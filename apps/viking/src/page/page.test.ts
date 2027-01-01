import { expect, test } from "bun:test";
import * as HILL from "@larshansen/pixelkit/swatches/hill";
import script from "../../../../docs/games/story/script.json";
import { talk } from "./again";
import { HILL_BANDS, HILL_FJORD, HILL_RAIL } from "./colours";
import { EKEBERG_HEARD, LANE_HEARD, TALK_HEARD, TITLES, TURN } from "./heard";
import { Pen, Plate } from "./ink";
import { LETTERS, mumble } from "./mumble";
import { EKEBERG } from "./page";
import { BROTHERS, OURS, bird } from "./ravens";
import { PALE_EYE, plumage } from "./colours";
import { SAID, TALK, type Lang } from "./said";
import { QUIET, STANDS } from "./lane";
import { QUIETS } from "./show";

// The page on Ekeberg and the talk after it (order 147, ADR 0133).

const LANGS = ["nb", "en"] as const;
const SCREENS = [[360, 780], [780, 360], [320, 568], [820, 1180]] as const;
type Say = readonly [string | null, string, string];
const say = (id: string): readonly Say[] => {
  const s = (script as unknown as { id: string; say: Say[] }[]).find((q) => q.id === id);
  if (!s) throw new Error(`the script has no ${id}`);
  return s.say;
};
const turn = (n: number, w: number, h: number, lang: Lang) => {
  const p = new Plate(w, h);
  if (EKEBERG[n].over) EKEBERG[n - 1].paint(p, lang);
  EKEBERG[n].paint(p, lang);
  return p;
};
const hash = (p: Plate) => Bun.hash(p.px).toString(36);

test("every line is the script's, to the letter, and in its order", () => {
  const spoken = [...say("ekeberg-flag"), ...say("ekeberg")].filter(([who]) => who).map(([who, nb, en]) => ({ who, nb, en }));
  const ours = [["raven", SAID.call], ["far", SAID.answer], ["loki", SAID.seat], ["raven", SAID.wig], ["brother", SAID.mouthful], ["raven", SAID.brother]] as const;
  expect(ours.map(([who, w]): unknown => ({ who, ...w }))).toEqual(spoken);
  // The talk too, with its one turn where nobody speaks in its own place.
  expect(TALK.map(({ who, said }) => (who ? [who, said!.nb, said!.en] : [null]))).toEqual(say("gamleoslo").map(([who, nb, en]) => (who ? [who, nb, en] : [null])));
});

test("the mumbled line is drawn from letters there are, and is the line that is said", () => {
  for (const lang of LANGS) {
    expect(LETTERS[lang]).toBe(SAID.mouthful[lang]);
    expect(() => mumble(new Plate(200, 200), 100, 100, 1, [100, 190], lang)).not.toThrow();
  }
});

test("nobody is given the ravens' names, on the page or by a screen reader", () => {
  const told = JSON.stringify([SAID, TALK, EKEBERG_HEARD, LANE_HEARD, TALK_HEARD, TITLES, TURN]);
  expect(told).not.toMatch(/hugin|munin|odin\b/i);
});

test("each picture has its words for a screen reader, in both languages", () => {
  expect(Object.keys(EKEBERG_HEARD).sort()).toEqual(EKEBERG.map((t) => t.id).sort());
  expect(TALK_HEARD).toHaveLength(TALK.length);
  for (const w of [...Object.values(EKEBERG_HEARD), LANE_HEARD, ...TALK_HEARD]) for (const lang of LANGS) expect(w[lang].length).toBeGreaterThan(3);
  // And it says every line that stands on the picture.
  for (const [id, w] of Object.entries(SAID)) for (const lang of LANGS) expect(EKEBERG_HEARD[id === "seat" || id === "wig" || id in EKEBERG_HEARD ? id : "call"][lang]).toContain(w[lang]);
});

test("a screen reader is not told what the picture keeps to itself: whom the hand is for, or what it wants", () => {
  expect(EKEBERG_HEARD.hand.nb).not.toMatch(/ravn|parykk|loke|slår|griper|tar/i);
  expect(EKEBERG_HEARD.hand.en).not.toMatch(/raven|wig|loki|strik|grab|tak/i);
});

test("the hill's colours are the level's", () => {
  expect<readonly string[]>(HILL_BANDS).toEqual(HILL.bands);
  expect(HILL_FJORD).toBe(HILL.fjord);
  expect(HILL_RAIL).toBe(HILL.rail);
});

test("a picture is the same each time it is painted, and fills its screen on any of them", () => {
  for (const [w, h] of SCREENS)
    EKEBERG.forEach((_, n) => {
      const p = turn(n, w, h, "nb");
      expect(p.px.every((c) => c >>> 24 === 255)).toBe(true);
      if (w === 360) expect(hash(turn(n, w, h, "nb"))).toBe(hash(p));
    });
  const seen = new Set<string>();
  for (let n = -1; n < TALK.length; n++) {
    const p = new Plate(360, 780);
    talk(p, n, "nb");
    expect(p.px.every((c) => c >>> 24 === 255)).toBe(true);
    seen.add(hash(p));
  }
  expect(seen.size).toBe(TALK.length + 1);
}, 60000);

test("the scream has no words but NEI, and the hand and the stillness have none at all", () => {
  // Painted with every word left out they are the same picture, in both languages.
  for (const id of ["hand", "together", "feather"]) {
    const n = EKEBERG.findIndex((t) => t.id === id);
    const mute = new Plate(360, 780);
    mute.wordless = true;
    EKEBERG[n].paint(mute, "nb");
    for (const lang of LANGS) expect(hash(turn(n, 360, 780, lang))).toBe(hash(mute));
  }
});

test("one can tell the two ravens apart with nothing but their shapes", () => {
  const shape = (who: "ours" | "brother") => {
    const p = new Plate(400, 400, 0);
    const s = bird(new Pen(p, 250, 150, 1), who, { face: who === "ours" ? OURS.dry : BROTHERS.glad }, plumage(PALE_EYE, [1, -1]));
    // What of a row and a column is bird, taken from its own top corner.
    const out = new Set<number>();
    for (let y = 0; y < s.h; y++) for (let x = 0; x < s.w; x++) if (s.a[y * s.w + x]) out.add((s.y0 + y) * 400 + s.x0 + x);
    return out;
  };
  const [a, b] = [shape("ours"), shape("brother")];
  let both = 0;
  for (const k of a) if (b.has(k)) both++;
  // Laid eye on eye, a third of what the two of them cover is only one's.
  expect(1 - both / (a.size + b.size - both)).toBeGreaterThan(0.3);
});

test("the lane is quiet for two seconds, the letters say nothing of how long, and the first line stands a second", () => {
  expect(QUIET).toBe(2000);
  expect(Object.values(QUIETS).sort((x, y) => x - y)).toEqual([1000, 2000, 4000]);
  const inOrder = Object.keys(QUIETS).sort().map((k) => QUIETS[k]);
  expect(inOrder).not.toEqual([1000, 2000, 4000]);
  expect(inOrder).not.toEqual([4000, 2000, 1000]);
  expect(STANDS).toBe(1000);
});
