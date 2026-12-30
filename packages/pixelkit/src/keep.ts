import { PLAYER } from "./config";
import { moveX, type Body, type Carrier, type World } from "./physics";

// Orders 144 and 148 (#471, ADR 0129): a jump keeps the speed of what it left. The code of one opt-in, `Feel.keep`, in a file of its own as
// the corner and the ledge are (`assist.ts`): it travels with whoever asks for it, today the viking game for both of its bodies (`newPlay`
// gives it), and no body has it unless it is given one: not the front page's, not the maze's. `stepBody` calls it once a step, before he
// moves across, and `dashStep` as a dash's step begins.
//
// While he is over what he left (a ferry, a log, a bell on its rod) he goes along with it, step for step, also as it sets off or stops: he
// comes down where he would have come down had it stood still. Past its edge he is his own: he has the speed it had, and it dies away.
// Only sideways. A lift gives him nothing: straight up he goes as high as from the floor, or every gap in the game would be another one.

/** Past its edge, the share of that speed that goes in a step: of 2 px a step some 30 px more over a whole jump, not the 62 it would be. */
const FADE = 0.08;
/** And how much more goes in a step that he steers against it, px a step: he is never carried on against his thumb. */
const AGAINST = 0.15;
/** Its speed is what it has done in the last steps: a slow log goes a whole pixel every second or third step. */
const OVER = 8;

export function keep(b: Body, world: World, carriers: readonly Carrier[] | undefined, dir: number, stood: boolean) {
  const k = b.kept;
  if (stood) {
    // On his feet: what he stands on, if it goes anywhere of itself. (`ride` has moved him with it already.)
    const c = carriers?.find((q) => Math.abs(b.y + PLAYER.h - q.y) < 0.01 && b.x + PLAYER.w > q.x && b.x < q.x + q.w);
    const same = c && k && k.x === c.x - c.dx && k.y === c.y - c.dy;
    b.kept = c ? { v: same ? k.v + (c.dx - k.v) / OVER : c.dx, x: c.x, y: c.y, w: c.w, at: b.x } : null;
    return;
  }
  if (!k) return;
  // Put somewhere else since (a cannon's barrel, a flag): that was that.
  if (Math.abs(b.x - k.at) > PLAYER.w + 2) return void (b.kept = null);
  // It, among those that move; and where two alike meet in one place, the one that goes on as it went (two chairs of a lift).
  let c: Carrier | undefined;
  for (const q of carriers ?? []) if (q.w === k.w && q.x - q.dx === k.x && q.y - q.dy === k.y && (!c || Math.abs(q.dx - k.v) < Math.abs(c.dx - k.v))) c = q;
  let v = k.v;
  let move = v;
  if (c && b.x + PLAYER.w > k.x && b.x < k.x + c.w) {
    move = c.dx;
    v += (c.dx - v) / OVER;
  } else {
    v *= 1 - FADE;
    if (dir * v < 0) v = Math.sign(v) * Math.max(0, Math.abs(v) - AGAINST);
  }
  const x = b.x + move;
  if (move) moveX(b, move, world, true);
  // Always a new one, never this one changed: a copy of a body (`{ ...b }`) is a body of its own, in the air too. A wall takes it.
  b.kept = Math.abs(b.x - x) > 0.01 ? null : { v, x: c ? c.x : k.x, y: c ? c.y : k.y, w: k.w, at: b.x };
}
