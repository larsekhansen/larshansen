import type { Part } from "@larshansen/pixelkit/sfx";
import type { Piece, Sound } from "./notes";
import { nameOf } from "./notes";
import { TRIADS, type Chord } from "./theme";

// The bosses' layers (order 80, ADR 0062, G12): when a boss wakes, a layer comes in over its line's piece on the next bar; when it
// is beaten, the layer goes on the next beat with a fall, and the piece carries on. One mechanism (`heard.ts`), three characters,
// each written here as data: its voices, what it plays in a bar on that bar's chord of the piece (so the layer is always in the
// piece's key, tempo and harmony, and loops with it), and its fall.
//
//   the troll (Nordmarka, line 1)      heavy and slow: a big low drum stamping on one and three, a tom's fill every four bars, and a
//                                       stamping bass on the chord's root, its fifth as a pickup; in the bars of drone alone, the
//                                       motif stamped two octaves down (D A, G A, F E D)
//   the plough (Gamle Oslo, line 1)    a machine: a ticking in eighths (a metal tick, louder on one and three), the engine's pulse in
//                                       eighths on the root and its fifth, a clank on two and four
//   the serpent (Gamlebyen, line 2)    deep and rolling: a low drum in three, three and two, the sea swelling over every two bars,
//                                       and a rolling figure of the chord's notes in eighths, up and down like a wave; in the bars of
//                                       drone alone, the motif in the wave's place
//
// Registers (with the pieces' own, `voices.ts`): the stamping bass and the engine C2 to B2 (with line 1's bass, on the same roots, so
// in unison or a fifth from it, never a step); the wave C3 to Bb3 (line 2's harp's place, which the night's mood leaves empty).
// `score.test.ts` holds that no note of a layer is a step from a note of its piece sounding with it.

export type FightKind = "troll" | "plough" | "serpent";

export interface Fight {
  id: FightKind;
  /** Its name on the listening page. */
  words: { nb: string; en: string };
  voices: Readonly<Record<string, Sound>>;
  /** A bar of the layer: the piece's bar `i` of `n`, on its chord. */
  bar: (chord: Chord, i: number, n: number) => Record<string, string>;
  /** What it plays as it goes, on the beat after the boss is beaten. */
  fall: readonly Part[];
  /**
   * Order 93 (#228): its own drum struck on the blow that beats the boss, before its fall on the next beat: the layer answers the blow
   * at once rather than on the grid. Its loudest voice's accent.
   */
  sting: readonly Part[];
}

const HOLD = "- - - - - - - -";
/** The note of pitch class `pc` from `lo` up (MIDI). */
const from = (pc: number, lo: number) => lo + ((pc - lo) % 12 + 12) % 12;
/** A chord's root and fifth as names, in C2 to B2. */
const low = (c: Chord) => [nameOf(from(TRIADS[c][0], 36)), nameOf(from(TRIADS[c][2], 36))];
/** A chord's three notes in C3 to B3, lowest first. */
const mid = (c: Chord) => TRIADS[c].map((pc) => from(pc, 48)).sort((a, b) => a - b).map(nameOf);
/** The bars of drone alone (no melody over them): where a layer may carry the motif. */
const bare = (i: number, n: number) => i < 4 || (i >= n - 12 && i < n - 8);

// --- The voices -----------------------------------------------------------------------------------------------------------------

/** A big low drum (`X`; `x` softer): a sine falling from 110 to 42 Hz, its second partial, and a thump of noise. */
const stamp =
  (vol: number): Sound =>
  (_hz, _secs, accent) => {
    const v = accent ? vol : vol * 0.6;
    return [
      ["t", "sine", 110, 42, 0.4, v],
      ["t", "triangle", 220, 84, 0.16, v * 0.4],
      ["n", 600, 80, 0.12, v * 0.6]
    ];
  };
/** A low tom, for the troll's fill and the serpent's roll. */
const tom =
  (vol: number, hz = 180): Sound =>
  (_hz, _secs, accent) => {
    const v = accent ? vol : vol * 0.7;
    return [
      ["t", "sine", hz, hz / 2, 0.3, v],
      ["t", "triangle", 2 * hz, hz, 0.12, v * 0.35],
      ["n", 1200, 250, 0.06, v * 0.45]
    ];
  };
/** The troll's stamping bass: a sawtooth through a lowpass, struck hard, short. */
const tread =
  (vol: number): Sound =>
  (hz, secs) => [["h", "sawtooth", hz!, Math.min(secs, 0.5), vol, 0, 0.01, 0.15, 700]];
/** The plough's tick: a metal blip high over everything (`X` louder), with a breath of noise. */
const tick =
  (vol: number): Sound =>
  (_hz, _secs, accent) => [
    ["t", "square", accent ? 2637 : 2349, accent ? 2637 : 2349, 0.015, accent ? vol * 1.4 : vol],
    ["n", 9000, 6000, 0.012, vol * 0.5]
  ];
/** The plough's engine: a short square on the note and a triangle an octave up, every eighth. */
const engine =
  (vol: number): Sound =>
  (hz) => [
    ["t", "square", hz!, hz!, 0.1, vol],
    ["t", "triangle", 2 * hz!, 2 * hz!, 0.08, vol * 0.5]
  ];
/** The plough's clank: metal struck, noise and a short square. */
const clank =
  (vol: number): Sound =>
  (_hz, _secs, accent) => [
    ["n", 4500, 1800, 0.07, accent ? vol : vol * 0.7],
    ["t", "square", 310, 280, 0.05, vol * 0.4]
  ];
/** The sea: noise swelling over its written length and sinking (the bus's swell). */
const sea =
  (vol: number): Sound =>
  (_hz, secs) => [["s", 220, 1000, secs, vol, 0, secs * 0.45]];
/** The serpent's wave: a held triangle through a lowpass, slurred into the next, and a quiet octave over it for a phone. */
const wave =
  (vol: number): Sound =>
  (hz, secs) => [
    ["h", "triangle", hz!, secs, vol, 0, 0.04, 0.2, 900],
    ["h", "sine", 2 * hz!, secs, vol * 0.3, 0, 0.04, 0.15, 0]
  ];

// --- The three --------------------------------------------------------------------------------------------------------------------

export const FIGHTS: Readonly<Record<FightKind, Fight>> = {
  troll: {
    id: "troll",
    words: { nb: "Trollet i Nordmarka: tunge trommer og en stampende bass", en: "The troll in Nordmarka: heavy drums and a stamping bass" },
    voices: { stamp: stamp(0.13), tom: tom(0.07), tread: tread(0.03) },
    bar: (c, i, n) => {
      const [r] = low(c);
      if (i === n - 1) return { stamp: "X . . . . . . .", tread: `${r} - - - . . . .` };
      return {
        stamp: "X . . . X . . .",
        ...(i % 4 === 3 ? { tom: ". . . . . . x X" } : {}),
        tread: bare(i, n) ? (i % 2 ? "F2 - - E2 D2 - - -" : "D2 - A2 - - G2 A2 -") : `${r} - - ${r} ${r} - - .`
      };
    },
    sting: stamp(0.13)(null, 0, true),
    fall: [
      ["t", "sine", 100, 38, 1.2, 0.16],
      ["t", "triangle", 200, 76, 0.4, 0.05],
      ["n", 700, 60, 0.5, 0.12],
      ["n", 9000, 2500, 1.6, 0.04, 0.02]
    ]
  },
  plough: {
    id: "plough",
    words: { nb: "Brøytebilen i Gamle Oslo: tikking og motorens puls", en: "The snowplough in Gamle Oslo: a ticking and the engine's pulse" },
    voices: { tick: tick(0.012), engine: engine(0.022), clank: clank(0.04) },
    bar: (c, i, n) => {
      const [r, f] = low(c);
      if (i === n - 1) return { tick: "X x x x . . . .", engine: `${r} ${r} ${r} ${r} . . . .`, clank: ". . X . . . . ." };
      return { tick: "X x x x X x x x", engine: `${r} ${r} ${f} ${r} ${r} ${r} ${f} ${r}`, clank: ". . X . . . X ." };
    },
    sting: clank(0.04)(null, 0, true),
    fall: [
      ["t", "square", 110, 28, 1.1, 0.05],
      ["t", "triangle", 220, 56, 1.1, 0.05],
      ["n", 3000, 400, 0.6, 0.05],
      ["n", 9000, 2500, 1.4, 0.03, 0.05]
    ]
  },
  serpent: {
    id: "serpent",
    words: { nb: "Ormen i Gamlebyen: dype trommer, sjøen som stiger og synker", en: "The serpent in Gamlebyen: deep drums, the sea rising and falling" },
    voices: { roll: tom(0.09, 95), sea: sea(0.05), wave: wave(0.03) },
    bar: (c, i, n) => {
      const [a, b, d] = mid(c);
      if (i === n - 1) return { roll: "X . . . . . . .", sea: "- - - - . . . .", wave: `${a} ${b} ${d} ${b} . . . .` };
      return {
        roll: "X . . x . . x .",
        sea: i % 2 ? HOLD : "x - - - - - - -",
        wave: bare(i, n) ? (i % 2 ? "F3 - - E3 D3 - - -" : "D3 - A3 - - G3 A3 -") : `${a} ${b} ${d} ${b} ${a} ${b} ${d} ${b}`
      };
    },
    sting: tom(0.09, 95)(null, 0, true),
    fall: [
      ["s", 200, 1600, 2.6, 0.07, 0, 0.06],
      ["t", "sine", 90, 40, 1.0, 0.13],
      ["n", 9000, 2500, 1.6, 0.03, 0.02]
    ]
  }
};

/** A boss's layer over a piece: the piece's tempo, mode and length, a bar of the fight on each of its chords. */
export function fightOf(piece: Piece, kind: FightKind): Piece {
  const f = FIGHTS[kind];
  const chords = (piece.chords ?? []) as readonly Chord[];
  if (chords.length !== piece.bars.length) throw new Error(`${piece.id}: no chord for every bar`);
  return { id: `${piece.id}-${kind}`, bpm: piece.bpm, mode: piece.mode, voices: f.voices, chords, bars: chords.map((c, i) => f.bar(c, i, chords.length)) };
}
