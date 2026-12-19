// Order 105: each material of item 1 as a wall of tiles, drawn as the page draws them (pieces from the textured set, the water's top),
// into a PPM a material, for the before and after crops (`swatch.ts <outdir>`, run in each tree).
import { mkdirSync, writeFileSync } from "node:fs";
import { TILE } from "@larshansen/pixelkit/config";
import { target, view } from "@larshansen/pixelkit/paint";
import { raster } from "../../../src/render/uprightframe";
import { BRICKS, MARBLE, QUAY, FORTRESS, JETTY, earthOf, piece, EDGE } from "../../../src/alive/ground";
import { waterTop } from "../../../src/alive/water";
import { loadLevel } from "../../../src/levels/index";
import "../../../src/render/feel";
const out = process.argv[2];
mkdirSync(out, { recursive: true });
const by = await loadLevel("bygdoy");
const sand = earthOf(by.art.ground(30));
const W = 12, H = 5;
const walls: [string, (c: number, r: number) => ReturnType<typeof piece> | "water"][] = [
  ["brick", (c, r) => piece(BRICKS, c, r, r === 0 ? EDGE.TOP : 0)],
  ["marble", (c, r) => piece(MARBLE, c, r, r === 0 ? EDGE.TOP : 0)],
  ["quay", (c, r) => piece(QUAY, c, r, r === 0 ? EDGE.TOP : 0)],
  ["fortress", (c, r) => piece(FORTRESS, c, r, r === 0 ? EDGE.TOP : 0)],
  ["sand", (c, r) => piece(sand, c, r, r === 0 ? EDGE.TOP : 0, r)],
  ["planks", (c, r) => piece(JETTY, c, r, r === 0 ? EDGE.TOP : 0)],
  ["water", () => "water"]
];
for (const [name, at] of walls) {
  const w = W * TILE, h = H * TILE;
  const l = raster(w, h);
  target(l.ctx);
  Object.assign(view, { w, h, k: 1, camX: 0, camY: 0, camXf: 0, camYf: 0, reduced: true });
  const g = l.ctx;
  for (let r = 0; r < H; r++)
    for (let c = 0; c < W; c++) {
      const p = at(c + 20, r);
      if (p === "water") {
        if (r === 0) waterTop(c * TILE, 0, c + 20, 0);
        else { g.fillStyle = "#2b6a8e"; g.fillRect(c * TILE, r * TILE, TILE, TILE); }
        continue;
      }
      for (let i = 0; i < p.runs.length; i += 4) {
        const y = p.runs[i + 1] - 3;
        if (y < 0) continue;
        g.fillStyle = p.ink[p.runs[i + 3]];
        g.fillRect(c * TILE + p.runs[i], r * TILE + y, p.runs[i + 2], 1);
      }
    }
  const body = new Uint8Array(w * h * 3);
  for (let i = 0; i < w * h * 3; i++) body[i] = Math.round(l.px[i] * l.al[Math.floor(i / 3)]);
  writeFileSync(`${out}/${name}.ppm`, Buffer.concat([Buffer.from(`P6 ${w} ${h} 255\n`), body]));
}
console.log("SWATCHES", out);
