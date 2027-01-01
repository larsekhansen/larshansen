// Where things stand on the last page's pictures, on a screen of this size (order 157): a unit, and a place of it on the plate. A file with no drawing in it, so
// the page over the level, which lets a word fly over a picture a worker has painted, knows where it is without bringing the painters with it.

export interface Room {
  x: number;
  y: number;
  w: number;
  h: number;
}
const on = (r: Room) => {
  const side = r.w > r.h * 1.2;
  const u = side ? r.h / 360 : Math.min(r.w / 360, r.h / 780);
  const [cx, cy] = [r.x + r.w / 2, r.y + r.h / 2];
  return { side, u, X: (x: number) => cx + (x - 180) * u, Y: (y: number) => (side ? r.y + y * u : cy + (y - 390) * u) };
};

/** From Loki's stage, out over the front row: where he looked. Upright, and on its side. (`tail`: where the answer comes up between the boards. Not by the viking, and not by the button: both are somebody who is here.) */
export function wide(r: Room) {
  const at = on(r);
  return at.side
    ? { ...at, horizon: 118, shore: 190, floor: 196, seat: 200, chair: 0.92, left: 112, right: 268, lamp: [470, 208, 0.72], him: [-88, 372, 1.34], stage: 318, truss: 20, curtains: [-170, 530], out: [34, 100], comes: [196, 262], tail: 286 } as const
    : { ...at, horizon: 356, shore: 470, floor: 480, seat: 520, chair: 1.06, left: 108, right: 244, lamp: [318, 496, 0.92], him: [66, 716, 1.36], stage: 706, truss: 62, curtains: [13, 349], out: [178, 336], comes: [196, 606], tail: 206 } as const;
}
export type Wide = ReturnType<typeof wide>;

/** Ours from near, in his chair beside his brother's. */
export function beside(r: Room) {
  const at = on(r);
  return at.side
    ? { ...at, horizon: 190, shore: 238, floor: 246, eye: [330, 150], big: 1.6, other: [66, 296, 0.86], lamp: [500, 262, 1.02] } as const
    : { ...at, horizon: 462, shore: 548, floor: 560, eye: [232, 420], big: 2.0, other: [62, 650, 0.98], lamp: [318, 590, 1.24] } as const;
}
export type Beside = ReturnType<typeof beside>;

/** His belt with the feather in it, near us, and the one in the chair behind him. */
export function belt(r: Room) {
  const at = on(r);
  return at.side
    ? { ...at, horizon: 150, shore: 214, floor: 222, him: [352, 236, 0.98], other: [66, 232, 0.9], lamp: [-120, 250, 0.9] } as const
    : { ...at, horizon: 372, shore: 470, floor: 480, him: [330, 452, 1.74], other: [70, 560, 1.0], lamp: [18, 500, 1.1] } as const;
}
/** The two of them, a face on each side; the board between them, all of it; and the bench it lies on. */
export function pair(r: Room) {
  const at = on(r);
  return at.side
    ? { ...at, horizon: 176, shore: 230, floor: 238, brother: [-2, 196, 1.28], ours: [356, 172, 1.28], lamp: [520, 262, 0.95] } as const
    : { ...at, horizon: 420, shore: 520, floor: 530, brother: [78, 486, 1.3], ours: [286, 440, 1.3], lamp: [334, 566, 1.15] } as const;
}
export function table(r: Room) {
  const at = on(r);
  return at.side
    ? { ...at, x: 180, far: [112, 128], near: [336, 196], brother: [-18, 92, 1.12], ours: [378, 92, 1.12] } as const
    : { ...at, x: 180, far: [352, 128], near: [668, 168], brother: [62, 238, 1.34], ours: [298, 238, 1.34] } as const;
}
export function bench(r: Room, near = false) {
  const at = on(r);
  // Near, for the last of them: he is on the left with the board's corner out beside him, and both of them are where the cap is.
  if (near)
    return at.side
      ? { ...at, z: 1.25, horizon: 110, shore: 182, floor: 190, seat: 270, deep: 26, him: [70, 90, 0.85], brother: [322, 152, 0.66], ours: [226, 214, 0.86], lamp: [520, 240, 1.1], half: 400 } as const
      : { ...at, z: 1.5, horizon: 352, shore: 486, floor: 500, seat: 628, deep: 38, him: [92, 370, 1.22], brother: [262, 498, 0.72], ours: [306, 556, 1.1], lamp: [318, 540, 1.3], half: 300 } as const;
  return at.side
    ? { ...at, z: 1, horizon: 126, shore: 196, floor: 204, seat: 236, deep: 20, him: [184, 92, 0.68], brother: [34, 228, 0.56], ours: [330, 228, 0.56], lamp: [520, 240, 0.9], half: 250 } as const
    : { ...at, z: 1, horizon: 372, shore: 482, floor: 494, seat: 570, deep: 26, him: [184, 396, 0.8], brother: [46, 560, 0.6], ours: [318, 560, 0.6], lamp: [330, 520, 1.1], half: 240 } as const;
}
export type Bench = ReturnType<typeof bench>;

/** Where a line's balloon hangs, its middle and the end of its tail, in the pictures where the wind blows; null where nothing is said. */
export function hung(r: Room, beat: string): { u: number; X(x: number): number; Y(y: number): number; line: readonly [number, number, number, number] } | null {
  const at = on(r);
  const line = at.side
    ? ({ worked: [64, 74, 60, 168], what: [286, 62, 290, 142], forget: [64, 74, 60, 168], important: [296, 26, 214, 100], nei: [360, 50, 322, 104], again: [16, 50, 46, 104] } as const)
    : ({ worked: [112, 332, 126, 462], what: [226, 300, 226, 416], forget: [112, 332, 126, 462], important: [232, 244, 210, 420], nei: [280, 348, 292, 424], again: [84, 326, 74, 420] } as const);
  return beat in line ? { ...at, line: line[beat as keyof typeof line] } : null;
}
/** How large a letter of it is, in the picture's pixels. */
export const cellOf = (u: number) => Math.max(2, Math.round(u * 2));
/** The balloon itself, as `balloon` in `words.ts` cuts it: its middle, and half of it each way. `long`: its line in cells. */
export function cut(r: Room, beat: string, long: number): { x: number; y: number; rx: number; ry: number } | null {
  const at = hung(r, beat);
  const c = at && cellOf(at.u);
  return at && c ? { x: at.X(at.line[0]), y: at.Y(at.line[1]), rx: (long * c) / 2 + 6 * c, ry: 9.5 * c } : null;
}
