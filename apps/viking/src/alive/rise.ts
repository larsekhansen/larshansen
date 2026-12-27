import { EASE_MS } from "@larshansen/pixelkit/camera";
import { TILE } from "@larshansen/pixelkit/config";
import { rampHeight, type TileMap } from "@larshansen/pixelkit/tilemap";
import type { LevelDef } from "../levels/types";

// Order 81 (G43, ADR 0063): where the view rests for him on the street, so each layer can take its own share of how far it stands
// above or below that. The street at a place is the lowest top he could stand on there (solid or one-way, or water's surface, with
// open air over it; where the map has nothing, a level's own ground that does not move, as Korketrekkeren's run of ledges; over a pit
// with no foot, the nearer of its edges),
// taken column by column over the map, the lowest of them within half of `REACH` either way (a wall or a tower beside the street does
// not lift it), averaged over as much again, so a ledge, a step or a pit eases in and out instead of jumping. What stands higher than
// it (a ledge, a roof, the walls, a tower, the jump's top) is what the layers part for.

/** How far either way the street is looked for: its lowest within half of it, averaged over the other half (art pixels). */
export const REACH = 160;

/**
 * How far the layers part at most (art pixels of rise): the far layers are drawn to stand on the street's line with feet of their own
 * depth, so the view's rise is eased in toward this (`soften`), and a tower or a long climb moves them as before, with the ground.
 */
export const PART = 32;
/** The view's rise as the layers take it: itself while small, easing toward `PART` either way. */
export const soften = (rise: number) => PART * Math.tanh(rise / PART);

// Where he stands, for all that is far away (order 138, ADR 0117: `render/farpass.ts` places the far layers by it).

/** The row of the screen he stands at, as the far layers have it, and the top of the view then: the page keeps one, and so does each screen of a test. */
export interface Stand {
  row: number | null;
  top: number;
  /** Where the view rests for him on the street here, as the camera has come to it (`streetRest`). */
  street: number;
  /** The lowest the view goes here, as it has come to it (`floorAt`). */
  floor: number;
}
/** From where it was toward where it rests, as the kit's camera eases. */
const eased = (was: number, to: number, elapsedMs: number) => (Math.abs(to - was) < 0.01 ? to : was + (to - was) * (1 - Math.exp(-elapsedMs / EASE_MS)));
/** How fast that row may move while the camera rests and he is on the ground (art pixels a sixtieth of a second): a drift, not a hop. */
export const DRIFT = 0.4;

/**
 * The height he stands at (the world row of his middle) for all that is far away. `y`: the height the camera follows, held while he is in
 * the air (the kit's `steady`); `rest`: the top of the view where that camera comes to rest with him standing there; `top`: where it is now.
 *
 * At rest it is his own height, so a still picture is as it always was. In a jump it does not change. And when he lands on something higher
 * or lower it goes with the camera and not before it: what is kept is the *row* he stands at on the screen, the same nearly everywhere, so
 * the camera may be on its way and the row does not change. (The height itself held, and let go as he lands, made everything far away hop
 * once, just then.) Where the row does change (at a level's top and foot, in a boss's frame) it eases as the camera does, but no faster
 * than the camera moves: with the camera at rest it stands in the air (`grounded`), and drifts (`DRIFT`) once he is down.
 */
export function stand(keep: Stand, y: number, rest: number, top: number, grounded: boolean, elapsedMs: number, snap: boolean): number {
  if (snap || keep.row === null) {
    Object.assign(keep, { row: y - top, top });
    return y;
  }
  const most = Math.abs(top - keep.top) + (grounded ? (DRIFT * elapsedMs * 60) / 1000 : 0);
  keep.row += Math.max(-most, Math.min(most, eased(keep.row, y - rest, elapsedMs) - keep.row));
  keep.top = top;
  return top + keep.row;
}

/**
 * How low the view goes with its middle at `x`, art pixels: the level's own floor there (or the map's foot, `foot`), come to as the camera
 * eases. A level says it column by column, and a step of it is eighty pixels: the camera set off after it from rest at ten pixels a frame.
 */
export const floorAt = (keep: Stand, def: Pick<LevelDef, "floor">, x: number, foot: number, elapsedMs: number, snap: boolean) => {
  const to = def.floor?.(x) ?? foot;
  return (keep.floor = snap || Number.isNaN(keep.floor) ? to : eased(keep.floor, to, elapsedMs));
};

/**
 * Where the view rests for him on the street here (`rest`), as the camera comes to it: eased with it. Where the
 * view rests goes a step at a column (`floorAt`), for him and on the street alike: the camera eased after it, and the far layers, whose share
 * is what lies between the two, hopped up by the step and sank back.
 */
export const streetRest = (keep: Stand, rest: number, elapsedMs: number, snap: boolean) => (keep.street = snap || Number.isNaN(keep.street) ? rest : eased(keep.street, rest, elapsedMs));

const LINES = new WeakMap<TileMap, Float32Array>();
/** The columns of each map with nothing at their foot: no top, no ramp, no ground of the level's own (a pit he falls out of). */
const OPEN = new WeakMap<TileMap, Uint8Array>();
/** The columns of each map whose street is water's surface (order 82, #246: no house of the mid-ground stands on a lake). */
const WET = new WeakMap<TileMap, Uint8Array>();
/** The columns whose street is a deck over water or a gap (order 104, #367: a jetty, a quay's planks, a ledge over a pit): what stands
 *  behind it would show its foot through the gap under the deck. */
const DECK = new WeakMap<TileMap, Uint8Array>();
/** The top of each column's own ground, before the line is eased over its neighbours (order 104): a deck's own top. */
const SURFACE = new WeakMap<TileMap, Float32Array>();

/** What of a level the street's line reads besides its map: its own ground (`grounds`, every place it ever is). */
export type Grounded = Pick<LevelDef, "grounds">;

/** The street's top (world y) under each column of a level's map, averaged over `REACH` either way: made once a map. */
export function streetLine(map: TileMap, def: Grounded): Float32Array {
  let line = LINES.get(map);
  if (line) return line;
  // The level's own ground (Korketrekkeren's run is a stair of ledges four pixels wide over columns the map leaves empty): the lowest
  // of it over each column, for the columns where the map has nothing to stand on.
  const own = new Float32Array(map.cols).fill(NaN);
  for (const g of def.grounds?.everywhere() ?? [])
    for (let c = Math.max(0, Math.floor(g.x / TILE)); c < Math.min(map.cols, Math.ceil((g.x + g.w) / TILE)); c++) if (!(own[c] >= g.y)) own[c] = g.y;
  const low = new Float32Array(map.cols).fill(NaN);
  const wet = new Uint8Array(map.cols);
  const deck = new Uint8Array(map.cols);
  for (let c = 0; c < map.cols; c++)
    for (let r = map.rows - 1; r >= 1; r--) {
      const top = map.isSolid(c, r) || map.isOneWay(c, r) || map.isWater(c, r);
      if (top && !map.isSolid(c, r - 1) && !map.isWater(c, r - 1)) {
        low[c] = r * TILE;
        wet[c] = map.isWater(c, r) ? 1 : 0;
        deck[c] = !wet[c] && r + 1 < map.rows && (map.isWater(c, r + 1) || !map.isSolid(c, r + 1)) ? 1 : 0;
        break;
      }
    }
  WET.set(map, wet);
  DECK.set(map, deck);
  // Where the map has nothing, a ramp's surface or the level's own ground; there the street is that ground itself, not the lowest of
  // it nearby (a run down a slope would otherwise lie under him by its fall over the reach).
  const mine = new Uint8Array(map.cols);
  for (let c = 0; c < map.cols; c++) {
    if (!Number.isNaN(low[c])) continue;
    const ramp = rampHeight(map.ramps, c * TILE + TILE / 2);
    const y = ramp ?? own[c];
    if (!Number.isNaN(y)) (low[c] = y), (mine[c] = 1);
  }
  const open = new Uint8Array(map.cols);
  for (let c = 0; c < map.cols; c++) if (Number.isNaN(low[c])) open[c] = 1;
  OPEN.set(map, open);
  // A pit with nothing at its foot: the street goes on at the nearer of its two edges.
  for (let c = 0; c < map.cols; c++) {
    if (!Number.isNaN(low[c])) continue;
    let l = c;
    let r = c;
    while (l >= 0 && Number.isNaN(low[l])) l--;
    while (r < map.cols && Number.isNaN(low[r])) r++;
    const near = l < 0 ? r : r >= map.cols ? l : c - l <= r - c ? l : r;
    if (near >= 0 && near < map.cols) low[c] = low[near];
  }
  SURFACE.set(map, low.slice());
  // The lowest of them within half the reach either way (so a wall, a stack of crates or a tower beside the street does not lift it),
  // then averaged over half the reach either way (so a step or a pit eases).
  const n = Math.round(REACH / 2 / TILE);
  const deep = new Float32Array(map.cols);
  for (let c = 0; c < map.cols; c++) {
    if (mine[c]) {
      deep[c] = low[c];
      continue;
    }
    let m = -Infinity;
    for (let d = -n; d <= n; d++) {
      const y = low[Math.max(0, Math.min(map.cols - 1, c + d))];
      if (!Number.isNaN(y) && y > m) m = y;
    }
    deep[c] = m === -Infinity ? map.height : m;
  }
  line = new Float32Array(map.cols);
  for (let c = 0; c < map.cols; c++) {
    let sum = 0;
    for (let d = -n; d <= n; d++) sum += deep[Math.max(0, Math.min(map.cols - 1, c + d))];
    line[c] = sum / (2 * n + 1);
  }
  LINES.set(map, line);
  return line;
}

/** Whether the column at world x has nothing at its foot (a pit he falls out of): the mid-ground's bank leaves it open. */
export function openAt(map: TileMap, def: Grounded, x: number): boolean {
  streetLine(map, def);
  const c = Math.floor(x / TILE);
  return c >= 0 && c < map.cols && OPEN.get(map)![c] === 1;
}

/** Whether the street at world x is water's surface (order 82, #246). */
export function wetAt(map: TileMap, def: Grounded, x: number): boolean {
  streetLine(map, def);
  const c = Math.floor(x / TILE);
  return c >= 0 && c < map.cols && WET.get(map)![c] === 1;
}

/** Whether the street at world x is a deck over water or a gap (order 104, #367): nothing but a mast, a post or reeds stands behind it. */
export function deckAt(map: TileMap, def: Grounded, x: number): boolean {
  streetLine(map, def);
  const c = Math.floor(x / TILE);
  return c >= 0 && c < map.cols && DECK.get(map)![c] === 1;
}

/** The top of the ground under world x itself (order 104): the street's line is eased over its neighbours and may lie under a deck's
 *  top beside a lower quay or the water. */
export function surfaceAt(map: TileMap, def: Grounded, x: number): number {
  streetLine(map, def);
  const c = Math.max(0, Math.min(map.cols - 1, Math.floor(x / TILE)));
  return SURFACE.get(map)![c];
}

/** The street's top at world x, between its columns' tops. */
export function streetAt(map: TileMap, def: Grounded, x: number): number {
  const line = streetLine(map, def);
  const f = Math.max(0, Math.min(map.cols - 1, x / TILE - 0.5));
  const c = Math.floor(f);
  const d = f - c;
  return line[c] + (line[Math.min(map.cols - 1, c + 1)] - line[c]) * d;
}

/** How wide each strip of a skirt is (art pixels): its top and its foot are the street's line at the strip's middle. */
export const STRIP = 8;

/**
 * Where a layer's skirt copies on the screen, strip by strip (`STRIP` wide, from the view's left): from the street's line less the shift
 * and 24 (`top`; never under the view's foot less as much: where the street lies deep, in a pit beside a plateau, a layer's foot that
 * ran past the view's foot is what shows) down to `bottom`: the mid-ground's bank's top and 3, under which nothing behind it shows
 * (`bank`: the bank's sink less its own shift; null where the level has no bank: the view's foot). `camY` is the camera's own, not the
 * layer's. The gap test measures the same spans.
 */
export function skirtSpans(map: TileMap, def: Grounded, camX: number, camY: number, by: number, w: number, h: number, bank: number | null): [number, number][] {
  const spans: [number, number][] = [];
  for (let x = 0; x < w; x += STRIP) {
    const street = streetAt(map, def, camX + x + STRIP / 2) - camY;
    const top = Math.max(by, Math.round(Math.min(street, h) - by - 24));
    spans.push([top, bank === null || openAt(map, def, camX + x + STRIP / 2) ? h : Math.min(h, Math.round(street + bank + 3))]);
  }
  return spans;
}

/**
 * A far layer's skirt (order 81): the layer moved `s` up from where the ground would put it, its foot is copied `s` further down onto
 * what it does not cover, so no gap opens under it or between it and the layer in front: only within `spans` (`skirtSpans`), where its
 * foot is: what floats higher in it (a cable, a gull, a crane's jib) is not doubled, and nothing is copied where the mid-ground's bank
 * hides it. A layer moved down needs none; under the ground its top is copied up instead.
 */
export function skirt(g: CanvasRenderingContext2D, s: number, spans: readonly [number, number][], underground: boolean, w: number, h: number) {
  if (s > 0) {
    let y0 = h;
    let y1 = 0;
    for (const [t, b] of spans) if (b > t) (y0 = Math.min(y0, t)), (y1 = Math.max(y1, b));
    if (y1 > y0) {
      g.save();
      g.beginPath();
      spans.forEach(([t, b], i) => b > t && g.rect(i * STRIP, t, STRIP, b - t));
      g.clip();
      g.globalCompositeOperation = "destination-over";
      g.drawImage(g.canvas, 0, y0 - s, w, y1 - y0, 0, y0, w, y1 - y0);
      g.restore();
    }
  }
  if (s < 0 && underground) {
    g.globalCompositeOperation = "destination-over";
    g.drawImage(g.canvas, 0, s);
    g.globalCompositeOperation = "source-over";
  }
}
