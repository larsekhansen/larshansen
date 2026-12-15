import { PLAYER, TILE } from "./config";
import { moveX, type Body, type Carrier, type World } from "./physics";

// Order 89 (ADR 0071): the code of the two lifts, the corner and the ledge, that `stepBody`, `dashStep` and `moveY` call through the body's
// `Feel` (its `assist`). Here, not in physics.ts, so that it travels with the body that has the rules (`snappy.ts`, the viking page's
// feel file) and the first script, whose body is the classic one, does not carry it.

/** True when a body at (x, y) would stand in no solid tile, inside the world, touching nothing that hurts. */
function clear(world: World, x: number, y: number): boolean {
  const hurt = (h: { x: number; y: number; w: number; h: number }) => x < h.x + h.w && x + PLAYER.w > h.x && y < h.y + h.h && y + PLAYER.h > h.y;
  if (x < 0 || x + PLAYER.w > world.width || world.hazards?.some(hurt)) return false;
  for (let r = Math.floor(y / TILE); r <= Math.floor((y + PLAYER.h - 0.01) / TILE); r++)
    for (let c = Math.floor(x / TILE); c <= Math.floor((x + PLAYER.w - 0.01) / TILE); c++) if (world.isSolid(c, r)) return false;
  return true;
}

/**
 * Moved `dx` across from `x0`, his front went into a new column where a tile's corner stands no more than `up` px over his feet (a
 * ledge, solid or one-way) or `down` px under his head (solid): he goes over it or under it, if there is room there, and on across. A
 * one-way ledge counts only from the side: one he is under or in already is no ledge to him. Over a ledge only if his feet have been
 * as high as its top since he left the ground (`peak`): never higher than he went.
 */
function round(b: Body, x0: number, dx: number, world: World, up: number, down: number) {
  // His front's column after the move and before it (no closure: this runs at every falling step that moves across).
  const x1 = x0 + dx;
  const c = Math.floor((dx > 0 ? x1 + PLAYER.w - 0.01 : x1) / TILE);
  const c0 = Math.floor((dx > 0 ? x0 + PLAYER.w - 0.01 : x0) / TILE);
  if (c === c0) return;
  const r = Math.floor((b.y + PLAYER.h - 0.01) / TILE);
  const top = Math.floor(b.y / TILE);
  const ledge = world.isSolid(c, r) || (world.isOneWay(c, r) && !world.isOneWay(c0, r));
  const over = b.y + PLAYER.h - r * TILE <= up && ledge && r * TILE - PLAYER.h >= (b.peak ?? b.y) - 1e-6;
  const y = over ? r * TILE - PLAYER.h : (top + 1) * TILE - b.y <= down && world.isSolid(c, top) ? (top + 1) * TILE : null;
  if (y === null || !clear(world, x0, y) || !clear(world, x0 + dx, y)) return;
  b.x = x0;
  b.y = y;
  b.vx = dx;
  moveX(b, dx, world);
}

/** Rising into row `r` with his head in columns `left` and `right`, a ceiling over one and not the other: moved clear of its corner if it is no more than `corner` px in and there is room. */
function slide(b: Body, world: World, left: number, right: number, r: number, corner: number) {
  if (left === right || world.isSolid(left, r) === world.isSolid(right, r)) return;
  const x = world.isSolid(left, r) ? right * TILE : right * TILE - PLAYER.w;
  if (Math.abs(x - b.x) <= corner && clear(world, x, b.y)) b.x = x;
}

/** How far from his feet moving ground's top may be, at a dash's end, and still be stood on (order 97): a raft bobs a pixel at a time. */
export const DECK = 2;

/**
 * Order 97 (ADR 0079, #202), for a body whose `deck` is set: at a dash's end, moving ground under his feet counts as still ground does
 * (the viking page's `standing`): a carrier whose top is within `DECK` of his feet, where it is after this step's move or (`before`)
 * where it was before it, for a step that still moves him with it. He is put on it.
 */
function deck(b: Body, carriers: readonly Carrier[], before: boolean): boolean {
  const feet = b.y + PLAYER.h;
  for (const c of carriers) {
    const top = before ? c.y - c.dy : c.y;
    const x = before ? c.x - c.dx : c.x;
    if (b.x + PLAYER.w > x && b.x < x + c.w && Math.abs(top - feet) <= DECK) return (b.y = top - PLAYER.h), true;
  }
  return false;
}

/** The lifts, for a body's `Feel` (`assist`): used where its `corner` or `ledge` is set; and since order 97 the deck, where `deck` is. */
export const ASSIST = { round, slide, deck };
export type Assist = typeof ASSIST;
