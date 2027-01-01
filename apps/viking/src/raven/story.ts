// What of the story has been told in this browser (order 150, ADR 0137): the scenes by their names in `docs/games/story/script.json`, kept apart from
// the runes and the levels, so an old save has its runes and not the story, and whoever starts over has it told again.

export const STORY_KEY = "viking.story";

/**
 * The levels where he has something to say, by the scene's name in the script, which is the level's own (order 151). `call`: it grows out of his
 * call at the first flag, and its first line is the call. `once` (order 153): it is not a talk, it happens (`once.ts`); take the word out here and the
 * level is as it always was. A new talk: its lines (`words.ts`), its faces (`acts.ts`), both in `scenes.ts`, and here.
 * (In Gamle Oslo, `nabolaget`, he is stopped and talked to, order 154: `again.ts`.)
 */
export const TALKS: Readonly<Record<string, "stands" | "call" | "once">> = { langkaia: "stands", slottet: "call", nordmarka: "stands", stortinget: "stands", ekeberg: "once", nabolaget: "once" };
/** What must have been told before it: till then the level is as if nobody knew of it (order 154). */
const AFTER: Readonly<Record<string, string>> = { nabolaget: "ekeberg" };

/** Told on this page, where nothing can be kept, and under `?debug`, where nothing is. */
const here = new Set<string>();
const debugging = () => typeof location !== "undefined" && new URLSearchParams(location.search).has("debug");
/** `?debug&new`: as to somebody who has never been here, whatever is kept, and nothing is remembered of it. `?debug&talk`: only this untold, without Loki on the quay first. */
export const asNew = () => {
  if (typeof location === "undefined") return false;
  const q = new URLSearchParams(location.search);
  return q.has("debug") && (q.has("new") || q.has("talk"));
};

/** Under `?debug`, whether the story had come past `scene` already: with `&talk` all that comes before the level of the address, with `&new` what it has in `cleared`; `&quill` (`&feather` is the second jump). */
const before = (scene: string) => {
  const q = new URLSearchParams(location.search);
  return q.has("quill") || (q.has("talk") && AFTER[q.get("level") ?? ""] === scene) || (q.has("new") && (q.get("cleared") ?? "").split(",").includes(scene));
};
/** This scene is to be told now: it has not been, and what comes before it has. */
export const untold = (scene: string) => !!TALKS[scene] && !told(scene) && (!AFTER[scene] || happened(AFTER[scene]));
/** It has been told to whoever plays; under `?debug`, where all counts as told for the levels' sake, only if the address says so. */
export const happened = (scene: string) => here.has(scene) || (debugging() ? before(scene) : told(scene));
/** Whether there is anything of him in a level: not where what comes before it has not been told. */
export const along = (scene: string) => !AFTER[scene] || (debugging() && !asNew()) || happened(AFTER[scene]);
/** The feather is in his belt: from Ekeberg on, wherever he is, till the wind comes back (order 154, ADR 0146). */
export const feathered = () => happened("ekeberg");

export function told(scene: string): boolean {
  if (here.has(scene)) return true;
  if (debugging()) return !asNew();
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(STORY_KEY) ?? "[]");
    return Array.isArray(kept) && kept.includes(scene);
  } catch {
    // Nothing can be read: it is told once on this page.
    return false;
  }
}
export function tell(scene: string) {
  here.add(scene);
  if (debugging()) return;
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(STORY_KEY) ?? "[]");
    localStorage.setItem(STORY_KEY, JSON.stringify([...new Set([...(Array.isArray(kept) ? kept : []), scene])]));
  } catch {
    // for this visit only
  }
}
