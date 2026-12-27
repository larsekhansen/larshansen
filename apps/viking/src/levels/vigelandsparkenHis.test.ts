import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { ROLES } from "@larshansen/pixelkit/palette";
import { PLAIN, wornIn, type Worn } from "../alive/dressed";
import { loadLevel } from "./index";
import { FAR, MOODS, heLooks, mood } from "./vigelandsparkenHis";
import type { LevelDef, View } from "./types";

// The band behind his back (order 139, ADR 0118): they play while nobody looks, and are stone when he does. And they are not the park's walking
// statues: those stand on the path and take steps; these stand on the park's stone behind it and take none.

let def: LevelDef;
let band: readonly Worn[];
beforeAll(async () => {
  def = await loadLevel("vigelandsparken");
  band = wornIn(def);
});
// The view and the park are left as they were: the other files of the suite are played in the same process.
const was = { ...view };
afterAll(() => {
  Object.assign(view, was);
  MOODS.clear();
  at(-1e6, 1, -1);
});
const at = (x: number, facing: number, t: number) => heLooks({ him: { x, y: 300 }, facing, t } as unknown as View);
/** One who stands at 1000, while he runs from `from` with `v` px a step. */
function run(from: number, v: number, steps: number, late = 0) {
  MOODS.clear();
  const said: string[] = [];
  for (let t = 0; t < steps; t++) {
    at(from + v * t, Math.sign(v) || 1, t);
    said.push(mood("one", 1000, t, FAR, late).mode);
  }
  return said;
}
/** Every rectangle a piece fills. */
function fills(w: Worn, age: number, t: number) {
  Object.assign(view, { w: 4400, h: 4000, camX: 0, camY: -2000, camXf: 0, camYf: -2000, k: 1, dpr: 1, reduced: false });
  const out: { x: number; y: number; w: number; h: number; c: string }[] = [];
  const g = { fillStyle: "", globalAlpha: 1, save() {}, restore() {}, beginPath() {}, rect() {}, clip() {}, drawImage() {}, fillRect: (x: number, y: number, rw: number, h: number) => void out.push({ x, y: y - 2000, w: rw, h, c: g.fillStyle }) };
  target(g as unknown as CanvasRenderingContext2D);
  w.draw(w.x, w.y as number, age, t, { x: 0, y: 0 });
  return out;
}

describe("the band behind his back (order 139)", () => {
  test("they play at the far side, start as he comes near, are stone before him, and play again behind him", () => {
    const said = run(800, 2, 260);
    const order = said.filter((m, i) => m !== said[i - 1]);
    expect(order).toEqual(["play", "start", "stone", "play"]);
    // As he comes within the look, and not again before he is past.
    expect(800 + 2 * said.indexOf("start")).toBeGreaterThanOrEqual(1000 - FAR);
    expect(800 + 2 * said.indexOf("play", said.indexOf("stone"))).toBeGreaterThan(1000);
  });

  test("one who is late is caught at it: the others are long stone", () => {
    const [soon, late] = [run(800, 2, 260), run(800, 2, 260, 24)];
    expect(late.indexOf("start") - soon.indexOf("start")).toBe(24);
    expect(late.indexOf("start")).toBeGreaterThan(soon.indexOf("stone"));
  });

  test("whoever turns round catches them, and one who stands at the edge of it does not make them flicker", () => {
    MOODS.clear();
    for (let t = 0; t < 40; t++) at(1040, 1, t), mood("one", 1000, t, FAR, 0);
    expect(MOODS.get("one")!.mode).toBe("play");
    for (let t = 40; t < 60; t++) at(1040, -1, t), mood("one", 1000, t, FAR, 0);
    expect(MOODS.get("one")!.mode).toBe("stone");
    // To and fro over the edge, a pixel or two: stone, all the time.
    const said = new Set<string>();
    for (let t = 60; t < 400; t++) at(1000 + FAR + (t % 20 < 10 ? 3 : -3), -1, t), said.add(mood("one", 1000, t, FAR, 0).mode);
    expect([...said]).toEqual(["stone"]);
  });

  test("nobody can take them for the statues that walk: their feet are over the path and stay where they are, and they have no red outline", () => {
    const bad: string[] = [];
    const walk = 320;
    for (const w of band) {
      if ((w.y as number) > walk - 14) bad.push(`${w.name} stands at ${walk - (w.y as number)} over the path`);
      if (!/fiddle|guitar|triangle|audience|horns|cymbals|back to back|accordion|strings/.test(w.name)) continue;
      // Its middle over its own feet, as it plays: it takes no step.
      const feet = new Set<number>();
      for (let t = 0; t < 160; t += 5) {
        at(0, 1, t);
        const row = fills(w, -1, t).filter((r) => r.y + r.h === (w.y as number) && r.h < 4);
        if (!row.length) continue;
        feet.add(Math.round(row.reduce((a, r) => a + r.x + r.w / 2, 0) / row.length));
      }
      const spread = Math.max(...feet) - Math.min(...feet);
      if (spread > 3) bad.push(`${w.name}'s feet go ${spread} px`);
    }
    for (const w of band) for (const age of [-1, 5, 20, 40, PLAIN]) for (const f of fills(w, age, 50)) if (f.c === ROLES.hurt.edge) bad.push(`${w.name} has what hurts' edge`);
    expect(bad).toEqual([]);
  });

  test("they who are found again hold still while he looks, and move once when he has turned his back", () => {
    const w = band.find((q) => q.name === "two back to back")!;
    at(w.x - 60, 1, 5000);
    const before = JSON.stringify(fills(w, PLAIN, 5000));
    at(w.x + 40, 1, 5100);
    const after = JSON.stringify(fills(w, PLAIN, 5100));
    expect(after).not.toBe(before);
    // Once: he turns round, and they are as they were left.
    at(w.x + 40, -1, 5200);
    expect(JSON.stringify(fills(w, PLAIN, 5200))).toBe(after);
    // And a new run finds them as they first stood.
    at(w.x - 60, 1, 10);
    expect(JSON.stringify(fills(w, PLAIN, 10))).toBe(before);
  });
});
