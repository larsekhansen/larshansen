import { R, ctx, layerX, light, target, view, type LightKind } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import type { Stage } from "@larshansen/pixelkit/stage";
import type { LevelDef, View } from "../levels/types";
import type { Phase } from "@larshansen/pixelkit/oslo";
import { farDown, standsAt } from "../render/farpass";
import { farAirOf, hazeOf } from "../render/haze";
import { quality } from "../view";
import { stamp, type Frame } from "./frames";
import { piecesMade } from "./ground";
import { RISE } from "./midground";
import { ring } from "./ring";

// He has dressed the city up (order 129, ADR 0107): Loki has put his own things on Oslo's (his wig on a tower, his boa round a lamp post), and
// at each flag a ring of daylight takes them off the stretch behind it, each in its own way, and what they stood on is itself again. Drawing
// and sound only, and only scenery: what can hurt him keeps its neon until it is stomped or the rune's ring reaches it.
//
// Here is the clock (which flag takes what off, and how long ago), the ring, and the pieces' way through the frame; what they look like is
// `alive/wardrobe.ts` (the kit) and each level's own file (`Art.dressed`). Everything is worked out from the step the flag went up
// (`Play.raisedAt`), so nothing is kept: after a lost life, and when a kept run comes back (its flags "long ago"), a stretch is plain at once.

/** `?debug&undressed`: all of it off, and the scenery as it was before it. */
export const DRESSED = { on: true };
/** Long since itself again. */
export const PLAIN = 1e6;
/** The ring: how far it has run, `age` steps after the flag went up; and how long it is drawn. */
const START = 10;
const SPEED = 6;
export const RING_STEPS = 64;
/** How much of the ring falls on the ground, whose ledges he must read. */
const GROUND_SHARE = 0.22;
/** With reduced motion there is no ring and nothing falls: a piece fades to its plain self in this many steps. */
export const FADE = 30;

const now: { t: number; flags: View["flags"]; rune: { at: number; x: number; y: number } | null; def: LevelDef | null; him: View["him"]; stands: number; phase: Phase } = { t: 0, him: { x: 0, y: 0 }, stands: 0, phase: "day", flags: [], rune: null, def: null };
/** A piece has made a sound of its own, at an x (order 131: his wig, going in behind the curtain): `render/feel.ts` plays it at the next step. */
export const heard: { x: number | null } = { x: null };

/** One is coming off, and the far layers are drawn anew for it (`farWorn`). */
let holding = false;

/** The step to draw, and the flags as they are: once a frame, before anything asks. */
export function flagsAt(def: LevelDef, v: View) {
  now.def = def;
  now.t = v.t;
  now.him = v.him;
  now.stands = standsAt(v);
  now.phase = v.sky.phase;
  now.flags = v.flags;
  if (now.rune && now.rune.at > v.t) now.rune = null;
}
/** The hour he walks in and the height he stands at, for a piece that paints itself in the hour's colours or is far off (order 143). */
export const hourOf = (): Phase => now.phase;
export const standsNow = () => now.stands;
/** A new scene: nothing raised, nothing coming off (left in the middle of one, its hold on the far layers must not outlive it). */
export function forget() {
  if (holding) delete quality.show;
  holding = false;
  now.rune = null;
  now.flags = [];
  now.def = null;
  above.def = null;
  heard.x = null;
}
/** The rune's own ring (order 27) takes off what no flag has. */
export const runeUp = (at: number, x: number, y: number) => void (now.rune = { at, x, y });

/** What stands no further past a flag than this is at the flag: the ring is seen to pass it as he stands there. */
export const AT_FLAG = 80;
/** The flag that takes a thing at world x off: the first one it is at, or behind. (Past the last: the rune.) */
export const flagOf = (x: number) => {
  const i = now.flags.findIndex((f) => f.x + AT_FLAG >= x);
  return i < 0 ? now.flags.length : i;
};
/** How long ago flag `i` or a later one freed a thing at (x, y) of the world, in steps: less than nought, not yet; `PLAIN`, long since. */
export function since(i: number, x: number, y: number): number {
  const age = reached(i, x, y);
  return age < 0 ? -1 : age;
}
/** The same, but once the flag is touched and the ring is on its way, less than nought by the steps it still needs; and without end before that. */
function reached(i: number, x: number, y: number): number {
  if (!DRESSED.on) return -Infinity;
  // Before Loki has been (order 128): the quay of any day.
  if (ring.calm(x, y)) return PLAIN;
  let best = -Infinity;
  const reach = (at: number, fx: number, fy: number) => {
    const wait = view.reduced ? 0 : Math.max(0, Math.hypot(x - fx, y - fy) - START) / SPEED;
    if (now.t >= at) best = Math.max(best, now.t - at - wait);
  };
  for (let k = i; k < now.flags.length; k++) {
    const f = now.flags[k];
    if (f.raisedAt !== null) reach(f.raisedAt, f.x + 4, f.bottom - 30);
  }
  if (now.rune) reach(now.rune.at, now.rune.x, now.rune.y);
  return best;
}

/** With reduced motion, while a piece fades: its lights are neither its old ones nor its new. */
let fading = false;
/** Draws a piece at its age: less than nought, dressed; then coming off; `PLAIN`, itself. With reduced motion, the one over the other as it fades. */
export function worn(age: number, draw: (age: number) => void) {
  if (age < 0) return draw(-1);
  if (!view.reduced) return draw(age);
  if (age >= FADE) return draw(PLAIN);
  fading = true;
  draw(PLAIN);
  const g = ctx();
  const a = g.globalAlpha;
  g.globalAlpha = a * (1 - age / FADE);
  draw(-1);
  g.globalAlpha = a;
  fading = false;
}
/** A lamp or a tube of a piece (ADR 0054). */
export const glow = (x: number, y: number, w: number, h: number, kind: LightKind, c?: string) => void (fading || light(x, y, w, h, kind, c));

/** Something of Loki's on something of Oslo's. */
export interface Worn {
  /** What it is, in a word: no two neighbouring flags have the same. */
  name: string;
  /** The flag that takes it off (the first is 0); past the last, the rune does. */
  flag: number;
  /** The layer it stands on: 1, the street's backdrop; 0.4, the near layer. */
  at: 1 | 0.4;
  /** Its middle and its foot, as its layer's own things are placed (`y` asked each time where the view climbs); `dx`, how far on from there along the layer (a far row's third house). */
  x: number;
  y: number | (() => number);
  dx?: number;
  /** It brings what it stands on (a flagstaff, a ship): with reduced motion, where no layer lags, it stands where he sees it at the flag. */
  own?: boolean;
  /** It is only light on what stands there already (the sky in a window, on a roof's snow): nothing of its own on the lane (order 136). */
  light?: boolean;
  /** Drawn once the light has fallen on the walls (`late`), for what a wall's glare would bleach: Loki on his balcony. */
  late?: boolean;
  /** A lamp in a wood at night (order 137, ADR 0116): drawn by the level once its dark lies over the street (`nightWorn`), so it glows; it lights nothing but itself. */
  dark?: boolean;
  /**
   * It is a lit thing by night (order 143, ADR 0122): drawn on the near layer once the layer's haze and its night lie there, so its lamps shine and its
   * colours are its own; what is not lit on it, it paints in the hour's colours itself.
   */
  shines?: boolean;
  /** One of many that hang on the way between two flags (order 137): it goes with its flag, but the one he sees go there is another. */
  way?: boolean;
  /** It says where it draws (`marks`), so its layer's haze and hour go no further than that (order 141): every one on the layer must, or none. */
  marked?: boolean;
  /** How far it reaches to each side, coming off too. */
  half: number;
  /** The steps until it is itself again and still. */
  ends: number;
  /** Its pictures, made one a frame before they are wanted; one that is long to make may have a part of the work done in a frame before, and give nothing. */
  ahead?: readonly (() => Frame | void)[];
  /**
   * Drawn at (x, y) of the street's canvas: `age` as `worn` gives it, `t` the step; `me` the viking's middle, for one who sees him; `soon`, the steps
   * the ring still needs to it once its flag is touched, for who comes for it and must be on the way by then (order 141), else nought.
   */
  draw(x: number, y: number, age: number, t: number, me: View["him"], soon?: number): void;
}

const lists = new Map<LevelDef, readonly Worn[]>();
let wardrobe: ((def: LevelDef) => readonly Worn[]) | null = null;
/** Who knows what a level wears (`alive/wardrobe.ts` says so as it is read). */
export const dresser = (f: typeof wardrobe) => void (wardrobe = f);
export function wornIn(def: LevelDef): readonly Worn[] {
  let l = lists.get(def);
  if (!l) lists.set(def, (l = def.art.dressed ? (wardrobe?.(def) ?? []) : []));
  return l;
}

/**
 * How far off its flag a thing on a far layer is when the ring sets out: where it stands on the screen as he touches the flag (the view's
 * middle is `LEAD` px past it), so the ring takes it as it is seen to pass it.
 */
export const LEAD = 56;
export function ringPlace(w: Worn): { x: number; y: number } {
  const f = now.flags[w.flag];
  const dx = w.dx ?? 0;
  // How high it is seen: by the flag's own foot where its layer climbs with the view.
  const y = typeof w.y === "number" ? w.y - 30 : (f?.bottom ?? 0) - 30;
  if (!f || w.at === 1 || (view.reduced && !w.own)) return { x: w.x + dx, y };
  const mid = f.x + LEAD;
  return { x: mid + (w.x - mid) * w.at + dx, y };
}
const ageOf = (w: Worn) => {
  const p = ringPlace(w);
  return since(w.flag, p.x, p.y);
};
const soonOf = (w: Worn) => {
  const p = ringPlace(w);
  const age = reached(w.flag, p.x, p.y);
  return age < 0 && age > -Infinity ? -age : 0;
};

/** The pieces on one layer, those in view, onto the canvas that is the target. */
export function drawWorn(def: LevelDef, at: Worn["at"], t: number, late = false, dark = false, shines = false) {
  if (!DRESSED.on) return;
  const s = at === 1 || view.reduced ? 0 : Math.round((1 - at) * RISE.now);
  // The camera as the layer's own canvas has it (main.ts's `farPass`): a level's own climb is reckoned from it too.
  // On an upright screen that is `down` further (`farDown`), which is taken off again there.
  const camY = view.camY;
  const down = at !== 1 ? farDown(now.stands, def) : 0;
  view.camY += s;
  for (const w of wornIn(def)) {
    if (w.at !== at || !!w.late !== late || !!w.dark !== dark || !!w.shines !== shines) continue;
    const x = at !== 1 && view.reduced && w.own ? Math.round(ringPlace(w).x) : (w.dx ?? 0) + (at === 1 ? w.x : layerX(w.x, at) + view.camX);
    if (x + w.half < view.camX || x - w.half > view.camX + view.w) continue;
    let y = w.y;
    if (typeof y !== "number") {
      view.camY += down;
      y = y();
      view.camY -= down;
    }
    const foot = y;
    worn(ageOf(w), (age) => w.draw(x, foot, age, t, now.him, soonOf(w)));
  }
  view.camY = camY;
}

/** On the street's canvas, once the light has fallen on its walls: the pieces that keep their colours there (`late`), in the hour's tint. */
export function lateWorn(stage: Stage, def: LevelDef, v: View) {
  if (!DRESSED.on || !wornIn(def).some((w) => w.late && w.x + w.half >= view.camX && w.x - w.half <= view.camX + view.w)) return;
  const was = ctx();
  stage.pass(stage.depth(1), () => drawWorn(def, 1, v.t, true), v.sky.phase);
  target(was);
}

/** Over the dark of a wood, on the street's canvas: his lamps in it (`dark`). The level calls it from its own night. */
export const nightWorn = (def: LevelDef, t: number) => drawWorn(def, 1, t, false, true);

/** Where on the screen the marked pieces of this pass have drawn. */
const box = { x0: 0, y0: 0, x1: 0, y1: 0 };
/** Something is drawn at (x, y) of the world, `w` by `h`. */
export function marks(x: number, y: number, w: number, h: number) {
  const [sx, sy] = [x - view.camX, y - view.camY];
  if (sx < box.x0) box.x0 = sx;
  if (sy < box.y0) box.y0 = sy;
  if (sx + w > box.x1) box.x1 = sx + w;
  if (sy + h > box.y1) box.y1 = sy + h;
}

/** On the near layer's canvas, once the layer is drawn: its pieces, in its haze and its hour. */
export function farWorn(stage: Stage, def: LevelDef, v: View, keep?: ReadonlySet<number>) {
  flagsAt(def, v);
  const list = DRESSED.on ? wornIn(def).filter((w) => w.at === 0.4) : [];
  if (!list.length) return;
  // While one is coming off, no far layer is kept from the frame before (`quality.show`, order 128): it would be drawn over itself.
  const busy = list.some((w) => {
    const a = ageOf(w);
    return a >= 0 && a < w.ends;
  });
  if (busy) quality.show = holding = true;
  else if (holding) {
    holding = false;
    delete quality.show;
  }
  if (keep?.has(0.4)) return;
  const inView = (w: Worn) => {
    const x = view.reduced && w.own ? ringPlace(w).x - view.camX : layerX(w.x, 0.4) + (w.dx ?? 0);
    return x + w.half >= 0 && x - w.half <= view.w;
  };
  const was = ctx();
  const onto = stage.depth(0.4);
  if (list.some((w) => w.shines && inView(w))) {
    target(onto);
    drawWorn(def, 0.4, v.t, false, false, true);
    target(was);
  }
  if (!list.some((w) => !w.shines && inView(w))) return;
  const to: CanvasRenderingContext2D[] = [];
  stage.pass(onto, () => {
    Object.assign(box, { x0: view.w, y0: view.h, x1: 0, y1: 0 });
    drawWorn(def, 0.4, v.t);
    if (!list.every((w) => w.marked || w.shines)) return;
    // The pass hazes, tints and copies the whole view: here no more of it than there is something in.
    to.push(onto, ctx());
    for (const g of to) {
      g.save();
      g.beginPath();
      g.rect(Math.floor(box.x0) - 1, Math.floor(box.y0) - 1, Math.max(0, Math.ceil(box.x1 - box.x0) + 3), Math.max(0, Math.ceil(box.y1 - box.y0) + 3));
      g.clip();
    }
  }, v.sky.phase, hazeOf(def)[2] * HAZED, farAirOf(def, v.sky.phase));
  for (const g of to) g.restore();
  target(was);
}
/** His things stand out a little from what they are on: this much of their layer's haze. */
const HAZED = 0.5;

/** After a picture: the next of the level's pieces' pictures is made, and copied once where nobody sees it. */
let made = 0;
let madeFor: LevelDef | null = null;
let pieces = 0;
let waited = 0;
export function ahead(def: LevelDef) {
  if (!DRESSED.on) return;
  if (madeFor !== def) (madeFor = def), (made = 0);
  // A frame that has just made something of the level's own has done enough (three in a row at most: his are to be ready in time).
  const n = piecesMade();
  if (n !== pieces && waited < 3) return void ((pieces = n), waited++);
  waited = 0;
  overheadOf(def)?.ahead();
  const all = wornIn(def).flatMap((w) => w.ahead ?? []);
  const f = all[made++]?.();
  if (f) stamp(f, view.camX - 900, view.camY);
  pieces = piecesMade();
}

// --- Over the whole place (order 136, ADR 0115) ------------------------------------------------------------------------------------------

/** What he has hung over a whole level: its sky, let go a part at a flag. Behind everything, on the sky's own canvas, both ways up. */
export interface Overhead {
  /** It needs the whole sky: upright, the far ridge stands lower under it. */
  low?: boolean;
  /**
   * `ages`: how long ago each flag let go its part, in steps (less than nought: not yet); `t` the step; `still`: nothing waves (reduced motion, the
   * lower rungs of the quality ladder). `top`: the first row under the page's bar. False where there is nothing to draw.
   */
  draw(ages: readonly number[], t: number, still: boolean, top: number): boolean;
  /** After a picture: one small part of what is wanted next is made. */
  ahead(): void;
  /** Whether it is the hour it hangs in: a player may ask for another on the map, and then nothing on the ground has its light either. */
  hour(here: boolean): void;
}
const overs = new Map<LevelDef, Overhead | null>();
let hanger: ((def: LevelDef) => Overhead | null) | null = null;
export const hangs = (f: typeof hanger) => void (hanger = f);
export function overheadOf(def: LevelDef): Overhead | null {
  if (!def.art.overhead) return null;
  // (Switched off: what was hung is told so, or the level would go on as if it were there.)
  if (!DRESSED.on) return overs.get(def)?.hour(false), null;
  let o = overs.get(def);
  if (o === undefined) overs.set(def, (o = hanger?.(def) ?? null));
  return o;
}

/**
 * The sky's own clock: a flag's part has been going for as many steps as it has been drawn since, but those a boss was awake in do not count: while
 * he fights, nothing over him changes. A flag first seen raised (a kept run come back) is as old as it is.
 */
const above: { def: LevelDef | null; t: number; ages: number[] } = { def: null, t: 0, ages: [] };
export function agesOver(def: LevelDef, raised: readonly (number | null)[], t: number, awake: boolean): readonly number[] {
  if (above.def !== def || t < above.t) (above.def = def), (above.ages = []), (above.t = t);
  const by = awake ? 0 : t - above.t;
  above.t = t;
  above.ages = raised.map((at, i) => (at === null ? -1 : (above.ages[i] ?? -1) < 0 ? Math.max(0, t - at) : above.ages[i] + by));
  return above.ages;
}

// --- The ring -----------------------------------------------------------------------------------------------------------------------------

/** Plain daylight, and its brightest. */
export const DAY = ["#fff6e0", "#fffdf6"] as const;
/** After dark it is lamplight, and less of it. */
const LAMPLIGHT = ["#ffd9a0", "#ffe9c4"] as const;
/**
 * The ring of daylight from a raised flag: whole on the backdrop (1), and a faint share on the ground (2), before anything that stands on it is
 * drawn, so what can hurt him, what he takes and the ledges keep their edges while it passes. On the street's own canvas `g`, as the falling light is.
 */
export function drawRing(part: 1 | 2, g: CanvasRenderingContext2D) {
  if (view.reduced || !DRESSED.on) return;
  for (const f of now.flags) {
    if (f.raisedAt === null) continue;
    const age = now.t - f.raisedAt;
    if (age < 0 || age >= RING_STEPS) continue;
    const r = START + SPEED * age;
    const x = f.x + 4 - view.camX;
    const y = f.bottom - 30 - view.camY;
    const thin = (age < 30 ? 1 : 1 - (age - 30) / (RING_STEPS - 30)) * (part === 1 ? 1 : GROUND_SHARE);
    g.save();
    const [soft, bright] = now.phase !== "day" ? LAMPLIGHT : DAY;
    for (const [w, off, alpha, edge] of [[50, -27, 0.08, 0], [30, -15, 0.12, 0], [14, -6, 0.18, 0], [4, -1, 0.46, 1]] as const) {
      if (r + off <= 0) continue;
      g.globalAlpha = alpha * thin * (now.phase !== "day" ? (edge ? 0.7 : 0.4) : 1);
      g.strokeStyle = edge ? bright : soft;
      g.lineWidth = w;
      g.beginPath();
      g.arc(x, y, r + off, 0, Math.PI * 2);
      g.stroke();
    }
    g.restore();
  }
}

/** What the light shakes off as it goes: a few specks of his glitter, falling behind it. */
export function drawGlitter() {
  if (view.reduced || !DRESSED.on) return;
  for (const f of now.flags) {
    if (f.raisedAt === null) continue;
    const age = now.t - f.raisedAt;
    if (age < 0 || age >= RING_STEPS) continue;
    for (let i = 0; i < 26; i++) {
      const at = 2 + i * 1.5;
      const k = age - at;
      if (k < 0 || k > 26) continue;
      const w = i * 2.4 + 0.5;
      const d = START + SPEED * at;
      R(Math.round(f.x + 4 + Math.cos(w) * d), Math.round(f.bottom - 30 + Math.sin(w) * d * 0.8 + k * k * 0.05), k < 14 && i % 3 === 0 ? 2 : 1, 1, i % 4 === 0 ? ENEMY.lime : i % 2 ? ENEMY.hotPink : ENEMY.plumLight);
    }
  }
}
