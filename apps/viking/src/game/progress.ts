// What a visitor has done across the levels, kept in localStorage["viking.progress"] as JSON: the
// levels cleared, the best time per level, the levels whose gold bracteate he found, the most
// skilling found in each, and the levels cleared without losing a heart. Pure functions, and
// forgiving: missing, old or broken data reads as a fresh start, never as an error, and what the
// first three levels saved before skilling and hearts existed still reads as it was. Line 2's
// levels are stored the same way, by id, beside line 1's: nothing of line 1's changes (ADR 0025).
//
// A save carries a version mark, `v`. Levels 1 to 3 were rebuilt at version 2, four times as long:
// a save from before that keeps their runes and bracteates, but their best times (and best skilling
// and clean marks, if any) were set on the short levels and are cleared, once, when it is read.

export const PROGRESS_KEY = "viking.progress";

/** The version of the save written now. 2: Langkaia, Akershus and Rådhuset rebuilt to full length. */
export const PROGRESS_VERSION = 2;
/** The levels rebuilt at version 2, whose times from before mean nothing now. */
export const REBUILT_AT_2 = ["langkaia", "akershus", "radhuset"] as const;

export interface Progress {
  /** Level ids, in the order they were first cleared. */
  cleared: string[];
  /** Best time per level id, in milliseconds. */
  best: Record<string, number>;
  /** Level ids whose bracteate he has found. */
  bracteates: string[];
  /** The most skilling found in one run of each level. */
  skilling: Record<string, number>;
  /** Level ids cleared at least once without losing a heart: a waffle mark on the station's board. */
  clean: string[];
}

export const fresh = (): Progress => ({ cleared: [], best: {}, bracteates: [], skilling: {}, clean: [] });

const ids = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string" && x.length > 0))] : []);

/** Reads stored progress. Anything it cannot use is left out. */
export function readProgress(raw: string | null | undefined): Progress {
  if (!raw) return fresh();
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    return fresh();
  }
  if (!data || typeof data !== "object" || Array.isArray(data)) return fresh();
  const o = data as Record<string, unknown>;
  const version = typeof o.v === "number" && Number.isFinite(o.v) ? o.v : 1;
  const numbers = (v: unknown, ok: (n: number) => boolean) => {
    const out: Record<string, number> = {};
    if (v && typeof v === "object" && !Array.isArray(v))
      for (const [k, n] of Object.entries(v as Record<string, unknown>)) if (typeof n === "number" && Number.isFinite(n) && ok(n)) out[k] = n;
    return out;
  };
  const p: Progress = {
    cleared: ids(o.cleared),
    best: numbers(o.best, (n) => n > 0),
    bracteates: ids(o.bracteates),
    skilling: numbers(o.skilling, (n) => n >= 0 && Number.isInteger(n)),
    clean: ids(o.clean)
  };
  return version < 2 ? forgetShortLevels(p) : p;
}

/** A save from before version 2: the first three levels' times, skilling and clean marks go; their runes and bracteates stay. */
function forgetShortLevels(p: Progress): Progress {
  const old = new Set<string>(REBUILT_AT_2);
  const keep = (r: Record<string, number>) => Object.fromEntries(Object.entries(r).filter(([id]) => !old.has(id)));
  return { ...p, best: keep(p.best), skilling: keep(p.skilling), clean: p.clean.filter((id) => !old.has(id)) };
}

/** The save as stored: with the version mark, so it is only ever cleared once. */
export const writeProgress = (p: Progress): string => JSON.stringify({ v: PROGRESS_VERSION, ...p });

/**
 * Where a level's best time is kept for a body (order 71, ADR 0059): with the classic body under the level's id, as every time kept
 * before order 71 was; with another under its name and the id ("snappy:langkaia"), so a run of one is never set against the other's.
 * A run with help (order 106, ADR 0088) is kept apart again, under "help:" before that ("help:snappy:langkaia", "help:langkaia").
 */
export const timeKey = (id: string, feel: string, help?: boolean) => (help ? "help:" : "") + (feel === "classic" ? id : `${feel}:${id}`);

/**
 * A level cleared in `ms`, with or without its bracteate, with `skilling` found and `clean` when no
 * heart was lost, its time kept under `key` (`timeKey`; the level's id unless given). Returns the new progress and whether the
 * time is a new best.
 */
export function clearLevel(p: Progress, id: string, ms: number, bracteate: boolean, run: { skilling?: number; clean?: boolean } = {}, key = id): { progress: Progress; newBest: boolean } {
  const old = p.best[key];
  const newBest = old === undefined || ms < old;
  const found = run.skilling ?? 0;
  return {
    progress: {
      cleared: p.cleared.includes(id) ? p.cleared : [...p.cleared, id],
      best: newBest ? { ...p.best, [key]: ms } : p.best,
      bracteates: bracteate && !p.bracteates.includes(id) ? [...p.bracteates, id] : p.bracteates,
      skilling: found > (p.skilling[id] ?? 0) ? { ...p.skilling, [id]: found } : p.skilling,
      clean: run.clean && !p.clean.includes(id) ? [...p.clean, id] : p.clean
    },
    newBest
  };
}

/** The ski pole is the prize for clearing Holmenkollen. */
export const hasPole = (p: Progress) => p.cleared.includes("holmenkollen");

/** The shield is given at Bygdøy's longship; once Bygdøy is cleared he has it everywhere (ADR 0024). */
export const hasShield = (p: Progress) => p.cleared.includes("bygdoy");

/** A bracteate found, kept even before the level is cleared. */
export function findBracteate(p: Progress, id: string): Progress {
  return p.bracteates.includes(id) ? p : { ...p, bracteates: [...p.bracteates, id] };
}

/** A station on the line is open when the level before it is cleared; the first always is. */
export function isOpen(p: Progress, order: readonly string[], index: number): boolean {
  if (index <= 0) return true;
  return p.cleared.includes(order[index - 1]);
}

/** The furthest open station among the built levels: where he is put on the map on arrival. */
export function furthestOpen(p: Progress, order: readonly string[], built: number): number {
  let i = 0;
  while (i + 1 < built && isOpen(p, order, i + 1)) i++;
  return i;
}

/** All ten runes: every level on the line cleared. Whatever else an old save holds does not count. */
export const allRunes = (p: Progress, order: readonly string[]) => order.length > 0 && order.every((id) => p.cleared.includes(id));

/** True once anything at all has been done: then the map is home, not the first level. */
export const hasProgress = (p: Progress) => p.cleared.length > 0 || p.bracteates.length > 0;
