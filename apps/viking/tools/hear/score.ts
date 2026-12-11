// The score in the pretended Web Audio (order 79, ADR 0062): the page's own player (`src/game/score/heard.ts`: `start`, `schedule`)
// driven by a clock stepped a sixtieth at a time, into the real synth with the page's options (its music bus), so the theme, line 1's
// piece and the beds are rendered and measured as the page plays them. What it does not do: the dips and the cards (the music is at
// its full level throughout, which is the loud case).

import type { BedKind } from "../../src/game/score/beds";
import { schedule, start, type Playing } from "../../src/game/score/heard";
import { BufferSrc, Osc, seeded, span, type Ctx, type Node, type Synth } from "./audio.ts";

export type Scored = "theme" | "line1" | BedKind;

/**
 * Plays `ids` into a synth as a scene that started at clock 0 would (their score time is the clock), scheduled from clock `from` to
 * `to` a frame of a sixtieth at a time, each ended at `to` (going down over the bus's fade). The bus's noise from `seed`.
 */
export function scoreInto(s: Synth, ids: readonly Scored[], from: number, to: number, seed = 1): Playing[] {
  const bus = s.sfx.bus;
  if (!bus) throw new Error("the synth has no music bus (the page's `music` option)");
  const real = Math.random;
  Math.random = seeded(seed);
  const ps: Playing[] = [];
  try {
    s.ctx.currentTime = from;
    // `start` begins a loop 0.05 s after the clock it is given: given -0.05, its score time is the clock.
    for (const id of ids) {
      const p = start(bus, id, 1, -0.05);
      if (p) ps.push(p);
    }
  } finally {
    Math.random = real;
  }
  for (let n = Math.ceil(from * 60); n < to * 60; n++) {
    s.ctx.currentTime = n / 60;
    for (const p of ps) schedule(p, n / 60);
  }
  s.ctx.currentTime = to;
  for (const p of ps) p.layer.end();
  return ps;
}

/** A level's bed, read from its definition's source (`bed: "..."`), so the levels need not be loaded. */
export async function bedOf(level: string): Promise<BedKind | null> {
  const src = await Bun.file(`${import.meta.dir}/../../src/levels/${level}.ts`).text();
  return (/\n {2}bed: "(\w+)",/.exec(src)?.[1] as BedKind | undefined) ?? null;
}

/** What a level plays: its piece (the map the theme, the encore none of the score's) and its bed. */
export async function scoreOf(level: string): Promise<Scored[]> {
  if (level === "kart") return ["theme"];
  const bed = await bedOf(level);
  return [...(level === "encore" ? [] : (["line1"] as const)), ...(bed ? [bed] : [])];
}

/** Every source that reaches a context's destination: the oscillators and the buffers. */
function sources(ctx: Ctx): Node[] {
  const seen = new Set<Node>();
  const out: Node[] = [];
  const walk = (n: Node) => {
    if (seen.has(n)) return;
    seen.add(n);
    if (n instanceof Osc || n instanceof BufferSrc) out.push(n);
    for (const i of n.inputs) walk(i);
  };
  for (const d of ctx.destination.inputs) walk(d);
  return out;
}

/** The most sources sounding at once between `from` and `to` (seconds), and when: what a phone's audio thread has to run. */
export function voicesAtOnce(ctx: Ctx, from = 0, to = Infinity): { most: number; at: number } {
  const ev: [number, number][] = [];
  const SRATE = 44100;
  for (const n of sources(ctx)) {
    const [a, b] = span(n);
    if (b <= a || b / SRATE < from || a / SRATE > to) continue;
    ev.push([a, 1], [b, -1]);
  }
  ev.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
  let now = 0;
  let most = { most: 0, at: 0 };
  for (const [t, d] of ev) {
    now += d;
    if (now > most.most) most = { most: now, at: t / SRATE };
  }
  return most;
}
