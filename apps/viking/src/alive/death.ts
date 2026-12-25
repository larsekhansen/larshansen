import { R, ctx, mix, view } from "@larshansen/pixelkit/paint";
import { ROLES, WHITE } from "@larshansen/pixelkit/palette";
import { outlined } from "../render/sprite";
import type { Leave } from "./natural";

// A beaten enemy's death (order 23, section 1): three frames within the eight steps the squash took (order 19), made
// from the enemy's own shape as it was drawn the moment before, so every look has them. Since order 27 the three frames
// are its glamour breaking (below): hit, turned, leaving; the steps are as they were (`DEATH`, `deathFrame`).

/** A beaten enemy's shape as it was drawn: its rectangles (world pixels, four numbers each) and their colours. */
export interface Shape {
  r: number[];
  c: string[];
}

/** Steps each frame of a death starts at, and its whole length; with reduced motion, the hit's length and the whole. */
export const DEATH = { fold: 2, gone: 5, end: 8, reducedGone: 7, reducedEnd: 14 };

/** The frame of a death at `age` steps: 0 hit, 1 fold, 2 gone; -1 when it is over. */
export function deathFrame(age: number, reduced: boolean): number {
  if (reduced) return age < DEATH.reducedGone ? 0 : age < DEATH.reducedEnd ? 2 : -1;
  return age < DEATH.fold ? 0 : age < DEATH.gone ? 1 : age < DEATH.end ? 2 : -1;
}

// --- The glamour breaks (order 27, section 2; ADR 0050) ------------------------------------------------------------
//
// Nobody dies in this game any more. When he stomps an invader the glam goes and it is itself again, in the frames and
// steps the death took (three frames, eight steps), and then it leaves, drawing only, gone within a second or so:
//
//   hit      steps 0 and 1: its glammed shape flashed pale, a pixel up; its marks (the shades, the crest) fly off up
//            and back, turning nothing, falling, fading; a burst of glitter in its neons (the page's particles)
//   turned   steps 2 to 4: its natural self (the same map without its marks, in its natural ramp), outlined in the calm
//            pale, a hop as it shakes the spell off
//   leaving  from step 5: its natural self going its own way, away from him (a rat runs off, a bird flies up, a guard
//            walks away shaking his head, a swan swims off, a fish dives, a cart rolls away; a statue or a fire stays
//            where it is), fading from step 30 and gone at 48
//
// Reduced motion: no flying marks, no glitter, nothing leaving: its glammed self held, then its natural self, still,
// then gone.

/** A broken glamour: the shapes it was drawn in a step before (glammed; natural, still and in a step of its cycle; its marks alone), how it leaves, and which way. */
export interface Broken {
  glammed: Shape;
  natural: [Shape, Shape];
  marks: Shape | null;
  leave: Leave;
  /** Away from him: right (1) or left (-1). */
  away: number;
  /** What his stomp does to it in the hit's two steps (order 76): a body flattened, a bird flattened with its feathers knocked loose, a machine dented. */
  struck?: Struck;
  /** The world row its feet stood on (order 76): what it draws under them, a pedestal or a nest, is not squashed. */
  feet?: number;
  /**
   * The top of the water it leaps from, a jumper's (order 77): nothing of it is drawn below it, so a salmon's dive goes under the river (it
   * was drawn sinking over it for forty steps).
   */
  under?: number;
}

// --- The stomp, the kind's own (order 76) ----------------------------------------------------------------------------------
//
// The hit's two steps were its glammed shape flashed pale a pixel up, with no outline: at a phone's size a pale ghost a third the
// pixels it had (its outline gone), so it read as gone two steps early, and every kind went out alike. Now, in the same two steps:
// its glammed shape squashed under his feet, its colours lit a little, in the calm outline (it can no longer hurt him: the outline
// its natural self keeps from the next step). Each kind its own way:
//
//   body     flattened: its feet where they were, a pixel lower (four fifths of its height for a machine's top half) on the step
//            he lands (his feet on its outline) and three fifths of its height on the next (he is already rising off it), half
//            again as wide as the height it lost
//   bird     flattened so, and its feathers knocked loose: five in its own colours, thrown up and out, drifting down, gone by step 24
//   machine  dented: its top half pressed down (its wheels and base as they were), the middle third a pixel deeper, two bits
//            (a nut, a spring) jumping off it and falling, gone by step 20
//
// With reduced motion as before, but its glammed self held in the calm outline (it was drawn with none). Nothing of it changes
// what the rules do, nor a step of the death's time (`DEATH`, `BREAK`).

export type Struck = "body" | "bird" | "machine";
/** The looks that are birds (their natural names, `alive/natural.ts`). */
const BIRDS = new Set(["pigeon", "gull", "crow", "gull (thrower)", "pigeonfly", "magpie", "nester", "owl", "duck", "goose", "coot", "penguin", "swan"]);
/** The looks that are machines: wheels, a frame, a cart. */
const MACHINES = new Set(["scooter", "bicycle", "trolley", "hotdog", "balloons", "forklift"]);
export const struckOf = (look: string): Struck => (BIRDS.has(look) ? "bird" : MACHINES.has(look) ? "machine" : "body");

/** Its height on the step he lands (at most a pixel less: his feet are on its outline) and on the next. */
export const SQUASH = [0.8, 0.6];

/** A shape as a grid of its colours (the last drawn over), from its least x and y. */
function gridOf(s: Shape) {
  let x0 = Infinity;
  let y0 = Infinity;
  let x1 = -Infinity;
  let y1 = -Infinity;
  for (let i = 0; i < s.r.length; i += 4) {
    x0 = Math.min(x0, Math.round(s.r[i]));
    y0 = Math.min(y0, Math.round(s.r[i + 1]));
    x1 = Math.max(x1, Math.round(s.r[i] + s.r[i + 2]));
    y1 = Math.max(y1, Math.round(s.r[i + 1] + s.r[i + 3]));
  }
  const w = Math.max(0, x1 - x0);
  const h = Math.max(0, y1 - y0);
  const g: string[] = new Array(w * h).fill("");
  for (let i = 0; i < s.r.length; i += 4)
    for (let y = Math.round(s.r[i + 1]); y < Math.round(s.r[i + 1] + s.r[i + 3]); y++)
      for (let x = Math.round(s.r[i]); x < Math.round(s.r[i] + s.r[i + 2]); x++) g[(y - y0) * w + x - x0] = s.c[i / 4];
  return { g, x0, y0, w, h };
}

/** Its pixels in rows of one colour, as a shape. */
function runsOf(px: Map<number, Map<number, string>>): Shape {
  const r: number[] = [];
  const c: string[] = [];
  for (const [y, row] of [...px].sort((a, b) => a[0] - b[0])) {
    const xs = [...row.keys()].sort((a, b) => a - b);
    for (let i = 0; i < xs.length; ) {
      let j = i;
      while (j + 1 < xs.length && xs[j + 1] === xs[j] + 1 && row.get(xs[j + 1]) === row.get(xs[i])) j++;
      r.push(xs[i], y, j - i + 1, 1);
      c.push(row.get(xs[i])!);
      i = j + 1;
    }
  }
  return { r, c };
}

/**
 * A shape squashed (`k` of its height, its feet where they were) or, a machine, dented: nearest pixel for pixel (order 76). `feet`: the
 * world row its feet stand on; what it draws below them (a ring-thrower's pedestal, a nest, its water) is left as it is.
 */
export function squashed(s: Shape, k: number, how: Struck, feet?: number): Shape {
  const { g, x0, y0, w, h } = gridOf(s);
  const px = new Map<number, Map<number, string>>();
  const put = (x: number, y: number, c: string) => {
    if (!c) return;
    let row = px.get(y);
    if (!row) px.set(y, (row = new Map()));
    row.set(x, c);
  };
  // Its rows over its feet are squashed; those under them stay.
  const fh = upper(h, y0, feet);
  for (let y = fh; y < h; y++) for (let x = 0; x < w; x++) put(x0 + x, y0 + y, g[y * w + x]);
  if (how === "machine") {
    // Its top half pressed down into `k` of its height; the middle third a pixel deeper; below the half as it was.
    const mid = Math.floor(fh / 2);
    const top = Math.max(1, Math.round(mid * k));
    for (let y = mid; y < fh; y++) for (let x = 0; x < w; x++) put(x0 + x, y0 + y, g[y * w + x]);
    for (let r = 0; r < top; r++) {
      const sy = Math.min(mid - 1, Math.floor(((r + 0.5) * mid) / top));
      for (let x = 0; x < w; x++) {
        const dent = x >= w / 3 && x < (2 * w) / 3 ? 1 : 0;
        put(x0 + x, y0 + mid - top + r + dent, g[sy * w + x]);
      }
    }
    return runsOf(px);
  }
  const h2 = Math.max(1, Math.round(fh * k));
  const w2 = Math.round(w * (1 + (1 - k) * 0.5));
  const ox = x0 - Math.floor((w2 - w) / 2);
  for (let r = 0; r < h2; r++) {
    const sy = fh - 1 - Math.min(fh - 1, Math.floor(((r + 0.5) * fh) / h2));
    for (let x = 0; x < w2; x++) put(ox + x, y0 + fh - 1 - r, g[sy * w + Math.min(w - 1, Math.floor(((x + 0.5) * w) / w2))]);
  }
  return runsOf(px);
}
/** How many of a shape's `h` rows (from `y0`) stand over its feet: all of them, unless something of it is drawn under them. */
const upper = (h: number, y0: number, feet?: number) => (feet === undefined ? h : Math.max(1, Math.min(h, feet - y0)));

/** What a stomp leaves of it, made once a beaten enemy: its two squashed shapes, and the colours its feathers or bits are in. */
const struckShapes = new WeakMap<Broken, { shapes: Shape[]; top: number; cx: number; inks: string[] }>();
function struckOfBroken(b: Broken) {
  let s = struckShapes.get(b);
  if (!s) {
    const how = b.struck ?? "body";
    // On the step he lands it gives no more than a pixel under his feet, so his feet stand on its outline.
    const { h, y0: top } = gridOf(b.glammed);
    const fh = upper(h, top, b.feet);
    const shapes = SQUASH.map((k, i) => squashed(b.glammed, i === 0 && fh > 1 ? Math.max(k, (fh - 1) / fh) : k, how, b.feet));
    const { x0, y0, w } = gridOf(shapes[1]);
    // Its own colours, as its natural self has them: the commonest first, then the lightest and the darkest.
    const count = new Map<string, number>();
    const n = b.natural[0];
    for (let i = 0; i < n.c.length; i++) count.set(n.c[i], (count.get(n.c[i]) ?? 0) + n.r[i * 4 + 2]);
    const byCount = [...count.keys()].sort((a, c) => count.get(c)! - count.get(a)!);
    const light = (c: string) => parseInt(c.slice(1, 3), 16) + parseInt(c.slice(3, 5), 16) + parseInt(c.slice(5, 7), 16);
    const byLight = [...count.keys()].filter((c) => c.startsWith("#") && c.length === 7).sort((a, c) => light(c) - light(a));
    const inks = [byCount[0] ?? WHITE, byLight[0] ?? WHITE, byLight[byLight.length - 1] ?? WHITE];
    struckShapes.set(b, (s = { shapes, top: y0, cx: x0 + w / 2, inks }));
  }
  return s;
}
/** A feather's way: across and up a step, as thrown. */
const FEATHERS = [[-1.1, -1.4], [-0.55, -1.9], [0.1, -2.1], [0.7, -1.7], [1.25, -1.2]];
/** A machine's bits: across and up a step, and which ink (0 its commonest, 1 its lightest, 2 its darkest), and its size. */
const BITS = [[-0.9, -1.8, 2, 1, 1], [1.0, -2.2, 1, 1, 2], [0.4, -1.4, 0, 2, 1]];

/** Draws what his stomp does to it at `age` (0 or 1, the hit's steps), and what it knocks loose until it is gone. */
function drawStruck(b: Broken, age: number) {
  const s = struckOfBroken(b);
  const g = ctx();
  if (age < DEATH.fold) outlined(() => shapeAt(s.shapes[Math.min(age, 1)], 0, 0, (c) => mix(c, WHITE, 0.3)), undefined, ROLES.calm);
  if (b.struck === "bird" && age < 24) {
    const a = g.globalAlpha;
    g.globalAlpha = a * (age < 12 ? 1 : (24 - age) / 12);
    FEATHERS.forEach(([vx, vy], i) => {
      // Thrown out fast, slowed by the air in ten steps, then drifting down, swaying.
      const t = Math.min(age, 10);
      const x = Math.round(s.cx + vx * t * 1.5 + (age > 10 ? Math.sin(age * 0.45 + i * 2) * 1.2 : 0));
      const y = Math.round(s.top - 1 + vy * t * 0.9 + Math.max(0, age - 10) * 0.3);
      // Tumbling: lying flat, then on end, every four steps.
      const flat = (Math.floor(age / 4) + i) % 2 === 0;
      R(x, y, flat ? 2 : 1, flat ? 1 : 2, s.inks[i % 2]);
    });
    g.globalAlpha = a;
  }
  if (b.struck === "machine" && age < 20) {
    const a = g.globalAlpha;
    g.globalAlpha = a * (1 - age / 20);
    for (const [vx, vy, ink, w, h] of BITS) R(Math.round(s.cx + vx * age), Math.round(s.top + vy * age + 0.11 * age * age), w, h, s.inks[ink]);
    g.globalAlpha = a;
  }
}

/** How long a broken glamour is drawn, in steps: its natural self fades from `fade` and is gone at `end`. */
export const BREAK = { fade: 30, end: 48, reducedNatural: 7 };

/** Where its natural self is, `age` steps after the stomp, as it leaves its way (pixels from where it was). */
export function leaving(leave: Leave, away: number, age: number): { dx: number; dy: number; frame: number } {
  const a = Math.max(0, age - DEATH.gone);
  const step = Math.floor(age / 3) % 2;
  switch (leave) {
    case "run":
      return { dx: Math.round(away * (a * 1.4 + a * a * 0.04)), dy: 0, frame: step };
    case "fly":
      return { dx: Math.round(away * a * 1.1), dy: -Math.round(a * 1.1 + a * a * 0.03), frame: Math.floor(age / 2) % 2 };
    case "walk":
      // Shaking its head as it goes: a pixel back and forth every few steps.
      return { dx: Math.round(away * a * 0.55) + (Math.floor(age / 4) % 2), dy: 0, frame: step };
    case "swim":
      return { dx: Math.round(away * a * 0.8), dy: 0, frame: step };
    case "dive":
      return { dx: Math.round(away * a * 0.3), dy: Math.round(a * 0.9), frame: 0 };
    case "roll":
      return { dx: Math.round(away * (a * 1.1 + a * a * 0.03)), dy: 0, frame: step };
    default:
      return { dx: 0, dy: 0, frame: 0 };
  }
}

/** Draws a recorded shape moved by (dx, dy), each rectangle's colour through `ink`; nothing of it at or below `under` (order 77). */
function shapeAt(s: Shape, dx: number, dy: number, ink?: (c: string) => string, under = Infinity) {
  for (let i = 0; i < s.r.length; i += 4) {
    const y = s.r[i + 1] + dy;
    const h = Math.min(s.r[i + 3], under - y);
    if (h > 0) R(s.r[i] + dx, y, s.r[i + 2], h, ink ? ink(s.c[i / 4]) : s.c[i / 4]);
  }
}

/** Draws a broken glamour `age` steps after the stomp; false once it is gone. */
export function drawBreak(b: Broken, age: number, reduced: boolean): boolean {
  if (age < 0 || age >= BREAK.end) return false;
  const g = ctx();
  // Put back as it was, never divided back: a hair over 1 is no alpha, the canvas ignores it, and the next pass is drawn see-through (order 129).
  const whole = g.globalAlpha;
  const fade = age >= BREAK.fade ? 1 - (age - BREAK.fade) / (BREAK.end - BREAK.fade) : 1;
  if (reduced) {
    // A plain change of colour: its glammed self, then its natural self in the calm outline, where it was. Since order 76 its glammed
    // self is held in the calm outline too (it was drawn with none, a pale shape on pale ground): beaten, it can no longer hurt him.
    if (age < BREAK.reducedNatural) return outlined(() => shapeAt(b.glammed, 0, 0), undefined, ROLES.calm), true;
    g.globalAlpha *= fade;
    outlined(() => shapeAt(b.natural[0], 0, 0), undefined, ROLES.calm);
    g.globalAlpha = whole;
    return true;
  }
  // The hit's two steps (order 76): squashed under his feet, the kind's own way, in the calm outline (`drawStruck`).
  if (age < DEATH.fold) drawStruck(b, age);
  else {
    const at = age < DEATH.gone ? { dx: 0, dy: age < 4 ? -1 : 0, frame: 0 } : leaving(b.leave, b.away, age);
    g.globalAlpha *= fade;
    // Its outline is cut at the water's top too (order 115, #164: its rim, two pixels, showed under it): the view is clipped there.
    const clip = b.under !== undefined && !!g.clip;
    if (clip) g.save(), g.beginPath(), g.rect(-1e4, -1e4, 2e4, b.under! - view.camY + 1e4), g.clip();
    outlined(() => shapeAt(b.natural[at.frame], at.dx, at.dy, undefined, b.under), undefined, ROLES.calm);
    if (clip) g.restore();
    g.globalAlpha = whole;
  }
  // A bird's feathers drift down, a machine's bits fall (order 76).
  if (age >= DEATH.fold) drawStruck(b, age);
  // Its marks fly off up and back, and fall, fading.
  if (b.marks && age < 26) {
    const m = 1 - age / 26;
    g.globalAlpha *= m;
    shapeAt(b.marks, -b.away * Math.round(age * 0.9), Math.round(-age * 1.5 + age * age * 0.07));
    g.globalAlpha = whole;
  }
  return true;
}
