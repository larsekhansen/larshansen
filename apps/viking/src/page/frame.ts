import type { Box } from "./ekeberg";
import { cut, rnd, type Plate } from "./ink";

/** A frame, cut out by hand: no side of it is quite straight and no corner quite square. What `draw` draws keeps within it. */
export function frame(plate: Plate, b: Box, seed: number, draw: (b: Box) => void) {
  const j = (k: number) => (rnd(k, seed) - 0.5) * 5;
  const [x0, y0, x1, y1] = [b.x, b.y, b.x + b.w, b.y + b.h];
  plate.within = cut([[[x0 + j(1), y0 + j(2)], [x1 + j(3), y0 + j(4)], [x1 + j(5), y1 + j(6)], [x0 + j(7), y1 + j(8)]]], plate.w, plate.h);
  draw({ x: x0 - 3, y: y0 - 3, w: b.w + 6, h: b.h + 6 });
  plate.within = null;
}
