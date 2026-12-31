import { R, view } from "@larshansen/pixelkit/paint";

// The right word (order 153, ADR 0143): «Váfuðr.», out of the wind, at the edge of the picture it comes from. Nobody is seen to say it, so it has no balloon
// and no plate; it is thin and light, each letter let go on its own, and the wind has it before it is quite over. Nothing of it is Loki's: not his
// colours, not his letters, not a thing it comes out of. The page has the same word in the same air (`answer` in `page/ekeberg.ts`), larger.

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

/** The steps of it, from when it is heard: how far apart the letters come, how long each is on its way in, till when the word is let stand, and how long it is in going. */
export const BLOWS = { apart: 5, comes: 16, stands: 104, goes: 34 } as const;
export const OVER = BLOWS.stands + BLOWS.goes + CELLS.length * 3;

const LIGHT = "255, 244, 226";
const SHADE = "38, 22, 48";
const HAIR = "255, 226, 190";
const shade = (a: number) => `rgba(${SHADE}, ${a.toFixed(2)})`;
const ink: [number, number, number, number][] = [];
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : 1 - (1 - t) ** 3);

/** The word `age` steps after it is heard, its last letter's right side at `right` and its foot at `foot`, in the picture's own place; `much`, how much of it is left of it. */
export function drawAnswer(age: number, right: number, foot: number, much = 1) {
  if (age < 0 || age >= OVER) return;
  const t = view.reduced ? 0 : age;
  const left = right - WIDE;
  // The wind it comes on: three long hairs, over it and under, that go by.
  const wind = Math.min(1, age / 10) * Math.min(1, (OVER - age) / 30) * much;
  for (const [dy, long, from] of [[-18, 50, 4], [4, 38, 22], [9, 62, -6]] as const) {
    const run = view.reduced ? 0 : ((t * 1.7 + from * 5) % 60) - 30;
    for (let i = 0; i < long; i += 3) {
      const x = left + WIDE / 2 - long / 2 + from + i - run;
      const y = foot + dy + Math.round(Math.sin((x - view.camX) * 0.07 + t * 0.05) * 2.2);
      const a = wind * 0.5 * Math.sin((i / long) * Math.PI);
      if (a > 0.04) R(Math.round(x), y, 3, 1, `rgba(${HAIR}, ${a.toFixed(2)})`);
    }
  }
  CELLS.forEach(({ x, runs }, n) => {
    const k = age - n * BLOWS.apart;
    if (k < 0) return;
    // In from the edge, on the wind; it lifts and sinks with it; and then it is taken, the first letter first.
    const comes = view.reduced ? 1 : ease(k / BLOWS.comes);
    const g = age - BLOWS.stands - n * 3;
    const goes = g <= 0 ? 0 : g / BLOWS.goes;
    if (goes >= 1) return;
    const lx = left + x + Math.round((1 - comes) * 30);
    const ly = foot - HIGH - Math.round(n * 0.7) + Math.round(Math.sin(t * 0.07 + n * 0.8) * 1.4) - Math.round((1 - comes) * 5);
    const a = Math.min(1, comes * 1.1) * much;
    ink.length = 0;
    for (const [i, y, w] of runs)
      for (let q = 0; q < (goes ? w : 1); q++) {
        // Pixel by pixel, not all of a letter at once.
        const own = goes ? ((i + q) * 7 + y * 13 + n * 5) % 10 : 0;
        const off = goes ? Math.max(0, goes * 1.6 - own * 0.06) : 0;
        if (off >= 1) continue;
        const dx = view.reduced ? 0 : Math.round(off * off * 26);
        const [px, py, pw] = [lx + i + q - dx, ly + y - Math.round(off * (own - 4) * 0.8), goes ? 1 : w];
        const left = a * (1 - off);
        ink.push([px, py, pw, left]);
      }
    // A shade round it, as thin as it can be, so that it is read on a red sky and on a pale one.
    if (!goes) for (const [px, py, pw, l] of ink) R(px - 1, py, pw + 2, 1, shade(l * 0.5)), R(px, py - 1, pw, 3, shade(l * 0.5));
    for (const [px, py, pw, l] of ink) R(px, py, pw, 1, `rgba(${LIGHT}, ${l.toFixed(2)})`);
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
