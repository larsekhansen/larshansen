import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { ctx, layerOrigin, mix, seeded, view } from "@larshansen/pixelkit/paint";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { bossAwake, type Play } from "../game/play";
import { bossBody } from "./arena";
import { BAND_SCALE, BAND_SPEED } from "./band";
import { custom, drawProp, type Piece } from "./ground";
import { MID, midPlaced, smokeFrom, type Midground } from "./midground";
import { streetAt, type Grounded } from "./rise";
import { hashed } from "./seeds";
import { sped } from "./speeds";

// The air that moves (order 86, V5.1-2, ADR 0068). Silksong's air is never still and never busy: mist crosses the far layers, smoke
// rises, dust and leaves drift at several depths, a few things pass in front. Each level's moving air comes from its place, its hour and
// its mood (`docs/games/COLOUR.md`): snow at Holmenkollen, mist over Nordmarka and the lake, gulls and spray at the quays, dust in the
// lamplight under Stortinget, rain at Rådhuset. It is data in each level's file (`Art.air`; Langkaia's, the first script's level, here),
// drawn at four depths, each with its own share of the camera's speed and its own drift:
//
// - **far** (`FAR`, 0.3): mist lying along the foot of the far hills, a flock crossing the far sky, smoke from far chimneys; drawn in the
//   mid-ground's pass before its row, so it lies over the far layers and behind the row, hazed and tinted with it;
// - **mid** (the mid-ground's own 0.6): smoke from the row's chimneys and funnels, birds wheeling over it; in the same pass, after the row;
// - **back** (`BACK`, 0.85): motes in the air just behind the lane (rain, dust in the light, seeds, spray, petals, leaves, moths, snow); in
//   the street's backdrop pass, so the lane and everything on it stands in front of them;
// - **near** (the band's 1.5): a few motes in front of the lane, behind him, on the band's canvas; never in the stretch he reads (from a
//   tile behind him to six ahead, three over his head to two under his feet), never over an enemy and its tell, a thrown thing, a pickup,
//   the rune or a boss's body, and none while a boss is awake.
//
// Sparse and slow: a few things a depth, drifting a few pixels a second; the near ones fewest. Drawn by code from the kit's seeded random
// (hashed, order 86 #253), at whole art pixels; what is painted is painted once and copied (ADR 0036). Never a role's colour (ADR 0039: the
// warning red, the calm pale blue, the paint's yellow, the cyan of things to use, the copper and gold he takes), held by `air.test.ts`.
// With reduced motion (ADR 0040's still answer) what drifts stands still where it is at the clock's start, and what flies or falls (birds,
// motes) is not drawn.

/** The far air's share of the camera's speed: between the near layer (0.4) and the far one (0.2). */
export const FAR = 0.3;
/** The air just behind the lane: a little slower than the street. */
export const BACK = 0.85;
/** The near air goes with the band. */
export const NEAR = BAND_SPEED;

export type FarAir = "mist" | "gulls" | "crows" | "pigeons" | "smoke";
export type MidAir = "smoke" | "gulls" | "crows" | "bats";
export type Mote = "rain" | "dust" | "seeds" | "spray" | "petals" | "leaves" | "moths" | "flakes";

/** A level's moving air: what at each depth (any may be left out), its seed, and its wind. */
export interface Air {
  far?: readonly FarAir[];
  mid?: readonly MidAir[];
  back?: Mote;
  near?: Mote;
  /** Its own random numbers: the same air every visit. */
  seed: number;
  /** The wind across, a step: which way things drift and how hard (0.25 to the right unless said). */
  wind?: number;
}

/** Langkaia's (the first script's level, so its air is here, in feel's file): gulls far over the fjord, the ships' funnels smoking, spray. */
export const LANGKAIA_AIR: Air = { far: ["gulls"], mid: ["smoke"], back: "spray", near: "spray", seed: 11 };


/** `a` modulo `n`, never negative. */
const mod = (a: number, n: number) => ((a % n) + n) % n;
/** The clock that drifts: none with reduced motion. */
const clock = (t: number) => (view.reduced ? 0 : t);

/** A piece in screen pixels of the canvas being drawn (`drawProp` takes the world's). */
const put = (p: Piece, x: number, y: number, w: number) => drawProp(p, Math.round(x) + view.camX, Math.round(y) + view.camY, w);

// --- Mist ------------------------------------------------------------------------------------------------------------

/** A bank of mist: a long low lens, its core a little thicker, ragged at its ends, seen through. */
function mistPiece(tone: string, w: number, h: number, k: number): Piece {
  const r = seeded(hashed(k, w, h));
  const ends = [2 + Math.floor(r() * 10), 2 + Math.floor(r() * 10)];
  const core = rgba(tone, 0.42);
  const edge = rgba(tone, 0.22);
  return custom(`air mist ${tone} ${w}x${h} ${k}`, w, h, (x, y) => {
    const u = (y + 0.5) / h - 0.5;
    const along = Math.min(x, w - 1 - x);
    // Thinner toward its ends: the rows it covers there shrink to its middle.
    const half = 0.5 * Math.min(1, (along + 1) / (y < h / 2 ? ends[0] + 6 : ends[1] + 6));
    if (Math.abs(u) > half) return null;
    // A ragged top: a pixel off here and there.
    if (y === 0 && (x * 7 + k) % 5 === 0) return null;
    return Math.abs(u) < half * 0.45 ? core : edge;
  });
}

/** A colour seen through, as a CSS colour. */
function rgba(c: string, a: number) {
  return `rgba(${parseInt(c.slice(1, 3), 16)}, ${parseInt(c.slice(3, 5), 16)}, ${parseInt(c.slice(5, 7), 16)}, ${a})`;
}

/** The mist's colour: the level's air lit toward white (the night's tint over the pass dims it after dusk). */
const mistTone = (air: string) => mix(air, "#ffffff", 0.55);

/**
 * Mist lying along the foot of the far hills (`FAR`), drifting with the wind: banks of it standing a little over the street's line behind
 * them (the mid-ground's bank hides their feet), a few to a view, one lower and thicker, one higher and thinner.
 */
function mist(map: TileMap, def: Grounded, air: Air, tone: string, t: number) {
  if (!sped(FAR)) return;
  const span = view.w + 360;
  const o = Math.floor(layerOrigin(FAR));
  const wind = air.wind ?? 0.25;
  const n = Math.max(2, Math.round((view.w / 200) * 2));
  for (let k = 0; k < n; k++) {
    const r = seeded(hashed(air.seed, 31, k));
    const w = 90 + Math.floor(r() * 90);
    const h = 6 + Math.floor(r() * 5);
    const high = k % 3 === 2;
    // A few pixels a second (a step is a sixtieth of one), the way the wind goes.
    const x = mod(r() * span - o + clock(t) * (0.05 + Math.abs(wind) * 0.2) * Math.sign(wind || 1) * (0.8 + r() * 0.4), span) - 180;
    if (x > view.w || x + w < 0) continue;
    // Over the lane's own backdrop, across the far trees and the hills' feet: the low banks a little over the street's line, the high
    // ones higher and thinner.
    const street = streetAt(map, def, view.camX + x + w / 2);
    const y = Math.round(street - (high ? 44 + r() * 22 : 14 + r() * 18)) - h;
    put(mistPiece(tone, w, high ? 3 : h, k), x, y - view.camY, w);
  }
}

// --- Birds -----------------------------------------------------------------------------------------------------------

type Bird = "gulls" | "crows" | "pigeons" | "bats";
/** A bird's colours by day: its body, its wings' shade. */
const BIRD: Record<Bird, [string, string]> = {
  gulls: ["#eef0ea", "#9aa3a8"],
  crows: ["#2a2930", "#3b3a42"],
  pigeons: ["#8a8f99", "#5f6470"],
  bats: ["#1f1c26", "#2c2833"]
};

/**
 * A flock: `n` birds crossing the view in a loose line, at `f` of the camera's speed and their own pace, now and then; or (`wheel`)
 * circling over a place that moves with the camera. Each a pixel's body and two wings that beat (a bat's flutter). `y` its height on the
 * screen; `far`: drawn toward the air.
 */
function flock(kind: Bird, f: number, y: number, seed: number, t: number, air: string, far: boolean, wheel: boolean) {
  if (!sped(f)) return;
  const g = ctx();
  const r = seeded(hashed(seed, 71));
  const n = kind === "bats" ? 2 : 3 + Math.floor(r() * 3);
  const [body, wing] = BIRD[kind].map((c) => (far ? mix(c, air, 0.35) : c));
  const tt = clock(t);
  // Across a span wider than the view, so the flock is in view about half the time.
  const span = view.w * 2 + 200;
  const pace = (wheel ? 0.12 : 0.3 + r() * 0.15) * (r() < 0.5 ? -1 : 1);
  const o = Math.floor(layerOrigin(f));
  const cx = mod(r() * span - o + tt * pace, span) - 100;
  for (let i = 0; i < n; i++) {
    const ri = seeded(hashed(seed, 73, i));
    const a = ri() * Math.PI * 2;
    const x = wheel ? cx + Math.round(Math.cos(tt * 0.013 + a) * (22 + ri() * 12)) : cx + Math.round(i * 9 + ri() * 6) * Math.sign(-pace);
    const by = y + (wheel ? Math.round(Math.sin(tt * 0.021 + a) * 6) : Math.round(ri() * 10 + Math.sin(tt * 0.03 + a) * 2));
    if (x < -4 || x > view.w + 4) continue;
    const beat = Math.floor((tt + i * 5) / (kind === "bats" ? 4 : 9)) % 2;
    g.fillStyle = body;
    g.fillRect(x, by, 1, 1);
    g.fillStyle = wing;
    if (kind === "gulls") {
      // A gull's long wings, bent: up at their tips on the beat, level between.
      g.fillRect(x - 2, by - 1 + beat, 2, 1);
      g.fillRect(x + 1, by - 1 + beat, 2, 1);
    } else {
      g.fillRect(x - 1, by - 1 + beat, 1, 1);
      g.fillRect(x + 1, by - 1 + beat, 1, 1);
    }
  }
}

// --- Smoke -----------------------------------------------------------------------------------------------------------

/** A puff of smoke `r` across: a round blot, its lit top a shade lighter. */
function puffPiece(tone: string, r: number): Piece {
  const d = r * 2 + 1;
  const lit = mix(tone, "#ffffff", 0.2);
  return custom(`air puff ${tone} ${r}`, d, d, (x, y) => {
    const q = (x - r) ** 2 + (y - r) ** 2;
    if (q > r * r + (r > 1 ? r - 1 : 1)) return null;
    return y < r ? lit : tone;
  });
}

/** Smoke's colour: a soft grey drawn a little toward the air. */
const smokeTone = (air: string) => mix("#d9d7d1", air, 0.2);

/**
 * Smoke rising from (x, y) on the screen: a thin column of puffs that grow and thin as they rise and lean with the wind, each born where
 * the last one was, so the column stands; with reduced motion it stands still as it is at the clock's start.
 */
function smoke(x: number, y: number, seed: number, t: number, tone: string, wind: number, tall = 1) {
  const g = ctx();
  const K = 6;
  const LIFE = 360;
  const tt = clock(t) + (seed % LIFE);
  const was = g.globalAlpha;
  for (let k = 0; k < K; k++) {
    const age = mod(tt * 0.6 + (k * LIFE) / K, LIFE) / LIFE;
    const r = age < 0.25 ? 1 : age < 0.6 ? 2 : 3;
    const px = x + age * age * 26 * wind * 4 + Math.sin(age * 5 + seed) * 1.5 - r;
    const py = y - age * 30 * tall - r;
    g.globalAlpha = was * 0.75 * (1 - age) ** 1.1;
    put(puffPiece(tone, r), px, py, r * 2 + 1);
  }
  g.globalAlpha = was;
}

/** Far chimneys and stacks smoking over the far city: at fixed places along the level, at `FAR` of the camera's speed. */
function farSmoke(map: TileMap, def: Grounded, air: Air, tone: string, t: number) {
  if (!sped(FAR)) return;
  const o = Math.floor(layerOrigin(FAR));
  const every = 200;
  const first = Math.floor(o / every) - 1;
  for (let i = first; i <= first + Math.ceil(view.w / every) + 2; i++) {
    const r = seeded(hashed(air.seed, 97, i));
    if (r() < 0.25) continue;
    const x = Math.round(i * every + r() * 150) - o;
    if (x < -40 || x > view.w + 10) continue;
    const street = streetAt(map, def, view.camX + x);
    smoke(x, Math.round(street - 18 - r() * 14) - view.camY, hashed(air.seed, i), t, tone, air.wind ?? 0.25, 1.4);
  }
}

// --- Motes -----------------------------------------------------------------------------------------------------------

/** A mote's kind: how many to a phone's view on its side (behind the lane; in front fewer), its size, how it falls, drifts and sways. */
interface MoteKind {
  n: number;
  near: number;
  w: number;
  h: number;
  fall: number;
  drift: number;
  sway: number;
  /** Its colour by day; `dark` after dusk (the band's canvas is not tinted, so the near ones are drawn so). */
  day: string;
  /** Tumbles: its width and height change places now and then (a leaf, a petal). */
  tumble?: boolean;
  /** Its own colour seen through (rain). */
  alpha?: number;
}
const MOTES: Record<Mote, MoteKind> = {
  rain: { n: 16, near: 4, w: 1, h: 5, fall: 3.2, drift: 0.7, sway: 0, day: "#c8d1da", alpha: 0.55 },
  dust: { n: 12, near: 4, w: 1, h: 1, fall: 0.02, drift: 0.06, sway: 5, day: "#ece2c8", alpha: 0.85 },
  seeds: { n: 8, near: 3, w: 2, h: 1, fall: -0.03, drift: 0.18, sway: 6, day: "#f3f1e8" },
  spray: { n: 8, near: 3, w: 1, h: 1, fall: -0.05, drift: 0.3, sway: 4, day: "#e9eff0", alpha: 0.9 },
  petals: { n: 7, near: 3, w: 2, h: 1, fall: 0.12, drift: 0.2, sway: 6, day: "#f2e8e6", tumble: true },
  leaves: { n: 7, near: 3, w: 2, h: 1, fall: 0.18, drift: 0.25, sway: 8, day: "#5e6e36", tumble: true },
  moths: { n: 5, near: 2, w: 1, h: 1, fall: 0, drift: 0.04, sway: 9, day: "#d6d0bc" },
  flakes: { n: 12, near: 3, w: 1, h: 1, fall: 0.3, drift: 0.05, sway: 4, day: "#f2f5fa" }
};
export const moteKinds = (): Readonly<Record<Mote, MoteKind>> => MOTES;

/** One mote where it is drawn: its rectangle on the canvas, its colour and how much of it shows. */
export interface Placed {
  x: number;
  y: number;
  w: number;
  h: number;
  colour: string;
  a: number;
}

/**
 * Where a level's motes of `kind` are at step `t` under the camera, at `f` of its speed, each pixel `scale` art pixels, `count` of them to
 * a view on its side (more to a taller view, as many to the area): each from its own place in a tile a little larger than the view,
 * falling, drifting with the wind and swaying, wrapping round. With reduced motion, none.
 */
export function motes(kind: Mote, seed: number, t: number, f: number, scale: number, count: number, wind: number, colour: string): Placed[] {
  if (view.reduced || !sped(f)) return [];
  const m = MOTES[kind];
  const out: Placed[] = [];
  const W = view.w + 24;
  const H = view.h + 24;
  const n = Math.round((count * view.w * view.h) / (423 * 196));
  const ox = layerOrigin(f);
  const oy = view.camYf * f;
  for (let i = 0; i < n; i++) {
    const r = seeded(hashed(seed, 131, i));
    const x0 = r() * W;
    const y0 = r() * H;
    const ph = r() * 6.28;
    const speed = 0.7 + r() * 0.6;
    const sway = Math.sin(t * 0.017 * speed + ph) * m.sway;
    const x = Math.floor(mod(x0 - ox + t * (m.drift * speed + wind * (kind === "rain" ? 1 : 0.3)) + sway, W)) - 12;
    const y = Math.floor(mod(y0 - oy + t * m.fall * speed + (kind === "moths" ? Math.cos(t * 0.031 * speed + ph) * 6 : 0), H)) - 12;
    const turned = m.tumble && Math.floor(t / (40 + i * 3) + ph) % 2 === 1;
    out.push({ x, y, w: (turned ? m.h : m.w) * scale, h: (turned ? m.w : m.h) * scale, colour, a: m.alpha ?? 1 });
  }
  return out;
}

/** Draws placed motes on the canvas being drawn. */
function drawMotes(list: readonly Placed[]) {
  const g = ctx();
  const was = g.globalAlpha;
  for (const q of list) {
    if (q.a <= 0) continue;
    g.globalAlpha = was * q.a;
    g.fillStyle = q.colour;
    g.fillRect(q.x, q.y, q.w, q.h);
  }
  g.globalAlpha = was;
}

// --- The near motes and what they keep off ----------------------------------------------------------------------------

/** A rectangle on the screen, art pixels. */
export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** What near motes keep off: around him the stretch he reads, from a tile behind to six ahead, three tiles over his head to two under. */
export const READ = { behind: TILE, ahead: 6 * TILE, over: 3 * TILE, under: 2 * TILE };
/** Round an enemy the room its tell and its outline take (an alert's "!" stands over its head). */
const AROUND = 4;
const OVER = 14;
/** How far from what it keeps off a near mote fades in, art pixels. */
export const FADE = 6;
/** How far from what it keeps off the kit's snow thins (order 96), art pixels: wider than a mote's fade, as a flake cannot fade. */
const SNOW_FADE = 14;

/**
 * What near motes keep off on the screen (art pixels) under camera (`camX`, `camY`): the stretch he reads (`READ`, by his facing), every
 * enemy still up with room for its tell, everything thrown, every pickup still there, the rune, the bracteate, the cheese, and a boss's
 * body.
 */
export function keepOff(p: Play, camX: number, camY: number): Box[] {
  const out: Box[] = [];
  const add = (b: Box, m = 0, over = m) => out.push({ x: b.x - camX - m, y: b.y - camY - over, w: b.w + 2 * m, h: b.h + m + over });
  const b = p.body;
  const facing = b.facing >= 0 ? 1 : -1;
  const x0 = facing > 0 ? b.x - READ.behind : b.x + PLAYER.w - READ.ahead - PLAYER.w;
  out.push({ x: x0 - camX, y: b.y - READ.over - camY, w: READ.behind + READ.ahead + PLAYER.w, h: READ.over + PLAYER.h + READ.under });
  for (const e of p.enemies) if (e.alive) add(e, AROUND, OVER);
  for (const s of p.shots) add({ x: s.x - 4, y: s.y - 4, w: 8, h: 8 }, AROUND);
  for (const k of p.skilling) if (k.at === null) add(k.box, AROUND);
  if (p.rune && p.runeAt === null) add(p.rune, AROUND);
  if (p.bracteate && p.bracteateAt === null) add(p.bracteate, AROUND);
  if (p.cheese && p.cheese.at === null) add(p.cheese.box, AROUND);
  const boss = bossBody(p);
  if (boss) add(boss, AROUND, OVER);
  return out;
}

/**
 * Order 96 (#289, ADR 0078): the kit's falling snow (`snowfall` in `pixelkit/sky.ts`, screen art pixels, drawn on the text canvas in
 * front of everything) kept off what the near motes keep off (`keepOff`): none where a flake would meet it, and within `SNOW_FADE`
 * pixels of it a share of them, fewer the nearer, picked by each flake's place in the list (dithered: the kit draws every flake in one
 * colour, so none can fade; each goes at its own distance, and the snow thins toward him rather than stopping at a line). `bare`: all of
 * them, nothing kept off (the frame walk's planted fault).
 */
export function snowOff<F extends { x: number; y: number; size: number }>(snow: F[], p: Play, bare = false): F[] {
  if (bare || !snow.length) return snow;
  const off = keepOff(p, view.camX, view.camY);
  return snow.filter((f, i) => {
    const q = { x: f.x, y: f.y, w: f.size, h: 1 };
    let d = Infinity;
    for (const k of off) d = Math.min(d, apart(q, k));
    return d > 0 && (d >= SNOW_FADE || (i * 0.618034) % 1 < d / SNOW_FADE);
  });
}

/** How far a rectangle stands from a box, art pixels (0 where they meet). */
function apart(q: Box, k: Box): number {
  const dx = Math.max(k.x - (q.x + q.w), q.x - (k.x + k.w), 0);
  const dy = Math.max(k.y - (q.y + q.h), q.y - (k.y + k.h), 0);
  return Math.max(dx, dy);
}

/**
 * A level's near motes this frame (on the band's canvas, art pixels): none with reduced motion or while a boss is awake; each faded in
 * over `FADE` pixels as it comes toward what it keeps off and gone where it would meet it; none under the pad's buttons (`keep`). `bare`:
 * all of them, nothing kept off (the frame walk's planted fault).
 */
export function nearMotes(air: Air, p: Play, phase: Phase, airColour: string, keep: readonly Box[] = [], bare = false): Placed[] {
  if (!air.near || view.reduced || bossAwake(p)) return [];
  const m = MOTES[air.near];
  const colour = nearColour(air.near, phase, airColour);
  const list = motes(air.near, air.seed + 7, p.t, NEAR, BAND_SCALE, m.near, air.wind ?? 0.25, colour);
  // The frame walk's planted fault (`airFaults`): the motes with nothing kept off.
  if (bare) return list;
  const off = [...keepOff(p, view.camX, view.camY), ...keep];
  for (const q of list) {
    let d = Infinity;
    for (const k of off) d = Math.min(d, apart(q, k));
    q.a = d <= 0 ? 0 : q.a * Math.min(1, d / FADE);
  }
  return list.filter((q) => q.a > 0);
}

/**
 * A near mote's colour: by day its own, softened toward the air; after dusk the band's canvas is not tinted, so it is dimmed here toward
 * the dark (moths, which are seen by what light there is, less), never toward the air, whose blue after dusk is the calm outline's.
 */
export function nearColour(kind: Mote, phase: Phase, air: string): string {
  const c = mix(MOTES[kind].day, air, 0.2);
  if (phase === "day") return c;
  const dim = (phase === "evening" ? 0.35 : 0.5) * (kind === "moths" ? 0.6 : 1);
  return mix(c, DUSK, dim);
}
/** What the near motes dim toward after dusk. */
const DUSK = "#20222c";

/** Every colour a level's air draws by day under air `airColour` (before a pass's haze and tint; the test tints them for each hour). */
export function airColours(air: Air, airColour: string): string[] {
  const out = [mistTone(airColour), smokeTone(airColour), mix(smokeTone(airColour), "#ffffff", 0.2)];
  for (const k of [...(air.far ?? []), ...(air.mid ?? [])]) if (k !== "mist" && k !== "smoke") out.push(...BIRD[k], ...BIRD[k].map((c) => mix(c, airColour, 0.35)));
  if (air.back) out.push(MOTES[air.back].day);
  return out;
}

// --- At each depth ---------------------------------------------------------------------------------------------------

/**
 * The far air and the mid air, in the mid-ground's pass (`MID`): the far before its row (`behind`), over the far layers; the mid after it
 * (`behind` false), over the row. `m`: the level's mid-ground, whose chimneys and funnels smoke.
 */
export function drawAirFar(def: Grounded & { id: string }, air: Air, map: TileMap, t: number, airColour: string) {
  for (const k of air.far ?? []) {
    if (k === "mist") mist(map, def, air, mistTone(airColour), t);
    else if (k === "smoke") farSmoke(map, def, air, smokeTone(airColour), t);
    else if (!view.reduced) flock(k, FAR, Math.round(streetAt(map, def, view.camX + view.w / 2) - view.camY - 70 - (air.seed % 20)), hashed(air.seed, k.length), t, airColour, true, false);
  }
}

/** The mid air, over the mid-ground's row: its chimneys and funnels smoking, birds wheeling over it. */
export function drawAirMid(def: Grounded & { id: string }, air: Air, m: Midground | undefined, map: TileMap, t: number, airColour: string) {
  for (const k of air.mid ?? []) {
    if (k === "smoke") {
      if (!m) continue;
      const tone = smokeTone(airColour);
      for (const q of midPlaced(def, m, map)) {
        const s = smokeFrom(q.p);
        if (s && q.sunk === 0) smoke(q.x + s.x, Math.round(q.foot - s.up) - view.camY, hashed(air.seed, q.p.x), t, tone, air.wind ?? 0.25);
      }
    } else if (!view.reduced) flock(k, MID, Math.round(streetAt(map, def, view.camX + view.w / 2) - view.camY - 48 - (air.seed % 12)), hashed(air.seed, 5, k.length), t, airColour, false, true);
  }
}

/** The motes just behind the lane (`BACK`), in the street's backdrop pass: hazed and tinted with it. */
export function drawAirBack(air: Air, t: number) {
  if (!air.back) return;
  const m = MOTES[air.back];
  drawMotes(motes(air.back, air.seed + 3, t, BACK, 1, m.n, air.wind ?? 0.25, m.day));
}

/** The near motes, on the band's canvas, after the band (`nearMotes`). */
export function drawAirNear(air: Air, p: Play, phase: Phase, airColour: string, keep: readonly Box[] = []) {
  drawMotes(nearMotes(air, p, phase, airColour, keep));
}
