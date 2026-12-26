import { R, view } from "@larshansen/pixelkit/paint";
import { answered, chimes, type Look, type Row } from "../alive/chimes";

// Rådhuset's harbour (order 134, ADR 0113). One sentence: the bells here are the tower's and mean something, so he plays on what the harbour
// has lying about: the fishermen's glass floats on a line over the ferry's roof, and the window cleaners' enamel mugs, hung on their lift's
// cables while they are at lunch.
//
// The ferry goes at 2 px a step, 72 px to a beat of the music: the theme's first bar over, and backwards home again. Its roof is four tiles,
// room for a step or two either way. He stands with his head at 726 and his feet at 740. The lift goes up at 2 px a step: the mugs hang to
// one side and the other, 24 steps apart, and he goes between them if he likes it quiet.

const GLASS: Look = {
  name: "a glass float",
  ink: { d: "#23393f", g: "#7fb0b0", G: "#b9d8d6", l: "#f6fdfb", n: "#5f5646" },
  lit: { g: "#b4d8d6", G: "#e2f4f2", l: "#ffffff" },
  rows: {
    D5: ["..dnnnd..", ".dGGnGgd.", "dGllnGggd", "dGlGnGggd", "nnnnnnnnn", "dGGGngggd", "dGggngggd", ".dggnggd.", "..ddddd.."],
    G5: ["..ddd..", ".dGGgd.", "dGllGgd", "dGlGGgd", "nnnnnnn", ".dGggd.", "..ddd.."],
    A5: [".ddd.", "dllGd", "dlGgd", "nnnnn", ".ddd."]
  },
  cord: "#5f5646",
  ring: "#f4fbfa"
};

const ENAMEL: Look = {
  name: "an enamel mug",
  ink: { d: "#323c49", b: "#2f4a73", w: "#eef2f4", s: "#b9c4cd" },
  lit: { w: "#ffffff", s: "#e2e9ee" },
  rows: {
    D5: ["....d....", "...ddd...", "bbbbbbb..", "dwwwwsddd", "dwwwwsd.d", "dwwwwsd.d", "dwwwwsddd", "dwwwwsd..", "dbbbbbd..", ".ddddd..."],
    E5: ["....d....", "...ddd...", "bbbbbbb..", "dwwwwsddd", "dwwwwsd.d", "dwwwwsddd", "dwwwwsd..", "dbbbbbd..", ".ddddd..."],
    F5: ["...d...", "..ddd..", "bbbbbb.", "dwwwsdd", "dwwwsdd", "dwwwsd.", "dbbbbd.", ".dddd.."],
    A5: ["..d..", ".ddd.", "bbbb.", "dwsdd", "dwsdd", "dbbd.", ".dd.."]
  },
  cord: "#323c49",
  ring: "#ffffff"
};

export const RADHUSET_CHIMES: readonly Row[] = chimes("radhuset", [
  {
    name: "the harbour's glass floats",
    kind: "ride",
    by: [0],
    sound: "float",
    look: GLASS,
    things: [
      { x: 1254, y: 723, note: "D5" },
      { x: 1325, y: 724, note: "A5" },
      { x: 1433, y: 724, note: "G5" },
      { x: 1468, y: 724, note: "A5" }
    ],
    cord: { x0: 1230, x1: 1490, y: 723, sag: 1, ink: "#4a4438" },
    posts: [{ x: 1230, y: 721, h: 48 }, { x: 1490, y: 721, h: 48 }],
    tune: [0, 1, 2.5, 3].map((beat, i) => ({ i, beat })),
    beat: 24
  },
  {
    name: "the window cleaners' mugs",
    kind: "lift",
    by: [1],
    sound: "mug",
    look: ENAMEL,
    things: [
      { x: 2534, y: 736, note: "D5" },
      { x: 2568, y: 689, note: "A5" },
      { x: 2534, y: 640, note: "F5" },
      { x: 2568, y: 591, note: "E5" },
      { x: 2534, y: 543, note: "D5" }
    ],
    cord: { x0: 2528, x1: 2576, y: 540, sag: 0, ink: "#323c49" },
    tune: [0, 1, 2, 3, 4].map((i) => ({ i, beat: i })),
    beat: 18
  }
]);

const STEAM = ["#f1f5f6", "#d5dfe2", "#b7c5ca"] as const;

/**
 * The answer on the ferry, for the first floats are out of sight by then: her funnel puffs a ring for each note, a deep one large. `x`, `y`:
 * the funnel's top; `under`: where she was at a step.
 */
export function puffs(x: number, y: number, t: number, under: (t: number) => { x: number; y: number } | null) {
  const a = answered("radhuset", t, 64, under);
  if (!a || a.row.kind !== "ride") return;
  for (const n of a.row.tune) {
    const age = a.age - Math.round(n.beat * a.row.beat);
    if (age < 0 || age >= 54) continue;
    const wide = a.row.things[n.i].note === "D5" ? 4 : a.row.things[n.i].note === "G5" ? 3 : 2;
    const r = view.reduced ? wide : Math.min(wide, 1 + (age >> 2));
    const cy = y - 3 - r - (view.reduced ? 4 : Math.round(age / 3.2));
    const cx = x - (view.reduced ? 0 : age >> 4);
    const c = STEAM[view.reduced ? 1 : Math.min(2, Math.floor(age / 18))];
    if (r < 2) {
      R(cx - 1, cy - 1, 3, 3, c);
      continue;
    }
    // A ring: its top and bottom, its sides, and a pixel at each corner of a larger one.
    const k = r > 2 ? 2 : 1;
    const side = 2 * (r - k) + 1;
    for (const e of [-r, r]) R(cx - r + k, cy + e, side, 1, c), R(cx + e, cy - r + k, 1, side, c);
    if (k > 1) for (const ex of [1 - r, r - 1]) for (const ey of [1 - r, r - 1]) R(cx + ex, cy + ey, 1, 1, c);
  }
}
