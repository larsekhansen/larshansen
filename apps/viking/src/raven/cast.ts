import { LINE, plumage } from "../page/colours";
import { frame } from "../page/frame";
import { Pen, Plate, hex, mix, rnd, wander, type Ink } from "../page/ink";
import { OURS, front, head, type Face } from "../page/ravens";
import { MIENS, hisHead, hisShoulders, type Lit, type Mien } from "../page/viking";
import { balloon, lines } from "../page/words";
import { width } from "../render/letters";
import type { Set } from "./set";

// The two faces of a talk in a level (order 150, ADR 0137): what each of them does while a line stands, and how a face is painted. Nothing here knows
// the page: it is run in a worker of its own (`painter.ts`), and by the tests and the sheets in Bun.
//
// A face is a set of numbers (`Face` and `Mien` of the pages), so what is between two of them can be drawn too. When which face is shown: `acts.ts`.

type Two = readonly [number, number];
export interface RavenLook {
  face: Face;
  turn?: number;
  at?: Two;
  /** He looks straight at one (`AHEAD` in `acts.ts` names these). */
  both?: boolean;
}
const f = (of: Face, more: Partial<Face>): Face => ({ ...of, ...more });
const m = (of: Mien, more: Partial<Mien>): Mien => ({ ...of, ...more });

/** Ours, in the first talk of them all: he has a brother who is away all night, and he has said for a hundred years that it is nothing. */
export const RAVEN = {
  // «Broren min kom ikke hjem i går.» He says it out over the water, and looks quickly to see who heard.
  over: { face: f(OURS.far, { open: 0.74, look: [0.55, -0.2], gape: 0.02 }), turn: -0.06 },
  tells: { face: f(OURS.far, { open: 0.8, look: [0.6, -0.12], gape: 0.3, throat: 0.35 }), turn: -0.03, at: [2, 0] },
  glances: { face: f(OURS.dry, { open: 0.72, brow: 0.12, tilt: 0.15, look: [0.66, 0.16] }), turn: 0.04, at: [2, 2] },
  // «Hm?»: he has to say it again, then? He does not.
  waits: { face: f(OURS.dry, { open: 0.5, look: [0.6, 0.1] }), turn: 0.02 },
  lid: { face: f(OURS.dry, { open: 0.26, low: 0.18, brow: -0.2, look: [0.6, 0.1] }), turn: 0.05, at: [0, 2] },
  // «Det hender.»: every feather up, and down again: what he does for a shrug. Then whether it was believed.
  shrugs: { face: f(OURS.dry, { open: 0.34, brow: 0.35, tilt: 0.05, look: [-0.2, -0.35], gape: 0.2, throat: 1, crown: 0.95 }), turn: -0.17, at: [-3, -7] },
  settles: { face: f(OURS.dry, { open: 0.44, brow: 0.08, look: [-0.35, -0.12], throat: 0.05, crown: -0.1 }), turn: -0.1, at: [-2, 1] },
  checks: { face: f(OURS.dry, { open: 0.6, brow: 0.25, tilt: 0.3, look: [0.72, 0.1], throat: -0.05 }), turn: -0.07 },
  // «Men nå er Loke i byen.»
  sharp: { face: f(OURS.bitter, { open: 0.72, low: 0.2, brow: -0.55, tilt: -0.8, pupil: 0.34, look: [0.1, -0.5], gape: 0.34, throat: 0.75, crown: 0.45 }), turn: -0.14, at: [3, -3] },
  town: { face: f(OURS.annoyed, { open: 0.86, low: 0.2, brow: -0.5, tilt: -0.7, pupil: 0.3, look: [-0.55, -0.3], gape: 0.02, throat: 0.6, crown: 0.3 }), turn: -0.2, at: [0, -2] },
  // «Broren min elsker sånt.»: it is out before he has thought, and all of it shows; then he has never said it.
  fond: { face: f(OURS.quiet, { open: 0.92, low: 0.3, brow: 0.5, tilt: 0.35, pupil: 0.72, look: [0.35, 0.05], gape: 0.14, throat: 0.5, crown: 0.25 }), turn: 0.13, at: [-2, 5] },
  fonder: { face: f(OURS.quiet, { open: 0.78, low: 0.42, brow: 0.6, tilt: 0.4, pupil: 0.76, look: [0.15, 0.1], gape: 0.04, throat: 0.4, crown: 0.2 }), turn: 0.2, at: [-4, 8] },
  caught: { face: f(OURS.dry, { open: 1.05, low: 0, brow: 0.3, tilt: 0.1, pupil: 0.42, look: [0.75, 0], throat: -0.6, crown: -0.5 }), turn: 0.02 },
  never: { face: f(OURS.dry, { open: 0.44, low: 0.2, brow: -0.25, tilt: -0.3, look: [-0.6, -0.3], throat: 0.2 }), turn: -0.16, at: [-2, -2] },
  // «Vi må hente ham.»: at last straight at him.
  asks: { face: f(OURS.empty, { open: 0.98, low: 0, brow: 0.5, tilt: 0.42, pupil: 0.62, look: [0, 0.05], white: 0, glint: true, throat: 0, crown: 0 }), both: true },
  asked: { face: f(OURS.empty, { open: 0.9, low: 0.06, brow: 0.25, tilt: 0.15, pupil: 0.56, look: [0, 0.12], white: 0, glint: true, throat: 0, crown: 0.1 }), both: true },
  // Slottet (order 151). «Vindr!», said again for one who ran past it: out over the town, and then he listens, a little too long.
  calls: { face: f(OURS.loud, { open: 0.9, low: 0, brow: 0.3, tilt: 0.2, pupil: 0.4, look: [0.3, -0.5], gape: 0.62, throat: 0.9, crown: 0.2 }), turn: -0.26, at: [2, -8] },
  listens: { face: f(OURS.far, { open: 1.08, low: 0, brow: 0.45, tilt: 0.3, pupil: 0.6, look: [0.6, -0.3], throat: -0.5, crown: -0.5 }), turn: 0.12, at: [4, -4] },
  // «Da skal han svare»: that is how it is done. He says it as one says when the tram goes; and looks where the answer should have come from.
  rule: { face: f(OURS.dry, { open: 0.66, brow: 0.1, tilt: 0.05, look: [0.62, 0.06], gape: 0.24, throat: 0.3 }), turn: -0.02, at: [1, 0] },
  due: { face: f(OURS.far, { open: 0.84, brow: 0.3, tilt: 0.25, look: [-0.5, -0.32], throat: -0.1 }), turn: -0.14, at: [-1, -3] },
  // «Samme vind.» flat; «Finere ord.» with his brother's own bill in the air.
  same: { face: f(OURS.dry, { open: 0.4, low: 0.16, brow: -0.15, tilt: -0.1, look: [0.6, 0.1], gape: 0.1, throat: 0.1 }), turn: 0.05, at: [0, 2] },
  posher: { face: f(OURS.annoyed, { open: 0.3, low: 0.05, brow: 0.75, tilt: 0.15, pupil: 0.44, look: [0.3, 0.55], gape: 0.2, throat: 1, crown: 0.9 }), turn: -0.32, at: [-2, -7] },
  // And when nobody looks: out there, for as long as it lasts.
  misses: { face: f(OURS.quiet, { open: 0.86, low: 0.08, brow: 0.75, tilt: 0.7, pupil: 0.76, look: [-0.42, -0.16], throat: -0.7, crown: -0.55 }), turn: 0.1, at: [-3, 6] }
} as const satisfies Record<string, RavenLook>;

export const VIKING = {
  // There is a raven where he meant to sit, and it talks.
  bird: m(MIENS.startled, { open: 1.3, brow: 1.05, look: [0.55, 0.05], gape: 0.12 }),
  talks: m(MIENS.blank, { open: 1.22, brow: 0.85, tilt: 0.2, look: [0.5, 0.05], gape: 0, curve: -0.1, wide: 0.66 }),
  round: m(MIENS.aside, { open: 1, brow: 0.8, look: [-0.7, 0.05], curve: -0.1, wide: 0.7 }),
  hm: m(MIENS.hm, {}),
  hears: m(MIENS.hm, { gape: 0, brow: 0.4, wide: 0.6 }),
  doubt: m(MIENS.doubt, {}),
  doubts: m(MIENS.doubt, { open: 0.64, one: 1.15, curve: -0.25, nod: -0.04 }),
  // He has just seen it: the wig, and the arm.
  that: m(MIENS.aside, { open: 1.15, brow: 0.8, one: 0.2, look: [-0.6, -0.55], curve: -0.3, wide: 0.8, nod: -0.05 }),
  him: m(MIENS.set, { open: 0.86, brow: 0.1, tilt: -0.35, curve: -0.35 }),
  soft: m(MIENS.sees, { open: 0.98, brow: 0.6, tilt: 0.6, curve: 0.2 }),
  smiles: m(MIENS.coming, { open: 0.8, brow: 0.45, tilt: 0.45, curve: 0.75, look: [0.5, 0.05] }),
  looked: m(MIENS.sees, { open: 1.12, brow: 0.65, tilt: 0.5, curve: -0.05, look: [0.5, 0.05] }),
  nods: m(MIENS.set, { open: 0.7, brow: 0, tilt: -0.3, curve: 0.1, nod: 0.12 }),
  comes: m(MIENS.coming, { open: 0.94, brow: 0.15, tilt: -0.1, curve: 0.3, nod: 0 }),
  // Slottet (order 151). He tries the word without a sound, and it does not go in. Then he looks out for it too.
  tries: m(MIENS.hm, { open: 1.05, brow: 0.6, tilt: -0.1, one: 0.35, look: [-0.25, -0.7], curve: -0.1, gape: 0.3, wide: 0.4, nod: -0.04 }),
  tried: m(MIENS.hm, { open: 0.9, brow: 0.3, tilt: -0.2, one: 0.7, look: [-0.1, -0.6], curve: -0.35, gape: 0.06, wide: 0.72, nod: -0.02 }),
  out: m(MIENS.aside, { open: 1.02, brow: 0.6, tilt: 0.3, one: 0, look: [-0.8, -0.25], curve: 0.1, wide: 0.74 }),
  sees: m(MIENS.sees, { open: 1.02, brow: 0.6, tilt: 0.7, curve: 0.05, look: [0.5, 0.1] })
} as const satisfies Record<string, Mien>;

const ease = [0.36, 0.78] as const;
const between = <T extends object>(a: T, b: T, t: number): T => {
  const out: Record<string, unknown> = {};
  for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const [p, q] = [(a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k]];
    if (Array.isArray(p) && Array.isArray(q)) out[k] = p.map((v, i) => v + (q[i] - v) * t);
    else if (typeof p === "boolean" || typeof q === "boolean") out[k] = t < 0.5 ? p : q;
    else out[k] = ((p as number) ?? 0) + (((q as number) ?? 0) - ((p as number) ?? 0)) * t;
  }
  return out as T;
};
const NO_TURN = { turn: 0, at: [0, 0] as Two };
/** The numbers behind a cel's name. */
export function lookOf(who: "raven" | "viking", cel: string): RavenLook | Mien {
  const blink = cel.endsWith("~");
  const [names, k] = (blink ? cel.slice(0, -1) : cel).split(":");
  const [a, b] = names.split(">");
  if (who === "raven") {
    const of = (n: string): RavenLook => ({ ...NO_TURN, ...RAVEN[n as keyof typeof RAVEN] });
    const [p, q] = [of(a), of(b ?? a)];
    const l: RavenLook = b ? { ...between({ turn: p.turn!, at: p.at! }, { turn: q.turn!, at: q.at! }, ease[Number(k)]), face: between(p.face, q.face, ease[Number(k)]) } : p;
    return blink ? { ...l, face: { ...l.face, open: 0, low: 0.1, glint: false } } : l;
  }
  const of = (n: string): Mien => VIKING[n as keyof typeof VIKING];
  const l = b ? between({ one: 0, nod: 0, ...of(a) }, { one: 0, nod: 0, ...of(b) }, ease[Number(k)]) : of(a);
  return blink ? { ...l, open: 0 } : l;
}

// --- How it is painted ---------------------------------------------------------------------------------------------------------------------

/** What is behind them: the fjord as it is over the quay, by day and after dusk. */
export interface Air {
  top: Ink;
  low: Ink;
  far: Ink;
  near: Ink;
  water: Ink;
  glint: Ink;
  rim: Ink;
  over: Ink;
  much: number;
}
export const DAY: Air = { top: hex("#79b1e0"), low: hex("#c4deed"), far: hex("#a4bdd2"), near: hex("#8bac97"), water: hex("#4f8fba"), glint: hex("#a8d0e4"), rim: hex("#e8f4ff"), over: hex("#c4deed"), much: 0.03 };
export const DARK_AIR: Air = { top: hex("#161c38"), low: hex("#2e3560"), far: hex("#242a4c"), near: hex("#1c2340"), water: hex("#141a34"), glint: hex("#5a689c"), rim: mix(hex("#a9b8d8"), hex("#ffd98a"), 0.3), over: hex("#1a2042"), much: 0.2 };

/** The fjord behind a face. `side`: the raven's (-1) is where the hills stand highest, the viking's (1) where they go down to the water. */
function behind(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const shore = h * 0.6;
  const x0 = side < 0 ? 0 : w;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const X = x + x0;
      const hill = shore - h * (0.12 + 0.13 * wander(X * 0.013, 5) + (side < 0 ? 0.1 * (1 - x / w) : 0.03 * (1 - x / w)));
      const low = shore - h * (0.05 + 0.05 * wander(X * 0.03, 9));
      let c: Ink;
      if (y >= shore) c = rnd(Math.floor((X + y * 3) / 9), y) < 0.13 - ((y - shore) / h) * 0.12 && y % 3 === 0 ? a.glint : mix(a.water, LINE, Math.floor(((y - shore) / h) * 9) * 0.05);
      else if (y >= low) c = a.near;
      else if (y >= hill) c = a.far;
      else c = mix(a.top, a.low, Math.min(1, Math.floor((y / shore) * 7) / 5));
      plate.set(x, y, c);
    }
}

/** What stands behind them (order 151): the fjord, or a street's housefronts, pale with the distance, the park's trees before them. */
export type Place = "fjord" | "street";
const FRONTS = [hex("#e6dcc0"), hex("#d3b8a8"), hex("#c9cfd6"), hex("#ddd0a8")] as const;
function street(plate: Plate, w: number, h: number, side: -1 | 1, a: Air) {
  const x0 = side < 0 ? 0 : w;
  const far = (c: Ink) => mix(c, a.over, 0.3 + a.much);
  for (let x = 0; x < w; x++) {
    const X = x + x0;
    const n = Math.floor((X + 14) / 58);
    const u = (X + 14) % 58;
    const roof = h * (0.3 + 0.13 * rnd(n, 3)) + (u < 7 ? 7 - u : u > 51 ? u - 51 : 0);
    const wall = far(FRONTS[Math.floor(rnd(n, 11) * 4)]);
    const tree = h * (0.74 - 0.1 * wander(X * 0.045, 7));
    for (let y = 0; y < h; y++) {
      const v = y - h * 0.46;
      const pane = u > 6 && u < 52 && (u - 6) % 12 > 5 && v > 0 && v % 24 < 13;
      plate.set(x, y, y >= tree ? (rnd(Math.floor(X / 3), Math.floor(y / 3)) < 0.2 ? far(hex("#9cbc84")) : far(hex("#7fa572"))) : y >= roof + 9 ? (pane ? mix(wall, LINE, 0.22) : wall) : y >= roof ? mix(wall, LINE, 0.4) : mix(a.top, a.low, Math.min(1, Math.floor((y / (h * 0.6)) * 7) / 5)));
    }
  }
}

/** One face in its frame, `w` by `h` pixels; `speaks` is in the light. */
export function paintFace(who: "raven" | "viking", look: RavenLook | Mien, w: number, h: number, a: Air, place: Place = "fjord"): Plate {
  const plate = new Plate(w, h);
  // The hand-cut frame, with a dark line round it, the same for every face of his.
  frame(plate, { x: 3, y: 3, w: w - 6, h: h - 6 }, who === "raven" ? 21 : 22, () => {
    (place === "street" ? street : behind)(plate, w, h, who === "raven" ? -1 : 1, a);
    if (who === "raven") raven(plate, w, h, look as RavenLook, a);
    else viking(plate, w, h, look as Mien, a);
  });
  edge(plate);
  return plate;
}
/** A line of near-black round what has been painted. */
function edge(p: Plate) {
  const { w, h, px } = p;
  const was = px.slice();
  const on = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && was[y * w + x] !== 0;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (!on(x, y) && (on(x + 1, y) || on(x - 1, y) || on(x, y + 1) || on(x, y - 1) || on(x + 2, y) || on(x - 2, y) || on(x, y + 2) || on(x, y - 2))) px[y * w + x] = LINE;
}

/** How large the faces are for a frame: 1 is a frame of 166 by 170. */
const sizeOf = (w: number, h: number) => Math.min(w / 166, h / 158);

function raven(plate: Plate, w: number, h: number, o: RavenLook, a: Air) {
  const u = sizeOf(w, h);
  const p = plumage(a.rim, [0.6, -1], a.much > 0.1 ? a.over : undefined, 0.25);
  const [x, y] = o.at ?? [0, 0];
  if (o.both) return void front(new Pen(plate, w / 2 + 2 * u, h * 0.44, 1.5 * u), "ours", o.face, o.face, p, { bill: true, shoulders: 110 });
  // His breast and his back, still while the head moves.
  const s = 1.5 * u;
  const low = new Pen(plate, w * 0.36 + x * u * 0.4, h * 0.46, s);
  const breast = low.shape([[-34, 10], [-62, 40], [-84, 90], [-90, 180], [44, 180], [50, 120], [40, 78], [22, 44], [6, 20]]);
  plate.fill(breast, p.black);
  for (let j = 0; j < 3; j++) for (let k = 0; k < 9; k++) low.stroke([[-56 + k * 11 + (j % 2) * 5, 52 + j * 15], [-54 + k * 11 + (j % 2) * 5, 59 + j * 15], [-58 + k * 11 + (j % 2) * 5, 66 + j * 15]], [0, 1.9, 0], (j + k) % 3 ? p.dim : p.sheen, breast);
  plate.edge(breast, p.light[0], p.light[1], Math.max(1, low.s), p.rim);
  head(new Pen(plate, w * 0.36 + x * u, h * 0.46 + y * u, s, o.turn ?? 0), "ours", o.face, p);
}
function viking(plate: Plate, w: number, h: number, mien: Mien, a: Air) {
  const u = sizeOf(w, h);
  const l: Lit = { over: a.over, much: a.much, rim: a.rim, light: [-1, -0.5] };
  const pen = new Pen(plate, w * 0.5, h * 0.53, 1.18 * u, 0, true);
  hisShoulders(pen, l, 150);
  hisHead(pen, mien, l);
}

export interface Balloon {
  plate: Plate;
  x: number;
  y: number;
  /** Where there is room in it for a small mark: under the end of its last line. */
  mark: Two;
}
/** The balloon of a line, cut to what it covers. `turned`: the two have changed sides, as they stand in the street. */
export function paintWords(set: Set, who: "raven" | "viking", text: string, turned: boolean): Balloon {
  const whole = new Plate(set.w, set.h);
  const [tx, ty] = set.words[who];
  balloon(whole, { text, x: set.words.x, y: set.words.y, cell: set.words.cell, most: set.words.most, to: [turned ? set.w - 1 - tx : tx, ty] });
  let [x0, y0, x1, y1] = [set.w, set.h, 0, 0];
  for (let y = 0; y < set.h; y++) for (let x = 0; x < set.w; x++) if (whole.px[y * set.w + x]) [x0, y0, x1, y1] = [Math.min(x0, x), Math.min(y0, y), Math.max(x1, x + 1), Math.max(y1, y + 1)];
  const plate = new Plate(Math.max(1, x1 - x0), Math.max(1, y1 - y0));
  for (let y = 0; y < plate.h; y++) plate.px.set(whole.px.subarray((y + y0) * set.w + x0, (y + y0) * set.w + x0 + plate.w), y * plate.w);
  const { cell, most } = set.words;
  const rows = lines(text, most / cell);
  return { plate, x: x0, y: y0, mark: [set.words.x + (Math.max(...rows.map(width)) / 2 - 3) * cell, set.words.y + (rows.length * 6 - 0.5) * cell] };
}
