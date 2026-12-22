import { D_DORIAN, type Piece } from "./notes";
import { CHORDS, PLUCK_EIGHTHS, PLUCK_QUARTERS, THEME, type Chord } from "./theme";
import { bass, court, drone, edge, fiddle, flute, glass, pluck, run, soft, tick } from "./voices";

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
//
// Order 120 (ADR 0100): four moods by place, as line 2's piece has three (`LINE1_MOODS`, `LINE1_MOOD_OF`). The same 32 bars, the same
// chords and the same bar lines (so a boss's layer meets every mood on the bar), the motif where it was; each mood told apart by the
// voice that carries the tune and the one that fills under it, and by its pulse:
//   the harbour  Langkaia, Akershus, Rådhuset   the soft voice over the pluck, the bass and the tick: the piece as order 79 wrote it
//   the city     Slottet, Stortinget            a fiddle over a court's pluck in quarters, the bass, the rim on two and four: a march
//   the snow     Holmenkollen, Nordmarka,       the glass over the still pluck in quarters, the drone and nothing under it: cold, high
//                Gamle Oslo                     and sparse, with the bass and the beat left to the troll's and the plough's layers
//   the river    Akerselva, Ekeberg             a flute over the stream, the chord running in eighths through every section, the bass
//                                               and the tick

const HOLD = "- - - - - - - -";
const ROOT: Partial<Record<Chord, string>> = { Dm: "D2", Em: "E2", C: "C2", G: "G2", Am: "A2", F: "F2" };
/** The pulse: the bass on the root on one and three, the tick on every beat (order 120: the city's rim on two and four in its place). */
const pulse = (c: Chord) => ({ bass: `${ROOT[c]} - - - ${ROOT[c]} - - -`, tick: "x . X . x . X .", rim: ". . X . . . X ." });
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

/** The quarters of a bar's chord, and the turn of the last bar (C, G, E: the dominant's colour that leads home), for the court and the still. */
const quarters = (c: Chord, last = false) => (last ? "C4 - G4 - E4 . . ." : PLUCK_QUARTERS[c]);
/** A bar's tune and fills in every mood (order 120): the tune on each mood's voice, the fills by section. */
function moods(bar: Record<string, string>, c: Chord, section: "A" | "B" | "A'", last = false): Record<string, string> {
  const out: Record<string, string> = { ...bar, court: quarters(c, last), still: quarters(c, last), stream: last ? bar.pluck : PLUCK_EIGHTHS[c] };
  if (bar.melody) out.fiddle = out.flute = out.glass = bar.melody;
  if (last) out.rim = ". . X . . . . .";
  else if (section === "B") out.rim = ". . X . . . X x";
  return out;
}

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
    tick: tick(0.019),
    // Order 120: the moods' voices (`LINE1_MOODS`).
    fiddle: fiddle(0.04, 2400),
    court: court(0.055, 0.5),
    rim: edge(0.036),
    flute: flute(0.04),
    stream: run(0.025),
    glass: glass(0.085),
    still: pluck(0.068, 0.9)
  },
  bars: [
    // P
    ...[0, 1, 2, 3].map((i) => ({ drone: droneAt(i), ...pulse("Dm") })),
    // A: the theme, plain
    ...THEME.map((l, i) => moods({ melody: i === 7 ? "D5 - - - - - A5 B5" : l.replace(/~/g, ""), pluck: PLUCK_EIGHTHS[CHORDS[i]], drone: droneAt(i), ...pulse(CHORDS[i]) }, CHORDS[i], "A")),
    // B
    ...B.map(([melody, c], i) => moods({ melody, pluck: PLUCK_QUARTERS[c], drone: droneAt(i), ...pulse(c) }, c, "B")),
    // P
    ...[0, 1, 2, 3].map((i) => ({ drone: droneAt(i), ...pulse("Dm") })),
    // A'
    ...A2.map(([melody, c], i) =>
      moods(
        {
          melody,
          pluck: i === 7 ? "C4 G4 E4 G4 C4 . . ." : PLUCK_EIGHTHS[c],
          drone: i === 7 ? "- - - - . . . ." : droneAt(i),
          ...(i === 7 ? { bass: "C2 - - - . . . .", tick: "x . X . . . . ." } : pulse(c))
        },
        c,
        "A'",
        i === 7
      )
    )
  ]
};

/** A mood of line 1's piece (order 120): the voices that play. */
export type Line1Mood = "harbour" | "city" | "snow" | "river";
export const LINE1_MOODS: Readonly<Record<Line1Mood, readonly string[]>> = {
  harbour: ["melody", "pluck", "drone", "bass", "tick"],
  city: ["fiddle", "court", "drone", "bass", "rim"],
  snow: ["glass", "still", "drone"],
  river: ["flute", "stream", "drone", "bass", "tick"]
};
/** The voice that carries each mood's tune (the motif's, held by `score.test.ts`). */
export const TUNE_OF: Readonly<Record<Line1Mood, string>> = { harbour: "melody", city: "fiddle", snow: "glass", river: "flute" };
/** Which mood each of line 1's levels plays, by what the place is; the others (Langkaia, Akershus, Rådhuset) the harbour's. */
export const LINE1_MOOD_OF: Readonly<Record<string, Line1Mood>> = {
  slottet: "city",
  stortinget: "city",
  holmenkollen: "snow",
  nordmarka: "snow",
  nabolaget: "snow",
  akerselva: "river",
  ekeberg: "river"
};
