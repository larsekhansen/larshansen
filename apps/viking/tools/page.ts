// The pages of the story as pictures on one sheet (order 147, ADR 0133), drawn by the files the page itself draws with (`src/page/`), with no browser:
// what stands here is to the pixel what stands on a phone of that size.
//
//   bun tools/page.ts <outDir> [--size=360x780] [--lang=nb|en] [--wordless] [--only=hand,scream] [--each=2]
//
// Writes `page.png` (the page on Ekeberg, a turn beside a turn), `again.png` (the lane, and each line of the talk), and once `ravens.png` (the two ravens,
// each with every face, and both as bare shapes) and `faces.png` (the viking's). `--each=K` also writes every picture as a file of its own, K times as
// large, numbered as they come: what a reader who knows nothing is shown, one at a time. `--wordless` leaves every word out, which shows whether the
// drawing says it alone. Prints how long each picture took.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { writePng } from "../../../tools/png";
import { talk } from "../src/page/again";
import { BLACK, LAMP, NIGHT, plumage } from "../src/page/colours";
import { Pen, Plate, hex } from "../src/page/ink";
import { EKEBERG } from "../src/page/page";
import { BROTHERS, OURS, bird, front, head, type Face, type Who } from "../src/page/ravens";
import { TALK, type Lang } from "../src/page/said";
import { MIENS, hisHead, hisShoulders } from "../src/page/viking";

const args = process.argv.slice(2);
const opt = (k: string) => args.find((a) => a.startsWith(`--${k}=`))?.slice(k.length + 3);
const out = args.find((a) => !a.startsWith("--"));
const [W, H] = (opt("size") ?? "360x780").split("x").map(Number);
const lang = (opt("lang") ?? "nb") as Lang;
if (!out || !W || !H || (lang !== "nb" && lang !== "en")) {
  console.error("bun tools/page.ts <outDir> [--size=360x780] [--lang=nb|en] [--wordless] [--only=…] [--each=K]");
  process.exit(2);
}
mkdirSync(out, { recursive: true });

function save(p: Plate, name: string, k = 1) {
  const rgba = new Uint8Array(p.w * k * p.h * k * 4);
  const v = new Uint32Array(rgba.buffer);
  for (let y = 0; y < p.h * k; y++) for (let x = 0; x < p.w * k; x++) v[y * p.w * k + x] = p.px[Math.floor(y / k) * p.w + Math.floor(x / k)] || 0xff000000;
  writeFileSync(join(out!, name), writePng({ w: p.w * k, h: p.h * k, rgba }));
  console.log(join(out!, name));
}
/** Plates side by side, `cols` to a row, a grey line between them. */
function sheet(ps: readonly Plate[], cols: number): Plate {
  const [w, h] = [ps[0].w, ps[0].h];
  const s = new Plate(cols * (w + 10) - 10, Math.ceil(ps.length / cols) * (h + 10) - 10, hex("#6a6a6a"));
  ps.forEach((p, i) => {
    const [x0, y0] = [(i % cols) * (w + 10), Math.floor(i / cols) * (h + 10)];
    for (let y = 0; y < h; y++) s.px.set(p.px.subarray(y * w, (y + 1) * w), (y0 + y) * s.w + x0);
  });
  return s;
}

const only = opt("only")?.split(",");
const pictures: { id: string; paint(p: Plate): void; under?: (p: Plate) => void }[] = [
  ...EKEBERG.map((t, n) => ({ id: t.id, paint: (p: Plate) => t.paint(p, lang), under: t.over ? (p: Plate) => EKEBERG[n - 1].paint(p, lang) : undefined })),
  ...[-1, ...TALK.keys()].map((n) => ({ id: n < 0 ? "lane" : `line${n + 1}`, paint: (p: Plate) => talk(p, n, lang) }))
];
const done = pictures
  .filter((q) => !only || only.includes(q.id))
  .map((q) => {
    const p = new Plate(W, H);
    p.wordless = args.includes("--wordless");
    q.under?.(p);
    const t = performance.now();
    q.paint(p);
    console.log(`${q.id.padEnd(10)} ${(performance.now() - t).toFixed(0)} ms`);
    return { id: q.id, p };
  });
const page = done.filter((d) => EKEBERG.some((t) => t.id === d.id));
const again = done.filter((d) => !page.includes(d));
const cols = W > H ? 3 : 6;
if (page.length) save(sheet(page.map((d) => d.p), Math.min(cols, page.length)), "page.png");
if (again.length) save(sheet(again.map((d) => d.p), Math.min(cols, again.length)), "again.png");
if (opt("each")) done.forEach((d, i) => save(d.p, `${String(i + 1).padStart(2, "0")}.png`, Number(opt("each"))));

if (!only) {
  // The two of them: every face there is, on the night's blue, and last both as nothing but a shape.
  const [w, h] = [170, 210];
  const cell = (draw: (p: Plate) => void) => {
    const p = new Plate(w, h, hex("#1c2440"));
    draw(p);
    return p;
  };
  const lit = plumage(LAMP, [-0.5, -1]);
  const faces = (who: Who, all: Readonly<Record<string, Face>>) => Object.values(all).map((f) => cell((p) => head(new Pen(p, 62, 90, 1.3), who, f, lit)));
  const dark = plumage(BLACK, [0, -1], BLACK, 1);
  const shape = (who: Who, f: Face) =>
    cell((p) => {
      p.px.fill(hex("#b68870"));
      const s = bird(new Pen(p, 100, 60, 0.75), who, { face: f }, dark);
      p.fill(s, BLACK);
    });
  save(
    sheet([...faces("ours", OURS), cell((p) => front(new Pen(p, w / 2, 90, 1.5), "ours", OURS.empty, OURS.empty, lit, { bill: true, shoulders: 80 })), ...faces("brother", BROTHERS), shape("ours", OURS.rest), shape("brother", BROTHERS.glad)], 7),
    "ravens.png"
  );
  save(
    sheet(
      Object.values(MIENS).map((m) =>
        cell((p) => {
          const pen = new Pen(p, w * 0.52, 136, 1.05, 0, true);
          const l = { over: NIGHT, much: 0.16, rim: LAMP, light: [-1, -0.5] as const };
          hisShoulders(pen, l, 140);
          hisHead(pen, m, l);
        })
      ),
      5
    ),
    "faces.png"
  );
}
