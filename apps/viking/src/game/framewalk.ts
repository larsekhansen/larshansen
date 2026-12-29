import { readFileSync } from "node:fs";
import { LOOK_AHEAD, WINDOW, steady, type Focus } from "@larshansen/pixelkit/camera";
import { CLASSIC, PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { viewFor } from "@larshansen/pixelkit/stage";
import { footOf } from "@larshansen/pixelkit/tilemap";
import { autopilot, type Move } from "./bot";
import { aheadOf, frame } from "./frame";
import { leftToRight, newPlay, stepPlay, type Events, type Play } from "./play";
import { SHIELD_RULES, SHIELD_WORDS } from "./shield";
import { ENCORE_FACES } from "./story";
import { ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { MARKS, type LevelDef } from "../levels/types";
import { bankTrees, type BankTree } from "../levels/akerselva";
import { PLAY_TALL, SAID } from "../levels/encore";
import { padLayout, type Insets, type Rect } from "../render/pad";
import { barModel, cardModel, mazeBarModel, type BarState } from "../render/barmodel";
import { PLATE_PAD, besideBoss, fitLines, placed, platesOf as stood, roomAcross, stack, type Box } from "../render/say";
import { widest } from "../render/widest";
import { cellOf, plateHOf, plateWOf } from "../render/lettering";
import { ROWS, width as letterWidth } from "../render/letters";
import { clearOfHim, panelPlaces, placePanel, roomOf, type Kept, type Screen } from "../render/talk";
import { BAND_CLEAR, LANGKAIA_BAND, bandLayout, groundTop, lowestTop, readFoot, type Band } from "../alive/band";
import { LANGKAIA_AIR, nearMotes, snowOff, type Air } from "../alive/air";
import { snowfall } from "@larshansen/pixelkit/sky";
import { view } from "@larshansen/pixelkit/paint";
import { floorAt, soften, stand, streetAt, streetRest, type Stand } from "../alive/rise";
import { gaps as gapsAt, type Camera } from "../render/depthcheck";
import { createZone, frameArena, lookUp, padSides, type Zone } from "../alive/arena";
import { AHEAD_STEPS, arrowFor, backCut, createLead, leadOf, movedBy, seated, threats, wayOf, type Lead } from "../alive/lead";
import { closerView, lookDown, type Less } from "../alive/closer";
import { WINDUP, enemyBox, type Enemy } from "./enemies";

// The walk of `game/frame.test.ts` (orders 21 to 65; what it holds is said there), in a module of its own since order 65 so each level's
// walk runs in a worker (`game/frame.worker.ts`), four side by side. On the suite's thread, after the reduced-motion test, the same walk
// took twice as long as alone (18.7 s where it takes 11): no one part of that test did it and no heap it left (a probe that kept as much
// changed nothing); the code the two share had been through all of it (`apps/viking/tools/review/o65/after.md`, item 5). In a worker it
// is as fast as alone, and the levels go side by side. The bar's and the cards' models and the planted faults' stylesheets are here too,
// for the test's own checks.

export const SCREENS: [number, number][] = [
  [360, 640],
  [390, 844],
  [430, 932],
  [844, 390],
  [932, 430],
  [667, 375]
];
export const DPRS = [2, 2.625, 3];
export const notched = (w: number, h: number): Insets => (h > w ? { top: 47, right: 0, bottom: 34, left: 0 } : { top: 0, right: 47, bottom: 21, left: 47 });
/** A notch on one side only, on its side (order 37: as many Android phones report it), left or right. */
export const oneSide = (w: number, h: number, side: "left" | "right"): Insets | null => (h > w ? null : { top: 0, right: side === "right" ? 47 : 0, bottom: 21, left: side === "left" ? 47 : 0 });
export const NONE: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
export const PLANT = process.env.PLANT ?? "";
/**
 * The words as the page draws them (order 91, ADR 0073): in the game's own letters, measured by their glyphs at the screen's cell; with
 * `TYPE=system`, in the system font as before (`?type=system`), measured in the widest font the page falls back to.
 */
export const LETTERS = (process.env.TYPE ?? "letters") !== "system";
/** `MIRROR=1` (order 97): the walk with the pad mirrored, the move pad on the right and the buttons on the left (`padLayout`). */
const MIRROR = process.env.MIRROR === "1";
/** The stylesheets the bar is laid out by; `PLANT=wrap` widens line 2's rune slots upright (18 px to 24), a row too wide. */
export const STYLES = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
export const CHROME = readFileSync(new URL("../../../../packages/pixelkit/src/chrome.css", import.meta.url), "utf8");
/** The maze's own page's stylesheet; `PLANT=push` pushes its sound 21 px right too (upright at the bar's top right, and on its side). */
export const MAZE_STYLES = readFileSync(new URL("../../../iron-maze/src/styles.css", import.meta.url), "utf8");
export const pushed = (css: string) => css.replace(/(body\.touch #mute \{\s*margin-left: auto;)/, "$1 margin-right: -21px;");
export const mazePushed = (css: string) =>
  css.replace(/(\.mz-touch #mute \{\s*position: absolute;)/, "$1 margin-right: -21px;").replace(/max\(-8px, min\(0px, calc\(var\(--safe-right, env\(safe-area-inset-right\)\) - 16px\)\)\)/, "-29px");
/** `PLANT=over`: the map's bar on its side wrapped as order 61 had it (the run's row under the links, its rune slots over their reach). */
export const overed = (css: string) => css.replace(/(body\.touch:not\(\.playing\):not\(\.in-maze\) \.bar \{\s*flex-wrap:) wrap-reverse;/, "$1 wrap;");
/** `PLANT=card`: a card at 22 % of the screen whatever the bar (before order 31 kept it under the bar). */
export const carded = (css: string) => css.replace(/(body\.touch \.card \{\s*top:) max\(22%, calc\(var\(--bar, 0px\) \+ 10px\)\);/, "$1 22%;");
export const barLayout = barModel(PLANT === "wrap" ? STYLES.replace(/(body\.touch \.run\.sixteen \.runes li \{\s*width:) 18px/, "$1 24px") : PLANT === "push" ? pushed(STYLES) : PLANT === "over" ? overed(STYLES) : STYLES, CHROME);
export const cardLayout = cardModel(PLANT === "card" ? carded(STYLES) : STYLES, CHROME);
export const mazeBarLayout = mazeBarModel(PLANT === "push" ? mazePushed(MAZE_STYLES) : MAZE_STYLES, CHROME);
/** What the bar holds during a level: line 1's ten slots or all sixteen, skilling in the level or none. */
export const LEVEL_BARS: BarState[] = [false, true].flatMap((sixteen) => [true, false].map((coins) => ({ playing: true, sixteen, coins })));
/** The bar's height during a level on a phone (CSS pixels): the tallest a player meets it in, two rows upright, one thin row on its side. */
export const barOf = (w: number, h: number, safe: Insets) => Math.max(...LEVEL_BARS.map((st) => barLayout(w, h, safe, st).height));
/** The bar's height as the browser measured it (order 61, `tools/words.ts --what=bars`): upright 85 with ten slots and 79 with sixteen, on its side 39; under the notch. */
export const HELD_BAR = (w: number, h: number, safe: Insets, st: BarState) => safe.top + (h > w ? (st.sixteen ? 79 : 85) : 39);

export interface Shot {
  name: string;
  /** The screen, CSS pixels, and its safe areas. */
  css: { w: number; h: number };
  safe: Insets;
  view: { w: number; h: number; k: number; dpr: number };
  unit: number;
  bar: number;
  slots: ReturnType<typeof padLayout>;
  /** Played with keys: no pad over the picture (order 135). */
  keys?: boolean;
  cam: { x: number; y: number } | null;
  /** The height the camera holds while he is in the air (order 78, the kit's `steady`). */
  keep: { y: number | null };
  /** Where he stands, for all that is far away (order 138, `stand` in `alive/rise.ts`): the row on the screen, and the height in the world. */
  stood: Stand;
  /** How far the camera stands from its rest for the street now, art pixels (`riseOf`). */
  off: number;
  stands: number;
  /** A boss's arena framed (order 83, `alive/arena.ts`), as the page frames it. */
  zone: Zone;
  /** The camera's lead (order 84, `alive/lead.ts`), as the page has it. */
  lead: Lead;
  /** His x at the step before (order 95: his motion, what carries him included, for `threats`). */
  px: number | null;
  /** What a closer level's view has less of than the page's own (order 130). */
  less: Less;
  /** The furthest the camera had to rise for the buttons, in CSS pixels. */
  lift: number;
  /** The most it moved in a frame beyond what it moves without the buttons (a jolt), in CSS pixels; and where it was. */
  jolt: number;
  /** The most it moved up or down in a frame, in CSS pixels (order 75). */
  move: number;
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

/** A screen `w` x `h` CSS px at `dpr` with its safe areas, its camera not yet placed; `closer`: the level is drawn closer upright (order 130). */
export function shotOf(w: number, h: number, dpr: number, label: string, safe: Insets, closer: boolean): Shot {
  const { min, less } = closerView(w, h, dpr, closer);
  const v = viewFor(w, h, dpr, min);
  const unit = v.k / dpr;
  return { name: `${w}x${h}@${dpr}${label}`, css: { w, h }, safe, view: { ...v, dpr }, unit, bar: (barOf(w, h, safe) * dpr) / v.k, slots: padLayout(w, h, safe, MIRROR), cam: null, keep: { y: null }, stood: { row: null, top: 0, street: NaN, floor: NaN }, off: 0, stands: 0, zone: createZone(), lead: createLead(), px: null, less, lift: 0, jolt: 0, move: 0, last: null };
}

function shots(closer: boolean): Shot[] {
  const out: Shot[] = [];
  for (const [w, h] of SCREENS)
    for (const dpr of w === 667 ? [2] : DPRS)
      for (const [label, safe] of [["", NONE], [" notched", notched(w, h)], [" notch left", oneSide(w, h, "left")], [" notch right", oneSide(w, h, "right")]] as const) {
        if (!safe) continue;
        out.push(shotOf(w, h, dpr, label, safe, closer));
      }
  return out;
}

/** The buttons shown in this level now, as the page shows them. */
export function buttons(s: Shot, p: Play): Rect[] {
  if (s.keys) return [];
  // The slot above the jump is always taken, by the way in or the shield.
  const r: Rect[] = [s.slots.move, s.slots.enter, s.slots.jump];
  if (p.pole) r.push(s.slots.dash);
  return r;
}

/** How the camera leads (order 84): the page's (`alive/lead.ts`), or, for a tool's before, as it was (the kit's lead alone). */
export interface How {
  lead: boolean;
  threats: boolean;
  /** Where he stands reckoned too, for all that is far away (order 138): only for who asks for it. */
  stands?: boolean;
}
const PAGE: How = { lead: true, threats: PLANT !== "blind" };
export const DEEP: How = { ...PAGE, stands: true };

/** One step of the camera at this size, as `camera()` in main.ts does it: true if he and the ground ahead are clear. */
export function look(s: Shot, p: Play, how: How = PAGE): { clear: boolean; lift: number } {
  const b = p.body;
  const v = s.view;
  const cam = s.cam ?? { x: 0, y: 0 };
  const snap = s.cam === null;
  // His height as the camera follows it: held while he is in the air, within its window (order 78).
  const y = steady(s.keep, b.y + PLAYER.h / 2, b.onGround, v.h * WINDOW, snap);
  const focus: Focus = { x: b.x + PLAYER.w / 2, y, facing: b.facing };
  // His lead (order 84), then a boss's arena framed while he is in it and it is awake (order 83), or else what can reach him kept in
  // view (order 84), as `camera()` in main.ts asks feel's file (`framing`).
  // His motion in the last step, what carries him included (order 95, `dangerOf`); the threats, then the arena eased from there.
  focus.x += seated(s.lead, p, v.w, 1000 / 60, snap);
  const moved = movedBy(s.lead, b.vx, s.px === null ? b.vx : b.x - s.px, 1000 / 60, snap);
  s.px = b.x;
  if (how.lead) {
    focus.x += leadOf(s.lead, focus.facing, b.vx, 1000 / 60, snap, p.riding, s.less.w, wayOf(p, moved));
    if (s.less.w) focus.x = backCut(s.lead, focus.x, s.less.w, v.w, p.map.width, p.def.closer?.opens);
    focus.facing = 0;
  }
  if (how.threats) threats(p, focus, v.w, Math.sign(s.lead.face) || b.facing, moved, s.less.w ? s.lead : undefined, { lead: s.lead, elapsedMs: 1000 / 60, snap });
  frameArena(s.zone, p, focus, v.w, 1000 / 60, snap, false, how.lead && v.w > v.h ? padSides(buttons(s, p), s.css.w, s.unit) : undefined);
  focus.lookUp = lookUp(p.def.above, b.x + PLAYER.w / 2, focus.y, v.h, s.bar);
  // A closer view looks down where a drop is deeper than it shows (order 130): the height it follows, so its lowest goes down with it.
  if (s.less.h) focus.y += lookDown(p.def.closer, b.x + PLAYER.w / 2, focus.y + PLAYER.h / 2, s.less.short);
  const floor = floorAt(s.stood, p.def, focus.x, p.map.height, 1000 / 60, snap);
  const bottom = v.h > v.w ? Math.max(floor, Math.round(focus.y + v.h / 3)) : floor;
  const bounds = { width: p.map.width, bottom, top: s.bar };
  const plain = frame(cam, focus, bounds, v, 1000 / 60, snap);
  const btns = buttons(s, p);
  const at = frame(cam, focus, bounds, v, 1000 / 60, snap, { buttons: btns, unit: s.unit, him: b, facing: b.facing, vy: b.vy, held: PLANT === "bob" ? undefined : y - PLAYER.h / 2 });
  if (s.cam) s.move = Math.max(s.move, Math.abs(at.y - s.cam.y) * s.unit);
  s.cam = at;
  if (how.stands) s.stands = stand(s.stood, y, frame(cam, focus, bounds, v, 0, true, { buttons: btns, unit: s.unit, him: { x: b.x, y: y - PLAYER.h / 2 }, facing: b.facing, vy: 0 }).y, at.y, b.onGround, 1000 / 60, snap);
  if (s.last) s.jolt = Math.max(s.jolt, (Math.abs(at.y - s.last.a) - Math.abs(plain.y - s.last.p)) * s.unit);
  s.last = { a: at.y, p: plain.y };
  const a = aheadOf(b, b.facing);
  const region = { x: (a.x - at.x) * s.unit, y: (a.y - at.y) * s.unit, w: a.w * s.unit, h: a.h * s.unit };
  return { clear: !btns.some((r) => meets(r, region)), lift: (at.y - plain.y) * s.unit };
}

/** The sizes the words are held at (order 60): 360 and 390 wide upright at a pixel ratio of 3, 667 on its side at its phones' 2. */
const WORDS_AT = new Set(["360x640@3", "390x844@3", "667x375@2"]);
export const LANGS = ["en", "nb"] as const;

/** A bubble as the page hands it to the kit: its anchor in world pixels (its middle, and 8 CSS pixels under its last line's foot). */
interface Said {
  x: number;
  y: number;
  lines: string[];
}

/** The kit's sizes at this screen: its words' font (`fontPx`), a bubble's font and a plate's height. */
export const fontOf = (s: Shot) => Math.max(11, Math.round(4.3 * s.unit));
export const screenX = (s: Shot, cam: { x: number }, wx: number) => (wx - cam.x) * s.unit;
export const screenY = (s: Shot, cam: { y: number }, wy: number) => (wy - cam.y) * s.unit;

/** `widest`, each line's width kept: the walk measures the same lines many times. */
const wideMemo = new Map<string, number>();
const widestOf = (t: string, px: number) => {
  const key = `${px}|${t}`;
  let w = wideMemo.get(key);
  if (w === undefined) wideMemo.set(key, (w = widest(t, px)));
  return w;
};

/** A line's width as the page measures a bubble's on this screen (CSS pixels, its plate's padding not counted): in the letters, or the widest font. */
export const wordW = (s: Shot, t: string, px: number) => (LETTERS ? plateWOf(t, cellOf(px, s.view.dpr), s.view.dpr) - PLATE_PAD : widestOf(t, px));
/** A bubble's plate's height on this screen. */
export const plateHAt = (s: Shot) => (LETTERS ? plateHOf(cellOf(fontOf(s), s.view.dpr), s.view.dpr) : Math.max(24, fontOf(s) + 12));

/** A bubble's lines fitted across this screen (`fitLines`), each line's fitting kept: the walk asks for the same line many times. */
const fitMemo = new Map<string, string[]>();
export function fitted(s: Shot, lines: readonly string[]): string[] {
  const px = Math.max(12, fontOf(s));
  const room = roomAcross(s.css.w, s.safe);
  return lines.flatMap((l) => {
    const key = `${px}|${s.view.dpr}|${room}|${l}`;
    let out = fitMemo.get(key);
    if (!out) fitMemo.set(key, (out = fitLines([l], room, (t) => wordW(s, t, px))));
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
  const measure = (t: string) => wordW(s, t, px);
  const h = plateHAt(s);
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
const boardWide = (s: Shot, t: string) => Math.ceil(((LETTERS ? (letterWidth(t) * cellOf(fontOf(s), s.view.dpr)) / s.view.dpr : widestOf(t, fontOf(s))) / s.unit + 8) / 2) * 2;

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
export function bossSaid(s: Shot, cam: { x: number; y: number }, p: Play, lines: string[]): Said | null {
  const top = topOf(p);
  if (!top) return null;
  const px = Math.max(12, fontOf(s));
  const a = { w: s.css.w, left: s.safe.left, right: s.safe.right, bar: s.bar * s.unit, h: s.css.h - s.safe.bottom };
  const m = { measure: (t: string) => wordW(s, t, px), board: (t: string) => boardWide(s, t), x: (wx: number) => screenX(s, cam, wx), y: (wy: number) => screenY(s, cam, wy), plateH: plateHAt(s), a };
  const pad = buttons(s, p).map((r) => ({ x0: r.x, y0: r.y, x1: r.x + r.w, y1: r.y + r.h }));
  return besideBoss(PLANT === "unfit" ? lines : fitted(s, lines), top, p.body, PLAYER, m, pad);
}

/** A level's signs as the page finds them (`openScene`): its foot's middle and its words. */
export function signsOf(p: Play) {
  return leftToRight(p.map.find(MARKS.sign)).map((t, i) => ({ ...footOf(t), i }));
}
/** A sign's lines in each language, on a touch screen and with keys (where they differ). */
export const signLines = (def: LevelDef, i: number) => LANGS.flatMap((l) => [def.signs[i]?.touch?.[l], def.signs[i]?.lines[l]].filter((x): x is string[] => !!x));

/** What a boss says at this step's events, as `react` in `main.ts` picks it, in each language. */
export function bossLine(p: Play, ev: Events): { key: string; lines: string[][] } | null {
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
  const lineH = LETTERS ? (ROWS * cellOf(Math.max(12, Math.round(4.3 * s.unit)), s.view.dpr)) / s.view.dpr : undefined;
  const screen: Screen = { w: s.css.w, h: s.css.h, u: s.unit, bar: s.bar * s.unit, pad: buttons(s, p), safe: { left: s.safe.left, right: s.safe.right, bottom: s.safe.bottom }, floor: screenY(s, cam, floor), playTop: screenY(s, cam, floor - PLAY_TALL), lineH };
  const measure = (t: string, px: number) => (LETTERS ? (letterWidth(t) * cellOf(px, s.view.dpr)) / s.view.dpr : widestOf(t, px));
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
export function snapped(s: Shot, p: Play, b: { x: number; y: number; facing: number }): { x: number; y: number } {
  const v = s.view;
  const focus = { x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h / 2, facing: b.facing };
  if (s.less.h) focus.y += lookDown(p.def.closer, focus.x, focus.y + PLAYER.h / 2, s.less.short);
  const floor = p.def.floor?.(focus.x) ?? p.map.height;
  const bounds = { width: p.map.width, bottom: v.h > v.w ? Math.max(floor, Math.round(focus.y + v.h / 3)) : floor, top: s.bar };
  return frame({ x: 0, y: 0 }, focus, bounds, v, 1000 / 60, true, { buttons: buttons(s, p), unit: s.unit, him: b, facing: b.facing, vy: 0 });
}

/**
 * Where a still picture of him standing there has the camera (put at once, as `still` and a scene's start put it), and where it is
 * after `frames` live ones a sixtieth apart; `bare` is the still's place as if no pad were up (order 128, #451). In CSS pixels.
 */
export function stands(p: Play, [w, h, dpr]: [number, number, number], frames: number) {
  const s = shotOf(w, h, dpr, "", NONE, !!p.def.closer);
  look(s, p);
  const css = (at: { x: number; y: number }) => ({ x: at.x * s.unit, y: at.y * s.unit });
  const still = css(s.cam!);
  const bare = still.y - s.last!.a * s.unit + s.last!.p * s.unit;
  for (let i = 0; i < frames; i++) look(s, p);
  return { still, live: css(s.cam!), bare };
}

/**
 * Order 81 (ADR 0063): the near band at this screen and step, where the page puts it (with the view at rest, its highest), against
 * what he must read: no piece of it over him, an enemy still up, a pickup still there, the rune or the bracteate; and none over the
 * room it keeps (under his feet's line and the lowest top on the screen). A piece is its whole rectangle here, the clear pixels too.
 */
function bandFaults(s: Shot, p: Play, band: Band): string[] {
  const v = s.view;
  const cam = s.cam!;
  const feet = p.body.y + PLAYER.h - cam.y;
  const low = Math.max(lowestTop(p.map, cam.x, cam.y, v.w, v.h, groundTop(p, cam.x, cam.y, v.w, v.h)), readFoot(p, cam.x, cam.y, v.w, v.h) + 2);
  const { placed } = bandLayout(p.def.id, band, p.map.width, { x: cam.x, w: v.w, h: v.h, reduced: false }, feet, low, 0);
  const out: string[] = [];
  const room = Math.max(feet + BAND_CLEAR, low);
  // What he must read that is on the screen (only there can a piece lie over it).
  const boxes: [string, { x: number; y: number; w: number; h: number }][] = [];
  const add = (what: string, b: { x: number; y: number; w: number; h: number }) => {
    if (b.x + b.w > cam.x && b.x < cam.x + v.w && b.y + b.h > cam.y && b.y < cam.y + v.h) boxes.push([what, b]);
  };
  add("him", { x: p.body.x, y: p.body.y, w: PLAYER.w, h: PLAYER.h });
  for (const e of p.enemies) if (e.alive) add("an enemy", e);
  for (const k of p.skilling) if (k.at === null) add("a skilling", k.box);
  if (p.rune && p.runeAt === null) add("the rune", p.rune);
  if (p.bracteate && p.bracteateAt === null) add("the bracteate", p.bracteate);
  if (p.cheese && p.cheese.at === null) add("the cheese", p.cheese.box);
  for (const q of placed) {
    if (q.y < room - 1e-9) out.push(`a ${q.piece.kind} at ${q.y} over the room it keeps (${room})`);
    for (const [what, b] of boxes) {
      const x = b.x - cam.x;
      const y = b.y - cam.y;
      // Where both are on the screen.
      const x0 = Math.max(x, q.x, 0);
      const x1 = Math.min(x + b.w, q.x + q.w, v.w);
      const y0 = Math.max(y, q.y, 0);
      const y1 = Math.min(y + b.h, q.y + q.h, v.h);
      if (x1 > x0 && y1 > y0) out.push(`a ${q.piece.kind} over ${what} (at ${Math.round(b.x)}, ${Math.round(b.y)})`);
    }
  }
  return out;
}

/**
 * Order 86 (ADR 0068): the motes in front of the lane at this screen, as the page places them (`nearMotes` in `alive/air.ts`), against
 * what they keep off, stated here again on their own: him and the stretch he reads (from a tile behind him to six ahead, three tiles over
 * his head to two under his feet), every enemy still up (with four pixels round it and fourteen over it for its tell), everything thrown,
 * every pickup still there. `bare`: the motes as they would be placed with nothing kept off (a planted fault: the check must find them).
 * Order 96 (#289, ADR 0078): with `snow`, the kit's falling snow as well (`snowfall` in `pixelkit/sky.ts`, as the page keeps it off,
 * `snowOff`), each flake a mote one row tall; `air` may then have no near motes (Holmenkollen has none).
 */
export function airFaults(s: Shot, p: Play, air: Air | undefined, bare = false, snow = false): string[] {
  const v = s.view;
  const cam = s.cam!;
  const was = { ...view };
  Object.assign(view, { w: v.w, h: v.h, camX: cam.x, camXf: cam.x, camY: cam.y, camYf: cam.y, reduced: false });
  try {
    const motes = air?.near ? nearMotes(air, p, "day", "#ffffff", [], bare).map((q) => ({ ...q, what: "a mote" })) : [];
    const flakes = snow ? snowOff(snowfall({ snow: true } as Parameters<typeof snowfall>[0], p.t), p, bare).map((f) => ({ x: f.x, y: f.y, w: f.size, h: 1, what: "a flake" })) : [];
    const list = [...motes, ...flakes];
    const b = p.body;
    const ahead = 6 * TILE;
    const x0 = b.facing >= 0 ? b.x - TILE : b.x - ahead;
    const boxes: [string, { x: number; y: number; w: number; h: number }][] = [["the stretch he reads", { x: x0, y: b.y - 3 * TILE, w: TILE + ahead + PLAYER.w, h: 5 * TILE + PLAYER.h }]];
    for (const e of p.enemies) if (e.alive) boxes.push(["an enemy", { x: e.x - 4, y: e.y - 14, w: e.w + 8, h: e.h + 18 }]);
    for (const t of p.shots) boxes.push(["a thrown thing", { x: t.x - 4, y: t.y - 4, w: 8, h: 8 }]);
    for (const k of p.skilling) if (k.at === null) boxes.push(["a skilling", k.box]);
    if (p.rune && p.runeAt === null) boxes.push(["the rune", p.rune]);
    if (p.bracteate && p.bracteateAt === null) boxes.push(["the bracteate", p.bracteate]);
    if (p.cheese && p.cheese.at === null) boxes.push(["the cheese", p.cheese.box]);
    const out: string[] = [];
    for (const q of list)
      for (const [what, k] of boxes) {
        const x = k.x - cam.x;
        const y = k.y - cam.y;
        if (q.x < x + k.w && q.x + q.w > x && q.y < y + k.h && q.y + q.h > y) out.push(`${q.what} over ${what} (at ${Math.round(k.x)}, ${Math.round(k.y)})`);
      }
    return out;
  } finally {
    Object.assign(view, was);
  }
}

/**
 * Order 81 (ADR 0063): how far the view stands above where it rests for him on the street, as the page has it (`rise` in feel's file):
 * the camera against where the same camera puts him standing on the street's line (`alive/rise.ts`), with room for the buttons.
 */
function riseOf(s: Shot, p: Play): number {
  const v = s.view;
  const at = s.cam!;
  const b = p.body;
  const fx = b.x + PLAYER.w / 2 + s.lead.seat;
  const rf = { x: fx, y: streetAt(p.map, p.def, fx) - PLAYER.h / 2, facing: b.facing };
  const { floor } = s.stood;
  const rb = { width: p.map.width, bottom: v.h > v.w ? Math.max(floor, Math.round(rf.y + v.h / 3)) : floor, top: s.bar };
  const rest = frame(at, rf, rb, v, 0, true, { buttons: buttons(s, p), unit: s.unit, him: { x: b.x, y: rf.y - PLAYER.h / 2 }, facing: b.facing, vy: 0 }).y;
  s.off = Math.abs(rest - at.y);
  // Asked every other step.
  return soften(streetRest(s.stood, rest, 1000 / 30, false) - at.y);
}

/** The screens the layers' share of the vertical is checked at (order 81): a phone upright and on its side. */
const DEPTH_AT = new Set(["390x844@3", "844x390@3"]);

/**
 * The phones the pictures stand for (order 84, `tools/shots.ts`'s `PHONES`), upright, with no notch: where ADR 0008's promise is held on
 * the snappy body's walk (`fair`). Each at the page's own view (`MIN_WIDTH`) 235, 217 and 218 art pixels across; a closer level's (order 130) 196, 181 and 182.
 */
export const PROMISE_PHONES: [number, number, number][] = [
  [390, 844, 3],
  [360, 800, 3],
  [412, 915, 2.625]
];

/** One phone's watch of every enemy along the walk: when each was first in view, how long it has been in view, when it first came near him. */
interface Watch {
  s: Shot;
  seen: Map<number, number>;
  since: Map<number, number>;
  near: Set<number>;
  /** Where he and it were when it first came into view (art px, rounded), for the record. */
  where: Map<number, string>;
  /** What came near him within a second but was in view from his first step (the level's, not the view's). */
  start: string[];
  /** The least lead of anything that came near him (steps from first in view), and of a throw (steps in view before it), with where. */
  least: { near: [number, string]; throw: [number, string] };
}

/** Its box wholly (or, `half`, at least its middle) in the view, below the bar. */
function inView(s: Shot, b: { x: number; y: number; w: number; h: number }, half = false): boolean {
  const c = s.cam!;
  const top = c.y + s.bar;
  if (half) {
    const mx = b.x + b.w / 2;
    const my = b.y + b.h / 2;
    return mx >= c.x && mx <= c.x + s.view.w && my >= top && my <= c.y + s.view.h;
  }
  return b.x >= c.x && b.x + b.w <= c.x + s.view.w && b.y >= top && b.y + b.h <= c.y + s.view.h;
}
const boxOf = (e: Enemy) => ({ x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h });

/**
 * ADR 0008's promise on one phone, one step (order 84): anything that comes within a tile of him was in view (its middle) a second (60
 * steps) or more before; a thrower that throws at him is wholly in view as it throws, and was in view through its wind-up (a second).
 */
/** True while feel's file draws an arrow at the screen's edge for `e` (`arrowFor`, order 23); `old`, as it did before order 84. */
function arrowed(s: Shot, p: Play, e: Enemy, old = false): boolean {
  if (p.def.underground) return false;
  const [x, y] = [Math.floor(s.cam!.x), Math.floor(s.cam!.y)];
  if (!old) return arrowFor(e, x, y, s.view.w, s.view.h, s.lead.run, p.body.x + PLAYER.w / 2) !== 0;
  if (!e.alive || e.calm || (e.def.kind !== "thrower" && e.def.kind !== "flyer")) return false;
  const off = Math.max(x - e.x, e.x - (x + s.view.w));
  if (off <= 0 || e.y < y + 8 || e.y > y + s.view.h - 8) return false;
  const dir = e.x > x + s.view.w ? 1 : -1;
  const closing = Math.max(0, p.body.vx * dir) + (e.def.kind === "flyer" && e.dir === -dir ? e.def.speed ?? 0.5 : 0);
  return off <= closing * 60 && off <= 6 * TILE;
}

function watchStep(w: Watch, p: Play, thrown: number[], n: number, faults: string[], old = false) {
  const b = p.body;
  p.enemies.forEach((e, i) => {
    // A calm one (a guard still stone, a swan at peace) is drawn as it is and counts as seen; it cannot reach him or throw.
    if (!e.alive) return w.since.delete(i);
    const box = boxOf(e);
    const shown = inView(w.s, box, true);
    if (shown && !w.seen.has(i)) w.seen.set(i, n), w.where.set(i, `him ${Math.round(b.x)},${Math.round(b.y)} it ${Math.round(e.x)},${Math.round(e.y)}`);
    // A thrower is told of from when it is in view or its arrow is at the screen's edge (order 23), as feel's file draws it.
    if (shown || arrowed(w.s, p, e, old)) {
      if (!w.since.has(i)) w.since.set(i, n);
    } else w.since.delete(i);
    const touch = enemyBox(e, p.t);
    if (!touch || w.near.has(i)) return;
    const gx = Math.max(touch.x - (b.x + PLAYER.w), b.x - (touch.x + touch.w));
    const gy = Math.max(touch.y - (b.y + PLAYER.h), b.y - (touch.y + touch.h));
    if (gx > TILE || gy > TILE) return;
    w.near.add(i);
    const lead = w.seen.has(i) ? n - w.seen.get(i)! : -1;
    const at = `${e.def.look} (${e.def.kind}, column ${e.def.c}) at step ${n}`;
    // In view from his first step: as early as any view could show it (where it stands is the level's, ADR 0008's rule for a start).
    if (lead < 60 && w.seen.get(i) === 0) return void w.start.push(`${at}, in view from his first step`);
    if (lead < w.least.near[0]) w.least.near = [lead, at];
    if (lead < 60) faults.push(`${w.s.name}: ${at} came within a tile of him ${lead < 0 ? "never seen" : `${lead} steps after it was first in view (${w.where.get(i)})`}`);
  });
  for (const i of thrown) {
    const e = p.enemies[i];
    const at = `${e.def.look} (thrower, column ${e.def.c}) at step ${n}`;
    const held = w.since.has(i) ? n - w.since.get(i)! : -1;
    if (held < w.least.throw[0]) w.least.throw = [held, at];
    if (!inView(w.s, boxOf(e))) faults.push(`${w.s.name}: ${at} threw from off screen`);
    else if (held < WINDUP) faults.push(`${w.s.name}: ${at} threw ${held} steps after it came into view`);
  }
}

/** What one level's walk found: whether the route got to its end, and each kind of fault (none wanted). */
export interface Walked {
  id: string;
  ended: boolean;
  bad: string[];
  words: string[];
  trees: string[];
  talk: string[];
  /** Screens on which the camera rose too far for the buttons, or jolted. */
  lifts: string[];
  /** Where the near band (order 81) lay over something he must read, or over its room. */
  band: string[];
  /** Where a mote of the air in front of the lane (order 86) lay over him, the stretch he reads, or something he must read. */
  air: string[];
  /** Where a layer's share of the vertical (order 81) opened a hole the view had not had, at the camera's highest and lowest. */
  gaps: string[];
  /** The camera's highest and lowest, and how far it rose over the street at most, at those screens (for the record). */
  depth: string[];
  /** Where ADR 0008's promise did not hold on the three phones upright (order 84; the snappy walk only), and its least margins. */
  fair: string[];
  margins: string[];
}

/**
 * One level's walk along its scripted route at every screen (order 21's, with what orders 60 to 65 added to it), with the classic body
 * on the classic route; `feel` the snappy body (order 75), on its own route where the level has one (`SNAPPY_OWN`), the camera's
 * checks alone (the words, the trees and the talk panel are where they are whichever body walks; order 74 measured it so by hand).
 */
export async function walkLevel(id: string, feel: Feel = CLASSIC): Promise<Walked> {
  const def = await loadLevel(id);
  const i0 = id === "encore" ? ORDER.length : ORDER.indexOf(id);
  const p = newPlay(def, { pole: i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: i0 > ORDER.indexOf("bygdoy"), feel });
  const snappy = feel === SNAPPY;
  const pilot = autopilot((snappy ? ROUTES.SNAPPY_OWN[id] : undefined) ?? (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
  const all = shots(!!def.closer);
  const bad: string[] = [];
  // The words (order 60): each fault once, by where and what.
  const wordy = all.filter((s) => WORDS_AT.has(s.name.split(" ")[0]));
  const words = new Set<string>();
  const check = (s: Shot, what: string, cam: { x: number; y: number }, b: Said, him: { x: number; y: number; facing: number }) => {
    const plates = platesOf(s, cam, b, him, buttons(s, p));
    const f = wordFaults(s, plates, buttons(s, p), himBox(s, cam, him));
    if (f.length && words.size < 8) words.add(`${s.name}, ${what}: "${b.lines[0]}" ${f[0]}${process.env.DBG ? ` ${JSON.stringify({ plates: plates.map((q) => [q.x0, q.y0, q.x1, q.y1].map(Math.round)), him: Object.values(himBox(s, cam, him)).map(Math.round) })}` : ""}`);
  };
  let line: { key: string; lines: string[][]; until: number } | null = null;
  let gift = -Infinity;
  let every = false;
  // Akerselva's bank trees (order 64), once a view's width without a notch: the notch moves the camera's top, not where it is across.
  const banks = id === "akerselva" && !snappy ? new Map<string, Map<number, BankTree & { drawn: boolean }>>() : null;
  const wide = new Set<number>();
  const treeShots = new Set(all.filter((s) => !s.name.includes(" ") && !wide.has(s.view.w) && wide.add(s.view.w)).map((s) => s.name));
  const trees: string[] = [];
  // The encore's talk panel (order 65), at its sizes, with a notch and without.
  const panelShots = id === "encore" && !snappy ? all.filter((s) => PANEL_AT.has(s.name.split(" ")[0])) : [];
  const panels = new Map<string, PanelWatch>();
  const talk: string[] = [];
  // The near band (order 81), on the classic walk; and the camera's highest and lowest at two screens, and where it rose most.
  const band = snappy ? undefined : def.art.band ?? (id === "langkaia" ? LANGKAIA_BAND : undefined);
  const extremes = new Map<string, { s: Shot; high: Camera; low: Camera; most: Camera; off: number }>();
  const bands: string[] = [];
  // The air in front of the lane (order 86), on the classic walk; and the kit's snow where it falls (order 96).
  const air = snappy ? undefined : def.art.air ?? (id === "langkaia" ? LANGKAIA_AIR : undefined);
  const snowy = !snappy && (def.sky === "winter" || def.sky === "winterday" || id === "langkaia");
  const airs: string[] = [];
  // ADR 0008's promise on the three phones upright (order 84), with the page's body.
  const watches: Watch[] = snappy ? PROMISE_PHONES.map(([w, h, d]) => ({ s: shotOf(w, h, d, "", NONE, !!def.closer), seen: new Map(), since: new Map(), near: new Set(), where: new Map(), start: [], least: { near: [Infinity, ""], throw: [Infinity, ""] } })) : [];
  const fair: string[] = [];
  for (let n = 0; n < 60 * 400 && p.runeAt === null && p.run.state !== "done"; n++) {
    const k = pilot(p);
    if (!k) break;
    const ev = stepPlay(p, k);
    for (const w of watches) {
      look(w.s, p);
      watchStep(w, p, ev.thrown, n, fair);
    }
    const banded = band && n % 3 === 0;
    // Views of one size at one camera find the same (the notched and the plain often stand alike): once a step each.
    const met = new Map<string, string[]>();
    for (const s of all) {
      const deep = !snappy && DEPTH_AT.has(s.name);
      const r = look(s, p, deep ? DEEP : PAGE);
      if (deep && n % 2 === 0) {
        const rise = riseOf(s, p);
        const c: Camera = { x: s.cam!.x, y: s.cam!.y, rise, him: { x: p.body.x + PLAYER.w / 2, y: s.stands } };
        const e = extremes.get(s.name) ?? { s, high: c, low: c, most: c, off: 0 };
        if (c.y < e.high.y) e.high = c;
        if (c.y > e.low.y) e.low = c;
        if (s.off > e.off) (e.most = c), (e.off = s.off);
        extremes.set(s.name, e);
      }
      if ((air?.near || snowy) && n % 3 === 0 && airs.length < 8) for (const f of airFaults(s, p, air, false, snowy)) if (airs.length < 8 && !airs.some((b) => b.endsWith(f))) airs.push(`${s.name}, step ${n}: ${f}`);
      if (banded && bands.length < 8) {
        const key = `${s.cam!.x} ${s.cam!.y} ${s.view.w} ${s.view.h}`;
        let found = met.get(key);
        if (!found) met.set(key, (found = bandFaults(s, p, band)));
        for (const f of found) if (bands.length < 8 && !bands.some((b) => b.endsWith(f))) bands.push(`${s.name}, step ${n}: ${f}`);
      }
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
    if (snappy) continue;
    // What speaks now, as the page picks it: a boss's line; his own words as the shield is given. (A sign's words: `game/readwalk.ts`.)
    // Where a boss first speaks, every line of its words (but the encore's shouts, which are its music's).
    const all_ = line && !every ? Object.entries(p.def.bossWords ?? {}).filter(([key]) => !/^shout/.test(key)) : [];
    if (line) every = true;
    // Every sixth step while a boss speaks or the shield is given (each shows for seconds; the camera eases).
    if (!all_.length && n % 6) continue;
    for (const s of wordy) {
      const cam = s.cam!;
      if (line)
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
  // He is never pushed up so far that he is near the bar: at most half the view's height. And the camera eases there:
  // in no frame does it move more than 24 CSS pixels beyond where it would have gone without the buttons, with a notch
  // too (order 37: on its side with a notch, where the pad stands further in, a turn beside a button jumped it up to
  // 76 px; the camera now makes room for the ground ahead either way before he turns, and the most is 12).
  // Nor does it ease up or down more than 24 CSS pixels in a frame (order 75: upright at Holmenkollen the level's floor drops for a
  // one-tile gap and rises past the gully the cannon throws him over, and the ease's first frame went 26 to 30 px).
  const lifts: string[] = [];
  for (const s of all) {
    if (!(s.lift < (s.view.h * s.unit) / 2)) lifts.push(`${s.name}: lifted ${s.lift.toFixed(1)} px`);
    if (!(s.jolt <= 24)) lifts.push(`${s.name}: a jolt of ${s.jolt.toFixed(1)} px`);
    if (!(s.move <= 24 + 1e-9)) lifts.push(`${s.name}: a move of ${s.move.toFixed(1)} px up or down in a frame`);
  }
  // Order 81: at the camera's highest, its lowest and where it stood furthest from its rest, the layers' share of the vertical opens no
  // hole the view had not had without it.
  const gaps: string[] = [];
  const depth: string[] = [];
  for (const [name, e] of extremes) {
    depth.push(`${name}: camera y ${Math.round(e.high.y)} to ${Math.round(e.low.y)}, rise ${Math.round(e.high.rise)} at the highest, ${Math.round(e.low.rise)} at the lowest, ${Math.round(e.most.rise)} at most`);
    const done = new Set<Camera>();
    for (const [what, c] of [["highest", e.high], ["lowest", e.low], ["furthest from rest", e.most]] as const) {
      // A camera that is two of them (its highest where it rose most) once.
      if (done.has(c)) continue;
      done.add(c);
      const found = gapsAt(def, p.map, e.s.view, c);
      if (found.length) gaps.push(`${name}, the camera at its ${what} (${Math.round(c.x)}, ${Math.round(c.y)}, rise ${Math.round(c.rise)}): ${found.slice(0, 3).join("; ")}`);
    }
  }
  const margins = watches.map((w) => `${w.s.name} (${w.s.view.w} across): the least lead of what came near him ${w.least.near[0]} steps (${w.least.near[1] || "none"}); of a throw ${w.least.throw[0]} (${w.least.throw[1] || "none"})${w.start.length ? `; in view from the start: ${w.start.join("; ")}` : ""}`);
  return { id, ended: id === "encore" ? p.run.state === "done" : p.runeAt !== null, bad, words: [...words], trees, talk, lifts, band: bands, air: airs, gaps, depth, fair, margins };
}

/**
 * ADR 0008's promise alone along a level's route with the snappy body (order 84's tools: `apps/viking/tools/review/o84/`): the faults and
 * least margins on each phone (`[w, h, dpr]`, upright unless given otherwise), with the level drawn `closer` or not (its own if not said) and the camera leading as
 * `how` says. The suite asks `walkLevel`; this is for a before and an after side by side.
 */
export async function promiseWalk(id: string, phones: [number, number, number][] = PROMISE_PHONES, closer?: boolean, how: How = PAGE): Promise<{ fair: string[]; margins: string[]; pad: string[] }> {
  const def = await loadLevel(id);
  const i0 = id === "encore" ? ORDER.length : ORDER.indexOf(id);
  const p = newPlay(def, { pole: i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: i0 > ORDER.indexOf("bygdoy"), feel: SNAPPY });
  const pilot = autopilot(ROUTES.SNAPPY_OWN[id] ?? (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
  const watches: Watch[] = phones.map(([w, h, d]) => ({ s: shotOf(w, h, d, "", NONE, closer ?? !!def.closer), seen: new Map(), since: new Map(), near: new Set(), where: new Map(), start: [], least: { near: [Infinity, ""], throw: [Infinity, ""] } }));
  const fair: string[] = [];
  const pad = watches.map(() => ({ under: 0, lifted: 0, most: 0, steps: 0, edge: 0, near: 0, still: 0, stillEdge: 0 }));
  for (let n = 0; n < 60 * 400 && p.runeAt === null && p.run.state !== "done"; n++) {
    const k = pilot(p);
    if (!k) break;
    const ev = stepPlay(p, k);
    watches.forEach((w, i) => {
      const r = look(w.s, p, how);
      watchStep(w, p, ev.thrown, n, fair, !how.lead);
      pad[i].steps++;
      if (!r.clear) pad[i].under++;
      if (r.lift > 0.5) pad[i].lifted++;
      pad[i].most = Math.max(pad[i].most, r.lift);
      const hx = p.body.x + PLAYER.w / 2 - w.s.cam!.x;
      const side = Math.min(hx, w.s.view.w - hx);
      if (side < 16) pad[i].edge++;
      if (side < 40) pad[i].near++;
      if (Math.abs(p.body.vx) < 0.3 && p.body.onGround) {
        pad[i].still++;
        if (side < 16) pad[i].stillEdge++;
      }
    });
  }
  return { fair, pad: watches.map((w, i) => `${w.s.name}: him and the ground ahead under a button at ${pad[i].under} of ${pad[i].steps} steps; the view lifted for the pad at ${pad[i].lifted}, at most ${pad[i].most.toFixed(1)} CSS px; his middle under 16 art px from the view's side at ${pad[i].edge}, under 40 at ${pad[i].near}; still on the ground at ${pad[i].still}, of them under 16 from the side at ${pad[i].stillEdge}`), margins: watches.map((w) => `${w.s.name} (${w.s.view.w} across): the least lead of what came near him ${w.least.near[0]} steps (${w.least.near[1] || "none"}); of a throw ${w.least.throw[0]} (${w.least.throw[1] || "none"})${w.start.length ? `; in view from the start: ${w.start.join("; ")}` : ""}`) };
}


/** One phone's two views of the same walk (order 130): the page's own and the closer one, step by step. */
interface Pair {
  own: Shot;
  near: Shot;
  /** The views' top left at every step, own then near, x then y. */
  at: number[];
}
/** A landing the closer view shows later than the page's own: steps in view before he left the ground for it, and what he had seen of it before. */
interface Later {
  before: number;
  had: number;
  out: number;
  said: string;
}
/** What one closer phone's walk came to against the page's own width there. */
export interface Sight {
  phone: string;
  across: [number, number];
  /** The px ahead of him at a full run (he has gone one way half a second or more), the least and the mean of each; and the worst shortfall. */
  run: { least: [number, number]; mean: [number, number]; short: number; steps: number; where: string; places: string[] };
  /** The same standing on the ground, and a quarter and three quarters of a second after a turn (the least). */
  still: { least: [number, number]; short: number; where: string };
  turn: { quarter: [number, number]; late: [number, number] };
  /** Steps his middle is within 16 and 40 px of the view's side. */
  side: { at16: [number, number]; at40: [number, number]; still16: [number, number] };
  /** The camera's fastest step across and up or down, and the largest change of its speed across from one step to the next, art px. */
  pace: { x: [number, number]; y: [number, number]; change: [number, number]; where: string };
  /** Where he landed: how many, how many were seen later than in the page's own view, and each of those. */
  land: { all: number; later: Later[]; least: [number, number]; below: [number, number] };
}

/**
 * Order 130's walk (ADR 0109): one level's route with the page's body, on each phone with the page's own view and with the closer one side by
 * side. What it asks: at a full run he sees as far ahead; what he lands on was in view (under the bar, over the pad's bottom row) as many
 * steps before he landed, or a second and a half; and how the camera moves.
 */
export async function sightWalk(id: string, phones: [number, number, number][] = PROMISE_PHONES): Promise<Sight[]> {
  const def = await loadLevel(id);
  const i0 = id === "encore" ? ORDER.length : ORDER.indexOf(id);
  const p = newPlay(def, { pole: i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: i0 > ORDER.indexOf("bygdoy"), feel: SNAPPY });
  const pilot = autopilot(ROUTES.SNAPPY_OWN[id] ?? (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
  const pairs: Pair[] = phones.map(([w, h, d]) => ({ own: shotOf(w, h, d, "", NONE, false), near: shotOf(w, h, d, "", NONE, true), at: [] }));
  // Him at every step: x, y, his speed across, whether he stands, his facing.
  const him: number[] = [];
  const lands: { n: number; x: number; y: number }[] = [];
  let air = 0;
  for (let n = 0; n < 60 * 400 && p.runeAt === null && p.run.state !== "done"; n++) {
    const k = pilot(p);
    if (!k) break;
    stepPlay(p, k);
    const b = p.body;
    him.push(b.x, b.y, b.vx, b.onGround ? 1 : 0, b.facing);
    // He lands after six steps or more in the air: where his feet are then.
    if (b.onGround && air >= 6) lands.push({ n, x: b.x + PLAYER.w / 2, y: b.y + PLAYER.h });
    air = b.onGround ? 0 : air + 1;
    for (const q of pairs) {
      look(q.own, p);
      look(q.near, p);
      q.at.push(q.own.cam!.x, q.own.cam!.y, q.near.cam!.x, q.near.cam!.y);
    }
  }
  const steps = him.length / 5;
  return pairs.map((q) => {
    const views = [q.own, q.near] as const;
    const cam = (v: number, n: number) => ({ x: q.at[n * 4 + v * 2], y: q.at[n * 4 + v * 2 + 1] });
    const hx = (n: number) => him[n * 5] + PLAYER.w / 2;
    const ahead = (v: number, n: number) => (him[n * 5 + 4] > 0 ? cam(v, n).x + views[v].view.w - hx(n) : hx(n) - cam(v, n).x);
    const least = (list: number[], v: number) => list.reduce((m, n) => Math.min(m, ahead(v, n)), Infinity);
    const mean = (list: number[], v: number) => list.reduce((m, n) => m + ahead(v, n), 0) / Math.max(1, list.length);
    const running: number[] = [];
    const still: number[] = [];
    const quarter: number[] = [];
    const late: number[] = [];
    let since = 999;
    let fast = 0;
    for (let n = 1; n < steps; n++) {
      since = him[n * 5 + 4] !== him[n * 5 - 1] ? 0 : since + 1;
      if (since === 15) quarter.push(n);
      if (since === 45) late.push(n);
      // At a full run: held a third of a second, and a second since he turned.
      fast = Math.abs(him[n * 5 + 2]) >= SNAPPY.move.run - 0.05 ? fast + 1 : 0;
      if (fast >= 20 && since >= 60) running.push(n);
      if (Math.abs(him[n * 5 + 2]) < 0.05 && him[n * 5 + 3] && since >= 60) still.push(n);
    }
    // Short of the page's own view, but no more than what that shows with nothing about (its lean toward a threat far ahead is more than he sees
    // on a plain street; a threat's own second is ADR 0008's, asked above).
    const plain = (n: number) => q.own.view.w / 2 + LOOK_AHEAD + Math.abs(him[n * 5 + 2]) * AHEAD_STEPS;
    const shortAt = (n: number) => Math.min(plain(n), ahead(0, n)) - ahead(1, n);
    const worst = (list: number[]) => list.reduce((m, n) => (shortAt(n) > shortAt(m) ? n : m), list[0] ?? 1);
    const places: string[] = [];
    let from = -1;
    let deep = 0;
    running.forEach((n, i) => {
      if (shortAt(n) > 1 && from < 0) (from = n), (deep = 0);
      if (from >= 0) deep = Math.max(deep, shortAt(n));
      if (from >= 0 && (shortAt(n) <= 1 || running[i + 1] !== n + 1)) places.push(`steps ${from} to ${n}, column ${Math.round(hx(from) / TILE)}: ${deep.toFixed(0)} px`), (from = -1);
    });
    const count = (v: number, px: number, only?: number[]) => (only ?? [...Array(steps).keys()]).filter((n) => Math.min(hx(n) - cam(v, n).x, cam(v, n).x + views[v].view.w - hx(n)) < px).length;
    const pace = (v: number) => {
      const m = { x: 0, y: 0, change: 0, at: 0 };
      let put = -99;
      for (let n = 2; n < steps; n++) {
        // Put somewhere at once (a door, a lost life), the camera comes after him: not a pace.
        if (Math.abs(him[n * 5] - him[n * 5 - 5]) > 8) put = n;
        if (n - put < 60) continue;
        const [a, b, c] = [cam(v, n), cam(v, n - 1), cam(v, n - 2)];
        if (Math.abs(a.x - b.x) > m.x) [m.x, m.at] = [Math.abs(a.x - b.x), n];
        m.y = Math.max(m.y, Math.abs(a.y - b.y));
        m.change = Math.max(m.change, Math.abs(a.x - 2 * b.x + c.x));
      }
      return m;
    };
    const [po, pn] = [pace(0), pace(1)];
    // How many steps running up to his landing the place he lands on had been in view.
    const inView = (v: number, l: { x: number; y: number }, n: number) => {
      const s = views[v];
      const c = cam(v, n);
      const row = Math.min(s.slots.move.y, s.slots.jump.y) / s.unit;
      return l.x >= c.x + 2 && l.x <= c.x + s.view.w - 2 && l.y - 2 >= c.y + s.bar && l.y + 2 <= c.y + row;
    };
    const seenFor = (v: number, l: { n: number; x: number; y: number }, seen = true, from = l.n) => {
      let k = 0;
      while (from - k >= 0 && k < 600 && inView(v, l, from - k) === seen) k++;
      return k;
    };
    const later: Later[] = [];
    const seen: [number, number] = [Infinity, Infinity];
    const below: [number, number] = [Infinity, Infinity];
    for (const l of lands) {
      const [a, b] = [seenFor(0, l), seenFor(1, l)];
      seen[0] = Math.min(seen[0], a);
      seen[1] = Math.min(seen[1], b);
      // The step he left the ground for it, and how long before that it was in view (minus: he was in the air already as it came).
      let n = l.n - 1;
      while (n > 0 && !him[n * 5 + 3]) n--;
      const before = b - (l.n - n);
      if (b < a && b < 90) {
        // A place he had passed: how long it was out of the closer view before this, and how long in it before that.
        const out = seenFor(1, l, false, l.n - b);
        const had = seenFor(1, l, true, l.n - b - out);
        const where = `column ${Math.round(l.x / TILE)} row ${Math.round(l.y / TILE)}`;
        later.push({ before, had, out, said: `step ${l.n}, ${where}: ${a} to ${b}, ${before} before he left the ground (${a - (l.n - n)})${had ? `, after ${had} in view and ${out} out of it` : ""}` });
      }
      // The rows in view below him, over the pad's row, as he left the ground for it.
      if (l.y > him[n * 5 + 1] + PLAYER.h + 8)
        views.forEach((s, v) => (below[v] = Math.min(below[v], cam(v, n).y + Math.min(s.slots.move.y, s.slots.jump.y) / s.unit - him[n * 5 + 1] - PLAYER.h)));
    }
    const wr = worst(running);
    const ws = worst(still);
    return {
      phone: q.own.name,
      across: [q.own.view.w, q.near.view.w],
      run: { least: [least(running, 0), least(running, 1)], mean: [mean(running, 0), mean(running, 1)], short: running.length ? shortAt(wr) : 0, steps: running.length, where: `step ${wr}, column ${Math.round(hx(wr) / TILE)}`, places },
      still: { least: [least(still, 0), least(still, 1)], short: still.length ? shortAt(ws) : 0, where: `step ${ws}, column ${Math.round(hx(ws) / TILE)}` },
      turn: { quarter: [least(quarter, 0), least(quarter, 1)], late: [least(late, 0), least(late, 1)] },
      side: { at16: [count(0, 16), count(1, 16)], at40: [count(0, 40), count(1, 40)], still16: [count(0, 16, still), count(1, 16, still)] },
      pace: { x: [po.x, pn.x], y: [po.y, pn.y], change: [po.change, pn.change], where: `step ${pn.at}, column ${Math.round(hx(pn.at) / TILE)}` },
      land: { all: lands.length, later, least: seen, below }
    };
  });
}

/**
 * Where the view ends ahead of him as a level opens, art px from him, in the page's own view and in the closer one (order 130): there the page's
 * own is held at the world's edge and shows more ahead than his lead alone would. `behind`: what the closer one leaves him behind. `far`: how
 * much nearer (over nought: farther from) the view's side to the right a thing on a far layer at that depth stands in the closer one.
 */
export async function opens(id: string, phones: [number, number, number][] = PROMISE_PHONES): Promise<{ phone: string; own: number; near: number; behind: number; far: (f: number) => number }[]> {
  const p = newPlay(await loadLevel(id), { feel: SNAPPY });
  return phones.map(([w, h, d]) => {
    let behind = 0;
    const at: { w: number; mid: number }[] = [];
    const [own, near] = [false, true].map((closer) => {
      const s = shotOf(w, h, d, "", NONE, closer);
      look(s, p);
      const x = p.body.x + PLAYER.w / 2 - s.cam!.x;
      const ahead = p.body.facing > 0 ? s.view.w - x : x;
      behind = s.view.w - ahead;
      at.push({ w: s.view.w, mid: s.cam!.x + s.view.w / 2 });
      return ahead;
    });
    return { phone: `${w}x${h}@${d}`, own, near, behind, far: (f) => (at[1].w - at[0].w) / 2 + (at[1].mid - at[0].mid) * f };
  });
}

/**
 * The camera put on him at once all along a level's route, every tenth step, as a page that changes its size in the middle of a run does it
 * (order 130: a browser's bars going away): how near his middle comes to a side of the closer view (or the page's own) at the least, art px.
 */
export async function putOnHim(id: string, [w, h, d]: [number, number, number], closer = true): Promise<{ least: number; where: string }> {
  const def = await loadLevel(id);
  const p = newPlay(def, { pole: ORDER.indexOf(id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: ORDER.indexOf(id) > ORDER.indexOf("bygdoy"), feel: SNAPPY });
  const pilot = autopilot(ROUTES.SNAPPY_OWN[id] ?? (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
  const out = { least: Infinity, where: "" };
  for (let n = 0; n < 60 * 400 && p.runeAt === null; n++) {
    const k = pilot(p);
    if (!k) break;
    const was = p.body.x;
    stepPlay(p, k);
    if (n % 10) continue;
    const s = shotOf(w, h, d, "", NONE, closer);
    s.px = was;
    look(s, p);
    // The level's own ends are the view's: he is as near them as he goes.
    if (s.cam!.x <= 0 || s.cam!.x + s.view.w >= p.map.width) continue;
    const x = p.body.x + PLAYER.w / 2 - s.cam!.x;
    const side = Math.min(x, s.view.w - x);
    if (side < out.least) [out.least, out.where] = [side, `step ${n}, column ${Math.floor(p.body.x / TILE)}`];
  }
  return out;
}

/**
 * Every edge of a level's own ground he can stand at (order 130, off the route too): whether what he would land on over it, up to three columns
 * out, is in view as he stands there, over the pad's bottom row, in the page's own view and in the closer one; `only` those the closer one alone
 * does not show, by more than one of the two pixels asked for under it.
 */
export async function dropsSeen(id: string, phones: [number, number, number][] = PROMISE_PHONES): Promise<{ phone: string; edges: number; own: number; near: number; only: string[] }[]> {
  const def = await loadLevel(id);
  const p = newPlay(def, { feel: SNAPPY });
  const map = p.map;
  const top = (c: number, r: number) => (map.isSolid(c, r) || map.isOneWay(c, r)) && !map.isSolid(c, r - 1) && !map.isSolid(c, r - 2);
  const edges: { x: number; y: number; dir: 1 | -1; to: number; at: number }[] = [];
  for (let c = 1; c < map.cols - 1; c++)
    for (let r = 2; r < map.rows; r++)
      for (const dir of [1, -1] as const) {
        if (!top(c, r) || top(c + dir, r) || top(c + dir, r + 1) || map.isSolid(c + dir, r - 1) || map.isSolid(c + dir, r) || map.isSolid(c + dir, r - 2)) continue;
        for (const out of [1, 3]) {
          const x = (c + dir * out) * TILE + TILE / 2;
          const to = map.surfaceBelow(x, r * TILE + 4);
          if (to !== null && to > r * TILE + TILE) edges.push({ x: c * TILE + TILE / 2, y: r * TILE, dir, to, at: x });
        }
      }
  return phones.map(([w, h, d]) => {
    const short: number[] = [];
    const seen = [false, true].map((closer) => {
      const s = shotOf(w, h, d, "", NONE, closer);
      const row = Math.min(s.slots.move.y, s.slots.jump.y) / s.unit;
      return edges.map((e, i) => (short[i] = e.to + 2 - row - snapped(s, p, { x: e.x - PLAYER.w / 2, y: e.y - PLAYER.h, facing: e.dir }).y) <= 0);
    });
    const only = [...new Set(edges.flatMap((e, i) => (seen[0][i] && !seen[1][i] && short[i] > 1 ? [`column ${Math.floor(e.x / TILE)} row ${e.y / TILE} to ${Math.round(e.to / TILE)} (${short[i].toFixed(0)} px)`] : [])))];
    return { phone: `${w}x${h}@${d}`, edges: edges.length, own: seen[0].filter((x) => !x).length, near: seen[1].filter((x) => !x).length, only };
  });
}
