import { EASE_MS, LOOK_AHEAD, type Focus } from "@larshansen/pixelkit/camera";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { bossAwake, type Play } from "../game/play";
import type { Arena } from "../levels/types";
import { EASY, FIGHT95, LAG } from "./lead";

// A boss's arena framed (order 83, G25, ADR 0065). While he is in a boss's arena (its level's `arena`, from where he wakes it to its far
// end) and the boss is awake, the camera looks where both are seen: on a phone on its side the whole arena where it fits, else him and
// the boss together, the boss's whole body in view; upright the same, as far as the narrower view allows. It eases there over a few
// tenths of a second and back to him after the fight; it never jumps. Only across: up and down the camera is his as ever (his height,
// held in the air, and the pad's room), which keeps the boss's top and its floor in view in every arena (measured, `o83/after.md`).
// While its entrance holds the game (`alive/moments.ts`), where him and the boss do not fit one view (the troll upright, the plough on
// a phone on its side), the camera shows the boss for the first 0.6 s of the held second and comes back to him in the rest.
// The page's: no box, timing or move of the rules changes, and the front page's camera (the kit's) is not touched.
// Order 95 (ADR 0077): what is framed is the boss's body with what is drawn of it ahead (`Arena.ahead`: the troll's club, the plough's
// blade); on its side it is kept clear of the pad's columns before anything else but him; he keeps his room (`ROOM`, `NARROW`) where the
// camera will be, its ease lagging his run, and more of it (up to `EASY`, 16 px) where the boss cannot be wholly in view anyway; a jump
// of the boss (the serpent up at another place) is followed over `LEAP_MS`, not at once; and the framing blends from the focus as the
// lead and the threats left it, eased in and out, so a fight's start and end ease from where the view was. `?debug&fight=0` (`FIGHT95`
// in `lead.ts`) frames as before, to compare.

/** The zone's ease, ms: its time constant (the camera's own ease, the kit's 130 ms, comes on top of it). In about 0.4 s it is all there. */
export const ZONE_MS = 150;
/** Room kept round him (his middle this far in) and round the boss's body at the view's sides, art pixels. */
export const ROOM = { him: 20, boss: 8 };
/**
 * The room on a view narrower than 240 across (order 84, ADR 0066: an upright phone at the page's new scale, 216 to 239 across): less,
 * so him and the boss fit one view as often as they did at 271 to 294 (the serpent and Loki; the troll and the plough fit less often).
 * His middle 6 px in, his body a pixel: order 95 kept it (the lead's 8 cost the serpent's fight a third of its steps on the 217 view).
 */
export const NARROW = { below: 240, him: 6, boss: 2 };
const roomFor = (vw: number) => (vw < NARROW.below ? NARROW : ROOM);

/**
 * The zone's own state: how far the camera is framing the arena (0 his, 1 the arena's), and where it last framed it; and (order 95) his
 * speed followed with the camera's ease, where the boss's body was the step before, and how far the framing still holds it from where it
 * is after a jump (the serpent coming up at another place).
 */
export interface Zone {
  w: number;
  x: number;
  v: number;
  bx: number;
  off: number;
  /** The hold after the boss's last jump, art px, and how long ago it jumped, ms. */
  off0: number;
  since: number;
}
export const createZone = (): Zone => ({ w: 0, x: 0, v: 0, bx: NaN, off: 0, off0: 0, since: 0 });
/** A boss's body that moves more than this in a step has jumped (it went under and came up elsewhere), art px: the framing eases after it. */
export const LEAP = 8;
/** How long the framing takes to come after a jump, eased in and out, ms. */
export const LEAP_MS = 120;
/**
 * How far the camera looks up for a height the level keeps clear of the bar (`LevelDef.above`, order 95, #149): what it takes for row
 * `a.y` to stand two pixels under the bar with him at `y` in the view's middle, `vh` tall; fully between `a.x0` and `a.x1`, eased out over
 * four tiles past them, so the camera rises and settles as he comes and goes; never more than a quarter of the view.
 */
export function lookUp(a: { x0: number; x1: number; y: number } | undefined, x: number, y: number, vh: number, bar: number): number {
  if (!a || !FIGHT95.on) return 0;
  const k = smooth(clamp(1 - Math.max(a.x0 - x, x - a.x1, 0) / (4 * TILE), 0, 1));
  return k * clamp(y - vh / 2 - (a.y - bar - 2), 0, vh / 4);
}
/** The blend from his focus to the framing, eased in and out (order 95: it set off at its full pace, a jolt where the two were far apart). */
const smooth = (w: number) => w * w * (3 - 2 * w);

/** The boss's body this step, world pixels: the troll's box; a boss from its top down to its floor, as wide as it says. */
export function bossBody(p: Play): { x: number; y: number; w: number; h: number } | null {
  if (p.troll && p.def.trollRules) return p.def.trollRules.box(p.troll);
  if (!p.boss) return null;
  const top = p.boss.rules.top(p.boss.state);
  const w = top.w ?? 32;
  const floor = (p.boss.state as { def?: { floor?: number } }).def?.floor ?? top.y + 32;
  return { x: top.x - w / 2, y: top.y, w, h: Math.max(8, floor - top.y) };
}

/**
 * The boss's body with what is drawn of it ahead (`a.ahead`, order 95): the box the camera frames, and its tells with it. Its facing is the
 * troll's, or the boss's own where its state has one.
 */
export function readBox(p: Play, a: Arena, box: { x: number; y: number; w: number; h: number }) {
  const n = a.ahead ?? 0;
  if (!n) return box;
  const dir = p.troll ? p.troll.dir : (p.boss?.state as { dir?: number } | undefined)?.dir ?? 0;
  return dir > 0 ? { ...box, w: box.w + n } : dir < 0 ? { ...box, x: box.x - n, w: box.w + n } : box;
}

/** He is in the arena and its boss is awake: the camera frames it. */
export function inArena(a: Arena, p: Play): boolean {
  const hx = p.body.x + PLAYER.w / 2;
  return bossAwake(p) && hx >= a.from && hx <= a.x1;
}

const clamp = (x: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, x));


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
 * Where the view's middle goes (world x) to frame the arena `a` with him at `hx` and the boss's body `box` (its tells with it,
 * `readBox`), in a view `vw` wide. It would be the arena's middle where all of it fits across, else the middle of him and the boss with
 * their room. From there, in this order, each as far as it can go without undoing the one before it (order 95):
 * 1. the boss's body wholly in view with its room, and on its side (`pad`, the touch pad's sides) clear of the pad's columns at either side
 *    (#265: the troll in the arena's corners and the plough stood under the buttons);
 * 2. him clear of the pad's columns as well, where there is room for both;
 * 3. never undone: him wholly in view with his room, where the camera will be (`lag`: his speed times the camera's ease, which trails him;
 *    #275's walk found him 4 px out of the view as he ran from the plough).
 * Each is a clamp, so the framing moves as smoothly as he and the boss do.
 */
export function framedX(a: Arena, hx: number, box: { x: number; w: number }, vw: number, pad?: PadSides, lag: number | readonly [number, number] = 0): number {
  // How far the camera will trail him: at the right side and at the left (the larger trail toward each is the one kept).
  const [lagR, lagL] = typeof lag === "number" ? [lag, lag] : lag;
  const r0 = roomFor(vw);
  // Where the boss cannot be wholly in view with him in his room, he is not held at the side for a little more of it (#274): his room
  // grows by as much as they are too far apart, to the lead's easy room (`EASY`, 16 px), so the view shows him at ease and as much of the
  // boss as that leaves, and moves as smoothly as they do.
  const over = Math.max(hx + r0.him, box.x + box.w + r0.boss) - Math.min(hx - r0.him, box.x - r0.boss) - vw;
  const room = FIGHT95.on ? { him: Math.max(r0.him, Math.min(EASY, r0.him + Math.max(0, over - 16))), boss: r0.boss } : r0;
  const half = vw / 2;
  let mid: number;
  if (a.x1 - a.x0 <= vw) mid = (a.x0 + a.x1) / 2;
  else mid = (Math.min(hx - room.him, box.x - room.boss) + Math.max(hx + room.him, box.x + box.w + room.boss)) / 2;
  const pl = pad?.left ?? 0;
  const pr = pad?.right ?? 0;
  // Where the view's middle may be: for the boss's body, with its room and the pad's; for him with the pad's; for him with his own.
  const boss = [box.x + box.w + Math.max(room.boss, pr) - half, box.x - Math.max(room.boss, pl) + half];
  const padded = [hx + Math.max(room.him, pr) - half + lagR, hx - Math.max(room.him, pl) + half + lagL];
  mid = clamp(mid, boss[0], boss[1]);
  mid = clamp(clamp(mid, padded[0], padded[1]), boss[0], boss[1]);
  return clamp(mid, hx + room.him - half + lagR, hx - room.him + half + lagL);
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
 * The room past the boss's body kept at its entrance where it is in the framed view already (order 115, #266), art pixels: its drawing is
 * 2 px wider than its body each side (the troll's boulder), and a boss's own room (`ROOM.boss`, 8) clear of the view's edge past it.
 */
export const DRAWN = 2 + ROOM.boss;

/**
 * Where the view's middle goes at a boss's entrance where its body is in the framed view but its drawing is at the edge (order 115, #266:
 * on its side the troll's boulder stood at the view's edge through its plate, its body 3 or 4 px in, its drawing 1 or 2): toward the boss until
 * it has `DRAWN` room, as far as keeps his middle `NARROW.him` in from the other edge (he gives up a few pixels of his room while held).
 */
export function drawnX(hx: number, box: { x: number; w: number }, x: number, vw: number): number {
  const half = vw / 2;
  if (box.x + box.w / 2 > hx) return Math.max(x, Math.min(box.x + box.w + DRAWN - half, hx - NARROW.him + half));
  return Math.min(x, Math.max(box.x - DRAWN + half, hx + NARROW.him - half));
}

/** The held steps an entrance's camera is back on him before its hold ends (order 115, #266): it stands still there the last few. */
export const SETTLED = 4;

/**
 * The camera back on him by the end of a boss's entrance (order 115, #266). After the boss is shown (`reveal` held steps) the camera came
 * back by the kit's own ease alone, which is never quite there: upright at the plough's it was still easing, him a few pixels from the
 * view's edge, when the hold ended at step 60, and it finished in play. Now its middle goes from where it stood as the showing ended
 * (`from`) to the framing (`to`) on a path eased in and out over the held steps left but `SETTLED`, and the focus is put where the kit's
 * ease this frame (`elapsedMs`) brings the camera (its middle `cam` now) onto that path: so it is there, still, before the game goes on.
 * The hold is no longer; nothing is framed but what was.
 */
export function settleX(from: number, to: number, cam: number, held: number, reveal: number, steps: number, elapsedMs: number): number {
  const u = smooth(clamp((held - reveal) / Math.max(1, steps - reveal - SETTLED), 0, 1));
  const want = from + (to - from) * u;
  const k = 1 - Math.exp(-Math.max(0, elapsedMs) / EASE_MS);
  return k > 1e-6 ? cam + (want - cam) / k : want;
}

/**
 * How much of the way to the boss the view goes for at an entrance's held step `held` (order 138): eased in over the first fifth of a second.
 * It set off from rest at the kit's full ease, five hundred pixels off, sixty of them in the first frame. The boss is in view as soon as before
 * to a step or six.
 */
export const setOut = (held: number) => smooth(clamp((held + 1) / 12, 0, 1));

/**
 * The camera's focus with the arena framed, for `camera()` in main.ts (and the frame test's walk): `focus` (his, as the page made it)
 * moved across toward `framedX` by how far the zone has eased in, his look ahead with it. `snap` (a level's start, a door, a stepped
 * picture) puts the zone where it should be at once. `reveal`: the boss's entrance is held and the boss is to be shown (`revealX`)
 * where it is not in the framed view. `pad`: the touch pad's sides on a phone on its side (`padSides`). `held`: its entrance holds
 * the game (order 115: its drawing kept inside the view, `drawnX`). True while the zone frames anything.
 */
export function frameArena(z: Zone, p: Play, focus: Focus, vw: number, elapsedMs: number, snap: boolean, reveal = false, pad?: PadSides, held = reveal): boolean {
  const dt = Math.max(0, elapsedMs);
  // His speed followed with the camera's own ease (order 95): how far the camera trails him when it follows him.
  z.v = snap ? 0 : z.v + (p.body.vx - z.v) * (1 - Math.exp(-dt / EASE_MS));
  const a = p.def.arena;
  const on = !!a && inArena(a, p);
  const body = on ? bossBody(p) : null;
  const r = a && body ? (FIGHT95.on ? readBox(p, a, body) : body) : null;
  // A jump of what is framed is not followed at once (the serpent up at another place, a boss turning its club or blade the other way):
  // the framing holds it where it was and comes after it, eased in and out, over `LEAP_MS`.
  if (r && !snap && FIGHT95.on && Math.abs(r.x - z.bx) > LEAP) (z.off0 = z.off - (r.x - z.bx)), (z.since = 0);
  z.since += dt;
  if (snap || !r) z.off0 = 0;
  z.off = z.off0 * (1 - smooth(Math.min(1, z.since / LEAP_MS)));
  z.bx = r ? r.x : NaN;
  if (a && r) {
    const hx = p.body.x + PLAYER.w / 2;
    const box = { ...r, x: r.x + z.off };
    // Where the camera will be: it trails him by his speed times its ease's time, as he runs now, or as his speed followed with its own
    // ease has it while it catches up after a stop or a turn; toward each side the larger trail is kept, so he never ends behind its
    // edge. A snap puts it where it is aimed.
    const v = p.body.vx;
    z.x = framedX(a, hx, box, vw, pad, FIGHT95.on ? [Math.max(0, v, z.v) * LAG, Math.min(0, v, z.v) * LAG] : 0);
    // Shown only where its body is not all in the framed view (on its side it is, a few pixels inside the edge: he stays in view).
    if (reveal && !wholly(box, z.x, vw, 0)) z.x = revealX(hx, box, vw);
    // Held at its entrance and in view, but its drawing at the edge (order 115): moved until its drawing is in, he still in view.
    else if (held && FIGHT95.on && wholly(box, z.x, vw, 0) && !wholly(box, z.x, vw, DRAWN)) z.x = drawnX(hx, box, z.x, vw);
  }
  const to = body ? 1 : 0;
  // Showing the boss at its entrance, the zone is all there at once: the camera's own ease (the kit's 130 ms) is the only one, so it has
  // the boss in view within its first 36 steps and is back on him by the end of the held second.
  z.w = snap || reveal ? to : z.w + (to - z.w) * (1 - Math.exp(-Math.max(0, elapsedMs) / ZONE_MS));
  if (z.w < 0.002) return (z.w = 0), false;
  const his = focus.x + focus.facing * LOOK_AHEAD;
  focus.x = his + (z.x - his) * (FIGHT95.on ? smooth(z.w) : z.w);
  focus.facing = 0;
  return true;
}
