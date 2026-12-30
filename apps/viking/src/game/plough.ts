import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Body } from "@larshansen/pixelkit/physics";
import type { Boss } from "../levels/types";
import { hurtOver } from "./hurt";
import { ANSWERED } from "./unanswered";

// The snow plough in Nabolaget: the last boss, the last thing in his way, as a small pure
// rule over the step count, in the troll's shape. It comes with its level (play.ts runs it through
// the level's boss slot), so the page does not carry it until Nabolaget is fetched.
//
// It stands parked in the street until he comes along, then its beacon comes on and it wakes. It
// drives at him; when it has him in front of it, or it has come to the end of its stretch with him
// beyond, its beacon flashes and it revs for a full second (the telegraph), then charges to the end
// of its stretch and slams into the bank there. Its cab is too high to jump onto from the street.
//   Round one: it sticks in the bank by the clothesline. A bounce on the line, and down on its roof.
//   Round two: the line is down, and it sticks further along. A jump and the dash from the roof of
//   the house beside the street.
//   Round three: it has learnt; it turns at once, and keeps to the middle of the street, out of reach
//   of both. The tram's roof passes over it: ride it, and step off onto the cab.
// Each landing on its roof is a hit; it reels, then backs off a little way and comes again. Three
// hits and it parks for good, its beacon out. It hurts to touch only while it moves at him, driving
// or charging; revving in place, standing or stuck, it is a machine at rest. A lost life sends it back
// to where it was parked, the hits it has taken kept. A round that ends with no hit says so ("miss1",
// "miss2", "miss3" by round: the page shows that round's hint): stuck or turned with no hit, run into
// him, or ten seconds of nothing. After running into him or the ten seconds, it backs off to the far
// end of its stretch, rests five seconds, and comes again from there, but not while he leans on it.
//
// In its last round (order 149, ADR 0135) a charge that ends with him in the street in front of it leaves him a brøytekant, what every plough
// leaves in front of every gate in Oslo: it backs off, its blade coming up with the snow on it, tips it, and throws it in an arc, to come
// down in front of him. Where is settled as the blade tips, and its shadow lies there from then; it hurts only as it comes down. Then it is
// a bank, a tile high, right across the street, to stand on; the next charge goes through it. One at a time, and seldom; never at one who
// waits up on the terrace or the tram. `?debug&unanswered`: the round as it was.

export interface PloughDef {
  /** The street (world y), and where it waits parked (its centre x). */
  floor: number;
  x: number;
  /** How far along he comes before it wakes. */
  wakeAt: number;
  /** For each round: the stretch its centre keeps to, and whether a charge ends stuck in the bank (or with a turn). */
  rounds: { x0: number; x1: number; sticks: boolean }[];
  /** How far it backs off after a hit (from where it was hit, towards the far end of the next round's stretch). */
  backOff: number;
  /** The clothesline by the bank: across from x0 to x1, its top at y; it throws him up at `speed` while it holds (the first round). */
  line: { x0: number; x1: number; y: number; speed: number };
}

export type PloughPhase = "parked" | "waking" | "drive" | "windup" | "charge" | "stuck" | "turn" | "tip" | "hit" | "retreat" | "rest" | "beaten";

export interface Plough {
  def: PloughDef;
  /** Its centre; it stands on the street. */
  x: number;
  dir: 1 | -1;
  phase: PloughPhase;
  since: number;
  hits: number;
  /** The step the clothesline last threw him, for the drawing. */
  lineAt: number;
  /** Steps awake since its last hit (or since it woke): ten seconds of nothing, and it backs off. */
  stale: number;
  /** Where it backs off to, this time. */
  backTo: number;
  /** It ran into him last step: now it brakes and backs off to the far end, rests, and comes again from there. */
  struck: boolean;
  /** Backing off to rest at the far end (after running into him, or ten seconds of nothing), not just to come again. */
  toRest: boolean;
  /** The snow it has thrown him: where it comes down (its middle), from where it is thrown, and the step the blade tipped. Replaced, never changed. */
  snow?: { x: number; from: number; at: number } | null;
  /** The step it last tipped its blade. */
  tipped?: number;
  /** It moved under its own power this step (driving or charging): only then does it hurt. */
  moved: boolean;
}

/** Its size: four tiles long, its cab's roof well over a jump from the street. */
export const PLOUGH = { w: 64, h: 52 };
/** Steps to wake, to telegraph a charge (a full second), stuck in the bank, to turn, to reel from a hit, to rest at the far end (after running into him, or ten seconds of nothing); and those ten seconds. */
export const PLOUGH_STEPS = { waking: 60, windup: 60, stuck: 170, turn: 36, hit: 70, rest: 300, stalemate: 600 };
/** How fast it drives (faster each round), charges, and backs off. */
export const PLOUGH_SPEED = { drive: [1.2, 1.35, 1.5], charge: 2.8, retreat: 2.2 };
/**
 * Fair warning (order 118, ADR 0098): the steps before it drives again from stuck in the bank or resting at the far end that its
 * engine is seen catching: its outline blinks the warning red and white exhaust coughs from its stack (drawing only, `levels/nabolaget.ts`).
 * Resting, it waits past its time while he leans on it, and goes on showing it until he steps clear. Read from the rules' own clock, so
 * it drives at the step it always did.
 */
export const CATCHING = 36;
/** The steps it has shown that it is about to drive again (1 at the first, `CATCHING` at the last before it drives; on while it waits), or 0. */
export function catching(p: Plough, step: number): number {
  const of = p.phase === "stuck" ? PLOUGH_STEPS.stuck : p.phase === "rest" ? PLOUGH_STEPS.rest : 0;
  const into = step - p.since - (of - CATCHING) + 1;
  return of && into > 0 ? into : 0;
}
/**
 * The bank it leaves him. It backs off `back` steps at `speed` with its blade coming up; tips it; `hold` steps on it throws; the snow is `air` steps in
 * the air (so its shadow lies there `hold + air` steps, a second), and `after` steps on it revs. How far off he may stand for it to bother
 * (from the blade), how far before him it lands, how near its blade's end it may; how big the bank is; how long before it throws again.
 */
export const BANK = { back: 40, speed: 1.6, hold: 30, air: 30, after: 10, reach: 6 * TILE, before: 22, clear: 30, w: 30, h: TILE, rest: 600 };
/** Its blade's edge ahead of its middle, as drawn. */
const BLADE = PLOUGH.w / 2 + 14;

/** The snow it threw at a step: its middle, its underside over the street, and whether it lies; null when there is none, or it is on the blade still. */
export function bankAt(p: Plough, step: number): { x: number; up: number; lies: boolean } | null {
  if (!p.snow) return null;
  const k = (step - p.snow.at - BANK.hold) / BANK.air;
  if (k < 0) return null;
  if (k >= 1) return { x: p.snow.x, up: 0, lies: true };
  // Up out of the blade, over, and down.
  return { x: p.snow.from + (p.snow.x - p.snow.from) * k, up: (1 - k) * (40 + 120 * k), lies: false };
}
/** The bank as something to stand on. */
export const bankTop = (p: Plough, step: number) => (bankAt(p, step)?.lies ? { x: p.snow!.x - BANK.w / 2, y: p.def.floor - BANK.h, w: BANK.w, dx: 0, dy: 0 } : null);

/** It telegraphs a charge when he is this close in front of it. */
export const PLOUGH_REACH = PLOUGH.w / 2 + 28;

export function createPlough(def: PloughDef): Plough {
  return { def, x: def.x, dir: -1, phase: "parked", since: 0, hits: 0, lineAt: -999, stale: 0, backTo: def.x, struck: false, toRest: false, moved: false, snow: null, tipped: -9999 };
}

const to = (p: Plough, phase: PloughPhase, step: number) => {
  p.phase = phase;
  p.since = step;
};
const round = (p: Plough) => p.def.rounds[Math.min(p.hits, p.def.rounds.length - 1)];
/** The clothesline holds until the first hit: its pole goes down under the blade. */
export const lineHolds = (p: Plough) => p.hits === 0;
/** Its body (and its roof, the top of the box). */
export const ploughBox = (p: Plough) => ({ x: p.x - PLOUGH.w / 2, y: p.def.floor - PLOUGH.h, w: PLOUGH.w, h: PLOUGH.h });
/** True while it is a danger: awake and not beaten. */
const awake = (p: Plough) => p.phase !== "parked" && p.phase !== "beaten";

/** He is in the street before its blade, near enough to see it: worth leaving a bank for. */
function worth(p: Plough, step: number, him: Body): boolean {
  const ahead = (him.x + PLAYER.w / 2 - p.x) * p.dir - BLADE;
  return ANSWERED.on && p.hits === p.def.rounds.length - 1 && p.dir < 0 && !p.snow && step - (p.tipped ?? -9999) > BANK.rest && ahead > 0 && ahead < BANK.reach && him.y + PLAYER.h > p.def.floor - 3 * TILE;
}

/** One step. `him` is where he is. What it did, for the sound and the words. */
export function stepPlough(p: Plough, step: number, him: Body): string | null {
  const own = stepPloughOnly(p, step, him);
  // Its blade is into the bank: it goes through it.
  const lies = p.moved && bankAt(p, step)?.lies && Math.abs(p.snow!.x - p.x) < BLADE + BANK.w / 2;
  if (lies) p.snow = null;
  const ev = own ?? (lies ? "through" : p.snow && step - p.snow.at === BANK.hold + BANK.air ? "bank" : null);
  // Having run into him (he took the hurt last step), it brakes and backs off to the far end to rest:
  // a round with no hit, and the round's hint shows over it.
  if (p.struck) {
    p.struck = false;
    // (Unless he came down on its roof in that step: then it reels, as it should.)
    if (p.phase === "drive" || p.phase === "windup" || p.phase === "charge") {
      backOffToRest(p, step);
      return ev ?? `miss${p.hits + 1}`;
    }
    return ev;
  }
  if (ploughHurts(p, him)) p.struck = true;
  return ev;
}

function stepPloughOnly(p: Plough, step: number, him: Body): string | null {
  const from = p.x;
  const ev = stepPloughPhase(p, step, him);
  p.moved = (p.phase === "drive" || p.phase === "charge") && p.x !== from;
  return ev;
}

function stepPloughPhase(p: Plough, step: number, him: Body): string | null {
  const hx = him.x + PLAYER.w / 2;
  const age = step - p.since;
  const r = round(p);
  switch (p.phase) {
    case "beaten":
      return null;
    case "parked":
      if (hx >= p.def.wakeAt && hx < p.x) {
        to(p, "waking", step);
        p.dir = -1;
        return "wake";
      }
      return null;
    case "waking":
      if (age >= PLOUGH_STEPS.waking) to(p, "drive", step);
      return null;
    case "drive": {
      // Ten seconds of nothing: it backs off to the far end of its stretch, and comes again from there.
      if (++p.stale >= PLOUGH_STEPS.stalemate) {
        backOffToRest(p, step);
        return `miss${p.hits + 1}`;
      }
      const target = Math.max(r.x0, Math.min(r.x1, hx));
      if (Math.abs(target - p.x) > 2) p.dir = target < p.x ? -1 : 1;
      const atEnd = (p.dir < 0 && p.x <= r.x0 + 0.5) || (p.dir > 0 && p.x >= r.x1 - 0.5);
      const inFront = Math.sign(hx - p.x) === p.dir && Math.abs(hx - p.x) <= PLOUGH_REACH;
      if (inFront || (atEnd && Math.sign(hx - p.x) === p.dir)) {
        to(p, "windup", step);
        return "windup";
      }
      const v = PLOUGH_SPEED.drive[Math.min(p.hits, PLOUGH_SPEED.drive.length - 1)];
      p.x = Math.abs(target - p.x) <= v ? target : p.x + p.dir * v;
      return null;
    }
    case "windup":
      // It backs up a little as it revs, then goes.
      if (age < 20) p.x = Math.max(r.x0, Math.min(r.x1, p.x - p.dir * 0.4));
      if (age >= PLOUGH_STEPS.windup) {
        to(p, "charge", step);
        return "charge";
      }
      return null;
    case "charge": {
      const end = p.dir < 0 ? r.x0 : r.x1;
      p.x = p.dir < 0 ? Math.max(end, p.x - PLOUGH_SPEED.charge) : Math.min(end, p.x + PLOUGH_SPEED.charge);
      if (p.x === end) {
        to(p, r.sticks ? "stuck" : worth(p, step, him) ? "tip" : "turn", step);
        return "slam";
      }
      return null;
    }
    case "stuck":
      p.stale++;
      if (age >= PLOUGH_STEPS.stuck) {
        to(p, "drive", step);
        return `miss${p.hits + 1}`;
      }
      return null;
    case "turn":
      p.stale++;
      if (age >= PLOUGH_STEPS.turn) {
        p.dir = (p.dir * -1) as 1 | -1;
        to(p, "drive", step);
        return `miss${p.hits + 1}`;
      }
      return null;
    case "tip": {
      p.stale++;
      if (age <= BANK.back) p.x = Math.max(r.x0, Math.min(r.x1, p.x - p.dir * BANK.speed));
      if (age === BANK.back) {
        // Before him, but in its own stretch, where it comes through again, and clear of its blade.
        const lo = r.x0 - BLADE - 2;
        const hi = p.x - BLADE - BANK.clear;
        p.snow = { x: Math.round(Math.max(lo, Math.min(hi, hx - p.dir * BANK.before))), from: p.x + p.dir * BLADE, at: step };
        p.tipped = step;
        return "tip";
      }
      if (age === BANK.back + BANK.hold) return "throw";
      // A round with no hit, and it says so.
      if (age === BANK.back + BANK.hold + BANK.air + BANK.after) return `miss${p.hits + 1}`;
      if (age > BANK.back + BANK.hold + BANK.air + BANK.after) {
        // He is still before it: it comes, through it. Behind it, or up out of the street: it drives, as ever.
        const before = (hx - p.x) * p.dir > 0;
        to(p, before ? "windup" : "drive", step);
        return before ? "windup" : null;
      }
      return null;
    }
    case "hit":
      if (age >= PLOUGH_STEPS.hit) {
        if (p.hits >= p.def.rounds.length) {
          to(p, "beaten", step);
          return "beaten";
        }
        p.dir = 1;
        p.backTo = Math.min(round(p).x1, p.x + p.def.backOff);
        to(p, "retreat", step);
      }
      return null;
    case "retreat": {
      const home = p.backTo;
      p.x = Math.min(home, p.x + PLOUGH_SPEED.retreat);
      if (p.x >= home) {
        p.dir = -1;
        to(p, p.toRest ? "rest" : "drive", step);
        p.toRest = false;
      }
      return null;
    }
    case "rest": {
      // It does not set off with him leaning on it: it waits until he steps clear, and every ten
      // seconds says again how to beat it.
      if (age < PLOUGH_STEPS.rest) return null;
      const b = ploughBox(p);
      const against = him.x + PLAYER.w > b.x - 2 && him.x < b.x + b.w + 2 && him.y + PLAYER.h > b.y + 2;
      if (!against) {
        to(p, "drive", step);
        return null;
      }
      if (++p.stale >= PLOUGH_STEPS.stalemate) {
        p.stale = 0;
        return `miss${p.hits + 1}`;
      }
      return null;
    }
  }
}

/** To the far end of its stretch, to stand there a while before it comes again. */
function backOffToRest(p: Plough, step: number) {
  p.stale = 0;
  p.dir = 1;
  p.backTo = round(p).x1;
  p.toRest = true;
  to(p, "retreat", step);
}

/** Did he come down on it, or on the clothesline, this step? Where its top is, and whether that was a hit. */
export function ploughStomped(p: Plough, step: number, him: Body, prevBottom: number): { top: number; hit: boolean; speed?: number; event?: string } | null {
  if (him.vy < 0) return null;
  const feet = him.y + PLAYER.h;
  const over = (x0: number, x1: number) => him.x + PLAYER.w > x0 && him.x < x1;
  const l = p.def.line;
  if (lineHolds(p) && over(l.x0, l.x1) && prevBottom <= l.y + 2 && feet >= l.y) {
    p.lineAt = step;
    return { top: l.y, hit: false, speed: l.speed, event: "line" };
  }
  if (!awake(p)) return null;
  const box = ploughBox(p);
  if (!over(box.x, box.x + box.w) || prevBottom > box.y + 2 || feet < box.y) return null;
  if (p.phase === "hit") return { top: box.y, hit: false };
  p.hits++;
  p.stale = 0;
  to(p, "hit", step);
  return { top: box.y, hit: true };
}

/**
 * Its body hurts to touch while it comes at him under its own power: driving or charging, and moving.
 * Revving in place (the telegraph), standing at the end of its stretch, stuck in the bank, turning,
 * reeling from a hit or backing off, it is a stopped machine, and harmless to bump into.
 */
export function ploughHurts(p: Plough, him: Body, step?: number): { fromX: number; from?: "above" } | null {
  // The snow it threw, as it comes down.
  const snow = step === undefined ? null : bankAt(p, step);
  if (snow && !snow.lies && snow.up < 24 && step! > p.snow!.at + BANK.hold + BANK.air / 2 && hurtOver(him, { x: snow.x - BANK.w / 2 + 3, y: p.def.floor - snow.up - BANK.h, w: BANK.w - 6, h: BANK.h })) return { fromX: snow.x, from: "above" };
  if ((p.phase !== "drive" && p.phase !== "charge") || !p.moved) return null;
  const b = ploughBox(p);
  // (Order 99: it must reach his hurt area, `game/hurt.ts`.)
  return hurtOver(him, b) ? { fromX: p.x } : null;
}

/** He lost a life: back to where it was parked, asleep, the hits it has taken kept. */
export function resetPlough(p: Plough, step: number) {
  if (p.phase === "beaten") return;
  Object.assign(p, { x: p.def.x, dir: -1, phase: "parked", since: step, stale: 0, struck: false, toRest: false, moved: false, snow: null });
}

/** The plough's rules for the level's boss slot. */
export function ploughBoss(def: PloughDef): Boss<Plough> {
  return {
    create: () => createPlough(def),
    step: stepPlough,
    stomped: ploughStomped,
    hurts: (p, t, him) => ploughHurts(p, him, t),
    // Run into his raised shield: back a tile, and (as it does after running into him) it brakes,
    // backs off to the far end and rests, and the round's hint shows (ADR 0024).
    shoved(p, _t, dir) {
      const r = round(p);
      p.x = Math.max(r.x0, Math.min(r.x1, p.x + dir * TILE));
      p.moved = false;
      p.struck = true;
    },
    // Awake and standing still (revving, stuck, resting at the end of its stretch), it is in the way.
    blocks: (p) => (awake(p) && !p.moved ? ploughBox(p) : null),
    reset: resetPlough,
    awake,
    top: (p) => ({ x: p.x, y: p.def.floor - PLOUGH.h, w: PLOUGH.w }),
    beaten: (p) => p.phase === "beaten"
  };
}
