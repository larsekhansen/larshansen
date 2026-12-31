// What of the story has been told in this browser (order 150, ADR 0137): the scenes by their names in `docs/games/story/script.json`, kept apart from
// the runes and the levels, so an old save has its runes and not the story, and whoever starts over has it told again.

export const STORY_KEY = "viking.story";

/** Told on this page, where nothing can be kept, and under `?debug`, where nothing is. */
const here = new Set<string>();
const debugging = () => typeof location !== "undefined" && new URLSearchParams(location.search).has("debug");
/** `?debug&new`: as to somebody who has never been here, whatever is kept, and nothing is remembered of it. `?debug&talk`: only this untold, without Loki on the quay first. */
export const asNew = () => {
  if (typeof location === "undefined") return false;
  const q = new URLSearchParams(location.search);
  return q.has("debug") && (q.has("new") || q.has("talk"));
};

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
/** Started over: told again. */
export const forgetStory = () => here.clear();
