import { R, light, mix, view } from "@larshansen/pixelkit/paint";
import { INK, ROLES, SNOW, WHITE } from "@larshansen/pixelkit/palette";
import * as WINTER from "@larshansen/pixelkit/swatches/winter";
import { BANK, bankAt, type Plough } from "../game/plough";
import { outlined, plain } from "../render/sprite";
import { standTop } from "../render/stand";
import type { View } from "./types";

// The bank the plough leaves him in its last round (order 149, ADR 0135), drawn: the snow on its blade as it comes up, its shadow on the
// street, the load in the air (outlined in the warning red: it hurts), and the brøytekant it becomes, grey at the foot, grit and a glove in it.

const TONES = [WINTER.bankShade, mix(WINTER.bankShade, SNOW.lying, 0.55), SNOW.lying, mix(SNOW.lying, WHITE, 0.6), WHITE];

/** A heap's rectangles (from its foot's left end: x, how far up its top is, w, h, tone) and its lights (the same, and which). Worked out once for each heap: it is drawn every frame. */
interface Heap {
  rects: [number, number, number, number, number][];
  lights: [number, number, number, number, string][];
}
const heaps = new Map<string, Heap>();
/** After dusk it keeps its white, as snow does in the headlamps: its crust most, the rest of it a little, its shaded side least. */
const LIT = ["rgba(214, 226, 242, 0.62)", "rgba(190, 206, 234, 0.4)", "rgba(150, 172, 214, 0.26)"];
function heapOf(w: number, h: number, seed: number, clod: boolean): Heap {
  const id = `${w} ${h} ${seed} ${clod}`;
  const had = heaps.get(id);
  if (had) return had;
  const top = (dx: number) => {
    const u = Math.abs((dx + 0.5) / (w / 2) - 1);
    const lumps = ((dx * 7 + seed * 3) % 5) * 0.35 + 1.6 * Math.sin(dx * 0.8 + seed);
    return Math.max(1, Math.min(h, Math.round(h * Math.min(1, 1.45 * (1 - u ** 1.7)) + (u < 0.93 ? lumps * Math.min(1, 1.3 - u) : 0) - 1)));
  };
  const out: Heap = { rects: [], lights: [] };
  /** Its pixels, a row a string of tones, from the foot up. */
  const rows = Array.from({ length: h }, () => new Array<number>(w).fill(-1));
  for (let dx = 0; dx < w; dx++) {
    const tall = top(dx);
    const under = clod ? Math.max(0, Math.round(3 * Math.abs((dx + 0.5) / (w / 2) - 1) + ((dx * 5) % 3) - 1)) : 0;
    // Lit where it faces the top left, shaded where a lump stands before it and at its foot.
    const slope = top(Math.max(0, dx - 2)) - top(Math.min(w - 1, dx + 2));
    for (let k = under; k < tall; k++) {
      const deep = tall - k;
      const tone = deep === 1 ? 4 : deep < 4 ? (slope > 2 ? 2 : 3) : (dx * 3 + k * 5 + seed) % 11 === 0 ? 1 : k < h * 0.3 || slope > 3 ? 1 : 2;
      rows[k][dx] = k === 0 && !clod ? 0 : tone;
    }
    const crust = Math.min(slope > 2 ? 2 : 4, tall - under);
    if (crust > 0) out.lights.push([dx, tall, 1, crust, LIT[0]]);
    if (tall - under > crust) out.lights.push([dx, tall - crust, 1, tall - under - crust, LIT[slope > 2 || dx > w * 0.72 ? 2 : 1]]);
  }
  // Each row's runs of one tone; those of the row's commonest laid under the rest as one where nothing is missing between.
  rows.forEach((row, k) => {
    const from = row.findIndex((v) => v >= 0);
    const to = w - [...row].reverse().findIndex((v) => v >= 0);
    if (from < 0) return;
    const whole = !row.slice(from, to).includes(-1);
    const count = (n: number) => row.filter((v) => v === n).length;
    const base = whole ? [0, 1, 2, 3, 4].reduce((a, n) => (count(n) > count(a) ? n : a)) : -1;
    if (whole) out.rects.push([from, k + 1, to - from, 1, base]);
    for (let i = from; i < to; ) {
      let j = i;
      while (j < to && row[j] === row[i]) j++;
      if (row[i] >= 0 && row[i] !== base) out.rects.push([i, k + 1, j - i, 1, row[i]]);
      i = j;
    }
  });
  heaps.set(id, out);
  return out;
}
/** A heap of snow, `w` wide and `h` high, its foot's middle at (x, y): lumps of all sizes, lit from the top left. `clod`: a load in the air, ragged under too. */
function heap(x: number, y: number, w: number, h: number, seed: number, clod = false) {
  const x0 = Math.round(x - w / 2);
  const { rects, lights } = heapOf(w, h, seed, clod);
  for (const [dx, up, rw, rh, tone] of rects) R(x0 + dx, y - up, rw, rh, TONES[tone]);
  for (const [dx, up, rw, rh, colour] of lights) light(x0 + dx, y - up, rw, rh, "soft", colour);
}

/** How its blade is while it leaves him a bank, `age` steps in: how far up it is, how far back it is tipped (0 to 1), and how much snow is on it (0 to 1). */
export function blade(age: number) {
  const { back, hold, air } = BANK;
  if (age < back) return { up: Math.round(4 + (12 * age) / back), tip: 0, load: Math.min(1, 0.3 + age / back) };
  // Tipped back like a spoon, held, and let go.
  if (age < back + hold) return { up: 16, tip: Math.min(1, (age - back) / 8), load: 1 };
  const down = age - back - hold;
  return { up: Math.max(0, 20 - Math.round((20 * down) / (air - 6))), tip: Math.max(-1, 1 - down / 2), load: 0 };
}
/** The snow on the blade: its middle `x`, its foot at `y`. */
export function load(x: number, y: number, much: number, v: View) {
  if (much <= 0) return;
  heap(x, y, 14 + Math.round(8 * much), 5 + Math.round(7 * much), 1, true);
  // It runs off the edge as it comes up.
  if (!view.reduced && much < 1) plain(() => [0, 1, 2].forEach((k) => R(x - 8 + k * 7, y + ((v.t * 2 + k * 9) % 14), 1, 2, TONES[3])));
}

/** Its shadow, the load in the air, the bank. */
export function drawBank(p: Plough, v: View) {
  if (!p.snow) return;
  const g = p.def.floor;
  const x = p.snow.x;
  const at = bankAt(p, v.t);
  if (!at?.lies) {
    // Where it comes down: there from the step the blade tips, growing as it falls.
    const near = Math.min(1, (v.t - p.snow.at) / (BANK.hold + BANK.air));
    const w = Math.round(BANK.w * (0.6 + 0.4 * near)) & ~1;
    plain(() => {
      R(x - w / 2, g, w, 2, INK);
      R(x - w / 2 + 2, g - 1, w - 4, 4, INK);
      R(x - w / 2 + 6, g + 3, w - 12, 1, INK);
    });
  }
  if (!at) return;
  if (at.lies) {
    outlined(() => {
      heap(x, g, BANK.w + 8, BANK.h, 2);
      // What a plough picks up on its way: grit, a twig, somebody's glove.
      for (const [dx, dy] of [[-9, 4], [-3, 8], [5, 5], [10, 3], [1, 2]] as const) R(x + dx, g - dy, 1, 1, INK);
      R(x + 6, g - 9, 3, 3, WINTER.cab);
      R(x + 9, g - 10, 1, 2, WINTER.cab);
    }, undefined, ROLES.calm);
    // It goes when the plough comes: its pieces sit loose from when it revs.
    standTop(x - BANK.w / 2, g - BANK.h, BANK.w, "gives", p.phase === "windup" || p.phase === "charge", v.t);
    return;
  }
  const y = g - Math.round(at.up);
  outlined(() => {
    heap(at.x, y, 24, 14, 3, true);
    // What is slower than the rest of it, behind.
    R(at.x - p.dir * 15 - 2, y - 11, 4, 3, TONES[2]);
    R(at.x - p.dir * 21 - 1, y - 7, 2, 2, TONES[3]);
  });
  if (!view.reduced) plain(() => [0, 1, 2, 3, 4, 5].forEach((k) => R(at.x - p.dir * (8 + k * 5) + ((k * 3) % 5), y - 10 + ((k * 7) % 12), k % 2 ? 1 : 2, k % 2 ? 1 : 2, TONES[3 + (k % 2)])));
}
