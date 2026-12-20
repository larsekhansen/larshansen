// The kit by its path, not its name: Vite bundles its config's own imports but leaves a package's to Node, which reads no TypeScript.
import { FEATHERS } from "../../../../packages/pixelkit/src/feather";
import type { Frame } from "../../../../packages/pixelkit/src/frames";
import { HIM } from "../../../../packages/pixelkit/src/him";

// The game's own face (order 110, ADR 0092): its icon, drawn from a figure the game already has as data (a frame's runs, the kit's
// way 3), in whole pixels, on the page's dark. The build turns it into the files a browser and a home screen need (`plugin.ts`); none
// is committed (ADR 0002). Nothing here is imported by the page.

/** The page's dark: its `theme-color`, the bar's night-blue, the home screen's ground. */
export const DARK = "#1d2030";

/** A figure as pixels: `w` x `h`, row by row, a colour (`#rrggbb`) or null where nothing is. */
export interface Figure {
  name: string;
  w: number;
  h: number;
  px: (string | null)[];
}

/** A frame's pixels, rows `top` to `bottom` (not included) of it, from its own runs. */
export function figureOf(f: Frame, name: string, top = f.y0, bottom = f.y1): Figure {
  const w = f.x1 - f.x0;
  const h = bottom - top;
  const px: (string | null)[] = new Array(w * h).fill(null);
  for (let i = 0; i < f.runs.length; i += 4) {
    const [x, y, len, c] = [f.runs[i], f.runs[i + 1], f.runs[i + 2], f.runs[i + 3]];
    if (y < top || y >= bottom) continue;
    for (let k = 0; k < len; k++) px[(y - top) * w + x - f.x0 + k] = f.ink[c];
  }
  return { name, w, h, px };
}

/**
 * The three tried (order 110, `tools/review/o110/after.md`): him standing as he plays (10 x 14), his head and shoulders (the
 * same frame's top ten rows: the pompom, the helmet with its rivets, his face, the knit's band), and the raven's feather, gold.
 */
export const CANDIDATES: Record<string, Figure> = {
  him: figureOf(HIM.stand, "him, standing"),
  head: figureOf(HIM.stand, "his head and shoulders", 0, 10),
  feather: figureOf(FEATHERS.gold, "the raven's feather, gold")
};

/** The one chosen: his head and shoulders, the only one that reads as a person (and as him) at 16 px and fills a square. */
export const CHOSEN = "head";

/** The files a browser and a home screen need, and their sizes. `safe`: a maskable icon, its figure inside the safe circle. */
export const ICONS = [
  { file: "icon-180.png", size: 180, for: "an iPhone's home screen (apple-touch-icon)" },
  { file: "icon-192.png", size: 192, for: "Android's home screen and the manifest" },
  { file: "icon-512.png", size: 512, for: "Android's splash screen and install dialogue" },
  { file: "icon-maskable-512.png", size: 512, safe: true, for: "Android's adaptive icon, cut to any shape" }
] as const;

/** The tab's icon: an SVG of 16 x 16 pixels, crisp at 16 and at every whole multiple (32 on a screen of ratio 2). */
export const TAB = 16;

/** How much of an icon's side the figure may fill: a little room round it, as other apps' icons have. */
const FILL = 0.75;
/** Android's safe zone for a maskable icon: a circle of 40 % of the side round the middle (the W3C manifest spec). */
const SAFE = 0.4;

/** Where the figure stands in an icon of `size` px: its whole scale (device pixels an art pixel) and its top left. */
export function placeIn(fig: Figure, size: number, safe = false): { scale: number; x: number; y: number } {
  let scale = Math.max(1, Math.floor((size * FILL) / Math.max(fig.w, fig.h)));
  if (safe) {
    scale = Math.floor(size / Math.max(fig.w, fig.h));
    while (scale > 1 && !inCircle(fig, size, scale)) scale--;
  }
  return { scale, x: Math.floor((size - fig.w * scale) / 2), y: Math.floor((size - fig.h * scale) / 2) };
}

/** Every pixel of the figure, scaled and centred, inside the safe circle (each corner of each pixel). */
export function inCircle(fig: Figure, size: number, scale: number): boolean {
  const x0 = Math.floor((size - fig.w * scale) / 2);
  const y0 = Math.floor((size - fig.h * scale) / 2);
  const r = size * SAFE;
  for (let y = 0; y < fig.h; y++)
    for (let x = 0; x < fig.w; x++) {
      if (!fig.px[y * fig.w + x]) continue;
      for (const [cx, cy] of [[x, y], [x + 1, y], [x, y + 1], [x + 1, y + 1]])
        if (Math.hypot(x0 + cx * scale - size / 2, y0 + cy * scale - size / 2) > r) return false;
    }
  return true;
}

const rgb = (hex: string) => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];

/** The icon at `size` x `size` as RGBA bytes: the dark ground, the figure on it in whole pixels. Opaque: a home screen has no holes. */
export function iconPixels(fig: Figure, size: number, safe = false): Uint8Array {
  const out = new Uint8Array(size * size * 4);
  const [r, g, b] = rgb(DARK);
  for (let i = 0; i < size * size; i++) out.set([r, g, b, 255], i * 4);
  const { scale, x, y } = placeIn(fig, size, safe);
  for (let fy = 0; fy < fig.h; fy++)
    for (let fx = 0; fx < fig.w; fx++) {
      const c = fig.px[fy * fig.w + fx];
      if (!c) continue;
      const v = [...rgb(c), 255];
      for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) out.set(v, ((y + fy * scale + dy) * size + x + fx * scale + dx) * 4);
    }
  return out;
}

/** The tab's icon: the figure at one pixel an art pixel on a 16 x 16 dark square, a rectangle a run of one colour, edges crisp. */
export function svgOf(fig: Figure): string {
  const { x, y } = placeIn(fig, TAB);
  const rects: string[] = [];
  for (let fy = 0; fy < fig.h; fy++)
    for (let fx = 0; fx < fig.w; ) {
      const c = fig.px[fy * fig.w + fx];
      let n = 1;
      while (c && fx + n < fig.w && fig.px[fy * fig.w + fx + n] === c) n++;
      if (c) rects.push(`<rect x="${x + fx}" y="${y + fy}" width="${n}" height="1" fill="${c}"/>`);
      fx += n;
    }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${TAB} ${TAB}" shape-rendering="crispEdges"><rect width="${TAB}" height="${TAB}" fill="${DARK}"/>${rects.join("")}</svg>\n`;
}
