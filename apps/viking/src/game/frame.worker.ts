import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { walkLevel } from "./framewalk";

// One level's walk of `game/frame.test.ts` (order 65), in a worker of its own: the levels side by side, and the walk as fast as alone.
// `id` is a level's, or `<level>:snappy` for its walk with the snappy body on its own route (order 75).

declare const self: Worker;

self.onmessage = async (e: MessageEvent<{ id: string }>) => {
  const { id } = e.data;
  const [level, body] = id.split(":");
  try {
    self.postMessage({ ...(await walkLevel(level, body === "snappy" ? SNAPPY : undefined)), id });
  } catch (err) {
    self.postMessage({ id, error: String((err as Error)?.stack ?? err) });
  }
};
