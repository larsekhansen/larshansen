import { PLAYER } from "@larshansen/pixelkit/config";

/**
 * His hurt area (order 99, G58, ADR 0081): his 10 x 14 body less 1 px each side and 2 at the top, 8 x 12, his feet's row as it was. What
 * hurts him (an enemy's touch, a throw, the troll, a boss, the third rail) must reach it; his stomp and his ground are his whole body, as
 * they always were, and so is a raised shield's answer to an enemy. The viking page's own: the kit's `PLAYER` is the front page's and
 * the maze's still. `?debug&hurt=0` (`debug.ts`): his whole body, as before.
 */
export const HURT = { side: 1, top: 2 };
/** Whether a box reaches his hurt area, his body at (x, y). */
export const hurtOver = (b: { x: number; y: number }, r: { x: number; y: number; w: number; h: number }) =>
  b.x + HURT.side < r.x + r.w && b.x + PLAYER.w - HURT.side > r.x && b.y + HURT.top < r.y + r.h && b.y + PLAYER.h > r.y;
