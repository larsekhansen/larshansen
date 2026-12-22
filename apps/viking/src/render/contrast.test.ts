import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { parseRules } from "./barmodel";

// The bar and the cards in the game's own hand (order 85, ADR 0067; G75): every word on its plate reads, 4.5 to 1 or more (WCAG's
// contrast for text, AA), and no word in a card or the bar is under 13 CSS px. Read from the stylesheets as written (the kit's
// `chrome.css`, then this page's `styles.css`, the last rule for a selector winning as in the browser), the colours of `:root` put in
// and a see-through colour laid over what is under it. What it cannot see: the in-world plates the canvas draws (the place's name, a
// boss's name: order 83's, drawn there), and the maze's own cards in this page (the maze's own hand and stylesheet, order 57).

const CHROME = readFileSync(new URL("../../../../packages/pixelkit/src/chrome.css", import.meta.url), "utf8");
const STYLES = readFileSync(new URL("../styles.css", import.meta.url), "utf8");
const RULES = [...parseRules(CHROME), ...parseRules(STYLES)];

/** The last declaration for exactly this selector (one of its list) and media; it must be there. */
function decl(selector: string, prop: string, media: string | null = null): string {
  let v: string | undefined;
  for (const r of RULES) if (r.media === media && r.selectors.includes(selector) && r.decls[prop] !== undefined) v = r.decls[prop];
  if (v === undefined) throw new Error(`the contrast test reads ${selector} { ${prop} }${media ? ` in @media ${media}` : ""}, which the stylesheets no longer have`);
  return v;
}

/** A custom property from `:root` (this page's over the kit's). */
const root = (name: string) => decl(":root", name);

type RGBA = [number, number, number, number];

/** A colour as written: #rgb, #rrggbb, rgb(), rgba(), or var(--x) from `:root`. A background's first colour where it has more. */
function colour(v: string): RGBA {
  const s = v.trim();
  const vr = /var\((--[\w-]+)\)/.exec(s);
  if (vr) return colour(root(vr[1]));
  const hex = /#([0-9a-f]{3,8})\b/i.exec(s);
  if (hex) {
    const h = hex[1].length === 3 ? [...hex[1]].map((c) => c + c).join("") : hex[1];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16), h.length === 8 ? parseInt(h.slice(6, 8), 16) / 255 : 1];
  }
  const fn = /rgba?\(\s*([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s/]+([\d.]+))?\s*\)/.exec(s);
  if (fn) return [Number(fn[1]), Number(fn[2]), Number(fn[3]), fn[4] === undefined ? 1 : Number(fn[4])];
  throw new Error(`the contrast test cannot read "${v}" as a colour`);
}

/** `top` laid over `under` (opaque). */
const over = (top: RGBA, under: RGBA): RGBA => [0, 1, 2].map((i) => top[i] * top[3] + under[i] * (1 - top[3])).concat(1) as RGBA;

/** WCAG's relative luminance and contrast. */
const lum = ([r, g, b]: RGBA) => {
  const c = (v: number) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
  return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b);
};
export const contrast = (a: RGBA, b: RGBA) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

/** What lies under a see-through plate at its worst: the white of a sky or snow, and the black of a night. */
const UNDER: RGBA[] = [
  [255, 255, 255, 1],
  [0, 0, 0, 1]
];

/**
 * Every word and its plate, as the page shows them: what is said, the text's colour (a selector and its property), the plate's. A plate
 * that is see-through is laid over the world's white and its black, and the worst is held.
 */
const PAIRS: { what: string; text: [string, string]; plate: [string, string] }[] = [
  { what: "the bar's counts and clock", text: [".bar", "color"], plate: [".bar", "background"] },
  { what: "the bar's best time", text: [".clock small", "color"], plate: [".bar", "background"] },
  { what: "the mound's level and best in the bar", text: [".mazehud #mz-level", "color"], plate: [".bar", "background"] },
  { what: "the site's links in the bar", text: [".apps a", "color"], plate: [".apps a", "background"] },
  { what: "the mound's way out", text: [".mazehud .back", "color"], plate: [".mazehud .back", "background"] },
  { what: "the bar's buttons (the pause, the sound)", text: [".tool", "color"], plate: [".tool", "background"] },
  { what: "a lit rune on its gold", text: [".runes li.lit svg", "fill"], plate: [".runes li.lit", "background"] },
  { what: "a card's words (a level's end, Game over, the pause, a broken step)", text: ["#finish", "color"], plate: ["#finish", "background"] },
  { what: "the ending's second line", text: ["#finish-more.home span + span", "color"], plate: ["#finish", "background"] },
  { what: "the loading board", text: ["#loading", "color"], plate: ["#loading", "background"] },
  { what: "a card's button", text: ["#finish .actions button", "color"], plate: ["#finish .actions button", "background"] },
  { what: "a card's main button", text: ["#finish .actions .primary", "color"], plate: ["#finish .actions .primary", "background"] },
  // Order 108: the opening card is gone; the way in's words are drawn in the cream on its night (`render/wayin.ts`), its buttons these.
  { what: "the way in's buttons", text: [".wayin button", "color"], plate: [".wayin button", "background"] },
  { what: "the help line", text: [".help", "color"], plate: [".help", "background"] },
  { what: "the map's control for the body", text: [".feel", "color"], plate: [".feel", "background"] }
];

describe("every word on its plate reads (order 85, G75)", () => {
  test("4.5 to 1 or more, a see-through plate over the world's white and black", () => {
    const bad: string[] = [];
    const seen: string[] = [];
    for (const p of PAIRS) {
      const text = colour(decl(...p.text));
      const plate = colour(decl(...p.plate));
      const worst = Math.min(...UNDER.map((u) => contrast(over(text, over(plate, u)), over(plate, u))));
      seen.push(`${p.what}: ${worst.toFixed(1)}`);
      if (worst < 4.5) bad.push(`${p.what}: ${worst.toFixed(2)} to 1`);
    }
    console.log(seen.join("; "));
    expect(bad).toEqual([]);
  });

  test("the bar is the board's colour, and the theme colour the browser paints round it is the same", () => {
    const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    const theme = /<meta name="theme-color" content="(#[0-9a-f]{6})"/i.exec(html)?.[1];
    expect(theme).toBeDefined();
    expect(colour(decl(".bar", "background"))).toEqual(colour(theme!));
  });

  test("the measure finds a fault: words in the board's own colour on the board", () => {
    const text = colour(root("--board"));
    const plate = colour(decl("#finish", "background"));
    expect(contrast(text, plate)).toBeLessThan(4.5);
  });
});

describe("the empty rune in the bar (order 115, #286)", () => {
  test("its faint glyph 3 to 1 or more on its well (WCAG's least for a part of the interface), and still plainly not a rune he has", () => {
    const glyph = colour(decl(".runes svg", "fill"));
    const well = colour(decl(".runes li", "background"));
    expect(contrast(glyph, well)).toBeGreaterThanOrEqual(3);
    // Fainter than the words on the board (it is not a word), and a dark well beside the taken rune's gold tile, whose rune is the ink.
    expect(contrast(glyph, well)).toBeLessThan(4.5);
    expect(contrast(colour(decl(".runes li.lit", "background")), well)).toBeGreaterThan(1.5 * contrast(glyph, well));
    expect(contrast(colour(decl(".runes li.lit svg", "fill")), glyph)).toBeGreaterThan(2);
  });
});

describe("the bar's small rough edges (order 115, #286)", () => {
  const PHONE = "(max-width: 1023px), (max-height: 599px)";
  const MAP = "body.touch.on-map:not(:has(.story)) .apps";
  test("a count's tick swells from its left edge: at its largest it never reaches over the lives' digit before it", () => {
    for (const sel of [".coins", ".goldcount"]) expect(decl(sel, "transform-origin")).toBe("left center");
  });
  test("the runes take no press, so over a card the site's links answer the whole of their targets, the bottom over the slots too", () => {
    expect(decl(".runes", "pointer-events")).toBe("none");
  });
  test("on a phone's map the site's links are folded out of sight, not out of the page: a screen reader finds them, named", () => {
    const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    expect(html).toContain('<nav class="apps" aria-label="Destinations">');
    // Not `display: none` (nothing of it in the accessibility tree), nor hidden from it; clipped, as `.sr-only` is.
    const said = RULES.filter((r) => r.media === PHONE && r.selectors.includes(MAP));
    expect(said.some((r) => r.decls.display === "none" || r.decls.visibility === "hidden")).toBe(false);
    expect(decl(MAP, "clip-path", PHONE)).toBe("inset(50%)");
    expect(decl(MAP, "position", PHONE)).toBe("absolute");
    // A keyboard's focus in them shows them.
    expect(decl(`${MAP}:focus-within`, "clip-path", PHONE)).toBe("none");
  });
  test("order 121 (#412 item 1): over a level's card on a phone on its side the same, where in play they are folded away", () => {
    const SIDE = "(orientation: landscape) and (max-height: 599px)";
    const CARD = "body.touch.playing:has(#finish:not([hidden]):not(.paused)) .apps";
    // In play (and so over a card on its side, where the bar is as in play: order 97) they are `display: none`; over a card, not.
    expect(decl("body.touch.playing .apps", "display", PHONE)).toBe("none");
    expect(decl(CARD, "display", SIDE)).toBe("block");
    expect(decl(CARD, "clip-path", SIDE)).toBe("inset(50%)");
    expect(decl(CARD, "position", SIDE)).toBe("absolute");
    expect(decl(`${CARD}:focus-within`, "clip-path", SIDE)).toBe("none");
    // The pause card is not a card here: in play its links stay away.
    expect(CARD).toContain(":not(.paused)");
  });
});

describe("no word in a card or the bar under 13 CSS px (order 85, G75)", () => {
  /** Where words are: the bar, its counts and the mound's header in it, the cards and their buttons, the help line, the map's control. */
  const WHERE = /(^|[\s.#])(bar|clock|life|coins|goldcount|mazehud|mz-[\w-]+|card|finish[\w-]*|loading|help|feel|actions|tool)\b/;
  /**
   * The one place still under it, named: the site's links on a phone, 11 px (order 21), four to a row from 390 px and two by two under
   * it. At 13 px they do not fit a row at 390 x 844 (412 px in 370) nor beside the run on its side (the bar's model). Since order 85
   * a phone shows them only over a card; held here so no other word goes under 13. And the kit's `.apps small` (12 px), which only the
   * front page's links have.
   */
  const NAMED = new Set([".apps @ (max-width: 480px)", "body.touch .apps a @ (max-width: 1023px), (max-height: 599px)", ".apps small @ null"]);
  test("every font size in those rules, of both stylesheets", () => {
    const bad: string[] = [];
    for (const r of RULES)
      for (const sel of r.selectors) {
        if (!WHERE.test(sel) && !sel.startsWith(".apps") && !sel.includes(" .apps")) continue;
        const size = r.decls["font-size"] ?? (r.decls.font ? /(\d+(?:\.\d+)?)px/.exec(r.decls.font)?.[0] : undefined);
        if (!size) continue;
        const px = /^(\d+(?:\.\d+)?)px$/.exec(size.trim());
        if (!px) continue;
        if (Number(px[1]) < 13 && !NAMED.has(`${sel} @ ${r.media}`)) bad.push(`${sel}${r.media ? ` in @media ${r.media}` : ""}: ${size}`);
      }
    expect(bad).toEqual([]);
  });
});

// The game's own letters (order 91, ADR 0073): every word the canvas draws in them, on what it is drawn on, 4.5 to 1 or more: a bubble's
// line and the encore's talk on the speech role's white; the place's name and the line under it, and a boss's name, on the night plate;
// a boss's line in its glamour on it; a sign's words on its board's wood (its lit top, its face and its grain, the worst held); the pad's
// words in the cream over their line of the ink. The page's own words in them keep the colours the order-85 pairs above hold.
describe("every word in the game's own letters reads on its plate (order 91)", () => {
  const hex = (s: string): RGBA => colour(s);
  test("4.5 to 1 or more, each pair", async () => {
    const { COLOURS } = await import("./lettering");
    const { BOARD } = await import("../alive/ground");
    const { SIGN_PAINT } = await import("@larshansen/pixelkit/palette");
    const { BUILT, ENCORE_STOP, loadLevel } = await import("../levels/index");
    const pairs: [string, string, string][] = [
      ["a bubble's line, the talk panel's", COLOURS.words, COLOURS.bubble],
      ["the place's name", COLOURS.title, COLOURS.plate],
      ["the line under it", COLOURS.sub, COLOURS.plate],
      ["the lit line along the plate's top, under a name's accent", COLOURS.title, COLOURS.plateLit],
      ["a sign's words on the board's lit top", SIGN_PAINT, BOARD[3]],
      ["a sign's words on the board", SIGN_PAINT, BOARD[2]],
      ["a sign's words on the board's grain", SIGN_PAINT, BOARD[1]],
      ["the pad's words over their ink", decl(".pad svg.px .lit", "fill"), decl(".pad svg.px .ink", "fill")],
      // Order 102 (ADR 0084): the labels put in the letters, each in its element's own colour on its plate.
      ["the map's two controls (Feel, Walk)", decl(".feel", "color"), decl(".feel", "background")],
      ["the site's name, the mound's name and clock, on the bar", decl(".bar", "color"), decl(".bar", "background")],
      ["the site's links", decl(".apps a", "color"), decl(".apps a", "background")],
      ["the mound's way out", decl(".mazehud .back", "color"), decl(".mazehud .back", "background")],
      ["the mound's level, best time and curses, on the bar", decl(".mazehud #mz-level", "color"), decl(".bar", "background")],
      ["the mound's level under a finger or the keys", decl(".mazehud button.lvl:hover", "color"), decl(".bar", "background")]
    ];
    for (const st of [...BUILT, ENCORE_STOP]) {
      const plate = (await loadLevel(st.id)).plate;
      if (plate) pairs.push([`${st.id}'s boss's line in its glamour`, plate.glam, COLOURS.plate]);
    }
    const seen: string[] = [];
    const bad: string[] = [];
    for (const [what, text, plate] of pairs) {
      const p = hex(plate);
      const worst = Math.min(...UNDER.map((u) => contrast(over(hex(text), over(p, u)), over(p, u))));
      seen.push(`${what}: ${worst.toFixed(1)}`);
      if (worst < 4.5) bad.push(`${what}: ${worst.toFixed(2)} to 1`);
    }
    console.log(seen.join("; "));
    expect(pairs.length).toBeGreaterThan(9);
    expect(bad).toEqual([]);
  });
});
