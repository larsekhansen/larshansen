import { describe, expect, test } from "bun:test";
import script from "../../../../docs/games/story/script.json";
import { HOME_HEARD, TITLES } from "./heard";
import { width } from "../render/letters";
import { paintPage } from "./homepainter";
import { HOME } from "./said";
import { cut } from "./where";
import { BEATS, CELS, MEANT, NOTHING, PLAYS, createHomeward, type BeatId, type Cel } from "./homeward";

// The way home (order 157, ADR 0156): the two presses that say something else, and the long time in which nothing comes.

const ALL = () => true;
const n = (id: BeatId) => BEATS.indexOf(id);
/** On till it is that picture, with a press whenever one will turn it; gives the steps it took. */
function till(h: ReturnType<typeof createHomeward>, id: BeatId, press = true) {
  for (let k = 0; k < 9000; k++) {
    if (h.id === id) return k;
    if (press && (h.word || h.turns)) for (let w = 0; w < MEANT.stood + 1; w++) h.step(ALL);
    if (press && (h.word || h.turns)) h.press();
    else h.step(ALL);
  }
  throw new Error(`${id} never came; it stands at ${h.id}`);
}

test("every line is the script's, to the letter, and in its order", () => {
  const say = (script as unknown as { id: string; say: [string | null, string, string][] }[]).find((q) => q.id === "return")!.say.filter(([who]) => who).map(([, nb, en]) => ({ nb, en }));
  expect(Object.values(HOME) as unknown[]).toEqual(say);
});

test("each picture has its words for a screen reader, in both languages; and nobody is given the ravens' names", () => {
  expect(Object.keys(HOME_HEARD)).toEqual([...BEATS]);
  for (const [id, w] of Object.entries(HOME_HEARD)) {
    for (const lang of ["nb", "en"] as const) expect(w[lang].length).toBeGreaterThan(3);
    if (id in HOME) for (const lang of ["nb", "en"] as const) expect(w[lang]).toContain(HOME[id as keyof typeof HOME][lang]);
  }
  expect(JSON.stringify([HOME, HOME_HEARD, TITLES])).not.toMatch(/hugin|munin|odin\b/i);
});

describe("the two that wait", () => {
  for (const [id, word] of [["beak", "call"], ["board", "sit"]] as const)
    test(`${id}: nothing turns it but the button, and not before the button has said what it does`, () => {
      const h = createHomeward();
      h.begin();
      till(h, id);
      expect(h.word).toBe(null);
      // A finger that hammers from the first step on, and never rests: it is not for what was not there when it began.
      for (let k = 0; k < 900; k++) h.step(ALL), k % 6 === 0 && h.press();
      expect(h.id).toBe(id);
      expect(h.word).toBe(word);
      // And nobody at all, for ten minutes.
      for (let k = 0; k < 36000; k++) h.step(ALL);
      expect(h.id).toBe(id);
      expect(h.press()).toBe("turned");
      expect(h.at).toBe(n(id) + 1);
    });
});

test("nothing that is pressed shortens the long time, and every press is seen; then he answers by himself", () => {
  const h = createHomeward();
  h.begin();
  till(h, "silence");
  let k = 0;
  for (; h.id === "silence"; k++) {
    if (k % 20 === 10) expect(h.press()).toBe("seen"), expect(h.hushed).toBe(true);
    h.step(ALL);
  }
  expect([h.id, k]).toEqual(["answer", 120 + NOTHING]);
  // Longer than at the cranes (270 steps), from when the word can no longer be seen.
  expect(NOTHING).toBeGreaterThan(270);
});

test("a picture that is not painted yet stands still: none of the long time is used up by a slow phone", () => {
  const h = createHomeward();
  h.begin();
  till(h, "silence");
  for (let k = 0; k < 500; k++) h.step(() => false);
  expect([h.id, h.t]).toEqual(["silence", 0]);
});

test("the wind is gone till he has said what is typical, and does not go again", () => {
  const h = createHomeward();
  h.begin();
  const blew: Record<string, number> = {};
  for (const id of BEATS) till(h, id), h.step(ALL), (blew[id] = h.blows);
  for (const id of BEATS) expect(blew[id] > 0).toBe(n(id) >= n("wind"));
});

test("he goes back through what has been said, and never to before he called, or before he sat down", () => {
  const h = createHomeward();
  h.begin();
  till(h, "forget");
  h.back(0);
  // (Not into what goes by itself either, where he could only wait.)
  expect(h.id).toBe("typisk");
  till(h, "again");
  h.back(0);
  expect(h.id).toBe("sits");
});

test("the last picture stands till it is turned, and then it is over", () => {
  const h = createHomeward();
  h.begin();
  till(h, "cap");
  for (let k = 0; k < 6000; k++) expect(h.step(ALL)).toBe(null);
  expect(h.press()).toBe("over");
});

test("every picture there is is used, and none that there is not", () => {
  const used = new Set<Cel>();
  for (const b of Object.values(PLAYS)) for (const [, cel] of [...b.plays, ...(b.waits?.plays ?? []), ...(b.too ?? [])]) used.add(cel);
  expect(CELS.filter((c) => !used.has(c))).toEqual([]);
  expect([...used].filter((c) => !CELS.includes(c))).toEqual([]);
});

test("it is painted whole on a phone both ways and on a small one; each picture's first fills the screen", () => {
  for (const [w, h, lang] of [[360, 780, "nb"], [780, 360, "en"], [320, 568, "en"]] as const) {
    let whole = 0;
    let bytes = 0;
    const scenes = new Set(CELS.map((c) => c.split(".")[0]));
    for (const p of paintPage({ w, h, lang } as Parameters<typeof paintPage>[0])) {
      bytes += p.px.byteLength;
      if ((p.w ?? w) === w && (p.h ?? h) === h) {
        whole++;
        expect(new Uint32Array(p.px.buffer, p.px.byteOffset, p.px.byteLength / 4).every((c) => c >>> 24 === 255)).toBe(true);
      }
    }
    expect(whole).toBeGreaterThanOrEqual(scenes.size);
    // What it takes of a phone's memory while it is up.
    expect(bytes / 1e6).toBeLessThan(24);
  }
}, 60000);

test("the leaves go behind what is said: what they are kept out of is the balloon as it is painted", () => {
  for (const [w, h, lang] of [[360, 780, "nb"], [780, 360, "en"]] as const) {
    const all = [...paintPage({ w, h, lang } as Parameters<typeof paintPage>[0])];
    for (const beat of ["worked", "what", "forget", "important", "nei", "again"] as const) {
      const box = cut({ x: 0, y: 0, w, h }, beat, width(HOME[beat][lang]))!;
      const p = all.find((q) => q.n === CELS.indexOf(PLAYS[beat].plays[0][1]))!;
      const px = new Uint32Array(p.px.buffer, p.px.byteOffset, p.px.byteLength / 4);
      const [pw, x0, y0] = [p.w ?? w, p.x ?? 0, p.y ?? 0];
      const at = (x: number, y: number) => px[(Math.round(y) - y0) * pw + Math.round(x) - x0];
      // Its paper, just over the line: and as far as it goes each way from there.
      const paper = at(box.x, box.y - box.ry + 5);
      const ends = [-1, 1].map((way) => {
        let n = 0;
        while (at(box.x + way * (n + 1), box.y - box.ry + 5) === paper) n++;
        return n;
      });
      for (const n of ends) expect(n).toBeWithin(box.rx * 0.6, box.rx + 3);
    }
  }
}, 60000);
