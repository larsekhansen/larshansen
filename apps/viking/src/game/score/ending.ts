import { D_DORIAN, type Piece } from "./notes";
import { CHORDS, MAP, PLUCK_QUARTERS, THEME } from "./theme";

// The ending (order 80, ADR 0062): the theme once, resolved. Where the game says a line is complete (the card after the tenth rune,
// LARS HANSEN; Gamlebyen's card with all six of line 2, VIKING), once, never again on later visits (`heard.ts`).
//
// The theme's eight bars on the line map's voices (the soft voice, the pluck in quarters, the drone's open fifth), slower than the
// map (60 a minute, a beat a second: a walk home), the bowed counter-line joining for the answer (bars 5 to 7). Its last bar is not
// D minor but D major: the melody's D held plain (no ornament), the pluck spelling D F# A, the bow on F#, the whistle on the high D,
// the drone under it: a Picardy third, the one F# in the score, the line finished. A ninth bar lets it ring and fall to nothing.
// Then silence, and the map's theme after it (the card has taken him to the map by then; the theme comes up as it does there).

const HOLD = "- - - - - - - -";

export const ENDING: Piece = {
  id: "ending",
  bpm: 60,
  mode: D_DORIAN,
  voices: MAP.voices,
  bars: [
    ...THEME.slice(0, 7).map((melody, i) => ({
      melody,
      pluck: PLUCK_QUARTERS[CHORDS[i]],
      drone: i === 0 || i === 4 ? "D3+A3 - - - - - - -" : HOLD,
      ...(i >= 4 ? { bow: ["F5 - - - A5 - - -", "E5 - - - B5 - - -", "C6 - - - A5 - - -"][i - 4] } : {})
    })),
    // D major: the Picardy third.
    { melody: "D5 - - - - - - -", pluck: "D4 - F#4 - A4 - - -", bow: "F#5 - - - - - - -", whistle: ". . D6 - - - - -", drone: "D3+A3 - - - - - - -" },
    { melody: "- - - - . . . .", bow: "- - - - . . . .", whistle: "- - - - . . . .", drone: "- - - - . . . ." }
  ]
};

/** The ending's own note outside its mode: F#, the major third, only in its last two bars. */
export const PICARDY = { pc: 4, from: 7 };
