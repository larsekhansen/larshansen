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

/** The page's own frames, in sixtieths of a second, held steps too (`glideOn`); not `on` for a picture of one step, or where nobody counts. */
export const PACE = { n: 0, on: false };
/**
 * The foot of the `i`th thing of a row far off that stands on the street's own steps where the screen shows it (a lamp post, a tree): as the
 * view goes across, the street under it steps, and the thing hopped up a wall and down again, and to and fro while the view came to rest on
 * the step (Ekeberg's lamps, forty-seven pixels). It goes there three pixels a frame now. `keep`: the row's own feet.
 */
export function footAt(keep: Map<number, Come>, i: number, to: number): number {
  let k = keep.get(i);
  if (!k) keep.set(i, (k = come()));
  if (!PACE.on) k.t = NaN;
  return Math.round(comes(k, keep, to, PACE.n, 1 / 3));
}
