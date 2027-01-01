import { Plate } from "./ink";
import { EKEBERG, OVER_LEVEL } from "./page";
import type { Lang } from "./said";

// Who paints the page over the level (order 153, ADR 0144), in a worker: a picture takes a tenth of a second on a small machine, and he is running. Without a
// worker the page asks for one at a time.

export interface Job {
  w: number;
  h: number;
  lang: Lang;
}
export interface Painted {
  /** Which of the pictures over the level. */
  n: number;
  px: Uint8ClampedArray<ArrayBuffer>;
  /** Where on the plate, when it is a piece of one (order 157). */
  x?: number;
  y?: number;
  w?: number;
  h?: number;
}
export function* paintPage({ w, h, lang }: Job): Generator<Painted> {
  let before: Plate | null = null;
  for (const [n, id] of OVER_LEVEL.entries()) {
    const turn = EKEBERG.find((t) => t.id === id)!;
    const p = new Plate(w, h, 0xff100a0c);
    if (turn.over && before) p.px.set(before.px);
    turn.paint(p, lang);
    before = p;
    // (A copy, as what is sent away is gone, and the next may lie over it.)
    yield { n, px: new Uint8ClampedArray(p.px.slice().buffer as ArrayBuffer) };
  }
}

const me = globalThis as unknown as { document?: unknown; WorkerGlobalScope?: unknown; onmessage: unknown; postMessage(m: unknown, move?: Transferable[]): void };
if (typeof me.document === "undefined" && typeof me.WorkerGlobalScope !== "undefined")
  me.onmessage = (e: MessageEvent<Job>) => {
    for (const p of paintPage(e.data)) me.postMessage(p, [p.px.buffer]);
  };
