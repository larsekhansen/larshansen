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
