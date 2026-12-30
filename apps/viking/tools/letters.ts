// The game's own letters (order 91, ADR 0073) shown whole: every glyph of `src/render/letters.ts` at one and four device pixels a
// glyph pixel, with its box's guides (a capital's top, the x-height, the baseline), the letters easily taken for one another side by
// side, and a pangram in each language on the plates the game draws them on.
//
//   bun tools/letters.ts [outDir]            the specimen, <outDir>/letters-specimen.png (default ~/.cache/claude-scratch-larshansen)
//   bun tools/letters.ts --rows              every glyph as rows of '#' and '.', in the form --pack reads
//   bun tools/letters.ts --pack <file>       such rows packed into the string `DATA` in render/letters.ts (printed, to paste)
//
// A glyph in rows: a line "<character> <top>" (the row of the box its first row stands in: 2 for a capital, 4 for an x-height
// letter, 0 where an accent rises over a capital), then its rows, each as wide as the glyph. Lines starting "// " are notes.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";
import { writePng } from "../../../tools/png";
import { CAP_TOP, CHARS, ROWS, X_TOP, BASELINE, glyphCols, inkOf, width } from "../src/render/letters";

const B64 = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
const args = process.argv.slice(2);

/** Every glyph as rows: its top row and its rows of '#' and '.'. */
function rowsOf(ch: string): { top: number; rows: string[] } {
  const cols = glyphCols(ch)!;
  let mask = 0;
  for (const c of cols) mask |= c;
  let top = 0;
  while (top < ROWS && !(mask & (1 << top))) top++;
  let end = ROWS;
  while (end > top && !(mask & (1 << (end - 1)))) end--;
  const rows: string[] = [];
  for (let r = top; r < Math.max(end, top + 1); r++) rows.push(cols.map((c) => (c & (1 << r) ? "#" : ".")).join(""));
  return { top, rows };
}

if (args[0] === "--rows") {
  console.log("// Each glyph: a line \"<char> <top>\", then its rows ('#' ink, '.' none). Rows of the box: 0-1 accents over a capital, 2-8 a");
  console.log("// capital, 4-8 the x-height, 9-10 the descender. A row's length is the glyph's width.");
  for (const ch of CHARS) {
    const g = rowsOf(ch);
    console.log(`${ch} ${g.top}\n${g.rows.join("\n")}`);
  }
  process.exit(0);
}

if (args[0] === "--pack") {
  let out = "";
  let cur: { ch: string; top: number; rows: string[] } | null = null;
  const flush = () => {
    if (!cur) return;
    const w = cur.rows[0].length;
    if (cur.rows.some((r) => r.length !== w)) throw new Error(`${cur.ch}: rows of different widths`);
    if (cur.top + cur.rows.length > ROWS) throw new Error(`${cur.ch}: taller than the box`);
    out += cur.ch + B64[w];
    for (let c = 0; c < w; c++) {
      let v = 0;
      cur.rows.forEach((r, y) => void (r[c] === "#" && (v |= 1 << (cur!.top + y))));
      out += B64[v >> 6] + B64[v & 63];
    }
  };
  for (const line of readFileSync(args[1], "utf8").split("\n")) {
    if (!line || line.startsWith("// ")) continue;
    const head = /^(.) (\d+)$/.exec(line);
    if (head && !/^[#.]+$/.test(line)) {
      flush();
      cur = { ch: head[1], top: Number(head[2]), rows: [] };
    } else if (/^[#.]+$/.test(line) && cur) cur.rows.push(line);
    else throw new Error(`not a glyph's line: ${line}`);
  }
  flush();
  console.log(JSON.stringify(out));
  process.exit(0);
}

// The specimen.
const outDir = args[0] ?? join(homedir(), ".cache/claude-scratch-larshansen");
mkdirSync(outDir, { recursive: true });
const W = 1200;
const H = 1500;
const rgba = new Uint8Array(W * H * 4);
const fill = (x: number, y: number, w: number, h: number, c: readonly number[]) => {
  for (let j = Math.max(0, y); j < Math.min(H, y + h); j++)
    for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) {
      const k = (j * W + i) * 4;
      rgba.set([c[0], c[1], c[2], 255], k);
    }
};
const hex = (s: string) => [1, 3, 5].map((i) => parseInt(s.slice(i, i + 2), 16));
const PAPER = hex("#f4efe4");
const INK = hex("#1f1a17");
const CREAM = hex("#fffcf6");
const BOARD = hex("#1d2030");
const EDGE = hex("#0c0d14");
const GUIDE = hex("#c9d6ea");
fill(0, 0, W, H, PAPER);
const text = (t: string, x: number, y: number, s: number, c: readonly number[]) => inkOf(t, (px, py) => fill(x + px * s, y + py * s, s, s, c));

let y = 12;
// Every glyph at four times, in rows, each in its box with the guides.
const S = 4;
const per = 20;
for (let i = 0; i < CHARS.length; i += per) {
  const row = CHARS.slice(i, i + per);
  for (const r of [CAP_TOP, X_TOP, BASELINE]) fill(8, y + r * S, W - 16, 1, GUIDE);
  let x = 16;
  for (const ch of row) {
    text(ch, x, y, S, INK);
    x += (width(ch) + 3) * S + 8;
  }
  y += ROWS * S + 14;
}
// At one device pixel a glyph pixel, as a phone at a ratio of 1 would never show it, and at two.
y += 6;
text(CHARS.join(" "), 16, y, 1, INK);
y += ROWS + 6;
text(CHARS.join(" "), 16, y, 2, INK);
y += 2 * ROWS + 14;
// Letters easily taken for one another, side by side at four.
text("Il1  O0o  oøØ  aåÅ  AÅÆ  rn m  cl d  5S 2Z 8B  ,.;:", 16, y, S, INK);
y += ROWS * S + 16;
// The pangrams, on the game's two plates: a speech bubble's cream with the ink, a name's night blue with the cream.
const lines = [
  "The quick brown fox jumps over the lazy dog.",
  "Vår sære Zulu fra badeøya spilte jo whist og quickstep i min taxi.",
  "Østensjøvannet · Bjørvika · Rådhuset · Kværnertoppen",
  // The raven's Old Norse (order 147).
  "Vindr. Váfuðr. Bróðir minn. Hviðuðr! Æpir! Ð",
  "1:23.4  0:07.9  12:00.0  ×3  ↑ Gå inn  ↓ Skjold  «Hei!» (50%)"
];
for (const s of [1, 2, 4]) {
  for (const [n, t] of lines.entries()) {
    if (s === 4 && n > 3) continue;
    const night = n % 2 === 1;
    const w = (width(t) + 8) * s;
    if (w > W - 24) continue;
    const h = 14 * s;
    fill(16 + s, y, w - 2 * s, h, night ? EDGE : INK);
    fill(16, y + s, w, h - 2 * s, night ? EDGE : INK);
    fill(16 + s, y + s, w - 2 * s, h - 2 * s, night ? BOARD : CREAM);
    text(t, 16 + 4 * s, y + s, s, night ? CREAM : INK);
    y += h + 6;
  }
  y += 8;
}
const file = join(outDir, "letters-specimen.png");
writeFileSync(file, writePng({ w: W, h: y + 8, rgba: rgba.slice(0, W * (y + 8) * 4) }));
console.log(`${CHARS.length} glyphs; the specimen: ${file}`);
