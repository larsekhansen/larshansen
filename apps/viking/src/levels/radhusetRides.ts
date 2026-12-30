import type { CarrierDef, Orbit, Path } from "@larshansen/pixelkit/carrier";
import { TILE } from "@larshansen/pixelkit/config";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import { METAL, WHITE } from "@larshansen/pixelkit/palette";
import type { Body } from "@larshansen/pixelkit/physics";
import type { BellLedge, View } from "./types";
import { feet, middle, stopsOf, waits, type Waits } from "./waits";

// What moves in Rådhuset, and how it waits for him (order 148, ADR 0130; `waits.ts` has the rule all such levels share). The ferry, the
// lift and the bell on its rod stand where he comes to them; the next bell is there while he is on the one before; and the clock's hand,
// which goes round and has no stop, comes to where he can step on it and stands there.

/** The water and the square, and the middle building's roof (`radhuset.ts`: its rows 48 and 32). */
const G = 48;
const ROOF_ROW = 32;
const WATER = G * TILE;

/** The island ferry: its roof is the way over; it crosses and comes back, standing a second at each quay. */
export const FERRY_QUAYS = { from: 76 * TILE, to: 92 * TILE };
export const FERRY: Path = {
  kind: "path",
  points: [
    { x: FERRY_QUAYS.from, y: WATER - 28 },
    { x: FERRY_QUAYS.to, y: WATER - 28 },
    { x: FERRY_QUAYS.from, y: WATER - 28 }
  ],
  w: 4 * TILE,
  speed: 2,
  wait: 0,
  offset: 200,
  stops: [
    { at: 0, steps: 60 },
    { at: 1, steps: 60 }
  ]
};
/** The window-cleaner's lift up the west tower's face, from the square to the passage through the tower. */
export const LIFT = { kind: "lift" as const, x: 158 * TILE, top: ROOF_ROW * TILE, bottom: WATER, w: 3 * TILE, speed: 2, wait: 45, offset: 0 };
/** The bell that swings back across between the towers on its long rod: from the right, over the bells, to the left. */
export const SWING_ENDS = { right: 194 * TILE, left: 179 * TILE };
/**
 * It goes round in the bells' own five seconds, standing a second at each end: at the right
 * end while the fourth bell is there, at the left while the bell after the swing is. So a missed
 * swing comes again in a few seconds, not ten.
 */
export const SWING: Path = {
  kind: "path",
  points: [
    { x: SWING_ENDS.right, y: 24 * TILE },
    { x: SWING_ENDS.left, y: 24 * TILE },
    { x: SWING_ENDS.right, y: 24 * TILE }
  ],
  w: 2 * TILE,
  speed: 3,
  wait: 0,
  offset: -20,
  stops: [
    { at: 0, steps: 70 },
    { at: 1, steps: 70 }
  ]
};
/** The clock's gilded hand, two tips going round fast: ridden up its left side and over the top. */
export const CLOCK = { cx: 202 * TILE + 8, cy: 12 * TILE + 8, r: 46, period: 480 };
export const HANDS: Orbit[] = [0, 0.5].map((turn) => ({ kind: "orbit", cx: CLOCK.cx, cy: CLOCK.cy, r: CLOCK.r, w: 2 * TILE, period: CLOCK.period, offset: 0, turn }));
export const CARRIERS: CarrierDef[] = [FERRY, LIFT, SWING, ...HANDS];
/** Which of them is which. */
export const RIDE = { ferry: 0, lift: 1, swing: 2, hand: 3 };

/** A bell's beat: on for two seconds, a second's warning, gone for two; `k` steps it after the one before (and a row may be `shift`ed as a whole). */
const bellAt = (c: number, row: number, k: number, note: number, shift = 0): BellLedge => ({ x: c * TILE, y: Math.round(row * TILE), w: 2 * TILE, on: 120, warn: 60, off: 120, offset: -100 * k + shift, note: note % 5 });
/** Three low bells over the promenade, up to the terminal's roof: nothing lost by a fall. */
export const LOW_BELLS = [bellAt(16, G - 2, 0, 0), bellAt(20, G - 3.5, 1, 1), bellAt(24, G - 5, 2, 2)];
/** Three over the fountain's pool, the first over its near edge and the last over its far edge. */
export const POOL_BELLS = [bellAt(121, G - 2, 0, 1), bellAt(124, G - 2.5, 1, 2), bellAt(127, G - 2, 2, 3)];
/** The carillon between the towers: four up from the middle roof, the swinging bell, five more up to the clock tower. */
export const CARILLON = [
  bellAt(182, ROOF_ROW - 2, 0, 0),
  bellAt(185, ROOF_ROW - 3.5, 1, 1),
  bellAt(188, ROOF_ROW - 5, 2, 2),
  bellAt(191, ROOF_ROW - 6.5, 3, 3),
  // The five after the swing, two and a half seconds behind the first four: there when the swing has crossed.
  bellAt(176, 22.5, 0, 4, -150),
  bellAt(179, 21, 1, 0, -150),
  bellAt(182, 19.5, 2, 1, -150),
  bellAt(185, 18, 3, 2, -150),
  bellAt(188, 16.5, 4, 3, -150),
  bellAt(191, 15, 5, 4, -150)
];
export const BELLS: BellLedge[] = [...LOW_BELLS, ...POOL_BELLS, ...CARILLON];

// --- How they wait --------------------------------------------------------------------------------------

/** The rows of bells by their places in `BELLS`: the promenade's, the pool's, the carillon up to the bell on its rod, and on from it. */
const [LOW, POOL, UP, ON] = [LOW_BELLS, POOL_BELLS, CARILLON.slice(0, 4), CARILLON.slice(4)].map((row) => row.map((l) => BELLS.indexOf(l)));
const between = (b: Body, c0: number, c1: number) => middle(b) > c0 * TILE && middle(b) < c1 * TILE;
/** On the middle roof, or on one of the first four bells over it. */
const underTheSwing = (b: Body) => between(b, 173, 197) && feet(b) > 21 * TILE && feet(b) <= ROOF_ROW * TILE;

/** The clock's hands: how far round the first of them stands while they wait for him (null: they go), and in how many steps they go round. */
interface Hands {
  hand: number | null;
  round: number;
}
/** How far past the bottom of its round (of 480 steps) a tip waits for him: a hop over the ledge he comes from. */
const BOARD = 90;
/** The bell from which on the clock begins to come to him: the third from the top. */
const HANDS_FROM = ON[2];

const mod = (n: number, m: number) => ((n % m) + m) % m;

/** While he comes, the hands go at double pace until a tip is where he can step on it; there it stands until he has. */
function hands(s: Hands & Waits, next: number, b: Body) {
  const coming = s.bell >= HANDS_FROM || (s.ride < 0 && s.bell < 0 && middle(b) > 193 * TILE && feet(b) <= 16 * TILE && feet(b) > CLOCK.cy);
  const [first, second] = [RIDE.hand, RIDE.hand + 1];
  /** On at `round` steps a round, from so far round. */
  const go = (round: number, from: number) => {
    s.round = round;
    s.hand = null;
    s.rides[first] = s.rides[second] = from * round - next;
  };
  const at = (step: number) => (step + s.rides[first]) / s.round;
  const stood = s.held[first];
  s.held[first] = s.held[second] = 0;
  if (!coming || s.ride >= first) {
    if (s.hand !== null) go(CLOCK.period, s.hand);
    else if (s.round !== CLOCK.period) go(CLOCK.period, at(next - 1));
    return;
  }
  if (s.hand !== null) return void (s.held[first] = s.held[second] = stood + 1);
  if (s.round === CLOCK.period) go(CLOCK.period / 2, at(next - 1));
  // (Two tips: half a round is as good as a whole one.)
  if (Math.abs(mod(at(next), 0.5) - mod(BOARD / CLOCK.period, 0.5)) < 0.6 / s.round) s.hand = at(next);
}

/** What the level gives as its ground: everything above, waiting for him. */
export const RIDES = waits<Hands>({
  carriers: CARRIERS,
  timed: BELLS,
  rides: [
    // At the quay he stands on, all the way from the terminal's roof on the one side and to the fountain on the other.
    { i: RIDE.ferry, ...stopsOf(FERRY), at: (b) => (!between(b, 36, 112) ? null : middle(b) < (FERRY_QUAYS.from + FERRY_QUAYS.to + FERRY.w) / 2 ? 0 : 1), turns: true },
    // Down on the square for him who is on it; nobody needs it from above.
    { i: RIDE.lift, ...stopsOf(LIFT), at: (b) => (between(b, 118, 161) && feet(b) > LIFT.top + 2 * TILE ? 0 : null), turns: true },
    // At the tower while he is under it, or on the bells up to it. It is a bell on a rod: it swings out before it comes back.
    { i: RIDE.swing, ...stopsOf(SWING), at: (b, bell) => (underTheSwing(b) && bell < ON[0] ? 0 : null) }
  ],
  rows: [
    { bells: LOW, near: (b) => between(b, 9, 28) && feet(b) > (G - 4) * TILE },
    { bells: POOL, near: (b) => between(b, 114, 130) },
    { bells: UP, near: (b) => between(b, 173, 197) && Math.abs(feet(b) - ROOF_ROW * TILE) < 1 },
    { bells: ON, by: RIDE.swing }
  ],
  own: {
    create: () => ({ hand: null, round: CLOCK.period }),
    put: (s) => HANDS.forEach((d, i) => ((d.period = s.hand === null ? s.round : Infinity), (d.turn = i / 2 + (s.hand ?? 0)))),
    after: hands
  }
});

// --- What says that one waits, and is no machine that has stopped ---------------------------------------

/** Steps this ride has stood and waited, as the level draws it: 0, it does not wait. */
export const waiting = (v: View, i: number) => (v.grounds as Waits | null)?.held[i] ?? 0;

/** A rope from one place to another, hanging a little. */
function rope(x0: number, y0: number, x1: number, y1: number) {
  const [a, b, ya, yb] = x0 < x1 ? [x0, x1, y0, y1] : [x1, x0, y1, y0];
  for (let i = 0, n = b - a; i <= n; i++) R(a + i, Math.round(ya + ((yb - ya) * i) / n + 2.4 * Math.sin((Math.PI * i) / n)), 1, 1, i % 3 ? METAL.pipe : METAL.chain);
}

/** An iron bollard on each quay for the ferry's rope. */
const BOLLARDS = [FERRY_QUAYS.from - 34, FERRY_QUAYS.to + FERRY.w + 36] as const;
export function bollards() {
  for (const x of BOLLARDS) {
    R(x, WATER - 5, 4, 5, METAL.chain);
    R(x - 1, WATER - 6, 6, 2, METAL.pipe);
  }
}
/** The ferry made fast to the quay's bollard, and her funnel smoking a little: let go in the step he comes aboard. */
export function moored(at: { x: number; y: number }, v: View) {
  if (!waiting(v, RIDE.ferry)) return;
  if (at.x < (BOLLARDS[0] + BOLLARDS[1]) / 2) rope(BOLLARDS[0] + 2, at.y + 23, at.x - 15, at.y + 17);
  else rope(BOLLARDS[1] + 2, at.y + 23, at.x + 80, at.y + 16);
  for (let k = 0; k < 3; k++) {
    const age = view.reduced ? 12 + 14 * k : (v.t + 32 * k) % 96;
    if (age < 64) R(Math.round(at.x) + 54 - (age >> 4), Math.round(at.y) - 14 - (age >> 2), age < 40 ? 3 : 2, age < 40 ? 3 : 2, mix(WHITE, METAL.pipe, age < 24 ? 0.15 : 0.35));
  }
}
/** The bell on its rod held by a rope to the tower. */
export function tied(at: { x: number; y: number }, v: View) {
  if (waiting(v, RIDE.swing) && at.x > SWING_ENDS.right - 4) rope(197 * TILE, at.y + 3, at.x + SWING.w, at.y + 3);
}
/** The clock's hand ticks where it stands: a pixel, once a second. */
export const ticking = (at: { x: number; y: number }, v: View) => (waiting(v, RIDE.hand) && !view.reduced && v.t % 60 < 4 ? { x: at.x, y: at.y - 1 } : at);
