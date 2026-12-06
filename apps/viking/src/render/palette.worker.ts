import { answer } from "./workers";
import { paletteJob, type PaletteJob } from "./palette.walk";

// One level's part of `render/palette.test.ts` (order 68), in a worker: its enemies along its route, or what it paints by day, drawn
// off the suite's thread.

answer<PaletteJob, unknown>(paletteJob);
