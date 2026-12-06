import { answer } from "./workers";
import { warningJob, type WarningJob } from "./warning.walk";

// One scene's part of `render/warning.test.ts` (order 68), in a worker: its views walked by day (what he meets, the scenery, the lights,
// the far layers' colours), or its far layers under every sky, drawn off the suite's thread.

answer<WarningJob, unknown>(warningJob);
