import { chimes, type Look, type Row } from "../alive/chimes";

// Akerselva's bobbins (order 134, ADR 0113). One sentence: the mills are quiet, but somebody has hung their empty bobbins over the pool to
// dry, and wood on wood is a marimba.
//
// The logs go at 0.45 px a step, so at the music's 100 beats a minute (36 steps) a beat is sixteen pixels: the ride is the measure. On the
// first log the theme's proud bar, A D C D, once he is past the coin; on the second two notes before the salmon's leap (nothing of ours where
// it is); on the third F E D, home. He stands with his head at 463 and his feet at 477.

const BIRCH: Look = {
  name: "a bobbin",
  ink: { d: "#4d3f33", w: "#a58d6b", l: "#e0cfae", y: "#6f7f8c", Y: "#a7b6bf", s: "#4c5a66" },
  lit: { w: "#d3bd97", l: "#fff6e0", y: "#8fa0ac", Y: "#d5e0e6" },
  rows: {
    D5: ["dlllwwwwd", "ddddddddd", ".sYYyyys.", ".sYyyyys.", ".sYYyyys.", ".sYyyyys.", ".sYYyyys.", "ddddddddd", "dlllwwwwd", ".ddddddd."],
    E5: ["dlllwwwwd", "ddddddddd", ".sYYyyys.", ".sYyyyys.", ".sYYyyys.", ".sYyyyys.", "ddddddddd", "dlllwwwwd", ".ddddddd."],
    F5: ["dllwwwd", "ddddddd", ".sYyys.", ".sYyys.", ".sYyys.", ".sYyys.", "ddddddd", "dllwwwd", ".ddddd."],
    G5: ["dllwwwd", "ddddddd", ".sYyys.", ".sYyys.", ".sYyys.", "ddddddd", "dllwwwd", ".ddddd."],
    A5: ["dllwwwd", "ddddddd", ".sYyys.", ".sYyys.", "ddddddd", "dllwwwd", ".ddddd."],
    C6: ["dlwwd", "ddddd", ".sys.", ".sYs.", ".sys.", "ddddd", "dlwwd"],
    D6: ["dlwwd", "ddddd", ".sYs.", ".sys.", "ddddd", "dlwwd"]
  },
  cord: "#3f3a33",
  ring: "#f1ead6"
};
const CORD = "#3f3a33";
const POST_AT = 3272;

export const AKERSELVA_CHIMES: readonly Row[] = chimes("akerselva", [
  {
    // On the bank, where he waits for the log: one over the other on one string. A hop rings one, a jump two, a leap three.
    name: "the bank's bobbins",
    kind: "hop",
    by: [],
    sound: "bobbin",
    look: BIRCH,
    things: [
      { x: 3095, y: 386, note: "D5" },
      { x: 3095, y: 369, note: "F5" },
      { x: 3095, y: 353, note: "A5" }
    ],
    cord: { x0: 3079, x1: 3101, y: 343, sag: 0, ink: "#5c544b" },
    posts: [{ x: 3080, y: 342, h: 74 }],
    tune: [0, 1, 2].map((i) => ({ i, beat: i })),
    beat: 18
  },
  {
    name: "the first log's bobbins",
    kind: "ride",
    by: [12, 13],
    sound: "bobbin",
    look: BIRCH,
    things: [
      { x: 3189, y: 460, note: "A5" },
      { x: 3205, y: 458, note: "D6" },
      { x: 3229, y: 458, note: "C6" },
      { x: 3237, y: 458, note: "D6" }
    ],
    cord: { x0: 3105, x1: POST_AT, y: 446, sag: 4, ink: CORD },
    posts: [{ x: POST_AT, y: 444, h: 20 }],
    tune: [0, 1, 2.5, 3].map((beat, i) => ({ i, beat })),
    beat: 36
  },
  {
    name: "the second log's bobbins",
    kind: "ride",
    by: [14, 15],
    sound: "bobbin",
    look: BIRCH,
    things: [
      { x: 3300, y: 460, note: "A5" },
      { x: 3321, y: 461, note: "G5" }
    ],
    cord: { x0: POST_AT, x1: 3424, y: 446, y1: 451, sag: 3, ink: CORD },
    tune: [0, 1].map((i) => ({ i, beat: i })),
    beat: 36,
    few: true
  },
  {
    name: "the third log's bobbins",
    kind: "ride",
    by: [16, 17],
    sound: "bobbin",
    look: BIRCH,
    things: [
      { x: 3497, y: 462, note: "F5" },
      { x: 3511, y: 463, note: "E5" },
      { x: 3523, y: 463, note: "D5" }
    ],
    cord: { x0: 3456, x1: 3532, y: 451, y1: 450, sag: 2, ink: CORD },
    // An old mooring pile, out in the pool.
    posts: [{ x: 3532, y: 449, h: 32 }],
    tune: [0, 1, 2].map((i) => ({ i, beat: i })),
    beat: 36
  }
]);
