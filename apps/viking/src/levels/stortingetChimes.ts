import { chimes, type Look, type Row } from "../alive/chimes";

// Stortinget's tell-tales (order 134, ADR 0113). One sentence: before a tunnel a railway hangs a row of loose ends over the track, to warn
// whoever stands on the roof; the track gang here had only pipe, and cut it by ear.
//
// The trains go at 1.8 px a step, 65 px to a beat of the music, so the second ride (from the platform to where the trains part) is the
// theme's first two bars as they are written: D A . G A, F . E D. The first ride has its first bar, and the tunnel shuts on it. The roof is
// eight tiles long: he may run the row either way. He stands with his head at 250 and his feet at 264.

const p = (n: number) => ["ddd", ...Array.from({ length: n - 2 }, () => "lmd"), "ddd"];
const PIPE: Look = {
  name: "a pipe",
  ink: { d: "#2f353d", m: "#7f8b97", l: "#cdd6de" },
  lit: { m: "#b9c4ce", l: "#ffffff" },
  rows: { D5: p(16), E5: p(14), F5: p(13), G5: p(12), A5: p(10) },
  cord: "#2f353d",
  ring: "#f2f5f8"
};
const STEEL = ["#2f353d", "#8c97a3"] as const;
const TRAINS = [0, 1, 2, 3, 4];

export const STORTINGET_CHIMES: readonly Row[] = chimes("stortinget", [
  {
    name: "the tell-tales at the platform",
    kind: "ride",
    by: TRAINS,
    sound: "pipe",
    look: PIPE,
    things: [
      { x: 1457, y: 245, note: "D5" },
      { x: 1513, y: 245, note: "A5" },
      { x: 1595, y: 245, note: "G5" },
      { x: 1623, y: 245, note: "A5" }
    ],
    cord: { x0: 1446, x1: 1632, y: 241, sag: 1, ink: "#2f353d" },
    posts: [{ x: 1446, y: 240, h: 48 }],
    post: STEEL,
    tune: [0, 1, 2.5, 3].map((beat, i) => ({ i, beat })),
    beat: 31
  },
  {
    name: "the tell-tales on the line",
    kind: "ride",
    by: TRAINS,
    sound: "pipe",
    look: PIPE,
    things: [
      { x: 2746, y: 245, note: "D5" },
      { x: 2811, y: 245, note: "A5" },
      { x: 2901, y: 245, note: "G5" },
      { x: 2937, y: 245, note: "A5" },
      { x: 3012, y: 245, note: "F5" },
      { x: 3095, y: 245, note: "E5" },
      { x: 3124, y: 245, note: "D5" }
    ],
    cord: { x0: 2736, x1: 3134, y: 241, sag: 1, ink: "#2f353d" },
    // Hung from the roof on rods.
    posts: [2736, 2869, 3052, 3134].map((x) => ({ x, y: 164, h: 78 })),
    post: STEEL,
    tune: [0, 1, 2.5, 3, 4, 5.5, 6].map((beat, i) => ({ i, beat })),
    beat: 36
  }
]);
