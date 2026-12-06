import { carrierDrawn, carrierShown, drawCarrier } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { drawCheckpoint } from "@larshansen/pixelkit/checkpoint";
import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { drawSky } from "@larshansen/pixelkit/sky";
import { drawTimed, timedPhase } from "@larshansen/pixelkit/timed";
import { newPlay } from "../game/play";
import { fresh, type Progress } from "../game/progress";
import { ORDER, loadLevel } from "../levels/index";
import { kartDef } from "../levels/kart";
import { kartArt } from "../levels/kartArt";
import type { LevelDef, View } from "../levels/types";
import { ANY_METHOD, deltaE, mixRgb, parseColour, skyOf, type Rgb } from "./fields";
import { PHASES, type Phase } from "./farrule";
import { airOf, backHazeOf, hazeOf } from "./haze";
import { STAND_LEDGE, standTop } from "./stand";
import { drawTiles, drawWater } from "./tiles";
// The textured set and the props kit draw the tiles and the props, as they do in the page once feel's file has come (feel's file too:
// on the suite's thread, where this drawing was done until order 68, the files before it had brought it).
import "../alive/ground";
import "../alive/props";
import "./feel";

// For tests only, never imported by the page: the drawing of `render/warning.test.ts` (orders 33 to 44), moved here from the test's own
// file in order 68 so that it runs in workers (`warning.worker.ts`, `workers.ts`) and not on the suite's thread, where a walk through
// stand-in canvases leaves every file after it slower (orders 56, 65). What it draws and measures is as it was; the test asserts on
// what comes back. Named with a dot (`warning.walk.ts`), as the test file is, so `caller` does not count its own functions as who drew.

/** The distance (CIEDE2000) within which a colour reads as the warning red. */
const NEAR = 10;
/** Within this of the warning red a light is noted (and named in the test, or a fault). */
const CLOSE = 12;

type Ink = { hex: string; near: boolean } | null;
/** Each fill colour once, under each haze: its hex as drawn, and whether it is within 10 of the warning red as seen (null: see-through, not counted). */
const INKS = new Map<string, Map<string, Ink>>();
/** The wash over what is drawn now: how far toward the air, and the air (order 34; the page's `pass` with a haze); and its colours (order 35: looked up once a wash, not a key built on every fill). */
const HAZED: { k: number; air: Rgb; inks: Map<string, Ink> } = { k: 0, air: [0, 0, 0], inks: new Map() };
INKS.set("0", HAZED.inks);
function inkOf(style: unknown) {
  if (typeof style !== "string") return null;
  let ink = HAZED.inks.get(style);
  if (ink === undefined) {
    const p = parseColour(style);
    const seen = p && HAZED.k ? mixRgb(p.rgb, HAZED.air, HAZED.k) : p?.rgb;
    ink = !p || !seen || p.a < 0.6 ? null : { hex: `#${p.rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`, near: deltaE(seen, RED) < NEAR };
    HAZED.inks.set(style, ink);
  }
  return ink;
}

/** A view's pixels: whether the fill each was last filled with is near the warning red and counts (a thing he meets), its colour and who drew it. */
function raster(w: number, h: number) {
  const hit = new Int32Array(w * h).fill(-1);
  const found: { hex: string; who: string }[] = [];
  let style: unknown = "#000";
  let mine = true;
  /** While the far layers are drawn (order 43): the area each of their colours fills, under the haze it is drawn with. */
  let tally: Map<string, number> | null = null;
  const base: Record<string, unknown> = {
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    canvas: { width: w, height: h },
    get fillStyle() {
      return style;
    },
    set fillStyle(v: unknown) {
      style = v;
    },
    createLinearGradient: () => ({ addColorStop: () => undefined }),
    fillRect(this: { globalAlpha: number; globalCompositeOperation: string }, x: number, y: number, rw: number, rh: number) {
      if (this.globalAlpha < 0.6 || this.globalCompositeOperation !== "source-over") return;
      const ink = inkOf(style);
      if (!ink) return;
      const x0 = Math.max(0, Math.round(x));
      const x1 = Math.min(w, Math.round(x + rw));
      const y0 = Math.max(0, Math.round(y));
      const y1 = Math.min(h, Math.round(y + rh));
      if (x1 <= x0 || y1 <= y0) return;
      if (tally) {
        const key = `${HAZED.k} ${style}`;
        tally.set(key, (tally.get(key) ?? 0) + (x1 - x0) * (y1 - y0));
      }
      // What covers a pixel with anything not near the red, or not counted, clears it; a counted near-red fill marks it.
      let id = -1;
      if (ink.near && mine) id = found.push({ hex: ink.hex, who: caller() }) - 1;
      for (let yy = y0; yy < y1; yy++) hit.fill(id, yy * w + x0, yy * w + x1);
    }
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  return {
    ctx: base as unknown as CanvasRenderingContext2D,
    /** Whether what is drawn from now on counts (the things he meets) or only covers (the paint on what he stands on). */
    counting(all: boolean) {
      mine = all;
    },
    /** From now on, the far layers' fills are tallied into `t` (null: no longer). */
    tallying(t: Map<string, number> | null) {
      tally = t;
    },
    /** Each colour within 10 of the warning red that counts, its pixels, and who drew it. */
    near() {
      const out = new Map<string, { n: number; who: Set<string> }>();
      for (let i = 0; i < hit.length; i++) {
        if (hit[i] < 0) continue;
        const f = found[hit[i]];
        const o = out.get(f.hex) ?? { n: 0, who: new Set<string>() };
        o.n++;
        o.who.add(f.who);
        out.set(f.hex, o);
      }
      return out;
    }
  };
}
const RED = parseColour(ENEMY.red)!.rgb;

/** Who drew a fill: the first two functions of ours up the stack. */
function caller(): string {
  return (new Error().stack ?? "")
    .split("\n")
    .map((l) => /^\s*at (\S+) \(.*\/(\w+)\.ts:\d+/.exec(l))
    .filter((m): m is RegExpExecArray => !!m && !/^(fillRect|R|S|caller|disc|wdisc|put|drawProp|<anonymous>|forEach|map)$/.test(m[1]) && !m[1].includes("."))
    .slice(0, 2)
    .map((m) => `${m[1]} ${m[2]}`)
    .join(" < ");
}

/** Two rasters drawn on at once: what is drawn once is laid on both, each counting it or only covering with it as it is told. */
function both(a: ReturnType<typeof raster>, b: ReturnType<typeof raster>): CanvasRenderingContext2D {
  const ga = a.ctx as unknown as Record<string, unknown>;
  const gb = b.ctx as unknown as Record<string, unknown>;
  const tee = {
    canvas: ga.canvas,
    fillRect: (x: number, y: number, w: number, h: number) => (a.ctx.fillRect(x, y, w, h), b.ctx.fillRect(x, y, w, h))
  };
  for (const k of ["fillStyle", "globalAlpha", "globalCompositeOperation"])
    Object.defineProperty(tee, k, { get: () => ga[k], set: (v) => ((ga[k] = v), (gb[k] = v)) });
  Object.setPrototypeOf(tee, ANY_METHOD);
  return tee as unknown as CanvasRenderingContext2D;
}

/** A light's colour, its hex and how far it is from the warning red, if within `CLOSE`: worked out once a colour. */
const CLOSE_OF = new Map<string, { key: string; d: number } | null>();
function closeOf(colour: string) {
  let c = CLOSE_OF.get(colour);
  if (c === undefined) {
    const p = parseColour(colour);
    const d = p ? deltaE(p.rgb, RED) : Infinity;
    CLOSE_OF.set(colour, (c = p && d < CLOSE ? { key: `#${p.rgb.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`, d } : null));
  }
  return c;
}

type Most = Map<string, { n: number; at: string; who: Set<string> }>;
/** The lights a level registers within `CLOSE` of the warning red: by colour, how far off, and how many places register one. */
type Lit = Map<string, { d: number; n: number }>;

/**
 * Every view of a level by day, walked once for both tests (order 35; each walked it on its own before): the most pixels a
 * near-red colour of its harmless things fills in one, and who drew it (`things`); and (order 34) the same of the scenery and
 * the ground behind and under what he meets, washed by its layer's haze, what he meets only covering it (`scenery`). What he
 * meets is drawn once, onto both.
 */
function nearRed(def: LevelDef): { things: Most; scenery: Most; lights: Lit; far: Map<string, number> } {
  const play = newPlay(def, {});
  const map = play.map;
  const sky = skyOf(def, "day");
  const was = { ...view, g: ctx() };
  Object.assign(view, { w: 320, h: 200, k: 1, reduced: true });
  const v: View = { sky, t: 0, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: 0, y: 0 }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
  const art = def.art;
  const most = { things: new Map() as Most, scenery: new Map() as Most, lights: new Map() as Lit, far: new Map<string, number>() };
  const horizon = map.height - 4 * TILE - 34;
  const haze = hazeOf(def);
  const air = parseColour(airOf(def, "day"))!.rgb;
  const wash = (k: number) => {
    const key = k ? `${k}|${air.join()}` : "0";
    let inks = INKS.get(key);
    if (!inks) INKS.set(key, (inks = new Map()));
    Object.assign(HAZED, { k, air, inks });
  };
  const add = (into: Most, r: ReturnType<typeof raster>, at: string) => {
    for (const [c, o] of r.near()) {
      const m = into.get(c) ?? { n: 0, at: "", who: new Set<string>() };
      if (o.n > m.n) Object.assign(m, { n: o.n, at });
      for (const w of o.who) m.who.add(w);
      into.set(c, m);
    }
  };
  try {
    for (let y = -view.h; y < map.height + view.h / 2; y += view.h)
      for (let x = 0; x < map.width; x += view.w) {
        Object.assign(view, { camX: x, camXf: x, camY: y, camYf: y });
        v.him = { x: x + view.w / 2, y: y + view.h / 2 };
        const behind = raster(view.w, view.h);
        const met = raster(view.w, view.h);
        // The sky, then the far layers, the street's backdrop, the water and the tiles, as the page's passes draw them
        // (`main.ts`, `render/haze.ts`): each washed toward the air by its haze.
        target(behind.ctx);
        behind.counting(false);
        drawSky(sky, 0, horizon);
        behind.counting(true);
        const far = new Map<string, number>();
        behind.tallying(far);
        wash(haze[0]);
        art.far?.(v);
        wash(haze[1]);
        art.mid?.(v);
        wash(haze[2]);
        art.near?.(v);
        behind.tallying(null);
        for (const [k, n] of far) most.far.set(k, Math.max(most.far.get(k) ?? 0, n));
        wash(backHazeOf(def));
        art.back(v);
        wash(0);
        drawWater(map, 0);
        drawTiles(map, art, sky, def.underground);
        // The things he meets, as the page draws them at the start (`drawThings` in main.ts), what is in front, and the paint:
        // counted on their own; over the scenery they only cover it. (The props of the street's backdrop are held piece by piece
        // in `alive/props.test.ts`.)
        target(both(behind, met));
        behind.counting(false);
        met.counting(true);
        def.carriers.forEach((d, i) => {
          if (!carrierShown(d, 0)) return;
          const at = carrierDrawn(d, 0, 1);
          if (art.carrier) art.carrier(i, at, v);
          else drawCarrier(d, 0, 1, sky.snow, STAND_LEDGE);
        });
        def.timed.forEach((l, i) => (art.timed ? art.timed(i, v) : drawTimed(l, 0, sky.snow, STAND_LEDGE)));
        play.cannons.forEach((l, i) => art.cannon?.(i, l, -999, play.firedAt[i], v));
        play.drums.forEach((l, i) => art.drum?.(i, l, play.drummedAt[i], v));
        play.flags.forEach((f, i) => art.flag?.(i, f, null, v) || drawCheckpoint(f, null, 0));
        art.front?.(v);
        met.counting(false);
        def.carriers.forEach((d) => carrierShown(d, 0) && standTop(carrierDrawn(d, 0, 1).x, carrierDrawn(d, 0, 1).y, d.w, "moves", false, 0));
        def.timed.forEach((l) => timedPhase(0, l) !== "off" && standTop(l.x, l.y, l.w, "gives", false));
        // The lights the view registered, by their own colour (a lamp's yellow or a window's when they have none).
        for (const l of lights) {
          const c = l.color && closeOf(l.color);
          if (!c) continue;
          const had = most.lights.get(c.key) ?? most.lights.set(c.key, { d: c.d, n: 0 }).get(c.key)!;
          had.n++;
        }
        lights.length = 0;
        add(most.scenery, behind, `${x},${y}`);
        add(most.things, met, `${x},${y}`);
      }
  } finally {
    wash(0);
    target(was.g);
    Object.assign(view, { w: was.w, h: was.h, k: was.k, camX: was.camX, camY: was.camY, camXf: was.camXf, camYf: was.camYf, reduced: was.reduced });
  }
  return most;
}

/** A scene by its name: a level, the encore, the line map with line 1 only or with every rune. */
export async function sceneOf(id: string): Promise<LevelDef> {
  const all: Progress = { ...fresh(), cleared: [...ORDER], best: Object.fromEntries(ORDER.map((i) => [i, 60000])) };
  if (id === "kart") return kartDef(fresh(), kartArt);
  if (id === "kart (every rune)") return kartDef(all, kartArt);
  return loadLevel(id);
}

/** One scene's walk, as lists (a worker hands it back so). */
export interface Walked {
  things: [string, { n: number; at: string; who: string[] }][];
  scenery: [string, { n: number; at: string; who: string[] }][];
  lights: [string, { d: number; n: number }][];
  far: [string, number][];
}
const listed = (m: Most) => [...m].map(([c, o]) => [c, { n: o.n, at: o.at, who: [...o.who] }] as [string, { n: number; at: string; who: string[] }]);

/**
 * Whether a scene's far, mid and near layers draw differently under another sky than by day (order 44): its three far layers drawn at five
 * places along it under each sky, their fills and copies recorded call by call. The phases that differ.
 */
function skiesDiffer(def: LevelDef): string[] {
  const wrong: string[] = [];
  const map = newPlay(def, {}).map;
  const was = { ...view, g: ctx() };
  const record = (phase: Phase) => {
    const calls: string[] = [];
    let style: unknown = "#000";
    const g: Record<string, unknown> = {
      globalAlpha: 1,
      globalCompositeOperation: "source-over",
      canvas: { width: 320, height: 200 },
      get fillStyle() {
        return style;
      },
      set fillStyle(v: unknown) {
        style = v;
      },
      createLinearGradient: () => ({ addColorStop: () => undefined }),
      fillRect: (x: number, y: number, w: number, h: number) => calls.push(`${String(style)} ${x},${y},${w},${h}`),
      drawImage: (_i: unknown, ...a: number[]) => calls.push(`copy ${a.join(",")}`)
    };
    Object.setPrototypeOf(g, ANY_METHOD);
    const sky = skyOf(def, phase);
    const v: View = { sky, t: 0, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: 0, y: 0 }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
    try {
      Object.assign(view, { w: 320, h: 200, k: 1, reduced: true });
      target(g as unknown as CanvasRenderingContext2D);
      for (let i = 0; i < 5; i++) {
        const x = Math.round(((map.width - 320) * i) / 4);
        const y = Math.round(map.height / 2 - 100);
        Object.assign(view, { camX: x, camXf: x, camY: y, camYf: y });
        v.him = { x: x + 160, y: y + 100 };
        def.art.far?.(v);
        def.art.mid?.(v);
        def.art.near?.(v);
        lights.length = 0;
      }
    } finally {
      target(was.g);
      Object.assign(view, { w: was.w, h: was.h, k: was.k, camX: was.camX, camY: was.camY, camXf: was.camXf, camYf: was.camYf, reduced: was.reduced });
    }
    return calls.join("\n");
  };
  const day = record("day");
  for (const phase of PHASES) if (phase !== "day" && record(phase) !== day) wrong.push(phase);
  return wrong;
}

export type WarningJob = { part: "walk" | "skies"; id: string };
export async function warningJob(job: WarningJob): Promise<Walked | string[]> {
  const def = await sceneOf(job.id);
  if (job.part === "skies") return skiesDiffer(def);
  const w = nearRed(def);
  return { things: listed(w.things), scenery: listed(w.scenery), lights: [...w.lights], far: [...w.far] };
}
