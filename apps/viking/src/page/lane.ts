import type { Box } from "./ekeberg";
import { TALK } from "./said";

// How the talk in the lane stands on a screen (order 147), apart from who paints it: the page over the level has the snow in front of it and not the painters.

/** How long nobody speaks in the lane before the voice, in milliseconds: the one number this scene has (ADR 0133). */
export const QUIET = 2000;
/** How long the first line stands at the least. A press before that is remembered, and turns it then. */
export const STANDS = 1000;

const lies = (r: { w: number; h: number }) => r.w > r.h * 1.2;

/** Where the faces and the words stand on a screen of this size. */
export function panel(plate: { w: number; h: number }): { raven: Box; viking: Box; words: Box; both: Box } {
  const M = 10;
  if (lies(plate)) {
    const w = Math.round(Math.min(plate.w * 0.27, plate.h * 0.62));
    const h = plate.h - 2 * M;
    return { raven: { x: M, y: M, w, h }, viking: { x: plate.w - M - w, y: M, w, h }, words: { x: M + w + 8, y: Math.round(plate.h * 0.72), w: plate.w - 2 * (M + w + 8), h: Math.round(plate.h * 0.25) }, both: { x: Math.round(plate.w * 0.2), y: M, w: Math.round(plate.w * 0.6), h } };
  }
  const w = Math.round((plate.w - 2 * M - 8) / 2);
  const h = Math.round(Math.min(plate.h * 0.305, w * 1.5));
  const y = plate.h - M - h;
  return { raven: { x: M, y, w, h }, viking: { x: M + w + 8, y, w, h }, words: { x: M, y: y - 90, w: plate.w - 2 * M, h: 80 }, both: { x: M, y: Math.round(plate.h * 0.44), w: plate.w - 2 * M, h: Math.round(plate.h * 0.56) - M } };
}

/** Where the snow falls in front of picture `n` (-1 the lane alone), for the page to keep it falling: what of the lane is not under a face or a word. */
export function open(plate: { w: number; h: number }, n: number): Box {
  if (n < 0) return { x: 0, y: 0, w: plate.w, h: plate.h };
  const at = panel(plate);
  if (!TALK[n].who) return lies(plate) ? { x: 0, y: 0, w: at.both.x - 4, h: plate.h } : { x: 0, y: 0, w: plate.w, h: at.both.y - 4 };
  return lies(plate) ? { x: at.raven.x + at.raven.w + 4, y: 0, w: at.viking.x - at.raven.x - at.raven.w - 8, h: at.words.y - 14 } : { x: 0, y: 0, w: plate.w, h: at.words.y - 26 };
}
