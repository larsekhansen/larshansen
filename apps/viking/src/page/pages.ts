import type { Box } from "./ekeberg";
import { EKEBERG_HEARD, LANE_HEARD, TALK_HEARD, TITLES } from "./heard";
import { QUIET, STANDS, open } from "./lane";
import type { Plays } from "./playing";
import type { Job, Painted } from "./painter";
import { TALK, type Words } from "./said";
import type { Opens } from "./turning";
import { OVER_LEVEL } from "./turns";

// The pages there are over a level (orders 153 and 154), as `over.ts` turns them: how many pictures, what each is to one who hears it, and who paints them.

export interface Pages {
  title: Words;
  /** The pictures he turns, by name. */
  ids: readonly string[];
  /** What a screen reader is given with picture `n`; -1 the one before anybody speaks. */
  heard(n: number): Words;
  opens?: Opens;
  /** A way pressed anew leaves it, as walking on leaves a talk; not before the first line has stood. */
  walks?: true;
  /** Where it snows in front of picture `n`. */
  snow?(size: { w: number; h: number }, n: number): Box;
  /** It goes on by itself, and is played rather than turned (order 157, `playing.ts`): who keeps the time of it, its pictures and its button. */
  plays?: Plays;
  worker(): Worker;
  /** The same without a worker, a picture at a time. */
  alone(): Promise<{ paintPage(job: Job): Generator<Painted> }>;
}
const steps = (ms: number) => Math.round((ms * 60) / 1000);

export const ON_EKEBERG: Pages = {
  title: TITLES.ekeberg,
  ids: OVER_LEVEL,
  heard: (n) => EKEBERG_HEARD[OVER_LEVEL[n]],
  worker: () => new Worker(new URL("./painter.ts", import.meta.url), { type: "module" }),
  alone: () => import("./painter")
};
export const IN_THE_LANE: Pages = {
  title: TITLES.again,
  ids: TALK.map((_, n) => `line ${n + 1}`),
  heard: (n) => (n < 0 ? LANE_HEARD : TALK_HEARD[n]),
  opens: { quiet: steps(QUIET), stands: steps(STANDS) },
  walks: true,
  snow: open,
  worker: () => new Worker(new URL("./lanepainter.ts", import.meta.url), { type: "module" }),
  alone: () => import("./lanepainter")
};
