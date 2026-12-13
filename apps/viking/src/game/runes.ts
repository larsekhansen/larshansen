// The Elder Futhark runes that spell LARS HANSEN (line 1) and VIKING (line 2). Their strokes are in `runecells.ts` (since order 85,
// when the bar's runes became pixels too, they come with what draws them, in feel's file).

export type RuneChar = "L" | "A" | "R" | "S" | "H" | "N" | "E" | "V" | "I" | "K" | "G";

/** The sixteen runes in the order of the lines: L A R S H A N S E N, then V I K I N G. */
export const RUNE_CHARS = "LARSHANSENVIKING";
