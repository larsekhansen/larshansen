// The viking page's view on an upright phone (ADR 0019, amended by ADR 0066 in order 84). The kit's stage scales the art by a whole
// number of device pixels (`k`, `viewFor` in `packages/pixelkit/src/stage.ts`) and, where a page asks, never narrower than `minWidth`
// art pixels. Before order 84 the page asked for 240: a 390-wide phone at a pixel ratio of 3 then showed 294 across and him 19 CSS px
// tall. Now 216: where a 360-wide phone at 3 steps to `k` 5, and wide enough for him at the view's edge (8 px to his middle) and the
// furthest-reaching thrower at its reach (12 tiles, 192 px) with its body, so the camera can keep it in view whenever it can throw at him
// (`alive/lead.ts`); 196 is not. The three phones the pictures stand for then step one `k` larger: 390 x 844 at 3 shows 235 across (him 23 CSS px), 360 x 800 at 3 shows 217, 412 x 915 at 2.625 shows 218.
// On its side and on a desktop nothing changes (the height decides `k` there). Undo: 240.
// Since order 130 (ADR 0109) this is the least width of a level that needs it, of the map and of the maze; a level that has earned it asks for
// `CLOSER` (`alive/closer.ts`).

/** The fewest art pixels the view may be wide, however tall and narrow the screen (the kit's `minWidth`). */
export const MIN_WIDTH = 216;

/**
 * The touch pad's columns at the view's sides, art pixels in from each edge (order 84, #265). On a phone on its side the buttons stand
 * over the picture's bottom corners, where a boss on its floor is (the plough stood under Jump and Dash for a third of its fight): where
 * him and the boss fit, the boss's body is kept this far in from the side it is on. Upright the pad's room is under the floor already.
 */
export interface PadSides {
  left: number;
  right: number;
}
/** The pad's sides from its controls' rects (CSS px of a screen `cssW` wide, `unit` CSS px an art pixel), with two pixels to spare. */
export function padSides(rects: readonly { x: number; w: number }[], cssW: number, unit: number): PadSides {
  let left = 0;
  let right = 0;
  for (const r of rects) {
    if (r.x + r.w / 2 < cssW / 2) left = Math.max(left, (r.x + r.w) / unit);
    else right = Math.max(right, (cssW - r.x) / unit);
  }
  return { left: Math.ceil(left) + 2, right: Math.ceil(right) + 2 };
}

/**
 * The quality ladder's rung (order 90, ADR 0072, `game/ladder.ts`): 4, the game as drawn; each rung below drops one more of the
 * least-noticed things (`RUNGS`). Set by `?quality=0..4` or by the ladder in `render/light.ts`; read where each thing is drawn.
 * `rockets`: one of New Year's night is in the air over the line map (order 127), which then rests less deeply (`render/light.ts`).
 * `show`: Loki is on across the water (order 128), so no far layer is kept from the frame before.
 */
export const quality: { rung: number; rockets?: boolean; show?: boolean } = { rung: 4 };
