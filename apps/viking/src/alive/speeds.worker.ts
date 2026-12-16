import { loadLevel } from "../levels/index";
import { SCREENS, countSpeeds, routeAt, tally } from "./speedcount";

// One level's speeds on its side and upright (order 103, `alive/speeds.test.ts`), in a worker of its own: the levels side by side.

declare const self: Worker;

self.onmessage = async (e: MessageEvent<{ id: string }>) => {
  const { id } = e.data;
  const def = await loadLevel(id);
  const { play, at } = routeAt(id, def);
  const out: Record<string, { anywhere: (number | string)[]; most: (number | string)[]; sky: (number | string)[]; places: number; seen: [number | string, number][] }> = {};
  for (const s of SCREENS) {
    const c = countSpeeds(id, def, play, at, s.w, s.h);
    out[s.name] = { ...tally(c), sky: [...c.sky], places: c.places, seen: [...c.seen] };
  }
  self.postMessage({ id, ...out });
};
