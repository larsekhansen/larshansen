import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import { type Worn, DRESSED, drawWorn, flagsAt, forget, wornIn } from "../alive/dressed";
import { offStage } from "../alive/midground";
import "../alive/wardrobe";
import { autopilot } from "../game/bot";
import { newPlay, stepPlay } from "../game/play";
import { LINE2 } from "../game/score/line2";
import { loadLevel } from "./index";
import { sunAcross } from "./ostensjovannet";
import { BEAT } from "./ostensjovannetHis";
import { OSTENSJOVANNET_ROUTE } from "./routes";
import type { LevelDef, View } from "./types";

// Swan Lake (order 141, ADR 0120): he dances on his raft all the way over the long crossing, by where the viking is and by the step alone; the birds
// take his things and keep out of the lane's own colours and shapes; and at the end the two who can are seen, both ways up, moving or not.

const SIZES = { "an iPhone upright": { w: 196, h: 423, cam: -98 }, "an iPhone on its side": { w: 423, h: 196, cam: -211 }, "a desktop": { w: 640, h: 400, cam: -320 } } as const;
interface Step { x: number; y: number; t: number; raised: (number | null)[] }
let def: LevelDef;
const steps: Step[] = [];
const was = { ...view };
let flags: ReturnType<typeof newPlay>["flags"];
beforeAll(async () => {
  def = await loadLevel("ostensjovannet");
  const p = newPlay(def, { hasShield: true });
  flags = p.flags;
  const pilot = autopilot(OSTENSJOVANNET_ROUTE);
  for (let n = 0; n < 6000 && p.runeAt === null; n++) {
    const k = pilot(p);
    if (!k) break;
    stepPlay(p, k);
    steps.push({ x: p.body.x + PLAYER.w / 2, y: p.body.y, t: p.t, raised: [...p.raisedAt] });
  }
});
afterAll(() => {
  Object.assign(view, was);
  forget();
  lights.length = 0;
});

interface Fill { x: number; y: number; w: number; h: number; c: string }
/** What is filled, on the screen. */
function fills(draw: () => void): Fill[] {
  const out: Fill[] = [];
  const g = { fillStyle: "", globalAlpha: 1, fillRect: (x: number, y: number, w: number, h: number) => void out.push({ x, y, w, h, c: g.fillStyle }) };
  target(new Proxy(g, { get: (t, k) => (k in t ? t[k as "fillStyle"] : () => undefined) }) as unknown as CanvasRenderingContext2D);
  lights.length = 0;
  draw();
  return out;
}
/** The near layer's pieces of his at a step, the camera sixty past the viking as it is when he runs. */
function layer(s: Step, size: keyof typeof SIZES, reduced = false, only?: string): Fill[] {
  const { w, h, cam } = SIZES[size];
  const x = s.x + 60 + cam;
  Object.assign(view, { w, h, camX: Math.round(x), camY: 0, camXf: x, camYf: 0, k: 1, dpr: 1, reduced });
  flagsAt(def, { t: s.t, him: { x: s.x, y: s.y + PLAYER.h }, flags: flags.map((f, i) => ({ ...f, raisedAt: s.raised[i] })), enemies: [], sky: { phase: "evening" } } as unknown as View);
  const list = wornIn(def) as Worn[];
  const kept = list.map((p) => p.draw);
  if (only) for (const p of list) if (p.name !== only) p.draw = () => undefined;
  const got = fills(() => drawWorn(def, 0.4, s.t));
  list.forEach((p, i) => (p.draw = kept[i]));
  return got;
}
const wide = (f: Fill[]): [number, number] => [Math.min(...f.map((q) => q.x)), Math.max(...f.map((q) => q.x + q.w))];

describe("Swan Lake (order 141)", () => {
  test("he is on his raft in full view for as good as the whole crossing, at three sizes", () => {
    const [from, to] = [4, 5].map((i) => steps.findIndex((s) => s.raised[i] !== null));
    expect(to - from).toBeGreaterThan(400);
    for (const size of Object.keys(SIZES) as (keyof typeof SIZES)[]) {
      let whole = 0;
      for (let n = from; n < to; n += 4) {
        const f = layer(steps[n], size, false, "himself");
        if (!f.length) continue;
        const [a, z] = wide(f);
        if (a >= 0 && z <= SIZES[size].w) whole += 4;
      }
      expect(whole / (to - from), `${size}: ${whole} of ${to - from} steps`).toBeGreaterThan(0.95);
    }
  });

  test("where he is and what he does follow from the viking's place and the step: whoever comes back finds the same", () => {
    const at = steps.filter((s, n) => s.raised[4] !== null && s.raised[5] === null && n % 60 === 0);
    const first = at.map((s) => JSON.stringify(layer(s, "an iPhone upright")));
    expect([...at].reverse().map((s) => JSON.stringify(layer(s, "an iPhone upright"))).reverse()).toEqual(first);
    expect(new Set(first).size).toBe(first.length);
  });

  test("he dances in the time of the piece that plays at the lake", () => {
    expect(BEAT).toBe(3600 / LINE2.bpm);
  });

  test("with reduced motion he stands behind the curtain and by the stone, and nothing of it moves", () => {
    for (const flag of [4, 5]) {
      const s = steps.find((q) => q.raised[flag] !== null)!;
      const before = { ...s, raised: s.raised.map((r, i) => (i >= 5 ? null : r === null ? null : -1e5)) };
      const f = layer(before, "an iPhone upright", true, "himself");
      // (Both of him are drawn: the other is 786 off.)
      const [a, z] = wide(f.filter((q) => Math.abs(q.x - 98) < 300));
      expect(a, `at flag ${flag + 1}`).toBeGreaterThanOrEqual(0);
      expect(z).toBeLessThanOrEqual(196);
      expect(JSON.stringify(layer({ ...before, t: s.t + 500 }, "an iPhone upright", true, "himself"))).toBe(JSON.stringify(f));
    }
  });

  test("the two that dance are seen whole at the end, breast to breast, both ways up, moving or not", () => {
    const end = steps[steps.length - 1];
    // Where the camera comes to rest (it stops at the end of the level).
    for (const [size, cam] of [["an iPhone upright", 3955.6], ["an iPhone on its side", 3785]] as const)
      for (const reduced of [false, true]) {
        const s = { ...end, x: cam - SIZES[size].cam - 60, t: end.t + 400, raised: end.raised.map(() => -1e5) };
        flagsAt(def, { t: s.t, him: { x: end.x, y: end.y }, flags: [], enemies: [], sky: { phase: "evening" } } as unknown as View);
        const { w, h } = SIZES[size];
        Object.assign(view, { w, h, camX: Math.round(cam), camY: 0, camXf: cam, camYf: 0, k: 1, dpr: 1, reduced });
        const g = wornIn(def).find((p) => p.name === "grebes")!;
        const x = reduced ? g.x : Math.round(w / 2 + (g.x - cam - w / 2) * 0.4) + view.camX;
        const f = fills(() => g.draw(x, g.y as number, 1e6, s.t, { x: end.x, y: end.y }));
        // The two themselves (the gold on the water goes on under the edge of the view).
        const birds = f.filter((q) => q.c === "#fbf4e2");
        const [a, z] = wide(birds);
        expect(a, `${size}, reduced ${reduced}`).toBeGreaterThan(0);
        expect(z).toBeLessThan(w);
        expect(z - a, "near each other").toBeLessThan(34);
      }
  });

  test("nobody comes for his things out of thin air: at the touch they are still outside the picture, and then they are in it before the ring is there", () => {
    for (const size of Object.keys(SIZES) as (keyof typeof SIZES)[])
      for (const [flag, name] of [[4, "curtain"], [5, "himself"], [7, "scenery"]] as const) {
        const seen = (f: Fill[]) => JSON.stringify(f.filter((q) => q.x < SIZES[size].w && q.x + q.w > 0 && q.y < SIZES[size].h && q.y + q.h > 0));
        const n = steps.findIndex((s) => s.raised[flag] !== null);
        const not = (s: Step) => ({ ...s, raised: s.raised.map((r, i) => (i === flag ? null : r)) });
        const [s, soon] = [steps[n], steps[n + 6]];
        expect(seen(layer(s, size, false, name)), `${size}: the ${name}, at the touch`).toBe(seen(layer(not(s), size, false, name)));
        expect(layer(soon, size, false, name).length, `${size}: the ${name}, on their way`).toBeGreaterThan(layer(not(soon), size, false, name).length);
      }
  });

  test("the stage is kept free only while he is on it: undressed, the lake's own trees all stand", () => {
    const stage = [[100, 200]] as const;
    expect(offStage(stage, 150, 160)).toBe(true);
    DRESSED.on = false;
    expect(offStage(stage, 150, 160)).toBe(false);
    expect(layer(steps[1500], "a desktop")).toEqual([]);
    DRESSED.on = true;
    expect(offStage(stage, 210, 260)).toBe(false);
  });

  test("the sun is in the picture at the rune, also with reduced motion, and there where it otherwise is (#492)", () => {
    for (const [name, z] of Object.entries(SIZES)) {
      const last = steps[steps.length - 1];
      const camX = last.x + PLAYER.w / 2 + z.cam + 90;
      const at = (reduced: boolean, x: number) => (Object.assign(view, { w: z.w, h: z.h, camX: x, camXf: x, camY: 0, camYf: 0, reduced }), sunAcross());
      const still = at(true, camX);
      expect(still, name).toBeGreaterThan(z.w * 0.6);
      expect(still + 11, name).toBeLessThan(z.w);
      // It does not go with him: far away is far away.
      expect(at(true, camX - 700), name).toBe(still);
      expect(Math.abs(at(false, camX) - still), name).toBeLessThan(z.w * 0.12);
    }
    Object.assign(view, was);
  });
});
