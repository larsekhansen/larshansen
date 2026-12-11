import { D_AEOLIAN, type Piece } from "./notes";
import type { Chord } from "./theme";
import { call, deep, drone, edge, pluck, run, soft, whistle } from "./voices";

// Line 2's piece (order 80, ADR 0062): the Viking line (Bygdøy, Vigelandsparken, Korketrekkeren, Østensjøvannet, Bjørvika and
// Gamlebyen, where the old city lies under the new). Made from the same theme, so the motif returns, but older, stronger and further
// north: a lower drone (D2 and A2, an octave under line 1's), a frame drum, and the motif turned into a call.
//
// The call: the motif's notes, every one in the theme's order, at twice their length (D, A, the turn G A, then F E D: the motif in
// augmentation) on a horn's voice (a sawtooth through a lowpass, slow to speak) an octave under the theme, and then its echo an
// octave over, quieter, as a call over water comes back. Chosen over a lilt in three because a call leaves room: the same bars sit at
// night with only the drone and the drum under them (Gamlebyen) and over a running figure on a sledge (Korketrekkeren), where a waltz
// would fight the run; and it keeps four beats a bar, so the bosses' layer meets both lines on the same bar lines.
//
// D Aeolian (D E F G A Bb C), 4/4, 96 a minute, 32 bars, a loop of 80 s. Aeolian is the darker minor: the motif has no B, so it is
// note for note the theme's, and the harmony takes Bb and G minor where line 1 had B and G major; the cadences go Bb, C, D minor (VI,
// VII, i), older and sterner than line 1's; under the call it steps down D minor, C, Bb (i, VII, VI), so its long F always sits in
// the chord (Bb or D minor), never over C. Under Bb and G minor the drone drops its A (it would rub on the Bb above it).
//
//   bars  1-4   P    the low drone and the frame drum alone
//   bars  5-12  A    the call (5-8) and its echo an octave up (9-12); the harp in quarters under it
//   bars 13-20  B    an answer on the soft voice, by step, over Bb C Dm Am, Bb C Gm Dm; the drum turns to three, three and two
//   bars 21-24  P    the drone and the drum again
//   bars 25-32  A'   the call again, and its echo entering two bars behind it (a canon at the octave); Bb, then C, which leads
//                    back to the D minor the loop starts on; the last half bar is silent, so nothing sounds at the seam
//
// Three moods, by the voices that play (`MOODS`): the day's (the harp), the run's (a running figure in eighths and the drum filled
// out, for the sledge), the night's (the drone, a soft drum, the call and its echo, the answer: room for the serpent's layer).

const HOLD = "- - - - - - - -";
const REST = ". . . . . . . .";

/** The harp under each chord, in quarters, between C3 and Bb3: under the call, over the low drone. */
export const HARP: Partial<Record<Chord, string>> = {
  Dm: "D3 - A3 - F3 - A3 -",
  C: "C3 - G3 - E3 - G3 -",
  Bb: "D3 - Bb3 - F3 - Bb3 -",
  Gm: "D3 - Bb3 - G3 - Bb3 -",
  Am: "C3 - A3 - E3 - A3 -"
};
/** The running figure: the harp's notes in eighths. */
const RUN = (c: Chord) => {
  const n = HARP[c]!.replace(/ -/g, "");
  return `${n} ${n}`;
};

/** The chords, a bar each. */
export const LINE2_CHORDS: readonly Chord[] = [
  ...(["Dm", "Dm", "Dm", "Dm"] as const),
  ...(["Dm", "C", "Bb", "Dm", "Dm", "C", "Bb", "Dm"] as const),
  ...(["Bb", "C", "Dm", "Am", "Bb", "C", "Gm", "Dm"] as const),
  ...(["Dm", "Dm", "Dm", "Dm"] as const),
  ...(["Dm", "C", "Dm", "C", "Bb", "Dm", "Bb", "C"] as const)
];

/** The call: the motif at twice its length, then a rest to hand it to the echo. */
const CALL = ["D4 - - - A4 - - -", "- - G4 - A4 - - -", "F4 - - - - - E4 -", "D4 - - - - - . ."];
/** Its echo, an octave up. */
const ECHO = CALL.map((l) => l.replace(/([A-G])4/g, "$15"));
/** The answer (B): by step, the soft voice; it never puts E over Bb. */
const ANSWER = ["F5 - - G5 F5 - D5 -", "E5 - - F5 E5 - C5 -", "D5 - - E5 F5 - A5 -", "A5 - - G5 E5 - - -", "F5 - - G5 F5 - D5 -", "E5 - - F5 G5 - - -", "G5 - - A5 Bb5 - A5 -", "A5~ - - - - - . ."];

/** The drum: deep strokes and the edge, by section. */
const DRUM = {
  P: { deep: "X . . . X . . .", edge: ". . . . . . x ." },
  A: { deep: "X . . . X . . .", edge: ". . x . . . x ." },
  // B turns to three, three and two: the lilt inside four.
  B: { deep: "X . . X . . X .", edge: ". . x . . x . x" }
};
const DRIVE = ". x . x . x . x";

/** The low drone: D2 and A2 bowed anew on the first of every four bars and wherever the chord changes what it may hold; D2 alone under Bb and G minor. */
function lows(): string[] {
  const out: string[] = [];
  let last = "";
  LINE2_CHORDS.forEach((c, i) => {
    const want = c === "Bb" || c === "Gm" ? "D2" : "D2+A2";
    out.push(want !== last || i % 4 === 0 ? `${want} - - - - - - -` : HOLD);
    last = want;
  });
  // The last half bar silent: the drone lets go at the middle of the last bar.
  out[out.length - 1] = "- - - - . . . .";
  return out;
}

const LOWS = lows();
const section = (i: number) => (i < 4 || (i >= 20 && i < 24) ? "P" : i >= 12 && i < 20 ? "B" : "A");

export const LINE2: Piece = {
  id: "line2",
  bpm: 96,
  mode: D_AEOLIAN,
  chords: LINE2_CHORDS,
  voices: {
    low: drone(0.03, 480),
    deep: deep(0.1),
    edge: edge(0.03),
    drive: edge(0.02),
    call: call(0.034, 1100),
    echo: whistle(0.022),
    answer: soft(0.04),
    harp: pluck(0.045, 0.8),
    run: run(0.028)
  },
  bars: LINE2_CHORDS.map((c, i) => {
    const s = section(i);
    const bar: Record<string, string> = { low: LOWS[i], ...DRUM[s] };
    // The call (A: bars 5-8; A': 25-28) and its echo (A: 9-12; A': 27-30, two bars behind it).
    if (i >= 4 && i < 8) bar.call = CALL[i - 4];
    if (i >= 8 && i < 12) bar.echo = ECHO[i - 8];
    if (i >= 24 && i < 28) bar.call = CALL[i - 24];
    if (i >= 26 && i < 30) bar.echo = ECHO[i - 26];
    if (i >= 12 && i < 20) bar.answer = ANSWER[i - 12];
    // A' closes: F and D over Bb, E over C, leading home.
    if (i === 30) bar.call = "F4 - - - D4 - - -";
    if (i === 31) bar.call = "E4 - - - . . . .";
    if (s !== "P") bar.harp = HARP[c]!;
    if (s !== "P" || i >= 20) {
      bar.run = RUN(c);
      bar.drive = DRIVE;
    }
    if (i === 31) {
      bar.harp = "C3 - G3 - E3 . . .";
      bar.run = "C3 G3 E3 G3 . . . .";
      bar.drive = REST;
      bar.deep = "X . . . . . . .";
      bar.edge = REST;
    }
    return bar;
  })
};

/** A mood: the voices of line 2's piece that play. */
export type Mood = "day" | "run" | "night";
export const MOODS: Readonly<Record<Mood, readonly string[]>> = {
  day: ["low", "deep", "edge", "call", "echo", "answer", "harp"],
  run: ["low", "deep", "edge", "drive", "call", "echo", "answer", "run"],
  night: ["low", "deep", "call", "echo", "answer"]
};

/** Line 2's levels, in its order (the same as `LINE_2` in `levels/index.ts`, held by a test; the score's chunk does not load the line). */
export const LINE2_LEVELS: readonly string[] = ["bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"];

/** Which mood each of line 2's levels plays, read from the levels: the sledge run's and Gamlebyen's night; the others the day's. */
export const MOOD_OF: Readonly<Record<string, Mood>> = { korketrekkeren: "run", gamlebyen: "night" };
