import { put, type Pix } from "./wig";

// Letters for what is printed small on something in the street (order 151): four pixels to a lower-case letter, six to a tall one, the street's own grain.
// Only the ones a poster has needed.

const GLYPHS: Record<string, readonly string[]> = {
  a: ["", "", ".##", "#.#", "#.#", ".##"], b: ["#..", "#..", "##.", "#.#", "#.#", "##."], d: ["..#", "..#", ".##", "#.#", "#.#", ".##"],
  e: ["", "", ".#.", "###", "#..", ".##"], f: [".#", "#.", "##", "#.", "#.", "#."], g: ["", "", ".##", "#.#", "#.#", ".##", "..#", "##."],
  h: ["#..", "#..", "##.", "#.#", "#.#", "#.#"], i: ["#", "", "#", "#", "#", "#"], k: ["#..", "#..", "#.#", "##.", "#.#", "#.#"], l: ["#", "#", "#", "#", "#", "#"],
  m: ["", "", "####.", "#.#.#", "#.#.#", "#.#.#"], n: ["", "", "##.", "#.#", "#.#", "#.#"], o: ["", "", ".#.", "#.#", "#.#", ".#."],
  p: ["", "", "##.", "#.#", "#.#", "##.", "#..", "#.."], r: ["", "", "#.#", "##.", "#..", "#.."], s: ["", "", ".##", "##.", "..#", "##."],
  t: ["", "#.", "##", "#.", "#.", ".#"], v: ["", "", "#.#", "#.#", "#.#", ".#."], w: ["", "", "#...#", "#.#.#", "#.#.#", ".#.#."],
  y: ["", "", "#.#", "#.#", "#.#", ".##", "..#", "##."], z: ["", "", "###", "..#", ".#.", "###"],
  B: ["##.", "#.#", "##.", "#.#", "#.#", "##."], P: ["##.", "#.#", "#.#", "##.", "#..", "#.."], ".": ["", "", "", "", "", "#"], " ": [".."]
};
const wide = (ch: string) => Math.max(...GLYPHS[ch].map((r) => r.length));
export const smallWidth = (text: string) => [...text].reduce((n, ch) => n + wide(ch) + 1, -1);
/** A line of it onto `p`, its top left at (x, y). */
export function small(p: Pix, text: string, x: number, y: number, c: string) {
  for (const ch of text) {
    GLYPHS[ch].forEach((r, j) => [...r].forEach((q, i) => q === "#" && put(p, x + i, y + j, c)));
    x += wide(ch) + 1;
  }
}

const broken = (s: string, w: number) => {
  const lines = [""];
  for (const word of s.split(" ")) {
    const on = lines[lines.length - 1];
    if (on && smallWidth(`${on} ${word}`) > w) lines.push(word);
    else lines[lines.length - 1] = on ? `${on} ${word}` : word;
  }
  return lines;
};
/** `s` in as few lines as fit in `w`, and those as even as they come. */
export function inLines(s: string, w: number) {
  let lines = broken(s, w);
  for (let v = w - 1; v > 0; v--) {
    const next = broken(s, v);
    if (next.length > lines.length || next.some((l) => smallWidth(l) > w)) break;
    lines = next;
  }
  return lines;
}
