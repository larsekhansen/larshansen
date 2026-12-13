import { CLASSIC, PLAYER, TILE, type Feel } from "./config";
import { surfaceSpeed, type Surface } from "./surface";

/** What the body moves through. The scene supplies it; the kit knows nothing about any one map. */
export interface World {
  /** World width in art pixels. */
  width: number;
  isSolid(c: number, r: number): boolean;
  isOneWay(c: number, r: number): boolean;
  rampAt(x: number): number | null;
  /** Whether a body's box with its top left at (x, y) would touch something that hurts (a level's hazards, live or resting): order 89's rules never move him there. */
  hurts?(x: number, y: number): boolean;
}

export interface Body {
  x: number;
  y: number;
  vx: number;
  vy: number;
  onGround: boolean;
  facing: 1 | -1;
  coyote: number;
  buffer: number;
  cutReady: boolean;
  /** Jumps left in the air. Refilled on the ground and by `bounce`; only spent when the ability is on. */
  airJumps: number;
  /** Thrown sideways by a launcher and not landed yet: keeps its speed, steered only gently. Absent on a body never launched. */
  launched?: boolean;
  /**
   * The numbers it plays (order 71, ADR 0059): none on the classic body, so a body made without one is, step for step, the body
   * there always was (and one given `CLASSIC` plays the same numbers). The viking page and the searches give it the snappy body
   * (`snappy.ts`); the front page and the maze never give one.
   */
  feel?: Feel;
  /**
   * Sent up by the world and not landed yet (order 71): thrown by a launcher, bounced off a sheep or an enemy, knocked back by a
   * hit, or off the inrun's lip faster than he runs. Such a flight is the world's and goes as it always went, in px a step: it
   * falls by the classic body's gravity whatever body he has, until he lands, jumps himself or dashes. The classic body is marked
   * too, and falls by its own numbers either way. `"own"` (order 89): thrown by a body with a `clock`, its speeds were multiplied
   * by it and it falls by the body's own numbers, the same arc in space; where the world holds his speed (the inrun, the sledge) it
   * stays `true`.
   */
  thrown?: boolean | "own";
  /**
   * The highest his feet have been (the least `y`) since he was last on the ground (order 89): kept only by a body with a `corner` or
   * `ledge` rule, which never lifts him over it. So no rule takes him higher than his jump did, and a ledge out of a jump's reach (with
   * the pole's dash too) stays out of it.
   */
  peak?: number;
}

/** The numbers a body plays: its own, or the classic body's. */
export const feelOf = (b: { feel?: Feel }): Feel => b.feel ?? CLASSIC;

/** What the player wants this step. `jumpPressed` is true only on the step the key went down. */
export interface Intent {
  left: boolean;
  right: boolean;
  jumpHeld: boolean;
  jumpPressed: boolean;
}

export interface StepResult {
  jumped: boolean;
  /** Downward speed at the moment of landing, or 0 when the body did not land this step. */
  landed: number;
}

/** A body standing at (centerX, bottom), carrying `feel` if given; without one it is the classic body. */
export function createBody(centerX: number, bottom: number, feel?: Feel): Body {
  return {
    x: centerX - PLAYER.w / 2,
    y: bottom - PLAYER.h,
    vx: 0,
    vy: 0,
    onGround: true,
    facing: 1,
    coyote: 0,
    buffer: 0,
    cutReady: false,
    airJumps: 0,
    feel
  };
}

/** Puts the body standing still with its feet at (centerX, bottom). */
export function placeBody(b: Body, centerX: number, bottom: number) {
  Object.assign(b, { x: centerX - PLAYER.w / 2, y: bottom - PLAYER.h, vx: 0, vy: 0, onGround: true });
}

/** What the person can do beyond the front page's single jump. */
export interface Abilities {
  doubleJump?: boolean;
}

/**
 * A throw's speed up or down on a body's own clock (order 89): `k` times the world's, less the share of a step's gravity a step at the
 * world's pace put in, so that his steps trace the very arc the world's steps traced, in space (within hundredths of a pixel).
 */
const clocked = (f: Feel, k: number, vy: number) => vy * k - ((k - 1) * (vy < 0 ? f.jump.gravityUp : f.jump.gravityDown)) / (2 * k);

/** Throws the body up at `speed` (a trampoline, a sheep) and refills the jump in the air. */
export function bounce(b: Body, speed: number) {
  const k = feelOf(b).clock;
  b.vy = k ? clocked(feelOf(b), k, -speed) : -speed;
  b.onGround = false;
  b.coyote = 0;
  b.airJumps = 1;
  b.cutReady = false;
  b.thrown = k ? "own" : true;
}

/**
 * Moving ground near the body this step: a one-way ledge `w` wide whose top left is at (x, y) after
 * this step's move, having moved by (dx, dy) in it. A ledge that is only sometimes there is one
 * with no move, passed only while it is there.
 */
export interface Carrier {
  x: number;
  y: number;
  w: number;
  dx: number;
  dy: number;
  /** Solid from below as well, this many pixels thick: he bumps his head on its underside. */
  under?: number;
}

/** What else holds the body this step, beyond the world's tiles. */
export interface Extra {
  carriers?: readonly Carrier[];
  /** The ground under his feet (centre x, feet y) when it is not plain ground: ice, an inrun, a belt. Null for plain ground. */
  surfaceAt?(x: number, y: number): Surface | null;
  /** A zone's push this step (see zone.ts): across, it moves him as moving ground does; down (+) or up, it adds to his falling speed. */
  push?: { x: number; y: number } | null;
}

/**
 * Throws the body: a cannon (up and sideways) or a drum (straight up). Thrown sideways, it keeps its
 * speed until it lands, even past a run, and the keys only lean on it.
 */
export function launch(b: Body, vx: number, vy: number) {
  // On his own clock (order 89), the throw's speeds times the clock: the same arc, sooner run through.
  const k = feelOf(b).clock;
  b.vx = k ? vx * k : vx;
  b.vy = k ? clocked(feelOf(b), k, vy) : vy;
  b.onGround = false;
  b.coyote = 0;
  b.buffer = 0;
  b.cutReady = false;
  b.airJumps = 1;
  b.launched = vx !== 0;
  b.thrown = k ? "own" : true;
}

/** One physics step at 60 steps per second. `extra` adds moving ground; without it nothing changes. */
export function stepBody(b: Body, intent: Intent, world: World, abilities?: Abilities, extra?: Extra): StepResult {
  const feel = feelOf(b);
  const { move: MOVE, jump: JUMP, launch: LAUNCH } = feel;
  const result: StepResult = { jumped: false, landed: 0 };
  const carriers = extra?.carriers;
  // Standing on moving ground: it takes him along before anything else happens.
  if (carriers && b.onGround) ride(b, carriers, world);
  if (b.onGround) b.airJumps = 1;
  // What he stands on as the step begins: plain ground, unless the scene says otherwise.
  const wasOnGround = b.onGround;
  const surface = b.onGround && extra?.surfaceAt ? extra.surfaceAt(b.x + PLAYER.w / 2, b.y + PLAYER.h) : null;

  b.buffer = intent.jumpPressed ? JUMP.bufferSteps : Math.max(0, b.buffer - 1);
  b.coyote = b.onGround ? JUMP.coyoteSteps : Math.max(0, b.coyote - 1);
  if (b.buffer > 0 && b.coyote > 0) {
    // Where the world holds his speed (ground his keys have no grip on, an inrun; or carried along, the sledge), the jump is
    // the world's too: the classic one, so its arc over that ground is where the level put it (order 71).
    b.thrown = b.launched || (!!surface && surface.grip === 0);
    b.vy = -(b.thrown ? CLASSIC.jump : JUMP).speed;
    b.buffer = 0;
    b.coyote = 0;
    b.onGround = false;
    b.cutReady = true;
    result.jumped = true;
  } else if (abilities?.doubleJump && intent.jumpPressed && !b.onGround && b.coyote === 0 && b.airJumps > 0) {
    // The extra jump in the air, the same height as the first.
    b.vy = -JUMP.speed;
    b.airJumps--;
    b.buffer = 0;
    b.cutReady = true;
    result.jumped = true;
    b.thrown = false;
  }
  // Letting go early gives a short hop.
  if (b.cutReady && b.vy < 0 && !intent.jumpHeld) {
    b.vy *= JUMP.cut;
    b.cutReady = false;
  }
  if (b.vy >= 0) b.cutReady = false;

  const dir = (intent.right ? 1 : 0) - (intent.left ? 1 : 0);
  if (dir !== 0) b.facing = dir > 0 ? 1 : -1;
  // Sent up by the world, he falls as the classic body fell and goes across no faster than it could: the flight covers what it
  // always covered; his keys still answer as his own body's do. On his own clock (order 89, `"own"`), by his own numbers.
  const fly = b.thrown === true ? CLASSIC : feel;
  const run = fly.move.run;
  if (b.launched) {
    // Thrown: the keys lean on the flight, but never speed it past what it has, or a run.
    const v = b.vx + dir * LAUNCH.steer;
    if (Math.abs(v) <= Math.max(Math.abs(b.vx), run)) b.vx = v;
  } else if (surface && b.onGround) {
    b.vx = surfaceSpeed(b.vx, dir, surface, MOVE);
  } else {
    const target = dir * run;
    // The step of a jump the world holds (off an inrun) is steered as the classic body's was: its arc is the classic one's.
    const accel = b.onGround ? (dir ? MOVE.accel : MOVE.decel) : (result.jumped ? fly : feel).move.airAccel;
    b.vx = b.vx < target ? Math.min(target, b.vx + accel) : Math.max(target, b.vx - accel);
  }
  const fall = fly.jump;
  const g = b.vy < 0 ? fall.gravityUp : fall.gravityDown;
  // Near the top of a jump of his own with the jump held, a hang to aim the landing by (order 89): not in a throw, nor off an edge.
  const apex = feel.apex;
  b.vy = Math.min(fall.maxFall, b.vy + (apex && !b.thrown && !b.coyote && intent.jumpHeld && Math.abs(b.vy) < apex.below ? g * apex.gravity : g));
  const push = extra?.push;
  if (push && push.y) b.vy = Math.max(-fall.speed, Math.min(fall.maxFall, b.vy + push.y));

  const x0 = b.x;
  const dx = b.vx;
  moveX(b, dx, world);
  // Falling past a ledge he moves toward, his feet a pixel or two under its top: onto it (order 89), if he has been as high as its top.
  if (feel.ledge && !b.onGround && b.vy >= 0 && dx) round(b, x0, dx, world, feel.ledge, 0);
  if (push && push.x) moveX(b, push.x, world, true);
  result.landed = moveY(b, b.vy, world, carriers, feel.corner);
  // Off the ground faster than he can run (the lip of an inrun; `keepsSpeed` in surface.ts): the speed is kept in the air, as after a throw.
  if (wasOnGround && !b.onGround && Math.abs(b.vx) > MOVE.run + 1e-9) {
    b.launched = true;
    // Carried off it by the ground's speed, the flight is the world's (a jump there is the world's already, above).
    b.thrown = true;
  }
  if (b.launched && b.onGround) b.launched = false;
  if (b.onGround) b.thrown = false;
  if (feel.ledge || feel.corner) b.peak = b.onGround ? b.y : Math.min(b.peak ?? b.y, b.y);
  return result;
}

/**
 * One step of a dash: level flight at `speed` the way `dir` points, stopped by walls. Going up a
 * slope it rises onto it, so he never ends a dash inside a ramp. Returns false when a wall stopped him.
 * Gravity waits until the dash is over; the caller counts its steps.
 */
export function dashStep(b: Body, dir: 1 | -1, speed: number, world: World): boolean {
  const x0 = b.x;
  b.vx = dir * speed;
  b.vy = 0;
  b.onGround = false;
  b.coyote = 0;
  b.cutReady = false;
  b.launched = false;
  b.thrown = false;
  moveX(b, b.vx, world);
  // A corner clipped at his feet or his head: over it or under it, and the dash goes on (order 89).
  const corner = feelOf(b).corner;
  if (corner) round(b, x0, dir * speed, world, corner, corner);
  const ramp = world.rampAt(b.x + PLAYER.w / 2);
  if (ramp !== null && ramp < b.y + PLAYER.h && b.y + PLAYER.h - ramp <= speed * 2 + 1) {
    b.y = ramp - PLAYER.h;
    b.onGround = true;
  }
  return Math.abs(b.x - x0) >= speed - 0.01;
}

/** If the body stands on a carrier where it was last step, moves the body with it. */
function ride(b: Body, carriers: readonly Carrier[], world: World) {
  const feet = b.y + PLAYER.h;
  for (const c of carriers) {
    const x0 = c.x - c.dx;
    if (Math.abs(feet - (c.y - c.dy)) > 0.01 || b.x + PLAYER.w <= x0 || b.x >= x0 + c.w) continue;
    if (c.dx) moveX(b, c.dx, world, true);
    if (c.dy) {
      b.y += c.dy;
      // Carried up into a ceiling: he stays under it, and the ground rises past him.
      const r = Math.floor(b.y / TILE);
      if (c.dy < 0)
        for (let col = Math.floor(b.x / TILE); col <= Math.floor((b.x + PLAYER.w - 0.01) / TILE); col++)
          if (world.isSolid(col, r)) {
            b.y = (r + 1) * TILE;
            break;
          }
    }
    return;
  }
}

/** Stops a rising body under a carrier that is solid from below, if its head was under it before. */
function bumpCarrier(b: Body, prevTop: number, carriers: readonly Carrier[]) {
  for (const c of carriers) {
    if (!c.under || b.x + PLAYER.w <= c.x || b.x >= c.x + c.w) continue;
    const under = c.y + c.under;
    if (prevTop >= Math.min(under, under - c.dy) - 0.01 && b.y < under && b.y + PLAYER.h > c.y) {
      b.y = under;
      b.vy = 0;
      return;
    }
  }
}

/** Lands a falling body on a carrier whose top it was above, before or after the carrier's move. */
function landOnCarrier(b: Body, prevBottom: number, carriers: readonly Carrier[]) {
  if (b.vy < 0) return;
  const bottom = b.y + PLAYER.h;
  for (const c of carriers) {
    if (b.x + PLAYER.w <= c.x || b.x >= c.x + c.w) continue;
    if (prevBottom <= Math.max(c.y, c.y - c.dy) + 0.01 && bottom >= c.y && (!b.onGround || c.y < bottom)) {
      b.y = c.y - PLAYER.h;
      b.vy = 0;
      b.onGround = true;
      return;
    }
  }
}

/** Moves sideways, stopping at walls and the ends of the world. `carried`: moved by the ground, so his own speed is kept. */
function moveX(b: Body, dx: number, world: World, carried = false) {
  b.x += dx;
  if (b.x < 0) {
    b.x = 0;
    if (!carried) b.vx = 0;
  }
  if (b.x + PLAYER.w > world.width) {
    b.x = world.width - PLAYER.w;
    if (!carried) b.vx = 0;
  }
  const top = Math.floor(b.y / TILE);
  const bottom = Math.floor((b.y + PLAYER.h - 0.01) / TILE);
  if (dx > 0) {
    const c = Math.floor((b.x + PLAYER.w - 0.01) / TILE);
    for (let r = top; r <= bottom; r++)
      if (world.isSolid(c, r)) {
        b.x = c * TILE - PLAYER.w;
        if (!carried) b.vx = 0;
        break;
      }
  } else if (dx < 0) {
    const c = Math.floor(b.x / TILE);
    for (let r = top; r <= bottom; r++)
      if (world.isSolid(c, r)) {
        b.x = (c + 1) * TILE;
        if (!carried) b.vx = 0;
        break;
      }
  }
}

/** True when a body at (x, y) would stand in no solid tile, inside the world, touching nothing that hurts. */
function clear(world: World, x: number, y: number): boolean {
  if (x < 0 || x + PLAYER.w > world.width || world.hurts?.(x, y)) return false;
  for (let r = Math.floor(y / TILE); r <= Math.floor((y + PLAYER.h - 0.01) / TILE); r++)
    for (let c = Math.floor(x / TILE); c <= Math.floor((x + PLAYER.w - 0.01) / TILE); c++) if (world.isSolid(c, r)) return false;
  return true;
}

/**
 * Order 89 (ADR 0071): moved `dx` across from `x0`, his front went into a new column where a tile's corner stands no more than `up`
 * px over his feet (a ledge, solid or one-way) or `down` px under his head (solid): he goes over it or under it, if there is room
 * there, and on across. A one-way ledge counts only from the side: one he is under or in already is no ledge to him. Over a ledge
 * only if his feet have been as high as its top since he left the ground (`peak`): never higher than he went.
 */
function round(b: Body, x0: number, dx: number, world: World, up: number, down: number) {
  const front = (x: number) => Math.floor((dx > 0 ? x + PLAYER.w - 0.01 : x) / TILE);
  const c = front(x0 + dx);
  if (c === front(x0)) return;
  const r = Math.floor((b.y + PLAYER.h - 0.01) / TILE);
  const top = Math.floor(b.y / TILE);
  const ledge = world.isSolid(c, r) || (world.isOneWay(c, r) && !world.isOneWay(front(x0), r));
  const over = b.y + PLAYER.h - r * TILE <= up && ledge && r * TILE - PLAYER.h >= (b.peak ?? b.y) - 1e-6;
  const y = over ? r * TILE - PLAYER.h : (top + 1) * TILE - b.y <= down && world.isSolid(c, top) ? (top + 1) * TILE : null;
  if (y === null || !clear(world, x0, y) || !clear(world, x0 + dx, y)) return;
  b.x = x0;
  b.y = y;
  b.vx = dx;
  moveX(b, dx, world);
}

/** Moves vertically and returns the landing speed, or 0 when the body did not land. `corner`: the snappy body's head-bump correction (order 89). */
function moveY(b: Body, dy: number, world: World, carriers?: readonly Carrier[], corner?: number): number {
  const prevBottom = b.y + PLAYER.h;
  const prevFoot = b.x + PLAYER.w / 2 - b.vx;
  const wasOnGround = b.onGround;
  const fall = b.vy;
  b.y += dy;
  b.onGround = false;

  const left = Math.floor(b.x / TILE);
  const right = Math.floor((b.x + PLAYER.w - 0.01) / TILE);
  if (dy > 0) {
    const r = Math.floor((b.y + PLAYER.h - 0.01) / TILE);
    for (let c = left; c <= right; c++) {
      // Awnings and ledges only hold you when you come down onto them from above.
      if (world.isSolid(c, r) || (world.isOneWay(c, r) && prevBottom <= r * TILE + 0.01)) {
        b.y = r * TILE - PLAYER.h;
        b.vy = 0;
        b.onGround = true;
        break;
      }
    }
  } else if (dy < 0) {
    const r = Math.floor(b.y / TILE);
    // Only the outer few pixels of his head under a ceiling's corner (order 89): slid clear of it, the rise kept, if there is room.
    if (corner && left !== right && world.isSolid(left, r) !== world.isSolid(right, r)) {
      const x = world.isSolid(left, r) ? right * TILE : right * TILE - PLAYER.w;
      if (Math.abs(x - b.x) <= corner && clear(world, x, b.y)) b.x = x;
    }
    for (let c = Math.floor(b.x / TILE); c <= Math.floor((b.x + PLAYER.w - 0.01) / TILE); c++)
      if (world.isSolid(c, r)) {
        b.y = (r + 1) * TILE;
        b.vy = 0;
        break;
      }
    if (carriers) bumpCarrier(b, prevBottom - PLAYER.h, carriers);
  }

  if (carriers) landOnCarrier(b, prevBottom, carriers);

  // Slopes: land on them from above, walk up them, and stick to them on the way down.
  const foot = b.x + PLAYER.w / 2;
  const surface = world.rampAt(foot);
  if (surface !== null) {
    const bottom = b.y + PLAYER.h;
    const prevSurface = world.rampAt(prevFoot) ?? surface;
    const landing = b.vy >= 0 && prevBottom <= prevSurface + 0.5 && bottom >= surface;
    const walkingUp = wasOnGround && bottom >= surface && bottom - surface <= 4;
    const walkingDown = wasOnGround && bottom < surface && surface - bottom <= 3;
    if (landing || walkingUp || walkingDown) {
      b.y = surface - PLAYER.h;
      b.vy = 0;
      b.onGround = true;
    }
  }

  return b.onGround && !wasOnGround ? Math.max(fall, 0.01) : 0;
}
