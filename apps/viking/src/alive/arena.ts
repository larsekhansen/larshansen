import { LOOK_AHEAD, type Focus } from "@larshansen/pixelkit/camera";
import { PLAYER } from "@larshansen/pixelkit/config";
import { bossAwake, type Play } from "../game/play";
import type { Arena } from "../levels/types";
import type { PadSides } from "../view";

// A boss's arena framed (order 83, G25, ADR 0065). While he is in a boss's arena (its level's `arena`, from where he wakes it to its far
// end) and the boss is awake, the camera looks where both are seen: on a phone on its side the whole arena where it fits, else him and
// the boss together, the boss's whole body in view; upright the same, as far as the narrower view allows. It eases there over a few
// tenths of a second and back to him after the fight; it never jumps. Only across: up and down the camera is his as ever (his height,
// held in the air, and the pad's room), which keeps the boss's top and its floor in view in every arena (measured, `o83/after.md`).
// While its entrance holds the game (`alive/moments.ts`), where him and the boss do not fit one view (the troll upright, the plough on
// a phone on its side), the camera shows the boss for the first 0.6 s of the held second and comes back to him in the rest.
// The page's: no box, timing or move of the rules changes, and the front page's camera (the kit's) is not touched.

/** The zone's ease, ms: its time constant (the camera's own ease, the kit's 130 ms, comes on top of it). In about 0.4 s it is all there. */
export const ZONE_MS = 150;
/** Room kept round him and round the boss's body at the view's sides, art pixels. */
export const ROOM = { him: 20, boss: 8 };
/**
 * The room on a view narrower than 240 across (order 84, ADR 0066: an upright phone at the page's new scale, 216 to 239 across): less,
 * so him and the boss fit one view as often as they did at 271 to 294 (the serpent and Loki; the troll and the plough fit less often).
 */
export const NARROW = { below: 240, him: 6, boss: 2 };
const roomFor = (vw: number) => (vw < NARROW.below ? NARROW : ROOM);

/** The zone's own state: how far the camera is framing the arena (0 his, 1 the arena's), and where it last framed it. */
export interface Zone {
  w: number;
  x: number;
}
export const createZone = (): Zone => ({ w: 0, x: 0 });

/** The boss's body this step, world pixels: the troll's box; a boss from its top down to its floor, as wide as it says. */
export function bossBody(p: Play): { x: number; y: number; w: number; h: number } | null {
  if (p.troll && p.def.trollRules) return p.def.trollRules.box(p.troll);
  if (!p.boss) return null;
  const top = p.boss.rules.top(p.boss.state);
  const w = top.w ?? 32;
  const floor = (p.boss.state as { def?: { floor?: number } }).def?.floor ?? top.y + 32;
  return { x: top.x - w / 2, y: top.y, w, h: Math.max(8, floor - top.y) };
}

/** He is in the arena and its boss is awake: the camera frames it. */
export function inArena(a: Arena, p: Play): boolean {
  const hx = p.body.x + PLAYER.w / 2;
  return bossAwake(p) && hx >= a.from && hx <= a.x1;
}

/**
 * Where the view's middle goes (world x) to frame the arena `a` with him at `hx` and the boss's body `box`, in a view `vw` wide: the
 * arena's middle where all of it fits across; else the middle of him and the boss where both fit with their room; else as far toward the
 * boss as keeps him in view with his. Never so far that he leaves the view. `pad`: the touch pad's sides on a phone on its side.
 */
export function framedX(a: Arena, hx: number, box: { x: number; w: number }, vw: number, pad?: PadSides): number {
  const room = roomFor(vw);
  let mid: number;
  if (a.x1 - a.x0 <= vw) mid = (a.x0 + a.x1) / 2;
  else {
    let lo = Math.min(hx - room.him, box.x - room.boss);
    let hi = Math.max(hx + room.him, box.x + box.w + room.boss);
    // On its side, the pad's room at each side for whichever of the two is there, as much of it as is spare (order 84, #265): never
    // more, so where they only just fit the framing is as it was, and it moves smoothly between.
    const spare = vw - (hi - lo);
    if (pad && spare > 0) {
      const right = box.x + box.w / 2 > hx;
      const eL = Math.max(0, pad.left - (right ? room.him : room.boss));
      const eR = Math.max(0, pad.right - (right ? room.boss : room.him));
      const f = Math.min(1, spare / Math.max(1e-9, eL + eR));
      lo -= eL * f;
      hi += eR * f;
    }
    mid = hi - lo <= vw ? (lo + hi) / 2 : box.x + box.w / 2 > hx ? hx - room.him + vw / 2 : hx + room.him - vw / 2;
  }
  return Math.max(hx + room.him - vw / 2, Math.min(hx - room.him + vw / 2, mid));
}

/** The boss's whole body, with `room` each side, in a view `vw` wide round `x`. */
const wholly = (box: { x: number; w: number }, x: number, vw: number, room = ROOM.boss) => box.x - room >= x - vw / 2 && box.x + box.w + room <= x + vw / 2;

/**
 * The room past the boss's far side when it is shown at its entrance (art pixels). Three times its room in a fight: a boss is drawn a
 * little wider than its body (the troll's boulder 2 px each side), and the camera is still easing in when the plate is read.
 */
export const SHOWN = 3 * ROOM.boss;

/** Where the view's middle goes to show the boss wholly, as near him as it can: its far side `SHOWN` in from the view's edge. */
export function revealX(hx: number, box: { x: number; w: number }, vw: number): number {
  return box.x + box.w / 2 > hx ? box.x + box.w + SHOWN - vw / 2 : box.x - SHOWN + vw / 2;
}

/**
 * The camera's focus with the arena framed, for `camera()` in main.ts (and the frame test's walk): `focus` (his, as the page made it)
 * moved across toward `framedX` by how far the zone has eased in, his look ahead with it. `snap` (a level's start, a door, a stepped
 * picture) puts the zone where it should be at once. `reveal`: the boss's entrance is held and the boss is to be shown (`revealX`)
 * where it is not in the framed view. `pad`: the touch pad's sides on a phone on its side (`padSides`, `view.ts`). True while the zone frames anything.
 */
export function frameArena(z: Zone, p: Play, focus: Focus, vw: number, elapsedMs: number, snap: boolean, reveal = false, pad?: PadSides): boolean {
  const a = p.def.arena;
  const on = !!a && inArena(a, p);
  const box = on ? bossBody(p) : null;
  if (a && box) {
    const hx = p.body.x + PLAYER.w / 2;
    z.x = framedX(a, hx, box, vw, pad);
    // Shown only where its body is not all in the framed view (on its side it is, a few pixels inside the edge: he stays in view).
    if (reveal && !wholly(box, z.x, vw, 0)) z.x = revealX(hx, box, vw);
  }
  const to = box ? 1 : 0;
  // Showing the boss at its entrance, the zone is all there at once: the camera's own ease (the kit's 130 ms) is the only one, so it has
  // the boss in view within its first 36 steps and is back on him by the end of the held second.
  z.w = snap || reveal ? to : z.w + (to - z.w) * (1 - Math.exp(-Math.max(0, elapsedMs) / ZONE_MS));
  if (z.w < 0.002) return (z.w = 0), false;
  const his = focus.x + focus.facing * LOOK_AHEAD;
  focus.x = his + (z.x - his) * z.w;
  focus.facing = 0;
  return true;
}
