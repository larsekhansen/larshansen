import { TILE } from "@larshansen/pixelkit/config";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { carrier, jump, jumpTo, leap, mid, on, sit, stomp, tile, wait, walk, type Move } from "../../game/bot";
import { untilThrow } from "../../game/enemies";
import type { Play } from "../../game/play";
import { BELLS, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, SWING, SWING_ENDS } from "../radhuset";
import { rides, riding } from "./common";

// Rådhuset's scripted route, played by the tests (and by the page under `?debug&auto`) with the real
// rules and the front page's single jump: the pigeon, up the three low bells onto the terminal's roof
// for the cheese, onto the gull that throws, a sit on the deck's bench, the ferry, the e-scooter, the
// bells over the fountain's pool, the second thrower, the lift up the west tower, through it, the bench
// on the middle roof, the carillon, the swinging bell back across, more bells, the clock's hand up and
// over, the balcony, the parapet, the rune.

/** A bell that is there now and will be for a good while yet: on, not about to warn. */
const steady = (q: Play, i: number) => on(q, i) && timedPhase(q.t + 50, BELLS[i]) === "on";

/** From the bell (or ground) he stands on to bell i, the way `dir` points: wait for it, then a jump steered onto its middle. */
const toBell = (i: number, from: number): Move[] => [
  walk(from),
  wait(`bell ${i}`, (q) => steady(q, i)),
  jumpTo(BELLS[i].x + BELLS[i].w / 2)
];

/** Onto a gull that throws, just after it has thrown, with nothing in the air. */
const stompThrower = (i: number): Move[] => [wait(`gull ${i} has thrown`, (q) => untilThrow(q.enemies[i], q.t) > 120 && q.shots.length === 0), stomp(i)];

/** A tip of the clock's hand at the bottom of its round, about to come up the left side (`ago` steps ago). */
const tipAtBottom = (q: Play, ago = 0) => HANDS.some((d) => carrierAt(d, q.t - ago).y >= CLOCK.cy + CLOCK.r - 1);

export const RADHUSET_ROUTE: Move[] = [
  walk(tile(7)),
  stomp(0),
  walk(mid(16)),
  wait("bell 0", (q) => steady(q, 0)),
  jump(0),
  ...toBell(1, tile(18) - 6),
  ...toBell(2, tile(22) - 6),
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
  walk(tile(75) + 8),
  wait("the ferry at the quay", (q) => carrier(q, FERRY).x <= FERRY_QUAYS.from + 2),
  jump(1, { release: 10 }),
  wait("the ferry across", (q) => carrier(q, FERRY).x >= FERRY_QUAYS.to - 2),
  walk(tile(97)),
  stomp(4),
  walk(tile(107)),
  stomp(5),
  walk(tile(121) - 2),
  wait("pool bell 0", (q) => steady(q, 3)),
  jump(1, { release: 6 }),
  ...toBell(4, tile(123) - 6),
  ...toBell(5, tile(126) - 6),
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
  // Up the first four bells in step with the swinging bell, so it comes back for him as he reaches the fourth.
  // (The swing goes round in the bells' own five seconds, so it is always in step with them.)
  wait("the first bell of the carillon, in step with the swing", (q) => steady(q, 6)),
  jump(0),
  ...toBell(7, tile(184) - 6),
  ...toBell(8, tile(187) - 6),
  // The ninth bell and the swinging bell come together: onto the bell as the swing comes back this way.
  wait("bell 9 there, the swinging bell coming back", (q) => steady(q, 9) && carrierAt(SWING, q.t + 40).x >= SWING_ENDS.right - 1),
  jumpTo(BELLS[9].x + TILE),
  walk(tile(193) - 6),
  wait("the swinging bell at this end", (q) => carrier(q, SWING).x >= SWING_ENDS.right - 1 && carrierAt(SWING, q.t + 20).x >= SWING_ENDS.right - 1),
  jumpTo(SWING_ENDS.right + TILE),
  wait("the swinging bell at the far end, the next bell there", (q) => !riding(q) || (carrier(q, SWING).x <= SWING_ENDS.left + 2 && steady(q, 10))),
  jumpTo(BELLS[10].x + TILE),
  ...toBell(11, tile(178) - 6),
  ...toBell(12, tile(181) - 6),
  ...toBell(13, tile(184) - 6),
  ...toBell(14, tile(187) - 6),
  ...toBell(15, tile(190) - 6),
  walk(tile(195)),
  wait("a tip of the clock's hand at the bottom", (q) => tipAtBottom(q)),
  leap(tile(197) - 1, 1),
  wait("the tip he rides at the top", (q) => !riding(q) || HANDS.some((d) => rides(d, q.t, q.body) && carrierAt(d, q.t).y <= CLOCK.cy - CLOCK.r + 3)),
  jump(0),
  walk(mid(202)),
  jump(0),
  walk(mid(203)),
  jump(0)
];

/** Stands a third of a second on the square before going for its pigeon (the snappy route, order 89). */
const aMoment: Move = { name: "a moment on the square", keys: (_q, s) => (s.i >= 20 ? "done" : { left: false, right: false, jumpHeld: false, jumpPressed: false }) };

/**
 * The route for the snappy body (order 72, ADR 0059): the same, but the leap onto the clock's hand goes half a second after a
 * tip has come to the bottom. His jump is the same arc in four fifths of the time, so leaving as the tip reaches the bottom he
 * came down beside it before it had come round to meet him; leaving 4 to 119 steps later he lands on it (30: well inside).
 * Order 89 (ADR 0071): a third of a second on the square before the stomp on its pigeon (column 140). With the hang at the top of a held
 * jump he came down on the pigeon after the stomp's 30 steps of holding the jump and bounced as from one let go, lower and sooner; then
 * the camera came down to him in a lurch (25.6 CSS px in a frame on the 667 x 375 phone with its notch, where 24 is the most), and the
 * gull at column 146 began its wind-up a step before it came into view on the three upright phones. Standing 20 steps first, neither.
 */
export const RADHUSET_SNAPPY_ROUTE: Move[] = RADHUSET_ROUTE.flatMap((m) =>
  m.name === "a tip of the clock's hand at the bottom"
    ? [wait("a tip of the clock's hand half a second past the bottom", (q) => tipAtBottom(q, 30))]
    : m.name === "stomp enemy 6"
      ? [aMoment, m]
      : [m]
);

/** The trial's route goes from the middle of a bell, not its edge: this far back from where the old one stands to wait. */
const FROM_EDGE = 8;
/** Moves the trial times anew, by the move before them or their own name. */
const ANEW: Record<string, Move[]> = {
  // The ferry stands at the quay: he goes from a step back, not from the water's edge.
  "walk to 1208": [walk(tile(74) + 8)],
  "the ferry at the quay": [wait("the ferry at the quay", (q) => carrier(q, FERRY).x <= FERRY_QUAYS.from + 2), jump(1, { release: 18 })],
  // Aboard he walks to her bow, for there is nothing to wait for behind it.
  "the ferry across": [{ name: "to the ferry's bow", keys: (q) => (q.body.x >= carrier(q, FERRY).x + 42 ? "done" : { left: false, right: true, jumpHeld: false, jumpPressed: false }) }, wait("the ferry across", (q) => carrier(q, FERRY).x >= FERRY_QUAYS.to - 2)],
  // He came past here when it was time; there is no need to stand.
  "a moment on the square": [],
  // The tip of the clock's hand stands and waits.
  "a tip of the clock's hand half a second past the bottom": [wait("a tip of the clock's hand waiting", () => HANDS[0].period === Infinity)]
};
/**
 * The route in the trial (order 144, `radhusetTry.ts`): the same way, every jump and every danger in it, timed anew where the old one stood
 * and waited, as order 72 did for the snappy body. The next bell is there as he lands, so he goes from the middle of the one he is on.
 */
export const RADHUSET_TRY_ROUTE: Move[] = RADHUSET_SNAPPY_ROUTE.flatMap((m, i, all) => {
  if (all[i - 1]?.name === "the ferry at the quay") return [];
  const on = /^walk to (\d+)$/.exec(m.name);
  if (on && /^bell \d+$/.test(all[i + 1]?.name ?? "")) return [walk(Number(on[1]) - FROM_EDGE)];
  return ANEW[m.name] ?? [m];
});
