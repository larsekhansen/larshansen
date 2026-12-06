import type { Move } from "../game/bot";
import { loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { ENCORE_ROUTE } from "../levels/routes/encore";
// The textured set and the props kit draw the street as the page does once feel's file has come (Langkaia's hooks too).
import "../render/feel";
import "./ground";
import "./props";
import { quietOf } from "./quiet";

// One level's quietest stretch (order 66, `alive/quiet.ts`), for `answers.test.ts`, in a worker of its own: the count draws the whole
// level through stand-in canvases, and drawn on the suite's own thread such a walk leaves the files after it slower (orders 56, 65).

declare const self: Worker;

const routeOf = (id: string): Move[] => (id === "encore" ? ENCORE_ROUTE : (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);

self.onmessage = async (e: MessageEvent<{ name: string }>) => {
  const { name } = e.data;
  const q = quietOf(await loadLevel(name), routeOf(name));
  self.postMessage({ name, walk: q.walk, longest: q.longest, alive: [...q.alive].map(([c, why]) => [c, [...why]]) });
};
