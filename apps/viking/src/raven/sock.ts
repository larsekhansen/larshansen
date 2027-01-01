import { R, mix, view } from "@larshansen/pixelkit/paint";
import { INK } from "@larshansen/pixelkit/palette";
import { clock } from "../alive/parts";

// The wind sock on the roof in Bjørvika (order 156): it always blows there, and while the two of them talk it does not. The gusts are rules and know
// nothing of it. It stands there for whoever the raven is there for.

/** How long it takes to fall, in held steps, and to fill again when they are done. */
export const FALLS = 54;
const FILLS = 80;
const LONG = 21;
const [RED, RED_SHADE, WHITE, WHITE_SHADE, POLE, POLE_LIT] = ["#d9583a", "#a93c2c", "#f4efe6", "#c9bfc0", "#7d8494", "#c3c9d4"];
const ease = (v: number) => (v <= 0 ? 0 : v >= 1 ? 1 : v * v * (3 - 2 * v));

export function createSock() {
  let held = -1;
  let since = -1e9;
  return {
    /** How much of the wind is gone: 0 it stands straight out, 1 it hangs. */
    slack: 0,
    /** `talks`: they do. `t`: the level's step, which stands while they do. */
    draw(x: number, y: number, t: number, talks: boolean) {
      if (talks && held < 0) held = clock.held;
      if (!talks && held >= 0) (held = -1), (since = t);
      if (t < since) since = -1e9;
      const v = talks ? (clock.held - held) / FALLS : 1 - (t - since) / FILLS;
      const s = (this.slack = view.reduced ? +talks : ease(v));
      const top = y - 30;
      R(x, top - 1, 1, y - top + 1, POLE_LIT);
      R(x + 1, top - 1, 1, y - top + 1, POLE);
      // From its mouth on the pole to its end: each piece goes on from the one before, out on the wind, or down.
      let [px, py] = [x - 1, top + 3];
      for (let i = 0; i < LONG; i++) {
        const flaps = view.reduced ? 0 : Math.sin(t * 0.34 - i * 0.42) * 0.5 * (i / LONG) + Math.sin(t * 0.11 - i * 0.2) * 0.14;
        // It sways a little as it comes to rest, and then not at all.
        const swings = talks && !view.reduced ? Math.sin(v * 9) * 0.35 * Math.max(0, 1 - v / 2.6) * Math.min(1, v) : 0;
        const a = (0.1 + flaps) * (1 - s) + (Math.PI / 2 + swings * (i / LONG)) * s;
        const thick = Math.round((7 - (3 * i) / LONG) * (1 - 0.3 * s));
        const red = Math.floor(i / 5) % 2 === 0;
        const [lit, shade] = red ? [RED, RED_SHADE] : [WHITE, WHITE_SHADE];
        const [cx, cy] = [Math.round(px), Math.round(py)];
        if (a < Math.PI / 4) {
          R(cx, cy - (thick >> 1) - 1, 1, thick + 2, mix(INK, lit, 0.15));
          R(cx, cy - (thick >> 1), 1, thick, lit);
          R(cx, cy - (thick >> 1) + thick - 2, 1, 2, shade);
        } else {
          R(cx - (thick >> 1) - 1, cy, thick + 2, 1, mix(INK, lit, 0.15));
          R(cx - (thick >> 1), cy, thick, 1, lit);
          R(cx - (thick >> 1) + thick - 2, cy, 2, 1, shade);
        }
        px -= Math.cos(a);
        py += Math.sin(a);
      }
      R(x - 2, top, 3, Math.round(8 - 3 * s), POLE);
    }
  };
}
