import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import type { Stage } from "@larshansen/pixelkit/stage";
import { dress } from "../alive/falling";
import { RISE } from "../alive/midground";
import { DRIFT } from "../alive/rise";
import { routeAt } from "../alive/speedcount";
import { NONE, look, shotOf } from "../game/framewalk";
import { ORDER, loadLevel } from "../levels/index";
import type { LevelDef, View } from "../levels/types";
import { quality } from "../view";
import { farDown, farPass } from "./farpass";
import { createFeel, heaven } from "./feel";
import { ANY_METHOD, skyOf } from "./fields";
import { framed, viewOf } from "./uprightframe";
import { drawSky } from "@larshansen/pixelkit/sky";

// Only when it moves (order 138, ADR 0117): what is far away stands still while the camera does. On an upright screen the far layers were
// placed round him where he was in that very frame, and the hills, the sun and whole towns jumped with him. A still picture never shows it.
// Every level and the encore, drawn behind the street onto canvases that write down what is done to them: once as he stands, and once for
// each height of a jump he makes from there. The sky, its lights, each far layer, what hangs on it and the light that falls from it are the
// same, mark for mark. And the camera's own walk over a jump on to something higher, and one down again: nothing far away hops as he lands.

/** What is done to one of the page's canvases, in order. */
let done: string[] = [];
let nth = 0;
class Canvas {
  width = 0;
  height = 0;
  id = nth++;
  style = {};
  /** One of the page's own: what is done to it is written down. */
  page = "";
  g: CanvasRenderingContext2D | null = null;
  getContext() {
    return (this.g ??= pen(this));
  }
}
function pen(canvas: Canvas): CanvasRenderingContext2D {
  let [tx, ty] = [0, 0];
  const say = (o: { fillStyle: unknown; globalAlpha: number; globalCompositeOperation: string }, what: string) => canvas.page && done.push(`${canvas.page} ${what} ${o.globalAlpha} ${o.globalCompositeOperation}`);
  const base = {
    canvas,
    fillStyle: "#000000" as unknown,
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    imageSmoothingEnabled: false,
    setTransform(_a: number, _b: number, _c: number, _d: number, e: number, f: number) {
      [tx, ty] = [e, f];
    },
    translate(x: number, y: number) {
      tx += x;
      ty += y;
    },
    fillRect(x: number, y: number, w: number, h: number) {
      say(this, `rect ${x + tx},${y + ty},${w},${h} ${(this.fillStyle as { said?: string })?.said ?? this.fillStyle}`);
    },
    clearRect: () => undefined,
    rect(x: number, y: number, w: number, h: number) {
      say(this, `within ${x + tx},${y + ty},${w},${h}`);
    },
    drawImage(from: Canvas, ...at: number[]) {
      const i = at.length > 2 ? 4 : 0;
      say(this, `picture ${from.page || from.id} ${at.map((n, j) => n + (j === i ? tx : j === i + 1 ? ty : 0)).join()}`);
    },
    createLinearGradient(...at: number[]) {
      const stops: string[] = [];
      return { addColorStop: (n: number, c: string) => stops.push(`${n} ${c}`), get said() { return `from ${at} ${stops}`; } };
    },
    createRadialGradient(...at: number[]) {
      return { addColorStop: () => undefined, said: `round ${at}` };
    },
    getTransform: () => ({ a: 1, b: 0, c: 0, d: 1, e: tx, f: ty }),
    createImageData: (w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    getImageData: (_x: number, _y: number, w: number, h: number) => ({ width: w, height: h, data: new Uint8ClampedArray(w * h * 4) }),
    measureText: () => ({ width: 0 })
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  return base as unknown as CanvasRenderingContext2D;
}

const g = globalThis as Record<string, unknown>;
const was = { document: g.document, view: { ...view }, rung: quality.rung, rise: RISE.now };
const defs = new Map<string, LevelDef>();
beforeAll(async () => {
  for (const id of [...ORDER, "encore"]) defs.set(id, await loadLevel(id));
});
afterAll(() => {
  if (was.document === undefined) delete g.document;
  else g.document = was.document;
  Object.assign(view, was.view);
  quality.rung = was.rung;
  RISE.now = was.rise;
  dress(null, "day", "far");
});

const FAR = [0.12, 0.2, 0.4, 0.6, 0.8];
const feel = createFeel({ sfx: { voice: () => undefined } });

describe("what is far away stands still while the camera does (order 138, ADR 0117)", () => {
  test("in the air: the sky, every far layer and the light on them as they are while he stands", () => {
    quality.rung = 4;
    const page = { createElement: () => new Canvas(), querySelector: () => null };
    const moved: string[] = [];
    let marks = 0;
    for (const [id, def] of defs) {
      const { play, at } = routeAt(id, def, 5);
      for (const [w, h] of [[390, 844], [844, 390]] as const)
        for (const phase of [undefined, "night"] as (Phase | undefined)[])
          for (const p of h > w ? [at[1], at[3]] : [at[2]]) {
            const f = framed(play, p, w, h);
            const own = skyOf(def, phase ?? "day");
            const sky = phase || !def.sky ? { ...own, phase: phase ?? own.phase } : skyOf(def, own.phase);
            const on = new Map(["sky", ...FAR, 1].map((n) => [n, Object.assign(new Canvas(), { page: `${n}` })]));
            const depth = (n: number) => on.get(n)!.getContext();
            const stage = { g: on.get("sky")!.getContext(), depth, depths: [...FAR, 1].map((factor) => ({ factor, g: depth(factor), canvas: on.get(factor) })), pass: (onto: CanvasRenderingContext2D, draw: () => void) => (target(onto), draw()) } as unknown as Stage;
            /** All that is drawn behind the street, with him `up` over where he stands. */
            const drawn = (up: number) => {
              done = [];
              Object.assign(view, { w: f.v.w, h: f.v.h, k: f.v.k, dpr: 3, reduced: false, camX: Math.floor(f.cam.x), camXf: f.cam.x, camY: Math.floor(f.cam.y), camYf: f.cam.y });
              RISE.now = 0;
              const stands = p.y + PLAYER.h / 2;
              const v: View = { ...viewOf(sky, p.t, { x: p.x + PLAYER.w / 2, y: stands - up }), stands };
              target(stage.g);
              (heaven(def, sky.phase, sky.snow) ?? drawSky)(sky, p.t, play.map.height - 4 * TILE - 34, h > w ? stands - view.camYf : undefined);
              if (h > w) def.art.sky?.(v, f.top);
              const far = (n: number, draw: () => void) => farPass(farDown(stands, def), 0, draw, (d) => ((lights.length = 0), stage.pass(depth(n), d, sky.phase)));
              if (def.art.far) far(0.12, () => def.art.far!(v));
              if (def.art.mid) far(0.2, () => def.art.mid!(v));
              if (def.art.near) far(0.4, () => def.art.near!(v));
              for (const n of [0.6, 0.8]) far(n, () => feel.midground(def, play, sky.phase, n));
              // The light is copied from sheets, which a page makes; the rest draws what it would keep, and keeps nothing for the next test.
              g.document = page;
              feel.fall(0, stage, def, play.map, v);
              if (was.document === undefined) delete g.document;
              else g.document = was.document;
              return done.filter((d) => !d.startsWith("1 "));
            };
            // The first is what is made; from the second on it is only drawn.
            drawn(0);
            const still = drawn(0);
            marks += still.length;
            for (const up of [17, 40.6]) {
              const air = drawn(up);
              const i = still.findIndex((d, n) => d !== air[n]);
              if (i >= 0 || air.length !== still.length) {
                moved.push(`${id} ${w}x${h} ${sky.phase} at x ${Math.round(p.x)}, ${up} px up: ${still[i]} -> ${air[i]}`);
                break;
              }
            }
          }
    }
    expect(moved).toEqual([]);
    expect(marks).toBeGreaterThan(100_000);
  }, 30_000);

  test("over a jump on to something two tiles higher, and one down again: still in the air, and as he lands on its way with the camera, never back", () => {
    const wrong: string[] = [];
    for (const [id, def] of defs) {
      const { play, at } = routeAt(id, def, 5);
      for (const [w, h] of [[390, 844], [360, 640], [844, 390]] as const)
        for (const p of at.slice(1, 4))
          for (const by of [-2 * TILE, 2 * TILE]) {
            const s = shotOf(w, h, 3, "", NONE, !!def.closer);
            Object.assign(play.body, { x: p.x, y: p.y, vx: 0, vy: 0, onGround: true, facing: 1 });
            look(s, play);
            const rows: { cam: number; row: number; ground: boolean }[] = [];
            // Up 48 px and down to where he lands, as he jumps; then half a second and more on the ground.
            const [v0, pull] = [-3.4, 0.12];
            let vy = v0;
            for (let n = 0; n < 240; n++) {
              const b = play.body;
              if (!b.onGround || n === 0) {
                vy += pull;
                b.y += vy;
                b.onGround = vy > 0 && b.y >= p.y + by;
                if (b.onGround) (b.y = p.y + by), (vy = 0);
              }
              b.vy = vy;
              look(s, play);
              rows.push({ cam: s.cam!.y, row: s.stands - s.cam!.y, ground: b.onGround });
            }
            const name = `${id} ${w}x${h} at x ${Math.round(p.x)}, ${by < 0 ? "up" : "down"}`;
            for (let n = 1; n < rows.length; n++) {
              const [a, b] = [rows[n - 1], rows[n]];
              const last = rows[rows.length - 1];
              // In the air, the camera at rest: the row he stands at does not move.
              if (!b.ground && a.cam === b.cam && Math.abs(b.row - a.row) > 0.01) wrong.push(`${name}, step ${n}: ${a.row} -> ${b.row} in the air`);
              // Never faster than the camera moves, and a drift: nothing hops.
              if (Math.abs(b.row - a.row) > Math.abs(b.cam - a.cam) + DRIFT + 1e-6) wrong.push(`${name}, step ${n}: ${a.row} -> ${b.row}, the camera ${b.cam - a.cam}`);
              // As he lands: the row goes one way, to where it rests, and not past it.
              if (b.ground && Math.abs(b.row - last.row) > Math.abs(a.row - last.row) + 0.01) wrong.push(`${name}, step ${n}: ${a.row} -> ${b.row}, and rests at ${last.row}`);
            }
            const last = rows[rows.length - 1];
            if (!(Math.abs(last.row + last.cam - (p.y + by + PLAYER.h / 2)) < 0.6)) wrong.push(`${name}: rests at ${last.row + last.cam}, he at ${p.y + by + PLAYER.h / 2}`);
          }
    }
    expect(wrong).toEqual([]);
  }, 30_000);
});
