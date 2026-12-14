import { ASSIST } from "./assist";
import { CLASSIC, DASH, JUMP, LAUNCH, MOVE, type Feel } from "./config";

// The snappy body (order 71, ADR 0059), the viking game's: the classic body (config.ts) with two knobs turned. In a file of its own
// so a page that does not play it does not carry it (the viking page has it with feel's file, which its first scene waits for).
//
// `K` runs time faster: his arcs keep their shape in space and are run through in 1/K of the steps (speeds times K, gravities
// times K squared, the dash's three tiles in 10/K steps). `SNAP` is how much of a full run his keys give or take in one step on firm
// ground, and half that in the air: 0.7 is a full run from rest in two steps, a stop in two, a turn in three, a turn in the air in
// six. "Faster still" is K; "a little less sharp" is SNAP. The world is not his: what it gives him flies as it always did (physics.ts).
const K = 1.25;
const SNAP = 0.7;
const RUN = MOVE.run * K;

// Order 89 (ADR 0071): the rules a player never notices, only misses, in the snappy body alone. CORNER: a head (or a dash) that clips a
// corner by up to 4 px goes round it (Celeste's 4 px). LEDGE: falling past a ledge with the feet up to 3 px under its top, onto it. Neither
// lifts him higher than his feet have been since he left the ground (`Body.peak`: a ledge out of a jump's reach stays out of it, with the
// pole's dash too), nor into anything that hurts (`World.hazards`), nor anywhere a solid tile is.
// APEX: Celeste halves gravity while |vy| < 40 px/s with the jump held, a window of 40 / 900 s (2.7 steps) of its gravity; the same
// time of the snappy body's rising gravity is 1.08 px a step. The clock is K: what the world throws, run K times faster too.
const CORNER = 4;
const LEDGE = 3;
const APEX = { below: (40 / 900) * 60 * JUMP.gravityUp * K * K, gravity: 0.5 };
// Order 92 (ADR 0074): the viking page's shield, a stance he can leave. LEAVE: a jump or a dash pressed while it comes up or is up drops
// it and is made at once (Silksong's needle and Hollow Knight's focus: nothing that holds him swallows a jump). SWING: turned while it is
// up, it comes round in 3 steps, half a raise from nothing (6).
const LEAVE = true;
const SWING = 3;

/** The snappy body: the classic one with time run K times faster and his keys answered at once. */
export const SNAPPY: Feel = {
  name: "snappy",
  move: { run: RUN, accel: RUN * SNAP, decel: RUN * SNAP, airAccel: (RUN * SNAP) / 2 },
  jump: { ...JUMP, speed: JUMP.speed * K, gravityUp: JUMP.gravityUp * K * K, gravityDown: JUMP.gravityDown * K * K, maxFall: JUMP.maxFall * K, bufferSteps: 8 },
  launch: { steer: LAUNCH.steer * K },
  dash: { speed: DASH.speed * K, steps: DASH.steps / K },
  corner: CORNER,
  ledge: LEDGE,
  apex: APEX,
  clock: K,
  leave: LEAVE,
  swing: SWING,
  assist: ASSIST
};

/**
 * Order 89's rules and order 92's, each one off by its name (`?debug&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0`, `&leave=0`, `&swing=0`):
 * with all six off, the snappy body as it was before order 89.
 */
export const RULES = ["corner", "ledge", "apex", "clock", "leave", "swing"] as const;
export const without = (f: Feel, off: readonly string[]): Feel => Object.fromEntries(Object.entries(f).filter(([k]) => !off.includes(k))) as unknown as Feel;

/** The bodies by name, for an address, a stored choice or a tool. */
export const FEELS: Record<Feel["name"], Feel> = { classic: CLASSIC, snappy: SNAPPY };
