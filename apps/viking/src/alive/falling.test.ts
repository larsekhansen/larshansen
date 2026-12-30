import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { view } from "@larshansen/pixelkit/paint";
import type { Stage } from "@larshansen/pixelkit/stage";
import { TRAMS_AT } from "../levels/ekeberg";
import { fresh } from "../game/progress";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import type { LevelDef } from "../levels/types";
import { MAP_DAYS, deltaE, parseColour, skyOn } from "../render/fields";
import { momentOf } from "./calendar";
import { framed } from "../render/uprightframe";
import { quality } from "../view";
import { fallOf, fallen, falling, lamps, sheets, windows } from "./falling";
import "../render/feel";
import { routeAt } from "./speedcount";

// The light that falls (order 124, ADR 0102), drawn along every lit place's route onto canvases that write down what is laid on them:
// that a place's `most` says what it lays (the palette test holds it off every role), that it is off when it is off, that it stands still
// with reduced motion, that nothing in it turns faster than a flash may, and that its kept pictures are small.

/** What was laid: each colour with how much of it, and each picture copied. */
let laid: { colour: string; a: number }[] = [];
let copied: string[] = [];
let sizes = 0;
let nth = 0;
class Canvas {
  w = 0;
  h = 0;
  id = nth++;
  style = {};
  g: Ctx | null = null;
  /** What lies on it: each colour, and the most of it on one pixel. A copy brings what lay on the copied, as much of it as the copy's own share. */
  has = new Map<string, number>();
  /** One of the page's own, the picture itself. */
  page = false;
  lay(colour: string, a: number) {
    this.has.set(colour, Math.max(a, this.has.get(colour) ?? 0));
  }
  get width() {
    return this.w;
  }
  set width(n: number) {
    this.w = n;
  }
  get height() {
    return this.h;
  }
  set height(n: number) {
    this.h = n;
    sizes = Math.max(sizes, this.w * this.h);
  }
  getContext() {
    return (this.g ??= new Ctx(this));
  }
}
class Ctx {
  fillStyle: unknown = "#000000";
  globalAlpha = 1;
  globalCompositeOperation = "source-over";
  imageSmoothingEnabled = false;
  constructor(public canvas: Canvas) {}
  fillRect(_x: number, _y: number, w: number, h: number) {
    const c = parseColour(String(this.fillStyle));
    if (!c || !w || !h || this.globalCompositeOperation === "destination-out") return;
    const colour = `#${c.rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`;
    laid.push({ colour, a: c.a * this.globalAlpha });
    this.canvas.lay(colour, c.a * this.globalAlpha);
  }
  drawImage(from: Canvas, ...at: number[]) {
    // What only takes away lays nothing (order 126: a mask, "destination-in").
    if (!from.page && !this.globalCompositeOperation.startsWith("destination-")) for (const [c, a] of from.has) this.canvas.lay(c, a * this.globalAlpha);
    // The page's own canvases and the spare one are the view's size: not kept pictures.
    copied.push(`${from.w === view.w && from.h === view.h ? "view" : from.id}@${at.map(Math.round).join()}`);
  }
  getTransform() {
    return { f: 0 };
  }
  getImageData(_x: number, _y: number, w: number, h: number) {
    return { data: new Uint8ClampedArray(w * h * 4) };
  }
  setTransform() {}
  translate() {}
  scale() {}
  save() {}
  restore() {}
  beginPath() {}
  rect() {}
  clip() {}
  clearRect() {
    this.canvas.has.clear();
  }
}
const by = new Map<number, Ctx>();
function stage(): Stage {
  by.clear();
  const depth = (f: number) => {
    let g = by.get(f);
    if (!g) {
      const c = new Canvas();
      c.width = view.w;
      c.height = view.h;
      c.page = true;
      by.set(f, (g = c.getContext()));
    }
    return g;
  };
  return { g: depth(0), depth, depths: [] } as unknown as Stage;
}

/** What stands this near white (CIEDE2000) is a spark. */
const SPARK = 8;
const PHASES: Phase[] = ["day", "evening", "twilight", "night"];
const g = globalThis as Record<string, unknown>;
const was = { document: g.document, view: { ...view }, rung: quality.rung };
const LIT: { def: LevelDef; phase: Phase; day?: Date }[] = [];
beforeAll(async () => {
  // Every place with a station, the encore (it has none), and the line map with both lines open (order 126).
  for (const def of [...(await Promise.all([...BUILT.map((l) => l.id), "encore"].map(loadLevel))), kartDef({ ...fresh(), cleared: [...ORDER] }, kartArt)]) {
    for (const phase of PHASES) if (fallOf(def, phase)) LIT.push({ def, phase });
  }
  // And the map on each of its days (order 127), at the hours those come with.
  const kart = LIT.at(-1)!.def;
  for (const [name, phase] of [["24 December", "evening"], ["24 December", "night"], ["the new year", "night"], ["17 May", "day"], ["midsummer's eve", "evening"], ["midsummer's eve", "twilight"]] as const) LIT.push({ def: kart, phase, day: momentOf(MAP_DAYS[name])! });
  g.document = { createElement: () => new Canvas() };
});
afterAll(() => {
  if (was.document === undefined) delete g.document;
  else g.document = was.document;
  Object.assign(view, was.view);
  quality.rung = was.rung;
  falling.on = true;
});

/** One of the places along a level's route drawn at a size: the three calls the page makes, `t` steps later than the route's clock. */
function at({ def, phase, day }: (typeof LIT)[number], i: number, w: number, h: number, t = 0, each?: (n: number) => void, keep?: ReadonlySet<number>) {
  const { play, at } = routes.get(def.id) ?? routes.set(def.id, routeAt(def.id, def)).get(def.id)!;
  const f = framed(play, at[i], w, h);
  Object.assign(view, { w: f.v.w, h: f.v.h, k: f.v.k, dpr: 3, camX: Math.round(f.cam.x), camXf: Math.round(f.cam.x), camY: Math.round(f.cam.y), camYf: Math.round(f.cam.y) });
  const b = at[i];
  const sky = { ...skyFor(new Date("2026-06-21T12:00:00Z")), phase };
  // A day of the map's goes on with its clock.
  const v = { sky: day ? skyOn(sky, day) : sky, t: play.t + t, him: { x: b.x + 5, y: b.y + 8 }, now: day ? new Date(day.getTime() + (t * 1000) / 60) : new Date(2026, 5, 21, 12), enemies: [], flags: [], doors: new Map() };
  // A lit window and a lamp in view, wherever the route is.
  windows.splice(0, 9, { x: view.camX + 30, y: b.y - 20, w: 8, h: 9, kind: "window", own: false });
  lamps.splice(0, 9, { x: 60, y: b.y - 30 - view.camY, w: 4, h: 5, kind: "lamp" });
  // And a tram on the ground he stands on (its windows' light goes along with it), whatever another test's frames left standing.
  TRAMS_AT.splice(0, 9, { x: b.x - 30, y: Math.round(b.y + 16) - 27 });
  const s = stage();
  for (const n of [0, 1, 2]) {
    fallen(n, s, def, play.map, v as never, keep);
    each?.(n);
  }
}
const routes = new Map<string, ReturnType<typeof routeAt>>();
const nameOf = ({ def, phase, day }: (typeof LIT)[number]) => `${def.id} ${phase}${day ? ` on ${Object.entries(MAP_DAYS).find(([, m]) => +momentOf(m)! === +day)![0]}` : ""}`;
const SCREENS = [
  [390, 844],
  [844, 390]
] as const;

describe("the light that falls (order 124, ADR 0102)", () => {
  test("a place's `most` says every colour it lays, and how much of it: what the palette test holds off the roles is what is drawn", () => {
    const missing = new Map<string, number>();
    quality.rung = 4;
    view.reduced = false;
    for (const lit of LIT) {
      const { def, phase } = lit;
      const most = fallOf(def, phase)!.most;
      for (const [w, h] of SCREENS)
        for (let i = 0; i < 12; i++) {
          at(lit, i, w, h, 0, (n) => {
            const part = (["air", "wall", "ground"] as const)[n];
            for (const [f, g] of by) {
              // The sky is no field: the sun and its glow stand in it as they did (order 82).
              for (const [c, a] of f === 0 ? [] : g.canvas.has) {
                // Whole: a lip's paint drawn again, a level's own things, the sun's disc. Near white: sparks on water and ice, a pixel or two high.
                if (a > 0.995 || deltaE(parseColour(c)!.rgb, [255, 255, 255]) < SPARK) continue;
                if (!(most[part] ?? []).some(([m, x]) => a <= x + 0.005 && deltaE(parseColour(c)!.rgb, parseColour(m)!.rgb) < 5)) missing.set(`${nameOf(lit)} ${part}: ${c}`, Math.max(a, missing.get(`${nameOf(lit)} ${part}: ${c}`) ?? 0));
              }
              g.canvas.has.clear();
            }
          });
        }
    }
    expect([...missing].map(([k, a]) => `${k} ${a.toFixed(2)}`).sort()).toEqual([]);
  }, 60_000);

  test("switched off, nothing is laid: the pictures are the ones before it", () => {
    falling.on = false;
    laid = [];
    copied = [];
    for (const lit of LIT) at(lit, 5, 390, 844);
    falling.on = true;
    expect([laid.length, copied.length]).toEqual([0, 0]);
  });

  test("with reduced motion, and on the third rung, it is all there and stands still", () => {
    const moved: string[] = [];
    for (const [reduced, rung] of [[true, 4], [false, 3]] as const) {
      view.reduced = reduced;
      quality.rung = rung;
      for (const lit of LIT) {
        const name = nameOf(lit);
        // A day's clock goes on whatever the rung: a weak phone has fewer rockets, and they fly (`rockets.test.ts` holds how).
        if (lit.day && !reduced && name.includes("new year")) continue;
        const one = (t: number) => {
          at(lit, 5, 390, 844);
          laid = [];
          copied = [];
          at(lit, 5, 390, 844, t);
          return JSON.stringify([laid, copied]);
        };
        const a = one(0);
        if (a.length < 40) moved.push(`${name}: nothing drawn`);
        if (a !== one(37) || a !== one(400)) moved.push(`${name} (reduced ${reduced}, rung ${rung})`);
      }
    }
    view.reduced = false;
    quality.rung = 4;
    expect(moved).toEqual([]);
  }, 30_000);

  test("on the map's days, what a weak phone keeps of the far layers from one frame to the next takes nothing out of the sky meanwhile, or it would blink", () => {
    quality.rung = 2;
    let flying = 0;
    for (const lit of LIT.filter((l) => l.day)) {
      const sky = (keep: number[]) => {
        at(lit, 5, 390, 844, 0, undefined, new Set(keep));
        return JSON.stringify([...(by.get(0)?.canvas.has ?? [])]);
      };
      const drawn = sky([]);
      if (drawn !== "[]") flying++;
      expect(sky([0.12, 0.2, 0.4]), nameOf(lit)).toBe(drawn);
    }
    quality.rung = 4;
    // New Year's night has something in the sky at the moment it is looked at.
    expect(flying).toBeGreaterThan(0);
  });

  test("no kept picture gives way to another more than six times a second: three pairs, what a flash may be at most (ADR 0098)", () => {
    const fast: string[] = [];
    for (const lit of LIT) {
      const name = nameOf(lit);
      let turns = 0;
      let before = "";
      for (let t = 0; t <= 60; t++) {
        copied = [];
        at(lit, 5, 390, 844, t);
        // Which pictures, not where: a picture that moves is no flash.
        const now = copied.map((c) => c.split("@")[0]).filter((id) => id !== "view").join();
        if (before && now !== before) turns++;
        before = now;
      }
      // The net and the roads turn at different beats: each at most six.
      if (turns > 12) fast.push(`${name}: ${turns}`);
    }
    expect(fast).toEqual([]);
  }, 30_000);

  test("its kept pictures are under four megapixels together in every place", () => {
    const big: string[] = [];
    let most = 0;
    for (const lit of LIT)
      for (const [w, h] of SCREENS) {
        const name = nameOf(lit);
        for (let i = 0; i < 12; i++) for (const t of [0, 13, 26, 39, 52, 65, 78, 91, 104, 117]) at(lit, i, w, h, t);
        const px = sheets().reduce((a, [, x, y]) => a + x * y, 0);
        most = Math.max(most, px);
        if (px > 4e6) big.push(`${name}: ${px}`);
      }
    console.log(`The light's kept pictures: at most ${(most / 1e6).toFixed(2)} megapixels in a place`);
    expect(big).toEqual([]);
  }, 60_000);
});
