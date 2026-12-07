import { carrierAt } from "@larshansen/pixelkit/carrier";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { cannonRide, carrier, cx, jump, jumpTo, leap, mid, tile, wait, walk, type Move } from "../../game/bot";
import { CHAIRS, KIDS_LIP, LIFT, LIP, SLABS } from "../holmenkollen";
import { rides } from "./common";

// Holmenkollen's scripted route: along the icy path, down the icy steps, the snow cannon, the
// chairlift, the slabs, the kids' jump, the tower's lift, the inrun and the jump at the lip.

/** Which enemy of Holmenkollen starts in column c. */

/** Onto an inrun (walking until `onto`), and the jump four steps before its lip. Done when he lands. */
function lipJump(lip: number, onto: number): Move["keys"] {
  return (q, s) => {
    if (s.air && q.body.onGround && s.pressed !== undefined) return "done";
    if (!q.body.onGround) s.air = true;
    const press = cx(q) >= lip - 16 && s.pressed === undefined;
    if (press) s.pressed = q.t;
    const held = s.pressed !== undefined && q.t - (s.pressed as number) < 40;
    return { left: false, right: cx(q) < onto, jumpHeld: held || press, jumpPressed: press };
  };
}


export const HOLMENKOLLEN_ROUTE: Move[] = [
  walk(tile(30) + 2),
  leap(tile(31), 1),
  walk(tile(95) + 8),
  walk(tile(98) + 8),
  leap(tile(100), 1),
  walk(tile(115)),
  cannonRide(1),
  walk(tile(137) + 6),
  wait("a chair at this end", (q) => CHAIRS.some((d) => carrierAt(d, q.t).x <= d.from.x + 1)),
  jump(1, { release: 30 }),
  wait("across on the chair", (q) => CHAIRS.some((d) => carrierAt(d, q.t).x >= d.to.x - 1 && rides(d, q.t, q.body))),
  walk(tile(157) + 4),
  // The slabs come up one after another: once the first is steady and the others will be there in
  // time, run across, jumping each tile of water at a slab's end, and on to the far side.
  wait("the slabs, steady in turn", (q) => SLABS.every((_, k) => timedPhase(q.t + 40 * k, SLABS[k]) === "on" && timedPhase(q.t + 40 * k + 70, SLABS[k]) === "on")),
  ...SLABS.map((l) => leap(l.x + l.w - 1, 1, { release: 26 })),
  walk(tile(175)),
  { name: "down the kids' jump, and a jump at its lip", keys: lipJump(KIDS_LIP.x, tile(177)) },
  walk(tile(204) + 4),
  // (It stands a second and a half: on in time to be on it when it goes.)
  wait("the lift at the bottom", (q) => carrier(q, LIFT).y >= LIFT.bottom && carrierAt(LIFT, q.t + 45).y >= LIFT.bottom),
  walk(tile(206)),
  wait("the lift at the top", (q) => carrier(q, LIFT).y <= LIFT.top),
  walk(tile(212)),
  { name: "down the inrun, and the jump at the lip", keys: lipJump(LIP.x, tile(214)) }
];

/**
 * The route for the snappy body (order 72, ADR 0059): the same, but over the snow block before the snow cannon by a jump aimed at the
 * flag behind it, and onto the inrun by walking on past the hut's deck before letting go. The classic route walks into the block and hops
 * it, and the hop comes down through the third flag's pole; the snappy body, which steers four times as hard in the air, carried that hop
 * over the pole, 40 px up, and the flag was not raised. At the top of the inrun the classic route lets go of the keys at the deck's end,
 * and the classic body slides on off it onto the inrun, which draws him down; the snappy body, which stops at once, stood on the deck's
 * last two pixels, where the inrun does not reach, and the sloppy player, letting go a step or two early, stood there until its time ran
 * out (25 of its 120 runs; the classic body on its own route, 4).
 */
export const HOLMENKOLLEN_SNAPPY_ROUTE: Move[] = HOLMENKOLLEN_ROUTE.flatMap((m) =>
  m.name === `walk to ${tile(115)}`
    ? [walk(tile(111) - 6), jumpTo(mid(112)), m]
    : m.name === "down the inrun, and the jump at the lip"
      ? [{ name: m.name, keys: lipJump(LIP.x, tile(214) + 8) }]
      : [m]
);
