import { R, view } from "@larshansen/pixelkit/paint";

// The right word (order 153, ADR 0143): «Váfuðr.», out of the wind. Since order 155 (ADR 0150) it is somebody's: it stands in a balloon as thin as air, a broken
// line with the sky behind it, and the balloon's tail goes out of the picture on the side the wind comes from, where there is nobody to be seen. (As letters alone
// six of six gave it to the raven.) It is still no shout: nothing of it is Loki's, not his colours, not his letters, not a thing it comes out of; and the wind
// has it before it is quite over. The page has the same word in the same air (`answer` in `page/ekeberg.ts`), larger.

/** One pixel's stroke, eleven high: half as large again as his «Vindr.», and thinner for it. The ð is the game's own (`render/letters.ts`), drawn for this size, with room for its bar. */
const LETTERS: Readonly<Record<string, readonly string[]>> = {
  V: ["#.......#", "#.......#", ".#.....#.", ".#.....#.", ".#.....#.", "..#...#..", "..#...#..", "..#...#..", "...#.#...", "...#.#...", "....#...."],
  á: ["....#.", "...#..", "..#...", "......", "......", ".####.", ".....#", ".#####", "#....#", "#...##", ".###.#"],
  f: ["..###", ".#...", ".#...", ".#...", ".#...", "####.", ".#...", ".#...", ".#...", ".#...", ".#..."],
  u: ["......", "......", "......", "......", "......", "#....#", "#....#", "#....#", "#....#", "#...##", ".###.#"],
  ð: ["..##...", "....#.#", "....##.", "..##.#.", ".....#.", "..####.", ".#...#.", "#....#.", "#....#.", "#....#.", ".####.."],
  r: [".....", ".....", ".....", ".....", ".....", "#.###", "##...", "#....", "#....", "#....", "#...."],
  ".": ["..", "..", "..", "..", "..", "..", "..", "..", "..", "##", "##"]
};
const HIGH = 11;
export const RIGHT = "Váfuðr.";
/** A letter's runs of pixels, and where it stands in the word. */
const CELLS = (() => {
  let x = 0;
  return [...RIGHT].map((ch) => {
    const runs: [number, number, number][] = [];
    LETTERS[ch].forEach((row, y) => {
      for (let i = 0; i < row.length; i++) if (row[i] === "#") {
        let n = 1;
        while (row[i + n] === "#") n++;
        runs.push([i, y, n]);
        i += n;
      }
    });
    const at = x;
    x += LETTERS[ch][0].length + 2;
    return { x: at, runs };
  });
})();
export const WIDE = CELLS.at(-1)!.x + 1;

/** The balloon round it, and the tail, from the word's own top left: its rows, as [y, x, how long]; and where the picture ends, to the right of the word. */
const PAD = { x: 7, y: 5 } as const;
export const OUT = 41;
/** From the word's foot to over the balloon, with air. */
export const TALL = HIGH + PAD.y + 4;
const ROUND = [5, 3, 2, 1, 1];
const SHAPE: readonly (readonly [number, number, number])[] = (() => {
  const h = HIGH + 2 * PAD.y;
  const rows = Array.from({ length: h }, (_, y) => {
    const r = ROUND[Math.min(y, h - 1 - y)] ?? 0;
    return [y - PAD.y, r - PAD.x, WIDE + 2 * PAD.x - 2 * r] as [number, number, number];
  });
  // It leaves the balloon three thick, bends down a little, and is a line where it goes out; and a good way on, for the whole of it comes in from there.
  const from = WIDE + PAD.x;
  for (let x = from; x < from + 76; x++) {
    const u = (x - from) / (OUT - PAD.x + 6);
    const [y, half] = [7 + Math.min(1, u) ** 2 * 15 - Math.sin(Math.min(1, u) * 3.1) * 2 + Math.max(0, u - 1) * 30, Math.max(0, 1 - u) * 3.4 + 0.5];
    for (let j = 0, top = Math.round(y - half); j < Math.max(1, Math.round(2 * half)); j++) rows.push([top + j, x, 1]);
  }
  return rows;
})();
/** The line round it, broken: one pixel each, outside it. */
const EDGE: readonly (readonly [number, number])[] = (() => {
  const on = new Set(SHAPE.flatMap(([y, x, w]) => Array.from({ length: w }, (_, i) => `${x + i},${y}`)));
  const out = new Set<string>();
  for (const at of on) {
    const [x, y] = at.split(",").map(Number);
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!on.has(`${x + dx},${y + dy}`) && (((x + dx + (y + dy) * 2) % 5) + 5) % 5 < 3) out.add(`${x + dx},${y + dy}`);
  }
  return [...out].map((at) => at.split(",").map(Number) as [number, number]);
})();

/** The steps of it, from when it is heard: how long it is on its way in, all of it at once, for he is off before it has been read; till when it is let stand; and how long it is in going. */
export const BLOWS = { comes: 9, stands: 104, goes: 34 } as const;
export const OVER = BLOWS.stands + BLOWS.goes + CELLS.length * 3;

const LIGHT = "255, 244, 226";
const SHADE = "38, 22, 48";
const HAIR = "255, 226, 190";
const tint = (c: string, a: number) => `rgba(${c}, ${a.toFixed(2)})`;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);

/** The word `age` steps after it is heard, for a picture that ends at `right`, its foot at `foot`, in the picture's own place; `much`, how much of it is left of it. */
export function drawAnswer(age: number, right: number, foot: number, much = 1) {
  if (age < 0 || age >= OVER) return;
  const t = view.reduced ? 0 : age;
  // In from the edge, on the wind; and it lifts and sinks with it.
  const comes = view.reduced ? 1 : ease(age / BLOWS.comes);
  const left = right - OUT - WIDE + Math.round((1 - comes) * 30);
  const top = foot - HIGH + Math.round(Math.sin(t * 0.07) * 1.4);
  const a = Math.min(1, comes * 1.1) * much;
  // The wind it comes on: three long hairs, over it and under, that go by.
  const wind = Math.min(1, age / 10) * Math.min(1, (OVER - age) / 30) * much;
  for (const [dy, long, from] of [[-22, 50, 4], [9, 38, 22], [14, 62, -6]] as const) {
    const run = view.reduced ? 0 : ((t * 1.7 + from * 5) % 60) - 30;
    for (let i = 0; i < long; i += 3) {
      const x = left + WIDE / 2 - long / 2 + from + i - run;
      const y = foot + dy + Math.round(Math.sin((x - view.camX) * 0.07 + t * 0.05) * 2.2);
      const k = wind * 0.5 * Math.sin((i / long) * Math.PI);
      if (k > 0.04) R(Math.round(x), y, 3, 1, tint(HAIR, k));
    }
  }
  // Then it is taken, from the left, pixel by pixel and not all at once: how much of what stands `x` in is gone.
  const going = age > BLOWS.stands;
  const gone = (x: number) => (going ? Math.max(0, Math.min(1, (age - BLOWS.stands - (Math.max(0, Math.min(WIDE, x)) / WIDE) * 18) / BLOWS.goes)) : 0);
  const dot = (x: number, y: number, c: string, k: number, own: number) => {
    const off = Math.max(0, gone(x) * 1.6 - own * 0.06);
    if (off < 1) R(left + x - (view.reduced ? 0 : Math.round(off * off * 26)), top + y - Math.round(off * (own - 4) * 0.8), 1, 1, tint(c, k * (1 - off)));
  };
  // The air in it is a shade darker than the evening's, so that it is read on a red sky and on a pale one.
  for (const [y, x, w] of SHAPE) {
    if (!going) R(left + x, top + y, w, 1, tint(SHADE, a * 0.34));
    else for (let i = 0; i < w; i += 4) R(left + x + i, top + y, Math.min(4, w - i), 1, tint(SHADE, a * 0.34 * Math.max(0, 1 - 1.6 * gone(x + i))));
  }
  for (const [x, y] of EDGE) going ? dot(x, y, LIGHT, a, (x * 7 + y * 13 + 130) % 10) : R(left + x, top + y, 1, 1, tint(LIGHT, a));
  CELLS.forEach(({ x, runs }, n) => {
    if (going) {
      for (const [i, y, w] of runs) for (let q = 0; q < w; q++) dot(x + i + q, y, LIGHT, a, ((i + q) * 7 + y * 13 + n * 5) % 10);
      return;
    }
    for (const [i, y, w] of runs) R(left + x + i - 1, top + y, w + 2, 1, tint(SHADE, a * 0.5)), R(left + x + i, top + y - 1, w, 3, tint(SHADE, a * 0.5));
    for (const [i, y, w] of runs) R(left + x + i, top + y, w, 1, tint(LIGHT, a));
  });
}

/** Leaves going by, against whoever runs out there: a few in the picture at a time, `much` of them; the deck's own gust has its own besides (`gustLeaves`). */
export function drawLeaves(t: number, much: number, floor: number, inks: readonly string[]) {
  if (view.reduced) return;
  const n = Math.round(much * 11);
  const W = view.w + 40;
  for (let i = 0; i < n; i++) {
    const v = 2.3 + ((i * 37) % 10) * 0.12;
    const x = view.camX + W - 20 - ((((t * v + i * 71 + view.camX * 0.9) % W) + W) % W);
    const y = floor - 12 - ((i * 47) % 120) + Math.round(Math.sin(t * 0.09 + i * 1.7) * 5);
    const c = inks[i % inks.length];
    const flat = Math.floor(t / 7 + i) % 3;
    R(Math.round(x), y, flat ? 3 : 2, flat === 1 ? 1 : 2, c);
    if (i % 3 === 0) R(Math.round(x) + 5, y + 1, 9, 1, `rgba(${HAIR}, 0.35)`);
  }
}

/** When the wind is gone: the leaves that come before it come, fall straight down, and lie. `age` since they should have come. */
export function drawFallen(age: number, x0: number, x1: number, floor: number, inks: readonly string[]) {
  for (let i = 0; i < 13; i++) {
    const born = (i * 23) % 97 + (i % 4) * 31;
    const k = view.reduced ? 1e4 : age - born;
    if (k < 0) continue;
    const x = Math.round(x0 + ((i * 0.618034) % 1) * (x1 - x0));
    const v = 0.62 + ((i * 7) % 5) * 0.05;
    const from = view.camY - 6;
    const lies = floor - 1 - (i % 3 ? 0 : 1);
    const y = Math.min(lies, Math.round(from + k * v));
    const down = y >= lies;
    // It turns over as it falls, and does not go a pixel to the side.
    const w = down ? 3 : [3, 2, 1, 2][Math.floor(k / 9) % 4];
    R(x - (w >> 1), y, w, down ? 1 : 2 - (w > 2 ? 1 : 0), inks[i % inks.length]);
  }
}
