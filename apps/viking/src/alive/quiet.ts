import { carrierDrawn, carrierShown, drawCarrier } from "@larshansen/pixelkit/carrier";
import { drawCheckpoint } from "@larshansen/pixelkit/checkpoint";
import { TILE } from "@larshansen/pixelkit/config";
import { skyFor, type Sky } from "@larshansen/pixelkit/oslo";
import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import { drawTimed } from "@larshansen/pixelkit/timed";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { ORDER } from "../levels/index";
import type { LevelDef, View } from "../levels/types";
import { ANY_METHOD, NO_METHOD } from "../render/fields";
import { LOOKS } from "../render/pickups";
import { STAND_LEDGE } from "../render/stand";
import { drawTiles, drawWater } from "../render/tiles";
import { answersOf, resetAnswers, type Answer } from "./answers";
import { invasion } from "./invasion";
import { drawLangkaiaAnswers } from "./langkaiaanswers";

// For the tests and the tools only, never imported by the page (order 66): the quietest stretch of a level, as order 54's census
// measured it and with what order 66 added. Along the level's scripted route, a world tile column (16 pixels) is alive when
//  - something there answers him: an answer of the props kit's where it stands (`alive/answers.ts`), or the level's own drawing
//    on the street that changes with where he is (Østensjøvannet's mist, a bell he rings);
//  - something there lives by itself on the street: what the backdrop, the invaders' scenery, the water, the tiles, the flags,
//    the carriers, the ledges on a beat or what is in front draw differently as the clock runs (water, smoke, flames, reeds, a
//    crowd's flags, a moose walking), or a light lit there after dark under the level's own sky;
//  - (order 66) an enemy is there alive, a sheep, the troll or a boss, or something thrown, at any step of the route; or the
//    level's own sky snows (weather over all of it).
// The longest run of route columns with none of it is the level's quietest stretch. A level's far layers and sky are left out (as
// far off as the sky, they live over every level). The drawing is as a browser draws it (kept pieces made once and copied, through
// a stand-in document whose canvases draw nothing), at views 320 x 200 laid along the route at his height; every path is noted with a
// fingerprint per tile column at a few steps of the clock (him far away) and with him at three places of the view (the clock held).

/** What makes a column alive, by name: the paths of the street's drawing, and what order 66 adds. */
export type Why = "back" | "invasion" | "water" | "tiles" | "front" | "flags" | "things" | "lit" | "answer" | "enemy" | "weather";

export interface Quiet {
  level: string;
  /** The route's first and last tile column. */
  walk: [number, number];
  /** Every alive column of the walk, and what makes it so. */
  alive: Map<number, Set<Why>>;
  /** The longest run of quiet columns: its first and last column and its length (0 where there is none). */
  longest: { from: number; to: number; len: number };
  /** The first step at which the route reaches each column of the walk (for seconds along it). */
  reached: Map<number, number>;
}

/** The steps of the clock after the first at which the drawing is asked again (him far away): what changes in any of them lives. */
export const LIFE_STEPS = [4, 20, 90, 240];
/** Where he is put in a view for what answers him: these shares of its width, at the route's height. */
const SPOTS = [0.25, 0.5, 0.75];
/** A view's size. */
const W = 320;
const H = 200;
/**
 * What a level draws that follows him and is his own, not an answer of the place: Korketrekkeren's sledge under him (drawn in front,
 * where he is).
 */
const HIS_OWN: Record<string, Why[]> = { korketrekkeren: ["front"] };

/** The columns an answer of the props kit stands over (where it answers him). */
export function answerColumns(a: Answer): number[] {
  const s = new Set<number>();
  const add = (x0: number, x1: number) => {
    for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 0.001) / TILE); c++) s.add(c);
  };
  if (a.kind === "shed") add(a.x, a.x + a.w);
  else if (a.kind === "flock" || a.kind === "paddle") for (const b of a.at) add(b.x - 4, b.x + 4);
  else if (a.kind === "stems") for (const t of a.at) add(t.x - 4, t.x + 4);
  else if (a.kind === "prints") add(a.x0, a.x1);
  else if (a.kind === "ripple" || a.kind === "rope") for (const sp of a.spans) add(sp.x0, sp.x1);
  else if (a.kind === "cheer") add(a.x0, a.x0 + a.n * a.pitch);
  return [...s].sort((x, y) => x - y);
}

/** A level's own sky as the page has it: a pinned one (winter's day with its snow), or the day for one that follows the clock. */
const ownSky = (def: LevelDef): Sky => skyFor(def.sky ? new Date(2026, 0, 15, 12) : new Date(2026, 5, 15, 12), def.sky ?? "day");

/** The longest run of quiet columns from `first` to `last`. */
export function longestQuiet(first: number, last: number, alive: (c: number) => boolean) {
  let best = { from: 0, to: -1, len: 0 };
  let run = 0;
  for (let c = first; c <= last + 1; c++) {
    if (c <= last && !alive(c)) run++;
    else {
      if (run > best.len) best = { from: c - run, to: c - 1, len: run };
      run = 0;
    }
  }
  return best;
}

/**
 * The quietest stretch of a level along its route (`route`: its scripted route; the encore's included). Where the level's own sky snows
 * every column is alive by its weather and the street is not drawn, unless `whole` asks for it (a tool's count beneath the weather).
 */
export function quietOf(def: LevelDef, route: Move[], whole = false): Quiet {
  const opts = { pole: def.id === "encore" || ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.id === "encore" || def.rune > 10 };
  const alive = new Map<number, Set<Why>>();
  const mark = (c: number, why: Why) => {
    const s = alive.get(c);
    if (s) s.add(why);
    else alive.set(c, new Set([why]));
  };
  const span = (x0: number, x1: number, why: Why) => {
    for (let c = Math.floor(x0 / TILE); c <= Math.floor((x1 - 0.001) / TILE); c++) mark(c, why);
  };

  // The route: where he goes (the first height at each column), and every enemy, sheep, troll, boss and thing thrown on the way.
  const p = newPlay(def, opts);
  const pilot = autopilot(route);
  const ys = new Map<number, number>();
  const reached = new Map<number, number>();
  for (let s = 0; s < 60 * 300 && p.runeAt === null; s++) {
    const c = Math.floor((p.body.x + 5) / TILE);
    if (!ys.has(c)) ys.set(c, p.body.y), reached.set(c, p.t);
    const keys = pilot(p);
    if (!keys) break;
    stepPlay(p, keys);
    for (const e of p.enemies) if (e.alive) span(e.x - e.w / 2, e.x + e.w / 2, "enemy");
    for (const sh of p.sheep) span(sh.x - 6, sh.x + 6, "enemy");
    for (const sh of p.shots) mark(Math.floor(sh.x / TILE), "enemy");
    if (p.troll) span(p.troll.x - 12, p.troll.x + 12, "enemy");
    const bs = p.boss?.state as { x?: unknown } | undefined;
    if (bs && typeof bs.x === "number") span(bs.x - 16, bs.x + 16, "enemy");
  }
  const first = Math.min(...ys.keys());
  const last = Math.max(...ys.keys());
  const yAt = (c: number) => {
    for (let d = 0; d < 400; d++) {
      if (ys.has(c - d)) return ys.get(c - d)!;
      if (ys.has(c + d)) return ys.get(c + d)!;
    }
    return p.map.height - 6 * TILE;
  };

  // What answers him from the props kit, where it stands; weather.
  for (const a of answersOf(def.id)) for (const c of answerColumns(a)) mark(c, "answer");
  const sky = ownSky(def);
  if (sky.snow) for (let c = first; c <= last; c++) mark(c, "weather");

  // The street's drawing, as a browser draws it.
  const fresh = newPlay(def, opts);
  const map = fresh.map;
  const art = def.art;
  const v: View = { sky, t: 0, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: -99999, y: -99999 }, flourish: null, facing: 1, troll: fresh.troll, flags: fresh.flags.map((f) => ({ ...f, raisedAt: null })), enemies: [], boss: fresh.boss?.state ?? null, cleared: [], runeAt: null, grounds: fresh.grounds?.state ?? null };
  // Where he is, noted when a drawing asks for it: a path that never asked cannot answer him, and is not drawn again with him moved.
  let him = v.him;
  let asked = false;
  Object.defineProperty(v, "him", {
    get: () => ((asked = true), him),
    set: (h: { x: number; y: number }) => void (him = h)
  });
  const paths: [Why, (t: number) => void][] = [
    ["back", () => art.back(v)],
    ["invasion", (t) => (invasion(def.id, t), def.id === "langkaia" ? drawLangkaiaAnswers(t) : undefined)],
    ["water", (t) => drawWater(map, t)],
    ["tiles", () => drawTiles(map, art, sky, def.underground)],
    ["front", () => art.front?.(v)],
    ["flags", (t) => fresh.flags.forEach((f, i) => void (art.flag?.(i, f, null, v) || (LOOKS.flag ? LOOKS.flag(f, null, t, def.id) : drawCheckpoint(f, null, t))))],
    [
      "things",
      (t) => {
        def.carriers.forEach((d, i) => carrierShown(d, t) && (art.carrier ? art.carrier(i, carrierDrawn(d, t, 1), v) : drawCarrier(d, t, 1, sky.snow, STAND_LEDGE)));
        def.timed.forEach((l, i) => (art.timed ? art.timed(i, v) : drawTimed(l, t, sky.snow, STAND_LEDGE)));
      }
    ]
  ];
  const own = HIS_OWN[def.id] ?? [];
  const g = globalThis as { document?: unknown };
  const was = { document: g.document, view: { ...view }, ctx: ctx() };
  const canvases = new WeakMap<object, number>();
  let made = 0;
  const NOWHERE = Object.setPrototypeOf({ canvas: { width: 4096, height: 4096 } }, NO_METHOD);
  g.document = {
    createElement: () => {
      const c = { width: 0, height: 0, getContext: () => NOWHERE };
      canvases.set(c, ++made);
      return c;
    }
  };
  const styles = new Map<unknown, number>();
  const styleId = (s: unknown) => {
    let k = styles.get(s);
    if (k === undefined) styles.set(s, (k = styles.size + 1));
    return k;
  };
  // One drawing of a path into a fingerprint per world column.
  let prints = new Map<number, number>();
  let style: unknown = "#000";
  const add = (x: number, w: number, h: number) => {
    const c0 = Math.max(Math.floor((x + view.camX) / TILE), Math.floor(view.camX / TILE) - 1);
    const c1 = Math.min(Math.floor((x + Math.max(1, w) - 1 + view.camX) / TILE), Math.floor((view.camX + W) / TILE) + 1);
    for (let c = c0; c <= c1; c++) prints.set(c, Math.imul((prints.get(c) ?? 0x811c9dc5) ^ h, 16777619) >>> 0);
  };
  const mix = (...n: number[]) => {
    let h = 0x811c9dc5;
    for (const v2 of n) h = Math.imul(h ^ (Math.round(v2 * 16) | 0), 16777619);
    return h >>> 0;
  };
  const rec = {
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    canvas: { width: W, height: H },
    get fillStyle() {
      return style;
    },
    set fillStyle(s: unknown) {
      style = s;
    },
    createLinearGradient: () => ({ addColorStop: () => undefined }),
    createRadialGradient: () => ({ addColorStop: () => undefined }),
    fillRect(this: { globalAlpha: number }, x: number, y: number, w: number, h: number) {
      add(x, w, mix(1, styleId(style), this.globalAlpha, x, y, w, h));
    },
    drawImage(this: { globalAlpha: number }, src: object, ...a: number[]) {
      const d = a.length >= 8 ? 4 : 0;
      const w = a.length >= 8 ? a[6] : a.length >= 4 ? a[2] : ((src as { width?: number })?.width ?? 1);
      add(a[d], w, mix(2, canvases.get(src) ?? -1, this.globalAlpha, ...a));
    },
    fillText(this: { globalAlpha: number }, text: string, x: number, y: number) {
      add(x, 8, mix(3, styleId(text), styleId(style), this.globalAlpha, x, y));
    }
  };
  Object.setPrototypeOf(rec, ANY_METHOD);
  const draw = (path: (t: number) => void, t: number, him: { x: number; y: number }) => {
    prints = new Map();
    v.t = t;
    v.him = him;
    target(rec as unknown as CanvasRenderingContext2D);
    path(t);
    return prints;
  };
  const differ = (a: Map<number, number>, b: Map<number, number>, out: Set<number>) => {
    for (const [c, h] of a) if (b.get(c) !== h) out.add(c);
    for (const c of b.keys()) if (!a.has(c)) out.add(c);
  };
  try {
    if (sky.snow && !whole) return done();
    resetAnswers(def.id);
    Object.assign(view, { w: W, h: H, k: 1, reduced: false });
    for (let x = 0; x < map.width; x += W / 2) {
      const c = Math.floor(x / TILE);
      const y = yAt(c);
      view.camX = view.camXf = Math.max(0, Math.min(map.width - W, Math.round(x - W / 2)));
      view.camY = view.camYf = Math.round(y - (H * 2) / 3);
      const t0 = 900 + ((c * 37) % 600);
      const far = { x: -99999, y: -99999 };
      const inView = (col: number) => col >= Math.floor(view.camX / TILE) && col <= Math.floor((view.camX + W) / TILE);
      for (const [why, path] of paths) {
        // The tiles are drawn from the map and the sky alone, neither the clock nor where he is: only what they light after dark.
        if (why === "tiles" && sky.phase === "day") continue;
        // Lives: him far away, the clock running. A drawing that made a kept piece (a canvas) is drawn again, as the page copies it after.
        lights.length = 0;
        asked = false;
        const made0 = made;
        let base = draw(path, t0, far);
        if (made !== made0) {
          lights.length = 0;
          asked = false;
          base = draw(path, t0, far);
        }
        // Lights after dark there, under the level's own sky (the paths that light the street: not its flags or carriers).
        if (sky.phase !== "day" && why !== "flags" && why !== "things")
          for (const l of lights) if (l.kind !== "pool") for (let cc = Math.floor(l.x / TILE); cc <= Math.floor((l.x + l.w - 1) / TILE); cc++) if (inView(cc)) mark(cc, "lit");
        lights.length = 0;
        if (why === "tiles") continue;
        const moved = new Set<number>();
        for (const k of LIFE_STEPS) differ(base, draw(path, t0 + k, far), moved);
        for (const col of moved) mark(col, why);
        // Answers him: the clock held, him at three places of the view; the street's paths but his own things.
        if (own.includes(why) || !asked) continue;
        const changed = new Set<number>();
        for (const f of SPOTS) differ(base, draw(path, t0, { x: view.camX + W * f, y: y + 7 }), changed);
        for (const col of changed) mark(col, "answer");
      }
      lights.length = 0;
    }
  } finally {
    lights.length = 0;
    Object.assign(view, was.view);
    target(was.ctx);
    if (was.document === undefined) delete g.document;
    else g.document = was.document;
  }
  return done();

  function done(): Quiet {
    const inWalk = new Map([...alive].filter(([c]) => c >= first && c <= last).sort((a, b) => a[0] - b[0]));
    return { level: def.id, walk: [first, last], alive: inWalk, longest: longestQuiet(first, last, (c) => inWalk.has(c)), reached };
  }
}
