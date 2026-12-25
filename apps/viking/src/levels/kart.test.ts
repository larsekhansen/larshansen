import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { viewFor } from "@larshansen/pixelkit/stage";
import { frame } from "../game/frame";
import { formatTime, newPlay } from "../game/play";
import { fresh, type Progress } from "../game/progress";
import { barModel, lengthOf, parseRules } from "../render/barmodel";
import { padLayout, type Insets, type Rect } from "../render/pad";
import { SETUP_WORDS } from "../alive/setup";
import { pageCellOf } from "../render/lettering";
import { width } from "../render/letters";
import { widest } from "../render/widest";
import { ENCORE_STOP, LINE, LINE_1, LINE_2, ORDER } from "./index";
import { ENCORE_COL, LINE_Y, kartDef, stationX } from "./kart";
import { KART_WORDS, kartArt, stationBoards } from "./kartArt";
import { leastAt } from "../alive/closer";

/** The page's own words in the game's own letters (orders 91 and 102), or with `TYPE=system` in the system font (`?type=system`). */
const LETTERS = (process.env.TYPE ?? "letters") !== "system";

// Order 41: on the line map the boards under the stations ran into each other where stations stand three tiles apart (Stortinget,
// Ekeberg, Gamle Oslo; Akershus and Rådhuset four), with best times on them and on a phone without (the look-first table,
// `apps/viking/tools/review/o41/before.md`). A board now hangs in a lower row (of three) where it would meet the one before it, and a line's
// added-up time hangs under every board it would meet (`stationBoards` in `kartArt.ts`, the map's look). Held here at a phone's width upright and on its side and on a
// laptop, in either language (the station names are Norwegian in both; the times are numbers), with and without best times: no two
// boards come within two pixels of each other. The words' widths are a generous stand-in for the browser's (no canvas here): 0.62
// of the font's size a character, the board's width as `boardWidth` makes it from that.

/** Screen pixels per art pixel and the boards' font, as the kit's text sets them (`unit`, `fontPx`), at each size. */
const SIZES = [
  { name: "360 x 640 upright", unit: 4 / 3 },
  { name: "390 x 844 upright", unit: 4 / 3 },
  { name: "844 x 390 on its side", unit: 2 },
  { name: "1280 x 800", unit: 4 }
];
const fontPx = (unit: number) => Math.max(11, Math.round(4.3 * unit));
const boardWidth = (text: string, unit: number) => Math.ceil(((text.length * 0.62 * fontPx(unit)) / unit + 8) / 2) * 2;

/** The station boards as `layoutBoards` (main.ts) lists them, in order along the line, the encore's last, each at its old height. */
function stations(unit: number, times: boolean) {
  const stops = [...LINE.map((l, i) => ({ name: l.short ?? l.name, x: stationX(i) })), { name: ENCORE_STOP.name, x: ENCORE_COL * TILE + TILE / 2 }];
  return stops.map((s) => {
    const text = times ? `${s.name} 12:34.5` : s.name;
    return { text, cx: s.x, y: 186, w: boardWidth(text, unit) };
  });
}
/** With every time, the two lines' added-up times under their last stations (Gamle Oslo, Gamlebyen), at their old height. */
function lines(unit: number) {
  return ["nabolaget", "gamlebyen"].map((id) => {
    const text = "Linje 1 1:23:45.6";
    return { text, cx: stationX(LINE.findIndex((l) => l.id === id)), y: 202, w: boardWidth(text, unit) };
  });
}

const meet = (a: { cx: number; w: number; y: number }, b: { cx: number; w: number; y: number }) => Math.abs(a.cx - b.cx) < (a.w + b.w) / 2 + 2 && Math.abs(a.y - b.y) < 11 + 2;

describe("the line map's boards never run into each other (order 41)", () => {
  for (const size of SIZES)
    for (const times of [false, true])
      test(`${size.name}, ${times ? "every station with a best time" : "no best times"}`, () => {
        const boards = stationBoards(stations(size.unit, times), times ? lines(size.unit) : []);
        const met: string[] = [];
        for (let i = 0; i < boards.length; i++) for (let j = i + 1; j < boards.length; j++) if (meet(boards[i], boards[j])) met.push(`${boards[i].text} / ${boards[j].text}`);
        expect(met).toEqual([]);
      });

  test("a board hangs lower only where it would meet the one before it: at a laptop's size with no times, every board in its old place", () => {
    const boards = stationBoards(stations(4, false), []);
    expect(boards.filter((b) => b.y !== 186).map((b) => b.text)).toEqual([]);
  });
});

// Order 42: on a phone on its side, a board order 41's rows lowered came close to the pad's controls (Ekeberg's, line 1 nearly done).
// On a touch screen the map's camera keeps the boards, as far down as the lowest hangs, clear of the pad's bottom row (the move pad,
// the jump; the dash is not on the map) across the whole view (`below` in `game/frame.ts`), as it keeps him and the ground ahead
// clear of every button; and where the camera stops at the line's two ends no board stands under a notch. Held here as the page
// frames the map (`frame` with the pad's room), walking him along the whole line and back, at the order's four phone sizes, at a
// phone's pixel ratio, without a notch and with one (upright the notch at the top and the home bar; on its side on both sides, or
// on one), with the stations' best times and the lines' added-up times on the boards or none. The raised slot (the way in, over
// the jump on its side) stands over the deck itself by design (ADR 0043): the boards pass under it at the screen's edge as the
// stations do, and that is not held. The boards' widths are the same stand-in as above. The lift stops where the stations' doors would
// go under the bar: there the stations come first and the lowest boards may reach the jump or the move pad (printed, not held). Until
// order 61 that was the short phone on its side (667 x 375), whose bar was two rows of links and, with line 2 open, a third (159 of
// 375 px); its links have a row of their own now and the run a row under it (69 px).

const PHONES: [number, number][] = [
  [390, 844],
  [844, 390],
  [360, 640],
  [667, 375]
];
const NO_NOTCH: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
const notches = (w: number, h: number): [string, Insets][] =>
  h > w
    ? [["no notch", NO_NOTCH], ["notch", { top: 47, right: 0, bottom: 34, left: 0 }]]
    : [["no notch", NO_NOTCH], ["notch both sides", { top: 0, right: 47, bottom: 21, left: 47 }], ["notch left", { top: 0, right: 0, bottom: 21, left: 47 }], ["notch right", { top: 0, right: 47, bottom: 21, left: 0 }]];
/**
 * The header over the map on a phone, the site's links whole (CSS pixels), as the stylesheets lay it out (`render/barmodel.ts`, order
 * 61; order 42 measured it in pictures): upright under 390 px the name with the lives and the sound, the runes, the links two by two
 * (183 since order 62, the runes 8 px lower, clear of the sound's target; 175 before); from 390 px the name, the links in a row, the
 * runes, the lives and the sound (140, 134 with line 2's runes); on its side at 844 one row (39); at 667 the run a row and the links a
 * row (69; since order 62 the run's on top). Under the notch.
 */
const barLayout = barModel(readFileSync(new URL("../styles.css", import.meta.url), "utf8"), readFileSync(new URL("../../../../packages/pixelkit/src/chrome.css", import.meta.url), "utf8"));
/** The map's bar as a player meets it walking the line: folded as in a level since order 85 (the links whole only under the opening card). */
const mapBar = (w: number, h: number, safe: Insets, lineTwo: boolean) => barLayout(w, h, safe, { playing: false, sixteen: lineTwo, folded: true }).height;
/**
 * The map's bar as the browser measured it (orders 61 and 62, `tools/words.ts --what=bars`; a visit's three lives), without a notch and
 * with one both sides: upright under 390 px 183 (175 before order 62); from 390 px 140.3, 134.3 with line 2's runes; on its side 69
 * where the run has no room beside the links (667 x 375 always; 844 x 390 with a notch and gold found), else one row, 39.
 */
const HELD_MAP_BAR = (w: number, h: number, safe: Insets, lineTwo: boolean, gold: boolean) =>
  safe.top + (h > w ? (w < 390 ? 183 : lineTwo ? 134.3 : 140.3) : w < 760 || (gold && safe.left > 0 && safe.right > 0) ? 69 : 39);

/**
 * The map's bar folded (order 85, G78: it took 183 px of 640 at 360 x 640, 28 %): as tall as in a level, upright 85 (79 with line 2's
 * runes), on its side 39, under the notch. Measured in the browser (`tools/words.ts --what=bars`, `apps/viking/tools/review/o85/after.md`).
 */
const HELD_FOLDED = (w: number, h: number, safe: Insets, lineTwo: boolean) => safe.top + (h > w ? (lineTwo ? 79 : 85) : 39);

describe("the line map's bar (order 61), folded as in a level since order 85", () => {
  test("at the four phone sizes, line 2 open or not, gold found or not: folded, as tall as in a level, its rows in their room at two-digit lives", () => {
    const bad: string[] = [];
    for (const [w, h] of PHONES)
      for (const [notch, safe] of notches(w, h))
        for (const lineTwo of [false, true])
          for (const gold of [false, true]) {
            const what = `${w} x ${h}, ${notch}${lineTwo ? ", line 2 open" : ""}${gold ? ", gold" : ""}`;
            const b = barLayout(w, h, safe, { playing: false, sixteen: lineTwo, gold, folded: true });
            for (const r of b.wraps) bad.push(`${what}: a row wider than its room (${r})`);
            if (Math.abs(b.height - HELD_FOLDED(w, h, safe, lineTwo)) > 0.05) bad.push(`${what}: the bar ${b.height} px, held at ${HELD_FOLDED(w, h, safe, lineTwo)}`);
            // A fifth of the screen at most (order 85: 28 % before at 360 x 640).
            if (b.height - safe.top > 0.2 * h) bad.push(`${what}: the bar ${Math.round(((b.height - safe.top) / h) * 100)} % of the screen`);
          }
    expect(bad).toEqual([]);
  });

  test("under the opening card, the links whole, at the four phone sizes, line 2 open or not, gold found or not: as tall as the browser measured it, and no row wider than its room at two-digit lives", () => {
    const bad: string[] = [];
    for (const [w, h] of PHONES)
      for (const [notch, safe] of notches(w, h))
        for (const lineTwo of [false, true])
          for (const gold of [false, true]) {
            const what = `${w} x ${h}, ${notch}${lineTwo ? ", line 2 open" : ""}${gold ? ", gold" : ""}`;
            for (const r of barLayout(w, h, safe, { playing: false, sixteen: lineTwo, gold }).wraps) bad.push(`${what}: a row wider than its room (${r})`);
            // The census measured no notch and a notch both sides (or upright).
            if (safe.left !== safe.right) continue;
            const b = barLayout(w, h, safe, { playing: false, sixteen: lineTwo, gold, lives: 3 });
            if (Math.abs(b.height - HELD_MAP_BAR(w, h, safe, lineTwo, gold)) > 0.05) bad.push(`${what}: the bar ${b.height} px, held at ${HELD_MAP_BAR(w, h, safe, lineTwo, gold)}`);
          }
    expect(bad).toEqual([]);
  });
});
/** The most the map's picture may be lifted for its boards, CSS pixels. */
const LIFTED = 48;
const overlaps = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

/** Every board on the map as the page lays it (`layoutBoards`): over each door that is not a station, and under the stations in their rows. */
function mapBoards(progress: Progress, unit: number, safe: Insets) {
  const def = kartDef(progress, kartArt);
  const play = newPlay(def, {});
  const doors = def.doors.flatMap((d) => play.map.find(d.tile).map((t) => ({ id: d.id, sign: d.sign, x: t.c * TILE, w: TILE, h: 2 * TILE, bottom: (t.r + 1) * TILE })));
  const out: { text: string; cx: number; y: number; w: number }[] = [];
  const stations: typeof out = [];
  for (const d of doors) {
    if (ORDER.includes(d.id) || d.id === ENCORE_STOP.id) {
      const text = progress.best[d.id] !== undefined ? `${d.sign} ${formatTime(progress.best[d.id])}` : d.sign;
      stations.push({ text, cx: d.x + d.w / 2, y: d.bottom + 10, w: boardWidth(text, unit) });
    } else out.push({ text: d.sign, cx: d.x + d.w / 2, y: d.bottom - d.h - 13, w: boardWidth(d.sign, unit) });
  }
  const lines: typeof out = [];
  [LINE_1, LINE_2].forEach((ids, n) => {
    const end = doors.find((d) => d.id === ids[ids.length - 1]);
    if (!end || ids.some((id) => progress.best[id] === undefined)) return;
    const text = `Linje ${n + 1} ${formatTime(ids.reduce((a, id) => a + progress.best[id], 0))}`;
    lines.push({ text, cx: end.x + end.w / 2, y: end.bottom + 26, w: boardWidth(text, unit) });
  });
  out.push(...stationBoards(stations, lines, out, Math.ceil(safe.left / unit)));
  return { def, play, boards: out };
}

describe("the line map's boards keep clear of the pad's bottom row and of a notch (order 42)", () => {
  const timed = (ids: string[]): Progress => ({ ...fresh(), cleared: ids, best: Object.fromEntries(ids.map((id) => [id, 754_567])) });
  const PROGRESS: [string, Progress][] = [
    ["nothing cleared", fresh()],
    ["line 1 nearly done, with times", timed(ORDER.slice(0, 9))],
    ["every station, with times", timed([...ORDER, ENCORE_STOP.id].filter((id) => id !== ENCORE_STOP.id).concat([ENCORE_STOP.id]))]
  ];
  for (const [w, h] of PHONES)
    test(`${w} x ${h}`, () => {
      const dpr = 3;
      const v = viewFor(w, h, dpr, leastAt({}, w, h, dpr));
      const unit = v.k / dpr;
      const bad: string[] = [];
      const lifts: string[] = [];
      const notes: string[] = [];
      for (const [label, progress] of PROGRESS) {
        const all = { ...progress, cleared: progress.cleared.filter((id) => ORDER.includes(id)) };
        for (const [notch, safe] of notches(w, h)) {
          const { play, boards } = mapBoards(all, unit, safe);
          const below = Math.max(...boards.map((b) => b.y)) + 11;
          const slots = padLayout(w, h, safe);
          // On the map: the move pad, the way in, the jump (the dash and the shield are not shown there).
          const buttons = [slots.move, slots.enter, slots.jump];
          const row = [slots.move, slots.jump];
          const lineTwo = all.cleared.includes("nabolaget");
          const bar = (mapBar(w, h, safe, lineTwo) * dpr) / v.k;
          let cam: { x: number; y: number } | null = null;
          let plain: { x: number; y: number } | null = null;
          const squeezed = new Set<string>();
          let lift = 0;
          const met = new Set<string>();
          const walk = (x: number, facing: 1 | -1) => {
            // On the deck, or down in Jernhaugen's dip; not on top of line 2's gate, where he cannot stand.
            const bottom = play.map.surfaceBelow(x + PLAYER.w / 2, LINE_Y - TILE);
            if (bottom === null || bottom < LINE_Y) return;
            const him = { x, y: bottom - PLAYER.h };
            const focus = { x: x + PLAYER.w / 2, y: him.y + PLAYER.h / 2, facing };
            const floor = play.map.height;
            const bounds = { width: play.map.width, bottom: v.h > v.w ? Math.max(floor, Math.round(focus.y + v.h / 3)) : floor, top: bar };
            cam = frame(cam ?? { x: 0, y: 0 }, focus, bounds, v, 1000 / 60, cam === null, { buttons, unit, him, facing, vy: 0, below });
            // What the boards cost: how much higher the picture stands than the camera would put it for him alone.
            plain = frame(plain ?? { x: 0, y: 0 }, focus, bounds, v, 1000 / 60, plain === null, { buttons, unit, him, facing, vy: 0 });
            lift = Math.max(lift, (cam.y - plain.y) * unit);
            // The boards' lift never takes the stations' doors (two tiles over his feet) under the bar: the camera is no higher than it would be
            // for him alone, or than where the doors meet the bar (two pixels for the two cameras easing from different places).
            if (cam.y > Math.max(plain.y, bottom - 2 * TILE - bar) + 2) met.add(`the stations' doors lifted under the bar (by ${Math.round((cam.y - Math.max(plain.y, bottom - 2 * TILE - bar)) * unit)} px)`);
            // Where the camera has stopped at an end of the line, a board on that side of the screen goes no further: it is held there.
            const atLeft = cam.x <= 0.5;
            const atRight = cam.x >= play.map.width - v.w - 0.5;
            for (const b of boards) {
              const r = { x: (b.cx - b.w / 2 - cam.x) * unit, y: (b.y - cam.y) * unit, w: b.w * unit, h: 11 * unit };
              if (r.x + r.w <= 0 || r.x >= w) continue;
              // Where the bar leaves no room (a short phone on its side with line 2's runes in the bar), the lift stops at the stations' doors.
              const capped = cam.y >= bottom - 2 * TILE - bar - 0.5;
              for (const c of row) if (overlaps(r, c)) (capped ? squeezed : met).add(`${b.text} under the ${c === slots.move ? "move pad" : "jump"}`);
              if ((atLeft && r.x < safe.left) || (atRight && r.x + r.w > w - safe.right)) met.add(`${b.text} under the notch at the line's ${atLeft ? "start" : "end"} (${Math.round(r.x)} to ${Math.round(r.x + r.w)})`);
            }
          };
          for (let x = TILE; x < play.map.width - 2 * TILE; x += 2) walk(x, 1);
          for (let x = play.map.width - 2 * TILE; x > TILE; x -= 2) walk(x, -1);
          for (const m of met) bad.push(`${label}, ${notch}: ${m}`);
          lifts.push(`${label}, ${notch}: ${Math.round(lift)}`);
          if (squeezed.size) notes.push(`${label}, ${notch}: ${[...squeezed].join(", ")}`);
          // The lift stays small, the same all along the deck: 0 upright, on its side up to 45 px with every station's time on the boards and a
          // notch (the lines' added-up times hang lowest).
          if (lift > LIFTED) bad.push(`${label}, ${notch}: the picture lifted ${Math.round(lift)} px for the boards`);
        }
      }
      console.log(`${w} x ${h}, the most the picture is lifted for the boards (CSS px): ${lifts.join("; ")}`);
      if (notes.length) console.log(`${w} x ${h}, where the bar leaves no room and the stations come first, boards reach the pad's bottom row: ${notes.join("; ")}`);
      // That happened only on the short phone on its side with line 2 open (the bar 159 of 375 px, until order 61): nowhere else.
      if (notes.length && !(w === 667 && h === 375)) bad.push(...notes);
      expect(bad).toEqual([]);
    });
});

// Order 98 (#343): on a phone on its side the map's two controls, which body he plays (`#feel`) and which thumb walks (`#walk`, a touch
// screen's alone), stand at the top right, in the sky over the line (`styles.css`: `body.touch .feel` and `body.touch .walk` on its
// side). Nothing held them clear of the boards, and under the body's control the walk's met the stations' boards as the camera lifts the
// picture over the pad (at 844 x 390 with a notch, all along the line): since order 98 it stands beside it, in its row. Held here as the
// page lays them out: their right edges, top, gap and height read from the stylesheet (the folded map bar's foot put in for `--bar`, the
// body's control's width for `--feel-w`), each as wide as its words in each language in the widest font the game is seen in
// (`widest.ts`) with its padding and edge; the boards as the page lays them (`mapBoards`), framed by the camera as the test above walks him
// along the whole line and back, at the two phones on their side, with a notch and without, with the stations' times or none. Since
// order 112 the thumb's control is in the settings card, and the card's control stands where it stood (`#setup`, `.setup`). Down in
// Jernhaugen's dip on the short phone (667 x 375) the camera goes down under him and the stations beside the mound rise to the corner:
// where his feet are below the deck, and while the camera comes back up after it, that is printed, not held (as the pad's bottom row is
// above, where the stations come first).
describe("on its side the map's Feel and Settings controls keep clear of the boards (orders 98 and 112), and Help's (order 106)", () => {
  const rules = parseRules(readFileSync(new URL("../styles.css", import.meta.url), "utf8"));
  const decl = (media: string | null, selector: string, prop: string) => {
    let v: string | undefined;
    for (const r of rules) if (r.media === media && r.selectors.includes(selector) && r.decls[prop] !== undefined) v = r.decls[prop];
    if (v === undefined) throw new Error(`the test reads ${selector} { ${prop} }${media ? ` in @media ${media}` : ""}, which the stylesheet no longer has`);
    return v;
  };
  const SIDE = "(orientation: landscape)";
  const font = Number(/(\d+)px/.exec(decl(null, ".feel", "font"))![1]);
  const [padX, edge, least, tall] = [lengthOf(decl(null, ".feel", "padding").split(" ")[1]), lengthOf(decl(null, ".feel", "border").split(" ")[0]), lengthOf(decl(null, ".feel", "min-width")), lengthOf(decl(null, ".feel", "min-height"))];
  // Each in the game's own letters since order 102 (at a ratio of 3, as below), or with `TYPE=system` in the system font as before.
  const wordsW = (t: string) => (LETTERS ? (width(t) * pageCellOf("button", 3)) / 3 : widest(t, font));
  const wide = (words: readonly string[]) => Math.max(least, ...words.map((t) => wordsW(t) + 2 * padX + 2 * edge));
  const timed = (ids: string[]): Progress => ({ ...fresh(), cleared: ids, best: Object.fromEntries(ids.map((id) => [id, 754_567])) });
  const PROGRESS: [string, Progress][] = [
    ["nothing cleared", fresh()],
    ["line 1 nearly done, with times", timed(ORDER.slice(0, 9))],
    ["every station, with times", timed([...ORDER, ENCORE_STOP.id])]
  ];
  for (const [w, h] of PHONES.filter(([w, h]) => w > h))
    test(`${w} x ${h}`, () => {
      const dpr = 3;
      const v = viewFor(w, h, dpr, leastAt({}, w, h, dpr));
      const unit = v.k / dpr;
      const bad = new Set<string>();
      const dip = new Set<string>();
      let clear = Infinity;
      for (const [label, progress] of PROGRESS) {
        const all = { ...progress, cleared: progress.cleared.filter((id) => ORDER.includes(id)) };
        const lineTwo = all.cleared.includes("nabolaget");
        for (const [notch, safe] of notches(w, h)) {
          const { play, boards } = mapBoards(all, unit, safe);
          const lowest = Math.max(...boards.map((b) => b.y)) + 11;
          const slots = padLayout(w, h, safe);
          const buttons = [slots.move, slots.enter, slots.jump];
          const foot = mapBar(w, h, safe, lineTwo);
          const top = lengthOf(decl(SIDE, "body.touch .feel", "top").replace(/var\(--bar,\s*0px\)/g, `${foot}px`), safe);
          // Each language's words: the body's control as wide as its longer, the settings' beside it (the walk's until order 112).
          const controls: [string, Rect][] = (["nb", "en"] as const).flatMap((l) => {
            const feelW = wide(KART_WORDS[l].feel);
            const walkW = wide([SETUP_WORDS[l].open]);
            const feelR = w - lengthOf(decl(SIDE, "body.touch .feel", "right"), safe);
            const walkR = w - lengthOf(decl(SIDE, "body.touch .setup", "right").replace(/var\(--feel-w,\s*0px\)/g, `${feelW}px`), safe);
            const below = lengthOf(decl(SIDE, "body.touch .setup", "margin-top"));
            // Help (order 106, ADR 0088): at the top left, in their row.
            const helpL = lengthOf(decl(SIDE, "body.touch .assist", "left"), safe);
            const helpTop = top + lengthOf(decl(SIDE, "body.touch .assist", "margin-top"));
            return [
              [`Feel (${l})`, { x: feelR - feelW, y: top, w: feelW, h: tall }],
              [`Settings (${l})`, { x: walkR - walkW, y: top + below, w: walkW, h: tall }],
              [`Help (${l})`, { x: helpL, y: helpTop, w: wide(KART_WORDS[l].help), h: tall }]
            ] as [string, Rect][];
          });
          const bar = (foot * dpr) / v.k;
          let cam: { x: number; y: number } | null = null;
          /** Since he was last below the deck, until the camera is back where it stands for him on the deck. */
          let fromDip = false;
          const walk = (x: number, facing: 1 | -1) => {
            const bottom = play.map.surfaceBelow(x + PLAYER.w / 2, LINE_Y - TILE);
            if (bottom === null || bottom < LINE_Y) return;
            const him = { x, y: bottom - PLAYER.h };
            const focus = { x: x + PLAYER.w / 2, y: him.y + PLAYER.h / 2, facing };
            const bounds = { width: play.map.width, bottom: play.map.height, top: bar };
            const room = { buttons, unit, him, facing, vy: 0, below: lowest };
            cam = frame(cam ?? { x: 0, y: 0 }, focus, bounds, v, 1000 / 60, cam === null, room);
            if (bottom > LINE_Y) fromDip = true;
            else if (fromDip && Math.abs(cam.y - frame(cam, focus, bounds, v, 1000 / 60, true, room).y) < 0.5) fromDip = false;
            for (const b of boards) {
              const r = { x: (b.cx - b.w / 2 - cam.x) * unit, y: (b.y - cam.y) * unit, w: b.w * unit, h: 11 * unit };
              if (r.x + r.w <= 0 || r.x >= w) continue;
              for (const [name, c] of controls) {
                if (overlaps(r, c)) (fromDip ? dip : bad).add(`${label}, ${notch}: "${b.text}" under ${name}`);
                // How far apart they come where they share a column: the board's top under the control's foot, or its foot over its top.
                else if (!fromDip && r.x < c.x + c.w && c.x < r.x + r.w) clear = Math.min(clear, Math.max(r.y - (c.y + c.h), c.y - (r.y + r.h)));
              }
            }
          };
          for (let x = TILE; x < play.map.width - 2 * TILE; x += 2) walk(x, 1);
          for (let x = play.map.width - 2 * TILE; x > TILE; x -= 2) walk(x, -1);
        }
      }
      console.log(`${w} x ${h}, on the deck the nearest a board comes to the two controls in a column they share: ${Math.round(clear)} px`);
      if (dip.size) console.log(`${w} x ${h}, down in Jernhaugen's dip and coming up out of it, boards reach the controls: ${[...dip].join("; ")}`);
      // That happens only on the short phone (667 x 375): nowhere else.
      if (dip.size && !(w === 667 && h === 375)) for (const d of dip) bad.add(d);
      expect([...bad]).toEqual([]);
    });
});
