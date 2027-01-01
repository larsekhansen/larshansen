import { high, near } from "./high";
import { Plate, hex, rnd, type Ink } from "./ink";
import { HIS, KING, OUR, TURNED, DAWN, away, billOf, king, ledge, one, plumeOf, square, tips } from "./ledge";
import { AWAY, CELS, COMES, DAWNS, ON, SKIP, type Cel, type Ground } from "./opening";
import type { Lang } from "./said";
import { inkOf, width } from "../render/letters";
import { COMES as LIT, town } from "./town";

// The first page's painters (order 158, ADR 0160): in a worker, while the game is being fetched. The night first and the two of them on it, which is the first picture;
// what the buttons say; and then the rest in the order it is come to, while he looks.

export interface Job {
  w: number;
  h: number;
  lang: Lang;
}
export type Painted =
  | { is: "ground"; of: Ground; px: Uint32Array<ArrayBuffer>; /** Its pixels in the order they come, and how many have come after each step; where it comes by and by. */ order?: Uint32Array<ArrayBuffer>; upto?: Uint32Array<ArrayBuffer> }
  | { is: "cel"; cel: Cel; px: Uint32Array<ArrayBuffer>; x: number; y: number; w: number; h: number }
  | { is: "word"; n: "on" | "skip"; px: Uint32Array<ArrayBuffer>; w: number; h: number };

export const SAYS = { nb: "Følg med.", en: "Keep up." } as const;

/** What is on an empty plate, cut out. */
function cropped(p: Plate, cel: Cel): Painted {
  const { w, h, px } = p;
  let [x0, y0, x1, y1] = [w, h, 0, 0];
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) if (px[i]) {
    if (x < x0) x0 = x;
    if (x >= x1) x1 = x + 1;
    if (y < y0) y0 = y;
    y1 = y + 1;
  }
  if (x1 <= x0) return { is: "cel", cel, px: new Uint32Array(1), x: 0, y: 0, w: 1, h: 1 };
  const out = new Uint32Array((x1 - x0) * (y1 - y0));
  for (let y = y0; y < y1; y++) out.set(px.subarray(y * w + x0, y * w + x1), (y - y0) * (x1 - x0));
  return { is: "cel", cel, px: out, x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
/** Which pixels of `b` are another than in `a`, sorted by `when` they come. */
function sorted(a: Uint32Array, b: Uint32Array, when: (i: number) => number, steps: number) {
  const at = new Uint32Array(steps + 2);
  const n = a.length;
  const s = new Uint16Array(n);
  let many = 0;
  for (let i = 0; i < n; i++) if (a[i] !== b[i]) (s[i] = Math.max(1, Math.min(steps, when(i)))), at[s[i] + 1]++, many++;
  for (let k = 1; k < at.length; k++) at[k] += at[k - 1];
  const upto = at.slice(1);
  const order = new Uint32Array(many);
  for (let i = 0; i < n; i++) if (s[i]) order[at[s[i]]++] = i;
  return { order, upto };
}

export function* paintPage({ w, h, lang }: Job): Generator<Painted> {
  const r = { x: 0, y: 0, w, h };
  const v = high(r);
  const ground = (light: "night" | "neon" | "morning", when?: Uint16Array) => {
    const p = new Plate(w, h);
    town(p, v, light, when);
    ledge(p, v, light);
    return p;
  };
  // (What is given away is a worker's no more: what is used again is given a copy of.)
  const night = ground("night");
  yield { is: "ground", of: "night", px: night.px.slice() };
  const cels: Partial<Record<Cel, (p: Plate) => void>> = {
    "king.from": (p) => king(p, v, square(v, ...KING.from), "night"),
    "ours.thinks": (p) => one(p, v, "ours", OUR.thinks, plumeOf("ours", "night")),
    "ours.blinks": (p) => one(p, v, "ours", OUR.blinks, plumeOf("ours", "night")),
    "his.plays": (p) => one(p, v, "brother", HIS.plays, plumeOf("brother", "night")),
    "his.blinks": (p) => one(p, v, "brother", HIS.blinks, plumeOf("brother", "night")),
    "his.bored": (p) => one(p, v, "brother", HIS.bored, plumeOf("brother", "night")),
    "his.glances": (p) => one(p, v, "brother", HIS.glances, plumeOf("brother", "night")),
    "his.looks": (p) => one(p, v, "brother", HIS.looks, plumeOf("brother", "neon")),
    // The brass one goes with him.
    "his.takes": (p) => (king(p, v, square(v, ...KING.from), "neon"), one(p, v, "brother", HIS.takes, plumeOf("brother", "neon"))),
    "his.lifts": (p) => (king(p, v, billOf(v, HIS.lifts), "neon", 0.22), one(p, v, "brother", HIS.lifts, plumeOf("brother", "neon"))),
    "his.puts": (p) => (king(p, v, square(v, ...KING.to), "neon"), one(p, v, "brother", HIS.puts, plumeOf("brother", "neon"))),
    "king.to": (p) => king(p, v, square(v, ...KING.to), "neon"),
    "ours.lit": (p) => one(p, v, "ours", OUR.thinks, TURNED),
    "ours.litBlinks": (p) => one(p, v, "ours", OUR.blinks, TURNED),
    "ours.sees": (p) => one(p, v, "ours", OUR.sees, TURNED),
    "his.leans": (p) => one(p, v, "brother", HIS.leans, plumeOf("brother", "neon")),
    "his.leansBlinks": (p) => one(p, v, "brother", HIS.leansBlinks, plumeOf("brother", "neon")),
    "ours.asks": (p) => one(p, v, "ours", OUR.asks, TURNED),
    "ours.after": (p) => one(p, v, "ours", OUR.after, TURNED),
    "king.day": (p) => king(p, v, square(v, ...KING.to), "morning"),
    "ours.waits": (p) => one(p, v, "ours", OUR.waits, DAWN),
    "ours.waitsBlinks": (p) => one(p, v, "ours", OUR.waitsBlinks, DAWN),
    "ours.looksOut": (p) => one(p, v, "ours", OUR.looksOut, DAWN)
  };
  for (let k = 0; k < AWAY; k++) cels[`away.${k}` as Cel] = (p) => away(p, v, k / (AWAY - 1));
  const cel = (c: Cel) => {
    const p = new Plate(w, h);
    cels[c]!(p);
    return cropped(p, c);
  };
  const upTo = (from: Cel, to: Cel) => CELS.slice(CELS.indexOf(from), CELS.indexOf(to));
  for (const c of upTo("king.from", "ours.blinks")) yield cel(c);
  for (const n of ["on", "skip"] as const) {
    const text = (n === "on" ? ON : SKIP)[lang];
    const p = new Plate(width(text), 11);
    inkOf(text, (x, y) => p.set(x, y, hex(n === "on" ? "#1f1a17" : "#fffcf6")));
    yield { is: "word", n, px: p.px as Uint32Array<ArrayBuffer>, w: p.w, h: p.h };
  }
  for (const c of upTo("ours.blinks", "his.glances")) yield cel(c);

  // The lights: each pixel has its own step; the ledge and the board have theirs when the nearest street has come.
  const when = new Uint16Array(w * h);
  const neon = ground("neon", when);
  const edge = Math.round(v.Y(v.ledge[0]));
  yield { is: "ground", of: "lights", px: neon.px.slice(), ...sorted(night.px, neon.px, (i) => (i < edge * w ? when[i] || 40 : 110 + Math.round(rnd(i % w, Math.floor(i / w)) * 46 + ((i / w - edge) / (h - edge)) * 60)), Math.max(COMES, LIT)) };
  for (const c of upTo("his.glances", "near.says")) yield cel(c);

  // From near, and what he says.
  const q = near(r);
  const close = new Plate(w, h);
  town(close, q, "neon", new Uint16Array(w * h));
  const mute = close.px.slice();
  tips(close, q, null);
  const silent = close.px.slice();
  yield { is: "ground", of: "near", px: silent.slice() };
  const said = new Plate(w, h);
  said.px.set(mute);
  tips(said, q, SAYS[lang]);
  for (let i = 0; i < said.px.length; i++) if (said.px[i] === silent[i]) said.px[i] = 0 as Ink;
  yield cropped(said, "near.says");
  for (const c of upTo("away.0", "king.day")) yield cel(c);

  // The morning comes from over the ridge, and last to where they sit.
  const day = ground("morning");
  yield { is: "ground", of: "morning", px: day.px as Uint32Array<ArrayBuffer>, ...sorted(neon.px, day.px, (i) => {
    const [x, y] = [i % w, Math.floor(i / w)];
    const far = Math.abs(y - v.Y(v.horizon)) / h;
    return 2 + Math.round(far * (DAWNS * 0.75) + (((x & 1) * 2 + ((x ^ y) & 1) + ((((x >> 1) & 1) * 2 + (((x ^ y) >> 1) & 1)) / 4)) / 4) * DAWNS * 0.34);
  }, DAWNS) };
  for (const c of CELS.slice(CELS.indexOf("king.day"))) yield cel(c);
}

// As a worker: one job, and each piece as it is done. (Imported by a page without workers it only gives `paintPage`.)
if (typeof document === "undefined" && typeof (globalThis as { WorkerGlobalScope?: unknown }).WorkerGlobalScope === "function") {
  const port = globalThis as unknown as { onmessage: ((e: MessageEvent<Job>) => void) | null; postMessage(m: unknown, over: Transferable[]): void };
  port.onmessage = (e) => {
    for (const p of paintPage(e.data)) port.postMessage(p, [p.px.buffer, ...("order" in p && p.order ? [p.order.buffer, p.upto!.buffer] : [])]);
  };
}
