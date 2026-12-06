import { walkLevel } from "./framewalk";

// One level's walk of `game/frame.test.ts` (order 65), in a worker of its own: the levels side by side, and the walk as fast as alone.

declare const self: Worker;

self.onmessage = async (e: MessageEvent<{ id: string }>) => {
  const { id } = e.data;
  try {
    self.postMessage(await walkLevel(id));
  } catch (err) {
    self.postMessage({ id, error: String((err as Error)?.stack ?? err) });
  }
};
