import { EASE_MS, LOOK_AHEAD, type Focus } from "@larshansen/pixelkit/camera";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { KIND, THROW_REACH, type Enemy } from "../game/enemies";
import type { Play } from "../game/play";

// Where the camera leads him, the viking page's (order 84, G24, ADR 0066). The kit's camera looks a fixed 22 art px ahead the way he
// faces and eases toward it with a 130 ms time constant; the front page and the maze keep that. Here, folded into the focus before the
// kit's `follow` sees it (its facing then nought):
// - **A turn eased.** The look ahead turns with him over 18 steps (0.3 s) instead of at once: before, a turn moved where the camera wanted
//   to be by 44 px in one step and the view whipped.
// - **A lead that grows with his speed.** At a steady run the kit's ease lags his speed times its time constant behind (16 px at the
//   snappy body's full run), which all but cancelled the 22 px lead. The lead now adds his speed (smoothed over a quarter of a second)
//   times that lag and 12 steps more: at a full run the view leads by 46 px, standing by 22 as before.
// - **What can reach him kept in view** (`threats`). A thrower that can throw at him from where he stands (within its reach, he in front
//   of it), or nearly, and anything that moves and could reach him within a second (his speed toward it and its own), is kept wholly in
//   view with him, where both fit with their room: the view moves toward it by as much as it must, easing in over the last three tiles
//   before it must. On an upright phone the view is narrower than it was (216 art px or more, `view.ts`); this is what keeps ADR 0008's
//   promise there: nothing is thrown at him from off screen, and what comes at him is seen for a second first (`lead.test.ts`, and
//   every level's route on three phones in `game/frame.test.ts`).
// The rules are not touched: no box, timing or move changes, and the run files are the same.

const STEP_MS = 1000 / 60;
/** The steps a turn's look ahead takes to come round, from one side to the other (0.3 s). Undo: 0 (at once, as the kit). */
export const TURN_STEPS = 18;
/** The time constant the speed lead follows his speed with, ms. */
export const SPEED_MS = 250;
/** Steps of his speed the view leads by beyond the kit's lag: at a full run (2 px a step) 24 px. */
export const AHEAD_STEPS = 12;
/** The steps the kit's ease lags behind a steady speed (its time constant in steps), which the speed lead makes up. */
export const LAG = EASE_MS / STEP_MS;

/**
 * The lead's own state: his facing as the camera has come round to it (-1 to 1), his speed as the lead follows it (nought while a carrier
 * leads), and his speed followed the same way all the time (for the edge arrows, `render/feel.ts`).
 */
export interface Lead {
  face: number;
  v: number;
  run: number;
}
export const createLead = (): Lead => ({ face: NaN, v: 0, run: 0 });

/**
 * The lead, art pixels (positive to the right), after `elapsedMs`, for his `facing` and speed `vx`. `snap` (a level's start, a door, a
 * stepped picture) puts it where it should be at once. `own`: a carrier leads the camera itself (the sledge's lead): no speed lead then.
 */
export function leadOf(l: Lead, facing: number, vx: number, elapsedMs: number, snap: boolean, own = false): number {
  const v = own ? 0 : vx;
  if (snap || Number.isNaN(l.face)) {
    l.face = facing;
    l.v = v;
    l.run = vx;
  } else {
    const turn = TURN_STEPS > 0 ? (2 * elapsedMs) / STEP_MS / TURN_STEPS : 2;
    l.face = facing > l.face ? Math.min(facing, l.face + turn) : Math.max(facing, l.face - turn);
    const k = 1 - Math.exp(-Math.max(0, elapsedMs) / SPEED_MS);
    l.v += (v - l.v) * k;
    l.run += (vx - l.run) * k;
  }
  return l.face * LOOK_AHEAD + l.v * (LAG + AHEAD_STEPS);
}

/** Room kept round him at the view's side when a threat is framed (his middle this far in), and round the threat's body, art px. */
export const ROOM = { him: 8, it: 3 };
/** The framing is whole this far outside where it must be (the camera's ease lags), and comes in over this much more, art px. */
export const EARLY = 3 * TILE;
export const RAMP = 4 * TILE;

/** How far from him (middle to middle, art px) `e` can reach him now, or null when it cannot: a thrower's reach where it would throw at him; a mover's second. */
export function dangerOf(e: Enemy, p: Play): number | null {
  // A calm one counts as well: a guard still stone wakes when he comes near, a statue moves when he looks away.
  if (!e.alive) return null;
  const b = p.body;
  const hx = b.x + PLAYER.w / 2;
  const d = e.x - hx;
  if (e.def.kind === "thrower") {
    // As the rules decide it (`stepEnemies`), with a tile more up and down, so a jump does not switch it on and off.
    if (Math.abs(b.y - e.y) >= THROW_REACH.y + TILE) return null;
    if (e.def.faces && -d * e.def.faces <= (e.def.blind ?? 1.5) * TILE) return null;
    return (e.def.reach ?? 7) * TILE;
  }
  // What moves comes at him at its speed; he comes at it at his, and at his full run if he faces it (he may set off at it any step).
  // Four tiles above him at most (a jump's height and a tile), eight below (he drops to it from a ledge in no time).
  const dy = e.y - e.h / 2 - (b.y + PLAYER.h / 2);
  if (dy < -4 * TILE || dy > 8 * TILE) return null;
  const toward = Math.max(0, Math.sign(d) * b.vx, Math.sign(d) === b.facing ? b.feel?.move.run ?? 0 : 0);
  const speed = e.def.kind === "jumper" ? 0 : e.def.speed ?? KIND[e.def.kind].speed;
  // A tile more: what comes within a tile of him is as good as at him (a hop, a knock-back), and is to be seen a second before that.
  return 60 * (toward + speed) + (e.w + PLAYER.w) / 2 + TILE;
}

/**
 * Moves `focus` (its facing already nought, the lead in its x) so that every threat near enough is wholly in a view `vw` wide with him,
 * where both fit with their room (`ROOM`); a threat that does not fit has the view go as far toward it as keeps him in with his. Each
 * asks for all of its room within `EARLY` of where it can reach him, and for a share of it, eased in, over the `RAMP` before that. Threats ahead
 * and behind at once: the one on the side he faces wins. Returns how far the focus moved.
 */
export function threats(p: Play, focus: Focus, vw: number, facing: number): number {
  const hx = p.body.x + PLAYER.w / 2;
  const c0 = focus.x;
  let right = 0;
  let left = 0;
  for (const e of p.enemies) {
    const reach = dangerOf(e, p);
    if (reach === null) continue;
    const d = Math.abs(e.x - hx);
    const s = Math.max(0, Math.min(1, (reach + EARLY + RAMP - d) / RAMP));
    if (s <= 0) continue;
    // Eased in and out, so the camera's own ease has caught up by the time all of it is asked for.
    const share = s * s * (3 - 2 * s);
    const half = e.w / 2 + 1 + ROOM.it;
    // Where the view's middle must be for it to be wholly in view, and how far from here.
    const lo = e.x + half - vw / 2;
    const hi = e.x - half + vw / 2;
    const need = c0 < lo ? lo - c0 : c0 > hi ? hi - c0 : 0;
    if (need > 0) right = Math.max(right, need * share);
    else if (need < 0) left = Math.min(left, need * share);
  }
  let shift = right && left ? (facing >= 0 ? right : left) : right + left;
  // Never so far that he leaves the view's room: where the camera will be, which lags its aim by his speed times its ease's time.
  const lag = p.body.vx * LAG;
  shift = Math.max(hx + ROOM.him - vw / 2 - c0 + Math.min(0, lag), Math.min(hx - ROOM.him + vw / 2 - c0 + Math.max(0, lag), shift));
  if (Math.abs(shift) < 0.01) return 0;
  focus.x = c0 + shift;
  return shift;
}

/**
 * Whether an arrow stands at the screen's edge for `e` (order 23; `render/feel.ts` draws it, the promise's walk counts it), off the view
 * at `camX`, `camY` (whole art px, the view `vw` by `vh`) at a height in it; `run` is his speed as the lead follows it (order 84: his own
 * speed at the step dropped on a landing and the arrow blinked), `hx` his middle. A flyer: within a second of coming into view, by his run
 * toward it and its own flight, and six tiles. A thrower (order 84): while it could throw at him within a second, by its reach and his run
 * toward it, so its wind-up is told of where the view is too narrow to show it (the longest reach and a second of his run, 312 px, is
 * wider than an upright view). The side it is on (1 right, -1 left), or 0.
 */
export function arrowFor(e: Enemy, camX: number, camY: number, vw: number, vh: number, run: number, hx: number): number {
  if (!e.alive || e.calm || (e.def.kind !== "thrower" && e.def.kind !== "flyer")) return 0;
  const right = e.x - (camX + vw);
  const off = Math.max(camX - e.x, right);
  if (off <= 0 || e.y < camY + 8 || e.y > camY + vh - 8) return 0;
  const dir = right > 0 ? 1 : -1;
  const toward = Math.max(0, run * dir);
  if (e.def.kind === "thrower") return Math.abs(e.x - hx) <= (e.def.reach ?? 7) * TILE + toward * 60 ? dir : 0;
  const closing = toward + (e.dir === -dir ? e.def.speed ?? 0.5 : 0);
  return off > closing * 60 || off > 6 * TILE ? 0 : dir;
}
