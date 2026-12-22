import { D_DORIAN, type Piece } from "./notes";
import { bow, drone, pluck, soft, whistle } from "./voices";

// The theme (order 79, ADR 0062, G11): a man walking his city, which is old and Norse underneath. Calm, a little wistful, a little
// proud. Written here for this game; it borrows no tune, only a manner (Silksong's small chamber ensemble; the folk fiddle's open
// fifths, its high fourth and its ornaments on long notes).
//
// D Dorian, 4/4. Dorian is a minor mode with a major sixth: the minor third (F) is the wistful part, the sixth (B) the proud lift, and
// over a drone on D and A it sounds old without sounding sad. Eight bars: a question of four and an answer of four that ends home.
//
//   question  1 Dm  D5 A5 G5 A5      the motif: up a fifth to the open string's note, a turn, ...
//             2 Dm  F5 E5 D5         ... and down by step to the tonic
//             3 Em  E5 B5 A5 B5      the motif a step up: up to the sixth
//             4 C   G5 F5 E5~        down to the second, which asks (a mordent on it)
//   answer    5 Dm  A5 D6 C6 D6      the motif from the fifth, up to the high tonic: the proud bar
//             6 G   B5 A5 G5~        down from the sixth over the Dorian major IV
//             7 Am  A5~ G5 F5 E5     the mordent on A leans on the raised fourth (G#), then down by step ...
//             8 Dm  D5~              ... home
//
// The motif is bars 1 and 2 (rhythm: quarter, dotted quarter, eighth, quarter | dotted quarter, eighth, half). It returns in line 1's
// piece (`line1.ts`) and is listed in ADR 0062; order 80 brings it back in the bosses' layer and, resolved, at the ending.

/** The theme's eight bars of melody (each eight eighths). */
export const THEME: readonly string[] = [
  "D5 - A5 - - G5 A5 -",
  "F5 - - E5 D5 - - -",
  "E5 - B5 - - A5 B5 -",
  "G5 - - F5 E5~ - - -",
  "A5 - D6 - - C6 D6 -",
  "B5 - - A5 G5~ - - -",
  "A5~ - - G5 F5 - E5 -",
  "D5~ - - - - - - -"
];

/** The motif: the theme's first two bars. */
export const MOTIF = THEME.slice(0, 2);

/** The theme's chords, a bar each. */
export const CHORDS = ["Dm", "Dm", "Em", "C", "Dm", "G", "Am", "Dm"] as const;
export type Chord = "Dm" | "Em" | "C" | "G" | "Am" | "F" | "Bb" | "Gm";
/** Each chord's notes as pitch classes (C = 0), root first (order 80: the bosses' layers play on them). */
export const TRIADS: Readonly<Record<Chord, readonly [number, number, number]>> = {
  Dm: [2, 5, 9],
  Em: [4, 7, 11],
  C: [0, 4, 7],
  G: [7, 11, 2],
  Am: [9, 0, 4],
  F: [5, 9, 0],
  Bb: [10, 2, 5],
  Gm: [7, 10, 2]
};

/** The pluck under each chord, in quarters, within C4 to C5 (A minor ends low, on E4, so its C never rings into a D5 above it). */
export const PLUCK_QUARTERS: Record<Chord, string> = {
  Dm: "D4 - A4 - F4 - A4 -",
  Em: "E4 - B4 - G4 - B4 -",
  C: "C4 - G4 - E4 - G4 -",
  G: "D4 - B4 - G4 - B4 -",
  Am: "A4 - C5 - A4 - E4 -",
  F: "F4 - C5 - A4 - C5 -",
  Bb: "D4 - Bb4 - F4 - Bb4 -",
  Gm: "D4 - Bb4 - G4 - Bb4 -"
};
/** The same, in eighths: the pattern twice. */
export const PLUCK_EIGHTHS = Object.fromEntries(Object.entries(PLUCK_QUARTERS).map(([k, v]) => [k, `${v.replace(/ -/g, "")} ${v.replace(/ -/g, "")}`])) as Record<Chord, string>;

/** A line an octave up (the whistle's). */
export const octaveUp = (line: string) => line.replace(/([A-G][#b]?)(\d)/g, (_m, n: string, o: string) => `${n}${Number(o) + 1}`);

const HOLD = "- - - - - - - -";

/**
 * The line map's arrangement of the theme (the map plays it: `pieceOf` in `heard.ts`): slow, 72 beats a minute; a loop of twenty
 * bars (66.7 s).
 *   bars  1-2   the drone alone, then the pluck
 *   bars  3-10  the theme: the soft voice over the pluck in quarters and the drone
 *   bars 11-18  the theme again, changed: the melody an octave up on a whistle, a bowed counter-line where it was, the pluck in eighths,
 *               the drone opening up (its lowpass twice as high)
 *   bars 19-20  the drone and the pluck: G, then A minor, which leads back to the D minor the loop starts on; nothing at its seam
 */
export const MAP: Piece = {
  id: "theme",
  bpm: 72,
  mode: D_DORIAN,
  voices: {
    melody: soft(0.041),
    whistle: whistle(0.027),
    bow: bow(0.028, 1600),
    pluck: pluck(0.05, 0.9),
    drone: drone(0.02, 650),
    open: drone(0.02, 1300)
  },
  bars: [
    { drone: "D3+A3 - - - - - - -" },
    { drone: HOLD, pluck: PLUCK_QUARTERS.Dm },
    ...THEME.map((melody, i) => ({ melody, pluck: PLUCK_QUARTERS[CHORDS[i]], drone: i === 0 || i === 4 ? "D3+A3 - - - - - - -" : HOLD })),
    ...THEME.map((line, i) => ({
      whistle: octaveUp(line),
      bow: ["A5 - - - - - - -", "- - - - F5 - - -", "G5 - - - - - - -", "E5 - - - G5 - - -", "F5 - - - A5 - - -", "G5 - - - B5 - - -", "C6 - - - A5 - - -", "A5 - - - F5 - . ."][i],
      pluck: PLUCK_EIGHTHS[CHORDS[i]],
      open: i === 0 || i === 4 ? "D3+A3 - - - - - - -" : HOLD
    })),
    { open: "D3+A3 - - - - - - -", pluck: PLUCK_QUARTERS.G },
    { open: "- - - - . . . .", pluck: "E4 - C5 - A4 . . ." }
  ]
};

/** Each voice's register (MIDI, lowest and highest): `score.test.ts` holds every note in its own. */
export const REGISTERS: Record<string, readonly [number, number]> = {
  bass: [36, 45],
  drone: [50, 57],
  open: [50, 57],
  pluck: [60, 72],
  melody: [72, 86],
  bow: [76, 84],
  whistle: [84, 98],
  // Order 120: line 1's moods (`line1.ts`): each tune's voice in the melody's register, each fill in the pluck's.
  fiddle: [72, 86],
  flute: [72, 86],
  glass: [72, 86],
  court: [60, 72],
  stream: [60, 72],
  still: [60, 72]
};
