import type { Lang } from "../page/said";

// The lines of the talks in the levels (order 150), as `docs/games/story/script.json` has them, to the letter (`talk.test.ts` holds them there).
// Kept apart from the faces, so the page can read them out while the faces are painted.

export interface Line {
  /** `speaker`: a loudspeaker in the level (order 152): it has a balloon and no face. */
  who: "raven" | "viking" | "speaker" | "loki";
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
/** At Slottet's first flag (order 151). The first line is the call itself: whoever stands by him then has heard it, and the talk goes on from the second. */
export const WIND: readonly Line[] = [
  { who: "raven", said: { nb: "Vindr!", en: "Vindr!" } },
  { who: "raven", said: { nb: "Da skal han svare «Váfuðr».", en: "And he answers \"Váfuðr\"." } },
  { who: "raven", said: { nb: "Samme vind. Finere ord.", en: "Same wind. Posher word." } }
];
/** Nordmarka, by the fire (order 152). */
export const FIRE: readonly Line[] = [
  { who: "raven", said: { nb: "Broren min ser ti trekk framover.", en: "My brother sees ten moves ahead." } },
  { who: "raven", said: { nb: "Det ellevte er som regel en vegg.", en: "The eleventh is usually a wall." } },
  { who: "viking", said: { nb: "Hm?", en: "Hm?" } },
  { who: "raven", said: { nb: "«Følg med», sa han. Og fløy rett i Akershus festning.", en: "\"Keep up,\" he said. And flew straight into Akershus Fortress." } },
  { who: "raven", said: { nb: "Han lo hele veien hjem.", en: "He laughed all the way home." } },
  { who: "raven", said: { nb: "Jeg bar ham.", en: "I was carrying him." } }
];
/** Stortinget (order 152): what comes after his call, which is heard in the level. The loudspeaker has said it there once already, and says it again: a line that answers nothing is no answer. */
export const ANSWERED: readonly Line[] = [
  { who: "speaker", said: { nb: "Æpir!", en: "Æpir!" } },
  { who: "raven", said: { nb: "Nei. Det sier bare jotner.", en: "No. Only giants say that." } }
];
/** Bygdøy, by the bench with the board on it (order 155). */
export const GAME: readonly Line[] = [
  { who: "raven", said: { nb: "Vi var midt i et parti.", en: "We were in the middle of a game." } },
  { who: "raven", said: { nb: "Kongen skal ut i hjørnet. Han mener kanten er nok.", en: "The king has to reach a corner. He says the edge will do." } },
  { who: "raven", said: { nb: "Idiot.", en: "Idiot." } }
];
/** And by the ship (order 155): what he says into the feather, and when nobody has answered. */
export const NOBODY: readonly Line[] = [
  { who: "raven", said: { nb: "Vindr.", en: "Vindr." } },
  { who: "raven", said: { nb: "Det pleier å virke.", en: "It usually works." } },
  { who: "raven", said: { nb: "Han hører dårlig når han er død.", en: "His hearing goes when he's dead." } }
];
/** Korketrekkeren, on the sledge (order 155). */
export const ASKED: readonly Line[] = [
  { who: "raven", said: { nb: "Jeg spurte ham en gang hvorfor.", en: "I asked him why once." } },
  { who: "raven", said: { nb: "Han sa at det var onsdag.", en: "He said it was Wednesday." } }
];
/** Vigelandsparken, among the people of bronze (order 155). */
export const PLEASANT: readonly Line[] = [
  { who: "raven", said: { nb: "En gang husket jeg ham feil.", en: "I remembered him wrong once." } },
  { who: "raven", said: { nb: "Han ble forsiktig. Veldig hyggelig.", en: "He came back careful. Very pleasant." } },
  { who: "raven", said: { nb: "Jeg måtte begynne på nytt.", en: "I had to start again." } }
];
/** Østensjøvannet, by the water (order 156). What the viking asks first has no words. */
export const SCREAM: readonly Line[] = [
  { who: "raven", said: { nb: "Skriket? Man blir vant til det.", en: "The scream? You get used to it." } },
  { who: "raven", said: { nb: "Nei.", en: "Nei." } }
];
/** Bjørvika, high up in the cranes (order 156). */
export const FETCHED: readonly Line[] = [
  { who: "raven", said: { nb: "Jeg kunne ha holdt nebbet.", en: "I could have kept quiet." } },
  { who: "raven", said: { nb: "Og hvem skulle ha hentet meg?", en: "And who would have fetched me?" } }
];
/** Gamlebyen, by the bench with the same board (order 156). What he says as the level begins is `OR_MAYBE` in `word.ts`. */
export const ONCE: readonly Line[] = [
  { who: "raven", said: { nb: "Han har prøvd det trekket elleve ganger.", en: "He's tried that move eleven times." } },
  { who: "viking", said: { nb: "Hm?", en: "Hm?" } },
  { who: "raven", said: { nb: "Det virket én gang.", en: "It worked once." } }
];
/** Middelalderparken, when he has nothing left to take off (order 157): the one thing he asks anybody. */
export const WATCHED: readonly Line[] = [
  { who: "loki", said: { nb: "Han kom hver gang.", en: "He came every time." } },
  { who: "loki", said: { nb: "Så han på meg?", en: "Was he watching me?" } },
  { who: "raven", said: { nb: "Hele tiden.", en: "The whole time." } }
];
/** Who says it, for one who hears the page read out. The viking does not know the bird's name, so nor does the page. */
export const WHO = { raven: { nb: "Ravnen", en: "The raven" }, viking: { nb: "Vikingen", en: "The viking" }, speaker: { nb: "Høyttaleren", en: "The loudspeaker" }, loki: { nb: "Loke", en: "Loki" } } as const;
