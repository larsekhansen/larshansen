// The top bar on a phone, as the stylesheets lay it out (order 61), for tests only: no page draws with it. `game/frame.test.ts`
// holds the bar's height during a level at the sizes it walks with it, and `levels/kart.test.ts` the map's.
//
// It reads every size it uses from the stylesheets themselves (`styles.css`, the kit's `chrome.css`), each by the rule a phone of
// that size applies (`decl`: the rule's media and selector, as written), and packs the bar's things into rows as the browser does
// (a row wraps when what is in it is wider than the room the bar's padding and the safe sides leave), the words measured in the
// widest font the game is seen in here (`widest.ts`, DejaVu Sans Bold). Its heights are the census's (`tools/words.ts --what=bars`,
// the browser's layout) to the pixel at every size and state it was asked, `apps/viking/tools/review/o61/after.md`. What it cannot
// see: a rule it does not read (a new one changes nothing here until the model is told), and fonts other than the widest.

import { widest } from "./widest";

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
    // The sound: a 56 px target, its look at its top, taking `height + margins` of its row.
    const tool = px(decl(PHONE, "body.touch .tool", "width"));
    const [mt, , mb] = decl(PHONE, "body.touch .tool", "margin").split(/\s+/).map(px);
    const toolFlow = px(decl(PHONE, "body.touch .tool", "height")) + mt + mb;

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
    // Line 1's ten, and line 2's six a little apart (its margin), with the run's gap between.
    const runes = st.sixteen ? [{ what: "runes", w: group(10) }, { what: "runes2", w: px(decl(null, ".runes.two", "margin-left")) + group(6) }] : [{ what: "runes", w: group(10) }];
    const digits = (s: string, size = 16) => widest(s, size);
    // The clock: its words or its least width (4.6 em, or none from 760 px).
    const clock = Math.max(w >= 760 ? 0 : px(decl(null, ".clock", "min-width")), digits("88:88.8"));
    // The hearts (three, a gap of 2) and the lives (a helmet, a gap of 2, two digits at most), the hearts not on the map.
    const heart = px(decl(null, ".hearts svg", "width"));
    const helmet = px(decl(null, ".lives svg", "width"));
    const inner = px(decl(null, ".hearts", "gap"));
    const lives = helmet + inner + digits(String(st.lives ?? 99));
    const life = st.playing ? 3 * heart + 2 * inner + px(decl(null, ".life", "gap")) + lives : lives;
    const coin = px(decl(null, ".coins i", "width")) + px(decl(null, ".coins", "gap")) + digits("88/88");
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
    const links = LINKS.map((t) => ({ what: t, w: Math.max(linkMin, widest(t, linkFont) + 2 * linkPad) }));
    const linkGap = gap(decl(PHONE, "body.touch .apps ul", "gap"));
    const linkH = px(decl(PHONE, "body.touch .apps a", "height"));
    const [lt, , lb] = decl(PHONE, "body.touch .apps a", "margin").split(/\s+/).map(px);
    const linkFlow = linkH + lt + (lb ?? lt);
    const name = { what: "name", w: widest("Lars Hansen", 16), h: LINE };

    const rows: BarRow[] = [];
    const row = (what: string, wide: number, high: number, inRoom = room) => rows.push({ what, wide, room: inRoom, high });
    let stack: number[] = [];
    if (st.playing) {
      if (upright) {
        // Two rows: the runes, then the rest with the sound at its end; an empty line between (the run's break) gives two gaps.
        row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), slot.h);
        row(rest.map((r) => r.what).join(" ") + " sound", sum([...rest, { w: tool }], runGap.col), Math.max(LINE, toolFlow));
        stack = [rows[0].high, runGap.row, 0, runGap.row, rows[1].high];
      } else {
        row(runes.map((r) => r.what).join(" ") + " " + rest.map((r) => r.what).join(" ") + " sound", sum([...runes, ...rest, { w: tool }], runGap.col), Math.max(slot.h, toolFlow));
        stack = [rows[0].high];
      }
    } else if (upright && w <= 389) {
      // The map under 390 px (order 61): the name with the lives, the gold and the sound; the runes; the links two by two. The links
      // start where their targets keep 8 px from the sound's (the 2 px over them, `margin-top`).
      const runeRow = Math.max(slot.h, px(decl("(max-width: 389px)", "body.touch.on-map .run > .runes", "min-height")));
      const cell = (room - linkGap.col) / 2;
      row(["name", ...rest.map((r) => r.what), "sound"].join(" "), sum([name, ...rest, { w: tool }], barGap.col), Math.max(LINE, toolFlow));
      row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), runeRow);
      for (const pair of [links.slice(0, 2), links.slice(2)]) row(pair.map((l) => l.what).join(", "), Math.max(...pair.map((l) => l.w)), linkFlow, cell);
      stack = [rows[0].high, barGap.row, rows[1].high, barGap.row + px(decl("(max-width: 389px)", "body.touch.on-map .apps", "margin-top")), linkFlow, linkGap.row, linkFlow];
    } else if (upright) {
      // From 390 px: the name, the links in one row, the runes, then the lives (and gold) with the sound.
      row("name", name.w, LINE);
      row(links.map((l) => l.what).join(", "), sum(links, linkGap.col), linkFlow);
      row(runes.map((r) => r.what).join(" "), sum(runes, runGap.col), slot.h);
      row(rest.map((r) => r.what).join(" ") + " sound", sum([...rest, { w: tool }], runGap.col), Math.max(LINE, toolFlow));
      stack = [rows[0].high, barGap.row, rows[1].high, barGap.row, rows[2].high, runGap.row, 0, runGap.row, rows[3].high];
    } else {
      // On its side: the links, then the run, in one row where it has the room; else (order 61, the bar wraps there) the links one row
      // and the run a row under it.
      const [sideTop, , sideBottom] = decl(SIDE, "body.touch .apps a", "margin").split(/\s+/).map(px);
      if (decl(SIDE, "body.touch:not(.playing):not(.in-maze) .bar", "flex-wrap") !== "wrap") throw new Error("the bar's model knows the map's bar on its side as one that wraps (order 61)");
      const linksW = sum(links, linkGap.col);
      const runW = sum([...runes, ...rest, { w: tool }], runGap.col);
      const linkRow = linkH + sideTop + sideBottom;
      const runRow = Math.max(slot.h, toolFlow);
      const what = links.map((l) => l.what).join(", ") + " | " + runes.map((r) => r.what).join(" ") + " " + rest.map((r) => r.what).join(" ") + " sound";
      if (linksW + barGap.col + runW <= room + 0.5) {
        row(what, linksW + barGap.col + runW, Math.max(linkRow, runRow));
        stack = [rows[0].high];
      } else {
        row(links.map((l) => l.what).join(", "), linksW, linkRow);
        row(what.split(" | ")[1], runW, runRow);
        stack = [rows[0].high, barGap.row, rows[1].high];
      }
    }
    // Half a pixel's grace: the widest counts (two-digit lives and skilling) are summed glyph by glyph, a little wider than laid out.
    const wraps = rows.filter((r) => r.wide > r.room + 0.5).map((r) => `${r.what}: ${Math.round(r.wide)} px in ${Math.round(r.room)}`);
    const height = top + stack.reduce((a, b) => a + b, 0) + bottom + border;
    return { height: Math.round(height * 10) / 10, rows, wraps };
  };
}
