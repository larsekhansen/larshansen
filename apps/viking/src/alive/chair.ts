import { R, mix } from "@larshansen/pixelkit/paint";
import { ENEMY as E, INK } from "@larshansen/pixelkit/palette";
import type { Frame } from "@larshansen/pixelkit/frames";
import { stamp } from "@larshansen/pixelkit/frames";

// The chair (order 151, ADR 0139): one kitchen chair of brown wood with two boards in its back, set out for an audience of one, and a bottle cap on its
// seat. It is the same one every time in the story, as it is in the pictures between the stations (`chair` in `page/place.ts`), so whoever has seen it
// once knows it again: nothing in a level is to look like it by chance. Nobody stands on it and nothing says anything of it.

const WOOD = "#4a3038";
const INKS: Readonly<Record<string, string>> = {
  l: mix(WOOD, "#ffd9b0", 0.42),
  w: mix(WOOD, "#ffd9b0", 0.14),
  d: WOOD,
  k: mix(WOOD, INK, 0.62),
  // The cap: its crimped edge of steel, and blue enamel. Not a skilling's amber, nor a rune's gold, nor a warning's red.
  S: "#eef2f5",
  s: "#a9b4c0",
  // Its teeth, seen on the keep's dark and on the palace's cream.
  t: "#8794a3",
  B: "#3b69ad",
  b: "#a8c8ee",
  D: "#274a80"
};
const names = Object.keys(INKS);

/** Seen a little from the side, for one who sits facing left. (0, 0) is its left foot's corner; the seat is `SEAT.y` over the floor. */
const ROWS = [
  "..............lllllk",
  "..............lwwwdk",
  "..............lwwwdk",
  "..............lwwwdk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lllldk",
  "..............lwwwdk",
  "..............lwwwdk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lk..dk",
  "..............lk..dk",
  "llllllllllllllllllkk",
  "lwwwwwwwwwwwwwwwwwdk",
  "lddddddddddddddddddk",
  "kkkkkkkkkkkkkkkkkkk.",
  "lwk.dk......lwk..dk.",
  "lwk.dk......lwk..dk.",
  "lwk.dk......lwk..dk.",
  "lwk.dk......lwk..dk.",
  "lwkkkkkkkkkklwkk.dk.",
  "lwk.dk......lwk..dk.",
  "lwk.dk......lwk..dk.",
  "lwk.dk......lwk..dk.",
  "lwk.........lwk.....",
  "lwk.........lwk....."
];
const SEAT_ROW = 16;
/** On its edge against the back, its face to whoever looks: flat on the seat it was a cup, a bowl or a hat to everybody who was asked. */
const CAP = [
  "...t.t.t...",
  "..tSSSSSt..",
  ".tSSbbBSst.",
  "tSSbBBBBsst",
  ".SbBBBBBBs.",
  "tSbBBBBBBst",
  ".SBBBBBBDs.",
  "tSsBBBBDsst",
  ".tssDDDsst.",
  "..tssssst..",
  "...t.t.t..."
];
export const CHAIR = { w: ROWS[0].length, h: ROWS.length } as const;
/** Where one who sits in it has his feet: from its middle, and over the floor. */
export const SEAT = { x: 0, y: CHAIR.h - SEAT_ROW } as const;

function framed(name: string, rows: readonly string[]): Frame {
  const runs: number[] = [];
  rows.forEach((r, y) => {
    for (let x = 0; x < r.length; ) {
      const c = r[x];
      let n = 1;
      while (r[x + n] === c) n++;
      if (c !== ".") runs.push(x, y, n, names.indexOf(c));
      x += n;
    }
  });
  return { name, runs: Int16Array.from(runs), ink: Object.values(INKS), x0: 0, y0: 0, x1: rows[0].length, y1: rows.length };
}
const turned = (rows: readonly string[]) => rows.map((r) => [...r].reverse().join(""));
const chair = { left: framed("the chair", ROWS), right: framed("the chair, turned", turned(ROWS)) };
const cap = framed("a bottle cap", CAP);

/** A stage no wider than he is: Loki's curtain, the balcony's own (`show/balcony.ts`), drawn, with its middle at `x` and its hem on `y`. */
export const STAGE = { w: 26, h: 46 } as const;
const FOLDS = ["#1c0f2a", E.plumDark, E.plum, E.plumLight] as const;
export function drawStage(x: number, y: number) {
  const { w, h } = STAGE;
  const [left, top] = [x - w / 2, y - h];
  for (let i = 0; i < w; i++) {
    const fold = [0, 1, 2, 3, 2, 1][(i < w / 2 ? i : w - 1 - i) % 6];
    R(left + i, top, 1, h - 2, FOLDS[fold]);
    R(left + i, y - 2, 1, 2, fold ? E.lime : E.poison);
    const d = Math.round(Math.sin(((i % 10) / 9) * Math.PI) * 3);
    R(left + i, top, 1, 4 + d, FOLDS[i % 10 === 0 ? 0 : i % 10 < 4 ? 2 : 1]);
    R(left + i, top + 4 + d, 1, 1, E.lime);
  }
  R(left - 2, top - 2, w + 4, 2, "#c9a03c");
  R(left - 3, top - 3, 2, 4, "#ecd28a"), R(left + w + 1, top - 3, 2, 4, "#c9a03c");
}

/** The chair with its middle at `x` and its feet on `y`; `faces` is the way one who sits in it looks. */
export function drawChair(x: number, y: number, faces: 1 | -1 = -1, capped = true) {
  const left = x - CHAIR.w / 2;
  stamp(faces < 0 ? chair.left : chair.right, left, y - CHAIR.h);
  if (capped) stamp(cap, faces < 0 ? left + 3 : left + CHAIR.w - 3 - CAP[0].length, y - SEAT.y - CAP.length);
}
