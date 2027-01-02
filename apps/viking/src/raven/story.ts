// What of the story has been told in this browser (order 150, ADR 0137): the scenes by their names in `docs/games/story/script.json`, kept apart from
// the runes and the levels, so an old save has its runes and not the story, and whoever starts over has it told again.

export const STORY_KEY = "viking.story";
/** That it has been over once, and was begun again (order 158, ADR 0161): it stays, whatever is told after it. */
export const AGAIN_KEY = "viking.again";
/** The first page (`page/first.ts`, which writes it itself: it comes before any of this). */
const OPENING = "opening";
/** What else has been told and nothing more: the way in on the map, and Loki on the quay (`render/wayin.ts`, `alive/quay.ts`). */
const TOLD_TOO = ["viking.told", "viking.quay"] as const;

/**
 * The levels where he has something to say, by the scene's name in the script, which is the level's own (order 151). `call`: it grows out of his
 * call at the first flag, and its first line is the call. `once` (order 153): it is not a talk, it happens (`once.ts`); take the word out here and the
 * level is as it always was. A new talk: its lines (`words.ts`), its faces (`acts.ts`), both in `scenes.ts`, and here.
 * `passing` (order 156): it is said as the level begins, small, by his bill, and nobody is stopped for it (`word.ts`).
 * (In Gamle Oslo, `nabolaget`, he is stopped and talked to, order 154: `again.ts`.)
 * A level may have more than one (order 155): `bygdoy/bench` is another talk in `bygdoy`, and each is told by itself. At the rune it is the level's own that is said.
 */
export const TALKS: Readonly<Record<string, "stands" | "call" | "once" | "passing">> = { langkaia: "stands", slottet: "call", nordmarka: "stands", stortinget: "stands", ekeberg: "once", nabolaget: "once", encore: "once", "bygdoy/bench": "stands", bygdoy: "stands", vigelandsparken: "stands", korketrekkeren: "stands", ostensjovannet: "stands", bjorvika: "stands", gamlebyen: "passing", "gamlebyen/bench": "stands" };
/** What must have been told before there is anything of him in a level: till then it is as if nobody knew of it (order 154). */
const AFTER: Readonly<Record<string, string>> = { nabolaget: "ekeberg", encore: "nabolaget", bygdoy: "nabolaget", vigelandsparken: "nabolaget", korketrekkeren: "nabolaget", ostensjovannet: "nabolaget", bjorvika: "nabolaget", gamlebyen: "nabolaget" };
/** Where he calls for the last time (order 155, ADR 0149): told of that, he calls from no first flag. */
const LAST_CALL = "bygdoy";
const levelOf = (scene: string) => scene.split("/")[0];
/** What there is to tell in a level, by name, in the order it is come to. */
export const talksOf = (level: string) => Object.keys(TALKS).filter((scene) => levelOf(scene) === level);

/** Told on this page, where nothing can be kept, and under `?debug`, where nothing is. */
const here = new Set<string>();
/** Begun again on this page, the same (exported for the tests). */
export const again = { begun: false };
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
  const past = (level: string): boolean => !!AFTER[level] && (AFTER[level] === scene || past(AFTER[level]));
  return (q.has("quill") && scene !== LAST_CALL) || (q.has("talk") && past(q.get("level") ?? "")) || (q.has("new") && (q.get("cleared") ?? "").split(",").includes(scene));
};
/** This scene is to be told now: it has not been, and what comes before it has. */
export const untold = (scene: string) => !!TALKS[scene] && !told(scene) && (!AFTER[levelOf(scene)] || happened(AFTER[levelOf(scene)]));
/** It is the second telling, or a later one: somebody has come home once, and the raven who is looking for him does not know it. `?debug&again`: as in that. */
export function retold(): boolean {
  if (again.begun) return true;
  if (debugging()) return new URLSearchParams(location.search).has("again");
  try {
    return localStorage.getItem(AGAIN_KEY) === "1";
  } catch {
    return false;
  }
}
/**
 * The story from the beginning (order 158): what has been told is untold, all but its first page, which whoever asks for it has just had. Nothing that has been won is
 * in what it takes away: runes, times, coins, what he can do and what he wears are in keys of their own, and this knows none of them.
 */
export function retell() {
  here.clear();
  again.begun = true;
  if (debugging()) return;
  here.add(OPENING);
  try {
    localStorage.setItem(AGAIN_KEY, "1");
    localStorage.setItem(STORY_KEY, JSON.stringify([OPENING]));
    for (const key of TOLD_TOO) localStorage.removeItem(key);
  } catch {
    // for this visit only
  }
}

/** It has been told to whoever plays; under `?debug`, where all counts as told for the levels' sake, only if the address says so. */
export const happened = (scene: string) => here.has(scene) || (debugging() ? !again.begun && before(scene) : told(scene));
/** Whether there is anything of him in a level: not where what comes before it has not been told. */
export const along = (level: string) => !AFTER[level] || (debugging() && !again.begun && !asNew()) || happened(AFTER[level]);
/** The feather is in his belt: from Ekeberg on, wherever he is (order 154, ADR 0146). He keeps it; when it is over it stirs. */
export const feathered = () => happened("ekeberg");
/** There is a game on the benches (order 155, `alive/rests.ts`): on line 2, which comes after Gamle Oslo. */
export const boarded = (level: string) => level !== "encore" && AFTER[level] === "nabolaget" && happened("nabolaget");
/** They have gone home (order 157, ADR 0159): nobody is missing any more, and nothing in the game is to go on saying so. */
export const over = () => happened("encore");
/** He has called into the feather, and got no answer; till it is over. */
export const calledOut = () => happened(LAST_CALL) && !over();

export function told(scene: string): boolean {
  if (here.has(scene)) return true;
  // (`&new` with `encore` among what is cleared: to somebody who has had all of it.)
  if (debugging()) return !again.begun && (!asNew() || (scene === "encore" && before(scene)));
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
