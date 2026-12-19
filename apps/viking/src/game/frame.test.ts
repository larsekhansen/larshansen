import { describe, expect, test } from "bun:test";
import { LEVELS as MAZE_LEVELS } from "@larshansen/maze/levels";
import { soundWords } from "@larshansen/pixelkit/i18n";
import { strings } from "./i18n";
import { STORY } from "./story";
import { WORDS as RAN } from "../render/light";
import { OVER_WORDS } from "../render/finish";
import { BUILT, ENCORE_STOP } from "../levels/index";
import { PAD_WORDS, padLayout, type Insets, type Rect } from "../render/pad";
import type { Target } from "../render/barmodel";
import { HELD_BAR, LANGS, LEVEL_BARS, MAZE_STYLES, NONE, PLANT, SCREENS, STYLES, barLayout, cardLayout, carded, mazeBarLayout, mazePushed, notched, oneSide, overed, pushed, type Walked } from "./framewalk";

// The pad does not hide the game (order 21, rule 6): at every phone size, upright and on its side, at a phone's
// pixel ratios, with and without a notch, he, the two tiles under him and six ahead are never under a button,
// framed by the page's own camera rule (`frame`) as every level's scripted route is played.
//
// On the same walk (order 60): every word a level says in a bubble, in both languages, at 360 and 390 wide upright and 667 wide on
// its side (every pixel ratio, with and without a notch), is wholly on the screen, off its safe sides, under the bar and clear of the
// pad: each sign as he comes to it along the route and standing at either end of where it speaks and under it, every line of a boss's
// words where it first speaks and each as it says it along the route, his own words as the shield is given. As the page shows them:
// fitted (`render/say.ts`), placed by the kit's rule (`stack`) and the page's (`bossSpots`, `clearest`, `lowered`), measured in the
// widest font they are seen in here (`render/widest.ts`). `PLANT=edge` plants a fault (a sign's words pushed to the screen's edge
// without the kit's sliding them back), `PLANT=unfit` the page before order 60 (no line broken): the test must fail on each.
//
// The bar during a level (order 61): its height at every size the walk frames is the stylesheets' (`render/barmodel.ts`, which reads
// them and packs the bar's rows as the browser does), the tallest a player meets it in (line 1's ten slots or all sixteen, skilling or
// none), no longer an assumed 80 px upright and 40 on its side (it is 85 upright at a first visit). Held: no row of it wraps, and it
// is as tall as the browser measured it (`tools/words.ts --what=bars`). `PLANT=wrap` widens line 2's slots in the stylesheet so the
// runes' row is wider than an upright phone: the test must fail.
//
// Every target a thumb can press (order 62): at 360 and 390 wide upright and 667 on its side, without a notch, with one and with one
// side's, every target in the bar (the sound; on the map the site's links; in the mound the way out, the level and the sound; on the
// maze's own page the link, the level and the sound, at each of its seven levels, the clock and the curses at their widest) as the
// bar's model places it from the stylesheets, and in a level and on the map every control of the pad (`padLayout`): wholly on the
// screen, out of the notch's and the home bar's strips, at least 44 px each way, and 8 px or more from every other. Where they stand
// is the browser's to the pixel (`tools/words.ts --what=targets`, `apps/viking/tools/review/o62/after.md`). `PLANT=push` pushes the
// sound 21 px right in both pages' stylesheets (as the maze's own page had it at its fifth level at 360 wide): the test must fail.
// Since order 65 also what lies over a target, which only order 62's census measured: the rune slots the page paints over the site's links
// and the sound (the bar's model places them, `over`), so each target answers 44 px or more across its middle third where a thumb aims.
// `PLANT=over` wraps the map's bar on its side as order 61 had it (the run's row under the links): the test must fail (35 px).
//
// Every card's buttons (order 65; order 62 left them to the census): a level's end, Game over and the opening card, in both languages, at
// 360 and 390 upright and 667 and 844 on its side, with a notch and without, as the card's model lays them out from the stylesheets
// (`cardModel` in `render/barmodel.ts`, the bar over a card the map's at its tallest): the card under the bar and its foot off the home
// bar's strip, its buttons whole in what the card shows, on the screen and out of the safe strips, 44 px or more each way and 8 apart,
// none wider than the card. `PLANT=card` puts a card at 22 % of the screen whatever the bar: the test must fail.
//
// Akerselva's bank trees (order 64), on the same walk, the camera easing as the page's does, at every view's width: between two
// steps in which a tree's place (its crown's extent) is on the screen, it is drawn in both or in neither, and no tree drawn stands on
// nothing (its foot on a terrace higher than the street under its trunk). Up a fall, the street goes under a far layer's tree faster
// than the tree goes, and until order 64 a tree whose ground the fall's edge passed under went from the screen between one step and the
// next (`apps/viking/tools/review/o64/after.md`). `PLANT=pop` reads the trees by the rule before order 64 (one over a street a terrace
// lower than its own not drawn): the test must fail.
//
// The encore (order 65) walks too, every rune held, its fight to its end, under every check above; and its talk panel (Loki's portrait
// and the hero's beside his words, `render/talk.ts`) at 360 and 390 upright and 667 and 844 on its side, with a notch and without, both
// languages, at every step a line in his own voice is up: it lies over him only where it has moved for him once already in that line or
// no place clear of him was there, and it moves for him at most once a line (order 60's census found him jumping into it on its side).
// `PLANT=stay` places it by the rule before order 65 (the room kept, him not asked): the test must fail.
// Since order 65 the walk (`game/framewalk.ts`) runs a level to a worker (`game/frame.worker.ts`), four side by side: on the suite's
// thread, after the reduced-motion test, it took twice as long as alone (`apps/viking/tools/review/o65/after.md`, item 5).

describe("the bar during a level keeps its height (order 61)", () => {
  // Order 106 (ADR 0088): with help five hearts. Where five at their size would wrap the run's row they are at two CSS pixels an art
  // pixel, close together where even that would not fit (`styles.css`), and no row wraps, at every size with a notch and without; the
  // bar as tall as without help. One exception, printed: 667 x 375 with a notch on both sides and all sixteen runes (no phone of that size
  // has a notch; the iPhone SE has none), where three hearts leave 4 px and five at their least are 17 px too wide.
  test("with help's five hearts: no row wraps that did not, and the bar is as tall as without help (order 106)", () => {
    const bad: string[] = [];
    const known: string[] = [];
    for (const [w, h] of SCREENS)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        for (const st of LEVEL_BARS) {
          const plain = barLayout(w, h, safe, st);
          const helped = barLayout(w, h, safe, { ...st, help: true });
          const what = `${w}x${h}${label}, ${st.sixteen ? "sixteen slots" : "ten slots"}${st.coins ? ", skilling" : ""}`;
          for (const r of helped.wraps) (w === 667 && label === " notched" && st.sixteen ? known : bad).push(`${what}: a row wider than its room (${r})`);
          if (!helped.wraps.length && Math.abs(helped.height - plain.height) > 0.05) bad.push(`${what}: the bar ${helped.height} px with help, ${plain.height} without`);
        }
      }
    console.log(`With help, the one known wrap: ${known.join("; ")}`);
    expect(known.length).toBeLessThanOrEqual(1);
    expect(bad).toEqual([]);
  });

  test("at every size the walk frames, with a notch and without: no row of it wraps, and it is as tall as the browser measured it", () => {
    const bad: string[] = [];
    for (const [w, h] of SCREENS)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        for (const st of LEVEL_BARS) {
          const b = barLayout(w, h, safe, st);
          const what = `${w}x${h}${label}, ${st.sixteen ? "sixteen slots" : "ten slots"}${st.coins ? ", skilling" : ""}`;
          for (const r of b.wraps) bad.push(`${what}: a row wider than its room (${r})`);
          if (Math.abs(b.height - HELD_BAR(w, h, safe, st)) > 0.05) bad.push(`${what}: the bar ${b.height} px, held at ${HELD_BAR(w, h, safe, st)}`);
          // Order 97 (#212): on its side over a level's card, the same bar, the sound in the pause's place: as tall, its rows as wide.
          if (w > h) {
            const c = barLayout(w, h, safe, { ...st, card: true });
            for (const r of c.wraps) bad.push(`${what}, a level's card: a row wider than its room (${r})`);
            if (Math.abs(c.height - b.height) > 0.05) bad.push(`${what}, a level's card: the bar ${c.height} px, in play ${b.height}`);
            if (!c.targets.some((t) => t.name === "sound") || c.targets.some((t) => t.name === "pause")) bad.push(`${what}, a level's card: the sound at the run's end, not the pause`);
          }
        }
      }
    expect(bad).toEqual([]);
  });
});

/**
 * How tall a target answers where a thumb aims (order 65, the census's measure, order 62): across the middle third of its width, at each
 * pixel's column the longest run of it with nothing over it (`over`: the rune slots the page paints over the links and the sound); the least.
 * Against the census: the map's sound at 360 x 640 44.3 (the census 44), the links over the runes at 390 with a notch 46 (46); order 61's
 * wrap on its side (`PLANT=over`) 35 (35 to 36), the runes' 8 px of order 62 taken out 36.3 (36).
 */
function answersTall(t: Target, over: readonly Target[], discs: readonly string[]): number {
  const [x0, top, x1, foot] = t.box;
  const third = (x1 - x0) / 3;
  let least = Infinity;
  for (let x = Math.floor(x0 + third) + 0.5; x < x1 - third; x++) {
    // A round button is hit as the disc it is (the kit's round `.tool`, 56 px): its chord at this column, as the census asks it. Since
    // order 85 this page's are square (`discs` empty): all of the target answers.
    const r = (x1 - x0) / 2;
    const half = discs.includes(t.name) ? Math.sqrt(Math.max(0, r * r - (x - (x0 + r)) ** 2)) : Infinity;
    const y0 = Math.max(top, (top + foot) / 2 - half);
    const y1 = Math.min(foot, (top + foot) / 2 + half);
    const cut = over
      .filter((o) => o.box[0] <= x && x < o.box[2] && o.box[1] < y1 && o.box[3] > y0)
      .map((o) => [Math.max(y0, o.box[1]), Math.min(y1, o.box[3])])
      .sort((a, b) => a[0] - b[0]);
    let best = 0;
    let at = y0;
    for (const [a, b] of cut) (best = Math.max(best, a - at)), (at = Math.max(at, b));
    least = Math.min(least, Math.max(best, y1 - at));
  }
  return least;
}

describe("every target a thumb can press (order 62)", () => {
  test("in both pages, at 360 and 390 upright and 667 on its side, with a notch and without: on the screen, out of the safe strips, at least 44 px each way and 8 px apart", () => {
    const bad: string[] = [];
    const FLOOR = 44;
    const GAP = 8;
    // A planted fault must change the stylesheets the model reads, or it proves nothing.
    if (PLANT === "push" && (pushed(STYLES) === STYLES || mazePushed(MAZE_STYLES) === MAZE_STYLES)) bad.push("PLANT=push found nothing to push in the stylesheets");
    if (PLANT === "over" && overed(STYLES) === STYLES) bad.push("PLANT=over found nothing to wrap in the stylesheets");
    const check = (what: string, w: number, h: number, safe: Insets, targets: Target[], over: readonly Target[] = [], discs: readonly string[] = []) => {
      // What lies over a target (order 65): where it still answers, as tall as a thumb needs across its middle third.
      if (over.length)
        for (const t of targets) {
          const tall = answersTall(t, over, discs);
          if (tall < FLOOR - 0.05) bad.push(`${what}: ${t.name} answers ${Math.round(tall * 10) / 10} px tall where a thumb aims, the rune slots over the rest`);
        }
      for (const t of targets) {
        const [x0, y0, x1, y1] = t.box;
        if (x0 < -0.5 || y0 < -0.5 || x1 > w + 0.5 || y1 > h + 0.5) bad.push(`${what}: ${t.name} off the screen (${t.box.join(", ")} of ${w} x ${h})`);
        else if (x0 < safe.left - 0.5 || x1 > w - safe.right + 0.5 || y0 < safe.top - 0.5 || y1 > h - safe.bottom + 0.5) bad.push(`${what}: ${t.name} in a safe strip (${t.box.join(", ")})`);
        if (x1 - x0 < FLOOR - 0.05 || y1 - y0 < FLOOR - 0.05) bad.push(`${what}: ${t.name} under ${FLOOR} px (${Math.round(x1 - x0)} x ${Math.round(y1 - y0)})`);
      }
      for (let i = 0; i < targets.length; i++)
        for (let j = i + 1; j < targets.length; j++) {
          const [a, b] = [targets[i].box, targets[j].box];
          const gap = Math.hypot(Math.max(a[0] - b[2], b[0] - a[2], 0), Math.max(a[1] - b[3], b[1] - a[3], 0));
          if (gap < GAP - 0.05) bad.push(`${what}: ${targets[i].name} and ${targets[j].name} ${Math.round(gap * 10) / 10} px apart`);
        }
    };
    const pad = (w: number, h: number, safe: Insets, playing: boolean): Target[] => {
      const p = padLayout(w, h, safe);
      const shown: [string, Rect][] = playing ? [["move", p.move], ["way in or shield", p.enter], ["dash", p.dash], ["jump", p.jump]] : [["move", p.move], ["way in", p.enter], ["jump", p.jump]];
      return shown.map(([name, r]) => ({ name, box: [r.x, r.y, r.x + r.w, r.y + r.h] }));
    };
    for (const [w, h] of [[360, 640], [390, 844], [667, 375]] as const)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        const at = `${w}x${h}${label}`;
        for (const st of LEVEL_BARS) {
          const b = barLayout(w, h, safe, st);
          check(`${at}, a level (${st.sixteen ? "sixteen" : "ten"} slots${st.coins ? ", skilling" : ""})`, w, h, safe, [...b.targets, ...pad(w, h, safe, true)], b.over, b.discs);
          // Order 97: on its side over a level's card the bar as in play, the sound at its end (the pad is under the card: not shown).
          if (w > h) {
            const c = barLayout(w, h, safe, { ...st, card: true });
            check(`${at}, a level's card (${st.sixteen ? "sixteen" : "ten"} slots${st.coins ? ", skilling" : ""})`, w, h, safe, c.targets, c.over, c.discs);
          }
        }
        for (const sixteen of [false, true])
          for (const gold of [false, true]) {
            const b = barLayout(w, h, safe, { playing: false, sixteen, gold });
            check(`${at}, the map under the opening card${sixteen ? ", line 2 open" : ""}${gold ? ", gold" : ""}`, w, h, safe, [...b.targets, ...pad(w, h, safe, false)], b.over, b.discs);
            // Order 85: the map as it is walked, its bar folded as in a level.
            const f = barLayout(w, h, safe, { playing: false, sixteen, gold, folded: true });
            check(`${at}, the map${sixteen ? ", line 2 open" : ""}${gold ? ", gold" : ""}`, w, h, safe, [...f.targets, ...pad(w, h, safe, false)], f.over, f.discs);
          }
        MAZE_LEVELS.forEach((l, i) => {
          check(`${at}, the mound in this page at its level ${i + 1}`, w, h, safe, barLayout(w, h, safe, { playing: false, sixteen: false, maze: { name: l.name, level: i + 1 } }).targets);
          const own = mazeBarLayout(w, h, safe, { name: l.name, level: i + 1 });
          for (const r of own.wraps) if (h > w) bad.push(`${at}, the maze's own page at its level ${i + 1}: a row wider than its room (${r})`);
          check(`${at}, the maze's own page at its level ${i + 1}`, w, h, safe, own.targets);
        });
      }
    expect(bad).toEqual([]);
  });
});

describe("every card's buttons (order 65)", () => {
  test("at 360 and 390 upright and 667 and 844 on its side, with a notch and without, both languages: a card under the bar, its foot off the home bar, its buttons whole on the screen and in it, out of the safe strips, 44 px or more each way and 8 apart", () => {
    const bad: string[] = [];
    if (PLANT === "card" && carded(STYLES) === STYLES) bad.push("PLANT=card found nothing to plant in the stylesheets");
    const FLOOR = 44;
    // Every card a player meets with its buttons: a level's end and the endings (one, to the map), Game over and a failed load (again,
    // and to the map), the pause and a broken step (order 78), the opening card (on to the line).
    const cards = LANGS.flatMap((l) => {
      const t = strings(l);
      return [
        { name: `${l} a level's end`, kind: "finish" as const, buttons: [t.toMap] },
        { name: `${l} Game over`, kind: "finish" as const, buttons: [t.overAgain, t.toMap] },
        // Order 106: and where it would start the level again, help offered between them (`OVER_WORDS`, feel's file).
        { name: `${l} Game over, help offered`, kind: "finish" as const, buttons: [t.overAgain, OVER_WORDS[l].offer, t.toMap] },
        // Order 78: the pause and a game that broke (restart the level, and to the map). Since order 85 the pause's card has four
        // (resume, start again, to the map, the sound by its longer name), upright in a column.
        // Order 90: and "How it ran" after them; pressed, the card shows the record with Copy and Back, its buttons in the pause's hand.
        // Order 98: and which thumb walks (a touch screen's alone, this model's), after the sound, by its longer name.
        { name: `${l} the pause`, kind: "paused" as const, buttons: [t.resume, t.startAgain, t.toMap, soundWords(l).off.length >= soundWords(l).on.length ? soundWords(l).off : soundWords(l).on, [...PAD_WORDS[l].walk].sort((a, b) => b.length - a.length)[0], RAN[l].open] },
        { name: `${l} how it ran`, kind: "paused" as const, buttons: [[RAN[l].copy, RAN[l].copied, RAN[l].select].sort((a, b) => b.length - a.length)[0], RAN[l].back] },
        { name: `${l} a broken step`, kind: "finish" as const, buttons: [t.brokenAgain, t.toMap] },
        { name: `${l} the opening card`, kind: "story" as const, buttons: [STORY[l].onward] }
      ];
    });
    for (const [w, h] of [[360, 640], [390, 844], [667, 375], [844, 390]] as const)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        // Over a card the bar is the map's (the links whole), at its tallest: line 2 open or not, gold or not. On its side since order 97
        // a level's card has the play's one row over it, lower than the map's: the map's is the harder case, and is kept.
        const mapBar = Math.max(...[false, true].flatMap((sixteen) => [false, true].map((gold) => barLayout(w, h, safe, { playing: false, sixteen, gold }).height)));
        // The pause's cards have the play's bar over them, as he paused it (order 85: the bar stays as in play while paused, upright and on
        // its side), at its tallest. Until order 98 they were held under the map's, taller; the pause's sixth button found it.
        const playBar = Math.max(...[false, true].flatMap((sixteen) => [false, true].flatMap((gold) => [false, true].map((coins) => barLayout(w, h, safe, { playing: true, sixteen, gold, coins }).height))));
        for (const c of cards) {
          const bar = c.kind === "paused" ? playBar : mapBar;
          const k = cardLayout(w, h, safe, bar, c);
          const what = `${w}x${h}${label}, ${c.name}`;
          if (k.top < bar - 0.05) bad.push(`${what}: the card's top at ${Math.round(k.top)} under the bar (${bar})`);
          if (k.foot > h - safe.bottom + 0.05) bad.push(`${what}: the card's foot at ${Math.round(k.foot)} in the home bar's strip`);
          for (const s2 of k.wider) bad.push(`${what}: a button wider than the card: ${s2}`);
          for (const b of k.buttons) {
            const [x0, y0, x1, y1] = b.box;
            if (x0 < safe.left - 0.5 || x1 > w - safe.right + 0.5) bad.push(`${what}: ${b.name} off the screen or in a safe strip (${b.box.join(", ")})`);
            if (y0 < k.top + k.pad[0] - 0.05) bad.push(`${what}: ${b.name} not whole in the card as it shows (its top ${Math.round(y0)}, the card's ${Math.round(k.top)})`);
            if (x1 - x0 < FLOOR - 0.05 || y1 - y0 < FLOOR - 0.05) bad.push(`${what}: ${b.name} under ${FLOOR} px`);
          }
          for (let i = 0; i < k.buttons.length; i++)
            for (let j = i + 1; j < k.buttons.length; j++) {
              const [a, b] = [k.buttons[i].box, k.buttons[j].box];
              const gap = Math.hypot(Math.max(a[0] - b[2], b[0] - a[2], 0), Math.max(a[1] - b[3], b[1] - a[3], 0));
              if (gap < 8 - 0.05) bad.push(`${what}: ${k.buttons[i].name} and ${k.buttons[j].name} ${Math.round(gap * 10) / 10} px apart`);
            }
        }
      }
    expect(bad).toEqual([]);
  });
});
/** Every level's walk, in workers four side by side, started once for every test that asks (order 65). */
let WALKS: Map<string, Promise<Walked>> | null = null;
function walked(id: string): Promise<Walked> {
  if (!WALKS) {
    const levels = [...BUILT.map((s) => s.id), ENCORE_STOP.id];
    // Each level with the classic body (every check), then with the snappy body on its own route (the camera's, order 75).
    const ids = [...levels, ...levels.map((id) => `${id}:snappy`)];
    WALKS = new Map();
    const waiting = new Map<string, { done: (w: Walked) => void; fail: (e: unknown) => void }>();
    for (const i of ids) WALKS.set(i, new Promise<Walked>((done, fail) => waiting.set(i, { done, fail })));
    // The costliest first (Akerselva, Gamlebyen), so the four end near one another; the snappy body's walks, the camera's alone, after.
    const queue = [...levels].sort((a, b) => (["akerselva", "gamlebyen", "nabolaget"].indexOf(b) - ["akerselva", "gamlebyen", "nabolaget"].indexOf(a))).concat(levels.map((id) => `${id}:snappy`));
    const n = Math.min(4, navigator.hardwareConcurrency || 4);
    for (let k = 0; k < n; k++) {
      const w = new Worker(new URL("./frame.worker.ts", import.meta.url).href);
      const next = () => {
        const i = queue.shift();
        if (!i) return void w.terminate();
        w.postMessage({ id: i });
      };
      w.onmessage = (e: MessageEvent<Walked | { id: string; error: string }>) => {
        const got = e.data;
        if ("error" in got) waiting.get(got.id)?.fail(new Error(got.error));
        else waiting.get(got.id)?.done(got);
        next();
      };
      w.onerror = (e) => {
        for (const v of waiting.values()) v.fail(e);
      };
      next();
    }
  }
  return WALKS.get(id)!;
}

describe("the pad does not hide the game", () => {
  // The encore too since order 65 (every rune held: the pole and the shield), its fight to its end, for its talk panel.
  for (const st of [...BUILT, ENCORE_STOP])
    test(st.id, async () => {
      const w = await walked(st.id);
      expect(w.ended).toBe(true);
      expect(w.bad).toEqual([]);
      expect(w.words).toEqual([]);
      expect(w.trees).toEqual([]);
      expect(w.talk).toEqual([]);
      expect(w.lifts).toEqual([]);
      // Order 81: the near band never over him or what he must read, nor over the room it keeps, at any of these screens; and each
      // layer's share of the vertical opens no hole at the camera's highest, its lowest, and where it stands furthest from its rest.
      expect(w.band).toEqual([]);
      // Order 86: no mote of the air in front of the lane over him, the stretch he reads, or anything he must read.
      expect(w.air).toEqual([]);
      if (process.env.DEPTH) console.log(w.depth.join("\n"));
      expect(w.gaps).toEqual([]);
    }, 120_000);
});

// The snappy body, the viking page's own since order 71, on its own route where a level has one (order 75; order 74 measured it by hand
// at these 46 screens): he and the ground ahead never under a button, the lift for the pad under half the screen, no jolt over 24 CSS
// px and no move up or down over 24 in a frame. `MOST=Infinity` takes the camera's limit out (`MOST` in `game/frame.ts`): Holmenkollen
// fails, upright (30 px).
describe("the pad does not hide the game, with the snappy body", () => {
  for (const st of [...BUILT, ENCORE_STOP])
    test(st.id, async () => {
      const w = await walked(`${st.id}:snappy`);
      expect(w.ended).toBe(true);
      expect(w.bad).toEqual([]);
      expect(w.lifts).toEqual([]);
    }, 120_000);
});

// ADR 0008's promise on an upright phone (order 84, ADR 0066): with the view narrower than before (216 art px or more, `view.ts`), on
// the three phones the pictures stand for (`PROMISE_PHONES`: 390 x 844 at 3, 360 x 800 at 3, 412 x 915 at 2.625), along every level's
// route with the page's body and the page's camera (its lead, a boss's arena framed, what can reach him kept in view: `alive/lead.ts`):
// anything that comes within a tile of him was in view a second (60 steps) or more before (or from his first step), and a thrower that
// throws at him is wholly in view as it throws and was told of through its wind-up: in view, or its arrow at the screen's edge
// (`arrowFor`). `PLANT=blind` keeps nothing in view but by the lead (`threats` not asked): the test must fail.
/**
 * What the walk finds short of a second and is known (order 84), with the least it may be: Akershus's brazier after the cannon, which
 * shoots him at it at 3.5 px a step, faster than his run; on the two narrowest views (217 and 218 across) it is first in view 58 steps
 * before he is within a tile of it (39 at 271 across before order 84; 59 on the iPhone's 235). No view under 236 across can show it
 * sooner with him in his room. Since order 89 (ADR 0071) the snappy body flies the cannon's arc on its own clock, the same arc in four
 * fifths of the time (4.4 px a step across): 50 steps on the 360 and 412 phones, 52 on the 390. The classic body's walk is as it was.
 */
const SHORT: Record<string, { what: string; least: number }> = { akershus: { what: "brazier (spiky, column 58)", least: 50 } };

describe("what can reach him is seen a second first, upright on three phones (ADR 0008)", () => {
  for (const st of [...BUILT, ENCORE_STOP])
    test(st.id, async () => {
      const w = await walked(`${st.id}:snappy`);
      if (process.env.MARGINS) console.log(`${st.id}:\n  ${w.margins.join("\n  ")}`);
      const known = SHORT[st.id];
      const short = known ? w.fair.filter((f) => f.includes(known.what)) : [];
      expect(w.fair.filter((f) => !short.includes(f))).toEqual([]);
      for (const f of short) expect(Number(/ (\d+) steps after/.exec(f)?.[1] ?? -1)).toBeGreaterThanOrEqual(known.least);
    }, 120_000);
});

