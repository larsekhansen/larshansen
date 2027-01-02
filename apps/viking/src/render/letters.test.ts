import { describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { SCENE_WORDS } from "@larshansen/pixelkit/i18n";
import { strings } from "../game/i18n";
import { formatTime } from "../game/play";
import { fresh, type Progress } from "../game/progress";
import { BUILT, ENCORE_STOP, LINE, ORDER, loadLevel } from "../levels/index";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import { pageCellOf, titleFits } from "./lettering";
import { BASELINE, CAP_TOP, CHARS, ROWS, X_TOP, edgePath, glyphCols, inkOf, inkRows, width, writes } from "./letters";

// The game's own letters (order 91, ADR 0073): the face keeps its lines, the letters a reader could take for one another are told
// apart, a pair set closer never touches, and every word the game can draw has its letters (no fallback to the system font in play).

/** The rows a glyph's ink takes: its first and one past its last. */
const rowsOf = (ch: string): [number, number] => inkRows(ch);
/** A glyph's ink as a set of "x,y". */
function inkSet(ch: string): Set<string> {
  const s = new Set<string>();
  inkOf(ch, (x, y) => s.add(`${x},${y}`));
  return s;
}
/** How many pixels two glyphs differ by, laid over each other at their left edges. */
function apart(a: string, b: string): number {
  const p = inkSet(a);
  const q = inkSet(b);
  let n = 0;
  for (const k of p) if (!q.has(k)) n++;
  for (const k of q) if (!p.has(k)) n++;
  return n;
}

describe("the face keeps its lines", () => {
  test("every capital and digit stands from a capital's top to the baseline, seven high (an accent or Ø's slash over it)", () => {
    const bad: string[] = [];
    for (const ch of "ABCDEFGHIJKLMNOPQRSTUVWXYZÆ0123456789") if (rowsOf(ch).join() !== `${CAP_TOP},${BASELINE}`) bad.push(`${ch} ${rowsOf(ch)}`);
    // Q's tail stays on the line; Ø's slash and the accented capitals rise over a capital, onto the accents' rows, and no lower.
    for (const ch of "ØÅÉÄÖÜ") if (rowsOf(ch)[1] !== BASELINE + (ch === "Ø" ? 1 : 0) || rowsOf(ch)[0] >= CAP_TOP) bad.push(`${ch} ${rowsOf(ch)}`);
    expect(bad).toEqual([]);
  });

  test("the lower case sits on one baseline: x-height letters from its top, ascenders as tall as a capital, descenders two under", () => {
    const bad: string[] = [];
    const want = (chars: string, top: number, end: number) => {
      for (const ch of chars) if (rowsOf(ch).join() !== `${top},${end}`) bad.push(`${ch} ${rowsOf(ch)} (want ${top},${end})`);
    };
    want("acemnorsuvwxzæ", X_TOP, BASELINE);
    want("bdhkl", CAP_TOP, BASELINE);
    want("gpqy", X_TOP, ROWS);
    want("t", X_TOP - 1, BASELINE);
    want("f", CAP_TOP, BASELINE);
    want("i", CAP_TOP, BASELINE);
    want("j", CAP_TOP, ROWS);
    // ø's slash pokes a pixel over the x-height and under the baseline; å's ring stands on the accents' rows.
    want("ø", X_TOP - 1, BASELINE + 1);
    want("å", 0, BASELINE);
    expect(bad).toEqual([]);
    // The raven's own tongue has every letter it needs (order 147).
    for (const w of ["Vindr.", "Váfuðr.", "Bróðir minn.", "Hviðuðr!", "Æpir!", "Ð"]) expect([...w].filter((c) => !writes(c))).toEqual([]);
  });

  test("every glyph is inside its box, at least a pixel wide, and no two are the same", () => {
    const seen = new Map<string, string>();
    const twins: string[] = [];
    for (const ch of CHARS) {
      const cols = glyphCols(ch)!;
      expect(cols.length).toBeGreaterThan(0);
      for (const c of cols) expect(c >>> ROWS).toBe(0);
      const key = cols.join(",");
      if (seen.has(key)) twins.push(`${seen.get(key)} ${ch}`);
      else seen.set(key, ch);
    }
    expect(twins).toEqual([]);
  });
});

describe("letters a reader could take for one another are told apart", () => {
  test("I l 1, O 0, o ø, a å, A Å, O Ø each differ by three pixels or more, each by a mark of its own", () => {
    const pairs = ["Il", "I1", "l1", "O0", "oø", "aå", "AÅ", "OØ", "o0", "Oo", "il", "rn", "cl", ",.", ":;", "ÆA", "æa", "0D", "8B", "5S", "2Z", "ðd", "ðo", "ðó", "ÐD"];
    const close = pairs.filter((p) => apart(p[0], p[1]) < 3).map((p) => `${p}: ${apart(p[0], p[1])}`);
    expect(close).toEqual([]);
    // The ones the order names. I has a bar over and under its stem; l a foot to the right and nothing over; 1 a flag and a foot.
    const I = inkSet("I");
    const l = inkSet("l");
    const one = inkSet("1");
    expect([I.has("0,2"), I.has("2,2"), I.has("0,8"), I.has("2,8")]).toEqual([true, true, true, true]);
    expect([l.has("1,8"), l.has("1,2"), l.has("0,8")]).toEqual([true, false, false]);
    expect([one.has("1,3"), one.has("3,8")]).toEqual([true, true]);
    // A zero is a narrow oval, four wide, a capital O round and five: side by side in a time or a name they are not alike.
    expect([width("0"), width("O")]).toEqual([4, 5]);
    // ø's slash leaves its bowl over the x-height and under the baseline; å's ring stands over the x-height, a gap between.
    expect(inkRows("ø")).toEqual([X_TOP - 1, BASELINE + 1]);
    expect([inkSet("å").has("2,0"), inkSet("å").has("2,3"), inkSet("å").has("1,3")]).toEqual([true, false, false]);
    // Å's ring a diamond on the gable of its A, Ø's slash out of its bowl at both ends.
    expect(inkRows("Å")[0]).toBe(0);
    expect(inkRows("Ø")).toEqual([1, BASELINE + 1]);
  });

  test("the digits are one width, so a running clock does not move", () => {
    expect(new Set([..."0123456789"].map((d) => width(d)))).toEqual(new Set([4]));
  });
});

describe("the outline for words over the picture", () => {
  test("a line's outline is a pixel round every letter's ink and never on it", () => {
    const text = "Gå inn, Øy!";
    const ink = new Set<string>();
    inkOf(text, (x, y) => ink.add(`${x},${y}`));
    const edge = new Set([...edgePath(text).matchAll(/M(-?\d+) (-?\d+)/g)].map((m) => `${m[1]},${m[2]}`));
    expect(edge.size).toBeGreaterThan(ink.size / 2);
    for (const k of edge) expect(ink.has(k)).toBe(false);
    for (const k of ink) {
      const [x, y] = k.split(",").map(Number);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const n = `${x + dx},${y + dy}`;
        expect(ink.has(n) || edge.has(n)).toBe(true);
      }
    }
  });
});

describe("a pair set closer never touches", () => {
  test("every pair in the kerning keeps a pixel of room between its letters, diagonals too", () => {
    const touching: string[] = [];
    for (const pair of "Ty To Te Ta Tr Tu Tå Tø Va Yo Ya Ye LT LY LV AT P. P, F. F, T. T, Y. Y, V. V, r. r, f. fj".split(" ")) {
      // The second letter starts where the pair's width less its own width says.
      const at = width(pair) - width(pair[1]);
      expect(at).toBe(width(pair[0]));
      const left = inkSet(pair[0]);
      const right = inkSet(pair[1]);
      for (const k of right) {
        const [x, y] = k.split(",").map(Number);
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (left.has(`${x + at + dx},${y + dy}`)) touching.push(pair);
      }
    }
    expect([...new Set(touching)]).toEqual([]);
  });
});

// Every word the game can draw: wherever the page's modules keep words by language (an object with `nb` and `en`), every string under
// it and what every function there makes; every level as it is loaded (its words by language, its doors' names, its own name), the
// encore and the map with no runes and with all of them; the kit's scene words; and the words the page makes itself (the hints' arrows,
// the clock and the best times, the counts).
const SRC = resolve(dirname(import.meta.path), "..");
const SKIP = new Set(["main.ts", "debug.ts", "game/reach.worker.ts", "listen.ts"]);
function sources(dir = SRC): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = join(dir, d.name);
    if (d.isDirectory()) return d.name === "grain" ? [] : sources(p);
    const rel = relative(SRC, p);
    return d.name.endsWith(".ts") && !d.name.endsWith(".test.ts") && !rel.includes(".walk.") && !rel.includes(".worker.") && !SKIP.has(rel) ? [rel] : [];
  });
}

/** Every character in the words under `v`, with where it was first found. */
function gather(v: unknown, at: string, into: Map<string, string>, words: boolean, seen: Set<object>, depth = 0) {
  if (typeof v === "string") {
    if (words) for (const ch of v) if (ch !== "\n" && !into.has(ch)) into.set(ch, `${at}: ${JSON.stringify(v.slice(0, 60))}`);
    return;
  }
  if (typeof v === "function") {
    if (!words) return;
    // What it makes, from the arguments the page hands such functions (a name, a count, a time).
    for (const args of [["Østensjøvannet", 3, 16], [3, 16, 10], ["1:23.4"], [1, 2]])
      try {
        gather((v as (...a: unknown[]) => unknown)(...args), `${at}()`, into, true, seen, depth + 1);
      } catch {
        // a function that wants other arguments: its literal words are found where they are kept
      }
    return;
  }
  if (!v || typeof v !== "object" || seen.has(v) || depth > 12 || ArrayBuffer.isView(v)) return;
  seen.add(v);
  if (v instanceof Map) {
    for (const [k, x] of v) gather(x, `${at}[${String(k)}]`, into, words, seen, depth + 1);
    return;
  }
  for (const [k, x] of Object.entries(v as Record<string, unknown>)) gather(x, `${at}.${k}`, into, words || k === "nb" || k === "en", seen, depth + 1);
}

describe("every word the game draws has its letters (order 91)", () => {
  test("every character of every word, in both languages, is in the face", async () => {
    const found = new Map<string, string>();
    const seen = new Set<object>();
    for (const file of sources()) {
      const mod = (await import(join(SRC, file))) as Record<string, unknown>;
      for (const [k, v] of Object.entries(mod)) gather(v, `${file}:${k}`, found, false, seen);
    }
    gather(SCENE_WORDS, "kit SCENE_WORDS", found, false, seen);
    gather({ nb: strings("nb"), en: strings("en") }, "game/i18n strings", found, false, seen);
    const all: Progress = { ...fresh(), cleared: [...ORDER], best: Object.fromEntries(ORDER.map((id) => [id, 60000])) };
    for (const st of [...BUILT, ENCORE_STOP]) {
      const def = await loadLevel(st.id);
      gather(def, `level ${st.id}`, found, false, seen);
      gather({ nb: [def.name, ...def.doors.map((d) => d.sign)] }, `level ${st.id} name and doors`, found, false, seen);
    }
    for (const map of [kartDef(fresh(), kartArt), kartDef(all, kartArt)]) gather({ nb: map.doors.map((d) => d.sign) }, "the map's doors", found, false, seen);
    gather({ nb: [...LINE.map((l) => l.name), ENCORE_STOP.name, "T-banen"] }, "the stations", found, false, seen);
    // The page's own: a door's and a bench's hint ("↑  Go in"), the shield's ("↓  Shield"), the clock, the best times, the counts.
    gather({ nb: ["↑  ↓  ", formatTime(0), formatTime(3599999), formatTime(1234567), "3/12 ×3 99"] }, "the page's own", found, false, seen);
    // Since order 102 (ADR 0084) the page's labels too: the site's name and its links, as `index.html` has them (the map's two controls'
    // words are the map's and the pad's, found above), and the mound's bar inside the page: its way out, each level's name and number,
    // the clock, the best time and the curses, in both languages.
    const html = readFileSync(join(SRC, "../index.html"), "utf8");
    const bar = [/<h1 class="me">([^<]*)</.exec(html)![1], ...[...html.matchAll(/data-door="[^"]*">([^<]*)</g)].map((m) => m[1])];
    expect(bar.length).toBe(5);
    gather({ nb: bar }, "the bar's name and links", found, false, seen);
    const { strings: mazeWords } = await import("@larshansen/maze/i18n");
    const { LEVELS } = await import("@larshansen/maze/levels");
    for (const lang of ["nb", "en"] as const) {
      const t = mazeWords(lang);
      gather({ nb: [t.back, t.deaths(99), t.best(formatTime(1234567)), ...LEVELS.map((l, i) => `${l.name} ${i + 1} / ${LEVELS.length}`)] }, `the mound's bar (${lang})`, found, false, seen);
    }
    const missing = [...found].filter(([ch]) => !writes(ch)).map(([ch, where]) => `${JSON.stringify(ch)} U+${ch.codePointAt(0)!.toString(16)} in ${where}`);
    console.log(`Characters the game draws: ${found.size}, the face has ${CHARS.length}`);
    expect(found.size).toBeGreaterThan(80);
    expect(missing).toEqual([]);
  }, 120_000);

  test("the test sees a character the face has not", () => {
    const found = new Map<string, string>();
    gather({ sign: { nb: ["Smørbrød på ¥"], en: ["x"] } }, "made up", found, false, new Set());
    expect([...found.keys()].filter((ch) => !writes(ch))).toEqual(["¥"]);
  });
});

// «Ekstranummer · Middelalderparken» lost a letter at each end upright on the phone it is played on most (order 158, at the review).
describe("a card's title stands whole in its card", () => {
  const titles = async () => {
    const out: string[] = [];
    for (const { id } of [...LINE, ENCORE_STOP]) {
      const def = await loadLevel(id);
      for (const lang of ["nb", "en"] as const) out.push(`${def.rune < 0 ? def.landmark[lang] : "ᚠ"} · ${def.name}`);
    }
    return out;
  };
  test("in every phone's width from 360 up, and no smaller than it has to be", async () => {
    let smaller = 0;
    for (const t of await titles())
      for (const [w, dpr] of [[360, 2], [360, 3], [375, 2], [390, 3], [412, 2.625], [430, 3], [1280, 1]] as const) {
        const c = titleFits(width(t), dpr, w);
        const full = pageCellOf("title", dpr);
        // The card: 16 px clear on each side, its edge and its padding.
        const room = w - 2 * (16 + 1 + 28);
        expect({ t, w, dpr, fits: (width(t) * c) / dpr <= room || c === pageCellOf("button", dpr) }).toEqual({ t, w, dpr, fits: true });
        expect((width(t) * c) / dpr).toBeLessThanOrEqual(w - 32);
        if (c < full) smaller++, expect((width(t) * (c + 1)) / dpr).toBeGreaterThan(room);
      }
    expect(smaller).toBeGreaterThan(0);
  });
});
