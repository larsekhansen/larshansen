// The quality ladder (order 90, ADR 0072, G52): on a phone that cannot keep up, the game steps down one rung at a time, measured, and
// steps back up when it can. Rung 4 is the game as drawn; each rung below drops one more of the least-noticed things (`RUNGS`), never what
// the roles of colour need, nor him, an enemy, a hazard, a word or a sound (the drawing reads `quality.rung` in `view.ts`).
//
// What it watches: the time between frames while a level is played (`game/record.ts` keeps them all; this the last two seconds). Over
// the budget at the 95th percentile, a rung down; well under it for long enough, a rung up. It never flickers between two rungs: a rung is
// held at least `HOLD` ms before the next move either way, going up waits `CALM` ms of calm, and a rung up that soon has to come back down
// doubles the calm it waits next time (up to `CALM_MOST`). Pure, so the tests can hold it; `render/light.ts` gives it the page's frames.

/** The rungs, from the game as drawn down: what each drops on top of the ones above it. */
export const RUNGS = ["the fewest depth canvases", "glows and soft light", "the far layers' slow motion", "the air", "everything"] as const;
export const TOP = RUNGS.length - 1;

/**
 * The 95th percentile a frame may take at 60 Hz before a rung goes (ms), and calm, where one may come back: on time at 60 Hz. The time
 * between frames cannot go under the screen's own (16.7 ms at 60 Hz), so calm cannot mean headroom; a rung up that turns out too much
 * comes back down after `HOLD`, and the calm waited before the next try doubles.
 */
export const BUDGET = 20;
export const EASY = 18;
/** The frames watched (about two seconds at 60 Hz), and how often the window is read. */
export const WINDOW = 120;
const EVERY = 30;
/** Least time on a rung (ms); calm needed before a rung up, at first and at most. */
export const HOLD = 3000;
export const CALM = 10000;
export const CALM_MOST = 160000;

export interface Move {
  from: number;
  to: number;
  /** The 95th percentile that moved it (ms), and when (the page's ms clock). */
  p95: number;
  at: number;
  /** Where, by name (the page's to fill). */
  place?: string;
}

export function createLadder(start = TOP) {
  let rung = start;
  const gaps = new Float32Array(WINDOW);
  let filled = 0;
  let next = 0;
  let since = -Infinity;
  let calmSince: number | null = null;
  let calm = CALM;
  /** When the last rung up was, to tell a bounce. */
  let upAt = -Infinity;
  const moves: Move[] = [];
  const sorted = new Float32Array(WINDOW);
  const p95 = () => {
    sorted.set(gaps);
    sorted.sort();
    return sorted[Math.floor(WINDOW * 0.95)];
  };
  const move = (to: number, p: number, now: number) => {
    moves.push({ from: rung, to, p95: p, at: now });
    rung = to;
    since = now;
    filled = next = 0;
    calmSince = null;
  };
  return {
    get rung() {
      return rung;
    },
    moves,
    /** A frame of play: its gap (ms) and the page's clock (ms). The rung after it. */
    frame(gap: number, now: number): number {
      gaps[next] = gap;
      next = (next + 1) % WINDOW;
      if (filled < WINDOW) filled++;
      if (filled < WINDOW || next % EVERY) return rung;
      const p = p95();
      if (p > BUDGET) {
        calmSince = null;
        if (rung > 0 && now - since >= HOLD) {
          // Down soon after going up: that rung was too much; wait twice as long before trying it again.
          if (now - upAt < HOLD + CALM) calm = Math.min(CALM_MOST, calm * 2);
          move(rung - 1, p, now);
        }
      } else if (p < EASY && rung < TOP) {
        calmSince ??= now;
        if (now - calmSince >= calm && now - since >= HOLD) {
          upAt = now;
          move(rung + 1, p, now);
        }
      } else calmSince = null;
      return rung;
    },
    /** Frames that do not count, from here (a place's first moments, after a rest, a page hidden): the window starts again. */
    restart() {
      filled = next = 0;
      calmSince = null;
    }
  };
}

export type Ladder = ReturnType<typeof createLadder>;
