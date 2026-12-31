import type { Lang } from "../page/said";

// The lines of the talks in the levels (order 150), as `docs/games/story/script.json` has them, to the letter (`talk.test.ts` holds them there): scene
// `langkaia`. Kept apart from the faces, so the page can read them out while the faces are painted.

export interface Line {
  who: "raven" | "viking";
  said: Readonly<Record<Lang, string>>;
}
export const FIRST: readonly Line[] = [
  { who: "raven", said: { nb: "Broren min kom ikke hjem i går.", en: "My brother didn't come home last night." } },
  { who: "viking", said: { nb: "Hm?", en: "Hm?" } },
  { who: "raven", said: { nb: "Det hender.", en: "It happens." } },
  { who: "raven", said: { nb: "Men nå er Loke i byen.", en: "But Loki's in town." } },
  { who: "raven", said: { nb: "Broren min elsker sånt.", en: "My brother can't resist." } },
  { who: "raven", said: { nb: "Vi må hente ham.", en: "We have to fetch him." } }
];
/** Who says it, for one who hears the page read out. The viking does not know the bird's name, so nor does the page. */
export const WHO = { raven: { nb: "Ravnen", en: "The raven" }, viking: { nb: "Vikingen", en: "The viking" } } as const;
