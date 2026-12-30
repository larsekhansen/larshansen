import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Body } from "@larshansen/pixelkit/physics";
import type { TileMap } from "@larshansen/pixelkit/tilemap";

// The things that are out to get him, as small pure rules over the step count and the map. Each
// kind does one thing; a level says which kind, where, and how far it goes, and how it looks.
// play.ts runs them each step and decides what a touch does (a stomp, or a heart lost).
//
//   walker   patrols a ledge and turns at its edges and at walls. Land on it and it is beaten.
//   spiky    the same, but landing on it hurts. Go round, or over.
//   flyer    flies back and forth on a wave. It can be landed on.
//   thrower  stands still and lobs something at him on a beat, with a wind-up he can see first.
//   jumper   waits under the water or in a pit and leaps out on a beat, after a ripple.

export type EnemyKind = "walker" | "spiky" | "flyer" | "thrower" | "jumper";

export interface EnemyDef {
  kind: EnemyKind;
  /** Which drawing the level gives it: "pigeon", "scooter", "gull", "kid", "hedgehog", "grill"... */
  look: string;
  /**
   * Drawn as this look instead (order 47): a figure of its place's own (a mountain hare, a balloon cart, a forklift, a commuter's
   * bicycle) in the box, frames, speed and behaviour of `look`, which the rules, the tools and the run files go on naming it by.
   */
  drawAs?: string;
  /** The tile it starts in; it stands on the floor of that tile (a flyer: the middle of its wave). */
  c: number;
  r: number;
  /** How far either side of its start it goes, in tiles. 0 (the default for throwers and jumpers): it stays. */
  range?: number;
  /** Pixels a step along its patrol. */
  speed?: number;
  /** A flyer's rise and fall either side of its line; a jumper's leap; in pixels. */
  rise?: number;
  /** Steps in one round: a flyer's wave, a thrower's throw, a jumper's leap. */
  period?: number;
  /** Steps added to its clock, so neighbours are out of step. */
  offset?: number;
  /**
   * (Order 101.) Steps it is ahead of the level's clock in everything: its beat (added to its clock, as `offset` is) and its patrol,
   * which starts where it would be after `phase` steps from the level's start, going the way it would then go (a walker's, a spiky
   * thing's, a flyer's to and fro). A ride made shorter by n steps gives what follows it a phase of n, so he meets it as before. Not
   * negative. Without it (or 0), nothing about it changes.
   */
  phase?: number;
  /** The way it first goes. */
  dir?: 1 | -1;
  /** Its size, when not the kind's own. */
  w?: number;
  h?: number;
  /** A thrower that aims where he is going when he comes at it (even past itself), and allows for the drop when it stands above him. */
  lead?: boolean;
  /** A thrower that faces one way only and throws only at him on that side, and not at him right under it (a slinger on a roof's ridge). */
  faces?: 1 | -1;
  /** A thrower that throws hard and straight at him, with no lob (along a passage; a gull's dive). */
  straight?: boolean;
  /** How far a thrower sees him, in tiles, when not seven. */
  reach?: number;
  /** For one that faces one way: how near in front of it, in tiles, it does not throw at him, when not one and a half. */
  blind?: number;
  /**
   * Keeps the box it had before enemies were drawn a quarter larger (order 18): a bigger one broke the
   * level (its scripted clear, its searches, a jump's landing) or cost the sloppy player more than 0.3
   * hearts a run (the bound then; ADR 0131 has today's). Its picture keeps its new width and is drawn to the box's height (`parts`), so he still
   * lands on its head where the head is drawn.
   */
  small?: boolean;
  /**
   * What it does because he is there (order 149, ADR 0134; `answer.ts`): the rule itself, by name (`answers: flies`). Without it, nothing:
   * it is the enemy of its kind, to the step.
   */
  answers?: Answer;
}

/**
 * What an enemy is at while it answers him: what (`as`), since which step, from where and to where (its middle and its feet). Replaced, never
 * changed: a copied run keeps its own.
 */
export interface Act {
  as: "duck" | "rise" | "hover" | "cross" | "fall" | "settle" | "cry" | "dive" | "climb" | "back" | "sit" | "bolt" | "cower" | "heels" | "march" | "stand";
  at: number;
  x0: number;
  y0: number;
  x1: number;
  y1: number;
}
/** One step of an enemy that answers him: true when it moved it (or held it still), false when it is as its kind is. */
export type Answer = (e: Enemy, all: readonly Enemy[], map: TileMap, t: number, him: Body) => boolean;

/**
 * Every enemy is drawn a quarter larger than it was before order 18, and its box (the kind's, or the
 * level's `w` and `h`) grows with it, unless the level says it keeps it (`small`).
 */
export const GROW = 1.25;

/** Sizes, speeds and beats by kind, when the level does not say: before `GROW`. */
export const KIND: Record<EnemyKind, { w: number; h: number; speed: number; period: number; stomp: boolean }> = {
  walker: { w: 10, h: 8, speed: 0.35, period: 0, stomp: true },
  spiky: { w: 12, h: 8, speed: 0.25, period: 0, stomp: false },
  flyer: { w: 12, h: 7, speed: 0.5, period: 160, stomp: true },
  thrower: { w: 9, h: 13, speed: 0, period: 170, stomp: true },
  jumper: { w: 10, h: 12, speed: 0, period: 200, stomp: true }
};

/** A thrower raises its arm this many steps before it throws: a full second, so he always sees it coming. */
export const WINDUP = 60;
/** A jumper's water ripples this long before it leaps. */
export const RIPPLE = 60;
/** What a thrower lobs falls this much faster each step, and leaves at this speed upwards; a straight throw flies at `fast`. */
export const SHOT = { gravity: 0.16, up: 3.2, maxAcross: 2.2, w: 5, h: 5, life: 300, fast: 2 };
/** A thrower only throws while he is this close: well inside the screen, so he always sees who throws. */
export const THROW_REACH = { x: 7 * TILE, y: 6 * TILE };

export interface Enemy {
  def: EnemyDef;
  /** The middle of its patrol, its start. */
  home: number;
  /** Its centre x and the y of its feet (a flyer's: the bottom of its body). */
  x: number;
  y: number;
  /** The y of its feet before this step, for telling a landing from a touch. */
  prevY: number;
  dir: 1 | -1;
  w: number;
  h: number;
  alive: boolean;
  /** The step it was beaten, for the squash and the puff. */
  beatenAt: number | null;
  /** A thrower facing him, and when it last threw. */
  thrownAt: number;
  /** Harmless and not to be touched for now (a statue he looks at, a swan at peace): a level's own rules set it. */
  calm?: boolean;
  /** A count a level's own rules keep for it (how long he has lingered in a swan's water). */
  n?: number;
  /** What it is at as it answers him (order 149); nothing: as its kind is. */
  act?: Act;
  /** It is only afraid (a pigeon flying up): it hurts nobody, and can still be landed on. */
  shy?: boolean;
  /** Till which step it does not answer again. */
  rests?: number;
  /** Steps he has come running at it; under nought: steps he has been in the air. */
  ran?: number;
}

/** Something lobbed by a thrower, flying until it hits the ground. */
export interface Shot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  born: number;
  /** Which thrower, for the drawing. */
  by: number;
  /** The step the shield stopped it: from then on it falls, harmless. */
  spent?: number;
  /** Thrown straight: it does not fall until it is stopped. */
  flat?: boolean;
}

/** An enemy's box: its kind's size or the level's, a quarter larger unless it keeps its old one (`small`). */
export function sizeOf(def: EnemyDef): { w: number; h: number } {
  const k = KIND[def.kind];
  const grow = def.small ? 1 : GROW;
  return { w: Math.round((def.w ?? k.w) * grow), h: Math.round((def.h ?? k.h) * grow) };
}

/** A level's enemies, all keeping the boxes they had before order 18 (`small`). */
export const keepBoxes = (defs: EnemyDef[]): EnemyDef[] => defs.map((d) => ({ ...d, small: true }));

export function createEnemies(defs: readonly EnemyDef[], map: TileMap): Enemy[] {
  return defs.map((def) => {
    const x = def.c * TILE + TILE / 2;
    const floor = (def.r + 1) * TILE;
    const ramp = map.rampAt(x);
    const y = def.kind !== "flyer" && ramp !== null && Math.abs(ramp - floor) < TILE ? ramp : floor;
    const e: Enemy = { def, home: x, x, y, prevY: y, dir: def.dir ?? 1, ...sizeOf(def), alive: true, beatenAt: null, thrownAt: -999 };
    // (Order 101.) Its patrol walked ahead by its phase, as the steps before the level's start: a walker's or a spiky thing's way along
    // the ground, a flyer's across and on its wave (a thrower and a jumper stand: their speed is 0, and `walk` leaves them be).
    const n = def.phase ?? 0;
    for (let i = 0; i < n; i++) def.kind === "flyer" ? fly(e, i - n) : walk(e, map);
    return e;
  });
}

/** Its own clock: the level's, with its offset and its phase (order 101). */
export const clock = (e: Enemy, t: number) => t + (e.def.offset ?? 0) + (e.def.phase ?? 0);
export const periodOf = (e: Enemy) => e.def.period ?? KIND[e.def.kind].period;

/** True when there is something to walk on at x, at the height of feet y: a slope near it, or the top of a tile. */
export function groundAt(map: TileMap, x: number, y: number): boolean {
  const ramp = map.rampAt(x);
  if (ramp !== null && Math.abs(ramp - y) <= 8) return true;
  const r = Math.round(y / TILE);
  if (Math.abs(y - r * TILE) > 0.5) return false;
  const c = Math.floor(x / TILE);
  return (map.isSolid(c, r) || map.isOneWay(c, r)) && !map.isSolid(c, r - 1);
}

/** A walker's (or a spiky thing's) step: on along the ground, turning at the end of its range, at walls and at edges. */
function walk(e: Enemy, map: TileMap) {
  const speed = e.def.speed ?? KIND[e.def.kind].speed;
  if (speed <= 0) return;
  const range = (e.def.range ?? 0) * TILE;
  const ahead = e.x + e.dir * (e.w / 2 + speed);
  const wall = map.isSolid(Math.floor(ahead / TILE), Math.floor((e.y - 1) / TILE));
  const out = range > 0 && Math.abs(ahead - e.home) > range;
  if (wall || out || !groundAt(map, ahead, e.y)) {
    e.dir = (e.dir * -1) as 1 | -1;
    return;
  }
  e.x += e.dir * speed;
  const ramp = map.rampAt(e.x);
  if (ramp !== null && Math.abs(ramp - e.y) <= 8) e.y = ramp;
}

/** A flyer's step: back and forth across its range, up and down on its wave. */
function fly(e: Enemy, t: number) {
  const speed = e.def.speed ?? KIND.flyer.speed;
  const range = (e.def.range ?? 0) * TILE;
  if (range > 0 && speed > 0) {
    e.x += e.dir * speed;
    if (Math.abs(e.x - e.home) >= range) {
      e.x = e.home + Math.sign(e.x - e.home) * range;
      e.dir = (e.dir * -1) as 1 | -1;
    }
  }
  const base = (e.def.r + 1) * TILE;
  e.y = base + Math.round((e.def.rise ?? 10) * Math.sin((2 * Math.PI * clock(e, t)) / periodOf(e)));
}

/** Where a thrower is in its beat: the steps until it throws (0 on the step it throws). */
export const untilThrow = (e: Enemy, t: number) => {
  const p = periodOf(e);
  return (p - (((clock(e, t) % p) + p) % p)) % p;
};

/** A thrower winds up: true while its arm is raised. */
export const windingUp = (e: Enemy, t: number) => e.alive && untilThrow(e, t) > 0 && untilThrow(e, t) <= WINDUP;

/** How high a jumper is out of its water at a step (0: under), and whether its water ripples. */
export function leap(e: Enemy, t: number): { up: number; ripple: boolean } {
  const p = periodOf(e);
  const rise = e.def.rise ?? 40;
  // The time a body thrown up `rise` pixels by the shot's gravity takes to come back down.
  const air = Math.round(2 * Math.sqrt((2 * rise) / SHOT.gravity));
  const k = ((clock(e, t) % p) + p) % p;
  if (k < air) {
    const s = k / air;
    return { up: Math.round(rise * 4 * s * (1 - s)), ripple: false };
  }
  return { up: 0, ripple: k >= p - RIPPLE };
}

/** The box it hurts or can be landed on in, or null while it cannot be touched (beaten, or a jumper under water). */
export function enemyBox(e: Enemy, t: number): { x: number; y: number; w: number; h: number } | null {
  if (!e.alive || e.calm) return null;
  if (e.def.kind === "jumper" && leap(e, t).up <= 0) return null;
  return { x: e.x - e.w / 2, y: e.y - e.h, w: e.w, h: e.h };
}

/**
 * One step of every enemy and every shot in flight. `him` is where he is, for throwers to aim at;
 * `own` moves an enemy the level has rules of its own for (a statue, a swan) and says so. Returns the
 * shots thrown this step.
 */
export function stepEnemies(enemies: Enemy[], shots: Shot[], map: TileMap, t: number, him: Body, own?: (e: Enemy) => boolean): number[] {
  const thrown: number[] = [];
  const hx = him.x + PLAYER.w / 2;
  enemies.forEach((e, i) => {
    e.prevY = e.y;
    if (!e.alive || own?.(e) || e.def.answers?.(e, enemies, map, t, him)) return;
    switch (e.def.kind) {
      case "walker":
      case "spiky":
        walk(e, map);
        break;
      case "flyer":
        fly(e, t);
        break;
      case "thrower": {
        e.dir = e.def.faces ?? (hx < e.x ? -1 : 1);
        // One that faces one way does not see him right under its perch either.
        const near = Math.abs(hx - e.x) < (e.def.reach ?? 7) * TILE && Math.abs(him.y - e.y) < THROW_REACH.y && (hx - e.x) * e.dir > (e.def.faces ? (e.def.blind ?? 1.5) * TILE : 0);
        if (untilThrow(e, t) === 0 && near && e.def.straight) {
          // Straight at his middle, hard, with no lob (one that leads aims where he will be when it gets there).
          const x = e.x + e.dir * 3;
          const y = e.y - e.h + 1;
          const dy = him.y + PLAYER.h / 2 - y;
          let dx = hx - x;
          if (e.def.lead) {
            // When it would meet him, going on as he goes: (dx + vx t)² + dy² = (fast t)².
            const a = SHOT.fast * SHOT.fast - him.vx * him.vx;
            const b = dx * him.vx;
            const c = dx * dx + dy * dy;
            // Too fast to be met at all (the root of less than nothing): where it comes nearest.
            const on = (him.vx * (b + Math.sqrt(Math.max(0, b * b + a * c)))) / a;
            // Just as fast as the shot (nothing to divide by): coming at it he is met after c / -2b; going from it never, so straight along the way he goes.
            dx += Number.isFinite(on) ? on : him.vx * (b < 0 ? c / (-2 * b) : 1e6);
          }
          const d = Math.hypot(dx, dy) || 1;
          shots.push({ x, y, vx: (SHOT.fast * dx) / d, vy: (SHOT.fast * dy) / d, born: t, by: i, flat: true });
          e.thrownAt = t;
          thrown.push(i);
        } else if (untilThrow(e, t) === 0 && near) {
          // A lob that comes down about where he stands now, never faster across than it can be dodged.
          let air = (2 * SHOT.up) / SHOT.gravity;
          let at = hx;
          if (e.def.lead) {
            // Thrown from above him, it is longer in the air; and if he is coming at it, it is aimed where he will be.
            const dy = him.y + PLAYER.h / 2 - (e.y - e.h + 1);
            if (dy > 0) air = (SHOT.up + Math.sqrt(SHOT.up * SHOT.up + 2 * SHOT.gravity * dy)) / SHOT.gravity;
            if ((hx - e.x) * him.vx < 0) at += him.vx * air;
          }
          const vx = Math.max(-SHOT.maxAcross, Math.min(SHOT.maxAcross, (at - e.x) / air));
          shots.push({ x: e.x + e.dir * 3, y: e.y - e.h + 1, vx, vy: -SHOT.up, born: t, by: i });
          e.thrownAt = t;
          thrown.push(i);
        }
        break;
      }
      case "jumper": {
        const base = (e.def.r + 1) * TILE;
        e.y = base - leap(e, t).up;
        break;
      }
    }
  });
  // Shots fly, and stop at the first thing they hit: ground, a ledge or a slope from above (a kid may stand under one: order 146, #129), or the end of the map.
  for (let k = shots.length - 1; k >= 0; k--) {
    const s = shots[k];
    if (!s.flat || s.spent !== undefined) s.vy += SHOT.gravity;
    s.x += s.vx;
    s.y += s.vy;
    const c = Math.floor(s.x / TILE);
    const r = Math.floor((s.y + SHOT.h / 2) / TILE);
    const ramp = map.rampAt(s.x);
    const hit = map.isSolid(c, r) || (s.vy > 0 && map.isOneWay(c, r) && s.y + SHOT.h / 2 - s.vy <= r * TILE) || (ramp !== null && s.y + SHOT.h / 2 >= ramp && s.y + SHOT.h / 2 - s.vy <= (map.rampAt(s.x - s.vx) ?? ramp)) || map.isWater(c, r);
    if (hit || s.y > map.height || s.x < 0 || s.x > map.width || t - s.born > SHOT.life) shots.splice(k, 1);
  }
  return thrown;
}

export const shotBox = (s: Shot) => ({ x: s.x - SHOT.w / 2, y: s.y - SHOT.h / 2, w: SHOT.w, h: SHOT.h });
