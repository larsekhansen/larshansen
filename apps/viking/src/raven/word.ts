import { INK } from "@larshansen/pixelkit/palette";

// What he calls from the first flag of every level (order 150), in letters of his own size: five pixels high, in the street's own grain, by his bill. It
// is a name. Nothing in the game says whose.

export const NAME = "Vindr!";
const CELLS: Record<string, readonly string[]> = {
  V: ["#...#", "#...#", ".#.#.", ".#.#.", "..#.."],
  i: ["#", ".", "#", "#", "#"],
  n: ["...", "##.", "#.#", "#.#", "#.#"],
  d: ["..#", ".##", "#.#", "#.#", ".##"],
  r: ["..", "##", "#.", "#.", "#."],
  "!": ["#", "#", "#", ".", "#"],
  ".": [".", ".", ".", ".", "#"],
  E: ["###", "#..", "##.", "#..", "###"],
  O: [".##.", "#..#", "#..#", "#..#", ".##."],
  a: ["...", ".##", "#.#", "#.#", ".##"],
  b: ["#..", "##.", "#.#", "#.#", "##."],
  e: ["...", ".#.", "###", "#..", ".##"],
  h: ["#..", "##.", "#.#", "#.#", "#.#"],
  j: [".#", "..", ".#", ".#", "#."],
  k: ["#..", "#.#", "##.", "##.", "#.#"],
  l: ["#", "#", "#", "#", "#"],
  m: [".....", "####.", "#.#.#", "#.#.#", "#.#.#"],
  s: ["...", ".##", "#..", "..#", "##."],
  t: [".#.", "###", ".#.", ".#.", ".##"],
  v: ["...", "#.#", "#.#", "#.#", ".#."],
  w: [".....", "#...#", "#.#.#", "#.#.#", ".#.#."],
  y: ["...", "#.#", "#.#", ".##", "##."],
  // (Its ring stands over the line.)
  å: [".#.", "...", ".##", "#.#", "#.#", ".##"],
  " ": ["..", "..", "..", "..", ".."]
};
type Runs = readonly (readonly [number, number, number])[];
/** Runs of light pixels: x, y, how long. */
const runs = (name: string): Runs => {
  const out: [number, number, number][] = [];
  let x = 1;
  for (const ch of name) {
    const rows = CELLS[ch];
    rows.forEach((row, y) => {
      for (let i = 0; i < row.length; i++) if (row[i] === "#") {
        let n = 1;
        while (row[i + n] === "#") n++;
        out.push([x + i, y + 6 - rows.length, n]);
        i += n;
      }
    });
    x += rows[0].length + 1;
  }
  return out;
};
export const CALLED: Runs = runs(NAME);
/** Gamlebyen (order 156): he is in the middle of it as the viking comes out of the T-bane, as if the talk had never stopped. One line, in two rows. */
export const OR_MAYBE = { nb: ["Eller kanskje", "han ikke så hånda."], en: ["Or maybe he", "never saw the hand."] } as const;
/** Steps it stands by his bill: for whoever runs, who has him beside him so long; for whoever stands there with him; and when it has been heard. */
export const MUTTER = { stays: 220, most: 420, heard: 96, row: 8 } as const;
export const muttered = (lang: "nb" | "en") => {
  const rows = OR_MAYBE[lang].map(runs);
  const long = (r: Runs) => Math.max(...r.map(([x, , n]) => x + n)) + 1;
  const w = Math.max(...rows.map(long));
  return { w, h: rows.length * MUTTER.row, runs: rows.flatMap((r, k) => r.map(([x, y, n]) => [x + Math.floor((w - long(r)) / 2), y + k * MUTTER.row, n] as const)) };
};
/** On Ekeberg he has called it from eight stations (order 153): with a full stop. */
export const TIRED: Runs = runs("Vindr.");
export const WORD = { w: Math.max(...CALLED.map(([x, , n]) => x + n)) + 1, h: 7, ink: "#fff8e8", dark: INK } as const;
