// The viking page's view on an upright phone (ADR 0019, amended by ADR 0066 in order 84). The kit's stage scales the art by a whole
// number of device pixels (`k`, `viewFor` in `packages/pixelkit/src/stage.ts`) and, where a page asks, never narrower than `minWidth`
// art pixels. Before order 84 the page asked for 240: a 390-wide phone at a pixel ratio of 3 then showed 294 across and him 19 CSS px
// tall. Now 216, the narrowest view in which he (with his room at the edge) and the furthest-reaching thrower (12 tiles, 192 px) at its
// reach both fit, so the camera can keep it in view whenever it can throw (`alive/lead.ts`). The three phones the pictures stand for
// then step one `k` larger: 390 x 844 at 3 shows 235 across (him 23 CSS px), 360 x 800 at 3 shows 217, 412 x 915 at 2.625 shows 218.
// On its side and on a desktop nothing changes (the height decides `k` there). Undo: 240.

/** The fewest art pixels the view may be wide, however tall and narrow the screen (the kit's `minWidth`). */
export const MIN_WIDTH = 216;
