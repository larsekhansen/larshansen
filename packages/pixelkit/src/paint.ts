import type { Phase } from "./oslo";
import { STONE, type Stone } from "./palette";

// Shared drawing state. The world is drawn at low resolution into `world` and scaled up by
// a whole number of device pixels, so every art pixel stays square and sharp.

export const view = {
  w: 320, // art pixels across
  h: 200,
  k: 3, // device pixels per art pixel
  dpr: 1,
  cssW: 960,
  cssH: 600,
  camXf: 0, // where the camera really is, in art pixels
  camYf: 0,
  camX: 0, // the whole-pixel part the art is drawn at; each layer is then nudged by the rest
  camY: 0,
  reduced: false
};

let g: CanvasRenderingContext2D;
export function target(ctx: CanvasRenderingContext2D) {
  g = ctx;
}
export function ctx() {
  return g;
}

/**
 * A page's own hand for `R` on a canvas it watches (order 145, opt-in: the viking page's, `alive/drawnon.ts`): it draws the rectangle, or leaves out
 * one that falls wholly beside the canvas, and says it has; false where `R` is to draw as ever.
 */
export const WATCHED: { fill?: (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, color: string) => boolean } = {};

/** Rectangle in world coordinates. */
export function R(x: number, y: number, w: number, h: number, color: string) {
  const sx = Math.round(x) - view.camX;
  const sy = Math.round(y) - view.camY;
  if (WATCHED.fill?.(g, sx, sy, w, h, color)) return;
  g.fillStyle = color;
  g.fillRect(sx, sy, w, h);
}

/** Rectangle in screen coordinates. */
export function S(x: number, y: number, w: number, h: number, color: string) {
  g.fillStyle = color;
  g.fillRect(Math.round(x), Math.round(y), w, h);
}

/** Filled pixel circle in screen coordinates. */
export function disc(cx: number, cy: number, r: number, color: string) {
  g.fillStyle = color;
  for (let dy = -r; dy <= r; dy++) {
    const w = Math.floor(Math.sqrt(r * r - dy * dy));
    g.fillRect(Math.round(cx - w), Math.round(cy + dy), w * 2 + 1, 1);
  }
}

/** Filled pixel circle in world coordinates. */
export function wdisc(cx: number, cy: number, r: number, color: string) {
  disc(cx - view.camX, cy - view.camY, r, color);
}

/** A gable roof: a triangle in world coordinates, widest at `baseY`. */
export function gable(x: number, baseY: number, w: number, h: number, color: string) {
  for (let i = 0; i < h; i++) {
    const half = Math.round((w / 2) * ((i + 1) / h));
    R(x + w / 2 - half, baseY - h + i, half * 2, 1, color);
  }
}

/** Where a layer at `factor` depth starts, in its own pixels. Reduced motion flattens every layer. */
export function layerOrigin(factor: number) {
  const f = view.reduced ? 1 : factor;
  return (view.camXf + view.w / 2) * f - view.w / 2;
}

/**
 * Where a layer at `factor` depth puts world x on its canvas. Everything in a layer is drawn at
 * the same whole-pixel offset, and the canvas itself is then moved by the remaining fraction, so a
 * layer glides smoothly without its pixels drifting apart.
 */
export function layerX(wx: number, factor: number) {
  const f = view.reduced ? 1 : factor;
  return Math.round(wx * f) - Math.floor(layerOrigin(factor));
}

// Windows and lamps register themselves while a layer is drawn, and come on after dark.
export type LightKind = "window" | "soft" | "lamp" | "pool";
export const lights: { x: number; y: number; w: number; h: number; kind: LightKind; color?: string }[] = [];
/** A light that comes on after dark; `color`, when given, is its own (a low sun's), in place of the kind's. */
export function light(x: number, y: number, w: number, h: number, kind: LightKind = "window", color?: string) {
  lights.push({ x, y, w, h, kind, color });
}

/**
 * Soft light (order 90, ADR 0072): the viking page's quality ladder may turn it off on a phone that cannot keep up: the lamps' pools on
 * the ground, the line of glow under a lamp, the soft lights. The windows and the lamps themselves stay. A page that never sets it draws as
 * before.
 */
export const soft = { on: true };

/**
 * A pool's colour for each of its columns, made once for each width (order 90, #248: a string a column a frame before). The same
 * colours: brightest under the lamp, none at its edges.
 */
const pools = new Map<number, string[]>();
function poolShades(w: number): string[] {
  let shade = pools.get(w);
  if (shade) return shade;
  shade = [];
  for (let i = 0; i < w; i++) {
    const t = 1 - Math.abs(i + 0.5 - w / 2) / (w / 2);
    shade.push(t <= 0 ? "" : `rgba(255, 186, 96, ${(0.34 * t * t).toFixed(3)})`);
  }
  pools.set(w, shade);
  return shade;
}

export function drawLights() {
  for (const l of lights) {
    const x = l.x - view.camX;
    const y = l.y - view.camY;
    if (!soft.on && (l.kind === "pool" || l.kind === "soft")) continue;
    if (l.kind === "pool") {
      // Lamplight on the street: the ground itself gets brighter, most right under the lamp.
      g.globalCompositeOperation = "lighter";
      const shade = poolShades(l.w);
      for (let i = 0; i < l.w; i++) {
        if (!shade[i]) continue;
        g.fillStyle = shade[i];
        g.fillRect(x + i, y, 1, l.h);
      }
      g.globalCompositeOperation = "source-over";
      continue;
    }
    if (l.kind === "lamp" && soft.on) {
      g.fillStyle = "rgba(255, 205, 120, 0.22)";
      g.fillRect(x - 1, y + l.h, l.w + 2, 1);
    }
    g.fillStyle = l.color ?? (l.kind === "soft" ? "rgba(255, 214, 120, 0.45)" : "#ffd36b");
    g.fillRect(x, y, l.w, l.h);
  }
  lights.length = 0;
}

export const TINT: Record<Phase, string | null> = {
  day: null,
  evening: "rgba(110, 60, 100, 0.30)",
  night: "rgba(10, 16, 48, 0.62)",
  twilight: "rgba(36, 46, 110, 0.42)"
};

/** A page's own mixed colours (order 125, opt-in: the viking page sets it, no other does): the same one `mix` works out, once a mix. */
export const MIXED: { by?: (color: string, toward: string, t: number, work: typeof mix) => string } = {};
/** A colour mixed toward `toward` by `t`. Both as #rrggbb. */
export function mix(color: string, toward: string, t: number) {
  return MIXED.by ? MIXED.by(color, toward, t, mixed) : mixed(color, toward, t);
}
function mixed(color: string, toward: string, t: number) {
  const k = Math.max(0, Math.min(1, t));
  const ch = (hex: string, i: number) => parseInt(hex.slice(1 + i * 2, 3 + i * 2), 16);
  const out = [0, 1, 2].map((i) => Math.round(ch(color, i) + (ch(toward, i) - ch(color, i)) * k));
  return "#" + out.map((v) => v.toString(16).padStart(2, "0")).join("");
}

/** Small deterministic random numbers, so the city looks the same on every visit. */
export function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function stoneHash(x: number, y: number) {
  const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return n - Math.floor(n);
}

/**
 * One column of rough stonework from `top` to `bottom` in world coordinates, leaving a gap for an
 * opening: irregular blocks with dark mortar, the same stones every visit. The front page's ruins
 * and the maze's walls are both drawn with it.
 */
export function stoneColumn(x: number, top: number, bottom: number, gapTop = 0, gapBottom = 0, stone: Stone = STONE) {
  // Stonework is the same every frame, and a wall of it is tens of thousands of single pixels: so
  // it is drawn once into squares kept beside the page, and a column is then a strip copied from them.
  if (gapBottom > gapTop && gapTop < bottom && gapBottom > top) {
    stoneWall(x, top, 1, Math.min(bottom, gapTop), stone);
    stoneWall(x, Math.max(top, gapBottom), 1, bottom, stone);
  } else stoneWall(x, top, 1, bottom, stone);
}

function stonePixels(x: number, top: number, bottom: number, stone: Stone) {
  for (let y = top; y < bottom; y++) {
    const course = Math.floor(y / 4);
    const offset = (course * 5) % 7;
    const block = Math.floor((x + offset) / 6);
    const isMortar = y % 4 === 3 || (x + offset) % 6 === 0;
    const shade = stoneHash(block, course);
    const color = isMortar ? stone.mortar : shade < 0.33 ? stone.dark : shade < 0.75 ? stone.base : stone.light;
    R(x, y, 1, 1, color);
  }
}

/** Side of a kept square of stonework, in art pixels, and how many are kept before starting over. */
const STONE_SQUARE = 128;
const STONE_KEPT = 160;
/** A page's own quicker way to paint a kept square of stonework, the same pixels (order 125, opt-in: the viking page sets it; no other does). */
export const STONEWORK: { square?: (g: CanvasRenderingContext2D, stone: Stone, x: number, y: number, side: number) => void } = {};
const stoneSquares = new Map<Stone, Map<string, HTMLCanvasElement>>();
let stoneCount = 0;

function stoneSquare(stone: Stone, cx: number, cy: number): HTMLCanvasElement {
  let squares = stoneSquares.get(stone);
  if (!squares) stoneSquares.set(stone, (squares = new Map()));
  const key = `${cx},${cy}`;
  let square = squares.get(key);
  if (square) return square;
  if (stoneCount >= STONE_KEPT) {
    stoneSquares.clear();
    stoneCount = 0;
    stoneSquares.set(stone, (squares = new Map()));
  }
  square = document.createElement("canvas");
  square.width = square.height = STONE_SQUARE;
  const was = { g, camX: view.camX, camY: view.camY };
  g = square.getContext("2d")!;
  view.camX = cx * STONE_SQUARE;
  view.camY = cy * STONE_SQUARE;
  if (STONEWORK.square) STONEWORK.square(g, stone, view.camX, view.camY, STONE_SQUARE);
  else for (let i = 0; i < STONE_SQUARE; i++) stonePixels(view.camX + i, view.camY, view.camY + STONE_SQUARE, stone);
  g = was.g;
  view.camX = was.camX;
  view.camY = was.camY;
  squares.set(key, square);
  stoneCount++;
  return square;
}

/** A whole wall of stonework, `w` columns from x, `top` to `bottom`: the same pixels as that many `stoneColumn`s, copied in as few pieces as it crosses kept squares. */
export function stoneWall(x: number, top: number, w: number, bottom: number, stone: Stone = STONE) {
  if (typeof document === "undefined" || (x | 0) !== x || (top | 0) !== top || (bottom | 0) !== bottom) {
    for (let i = 0; i < w; i++) stonePixels(x + i, top, bottom, stone);
    return;
  }
  const x0 = Math.max(x, view.camX);
  const x1 = Math.min(x + w, view.camX + g.canvas.width);
  const y0 = Math.max(top, view.camY);
  const y1 = Math.min(bottom, view.camY + g.canvas.height);
  for (let yy = y0; yy < y1; ) {
    const cy = Math.floor(yy / STONE_SQUARE);
    const yEnd = Math.min(y1, (cy + 1) * STONE_SQUARE);
    for (let xx = x0; xx < x1; ) {
      const cx = Math.floor(xx / STONE_SQUARE);
      const xEnd = Math.min(x1, (cx + 1) * STONE_SQUARE);
      g.drawImage(stoneSquare(stone, cx, cy), xx - cx * STONE_SQUARE, yy - cy * STONE_SQUARE, xEnd - xx, yEnd - yy, xx - view.camX, yy - view.camY, xEnd - xx, yEnd - yy);
      xx = xEnd;
    }
    yy = yEnd;
  }
}
