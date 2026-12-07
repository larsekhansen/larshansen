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

/** The snappy body: the classic one with time run K times faster and his keys answered at once. */
export const SNAPPY: Feel = {
  name: "snappy",
  move: { run: RUN, accel: RUN * SNAP, decel: RUN * SNAP, airAccel: (RUN * SNAP) / 2 },
  jump: { ...JUMP, speed: JUMP.speed * K, gravityUp: JUMP.gravityUp * K * K, gravityDown: JUMP.gravityDown * K * K, maxFall: JUMP.maxFall * K, bufferSteps: 8 },
  launch: { steer: LAUNCH.steer * K },
  dash: { speed: DASH.speed * K, steps: DASH.steps / K }
};

/** The bodies by name, for an address, a stored choice or a tool. */
export const FEELS: Record<Feel["name"], Feel> = { classic: CLASSIC, snappy: SNAPPY };
