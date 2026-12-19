// Order 104 (#303 item 2, V2.4, ADR 0086): do stone walls repeat? Every tile of every level and the encore drawn from the textured set
// (`alive/ground.ts`, `DRAWN.pieces`: the piece each tile was copied from), the whole map by day. Two tiles side by side in a row are the
// same face where they were copied from the same piece (pixel for pixel the same). For each level: how many such pairs there are on
// its walls (blocks: quay, fortress, marble, brick, setts, slabs and the levels' own), and the most of them in any one view of 30
// columns and 15 rows (a phone on its side shows about 32 by 15 tiles). The order's bar: no view of 30 columns shows two identical faces side by side.
//
//   bun tools/glance/repeat.ts [--md] [--all]   (--all: every material, not only blocks)

import { TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { newPlay } from "../../src/game/play";
import { BUILT, loadLevel } from "../../src/levels/index";
import { drawTiles } from "../../src/render/tiles";
import { skyOf } from "../../src/render/fields";
import { DRAWN } from "../../src/alive/ground";
import "../../src/render/feel";
import "../../src/alive/props";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=") as [string, string]));
const md = "md" in args;
const VIEW = 30;
const ROWS = 15;
const sink = { fillRect() {}, drawImage() {}, save() {}, restore() {} };
const ctx = new Proxy(sink, { get: (o, k) => (k in o ? o[k as keyof typeof o] : () => undefined), set: () => true }) as unknown as CanvasRenderingContext2D;

const rows: string[] = [];
if (md) rows.push("| Level | Wall tiles | Identical pairs side by side | Most in one view of 30 columns by 15 rows | Where (column) | Materials |", "|---|---|---|---|---|---|");
let worst = 0;
let pairsAll = 0;
for (const id of [...BUILT.map((s) => s.id), "encore"]) {
  const def = await loadLevel(id);
  const map = newPlay(def, {}).map;
  const was = { ...view };
  DRAWN.pieces = new Map();
  target(ctx);
  Object.assign(view, { w: map.width, h: map.height, k: 1, camX: 0, camXf: 0, camY: 0, camYf: 0, reduced: true });
  drawTiles(map, def.art, skyOf(def, "day"), false);
  Object.assign(view, was);
  const got = DRAWN.pieces;
  DRAWN.pieces = undefined;
  const wall = (k: number) => {
    const e = got.get(k);
    return e && (args.all !== undefined || e.g.kind === "blocks") ? e : null;
  };
  const pairAt = new Int32Array(map.cols * map.rows);
  let walls = 0;
  let pairs = 0;
  const names = new Set<string>();
  for (const [k] of got) {
    const e = wall(k);
    if (!e) continue;
    walls++;
    const n = wall(k + 1);
    if (n && n.p === e.p) {
      pairs++;
      pairAt[Math.floor(k / 4096) * map.cols + (k % 4096)]++;
      names.add(e.g.name.split(" ")[0]);
    }
  }
  let most = 0;
  let at = 0;
  for (let r = 0; r + ROWS <= map.rows || r === 0; r++)
    for (let c = 0; c + VIEW <= map.cols || c === 0; c++) {
      let s = 0;
      for (let rr = r; rr < Math.min(map.rows, r + ROWS); rr++) for (let d = 0; d < VIEW - 1 && c + d < map.cols; d++) s += pairAt[rr * map.cols + c + d];
      if (s > most) (most = s), (at = c);
    }
  worst = Math.max(worst, most);
  pairsAll += pairs;
  const where = most ? `${at} to ${at + VIEW - 1}` : "";
  rows.push(md ? `| ${id} | ${walls} | ${pairs} | ${most} | ${where} | ${[...names].join(", ")} |` : `${id.padEnd(16)} ${String(walls).padStart(5)} wall tiles, ${String(pairs).padStart(4)} identical pairs, most in a view ${most} ${where ? `(columns ${where})` : ""} ${[...names].join(", ")}`);
}
rows.push(md ? `| all | | ${pairsAll} | ${worst} | | |` : `all: ${pairsAll} identical pairs; the most in one view of ${VIEW} columns ${worst}`);
console.log(rows.join("\n"));
void TILE;
