import { R, view } from "@larshansen/pixelkit/paint";
import { KIND, sizeOf, type Enemy } from "../game/enemies";

// How every enemy look is drawn (order 18), and its frames (order 23, section 1). A look is its own rectangles,
// `parts`, from its feet; this gives every look the frames the order asks of it without each level drawing them again:
//
//   moving   a cycle of four by the distance it covers, three pixels a frame (its legs by `stride`: apart, together,
//            apart the other way, together), its body down a pixel as a foot lands and leaning forward a pixel as the
//            other passes; a flyer sinks a pixel on the air at half its wing beat, so its two wing poses are four frames;
//            a jumper leans into its leap rising and is squashed a pixel as it falls
//   still    a breath: its body down a pixel every other second, on its own clock (stone does not breathe: a statue he
//            watches, a guard still a statue)
//
// What reaches its feet (legs, wheels, a base) stays on the ground. Reduced motion keeps all of it: it is how a player
// reads what a thing is doing. The looks drawn as frames (`foes.ts`) have frames of their own and draw with no bob.

/** The clock the frames run on: the level's, set by the page before it draws what moves. */
export const clock = { t: 0, /** The steps a talk has held the game (order 152): a fire burns through them. */ held: 0 };
/**
 * Order 99's bosses (ADR 0081, `alive/blow.ts`): on, each boss's own hit reaction and end, its burst in its own colour and a stomp's
 * shake on a blow; `?debug&blow=0` off, as order 98 left them, to compare. Here, not in `blow.ts`, so feel's file reads it without a cycle.
 */
export const BLOW99 = { on: !(typeof location !== "undefined" && ((q) => q.has("debug") && q.get("blow") === "0")(new URLSearchParams(location.search))) };
/** For the census (the tests and the sheets): every look drawn still, or moving, whatever the rules say; null: as they say. */
export const forced: { state: "idle" | "move" | null } = { state: null };

/** Whether an enemy moves by itself just now: a flyer always; a jumper in the air; a walker with a speed, unless it is calm. */
export function moving(e: Enemy): boolean {
  if (forced.state) return forced.state === "move";
  const kind = e.def.kind;
  if (kind === "flyer") return true;
  if (kind === "jumper") return e.y !== e.prevY;
  return (e.def.speed ?? KIND[kind].speed) > 0 && !e.calm;
}

/** Its frame in a cycle of four, by the distance it has covered (three pixels a frame, so its feet hold). */
export const step4 = (e: Enemy) => ((Math.floor((e.dir > 0 ? e.x : -e.x) / 3) % 4) + 4) % 4;

/** Its legs in the cycle: apart one way (1), together (0), apart the other way (-1), together. */
export const stride = (e: Enemy) => [1, 0, -1, 0][step4(e)];

/** How far its body is moved down (positive) or up in the frame it shows now. */
export function bobOf(e: Enemy): number {
  const own = clock.t + (e.def.offset ?? 0) + (e.def.phase ?? 0);
  if (e.def.kind === "flyer" && moving(e)) return Math.floor(own / 14) % 2;
  if (e.def.kind === "jumper" && moving(e)) return e.y > e.prevY ? 1 : 0;
  // Down as a foot lands, level as it passes: never up, so its head stays where he lands on it (the stomp test).
  if (moving(e)) return [1, 0, 1, 0][step4(e)];
  return e.calm && STONE.has(e.def.look) ? 0 : Math.floor(own / 60) % 2;
}
const STONE = new Set(["statue", "bronze", "guard"]);

/** How far its body leans forward in the frame it shows now: as the cycle's last foot passes, or as a jumper rises into its leap. */
export function leanOf(e: Enemy): number {
  if (e.def.kind === "flyer" || !moving(e)) return 0;
  if (e.def.kind === "jumper") return e.y < e.prevY ? 1 : 0;
  return step4(e) === 3 ? 1 : 0;
}

// --- A turn (order 76) ------------------------------------------------------------------------------------------------------
// Every enemy turned in a step: a walker at its range's end, a flyer at its own, a thrower as he passed it, mirrored from one step
// to the next, so at a phone's size and the snappy body's pace its new facing was a jump. Now, on the step its facing changes and
// the next, it is drawn narrowed to three fifths of its width about its middle, its old facing on the first and its new on the
// second, as a body turning shows its front for a moment. Drawing only: the step it turns and every step after are the rules' as
// before. With reduced motion it turns in a step, as before (a squash is left out so).

/** The steps its facing last changed on, by enemy (and boss): kept by feel's `step` after each step of the rules (`noteTurns`), read as it is drawn. */
const turned = new WeakMap<{ dir: number }, { dir: number; at: number }>();
/** How narrow it is drawn on each step of a turn. */
export const TURN = [0.6, 0.6];
/**
 * Looks drawn face on, or turning their own way, that turn in a step as before: the owl, the bat and the crab are drawn from the
 * front, the trolley, the forklift and the fortress guard (Akershus's, the tall one: the bishop's at Gamlebyen is side on) nearly
 * so, and the umbrella turns inside out.
 */
const FACE_ON = new Set(["owl", "bat", "crab", "trolley", "forklift", "umbrella"]);
const faceOn = (e: Enemy) => FACE_ON.has(e.def.drawAs ?? e.def.look) || (e.def.look === "guard" && e.h > 10);
/** After each step of the rules: which enemies' facing has just changed, and the boss's (order 77: the troll and the plough turn in drawings of their own). */
export function noteTurns(enemies: readonly Enemy[], t: number, boss?: { dir?: number } | null) {
  for (const e of enemies) note(e, t);
  if (boss?.dir !== undefined) note(boss as { dir: number }, t);
}
function note(e: { dir: number }, t: number) {
  const was = turned.get(e);
  if (!was) turned.set(e, { dir: e.dir, at: -99 });
  else if (was.dir !== e.dir) (was.dir = e.dir), (was.at = t);
}
/** Steps since its facing changed, at step `t` (0 on the step it did); Infinity when it has not of late or nobody keeps count (the census, the sheets). */
export function turnedAgo(o: { dir: number }, t: number): number {
  const was = turned.get(o);
  return was && was.dir === o.dir ? t - was.at : Infinity;
}
/** A copy of an enemy a level draws (its y moved, its box kept) turns as the enemy does: its turn is the enemy's. */
export function turnsAs(copy: Enemy, e: Enemy): Enemy {
  const was = turned.get(e);
  if (was) turned.set(copy, was);
  return copy;
}
/** Steps since its facing changed (0 on the step it did), drawn now; Infinity when it has not of late or nobody keeps count. */
export const turnAge = (e: Enemy): number => turnedAgo(e, clock.t);

/**
 * A look's own rectangles, `W` pixels wide: `dx` from its back (its left while it faces right), mirrored
 * when it faces left; `dy` from its feet (up is negative). Every look is drawn this way (order 18), with the
 * frame it shows now (order 23); `still` draws it with no bob (a look that has frames of its own); `fit`: drawn at the
 * height it was drawn to, never squashed (order 25: a look drawn pixel by pixel for the box its level keeps).
 */
export function parts(e: Enemy, W: number, still = false, fit = false) {
  const x = Math.round(e.x - W / 2);
  const y = Math.round(e.y);
  // Turning (order 76): narrowed about its middle, its old facing on the turn's first step.
  const turn = forced.state || view.reduced || !e.alive || faceOn(e) ? Infinity : turnAge(e);
  const narrow = turn < TURN.length ? TURN[turn] : 1;
  const right = narrow < 1 && turn === 0 ? e.dir < 0 : e.dir > 0;
  const mid = x + W / 2;
  // One that keeps its old box (`small`) is drawn as wide, but to the box's height: each row moved down
  // in proportion, none lost, so its head is where he lands on it.
  const k = e.def.small && !fit ? e.h / sizeOf({ ...e.def, small: false }).h : 1;
  const bob = still || !e.alive ? 0 : bobOf(e);
  const lean = still || !e.alive ? 0 : leanOf(e);
  const flyer = e.def.kind === "flyer";
  return (dx: number, dy: number, w: number, h: number, c: string) => {
    let top = Math.round(dy * k);
    let bottom = Math.round((dy + h) * k);
    // What reaches its feet stays on the ground; the rest bobs and leans.
    const up = flyer || dy + h < 0;
    if (up) {
      top += bob;
      bottom += bob;
      dx += lean;
    }
    const left = right ? x + dx : x + W - dx - w;
    if (narrow === 1) return R(left, y + top, w, Math.max(1, bottom - top), c);
    const a = Math.round(mid + (left - mid) * narrow);
    R(a, y + top, Math.max(1, Math.round(mid + (left + w - mid) * narrow) - a), Math.max(1, bottom - top), c);
  };
}
