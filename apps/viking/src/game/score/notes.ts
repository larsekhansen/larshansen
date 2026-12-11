import type { Part } from "@larshansen/pixelkit/sfx";

// The score's notation (order 79, ADR 0062): music written down as data, the way the encore's tune is (`game/tune.ts`), and played
// by the kit's own synth (oscillators and filtered noise) on its music bus, so it is in keeping with every other sound in the game.
//
// A piece is bars; a bar gives each of its voices a line of eight eighth notes, as tokens apart by spaces:
//   D5, F#4, Bb3   a note (its name and octave; A4 is 440 Hz), struck on that eighth
//   D3+A3          two notes struck together (the drone's open fifth)
//   -              the note before goes on (across a bar line too)
//   .              nothing
//   x  X           a voice of noise: a tick, a louder one
//   ~ after a note a mordent, the folk fiddle's ornament on a long note: the note, the one under it, the note again, quickly. Under
//                  the fifth the note under it is the raised fourth (the mode's `lean`); under any other, the mode's own step.
// Nothing here knows what sounds good: that is the pieces' own files. What it holds is that the notes are what they say they are
// (`score.test.ts`: in their mode, inside their loop, nothing across its seam).

/** A mode: its tonic (a pitch class, C = 0), its steps above the tonic, and where it may lean: a raised fourth, only under the fifth. */
export interface Mode {
  name: string;
  tonic: number;
  steps: readonly number[];
  /** The raised fourth (6 above the tonic), heard only as the note under the fifth in a mordent: the folk fiddle's high fourth. */
  lean?: number;
}

/** D Dorian (D E F G A B C): a minor mode with a major sixth, wistful and a little proud; it leans on G# under A now and then. */
export const D_DORIAN: Mode = { name: "D Dorian", tonic: 2, steps: [0, 2, 3, 5, 7, 9, 10], lean: 6 };
/** D Aeolian (D E F G A Bb C, order 80: line 2's): the darker minor, older and sterner; it leans on G# under A as the Dorian does. */
export const D_AEOLIAN: Mode = { name: "D Aeolian", tonic: 2, steps: [0, 2, 3, 5, 7, 8, 10], lean: 6 };

/** How a voice sounds: a note of `hz` (null for a voice of noise) written `secs` long, struck (`accent`: louder, a tick's X). */
export type Sound = (hz: number | null, secs: number, accent: boolean) => Part[];

/** A piece of the score. */
export interface Piece {
  id: string;
  /** Quarter notes a minute. */
  bpm: number;
  mode: Mode;
  /** Each voice's sound. */
  voices: Readonly<Record<string, Sound>>;
  /** The bars, each voice's eight eighths; a voice a bar does not name rests. */
  bars: readonly Readonly<Record<string, string>>[];
  /** Each bar's chord (order 80): what a boss's layer plays its ostinato on (`fights.ts`). */
  chords?: readonly string[];
}

/** A note as it is played: its voice, its time from the start of the loop and its written length (seconds), its pitch, its parts. */
export interface Note {
  voice: string;
  at: number;
  len: number;
  /** MIDI (A4 = 69), or null for noise. */
  midi: number | null;
  /** Under the fifth in a mordent, where the mode leans. */
  leaning?: boolean;
  parts: Part[];
}

/** Something the player plays round and round: its notes and its length (a piece's loop, a bed's cycle). */
export interface Loop {
  id: string;
  /** Seconds. */
  loop: number;
  notes: readonly Note[];
}

/** An eighth note's length at a tempo, in seconds. */
export const eighth = (bpm: number) => 30 / bpm;
/** How long one of a mordent's quick notes is, in seconds. */
export const GRACE = 0.07;

const LETTER: Record<string, number> = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
/** A note's name (D5, F#4, Bb3) as MIDI. */
export function midiOf(name: string): number {
  const m = /^([A-G])(#|b)?(\d)$/.exec(name);
  if (!m) throw new Error(`not a note: ${name}`);
  return 12 * (Number(m[3]) + 1) + LETTER[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0);
}
/** A MIDI note's name (order 80): flats for the black keys but F# and G#, as the modes here write them. */
export const nameOf = (midi: number) => `${["C", "C#", "D", "Eb", "E", "F", "F#", "G", "G#", "A", "Bb", "B"][midi % 12]}${Math.floor(midi / 12) - 1}`;
/** A MIDI note's pitch in Hz. */
export const hzOf = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

/** The note under `midi` in a mordent: the raised fourth under the fifth where the mode leans, else the mode's step below. */
export function under(midi: number, mode: Mode): { midi: number; leaning: boolean } {
  const pc = (((midi - mode.tonic) % 12) + 12) % 12;
  if (pc === 7 && mode.lean !== undefined) return { midi: midi - 1, leaning: true };
  for (let d = 1; d <= 2; d++) if (mode.steps.includes((pc - d + 12) % 12)) return { midi: midi - d, leaning: false };
  throw new Error(`no step under ${midi} in ${mode.name}`);
}

/** How long each line's sound lasts past its start, in seconds: the longest of its parts (a held tone's fall, a source's stop). */
export function soundsFor(parts: readonly Part[]): number {
  let end = 0;
  for (const p of parts) {
    if (p[0] === "t") end = Math.max(end, (p[6] ?? 0) + p[4] + 0.02);
    else if (p[0] === "n") end = Math.max(end, (p[5] ?? 0) + p[3]);
    else if (p[0] === "h") end = Math.max(end, p[5] + Math.max(p[6], p[3]) + p[7] + 0.02);
    else end = Math.max(end, p[5] + p[3]);
  }
  return end;
}

/** A piece's notes, from the start of its loop, in time order; and the loop's length. */
export function notesOf(piece: Piece): Loop {
  const step = eighth(piece.bpm);
  const out: Note[] = [];
  const voices = new Set<string>();
  for (const bar of piece.bars) for (const v of Object.keys(bar)) voices.add(v);
  for (const voice of voices) {
    const sound = piece.voices[voice];
    if (!sound) throw new Error(`${piece.id}: a voice with no sound: ${voice}`);
    // Every eighth of the voice through the whole piece, so a held note carries across a bar line.
    const slots: string[] = [];
    piece.bars.forEach((bar, i) => {
      const line = (bar[voice] ?? ". . . . . . . .").trim().split(/\s+/);
      if (line.length !== 8) throw new Error(`${piece.id}: bar ${i + 1}, ${voice}: ${line.length} eighths, not 8`);
      slots.push(...line);
    });
    for (let i = 0; i < slots.length; i++) {
      const tok = slots[i];
      if (tok === "-" || tok === ".") continue;
      let n = 1;
      while (i + n < slots.length && slots[i + n] === "-") n++;
      const at = i * step;
      const len = n * step;
      if (tok === "x" || tok === "X") {
        out.push({ voice, at, len, midi: null, parts: sound(null, len, tok === "X") });
        continue;
      }
      const turn = tok.endsWith("~");
      for (const name of (turn ? tok.slice(0, -1) : tok).split("+")) {
        const midi = midiOf(name);
        if (!turn) {
          out.push({ voice, at, len, midi, parts: sound(hzOf(midi), len, false) });
          continue;
        }
        // The mordent: the note, the one under it, the note again for the rest of its length.
        const low = under(midi, piece.mode);
        out.push({ voice, at, len: GRACE, midi, parts: sound(hzOf(midi), GRACE, false) });
        out.push({ voice, at: at + GRACE, len: GRACE, midi: low.midi, leaning: low.leaning || undefined, parts: sound(hzOf(low.midi), GRACE, false) });
        out.push({ voice, at: at + 2 * GRACE, len: len - 2 * GRACE, midi, parts: sound(hzOf(midi), len - 2 * GRACE, false) });
      }
    }
  }
  out.sort((a, b) => a.at - b.at);
  return { id: piece.id, loop: piece.bars.length * 8 * step, notes: out };
}

/** The pitch classes of a line of tokens (the motif's, for the tests and the ADR): its notes' names in order, holds and rests left out. */
export const namesOf = (lines: readonly string[]) => lines.join(" ").split(/\s+/).filter((t) => t !== "-" && t !== ".").map((t) => t.replace("~", ""));
