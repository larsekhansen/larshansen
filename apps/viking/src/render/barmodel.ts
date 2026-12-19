// The top bar on a phone, as the stylesheets lay it out (order 61), for tests only: no page draws with it. `game/frame.test.ts`
// holds the bar's height during a level at the sizes it walks with it, and `levels/kart.test.ts` the map's.
//
// It reads every size it uses from the stylesheets themselves (`styles.css`, the kit's `chrome.css`), each by the rule a phone of
// that size applies (`decl`: the rule's media and selector, as written), and packs the bar's things into rows as the browser does
// (a row wraps when what is in it is wider than the room the bar's padding and the safe sides leave), the words measured in the
// widest font the game is seen in here (`widest.ts`, DejaVu Sans Bold). Its heights are the census's (`tools/words.ts --what=bars`,
// the browser's layout) to the pixel at every size and state it was asked, `apps/viking/tools/review/o61/after.md`. What it cannot
// see: a rule it does not read (a new one changes nothing here until the model is told), and fonts other than the widest.
//
// Since order 62 it also says where each target in the bar is (`targets`: the sound; on the map the site's links; in the mound the way
// out, the level and the sound), as the browser hits it (a pseudo-element that widens a target counted), and `mazeBarModel` lays out
// the maze's own page's bar the same way from its own stylesheet; `game/frame.test.ts` holds every target on the screen, out of the
// safe strips, at least 44 px each way and 8 px from the next. Their places are the census's (`tools/words.ts --what=targets`) to the
// pixel (`apps/viking/tools/review/o62/after.md`).
//
// Since order 65 it says what lies over a target (`over`: the rune slots, painted over the links and the sound), so the frame test holds
// how tall each answers where a thumb aims as the census did (`apps/viking/tools/review/o65/after.md`); and `cardModel` lays out the
// cards (where one stands under the bar, how far down it reaches, its buttons), which order 62 left to the census.

import { width } from "./letters";
import { pageCellOf } from "./lettering";
import { plain, widest } from "./widest";

/**
 * The site's links in the game's own letters (order 102, ADR 0084), as the page draws them unless `?type=system` (`TYPE=system` here, as
 * `game/framewalk.ts` reads it): the letters' width at a pixel ratio (3 unless the state says), and their own padding and least width.
 */
const LETTERS = (process.env.TYPE ?? "letters") !== "system";

export interface Insets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/**
 * What the bar holds: during a level (`playing`), or on the line map; line 2's runes too (`sixteen`); skilling in the level; gold found;
 * how many lives (99 by default: the widest count, two digits, a long visit's; a visit starts with 3). Skilling is counted at its widest.
 */
export interface BarState {
  playing: boolean;
  sixteen: boolean;
  coins?: boolean;
  gold?: boolean;
  lives?: number;
  /** In the mound inside the page (order 62): its level's name and number; the clock and the curses as shown (at their widest by default). */
  maze?: { name: string; level: number; clock?: string; curses?: string };
  /** The pixel ratio (3 by default): the site's links' width in the game's own letters (order 102). */
  dpr?: number;
  /** The line map folded as in a level (order 85: on a phone, but under the opening card): no name, no links. */
  folded?: boolean;
  /** With `playing`, on a phone on its side: a level's card is up (order 97), the bar as in play with the sound in the pause's place. */
  card?: boolean;
  /** With `playing`: help is on (order 106, ADR 0088), five hearts. */
  help?: boolean;
}

/** A target in the bar: its name and its box as the browser hits it, CSS px from the screen's top left (x0, y0, x1, y1). */
export interface Target {
  name: string;
  box: [number, number, number, number];
}

export interface BarRow {
  /** What stands in it. */
  what: string;
  /** Its width as laid out, and the room it has (CSS px). */
  wide: number;
  room: number;
  /** Its height in the flow (a target's look at its top, its reach over the next row not counted). */
  high: number;
}

export interface Bar {
  /** From the screen's top to the bar's foot, its border included (CSS px). */
  height: number;
  rows: BarRow[];
  /** Rows wider than their room: each would wrap (upright) or run off the screen's side (on its side). */
  wraps: string[];
  /** Every target in it (order 62). */
  targets: Target[];
  /**
   * What lies over a target where they meet (order 65; order 62's census measured it, the suite did not): the rune slots, which the page
   * places (`position: relative`, for their ticks) after the site's links and over the sound (a static button) in its paint.
   */
  over: Target[];
  /** The targets hit as the disc they are (the kit's round `.tool`; none since order 85 made this page's square, so all of it answers). */
  discs: string[];
}

interface Rule {
  media: string | null;
  selectors: string[];
  decls: Record<string, string>;
}

/** The stylesheet's rules, comments out, one level of `@media` (all these sheets have). */
export function parseRules(css: string): Rule[] {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const out: Rule[] = [];
  let i = 0;
  const block = (media: string | null, end: number) => {
    while (i < end) {
      const open = text.indexOf("{", i);
      if (open < 0 || open >= end) break;
      const head = text.slice(i, open).trim();
      if (head.startsWith("@media")) {
        // Its inner rules, to its own closing brace.
        let depth = 1;
        let j = open + 1;
        for (; j < text.length && depth; j++) depth += text[j] === "{" ? 1 : text[j] === "}" ? -1 : 0;
        i = open + 1;
        block(head.slice(6).trim(), j - 1);
        i = j;
        continue;
      }
      const close = text.indexOf("}", open);
      const decls: Record<string, string> = {};
      for (const d of text.slice(open + 1, close).split(";")) {
        const k = d.indexOf(":");
        if (k > 0) decls[d.slice(0, k).trim()] = d.slice(k + 1).trim();
      }
      if (!head.startsWith("@")) out.push({ media, selectors: head.split(",").map((s) => s.trim().replace(/\s+/g, " ")), decls });
      i = close + 1;
    }
  };
  block(null, text.length);
  return out;
}

/**
 * A length as written, in CSS px, with the safe area's insets (`var(--safe-*, env(safe-area-inset-*))`, as every stylesheet here reads
 * them) put in: px and em (16 px, or the `em` given), `calc`, `min`, `max`, `+`, `-`, and since order 65 `*` and `/`. Anything else is an error, not a guess.
 */
/** `em`: the element's font size (16, the page's; a card's is 14, the kit's `.card`, read by `cardModel` since order 85). */
export function lengthOf(v: string, safe: Insets = { top: 0, right: 0, bottom: 0, left: 0 }, em = 16): number {
  const text = v.replace(/var\(--safe-(top|right|bottom|left),\s*env\(safe-area-inset-\1\)\)/g, (_, side: keyof Insets) => `${safe[side]}px`).trim();
  let i = 0;
  const fail = (): never => {
    throw new Error(`the bar's model cannot read "${v}" as a length`);
  };
  const ws = () => {
    while (text[i] === " ") i++;
  };
  const term = (): number => {
    ws();
    const fn = /^(calc|min|max)\(/.exec(text.slice(i));
    if (fn) {
      i += fn[0].length;
      const args = [sum()];
      while (text[i] === ",") (i++, args.push(sum()));
      ws();
      if (text[i++] !== ")") fail();
      return fn[1] === "min" ? Math.min(...args) : fn[1] === "max" ? Math.max(...args) : args[0];
    }
    if (text[i] === "(") {
      i++;
      const v2 = sum();
      ws();
      if (text[i++] !== ")") fail();
      return v2;
    }
    const m = /^(-?[\d.]+)(px|em)?/.exec(text.slice(i));
    if (!m) fail();
    i += m![0].length;
    return Number(m![1]) * (m![2] === "em" ? em : 1);
  };
  // A product (since order 65, for the opening card's width on a short screen: `2 * max(...)`); a number alone is a factor.
  const product = (): number => {
    let a = term();
    for (;;) {
      ws();
      const op = text[i];
      if (op !== "*" && op !== "/") return a;
      i++;
      const b = term();
      a = op === "*" ? a * b : a / b;
    }
  };
  const sum = (): number => {
    let a = product();
    for (;;) {
      ws();
      const op = text[i];
      if (op !== "+" && op !== "-") return a;
      i++;
      const b = product();
      a = op === "+" ? a + b : a - b;
    }
  };
  const out = sum();
  ws();
  if (i < text.length) fail();
  return out;
}

/** A shorthand's four sides (top, right, bottom, left), each a length as written, at this safe area. */
export function sidesOf(v: string, safe?: Insets): [number, number, number, number] {
  // Split at the spaces outside brackets.
  const parts: string[] = [];
  let depth = 0;
  let cur = "";
  for (const c of v.trim()) {
    if (c === "(") depth++;
    if (c === ")") depth--;
    if (c === " " && depth === 0) {
      if (cur) parts.push(cur);
      cur = "";
    } else cur += c;
  }
  if (cur) parts.push(cur);
  const n = parts.map((p) => (p === "auto" ? NaN : lengthOf(p, safe)));
  const [t, r = t, b = t, l = r] = n;
  return [t, r, b, l];
}

/** The bar's model over these stylesheets: `layout` for a screen and a state. */
export function barModel(styles: string, chrome: string) {
  const rules = [...parseRules(chrome), ...parseRules(styles)];
  /** A declaration of the last rule with exactly this media and this selector (one of its list), as written; it must be there. */
  const decl = (media: string | null, selector: string, prop: string): string => {
    let v: string | undefined;
    for (const r of rules) if (r.media === media && r.selectors.includes(selector) && r.decls[prop] !== undefined) v = r.decls[prop];
    if (v === undefined) throw new Error(`the bar's model reads ${selector} { ${prop} }${media ? ` in @media ${media}` : ""}, which the stylesheets no longer have`);
    return v;
  };
  /** The same, where the declaration may be missing (a planted fault's, or one only some sizes have). */
  const maybe = (media: string | null, selector: string, prop: string): string | undefined => {
    try {
      return decl(media, selector, prop);
    } catch {
      return undefined;
    }
  };
  const px = (v: string) => {
    const m = /^(-?[\d.]+)(px|em)?$/.exec(v.trim());
    if (!m) throw new Error(`the bar's model cannot read "${v}" as a length`);
    return Number(m[1]) * (m[2] === "em" ? 16 : 1);
  };
  /** The two values of a `gap` (row, then column). */
  const gap = (v: string) => {
    const [r, c] = v.split(/\s+/).map(px);
    return { row: r, col: c ?? r };
  };
  const PHONE = "(max-width: 1023px), (max-height: 599px)";
  const SIDE = "(orientation: landscape) and (max-height: 599px)";
  const SIDE_SHORT = "(orientation: landscape) and (max-height: 599px) and (max-width: 759px)";
  const UP = "(max-width: 480px)";
  const FIVE_UP = "(orientation: portrait) and (max-width: 411px)";
  const FIVE_SIDE = "(orientation: landscape) and (max-height: 599px) and (max-width: 843px)";
  const FIVE_NARROW = "(orientation: portrait) and (max-width: 374px)";
  /** A line of words at 16 px in the game's bar (the name, the clock, a count): the census's height for it. */
  const LINE = 19.3;

  return function layout(w: number, h: number, safe: Insets, st: BarState): Bar {
    const upright = h > w;
    const side = !upright && h <= 599;
    const short = side && w <= 759;
    // The bar's padding on a phone: its top over the notch, its sides at least 10 px or the notch.
    const top = 4 + safe.top;
    const bottom = 4;
    const border = px(decl(null, ".bar", "border-bottom").split(/\s+/)[0]);
    const room = w - Math.max(10, safe.left) - Math.max(10, safe.right);
    const barGap = gap(decl(PHONE, "body.touch .bar", "gap"));
    // The button at the run's end: a 56 px target, its look at its top, taking `height + margins` of its row. In a level the pause, the
    // sound gone from the bar (order 85: it is on the pause's card); on the map and in the mound the sound, no pause.
    const tool = px(decl(PHONE, "body.touch .tool", "width"));
    const [mt, , mb] = decl(PHONE, "body.touch .tool", "margin").split(/\s+/).map(px);
    const toolH = px(decl(PHONE, "body.touch .tool", "height"));
    const toolFlow = toolH + mt + mb;
    // Over a level's card on its side (order 97) the sound again, the pause gone: the card's rules over the play's, in the side's media.
    const CARD = "body.touch.playing:has(#finish:not([hidden]):not(.paused))";
    const carded = st.playing && !!st.card && side;
    const end = st.playing && !st.maze && !carded ? { name: "pause", id: "#pause", gone: "body.touch.playing #mute" } : { name: "sound", id: "#mute", gone: carded ? `${CARD} #pause` : "body.touch:not(.playing) #pause" };
    if (decl(carded ? SIDE : PHONE, end.gone, "display") !== "none") throw new Error(`the bar's model knows ${end.gone} as hidden (order 85: one button at the run's end)`);
    if (carded && decl(SIDE, `${CARD} #mute`, "display") === "none") throw new Error("the bar's model knows the sound as shown over a level's card on its side (order 97)");
    // Its right margin: none, so its target ends at the bar's padding (a planted fault's pushes it on, `PLANT=push`).
    if (decl(PHONE, `body.touch ${end.id}`, "margin-left") !== "auto") throw new Error(`the bar's model knows the ${end.name} as pushed to its row's end (margin-left: auto)`);
    const toolRight = lengthOf(maybe(PHONE, `body.touch ${end.id}`, "margin-right") ?? "0", safe);
    const discs = (maybe(PHONE, "body.touch .tool", "border-radius") ?? decl(null, ".tool", "border-radius")) === "0" ? [] : [end.name];
    const padL = Math.max(10, safe.left);
    const padR = Math.max(10, safe.right);

    // The rune slots: their sizes by the rule that wins at this size and in this state.
    const slot = (() => {
      if (upright) {
        if (st.sixteen) return { w: px(decl(PHONE, "body.touch .run.sixteen .runes li", "width")), h: px(decl(UP, ".run.sixteen .runes li", "height")), gap: px(decl(null, ".run.sixteen .runes", "gap")) };
        return { w: px(decl(UP, ".runes li", "width")), h: px(decl(UP, ".runes li", "height")), gap: px(decl(null, ".runes", "gap")) };
      }
      if (!st.sixteen) return { w: px(decl(SIDE, "body.touch .runes li", "width")), h: px(decl(SIDE, "body.touch .runes li", "height")), gap: px(decl(null, ".runes", "gap")) };
      if (!st.playing) return { w: px(decl(SIDE, "body.touch:not(.playing) .run.sixteen .runes li", "width")), h: px(decl(SIDE, "body.touch:not(.playing) .run.sixteen .runes li", "height")), gap: px(decl(null, ".run.sixteen .runes", "gap")) };
      return {
        w: px(short ? decl(SIDE_SHORT, "body.touch.playing .run.sixteen .runes li", "width") : decl(SIDE, "body.touch .run.sixteen .runes li", "width")),
        h: px(decl(SIDE, "body.touch .run.sixteen .runes li", "height")),
        gap: px(decl(null, ".run.sixteen .runes", "gap"))
      };
    })();
    const runGap = upright ? gap(decl(UP, ".run", "gap")) : short && st.playing ? gap(decl(SIDE_SHORT, "body.touch.playing .run", "gap")) : gap(decl(SIDE, "body.touch .run", "gap"));
    const group = (n: number) => n * slot.w + (n - 1) * slot.gap;
    /** The rune slots of a runes' row from `x0`, centred in a row `rowH` tall from `rowTop` (order 65: what lies over a target). */
    const slots: Target[] = [];
    const slotsAt = (x0: number, rowTop: number, rowH: number) => {
      const y0 = rowTop + (rowH - slot.h) / 2;
      let x = x0;
      for (let i = 0; i < 10; i++) slots.push({ name: `rune ${i + 1}`, box: [x + i * (slot.w + slot.gap), y0, x + i * (slot.w + slot.gap) + slot.w, y0 + slot.h] });
      if (!st.sixteen) return;
      x += group(10) + runGap.col + px(decl(null, ".runes.two", "margin-left"));
      for (let i = 0; i < 6; i++) slots.push({ name: `rune ${i + 11}`, box: [x + i * (slot.w + slot.gap), y0, x + i * (slot.w + slot.gap) + slot.w, y0 + slot.h] });
    };
    // Line 1's ten, and line 2's six a little apart (its margin), with the run's gap between.
    const runes = st.sixteen ? [{ what: "runes", w: group(10) }, { what: "runes2", w: px(decl(null, ".runes.two", "margin-left")) + group(6) }] : [{ what: "runes", w: group(10) }];
    const digits = (s: string, size = 16) => widest(s, size);
    // The clock: its words or its least width (4.6 em, or none from 760 px).
    const clock = Math.max(w >= 760 ? 0 : px(decl(null, ".clock", "min-width")), digits("88:88.8"));
    // The hearts (three, a gap of 2) and the lives (a helmet, a gap of 2, two digits at most), the hearts not on the map.
    // At three CSS px an art pixel since order 85, at two on a small phone on its side in a level (no room for three there).
    const small = (sel: string, base: string) => px((short && st.playing ? maybe(SIDE_SHORT, `body.touch.playing ${sel}`, "width") : undefined) ?? decl(null, base, "width"));
    // With help five (order 106, ADR 0088): where five at their size would wrap the row (upright under 412 px, on its side under 844), at
    // two CSS px an art pixel; upright under 375 px and on a small phone on its side close together, and the lives nearer (styles.css).
    const five = st.playing && !!st.help;
    const FIVE = "body.touch.playing .hearts:has(> svg:nth-child(5):not(.more))";
    const fiveAt = !five ? null : upright ? (w <= 411 ? FIVE_UP : null) : side && w <= 843 ? FIVE_SIDE : null;
    const narrow = five && ((upright && w <= 374) || short);
    const NARROW = upright ? FIVE_NARROW : SIDE_SHORT;
    const heart = (fiveAt ? px(maybe(fiveAt, `${FIVE} svg`, "width") ?? "0") : 0) || small(".hearts svg", ".hearts svg");
    const helmet = small(".lives svg", ".lives svg");
    const inner = px(decl(null, ".hearts", "gap"));
    const lives = helmet + inner + digits(String(st.lives ?? 99));
    const between = narrow ? px(maybe(NARROW, FIVE, "gap") ?? decl(null, ".hearts", "gap")) : inner;
    const toLives = px((narrow ? maybe(NARROW, "body.touch.playing .life:has(> .hearts > svg:nth-child(5):not(.more))", "gap") : undefined) ?? decl(null, ".life", "gap"));
    const life = st.playing ? (five ? 5 : 3) * heart + (five ? 4 : 2) * between + toLives + lives : lives;
    const coin = small(".coins i", ".coins i") + px(decl(null, ".coins", "gap")) + digits("88/88");
    const goldW = px(decl(null, ".goldcount i", "width")) + px(decl(null, ".goldcount", "gap")) + digits("88");
    // What the run holds besides the runes: in a level the clock, the hearts and lives, the skilling; on the map the lives and the gold.
    const rest = (st.playing ? [{ what: "clock", w: clock, h: LINE }, { what: "lives", w: life, h: LINE }] : [{ what: "lives", w: life, h: LINE }])
      .concat(st.playing && st.coins ? [{ what: "skilling", w: coin, h: LINE }] : [])
      .concat(!st.playing && st.gold ? [{ what: "gold", w: goldW, h: LINE }] : []);
    const sum = (xs: { w: number }[], g: number) => xs.reduce((a, x) => a + x.w, 0) + Math.max(0, xs.length - 1) * g;

    // The site's links (on the map): words at their size, a target of at least 56 px with its padding, 8 px apart.
    const LINKS = ["Gamle Oslo", "QR-verkstedet", "Jernhaugen", "GitHub"];
    const linkFont = px(decl(PHONE, "body.touch .apps a", "font-size"));
    const linkMin = px(decl(PHONE, "body.touch .apps a", "min-width"));
    const linkPad = px(decl(PHONE, "body.touch .apps a", "padding").split(/\s+/)[1]);
    const dpr = st.dpr ?? 3;
    const lettered = LETTERS && { pad: px(decl(PHONE, "body.touch .apps a[data-lt]", "padding").split(/\s+/)[1]), min: px(decl(PHONE, "body.touch .apps a[data-lt]", "min-width")) };
    const linkGap = gap(decl(PHONE, "body.touch .apps ul", "gap"));
    const plainLinks = LINKS.map((t) => ({ what: t, w: Math.max(linkMin, widest(t, linkFont) + 2 * linkPad) }));
    const letteredLinks = lettered && LINKS.map((t) => ({ what: t, w: Math.max(lettered.min, (width(t) * pageCellOf("button", dpr)) / dpr + 2 * lettered.pad) }));
    // In the letters where they keep one row (or stand two by two under 390 px); else in the system font as before (the lead, order
    // 102: at a ratio under 3 the letters' whole device pixels make them wider, 400 px of 380 at 412 x 915 at 2.625).
    const links = letteredLinks && (w <= 389 || letteredLinks.reduce((a, l) => a + l.w, 0) + (LINKS.length - 1) * linkGap.col <= room + 0.5) ? letteredLinks : plainLinks;
    const linkH = px(decl(PHONE, "body.touch .apps a", "height"));
    const [lt, , lb] = decl(PHONE, "body.touch .apps a", "margin").split(/\s+/).map(px);
    const linkFlow = linkH + lt + (lb ?? lt);
    const name = { what: "name", w: widest("Lars Hansen", 16), h: LINE };

    const rows: BarRow[] = [];
    const row = (what: string, wide: number, high: number, inRoom = room) => rows.push({ what, wide, room: inRoom, high });
    const targets: Target[] = [];
    let stack: number[] = [];
    /** The sound or the pause at its row's end (`margin-left: auto`): its flow box ends at the bar's padding, or past it where the row is wider. */
    const sound = (rowTop: number, rowH: number, before: number) => {
      const x1 = Math.max(w - padR, padL + before + tool) - toolRight;
      const y0 = rowTop + (rowH - toolFlow) / 2 + mt;
      targets.push({ name: end.name, box: [x1 - tool, y0, x1, y0 + toolH] });
    };
    /** The site's links in a row from `x0`, each a target `linkH` tall from `mTop` over its flow box. */
    const linkRow = (x0: number, rowTop: number, rowH: number, mTop: number, flowH: number) => {
      let x = x0;
      for (const l of links) {
        const y0 = rowTop + (rowH - flowH) / 2 + mTop;
        targets.push({ name: `link ${l.what}`, box: [x, y0, x + l.w, y0 + linkH] });
        x += l.w + linkGap.col;
      }
    };
    if (st.maze) {
      // In the mound inside the page (order 62): the run is the mound's header (the way out, the level, then the mound's name, the
      // clock and the curses, wrapping inside it) and the sound at the end.
      const LINE14 = 16.67;
      const runCol = gap(upright ? decl(null, ".in-maze .run", "gap") : decl(SIDE, "body.touch .run", "gap")).col;
      const hudCol = gap(decl(null, ".in-maze .mazehud", "gap")).col;
      if (decl(null, "body.touch.in-maze .mazehud", "row-gap") !== "0") throw new Error("the bar's model knows the mound's header with no gap between its lines");
      const [, bpR, , bpL] = sidesOf(decl(null, "body.touch .mazehud .back", "padding"));
      const backH = px(decl(null, "body.touch .mazehud .back", "height"));
      const [bmt, , bmb] = sidesOf(decl(null, "body.touch .mazehud .back", "margin"));
      const backW = Math.max(px(decl(null, "body.touch .mazehud .back", "min-width")), widest("Vikingfjorden", 13) + bpL + bpR);
      const backFlow = backH + bmt + bmb;
      const [, lpR, , lpL] = sidesOf(decl(null, ".mazehud button.lvl", "padding"));
      const lvlW = plain(`${st.maze.level} / 7`, 14) + lpL + lpR;
      const lvlH = LINE14 + 1;
      const lvlMr = px(decl(null, "body.touch .mazehud button.lvl", "margin-right"));
      const [pl, pt, pw, ph] = ["left", "top", "width", "height"].map((k) => px(decl(null, "body.touch .mazehud button.lvl::before", k)));
      const items = [
        { what: "way out", w: backW, h: backFlow },
        { what: "level", w: lvlW + lvlMr, h: lvlH },
        { what: "name", w: widest(st.maze.name, 14), h: LINE14 },
        { what: "clock", w: widest(st.maze.clock ?? "9:59.9", 14), h: LINE14 },
        { what: "curses", w: plain(st.maze.curses ?? "× 99", 14), h: LINE14 }
      ];
      const hudW = room - tool - runCol;
      const lines: { what: string[]; wide: number; high: number }[] = [];
      for (const it of items) {
        const last = lines[lines.length - 1];
        if (last && last.wide + hudCol + it.w <= hudW + 0.5) (last.what.push(it.what), (last.wide += hudCol + it.w), (last.high = Math.max(last.high, it.h)));
        else lines.push({ what: [it.what], wide: it.w, high: it.h });
      }
      for (const l of lines) row(l.what.join(" "), l.wide, l.high, hudW);
      const hudH = lines.reduce((a, l) => a + l.high, 0);
      const runH = Math.max(hudH, toolFlow);
      const hudTop = top + (runH - hudH) / 2;
      const by = hudTop + (lines[0].high - backFlow) / 2 + bmt;
      targets.push({ name: "way out", box: [padL, by, padL + backW, by + backH] });
      // The level follows the way out in its first line; its target is the square its pseudo-element makes from its left edge down.
      if (lines[0].what[1] !== "level") throw new Error("the bar's model knows the level beside the way out (order 62)");
      const lx = padL + backW + hudCol;
      const ly = hudTop + (lines[0].high - lvlH) / 2;
      targets.push({ name: "level", box: [Math.min(lx, lx + pl), Math.min(ly, ly + pt), Math.max(lx + lvlW, lx + pl + pw), Math.max(ly + lvlH, ly + pt + ph)] });
      sound(top, runH, hudW + runCol);
      stack = [runH];
    } else if (st.playing || st.folded) {
      // In a level, and since order 85 the map folded as a level is (the lives, the gold and the sound where the clock, the hearts, the
      // skilling and the pause are in a level).
      if (upright) {
        // Two rows: the runes, then the rest with the sound at its end; an empty line between (the run's break) gives two gaps.
        row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), slot.h);
        row(rest.map((r) => r.what).join(" ") + " sound", sum([...rest, { w: tool }], runGap.col), Math.max(LINE, toolFlow));
        stack = [rows[0].high, runGap.row, 0, runGap.row, rows[1].high];
        sound(top + rows[0].high + 2 * runGap.row, rows[1].high, sum(rest, runGap.col) + runGap.col);
        slotsAt(padL, top, rows[0].high);
      } else {
        row(runes.map((r) => r.what).join(" ") + " " + rest.map((r) => r.what).join(" ") + " sound", sum([...runes, ...rest, { w: tool }], runGap.col), Math.max(slot.h, toolFlow));
        stack = [rows[0].high];
        sound(top, rows[0].high, sum([...runes, ...rest], runGap.col) + runGap.col);
        slotsAt(padL, top, rows[0].high);
      }
    } else if (upright && w <= 389) {
      // The map under 390 px (order 61): the name with the lives, the gold and the sound; the runes (8 px lower since order 62, clear of
      // the sound's target); the links two by two. The links start where their targets keep 8 px from the sound's (`margin-top`).
      const UNDER = "(max-width: 389px)";
      const MAP = "body.touch.on-map:has(.card.story)";
      const runeRow = Math.max(slot.h, px(decl(UNDER, `${MAP} .run > .runes`, "min-height")));
      const runesDown = lengthOf(maybe(UNDER, `${MAP} .run > .runes`, "margin-top") ?? "0");
      const appsDown = px(decl(UNDER, `${MAP} .apps`, "margin-top"));
      const cell = (room - linkGap.col) / 2;
      row(["name", ...rest.map((r) => r.what), "sound"].join(" "), sum([name, ...rest, { w: tool }], barGap.col), Math.max(LINE, toolFlow));
      row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), runeRow);
      for (const pair of [links.slice(0, 2), links.slice(2)]) row(pair.map((l) => l.what).join(", "), Math.max(...pair.map((l) => l.w)), linkFlow, cell);
      stack = [rows[0].high, barGap.row, runesDown + rows[1].high, barGap.row + appsDown, linkFlow, linkGap.row, linkFlow];
      sound(top, rows[0].high, sum([name, ...rest], barGap.col) + barGap.col);
      slotsAt(padL, top + rows[0].high + barGap.row + runesDown, runeRow);
      const first = top + rows[0].high + barGap.row + runesDown + rows[1].high + barGap.row + appsDown;
      links.forEach((l, i) => {
        const x0 = padL + (i % 2) * (cell + linkGap.col);
        const y0 = first + Math.floor(i / 2) * (linkFlow + linkGap.row) + lt;
        targets.push({ name: `link ${l.what}`, box: [x0, y0, x0 + cell, y0 + linkH] });
      });
    } else if (upright) {
      // From 390 px: the name, the links in one row, the runes, then the lives (and gold) with the sound.
      row("name", name.w, LINE);
      row(links.map((l) => l.what).join(", "), sum(links, linkGap.col), linkFlow);
      row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), slot.h);
      row(rest.map((r) => r.what).join(" ") + " sound", sum([...rest, { w: tool }], runGap.col), Math.max(LINE, toolFlow));
      stack = [rows[0].high, barGap.row, rows[1].high, barGap.row, rows[2].high, runGap.row, 0, runGap.row, rows[3].high];
      const linksTop = top + rows[0].high + barGap.row;
      linkRow(padL, linksTop, linkFlow, lt, linkFlow);
      sound(linksTop + linkFlow + barGap.row + rows[2].high + 2 * runGap.row, rows[3].high, sum(rest, runGap.col) + runGap.col);
      slotsAt(padL, linksTop + linkFlow + barGap.row, rows[2].high);
    } else {
      // On its side: the links, then the run, in one row where it has the room; else (order 61, the bar wraps there) the links one row
      // and the run another: since order 62 the run's on top (`wrap-reverse`), as it stands during a level, the links under it.
      const [sideTop, , sideBottom] = decl(SIDE, "body.touch .apps a", "margin").split(/\s+/).map(px);
      const wrap = decl(SIDE, "body.touch:not(.playing):not(.in-maze) .bar", "flex-wrap");
      if (wrap !== "wrap" && wrap !== "wrap-reverse") throw new Error("the bar's model knows the map's bar on its side as one that wraps (order 61)");
      const linksW = sum(links, linkGap.col);
      const runW = sum([...runes, ...rest, { w: tool }], runGap.col);
      const linkFlowSide = linkH + sideTop + sideBottom;
      const runRow = Math.max(slot.h, toolFlow);
      const what = links.map((l) => l.what).join(", ") + " | " + runes.map((r) => r.what).join(" ") + " " + rest.map((r) => r.what).join(" ") + " sound";
      const before = sum([...runes, ...rest], runGap.col) + runGap.col;
      if (linksW + barGap.col + runW <= room + 0.5) {
        row(what, linksW + barGap.col + runW, Math.max(linkFlowSide, runRow));
        stack = [rows[0].high];
        linkRow(padL, top, rows[0].high, sideTop, linkFlowSide);
        sound(top, rows[0].high, linksW + barGap.col + before);
        slotsAt(padL + linksW + barGap.col, top, rows[0].high);
      } else if (wrap === "wrap-reverse") {
        row(what.split(" | ")[1], runW, runRow);
        row(links.map((l) => l.what).join(", "), linksW, linkFlowSide);
        stack = [rows[0].high, barGap.row, rows[1].high];
        sound(top, runRow, before);
        linkRow(padL, top + runRow + barGap.row, linkFlowSide, sideTop, linkFlowSide);
        slotsAt(padL, top, runRow);
      } else {
        row(links.map((l) => l.what).join(", "), linksW, linkFlowSide);
        row(what.split(" | ")[1], runW, runRow);
        stack = [rows[0].high, barGap.row, rows[1].high];
        linkRow(padL, top, linkFlowSide, sideTop, linkFlowSide);
        sound(top + linkFlowSide + barGap.row, runRow, before);
        slotsAt(padL, top + linkFlowSide + barGap.row, runRow);
      }
    }
    // Half a pixel's grace: the widest counts (two-digit lives and skilling) are summed glyph by glyph, a little wider than laid out.
    const wraps = rows.filter((r) => r.wide > r.room + 0.5).map((r) => `${r.what}: ${Math.round(r.wide)} px in ${Math.round(r.room)}`);
    const height = top + stack.reduce((a, b) => a + b, 0) + bottom + border;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    return { height: r1(height), rows, wraps, targets: targets.map((t) => ({ name: t.name, box: t.box.map(r1) as Target["box"] })), over: slots.map((t) => ({ name: t.name, box: t.box.map(r1) as Target["box"] })), discs };
  };
}

/** What the maze's own page's bar holds: the level's name and number, and the clock and the curses as wide as they come. */
export interface MazeBarState {
  name: string;
  level: number;
  /** The clock and the curses as shown (at their widest by default: "9:59.9", "× 99"). */
  clock?: string;
  curses?: string;
}

/**
 * The maze's own page's bar (order 62), as its stylesheet (`apps/iron-maze/src/styles.css`) and the kit's lay it out on a touch screen:
 * the site's name and the link to Vikingfjorden, then the run (the mound's name, the level, the clock, the curses, the sound); upright
 * the level first in the run and the sound at the bar's top right. `layout` gives its height, its rows, the rows wider than their
 * room, and every target's box as the browser hits it (the link, the level, the sound), from each declaration as written.
 */
export function mazeBarModel(styles: string, chrome: string) {
  const rules = [...parseRules(chrome), ...parseRules(styles)];
  const decl = (media: string | null, selector: string, prop: string): string => {
    let v: string | undefined;
    for (const r of rules) if (r.media === media && r.selectors.includes(selector) && r.decls[prop] !== undefined) v = r.decls[prop];
    if (v === undefined) throw new Error(`the maze bar's model reads ${selector} { ${prop} }${media ? ` in @media ${media}` : ""}, which the stylesheets no longer have`);
    return v;
  };
  const maybe = (media: string | null, selector: string, prop: string): string | undefined => {
    try {
      return decl(media, selector, prop);
    } catch {
      return undefined;
    }
  };
  const WIDE = "(min-width: 760px)";
  const UP = "(orientation: portrait)";
  /** A line of words at 16 px: the census's height for it. */
  const LINE = 19.3;

  return function layout(w: number, h: number, safe: Insets, st: MazeBarState): Bar {
    const upright = h > w;
    const wide = w >= 760;
    const [pt, pr, pb, pl] = sidesOf(decl(null, ".bar", "padding"), safe);
    const border = lengthOf(decl(null, ".bar", "border-bottom").split(/\s+/)[0]);
    const room = w - pl - pr;
    const barGap = (wide ? decl(WIDE, ".bar", "gap") : decl(null, ".bar", "gap")).split(/\s+/).map((v) => lengthOf(v));
    const [gapRow, gapCol] = [barGap[0], barGap[1] ?? barGap[0]];
    const wraps = wide ? decl(WIDE, ".bar", "flex-wrap") !== "nowrap" : decl(null, ".bar", "flex-wrap") === "wrap";
    // The site's name, and the link (one link under 900 px: the other's item is hidden there).
    // The site's name, its letters a little closer (the kit's `letter-spacing`, in em of its 16 px).
    const meW = widest("Lars Hansen", 16) + "Lars Hansen".length * lengthOf(decl(null, ".me", "letter-spacing"));
    const linkFont = lengthOf(wide ? decl(WIDE, ".apps", "font-size") : decl(null, ".apps", "font-size"));
    const [, lpR, , lpL] = sidesOf(decl(null, ".mz-touch .apps a", "padding"));
    const linkW = Math.max(lengthOf(decl(null, ".mz-touch .apps a", "min-width")), widest("Vikingfjorden", linkFont) + lpL + lpR);
    const linkH = lengthOf(decl(null, ".mz-touch .apps a", "height"));
    const [lmt, , lmb] = sidesOf(decl(null, ".mz-touch .apps a", "margin"));
    const linkFlow = linkH + lmt + lmb;
    // The run.
    const runGap = decl(null, ".run", "gap").split(/\s+/).map((v) => lengthOf(v));
    const runCol = runGap[1] ?? runGap[0];
    const nameW = widest(st.name, 16);
    const [, vpR, , vpL] = sidesOf(decl(null, ".mz-touch .run button.level", "padding"));
    const lvlW = Math.max(lengthOf(decl(null, ".mz-touch .run button.level", "min-width")), plain(`${st.level} / 7`, 14) + vpL + vpR);
    const lvlH = lengthOf(decl(null, ".mz-touch .run button.level", "height"));
    const [vmt, , vmb] = sidesOf(decl(null, ".mz-touch .run button.level", "margin"));
    const lvlFlow = lvlH + vmt + vmb;
    const clockW = widest(st.clock ?? "9:59.9", 16);
    const cursesW = plain(st.curses ?? "× 99", 14);
    const toolW = lengthOf(decl(null, ".mz-touch .tool", "width"));
    const toolH = lengthOf(decl(null, ".mz-touch .tool", "height"));
    const [tmt, tmr, tmb, tml] = sidesOf(decl(null, ".mz-touch .tool", "margin"), safe);
    const toolFlowW = toolW + tmr + tml;
    const toolFlow = toolH + tmt + tmb;
    const top = pt;
    const rows: BarRow[] = [];
    const targets: Target[] = [];
    let stack: number[] = [];
    const sum = (ws: number[], g: number) => ws.reduce((a, b) => a + b, 0) + Math.max(0, ws.length - 1) * g;
    const row1W = meW + gapCol + linkW;
    const row1H = Math.max(LINE, linkFlow);
    const link = (rowTop: number, rowH: number) => {
      const y0 = rowTop + (rowH - linkFlow) / 2 + lmt;
      targets.push({ name: "link", box: [pl + meW + gapCol, y0, pl + meW + gapCol + linkW, y0 + linkH] });
    };
    if (upright) {
      // Upright (order 62): the level first in the run, the run from the left, held 32 px tall; the sound at the bar's top right.
      if (decl(UP, ".mz-touch .run button.level", "order") !== "-1" || decl(UP, ".mz-touch #mute", "position") !== "absolute") throw new Error("the maze bar's model knows the level first and the sound at the top right upright (order 62)");
      const runMin = lengthOf(decl(UP, ".mz-touch .run", "min-height"));
      const runW = sum([lvlW, nameW, clockW, cursesW], runCol);
      const runH = Math.max(runMin, lvlFlow, LINE);
      rows.push({ what: "name link", wide: row1W, room, high: row1H }, { what: "level name clock curses", wide: runW, room, high: runH });
      stack = [row1H, gapRow, runH];
      link(top, row1H);
      const runTop = top + row1H + gapRow;
      const ly = runTop + (runH - lvlFlow) / 2 + vmt;
      targets.push({ name: "level", box: [pl, ly, pl + lvlW, ly + lvlH] });
      const sx1 = w - lengthOf(decl(UP, ".mz-touch #mute", "right"), safe) - lengthOf(maybe(UP, ".mz-touch #mute", "margin-right") ?? "0", safe);
      const sy0 = lengthOf(decl(UP, ".mz-touch #mute", "top"), safe);
      targets.push({ name: "sound", box: [sx1 - toolW, sy0, sx1, sy0 + lengthOf(decl(UP, ".mz-touch #mute", "height"))] });
    } else {
      // On its side: one row where it fits (from 760 px always, overflowing if it must), else the run under the name and the link;
      // the run at the row's right end (`margin-left: auto`), the sound last.
      const runWs = [nameW, lvlW, clockW, cursesW, toolFlowW];
      const runW = sum(runWs, runCol);
      const runH = Math.max(LINE, lvlFlow, toolFlow);
      const one = !wraps || row1W + gapCol + runW <= room + 0.5;
      let runTop = top;
      let runX1: number;
      if (one) {
        const high = Math.max(row1H, runH);
        rows.push({ what: "name link | name level clock curses sound", wide: row1W + gapCol + runW, room, high });
        stack = [high];
        link(top, high);
        runX1 = Math.max(w - pr, pl + row1W + gapCol + runW);
        runTop = top + (high - runH) / 2;
      } else {
        rows.push({ what: "name link", wide: row1W, room, high: row1H }, { what: "name level clock curses sound", wide: runW, room, high: runH });
        stack = [row1H, gapRow, runH];
        link(top, row1H);
        runTop = top + row1H + gapRow;
        runX1 = Math.max(w - pr, pl + runW);
      }
      const sx1 = runX1 - tmr;
      const sy0 = runTop + (runH - toolFlow) / 2 + tmt;
      targets.push({ name: "sound", box: [sx1 - toolW, sy0, sx1, sy0 + toolH] });
      const lx1 = runX1 - toolFlowW - runCol - cursesW - runCol - clockW - runCol;
      const ly = runTop + (runH - lvlFlow) / 2 + vmt;
      targets.push({ name: "level", box: [lx1 - lvlW, ly, lx1, ly + lvlH] });
    }
    const height = top + stack.reduce((a, b) => a + b, 0) + pb + border;
    const r1 = (v: number) => Math.round(v * 10) / 10;
    const wrapsOut = rows.filter((r) => r.wide > r.room + 0.5).map((r) => `${r.what}: ${Math.round(r.wide)} px in ${Math.round(r.room)}`);
    return { height: r1(height), rows, wraps: wrapsOut, targets: targets.map((t) => ({ name: t.name, box: t.box.map(r1) as Target["box"] })), over: [], discs: ["sound"] };
  };
}

/**
 * A card over the page (order 65): a level's end and the endings and Game over (`#finish`), the pause (`#finish.paused`, order 85: upright
 * its buttons a column as wide as the card), or the opening card (`.card.story`), and its buttons' words.
 */
export interface CardState {
  kind: "finish" | "paused" | "story";
  buttons: readonly string[];
}

/** Where a card stands and where its buttons are (CSS px from the screen's top left). */
export interface CardLayout {
  /** Its top, and the foot of the most of it the screen shows (its `max-height`: taller, it scrolls). */
  top: number;
  foot: number;
  /** The most it may be across, its padding inside that, and its buttons. */
  width: number;
  pad: [number, number, number, number];
  /** Each button's box, its row at the card's foot as the card shows it scrolled to its end (or, the opening card, its sticky row there). */
  buttons: Target[];
  /** Buttons wider than the card's inside: a button does not wrap its words (`white-space: nowrap`), so it would run past the card's edge. */
  wider: string[];
}

/**
 * The cards on a phone (order 65; order 62 held them only by the census): where a card stands under the bar and how far down the screen
 * it reaches, and its buttons, as `styles.css` and the kit's `chrome.css` lay them out on a touch screen. Each read from its rule as written:
 * the card's `top` and `max-height` (the bar's foot, `--bar`, put in: the bar's model's height), its padding, the opening card's width
 * and a level's card's `max-width`, the buttons' least size and padding, their row's gap and margin. A card is centred across the
 * screen (`left: 50%` and its own half back), its buttons' row centred in it (they wrap where a row is wider than the card's inside).
 * What it cannot see: a card's words (how tall it is): its buttons' row is placed where it stands with the card scrolled to its end,
 * the lowest it can be.
 */
export function cardModel(styles: string, chrome: string) {
  const rules = [...parseRules(chrome), ...parseRules(styles)];
  const decl = (media: string | null, selector: string, prop: string): string => {
    let v: string | undefined;
    for (const r of rules) if (r.media === media && r.selectors.includes(selector) && r.decls[prop] !== undefined) v = r.decls[prop];
    if (v === undefined) throw new Error(`the card's model reads ${selector} { ${prop} }${media ? ` in @media ${media}` : ""}, which the stylesheets no longer have`);
    return v;
  };
  // A card's em is its own font size (the kit's `.card`, 14 px; order 85: the model had read 16, so `36em` was 576 px, not 504).
  const em = lengthOf(decl(null, ".card", "font-size"));
  /** A length with the bar's foot and percentages of `of` put in. */
  const len = (v: string, safe: Insets, bar: number, of: number) => lengthOf(v.replace(/var\(--bar,\s*0px\)/g, `${bar}px`).replace(/(-?[\d.]+)%/g, (_, n: string) => `${(Number(n) * of) / 100}px`), safe, em);
  return function layout(w: number, h: number, safe: Insets, bar: number, card: CardState): CardLayout {
    const top = len(decl(null, "body.touch .card", "top"), safe, bar, h);
    const foot = top + len(decl(null, "body.touch .card", "max-height"), safe, bar, h);
    const pad = sidesOf(decl(null, ".card", "padding"), safe);
    // How wide it may be: a level's card as wide as its lines up to its `max-width`; the opening card its `width` (wider on a short screen);
    // the pause upright its `width`, its buttons a column (order 85), and otherwise as wide as its row up to its own `max-width`.
    const PORTRAIT = "(orientation: portrait)";
    const stacked = card.kind === "paused" && h > w && decl(PORTRAIT, "#finish.paused .actions", "flex-direction") === "column";
    const width =
      card.kind === "finish"
        ? len(decl(null, "#finish", "max-width"), safe, bar, w)
        : card.kind === "paused"
          ? len(stacked ? decl(PORTRAIT, "#finish.paused", "width") : decl(null, "#finish.paused", "max-width"), safe, bar, w)
          : len(h <= 500 ? decl("(max-height: 500px)", ".card.story", "width") : decl(null, ".card.story", "width"), safe, bar, w);
    const inside = width - pad[1] - pad[3];
    const minW = lengthOf(decl(null, "body.touch .card .actions button", "min-width"));
    const minH = lengthOf(decl(null, "body.touch .card .actions button", "min-height"));
    const [, bpR, , bpL] = sidesOf(decl(null, "body.touch .card .actions button", "padding"));
    const border = lengthOf(decl(null, ".card .actions button", "border").split(/\s+/)[0]);
    const font = lengthOf(/(\d+)px/.exec(decl(null, ".card .actions button", "font"))![0]);
    const gap = lengthOf(decl(null, ".card .actions", "gap"));
    const sized = card.buttons.map((t) => ({ t, w: stacked ? inside : Math.max(minW, widest(t, font) + bpL + bpR + 2 * border) }));
    const wider = sized.filter((b) => b.w > inside + 0.5).map((b) => `"${b.t}" ${Math.round(b.w)} px in ${Math.round(inside)}`);
    // Rows as the flex row wraps them, each centred on the screen's middle; the last row at the card's foot, the others over it.
    const rows: (typeof sized)[] = [];
    for (const b of sized) {
      const last = rows[rows.length - 1];
      if (last && !stacked && last.reduce((a, x) => a + x.w + gap, 0) + b.w <= inside + 0.5) last.push(b);
      else rows.push([b]);
    }
    const buttons: Target[] = [];
    const r1 = (v: number) => Math.round(v * 10) / 10;
    rows.forEach((row, i) => {
      const y1 = foot - pad[2] - (rows.length - 1 - i) * (minH + gap);
      let x = w / 2 - (row.reduce((a, b) => a + b.w, 0) + gap * (row.length - 1)) / 2;
      for (const b of row) {
        buttons.push({ name: `"${b.t}"`, box: [r1(x), r1(y1 - minH), r1(x + b.w), r1(y1)] });
        x += b.w + gap;
      }
    });
    return { top, foot, width, pad, buttons, wider };
  };
}
