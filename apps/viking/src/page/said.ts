// What is said (order 147). Every line is Lars's and stands in `docs/games/story/script.json`; `page.test.ts` says when one here and one there no longer
// agree. A line that does not fit its frame is the frame's fault.

export type Lang = "nb" | "en";
export type Words = Readonly<Record<Lang, string>>;

export const SAID = {
  call: { nb: "Vindr.", en: "Vindr." },
  answer: { nb: "Váfuðr.", en: "Váfuðr." },
  seat: { nb: "Jeg holdt av en plass.", en: "I saved you a seat." },
  wig: { nb: "Han kom bare for parykken.", en: "He only came for the wig." },
  mouthful: { nb: "Følll mmed.", en: "Keeph uph." },
  brother: { nb: "Bróðir minn.", en: "Bróðir minn." }
} as const satisfies Record<string, Words>;

/** The talk in the lane, line by line, with who says it. The one with no words is where he pushes the feather in. */
export const TALK: readonly { who: "raven" | "viking" | null; said: Words | null }[] = [
  { who: "raven", said: { nb: "Igjen.", en: "Again." } },
  { who: "viking", said: { nb: "Hm?", en: "Hm?" } },
  { who: "raven", said: { nb: "Nå er han død igjen.", en: "He's gone and died again." } },
  { who: "raven", said: { nb: "Og det er han som skal være den smarte.", en: "And he's the clever one." } },
  { who: "raven", said: { nb: "Alltid «følg med». Og hvem er det som må hente ham?", en: "\"Keep up,\" he says. And who has to go and fetch him?" } },
  { who: "raven", said: { nb: "Husker han aldri noe?", en: "Can't he remember anything?" } },
  { who: "raven", said: { nb: "... Nei. Det er jeg som husker.", en: "... No. That's me." } },
  { who: "raven", said: { nb: "Som regel ligger han der han falt.", en: "He's usually where he fell." } },
  { who: "raven", said: { nb: "Nå har Loke ham.", en: "Now Loki's got him." } },
  { who: null, said: null },
  { who: "raven", said: { nb: "Kommer du? Han hater å vente.", en: "Coming? He hates waiting." } }
];

/** The way home (order 157). */
export const HOME = {
  call: { nb: "Vindr?", en: "Vindr?" },
  below: { nb: "Hviðuðr!", en: "Hviðuðr!" },
  typisk: { nb: "Han har lært et nytt ord. Typisk.", en: "He's learned a new word. Of course he has." },
  worked: { nb: "Funket det?", en: "Did it work?" },
  what: { nb: "Hva da?", en: "Did what work?" },
  forget: { nb: "Glem det.", en: "Forget it." },
  important: { nb: "Var det viktig?", en: "Was that important?" },
  nei: { nb: "Nei.", en: "Nei." },
  again: { nb: "Igjen?", en: "Again?" }
} as const satisfies Record<string, Words>;
/** The two things there are to press there, as the button says them. */
export const DO = { call: { nb: "Rop", en: "Call" }, sit: { nb: "Sitt", en: "Sit" } } as const satisfies Record<string, Words>;

/** What the pad's large button says while it turns a line (order 156): what it does. And while nobody is to hurry them: not yet. (It stood empty, and one newcomer of two took the silences for a picture that had stuck.) */
export const ON: Words = { nb: "Videre", en: "Next" };
export const NOT_YET = "…";
