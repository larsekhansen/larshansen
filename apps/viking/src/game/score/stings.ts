import { D_DORIAN, notesOf, type Note } from "./notes";
import { glass, pluck, soft } from "./voices";

// The stingers (order 120, ADR 0100, A1.4-2): a short phrase on the music's bus for three rare good moments, each made from the theme
// and each already shown on the screen with its own sound, which it never replaces:
//   rest     a bench first sat on in a visit (the kit's bench sound, the hearts filled): the motif's close, F E D, home, over the
//            open fifth: the music sits down with him
//   secret   the cheese found, a life in a secret (the kit's life sound, the cheese rising): the motif's first bar quickly on the glass,
//            D A G A, a call
//   gold     the level's bracteate found for the first time (the kit's gold sound, the bracteate rising): the theme's proud bar, A D C D,
//            on the glass, over the open fifth
// Found in item 0's runs (`o120/before.md`): a bench first sat on 0.3 times a minute, in five levels; the cheese 0.1; the bracteate
// never on the runs' way. A flag (4.6 a minute, as often as a stomp) is not rare: it has none. The gift has its own sting (order 109).
// Every note is a D, E, F, G, A or C, in both D Dorian (line 1) and D Aeolian (line 2): in the key of what is playing. It starts on the
// piece's next beat (`heard.ts`), at the music's volume, under the duck its event's own sound sets off, and quieter than that sound.

export type StingKind = "rest" | "secret" | "gold";

export interface Sting {
  id: StingKind;
  /** What it marks, in both languages (the listening page's). */
  words: { nb: string; en: string };
  /** Its voices' lines, one bar of eighths at the piece's tempo, from its first beat. */
  bar: Readonly<Record<string, string>>;
}

const VOICES = { tune: soft(0.026), ring: glass(0.03), low: pluck(0.03, 0.7) };

export const STINGS: Readonly<Record<StingKind, Sting>> = {
  rest: {
    id: "rest",
    words: { nb: "En benk han setter seg på for første gang: motivets slutt, F E D, hjem", en: "A bench he first sits on: the motif's close, F E D, home" },
    bar: { tune: "F5 E5 D5 - - - . .", low: "D4+A4 . . . . . . ." }
  },
  secret: {
    id: "secret",
    words: { nb: "Brunosten funnet, et liv i et hemmelig rom: motivets første takt, fort, D A G A", en: "The cheese found, a life in a secret: the motif's first bar, quickly, D A G A" },
    bar: { ring: "D5 A5 G5 A5 - - . ." }
  },
  gold: {
    id: "gold",
    words: { nb: "Brakteaten funnet første gang: temaets stolte takt, A D C D", en: "The bracteate found for the first time: the theme's proud bar, A D C D" },
    bar: { ring: "A5 D6 C6 D6 - - . .", low: "D4+A4 . . . . . . ." }
  }
};

/** How long a stinger is given before its layer ends, seconds (its bar at the slowest tempo, and its ring). */
export const STING = 3.6;

/** A stinger's notes at a tempo, from its first beat. */
export function stingOf(kind: StingKind, bpm: number): readonly Note[] {
  return notesOf({ id: `sting-${kind}`, bpm, mode: D_DORIAN, voices: VOICES, bars: [STINGS[kind].bar] }).notes;
}
