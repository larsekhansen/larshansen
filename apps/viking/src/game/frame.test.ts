import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { PLAYER } from "@larshansen/pixelkit/config";
import { viewFor } from "@larshansen/pixelkit/stage";
import { footOf } from "@larshansen/pixelkit/tilemap";
import { autopilot, type Move } from "./bot";
import { aheadOf, frame } from "./frame";
import { leftToRight, newPlay, stepPlay, type Events, type Play } from "./play";
import { SHIELD_RULES, SHIELD_WORDS } from "./shield";
import { BUILT, ENCORE_STOP, ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { MARKS, type LevelDef } from "../levels/types";
import { padLayout, type Insets, type Rect } from "../render/pad";
import { barModel, cardModel, mazeBarModel, type BarState, type Target } from "../render/barmodel";
import { strings } from "./i18n";
import { STORY } from "./story";
import { LEVELS as MAZE_LEVELS } from "@larshansen/maze/levels";
import { PLATE_PAD, besideBoss, fitLines, placed, platesOf as stood, roomAcross, stack, type Box } from "../render/say";
import { widest } from "../render/widest";
import { bankTrees, type BankTree } from "../levels/akerselva";
import { PLAY_TALL, SAID } from "../levels/encore";
import { ENCORE_FACES } from "./story";
import { clearOfHim, panelPlaces, placePanel, roomOf, type Kept, type Screen } from "../render/talk";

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

const SCREENS: [number, number][] = [
  [360, 640],
  [390, 844],
  [430, 932],
  [844, 390],
  [932, 430],
  [667, 375]
];
const DPRS = [2, 2.625, 3];
const notched = (w: number, h: number): Insets => (h > w ? { top: 47, right: 0, bottom: 34, left: 0 } : { top: 0, right: 47, bottom: 21, left: 47 });
/** A notch on one side only, on its side (order 37: as many Android phones report it), left or right. */
const oneSide = (w: number, h: number, side: "left" | "right"): Insets | null => (h > w ? null : { top: 0, right: side === "right" ? 47 : 0, bottom: 21, left: side === "left" ? 47 : 0 });
const NONE: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
const PLANT = process.env.PLANT ?? "";
/** The stylesheets the bar is laid out by; `PLANT=wrap` widens line 2's rune slots upright (18 px to 24), a row too wide. */
const STYLES = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const CHROME = readFileSync(new URL("../../../../packages/pixelkit/src/chrome.css", import.meta.url), "utf8");
/** The maze's own page's stylesheet; `PLANT=push` pushes its sound 21 px right too (upright at the bar's top right, and on its side). */
const MAZE_STYLES = readFileSync(new URL("../../../iron-maze/src/styles.css", import.meta.url), "utf8");
const pushed = (css: string) => css.replace(/(body\.touch #mute \{\s*margin-left: auto;)/, "$1 margin-right: -21px;");
const mazePushed = (css: string) =>
  css.replace(/(\.mz-touch #mute \{\s*position: absolute;)/, "$1 margin-right: -21px;").replace(/max\(-8px, min\(0px, calc\(var\(--safe-right, env\(safe-area-inset-right\)\) - 16px\)\)\)/, "-29px");
/** `PLANT=over`: the map's bar on its side wrapped as order 61 had it (the run's row under the links, its rune slots over their reach). */
const overed = (css: string) => css.replace(/(body\.touch:not\(\.playing\):not\(\.in-maze\) \.bar \{\s*flex-wrap:) wrap-reverse;/, "$1 wrap;");
/** `PLANT=card`: a card at 22 % of the screen whatever the bar (before order 31 kept it under the bar). */
const carded = (css: string) => css.replace(/(body\.touch \.card \{\s*top:) max\(22%, calc\(var\(--bar, 0px\) \+ 10px\)\);/, "$1 22%;");
const barLayout = barModel(PLANT === "wrap" ? STYLES.replace(/(body\.touch \.run\.sixteen \.runes li \{\s*width:) 18px/, "$1 24px") : PLANT === "push" ? pushed(STYLES) : PLANT === "over" ? overed(STYLES) : STYLES, CHROME);
const cardLayout = cardModel(PLANT === "card" ? carded(STYLES) : STYLES, CHROME);
const mazeBarLayout = mazeBarModel(PLANT === "push" ? mazePushed(MAZE_STYLES) : MAZE_STYLES, CHROME);
/** What the bar holds during a level: line 1's ten slots or all sixteen, skilling in the level or none. */
const LEVEL_BARS: BarState[] = [false, true].flatMap((sixteen) => [true, false].map((coins) => ({ playing: true, sixteen, coins })));
/** The bar's height during a level on a phone (CSS pixels): the tallest a player meets it in, two rows upright, one thin row on its side. */
const barOf = (w: number, h: number, safe: Insets) => Math.max(...LEVEL_BARS.map((st) => barLayout(w, h, safe, st).height));
/** The bar's height as the browser measured it (order 61, `tools/words.ts --what=bars`): upright 85 with ten slots and 79 with sixteen, on its side 39; under the notch. */
const HELD_BAR = (w: number, h: number, safe: Insets, st: BarState) => safe.top + (h > w ? (st.sixteen ? 79 : 85) : 39);

interface Shot {
  name: string;
  /** The screen, CSS pixels, and its safe areas. */
  css: { w: number; h: number };
  safe: Insets;
  view: { w: number; h: number; k: number; dpr: number };
  unit: number;
  bar: number;
  slots: ReturnType<typeof padLayout>;
  cam: { x: number; y: number } | null;
  /** The furthest the camera had to rise for the buttons, in CSS pixels. */
  lift: number;
  /** The most it moved in a frame beyond what it moves without the buttons (a jolt), in CSS pixels; and where it was. */
  jolt: number;
  last: { a: number; p: number } | null;
}

/** Akerselva's bank trees this step as the near layer draws them (order 64), each with whether it is drawn; `PLANT=pop` the rule before. */
function banksOf(s: Shot): Map<number, BankTree & { drawn: boolean }> {
  const m = new Map<number, BankTree & { drawn: boolean }>();
  for (const t of bankTrees(s.cam!.x, s.view.w, false) as (BankTree & { drawn: boolean })[]) {
    t.drawn = PLANT !== "pop" || t.own >= t.under;
    if (PLANT === "pop") t.foot = t.own;
    m.set(t.i, t);
  }
  return m;
}

/** What is wrong with Akerselva's bank trees from one step to the next on one screen: one comes or goes on it, or stands on nothing. */
function bankFaults(s: Shot, was: Map<number, BankTree & { drawn: boolean }> | undefined, now: Map<number, BankTree & { drawn: boolean }>, at: string): string[] {
  const out: string[] = [];
  const on = (t: BankTree | undefined) => !!t && t.hi > 0 && t.lo < s.view.w;
  if (was)
    for (const [i, b] of now) {
      const a = was.get(i);
      if (on(a) && on(b) && a!.drawn !== b.drawn) out.push(`${s.name}, ${at}: tree ${i} ${b.drawn ? "comes" : "goes"} at x ${b.x}`);
    }
  for (const [i, b] of now) if (b.drawn && on(b) && b.foot < b.under) out.push(`${s.name}, ${at}: tree ${i} stands on nothing (its terrace ${b.foot}, the street's ${b.under})`);
  return out;
}

const meets = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function shots(): Shot[] {
  const out: Shot[] = [];
  for (const [w, h] of SCREENS)
    for (const dpr of w === 667 ? [2] : DPRS)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        const v = viewFor(w, h, dpr, 240);
        const unit = v.k / dpr;
        out.push({ name: `${w}x${h}@${dpr}${label}`, css: { w, h }, safe, view: { ...v, dpr }, unit, bar: (barOf(w, h, safe) * dpr) / v.k, slots: padLayout(w, h, safe), cam: null, lift: 0, jolt: 0, last: null });
      }
  return out;
}

/** The buttons shown in this level now, as the page shows them. */
function buttons(s: Shot, p: Play): Rect[] {
  // The slot above the jump is always taken, by the way in or the shield.
  const r: Rect[] = [s.slots.move, s.slots.enter, s.slots.jump];
  if (p.pole) r.push(s.slots.dash);
  return r;
}

/** One step of the camera at this size, as `camera()` in main.ts does it: true if he and the ground ahead are clear. */
function look(s: Shot, p: Play): { clear: boolean; lift: number } {
  const b = p.body;
  const v = s.view;
  const focus = { x: b.x + PLAYER.w / 2 + (p.riding ? p.def.rules?.lead?.(v.w) ?? 0 : 0), y: b.y + PLAYER.h / 2, facing: b.facing };
  const floor = p.def.floor?.(focus.x) ?? p.map.height;
  const bottom = v.h > v.w ? Math.max(floor, Math.round(focus.y + v.h / 3)) : floor;
  const bounds = { width: p.map.width, bottom, top: s.bar };
  const cam = s.cam ?? { x: 0, y: 0 };
  const snap = s.cam === null;
  const plain = frame(cam, focus, bounds, v, 1000 / 60, snap);
  const btns = buttons(s, p);
  const at = frame(cam, focus, bounds, v, 1000 / 60, snap, { buttons: btns, unit: s.unit, him: b, facing: b.facing, vy: b.vy });
  s.cam = at;
  if (s.last) s.jolt = Math.max(s.jolt, (Math.abs(at.y - s.last.a) - Math.abs(plain.y - s.last.p)) * s.unit);
  s.last = { a: at.y, p: plain.y };
  const a = aheadOf(b, b.facing);
  const region = { x: (a.x - at.x) * s.unit, y: (a.y - at.y) * s.unit, w: a.w * s.unit, h: a.h * s.unit };
  return { clear: !btns.some((r) => meets(r, region)), lift: (at.y - plain.y) * s.unit };
}

/** The sizes the words are held at (order 60): 360 and 390 wide upright at a pixel ratio of 3, 667 on its side at its phones' 2. */
const WORDS_AT = new Set(["360x640@3", "390x844@3", "667x375@2"]);
const LANGS = ["en", "nb"] as const;

/** A bubble as the page hands it to the kit: its anchor in world pixels (its middle, and 8 CSS pixels under its last line's foot). */
interface Said {
  x: number;
  y: number;
  lines: string[];
}

/** The kit's sizes at this screen: its words' font (`fontPx`), a bubble's font and a plate's height. */
const fontOf = (s: Shot) => Math.max(11, Math.round(4.3 * s.unit));
const screenX = (s: Shot, cam: { x: number }, wx: number) => (wx - cam.x) * s.unit;
const screenY = (s: Shot, cam: { y: number }, wy: number) => (wy - cam.y) * s.unit;

/** `widest`, each line's width kept: the walk measures the same lines many times. */
const wideMemo = new Map<string, number>();
const widestOf = (t: string, px: number) => {
  const key = `${px}|${t}`;
  let w = wideMemo.get(key);
  if (w === undefined) wideMemo.set(key, (w = widest(t, px)));
  return w;
};

/** A bubble's lines fitted across this screen (`fitLines`), each line's fitting kept: the walk asks for the same line many times. */
const fitMemo = new Map<string, string[]>();
function fitted(s: Shot, lines: readonly string[]): string[] {
  const px = Math.max(12, fontOf(s));
  const room = roomAcross(s.css.w, s.safe);
  return lines.flatMap((l) => {
    const key = `${px}|${room}|${l}`;
    let out = fitMemo.get(key);
    if (!out) fitMemo.set(key, (out = fitLines([l], room, (t) => widestOf(t, px))));
    return out;
  });
}

/** His box on the screen, as the page keeps its words off it (`settle` and `besideBoss` in `render/feel.ts`). */
const himBox = (s: Shot, cam: { x: number; y: number }, him: { x: number; y: number }): Box => ({ x0: screenX(s, cam, him.x - 2), y0: screenY(s, cam, him.y - 4), x1: screenX(s, cam, him.x + PLAYER.w + 2), y1: screenY(s, cam, him.y + PLAYER.h) });

/**
 * Where a bubble's plates stand on this screen as the page shows it (`settle` in `render/feel.ts` over the kit's `drawOverlay`): its
 * lines fitted across, each centred on the anchor and slid along to stay on the screen, clear of the bar over him or beside him.
 */
function platesOf(s: Shot, cam: { x: number; y: number }, b: Said, him: { x: number; y: number; facing: number }, btns: Rect[]): Box[] {
  const px = Math.max(12, fontOf(s));
  const a = { w: s.css.w, left: s.safe.left, right: s.safe.right, bar: s.bar * s.unit, h: s.css.h - s.safe.bottom };
  const lines = PLANT === "unfit" ? b.lines : fitted(s, b.lines);
  const measure = (t: string) => widestOf(t, px);
  const h = Math.max(24, fontOf(s) + 12);
  const foot = screenY(s, cam, b.y) - 8;
  // The planted fault: the words pushed to the screen's left edge and not slid back.
  if (PLANT === "edge") return stack(lines.map((l) => measure(l) + PLATE_PAD), 0, foot, h, { ...a, w: 1e6, left: -1e6 });
  const keep = btns.map((r) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }));
  return stood(placed({ lines, cx: screenX(s, cam, b.x), foot }, measure, h, a, himBox(s, cam, him), him.facing, keep), measure, h, a);
}

/** What is wrong with where a bubble's plates stand: off the screen or its safe sides, under the bar or a button, off its foot, over him. */
function wordFaults(s: Shot, plates: Box[], btns: Rect[], him: Box): string[] {
  const out: string[] = [];
  const meet = (p: Box, q: Box) => p.x0 < q.x1 && q.x0 < p.x1 && p.y0 < q.y1 && q.y0 < p.y1;
  for (const p of plates) {
    if (p.x0 < s.safe.left + 6 - 0.01 || p.x1 > s.css.w - s.safe.right - 6 + 0.01) out.push(`off the side (${Math.round(p.x0)} to ${Math.round(p.x1)})`);
    if (p.y0 < s.bar * s.unit - 0.01) out.push(`under the bar (top ${Math.round(p.y0)})`);
    if (p.y1 > s.css.h - s.safe.bottom) out.push(`off the foot (${Math.round(p.y1)})`);
    if (btns.some((r) => meet(p, { x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }))) out.push("under a button");
    if (meet(p, him)) out.push("over him");
  }
  return out;
}

/** The kit's `boardWidth` (art pixels) in the widest font: what the page measures a boss's words by to stand them beside it. */
const boardWide = (s: Shot, t: string) => Math.ceil((widestOf(t, fontOf(s)) / s.unit + 8) / 2) * 2;

/** A boss's top as the page reads it (`bossBubbleAt` in `main.ts`), or null. */
function topOf(p: Play): { x: number; y: number; w: number } | null {
  if (p.troll && p.def.trollRules) {
    const box = p.def.trollRules.box(p.troll);
    return { x: p.troll.x, y: box.y, w: box.w };
  }
  if (p.boss) {
    const t = p.boss.rules.top(p.boss.state);
    return { x: t.x, y: t.y, w: t.w ?? 32 };
  }
  return null;
}

/** Where a boss's words stand on this screen (`besideBoss` in `render/feel.ts`), as the anchor the kit takes, and its lines. */
function bossSaid(s: Shot, cam: { x: number; y: number }, p: Play, lines: string[]): Said | null {
  const top = topOf(p);
  if (!top) return null;
  const px = Math.max(12, fontOf(s));
  const a = { w: s.css.w, left: s.safe.left, right: s.safe.right, bar: s.bar * s.unit, h: s.css.h - s.safe.bottom };
  const m = { measure: (t: string) => widestOf(t, px), board: (t: string) => boardWide(s, t), x: (wx: number) => screenX(s, cam, wx), y: (wy: number) => screenY(s, cam, wy), plateH: Math.max(24, fontOf(s) + 12), a };
  const pad = buttons(s, p).map((r) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }));
  return besideBoss(PLANT === "unfit" ? lines : fitted(s, lines), top, p.body, PLAYER, m, pad);
}

/** A level's signs as the page finds them (`openScene`): its foot's middle and its words. */
function signsOf(p: Play) {
  return leftToRight(p.map.find(MARKS.sign)).map((t, i) => ({ ...footOf(t), i }));
}
/** He stands where a sign speaks (`render` in `main.ts`). */
const atSign = (b: { x: number; y: number }, sg: { x: number; bottom: number }) => Math.abs(b.x + PLAYER.w / 2 - sg.x) < 28 && Math.abs(b.y + PLAYER.h - sg.bottom) < 8;
/** A sign's lines in each language, on a touch screen and with keys (where they differ). */
const signLines = (def: LevelDef, i: number) => LANGS.flatMap((l) => [def.signs[i]?.touch?.[l], def.signs[i]?.lines[l]].filter((x): x is string[] => !!x));

/** What a boss says at this step's events, as `react` in `main.ts` picks it, in each language. */
function bossLine(p: Play, ev: Events): { key: string; lines: string[][] } | null {
  const key = ev.troll ? (ev.troll === "hit" ? `hit${Math.min(3, p.troll?.hits ?? 1)}` : ev.troll === "rest" ? "miss" : ev.troll) : ev.boss;
  const w = key ? p.def.bossWords?.[key] : undefined;
  return key && w ? { key, lines: LANGS.map((l) => w[l].split("\n")) } : null;
}

/** The sizes the encore's talk panel is held at (order 65): the words' three, and 844 on its side, where order 60's census found him in it. */
const PANEL_AT = new Set(["360x640@3", "390x844@3", "667x375@2", "844x390@3"]);

/** A line's talk panel on one screen as the walk goes: its line, what it keeps (`placePanel`'s), and how often it moved for him. */
interface PanelWatch {
  key: string;
  kept: Kept;
  moves: number;
}

/**
 * Where the encore's talk panel stands this step on this screen, as the page places it (`lokiTalk` in `levels/encore.ts`, `placePanel`
 * in `render/talk.ts`): the screen as `screenNow` has it, the line's words in the widest font, him where he is. What is wrong: it lies
 * over him while some place clear of him was there and it had not moved for him yet; or it moved to another room twice in one line.
 * `PLANT=stay` places it by the rule before order 65 (him not asked): the test must fail.
 */
function panelFaults(s: Shot, cam: { x: number; y: number }, p: Play, lines: string[], w: PanelWatch): string[] {
  const floor = (p.boss?.state as { def: { floor: number } } | undefined)?.def.floor;
  if (floor === undefined) return [];
  const screen: Screen = { w: s.css.w, h: s.css.h, u: s.unit, bar: s.bar * s.unit, pad: buttons(s, p), safe: { left: s.safe.left, right: s.safe.right, bottom: s.safe.bottom }, floor: screenY(s, cam, floor), playTop: screenY(s, cam, floor - PLAY_TALL) };
  const measure = (t: string, px: number) => widestOf(t, px);
  const hb = himBox(s, cam, p.body);
  const him = { x: hb.x0, y: hb.y0, w: hb.x1 - hb.x0, h: hb.y1 - hb.y0 };
  const was = w.kept.spot;
  const l = placePanel(screen, lines, measure, PLANT === "stay" ? null : him, w.kept);
  if (!l) return [];
  const out: string[] = [];
  const places = () => [...panelPlaces(screen, lines, measure)];
  // A move to another room, or to another end of it, while the room it had still has a place that fits is a move for him (one whose
  // room no longer fits is no choice; its portraits as large as fit there is order 47's keeping, no move).
  if (was >= 0 && roomOf(l.spot) !== roomOf(was) && places().some((q) => roomOf(q.spot) === roomOf(was)) && ++w.moves > 1) out.push(`"${lines[0]}" moved ${w.moves} times in one line`);
  if (meets(l.box, him) && !w.kept.moved && places().some((q) => clearOfHim(q, him)))
    out.push(`"${lines[0]}" over him (panel ${[l.box.x, l.box.y, l.box.x + l.box.w, l.box.y + l.box.h].map(Math.round).join(", ")}, him ${[hb.x0, hb.y0, hb.x1, hb.y1].map(Math.round).join(", ")})`);
  return out;
}

/** The camera on him at once (a stepped page's, `still`), with room for the buttons: for him put where a sign speaks. */
function snapped(s: Shot, p: Play, b: { x: number; y: number; facing: number }): { x: number; y: number } {
  const v = s.view;
  const focus = { x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h / 2, facing: b.facing };
  const floor = p.def.floor?.(focus.x) ?? p.map.height;
  const bounds = { width: p.map.width, bottom: v.h > v.w ? Math.max(floor, Math.round(focus.y + v.h / 3)) : floor, top: s.bar };
  return frame({ x: 0, y: 0 }, focus, bounds, v, 1000 / 60, true, { buttons: buttons(s, p), unit: s.unit, him: b, facing: b.facing, vy: 0 });
}

describe("the bar during a level keeps its height (order 61)", () => {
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
function answersTall(t: Target, over: readonly Target[]): number {
  const [x0, top, x1, foot] = t.box;
  const third = (x1 - x0) / 3;
  let least = Infinity;
  for (let x = Math.floor(x0 + third) + 0.5; x < x1 - third; x++) {
    // The sound is hit as the disc it is (the kit's round `.tool`, 56 px): its chord at this column, as the census asks it.
    const r = (x1 - x0) / 2;
    const half = t.name === "sound" ? Math.sqrt(Math.max(0, r * r - (x - (x0 + r)) ** 2)) : Infinity;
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
    const check = (what: string, w: number, h: number, safe: Insets, targets: Target[], over: readonly Target[] = []) => {
      // What lies over a target (order 65): where it still answers, as tall as a thumb needs across its middle third.
      if (over.length)
        for (const t of targets) {
          const tall = answersTall(t, over);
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
          check(`${at}, a level (${st.sixteen ? "sixteen" : "ten"} slots${st.coins ? ", skilling" : ""})`, w, h, safe, [...b.targets, ...pad(w, h, safe, true)], b.over);
        }
        for (const sixteen of [false, true])
          for (const gold of [false, true]) {
            const b = barLayout(w, h, safe, { playing: false, sixteen, gold });
            check(`${at}, the map${sixteen ? ", line 2 open" : ""}${gold ? ", gold" : ""}`, w, h, safe, [...b.targets, ...pad(w, h, safe, false)], b.over);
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
    // and to the map), the opening card (on to the line).
    const cards = LANGS.flatMap((l) => {
      const t = strings(l);
      return [
        { name: `${l} a level's end`, kind: "finish" as const, buttons: [t.toMap] },
        { name: `${l} Game over`, kind: "finish" as const, buttons: [t.overAgain, t.toMap] },
        { name: `${l} the opening card`, kind: "story" as const, buttons: [STORY[l].onward] }
      ];
    });
    for (const [w, h] of [[360, 640], [390, 844], [667, 375], [844, 390]] as const)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        // Over a card the bar is the map's (the links whole), at its tallest: line 2 open or not, gold or not.
        const bar = Math.max(...[false, true].flatMap((sixteen) => [false, true].map((gold) => barLayout(w, h, safe, { playing: false, sixteen, gold }).height)));
        for (const c of cards) {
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

describe("the pad does not hide the game", () => {
  // The encore too since order 65 (every rune held: the pole and the shield), its fight to its end, for its talk panel.
  for (const st of [...BUILT, ENCORE_STOP])
    test(st.id, async () => {
      const def = await loadLevel(st.id);
      const i0 = st.id === "encore" ? ORDER.length : ORDER.indexOf(st.id);
      const p = newPlay(def, { pole: i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: i0 > ORDER.indexOf("bygdoy") });
      const pilot = autopilot((ROUTES as unknown as Record<string, Move[]>)[`${st.id.toUpperCase()}_ROUTE`]);
      const all = shots();
      const bad: string[] = [];
      // The words (order 60): each fault once, by where and what.
      const wordy = all.filter((s) => WORDS_AT.has(s.name.split(" ")[0]));
      const words = new Set<string>();
      const check = (s: Shot, what: string, cam: { x: number; y: number }, b: Said, him: { x: number; y: number; facing: number }) => {
        const plates = platesOf(s, cam, b, him, buttons(s, p));
        const f = wordFaults(s, plates, buttons(s, p), himBox(s, cam, him));
        if (f.length && words.size < 8) words.add(`${s.name}, ${what}: "${b.lines[0]}" ${f[0]}${process.env.DBG ? ` ${JSON.stringify({ plates: plates.map((q) => [q.x0, q.y0, q.x1, q.y1].map(Math.round)), him: Object.values(himBox(s, cam, him)).map(Math.round) })}` : ""}`);
      };
      const signs = signsOf(p);
      // Each sign with him at either end of where it speaks, facing it, and under it facing either way, the camera on him.
      for (const sg of signs)
        for (const [dx, facing] of [[-27, 1], [0, 1], [0, -1], [27, -1]]) {
          const b = { x: sg.x + dx - PLAYER.w / 2, y: sg.bottom - PLAYER.h, facing };
          for (const s of wordy) {
            const cam = snapped(s, p, b);
            for (const lines of signLines(def, sg.i)) check(s, `sign ${sg.i}, ${dx} from it`, cam, { x: sg.x, y: sg.bottom - 30, lines }, b);
          }
        }
      let line: { key: string; lines: string[][]; until: number } | null = null;
      let gift = -Infinity;
      let every = false;
      // Akerselva's bank trees (order 64), once a view's width without a notch: the notch moves the camera's top, not where it is across.
      const banks = st.id === "akerselva" ? new Map<string, Map<number, BankTree & { drawn: boolean }>>() : null;
      const wide = new Set<number>();
      const treeShots = new Set(all.filter((s) => !s.name.includes(" ") && !wide.has(s.view.w) && wide.add(s.view.w)).map((s) => s.name));
      const trees: string[] = [];
      // The encore's talk panel (order 65), at its sizes, with a notch and without.
      const panelShots = st.id === "encore" ? all.filter((s) => PANEL_AT.has(s.name.split(" ")[0])) : [];
      const panels = new Map<string, PanelWatch>();
      const talk: string[] = [];
      for (let n = 0; n < 60 * 400 && p.runeAt === null && p.run.state !== "done"; n++) {
        const k = pilot(p);
        if (!k) break;
        const ev = stepPlay(p, k);
        for (const s of all) {
          const r = look(s, p);
          s.lift = Math.max(s.lift, r.lift);
          if (!r.clear && bad.length < 5) bad.push(`${s.name} at step ${n}, x ${Math.round(p.body.x)}`);
          if (banks && treeShots.has(s.name)) {
            const now = banksOf(s);
            if (trees.length < 8) trees.push(...bankFaults(s, banks.get(s.name), now, `step ${n}`).slice(0, 8 - trees.length));
            banks.set(s.name, now);
          }
        }
        const said = bossLine(p, ev);
        if (said) line = { ...said, until: n + (/^miss|^rest/.test(said.key) ? 300 : 180) };
        if (line && n > line.until) line = null;
        if (ev.gift) gift = n;
        // The encore's talk panel (order 65): a line in Loki's own voice, its panel where the page places it at every step it is up.
        const spoken = line && ENCORE_FACES[SAID[line.key]] ? line : null;
        for (const s of panelShots)
          LANGS.forEach((lang, li) => {
            const id = `${s.name} ${lang}`;
            if (!spoken) return void panels.delete(id);
            let w = panels.get(id);
            if (!w || w.key !== spoken.key) panels.set(id, (w = { key: spoken.key, kept: { spot: -1, moved: false }, moves: 0 }));
            if (talk.length < 8) talk.push(...panelFaults(s, s.cam!, p, spoken.lines[li], w).map((f) => `${id}, step ${n}: ${f}`).slice(0, 8 - talk.length));
          });
        // What speaks now, as the page picks it: a sign he stands at, else a boss's line; his own words as the shield is given.
        const sign = signs.find((sg) => atSign(p.body, sg));
        // Where a boss first speaks with no sign speaking, every line of its words (but the encore's shouts, which are its music's).
        const all_ = line && !sign && !every ? Object.entries(p.def.bossWords ?? {}).filter(([key]) => !/^shout/.test(key)) : [];
        if (line && !sign) every = true;
        // Every third step at a sign, every sixth while a boss speaks or the shield is given (each shows for seconds; the camera eases).
        if (!all_.length && (sign ? n % 3 : n % 6)) continue;
        for (const s of wordy) {
          const cam = s.cam!;
          if (sign) for (const lines of signLines(def, sign.i)) check(s, `sign ${sign.i} on the route`, cam, { x: sign.x, y: sign.bottom - 30, lines }, p.body);
          else if (line)
            for (const lines of line.lines) {
              const at = bossSaid(s, cam, p, lines);
              if (at) check(s, `${line.key} on the route`, cam, at, p.body);
            }
          for (const [key, w] of all_)
            for (const l of LANGS) {
              const at = bossSaid(s, cam, p, w[l].split("\n"));
              if (at) check(s, `${key} where it first speaks`, cam, at, p.body);
            }
          if (n - gift < 300)
            for (const l of LANGS) for (const lines of [SHIELD_WORDS[l].givenTouch, SHIELD_WORDS[l].given]) check(s, "the shield given", cam, { x: p.body.x + PLAYER.w / 2, y: p.body.y - 4, lines }, p.body);
        }
      }
      if (st.id === "encore") expect(p.run.state).toBe("done");
      else expect(p.runeAt).not.toBeNull();
      expect(bad).toEqual([]);
      expect([...words]).toEqual([]);
      expect(trees).toEqual([]);
      expect(talk).toEqual([]);
      // He is never pushed up so far that he is near the bar: at most half the view's height. And the camera eases there:
      // in no frame does it move more than 24 CSS pixels beyond where it would have gone without the buttons, with a notch
      // too (order 37: on its side with a notch, where the pad stands further in, a turn beside a button jumped it up to
      // 76 px; the camera now makes room for the ground ahead either way before he turns, and the most is 12).
      for (const s of all) {
        expect(s.lift, s.name).toBeLessThan((s.view.h * s.unit) / 2);
        expect(s.jolt, s.name).toBeLessThanOrEqual(24);
      }
    });
});
