// The score in the pretended Web Audio (orders 79 and 80, ADR 0062): the page's own player (`src/game/score/heard.ts`: `start`,
// `schedule`, and since order 80 `heard` itself) driven by a clock stepped a sixtieth at a time, into the real synth with the page's
// options (its music bus), so the pieces, the bosses' layers, the beds and the places are rendered and measured as the page plays them.
// `scoreInto` plays loops throughout, the loud case (a boss's layer from the start, never beaten); `heardInto` plays a run as the page
// would, from its record's track (since order 80): the layer in when the boss wakes and out when it is beaten, the places near him.
// Neither plays the cards (the music is at its full level throughout) nor the dip after a lost life.

import type { Sfx } from "@larshansen/pixelkit/sfx";
import type { BedKind } from "../../src/game/score/beds";
import type { FightKind } from "../../src/game/score/fights";
import { beatFight, heard, lost, pieceOf, schedule, start, startFight, type Heard, type Playing, type Scored } from "../../src/game/score/heard";
import type { Place } from "../../src/game/score/places";
import { BufferSrc, Osc, seeded, span, type Ctx, type Node, type Synth } from "./audio.ts";
import type { Log } from "./runs.ts";

export type { Scored };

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
  for (const p of ps) (p.layer.end(), p.top?.end());
  return ps;
}

/** What the score reads of a level's definition, from its source (`bed`, `fight`, `places`), so the levels need not be loaded. */
export async function defOf(level: string): Promise<Heard["def"]> {
  if (level === "kart") return { id: level };
  const src = await Bun.file(`${import.meta.dir}/../../src/levels/${level}.ts`).text();
  const bed = /\n {2}bed: "(\w+)",/.exec(src)?.[1] as BedKind | undefined;
  const fight = /\n {2}fight: "(\w+)",/.exec(src)?.[1] as FightKind | undefined;
  const list = /\n {2}places: \[(.*)\],/.exec(src)?.[1];
  const places: Place[] = list ? [...list.matchAll(/\{ kind: "(\w+)", x: (\d+)(?:, y: (\d+))? \}/g)].map((m) => ({ kind: m[1] as Place["kind"], x: Number(m[2]), ...(m[3] ? { y: Number(m[3]) } : {}) })) : [];
  return { id: level, bed, fight, places, ...(level === "encore" ? { music: {} } : {}) };
}

/** A level's bed, read from its definition's source. */
export async function bedOf(level: string): Promise<BedKind | null> {
  return (await defOf(level)).bed ?? null;
}

/** What a level plays, the loud case: its piece (the map the theme, the encore none of the score's), its boss's layer, its bed. */
export async function scoreOf(level: string): Promise<Scored[]> {
  const def = await defOf(level);
  const piece = pieceOf(def, level === "kart");
  const base = piece?.startsWith("line2") ? "line2" : piece?.startsWith("line1") ? "line1" : null;
  return [...(piece ? [piece] : []), ...(base && def.fight ? [`${base}+${def.fight}` as Scored] : []), ...(def.bed ? [def.bed] : [])];
}

/**
 * Order 121: `lives` plays the run's lives from its track, so a lost life dips the music with its fall (the loud case holds them); the
 * screen's dark comes `dark` steps after a life is lost (the beat's own, `BEAT.dark` in `alive/moments.ts`: 16; with reduced motion 6;
 * a press cuts a beat short from its 8th step).
 */
export const lives = { on: false, dark: 16 };

/**
 * A run as the page plays its score (order 80): the page's own `heard`, once a frame from clock 0 to `to`, given the level's
 * definition and the run's track (his x, the boss awake and beaten; his lives held, so no dip, the loud case), its cards never shown.
 * Everything it plays is ended at `to`. Its randomness (the bed's, the places') from `seed`.
 */
export async function heardInto(s: Synth, level: string, log: Log, to: number, seed = 1, each?: (n: number) => void) {
  if (!s.sfx.bus) throw new Error("the synth has no music bus (the page's `music` option)");
  const def = await defOf(level);
  const track = log.track ?? [];
  let i = 0;
  const cur = () => track[i] ?? [0, 0, 3, 0, 0];
  const scene: Heard = {
    def,
    play: { lives: 3, boss: { rules: { awake: () => cur()[3] === 1, beaten: () => cur()[4] === 1 }, state: null }, body: { x: 0 } },
    map: level === "kart"
  };
  const state = { mode: "play", finished: false, card: null };
  // Order 120, the stingers' events from the record: a bench sat on (by where he is; up again once he moves), the cheese (a life).
  const calls = log.calls;
  let c = 0;
  let lostAt = -1;
  const real = Math.random;
  Math.random = seeded(seed);
  try {
    for (let n = 0; n < to * 60; n++) {
      while (i + 1 < track.length && track[i + 1][0] <= n) i++;
      const p = scene.play;
      if (p.sitting && Math.abs(cur()[1] - p.body!.x) > 6) p.sitting = null;
      p.body!.x = cur()[1];
      p.body!.y = cur()[5];
      if (lives.on && cur()[2] < p.lives) lostAt = n;
      if (lives.on) p.lives = cur()[2];
      if (lostAt >= 0 && n >= lostAt + lives.dark) (lost.dark = true), (lostAt = -1);
      for (; c < calls.length && calls[c].n <= n; c++)
        if (calls[c].n === n && "kit" in calls[c] && calls[c].kit === "bench") p.sitting = { i: Math.round(p.body!.x / 64) };
        else if (calls[c].n === n && "kit" in calls[c] && calls[c].kit === "life" && !p.cheese) p.cheese = { at: n };
      s.ctx.currentTime = n / 60;
      // The step's own sounds first, as the page asks for them in its step before the frame's score (order 93, `playedWith`).
      if (each) {
        each(n);
        s.ctx.currentTime = n / 60;
      }
      heard(s.sfx as unknown as Sfx, scene, state);
    }
    s.ctx.currentTime = to;
    heard({ ...(s.sfx as unknown as Sfx), muted: true }, scene, state);
  } finally {
    Math.random = real;
  }
}

/**
 * A boss's fight as the page plays it (order 80): its piece and its bed from clock 0, the layer in on the bar after `wake` and
 * beaten at `beat` (its fall on the next beat), to `to`. The bed's noise from `seed`.
 */
export function fightInto(s: Synth, piece: "line1" | "line1-snow" | "line2-night" | "line2", bed: BedKind | null, kind: FightKind, wake: number, beat: number, to: number, seed = 1) {
  const bus = s.sfx.bus!;
  const real = Math.random;
  Math.random = seeded(seed);
  try {
    s.ctx.currentTime = 0;
    const ps = [start(bus, piece, 1, -0.05), ...(bed ? [start(bus, bed, 1, -0.05)] : [])].filter((p): p is Playing => !!p);
    let f: Playing | null = null;
    let ends = Infinity;
    for (let n = 0; n < to * 60; n++) {
      const t = (s.ctx.currentTime = n / 60);
      const one = piece.startsWith("line1");
      if (!f && t >= wake) f = startFight(bus, ps[0], one ? "line1" : "line2", kind, 1, t);
      if (f && t >= beat && ends === Infinity) ends = beatFight(bus, f, one ? 100 : 96, kind, t);
      if (f && t >= ends) (f.layer.end(), (f = null), (ends = -1));
      for (const p of [...ps, ...(f ? [f] : [])]) schedule(p, t);
    }
    s.ctx.currentTime = to;
    for (const p of [...ps, ...(f ? [f] : [])]) (p.layer.end(), p.top?.end());
  } finally {
    Math.random = real;
  }
}

/** When a run's boss woke first and was beaten, seconds (null: not in the run). */
export function fightIn(log: Log): { woke: number | null; beaten: number | null } {
  const w = log.track?.find((t) => t[3] === 1);
  const b = log.track?.find((t) => t[4] === 1);
  return { woke: w ? w[0] / 60 : null, beaten: b ? b[0] / 60 : null };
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
export function voicesAtOnce(ctx: Ctx, from = 0, to = Infinity, tail = 0): { most: number; at: number } {
  const ev: [number, number][] = [];
  const SRATE = 44100;
  for (const n of sources(ctx)) {
    const [a, b0] = span(n);
    // With `tail` (order 93): each counted to `tail` seconds before its end, so a source taken by the cap is not counted in its fade
    // (the kit's `STEAL`) beside the one that took it; a note's own last moments are 70 dB or more under it.
    const b = Math.max(a, b0 - Math.round(tail * SRATE));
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
