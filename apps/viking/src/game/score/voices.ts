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

/**
 * The bass: a soft triangle on the root, a quieter square for the partials a phone plays, and (order 80) a sine two octaves up, the
 * root again where a phone's speaker plays it (C4 to A4 for C2 to A2): so the bass line carries on a phone, and as a chord's root it
 * is never a note that rubs on the pluck's (a twelfth would be in the drone's place, a seventeenth not in the chord).
 */
export const bass =
  (vol: number): Sound =>
  (hz) => [
    ["t", "triangle", hz!, hz!, 0.5, vol],
    ["t", "square", hz!, hz!, 0.4, vol * 0.35],
    ["t", "sine", 4 * hz!, 4 * hz!, 0.3, vol * 0.4]
  ];

// Order 80: line 2's own voices, and the bosses' layers' (`fights.ts`).
//   the low drone  D2 and A2   (line 2's: an octave under line 1's, a darker lowpass)
//   the harp       C3 to Bb3   (line 2's pluck, under the call; the running figure on the sledge is in the same place)
//   the call       D4 to A4    (a horn's voice: a sawtooth through a lowpass, slow to speak, a long fall)
//   the echo       D5 to A5    (the call an octave up on the whistle)
//   the answer     C5 to Bb5   (the soft voice)

/** The call: a horn's voice, a sawtooth through a lowpass at `cut`, a slow start (a breath into the horn) and a long fall. */
export const call =
  (vol: number, cut: number): Sound =>
  (hz, secs) => [
    ["h", "sawtooth", hz!, secs, vol, 0, Math.min(0.12, secs * 0.3), Math.min(0.4, secs * 0.5), cut],
    ["h", "square", 2 * hz!, secs, vol * 0.2, 0, Math.min(0.16, secs * 0.4), Math.min(0.3, secs * 0.4), cut * 1.5]
  ];

/** The running figure (line 2 on a sledge): a short pluck, a triangle with a little square for its edge. */
export const run =
  (vol: number): Sound =>
  (hz) => [
    ["t", "triangle", hz!, hz!, 0.22, vol],
    ["t", "square", 2 * hz!, 2 * hz!, 0.08, vol * 0.25]
  ];

/**
 * The frame drum's deep stroke (`X`; `x` softer): a skin struck in its middle, a sine falling from 160 to 70 Hz, its second partial
 * for a phone, and the slap of the hand (noise through a falling lowpass).
 */
export const deep =
  (vol: number): Sound =>
  (_hz, _secs, accent) => {
    const v = accent ? vol : vol * 0.6;
    return [
      ["t", "sine", 160, 70, 0.28, v],
      ["t", "triangle", 320, 150, 0.12, v * 0.35],
      ["n", 1400, 300, 0.05, v * 0.5]
    ];
  };

/** The frame drum's edge: a short tap of brighter noise near the rim. */
export const edge =
  (vol: number): Sound =>
  (_hz, _secs, accent) => [["n", 3200, 1500, 0.04, accent ? vol * 1.5 : vol]];

/** The tick: a short burst of high noise; louder on the accented beats. */
export const tick =
  (vol: number): Sound =>
  (_hz, _secs, accent) => [["n", 9000, 5000, 0.03, accent ? vol * 1.6 : vol] as Part];

// Order 120 (ADR 0100): line 1's moods by place, each told apart first by the voice that carries the tune and the one that fills under
// it (`line1.ts`, `LINE1_MOODS`). The tune's voices sit in the melody's register (C5 to D6), the fills in the pluck's (C4 to C5):
//   the fiddle   the city's tune (Slottet, Stortinget): a bowed string, quicker to speak than the map's bow, brighter
//   the court    the city's continuo: a plucked string with a square's edge, a harpsichord's manner, in quarters
//   the flute    the river's tune (Akerselva, Ekeberg): a sine with its octave and a breath at its start
//   the stream   the river's fill: line 2's running figure (`run`), the chord in eighths through every section, as water runs
//   the glass    the snow's tune (Holmenkollen, Nordmarka, Gamle Oslo): a struck sine with a high partial, a celesta's manner, ringing
//   the still    the snow's fill: the pluck slower to die, in quarters
//   the rim      the city's pulse: the frame drum's edge on two and four, a march's back beat, where the harbour has the tick

/** The fiddle: a sawtooth through a lowpass at `cut`, bowed quickly, a short fall. */
export const fiddle =
  (vol: number, cut: number): Sound =>
  (hz, secs) => [["h", "sawtooth", hz!, secs, vol, 0, Math.min(0.06, secs * 0.25), Math.min(0.22, secs * 0.5), cut]];

/** The flute: a sine with a quiet octave over it, slow to speak, and a breath of noise as it starts. */
export const flute =
  (vol: number): Sound =>
  (hz, secs) => [
    ["h", "sine", hz!, secs, vol, 0, Math.min(0.07, secs * 0.35), Math.min(0.18, secs * 0.5), 0],
    ["h", "sine", 2 * hz!, secs, vol * 0.18, 0, Math.min(0.09, secs * 0.4), Math.min(0.14, secs * 0.4), 0],
    ["n", 3 * hz!, 2 * hz!, 0.05, vol * 0.3]
  ];

/** The glass: a struck sine ringing a little past its written length (at most 1.6 s), its fourth partial quick to die. */
export const glass =
  (vol: number): Sound =>
  (hz, secs) => [
    ["t", "sine", hz!, hz!, Math.min(1.6, Math.max(0.45, secs * 1.4)), vol],
    ["t", "sine", 4 * hz!, 4 * hz!, 0.12, vol * 0.18]
  ];

/** The court's pluck: a triangle and a quieter square, struck and dying away over `decay`. */
export const court =
  (vol: number, decay: number): Sound =>
  (hz) => [
    ["t", "triangle", hz!, hz!, decay, vol],
    ["t", "square", hz!, hz!, decay * 0.5, vol * 0.3]
  ];
