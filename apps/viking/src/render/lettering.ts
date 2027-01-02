import { view } from "@larshansen/pixelkit/paint";
import { ROLES, SIGN_PAINT } from "@larshansen/pixelkit/palette";
import { fontPx, hand, textCtx, type Hand } from "@larshansen/pixelkit/text";
import { Shelf, letGo } from "../alive/shelf";
import { CAP, ROWS, paint, path, width } from "./letters";

// The game's own letters set (order 91, ADR 0073): how large each kind of word is drawn and on what, in the bar's hand (order 85): a
// plate with a pixel edge and cut corners, never a rounded web pill. The face is `render/letters.ts`; this is the hand that sets it.
//
// One rule for size: no word in the world reads smaller than the bar's numbers (16 CSS pixels, bold, their capitals 11.66 CSS pixels
// tall), and a glyph pixel is a whole number of device pixels, never smoothed: the least whole number whose capital is that tall (5 on
// a phone at a ratio of 3, where an art pixel is 5 too; 2 on a desktop at 1, half its art pixel of 4). Readable first: where that
// cannot be the art pixel, it is the readable size, not the grid's.
//
// Drawn once and copied (ADR 0036): every line, its plate with it, is painted into a canvas of its own the first time it is drawn at
// a size, and copied at whole device pixels after that.
//
// Installed when feel's file comes (`install`), which every first scene waits for, so no word in the world is ever drawn in the system
// font first; with `?type=system` it is not, and every word is drawn as before.

/** The bar's numbers since order 85 (16 CSS pixels, bold system-ui): their capital, CSS pixels. No word in the world is smaller. */
export const BAR_CAP = 0.729 * 16;
/** A capital of the system font at a size (DejaVu Sans Bold's, the largest of the fonts the pages fall back to). */
const capOf = (px: number) => 0.729 * px;

/** Device pixels a glyph pixel for the world's words (bubbles, boards, the line under a name) at the kit's word size and a pixel ratio. */
export const cellOf = (font: number, dpr: number) => Math.ceil((Math.max(BAR_CAP, capOf(Math.max(12, font))) * dpr) / CAP - 1e-6);
/** For a title (a place's name, a boss's): as large as the system font's title was, and at least 1.6 times the words (a step a reader sees). */
export const titleCellOf = (font: number, dpr: number) => Math.max(Math.round(1.6 * cellOf(font, dpr)), Math.round((capOf(Math.round(font * 1.7)) * dpr) / CAP));
/** For a boss's name on its plate (it was 2.2 of the words' size). */
export const nameCellOf = (font: number, dpr: number) => Math.max(titleCellOf(font, dpr), Math.round((capOf(Math.round(font * 2.2)) * dpr) / CAP));

/** A bubble's plate, in glyph pixels: its edge, the room across inside it, and its rows (edge, a row, the line's eleven, a row, edge). */
export const PLATE = { edge: 1, padX: 3, rows: 14, top: 1 };
/** A bubble's plate for a line at a cell and ratio: its width and height, CSS pixels. */
export const plateWOf = (text: string, cell: number, dpr: number) => ((width(text) + 2 * (PLATE.edge + PLATE.padX)) * cell) / dpr;
export const plateHOf = (cell: number, dpr: number) => (PLATE.rows * cell) / dpr;
/** A board's height in art pixels for its words at a cell (a capital and a descender and a pixel of room); ten as the kit drew it where they fit. */
export const boardRowsOf = (cell: number, k: number) => Math.max(10, Math.ceil((9 * cell) / k) + 1);

/** The page's colours for its words and plates: the speech role's (ADR 0039), and the bar's ink, edge and light (order 85). */
export const INK = "#1f1a17";
export const CREAM = "#fffcf6";
export const DIM = "#bdb8cc";
export const PLATE_EDGE = "#0c0d14";
export const PLATE_LIT = "#2a2e43";
export const COLOURS = { bubble: ROLES.speech.bubble, words: INK, edge: INK, plate: ROLES.speech.plate, plateEdge: PLATE_EDGE, plateLit: PLATE_LIT, title: CREAM, sub: DIM, board: SIGN_PAINT };

/** The sizes now, at this screen. */
const cell = () => cellOf(fontPx(), view.dpr);
const titleCell = () => titleCellOf(fontPx(), view.dpr);

// Drawn once, copied: each stamp a canvas in device pixels, the oldest let go past a few hundred.
type Stamp = HTMLCanvasElement;
const stamps = new Shelf<string, Stamp>(letGo);
function stamp(key: string, w: number, h: number, draw: (g: CanvasRenderingContext2D) => void): Stamp {
  const hit = stamps.get(key);
  if (hit) return hit;
  const c = document.createElement("canvas");
  c.width = Math.max(1, w);
  c.height = Math.max(1, h);
  draw(c.getContext("2d")!);
  stamps.set(key, c);
  if (stamps.size > 300) stamps.delete(stamps.keys().next().value!);
  return c;
}
/** A stamp copied with its top left at (x, y) CSS pixels, at whole device pixels. The text canvas is left at its ratio's scale. */
function blit(g: CanvasRenderingContext2D, c: Stamp, x: number, y: number) {
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.drawImage(c, Math.round(x * view.dpr), Math.round(y * view.dpr));
  g.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
}

/** A plate in device pixels: its edge one `e` wide with its corners cut, its face, and (a night plate) a lit line along its top. */
export function plate(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, e: number, face: string, edge: string, lit?: string) {
  g.fillStyle = edge;
  g.fillRect(x + e, y, w - 2 * e, h);
  g.fillRect(x, y + e, w, h - 2 * e);
  g.fillStyle = face;
  g.fillRect(x + e, y + e, w - 2 * e, h - 2 * e);
  if (lit) {
    g.fillStyle = lit;
    g.fillRect(x + e, y + e, w - 2 * e, e);
  }
}
/** A frame one `e` wide round a rectangle, its corners cut (the hint's, in the use role's cyan). Device pixels, the frame outside. */
export function frame(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, e: number, colour: string) {
  g.fillStyle = colour;
  g.fillRect(x, y - e, w, e);
  g.fillRect(x, y + h, w, e);
  g.fillRect(x - e, y, e, h);
  g.fillRect(x + w, y, e, h);
}

/** A line's bubble as a stamp: the speech role's white plate, an ink edge, the line in the ink. */
function bubbleStamp(text: string, c: number): Stamp {
  const w = (width(text) + 2 * (PLATE.edge + PLATE.padX)) * c;
  const h = PLATE.rows * c;
  return stamp(`b|${c}|${text}`, w, h, (g) => {
    plate(g, 0, 0, w, h, c, COLOURS.bubble, COLOURS.edge);
    paint(g, text, (PLATE.edge + PLATE.padX) * c, PLATE.top * c, c, COLOURS.words);
  });
}
/** A row under the first in a block of a sign's words (`tell`), in glyph pixels: the letters' eleven rows and one between; and the block's tail. */
export const PITCH = 12;
export const TAIL = 3;
/** One row of a sign's words painted before it is wanted, as he nears the sign, a frame at a time: all at once they took 12 ms (ADR 0103). False: none left. */
export function tellAhead(lines: readonly string[]): boolean {
  const c = cell();
  const t = lines.find((q) => !stamps.has(`l|${c}|${COLOURS.words}|${q}`));
  if (t !== undefined) lineStamp(t, c, COLOURS.words);
  return t !== undefined;
}
/**
 * A sign's words where he reads them as he plays (order 135, ADR 0114): one plate, its lines centred, in the bubble's own colours, its top
 * left at (x, y); its tail points at the sign (`at`, CSS pixels across; null: none), from its foot or (`over`) its top.
 */
export function tell(lines: readonly string[], x: number, y: number, at: number | null, over: boolean, alpha: number) {
  const c = cell();
  const w = Math.max(...lines.map(width)) + 2 * (PLATE.edge + PLATE.padX);
  const h = PLATE.rows + PITCH * (lines.length - 1);
  const s = stamp(`w|${c}|${lines.join("\n")}`, w * c, h * c, (g) => {
    plate(g, 0, 0, w * c, h * c, c, COLOURS.bubble, COLOURS.edge);
    lines.forEach((t, i) => g.drawImage(lineStamp(t, c, COLOURS.words), Math.round(((w - width(t)) * c) / 2), (PLATE.top + PITCH * i) * c));
  });
  const g = textCtx();
  g.globalAlpha = alpha;
  blit(g, s, x, y);
  if (at !== null) {
    // Four rows, the first through the plate's own edge: open at its root, a glyph pixel narrower each side a row, its edge the ink's.
    const t = stamp(`t|${c}|${over}`, 7 * c, (TAIL + 1) * c, (g) => {
      for (let r = 0; r <= TAIL; r++) {
        const y = (over ? TAIL - r : r) * c;
        g.fillStyle = COLOURS.edge;
        g.fillRect(r * c, y, (7 - 2 * r) * c, c);
        g.fillStyle = COLOURS.bubble;
        if (r < TAIL) g.fillRect((r + 1) * c, y, (5 - 2 * r) * c, c);
      }
    });
    const css = c / view.dpr;
    blit(g, t, Math.max(x + css, Math.min(x + (w - 8) * css, at - 3.5 * css)), over ? y - TAIL * css : y + (h - 1) * css);
  }
  g.globalAlpha = 1;
}
/** A line alone as a stamp, its box eleven rows tall, in a colour. */
export function lineStamp(text: string, c: number, ink: string): Stamp {
  return stamp(`l|${c}|${ink}|${text}`, width(text) * c, ROWS * c, (g) => paint(g, text, 0, 0, c, ink));
}

/** The place's name on its plate: the title's cell (smaller where it would not fit across), the plate's size and the rows in it, device pixels. */
function bannerLayout(b: { title: string; sub: string }) {
  const c = cell();
  const room = Math.floor((view.cssW - 12) * view.dpr);
  let tc = titleCell();
  const across = (t: number) => Math.max(width(b.title) * t, b.sub ? width(b.sub) * c : 0) + 2 * (c + 2 * t);
  while (tc > c && across(tc) > room) tc--;
  const w = Math.min(room, across(tc));
  const h = c + ROWS * tc + (b.sub ? ROWS * c : 0) + 2 * c;
  return { c, tc, w, h };
}

/** A banner as a stamp: the night plate, the name in the cream, the line under it dimmer. */
function bannerStamp(b: { title: string; sub: string }): { s: Stamp; tc: number; c: number } {
  const { c, tc, w, h } = bannerLayout(b);
  const s = stamp(`n|${c}|${tc}|${w}|${b.title}|${b.sub}`, w, h, (g) => {
    plate(g, 0, 0, w, h, c, COLOURS.plate, COLOURS.plateEdge, COLOURS.plateLit);
    paint(g, b.title, Math.round((w - width(b.title) * tc) / 2), c, tc, COLOURS.title);
    if (b.sub) paint(g, b.sub, Math.round((w - width(b.sub) * c) / 2), c + ROWS * tc, c, COLOURS.sub);
  });
  return { s, tc, c };
}

/** The viking page's hand for the kit's words (`hand` in the kit's text.ts). */
export const HAND: Hand = {
  plateW: (text) => plateWOf(text, cell(), view.dpr),
  plateH: () => plateHOf(cell(), view.dpr),
  bubble(text, x, y) {
    blit(textCtx(), bubbleStamp(text, cell()), x, y);
  },
  boardW: (text) => (width(text) * cell()) / view.dpr,
  board(text, cx, y, rows) {
    // On the board's face (its rows over its edge), the capitals' tops a little lower than the room over a descender leaves.
    const c = cell();
    const face = Math.round(rows * view.k);
    const slack = face - 9 * c;
    const top = Math.round(y * view.dpr) + Math.ceil(slack / 2) - 2 * c;
    const s = lineStamp(text, c, COLOURS.board);
    const g = textCtx();
    g.setTransform(1, 0, 0, 1, 0, 0);
    g.drawImage(s, Math.round(cx * view.dpr - s.width / 2), top);
    g.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  },
  plated(b, top) {
    const { c, tc, w, h } = bannerLayout(b);
    // The title's capitals' middle at `top`.
    const y = top - (c + (2 + CAP / 2) * tc) / view.dpr;
    return { x: view.cssW / 2 - w / view.dpr / 2, y, w: w / view.dpr, h: h / view.dpr };
  },
  banner(b, top) {
    const g = textCtx();
    const r = HAND.plated(b, top);
    const { s } = bannerStamp(b);
    g.globalAlpha = b.alpha;
    blit(g, s, r.x, r.y);
    g.globalAlpha = 1;
  }
};

/** The hint's frame: the use role's cyan, a glyph pixel outside the bubble's plate, standing where the kit's bubble stands. CSS pixels in. */
export function hintFrame(x: number, y: number, w: number, h: number) {
  const g = textCtx();
  const c = cell();
  const d = view.dpr;
  const X = Math.round(x * d);
  const Y = Math.round(y * d);
  g.setTransform(1, 0, 0, 1, 0, 0);
  frame(g, X, Y, Math.round(w * d), Math.round(h * d), c, ROLES.use);
  g.setTransform(d, 0, 0, d, 0, 0);
}

/** Lines in letters at a cell, left-aligned at (x, y) CSS pixels, a line every `pitch` CSS pixels (the encore's talk panel). */
export function lines(g: CanvasRenderingContext2D, text: readonly string[], x: number, y: number, pitch: number, c: number, ink: string) {
  text.forEach((t, i) => blit(g, lineStamp(t, c, ink), x, y + i * pitch));
}

/** A boss's plate (order 83, `alive/moments.ts`): where it stands and its sizes, CSS pixels; pure, so the test lays it out at every screen. */
export function bossPlate(words: { name: string; line: string }, sw: number, bar: number, safe: { left: number; right: number }, font: number, dpr: number) {
  const c = cellOf(font, dpr);
  let nc = nameCellOf(font, dpr);
  const room = Math.floor((sw - safe.left - safe.right - 12) * dpr);
  const across = (n: number) => Math.max(width(words.name) * n, width(words.line) * c) + 2 * (c + 2 * n);
  while (nc > c && across(nc) > room) nc--;
  const w = Math.min(room, across(nc));
  // Edge, the name's box, a row for the rule, the line's box, a row, the edge.
  const h = c + ROWS * nc + c + ROWS * c + c + c;
  const mid = safe.left + (sw - safe.left - safe.right) / 2;
  return { x: mid - w / dpr / 2, y: bar + 10, w: w / dpr, h: h / dpr, c, nc, wd: w, hd: h };
}

/** A boss's plate drawn: the night plate, its name in the cream, a rule drawn out from the middle as it comes, its line in its glamour. */
export function drawBossPlate(g: CanvasRenderingContext2D, words: { name: string; line: string; glam: string }, b: ReturnType<typeof bossPlate>, dy: number, rule: number) {
  const s = stamp(`p|${b.c}|${b.nc}|${b.wd}|${words.glam}|${words.name}|${words.line}`, b.wd, b.hd, (q) => {
    plate(q, 0, 0, b.wd, b.hd, b.c, COLOURS.plate, COLOURS.plateEdge, COLOURS.plateLit);
    paint(q, words.name, Math.round((b.wd - width(words.name) * b.nc) / 2), b.c, b.nc, COLOURS.title);
    paint(q, words.line, Math.round((b.wd - width(words.line) * b.c) / 2), b.c + ROWS * b.nc + b.c, b.c, words.glam);
  });
  blit(g, s, b.x, b.y + dy);
  // The rule: a glyph pixel's line in the dim cream between the name and the line, whole glyph pixels wide.
  const d = view.dpr;
  const cells = Math.floor((Math.min(b.wd - 4 * b.c, width(words.name) * b.nc) * rule) / b.c);
  if (cells <= 0) return;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.fillStyle = COLOURS.sub;
  g.fillRect(Math.round(b.x * d + (b.wd - cells * b.c) / 2), Math.round((b.y + dy) * d) + b.c + ROWS * b.nc, cells * b.c, Math.max(1, Math.round(b.c / 2)));
  g.setTransform(d, 0, 0, d, 0, 0);
}

/**
 * `text` broken into rows at its spaces, each no wider than `room` by `measure` (a word wider than the room stands on its own row), as
 * few rows as that takes and as even as they can be: no word left alone at the end.
 */
export function rowsOf(text: string, room: number, measure: (t: string) => number): string[] {
  const greedy = (r: number) => {
    const rows: string[] = [];
    for (const word of text.split(" ")) {
      const last = rows.length ? `${rows[rows.length - 1]} ${word}` : "";
      if (last && measure(last) <= r) rows[rows.length - 1] = last;
      else rows.push(word);
    }
    return rows;
  };
  const rows = greedy(room);
  if (rows.length < 2) return rows;
  // The narrowest room that takes no more rows (found by halves: fewer rows never come of less room).
  let lo = Math.max(...text.split(" ").map(measure));
  let hi = Math.max(...rows.map(measure));
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (greedy(mid).length > rows.length) lo = mid + 1;
    else hi = mid;
  }
  return greedy(hi);
}

/**
 * A gift's plate (order 109, ADR 0091), as a boss's: the night plate, its name large in the cream (smaller until it fits `roomCss`), a
 * rule, and how to use it in the use role's cyan (the hints' colour) on as many rows as it needs. Device pixels (`wd`, `hd`) and CSS.
 */
export function giftPlate(name: string, use: string, roomCss: number, font: number, dpr: number) {
  const key = `${name}|${use}|${Math.floor(roomCss * dpr)}|${font}|${dpr}`;
  const hit = giftPlates.get(key);
  if (hit) return hit;
  const b = giftPlateOf(name, use, roomCss, font, dpr);
  if (giftPlates.size > 50) giftPlates.clear();
  giftPlates.set(key, b);
  return b;
}
const giftPlates = new Map<string, ReturnType<typeof giftPlateOf>>();
function giftPlateOf(name: string, use: string, roomCss: number, font: number, dpr: number) {
  const c = cellOf(font, dpr);
  let nc = nameCellOf(font, dpr);
  const room = Math.floor(roomCss * dpr);
  const side = (n: number) => 2 * (c + 2 * n);
  while (nc > c && width(name) * nc + side(nc) > room) nc--;
  const lines = rowsOf(use, room - side(nc), (t) => width(t) * c);
  const wd = Math.min(room, Math.max(width(name) * nc, ...lines.map((l) => width(l) * c)) + side(nc));
  // Edge, the name's box, a row for the rule, each line's box, a row, the edge.
  const hd = c + ROWS * nc + c + ROWS * c * lines.length + c + c;
  return { c, nc, lines, wd, hd, w: wd / dpr, h: hd / dpr };
}

/** A gift's plate drawn with its top left at (x, y), CSS pixels (`giftPlate`). */
export function drawGiftPlate(g: CanvasRenderingContext2D, name: string, b: ReturnType<typeof giftPlate>, x: number, y: number) {
  const s = stamp(`g|${b.c}|${b.nc}|${b.wd}|${name}|${b.lines.join("|")}`, b.wd, b.hd, (q) => {
    plate(q, 0, 0, b.wd, b.hd, b.c, COLOURS.plate, COLOURS.plateEdge, COLOURS.plateLit);
    paint(q, name, Math.round((b.wd - width(name) * b.nc) / 2), b.c, b.nc, COLOURS.title);
    const rule = Math.floor(Math.min(b.wd - 4 * b.c, width(name) * b.nc) / b.c) * b.c;
    q.fillStyle = COLOURS.sub;
    q.fillRect(Math.round((b.wd - rule) / 2), b.c + ROWS * b.nc, rule, Math.max(1, Math.round(b.c / 2)));
    b.lines.forEach((l, i) => paint(q, l, Math.round((b.wd - width(l) * b.c) / 2), b.c + ROWS * b.nc + b.c + i * ROWS * b.c, b.c, ROLES.use));
  });
  blit(g, s, x, y);
}

/** The talk panel's words at this screen: the cell, a line's pitch, and a line's width, CSS pixels (`render/talk.ts`). */
export const talkType = (font: number) => {
  const c = cellOf(font, view.dpr);
  return { c, pitch: (ROWS * c) / view.dpr, measure: (t: string) => (width(t) * c) / view.dpr };
};

// The page's own words (the bar's numbers, the cards' titles and buttons): each element's words drawn as an inline SVG of the letters' pixels
// in its own colour (`currentColor`), so its hover, focus and dimming stay; the text stays in the element, at no size, for a reader and a
// copy. Redrawn as the page changes the text (a MutationObserver, before the next paint: an inline SVG has nothing to load, so no frame
// shows it blank), at a whole number of device pixels a glyph pixel.

/**
 * The kinds of the page's own words and the capital each wants, CSS pixels: the bar's numbers (13: at the bar's own 11.66 their
 * one-pixel stroke read lighter than the bold system font they replace, so a step larger), the cards' titles, the buttons.
 */
export const PAGE_CAPS = { count: 13, title: capOf(18), button: BAR_CAP } as const;
/** Device pixels a glyph pixel for a kind of the page's words at a ratio: the least whole number whose capital is as tall as it wants. */
export const pageCellOf = (kind: keyof typeof PAGE_CAPS, dpr: number): number => {
  const c = Math.ceil((PAGE_CAPS[kind === "count" ? "count" : "button"] * dpr) / CAP - 1e-6);
  // A card's title: at least as large as the system font's (18 CSS pixels, bold) and 1.4 times its buttons'.
  return kind === "title" ? Math.max(c + 1, Math.round(1.4 * c), Math.round((PAGE_CAPS.title * dpr) / CAP)) : c;
};

/** What a card keeps of the screen's width for itself, CSS pixels: 16 outside it on each side, and its edge and padding (`.card` in the kit's `chrome.css`). */
const CARD_KEEPS = 2 * (16 + 1 + 28);
/** A card's title, `w` glyph pixels wide, at its size, or as much smaller as it has to be to stand in the card (never smaller than its buttons): «Ekstranummer · Middelalderparken» lost a letter at each end upright. */
export const titleFits = (w: number, dpr: number, screen: number): number => {
  const least = pageCellOf("button", dpr);
  let c = pageCellOf("title", dpr);
  while (c > least && (w * c) / dpr > screen - CARD_KEEPS) c--;
  return c;
};

const SVG = "http://www.w3.org/2000/svg";
/** An element's words set in the letters, at its kind's size, and kept so as the page changes them. */
export function letterEl(el: HTMLElement, kind: keyof typeof PAGE_CAPS) {
  if (el.hasAttribute("data-lt")) return;
  el.setAttribute("data-lt", kind);
  let shown: string | null = null;
  const set = () => {
    const text = (el.textContent ?? "").replace(/\s+/g, " ").trim();
    const had = el.querySelector(":scope > svg.lt");
    if (text === shown && had) return;
    shown = text;
    had?.remove();
    if (!text) return;
    const d = window.devicePixelRatio || 1;
    const w = width(text);
    const c = kind === "title" ? titleFits(w, d, window.innerWidth) : pageCellOf(kind, d);
    const svg = document.createElementNS(SVG, "svg");
    svg.setAttribute("class", "lt");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("viewBox", `0 0 ${w} ${ROWS}`);
    // Its size in its own style: the bar's rules for its icons (`.lives svg`) must not size it.
    svg.style.width = `${(w * c) / d}px`;
    svg.style.height = `${(ROWS * c) / d}px`;
    svg.setAttribute("shape-rendering", "crispEdges");
    svg.setAttribute("fill", "currentColor");
    svg.appendChild(document.createElementNS(SVG, "path")).setAttribute("d", path(text));
    el.appendChild(svg);
  };
  set();
  new MutationObserver(set).observe(el, { childList: true, characterData: true, subtree: true });
}

/** A card's titles and buttons in the letters, those it has and those put in it later (the pause's "How it ran" and its panel). */
export function letterCard(card: HTMLElement) {
  const each = () => {
    for (const el of card.querySelectorAll<HTMLElement>("strong")) letterEl(el, "title");
    for (const el of card.querySelectorAll<HTMLElement>(".actions button")) letterEl(el, "button");
  };
  each();
  new MutationObserver(each).observe(card, { childList: true, subtree: true });
}

/**
 * The page's own words in the letters, put on as the letters are (`install`): the bar's numbers, the cards' titles and their buttons
 * (order 91); and since order 102 (ADR 0084) the short labels ADR 0073 point 8 had left in the system font: the map's controls (Feel,
 * Walk, and Help since order 106; Settings since order 112), the site's name and its links in the bar, and the mound's bar inside the page: the site's name, the mound's clock, best time and
 * curses at the bar's numbers' size, the rest at the buttons'. Each found here by its place in `index.html`, so the first script
 * names none of them.
 */
function letterPage() {
  const all = (s: string) => document.querySelectorAll<HTMLElement>(s);
  for (const el of all("#clock, #best, #lives > span, #coinn, #goldn, .me, #mz-clock, #mz-best, #mz-deaths")) letterEl(el, "count");
  for (const el of all(".apps a, #feel, #walk, #setup, #assist, #mz-back, #mz-name, #mz-level")) letterEl(el, "button");
  const card = document.getElementById("finish");
  if (card) letterCard(card);
  fitLinks();
  addEventListener("resize", fitLinks);
}

/** The lettered links' least width, the padding either side of their words and the gap between them on a touch screen (`styles.css`). */
const LINK = { min: 44, pad: 3, gap: 8 };
/**
 * The site's links keep one row (the lead, order 102): at a ratio under 3 the letters' whole device pixels make them wider than the
 * system font's words (400 px of 380 at 412 x 915 at 2.625, the same at 414 at 2), and the last took a row of its own. Where the lettered
 * links do not keep one row they are shown in the system font, as before order 102 (`.apps.plain`); two by two under 390 px is meant.
 */
function fitLinks() {
  const apps = document.querySelector<HTMLElement>(".apps");
  const bar = document.querySelector<HTMLElement>(".bar");
  if (!apps || !bar) return;
  // Reckoned, not measured: the links are hidden in a level and shown over a card with no resize between.
  const words = [...apps.querySelectorAll<SVGElement>("a[data-lt] > svg.lt")].map((s) => parseFloat(s.style.width) || 0);
  const cs = getComputedStyle(bar);
  const room = bar.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const need = words.reduce((n, w) => n + Math.max(LINK.min, w + 2 * LINK.pad), 0) + LINK.gap * (words.length - 1);
  const touch = document.body.classList.contains("touch");
  apps.classList.toggle("plain", touch && innerWidth > 389 && innerWidth < 760 && words.length > 1 && need > room + 0.5);
}

/**
 * The letters on: the kit's words in them from now (`hand`), the page's own words set in them (`letterPage`). Not with
 * `?type=system`, where every word is drawn as before. True if they are on.
 */
export function install(system: boolean): boolean {
  if (system) return false;
  hand.own = HAND;
  if (typeof document !== "undefined") letterPage();
  return true;
}

/** Are the letters on (the kit's hand set): the page's and feel's measures follow it. */
export const lettered = () => hand.own === HAND;
/** The world's word cell now, for feel's measures. */
export const cellNow = cell;
