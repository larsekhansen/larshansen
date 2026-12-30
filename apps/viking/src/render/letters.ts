// The game's own letters (order 91, ADR 0073): one pixel typeface, drawn for Vikingfjorden, in which every word in the world is
// written: plain enough to read at a run, a little carved (a gable for an A, cut corners, Å's ring a diamond on its gable), warm.
// Art drawn in code (ADR 0002): the glyphs are bits in this file, drawn as whole pixels, never smoothed; no font file.
//
// A glyph's box is eleven rows: 0 and 1 the accents over a capital (Å's ring, Ø's slash), 2 to 8 a capital (seven high), 4 to 8 the
// x-height (five), 9 and 10 the descender. Lower case with an ascender stands as tall as a capital. One pixel between letters, three
// for a space, and a few pairs set a pixel closer where they gape (`KERN`; f and j since order 123, #363 item 2, j's hook
// under f's arm with a pixel clear, as "Vikingfjorden" and nb's fjord and fjell read). The stroke is one pixel everywhere.
//
// This is the face alone: what a line of it measures, and its pixels painted once into a canvas (or given as an SVG path for the
// page's own words), at a whole number of device pixels a glyph pixel. Where and how large each kind of word is drawn, and its
// plates, are `render/lettering.ts`'s. Both come with feel's file, which every first scene waits for (`vite.config.ts`).
//
// Order 147: ð and Ð, for the raven's Old Norse (Váfuðr, bróðir, hviðuðr): the stem bent back over the bowl and struck across, as it was carved.
//
// To see or change a glyph: `bun tools/letters.ts` draws the specimen and prints every glyph as rows of `#` and `.`; `--pack <file>`
// packs such rows back into `DATA`.

/** The rows of a glyph's box, and where a capital's top, the x-height's top and the line under the baseline are in it. */
export const ROWS = 11;
export const CAP_TOP = 2;
export const X_TOP = 4;
export const BASELINE = 9;
/** A capital's height, in glyph pixels. */
export const CAP = 7;
/** A word space and the gap between two letters, in glyph pixels. */
export const SPACE = 3;
export const GAP = 1;

const B64 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";

/**
 * Every glyph, packed (order 91): the character, its width in `B64`, then for each column from the left two `B64` digits of a
 * bitmask of its rows (bit r for row r of the box).
 */
const DATA =
  "A57m1814187mB57y4a4a4a3OC53u44444428D57y4444443uE47y4a4a44F47y0a0a04G53u444a4a3eH57y0W0W0W7yI3447y44J42040403yK57y0W1G2844L47y404040M57y080m087yN57y0O0W307yO53u4444443uP57y0a0a0a0OQ53u4454245uR57y0a1a2a4OS52O4a4a4a38T504047y0404U53y4040403yV50S3W403W0SW57y201W207yX56C1G0W1G6CY50C0G7W0G0CZ564544a4K4CÆ67u0a0a7y4a44Ø7807u744a4K3y02Å57m1A151A7ma4205G5G7Wb47y4G4G3Wc43W4G4G4Gd43W4G4G7ye43W5G5G5Wf40G7u0K04g43WKGKGFmh47y0G0G7Wi17qj2G0Fqk47y102W4Gl23y40m57m0G7m0G7Wn47m0G0G7Wo43W4G4G3Wp4Vm4G4G3Wq43W4G4GVmr47m0W0G0Gs44W5G5G2Gt30G3u4Gu43m40407mv50m3040300mw53m4030403mx54G2W102W4Gy43mK0K0Fmz46G5G5G4mæ7205G5G3W5G5G5Wø4FW5G4m3uå4205I5L7Y043u44443u1400487y402468544a4O34284a4a3O441m187y10542S4K4K3a643u4a4a307404641a0S843O4a4a3O940O4a4a3u.140,2G0C0:14G;2G0CG!15y?50804540a0O'10C\"30C000C-3101010–410101010—6101010101010(23u44)2443u/3601m0C&53O4a5K2850+500103W1000%54C3C0W6O64…54000400040·110×32W102W↑50G087y080G↓510207y2010←50W1m2e0W0W→50W0W2e1m0W¤54G3W2W3W4G°3080K08#51G3u1G3u1G*30e0G0e=32W2W2W«4102W102W»42W102W10’20804‘20408“404080408”408040804é43W5G5K5Wè43W5K5G5Wê43a5I5I5aá4205G5K7Wó43W4G4K3Wü43q40407qö43a4G4G3aä4245G5G7aÉ47y4a4b44Ü53z4040403zÖ53v4444443vÄ57m1914197mð5304a4q3u0GÐ60W7y4a44443u";

/** Pairs set a pixel closer, where a capital's arm or a slope leaves a gap a sign painter would close. */
const KERN = new Set("Ty To Te Ta Tr Tu Tå Tø Va Yo Ya Ye LT LY LV AT P. P, F. F, T. T, Y. Y, V. V, r. r, f. fj".split(" "));

/** A glyph: its width and its columns' rows as bits. */
interface Glyph {
  w: number;
  cols: number[];
}

const GLYPHS = new Map<string, Glyph>();
for (let i = 0; i < DATA.length; ) {
  const ch = DATA[i];
  const w = B64.indexOf(DATA[i + 1]);
  const cols: number[] = [];
  for (let c = 0; c < w; c++) cols.push(B64.indexOf(DATA[i + 2 + 2 * c]) * 64 + B64.indexOf(DATA[i + 3 + 2 * c]));
  GLYPHS.set(ch, { w, cols });
  i += 2 + 2 * w;
}

/** The characters the face has (a space is not a glyph: it is room). */
export const CHARS: readonly string[] = [...GLYPHS.keys()];
/** True if the face can write `ch`. */
export const writes = (ch: string) => ch === " " || GLYPHS.has(ch);
/** A character with no glyph is written as a question mark (the test that reads every word holds there are none). */
const glyphOf = (ch: string) => GLYPHS.get(ch) ?? GLYPHS.get("?")!;

/** A glyph's columns, for the tests and the specimen: bit r of a column is row r of the box. */
export const glyphCols = (ch: string): readonly number[] | undefined => GLYPHS.get(ch)?.cols;

/** Each letter of `text` where it stands, in glyph pixels from the line's left: its glyph, or none for a space. */
function* laid(text: string): Generator<{ x: number; g: Glyph }> {
  let x = 0;
  let prev = "";
  for (const ch of text) {
    if (ch === " ") {
      x += SPACE;
      prev = "";
      continue;
    }
    const g = glyphOf(ch);
    if (prev) x += KERN.has(prev + ch) ? 0 : GAP;
    yield { x, g };
    x += g.w;
    prev = ch;
  }
}

/** A line's width in glyph pixels. */
export function width(text: string): number {
  let w = 0;
  let prev = "";
  for (const ch of text) {
    if (ch === " ") {
      w += SPACE;
      prev = "";
      continue;
    }
    if (prev) w += KERN.has(prev + ch) ? 0 : GAP;
    w += glyphOf(ch).w;
    prev = ch;
  }
  return w;
}

/** The rows a line's ink takes in the box: its first and one past its last (a line of capitals only, 2 and 9). */
export function inkRows(text: string): [number, number] {
  let mask = 0;
  for (const { g } of laid(text)) for (const c of g.cols) mask |= c;
  if (!mask) return [CAP_TOP, BASELINE];
  let top = 0;
  while (!(mask & (1 << top))) top++;
  let end = ROWS;
  while (!(mask & (1 << (end - 1)))) end--;
  return [top, end];
}

/** Every ink pixel of a line, glyph pixels from its box's top left. */
export function inkOf(text: string, each: (x: number, y: number) => void) {
  for (const { x, g } of laid(text))
    for (let c = 0; c < g.w; c++) {
      const col = g.cols[c];
      for (let r = 0; r < ROWS; r++) if (col & (1 << r)) each(x + c, r);
    }
}

/**
 * Paints a line onto `g` (device pixels, no transform), its box's top left at (x, y), `cell` device pixels a glyph pixel, in
 * `ink`; with `edge`, a line of that colour one glyph pixel round every letter first (for words over the picture: the pad's).
 * Runs down a column are one rectangle.
 */
export function paint(g: CanvasRenderingContext2D, text: string, x: number, y: number, cell: number, ink: string, edge?: string) {
  if (edge) {
    g.fillStyle = edge;
    inkOf(text, (px, py) => g.fillRect(x + (px - 1) * cell, y + (py - 1) * cell, 3 * cell, 3 * cell));
  }
  g.fillStyle = ink;
  for (const { x: gx, g: gl } of laid(text))
    for (let c = 0; c < gl.w; c++) {
      const col = gl.cols[c];
      for (let r = 0; r < ROWS; ) {
        if (!(col & (1 << r))) {
          r++;
          continue;
        }
        let n = 1;
        while (r + n < ROWS && col & (1 << (r + n))) n++;
        g.fillRect(x + (gx + c) * cell, y + r * cell, cell, n * cell);
        r += n;
      }
    }
}

/**
 * A line as an SVG path in glyph pixels (a unit square for each run down a column), its box's top left at (x, y): for the page's
 * own words (the bar's numbers, the cards' titles and buttons, the pad), drawn as inline or masked SVG at whole device pixels.
 */
export function path(text: string, x = 0, y = 0): string {
  let d = "";
  for (const { x: gx, g } of laid(text))
    for (let c = 0; c < g.w; c++) {
      const col = g.cols[c];
      for (let r = 0; r < ROWS; ) {
        if (!(col & (1 << r))) {
          r++;
          continue;
        }
        let n = 1;
        while (r + n < ROWS && col & (1 << (r + n))) n++;
        d += `M${x + gx + c} ${y + r}h1v${n}h-1z`;
        r += n;
      }
    }
  return d;
}

/**
 * The same line's outline (each ink pixel's eight neighbours that are not ink), as an SVG path. Nothing draws it yet (order 123, #318
 * item 9): the pad draws its own outline (`render/pad.ts`); it waits for words over the picture that need a line round them (a label on
 * the world), and its test keeps it right until then.
 */
export function edgePath(text: string, x = 0, y = 0): string {
  const on = new Set<string>();
  inkOf(text, (px, py) => on.add(`${px},${py}`));
  const edge = new Set<string>();
  for (const k of on) {
    const [px, py] = k.split(",").map(Number);
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (!on.has(`${px + dx},${py + dy}`)) edge.add(`${px + dx},${py + dy}`);
  }
  let d = "";
  for (const k of edge) {
    const [px, py] = k.split(",").map(Number);
    d += `M${x + px} ${y + py}h1v1h-1z`;
  }
  return d;
}
