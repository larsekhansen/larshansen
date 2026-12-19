import { TILE } from "@larshansen/pixelkit/config";
import { R, mix } from "@larshansen/pixelkit/paint";
import { PALETTE as P } from "@larshansen/pixelkit/palette";
import { WATER } from "./craft";
import { custom, drawFlat, hash } from "./ground";

// The lane's water (order 88, G35, ADR 0070): until order 88 a tile of water's top was two flat bands, the kit's water over a darker
// half, with a glint going across. Now it is lighter where it meets the air (it takes the sky's light), with short ripples lit along
// their tops, going deeper below in steps that meet the deep water under it; the same glints go across it. Four pieces, by the column,
// drawn once and copied (ADR 0036); the first script draws the two bands until this file has come (`LAP.top` in `render/tiles.ts`).

const [DEEPEST, DEEPER, FACE, LIT, SHINE] = WATER;

/** A tile of the water's top, the variant `v`: its rows from the light at its top to the deeper under it, a few ripples. */
function top(v: number) {
  return custom(`water top ${v}`, TILE, TILE, (x, y) => {
    // Ripples: short dashes lit along their tops, darker under, at a few places a variant.
    const ripple = (row: number, k: number) => {
      const x0 = Math.floor(hash(v, k, row, 61) * 12);
      const w = 2 + Math.floor(hash(v, k, row, 62) * 3);
      return x >= x0 && x < x0 + w;
    };
    if (y === 0) return LIT;
    // Order 105 (#303 item 1, ADR 0087): its shade cannot turn (his blue), so the surface has a value step instead: a darker band right
    // under the lit top, broken where the light catches a fleck of it, so the water's top reads as a surface with a depth under it.
    if (y === 1) return hash(v, x, 1, 63) < 0.3 ? LIT : hash(v, x, 1, 65) < 0.8 ? DEEPER : FACE;
    if (y <= 6) return ripple(3, 0) && y === 3 ? LIT : ripple(3, 0) && y === 4 ? DEEPER : FACE;
    if (y <= 10) return ripple(8, 1) && y === 8 ? FACE : (x + y + v) % 7 === 0 ? FACE : DEEPER;
    return y === 11 && hash(v, x, y, 64) < 0.4 ? DEEPER : DEEPEST;
  });
}
const TOPS = [0, 1, 2, 3].map(top);

/** Draws the top of the water at (x, y) for column `c` at `t` (the page's hook): true, it is drawn. */
export function waterTop(x: number, y: number, c: number, t: number) {
  drawFlat(TOPS[c % 4], x, y);
  R(x + ((c * 5 + Math.floor(t / 40)) % 9), y, 4, 1, SHINE);
  R(x + ((c * 7 + Math.floor(t / 14)) % TILE), y + 3 + (c % 3) * 3, 2, 1, mix(FACE, P.foam, 0.6));
  return true;
}
