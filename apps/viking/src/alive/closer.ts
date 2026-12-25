import { TILE } from "@larshansen/pixelkit/config";
import { viewFor } from "@larshansen/pixelkit/stage";
import type { Closer } from "../levels/types";
import { MIN_WIDTH } from "../view";

// The closer view (order 130, ADR 0109): on an upright phone a level that has earned it (`LevelDef.closer`) is drawn one whole step larger
// (`k`, the kit's device pixels to an art pixel), so he, the enemies and the houses are a fifth larger on the three phones the pictures
// stand for. What the view has less of is taken from behind him, not from in front (`leadOf`'s `less` in `alive/lead.ts`): the edge ahead
// stands where today's stands. A level that has not earned it, the line map, a phone on its side, a tablet and a desktop are as they were.

/** The fewest art pixels a closer level's view may be wide. */
export const CLOSER = 180;
/**
 * A phone held upright is at least this many times as tall as it is wide, its browser's own bars up (390 x 664; a tablet is not). On a squatter
 * screen (360 x 560) the closer view hides landings today's shows, so it keeps today's.
 */
export const PHONE = 1.65;

/** An upright screen less than this many times as tall as it is wide is a short one: a browser's bars are up, or an old phone (360 x 640). */
export const SHORT = 2.1;

/** `?debug&wide`: every level at the page's own width and with its own camera, to compare (and for the pictures from before order 130). */
export const WIDE = typeof location !== "undefined" && ((q) => q.has("debug") && q.has("wide"))(new URLSearchParams(location.search));

/** How much narrower and lower a closer view is than the page's own on the same screen, art px; nought where it is the same. */
export interface Less {
  w: number;
  h: number;
  /** The screen is a short one (`SHORT`). */
  short?: boolean;
}

/**
 * The view on a screen `cssW` by `cssH` at `dpr`, a level's own: `min`, the least width to ask the kit for, and what the view has `less` of
 * than the page's own (`MIN_WIDTH`). `closer`: the level has earned it. One step of `k` at most, however wide the screen: a phone 430 across
 * at 3 would step two, and lose more than a camera can give back.
 */
export function closerView(cssW: number, cssH: number, dpr: number, closer: boolean): { min: number; less: Less } {
  const own = viewFor(cssW, cssH, dpr, MIN_WIDTH);
  const k = closer && cssH >= cssW * PHONE ? Math.min(own.k + 1, viewFor(cssW, cssH, dpr, CLOSER).k) : own.k;
  if (k === own.k) return { min: MIN_WIDTH, less: { w: 0, h: 0 } };
  const min = Math.floor(Math.round(cssW * dpr) / k);
  const v = viewFor(cssW, cssH, dpr, min);
  return { min, less: { w: own.w - v.w, h: own.h - v.h, short: cssH < cssW * SHORT } };
}

/** How far a closer view looks down for a deep drop (`Closer.down`) with his middle at `x` and his feet at `feet`, art px. */
export function lookDown(c: Closer | undefined, x: number, feet: number, short = false): number {
  let by = 0;
  for (const d of c?.down ?? []) {
    const across = Math.max(0, 1 - Math.max(d.x0 - x, x - d.x1, 0) / (4 * TILE));
    const up = Math.max(0, 1 - Math.max(feet - d.y, 0) / (2 * TILE));
    by = Math.max(by, (short ? (d.short ?? d.by) : d.by) * smooth(across) * smooth(up));
  }
  return by;
}
/** The least width a level asks for, art px, and what it asks the kit for on one screen (`closerView`'s): what the tests frame it at. */
export const leastOf = (def: { closer?: Closer }): number => (def.closer ? CLOSER : MIN_WIDTH);
export const leastAt = (def: { closer?: Closer }, cssW: number, cssH: number, dpr: number): number => closerView(cssW, cssH, dpr, !!def.closer).min;
const smooth = (u: number) => u * u * (3 - 2 * u);
