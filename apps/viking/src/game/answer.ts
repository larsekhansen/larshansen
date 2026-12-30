import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { feelOf, type Body } from "@larshansen/pixelkit/physics";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
import { KIND, clock, groundAt, periodOf, type Act, type Answer, type Enemy } from "./enemies";
import { ANSWERED } from "./unanswered";

// They answer him (order 149, ADR 0134). What an enemy does because he is there: one thing for each look, and it is what that creature is
// like, not a stronger enemy. The pigeon does not care who walks, and flies up from whoever comes running. The gull hangs still, cries and
// dives where he stood. The rat sits up and bolts. The guard comes to say that he has seen him.
//
// An enemy answers only where its level says so (`answers: flies` in its `EnemyDef`); without the word it is the enemy it was, to the step.
//
//   warned     what could hurt him begins with a tell of `TELL` steps or more, in its outline; what goes away from him may be quicker
//   seldom     after it, it is what it was for some seconds; two dives never at once
//   the same   nothing is drawn by lot: the same thing done to it at the same step gives the same answer, and it learns nothing
//   its own    it stays inside its `range`, on its own ground and out of walls, but for the gull's dive, which ends over the ground
//
// What it is at is `Enemy.act`: what, since when, from where and to where, all settled as it begins; a new object each time and never
// changed, so a run can be copied (the test players look ahead). It learns of him here, from where he is and how he goes, and not from
// `alive/notice.ts`, which only draws (ADR 0111).

/** The least a tell lasts before anything of it can hurt him (ADR 0098), steps. */
export const TELL = 30;

const begin = (e: Enemy, as: Act["as"], t: number, to: Partial<Act> = {}): Act => (e.act = { x0: e.x, y0: e.y, x1: e.x, y1: e.y, ...to, as, at: t });
/** Done: what it was again, and it does not answer again before `rest` steps have gone. */
function done(e: Enemy, t: number, rest: number) {
  e.act = undefined;
  e.shy = false;
  e.rests = t + rest;
}
/** A rule, unless nobody answers (`?debug&unanswered`). */
const rule = (r: Answer): Answer => (e, all, map, t, him) => ANSWERED.on && r(e, all, map, t, him);
const middle = (b: Body) => b.x + PLAYER.w / 2;
const feet = (b: Body) => b.y + PLAYER.h;
const side = (n: number, or: number): 1 | -1 => (n > 0 ? 1 : n < 0 ? -1 : or < 0 ? -1 : 1);

/** How far along its own ground it can go from where it stands, to the left and to the right (its middle): as its walk turns, at its range's end, a wall or an edge. */
export function beat(e: Enemy, map: TileMap): [number, number] {
  const speed = e.def.speed ?? KIND[e.def.kind].speed;
  const range = (e.def.range ?? 0) * TILE;
  const end = (dir: 1 | -1) => {
    let x = e.x;
    if (speed <= 0 || range <= 0) return x;
    for (;;) {
      const ahead = x + dir + dir * (e.w / 2 + speed);
      if (Math.abs(ahead - e.home) > range || map.isSolid(Math.floor(ahead / TILE), Math.floor((e.y - 1) / TILE)) || !groundAt(map, ahead, e.y)) return x;
      x += dir;
    }
  };
  return [end(-1), end(1)];
}

/** Whether the ground goes on unbroken, at one height, from it to him: he has set foot on its stretch. */
function sameFloor(e: Enemy, map: TileMap, hx: number): boolean {
  const way = hx < e.x ? -1 : 1;
  for (let x = e.x; (hx - x) * way > 0; x += way * 8) if (!groundAt(map, x, e.y)) return false;
  return true;
}

// --- The pigeon ----------------------------------------------------------------------------------------------------------------
/**
 * How near he must come running (or come down) for it to fly, how long he must have run without a stop for it to be running, how long it
 * ducks, rises and comes down (steps), how high it goes, how near its landing place he may stand for it to come down there, how long it waits
 * over him for that, how long it shakes its feathers as it has landed.
 */
export const PIGEON_FLIES = { near: 2.5 * TILE, beside: 2.5 * TILE, run: 8, duck: 10, rise: 26, high: 44, down: 34, clear: 26, wait: 40, settle: 26 };

/**
 * It does not care about who walks. Who comes running at it, or comes down beside it, sees it duck and flap up, over his head, to the far end
 * of its ground; there it comes down when he has gone by, and if he stops under it, at the other end. From the moment it ducks till it stands
 * again it is no danger to him (`shy`): it is only afraid. Landed on, on the ground or in the air, it is beaten as any other. It always
 * flies from who runs, so that he can trust it: its rest is only what it takes to settle.
 */
export const flies: Answer = rule((e, _others, map, t, him) => {
  const F = PIGEON_FLIES;
  const hx = middle(him);
  const a = e.act;
  if (!a) {
    const dx = e.x - hx;
    const level = Math.abs(feet(him) - e.y) < TILE / 2;
    const ran = e.ran ?? 0;
    const coming = him.onGround && level && him.vx * dx > 0 && Math.abs(him.vx) > feelOf(him).move.run * 0.7;
    // Steps he has come running at it; under nought, steps he has been in the air.
    e.ran = him.onGround ? (coming ? Math.max(ran, 0) + 1 : 0) : Math.min(ran, 0) - 1;
    const lands = him.onGround && level && ran < -F.duck && Math.abs(dx) < F.beside;
    if (!lands && !(e.ran >= F.run && Math.abs(dx) < F.near)) return false;
    // To the end of its ground away from him; standing there already, over his head to the other.
    const [lo, hi] = beat(e, map);
    const away = side(dx, e.dir) > 0 ? hi : lo;
    const x1 = Math.abs(away - e.x) < 1.5 * TILE ? lo + hi - away : away;
    e.dir = side(x1 - e.x, e.dir);
    e.shy = true;
    e.ran = 0;
    begin(e, "duck", t, { x1 });
    return true;
  }
  const age = t - a.at;
  const ease = (k: number) => k * k * (3 - 2 * k);
  switch (a.as) {
    case "duck":
      if (age >= F.duck) begin(e, "rise", t, { x1: a.x1 });
      return true;
    case "rise": {
      // Up fast and steep, and along to where it will come down.
      const long = Math.max(F.rise, Math.abs(a.x1 - a.x0) / 1.3);
      e.x = a.x0 + (a.x1 - a.x0) * ease(Math.min(1, age / long));
      e.y = a.y1 - (a.y1 - a.y0 + F.high) * Math.sin((Math.PI / 2) * Math.min(1, age / F.rise)) + (a.y1 - a.y0);
      if (age >= long) begin(e, "hover", t, { y1: a.y1 });
      return true;
    }
    case "hover": {
      // Over its landing place until he is clear of it; he stops there: over to the other end.
      if (Math.abs(hx - e.x) >= F.clear || age >= 3 * F.wait) begin(e, "fall", t, { y1: a.y1 });
      else if (age >= F.wait) {
        // (Its own ground as it lies under it: no farther than a wall or an edge lets it walk.)
        const [lo, hi] = beat({ ...e, y: a.y1 }, map);
        const x1 = Math.abs(hx - lo) > Math.abs(hx - hi) ? lo : hi;
        e.dir = side(x1 - e.x, e.dir);
        begin(e, "cross", t, { x1, y1: a.y1 });
      }
      return true;
    }
    case "cross": {
      const long = Math.max(F.rise, Math.abs(a.x1 - a.x0) / 1.3);
      e.x = a.x0 + (a.x1 - a.x0) * ease(Math.min(1, age / long));
      if (age >= long) begin(e, "fall", t, { y1: a.y1 });
      return true;
    }
    case "fall":
      // Down with its wings held up.
      e.y = a.y0 + (a.y1 - a.y0) * Math.min(1, age / F.down);
      if (age >= F.down) {
        e.y = a.y1;
        begin(e, "settle", t);
      }
      return true;
    default:
      if (age >= F.settle) {
        // Off it walks, away from him.
        e.dir = side(e.x - hx, e.dir);
        done(e, t, 0);
      }
      return true;
  }
});

// --- The gull ------------------------------------------------------------------------------------------------------------------
/**
 * How far past its range it looks for him, how far to the side of it he must stand and may, how far under it; how near another enemy keeps it from it, how long it hangs and cries,
 * how fast it comes (px a step), how far on it goes as it climbs, how long before it does it again.
 */
export const GULL_DIVES = { reach: 2 * TILE, side: [20, 5.5 * TILE], under: [1.5 * TILE, 6 * TILE], alone: 4 * TILE, cry: 50, speed: 2, on: 3 * TILE, rest: 480 };

/**
 * It stops on its wave, wings out, and cries; then one long dive, down to where he stood when it cried and up again to its line. Moving is
 * enough. At the bottom it is where he can jump over it, or land on it. Only at one who stands on the ground, and never two at once.
 */
export const dives: Answer = rule((e, others, map, t, him) => {
  const G = GULL_DIVES;
  const a = e.act;
  const range = (e.def.range ?? 0) * TILE;
  if (!a) {
    if (t < (e.rests ?? 0) || !him.onGround) return false;
    const hx = middle(him);
    const off = Math.abs(hx - e.x);
    const down = feet(him) - e.y;
    if (Math.abs(hx - e.home) > range + G.reach || off < G.side[0] || off > G.side[1] || down < G.under[0] || down > G.under[1]) return false;
    // Not while another dives, and not while he has something else to deal with: one thing at a time.
    if (others.some((o) => o !== e && o.alive && (o.def.answers === dives ? o.act : Math.abs(o.x - hx) < G.alone && Math.abs(o.y - feet(him)) < 3 * TILE)) || !groundAt(map, hx, feet(him))) return false;
    e.dir = side(hx - e.x, e.dir);
    begin(e, "cry", t, { x1: hx, y1: feet(him) - 2 });
    return true;
  }
  const age = t - a.at;
  if (a.as === "cry") {
    if (age >= G.cry) begin(e, "dive", t, { x1: a.x1, y1: a.y1 });
    return true;
  }
  const s = (Math.PI / 2) * Math.min(1, age / Math.round(Math.hypot(a.x1 - a.x0, a.y1 - a.y0) / G.speed));
  if (a.as === "dive") {
    // Steep at first, and flat over the ground at the end.
    e.x = a.x0 + (a.x1 - a.x0) * (1 - Math.cos(s));
    e.y = Math.round(a.y0 + (a.y1 - a.y0) * Math.sin(s));
    if (s >= Math.PI / 2) begin(e, "climb", t, { x1: a.x1 + e.dir * G.on, y1: (e.def.r + 1) * TILE });
    return true;
  }
  if (a.as === "climb") {
    // On along the ground a little, and up to its line.
    e.x = a.x0 + (a.x1 - a.x0) * Math.sin(s);
    e.y = Math.round(a.y0 + (a.y1 - a.y0) * (1 - Math.cos(s)));
    if (s >= Math.PI / 2) begin(e, "back", t);
    return true;
  }
  // Back over its own ground, and onto its wave.
  const line = (e.def.r + 1) * TILE + Math.round((e.def.rise ?? 10) * Math.sin((2 * Math.PI * clock(e, t)) / periodOf(e)));
  const to = Math.max(e.home - range, Math.min(e.home + range, e.x));
  const speed = e.def.speed ?? KIND.flyer.speed;
  if (to !== e.x) (e.dir = side(to - e.x, e.dir)), (e.x = Math.abs(to - e.x) <= speed ? to : e.x + e.dir * speed);
  e.y += Math.sign(line - e.y);
  if (e.x === to && e.y === line) done(e, t, G.rest);
  return true;
});

// --- The rat -------------------------------------------------------------------------------------------------------------------
/** How near it sees him, how long it sits up, how fast it bolts (px a step), how far he must be past it before it dares come out, how long before it does it again. */
export const RAT_BOLTS = { near: 5 * TILE, sit: 22, speed: 1.5, past: 2 * TILE, lost: 8 * TILE, rest: 180 };

/** It sits up, and bolts away from him to the far end of its stretch. There it stays, small, until he has gone by. It is in the way only of who corners it. */
export const bolts: Answer = rule((e, _others, map, t, him) => {
  const B = RAT_BOLTS;
  const hx = middle(him);
  const dx = hx - e.x;
  const a = e.act;
  if (!a) {
    if (t < (e.rests ?? 0) || !him.onGround || Math.abs(dx) > B.near || Math.abs(feet(him) - e.y) > TILE / 2 || !sameFloor(e, map, hx)) return false;
    e.dir = side(dx, e.dir);
    const [lo, hi] = beat(e, map);
    begin(e, "sit", t, { x1: dx > 0 ? lo : hi });
    return true;
  }
  if (a.as === "sit") {
    if (t - a.at < B.sit) return true;
    const x1 = a.x1;
    if (Math.abs(x1 - e.x) < 2) begin(e, "cower", t);
    else (e.dir = side(x1 - e.x, e.dir)), begin(e, "bolt", t, { x1 });
    return true;
  }
  if (a.as === "bolt") {
    if (Math.abs(a.x1 - e.x) > B.speed) e.x += e.dir * B.speed;
    else {
      e.x = a.x1;
      const from = -e.dir;
      e.dir = side(dx, from);
      // Where he was as it came here: when he is on the other side, he has gone by.
      begin(e, "cower", t, { x1: a.x1 + from });
    }
    return true;
  }
  const from = side(a.x1 - a.x0, dx);
  if (Math.abs(dx) > B.lost || (Math.abs(dx) > B.past && dx * from < 0)) {
    e.dir = side(-dx, e.dir);
    done(e, t, B.rest);
  } else e.dir = side(dx, e.dir);
  return true;
});

// --- The guard ----------------------------------------------------------------------------------------------------------------
/** How near he sees him, how long he halts and bangs his heels, how fast he marches (px a step), how far he must be before he goes back to his beat, how long before he does it again. */
export const GUARD_STANDS = { near: 6 * TILE, heels: 40, speed: 0.4, lost: 8 * TILE, rest: 180 };

/** He halts, bangs his heels together, and marches towards him to the end of his beat. There he presents arms, right in the way, for as long as he is near. */
export const stands: Answer = rule((e, _others, map, t, him) => {
  const G = GUARD_STANDS;
  const hx = middle(him);
  const dx = hx - e.x;
  const a = e.act;
  if (!a) {
    if (t < (e.rests ?? 0) || !him.onGround || Math.abs(dx) > G.near || Math.abs(feet(him) - e.y) > TILE / 2 || !sameFloor(e, map, hx)) return false;
    e.dir = side(dx, e.dir);
    const [lo, hi] = beat(e, map);
    begin(e, "heels", t, { x1: dx > 0 ? hi : lo });
    return true;
  }
  if (a.as === "heels") {
    if (t - a.at >= G.heels) begin(e, Math.abs(a.x1 - e.x) < 1 ? "stand" : "march", t, { x1: a.x1 });
    return true;
  }
  if (a.as === "march") {
    if (Math.abs(a.x1 - e.x) > G.speed) e.x += e.dir * G.speed;
    else (e.x = a.x1), begin(e, "stand", t);
    return true;
  }
  if (Math.abs(dx) > G.lost || Math.abs(feet(him) - e.y) > 6 * TILE) done(e, t, G.rest);
  return true;
});
