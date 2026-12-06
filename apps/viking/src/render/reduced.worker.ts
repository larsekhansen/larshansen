import { answer } from "./workers";
import { reducedJob, type ReducedJob } from "./reduced.walk";

// One part of `render/reduced.test.ts` for one scene (order 68), in a worker: what the test draws and records, off the suite's thread.

answer<ReducedJob, unknown>(reducedJob);
