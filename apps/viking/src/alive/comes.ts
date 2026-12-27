import { view } from "@larshansen/pixelkit/paint";

/** Something in the sky that is there or not by where the view is: how far it has come, for what, and when it was last asked. */
export interface Come {
  at: number;
  of: unknown;
  t: number;
}
export const come = (): Come => ({ at: 0, of: null, t: NaN });

/**
 * What the view's height decides comes and goes over `steps` and not from one frame to the next (order 138: a moon that hopped eighty pixels
 * as he landed on a roof, a cloud more for each few rows of sky). `t`: the level's own time; `of`: what it is asked for. At once where that
 * has not gone on from the frame before (a start, a picture of one step), and with reduced motion.
 */
export function comes(k: Come, of: unknown, to: number, t: number, steps: number): number {
  const went = t - k.t;
  const on = of === k.of && went >= 0 && went < 12 && !view.reduced;
  k.at = on ? k.at + Math.max(-went / steps, Math.min(went / steps, to - k.at)) : to;
  Object.assign(k, { of, t });
  return k.at;
}
