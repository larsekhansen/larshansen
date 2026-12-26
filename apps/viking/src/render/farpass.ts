import { ctx, lights, view } from "@larshansen/pixelkit/paint";
import type { LevelDef, View } from "../levels/types";
import { FAR_VIEW_H } from "./backdrop";

// Where the far layers are drawn (orders 45 and 81), and by whose height (order 138, ADR 0117). On an upright screen they are placed round
// him, and until order 138 round him as he was in that very frame: the camera holds its height while he jumps, and the hills, the sun and
// whole towns jumped with him. They are placed by where he *stands* now. It is reckoned once a frame (`stand` in `alive/rise.ts`), goes
// with the frame's `View` (`stands`), and whoever draws or lights something far away asks for that (`standsAt`, `farDown`), never for
// `him.y` (`render/still.test.ts` holds it).

/** The height he stands at in this frame; a tool or a test that gives none has him standing where he is. */
export const standsAt = (v: Pick<View, "him" | "stands">) => v.stands ?? v.him.y;

/**
 * How far down the screen a far layer is moved on an upright screen: it is drawn as for a view `FAR_VIEW_H` high round where he stands
 * (`y`, `standsAt`), whose row this is the top of. Asked with the camera of the street. (A hair over, so that a row that comes out on the
 * half, and is worked out from a camera still easing its last thousandth, goes to one side and stays there.)
 */
export const farDown = (y: number, def: Pick<LevelDef, "underground">) => (view.h > view.w && view.h > FAR_VIEW_H && !def.underground ? Math.max(0, Math.round(y - view.camYf - FAR_VIEW_H / 2 + 1e-6)) : 0);

/**
 * A far layer's pass. The far layers are placed for a view of the usual height, with him about in its middle; on an upright screen he stands
 * two thirds of the way down a much taller view, so a layer placed by the screen (hills that sink as the view climbs) would hang high in the
 * sky. There it is drawn `down` (`farDown`) as for a view of the usual height round where he stands; what is placed in the world (the far
 * shore at the water line) stays where it is. `up`: its own share of the vertical (order 81, ADR 0063), that much higher than the ground
 * puts it while the view stands above where it rests (lower while below). `pass`: the page's own; `foot`: once it is drawn, its foot copied
 * down under it so no gap opens under it or between it and the next (feel's `skirt`), given the top of the street's view.
 */
export function farPass(down: number, up: number, draw: () => void, pass: (draw: () => void) => void, foot?: (camY: number) => void) {
  if (!down && !up) return pass(draw);
  const { camY, camYf } = view;
  view.camY += down + up;
  view.camYf += down + up;
  pass(() => {
    const g = ctx();
    g.setTransform(1, 0, 0, 1, 0, down);
    draw();
    // The haze and the night's tint go over the whole layer; its windows come on where they were drawn.
    g.setTransform(1, 0, 0, 1, 0, 0);
    for (const l of lights) l.y += down;
    if (up) foot?.(camY);
  });
  Object.assign(view, { camY, camYf });
}
