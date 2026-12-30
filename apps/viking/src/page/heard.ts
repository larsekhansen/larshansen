import { SAID, TALK, type Words } from "./said";

// What a screen reader is given (order 147): each picture in a sentence or two, and each line with who says it. It tells no more than the picture does.
// What a picture may not show, whom a hand is for, what it wants, whether he saw it, is not told here either.

const by = (who: Words, said: Words): Words => ({ nb: `${who.nb}: ${said.nb}`, en: `${who.en}: ${said.en}` });
const RAVEN: Words = { nb: "Ravnen", en: "The raven" };
const LOKI: Words = { nb: "Loke", en: "Loki" };
const VIKING: Words = { nb: "Vikingen", en: "The viking" };
const both = (...w: readonly Words[]): Words => ({ nb: w.map((x) => x.nb).join(" "), en: w.map((x) => x.en).join(" ") });

/** One for each of the page's turns, by its name. */
export const EKEBERG_HEARD: Readonly<Record<string, Words>> = {
  call: both({ nb: "Ekeberg, kveld. Himmelen er rød og bølger, og det blåser. Det siste flagget. Taket der Loke sto er tomt. Ravnen sitter på flaggstanga og roper.", en: "Ekeberg, evening. The sky is red and waving, and the wind blows. The last flag. The roof where Loki stood is empty. The raven sits on the flagpole and calls." }, by(RAVEN, SAID.call)),
  answer: both({ nb: "Langt utenfra, i vinden, svarer noen vi ikke ser:", en: "From far out, in the wind, somebody we cannot see answers:" }, SAID.answer, { nb: "Ravnen er alt i lufta.", en: "The raven is already in the air." }),
  together: { nb: "Ytterst på utsikten står en stol. To ravner sitter der og legger nebbene inntil hverandre. Byen ligger under dem med lysene på. Vikingen står med ryggen til oss.", en: "At the very end of the viewpoint stands a chair. Two ravens sit on it and lay their beaks together. The town lies below them with its lights on. The viking stands with his back to us." },
  seat: both({ nb: "Loke, blid og høflig, med rosa parykk og solbriller, setter fram en stol til. Bak ham blafrer en turnéplakat i vinden: Oslo er strøket over, så står det Bergen, så alle andre steder.", en: "Loki, delighted and polite, in a pink wig and shades, sets out a second chair. Behind him a tour poster flaps in the wind: Oslo is crossed out, then Bergen, then everywhere else." }, by(LOKI, SAID.seat)),
  wig: both(by(RAVEN, SAID.wig), { nb: "Smilet til Loke er borte. Den andre ravnen legger hodet på skakke.", en: "Loki's smile is gone. The other raven tips its head." }),
  mouthful: both({ nb: "Loke står der med sitt eget tynne hår og solbrillene på, under den røde himmelen. Den andre ravnen sitter på rekkverket med parykken i nebbet. Den ser på ravnen, ikke på Loke.", en: "Loki stands there with his own thin hair and his shades on, under the red sky. The other raven sits on the railing with the wig in its beak. It looks at the raven, not at Loki." }, { nb: "Den andre ravnen, med nebbet fullt:", en: "The other raven, with its beak full:" }, SAID.mouthful),
  hand: { nb: "En hånd i hvit hanske. Den fyller hele ruta.", en: "A hand in a white glove. It fills the whole frame." },
  stillness: { nb: "Den andre ravnen ligger på plankene og rører seg ikke. Plakaten henger rett ned. Vinden har stoppet. Ravnen legger nebbet inntil nebbet hans. Det kommer ikke noe svar.", en: "The other raven lies on the planks and does not move. The poster hangs straight down. The wind has stopped. The raven lays its beak to his. There is no answer." },
  scream: { nb: "Over hele himmelen står det NEI. Ravnen holder vingene for ørene, med nebbet lukket.", en: "Across the whole sky stands NEI. The raven holds its wings over its ears, with its beak shut." },
  brother: both({ nb: "Himmelen er stille.", en: "The sky is quiet." }, by(RAVEN, SAID.brother)),
  bow: { nb: "Loke har parykken på igjen, litt skjevt. Han bukker, med den døde ravnen i armen som en bukett. Ingen klapper. Han blir stående i bukket og smiler. To tomme stoler.", en: "Loki has his wig on again, a little crooked. He bows, with the dead raven in his arm like a bouquet. Nobody claps. He stays down in the bow, smiling. Two empty chairs." },
  feather: { nb: "De tomme stolene. Ved den ene ligger en svart fjær. Vikingen står med ryggen til.", en: "The empty chairs. By one of them lies a black feather. The viking stands with his back to it." }
};
export const LANE_HEARD: Words = { nb: "Gamle Oslo, vinternatt og snø. En mørk gate bak kirka, med lys i kirkevinduene. Vikingen er midt i et steg. Han har en svart fjær i beltet. På en gravstein bak ham sitter ravnen.", en: "Gamle Oslo, a winter night, snow. A dark lane behind the church, its windows lit. The viking is in the middle of a step. He has a black feather in his belt. On a gravestone behind him sits the raven." };
export const TALK_HEARD: readonly Words[] = TALK.map(({ who, said }) =>
  !who || !said ? { nb: "Ravnen hopper ned og dytter fjæra bedre fast i beltet hans, som om den var i veien.", en: "The raven hops down and pushes the feather in tighter under his belt, as if it were in the way." } : by(who === "raven" ? RAVEN : VIKING, said)
);
export const TITLES = { ekeberg: { nb: "Ekeberg", en: "Ekeberg" }, again: { nb: "Gamle Oslo", en: "Gamle Oslo" } } as const satisfies Record<string, Words>;
export const TURN: Words = { nb: "Bla om", en: "Turn the page" };
