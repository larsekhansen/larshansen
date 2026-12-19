// Order 104 (V2.2, V2.4, ADR 0086): how plain the ground under the lane is. For every level and the encore, the middle of its route framed
// as the page frames it on a phone on its side (844 x 390 at a pixel ratio of 3, `render/uprightframe.ts`), the street's canvas drawn as
// the page draws it (the water, the tiles, what the level draws under them), and cut into 8 x 8 cells of art pixels from the view's top
// left. A cell is "under the lane" where every pixel of it is drawn (nothing see-through) in solid ground (a solid tile, or the map's foot
// going on down) at or below the first top in its column (a solid or one-way tile with nothing solid over it), not under water (the bed
// seen through the lake is the water's) and not a deck over water or a gap (a jetty's planks over the water), or under a level's own ground where that is higher (Korketrekkeren's run, drawn with its
// backdrop, which is drawn first). A cell is plain where one colour covers 62 of its 64 pixels or more (one colour, or one colour
// and at most two other pixels). The tint of a level's hour is left out: it is one colour over all and does not change what is plain.
//
// With `--places=<tsv>` (name, then the page's address with `level=` and `steps=`, as the review's pictures are taken) the place is
// where the route stands after that many steps, as the page's `?auto&steps=` plays it, so the measure is of the picture's own frame.
//
//   bun tools/glance/plain.ts [--md] [--level=id] [--size=844x390] [--png=dir [--raw]] [--places=tsv]

import { TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { BUILT, ORDER, loadLevel } from "../../src/levels/index";
import * as ROUTES from "../../src/levels/routes";
import { autopilot, type Move } from "../../src/game/bot";
import { newPlay, stepPlay } from "../../src/game/play";
import { SHIELD_RULES } from "../../src/game/shield";
import { readFileSync } from "node:fs";
import { DRAWN } from "../../src/alive/ground";
import { drawTiles, drawWater } from "../../src/render/tiles";
import { DPR, framed, places, raster, viewOf } from "../../src/render/uprightframe";
import { skyOf } from "../../src/render/fields";
import "../../src/render/feel";
import "../../src/alive/props";

const args = Object.fromEntries(process.argv.slice(2).map((a) => a.replace(/^--/, "").split("=") as [string, string]));
const md = "md" in args;
const [SW, SH] = (args.size ?? "844x390").split("x").map(Number);
const CELL = 8;
const PLAIN = CELL * CELL - 2;
/** Plain at a glance (order 104's second measure): one colour on 56 of the 64 pixels or more, a speckle over a flat fill. */
const SPECKLED = CELL * CELL - 8;

const rows: string[] = [];
if (md) rows.push("| Level | Cells under the lane | Plain (62 of 64) | Share | Plain at a glance (56 of 64) | Share | Drawn as |", "|---|---|---|---|---|---|---|");
let all = 0;
let allPlain = 0;
let allSpeckled = 0;
const ids = args.level ? [args.level] : [...BUILT.map((s) => s.id), "encore"];
for (const id of ids) {
  const def = await loadLevel(id);
  const stepsOf = args.places ? readFileSync(args.places, "utf8").split("\n").find((l) => l.includes(`level=${id}&`))?.match(/steps=(\d+)/)?.[1] : undefined;
  let { play, at } = await places(id, def);
  let mid = at.find((p) => p.name === "the middle")!;
  if (stepsOf) {
    const i0 = ORDER.indexOf(id);
    play = newPlay(def, { pole: id === "encore" || i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: id === "encore" || def.rune > 10 });
    const pilot = autopilot((ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
    for (let n = 0; n < Number(stepsOf); n++) {
      const k = pilot(play);
      if (!k) break;
      stepPlay(play, k);
    }
    mid = { name: "the picture's", x: play.body.x, y: play.body.y, t: play.t };
  }
  const map = play.map;
  const { v, cam } = framed(play, mid, SW, SH);
  const was = { ...view };
  Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: true });
  const w = view.w;
  const h = view.h;
  const l = raster(w, h);
  target(l.ctx);
  const sky = skyOf(def, "day");
  const vv = viewOf(sky, mid.t, { x: mid.x, y: mid.y });
  // The street's backdrop first, for a level whose run is its own ground drawn there (Korketrekkeren's snow).
  def.art.back(vv);
  DRAWN.pieces = new Map();
  drawWater(map, mid.t);
  drawTiles(map, def.art, sky, def.underground);
  // What the level draws under its tiles (upright only on the page; on its side the art says itself whether it draws).
  if (SH > SW) def.art.under?.(vv, map);
  // The first top in each tile column of the view, and whether it lies under water.
  const solid = (c: number, r: number) => map.isSolid(c, Math.min(r, map.rows - 1));
  const tops = new Map<number, { y: number; wet: boolean }>();
  const topOf = (c: number) => {
    let t = tops.get(c);
    if (t) return t;
    const r0 = Math.max(1, Math.floor(view.camY / TILE));
    const r1 = Math.floor((view.camY + h) / TILE) + 1;
    t = { y: Infinity, wet: false };
    for (let r = r0; r <= r1; r++)
      if ((solid(c, r) || map.isOneWay(c, r)) && !solid(c, r - 1)) {
        // Under water (the bed), or a deck over water or a gap (a jetty: the water drawn under its planks is the water's).
        t = { y: r * TILE, wet: map.isWater(c, r - 1) || map.isWater(c, r + 1) || (r + 1 < map.rows && !solid(c, r + 1)) };
        break;
      }
    tops.set(c, t);
    return t;
  };
  // A level's own ground (`grounds`, every place it ever is): its topmost in view over each column; under it is ground too.
  const own = new Float32Array(w).fill(Infinity);
  for (const g of def.grounds?.everywhere() ?? [])
    for (let x = Math.max(0, Math.floor(g.x - view.camX)); x < Math.min(w, Math.ceil(g.x + g.w - view.camX)); x++) if (g.y >= view.camY) own[x] = Math.min(own[x], g.y);
  const drawn = DRAWN.pieces;
  DRAWN.pieces = undefined;
  const made = new Map<string, number>();
  let cells = 0;
  let plain = 0;
  let speckled = 0;
  const shade = new Uint8Array(w * h);
  for (let cy = 0; cy + CELL <= h; cy += CELL)
    for (let cx = 0; cx + CELL <= w; cx += CELL) {
      let under = true;
      const count = new Map<number, number>();
      for (let y = cy; y < cy + CELL && under; y++)
        for (let x = cx; x < cx + CELL; x++) {
          const wx = view.camX + x;
          const wy = view.camY + y;
          const c = Math.floor(wx / TILE);
          const top = topOf(c);
          const i = y * w + x;
          const mine = wy >= own[x] && own[x] < top.y;
          if (l.al[i] < 0.999 || (!mine && (wy < top.y || top.wet || !solid(c, Math.floor(wy / TILE))))) {
            under = false;
            break;
          }
          const k = (Math.round(l.px[i * 3]) << 16) | (Math.round(l.px[i * 3 + 1]) << 8) | Math.round(l.px[i * 3 + 2]);
          count.set(k, (count.get(k) ?? 0) + 1);
        }
      if (!under) continue;
      cells++;
      const wc = Math.floor((view.camX + cx + CELL / 2) / TILE);
      const wr = Math.floor((view.camY + cy + CELL / 2) / TILE);
      const name = drawn.get(wr * 4096 + wc)?.g.name.replace(/^earth .*/, "earth") ?? "the level's own";
      made.set(name, (made.get(name) ?? 0) + 1);
      const most = Math.max(...count.values());
      const p = most >= PLAIN;
      if (p) plain++;
      if (most >= SPECKLED) speckled++;
      for (let y = cy; y < cy + CELL; y++) for (let x = cx; x < cx + CELL; x++) shade[y * w + x] = p ? 2 : 1;
    }
  if (args.png) {
    const { mkdirSync, writeFileSync } = await import("node:fs");
    mkdirSync(args.png, { recursive: true });
    // A picture of what was counted: the street's canvas, plain cells tinted red and the others green (a PPM, for the review only).
    const head = `P6 ${w} ${h} 255\n`;
    const body = new Uint8Array(w * h * 3);
    for (let i = 0; i < w * h; i++)
      for (let j = 0; j < 3; j++) {
        const c = l.px[i * 3 + j] * l.al[i];
        body[i * 3 + j] = "raw" in args ? Math.round(c) : Math.round(shade[i] === 2 ? (j === 0 ? c * 0.5 + 127 : c * 0.5) : shade[i] === 1 ? (j === 1 ? c * 0.5 + 100 : c * 0.5) : c);
      }
    writeFileSync(`${args.png}/${id}.ppm`, Buffer.concat([Buffer.from(head), body]));
  }
  Object.assign(view, was);
  all += cells;
  allPlain += plain;
  allSpeckled += speckled;
  const pc = (n: number, d: number) => (d ? `${((100 * n) / d).toFixed(0)} %` : "none");
  const what = [...made].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([n, k]) => `${n} ${k}`).join(", ");
  rows.push(md ? `| ${id} | ${cells} | ${plain} | ${pc(plain, cells)} | ${speckled} | ${pc(speckled, cells)} | ${what} |` : `${id.padEnd(16)} ${String(cells).padStart(4)} cells under the lane, plain ${pc(plain, cells)}, at a glance ${pc(speckled, cells)}; ${what}`);
}
if (ids.length > 1) rows.push(md ? `| all | ${all} | ${allPlain} | ${pc0(allPlain, all)} | ${allSpeckled} | ${pc0(allSpeckled, all)} | |` : `all ${all} cells, plain ${pc0(allPlain, all)}, at a glance ${pc0(allSpeckled, all)}`);
function pc0(n: number, d: number) {
  return d ? `${((100 * n) / d).toFixed(0)} %` : "none";
}
console.log(rows.join("\n"));
