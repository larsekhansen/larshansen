import type { Room } from "./where";

// Where things stand on the first page (order 158, ADR 0160): a ledge high over Oslo, one of them on each side of a board, and the town below. A unit is a
// 360th of a phone's width, as in `where.ts`. No drawing in here, and nothing of the game's.

export interface High {
  /** Lies on its side. */
  side: boolean;
  u: number;
  X(x: number): number;
  Y(y: number): number;
  /** The town: where its long streets run together, how large it is, and where the ledge hides the rest of it. */
  cx: number;
  horizon: number;
  focal: number;
  foot: number;
  moon: readonly [number, number];
  /** The jump on its ridge: where, and how large. */
  jump: readonly [number, number, number];
  /** Where the water ends, in metres: so far away, so far to the side. */
  shore: readonly (readonly [z: number, x: number])[];
  isles: readonly (readonly [x: number, z: number, half: number])[];
  wide: number;
  /** The rows of houses, nearest first: from, to, and how tall they are about. */
  rows: readonly (readonly [number, number, number])[];
  marks: readonly { what: "radhuset" | "slottet" | "akershus" | "barcode" | "opera"; row: number; x: number; z: number; s?: number }[];
  /** The ledge they sit on: its far edge, its near one; where the two of them stand, and the board between. */
  ledge: readonly [number, number];
  brother: readonly [x: number, big: number];
  ours: readonly [x: number, big: number];
  board: readonly [x: number, half: number];
}

const ROWS = [[132, 160, 20], [176, 206, 21], [224, 262, 20], [282, 330, 21], [352, 404, 19], [430, 492, 20], [522, 600, 18], [636, 735, 18], [780, 905, 17], [965, 1120, 16], [1200, 1400, 16]] as const;
const MARKS = [
  { what: "slottet", row: 10, x: 0, z: 1480, s: 1.9 },
  { what: "radhuset", row: 7, x: -92, z: 690, s: 1.1 },
  { what: "akershus", row: 6, x: -165, z: 500, s: 0.85 },
  { what: "barcode", row: 3, x: 26, z: 300 },
  { what: "opera", row: 2, x: -58, z: 262, s: 0.72 }
] as const;
const SHORE = [[100, -60], [200, -32], [262, -26], [330, -58], [400, -92], [480, -104], [560, -150], [700, -150], [900, -260], [1300, -420], [2600, -900]] as const;
const ISLES = [[-330, 900, 60], [-560, 1500, 130], [-300, 1900, 90]] as const;

export function high(r: Room): High {
  const side = r.w > r.h * 1.2;
  const u = side ? r.h / 360 : Math.min(r.w / 360, r.h / 780);
  const [cx, cy] = [r.x + r.w / 2, r.y + r.h / 2];
  const at = { side, u, X: (x: number) => cx + (x - 180) * u, Y: (y: number) => (side ? r.y + y * u : cy + (y - 390) * u), shore: SHORE, isles: ISLES, rows: ROWS, marks: MARKS };
  return side
    ? { ...at, cx: 200, horizon: 92, focal: 330, foot: 290, moon: [-96, 40], jump: [330, 82, 0.8], wide: 460, ledge: [276, 318], brother: [62, 0.8], ours: [300, 0.8], board: [180, 80] }
    : { ...at, cx: 196, horizon: 200, focal: 540, foot: 648, moon: [66, 84], jump: [306, 190, 1], wide: 300, ledge: [634, 686], brother: [72, 0.88], ours: [290, 0.88], board: [180, 80] };
}

/** The same from near, for the one line that is said: his head against the lights, and his brother's behind it, over the board. */
export interface Near extends High {
  eye: readonly [x: number, y: number, big: number];
  other: readonly [x: number, y: number, big: number];
  /** The balloon: its middle, how wide at most, and where its tail ends. */
  says: readonly [x: number, y: number, most: number, toX: number, toY: number];
}
export function near(r: Room): Near {
  const v = high(r);
  return v.side
    ? { ...v, cx: 300, horizon: 96, focal: 720, foot: 360, wide: 260, eye: [30, 176, 1.72], other: [402, 262, 1.04], says: [206, 44, 170, 138, 140] }
    : { ...v, cx: 268, horizon: 268, focal: 1010, foot: 780, wide: 200, jump: [330, 256, 1.5], eye: [112, 432, 1.9], other: [322, 566, 1.2], says: [206, 176, 220, 224, 394] };
}
