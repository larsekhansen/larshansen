import { mix } from "@larshansen/pixelkit/paint";
import { INK, STONE } from "@larshansen/pixelkit/palette";
import { custom, drawProp, hash } from "./ground";

// The dent in Akershus's outer wall (order 151, ADR 0139): a bird flew straight into it, once. His wings were out and his bill was first; the wall has him
// as wet sand has a foot, and from his bill it has cracked. It is old: its edges are worn, there is moss where the water stands in it. As large as our
// raven is with his wings out. Nothing points at it and nothing says what it is.

/** What he was made of as he hit it, his bill up: from where to where, how thick at each end, how deep it went (1 a graze, 3 where he was hardest). */
type Part = readonly [x0: number, y0: number, r0: number, x1: number, y1: number, r1: number, deep: 1 | 2 | 3];
const HALF: readonly Part[] = [
  // The arm; then its fingers: a raven's are long and broad, and one sees between them.
  [2, -5, 3, 11, -9, 2.4, 2], [3, -1, 3, 11, -5.5, 2.4, 1],
  [12, -9, 2, 23, -12, 1.1, 1], [12, -7, 1.9, 24.5, -6.5, 1.1, 1], [11.5, -5, 1.8, 23, -1, 1, 1], [9.5, -3.5, 1.8, 18.5, 3, 1, 1], [6.5, -2, 1.9, 12.5, 5, 1, 1],
  // Half his tail.
  [1, 10, 1.2, 5.6, 18.5, 1.3, 1]
];
const PARTS: readonly Part[] = [
  ...HALF, ...HALF.map(([a, b, c, d, e, f, g]): Part => [-a, b, c, -d, e, f, g]),
  [0, -6, 3.6, 0, 8, 2.2, 2], [0, 10, 1.3, 0, 20.5, 1.4, 1], [0, -12, 3.2, 0, -12.5, 3.2, 2], [0, -15, 2, 0, -22, 0.6, 3]
];
/** Which way he was going: up along the wall and to the right. */
const TURN = 0.62;
const [COS, SIN] = [Math.cos(TURN), Math.sin(TURN)];
/** As large as our raven in the air, and no larger. */
const SIZE = 0.82;
/** What ran out from where his bill went in, through the stones: from there, step by step. */
const CRACKS: readonly (readonly (readonly [number, number])[])[] = [
  [[2, -4], [4, -1], [1, -4]],
  [[6, 1], [2, 4], [4, 1]],
  [[-4, -3], [0, -3]]
];
const W = 64;
const H = 64;
const MID = 31;
const TONE = [mix(STONE.dark, INK, 0.12), mix(STONE.dark, INK, 0.4), mix(STONE.dark, INK, 0.6), mix(INK, STONE.dark, 0.1)] as const;
const RIM = mix(STONE.light, STONE.base, 0.2);

/** How deep he went at (x, y) from his middle, his bill turned `turn` round from straight up: 0 where nothing of him was. Whoever falls into something else than a wall has the same shape (order 160, the hill at Holmenkollen). */
export function birdIn(x: number, y: number, turn: number, size = SIZE): 0 | 1 | 2 | 3 {
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const [u, v] = [(x * cos + y * sin) / size, (y * cos - x * sin) / size];
  let d: 0 | 1 | 2 | 3 = 0;
  for (const [x0, y0, r0, x1, y1, r1, deep] of PARTS) {
    const [ax, ay] = [x1 - x0, y1 - y0];
    const k = Math.max(0, Math.min(1, ((u - x0) * ax + (v - y0) * ay) / (ax * ax + ay * ay)));
    if (deep > d && Math.hypot(u - x0 - ax * k, v - y0 - ay * k) <= r0 + (r1 - r0) * k) d = deep;
  }
  return d;
}
const depths = new Map<number, number>();
const depth = (x: number, y: number): number => {
  const key = y * W + x;
  let d = depths.get(key);
  if (d === undefined) depths.set(key, (d = birdIn(x - MID, y - MID, TURN)));
  return d;
};
let cracked: Set<number> | null = null;
function cracks() {
  const s = new Set<number>();
  // Where his bill's point is.
  const from = [Math.round(MID + 22 * SIZE * SIN), Math.round(MID - 22 * SIZE * COS)];
  for (const way of CRACKS) {
    let [x, y] = from;
    for (const [dx, dy] of way) {
      const n = Math.max(Math.abs(dx), Math.abs(dy));
      for (let k = 1; k <= n; k++) s.add(Math.round(y + (dy * k) / n) * W + Math.round(x + (dx * k) / n));
      x += dx;
      y += dy;
    }
  }
  return s;
}
/** The colour of a pixel of it, or none. */
export const dentAt = (x: number, y: number): string | null => {
  const d = depth(x, y);
  cracked ??= cracks();
  if (d) {
    // The light is from up on the left: under that edge of him it is darkest, and his other side has a little of it. At the bottom of him, where
    // water stands, there is moss.
    if (d === 3 || !depth(x - 1, y - 1) || !depth(x, y - 1)) return TONE[3];
    if (!depth(x, y + 1)) return hash(x, y, 1) < 0.5 ? STONE.moss : TONE[0];
    return TONE[!depth(x + 1, y + 1) ? 0 : d];
  }
  if (cracked.has(y * W + x)) return TONE[2];
  // The stone's own edge round him, broken, where it catches the light: below him and to his right.
  if ((depth(x, y - 1) || depth(x - 1, y)) && hash(x, y, 3) < 0.66) return RIM;
  return null;
};
/** His middle at (x, y). */
export const drawDent = (x: number, y: number) => drawProp(custom("the dent", W, H, dentAt), x - MID, y - MID, W);
