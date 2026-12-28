import { liftPeriod, pathPeriod, rides, stopAt } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { keep } from "@larshansen/pixelkit/keep";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import { METAL, WHITE } from "@larshansen/pixelkit/palette";
import { feelOf, type Body } from "@larshansen/pixelkit/physics";
import { timedPhase } from "@larshansen/pixelkit/timed";
import type { Play } from "../game/play";
import { BELLS, CARILLON, CLOCK, FERRY, FERRY_QUAYS, HANDS, LIFT, LOW_BELLS, POOL_BELLS, RADHUSET, SWING } from "./radhuset";
import type { Grounds, LevelDef, View } from "./types";

// Rådhuset as a trial (order 144, ADR 0123): `?debug&level=radhuset&try=moving`, for Lars to answer by playing. Nothing here runs without
// the word. Two things, each also alone: `try=jump`, a jump keeps the speed of what it left (the kit's `keep.ts`), and `try=ride`, the
// rides come to him.
//
// How the rides wait. Everything in the level goes by its own clock: the step and its `offset`. A ride that waits is a ride whose clock
// stands still while it stands at its stop, and a bell that comes to him is a bell whose beat begins now. So what is drawn, heard and stood
// on asks what it always asked (`carrierAt`, `timedPhase`), and there is no second set of rules. What decides is only where he is and what he
// last stood on: the same presses give the same run.

/** What he last stood on: a carrier's index, a bell's, or neither. `came`: the stop a ride has brought him to, and stands at till he is off. */
export interface Waits {
  /** Each carrier's clock (its `offset`), each bell's. */
  rides: number[];
  bells: number[];
  /** The clock's hands: how far round the first stands while they wait for him, or null as they go. */
  hand: number | null;
  /** How fast they go, in steps a round. */
  round: number;
  ride: number;
  bell: number;
  came: number;
}

const BASE = { rides: RADHUSET.carriers.map((d) => d.offset ?? 0), bells: BELLS.map((b) => b.offset ?? 0) };
const [FERRY_I, LIFT_I, SWING_I] = [FERRY, LIFT, SWING].map((d) => RADHUSET.carriers.indexOf(d));
const HAND_I = RADHUSET.carriers.indexOf(HANDS[0]);

const mod = (n: number, m: number) => ((n % m) + m) % m;
const mid = (b: Body) => b.x + PLAYER.w / 2;
const feet = (b: Body) => b.y + PLAYER.h;

/** Steps before it sets off that a ride waits at: one more than it says so in (the ding-dong and the stripe that flashes, `leavingSoon` in `render/feel.ts`). */
const HOLD = 41;
/** Steps from his foot aboard to the ride's setting off, all of them said: half a second (ADR 0098's least). */
const CAST_OFF = 31;

/** A ride with two stops: its round, the steps of its round it stands at each, and which of them he is at (null: neither, it goes by itself). */
interface Ferry {
  i: number;
  round: number;
  stops: { from: number; steps: number }[];
  side(b: Body, bell: number): 0 | 1 | null;
  /** Empty and on its way from him it turns where it is (the ferry, the lift). The bell on its rod swings out first. */
  turns: boolean;
}
const lift = { up: Math.ceil((LIFT.bottom - LIFT.top) / LIFT.speed) };
const FERRIES: Ferry[] = [
  {
    i: FERRY_I,
    round: pathPeriod(FERRY),
    stops: [stopAt(FERRY, 0), stopAt(FERRY, 1)],
    side: (b) => (mid(b) < 36 * TILE || mid(b) > 112 * TILE ? null : mid(b) < (FERRY_QUAYS.from + FERRY_QUAYS.to + FERRY.w) / 2 ? 0 : 1),
    turns: true
  },
  {
    i: LIFT_I,
    round: liftPeriod(LIFT),
    stops: [
      { from: 0, steps: LIFT.wait },
      { from: LIFT.wait + lift.up, steps: LIFT.wait }
    ],
    side: (b) => (mid(b) > 118 * TILE && mid(b) < 161 * TILE && feet(b) > LIFT.top + 2 * TILE ? 0 : null),
    turns: true
  },
  {
    i: SWING_I,
    round: pathPeriod(SWING),
    stops: [stopAt(SWING, 0), stopAt(SWING, 1)],
    side: (b, bell) => (mid(b) > 173 * TILE && mid(b) < 197 * TILE && feet(b) > 21 * TILE && feet(b) <= 32 * TILE && bell < ROWS[3].bells[0] ? 0 : null),
    turns: false
  }
];

/** The rows of bells: where on the ground he is on his way to the first of each. */
const ROWS: { bells: number[]; near(b: Body): boolean }[] = [
  { bells: LOW_BELLS.map((b) => BELLS.indexOf(b)), near: (b) => mid(b) > 9 * TILE && mid(b) < 28 * TILE && feet(b) > 44 * TILE },
  { bells: POOL_BELLS.map((b) => BELLS.indexOf(b)), near: (b) => mid(b) > 114 * TILE && mid(b) < 130 * TILE },
  { bells: CARILLON.slice(0, 4).map((b) => BELLS.indexOf(b)), near: (b) => mid(b) > 173 * TILE && mid(b) < 197 * TILE && Math.abs(feet(b) - 32 * TILE) < 1 },
  // Up from the swinging bell: the first is there as it brings him.
  { bells: CARILLON.slice(4).map((b) => BELLS.indexOf(b)), near: () => false }
];
/** How far past the bottom of its round (of 480 steps) a tip of the clock's hand waits for him: a hop over the ledge he comes from. */
const BOARD = 90;
/** The bell from which the clock begins to wait for him. */
const HAND_FROM = ROWS[3].bells[2];

/** Which rides stand and wait, after the last step: for the drawing alone. */
const waiting = new Set<number>();

/** Every ride and bell in the level at the place this run has them. */
export function put(s: Waits) {
  RADHUSET.carriers.forEach((d, i) => (d.offset = s.rides[i]));
  BELLS.forEach((b, i) => (b.offset = s.bells[i]));
  HANDS.forEach((d, i) => ((d.period = s.hand === null ? s.round : Infinity), (d.turn = i / 2 + (s.hand ?? 0))));
}

const fresh = (): Waits => ({ rides: [...BASE.rides], bells: [...BASE.bells], hand: null, round: CLOCK.period, ride: -1, bell: -1, came: -1 });
/** All as the level has it without the word (the tests put it back so when they are done). */
export const rest = () => (waiting.clear(), put(fresh()));

/** After his step `t`: what each ride and bell does in the next. */
function after(s: Waits, t: number, b: Body) {
  const next = t + 1;
  waiting.clear();
  // What he stands on now. In the air he belongs to what he left.
  if (b.onGround) {
    const ride = RADHUSET.carriers.findIndex((d) => rides(d, t, b));
    const bell = ride < 0 ? BELLS.findIndex((l) => Math.abs(l.y - feet(b)) < 0.01 && b.x + PLAYER.w > l.x && b.x < l.x + l.w && timedPhase(t, l) !== "off") : -1;
    if (ride !== s.ride) s.came = -1;
    // A bell's beat begins as he lands on it: its two seconds, its warning, and it is gone.
    if (bell >= 0 && bell !== s.bell) s.bells[bell] = 1 - next;
    s.ride = ride;
    s.bell = bell;
  }
  for (const f of FERRIES) {
    const clock = () => mod(next + s.rides[f.i], f.round);
    const to = (k: number) => (s.rides[f.i] = k - next);
    const wait = (k: number) => (to(k), waiting.add(f.i));
    const k = clock();
    const at = f.stops.findIndex((q) => k >= q.from && k < q.from + q.steps);
    const holds = at < 0 ? 0 : f.stops[at].from + f.stops[at].steps - HOLD;
    if (s.ride === f.i) {
      // Aboard: off as soon as it has said so; and where it has brought him it stands till he has stepped off.
      if (at < 0) s.came = 1;
      else if (s.came < 0) k < holds + HOLD - CAST_OFF && to(holds + HOLD - CAST_OFF);
      else if (k > holds) wait(holds);
      continue;
    }
    const side = f.side(b, s.bell);
    if (side === null) continue;
    if (at === side) k > holds && wait(holds);
    else if (at >= 0) k < holds && to(holds);
    else if (f.turns && b.onGround) {
      // Empty, half way and going from him: it turns.
      const out = k > f.stops[0].from && k < f.stops[1].from + f.stops[1].steps ? 1 : 0;
      if (out !== side) to(mod(2 * f.stops[1].from + f.stops[1].steps - k, f.round));
    }
  }
  // The next bell of the row he is on, or the first of the one he is on his way to, is there, and waits for his foot.
  for (const r of ROWS) {
    const i = r.bells.indexOf(s.bell);
    const want = i >= 0 ? r.bells[i + 1] : s.bell < 0 && s.ride < 0 && r.near(b) ? r.bells[0] : r === ROWS[3] && s.ride === SWING_I ? r.bells[0] : undefined;
    if (want !== undefined) s.bells[want] = 1 - next;
  }
  hands(s, next, b);
  put(s);
}

/** The clock at the top: while he comes a tip goes on to where he can step on it, and stands there till he has. */
function hands(s: Waits, next: number, b: Body) {
  const coming = s.bell >= HAND_FROM || (s.ride < 0 && s.bell < 0 && mid(b) > 193 * TILE && feet(b) <= 16 * TILE && feet(b) > CLOCK.cy);
  const wants = coming && s.ride < HAND_I;
  const past = 0.5 + BOARD / CLOCK.period;
  /** How far round the first tip is, in halves of a round (two tips). */
  const now = () => mod((next + s.rides[HAND_I]) / s.round, 0.5);
  const run = (round: number, from: number) => {
    s.round = round;
    s.hand = null;
    s.rides[HAND_I] = s.rides[HAND_I + 1] = from * round - next;
  };
  if (!wants) {
    if (s.hand !== null) run(CLOCK.period, s.hand);
    else if (s.round !== CLOCK.period) run(CLOCK.period, (next - 1 + s.rides[HAND_I]) / s.round);
    return;
  }
  if (s.hand !== null) return void waiting.add(HAND_I);
  if (s.round === CLOCK.period) run(CLOCK.period / 2, (next - 1 + s.rides[HAND_I]) / s.round);
  if (Math.abs(now() - mod(past, 0.5)) < 0.6 / s.round) s.hand = (next + s.rides[HAND_I]) / s.round;
}

/** Iron rings in the quays and the tower's wall, and a rope from one to a ride that waits: let go as he steps aboard. */
function rope(x0: number, y0: number, x1: number, y1: number) {
  const n = Math.abs(x1 - x0);
  for (let i = 0; i <= n; i++) {
    const u = i / n;
    R(Math.min(x0, x1) + i, Math.round((x0 < x1 ? y0 + (y1 - y0) * u : y1 + (y0 - y1) * u) + 2.4 * Math.sin(Math.PI * u)), 1, 1, i % 3 ? METAL.pipe : METAL.chain);
  }
}
function bollard(x: number, foot: number) {
  R(x, foot - 5, 4, 5, METAL.chain);
  R(x - 1, foot - 6, 6, 2, METAL.pipe);
}

/** The level's own drawing, taken before the trial's stands in its place. */
const draw = RADHUSET.art.carrier!;

/**
 * The rides, drawn as the level draws them, and what says that one waits and is no broken machine: the ferry is made fast to the quay
 * and her funnel smokes a little, the bell on its rod is held by a rope to the tower, and the clock's hand ticks where it stands.
 */
function carrier(i: number, at: { x: number; y: number }, v: View) {
  const still = waiting.has(i);
  if (i === FERRY_I) {
    const quay = [FERRY_QUAYS.from - 34, FERRY_QUAYS.to + FERRY.w + 36] as const;
    for (const x of quay) bollard(x, FERRY.points[0].y + 28);
    draw(i, at, v);
    if (!still) return;
    if (at.x < (quay[0] + quay[1]) / 2) rope(quay[0] + 2, at.y + 23, at.x - 15, at.y + 17);
    else rope(quay[1] + 2, at.y + 23, at.x + 80, at.y + 16);
    for (let k = 0; k < 3; k++) {
      const age = view.reduced ? 12 + 14 * k : (v.t + 32 * k) % 96;
      if (age < 64) R(Math.round(at.x) + 54 - (age >> 4), Math.round(at.y) - 14 - (age >> 2), age < 40 ? 3 : 2, age < 40 ? 3 : 2, mix(WHITE, METAL.pipe, age < 24 ? 0.15 : 0.35));
    }
  } else if (i === SWING_I) {
    if (still && at.x > SWING.points[0].x - 4) rope(197 * TILE, at.y + 3, at.x + SWING.w, at.y + 3);
    draw(i, at, v);
  } else draw(i, still && !view.reduced && v.t % 60 < 4 ? { x: at.x, y: at.y - 1 } : at, v);
}

/** The level as the trial plays it, with the words asked for: `jump`, `ride`, or both (`moving`). */
export function tried(word: string): LevelDef {
  const jump = word !== "ride";
  const ride = word !== "jump";
  rest();
  const grounds: Grounds<Waits> = { create: () => (put(fresh()), fresh()), carriers: () => [], after, everywhere: () => [] };
  return {
    ...RADHUSET,
    ...(ride && { grounds, art: { ...RADHUSET.art, carrier } }),
    rules: {
      intent(p: Play, intent) {
        const b = p.body;
        if (jump && !feelOf(b).keep) b.feel = { ...feelOf(b), keep };
        if (p.grounds) put(p.grounds.state as Waits);
        return intent;
      }
    }
  };
}
