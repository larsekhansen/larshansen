import { liftPeriod, pathPeriod, rides, stopAt, type CarrierDef, type Lift, type Path } from "@larshansen/pixelkit/carrier";
import { PLAYER } from "@larshansen/pixelkit/config";
import type { Body, Carrier } from "@larshansen/pixelkit/physics";
import { timedPhase } from "@larshansen/pixelkit/timed";
import type { BellLedge, Grounds } from "./types";

// Rides that wait for him (order 148, ADR 0130). Everything that moves in a level goes by its own clock: the step and its `offset`. A ride
// whose clock stands still waits for him, and a ledge on a beat whose beat begins now comes to him. So what is drawn, heard, warned of and
// stood on asks what it always asked (`carrierAt`, `timedPhase`), and there is no second set of rules.
//
// What decides is only where he is and what he last stood on, never the hour: the same presses give the same run. It lies in the play's
// state (`Waits`), and the level's own rides are put where that state has them as each step begins (`Grounds.put`), so that a play can be
// copied, begun again and played beside another.
//
// A level that wants it says what waits and where (`radhusetRides.ts` does), and gives `waits(...)` as its `grounds`.

/** What the level keeps of it, a run's own: plain data. */
export interface Waits {
  /** Each carrier's clock and each ledge's (their `offset`). */
  rides: number[];
  bells: number[];
  /** Steps each carrier has stood and waited for him by now: 0, it goes by its clock. */
  held: number[];
  /** What he last stood on: a carrier's index, a ledge's, or neither (-1). */
  ride: number;
  bell: number;
  /** The ride has taken him somewhere since he stepped aboard: where it stops now it stands until he is off. */
  taken: boolean;
}

/** A ride that waits for him where it stops. */
export interface Waiting {
  /** Its index in the level's carriers, the steps in its round, and the steps of the round it stands at each stop. */
  i: number;
  round: number;
  stops: readonly { from: number; steps: number }[];
  /** The stop he is at, or null: he is at neither, and it goes by itself. `bell`: the ledge he last stood on. */
  at(b: Body, bell: number): number | null;
  /** Empty and half way, going from him, it turns where it is (the same way back at the same speed). */
  turns?: boolean;
}

/** Ledges on a beat in a row: while he is on one the next is there, and begins its beat as he lands on it. */
export interface Row {
  bells: readonly number[];
  /** He is on his way to the first of them, on the ground. */
  near?(b: Body): boolean;
  /** Or a ride brings him to it: its index in the carriers. */
  by?: number;
}

/** Steps before it sets off that a ride waits at: one more than it says so in (the ding-dong and the stripe that flashes, `leavingSoon` in `render/feel.ts`). */
const HOLD = 41;
/** Steps from his foot aboard to its setting off, all of them said: half a second (ADR 0098's least). */
const CAST_OFF = 31;

const mod = (n: number, m: number) => ((n % m) + m) % m;
export const middle = (b: Body) => b.x + PLAYER.w / 2;
export const feet = (b: Body) => b.y + PLAYER.h;

/** A ride's round and its stops, from its line. */
export const stopsOf = (d: Path | Lift): Pick<Waiting, "round" | "stops"> =>
  d.kind === "lift"
    ? { round: liftPeriod(d), stops: [0, liftPeriod(d) / 2].map((from) => ({ from, steps: d.wait })) }
    : { round: pathPeriod(d), stops: (d.stops ?? []).map((_, i) => stopAt(d, i)) };

/** Where a ride was at step `then`, seen from step `t`: its clock has stood still the last `held` steps. */
export const stepThen = (then: number, t: number, held: number) => Math.min(t, then + held);

/** What a level that has more to it than rides and rows adds: its own part of the state, put in its place, and its step. */
export interface Own<S> {
  create(): S;
  put(s: S): void;
  /** After his step: what it does in the next, with the clocks and `held` already set for the rest. */
  after(s: S & Waits, next: number, b: Body): void;
}

const NOTHING: Carrier[] = [];

/** The level's rides and ledges, waiting for him: what it gives as its `grounds`. */
export function waits<S extends object = object>(level: { carriers: readonly CarrierDef[]; timed: readonly BellLedge[]; rides: readonly Waiting[]; rows: readonly Row[]; own?: Own<S> }): Grounds<Waits & S> {
  const { carriers, timed, own } = level;
  // As the level's file has them, before any run.
  const first = { rides: carriers.map((d) => d.offset ?? 0), bells: timed.map((l) => l.offset ?? 0) };
  const put = (s: Waits & S) => {
    for (let i = 0; i < carriers.length; i++) carriers[i].offset = s.rides[i];
    for (let i = 0; i < timed.length; i++) timed[i].offset = s.bells[i];
    own?.put(s);
  };
  return {
    create() {
      const s = { rides: [...first.rides], bells: [...first.bells], held: carriers.map(() => 0), ride: -1, bell: -1, taken: false, ...own?.create() } as Waits & S;
      put(s);
      return s;
    },
    put,
    carriers: () => NOTHING,
    everywhere: () => NOTHING,
    after(s, t, b) {
      const next = t + 1;
      // What he stands on now. In the air he belongs to what he left.
      if (b.onGround) {
        const ride = carriers.findIndex((d) => rides(d, t, b));
        const bell = ride < 0 ? timed.findIndex((l) => Math.abs(l.y - feet(b)) < 0.01 && b.x + PLAYER.w > l.x && b.x < l.x + l.w && timedPhase(t, l) !== "off") : -1;
        if (ride !== s.ride) s.taken = false;
        // A ledge's beat begins as he lands on it: its time, its warning, and it is gone.
        if (bell >= 0 && bell !== s.bell) s.bells[bell] = 1 - next;
        s.ride = ride;
        s.bell = bell;
      }
      for (const f of level.rides) {
        const stood = s.held[f.i];
        s.held[f.i] = 0;
        const k = mod(next + s.rides[f.i], f.round);
        const to = (k: number) => void (s.rides[f.i] = k - next);
        const wait = (k: number) => (to(k), void (s.held[f.i] = stood + 1));
        const here = f.stops.findIndex((q) => k >= q.from && k < q.from + q.steps);
        /** The step of the round it waits at, and the one it is at with half a second to go. */
        const holds = here < 0 ? 0 : f.stops[here].from + f.stops[here].steps - HOLD;
        const casts = holds + HOLD - CAST_OFF;
        if (s.ride === f.i) {
          // Aboard: off as soon as it has said so; and where it has brought him it stands till he has stepped off.
          if (here < 0) s.taken = true;
          else if (!s.taken) k < casts && to(casts);
          else if (k > holds) wait(holds);
          continue;
        }
        const his = f.at(b, s.bell);
        if (his === null) continue;
        if (here === his) k > holds && wait(holds);
        else if (here >= 0) k < holds && to(holds);
        else if (f.turns && b.onGround) {
          const out = k > f.stops[0].from && k < f.stops[1].from + f.stops[1].steps ? 1 : 0;
          if (out !== his) to(mod(2 * f.stops[1].from + f.stops[1].steps - k, f.round));
        }
      }
      for (const r of level.rows) {
        const i = r.bells.indexOf(s.bell);
        const want = i >= 0 ? r.bells[i + 1] : s.bell < 0 && (s.ride < 0 ? r.near?.(b) : s.ride === r.by) ? r.bells[0] : undefined;
        if (want !== undefined) s.bells[want] = 1 - next;
      }
      own?.after(s, next, b);
      put(s);
    }
  };
}
