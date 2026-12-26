import { chimes, type Look, type Row, type Thing } from "../alive/chimes";

// Holmenkollen's cowbells (order 134, ADR 0113). One sentence: whoever has stood by a ski track here knows the sound, so the race's own
// bells hang on a line from mast to mast, and the chair takes him through them.
//
// The chairlift goes back and forth over ten tiles in eight seconds, slow at each end (`CHAIRS`), so the notes are nearer each other at the
// ends and further apart in the middle: the theme's first two bars, D A G A, F E D, slowing as the chair does. A coin hangs at 2276, 2324
// and 2372; every bell keeps ten pixels clear of them, so they are as easy to see as before. He stands with his head at 220 and his feet at 234: a high bell hangs at his
// brow, a deep one at his chest.

const IRON: Look = {
  name: "a cowbell",
  ink: { d: "#343a44", m: "#66707d", l: "#c3ccd6", k: "#4a4038" },
  lit: { m: "#9aa6b3", l: "#ffffff" },
  rows: {
    D5: ["...ddd...", "..dlmmd..", "..dlmmd..", ".dlmmmmd.", ".dlmmmmd.", "dlmmmmmmd", "dlmmmmmmd", "ddddddddd", "....k...."],
    E5: ["..ddd..", ".dlmmd.", ".dlmmd.", ".dlmmd.", "dlmmmmd", "dlmmmmd", "ddddddd", "...k..."],
    F5: ["..ddd..", ".dlmmd.", ".dlmmd.", "dlmmmmd", "dlmmmmd", "ddddddd", "...k..."],
    G5: [".ddd.", ".lmd.", "dlmmd", "dlmmd", "dlmmd", "ddddd", "..k.."],
    A5: [".ddd.", ".lmd.", "dlmmd", "dlmmd", "ddddd", "..k.."]
  },
  cord: "#4a4038",
  ring: "#f7fafc"
};

const LINE: readonly Thing[] = [
  { x: 2253, y: 221, note: "D5" },
  { x: 2263, y: 217, note: "A5" },
  { x: 2297, y: 217, note: "G5" },
  { x: 2310, y: 217, note: "A5" },
  { x: 2344, y: 219, note: "F5" },
  { x: 2358, y: 220, note: "E5" },
  { x: 2393, y: 221, note: "D5" }
];

export const HOLMENKOLLEN_CHIMES: readonly Row[] = chimes("holmenkollen", [
  {
    name: "the chairlift's bells",
    kind: "ride",
    by: [0, 1],
    sound: "cowbell",
    look: IRON,
    things: LINE,
    cord: { x0: 2210, x1: 2414, y: 208, sag: 3, ink: "#5a4a42" },
    tune: [0, 1, 2.5, 3, 4, 5, 6].map((beat, i) => ({ i, beat })),
    beat: 20
  },
  {
    // The lift up the tower: two on each side of the shaft, and a way between them for whoever wants it quiet. He steps from side to side.
    name: "the lift's bells",
    kind: "lift",
    by: [2],
    sound: "cowbell",
    look: IRON,
    things: [
      { x: 3285, y: 368, note: "D5" },
      { x: 3308, y: 340, note: "A5" },
      { x: 3284, y: 311, note: "G5" },
      { x: 3308, y: 284, note: "A5" }
    ],
    cord: { x0: 3280, x1: 3312, y: 280, sag: 0, ink: "#5a4a42" },
    tune: [0, 1, 2, 3].map((i) => ({ i, beat: i })),
    beat: 18
  }
]);
