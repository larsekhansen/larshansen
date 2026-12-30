import type { Action, Input } from "@larshansen/pixelkit/input";
import type { Lang } from "@larshansen/pixelkit/i18n";
import { view } from "@larshansen/pixelkit/paint";
import { safeSides, sx, sy, unit } from "@larshansen/pixelkit/text";
import type { Bounds, Focus } from "@larshansen/pixelkit/camera";
import { aheadOf, roomy } from "../game/frame";
import { DASH_REST, type Play } from "../game/play";
import { ROWS, inkOf, inkRows, width } from "./letters";

// The touch pad, in the hand (order 21, ADR 0043). A chunk of its own, fetched on a touch screen only.
//
// The buttons lie over the picture, see-through, in the corners a thumb reaches: left and right one wide pad
// on the left that a thumb slides across without lifting; jump the biggest and lowest on the right, the dash to
// its left; and one slot that says what up or down does here (Go in at a door, Sit at a bench, Shield where he
// has it, Duck on the sledge; Go in, dimmed, where there is nothing to do), over the move pad upright and over
// the jump on its side. Every
// one is at least 56 x 56 CSS pixels with 8 or more between, inside the safe areas. The camera keeps him, the
// two tiles under him and six ahead out from under them (`roomFor` in `game/frame.ts`).
//
// Each finger is followed on its own: a finger holds the control it went down on while it is over it, and lets
// go of it when it slides off or lifts; on the move pad the half it is over says left or right. A control is
// held while any finger holds it, so a second finger never cancels the first, and lifting one never lets go of
// the other's. The screen turning, the page losing focus or being hidden lets go of everything.

export type Control = "move" | "enter" | "dash" | "shield" | "jump";
export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}
export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/** Sizes in CSS pixels: none under 56, the jump the biggest. The way in and the shield share a slot. */
export const SIZE = { move: { w: 156, h: 72 }, enter: { w: 70, h: 66 }, dash: { w: 66, h: 66 }, shield: { w: 70, h: 66 }, jump: { w: 88, h: 88 } } as const;
/** From the safe area's edge, and between two controls. */
export const EDGE = 12;
export const GAP = 10;

/**
 * Where each control goes on a screen `w` x `h` (CSS pixels) with these safe-area insets. The same slots
 * whatever is shown, so a thumb finds a button where it was: the move pad alone in the bottom left corner; the
 * jump in the bottom right corner, the dash to its left a little higher (the jump is the lowest), and the slot
 * above the jump, which the way in and the shield share (one of them shown at a time).
 */
export function padLayout(w: number, h: number, safe: Insets, mirrored = false): Record<Control, Rect> {
  const left = safe.left + EDGE;
  const right = w - safe.right - EDGE;
  const bottom = h - safe.bottom - EDGE;
  // On its side a little narrower: there his six tiles ahead, the way he faces, come nearer the screen's sides.
  const move = { x: left, y: bottom - SIZE.move.h, ...SIZE.move, w: h > w ? SIZE.move.w : SIZE.move.w - 20 };
  const jump = { x: right - SIZE.jump.w, y: bottom - SIZE.jump.h, ...SIZE.jump };
  const dash = { x: jump.x - GAP - SIZE.dash.w, y: bottom - 24 - SIZE.dash.h, ...SIZE.dash };
  // Upright, over the move pad: the left thumb walks, or (where he cannot walk: the shield up, the sledge, a door)
  // does up and down. On its side, over the jump: there a slot over the move pad stands where he starts a level. Mirrored on its side
  // (order 102, ADR 0084, #347) over the move pad again, which then stands at the right: over the jump, at the left, it was where he
  // starts a level, and the camera lifted the view by more than half the screen there. The slot is at the right on its side either way.
  const up = h > w || mirrored ? { x: left, y: move.y - GAP - SIZE.shield.h, ...SIZE.shield } : { x: jump.x + (SIZE.jump.w - SIZE.shield.w) / 2, y: jump.y - GAP - SIZE.shield.h, ...SIZE.shield };
  const slots = { move, enter: up, dash, shield: { ...up }, jump };
  // Mirrored (order 97, ADR 0079, #295): the move pad under the right thumb, the buttons under the left, each turned over the middle of
  // the screen's safe width, so each keeps its edge's distance (the notch's side included) and its size.
  if (mirrored) for (const r of Object.values(slots)) r.x = left + right - r.x - r.w;
  return slots;
}

/** What each control holds. The move pad is two: left over its left half, right over its right. */
const ACTION: Record<Exclude<Control, "move">, Action> = { enter: "enter", dash: "dash", shield: "down", jump: "jump" };

/*
 * The thumb's rules (order 87, ADR 0069), in CSS pixels. Forgiving where the thumb drifts, strict where it only passes over:
 *
 * - A finger takes the control it goes down on. On no control but within `CATCH` of the move pad, it takes the move pad (a thumb
 *   that misses the pad by a little walks, and does not send him off to where it landed).
 * - The move pad: where a finger lands, the side of the pad's drawn middle is where he walks, as before; within `DEAD` either side of
 *   the line between the arrows he stands (a resting thumb does not walk him). From there on (order 97, ADR 0079) the middle is the
 *   finger's own and follows it: it trails the thumb by no more than `TRAIL`, so wherever the thumb has drifted a slide back of
 *   `TRAIL - DEAD` stands him and of more than `TRAIL + DEAD` turns him; and between a press of left and one of right the thumb has always moved
 *   more than `2 * DEAD` (a resting thumb never flickers between them). The finger keeps the pad wherever it drifts until it lifts or
 *   goes more than `SLACK` outside it, and then he stops; back on the pad (or within `CATCH` of it) it walks again, from the drawn middle.
 * - A button keeps its finger until it lifts or goes more than `HOLD` outside it: a thumb that rolls off the jump at the top of a
 *   jump does not cut it, nor does one that rolls off the shield drop it. Back on the button itself it holds again.
 * - Dash and Jump are one pair under the right thumb: a finger on one that slides `DEEP` inside the other presses the other and lets
 *   go of the first (dash, then jump, without lifting; and jump, then dash). Grazing the other's edge presses nothing. Nothing else
 *   slides: the move pad and the slot (Go in, Sit, Shield, Duck) are pressed only by a finger that goes down on them, so a drifting
 *   thumb never takes him through a door, sits him down or raises the shield.
 * - Each finger is its own; a control is held while any finger holds it. Lifting, a cancel, lost capture, blur, a hidden page and a
 *   turn let go, as before.
 */
/** Half the move pad's middle, in which a finger walks him neither way: a band `2 * DEAD` wide. */
export const DEAD = 10;
/**
 * How far the move pad's middle trails a finger that walks him (order 97, ADR 0079): the middle is the pad's where the finger lands, and is
 * pulled along behind the thumb so it is never further than this from it. A thumb drifted anywhere turns him with a slide of
 * more than `TRAIL + DEAD` (35 px), and stands him with one of `TRAIL - DEAD` (14). Under `?debug`, `&thumb=0` keeps the pad's drawn middle for every
 * finger (order 87's rule) and `&trail=<px>` tries another trail.
 */
export const TRAIL = (() => {
  const q = typeof location === "undefined" ? null : new URLSearchParams(location.search);
  if (!q?.has("debug")) return 24;
  if (q.get("thumb") === "0") return Infinity;
  const n = Number(q.get("trail"));
  return q.has("trail") && n > DEAD ? n : 24;
})();
/** How far outside the move pad a finger that went down on it still steers. */
export const SLACK = 128;
/** How far outside the move pad a finger that lands on no control still takes it, and takes it again once it has let go. */
export const CATCH = 24;
/** How far outside a button a finger still holds it. */
export const HOLD = 32;
/** How far inside the other of Dash and Jump a finger must slide before it presses it. */
export const DEEP = 16;

/** Within `m` of the rectangle (inside it when `m` is 0). */
const near = (r: Rect, x: number, y: number, m = 0) => x >= r.x - m && x < r.x + r.w + m && y >= r.y - m && y < r.y + r.h + m;
/** At least `d` inside every edge of the rectangle. */
const deep = (r: Rect, x: number, y: number, d: number) => r.w > 2 * d && r.h > 2 * d && near({ x: r.x + d, y: r.y + d, w: r.w - 2 * d, h: r.h - 2 * d }, x, y);
/** The other of the pair a finger may slide between. */
const PAIR: Partial<Record<Control, Control>> = { dash: "jump", jump: "dash" };

export interface Thumbs {
  down(id: number, x: number, y: number): boolean;
  move(id: number, x: number, y: number): void;
  up(id: number): void;
  /** Lets go of everything: the screen turned, the page lost focus. */
  clear(): void;
  /** Looks again at what each finger presses: after a control came or went. */
  refresh(): void;
  /** Which actions are held now, and which controls look pressed. */
  held: Record<Action, boolean>;
  /** How a control looks: pressed (`down`, a half of the move pad or both), a thumb in the move pad's middle (`rest`), or not. */
  pressed(c: Control): "" | "down" | "left" | "right" | "both" | "rest";
}

/**
 * One finger: the control it holds, where it is now, and whether it is close enough to it to press it (it may have let go); on the move
 * pad, its own middle (order 97), where it walks him neither way.
 */
interface Finger {
  c: Control;
  x: number;
  y: number;
  on: boolean;
  mid?: number;
}

/**
 * The fingers on the pad, as pure state: `rects` says where each shown control is now (CSS pixels), `hold`
 * is told whenever an action is taken up or let go. `trail`: how far the move pad's middle trails a finger (`TRAIL`; `Infinity`, the
 * pad's drawn middle for every finger, as before order 97).
 */
export function createThumbs(rects: () => Partial<Record<Control, Rect>>, hold: (a: Action, on: boolean) => void, trail = TRAIL): Thumbs {
  const fingers = new Map<number, Finger>();
  const held: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
  /** A finger on the move pad in its middle (it holds nothing, and the pad shows it is there). */
  let resting = false;
  /** What one finger presses now: nothing once it has gone too far from its control; on the move pad's middle, "rest". */
  function presses(f: Finger, r: Partial<Record<Control, Rect>>): Action | "rest" | null {
    const at = r[f.c];
    if (!at) return null;
    const move = f.c === "move";
    const was = f.on;
    // Kept within the slack; once let go, taken again only on the control (the move pad: within its catch).
    f.on = near(at, f.x, f.y, f.on ? (move ? SLACK : HOLD) : move ? CATCH : 0);
    if (!f.on) return null;
    if (f.c !== "move") return ACTION[f.c];
    // Its middle (order 97): the pad's drawn one as it lands or comes back, then pulled along to stay within `trail` of the thumb.
    const from = was && f.mid !== undefined ? f.mid : at.x + at.w / 2;
    f.mid = Math.min(f.x + trail, Math.max(f.x - trail, from));
    const dx = f.x - f.mid;
    return Math.abs(dx) <= DEAD ? "rest" : dx < 0 ? "left" : "right";
  }
  function settle() {
    const r = rects();
    const now: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
    resting = false;
    for (const f of fingers.values()) {
      const a = presses(f, r);
      if (a === "rest") resting = true;
      else if (a) now[a] = true;
    }
    for (const a of Object.keys(now) as Action[])
      if (now[a] !== held[a]) {
        held[a] = now[a];
        hold(a, now[a]);
      }
  }
  return {
    held,
    down(id, x, y) {
      const r = rects();
      const c = (Object.keys(r) as Control[]).find((k) => near(r[k]!, x, y)) ?? (r.move && near(r.move, x, y, CATCH) ? "move" : undefined);
      if (!c) return false;
      fingers.set(id, { c, x, y, on: true });
      settle();
      return true;
    },
    move(id, x, y) {
      const f = fingers.get(id);
      if (!f) return;
      f.x = x;
      f.y = y;
      // Dash, then jump (or jump, then dash), without lifting: deep enough inside the other, the finger is the other's.
      const other = PAIR[f.c];
      const to = other && rects()[other];
      if (other && to && deep(to, x, y, DEEP)) {
        f.c = other;
        f.on = true;
      }
      settle();
    },
    up(id) {
      if (!fingers.delete(id)) return;
      settle();
    },
    clear() {
      fingers.clear();
      settle();
    },
    refresh: settle,
    pressed(c) {
      if (c === "move") return held.left && held.right ? "both" : held.left ? "left" : held.right ? "right" : resting ? "rest" : "";
      return held[ACTION[c]] ? "down" : "";
    }
  };
}

/** A pointer event as far as the pad reads it. */
interface PointerLike {
  pointerId: number;
  clientX: number;
  clientY: number;
  target: EventTarget | null;
  preventDefault(): void;
}

/**
 * Pointer events on `root` (the pad) feed the fingers; the screen turning (from upright to on its side or back) or
 * the window losing focus, and the page being hidden, let go of all of them. A resize that does not turn it (a
 * phone's toolbar showing) lets go of nothing. `changed` is told after anything that may change what looks pressed.
 */
export function wireThumbs(root: EventTarget, win: EventTarget & { innerWidth?: number; innerHeight?: number }, doc: EventTarget & { hidden: boolean }, thumbs: Thumbs, changed: () => void) {
  root.addEventListener("pointerdown", (ev) => {
    const e = ev as unknown as PointerLike;
    if (!thumbs.down(e.pointerId, e.clientX, e.clientY)) return;
    e.preventDefault();
    // Its moves and its lifting come here wherever the finger goes (a touch is captured so anyway). Shown pressed first: a capture
    // the browser refuses (a pointer already gone) must not leave the press unshown.
    changed();
    try {
      (e.target as Element | null)?.setPointerCapture?.(e.pointerId);
    } catch {
      // Its lifting still reaches the window (below).
    }
  });
  root.addEventListener("pointermove", (ev) => {
    const e = ev as unknown as PointerLike;
    thumbs.move(e.pointerId, e.clientX, e.clientY);
    changed();
  });
  const lift = (ev: Event) => {
    thumbs.up((ev as unknown as PointerLike).pointerId);
    changed();
  };
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) root.addEventListener(type, lift);
  // Since order 87 a finger keeps the move pad far off it: its lifting is heard wherever it lands, not only on the pad.
  for (const type of ["pointerup", "pointercancel"]) win.addEventListener(type, lift);
  root.addEventListener("contextmenu", (ev) => ev.preventDefault());
  const all = () => {
    thumbs.clear();
    changed();
  };
  for (const type of ["blur", "orientationchange", "pagehide"]) win.addEventListener(type, all);
  const side = () => (win.innerWidth ?? 0) > (win.innerHeight ?? 0);
  let wide = side();
  win.addEventListener("resize", () => {
    if (side() === wide) return thumbs.refresh();
    wide = side();
    all();
  });
  doc.addEventListener("visibilitychange", () => doc.hidden && all());
}

// ---------------------------------------------------------------------------------------------
// The pad in the game's own hand (order 87, #284, ADR 0069): the bar's and the cards' night-blue board (ADR 0067), see-through over
// the play, its edges, arrows and words in pixels of whole device pixels. The frames are CSS (`styles.css`, "The pad in the game's own
// hand"); the arrows and the words are drawn here as inline SVG of cells (a word's cell from `wordFit`), outlined in the ink so they read
// over snow and white stone (order 41's halo, in pixels). The words stay the buttons' own text (the page and the kit set it; a screen
// reader reads it and the aria-label), hidden under their drawing.

/** `css` CSS px rounded to a whole number of device pixels (at least one): the pad's pixel at a Pixel's 2.625 is 5 device px, 1.905 CSS. */
export const whole = (css: number, dpr: number) => Math.max(1, Math.round(css * dpr)) / dpr;
/** A place in CSS px on the nearest device pixel. */
const onPixel = (v: number, dpr: number) => Math.round(v * dpr) / dpr;

/** The capitals, three cells wide (M and W five, N four), five high, as the game's station letters; Å's ring two rows over them. */
export const LETTERS: Record<string, string[]> = {
  A: ["###", "#.#", "###", "#.#", "#.#"],
  B: ["##.", "#.#", "##.", "#.#", "##."],
  C: ["###", "#..", "#..", "#..", "###"],
  D: ["##.", "#.#", "#.#", "#.#", "##."],
  E: ["###", "#..", "##.", "#..", "###"],
  F: ["###", "#..", "##.", "#..", "#.."],
  G: ["###", "#..", "#.#", "#.#", "###"],
  H: ["#.#", "#.#", "###", "#.#", "#.#"],
  I: ["###", ".#.", ".#.", ".#.", "###"],
  J: ["..#", "..#", "..#", "#.#", "###"],
  K: ["#.#", "#.#", "##.", "#.#", "#.#"],
  L: ["#..", "#..", "#..", "#..", "###"],
  M: ["#...#", "##.##", "#.#.#", "#...#", "#...#"],
  N: ["#..#", "##.#", "#.##", "#..#", "#..#"],
  O: ["###", "#.#", "#.#", "#.#", "###"],
  P: ["###", "#.#", "###", "#..", "#.."],
  R: ["###", "#.#", "##.", "#.#", "#.#"],
  S: ["###", "#..", "###", "..#", "###"],
  T: ["###", ".#.", ".#.", ".#.", ".#."],
  U: ["#.#", "#.#", "#.#", "#.#", "###"],
  V: ["#.#", "#.#", "#.#", "#.#", ".#."],
  W: ["#...#", "#...#", "#.#.#", "##.##", "#...#"],
  Y: ["#.#", "#.#", "###", ".#.", ".#."],
  Å: [".#.", "...", "###", "#.#", "###", "#.#", "#.#"],
  Æ: ["####", "#.#.", "####", "#.#.", "#.##"],
  Ø: ["###", "#.##", "###", "##.#", "###"],
  " ": ["."]
};

/** The cells of a line of capitals, a column between letters, bottoms on one line (Å's ring rises over it). */
function lineCells(text: string): string[] {
  const gs = [...text.toUpperCase()].map((ch) => LETTERS[ch] ?? LETTERS[" "]);
  const tall = Math.max(5, ...gs.map((g) => g.length));
  const rows = Array.from({ length: tall }, () => "");
  gs.forEach((g, i) => {
    const w = g[0].length;
    for (let r = 0; r < tall; r++) rows[r] += (g[r - (tall - g.length)] ?? ".".repeat(w)) + (i < gs.length - 1 ? "." : "");
  });
  return rows;
}

/** A word in one line or, broken at its space, two (a row between, each centred): rows of "#" and ".". */
export function wordCells(word: string, lines: 1 | 2): string[] {
  const parts = lines === 2 && word.includes(" ") ? [word.slice(0, word.indexOf(" ")), word.slice(word.indexOf(" ") + 1)] : [word];
  const blocks = parts.map(lineCells);
  const w = Math.max(...blocks.map((b) => b[0].length));
  const out: string[] = [];
  blocks.forEach((b, i) => {
    if (i) out.push(".".repeat(w));
    const pad = w - b[0].length;
    for (const row of b) out.push(".".repeat(Math.floor(pad / 2)) + row + ".".repeat(Math.ceil(pad / 2)));
  });
  return out;
}

/**
 * The pad's words in the game's own letters (order 91, ADR 0073), not with `?type=system` (the capitals above, as order 87 drew them).
 * The pad's file decides it itself, from the address, as the page does.
 */
export const FACE = typeof location === "undefined" || new URLSearchParams(location.search).get("type") !== "system";

/** A word in the game's own letters, as it is written (not in capitals): its ink's rows, broken at its space into two centred lines. */
export function faceCells(word: string, lines: 1 | 2): string[] {
  const parts = lines === 2 && word.includes(" ") ? [word.slice(0, word.indexOf(" ")), word.slice(word.indexOf(" ") + 1)] : [word];
  const blocks = parts.map((t) => {
    const rows = Array.from({ length: ROWS }, () => Array<string>(Math.max(1, width(t))).fill("."));
    inkOf(t, (x, y) => (rows[y][x] = "#"));
    const [top, end] = inkRows(t);
    return rows.slice(top, end).map((r) => r.join(""));
  });
  const w = Math.max(...blocks.map((b) => b[0].length));
  const out: string[] = [];
  blocks.forEach((b, i) => {
    if (i) out.push(".".repeat(w));
    const pad = w - b[0].length;
    for (const row of b) out.push(".".repeat(Math.floor(pad / 2)) + row + ".".repeat(Math.ceil(pad / 2)));
  });
  return out;
}

/** Left and right: a solid arrow five cells wide and nine high. */
const ARROW_LEFT = ["....#", "...##", "..###", ".####", "#####", ".####", "..###", "...##", "....#"];
const ARROW_RIGHT = ARROW_LEFT.map((r) => [...r].reverse().join(""));

const SVG_NS = "http://www.w3.org/2000/svg";
/** Rows of cells as an SVG: the cells lit (the cream) over a line of the ink one cell round them, `cell` CSS px each. */
function pixelSvg(rows: string[], cell: number): SVGSVGElement {
  const h = rows.length + 2;
  const w = rows[0].length + 2;
  const on = (x: number, y: number) => rows[y - 1]?.[x - 1] === "#";
  let lit = "";
  let ink = "";
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      if (on(x, y)) lit += `M${x} ${y}h1v1h-1z`;
      else if ([-1, 0, 1].some((dy) => [-1, 0, 1].some((dx) => on(x + dx, y + dy)))) ink += `M${x} ${y}h1v1h-1z`;
    }
  const svg = document.createElementNS(SVG_NS, "svg");
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("shape-rendering", "crispEdges");
  svg.setAttribute("class", "px");
  svg.style.width = `${w * cell}px`;
  svg.style.height = `${h * cell}px`;
  for (const [cls, d] of [
    ["ink", ink],
    ["lit", lit]
  ]) {
    const p = document.createElementNS(SVG_NS, "path");
    p.setAttribute("class", cls);
    p.setAttribute("d", d);
    svg.appendChild(p);
  }
  return svg;
}

/**
 * How a word is drawn in a box `w` x `h` CSS px (inside the control's edge) at a pixel ratio: in one line, at three CSS px a cell (made
 * whole device pixels) where it fits, else at two; only where one line will not fit at two, in two lines (broken at its space), at three
 * or two (order 97, #318: "Go in" and "Gå inn" had stood in two lines at three, a tall stack in the slot); `margin` clear round it. Null
 * if nothing fits (never for the pad's words, `pad.test.ts`).
 */
export function wordFit(word: string, w: number, h: number, margin: number, dpr: number, cells: (word: string, lines: 1 | 2) => string[] = wordCells): { rows: string[]; cell: number } | null {
  for (const lines of [1, 2] as const)
    for (const css of [3, 2]) {
      if (lines === 2 && !word.includes(" ")) continue;
      const rows = cells(word, lines);
      const cell = whole(css, dpr);
      if ((rows[0].length + 2) * cell <= w - 2 * margin && (rows.length + 2) * cell <= h - 2 * margin) return { rows, cell };
    }
  return null;
}

/** The words the pad says, and the help line's notes on a touch screen: what just changed, in the pad's words. */
export const PAD_WORDS = {
  nb: {
    move: "Gå til venstre eller høyre",
    pole: "Skistaven: Rykk gir et kort rykk, også i lufta.",
    shield: "Skjoldet: hold Skjold for å løfte det.",
    sledge: "På kjelken: Hopp for å hoppe, Dukk for å dukke.",
    off: "Av kjelken: Skjold løfter skjoldet igjen.",
    walk: ["Gå: venstre tommel", "Gå: høyre tommel"]
  },
  en: {
    move: "Walk left or right",
    pole: "The ski pole: Dash for a short dash, in the air too.",
    shield: "The shield: hold Shield to raise it.",
    sledge: "On the sledge: Jump to jump, Duck to duck.",
    off: "Off the sledge: Shield raises the shield again.",
    walk: ["Walk: left thumb", "Walk: right thumb"]
  }
};

/** What changed, between two of a level's help lines, as a note in the pad's words; null if nothing to say. */
export function noteFor(lang: Lang, was: { pole: boolean; shield: boolean; riding: boolean }, now: { pole: boolean; shield: boolean; riding: boolean }): string | null {
  const w = PAD_WORDS[lang];
  if (now.riding !== was.riding) return now.riding ? w.sledge : w.off;
  if (now.shield && !was.shield) return w.shield;
  if (now.pole && !was.pole) return w.pole;
  return null;
}

/** What the pad shows this frame: whether it is up at all (not under a card, not while a level's file comes), and whether the dash and the shield (Duck on the sledge) have anything to do now. The way in says so itself (`show` on it). */
export interface PadState {
  on: boolean;
  dash: boolean;
  shield: boolean;
}

/** What the page knows this frame, for the bar, the pad and the note. */
export interface InHand {
  /** A level is on: not the map, no card, no level's file on its way. */
  level: boolean;
  /** The pad is up: no card, no level's file on its way. */
  on: boolean;
  /** Nothing he presses counts now (arriving, a card, the rune flying, in a cannon, going through a door). */
  still: boolean;
  /** Him as drawn. */
  shown: { x: number; y: number };
  /** Somebody speaks: the place's name, a sign (its words may be away a moment), a bubble. The note waits. */
  spoken: boolean;
  /** The help line's note stays until this step. */
  noteUntil: number;
  steps: number;
}

/**
 * Whether the camera leaves room for the buttons: while they are up, and under the pause's card, where the picture is the game's held (so
 * it stands where it stood, and does not slide as he goes on: order 128, #451). Under a level's other cards the view comes down.
 */
export const keepsRoom = (h: Pick<InHand, "on" | "level">) => h.on || h.level;

export interface Pad {
  thumbs: Thumbs;
  /** Once a frame on a touch screen: the bar folds its links away while a level is on, the pad says which buttons have something to do now, the note stands clear of him. */
  frame(p: Play, h: InHand): void;
  /** Where each shown control is, in CSS pixels of the window. */
  rects(): Rect[];
  /** Where the camera goes with room left for the buttons (`roomy` in `game/frame.ts`), from where `follow` put it, while they are up (`keepsRoom`). */
  room(at: { x: number; y: number }, cam: { x: number; y: number }, focus: Focus, bounds: Bounds, elapsedMs: number, snap: boolean, him: { x: number; y: number }, facing: number, vy: number, below?: number, held?: number): { x: number; y: number };
  /** Puts each control where it goes: after a resize. */
  layout(): void;
  show(s: PadState): void;
}

/** Where the pad mirrored is remembered (order 97), as `right` (the move pad under the right thumb) or `left`. */
const WALK_KEY = "viking.walk";
/** The pad mirrored: `?walk=right` or `left` sets it (and it is remembered), else as remembered. Storage refused: as asked, or not. */
function walkKept(set?: string | null): boolean {
  try {
    if (set) localStorage.setItem(WALK_KEY, set);
    return localStorage.getItem(WALK_KEY) === "right";
  } catch {
    return set === "right";
  }
}

/** Whether the pad's note shows this frame: it waits while other words are up (`spoken`), and its time (`until`) with it. */
export function noteTurn(n: { at: number; waited: number; until: number }, steps: number, until: number, spoken: boolean, on: boolean): "waits" | "gone" | "shows" {
  const went = steps - n.at;
  n.at = steps;
  // Another note, another time.
  if (!on || until !== n.until) (n.waited = 0), (n.until = until);
  else if (spoken) n.waited += went;
  return !on ? "gone" : spoken ? "waits" : steps > until + n.waited ? "gone" : "shows";
}

/** The pad in the page: lays out the controls, follows the fingers, and says what each does now. */
export function createPad(el: HTMLElement, input: Input, lang: Lang, page: { header: HTMLElement; help: HTMLElement }): Pad {
  const controls = {} as Record<Control, HTMLElement>;
  controls.move = el.querySelector<HTMLElement>(".move")!;
  controls.enter = el.querySelector<HTMLElement>('[data-action="enter"]')!;
  controls.dash = el.querySelector<HTMLElement>('[data-action="dash"]')!;
  controls.shield = el.querySelector<HTMLElement>('[data-action="down"]')!;
  controls.jump = el.querySelector<HTMLElement>('[data-action="jump"]')!;
  controls.move.setAttribute("aria-label", PAD_WORDS[lang].move);
  // The move pad's catch (order 87): a thumb that lands within `CATCH` of the pad, on no other control, comes to the pad, not to the
  // stage (where a tap walks him to where it landed). Drawn under the controls after it, so each of them keeps its own.
  const catchEl = controls.move.appendChild(document.createElement("i"));
  catchEl.className = "catch";
  catchEl.setAttribute("aria-hidden", "true");
  // The pad in the game's own hand (order 87): the move pad's halves (each lit when held) and its middle (lit when a thumb rests there),
  // its arrows, and each button's word, drawn in pixels over the button's own text (which a screen reader still reads).
  const part = (cls: string) => {
    const i = controls.move.insertBefore(document.createElement("i"), catchEl);
    i.className = cls;
    i.setAttribute("aria-hidden", "true");
    return i;
  };
  const halves = [part("half l"), part("half r")];
  const band = part("band");
  let arrows: SVGSVGElement[] = [];
  const BUTTONS = ["enter", "dash", "shield", "jump"] as const;
  const drawn = Object.fromEntries(BUTTONS.map((c) => [c, { word: "", svg: null as SVGSVGElement | null }])) as Record<(typeof BUTTONS)[number], { word: string; svg: SVGSVGElement | null }>;
  /** The screen's pixel ratio, and the pad's pixel (two CSS px, a whole number of device pixels), as last laid out. */
  let dpr = 1;
  let P = 2;
  /** A button's word in pixels, centred in it, when its text has changed (the page and the kit set it) or its drawing is gone. */
  function drawWord(c: (typeof BUTTONS)[number], again: boolean) {
    const b = controls[c];
    const word = (b.textContent ?? "").trim();
    const d = drawn[c];
    if (!again && d.word === word && d.svg?.parentNode === b) return;
    d.svg?.remove();
    d.word = word;
    d.svg = null;
    const iw = onPixel(slots[c].w, dpr) - 2 * P;
    const ih = onPixel(slots[c].h, dpr) - 2 * P;
    const fit = word ? wordFit(word, iw, ih, P, dpr, FACE ? faceCells : wordCells) : null;
    if (!fit) return;
    const svg = pixelSvg(fit.rows, fit.cell);
    svg.style.left = `${onPixel((iw - (fit.rows[0].length + 2) * fit.cell) / 2, dpr)}px`;
    svg.style.top = `${onPixel((ih - (fit.rows.length + 2) * fit.cell) / 2, dpr)}px`;
    d.svg = b.appendChild(svg);
  }
  /** The move pad's halves and middle where its thumb rules have them (`DEAD` either side of the middle), and its arrows. */
  function dressMove() {
    const iw = onPixel(slots.move.w, dpr) - 2 * P;
    const ih = onPixel(slots.move.h, dpr) - 2 * P;
    const a = onPixel(iw / 2 - DEAD, dpr);
    const b = onPixel(iw / 2 + DEAD, dpr);
    Object.assign(halves[0].style, { left: "0px", width: `${a}px` });
    Object.assign(halves[1].style, { left: `${b}px`, width: `${iw - b}px` });
    Object.assign(band.style, { left: `${a}px`, width: `${b - a}px` });
    for (const s of arrows) s.remove();
    const cell = whole(3, dpr);
    arrows = ([
      [ARROW_LEFT, a / 2],
      [ARROW_RIGHT, (b + iw) / 2]
    ] as const).map(([rows, cx]) => {
      const svg = pixelSvg([...rows], cell);
      svg.style.left = `${onPixel(cx - ((rows[0].length + 2) * cell) / 2, dpr)}px`;
      svg.style.top = `${onPixel((ih - (rows.length + 2) * cell) / 2, dpr)}px`;
      return controls.move.insertBefore(svg, catchEl);
    });
  }
  // Off until the page's first frame says it is up (while the first level's file comes, it is not).
  el.classList.add("off");
  // The safe areas, read from CSS (`env(safe-area-inset-*)`) through an element that has them as its padding.
  const probe = el.appendChild(document.createElement("i"));
  probe.className = "safe";
  // Which thumb walks (order 97, ADR 0079, #295): the page's control `#walk`, which says it and turns it; the pad laid out again at once,
  // every finger let go. On the map under the body's until order 112 (and on the pause's card from order 98 to 112); since order 112
  // never shown itself: the settings card's row presses it and says its words (`render/settings.ts`).
  let mirrored = walkKept(new URLSearchParams(location.search).get("walk"));
  const walks = [document.getElementById("walk")].filter((b) => !!b);
  const say = () => walks.forEach((b) => (b.textContent = PAD_WORDS[lang].walk[+mirrored]));
  say();
  // On its side the map's control stands beside the body's (order 98, `styles.css`): the body's width for it, as its words or its letters
  // change (the observer; and on the map's frames when its words have changed, for a page that draws no frames of its own, a stepped one).
  const feelEl = document.getElementById("feel");
  let feelSaid: string | null = null;
  const feelWide = () => {
    const w = feelEl?.offsetWidth;
    if (w) (feelSaid = feelEl!.textContent), document.body.style.setProperty("--feel-w", `${w}px`);
  };
  if (feelEl && typeof ResizeObserver === "function") new ResizeObserver(feelWide).observe(feelEl);
  for (const walk of walks) {
    walk.hidden = false;
    walk.addEventListener("click", (e) => {
      if (walk.id !== "walk") e.stopPropagation();
      mirrored = walkKept(mirrored ? "left" : "right");
      say();
      // A key pressed next is the game's, not the button's.
      walk.blur();
      thumbs.clear();
      layout();
    });
  }
  let slots = padLayout(innerWidth, innerHeight, { top: 0, right: 0, bottom: 0, left: 0 }, mirrored);
  // Shown: not hidden by the page (the dash and the shield until he has them) and not set aside for the other one
  // of the slot the way in and the shield share.
  const isShown = (c: Control) => !controls[c].hidden && !controls[c].classList.contains("aside");
  const shownRects = () => {
    const r: Partial<Record<Control, Rect>> = {};
    for (const c of Object.keys(slots) as Control[]) if (isShown(c)) r[c] = slots[c];
    return r;
  };
  const thumbs = createThumbs(shownRects, (a, on) => input.hold(a, on));
  const look: Record<Control, string> = { move: "", enter: "", dash: "", shield: "", jump: "" };
  function paint() {
    for (const c of Object.keys(controls) as Control[]) {
      const p = thumbs.pressed(c);
      if (p === look[c]) continue;
      look[c] = p;
      controls[c].dataset.pressed = p;
    }
  }
  wireThumbs(el, window, document, thumbs, paint);
  // Keyboard or switch access to a button still works, as a press.
  for (const c of ["enter", "dash", "shield", "jump"] as const) {
    const a = ACTION[c];
    controls[c].addEventListener("click", (e) => (e as MouseEvent).detail === 0 && input.press(a));
  }
  function layout() {
    const s = getComputedStyle(probe);
    const px = (v: string) => parseFloat(v) || 0;
    slots = padLayout(innerWidth, innerHeight, { top: px(s.paddingTop), right: px(s.paddingRight), bottom: px(s.paddingBottom), left: px(s.paddingLeft) }, mirrored);
    // The bubbles (a sign's words, a boss's lines) keep off a notch at the side too (order 37).
    Object.assign(safeSides, { left: px(s.paddingLeft), right: px(s.paddingRight) });
    // Every edge on a whole device pixel (order 87): at a Pixel's 2.625 a CSS px is not one.
    dpr = window.devicePixelRatio || 1;
    P = whole(2, dpr);
    el.style.setProperty("--px", `${P}px`);
    for (const c of Object.keys(controls) as Control[]) {
      const r = slots[c];
      Object.assign(controls[c].style, { left: `${onPixel(r.x, dpr)}px`, top: `${onPixel(r.y, dpr)}px`, width: `${onPixel(r.w, dpr)}px`, height: `${onPixel(r.h, dpr)}px` });
    }
    // The catch reaches `CATCH` past the pad's outer edge (its inset is from inside the border, `P`).
    catchEl.style.inset = `${-(CATCH + P)}px`;
    dressMove();
    for (const c of BUTTONS) drawWord(c, true);
    // A finger on a control that moved is looked at again where it now is (turning the screen let go of it already).
    thumbs.refresh();
    paint();
  }
  layout();
  let said = "";
  let playing = false;
  let room = false;
  let barAt = -1;
  /** The step the note was last asked at, how many it has waited for words over the picture, and until when it was to stand. */
  const noted = { at: 0, waited: 0, until: 0 };
  /**
   * Where the bar ends, for the cards, which keep below it (`--bar`): now, whenever the bar changes, and every frame. The page's
   * camera sets it too, with a mouse as well (order 31); this one also follows the bar folding and unfolding within the frame.
   */
  const barEnds = () => {
    const bar = Math.round(page.header.getBoundingClientRect().bottom);
    if (bar !== barAt) document.body.style.setProperty("--bar", `${(barAt = bar)}px`);
    return bar;
  };
  barEnds();
  if (typeof ResizeObserver !== "undefined") new ResizeObserver(barEnds).observe(page.header);
  const meets = (a: Rect, b: Rect) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const finish = document.getElementById("finish") ?? { hidden: true };
  const pad: Pad = {
    thumbs,
    frame(p, h) {
      room = keepsRoom(h);
      if (feelEl && p.def.id === "kart" && feelEl.textContent !== feelSaid) feelWide();
      // On its side (order 97, ADR 0079, #212) over a level's every card (its end, Game over, a broken step), the bar as in play: its clock,
      // hearts and skilling kept, the sound in the pause's place (the page's styles). Upright as before: the map's bar.
      const level = h.level || (p.def.id !== "kart" && innerWidth > innerHeight && innerHeight < 600 && !finish.hidden);
      if (level !== playing) document.body.classList.toggle("playing", (playing = level));
      const bar = barEnds();
      // The slot above the jump: the way in at a door or a bench (the page has just said so, `show`); elsewhere the
      // shield, or Duck on the sledge, once he has it; with neither, the way in, dimmed.
      const door = controls.enter.classList.contains("show");
      const shield = !controls.shield.hidden && !door;
      // Either out of step with what this frame wants (order 41: the shield starts without `aside`, so away from a door at the first
      // frame the way in stayed shown under it, its dimmed edge round the shield's).
      if (controls.shield.classList.contains("aside") === shield || controls.enter.classList.contains("aside") !== shield) {
        controls.shield.classList.toggle("aside", !shield);
        controls.enter.classList.toggle("aside", shield);
      }
      // A word the page has just changed (Go in or Sit; Shield or Duck), drawn again.
      for (const c of BUTTONS) drawWord(c, false);
      pad.show({
        on: h.on,
        dash: !h.still && p.pole && !p.dash && !p.dashSpent && !p.sitting && p.t - p.dashEnded >= DASH_REST,
        shield: !h.still && (p.riding || (p.body.onGround && !p.sitting))
      });
      // The note: under the bar, or else just over the pad, wherever it covers neither him nor the ground ahead of him; with nowhere
      // clear, not shown this frame. One voice at a time (order 135): while the place's name or a sign's words are up it waits, and its
      // time with it (on the sledge it said at once what the sign beside it was saying).
      const help = page.help;
      const turn = noteTurn(noted, h.steps, h.noteUntil, h.spoken, !help.hidden);
      if (turn === "gone") help.hidden = true;
      if (turn !== "shows") return void (help.style.visibility = "hidden");
      const a = aheadOf(h.shown, p.body.facing);
      const ahead = { x: sx(a.x), y: sy(a.y), w: a.w * unit(), h: a.h * unit() };
      const hh = help.offsetHeight;
      const w = help.offsetWidth;
      const lowest = Math.min(view.cssH, ...pad.rects().map((r) => r.y));
      for (const y of [bar + 8, lowest - hh - 8]) {
        if (meets({ x: (view.cssW - w) / 2, y, w, h: hh }, ahead)) continue;
        help.style.top = `${Math.round(y)}px`;
        help.style.visibility = "";
        return;
      }
      help.style.visibility = "hidden";
    },
    rects: () => Object.values(shownRects()),
    room: (at, cam, focus, bounds, elapsedMs, snap, him, facing, vy, below, held) => (!room ? at : roomy(at, cam, focus, bounds, view, elapsedMs, snap, { buttons: pad.rects(), unit: view.k / view.dpr, him, facing, vy, below, held })),
    layout,
    show(s) {
      const key = `${+s.on}${+s.dash}${+s.shield}${+controls.dash.hidden}${+controls.shield.hidden}${+controls.shield.classList.contains("aside")}`;
      if (key === said) return;
      said = key;
      el.classList.toggle("off", !s.on);
      controls.dash.classList.toggle("dim", !s.dash);
      controls.shield.classList.toggle("dim", !s.shield);
      // A control taken away under a finger lets go of it; with the pad off (a card), every finger lets go.
      if (!s.on) thumbs.clear();
      else thumbs.refresh();
      paint();
    }
  };
  return pad;
}
