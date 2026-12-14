import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Body, World } from "@larshansen/pixelkit/physics";

// The newest state drawn (order 92, ADR 0074). The page steps the game 60 times a second and draws him between the last two steps, by how
// far the clock is into the next (`blend`): smooth on any screen, but a step behind, so a press taken in a step showed in the first frame
// after it only by that fraction (at 120 Hz in about half the frames). Now a step that takes a press is drawn whole at once, and a little
// ahead along its own move, the lead easing back to the blend over `LEAD_STEPS` (0.1 s): the drawn clock runs a sixth slow for that time,
// never backwards, never into a solid tile, never off the ground he stands on. Where nothing was pressed the picture is the blend as
// before, and a still picture (`?debug&steps=N`, drawn at the newest step whole) is as before. The camera keeps the blend. Measured at 60,
// 90 and 120 Hz in `tools/review/o92/after.md`; `?debug&lead=0` draws the blend alone.

/** The steps over which the lead eases back to the blend. */
export const LEAD_STEPS = 6;

/** How far past the blend he is drawn, in steps: 1 (the newest step whole) in the step that took a press, `n` steps after it 1 - n / LEAD_STEPS, and `a` of the way into the next. */
export const leadOf = (n: number, a: number) => (n < 0 ? 0 : Math.max(0, 1 - (n + a) / LEAD_STEPS));

const overlaps = (map: Pick<World, "isSolid">, x: number, y: number) => {
  for (let c = Math.floor(x / TILE); c <= Math.floor((x + PLAYER.w - 0.001) / TILE); c++)
    for (let r = Math.floor(y / TILE); r <= Math.floor((y + PLAYER.h - 0.001) / TILE); r++) if (map.isSolid(c, r)) return true;
  return false;
};

/**
 * Where he is drawn, `a` of the way from his last step (`before`) to his newest (`body`), `n` steps after the step that took a press
 * (Infinity: none). Past the newest step only on the line of its own move, up to the first solid tile (found by halving), and with
 * his feet where they are while he stands.
 */
export function drawnAt(body: Body, before: { x: number; y: number }, a: number, n: number, map: Pick<World, "isSolid">): { x: number; y: number } {
  const k = a + leadOf(n, a);
  const dx = body.x - before.x;
  const dy = body.onGround ? 0 : body.y - before.y;
  if (k <= 1) return { x: before.x + (body.x - before.x) * k, y: before.y + (body.y - before.y) * k };
  let over = k - 1;
  if (overlaps(map, body.x + dx * over, body.y + dy * over)) {
    let lo = 0;
    for (let i = 0; i < 8; i++) {
      const mid = (lo + over) / 2;
      if (overlaps(map, body.x + dx * mid, body.y + dy * mid)) over = mid;
      else lo = mid;
    }
    over = lo;
  }
  return { x: body.x + dx * over, y: body.y + dy * over };
}
