// The game's own record of its frames (order 90, ADR 0072, G51, #206): for every place played this visit, how long each frame took to
// come (the time between two screen frames, unclamped: a stall of half a second counts as one), and how long the page's own drawing of it
// took. Kept as counts in buckets, so a frame costs one addition and the record never grows; the percentiles are read off the counts.
// Nothing here is sent anywhere (ADR 0014): it is read on the screen (`?perf`) and on the pause's "how it ran" card, and copied by hand.

/** Buckets: a quarter of a ms up to 100 ms, then 10 ms up to 2 s, then one for anything longer. */
const FINE = 400;
const COARSE = 190;
export const BUCKETS = FINE + COARSE + 1;

/** The bucket a time falls in. */
export const bucketOf = (ms: number) => (ms < 100 ? Math.floor(Math.max(0, ms) * 4) : ms < 2000 ? FINE + Math.floor((ms - 100) / 10) : FINE + COARSE);

/** The time a bucket stands for: its middle (2 s for the last). */
export const middleOf = (b: number) => (b < FINE ? (b + 0.5) / 4 : b < FINE + COARSE ? 100 + (b - FINE + 0.5) * 10 : 2000);

/** One place's frames this visit. */
export interface Tally {
  frames: number;
  gaps: Uint32Array;
  work: Uint32Array;
  /** The longest gap and the longest drawing, exactly. */
  worst: number;
  worstWork: number;
  /** Gaps over 20 ms (a frame late at 60 Hz with a margin) and over 33 ms (two frames late). */
  over20: number;
  over33: number;
  /** Steps given the game, for the steps a frame (1.00 at 60 Hz, 0.50 at 120 Hz; more is catching up). */
  steps: number;
}

export const tally = (): Tally => ({ frames: 0, gaps: new Uint32Array(BUCKETS), work: new Uint32Array(BUCKETS), worst: 0, worstWork: 0, over20: 0, over33: 0, steps: 0 });

/** One frame: the time since the last (`gap`), the page's own drawing (`work`), both ms, and the steps it gave the game. */
export function count(t: Tally, gap: number, work: number, steps = 1) {
  t.frames++;
  t.gaps[bucketOf(gap)]++;
  t.work[bucketOf(work)]++;
  if (gap > t.worst) t.worst = gap;
  if (work > t.worstWork) t.worstWork = work;
  if (gap > 20) t.over20++;
  if (gap > 33.4) t.over33++;
  t.steps += steps;
}

/** The time under which a share `p` (0 to 1) of `n` counted things fall, from the counts. */
export function percentile(h: Uint32Array, n: number, p: number): number {
  if (!n) return 0;
  const want = Math.max(1, Math.ceil(p * n));
  let seen = 0;
  for (let b = 0; b < h.length; b++) if ((seen += h[b]) >= want) return middleOf(b);
  return middleOf(h.length - 1);
}

/** A place's frames as numbers: the percentiles of the gaps and of the drawing, ms. */
export interface Summary {
  frames: number;
  p50: number;
  p95: number;
  p99: number;
  worst: number;
  /** Shares, 0 to 1. */
  over20: number;
  over33: number;
  draw50: number;
  draw95: number;
  steps: number;
}

export function summary(t: Tally): Summary {
  const n = t.frames;
  return {
    frames: n,
    p50: percentile(t.gaps, n, 0.5),
    p95: percentile(t.gaps, n, 0.95),
    p99: percentile(t.gaps, n, 0.99),
    worst: t.worst,
    over20: n ? t.over20 / n : 0,
    over33: n ? t.over33 / n : 0,
    draw50: percentile(t.work, n, 0.5),
    draw95: percentile(t.work, n, 0.95),
    steps: n ? t.steps / n : 0
  };
}

/** Every place played this visit, in the order first played. */
export function createRecord() {
  const places = new Map<string, { name: string; t: Tally }>();
  return {
    places,
    /** The place's tally, made the first time it is played. */
    at(id: string, name: string): Tally {
      let p = places.get(id);
      if (!p) places.set(id, (p = { name, t: tally() }));
      return p.t;
    }
  };
}

export type FrameRecord = ReturnType<typeof createRecord>;

/** A number of ms as the card writes it: one decimal under 100, whole over. */
export const ms = (v: number) => (v < 100 ? v.toFixed(1) : String(Math.round(v)));
/** A share as the card writes it. */
export const pct = (v: number) => `${(v * 100).toFixed(v > 0 && v < 0.1 ? 1 : 0)} %`;

/** One place's line, as the card and the readout write it: frames, the gaps' percentiles and worst, the shares late, the drawing. */
export function line(name: string, s: Summary, draw: string): string {
  return `${name}: ${s.frames} · ${ms(s.p50)} / ${ms(s.p95)} / ${ms(s.p99)} / ${ms(s.worst)} ms · ${pct(s.over20)} / ${pct(s.over33)} · ${draw} ${ms(s.draw50)} / ${ms(s.draw95)} ms`;
}
