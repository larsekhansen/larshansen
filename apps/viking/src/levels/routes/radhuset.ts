import { TILE } from "@larshansen/pixelkit/config";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { carrier, jump, jumpTo, leap, mid, on, sit, stomp, tile, wait, walk, type Move } from "../../game/bot";
import { untilThrow } from "../../game/enemies";
import type { Play } from "../../game/play";
import { BELLS, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, SWING, SWING_ENDS } from "../radhuset";
import { RIDE } from "../radhusetRides";
import type { Waits } from "../waits";
import { rides, riding } from "./common";

// Rådhuset's scripted route, played by the tests (and by the page under `?debug&auto`) with the real
// rules and the front page's single jump: the pigeon, up the three low bells onto the terminal's roof
// for the cheese, onto the gull that throws, a sit on the deck's bench, the ferry, the e-scooter, the
// bells over the fountain's pool, the second thrower, the lift up the west tower, through it, the bench
// on the middle roof, the carillon, the swinging bell back across, more bells, the clock's hand up and
// over, the balcony, the parapet, the rune. Both bodies play it (order 148: with rides that wait there is no
// hour to be in step with, which was why the snappy body had one of its own).

/** A bell that is there now and will be for a good while yet: on, not about to warn. */
const steady = (q: Play, i: number) => on(q, i) && timedPhase(q.t + 50, BELLS[i]) === "on";

/** From the bell he stands on to the next of its row: from its middle, a jump steered onto the next one's, which is there (order 148: it waits for him). */
const toBell = (i: number): Move[] => [
  walk(BELLS[i - 1].x + TILE + 2),
  wait(`bell ${i}`, (q) => steady(q, i)),
  jumpTo(BELLS[i].x + TILE)
];

/** Onto a gull that throws, just after it has thrown, with nothing in the air. */
const stompThrower = (i: number): Move[] => [wait(`gull ${i} has thrown`, (q) => untilThrow(q.enemies[i], q.t) > 120 && q.shots.length === 0), stomp(i)];

export const RADHUSET_ROUTE: Move[] = [
  walk(tile(7)),
  stomp(0),
  walk(mid(16)),
  wait("bell 0", (q) => steady(q, 0)),
  jump(0),
  ...toBell(1),
  ...toBell(2),
  walk(tile(26) - 6),
  jumpTo(mid(29)),
  walk(tile(34) + 10),
  ...stompThrower(1),
  walk(tile(48)),
  stomp(2),
  walk(tile(58) + 4),
  jump(1, { release: 12 }),
  walk(mid(60)),
  sit(),
  // The ferry lies at the quay: aboard from a step back from the water's edge, and forward to her bow while she goes.
  walk(tile(74) + 8),
  wait("the ferry at the quay", (q) => carrier(q, FERRY).x <= FERRY_QUAYS.from + 2),
  jump(1, { release: 18 }),
  { name: "to the ferry's bow", keys: (q) => (q.body.x >= carrier(q, FERRY).x + 42 ? "done" : { left: false, right: true, jumpHeld: false, jumpPressed: false }) },
  wait("the ferry across", (q) => carrier(q, FERRY).x >= FERRY_QUAYS.to - 2),
  walk(tile(97)),
  stomp(4),
  walk(tile(107)),
  stomp(5),
  walk(tile(121) - 2),
  wait("pool bell 0", (q) => steady(q, 3)),
  jump(1, { release: 6 }),
  ...toBell(4),
  ...toBell(5),
  // Off the last bell onto the square: the pool ends under it.
  walk(tile(133)),
  stomp(6),
  // Out of the second gull's reach while it throws, then onto it.
  walk(tile(138)),
  ...stompThrower(7),
  walk(LIFT.x - 10),
  wait("the lift at the bottom", (q) => carrier(q, LIFT).y >= LIFT.bottom),
  walk(LIFT.x + 24),
  wait("the lift at the top", (q) => carrier(q, LIFT).y <= LIFT.top),
  walk(mid(180)),
  sit(),
  walk(mid(182)),
  wait("the first bell of the carillon", (q) => steady(q, 6)),
  jump(0),
  ...toBell(7),
  ...toBell(8),
  ...toBell(9),
  walk(tile(193) - 6),
  wait("the swinging bell at this end", (q) => carrier(q, SWING).x >= SWING_ENDS.right - 1 && carrierAt(SWING, q.t + 20).x >= SWING_ENDS.right - 1),
  jumpTo(SWING_ENDS.right + TILE),
  wait("the swinging bell at the far end, the next bell there", (q) => !riding(q) || (carrier(q, SWING).x <= SWING_ENDS.left + 2 && steady(q, 10))),
  jumpTo(BELLS[10].x + TILE),
  ...toBell(11),
  ...toBell(12),
  ...toBell(13),
  ...toBell(14),
  ...toBell(15),
  walk(tile(195)),
  wait("a tip of the clock's hand waiting", (q) => (q.grounds!.state as Waits).held[RIDE.hand] > 0),
  leap(tile(197) - 1, 1),
  wait("the tip he rides at the top", (q) => !riding(q) || HANDS.some((d) => rides(d, q.t, q.body) && carrierAt(d, q.t).y <= CLOCK.cy - CLOCK.r + 3)),
  jump(0),
  walk(mid(202)),
  jump(0),
  // Up between the gold, on the lantern to his right, and the rune, to his left.
  walk(mid(200)),
  jump(0)
];
