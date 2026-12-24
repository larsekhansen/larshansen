import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { ORDER } from "../levels/index";
import { LINE_Y, STATIONS, stationX } from "../levels/kart";
import * as ROUTES from "../levels/routes";
import type { LevelDef } from "../levels/types";
import { FAR_VIEW_H } from "../render/backdrop";
import { ANY_METHOD } from "../render/fields";
import { airOf } from "../render/haze";
import { DPR, SKIES, framed, rgbaOf, viewOf, type Place } from "../render/uprightframe";
import { LANGKAIA_AIR, drawAirBack, drawAirFar, drawAirMid, drawAirNear } from "./air";
import { LANGKAIA_BAND, drawBand } from "./band";
import { BETWEEN, LANGKAIA_BETWEEN, drawBetween } from "./between";
import { FORE, FORE_SPEED, FORE_WIDTH } from "./fore";
import { invasion } from "./invasion";
import { drawLangkaiaAnswers } from "./langkaiaanswers";
import { LANGKAIA_MID, MID, drawMidground } from "./midground";
import { SPEEDS, speedKey, type SpeedKey } from "./speeds";
import { snowBehind } from "./upright";
import "./ground";
import "./props";

// Order 103 (V5.1-3, ADR 0085): the distinct speeds that carry something on the screen, counted for a level at a size, along its scripted
// route (`alive/speeds.test.ts`). Each canvas the page draws a level on is drawn here as the page draws it (`render` and `farPass` in
// main.ts), into a canvas that keeps only how much of each pixel is covered; then again one speed at a time (`alive/speeds.ts`: what moves
// at a speed of its own asks before it is drawn), and a speed counts where it covers `SEEN` pixels or more that nothing nearer covers. A
// canvas's own speed is what it draws held to its own speed; a receding plane is one speed. Upright the tall sky (`art.sky`) counts the
// speeds it draws at; the kit's own sky behind it (its gradient, its clouds and stars drifting) does not, on either screen, as order 81
// counted. The things in front (order 23, `alive/fore.ts`) count where one is on the screen. What moves on its own clock is drawn where
// the route's clock has it; its share of the camera is what is counted.

/** The fewest pixels a speed must show, nothing nearer over them, to carry something on the screen at a place. */
export const SEEN = 16;
/** The places along the route a level is counted at. */
export const AT = 12;
/** The two screens: on its side and upright, as a phone at a pixel ratio of 3 shows them. */
export const SCREENS: { name: "side" | "upright"; w: number; h: number }[] = [
  { name: "side", w: 844, h: 390 },
  { name: "upright", w: 390, h: 844 }
];

/** A canvas that keeps only how much of each pixel is covered (0 to 1), from rectangles: the tests draw every piece as rectangles. */
function coverage(w: number, h: number) {
  const al = new Float32Array(w * h);
  let style: unknown = "#000";
  let tx = 0;
  let ty = 0;
  const stack: { tx: number; ty: number; a: number; style: unknown }[] = [];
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
    setTransform(_a: number, _b: number, _c: number, _d: number, e: number, f: number) {
      tx = e;
      ty = f;
    },
    translate(x: number, y: number) {
      tx += x;
      ty += y;
    },
    save(this: { globalAlpha: number }) {
      stack.push({ tx, ty, a: this.globalAlpha, style });
    },
    restore(this: { globalAlpha: number }) {
      const s = stack.pop();
      if (s) ({ tx, ty, a: this.globalAlpha, style } = s);
    },
    createLinearGradient: () => ({ addColorStop: () => undefined, opaque: true }),
    createRadialGradient: () => ({ addColorStop: () => undefined, opaque: true }),
    fillRect(this: { globalAlpha: number; globalCompositeOperation: string }, x: number, y: number, rw: number, rh: number) {
      if (this.globalCompositeOperation !== "source-over") return;
      const x0 = Math.max(0, Math.round(x + tx));
      const x1 = Math.min(w, Math.round(x + tx + rw));
      const y0 = Math.max(0, Math.round(y + ty));
      const y1 = Math.min(h, Math.round(y + ty + rh));
      if (x1 <= x0 || y1 <= y0) return;
      const solid = typeof style === "string" ? rgbaOf(style) : null;
      const sa = (solid ? solid[3] : typeof style === "object" && style ? 1 : 0) * this.globalAlpha;
      if (sa <= 0) return;
      if (sa >= 1) for (let yy = y0; yy < y1; yy++) al.fill(1, yy * w + x0, yy * w + x1);
      else for (let yy = y0; yy < y1; yy++) for (let j = yy * w + x0, e = yy * w + x1; j < e; j++) al[j] = sa + al[j] * (1 - sa);
    }
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  return { ctx: base as unknown as CanvasRenderingContext2D, al };
}

/** Places along a level's scripted route where he stands on the ground, so many of them (or so many for its length in steps) spread evenly along it, and the play they were found in. */
export function routeAt(id: string, def: LevelDef, many: number | ((steps: number) => number) = AT): { play: Play; at: Place[] } {
  if (def.id === "kart") {
    // The line map has no route: a walk along it at his running pace, from the door Hjem to the last station (order 126).
    const [from, to] = [3 * TILE, stationX(STATIONS.length - 1)];
    const steps = Math.round((to - from) / 1.5);
    const n = typeof many === "number" ? many : many(steps);
    const play = newPlay(def, {});
    const at = Array.from({ length: n }, (_, i) => ({ name: `${i + 1} of ${n}`, x: from + Math.round((i * (to - from)) / (n - 1)), y: LINE_Y - 16, t: Math.round((i * steps) / (n - 1)) }));
    return { play, at };
  }
  const i0 = ORDER.indexOf(id);
  const p = newPlay(def, { pole: id === "encore" || i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: id === "encore" || def.rune > 10 });
  const route = (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
  const pilot = autopilot(route);
  const track: Place[] = [];
  for (let s = 0; s < 60 * 400 && p.runeAt === null; s++) {
    const k = pilot(p);
    if (!k) break;
    stepPlay(p, k);
    if (p.body.onGround && s % 4 === 0) track.push({ name: "", x: p.body.x, y: p.body.y, t: p.t });
    if (def.boss?.ends && p.boss && def.boss.ends(p.boss.state)) break;
  }
  const n = typeof many === "number" ? many : many(track[track.length - 1].t - track[0].t);
  const at = Array.from({ length: n }, (_, i) => ({ ...track[Math.round((i * (track.length - 1)) / (n - 1))], name: `${i + 1} of ${n}` }));
  const fresh = newPlay(def, { pole: id === "encore" || i0 > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: id === "encore" || def.rune > 10 });
  return { play: fresh, at };
}

/** One canvas's drawing in a frame, as the page draws it: its speed (the canvas's share of the camera's; null for the sky's) and its shift. */
interface Pass {
  name: string;
  speed: number | null;
  shift: number;
  draw: () => void;
}

/** The passes of a frame at a place, far to near, as `render` in main.ts draws them (what moves, him and the words left out). */
export function passesAt(id: string, def: LevelDef, play: Play, at: Place, upright: boolean, top: number): Pass[] {
  const art = def.art;
  const sky = SKIES[SKIES.length - 1].sky(def);
  const him = { x: at.x + PLAYER.w / 2, y: at.y + PLAYER.h / 2 };
  const v = viewOf(sky, at.t, him);
  const dy = view.h > view.w && view.h > FAR_VIEW_H && !def.underground ? Math.max(0, Math.round(him.y - view.camYf - FAR_VIEW_H / 2)) : 0;
  const air = def.art.air ?? (id === "langkaia" ? LANGKAIA_AIR : undefined);
  const colour = airOf(def, sky.phase);
  const mid = def.art.midground ?? (id === "langkaia" ? LANGKAIA_MID : undefined);
  const band = def.art.band ?? (id === "langkaia" ? LANGKAIA_BAND : undefined);
  const between = def.art.between ?? (id === "langkaia" ? LANGKAIA_BETWEEN : undefined);
  const out: Pass[] = [];
  if (upright && art.sky) out.push({ name: "the tall sky", speed: null, shift: 0, draw: () => art.sky!(v, top) });
  if (art.far) out.push({ name: "far", speed: 0.12, shift: dy, draw: () => art.far!(v) });
  if (art.mid) out.push({ name: "mid", speed: 0.2, shift: dy, draw: () => art.mid!(v) });
  if (art.near) out.push({ name: "near", speed: 0.4, shift: dy, draw: () => art.near!(v) });
  out.push({
    name: "the mid-ground",
    speed: MID,
    shift: dy,
    draw: () => {
      if (air) drawAirFar(def, air, play.map, at.t, colour);
      if (mid) drawMidground(def, mid, play.map, def.art.ground(0).top);
      if (air) drawAirMid(def, air, mid, play.map, at.t, colour);
    }
  });
  if (between) out.push({ name: "between", speed: BETWEEN, shift: dy, draw: () => drawBetween(def, between, play.map, sky.phase) });
  out.push({
    name: "the street's backdrop",
    speed: 1,
    shift: 0,
    draw: () => {
      art.back(v);
      invasion(id, at.t);
      if (air) drawAirBack(air, at.t);
      if (id === "langkaia") drawLangkaiaAnswers(at.t);
      if (upright && sky.snow) snowBehind(v);
    }
  });
  // The lane's tiles and water, and the ground under the map's foot: the street's own speed, and what hides what is behind it. Each
  // tile as a square it covers (the tiles as the page textures them cost a tenth of a second a place here; ramps and boards are left out).
  out.push({
    name: "the street",
    speed: 1,
    shift: 0,
    draw: () => {
      const g = ctxNow();
      const map = play.map;
      g.fillStyle = "#000";
      const c0 = Math.max(0, Math.floor(view.camX / TILE));
      const c1 = Math.min(map.cols - 1, Math.floor((view.camX + view.w) / TILE));
      const r0 = Math.max(0, Math.floor(view.camY / TILE));
      const r1 = Math.min(map.rows - 1, Math.floor((view.camY + view.h) / TILE));
      for (let r = r0; r <= r1; r++)
        for (let c = c0; c <= c1; c++) if (map.isSolid(c, r) || map.isWater(c, r)) g.fillRect(c * TILE - view.camX, r * TILE - view.camY, TILE, TILE);
      if (upright && art.under) g.fillRect(0, map.height - view.camY, view.w, view.h);
    }
  });
  out.push({ name: "the band", speed: 1.5, shift: 0, draw: () => {
    const feet = Math.round(at.y + PLAYER.h - view.camYf);
    if (band) drawBand(ctxNow(), id, band, play.map, play, colour, feet, 0, []);
    if (air?.near) drawAirNear(air, play, sky.phase, colour, []);
  } });
  return out;
}
let current: CanvasRenderingContext2D | null = null;
const ctxNow = () => current!;

/** What a pass covers, drawn with the speeds filter as it is set. */
function cover(p: Pass): Float32Array {
  const c = coverage(view.w, view.h);
  lights.length = 0;
  target(c.ctx);
  current = c.ctx;
  view.camY += p.shift;
  view.camYf += p.shift;
  c.ctx.setTransform(1, 0, 0, 1, 0, p.shift);
  try {
    p.draw();
  } finally {
    view.camY -= p.shift;
    view.camYf -= p.shift;
  }
  return c.al;
}

/** The speeds a level carries on a screen: each speed's key, and at how many of the places along the route it carried something. */
export interface Counted {
  /** Speed (or plane) to the places it was seen at. */
  seen: Map<SpeedKey, number>;
  /** How many places were looked at. */
  places: number;
  /** The keys the tall sky carried (upright), for the table. */
  sky: Set<SpeedKey>;
}

/** Counts the speeds of a level on a screen `w` x `h`, at `AT` places along its route. */
export function countSpeeds(id: string, def: LevelDef, play: Play, at: Place[], w: number, h: number): Counted {
  const was = { ...view };
  const seen = new Map<SpeedKey, number>();
  const sky = new Set<SpeedKey>();
  try {
    for (const pl of at) {
      const { v, cam, top } = framed(play, pl, w, h);
      Object.assign(view, { w: v.w, h: v.h, k: v.k, dpr: DPR, camX: Math.round(cam.x), camXf: cam.x, camY: Math.round(cam.y), camYf: cam.y, reduced: false });
      const passes = passesAt(id, def, play, pl, h > w, top);
      // Each drawn whole once, listening for the speeds it asks for.
      const asked: Set<SpeedKey>[] = [];
      const whole: Float32Array[] = [];
      for (const p of passes) {
        SPEEDS.asked = new Set();
        SPEEDS.only = null;
        whole.push(cover(p));
        asked.push(SPEEDS.asked);
        SPEEDS.asked = null;
      }
      // What is covered by something nearer, for each pass: the nearer passes' covered pixels.
      const here = new Set<SpeedKey>();
      const n = view.w * view.h;
      const front = new Uint8Array(n);
      for (let i = passes.length - 1; i >= 0; i--) {
        const p = passes[i];
        const keys = new Set<SpeedKey>(asked[i]);
        if (p.speed !== null) keys.add(speedKey(p.speed));
        for (const k of keys) {
          if (here.has(k) && p.speed !== null) continue;
          // A pass that asked for no speed but its own is all its own speed: what it drew whole is what that speed draws.
          let a = whole[i];
          if (keys.size > 1) {
            SPEEDS.only = k;
            a = cover(p);
            SPEEDS.only = null;
          }
          let shown = 0;
          for (let j = 0; j < n && shown < SEEN; j++) if (a[j] > 0.1 && !front[j]) shown++;
          if (shown >= SEEN) {
            here.add(k);
            if (p.speed === null) sky.add(k);
          }
        }
        const al = whole[i];
        for (let j = 0; j < n; j++) if (al[j] >= 0.99) front[j] = 1;
      }
      // The things in front (order 23) where one is on the screen, at their speed.
      const mid = view.camXf + view.w / 2;
      if ((FORE[id] ?? []).some((f) => {
        const sx = (f.x - mid) * FORE_SPEED + view.w / 2;
        const fw = FORE_WIDTH[f.kind];
        return sx > -fw / 2 && sx < view.w + fw / 2;
      }))
        here.add(speedKey(FORE_SPEED));
      for (const k of here) seen.set(k, (seen.get(k) ?? 0) + 1);
    }
  } finally {
    SPEEDS.only = null;
    SPEEDS.asked = null;
    Object.assign(view, was);
  }
  return { seen, places: at.length, sky };
}

/** The count of a level's speeds over its places: those seen anywhere, and those seen at half its places or more ("most of the level"). */
export function tally(c: Counted): { anywhere: SpeedKey[]; most: SpeedKey[] } {
  const order = (a: SpeedKey, b: SpeedKey) => (typeof a === "number" ? a : Number(String(a).split(" ")[1]) + 0.0001) - (typeof b === "number" ? b : Number(String(b).split(" ")[1]) + 0.0001);
  const anywhere = [...c.seen.keys()].sort(order);
  const most = anywhere.filter((k) => c.seen.get(k)! * 2 >= c.places);
  return { anywhere, most };
}
