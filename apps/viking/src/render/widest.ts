// The widest font the game's words are seen in here (order 60): the advance of each glyph of DejaVu Sans Bold, which a headless
// Firefox on the Pi draws `system-ui` at weight 600 in, at 12 CSS pixels (the bubbles' size on every phone), from the font's own
// metrics. A phone's own font (San Francisco, Roboto) is narrower. Summed glyph by glyph it is a little wider than the font lays a
// line out (kerning), never narrower. For the tests that hold words on the screen (`game/frame.test.ts`, `render/say.test.ts`); no
// page draws with it.

const GLYPHS: Record<string, number> = {
  " ": 4.18, "!": 5.47, "\"": 6.25, "#": 10.05, "$": 8.35, "%": 12.02, "&": 10.46, "'": 3.67, "(": 5.48, ")": 5.48, "*": 6.28, "+":
  10.05, ",": 4.56, "-": 4.98, ".": 4.56, "/": 4.38, "0": 8.35, "1": 8.35, "2": 8.35, "3": 8.35, "4": 8.35, "5": 8.35, "6": 8.35,
  "7": 8.35, "8": 8.35, "9": 8.35, ":": 4.8, ";": 4.8, "<": 10.05, "=": 10.05, ">": 10.05, "?": 6.96, "@": 12.0, "A": 9.29, "B":
  9.15, "C": 8.81, "D": 9.96, "E": 8.2, "F": 8.2, "G": 9.85, "H": 10.04, "I": 4.46, "J": 4.46, "K": 9.3, "L": 7.65, "M": 11.94,
  "N": 10.04, "O": 10.2, "P": 8.79, "Q": 10.2, "R": 9.24, "S": 8.64, "T": 8.19, "U": 9.74, "V": 9.29, "W": 13.24, "X": 9.25, "Y":
  8.69, "Z": 8.7, "[": 5.48, "\\": 4.38, "]": 5.48, "^": 10.05, "_": 6.0, "`": 6.0, "a": 8.1, "b": 8.59, "c": 7.11, "d": 8.59, "e":
  8.14, "f": 5.22, "g": 8.59, "h": 8.54, "i": 4.11, "j": 4.11, "k": 7.98, "l": 4.11, "m": 12.5, "n": 8.54, "o": 8.24, "p": 8.59,
  "q": 8.59, "r": 5.92, "s": 7.14, "t": 5.74, "u": 8.54, "v": 7.82, "w": 11.09, "x": 7.74, "y": 7.82, "z": 6.98, "{": 8.54, "|":
  4.38, "}": 8.54, "~": 10.05, "æ": 12.57, "ø": 8.24, "å": 8.1, "Æ": 13.02, "Ø": 10.2, "Å": 9.29, "é": 8.14, "è": 8.14,
  "ê": 8.14, "ü": 8.54, "ö": 8.24, "ä": 8.1, "É": 8.2, "Ü": 9.74, "Ö": 10.2, "Ä": 9.29, "…": 12.0, "–": 6.0, "—":
  12.0, "’": 4.56, "‘": 4.56, "“": 7.89, "”": 7.89, "«": 7.75, "»": 7.75, "·": 4.56, "×": 10.05, "°": 6.0, "½": 12.42
};
/** The widest glyph: what a glyph not in the table is taken to be. */
const WIDEST = Math.max(...Object.values(GLYPHS));

/** A line's width in that font at `px` CSS pixels. */
export function widest(text: string, px = 12): number {
  let w = 0;
  for (const c of text) w += GLYPHS[c] ?? WIDEST;
  return (w * px) / 12;
}

/**
 * The same glyphs in DejaVu Sans Book, the weight Firefox draws `system-ui` at 400 in here (order 62): the maze's level label and its
 * curses in the bars are drawn at normal weight. From the font's own metrics, as the table above; for `render/barmodel.ts`.
 */
const BOOK: Record<string, number> = {
  " ": 3.81, "!": 4.81, "\"": 5.52, "#": 10.05, "$": 7.63, "%": 11.4, "&": 9.36, "'": 3.3, "(": 4.68, ")": 4.68, "*": 6,
  "+": 10.05, ",": 3.81, "-": 4.33, ".": 3.81, "/": 4.04, "0": 7.63, "1": 7.63, "2": 7.63, "3": 7.63, "4": 7.63, "5": 7.63,
  "6": 7.63, "7": 7.63, "8": 7.63, "9": 7.63, ":": 4.04, ";": 4.04, "<": 10.05, "=": 10.05, ">": 10.05, "?": 6.37, "@": 12,
  "A": 8.21, "B": 8.23, "C": 8.38, "D": 9.24, "E": 7.58, "F": 6.9, "G": 9.3, "H": 9.02, "I": 3.54, "J": 3.54, "K": 7.87, "L": 6.69,
  "M": 10.35, "N": 8.98, "O": 9.45, "P": 7.24, "Q": 9.45, "R": 8.34, "S": 7.62, "T": 7.33, "U": 8.78, "V": 8.21, "W": 11.87,
  "X": 8.22, "Y": 7.33, "Z": 8.22, "[": 4.68, "\\": 4.04, "]": 4.68, "^": 10.05, "_": 6, "`": 6, "a": 7.35, "b": 7.62, "c": 6.6,
  "d": 7.62, "e": 7.38, "f": 4.22, "g": 7.62, "h": 7.61, "i": 3.33, "j": 3.33, "k": 6.95, "l": 3.33, "m": 11.69, "n": 7.61,
  "o": 7.34, "p": 7.62, "q": 7.62, "r": 4.93, "s": 6.25, "t": 4.71, "u": 7.61, "v": 7.1, "w": 9.81, "x": 7.1, "y": 7.1, "z": 6.3,
  "{": 7.63, "|": 4.04, "}": 7.63, "~": 10.05, "æ": 11.78, "ø": 7.34, "å": 7.35, "Æ": 11.69, "Ø": 9.45, "Å": 8.21, "é": 7.38,
  "è": 7.38, "ê": 7.38, "ü": 7.61, "ö": 7.34, "ä": 7.35, "É": 7.58, "Ü": 8.78, "Ö": 9.45, "Ä": 8.21, "…": 12, "–": 6, "—": 12,
  "’": 3.81, "‘": 3.81, "“": 6.22, "”": 6.22, "«": 7.34, "»": 7.34, "·": 3.81, "×": 10.05, "°": 6, "½": 11.63
};

/** A line's width at normal weight (DejaVu Sans Book) at `px` CSS pixels; a glyph not in the table is taken at its bold width. */
export function plain(text: string, px = 12): number {
  let w = 0;
  for (const c of text) w += BOOK[c] ?? GLYPHS[c] ?? WIDEST;
  return (w * px) / 12;
}
