import { D_DORIAN, type Piece } from "./notes";
import { CHORDS, PLUCK_EIGHTHS, PLUCK_QUARTERS, THEME, type Chord } from "./theme";
import { bass, drone, pluck, soft, tick } from "./voices";

// Line 1's piece (order 79, ADR 0062): the theme made into music to walk Oslo to, for the ten levels of line 1 (and, until order 80
// gives them their own, line 2's six). D Dorian, 4/4, 100 beats a minute, a light pulse under it: a soft bass on the root on beats
// one and three, a quiet tick of noise on every beat (louder on two and four). Thirty-two bars, a loop of 76.8 s:
//
//   bars  1-4   P    the drone and the pulse alone: room to breathe, so it can loop for minutes without tiring
//   bars  5-12  A    the theme, plain (no ornaments), the pluck in eighths: the motif is the first thing the melody plays; at its
//                    end two eighths (A, B) climb from the home D toward B's high C
//   bars 13-20  B    a new phrase that answers it: down by step in sequence from the high C (F, D minor, C, A minor; twice, the
//                    second time climbing back up through the Dorian B to A, with the mordent that leans on G#); the pluck in quarters
//   bars 21-24  P    the drone and the pulse alone again
//   bars 25-32  A'   the theme with its ornaments; its last two bars turn: home on D a bar early, then E over C, which leads back to the
//                    D minor the loop starts on; the last half bar is silent, so nothing sounds at the seam
//
// Under it all, the drone's open fifth (D3 and A3), bowed anew every four bars.

const HOLD = "- - - - - - - -";
const ROOT: Partial<Record<Chord, string>> = { Dm: "D2", Em: "E2", C: "C2", G: "G2", Am: "A2", F: "F2" };
/** The pulse: the bass on the root on one and three, the tick on every beat. */
const pulse = (c: Chord) => ({ bass: `${ROOT[c]} - - - ${ROOT[c]} - - -`, tick: "x . X . x . X ." });
/** A new bow of the drone every four bars. */
const droneAt = (bar: number) => (bar % 4 === 0 ? "D3+A3 - - - - - - -" : HOLD);

const B: readonly [string, Chord][] = [
  ["C6 - - B5 A5 - G5 -", "F"],
  ["A5 - - G5 F5 - E5 -", "Dm"],
  ["G5 - - F5 E5 - D5 -", "C"],
  ["E5 - - - - - G5 A5", "Am"],
  ["C6 - - B5 A5 - G5 -", "F"],
  ["A5 - - G5 F5 - E5 -", "Dm"],
  ["F5 - - G5 A5 - B5 -", "G"],
  ["A5~ - - - - - . .", "Am"]
];

/** A' : the theme with its ornaments, and a turn at its end. */
const A2: readonly [string, Chord][] = [...THEME.slice(0, 6).map((l, i) => [l, CHORDS[i]] as [string, Chord]), ["A5~ - - G5 F5 - D5 -", "Dm"], ["E5 - - - . . . .", "C"]];

/** Each bar's chord (order 80, for the bosses' layers): P, A, B, P, A'. */
const CHORDS_OF: readonly Chord[] = [...Array(4).fill("Dm"), ...CHORDS, ...B.map(([, c]) => c), ...Array(4).fill("Dm"), ...A2.map(([, c]) => c)];

export const LINE1: Piece = {
  id: "line1",
  bpm: 100,
  mode: D_DORIAN,
  chords: CHORDS_OF,
  voices: {
    melody: soft(0.042),
    pluck: pluck(0.05, 0.55),
    drone: drone(0.02, 700),
    bass: bass(0.038),
    tick: tick(0.019)
  },
  bars: [
    // P
    ...[0, 1, 2, 3].map((i) => ({ drone: droneAt(i), ...pulse("Dm") })),
    // A: the theme, plain
    ...THEME.map((l, i) => ({ melody: i === 7 ? "D5 - - - - - A5 B5" : l.replace(/~/g, ""), pluck: PLUCK_EIGHTHS[CHORDS[i]], drone: droneAt(i), ...pulse(CHORDS[i]) })),
    // B
    ...B.map(([melody, c], i) => ({ melody, pluck: PLUCK_QUARTERS[c], drone: droneAt(i), ...pulse(c) })),
    // P
    ...[0, 1, 2, 3].map((i) => ({ drone: droneAt(i), ...pulse("Dm") })),
    // A'
    ...A2.map(([melody, c], i) => ({
      melody,
      pluck: i === 7 ? "C4 G4 E4 G4 C4 . . ." : PLUCK_EIGHTHS[c],
      drone: i === 7 ? "- - - - . . . ." : droneAt(i),
      ...(i === 7 ? { bass: "C2 - - - . . . .", tick: "x . X . . . . ." } : pulse(c))
    }))
  ]
};
