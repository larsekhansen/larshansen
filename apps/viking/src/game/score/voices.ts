import type { Part } from "@larshansen/pixelkit/sfx";
import type { Sound } from "./notes";

// The score's instruments (order 79, ADR 0062), each a few of the kit's oscillators: a small chamber ensemble in the manner (not the
// notes) of Silksong's, a plucked continuo, bowed lines, a soft voice for the melody; and from Norway's folk fiddle the drone on open
// fifths. Every one sits in its own register, so no two are in the same place at once (`score.test.ts` holds it per piece):
//   the bass      C2 to A2    (the walking pulse of line 1's piece; a phone hears it by its square's upper partials)
//   the drone     D3 and A3   (the open fifth, bowed: a sawtooth through a lowpass, slow to come and go)
//   the pluck     C4 to C5    (the continuo: a triangle that dies away, with a quiet octave over it)
//   the melody    C5 to D6    (a soft voice: a triangle that rises, holds and falls)
//   the bow       D5 to C6    (the counter-line the second time round on the map, where the melody has gone up an octave)
//   the whistle   D6 to D7    (the melody an octave up the second time round: a sine, quieter, as the ear is keener there)
// The volumes are the synth's, before the page's level (`SFX_OPTS.level` in `render/feel.ts`): under the game's own sounds.

/** The soft voice of the melody: a triangle that rises, holds its written length and falls; its quick notes rise and fall quicker. */
export const soft =
  (vol: number): Sound =>
  (hz, secs) => [["h", "triangle", hz!, secs, vol, 0, Math.min(0.03, secs * 0.3), Math.min(0.16, secs * 0.6), 0]];

/** The whistle: a sine, slower to speak, a longer fall. */
export const whistle =
  (vol: number): Sound =>
  (hz, secs) => [["h", "sine", hz!, secs, vol, 0, Math.min(0.06, secs * 0.4), Math.min(0.25, secs * 0.6), 0]];

/** A bowed line: a sawtooth through a lowpass, a slow bow, a long fall. */
export const bow =
  (vol: number, cut: number): Sound =>
  (hz, secs) => [["h", "sawtooth", hz!, secs, vol, 0, Math.min(0.25, secs * 0.3), 0.4, cut]];

/** The drone, one string of the open fifth: a sawtooth through a lowpass (`cut`: the drone opening up is a higher one), a second to come and go. */
export const drone =
  (vol: number, cut: number): Sound =>
  (hz, secs) => [["h", "sawtooth", hz!, secs, vol, 0, 1, 1, cut]];

/** The pluck: a triangle struck and dying away over `decay`, a quiet sine an octave up for a phone's speaker. */
export const pluck =
  (vol: number, decay: number): Sound =>
  (hz) => [
    ["t", "triangle", hz!, hz!, decay, vol],
    ["t", "sine", 2 * hz!, 2 * hz!, decay / 2, vol / 4]
  ];

/** The bass: a soft triangle on the root, a quieter square for the partials a phone plays. */
export const bass =
  (vol: number): Sound =>
  (hz) => [
    ["t", "triangle", hz!, hz!, 0.5, vol],
    ["t", "square", hz!, hz!, 0.4, vol * 0.35]
  ];

/** The tick: a short burst of high noise; louder on the accented beats. */
export const tick =
  (vol: number): Sound =>
  (_hz, _secs, accent) => [["n", 9000, 5000, 0.03, accent ? vol * 1.6 : vol] as Part];
