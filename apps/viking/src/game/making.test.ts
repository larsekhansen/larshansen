import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { MIXED, STONEWORK, ctx, layerOrigin, lights, mix, stoneWall, target, view } from "@larshansen/pixelkit/paint";
import { STONE, type Stone } from "@larshansen/pixelkit/palette";
import type { Stage } from "@larshansen/pixelkit/stage";
import { plane } from "../alive/depth";
import { DRESS, MADE, custom, drawProp, hash, stones } from "../alive/ground";
import { into } from "../alive/shelf";
import { dress, fallen } from "../alive/falling";
import { passesAt, routeAt } from "../alive/speedcount";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import { fresh } from "./progress";
import type { LevelDef } from "../levels/types";
import { drawTiles, drawWater } from "../render/tiles";
import { momentOf } from "../alive/calendar";
import { MAP_DAYS } from "../render/fields";
import { FRAME, SKIES, framed, viewOf } from "../render/uprightframe";
import { quality } from "../view";
import "../render/feel";

// Nothing seen for the first time may hold a frame (order 125, ADR 0103). A clock in a test says how busy the machine is, so this counts
// the work of making: along every level's own route, a frame every few steps on canvases that note what is done to them, the rectangles
// painted into kept canvases (whatever is not one of the page's own) and the pixels written into them as data. The page's times are
// `tools/first.ts`'s.

/** What a frame may make: a rectangle, or sixteen pixels written, is one. */
const MOST = 16_000;
/** The steps of the route between two frames looked at (so each makes what twelve real ones share: at a run, some sixty columns come in). */
const APART = 24;

let rects = 0;
let written = 0;
const by = new Map<string, number>();
/** Whether the canvases keep their pixels, or only count what is done to them. */
let keeps = false;
/** A canvas that counts what is done to it, or keeps its pixels, blended as a browser blends them: what the game's making does to one (`Pen`), and no more. */
class Pixels {
  style = {};
  /** One of the page's own, not a kept one. */
  page = false;
  w = 0;
  h = 0;
  /** Red, green, blue and alpha a pixel, the colour not multiplied. */
  d = new Float64Array(0);
  g: Pen | null = null;
  get width() {
    return this.w;
  }
  set width(n: number) {
    this.w = n;
    this.d = new Float64Array(keeps ? this.w * this.h * 4 : 0);
  }
  get height() {
    return this.h;
  }
  set height(n: number) {
    this.h = n;
    this.d = new Float64Array(keeps ? this.w * this.h * 4 : 0);
  }
  getContext() {
    return (this.g ??= new Pen(this));
  }
}
class Pen {
  fillStyle = "";
  globalAlpha = 1;
  globalCompositeOperation = "source-over";
  imageSmoothingEnabled = false;
  within: number[] | null = null;
  path: number[] = [];
  constructor(public canvas: Pixels) {}
  private count() {
    if (!keeps && !this.canvas.page) rects++;
    return !keeps;
  }
  private put(x: number, y: number, r: number, g: number, b: number, a: number) {
    const { w, h, d } = this.canvas;
    const c = this.within;
    if (x < 0 || y < 0 || x >= w || y >= h || (c && (x < c[0] || y < c[1] || x >= c[2] || y >= c[3]))) return;
    const i = (y * w + x) * 4;
    a *= this.globalAlpha;
    if (this.globalCompositeOperation === "destination-out") return void (d[i + 3] *= 1 - a);
    const under = d[i + 3];
    const out = this.globalCompositeOperation === "source-atop" ? under : a + under * (1 - a);
    // What the new colour is of the pixel after: `atop` lies only where there was something.
    const k = this.globalCompositeOperation === "source-atop" ? a : out ? a / out : 0;
    if (under || this.globalCompositeOperation === "source-over") [r, g, b].forEach((v, n) => (d[i + n] += (v - d[i + n]) * (under ? k : 1)));
    d[i + 3] = out;
  }
  fillRect(x: number, y: number, w: number, h: number) {
    if (this.count()) return;
    const m = /^#(..)(..)(..)$/.exec(this.fillStyle)?.slice(1).map((v) => parseInt(v, 16)) ?? /\((.*)\)/.exec(this.fillStyle)![1].split(",").map(Number);
    for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) this.put(i, j, m[0], m[1], m[2], m[3] ?? 1);
  }
  clearRect(x: number, y: number, w: number, h: number) {
    if (!keeps) return;
    const c = this.canvas;
    for (let j = Math.max(0, y); j < Math.min(c.h, y + h); j++) for (let i = Math.max(0, x); i < Math.min(c.w, x + w); i++) c.d.fill(0, (j * c.w + i) * 4, (j * c.w + i) * 4 + 4);
  }
  drawImage(from: Pixels, ...at: number[]) {
    if (this.count()) return;
    const [sx, sy, w, h, x, y] = at.length > 2 ? at : [0, 0, from.w, from.h, at[0], at[1]];
    const d = from === this.canvas ? from.d.slice() : from.d;
    for (let j = 0; j < h; j++)
      for (let i = 0; i < w; i++) {
        const k = ((sy + j) * from.w + sx + i) * 4;
        if (sx + i < from.w && sy + j < from.h && d[k + 3]) this.put(x + i, y + j, d[k], d[k + 1], d[k + 2], d[k + 3]);
      }
  }
  createImageData(w: number, h: number) {
    return { width: w, height: h, data: new Uint8ClampedArray(w * h * 4) };
  }
  getImageData(x: number, y: number, w: number, h: number) {
    const o = this.createImageData(w, h);
    written += w * h;
    if (!keeps) return o;
    for (let j = 0; j < h; j++) for (let i = 0; i < w * 4; i++) o.data[j * w * 4 + i] = this.canvas.d[((y + j) * this.canvas.w + x) * 4 + i] * (i % 4 === 3 ? 255 : 1);
    return o;
  }
  putImageData(o: { width: number; data: Uint8ClampedArray }, x: number, y: number, _dx = 0, _dy = 0, w = o.width, h = o.data.length / o.width / 4) {
    written += w * h;
    if (!keeps) return;
    for (let j = 0; j < h; j++) for (let i = 0; i < w * 4; i++) this.canvas.d[((y + j) * this.canvas.w + x) * 4 + i] = o.data[j * o.width * 4 + i] / (i % 4 === 3 ? 255 : 1);
  }
  getTransform() {
    return { a: 1, b: 0, c: 0, d: 1, e: 0, f: 0 };
  }
  measureText() {
    return { width: 0 };
  }
  createLinearGradient() {
    return { addColorStop() {} };
  }
  save() {}
  restore() {
    this.within = null;
  }
  beginPath() {}
  rect(x: number, y: number, w: number, h: number) {
    this.path = [x, y, x + w, y + h];
  }
  clip() {
    this.within = this.path;
  }
}
for (const k of ["setTransform", "translate", "scale", "fill", "stroke", "moveTo", "lineTo", "closePath", "arc", "fillText"]) (Pen.prototype as unknown as Record<string, unknown>)[k] = () => undefined;
/** The game's own drawing onto canvases of pixels: what lies on a view `w` x `h` after `draw`. */
function drawnOn(w: number, h: number, draw: () => void, page = true): Float64Array {
  if (page) g.document = { createElement: () => new Pixels() };
  keeps = true;
  const c = Object.assign(new Pixels(), { width: w, height: h });
  Object.assign(view, { w, h });
  target(c.getContext() as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    keeps = false;
    if (was.document === undefined) delete g.document;
    else g.document = was.document;
  }
  return c.d;
}
/** The first pixel two pictures differ at, or null. */
function differ(a: Float64Array, b: Float64Array, w: number) {
  for (let i = 0; i < Math.max(a.length, b.length); i++) if (!(Math.abs(a[i] - b[i]) < 1e-6)) return `${(i >> 2) % w},${Math.floor((i >> 2) / w)}: ${a.slice(i & ~3, (i & ~3) + 4)} and ${b.slice(i & ~3, (i & ~3) + 4)}`;
  return null;
}

const g = globalThis as Record<string, unknown>;
const was = { document: g.document, view: { ...view }, rung: quality.rung };
const defs = new Map<string, LevelDef>();
const days = new Map<string, Date>();
const plainDay = FRAME.now;
beforeAll(async () => {
  for (const id of [...BUILT.map((l) => l.id), "encore"]) defs.set(id, await loadLevel(id));
  // The line map with both lines open, at the two hours that lay the most (order 126).
  for (const sky of ["evening", "night"] as const) defs.set(`kart by ${sky}`, { ...kartDef({ ...fresh(), cleared: [...ORDER] }, kartArt), sky });
  // And on two of its days (order 127): jul by night, in the snow, and 17 May.
  for (const [name, sky] of [["24 December", "night"], ["17 May", "17mai"]] as const) {
    defs.set(`kart on ${name}`, { ...kartDef({ ...fresh(), cleared: [...ORDER] }, kartArt), sky });
    days.set(`kart on ${name}`, momentOf(MAP_DAYS[name])!);
  }
});
afterAll(() => {
  // What was painted here lies on kept canvases, which a test after this in the same process has none of: two places on, and it is all let go (`alive/shelf.ts`).
  for (const nowhere of ["-", "--"]) into(nowhere);
  if (was.document === undefined) delete g.document;
  else g.document = was.document;
  Object.assign(view, was.view);
  FRAME.now = plainDay;
  quality.rung = was.rung;
  dress(null, "day", "far");
});

const walked = new Map<string, ReturnType<typeof routeAt>>();
const page = () => Object.assign(new Pixels(), { page: true });
/** A level's route drawn at a size: each frame's making, the first left out (the way in: made at once, whatever it takes). */
function along(id: string, def: LevelDef, w: number, h: number): { x: number; made: number }[] {
  // The route is played once for all sizes.
  const { play, at } = walked.get(id) ?? walked.set(id, routeAt(id, def, (steps) => Math.max(2, Math.round(steps / APART)))).get(id)!;
  const layers = new Map<string, Pixels>();
  const layer = (name: string) => {
    let c = layers.get(name);
    if (!c) layers.set(name, (c = page()));
    c.width = view.w;
    c.height = view.h;
    return c.getContext() as unknown as CanvasRenderingContext2D;
  };
  const stage = { g: layer("the sky"), depth: (f: number) => layer(`${f}`), depths: [0.12, 0.2, 0.4, 0.6, 0.8, 1].map((factor) => ({ factor, g: layer(`${factor}`) })) } as unknown as Stage;
  const sky = SKIES[SKIES.length - 1].sky(def);
  FRAME.now = days.get(id) ?? plainDay;
  const out: { x: number; made: number }[] = [];
  for (const p of at) {
    const f = framed(play, p, w, h);
    Object.assign(view, { w: f.v.w, h: f.v.h, k: f.v.k, dpr: 3, camX: Math.round(f.cam.x), camXf: f.cam.x, camY: Math.round(f.cam.y), camYf: f.cam.y });
    rects = written = 0;
    const v = viewOf(sky, p.t, { x: p.x + PLAYER.w / 2, y: p.y + PLAYER.h / 2 });
    for (const q of passesAt(def.id, def, play, p, h > w, f.top)) {
      // The lane's own tiles are drawn below, as the page draws them; the near band is small pieces.
      if (q.name === "the street" || q.name === "the band") continue;
      lights.length = 0;
      target(layer(q.name));
      dress(def, sky.phase, q.name === "the street's backdrop" ? "back" : q.name === "between" ? "between" : q.name === "the mid-ground" ? "mid" : "far");
      q.draw();
    }
    dress(null, sky.phase, "far");
    for (const n of [0, 1, 2]) {
      if (n === 2) {
        target(layer("1"));
        drawWater(play.map, p.t);
        drawTiles(play.map, def.art, sky, def.underground);
      }
      fallen(n, stage, def, play.map, v);
    }
    out.push({ x: Math.round(p.x), made: Math.round(rects + written / 16) });
  }
  return out;
}

describe("nothing seen for the first time holds a frame (order 125, ADR 0103)", () => {
  test("the quicker stonework is the kit's, pixel for pixel, over the world's top row too", () => {
    const other: Stone = { ...STONE, mortar: "#102030", dark: "#405060", base: "#708090", light: "#a0b0c0" };
    for (const [stone, x, y] of [[STONE, 0, 0], [other, 1408, 128], [STONE, -256, 384], [other, 128, -128]] as const) {
      Object.assign(view, { camX: x, camY: y });
      const one = drawnOn(128, 128, () => stoneWall(x, y, 128, y + 128, stone), false);
      const two = drawnOn(128, 128, () => stones(ctx(), stone, x, y, 128));
      expect([x, y, differ(one, two, 128)]).toEqual([x, y, null]);
    }
  });

  test("a large piece made a part at a time is the whole one: plain, see-through in places, and in a place's light, whichever end he comes from", () => {
    const [W, H] = [203, 60];
    // A wall with windows, a cornice standing out over it, holes, and glass one sees through.
    const at = (x: number, y: number) =>
      y < 3 + (x % 37) / 9 || (x > 60 && x < 66) || (x % 50 > 44 && y > 40) ? null : y < 14 ? "#e0d8c8" : (x % 23 < 7 && y % 19 > 11) ? "rgba(120, 160, 200, 0.5)" : hash(x, y, 3) < 0.2 ? "#706050" : "#8a7a66";
    const def = { id: "a test", falls: { day: { edges: { back: { side: 1, top: true, lit: "rgba(255, 240, 200, 0.6)", soft: ["rgba(255, 220, 160, 0.2)", 3], shade: [["rgba(20, 30, 70, 0.3)", 5], ["rgba(20, 30, 70, 0.2)", 2]], under: "rgba(20, 20, 60, 0.35)" } } } } } as unknown as LevelDef;
    for (const lit of [false, true]) {
      // As it was before order 125: painted a pixel at a time, then the light's finish on a copy of all of it.
      const was = drawnOn(256, H, () => {
        const c = Object.assign(new Pixels(), { width: W, height: H });
        const p = c.getContext();
        for (let y = 0; y < H; y++)
          for (let x = 0; x < W; x++) {
            const col = at(x, y);
            if (col) (p.fillStyle = col), p.fillRect(x, y, 1, 1);
          }
        dress(lit ? def : null, "day", "back");
        const plain = c as unknown as HTMLCanvasElement;
        ctx().drawImage(DRESS.now ? DRESS.now.done(plain) : plain, 0, 0);
      });
      for (const [name, stops] of [["at once", []], ["from the left", Array.from({ length: 90 }, (_, i) => 60 - i * 3)], ["from the right", Array.from({ length: 90 }, (_, i) => -210 + i * 3)]] as const) {
        const key = `${name} ${lit}`;
        const draw = (x: number) => drawProp(custom(key, W, H, at), x, 0, W);
        Object.assign(view, { camX: 0, camY: 0 });
        drawnOn(48, H, () => stops.forEach(draw));
        expect([key, differ(was, drawnOn(256, H, () => draw(0)), 256)]).toEqual([key, null]);
      }
      dress(null, "day", "back");
    }
  });

  test("the water's strips, written as pixels, are what they were painted: each its tone, its glints, its lit edge", () => {
    Object.assign(view, { camX: 0, camXf: 0, camY: 0, camYf: 0 });
    const tones = ["#5f97bf", "#3d7fae", "#35739e"];
    const [w, glint, period] = [235, "#d6eef9", 192];
    for (const tall of [90, 91, 127]) {
      const a = drawnOn(w, tall, () => plane({ layer: 0, top: 0, bottom: tall, from: 0, to: 0, tones, glint, drift: 0, strip: 2, near: 9 }, 0));
      const b = drawnOn(w, tall, () => {
        const heights: number[] = [];
        for (let y = 0; y < tall; y += heights.at(-1)!) heights.push(Math.max(1, Math.min(tall - y, Math.round(2 + 7 * (y / tall)))));
        let y = 0;
        heights.forEach((s, k) => {
          const f = k / (heights.length - 1);
          const i = f * 2;
          const tone = mix(tones[Math.floor(i)], tones[Math.min(2, Math.floor(i) + 1)], i - Math.floor(i));
          const o = layerOrigin(0);
          for (let x = Math.round(-o + (o - Math.floor(o))) - period; x < w + period; x += period) {
            const box = (at: number, row: number, n: number, h: number, c: string) => ((ctx().fillStyle = c), ctx().fillRect(x + at, row, Math.min(n, period - at), h));
            box(0, y, period, s, tone);
            for (let j = 0; j < 3 + Math.round(f * 6); j++) box((j * 97 + k * 61 + ((k * 13) % 7)) % period, y + ((j + k) % s), 1 + Math.round(f * 3), 1, glint);
            if (s > 1) box(0, y + s - 1, period, 1, mix(tone, glint, 0.12));
          }
          y += s;
        });
      });
      expect([tall, differ(a, b, w)]).toEqual([tall, null]);
    }
  });

  test("a mixed colour kept is the one the kit works out", () => {
    const by = MIXED.by;
    const some = Array.from({ length: 300 }, (_, i) => [`#${(hash(i, 1, 0) * 0xffffff | 0).toString(16).padStart(6, "0")}`, `#${(hash(i, 2, 0) * 0xffffff | 0).toString(16).padStart(6, "0")}`, (i % 23) / 19 - 0.1] as const);
    const kept = [...some, ...some].map((c) => mix(...c));
    MIXED.by = undefined;
    const worked = [...some, ...some].map((c) => mix(...c));
    MIXED.by = by;
    expect(kept).toEqual(worked);
  });

  test("a frame that would hold is seen: Akershus with its stonework a pixel at a time, as it was", () => {
    g.document = { createElement: () => new Pixels() };
    // The kit keeps 160 squares of stone: as many others, and those of before are forgotten.
    const forget = () => {
      const c = page();
      c.width = c.height = 1;
      target(c.getContext() as unknown as CanvasRenderingContext2D);
      const other: Stone = { ...STONE };
      for (let i = 0; i <= 160; i++) Object.assign(view, { camX: i * 128, camY: 0 }), stoneWall(i * 128, 0, 1, 1, other);
    };
    const quick = STONEWORK.square;
    forget();
    STONEWORK.square = undefined;
    const most = Math.max(...along("akershus", defs.get("akershus")!, 390, 844).slice(1).map((f) => f.made));
    STONEWORK.square = quick;
    forget();
    if (process.env.SHOW) console.log(`akershus as it was ${most}`);
    expect(most).toBeGreaterThan(MOST * 2);
  }, 30_000);

  test("along every level's route, upright and on its side, no frame makes more than its share", () => {
    g.document = { createElement: () => new Pixels() };
    // Pieces an earlier test made whole, where there was no page.
    MADE.forget();
    const over: string[] = [];
    // And each piece's function gives a pixel the same colour whatever it was asked before it, so it may be asked for in parts.
    const asked = new Set<string>();
    const moody: string[] = [];
    MADE.custom = (key, pw, ph, at, how) => {
      if (asked.has(key) || !asked.add(key)) return;
      // Every third column from its end first, then along its rows. What a piece says of itself is so too: one colour from that row down.
      const down = new Map<number, string | null>();
      for (let x = pw - 1; x >= 0; x -= 3) for (let y = 0; y < ph; y++) down.set(y * pw + x, at(x, y) || null);
      const said = how.solid ? how.solid[0] * pw : Infinity;
      for (let i = 0; i < pw * ph; i++) {
        if (i < said && !down.has(i)) continue;
        const c = at(i % pw, (i / pw) | 0) || null;
        if (i >= said && c !== how.solid![1]) return void moody.push(`${key}: not solid`);
        if (down.has(i) && c !== down.get(i)) return void moody.push(key);
      }
    };
    // A painter run for a stretch of its columns puts down what it does there when it is run for all of them.
    const slow: [number, string][] = [];
    MADE.grid = (key, pw, ph, paint) => {
      const whole = paint(0, pw);
      const n = Math.max(1, Math.round(pw / 96));
      for (let i = n - 1; i >= 0; i--) {
        const [a, b] = [Math.round((i * pw) / n), Math.round(((i + 1) * pw) / n)];
        const t = performance.now();
        const some = paint(a, b);
        slow.push([performance.now() - t, key]);
        for (let y = 0; y < ph; y++) for (let x = 0; x < pw; x++) if ((x >= a && x < b ? whole[y * pw + x] || null : null) !== (some[y * pw + x] || null)) return void moody.push(`${key} at ${x}, ${y}`);
      }
    };
    for (const [w, h] of [[390, 844], [844, 390]])
      for (const [id, def] of defs) {
        const all = along(id, def, w, h);
        const most = all.slice(1).reduce((a, b) => (b.made > a.made ? b : a));
        by.set(`${id} ${w}`, most.made);
        if (most.made > MOST) over.push(`${id} at ${w} x ${h}: ${most.made} at x ${most.x} (${all.slice(1).filter((f) => f.made > MOST).length} frames)`);
      }
    if (process.env.SHOW) console.log(slow.sort((a, b) => b[0] - a[0]).slice(0, 24).map(([ms, key]) => `${ms.toFixed(1)} ${key}`).join("\n"));
    if (process.env.SHOW) console.log([...by].map(([k, n]) => `${k} ${n}`).join("\n"));
    if (was.document === undefined) delete g.document;
    else g.document = was.document;
    MADE.custom = MADE.grid = undefined;
    expect([over, moody]).toEqual([[], []]);
  }, 240_000);
});
