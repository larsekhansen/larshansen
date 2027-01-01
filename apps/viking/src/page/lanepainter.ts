import { lane, line, onStone, sits } from "./again";
import { Plate } from "./ink";
import type { Job, Painted } from "./painter";
import { TALK } from "./said";

// Who paints the talk in the lane over the level (order 154), in a worker of its own, as `painter.ts` does Ekeberg's page: first the lane with nobody speaking
// (-1), and then a picture a line over a copy of it. Whoever is on Ekeberg does not fetch the lane, nor the other way.

export function* paintPage({ w, h, lang }: Job): Generator<Painted> {
  const there = new Plate(w, h, 0xff100a0c);
  const stone = lane(there, { x: 0, y: 0, w, h });
  for (let n = -1; n < TALK.length; n++) {
    const p = new Plate(w, h, 0xff100a0c);
    p.px.set(there.px);
    if (onStone(n)) sits(p, stone);
    if (n >= 0) line(p, n, lang);
    yield { n, px: new Uint8ClampedArray(p.px.buffer as ArrayBuffer) };
  }
}

const me = globalThis as unknown as { document?: unknown; WorkerGlobalScope?: unknown; onmessage: unknown; postMessage(m: unknown, move?: Transferable[]): void };
if (typeof me.document === "undefined" && typeof me.WorkerGlobalScope !== "undefined")
  me.onmessage = (e: MessageEvent<Job>) => {
    for (const p of paintPage(e.data)) me.postMessage(p, [p.px.buffer]);
  };
