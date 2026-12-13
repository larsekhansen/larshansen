// Every word the game shows in play, put on the screen one after another and measured (order 60): each level's signs, every speech
// bubble (a sign's, a boss's lines, his own at the shield and the feather, a shut door's), the talk panel and the encore's shouted
// lines, the touch pad's notes on the help line, the place's name on its plate, the bar during a level, the pad's own labels, the
// line map's station boards, the mound's words on the map, and the maze inside the page (the raven's start lines, its help line).
//
//   bun tools/words.ts [--what=words|bars|cards|lines|targets] [--viking=http://localhost:5184] [--maze=http://localhost:5185] [--port=5197]
//                      [--sizes=360x640,390x844,430x932,667x375,844x390] [--langs=en,nb] [--safe=none,notch]
//                      [--only=langkaia,kart,maze] [--progress=line1] [--dpr=3] <outDir>
//
// For each size, language and safe area (none, or the pretended notch and home bar: `upright` standing, `sides` on its side) one
// headless Firefox, a phone's profile (`profile` in `tools/links.ts`: a pixel ratio of 3, a coarse pointer, the language asked
// for), opens a small page of this tool's with the game in a frame of the same origin, as `tools/links.ts` does, and drives the
// game through `window.__game` (`?debug`): every level (`&auto&steps=0`), the map with every station cleared and with none, and
// the maze's seven levels inside the page. In a level, first each sign with him standing at it four ways (at the left end of where
// it speaks, facing it; under it facing either way; at its right end, facing it), the place's name taken away; then the level's
// scripted route stepped by hand, a frame drawn whenever something starts to speak (a sign first in reach, a boss's line a sixth of a second, a
// second and two and a half seconds after it, the shield given, a note on the help line; at the encore every third of a second),
// and where a boss first speaks every other line of its words said there as `?debug&say` says it. Each frame is drawn by the page
// (`still`) with the words' canvas listened to: every line of words drawn (its glyphs' box from `measureText`) and every plate
// filled; and the page's own elements read (the bar, the pad's controls, the help line).
//
// Faults, for every line of words but the boards in the world (a sign's or a door's name, a station's: they scroll with the street):
// `off` (a glyph outside the screen), `notch` (inside the screen, outside its safe area), `bar` (under the bar), `pad` (under a
// shown control), `help` (under the help line), `covered` (under a plate drawn after it: another bubble, the place's name, the talk
// panel), `slid` (a bubble no longer over the one who speaks: no plate over his x); and of the page's elements: the help line off the
// screen, its safe area or under a control, a word broken over two lines in it or in a control, a control's label wider than it.
// Writes `<outDir>/<size>-<lang>-<safe>.jsonl` (a line a frame: what was asked, where he stood, every line of words and its faults)
// and prints a line a frame with a fault; ends with 1 if any.
//
// Order 61 taught it three more censuses (`--what=`, any of them; `words` by default):
//
// - `bars`: the top bar in every state a player meets it, on a touch screen: a level of line 1 and one of line 2 for a first visit
//   (no rune lit; in line 2 the first time there, line 1's ten lit) and for a returning player (every rune lit), the line map by day
//   (no rune, and every rune with the encore open), at a shut station, at the mound's entrance, at line 2's gate, the maze inside the
//   page and on its own page (`--maze=<base>`, by default http://localhost:5185), and on a card (where the site's links are whole
//   again). Each frame records the bar's box, its padding, the safe area's top, and every thing in it (the name, each link, each
//   group of the run) with its box as laid out (its margins taken off: a 56 px target with -14 px margins takes 28 of the row), and
//   the rows they stand in.
// - `cards`: every card both pages put up (the story's opening card, a level's end, line 1's and line 2's endings, the encore's,
//   Game over, the loading board and a failed load; the maze's level list and its card after a level, in both pages; the maze's own
//   finish card): a word cut (outside its card, or broken inside a word), a button under the card's fold or in the home bar's strip
//   or off the screen, a card under the bar, off the screen, into the home bar's strip, or taller than its room that does not scroll.
// - `lines`: the maze's later lines in both pages (every level played through by its scripted player, teleport stones taken, and
//   walked into its walls two ways): each raven's line as it comes up, measured as the words census measures a frame, and him.
//
// `--progress=line1` (with `words`): every level opened with line 1's ten runes held and none of line 2's, as a player is the first
// time he comes to line 2 (the bar's sixteen slots, six of them empty); the census's own browser otherwise keeps what its routes win.
//
// Order 62 taught it one more, `--what=targets`: every element that answers a tap or a press (a link, a button, the pad's controls),
// in the viking page (a level at a first visit and returning, the encore, the map, the mound at each of its seven levels, its level
// list and its card, and every card) and on the maze's own page (each of its seven levels, its level list, its cards), each with its
// box as the browser hits it: every CSS pixel of its border box asked of `elementFromPoint`, so what lies over it, a pseudo-element
// that widens it and the screen's edges are counted, not what is painted. Faults: `off` (part of it off the screen), `notch` (part
// of where it answers inside the notch's or the home bar's strip), `small` (where it answers is under 44 px either way), `near` (nearer
// than 8 px to another target, or over one), `covered` (part of its box answers something else). Each frame also lists what looks
// pressable and is not (`look`: a pill, a tile or a disc that is no target) and how each target looks (`text` where it has no fill,
// no edge and no pseudo-element's fill: words that answer).

import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "./links";

/** The levels, the encore, and their order. */
const LEVELS = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"];
/** The pretended notch and home bar (the kit's `safe.ts`): the insets, top, right, bottom, left. */
const SAFE: Record<string, [number, number, number, number]> = { upright: [47, 0, 34, 0], sides: [0, 47, 21, 47] };
const LINE_1 = LEVELS.slice(0, 10).join(",");

export interface Visit {
  /** What is opened: under `/viking/` the viking page, any other path the maze's own page. */
  url: string;
  kind: "level" | "map" | "maze" | "bar" | "card" | "lines" | "target";
  name: string;
  safe: [number, number, number, number];
  lang: string;
  /** Words a door says when it does not open, by its id: on the map a shut station's (which `?debug` opens), in a level a padlocked door's. */
  shut?: Record<string, string>;
  /** The page's storage emptied before it opens (a first visit; the maze's records and feather). */
  fresh?: boolean;
  /** `lines`: every line the raven says, in this language, to tell its lines from the page's other words to a screen reader. */
  raven?: string[];
  /** `lines`: at most this many steps stepped by hand. */
  steps?: number;
  /** The most it waits for the page to say it has drawn (ms; 30 s by default): a level's file held back never draws a level. */
  wait?: number;
}

/** Every address one size, language and safe area asks for. */
export async function visits(w: number, h: number, lang: "en" | "nb", notch: boolean, only?: string[], what = "words", progress = ""): Promise<Visit[]> {
  const { KART_WORDS } = await import("../src/levels/kartArt");
  const { LINE, loadLevel } = await import("../src/levels/index");
  const { strings } = await import("../src/game/i18n");
  const preset = h > w ? "upright" : "sides";
  const safe: [number, number, number, number] = notch ? SAFE[preset] : [0, 0, 0, 0];
  const s = notch ? `&safe=${preset}` : "";
  const out: Visit[] = [];
  const want = (n: string) => !only || only.includes(n) || (n.startsWith("maze") && only.includes("maze"));
  if (what === "bars") return barVisits(s, safe, lang, want);
  if (what === "cards") return cardVisits(s, safe, lang, want);
  if (what === "targets") return targetVisits(s, safe, lang, want);
  if (what === "lines") {
    // Every line the raven says in this language, from the maze's own words (imported by path, as the tool runs outside the workspace's names).
    const maze = (await import("../../../packages/maze/src/i18n")).strings(lang);
    const { RAVEN_FACE } = await import("../../../packages/maze/src/talk");
    const raven = Object.keys(RAVEN_FACE).map((k) => String(maze[k as keyof typeof maze]));
    return lineVisits(s, safe, lang, want).map((v) => ({ ...v, raven }));
  }
  const held = progress === "line1" ? `&cleared=${LINE_1}` : "";
  for (const id of LEVELS)
    if (want(id)) {
      const def = await loadLevel(id);
      // A padlocked door (the kiosk's): its level's words or the page's "coming soon", by the doors the page builds (`soon`).
      const shut = Object.fromEntries(def.doors.map((d) => [d.id, def.soon?.[lang] ?? strings(lang).locked]));
      out.push({ url: `/viking/?debug&told&touch&level=${id}&auto&steps=0${held}${s}#${id}`, kind: "level", name: id, safe, lang, shut });
    }
  if (want("kart")) {
    // Every station but the first, shut: what up at it says (the map's own words, `closed`).
    const shut = Object.fromEntries(LINE.slice(1).map((st, i) => [st.id, KART_WORDS[lang].closed(LINE[i].name)]));
    out.push({ url: `/viking/?debug&told&touch&cleared=all&seen${s}#kart`, kind: "map", name: "kart-all", safe, lang });
    out.push({ url: `/viking/?debug&told&touch${s}#kart`, kind: "map", name: "kart-none", safe, lang, shut });
  }
  for (let n = 1; n <= 7; n++) if (want(`maze${n}`)) out.push({ url: `/viking/?debug&told&touch&level=${n}&steps=30${s}#jernhaugen`, kind: "maze", name: `maze${n}`, safe, lang });
  return out;
}

/** The bar in every state a player meets it (`--what=bars`). */
function barVisits(s: string, safe: Visit["safe"], lang: string, want: (n: string) => boolean): Visit[] {
  const at = (x: number) => `&x=${x}`;
  const list: [string, string, boolean?][] = [
    // In a level: line 1 at a first visit (no rune) and for a returning player (all sixteen); line 2 the first time there (line 1's ten) and returning.
    ["level-first", `/viking/?debug&told&touch&cleared=&level=langkaia&steps=1${s}#langkaia`, true],
    ["level-all", `/viking/?debug&told&touch&cleared=all&seen&level=langkaia&steps=1${s}#langkaia`],
    ["level2-first", `/viking/?debug&told&touch&cleared=${LINE_1}&level=bjorvika&steps=1${s}#bjorvika`],
    ["level2-all", `/viking/?debug&told&touch&cleared=all&seen&level=bjorvika&steps=1${s}#bjorvika`],
    // The map: by day at a first visit, at a shut station, at the mound's entrance, at line 2's gate, the encore open.
    ["map-first", `/viking/?debug&told&touch&cleared=&sky=day&steps=30${s}#kart`, true],
    ["map-shut", `/viking/?debug&told&touch&cleared=&sky=day&steps=30${at(250)}${s}#kart`],
    ["map-mound", `/viking/?debug&told&touch&cleared=langkaia,akershus,radhuset,slottet,holmenkollen,akerselva&sky=day&steps=30${at(700)}${s}#kart`],
    ["map-gate", `/viking/?debug&told&touch&cleared=${LINE_1}&sky=day&steps=30${at(920)}${s}#kart`],
    ["map-all", `/viking/?debug&told&touch&cleared=all&seen&sky=day&steps=30${at(1600)}${s}#kart`],
    // A returning player with gold found: the bar's gold count too.
    ["map-gold", `/viking/?debug&told&touch&cleared=all&gold=all&seen&sky=day&steps=30${at(1600)}${s}#kart`],
    // The maze inside the page and on its own page.
    ["maze-page", `/viking/?debug&told&touch&level=3&steps=30${s}#jernhaugen`],
    ["maze-own", `/?debug&touch&level=3&steps=30${s}`],
    // On a card the links are whole again: a level's end at a first visit, and for a returning player.
    ["card-first", `/viking/?debug&told&touch&cleared=&card&level=langkaia&sky=day&steps=30${s}#langkaia`],
    ["card-all", `/viking/?debug&told&touch&cleared=all&seen&card&level=bjorvika&sky=day&steps=30${s}#bjorvika`],
    ["card-gold", `/viking/?debug&told&touch&cleared=all&gold=all&seen&card&level=bjorvika&sky=day&steps=30${s}#bjorvika`]
  ];
  return list.filter(([n]) => want(n)).map(([name, url, fresh]) => ({ url, kind: "bar", name, safe, lang, fresh }));
}

/** Every card both pages put up (`--what=cards`). */
function cardVisits(s: string, safe: Visit["safe"], lang: string, want: (n: string) => boolean): Visit[] {
  const nine = LINE_1.split(",").slice(0, 9).join(",");
  const list: [string, string, boolean?][] = [
    ["story", `/viking/?debug&untold&touch&steps=30&sky=day${s}#kart`, true],
    ["level", `/viking/?debug&told&touch&card&level=langkaia&sky=day&steps=30${s}#langkaia`],
    ["level-all", `/viking/?debug&told&touch&cleared=all&seen&card&level=bjorvika&sky=day&steps=30${s}#bjorvika`],
    ["end1", `/viking/?debug&told&touch&card&level=nabolaget&cleared=${nine}&steps=30${s}#nabolaget`],
    ["end2", `/viking/?debug&told&touch&card&level=gamlebyen&cleared=all&steps=30${s}#gamlebyen`],
    ["encore", `/viking/?debug&told&touch&card&level=encore&cleared=all&steps=30${s}#encore`],
    ["over", `/viking/?debug&told&touch&steps=400&level=langkaia&sky=day&hearts=1&lives=1&x=700&y=200&keys=r300${s}#langkaia`],
    ["loading", `/viking/?debug&told&touch&cleared=langkaia&fetch=hang${s}#akershus`],
    ["failed", `/viking/?debug&told&touch&cleared=langkaia&fetch=fail${s}#akershus`],
    // Order 85: the pause's card, its four buttons (upright a column).
    ["paused", `/viking/?debug&told&touch&level=langkaia&sky=day&steps=90&paused${s}#langkaia`],
    ["maze-levels", `/viking/?debug&told&touch&level=3&steps=30&levels&records=demo${s}#jernhaugen`, true],
    ["maze-done", `/viking/?debug&told&touch&level=1&steps=4000&bot=keys${s}#jernhaugen`],
    ["own-levels", `/?debug&touch&level=3&steps=30&levels&records=demo${s}`, true],
    ["own-done", `/?debug&touch&level=1&steps=4000&bot=keys${s}`],
    ["own-end", `/?debug&touch&level=7&steps=30&records=all&end${s}`]
  ];
  return list.filter(([n]) => want(n)).map(([name, url, fresh]) => ({ url, kind: "card", name, safe, lang, fresh, wait: /fetch=/.test(url) ? 4000 : undefined }));
}

/**
 * Every state with something to press, in both pages (`--what=targets`): a level at a first visit (the pad's move, way in and jump) and
 * returning (the dash and the shield too), the encore, the map at a first visit and returning (the site's links), the mound inside the
 * page at each of its seven levels (the way out, the level, the sound: the header's row is as wide as the level's name), its level list
 * and its card, every card of the viking page; the maze's own page at each of its seven levels, returning, its level list and its cards.
 */
function targetVisits(s: string, safe: Visit["safe"], lang: string, want: (n: string) => boolean): Visit[] {
  const nine = LINE_1.split(",").slice(0, 9).join(",");
  const list: [string, string, boolean?][] = [
    ["level-first", `/viking/?debug&told&touch&cleared=&level=langkaia&steps=1${s}#langkaia`, true],
    ["level-all", `/viking/?debug&told&touch&cleared=all&seen&level=bjorvika&steps=1${s}#bjorvika`],
    ["level-encore", `/viking/?debug&told&touch&cleared=all&seen&level=encore&steps=1${s}#encore`],
    ["map-first", `/viking/?debug&told&touch&cleared=&sky=day&steps=30${s}#kart`, true],
    ["map-all", `/viking/?debug&told&touch&cleared=all&gold=all&seen&sky=day&steps=30&x=1600${s}#kart`],
    ...[1, 2, 3, 4, 5, 6, 7].map((n): [string, string] => [`maze-page${n}`, `/viking/?debug&told&touch&level=${n}&steps=30${s}#jernhaugen`]),
    ["maze-page-levels", `/viking/?debug&told&touch&level=3&steps=30&levels&records=demo${s}#jernhaugen`, true],
    ["maze-page-done", `/viking/?debug&told&touch&level=1&steps=4000&bot=keys${s}#jernhaugen`],
    ["card-story", `/viking/?debug&untold&touch&steps=30&sky=day${s}#kart`, true],
    ["card-level", `/viking/?debug&told&touch&card&level=langkaia&sky=day&steps=30${s}#langkaia`],
    ["card-level-all", `/viking/?debug&told&touch&cleared=all&seen&card&level=bjorvika&sky=day&steps=30${s}#bjorvika`],
    ["card-end1", `/viking/?debug&told&touch&card&level=nabolaget&cleared=${nine}&steps=30${s}#nabolaget`],
    ["card-end2", `/viking/?debug&told&touch&card&level=gamlebyen&cleared=all&steps=30${s}#gamlebyen`],
    ["card-encore", `/viking/?debug&told&touch&card&level=encore&cleared=all&steps=30${s}#encore`],
    ["card-over", `/viking/?debug&told&touch&steps=400&level=langkaia&sky=day&hearts=1&lives=1&x=700&y=200&keys=r300${s}#langkaia`],
    ["card-failed", `/viking/?debug&told&touch&cleared=langkaia&fetch=fail${s}#akershus`],
    ["card-paused", `/viking/?debug&told&touch&level=langkaia&sky=day&steps=90&paused${s}#langkaia`],
    ...[1, 2, 3, 4, 5, 6, 7].map((n): [string, string, boolean?] => [`own${n}`, `/?debug&touch&level=${n}&steps=30${s}`, n === 1]),
    ["own-returning", `/?debug&touch&level=5&steps=30&records=all${s}`],
    ["own-levels", `/?debug&touch&level=3&steps=30&levels&records=demo${s}`, true],
    ["own-done", `/?debug&touch&level=1&steps=4000&bot=keys${s}`],
    ["own-end", `/?debug&touch&level=7&steps=30&records=all&end${s}`]
  ];
  return list.filter(([n]) => want(n)).map(([name, url, fresh]) => ({ url, kind: "target", name, safe, lang, fresh, wait: /fetch=/.test(url) ? 4000 : undefined }));
}

/** The maze's later lines, in both pages (`--what=lines`): each level played through, and walked into its walls two ways (right, down). */
function lineVisits(s: string, safe: Visit["safe"], lang: string, want: (n: string) => boolean): Visit[] {
  const out: Visit[] = [];
  for (const [where, base, hash] of [["page", "/viking/?debug&told&touch", "#jernhaugen"], ["own", "/?debug&touch", ""]] as const) {
    // Played through from a fresh store: level 3 wins the feather (in the viking page the raven says so; on its own page that it waits
    // in Vikingfjorden), and with every level cleared before it the seventh turns it gold.
    for (let n = 1; n <= 7; n++)
      if (want(`${where}${n}`)) out.push({ url: `${base}&level=${n}&bot=pointer&portals&steps=30${s}${hash}`, kind: "lines", name: `${where}${n} played`, safe, lang, fresh: n === 1, steps: 5000 });
    for (let n = 1; n <= 7; n++)
      for (const [dx, dy] of [[1, 0], [0, 1]])
        if (want(`${where}${n}`)) out.push({ url: `${base}&level=${n}&walk=${dx},${dy}&steps=30${s}${hash}`, kind: "lines", name: `${where}${n} walk ${dx},${dy}`, safe, lang, steps: 900 });
    // The three lines neither reaches (order 62), staged: standing in the second level's first snake's way, on the fourth's rotten
    // floor until it falls, and the seventh cleared with the gold feather held already (`records=gold`).
    const staged: [string, string, number][] = [
      ["2 snake", "&level=2&at=12,7&walk=0,0", 900],
      ["4 pit", "&level=4&at=12,16&walk=0,0", 600],
      ["7 sleeps on", "&level=7&bot=pointer&portals&records=gold", 5000]
    ];
    for (const [tag, q, steps] of staged)
      if (want(`${where}${tag[0]}`) || want(`${where}-staged`)) out.push({ url: `${base}${q}&steps=30${s}${hash}`, kind: "lines", name: `${where}${tag} staged`, safe, lang, fresh: true, steps });
  }
  return out;
}

/**
 * Runs in the tool's page with the game's window: puts every word of this visit on the screen and measures it. Returns a frame's
 * record for each frame drawn. Plain JavaScript once it is a string (it is sent as `census.toString()`).
 */
async function census(w: any, visit: Visit): Promise<unknown[]> {
  const d: Document = w.document;
  const g = w.__game;
  const frames: unknown[] = [];
  if (!g) return [{ tag: "load", faults: ["no window.__game"] }];
  const ui = d.getElementById("ui") as HTMLCanvasElement;
  const u = ui.getContext("2d") as any;
  const W = w.innerWidth;
  const H = w.innerHeight;
  const [st, sr, sb, sl] = visit.safe;
  const SIGN = "#fff4dc";
  const pause = () => new Promise((done) => setTimeout(done, 0));
  const meets = (a: any, b: any) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const boxOf = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom };
  };
  const shown = (el: Element | null) => {
    if (!el || (el as HTMLElement).hidden) return false;
    for (let e: Element | null = el; e; e = e.parentElement) {
      const cs = w.getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || (e as HTMLElement).hidden) return false;
    }
    return el.getClientRects().length > 0;
  };
  /** Words in an element broken over two lines: each word's own rectangles, more than one on different rows. */
  const broken = (el: Element) => {
    const out: string[] = [];
    const walker = d.createTreeWalker(el, 4);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent ?? "";
      for (const m of text.matchAll(/\S+/g)) {
        const r = d.createRange();
        r.setStart(n, m.index!);
        r.setEnd(n, m.index! + m[0].length);
        const rows = new Set([...r.getClientRects()].filter((q) => q.width > 0).map((q) => Math.round(q.top)));
        if (rows.size > 1) out.push(m[0]);
      }
    }
    return out;
  };
  const pad = d.getElementById("pad");
  const controls = () =>
    pad && shown(pad) && !pad.classList.contains("off") ? [...pad.querySelectorAll<HTMLElement>(".move, [data-action]")].filter((c) => shown(c) && !c.classList.contains("aside")) : [];

  const unit = () => g.view.k / g.view.dpr;
  const sxOf = (wx: number) => (wx - g.view.camXf) * unit();
  const syOf = (wy: number) => (wy - g.view.camYf) * unit();
  /** A boss's head on the screen: the troll's box's top, the plough's or the serpent's or Loki's top (a tile deep), or null. */
  const headBox = () => {
    const p = g.play;
    let t: { x: number; y: number; w: number } | null = null;
    if (p?.troll && p.def.trollRules) {
      const b = p.def.trollRules.box(p.troll);
      t = { x: b.x + b.w / 2, y: b.y, w: b.w };
    } else if (p?.boss) {
      const top = p.boss.rules.top(p.boss.state);
      t = { x: top.x, y: top.y, w: top.w ?? 32 };
    }
    return t ? { x0: sxOf(t.x - t.w / 2), x1: sxOf(t.x + t.w / 2), y0: syOf(t.y), y1: syOf(t.y + 16) } : null;
  };

  /** One frame drawn with the words' canvas listened to, and measured. `anchor`: the screen x of who speaks, for `slid`. */
  function snap(tag: string, anchor?: () => number | null) {
    const rec: any[] = [];
    let last: any = null;
    const keep = { fillText: u.fillText, roundRect: u.roundRect, fill: u.fill };
    const r = ui.getBoundingClientRect();
    const k = ui.width / r.width;
    const X = (v: number) => r.left + v / k;
    const Y = (v: number) => r.top + v / k;
    u.fillText = function (this: any, t: string, x: number, y: number, ...rest: number[]) {
      const m = this.measureText(t);
      const f = this.getTransform();
      if (String(t).trim())
        rec.push({ k: "t", t: String(t), fill: String(this.fillStyle), x0: X(f.a * (x - m.actualBoundingBoxLeft) + f.e), x1: X(f.a * (x + m.actualBoundingBoxRight) + f.e), y0: Y(f.d * (y - m.actualBoundingBoxAscent) + f.f), y1: Y(f.d * (y + m.actualBoundingBoxDescent) + f.f), a: this.globalAlpha });
      return keep.fillText.call(this, t, x, y, ...rest);
    };
    u.roundRect = function (this: any, x: number, y: number, ww: number, hh: number, ...rest: unknown[]) {
      const f = this.getTransform();
      last = { k: "p", x0: X(f.a * x + f.e), y0: Y(f.d * y + f.f), x1: X(f.a * (x + ww) + f.e), y1: Y(f.d * (y + hh) + f.f), filled: false };
      rec.push(last);
      return keep.roundRect.call(this, x, y, ww, hh, ...rest);
    };
    u.fill = function (this: any, ...a: unknown[]) {
      if (last) (last.filled = true), (last.fill = String(this.fillStyle));
      last = null;
      return keep.fill.apply(this, a);
    };
    try {
      if (visit.kind === "maze" || visit.kind === "lines") g.maze?.render(1, 16);
      else g.still();
    } finally {
      delete u.fillText;
      delete u.roundRect;
      delete u.fill;
    }
    const bar = d.querySelector(".bar");
    const barBox = bar && shown(bar) ? boxOf(bar) : null;
    const ctl = controls().map((c) => ({ c, box: boxOf(c) }));
    const help = d.getElementById("help");
    const helpBox = help && shown(help) && (help.textContent ?? "").trim() ? boxOf(help) : null;
    const faults: string[] = [];
    const words: any[] = [];
    rec.forEach((t, i) => {
      if (t.k !== "t" || t.fill === SIGN || t.a <= 0.05) return;
      words.push({ t: t.t, box: [t.x0, t.y0, t.x1, t.y1].map((v: number) => Math.round(v)) });
      const at = `"${t.t}"`;
      const over = Math.max(-t.x0, t.x1 - W, -t.y0, t.y1 - H);
      if (over > 0.5) faults.push(`off ${Math.round(over)}: ${at}`);
      else {
        const into = Math.max(sl - t.x0, t.x1 - (W - sr), st - t.y0, t.y1 - (H - sb));
        if (into > 0.5) faults.push(`notch ${Math.round(into)}: ${at}`);
      }
      if (barBox && meets(t, barBox)) faults.push(`bar ${Math.round(barBox.y1 - t.y0)}: ${at}`);
      for (const c of ctl) if (meets(t, c.box)) faults.push(`pad ${c.c.dataset.action ?? "move"}: ${at}`);
      if (helpBox && meets(t, helpBox)) faults.push(`help: ${at}`);
      for (let j = i + 1; j < rec.length; j++) if (rec[j].k === "p" && rec[j].filled && meets(t, rec[j])) faults.push(`covered: ${at}`);
    });
    // A bubble's plate (white): slid to the screen's edge, as the kit keeps it on the screen; then no longer over the one who
    // speaks (a sign: its words are centred over it); over him; over a boss's head.
    const plates = rec.filter((p) => p.k === "p" && p.filled && /255, 255, 255/.test(p.fill ?? ""));
    const edge = plates.some((p) => Math.abs(p.x0 - (6 + sl)) < 0.6 || Math.abs(p.x1 - (W - 6 - sr)) < 0.6);
    const notes: string[] = [];
    if (edge) notes.push(`edge: "${words[0]?.t ?? ""}"`);
    const ax = anchor?.() ?? null;
    if (ax !== null && plates.length && !plates.some((p) => p.x0 - 2 <= ax && ax <= p.x1 + 2)) {
      const gap = Math.min(...plates.map((p) => Math.max(p.x0 - ax, ax - p.x1)));
      faults.push(`slid ${Math.round(gap)}: "${words[0]?.t ?? ""}"`);
    }
    if (visit.kind !== "maze" && visit.kind !== "lines" && g.shown) {
      const s = g.shown;
      const him = { x0: (s.x - 2 - g.view.camXf) * unit(), y0: (s.y - 4 - g.view.camYf) * unit(), x1: (s.x + 12 - g.view.camXf) * unit(), y1: (s.y + 14 - g.view.camYf) * unit() };
      if (plates.some((p) => meets(p, him))) faults.push(`over him: "${words[0]?.t ?? ""}"`);
      const head = headBox();
      if (head && plates.some((p) => meets(p, head))) faults.push(`over the boss: "${words[0]?.t ?? ""}"`);
    }
    // In the mound (order 61): him as the maze draws him (10 x 14 art pixels, his feet three under his middle), and the raven's
    // portrait beside its words (a frame of the game's dark, not a plate) is counted with its words' plate.
    if ((visit.kind === "maze" || visit.kind === "lines") && g.maze?.state) {
      const m = g.maze.state;
      const him = { x0: sxOf(m.x - 5), y0: syOf(m.y - 11), x1: sxOf(m.x + 5), y1: syOf(m.y + 3) };
      if (plates.some((p) => meets(p, him))) faults.push(`over him: "${words[0]?.t ?? ""}"`);
    }
    if (helpBox) {
      const over = Math.max(-helpBox.x0, helpBox.x1 - W, -helpBox.y0, helpBox.y1 - H);
      if (over > 0.5) faults.push(`help off ${Math.round(over)}`);
      else if (Math.max(sl - helpBox.x0, helpBox.x1 - (W - sr), st - helpBox.y0, helpBox.y1 - (H - sb)) > 0.5) faults.push("help in the notch");
      for (const c of ctl) if (meets(helpBox, c.box)) faults.push(`help under pad ${c.c.dataset.action ?? "move"}`);
      for (const b of broken(help!)) faults.push(`help breaks "${b}"`);
    }
    for (const c of ctl) {
      if (c.c.scrollWidth > c.c.clientWidth + 1) faults.push(`pad label wider: "${c.c.textContent?.trim()}"`);
      for (const b of broken(c.c)) faults.push(`pad label breaks "${b}"`);
    }
    if (barBox) {
      for (const el of bar!.querySelectorAll(".run > *, .apps a")) {
        if (!shown(el)) continue;
        const b = boxOf(el);
        if (b.x1 - b.x0 < 1) continue;
        if (b.x0 < sl - 0.5 || b.x1 > W - sr + 0.5) faults.push(`bar item off ${Math.round(Math.max(sl - b.x0, b.x1 - (W - sr)))}: ${el.id || el.className || el.textContent} (${Math.round(b.x0)} to ${Math.round(b.x1)} of ${W})`);
      }
    }
    const b = g.body;
    const mz = (visit.kind === "maze" || visit.kind === "lines") && g.maze?.state ? g.maze.state : null;
    frames.push({ tag, steps: mz ? mz.steps : g.state?.steps, him: mz ? [Math.round(mz.x), Math.round(mz.y), 0] : b ? [Math.round(b.x + 5), Math.round(b.y + 14), b.facing] : null, bar: barBox ? Math.round(barBox.y1) : null, help: helpBox ? help!.textContent : null, words, faults, notes });
  }

  if (visit.kind === "maze") {
    snap("start");
    return frames;
  }
  // The maze's later lines (order 61): stepped by hand as its scripted player or a walk steers him; a frame whenever the raven says
  // a line (the page's screen reader line tells when), as its panel has come in (ten steps) and a second and a half on (he has moved).
  if (visit.kind === "lines") {
    if (!g.maze) return [{ tag: "load", faults: ["no maze"] }];
    const ann = d.getElementById("announce");
    const raven = new Set(visit.raven ?? []);
    const seen = new Set<string>();
    const m = g.maze;
    const level = m.state.level;
    // A line said while the page was stepped (a curse in its first steps) counts as new: its panel slides in over eight steps, so it is
    // measured ten steps on, as every other.
    let said = "";
    let clearedAt = -1;
    const step = () => {
      m.step();
      g.input?.endStep?.();
    };
    snap("start");
    for (let n = 0; n < (visit.steps ?? 3000) && m.state.level === level; n++) {
      step();
      if (n % 400 === 0) await pause();
      const now = ann?.textContent ?? "";
      if (now !== said) {
        said = now;
        if (raven.has(now) && !seen.has(now)) {
          seen.add(now);
          for (let k = 0; k < 10; k++) step();
          snap(`line +10: ${now}`);
          for (let k = 0; k < 80 && m.state.level === level; k++) step();
          snap(`line +90: ${now}`);
          n += 90;
        }
      }
      if (m.state.phase === "cleared" && clearedAt < 0) clearedAt = n;
      if (clearedAt >= 0 && n - clearedAt > 120) break;
    }
    frames.push({ tag: "end", steps: m.state.steps, phase: m.state.phase, deaths: m.state.deaths, him: [Math.round(m.state.x), Math.round(m.state.y), 0], words: [], faults: [], notes: [] });
    return frames;
  }
  g.layout();
  const body = () => ({ ...g.play.body });
  const put = (x: number, bottom: number, facing: number) => Object.assign(g.play.body, { x: x - 5, y: bottom - 14, vx: 0, vy: 0, onGround: true, facing });
  /** What a door says when it does not open, as `tryEnter` shows it: over the door, for three seconds. */
  const shutAt = (door: any, text: string, tag: string) => {
    put(door.x + door.w / 2, door.bottom, 1);
    g.state.bubble = { text, until: g.state.steps + 180, door };
    snap(tag, () => sxOf(door.x + door.w / 2));
    g.state.bubble = null;
  };

  if (visit.kind === "map") {
    snap("arrive");
    const was = body();
    const banner = g.state.banner;
    g.state.banner = null;
    for (const door of g.doors) {
      put(door.x + door.w / 2, door.bottom, 1);
      snap(`at ${door.id}`);
      // The mound's words while he has no feather: beside its door (at it, the door's own "Go in" speaks).
      if (door.id === "maze")
        for (const dx of [-30, 30]) {
          put(door.x + door.w / 2 + dx, door.bottom, dx < 0 ? 1 : -1);
          snap(`by the mound ${dx < 0 ? "left" : "right"}`, () => sxOf(door.x + door.w / 2));
        }
    }
    // A shut station (with none cleared, every station but the first; `?debug` opens them all, so its words are put up as
    // `tryEnter` puts them).
    for (const door of g.doors) if (visit.shut?.[door.id]) shutAt(door, visit.shut[door.id], `shut ${door.id}`);
    Object.assign(g.play.body, was);
    g.state.banner = banner;
    return frames;
  }

  // A level: the place's name at the start, then the signs four ways each, then the route.
  snap("start");
  const signs = g.play.map
    .find("i")
    .sort((a: any, b: any) => a.c - b.c || a.r - b.r)
    .map((t: any, i: number) => ({ x: t.c * 16 + 8, bottom: (t.r + 1) * 16, i }));
  const was = body();
  const banner = g.state.banner;
  g.state.banner = null;
  for (const s of signs)
    for (const [dx, facing, how] of [[-27, 1, "left"], [0, 1, "under, facing right"], [0, -1, "under, facing left"], [27, -1, "right"]] as const) {
      put(s.x + dx, s.bottom, facing);
      snap(`sign ${s.i} ${how}`, () => sxOf(s.x));
    }
  // A padlocked door (the kiosk's): what up at it says.
  for (const door of g.doors) if (door.soon && visit.shut?.[door.id]) shutAt(door, visit.shut[door.id], `shut ${door.id}`);
  Object.assign(g.play.body, was);
  g.state.banner = banner;
  g.state.nearSign = null;

  const near = (s: any) => Math.abs(g.body.x + 5 - s.x) < 28 && Math.abs(g.body.y + 14 - s.bottom) < 8;
  const met = new Set<number>();
  let line = g.state.bossLine;
  let lineAt = -1;
  let gift = !!g.state.gift;
  let help = g.state.helpUntil;
  let said = false;
  // To the rune (or, at the encore, his leaving): the card and the way out to the map are not play.
  for (let n = 0; n < 60 * 400 && g.play.runeAt === null && !g.state.finished && !g.state.card && g.level.id === visit.name; n++) {
    g.step();
    if (n % 400 === 0) await pause();
    for (const s of signs)
      if (!met.has(s.i) && near(s)) {
        met.add(s.i);
        snap(`route: sign ${s.i} first`, () => sxOf(s.x));
      }
    if (g.state.bossLine && g.state.bossLine !== line) {
      line = g.state.bossLine;
      lineAt = n;
      // Where a boss first speaks with no sign speaking over it: every other line of its words said there, as `?debug&say`
      // says it (a shouted line by its own way, with the music).
      if (!said && g.play.def.bossWords && !signs.some(near)) {
        said = true;
        for (const key of Object.keys(g.play.def.bossWords)) {
          if (/^shout/.test(key)) continue;
          g.state.bossLine = { lines: g.play.def.bossWords[key][visit.lang === "nb" ? "nb" : "en"].split("\n"), until: g.state.steps + 300, key, since: g.state.steps - 60 };
          snap(`say ${key}`);
        }
        g.state.bossLine = line;
      }
    } else if (line && g.state.bossLine === line && [10, 60, 150].includes(n - lineAt)) snap(`route: ${line.key ?? "line"} +${n - lineAt}`);
    if (!!g.state.gift && !gift) snap("route: the shield given");
    gift = !!g.state.gift;
    if (g.state.helpUntil !== help && g.state.helpUntil > g.state.steps) snap("route: a note");
    help = g.state.helpUntil;
    if (visit.name === "encore" && n % 20 === 0) snap(`route: encore ${n}`);
  }
  return frames;
}

/**
 * The bar and the cards (order 61, `--what=bars|cards`): runs in the tool's page with the game's window, after the page has been laid
 * out again as a phone lays it out when its pad comes up. One record: the bar (its box, padding, the safe area's top, every thing in
 * it as laid out and the rows they make) and every card up (its box, whether it scrolls, its buttons, its words), with the faults.
 */
async function screens(w: any, visit: Visit): Promise<unknown[]> {
  const d: Document = w.document;
  const g = w.__game;
  const W = w.innerWidth;
  const H = w.innerHeight;
  const [st, sr, sb, sl] = visit.safe;
  g?.layout?.();
  const shown = (el: Element | null) => {
    if (!el || (el as HTMLElement).hidden) return false;
    for (let e: Element | null = el; e; e = e.parentElement) {
      const cs = w.getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || (e as HTMLElement).hidden) return false;
    }
    return el.getClientRects().length > 0;
  };
  const r1 = (v: number) => Math.round(v * 10) / 10;
  const boxOf = (el: Element) => {
    const r = el.getBoundingClientRect();
    return [r.left, r.top, r.right, r.bottom].map(r1);
  };
  /** Its box in the flow: the border box less its margins (a 56 px target with -14 px margins takes 28 of its row). */
  const flowOf = (el: Element) => {
    const [x0, y0, x1, y1] = boxOf(el);
    const cs = w.getComputedStyle(el);
    return [x0 - parseFloat(cs.marginLeft), y0 - parseFloat(cs.marginTop), x1 + parseFloat(cs.marginRight), y1 + parseFloat(cs.marginBottom)].map(r1);
  };
  const nameOf = (el: Element) => (el as HTMLElement).id || (el.tagName === "A" ? `link ${el.textContent?.trim()}` : `${el.tagName.toLowerCase()}.${[...el.classList].join(".")}`);
  const faults: string[] = [];

  // The bar.
  const bar = d.querySelector(".bar");
  let rec: any = null;
  if (bar && shown(bar)) {
    const cs = w.getComputedStyle(bar);
    const parts = [...bar.querySelectorAll(".me, .apps a, .run > *, .mazehud > *")].filter((el) => shown(el) && !el.classList.contains("mazehud") && el.getBoundingClientRect().width > 0.5);
    const items = parts.map((el) => {
      const ecs = w.getComputedStyle(el);
      // A pseudo-element placed absolutely that widens a target (order 62: the mound's level), as `--what=targets` counts it.
      const ps = w.getComputedStyle(el, "::before");
      const widened = ps.position === "absolute" && ps.content !== "none" && ps.content !== "normal" ? [parseFloat(ps.width) || 0, parseFloat(ps.height) || 0] : [0, 0];
      return { name: nameOf(el), box: boxOf(el), flow: flowOf(el), font: parseFloat(ecs.fontSize), target: el.tagName === "A" || el.tagName === "BUTTON", widened };
    });
    // Rows: things whose flow boxes overlap in height (a target's reach over the next row is not a row).
    const rows: { y0: number; y1: number; items: string[] }[] = [];
    for (const it of [...items].sort((a, b) => a.flow[1] - b.flow[1])) {
      const row = rows.find((r) => it.flow[1] < r.y1 - 1 && it.flow[3] > r.y0 + 1);
      if (row) (row.y0 = Math.min(row.y0, it.flow[1])), (row.y1 = Math.max(row.y1, it.flow[3])), row.items.push(it.name);
      else rows.push({ y0: it.flow[1], y1: it.flow[3], items: [it.name] });
    }
    const box = boxOf(bar);
    rec = { box, h: r1(box[3] - box[1]), padTop: parseFloat(cs.paddingTop), padBottom: parseFloat(cs.paddingBottom), border: parseFloat(cs.borderBottomWidth), safeTop: st, rowGap: cs.rowGap, items, rows, body: d.body.className };
    for (const it of items) {
      if (it.box[0] < sl - 0.5 || it.box[2] > W - sr + 0.5) faults.push(`bar: ${it.name} off its safe sides (${it.box[0]} to ${it.box[2]} of ${W})`);
      if (it.target && (Math.max(it.box[2] - it.box[0], it.widened[0]) < 44 - 0.5 || Math.max(it.box[3] - it.box[1], it.widened[1]) < 44 - 0.5)) faults.push(`bar: ${it.name} a target under 44 px (${r1(it.box[2] - it.box[0])} x ${r1(it.box[3] - it.box[1])})`);
    }
  }
  const barBottom = rec ? rec.box[3] : 0;

  // The cards.
  const cards = [...d.querySelectorAll(".card")].filter(shown).map((card) => {
    const cs = w.getComputedStyle(card);
    const box = boxOf(card);
    const el = card as HTMLElement;
    const scrolls = el.scrollHeight > el.clientHeight + 1;
    const canScroll = /auto|scroll/.test(cs.overflowY);
    const fold = r1(box[1] + el.clientTop + el.clientHeight);
    const cf: string[] = [];
    const nm = nameOf(card);
    if (box[1] < barBottom - 0.5) cf.push(`under the bar by ${r1(barBottom - box[1])}`);
    if (box[0] < -0.5 || box[2] > W + 0.5 || box[1] < -0.5 || box[3] > H + 0.5) cf.push(`off the screen (${box.join(", ")})`);
    else if (box[0] < sl - 0.5 || box[2] > W - sr + 0.5) cf.push(`in a notch (${box[0]} to ${box[2]})`);
    if (sb > 0 && box[3] > H - sb + 0.5) cf.push(`into the home bar's strip by ${r1(box[3] - (H - sb))}`);
    if (scrolls && !canScroll) cf.push(`taller than its room (${el.scrollHeight} of ${el.clientHeight}) and does not scroll`);
    const buttons = [...card.querySelectorAll("button, a")].filter(shown).map((b) => {
      const bb = boxOf(b);
      const list = b.classList.contains("mz-row");
      const bf: string[] = [];
      if (!list) {
        if (bb[3] > fold + 0.5) bf.push(`under the fold by ${r1(bb[3] - fold)}`);
        if (sb > 0 && bb[3] > H - sb + 0.5) bf.push(`in the home bar's strip by ${r1(bb[3] - (H - sb))}`);
        if (bb[3] > H + 0.5 || bb[1] < -0.5) bf.push("off the screen");
      }
      return { name: (b.textContent ?? "").trim().slice(0, 30) || nameOf(b), box: bb, list, faults: bf };
    });
    for (const b of buttons) for (const f of b.faults) cf.push(`button "${b.name}" ${f}`);
    // Words: any text outside its card's padding box across, below its foot where it does not scroll, or broken inside a word.
    const inner = [box[0] + el.clientLeft, box[2] - (box[2] - box[0] - el.clientLeft - el.clientWidth)];
    const walker = d.createTreeWalker(card, 4);
    let cut = 0;
    const broken: string[] = [];
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (!shown(n.parentElement)) continue;
      const text = n.textContent ?? "";
      for (const m of text.matchAll(/\S+/g)) {
        const r = d.createRange();
        r.setStart(n, m.index!);
        r.setEnd(n, m.index! + m[0].length);
        const rs = [...r.getClientRects()].filter((q) => q.width > 0);
        if (new Set(rs.map((q) => Math.round(q.top))).size > 1) broken.push(m[0]);
        for (const q of rs) if (q.left < inner[0] - 0.5 || q.right > inner[1] + 0.5 || (!canScroll && q.bottom > box[3] + 0.5)) cut++;
      }
    }
    if (cut) cf.push(`${cut} words cut at its edge`);
    for (const b of broken) cf.push(`"${b}" broken over two lines`);
    for (const f of cf) faults.push(`card ${nm}: ${f}`);
    return { name: nm, box, scrolls, canScroll, scrollH: el.scrollHeight, clientH: el.clientHeight, fold, buttons, faults: cf };
  });
  return [{ tag: visit.name, W, H, bar: rec, cards, faults }];
}

/**
 * Every target on the screen (order 62, `--what=targets`): runs in the tool's page with the game's window, after the page has been laid
 * out again as a phone lays it out when its pad comes up. Each target's border box is asked of `elementFromPoint` at every CSS pixel
 * (its middle): where the answer is the target or inside it, the target answers there. What is off the screen cannot be asked and is
 * counted off. One record: the targets, what looks pressable and is not, the faults.
 */
async function targets(w: any, visit: Visit): Promise<unknown[]> {
  const d: Document = w.document;
  const g = w.__game;
  const W = w.innerWidth;
  const H = w.innerHeight;
  const [st, sr, sb, sl] = visit.safe;
  g?.layout?.();
  const shown = (el: Element | null) => {
    if (!el || (el as HTMLElement).hidden) return false;
    for (let e: Element | null = el; e; e = e.parentElement) {
      const cs = w.getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || (e as HTMLElement).hidden) return false;
    }
    return el.getClientRects().length > 0;
  };
  const r1 = (v: number) => Math.round(v * 10) / 10;
  const nameOf = (el: Element) => {
    const h = el as HTMLElement;
    if (h.classList.contains("mz-row")) return `level row ${h.querySelector("b")?.textContent ?? ""}`;
    const text = (h.getAttribute("aria-label") || h.textContent || "").trim().replace(/\s+/g, " ").slice(0, 24);
    return h.id || (h.dataset.action ? `pad ${h.dataset.action}` : "") || (h.classList.contains("move") ? "pad move" : "") || `${el.tagName.toLowerCase()} "${text}"`;
  };
  /** Where it is: the bar, the pad, a card, or the page. */
  const whereOf = (el: Element) => (el.closest(".bar") ? "bar" : el.closest(".pad") ? "pad" : el.closest(".card") ? `card ${el.closest(".card")!.id || [...el.closest(".card")!.classList].join(".")}` : "page");
  /**
   * Its shape as the browser hits it: its border box with its rounded corners (a 56 px disc is hit as a disc, a pill as a pill), and
   * any pseudo-element placed absolutely round it with lengths in px (a hit area larger than its paint), as rectangles.
   */
  const shapeOf = (el: Element, r: DOMRect) => {
    const cs = w.getComputedStyle(el);
    /** Is a point inside this box with these rounded corners (the computed radii, scaled down as CSS does where they meet)? */
    const rounded = (b: number[], ps: CSSStyleDeclaration) => {
      const bw = b[2] - b[0];
      const bh = b[3] - b[1];
      const rad = (v: string) => {
        const [a, c = a] = v.split(/\s+/);
        const one = (q: string, ref: number) => (q.endsWith("%") ? (parseFloat(q) / 100) * ref : parseFloat(q) || 0);
        return [one(a, bw), one(c, bh)];
      };
      const [tl, tr, br, bl] = [ps.borderTopLeftRadius, ps.borderTopRightRadius, ps.borderBottomRightRadius, ps.borderBottomLeftRadius].map(rad);
      const f = Math.min(1, bw / (tl[0] + tr[0] || 1e-9), bw / (bl[0] + br[0] || 1e-9), bh / (tl[1] + bl[1] || 1e-9), bh / (tr[1] + br[1] || 1e-9));
      for (const c of [tl, tr, br, bl]) (c[0] *= f), (c[1] *= f);
      const ell = (x: number, y: number, cx: number, cy: number, c: number[]) => ((x - cx) / c[0]) ** 2 + ((y - cy) / c[1]) ** 2 <= 1;
      return (px: number, py: number) => {
        if (px < b[0] || px > b[2] || py < b[1] || py > b[3]) return false;
        const x = px - b[0];
        const y = py - b[1];
        if (x < tl[0] && y < tl[1]) return ell(x, y, tl[0], tl[1], tl);
        if (x > bw - tr[0] && y < tr[1]) return ell(x, y, bw - tr[0], tr[1], tr);
        if (x > bw - br[0] && y > bh - br[1]) return ell(x, y, bw - br[0], bh - br[1], br);
        if (x < bl[0] && y > bh - bl[1]) return ell(x, y, bl[0], bh - bl[1], bl);
        return true;
      };
    };
    const inBox = rounded([r.left, r.top, r.right, r.bottom], cs);
    // A pseudo-element placed absolutely (lengths in px) is hit as its own rounded box, where the element does not clip it.
    const pseudos: { b: number[]; inside: (px: number, py: number) => boolean }[] = [];
    if (cs.position !== "static" && cs.overflowX === "visible" && cs.overflowY === "visible")
      for (const p of ["::before", "::after"]) {
        const ps = w.getComputedStyle(el, p);
        if (ps.content === "none" || ps.content === "normal" || ps.position !== "absolute" || ps.display === "none" || ps.pointerEvents === "none") continue;
        const L = (q: string) => (/px$/.test(q) ? parseFloat(q) : NaN);
        const inner = [r.left + parseFloat(cs.borderLeftWidth), r.top + parseFloat(cs.borderTopWidth), r.right - parseFloat(cs.borderRightWidth), r.bottom - parseFloat(cs.borderBottomWidth)];
        const [lt, tp, rt, bt, wd, ht] = [ps.left, ps.top, ps.right, ps.bottom, ps.width, ps.height].map(L);
        const x0 = !isNaN(lt) ? inner[0] + lt : !isNaN(rt) && !isNaN(wd) ? inner[2] - rt - wd : NaN;
        const x1 = !isNaN(rt) ? inner[2] - rt : !isNaN(x0) && !isNaN(wd) ? x0 + wd : NaN;
        const y0 = !isNaN(tp) ? inner[1] + tp : !isNaN(bt) && !isNaN(ht) ? inner[3] - bt - ht : NaN;
        const y1 = !isNaN(bt) ? inner[3] - bt : !isNaN(y0) && !isNaN(ht) ? y0 + ht : NaN;
        if ([x0, x1, y0, y1].every((v) => !isNaN(v)) && x1 > x0 && y1 > y0) pseudos.push({ b: [x0, y0, x1, y1], inside: rounded([x0, y0, x1, y1], ps) });
      }
    const region = [r.left, r.top, r.right, r.bottom];
    for (const { b: q } of pseudos) (region[0] = Math.min(region[0], q[0])), (region[1] = Math.min(region[1], q[1])), (region[2] = Math.max(region[2], q[2])), (region[3] = Math.max(region[3], q[3]));
    // Widened: a pseudo-element reaching past its border box.
    const widened = pseudos.some(({ b: q }) => q[0] < r.left - 0.5 || q[1] < r.top - 0.5 || q[2] > r.right + 0.5 || q[3] > r.bottom + 0.5);
    return { region, inside: (px: number, py: number) => inBox(px, py) || pseudos.some((q) => q.inside(px, py)), pseudo: widened };
  };
  const clear = (c: string) => !c || c === "transparent" || /rgba\([^)]*,\s*0\)$/.test(c);
  /** How it looks: a fill, an edge or a pseudo-element's fill (a pill, a disc), or words alone. */
  const looksOf = (el: Element) => {
    for (const pseudo of [null, "::before", "::after"]) {
      const cs = w.getComputedStyle(el, pseudo);
      if (pseudo && (cs.content === "none" || cs.content === "normal")) continue;
      if (!clear(cs.backgroundColor) || (cs.backgroundImage && cs.backgroundImage !== "none")) return "filled";
      for (const side of ["Top", "Right", "Bottom", "Left"])
        if (parseFloat(cs[`border${side}Width`]) > 0 && cs[`border${side}Style`] !== "none" && !clear(cs[`border${side}Color`])) return side === "Bottom" && cs.borderTopStyle === "none" ? "underlined" : "edged";
    }
    return /underline/.test(w.getComputedStyle(el).textDecorationLine) ? "underlined" : "text";
  };
  const els = [...d.querySelectorAll("a[href], button, input, select, textarea, [role=button], .pad .move")].filter(shown);
  /** The visible box of a list or card that scrolls round it (what lies past its fold is scrolled away, not off the screen), or null. */
  const scrollerOf = (el: Element) => {
    for (let e = el.parentElement; e; e = e.parentElement) {
      const cs = w.getComputedStyle(e);
      if (!/auto|scroll/.test(cs.overflowY) || e.scrollHeight <= e.clientHeight + 1) continue;
      // Its padding box to the fraction of a pixel (the client sizes are whole pixels), less a scroll bar across.
      const q = e.getBoundingClientRect();
      return [q.left + parseFloat(cs.borderLeftWidth), q.top + parseFloat(cs.borderTopWidth), q.left + e.clientLeft + e.clientWidth, q.bottom - parseFloat(cs.borderBottomWidth)];
    }
    return null;
  };
  const recs = els.map((el) => {
    const r = el.getBoundingClientRect();
    const shape = shapeOf(el, r);
    const clip = scrollerOf(el);
    let scrolled = 0;
    let hit = 0;
    let off = 0;
    let all = 0;
    let hx0 = Infinity;
    let hy0 = Infinity;
    let hx1 = -Infinity;
    let hy1 = -Infinity;
    const under: Record<string, number> = {};
    /** Where it answers, column by column and row by row (from its region's corner): how tall and wide it is where a thumb aims. */
    const cols = new Map<number, number>();
    const rows = new Map<number, number>();
    /** A few of the places something else answers, with what: for the pictures. */
    const underAt: [number, number, string][] = [];
    const [rx0, ry0, rx1, ry1] = shape.region;
    for (let y = Math.floor(ry0); y < Math.ceil(ry1); y++)
      for (let x = Math.floor(rx0); x < Math.ceil(rx1); x++) {
        const px = x + 0.5;
        const py = y + 0.5;
        const mine = shape.inside(px, py);
        if (clip && (px < clip[0] || px > clip[2] || py < clip[1] || py > clip[3])) {
          if (mine) scrolled++;
          continue;
        }
        if (px < 0 || py < 0 || px >= W || py >= H) {
          if (mine) (all++, off++);
          continue;
        }
        const at = d.elementFromPoint(px, py);
        if (at && (at === el || el.contains(at))) {
          all++;
          hit++;
          if (x < hx0) hx0 = x;
          if (y < hy0) hy0 = y;
          if (x + 1 > hx1) hx1 = x + 1;
          if (y + 1 > hy1) hy1 = y + 1;
          cols.set(x, (cols.get(x) ?? 0) + 1);
          rows.set(y, (rows.get(y) ?? 0) + 1);
        } else if (mine) {
          // Inside its shape, and something else answers there: what lies over it. On the shape's last pixel, where the pixel inward
          // answers it, it is the edge's rounding (a box at a fraction of a pixel), not something over it.
          const edge = (qx: number, qy: number) => !shape.inside(qx, qy) || (!!clip && (qx < clip[0] || qx > clip[2] || qy < clip[1] || qy > clip[3]));
          if (at && [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]].some(([ex, ey]) => { const n = d.elementFromPoint(px + ex, py + ey); return !!n && (n === el || el.contains(n)); }) && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([ex, ey]) => edge(px + ex, py + ey))) continue;
          all++;
          const t = at?.closest("a[href], button, [role=button], .pad .move");
          const k = at ? (t ? nameOf(t) : at.closest(".card") ? "a card" : at.closest(".bar") ? "the bar" : at.tagName.toLowerCase()) : "nothing";
          under[k] = (under[k] ?? 0) + 1;
          if (underAt.length < 6 || (underAt.length < 12 && !underAt.some((u) => u[2] === k))) underAt.push([x, y, `${k} (${at ? at.tagName.toLowerCase() + (at.className && typeof at.className === "string" ? "." + at.className.split(" ").join(".") : "") : ""})`]);
        }
      }
    // How tall it answers across the middle third of its width, and how wide across the middle third of its height: a target whose
    // corner or edge something covers (the row under it, a card over it) is as small as it is there, whatever its box says.
    const third = (m: Map<number, number>, a: number, z: number) => {
      const lo = a + (z - a) / 3;
      const hi = z - (z - a) / 3;
      let least = Infinity;
      for (let k = Math.floor(lo); k < Math.ceil(hi); k++) least = Math.min(least, m.get(k) ?? 0);
      return least === Infinity ? 0 : least;
    };
    const across = hit ? { tall: third(cols, hx0, hx1), wide: third(rows, hy0, hy1) } : null;
    return {
      name: nameOf(el),
      where: whereOf(el),
      disabled: !!(el as HTMLButtonElement).disabled,
      looks: looksOf(el),
      font: parseFloat(w.getComputedStyle(el).fontSize),
      box: [r.left, r.top, r.right, r.bottom].map(r1),
      region: shape.region.map(r1),
      widened: shape.pseudo,
      hit: hit ? [hx0, hy0, hx1, hy1] : null,
      across,
      share: all ? r1((100 * hit) / all) : 0,
      off,
      scrolled,
      under,
      underAt
    };
  });
  const faults: string[] = [];
  const answering = recs.filter((t) => t.hit && !t.disabled);
  for (const t of recs) {
    const [x0, y0, x1, y1] = t.region;
    const beyond = t.off ? Math.max(-x0, x1 - W, -y0, y1 - H) : 0;
    if (beyond > 0.5) faults.push(`off ${r1(beyond)}: ${t.name} (${t.where}; ${x0} to ${x1} of ${W}, ${y0} to ${y1} of ${H})`);
    if (!t.hit) {
      if (!t.disabled && !t.scrolled) faults.push(`answers nowhere: ${t.name} (${t.where})`);
      continue;
    }
    const [hx0, hy0, hx1, hy1] = t.hit;
    const into = { top: st - hy0, right: hx1 - (W - sr), bottom: hy1 - (H - sb), left: sl - hx0 };
    for (const [side, by] of Object.entries(into)) if (by > 0.5 && (side === "top" ? st : side === "right" ? sr : side === "bottom" ? sb : sl) > 0) faults.push(`notch ${side} ${r1(by)}: ${t.name} (${t.where})`);
    const ww = hx1 - hx0;
    const hh = hy1 - hy0;
    if ((ww < 44 - 0.5 || hh < 44 - 0.5) && !t.disabled && !t.scrolled) faults.push(`small ${ww} x ${hh}: ${t.name} (${t.where})`);
    else if (t.across && (t.across.tall < 44 - 0.5 || t.across.wide < 44 - 0.5) && !t.disabled && !t.scrolled)
      faults.push(`small ${Math.min(ww, t.across.wide)} x ${Math.min(hh, t.across.tall)}: ${t.name} (${t.where}; where it is covered)`);
    const others = Object.entries(t.under).filter(([k]) => k !== "nothing");
    if (others.length) faults.push(`covered ${r1(100 - t.share)}%: ${t.name} (${t.where}) under ${others.map(([k, n]) => `${k} ${n}`).join(", ")}`);
  }
  // Nearer than 8 px to another target, or over one: the gap between where each answers (along the axis they are apart on, or both).
  for (let i = 0; i < answering.length; i++)
    for (let j = i + 1; j < answering.length; j++) {
      const [a, b] = [answering[i].hit!, answering[j].hit!];
      const dx = Math.max(a[0] - b[2], b[0] - a[2], 0);
      const dy = Math.max(a[1] - b[3], b[1] - a[3], 0);
      const gap = Math.hypot(dx, dy);
      const overlap = a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];
      if (overlap || gap < 8 - 0.5) faults.push(`near ${overlap ? "over" : r1(gap)}: ${answering[i].name} and ${answering[j].name} (${answering[i].where}, ${answering[j].where})`);
    }
  // What looks pressable and is not: a pill, a tile or a disc in the bar, on the stage or the pad (an edge with a round corner, or a
  // filled round thing), with no target in it or round it.
  const look = [...d.querySelectorAll(".bar *, .stage *, .pad *")]
    .filter((el) => shown(el) && !el.closest("a[href], button, [role=button], .pad .move") && !el.querySelector("a[href], button, [role=button]") && !el.classList.contains("card"))
    .filter((el) => {
      const cs = w.getComputedStyle(el);
      const r = el.getBoundingClientRect();
      const round = parseFloat(cs.borderTopLeftRadius) >= 4;
      const edged = parseFloat(cs.borderTopWidth) > 0 && !clear(cs.borderTopColor) && cs.borderTopStyle !== "none";
      return round && (edged || !clear(cs.backgroundColor)) && r.width >= 12 && r.height >= 12 && r.width < 420 && r.height < 120;
    })
    .map((el) => ({ name: nameOf(el), where: whereOf(el), box: (() => { const r = el.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(r1); })() }));
  return [{ tag: visit.name, W, H, safe: visit.safe, body: d.body.className, targets: recs, look, faults }];
}

function page(key: string): string {
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>words</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{position:fixed;left:0;top:0;width:100%;height:100%;border:0}img{position:fixed;left:0;top:0;width:1px;height:1px;opacity:0}</style>
</head><body><iframe></iframe><img src="/slow?key=${key}" alt="">
<script>
const census = ${census.toString()};
const screens = ${screens.toString()};
const targets = ${targets.toString()};
const f = document.querySelector("iframe");
let drawn = false;
addEventListener("message", (e) => { if (String(e.data).endsWith(":drawn")) drawn = true; });
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
(async () => {
  const visits = await (await fetch("/visits?key=${key}")).json();
  for (const [i, v] of visits.entries()) {
    drawn = false;
    if (v.fresh) { f.src = "about:blank"; await wait(200); try { localStorage.clear(); } catch {} }
    f.src = v.url;
    const t0 = Date.now();
    while (!drawn && Date.now() - t0 < (v.wait ?? 30000)) await wait(100);
    await wait(300);
    let frames;
    try { frames = v.kind === "bar" || v.kind === "card" ? await screens(f.contentWindow, v) : v.kind === "target" ? await targets(f.contentWindow, v) : await census(f.contentWindow, v); } catch (e) { frames = [{ tag: "census", faults: ["error: " + e] }]; }
    await fetch("/result?key=${key}&i=" + i, { method: "POST", body: JSON.stringify({ visit: v, drawn, frames }) });
  }
  await fetch("/done?key=${key}");
})();
</script></body></html>`;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const opt = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const [outDir] = args.filter((a) => !a.startsWith("--"));
  if (!outDir) {
    console.error("usage: bun tools/words.ts [--what=words|bars|cards|lines|targets] [--viking=<base>] [--maze=<base>] [--port=5197] [--sizes=360x640,...] [--langs=en,nb] [--safe=none,notch] [--only=langkaia,kart,maze] [--progress=line1] [--dpr=3] <outDir>");
    process.exit(2);
  }
  const viking = opt("viking") ?? "http://localhost:5184";
  const mazeBase = opt("maze") ?? "http://localhost:5185";
  const PORT = Number(opt("port") ?? 5197);
  const DPR = Number(opt("dpr") ?? 3);
  const sizes = (opt("sizes") ?? "360x640,390x844,430x932,667x375,844x390").split(",").map((s) => s.split("x").map(Number));
  const langs = (opt("langs") ?? "en,nb").split(",");
  const safes = (opt("safe") ?? "none,notch").split(",");
  const only = opt("only")?.split(",");
  const what = opt("what") ?? "words";
  const progress = opt("progress") ?? "";
  try {
    await fetch(`${viking}/viking/`);
  } catch {
    console.error(`Nothing is served at ${viking}/viking/: build apps/viking and serve it there first (./node_modules/.bin/vite preview --port 5184).`);
    process.exit(2);
  }
  if (what !== "words")
    try {
      await fetch(`${mazeBase}/`);
    } catch {
      console.error(`Nothing is served at ${mazeBase}/: build apps/iron-maze and serve it there first (./node_modules/.bin/vite preview --port 5185).`);
      process.exit(2);
    }
  mkdirSync(outDir, { recursive: true });
  const plans = new Map<string, Visit[]>();
  const done = new Map<string, () => void>();
  const files = new Map<string, string>();
  let faulty = 0;
  const server = Bun.serve({
    port: PORT,
    hostname: "localhost",
    idleTimeout: 0,
    async fetch(req) {
      const u = new URL(req.url);
      const key = u.searchParams.get("key") ?? "";
      if (u.pathname === "/page") return new Response(page(key), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
      if (u.pathname === "/visits") return Response.json(plans.get(key) ?? []);
      if (u.pathname === "/result" && req.method === "POST") {
        const r = JSON.parse(await req.text());
        for (const fr of r.frames) {
          appendFileSync(files.get(key)!, JSON.stringify({ visit: r.visit.name, drawn: r.drawn, ...fr }) + "\n");
          if (fr.faults?.length) {
            faulty++;
            console.log(`${key}  ${r.visit.name}  ${fr.tag}${fr.him ? ` (x ${fr.him[0]})` : ""}: ${fr.faults.join("; ")}`);
          }
        }
        if (!r.drawn) console.log(`${key}  ${r.visit.name}: the page never said it had drawn`);
        return new Response("ok");
      }
      if (u.pathname === "/done") {
        done.get(key)?.();
        return new Response("ok");
      }
      if (u.pathname === "/slow") {
        await new Promise<void>((resolve) => done.set(key, () => setTimeout(resolve, 200)));
        return new Response(Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/gif", "cache-control": "no-store" } });
      }
      // The viking page under `/viking/`; anything else is the maze's own page's (its page and its files at the root).
      const r = await fetch(`${u.pathname.startsWith("/viking/") ? viking : mazeBase}${u.pathname}${u.search}`);
      return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") ?? "application/octet-stream", "cache-control": "no-store" } });
    }
  });
  for (const [W, H] of sizes)
    for (const lang of langs)
      for (const s of safes) {
        const key = `${W}x${H}-${lang}-${s}`;
        const list = await visits(W, H, lang === "nb" ? "nb" : "en", s === "notch", only, what, progress);
        plans.set(key, list);
        const file = join(outDir, `${key}.jsonl`);
        rmSync(file, { force: true });
        writeFileSync(file, "");
        files.set(key, file);
        const prof = profile(DPR, lang === "nb" ? "nb-NO" : "en-GB");
        writeFileSync(join(prof, "user.js"), readFileSync(join(prof, "user.js"), "utf8") + 'user_pref("dom.max_script_run_time", 0);\nuser_pref("dom.max_chrome_script_run_time", 0);\n');
        const started = performance.now();
        try {
          const proc = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", prof, `--window-size=${W},${H}`, "--screenshot", join(outDir, `${key}.png`), `http://localhost:${PORT}/page?key=${key}`], { stdout: "ignore", stderr: "ignore" });
          const timer = setTimeout(() => proc.kill(), 30 * 60_000);
          await proc.exited;
          clearTimeout(timer);
        } finally {
          rmSync(prof, { recursive: true, force: true });
        }
        console.log(`== ${key}: ${list.length} places in ${((performance.now() - started) / 1000).toFixed(0)} s`);
      }
  server.stop(true);
  console.log(`${faulty} frames with a fault`);
  process.exit(faulty ? 1 : 0);
}
