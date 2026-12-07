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

/** A body's numbers: its run, its jump, its lean when thrown, its dash. `k` is how much faster than the classic body it runs its arcs through. */
export interface Feel {
  name: "classic" | "snappy";
  k: number;
  move: { run: number; accel: number; decel: number; airAccel: number };
  jump: { speed: number; gravityUp: number; gravityDown: number; cut: number; maxFall: number; coyoteSteps: number; bufferSteps: number };
  launch: { steer: number };
  dash: { speed: number; steps: number };
}

/** The classic body: today's numbers, the very objects above, so a tool that changes one (the edge's studies) changes it here too. */
export const CLASSIC: Feel = { name: "classic", k: 1, move: MOVE, jump: JUMP, launch: LAUNCH, dash: DASH };

// The snappy body (order 71, ADR 0059), the viking game's: two knobs. `K` runs time faster, so his arcs keep their shape in space
// and are run through in 1/K of the steps (speeds times K, gravities times K squared). `SNAP` is how much of a full run his keys
// give or take in one step on firm ground (half that in the air): 0.7 is a full run from rest in two steps, a stop in two, a turn
// in three, and a turn in the air in six. "Faster still" is K; "a little less sharp" is SNAP.
const K = 1.25;
const SNAP = 0.7;
const RUN = MOVE.run * K;

/** The snappy body: the classic one with time run K times faster and his keys answered at once. */
export const SNAPPY: Feel = {
  name: "snappy",
  k: K,
  move: { run: RUN, accel: RUN * SNAP, decel: RUN * SNAP, airAccel: (RUN * SNAP) / 2 },
  jump: {
    speed: JUMP.speed * K,
    gravityUp: JUMP.gravityUp * K * K,
    gravityDown: JUMP.gravityDown * K * K,
    cut: JUMP.cut,
    maxFall: JUMP.maxFall * K,
    coyoteSteps: JUMP.coyoteSteps,
    bufferSteps: 8
  },
  launch: { steer: LAUNCH.steer * K },
  dash: { speed: DASH.speed * K, steps: DASH.steps / K }
};

/** The bodies by name, for an address or a stored choice. */
export const FEELS: Record<Feel["name"], Feel> = { classic: CLASSIC, snappy: SNAPPY };
