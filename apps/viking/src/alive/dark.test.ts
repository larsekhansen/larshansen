import { afterAll, beforeAll, expect, test } from "bun:test";
import { TILE } from "@larshansen/pixelkit/config";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { tileMap } from "@larshansen/pixelkit/tilemap";
import { loadLevel } from "../levels/index";
import type { LevelDef } from "../levels/types";
import { drawDarkWood, lampAt, lampOnGround, type Woods } from "./dark";

// The dark in a lit place (order 126, ADR 0104), drawn at every open side of the ground in the two places that have it, as that side comes
// into his headlamp's reach a pixel at a time, both ways he can face. A canvas takes a negative width as the box the other way round: with
// an edge less than a face's depth inside the reach, the night over the soil beside it was cleared so, and its first columns stood lit.

const turned: string[] = [];
let now = "";
let cleared = 0;
class Pen {
  fillStyle = "";
  globalAlpha = 1;
  globalCompositeOperation = "source-over";
  imageSmoothingEnabled = false;
  constructor(public canvas: unknown) {}
  private box(what: string, w: number, h: number) {
    if (w < 0 || h < 0) turned.push(`${now}: ${what} ${w} x ${h}`);
  }
  fillRect(_x: number, _y: number, w: number, h: number) {
    this.box("fillRect", w, h);
  }
  clearRect(_x: number, _y: number, w: number, h: number) {
    cleared++;
    this.box("clearRect", w, h);
  }
  translate() {}
  scale() {}
  drawImage(_c: unknown, ...at: number[]) {
    if (at.length === 8) this.box("drawImage", Math.min(at[2], at[6]), Math.min(at[3], at[7]));
  }
}
const canvas = () => {
  const c = { width: 0, height: 0, getContext: () => pen };
  const pen = new Pen(c);
  return c;
};
const g = globalThis as Record<string, unknown>;
const was = { document: g.document, view: { ...view }, target: ctx() };
const defs: LevelDef[] = [];
beforeAll(async () => {
  for (const id of ["nordmarka", "nabolaget"]) defs.push(await loadLevel(id));
  g.document = { createElement: canvas };
  target(canvas().getContext() as unknown as CanvasRenderingContext2D);
});
afterAll(() => {
  if (was.document === undefined) delete g.document;
  else g.document = was.document;
  target(was.target);
  Object.assign(view, was.view);
});

test("no box is laid or cleared the wrong way round as an edge comes into the lamp's reach, whichever way he faces", () => {
  let edges = 0;
  for (const def of defs) {
    const id = def.id;
    const map = tileMap(def);
    const woods: Woods = { key: `a test of ${id}`, night: () => 0.7, wide: map.cols * TILE, foot: map.rows * TILE };
    for (let c = 1; c < map.cols - 1; c++)
      for (let r = 1; r < map.rows; r++) {
        if (!map.isSolid(c, r) || map.isSolid(c, r - 1)) continue;
        for (const f of [1, -1]) {
          if (map.isSolid(c - f, r)) continue;
          edges++;
          for (let d = 0; d <= 9; d++) {
            // The open side d pixels inside the far end of the cone.
            const x = f > 0 ? c * TILE + d - 132 : (c + 1) * TILE - d + 131;
            Object.assign(view, { w: 422, h: 195, camX: Math.round(x) - 211, camXf: Math.round(x) - 211, camY: r * TILE - 120, camYf: r * TILE - 120 });
            now = `${id} ${c},${r} facing ${f}, ${d} inside`;
            const at = lampAt(x, r * TILE - 8, f);
            expect(at.left).toBeLessThan(view.w);
            drawDarkWood({ woods, him: { x, y: r * TILE - 8, facing: f }, boards: [], lights: [], map, dawn: 0, t: 0 });
            lampOnGround({ map, v: { him: { x, y: r * TILE - 8 }, facing: f } } as never, ctx());
          }
        }
      }
  }
  expect(edges).toBeGreaterThan(40);
  expect(cleared).toBeGreaterThan(edges);
  expect(turned.slice(0, 5)).toEqual([]);
});
