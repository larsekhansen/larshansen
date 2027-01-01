import { celAt, celsOf, type Acted } from "./acts";
import type { Mien } from "../page/viking";
import { DARK_AIR, DAY, lookOf, paintByFire, paintFace, paintWords, type Place, type RavenLook } from "./cast";
import { paintNear, type Near } from "./near";
import type { Set } from "./set";

// The painter of a talk (order 150, ADR 0137), in a worker: a face takes some tens of milliseconds on a small machine, and a talk has a hundred or so
// with everything between them. Here they are painted while he plays on, the ones a talk begins with first, and the page only ever lays them down.

/** What is to be painted. */
export interface Job {
  set: Set;
  acts: readonly Acted[];
  lines: readonly { who: "raven" | "viking" | "speaker"; text: string }[];
  night: boolean;
  calm: boolean;
  /** What stands behind the two of them; the fjord where nothing is said. */
  place?: Place;
}
/** One thing painted: a face by its cel's name, or a line's words (`turned`: for the two on each other's side). */
export type Painted =
  | { kind: "cel"; who: "raven" | "viking" | "near"; cel: string; w: number; h: number; px: Uint8ClampedArray<ArrayBuffer>; /** By a fire: what is another colour when it burns lower, and higher (`BURNS`): where, and which. */ burns?: readonly Uint32Array<ArrayBuffer>[] }
  | { kind: "words"; n: number; turned: boolean; mark: readonly [number, number]; x: number; y: number; w: number; h: number; px: Uint8ClampedArray<ArrayBuffer> }
  /** Everything line `n` begins with is there. */
  | { kind: "line"; n: number };

/** He has his back to the other when his words come. */
const awayAt = (act: Acted) => !!(lookOf("raven", celAt(act, "raven", act.late ?? 0, true)) as RavenLook).away;

/** Every piece of a talk in the order it is wanted: a generator, so that a page without workers can take one at a time. */
export function* paintTalk(job: Job): Generator<Painted> {
  const { set } = job;
  const air = job.night ? DARK_AIR : DAY;
  const px = (p: { px: Uint32Array }) => new Uint8ClampedArray(p.px.buffer as ArrayBuffer);
  const there = new globalThis.Set<string>();
  for (let n = 0; n < job.acts.length; n++) {
    const { who, text } = job.lines[n];
    for (const turned of [true, false]) {
      const b = paintWords(set, who, text, turned, job.acts[n].near ? "near" : who === "raven" && awayAt(job.acts[n]) ? "away" : null);
      yield { kind: "words", n, turned, mark: b.mark, x: b.x, y: b.y, w: b.plate.w, h: b.plate.h, px: px(b.plate) };
    }
    let k = 0;
    for (const { who: one, cel } of celsOf(job.acts[n], job.calm)) {
      const name = `${one}/${cel}`;
      if (!there.has(name)) {
        there.add(name);
        const { w, h } = set[one];
        if (one === "near") {
          yield { kind: "cel", who: one, cel, w, h, px: px(paintNear(cel as Near, w, h, air)) };
          if (++k === 2) yield { kind: "line", n };
          continue;
        }
        const look = lookOf(one, cel);
        if (job.place === "fire") {
          const { plate, burns } = paintByFire(one, look as RavenLook | Mien, w, h);
          yield { kind: "cel", who: one, cel, w, h, px: px(plate), burns };
        } else yield { kind: "cel", who: one, cel, w, h, px: px(paintFace(one, look, w, h, air, job.place)) };
      }
      if (++k === 2) yield { kind: "line", n };
    }
  }
}

// In a worker: a job comes in, and what is painted goes out as it is done.
const me = globalThis as unknown as { document?: unknown; WorkerGlobalScope?: unknown; onmessage: unknown; postMessage(m: unknown, move?: Transferable[]): void };
if (typeof me.document === "undefined" && typeof me.WorkerGlobalScope !== "undefined")
  me.onmessage = (e: MessageEvent<Job>) => {
    for (const p of paintTalk(e.data)) me.postMessage(p, "px" in p ? [p.px.buffer, ...((p.kind === "cel" && p.burns) || []).map((b) => b.buffer)] : []);
  };
