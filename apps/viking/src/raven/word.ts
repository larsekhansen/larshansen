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
  ".": [".", ".", ".", ".", "#"]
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
        out.push([x + i, y + 1, n]);
        i += n;
      }
    });
    x += rows[0].length + 1;
  }
  return out;
};
export const CALLED: Runs = runs(NAME);
/** On Ekeberg he has called it from eight stations (order 153): with a full stop. */
export const TIRED: Runs = runs("Vindr.");
export const WORD = { w: Math.max(...CALLED.map(([x, , n]) => x + n)) + 1, h: 7, ink: "#fff8e8", dark: INK } as const;
