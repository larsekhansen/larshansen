import type { Feel } from "@larshansen/pixelkit/config";
import { FEELS } from "@larshansen/pixelkit/snappy";
import { LEVELS, searchLevel, searchPart } from "./reachlevel";

// A level's reach search in a worker of its own, so the tests can search the levels side by side (`reachlevel.ts` says what
// is searched). Asked for a part (order 35), only that search of the level (`partsOf`); otherwise all of them. Asked for a body by
// name (order 71), with that body; the classic one otherwise.

declare const self: Worker;

self.onmessage = (e: MessageEvent<{ id: string; pole: boolean; part?: number; feel?: Feel["name"] }>) => {
  const { id, pole, part } = e.data;
  const feel = e.data.feel ? FEELS[e.data.feel] : undefined;
  self.postMessage(part === undefined ? searchLevel(id, pole, feel) : { id, part, ...searchPart(LEVELS[id], pole, part, feel) });
};
