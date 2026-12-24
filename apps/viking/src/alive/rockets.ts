// New Year's night over the fjord (order 127, ADR 0105): rockets far off behind the ridge, from 18:00 on 31 December to 02:00. When each one
// opens, where, how large and in what colour is worked out from Oslo's clock alone, in seconds from midnight, so there is nothing to
// start or to stop: the map opened at any moment shows the sky of that moment, and the year turns while someone looks.
//
// Fair to the eyes (ADR 0098): an opening takes over a third of a second to come up, there are never more than three in any second, and
// none is wider than thirty-six of the view's pixels. With reduced motion there is one still picture of them.
import { ctx, layerOrigin, target, view } from "@larshansen/pixelkit/paint";
import { type Lit, glow, lay, rgba, road, stepsOf, wash } from "./falling";
import { quality } from "../view";
import { hash } from "./ground";

/** One opening at most to each slot (s), and how far into its slot it may fall: three slots cannot hold four openings of one second. */
export const SLOT = 0.5;
const JITTER = 0.2;
/** How long one climbs, and how long one hangs, at the most (s). */
export const CLIMB = 1.3;
export const HANG = 5.2;
/** It opens over this long (s): its light and its size come up together. */
export const OPENS = 0.5;
export const FROM = -6 * 3600;
export const UNTIL = 2 * 3600;
/** How many seconds there are between two rockets, by the seconds from midnight: one now and then, more toward it, and ten minutes of the whole ridge. */
const RATE: readonly (readonly [until: number, every: number])[] = [
  [-3 * 3600, 13],
  [-3600, 9],
  [-600, 5],
  [-60, 2.6],
  [0, 1.7],
  [600, 0.5],
  [1500, 1.8],
  [3600, 8],
  [UNTIL, 18]
];
export const every = (s: number) => RATE.find(([until]) => s < until)?.[1] ?? Infinity;

/** Each kind's lights: the bright, the body, the dying. Gold, white, a cold green and a soft red. */
export const FIRE = {
  gold: ["#ffe9c0", "#f4d68a", "#a98f68"],
  white: ["#ffffff", "#e9eefb", "#a9adb8"],
  green: ["#ffffff", "#8abf9f", "#4d7376"],
  red: ["#ffe2d2", "#c0746c", "#8d6a5e"]
} as const;
type Colour = keyof typeof FIRE;
export interface Rocket {
  k: number;
  /** When it opens, seconds from midnight. */
  opens: number;
  kind: "round" | "willow" | "ring" | "palm";
  colour: Colour;
  /** Across the ridge and up over it, each 0 to 1. */
  x: number;
  up: number;
  /** How far it reaches, art pixels. */
  r: number;
}
/** The rocket of a slot, or none. */
export function rocketOf(k: number): Rocket | null {
  const s = k * SLOT;
  if (s < FROM || s + SLOT > UNTIL - HANG) return null;
  if (hash(k, 1, 127, 60) >= SLOT / every(s)) return null;
  const n = (i: number) => hash(k, i, 127, 61);
  const kind = n(1) < 0.42 ? "round" : n(1) < 0.7 ? "willow" : n(1) < 0.84 ? "ring" : "palm";
  const c = n(2);
  const colour: Colour = kind === "willow" ? "gold" : c < 0.2 ? "gold" : c < 0.46 ? "white" : c < 0.74 ? "green" : "red";
  // Some are farther off: smaller, and lower over the ridge.
  const off = n(3) < 0.4;
  return { k, opens: s + n(4) * JITTER, kind, colour, x: n(5), up: off ? n(6) * 0.2 : 0.14 + n(6) * 0.86, r: off ? 7 + n(7) * 3 : 13 + n(7) * 4.7 };
}
/** The rockets in the air at a moment. */
export function aloft(s: number): Rocket[] {
  const out: Rocket[] = [];
  for (let k = Math.floor((s - HANG) / SLOT) - 1; k <= Math.floor((s + CLIMB) / SLOT); k++) {
    const r = rocketOf(k);
    if (r && s >= r.opens - CLIMB && s < r.opens + HANG) out.push(r);
  }
  return out;
}
/** How much of its light one has at an age: up over `OPENS`, whole for a while, then down slowly. */
export const bright = (age: number) => (age < 0 ? 0 : age < OPENS ? age / OPENS : age < 3.2 ? 1 : Math.max(0, 1 - (age - 3.2) / (HANG - 3.2)));

export interface Spark {
  x: number;
  y: number;
  /** 0 the bright, 1 the body, 2 the dying. */
  tone: number;
  a: number;
  /** How far back in its own trail, 0 the spark itself. */
  back: number;
}
/** Its sparks at an age (s), from where it opened: out fast and then hardly at all, hanging, and sinking slowly as each burns out in its own time. */
export function sparks(r: Rocket, age: number, out: Spark[] = []): Spark[] {
  out.length = 0;
  const n = r.r < 11 ? 14 : r.kind === "palm" ? 10 : r.kind === "ring" ? 20 : r.kind === "willow" ? 21 : 34;
  const reach = (t: number) => (t <= 0 ? 0 : 1 - Math.exp(-t / 0.42));
  const sinks = r.kind === "willow" ? 2.6 : r.kind === "palm" ? 1.9 : 1.2;
  // A willow and a palm draw their trails after them as long as they fall; the others' sparks streak only while they fly out.
  const tail = r.kind === "willow" ? 4 : r.kind === "palm" ? 5 : r.r >= 11 && age < 1.6 ? 2 : 1;
  const a = bright(age);
  if (!a) return out;
  for (let i = 0; i < n; i++) {
    const q = hash(r.k, i, 127, 62);
    const w = hash(r.k, i, 127, 63);
    const dies = 2.8 + w * (HANG - 2.8);
    if (age > dies) continue;
    const turn = ((i + (r.kind === "ring" ? 0 : (q - 0.5) * 0.7)) / n) * Math.PI * 2 + r.k;
    // A ball seen from here: those that fly toward us and away stay nearer its middle.
    const far = r.r * (r.kind === "ring" ? 0.86 : r.kind === "palm" ? 0.8 + q * 0.2 : i % 3 === 0 ? 0.42 + q * 0.2 : 0.76 + q * 0.24);
    for (let j = 0; j < tail; j++) {
      const t = age - j * 0.12;
      if (t <= 0) break;
      const d = far * reach(t);
      const y = Math.sin(turn) * d * (r.kind === "ring" ? 0.5 : 0.94) + sinks * Math.max(0, t - 0.3) ** 1.35;
      const left = 1 - age / dies;
      out.push({ x: Math.cos(turn) * d, y, tone: age < 0.7 + q * 0.9 && !j ? 0 : left < 0.26 || j > 3 ? 2 : 1, a: a * (1 - j * (tail < 3 ? 0.45 + Math.max(0, age - 0.8) * 0.65 : 0.17)) * Math.min(1, left * 4), back: j });
    }
  }
  return out;
}

/** The still picture of reduced motion: seven rockets, each as it is a second and a half after it opened. Three hang there from 18:00; the others come with the new year and go after 25 minutes, each change over half a minute. */
const STILL: readonly Rocket[] = [0.42, 0.7, 0.2, 0.55, 0.08, 0.9, 0.3].map((up, i) => ({
  k: 100 + i * 7,
  opens: 0,
  kind: (["round", "willow", "ring", "palm"] as const)[i % 4],
  colour: (["white", "gold", "green", "red"] as const)[i % 4],
  x: (i * 0.62 + 0.18) % 1,
  up,
  r: [15, 17, 11, 14, 8, 13, 12][i]
}));
const SLOWLY = 30;
export type Seen = readonly [rocket: Rocket, age: number, share: number];
export function stillAt(s: number): Seen[] {
  const share = (from: number, until: number) => Math.max(0, Math.min(1, (s - from) / SLOWLY, (until - s) / SLOWLY));
  return STILL.map((r, i): Seen => [r, 1.5, i < 3 ? share(FROM, UNTIL) : share(0, 1500)]).filter(([, , a]) => a > 0);
}

/** The rows of the world the ridge's top, the lowest opening and the far water's edge are at, over the line's own. */
export interface Over {
  line: number;
  water: number;
}
const pool: Spark[] = [];
/** The night at `s` seconds from midnight: in the sky, behind the ridge, and in the fjord under it. */
export function rockets(l: Lit, s: number | null, o: Over) {
  quality.rockets = false;
  if (s === null) return;
  const calm = view.reduced;
  const list: Seen[] = calm ? stillAt(s) : aloft(s).map((r) => [r, s - r.opens, 1]);
  quality.rockets = !calm && list.length > 0;
  if (!list.length) return;
  const was = ctx();
  const sky = l.stage.g;
  const water = l.keep?.has(0.4) ? null : l.stage.depth(0.4);
  const span = view.w + 72;
  const from = layerOrigin(0.12);
  // From just over the runes' stones to near the top of the sky there is: a screen on its side has little of it, one held upright much.
  const low = o.line - 62;
  const high = l.tall ? Math.max(low - 176, view.camY + 44) : low - Math.min(120, Math.max(30, low - view.camY - 60));
  const shore = Math.round(o.water - view.camY);
  const t = calm ? 0 : l.t;
  // In the ten minutes the town itself lights the air over the ridge: up through the last minute, and down again slowly.
  const glows = s < 0 ? Math.max(0, 1 + s / 60) : s < 600 ? 1 : Math.max(0, 1 - (s - 600) / 600);
  if (glows > 0) lay(sky, wash("new year", FIRE.gold[0], 0.1, 0.46, 96, 6), 0, o.line + 8 - 96 - view.camY, glows, false);
  for (const [r, age, share] of list) {
    // A weak phone has half of them (rungs 2 and under), and none of the glow round them.
    if (quality.rung < 3 && r.k & 1 && !calm) continue;
    const x = Math.round(((((r.x * span - from) % span) + span) % span) - 36);
    const y = Math.round(low + (high - low) * r.up - view.camY);
    const c = FIRE[r.colour];
    if (age < 0) {
      // It climbs: a point of light and a short tail, slower as it nears the top.
      const k = 1 + age / CLIMB;
      const at = (q: number) => y + (o.line - 14 - view.camY - y) * (1 - q) ** 2;
      for (let j = 0; j < 4; j++) {
        const q = k - j * 0.025;
        if (q <= 0) break;
        sky.globalAlpha = (0.75 - j * 0.18) * Math.min(1, k * 5);
        sky.fillStyle = j ? FIRE.gold[2] : FIRE.gold[1];
        sky.fillRect(Math.round(x + Math.sin(q * 5 + r.k) * (1 - q) * 2), Math.round(at(q)), 1, j ? 2 : 1);
      }
      continue;
    }
    const a = bright(age) * share;
    const wide = r.r < 11 ? 17 : 36;
    if (quality.rung > 2) lay(sky, glow(`rocket ${r.colour}`, wide, stepsOf(c[1], 7, 0.26, 0.025)), x - wide, y - wide, a, false);
    const all = sparks(r, age, pool);
    let tone = -1;
    for (const p of all) {
      sky.globalAlpha = p.a * share;
      if (p.tone !== tone) sky.fillStyle = c[(tone = p.tone)];
      sky.fillRect(Math.round(x + p.x), Math.round(y + p.y), 1, 1);
    }
    if (!water) continue;
    // And in the fjord under it: its light long on the water from the far shore toward us, and its sparks on their heads, drawn out sideways
    // and broken where the waves pass.
    const near = r.r >= 11;
    road(water, t, x, shore + 1, shore + (near ? 74 : 40), near ? [3, 9] : [2, 5], [0.2, 0.36, 0.52, 0.68].map((k) => rgba(c[1], k)), near ? 7 : 9, 2, false, a);
    const drift = Math.floor(t / 11);
    tone = -1;
    for (let i = 0; i < all.length; i++) {
      const p = all[i];
      // The water holds the sparks and not their trails.
      if (p.back & 1 || p.back > 2) continue;
      const deep = Math.round((shore - y - p.y) * 0.42);
      if (deep < 0 || (deep * 5 + drift + ((deep * 7) % 3)) % 4 === 0) continue;
      water.globalAlpha = p.a * share * Math.max(0.3, 0.9 - deep / 170);
      if (p.tone !== tone) water.fillStyle = c[(tone = p.tone)];
      water.fillRect(Math.round(x + p.x * 1.05 + Math.sin(t * 0.05 + deep * 0.8) * (0.6 + deep * 0.025)) - 1, shore + deep, i % 3 ? 2 : 4, 1);
    }
  }
  sky.globalAlpha = 1;
  if (water) water.globalAlpha = 1;
  target(was);
}
