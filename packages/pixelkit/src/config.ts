import type { Assist } from "./assist";
import type { Body, Carrier, World } from "./physics";

// Tuning for the game. Distances are world pixels, speeds are per physics step,
// and physics always runs at 60 steps per second, whatever the screen's refresh rate.

export const TILE = 16;
export const STEPS_PER_SECOND = 60;
export const STEP_MS = 1000 / STEPS_PER_SECOND;

export const PLAYER = { w: 10, h: 14 };

// The body's numbers (ADR 0003; two bodies since order 71, ADR 0059). `MOVE`, `JUMP`, `LAUNCH` and `DASH` are the classic body,
// the front page's and the maze's, exactly as they always were; a body plays the numbers it carries (`Body.feel` in physics.ts),
// and one that carries none plays these. They stay exported for what reads them outside play (docs, tools).

export const MOVE = {
  run: 1.6, // top speed
  accel: 0.22, // on the ground, pressing a direction
  decel: 0.32, // on the ground, letting go
  airAccel: 0.14
};

export const JUMP = {
  speed: 5, // upward speed at take-off, about 46 px high when held
  gravityUp: 0.26,
  gravityDown: 0.42,
  cut: 0.45, // share of the speed kept when the key is let go early
  maxFall: 5.5,
  coyoteSteps: 10, // a jump still works this long after walking off an edge (0.17 s; 6 until order 23, ADR 0048)
  bufferSteps: 6 // a jump pressed this long before landing still happens
};

/** A body thrown by a launcher keeps its speed until it lands; the keys only lean on it, this much per step. */
export const LAUNCH = {
  steer: 0.05
};

/** The ski pole's dash: level flight, three tiles in ten steps, once each time he is in the air. Added on top of the run and the jump, which stay as they are. */
export const DASH = {
  speed: 4.8,
  steps: 10
};

/** A body's numbers: its run, its jump, its lean when thrown, its dash. */
export interface Feel {
  name: "classic" | "snappy";
  move: { run: number; accel: number; decel: number; airAccel: number };
  jump: { speed: number; gravityUp: number; gravityDown: number; cut: number; maxFall: number; coyoteSteps: number; bufferSteps: number };
  launch: { steer: number };
  dash: { speed: number; steps: number };
  // Order 89 (ADR 0071): the rules a player never notices, only misses. The classic body has none of them, so it steps as it always did.
  /** A rise that clips a ceiling's corner by no more than this many px is slid clear of it; a dash that clips a corner at its feet or head goes over or under it. */
  corner?: number;
  /** Falling past a ledge he moves toward, his feet no more than this many px under its top: he is put on it. */
  ledge?: number;
  /** Near the top of his own jump (his speed up or down under `below`), with the jump held, gravity times `gravity`. */
  apex?: { below: number; gravity: number };
  /** The world's throws on his own clock: their speeds times this, falling by his own gravity (the arc the same in space, sooner run through). */
  clock?: number;
  // Order 92 (ADR 0074): a held stance he can leave. The kit has no stance of its own; a page that has one (the viking page's shield) reads
  // these from the body, so the classic body's stance holds as it always did.
  /** A jump or a dash pressed in a held stance drops it, and is made in that step. */
  leave?: boolean;
  /** A turn in a held stance that is up brings it round in this many steps, not a whole raise from nothing. */
  swing?: number;
  // Order 97 (ADR 0079): presses kept on the page's own stance and on moving ground, read by the page as `leave` and `swing` are.
  /**
   * A held stance pressed in the air within the jump's keep (`jump.bufferSteps`) of landing, and let go before he lands, is made on landing
   * for this many steps, unless he asks for anything else first.
   */
  tap?: number;
  /** A jump kept through a dash is made from moving ground under his feet as from still ground, in the step after the dash ends. */
  deck?: boolean;
  /**
   * A jump keeps the speed of what it left (order 144, #471, ADR 0123: a trial, which no body has unless a page gives it one): called once a
   * step before he moves across, with what carries near him, the way he steers and whether he stood as the step began (`keep.ts`).
   */
  keep?(b: Body, world: World, carriers: readonly Carrier[] | undefined, dir: number, stood: boolean): void;
  /** The code of the corner and the ledge (`assist.ts`), carried by the body that has them, so the first script, the classic body's, does not. */
  assist?: Assist;
}

/** The classic body: today's numbers, the very objects above, so a tool that changes one (the edge's studies) changes it here too. The snappy body is `snappy.ts`. */
export const CLASSIC: Feel = { name: "classic", move: MOVE, jump: JUMP, launch: LAUNCH, dash: DASH };
