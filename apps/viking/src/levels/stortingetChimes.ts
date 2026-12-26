import { R, view } from "@larshansen/pixelkit/paint";
import { answered, chimes, type Look, type Note, type Row } from "../alive/chimes";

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
    beat: 24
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
      { x: 3015, y: 245, note: "F5" },
      { x: 3095, y: 245, note: "E5" },
      { x: 3124, y: 245, note: "D5" }
    ],
    cord: { x0: 2736, x1: 3134, y: 232, sag: 1, ink: "#2f353d" },
    // Hung from the roof on rods.
    posts: [2736, 2869, 3052, 3134].map((x) => ({ x, y: 164, h: 69 })),
    post: STEEL,
    tune: [0, 1, 2.5, 3, 4, 5.5, 6].map((beat, i) => ({ i, beat })),
    // Quick: the train is down in its slot two seconds after the last pipe.
    beat: 16
  }
]);

/** The panes of a train that no door cuts, each its left column (`trainPiece`). */
const PANES = [25, 32, 53, 68, 89, 96, 117] as const;
/** How far up out of the sill a head comes for a note: the higher the note, the higher. */
const RISE: Partial<Record<Note, number>> = { D5: 3, E5: 4, F5: 5, G5: 5, A5: 6 };
const COATS = ["#3a322c", "#2f3742", "#3d3440"] as const;
/** In shade, with the lamps of the car behind them. */
const FACES = ["#c99f82", "#a97b5e", "#d3ac90"] as const;
const HATS = ["#54667a", "#4d6a58", "#6a5a4c"] as const;

/**
 * The answer on the train he stood on, for by then the pipes are out of sight behind him: a passenger's head comes up in the next window for
 * each note, the higher the note the higher, nods once and sits down again when the tune is over. `x`, `y`: the train's; `under`: where it was at a step.
 */
export function passengers(x: number, y: number, t: number, under: (t: number) => { x: number; y: number } | null) {
  const a = answered("stortinget", t, 128, under);
  if (!a) return;
  const { tune, things, beat } = a.row;
  const over = Math.round(tune[tune.length - 1].beat * beat) + 90;
  tune.forEach((n, k) => {
    const age = a.age - Math.round(n.beat * beat);
    if (age < 0) return;
    const up = RISE[things[n.i].note] ?? 4;
    const down = a.age - over;
    const h = view.reduced ? (down < 0 ? up : 0) : down >= 0 ? up - Math.floor(down / 3) : age < 4 ? up - 2 + (age >> 1) : age < 12 ? up + 1 : up;
    if (h <= 0) return;
    const px = x + PANES[k];
    const top = y + 18 - h;
    R(px + 1, top, 3, 1, HATS[k % 3]);
    if (h > 1) R(px + 1, top + 1, 3, Math.min(2, h - 1), FACES[k % 3]);
    if (h > 3) R(px, top + 3, 5, h - 3, COATS[k % 3]);
  });
}
