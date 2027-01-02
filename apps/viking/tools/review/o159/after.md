# Order 159, after

What was there before, the clock and the choice of the five: `before.md`. What it says when it is read as a whole: `docs/games/story/whole.md`. **It gives the story away, and so does this.** No person has played it or heard it.

## 1. The five, and what a player notices of each

| | Before | Now | Two readers, who saw the place both ways and were not told which was new |
|---|---|---|---|
| 1. The card after they have gone home ([ADR 0163](../../../../../docs/adr/0163-nothing-after-the-end.md)) | the time, a new best, no heart lost, «Scenelysene er bare lys igjen. Oslo går hjem, …», over most of the picture | its name, «Til kartet», «Igjen», low; he stands there in the last of the light | **split.** One: «Igjen?» is now the last thing said, and the button answers it. The other would rather have the old sentence, without the time and the best |
| 2. Gamle Oslo after the churchyard ([ADR 0164](../../../../../docs/adr/0164-one-is-missing.md)) | «Det siste mellom deg og en rolig kveld»; a card of nine things over his house, «Én mangler» last in grey | the plough wakes without it; the card says three things, his house is seen, «Én mangler.» stands alone | **two of two for it,** clearly. Before: "the feeling of being finished", "easy to overlook". Now: "that he is home, but the brother is not" |
| 3. «Vindr!» for whoever has run on ([ADR 0165](../../../../../docs/adr/0165-seen-at-the-edge.md)) | heard, and nothing seen | «◂ Vindr!» at the edge towards him, just under a second | **four of four for it, each by a small margin.** The first two gave the word to the viking, so it got its mark; the next two knew that somebody behind them called, and one guessed that it is the brother who is called for. All four: small, short, many will miss it |
| 4. The fire for whoever runs ([ADR 0166](../../../../../docs/adr/0166-the-fire-for-whoever-runs.md)) | straight on to the troll | six lines by the fire as he passes, and then the troll | **two of two for it,** by far. "The brother has become a particular person." Against it: it stops a run just before the fight |
| 5. A save from before the story ([ADR 0167](../../../../../docs/adr/0167-whoever-was-here-before.md)) | the map, line 2, and nothing of the story | the first page over the map, once; then he stands by Langkaia | **four of four against it, by a small margin:** whoever has played ten levels wants the eleventh. All four also said that what is missing there is any word of why. It was first built to begin in Langkaia; two said it was as if the game had forgotten him, and now he stands beside it. **This is the one to doubt** |

**What was mended and was not among them:** on a page where the last show was the first level entered, the raven was never sent for, and was away from every level after it. Whoever came back another day, played the last show and pressed «Igjen» had the whole second telling without him. It was so on main too (seen there with the same tool, from the same save). `asked` in `alive/company.ts`, and a test that fails without it.

**A line that was not true and is gone:** «Det siste mellom deg og en rolig kveld.» / "The last thing between you and a quiet evening." It is in no script, only in the level.

## 2. One save, again, as it is now

On the last build, `tools/sitting/sit.ts`, each from an empty browser (the old save from its runes) to «Igjen» and Langkaia the second time (whoever passes it all: to the map after the last show):

| Save | Language, body | Played, and read | Ended | What they got |
|---|---|---|---|---|
| reads | nb, snappy | 16:40, 6:05 | 0 | everything after the first page; **the page itself was not up in time and did not come**, which is how it is meant (ADR 0160): the machine was doing three other things. The tool says so now |
| runs | nb, snappy | 16:27, 6:01 | 0 | the first page, every talk but the two benches on line 2, **and the fire**, which it did not have before |
| reads | en, classic | 18:25, 6:36 | 0 | everything, from the first page on |
| a save from before the story | nb, snappy | 16:40, 6:03 | 0 | **everything, from the first page on. Before: nothing** |
| passes | nb, snappy | 16:16, 1:19 | 0 | each is gone at one press. The way home passed before its last picture is not told: no «Igjen», the old card, and it comes again with the next last show. So it was before |
| comes another day, straight to the last show, and presses «Igjen» | nb, snappy | 0:37, 1:53 (from the last show on) | 0 | the raven is at Langkaia and is answered. Before: nobody was there |

**The clock** of whoever reads is what it was in `before.md`, give or take a second or two: nothing has been moved. Whoever runs has the fire at 6:08, 28 s after the raven's call in Nordmarka, where they had nothing from there to Stortinget. Their longest quiet is what it was: 123 s from Gamle Oslo's page to the end of Bygdøy, 113 s from Gamlebyen's first words to Loki's question.

## 3. What it costs

What is not met, first: **the whole came to 16 minutes of play and six of reading for one who never falls, and the longest quiet of whoever runs is still two minutes of it.** Nothing in this round was to change that.

| | Before | After | Limit |
|---|---|---|---|
| The first script, gzip -9 | 54,374 | 54,385 (+11) | +200, and 58,500 |
| Run files, 17 levels, three bodies | | 51 of 51 the same to the byte | the same |
| The front page (28 pictures) | | its build is the same file for file (6 of 6), so its pictures are: none was taken again | identical |
| `packages/`, `apps/landing`, `infra/`, `.github/` | | not touched | |
| Image, font or audio files | | none | none |

**The clocks** (a step and its picture, ms, on the Pi without a graphics card, a phone's 360x780@3, turn about, alone on the machine; two passes each):

| | Before | After |
|---|---|---|
| Langkaia | 26.0 (24.8, 27.1) | 26.4 (26.4, 26.3) |
| Akershus (the word at the edge) | 28.4 | 28.6 |
| Nordmarka | 37.6 | 37.4; and by the fire 44.3 while they talk, which only whoever stood there had before |
| Gamle Oslo | 25.5 | 25.5 |
| The last show | 22.5 | 22.5 |
| Vigelandsparken, not touched, for the noise | 24.2 | 24.3 |

**The suite:** 1760 tests in 126 files, in one process, alone: none fails (773 s). `packages/pixelkit`: 244, none fails. `tsc` is clean for the app and its tools.

## 4. Tried and dropped

- Langkaia at once for a save from before the story (above).
- The word at the edge without a mark (above).
- «Vindr!» was drawn under the night; nobody could have read it in Nordmarka. It is lit now.

## 5. To undo one

Each was tried in a folder of its own and comes out without a quarrel:

1. the last card: `git revert cf69a623`
2. the tenth rune's card and the plough: `git revert 6053eb21`
3. the word at the edge: `git revert c97f68bd 13089309 c112996b`
4. the fire: `git revert 6dacfad9`
5. a save from before the story: in `start()` in `main.ts`, where `page` is set, the brackets that begin with `started ?` become `!started && first === BUILT[0].id` (not tried)

Its record should then say so. The raven who was never sent for (`1027eeca`) is a fault mended, and should stay.

## 6. At the review (the lead, 2 January)

- **The old save gets its word of why.** All four readers missed one. He stood by Langkaia after the first page, and the first thing he walked into was the sign there, which told of the prize and ended with «Tramp det av; runene løfter det.» It has had another last line since order 154, «Broren til ravnen er borte.», for whoever has had Langkaia's talk. Now the first page is enough for it (`told` in `levels/kartArt.ts`). Whoever goes on along the line passes the sign. No word is new.
- **Found on the way:** upright, on a phone with its browser's bars, the map's button «Hjelp: av» lay over what is said by the mound (that the mound-dweller is said to have a raven's feather), which is how one learns where the second jump is. The buttons stand aside there too, as they do for the sign since order 158 (`bubbled` in `render/feel.ts`).
- **Looked at, and not by the implementer:** the tenth rune's card in English. Upright, with the browser's bars, the house is seen over it. On its side everything can be read, and the card covers the house there, as it did.
- **Number 5 stays.** Four of four were against it by a small margin, and what they missed is what was mended. If Lars is put out by it, section 5 takes it out.

## 7. The critics, whole

Each was a language model (Opus) started in an empty folder with no tool, no file and no setting, and had nothing else from me than what is said here: some 300 pictures of the sitting, upright, five to a sheet, in order, with the seconds of play between them in red, and under them every word that had been said or stood written since the picture before. They were told that it was a whole game for a phone, that it has sound they do not get, and that whoever asked had not made it. The sheets do not say who is who, nor that there is a story.

Three things to know when reading them. The tool plays with keys, so the signs in the pictures name keys; a phone in a hand has other words there, and that critics two and four call it a fault is the tool's doing and not the game's. In the Norwegian sheets I had left out one sign on the map (that the mound-dweller is said to have a raven's feather), and the fourth says that the third made it up; the third had it, in the English ones. And all were asked for one thing they would change if only one, as the order says, so that they all name one is no finding; that it is the same one is.

### The first: as a story (Norwegian)

Kort dom: Inne i spillet ligger en liten, svært god fortelling om to brødre. Rundt den ligger en vits om Oslo og hårspray som er svakere, og som fortellingen ikke trenger. Den lille holder strenge krav, helheten gjør det ikke.

**1. Hva handler det om?**

Det handler om å være den som husker, og dermed den som må hente. Den ene stuper ut i alt, den andre bærer ham hjem. Kjernen er «En gang husket jeg ham feil. Han ble forsiktig. Veldig hyggelig. Jeg måtte begynne på nytt.» Å elske noen er å huske dem med feilene. Derfor er «Funket det?» en så god replikk når broren kommer tilbake: Han angrer ingenting, altså er han husket riktig.

Jeg leser ravnene som Hugin og Munin, men spillet sier det aldri.

**2. Hvem er de, og hva vil de?**

- **Ravnen** vil ha broren hjem og slippe å være skyld i at han døde. Han forandrer seg. På Ekeberg sier han den sårende sannheten: «Han kom bare for parykken.» I Middelalderparken spør Loke «Så han på meg?», og ravnen svarer «Hele tiden.» Sant eller ikke, det er nåde. Til slutt setter vikingen seg midt på spillebrettet og spør «Var det viktig?» Han som husker alt, svarer «Nei.»
- **Broren** vil ha det neste trekket. Han forandrer seg ikke, og det er poenget.
- **Loke** vil bli sett. Han kles av til en tynnhåret mann i grått. Det er en god idé, men den får omtrent et kvarter av et minutt.
- **Vikingen** vil ingenting jeg kan se. «Hm?» er morsomt, og det betyr noe at det er han som til slutt roper. Men jeg vet ikke hvorfor han blir med, og det er en mangel hos den jeg styrer.

**3. Hvor sluttet jeg å tro på det?**

I Gamle Oslo. Broren er nettopp drept, Loke har båret ham bort, og ravnen har snakket på kirkegården. Så kommer en brøytebil som kalles «Lokes hovednummer» og «det siste mellom deg og en rolig kveld». Etterpå er bydelen «fri», vikingen er ved døra merket «Hjem», og jeg får ny bestetid. Bare «Én mangler» på resultatkortet husker hva som har skjedd.

Kortet etter Ekeberg viser at spillet kan bedre: Der er tid og mynter tatt bort. Det er riktig, og det burde vart lenger.

**4. Hva kunne vært borte, og hva mangler?**

Borte: «Oslo, glammet», tekstsidene om Trump og fredsprisen. De kommer etter at ravnen alt har sagt «nå er Loke i byen», og lover en annen og flatere historie.

Mangler: en scene med Loke mellom Ekeberg og Middelalderparken. På linje 2 ser jeg ham bare som pynt og parykker. Jeg skulle sett ham sette den døde ravnen på stolen og opptre for ham. Da ville «Han kom hver gang» vært noe jeg visste, ikke noe jeg ble fortalt.

**5. Ble noe sagt som jeg alt hadde sett?**

Ja, mest i skiltene: «Trollet er stein. Sola er oppe», «Ormen synker. Vannet blir stille», og sluttkortets «Oslo går hjem, vanlig og ganske fornøyd», som forklarer stemningen rett etter at benken har gitt meg den. «Nå har Loke ham» gjentar også et bilde jeg nettopp så.

Ravnescenene stoler ellers på meg. Best er Østensjøvannet: «Skriket? Man blir vant til det.» Så er det stille, lenge, og når han flyr: «Nei.» Merket i muren på Akershus, som ser ut som en ravn, får også ligge til Nordmarka forklarer det.

**6. Én fortelling eller flere?**

To. Ravnenes fortelling henger uvanlig godt sammen:

- Brettspillet fra første bilde kommer igjen i «Kongen skal ut i hjørnet. Han mener kanten er nok», og til slutt står kongen på kanten.
- Ti trekk og en vegg blir til elleve forsøk på det samme trekket.
- «Vindr» får svaret «Váfuðr», så feil svar fra høyttaleren, så ingen svar, så «Hviðuðr!» nedenfra.

Den andre fortellingen er en rundtur med Loke som innleid festfikser. Trollet, brøytebilen og ormen kunne byttet plass uten at ravnene merket det. På linje 1 går fire av ti baner (Akershus, Rådhuset, Holmenkollen og Akerselva) uten en eneste samtale i det jeg har fått se. På linje 2 har alle seks baner noe fra ravnen, og der blir det et verk. Runene staver dessuten LARS HANSEN VIKING, et navn fortellingen aldri bruker.

**7. Én forandring?**

Fjern oppdragsgiveren. Loke har nå to grunner: Han er betalt, og han er ensom. Den første gjør den andre mindre. La ham ha kommet fordi han vil ha publikum. Da handler neonbyen, den tomme stolen, drapet og «Så han på meg?» om det samme, og de to fortellingene blir nesten én.

**Det jeg ikke forsto, og det jeg gjetter**

- «Jeg kunne ha holdt nebbet» tror jeg er skyld for replikken om parykken. «Og hvem skulle ha hentet meg?» gjetter jeg betyr: om det var han som døde. Jeg er usikker.
- Jeg vet ikke hvorfor ropet virker når vikingen roper, etter at ravnen har ropt forgjeves. Kanskje kan ikke den som husker, gjøre det alene. Dette er vendepunktet, så det burde vært litt klarere.
- At «Hviðuðr» er dødsrikets ord for vind, vet jeg fra Alvíssmál, ikke fra spillet. Uten det forstår man likevel at han svarer nedenfra.
- Når spillet begynner på nytt, kommer «Hviðuðr!» opp av vannet alt på Langkaia. Jeg gjetter at runden aldri tar slutt, og at døden nå ligger under fra starten. Det er en sterk siste tanke, sterkere enn sluttkortet.

### The second: the voice, by ear (Norwegian)

Jeg har lest alt, men ikke hørt lyden eller pausene. Om replikkene er jeg ganske sikker, om skiltene litt mindre.

**1. Stemmene**

**Ravnen** ville jeg kjent igjen uten navn. Han snakker i korte helsetninger og underdriver, og han fører regnskap: «Det hender.», «Det ellevte er som regel en vegg.», «Det pleier å virke.», «Det virket én gang.», «Hele tiden.» Slik snakker en som husker.

**Broren** har få ord, men de er hans: «Følg med.», «Funket det?», «Glem det.», «Igjen?» Han er raskere og slurvete, og alltid på vei videre.

**Loke** har to stemmer. På scenen kjenner jeg ham mest på at han roper «Oslo». Uten parykk er han bedre: «Han kom hver gang.» «Så han på meg?»

**Vikingen** sier «Hm?» fire ganger. Det er en figur, men også et stikkord så ravnen kan fortsette. «Var det viktig?» er hans beste replikk.

**2. Bare han, eller hvem som helst**

Bare ravnen:
- «Han lo hele veien hjem.» «Jeg bar ham.»
- «En gang husket jeg ham feil.» «Han ble forsiktig. Veldig hyggelig.» «Jeg måtte begynne på nytt.» Dette er det beste i spillet.
- «Han hører dårlig når han er død.»
- «Skriket? Man blir vant til det.» Og så, etter pausen: «Nei.»
- «Jeg kunne ha holdt nebbet.» Ordspillet gjør vondt, og derfor holder det.

Bare broren kan si «Glem det.» til en som ikke kan glemme.

Hvem som helst: «Broren min elsker sånt.», «Vi må hente ham.» og «Og det er han som skal være den smarte.» De to første gjør jobben sin. Den siste har jeg hørt i mange komiserier.

**3. Oversatt eller skrevet**

Replikkene er nesten fri for dette. Det meste ligger i teksten rundt:
- «En viking med T-banekort er alt som står mellom Oslo og evig hårspray.» Dette er engelsk filmtrailer. Formen kommer igjen i «Det siste mellom deg og en rolig kveld.» Svært sikker.
- «Neoninvaderne» er «invaders» med norsk endelse. «Oslo, glammet» hører jeg også som engelsk.
- «Følelse: kvikk» må være «Feel: snappy». På norsk ser det ut som vikingens humør.
- «Igjen å finne: 16 brakteater og bedre tider.» er «Left to find». «Bedre tider» er derimot morsomt.
- «Scenelysene er bare lys igjen.» er «just lights again», og kan misforstås som at bare lysene er igjen.
- «Glitre, Oslo!» har jeg aldri hørt noen rope. Ganske sikker.
- «Når du går av, bestemmer du.» er skrevet, ikke sagt. Jeg måtte lese det to ganger. Man sier: Du bestemmer når du går av.

**4. Spøk fordi det skulle være en spøk**

- «Høyere hår, Oslo! Pass på vinden!» og «Høyere, Oslo! Naboene tåler det!» De er laget over samme lest, og ingen av dem forteller noe om Loke. «Forsiktig. Den jakka er leid.» gjør det.
- Hårsprayen i innledningen.
- «Betalt av en president som ikke fikk prisen.» Presidenten er en vits fra et annet spill. Historien om brødrene trenger ham aldri.
- «Ingen har sett det tørt.» er litt anstrengt. Usikker.

«Han sa at det var onsdag.» kunne ha stått her, men den slipper unna: Den sier noe om broren, og onsdag er Odins dag.

**5. Sagt to ganger, eller aldri sagt høyt**

Kirkegården på Vålerenga er det eneste stedet ravnen forklarer seg for mye. «Igjen.» er nok, for vi har nettopp sett broren dø. Så kommer «Nå er han død igjen.» Deretter spør han seg selv: «Husker han aldri noe?» «... Nei. Det er jeg som husker.» Spørsmålet er stilt for at svaret skal få komme. Svaret trenger vi.

Sluttkortet sier «Oslo går hjem, vanlig og ganske fornøyd.» rett etter en scene som sluttet riktig uten ord.

«Og hvem skulle ha hentet meg?» er jeg usikker på. Jeg tror han mener: hvis det var jeg som døde. Spranget fra «Jeg kunne ha holdt nebbet.» er stort, men jeg ville latt det stå.

**6. Én stemme?**

Nei, jeg hører fire:
- **Skiltene** er ravnens slektning i kommunen: først et faktum, så et stikk. «Svanene eier ikke vannet. De har bare ikke hørt det.» og «Hjelm påbudt. Den har du.» er svært gode. Grepet brukes ofte nok til at jeg begynner å vente på det.
- **Innledningen** er en reklamestemme. Den kommer etter første bane, når ravnen alt har begynt historien bedre.
- **Bruksanvisningen** snakker til en annen: «Shift eller X for et kort rykk, også i lufta.» På en telefon, der knappen heter «Rykk».
- **Kortene** veksler. «Den henger høyt.» og «Én mangler.» hører hjemme her. «Ten of ten runes: LARS HANSEN. Oslo, end to end.» er plutselig engelsk.

I kampen mot Loke står replikkene dessuten i firkantede ruter med andre portretter, rett før de store ansiktene kommer tilbake. Det høres ut som to forestillinger.

**7. Én ting**

Jeg ville skrevet om innledningen, «Oslo, glammet», så den kommer fra samme verden som ravnene, eller strøket den. Åpningsbildet, «Følg med.» og «Broren min kom ikke hjem i går.» har alt satt i gang stykket. Innledningen starter et annet, med en annen skurk, en annen humor og en helt som skal redde byen. Vikingen skal bare hjelpe en ravn med å hente broren sin, og det er mye bedre.

Dette er jeg sikker på. Slutten, fra «Han har lært et nytt ord. Typisk.» til «Igjen?», ville jeg ikke rørt.

### The third: as somebody who plays (English)

I know this from stills and words, without sound, and from a good player's run. So I can't judge how the jumps feel, or how long a weaker player gets stuck.

**1. Going on, being let go**

I first wanted to go on at the campfire in Nordmarka: "He laughed all the way home." "I was carrying him." Until then the brother was an errand. After that I wanted to meet him.

The pull was strongest after Ekeberg, when he is dead and the raven in the churchyard is mostly annoyed: "Coming? He hates waiting."

I wanted to be let go at the house marked "Hjem". The plough is parked, the ten runes are full, and it says "Oslo, end to end." That is an ending. The one thing that should keep me, "One is missing", is the last small grey line on a crowded card.

I also wanted out during the sea serpent. It takes about fifty seconds, and Loki himself takes twenty. By then I wanted the brother, not another beast.

**2. The levels**

Some belong:
- **Akershus** has the raven's shape in the wall, explained five levels later.
- **Ekeberg** has the painted sky, and then the scream.
- **Gamle Oslo** has Loki's face in the sky, giving way to northern lights as I walk.
- **Bygdøy** has a burial ship, where the raven calls to a feather and gets no answer.
- **Stortinget** belongs through one joke, "Only giants say that", which the end needs.

Rådhuset, Holmenkollen and Akerselva lie between. They are full of good things to look at, but the raven says nothing there beyond a "Vindr!" by the river. The troll is a good idea of its own, but it isn't about the brothers. The sledge run, with the snowball growing underneath, looked the most fun, and it hardly needs the story.

**3. What I took for story, and what I missed**

I took Trump and the Peace Prize for the story. A whole page says so, after the first level. Then it is one poster at Rådhuset, and the end never mentions it.

I thought the runes would do something for the brother. They spell LARS HANSEN and VIKING. I also mixed up the mound-dweller's raven feather, which seems to be about reaching the gold, with the brother's feather in my belt.

What went by me:
- the shape in the wall, the first time
- the tally marks under the board in the opening
- the empty chairs at the palace and elsewhere, before "I saved you a seat"
- "It happens", which I heard as a shrug, though he meant it exactly

**4. Too long, too much**

It was too long from the bench on Langkaia to "Same wind. Posher word." at Slottet, with two whole levels between. It was too long again from there to the campfire. That is about three minutes each time for this player, and surely more for me.

Too much came at the end of Ekeberg: the meeting, Loki, the wig, the hand, the body, the scream, and Loki bending over with the bird. I understood that he died, but not how. I guess Loki grabbed for his wig and hit the bird. "Or maybe he never saw the hand" tells me the raven isn't sure either, and I like that. But I was unsure about the picture, not only about the guilt.

The dialogue on Line 2 is well spaced: one short talk per level, each turning the thing a little. "He came back careful. Very pleasant. I had to start again" is the best line in the game.

**5. What I did**

For most of it I ran to the right while the raven had the story. At Ekeberg I only watched.

Then there is one button: "Call". The viking has said nothing but "Hm?" all game, and now he says "Vindr?" That mattered, because it was his first real word and I pressed it.

"Sit" is the other. I think I sat on their game just as the king had reached the edge. "Was that important?" "Nei." It is funny, and kind of the raven.

Beating Loki mattered less than what came after: "Was he watching me?" "The whole time."

**6. The end**

It held. A voice from below answers with a word I hadn't heard. I guess each kind of being has its own word for the wind, and this is the word of the dead. The raven only says: "He's learned a new word. Of course he has." Then they quarrel and play again.

I don't know why my call worked when the raven's didn't on the ship. Perhaps because the body was there, or because somebody else was calling. "He said it was Wednesday" I only half got. I guess it is Odin's day.

The end needs the wind words, the campfire, Ekeberg, the churchyard and all the talks on Line 2. It doesn't need the plough, the serpent, the president or the runes.

The results card, "A new best time", comes too soon after the last bottle cap.

Starting over is the real last page. "Keep up" and "It happens" are the same words, and now they mean something else. The voice in the water is new, but I nearly missed it.

**7. One change**

Take away the page about Trump after the first level. The raven has just given me a reason to go: "We have to fetch him." Then the game starts a second time, with a bigger and weaker reason, and the end answers only the first. The poster at Rådhuset is enough.

### The fourth: what the three are wrong about (Norwegian)

Svarene er gode, men alle tre stoler mer på replikkene enn på bildene. De fleste feilene kommer av det.

**Lest noe som ikke står der**

- **Den tredje** skriver om «the mound-dweller's raven feather», som skal ha med gullet å gjøre. Jeg finner verken haugbo eller en slik fjær på arkene. Den eneste fjæra jeg ser som betyr noe, er den i beltet.
- **Den første** har feil rekkefølge på vindordene. Høyttalerens «Æpir!» kommer på Stortinget, før broren svarer «Váfuðr» på Ekeberg. Det riktige svaret kommer altså rett før han dør, og det er mye bedre enn rekkefølgen i svaret.
- **Den andre** sier at «Følelse: kvikk» «må være» «Feel: snappy». Det er en rimelig gjetning, men ingenting på arkene viser det.

**Oversett noe som står der**

- **Hvorfor ropet virker.** Den første og den tredje skjønner det ikke. Se på bildene etter «Hviðuðr!»: Løv blåser inn, fjæra i beltet rører seg, og broren får igjen fjærtoppen. Himmelen, som har ligget i flate striper siden «Bróðir minn», bølger igjen. Skiltet på Ekeberg sa det på forhånd: «Når bladene kommer, kommer vinden.» De ropte på vinden, og den kom. Hvorfor det måtte være vikingen som ropte, står fortsatt åpent.
- **Bukket.** Den tredje ser Loke «bending over with the bird». Han bukker, med den døde under armen, foran to tomme stoler. Den første etterlyser en scene der Loke opptrer for den døde, men mye av den er altså der alt. I parken sitter begge ravnene på hver sin stol foran scenen.
- **Ravnen som roper utenfor bildet.** Det skjer på fem baner på linje 1, også Akershus og Rådhuset, og aldri etter Ekeberg før spillet begynner på nytt. Jeg gjetter at det er broren. Ingen av de tre nevner det, og to av dem regner de banene som nesten tomme for fortelling.
- **Hånda.** «Jeg kunne ha holdt nebbet», «Og hvem skulle ha hentet meg?» og «Eller kanskje han ikke så hånda» ser ut til å være én tanke, delt på to baner. Jeg leser den slik: Kanskje tok broren slaget med vilje, fordi bare den som husker, kan hente noen. Eller kanskje så han det bare ikke. Da blir «Funket det?» et virkelig spørsmål, og «Glem det» mer enn en kjapp replikk. De to første nevner ikke den siste setningen. Den tredje nevner den, men hører bare usikkerhet.
- **Lokes viktigste replikk.** Den andre beskriver stemmen hans uten «Jeg holdt av en plass».
- **Frihetsgudinnen.** Den tredje sier at presidenten bare blir til én plakat. Men Bjørvika er full av deler av Frihetsgudinnen. Jeg kan ikke bevise sammenhengen, men den burde vært nevnt.

**Ros av høflighet, feil fordi de ble spurt**

Den første gjør «En gang husket jeg ham feil» til en pen setning om å elske noen med feilene deres. Replikken er mørkere: Ravnen fikk en snill og forsiktig bror, og begynte på nytt. Ingen av dem spør hva som ble av ham.

Den andre leter etter dårlige spøker og tar med «Høyere hår, Oslo! Pass på vinden!», som visstnok ikke forteller noe. Men vind er det viktigste ordet i spillet, og rett etterpå er parykken borte. «Glitre, Oslo!» hører på samme måte til jakka. «Og det er han som skal være den smarte» er heller ikke bare krimserie: Det er den ene halvdelen av et par, og «Det er jeg som husker» er den andre.

Ellers har den andre det beste øret av de tre. At en telefon ber meg trykke «Shift eller X», er en virkelig feil, og bare den andre så den.

**Der de er enige**

- **«Var det viktig?» «Nei.»** Den første hører en som endelig gir slipp, den tredje kaller det snilt. Begge har sett at kongen står på kanten, men ikke hvem det hjelper. Ravnen sa på Bygdøy at broren mener kanten er nok. Vikingen setter seg altså på et parti broren mener han har vunnet, og det er motstanderen som sier at det ikke var viktig. Det kan være snilt også, men først er det en vits.
- **Sluttkortet.** Alle tre synes det forstyrrer, og de har rett om teksten og bestetiden. Men ingen så knappen. Etter brorens «Igjen?» står det «Igjen» på den, og det er det eneste resultatkortet på arkene som har en slik knapp. Den bør bli.
- **Ormen og brøytebilen.** Den første og den tredje mener fortellingen ikke trenger dem. Det er stort sett riktig. Brøytebilen er verst, fordi den kommer rett etter kirkegården.
- **«Oslo, glammet».** Alle tre vil ha innledningen bort eller skrevet om. Det er ikke helt uavhengig, for alle ser ut til å ha blitt spurt om én forandring. De har rett likevel.

**Én forandring**

Jeg ville også strøket «Oslo, glammet». Jeg skulle gjerne funnet noe annet, men ingenting annet skader så mye. Ravnen har nettopp sagt «Vi må hente ham», og så får jeg vite at jeg skal redde byen fra hårspray. Det er et løfte slutten ikke bryr seg om.

Ingenting må settes inn i stedet. «Men nå er Loke i byen. Broren min elsker sånt» sier det som trengs, og under Rådhuset står det «Her bor fredsprisen», så plakaten klarer seg selv. Da må Loke forklares av det han gjør: Han holder av en plass, bukker for tomme stoler og spør til slutt om noen så på ham.

### The fifth, after the mending, with the first one's questions (Norwegian)

**Kort dom:** Det er en god og uvanlig fortelling om to brødre, pakket inn i en svakere om Loke som pynter Oslo. Den første holder mål. Den andre gjør det sjelden.

**1. Hva handler det om?**

Det handler om å være glad i en som aldri lærer, og å være den som må huske ham. Nøkkelen ligger i Vigelandsparken: «En gang husket jeg ham feil. Han ble forsiktig. Veldig hyggelig. Jeg måtte begynne på nytt.» Ravnen kunne fått en bror som overlever, men da var det ikke broren. Det er verkets beste tanke, sagt uten å bli forklart.

Under ligger et annet ønske, Lokes: å bli sett.

**2. Personene**

*Ravnen* vil ha broren hjem og slippe å si hvor mye det koster. Han går fra «Det hender» til «NEI», og så til skyld: «Jeg kunne ha holdt nebbet.» Til slutt gir han brorens drapsmann en trøst: «Hele tiden.» Etterpå skjuler han alt igjen: «Hva da?» Han forandrer seg, men lar ingen se det.

*Broren* vil ha det som glitrer, og gjøre trekket én gang til. Han forandrer seg ikke, og det er poenget. På det siste brettet står kongen på kanten, ikke i hjørnet.

*Loke* er en plakat til han mister parykken. «Så han på meg?» gjør ham til et menneske på fire ord. Så er han borte.

*Vikingen* er svakest. Han sier «Hm?» til han roper «Vindr?» og spør «Var det viktig?». Det er en utvikling, men jeg vet ikke hva han vil, eller hvorfor han blir med. Han kommer til og med til en dør der det står «Hjem», og går videre uten at noen merker seg det.

**3. Hvor sluttet jeg å tro?**

Ikke da broren døde, og ikke da det viste seg at han pleier å dø. «Igjen» kunne ødelagt sorgen, men «Skriket? Man blir vant til det», og så, etter en lang stillhet, «Nei», redder den.

Jeg falt av ved brøytebilen. Ravnen har nettopp sagt «Nå har Loke ham», og så er «Lokes hovednummer» en brøytebil, og «Gamle Oslo er fri». Det hører til et annet spill.

Jeg nølte også ved redningen. Ravnen roper «Vindr» til fjæra på Osebergskipet uten å få svar. Vikingen roper det samme på scenen, og da virker det. Hvorfor? Jeg gjetter at Loke måtte slippe taket først, eller at et menneske måtte rope. Verket viser ikke hvilken.

**4. Hva kan bort, og hva mangler?**

Brøytebilen kan bort som fortelling. Trollet har i det minste bålscenen foran seg, med «Jeg bar ham».

Det som mangler, er øyeblikket da vikingen tar fjæra. Etter Ekeberg har han den plutselig i beltet, og resten av historien henger på den. Jeg så ham aldri plukke den opp. Kanskje falt det mellom bildene, men det burde vært umulig å overse: Det ville vært hans første egne valg. Tidligere står det dessuten at haugbonden har en ravnefjær som hjelper deg å nå gullet. Jeg vet ikke om det er samme fjær, og den tvilen skader.

**5. Ble noe sagt som jeg alt hadde sett?**

Ja, mest i skilt og tekstsider. Åpningen viser byen bli rosa, helt uten forklaring. Etter første bane forteller fem sider at neoninvaderne har lagt en synkverving over byen. Plakaten ved Rådhuset gjentar hvem som betalte. «Trollet er stein. Sola er oppe» står over et steintroll i soloppgang.

Ravnen gjør det nesten aldri. «Nå har Loke ham» er unntaket, for vi så Loke bukke med fuglen i hånda. Ellers legger replikkene hans noe til. «Eller kanskje han ikke så hånda» gjør et bilde jeg trodde jeg forsto, usikkert.

**6. Én fortelling eller flere?**

To, og de møtes for sent. Fram til Ekeberg er det mest en rundtur i Oslo med korte ravnescener. Flere baner har bare et rop. Etter Ekeberg får hver bane på linje 2 sin replikk om broren, og da blir det én fortelling.

Ropet binder best. «Vindr» skal besvares med «Váfuðr», høyttaleren svarer feil med «Æpir!», og til slutt kommer «Hviðuðr!» nedenfra. Jeg kjenner igjen navnene fra et norrønt dikt der vinden heter noe forskjellig hos mennesker, guder, jotner og i Hel. Men man klarer seg uten: «Han har lært et nytt ord. Typisk» er både morsomt og uhyggelig. Brettspillet binder også, fra første bilde til siste.

Det som ikke henger sammen, er oppdraget. Trump betaler Loke, Bjørvika fylles av frihetsgudinner, og så spiller det ingen rolle for slutten. Resultattavlene skjærer også: Rett etter «Bróðir minn» kommer «Til kartet». «Én mangler» viser at en slik tavle kan fortelle.

**7. Én ting å forandre**

Jeg ville strøket den betalte hevnen og latt Loke komme fordi han trenger et publikum, og fordi én ravn alltid kommer. Da ville «Jeg holdt av en plass» vært en invitasjon, drapet verre, og «Så han på meg?» svaret på hele spillet. Nå er det svaret på et spørsmål som først stilles helt mot slutten. Vitsen om fredsprisen er dessuten det som vil eldes fortest.

**Det jeg ikke forsto**

- Hva hånda gjør. Jeg gjetter at Loke slår, men ser det ikke.
- «Og hvem skulle ha hentet meg?» Jeg hører skyld og ensomhet, men får ikke tak i sammenhengen med replikken før.
- Om stemmen i vannet på andre runde betyr at broren alt er død, eller at alt går i ring.

Slutten holder. «Var det viktig?» «Nei.» «Igjen?» Ravnen lyver, vi vet det, og ingen retter på ham.

**Set beside the first:** the two agree on what it is about, on the best line, on the plough, on the two stories, on who should go, and on not knowing why the call works. The first named the last card and «det siste mellom deg og en rolig kveld» as what broke it; the fifth has neither. The first had «Én mangler» as the only thing on that card that remembered; the fifth has it as proof that such a card can tell. What the fifth has and the first had not: nobody sees him take the feather.

### The readers of the places

Each had all that had been said and written up to the place, and then the place twice, as I and II. They were not told that anything was new, or that there was anything to find.

#### The last card



<details><summary>reader 1: I is before, II after</summary>

**1. Utgave I**
Broren sier «Glem det», vikingen spør om det var viktig, og ravnen sier nei. Så spør broren «Igjen?». Til slutt sitter han på høyre side sammen med ravnen, ved brettet, mens vikingen ser på dem. Jeg leser det som at de skal spille et parti til.

Så kommer et kort øverst, over det meste av scenen: 0:22.1, ny bestetid, ingen hjerter mistet, og at Oslo går hjem, «vanlig og ganske fornøyd». Jeg sitter igjen med at brødrene er i gang igjen, at byen er i orden, og at jeg fikk et resultat.

**2. Utgave II**
Benken er den samme, med de samme replikkene og bildene. Kortet ligger nederst og har bare stedsnavnet og knappene «Til kartet» og «Igjen». Over det ser jeg vikingen ved en tom scene med lyset på. Jeg sitter igjen med brødrene og «Igjen?», som knappen nå gjentar. Hvordan det gikk med Oslo, får jeg ikke vite.

**3. Merkes forskjellen?**
Ikke på benken, for der ser jeg ingen forskjell. På kortet er den tydelig når de ligger side om side: I gir tid, ros og en avslutning for byen, mens II gir ro og fri sikt til scenen.

Uten å ha sett den andre ville en i II kanskje savne en tid eller et ord om Oslo, særlig hvis tidligere kort har hatt det. Det er ikke vist her. I I ville en neppe merke at noe var annerledes, men kanskje at tallene kommer brått etter benken. Alle bildene er merket + 0 s, så tempoet kan jeg ikke bedømme.

**4. Hvilken hører best sammen med det som er sagt før?**
I, med liten margin. Historien åpner med at Loke skal gjøre Oslo lei seg, og før siste nummer sier han «så kan dere gå hjem». «Oslo går hjem, vanlig og ganske fornøyd» svarer på begge deler, i samme tørre tone som resten. II lar det stå åpent, men tar bedre vare på stemningen fra benken.

Det som er galt med I:
- «Ny bestetid» og hjertene kommer rett etter det stilleste i historien og gjør slutten til en resultatliste.
- Den beste setningen står sist, under tallene.
- Kortet dekker det meste av scenen som teksten handler om.
- Teksten sier at Oslo går hjem, men publikum står der fortsatt, og himmelen er like rosa.

</details>

<details><summary>reader 2: I is after, II before</summary>

**1. Utgave I**
Den andre ravnen sier «Glem det». Vikingen spør om det var viktig, og Ravnen sier nei. Så kommer «Igjen?», og den andre ravnen sitter plutselig tett ved broren, mens vikingen ser på dem uten å si noe. Deretter er vi tilbake ved scenen, med en tom lyskegle, publikum og et lite kort nederst: stedsnavnet, «Til kartet» og «Igjen». Jeg sitter igjen med de to brødrene. Ravnen som husker alt, later som ingenting, slik jeg leser det, og de begynner på nytt.

**2. Utgave II**
Benken er den samme, med de samme ordene. Men kortet ligger øverst, er større og dekker en del av scenen. Det gir tid (0:22.1), «Ny bestetid», «Uten å miste et hjerte» og to setninger om at scenelysene bare er lys igjen, og at Oslo går hjem «vanlig og ganske fornøyd». Jeg sitter igjen med at byen er reddet og at jeg spilte godt. Brødrene kommer litt mer i bakgrunnen.

**3. Merkes forskjellen?**
Ja, men bare på kortet. I II får du resultatet og en avslutning for byen. I I får du ingen av delene, og kan savne tiden din, men du ser scenen bedre. At noe mangler i I, er det ikke sikkert du merker uten å ha sett II. Tempoet kan jeg ikke bedømme, for det står + 0 s overalt.

**4. Hvilken hører best sammen med det som er sagt før?**
I, med liten margin. Det meste av det Ravnen har sagt, handler om broren og om å begynne på nytt. I I er «Igjen?» det siste som blir sagt, og knappen «Igjen» står nesten alene og svarer på det. I II kommer bestetid og en forklaring imellom.

II har likevel et godt argument: «Oslo går hjem» svarer på Lokes «så kan dere gå hjem», og «ganske fornøyd» svarer på at han skulle gjøre Oslo lei seg.

Det som er galt med I, er nettopp at den tråden ikke får noen ord på slutten. Publikum står der fortsatt, og kortet er så knapt at det kan virke uferdig.

</details>

#### Gamle Oslo



<details><summary>reader 1: I is before, II after</summary>

**1. Utgave I**
Vikingen kommer seg over og forbi brøytebilen, som er varslet som «det siste mellom deg og en rolig kveld». Den parkerer, Gamle Oslo er fri, og han når huset merket «Hjem», der en svart fugl flyr forbi. Så dekker et høyt kort huset og vikingen. Der står tid, brakteat, skilling, hjerter, ti av ti runer (også på engelsk), linje 2 og linje 1, og helt til slutt, i grått: «Én mangler.»

Jeg sitter igjen med en resultatliste og følelsen av å være ferdig. At noen mangler, er lett å overse. Det kan også leses som brakteaten, som står som «ikke funnet» på samme kort.

**2. Utgave II**
Turen er den samme, så langt bildene viser, men varselet lover ingen rolig kveld. Kortet til slutt er lavt, så huset, lyset i vinduene og vikingen utenfor synes fortsatt. Det sier ti av ti runer, at linje 1 er vanlig igjen og at linje 2 har åpnet. Så står «Én mangler.» for seg selv, i hvitt og fet skrift.

Jeg sitter igjen med at byen er reddet og han er hjemme, men at broren ikke er det, og at jeg skal videre.

**3. Merkes forskjellen uten å ha sett den andre?**
Ja, men bare på sluttkortet. I I merker en at det er mye å lese, at samme setning står på to språk, og at huset blir borte. I II merker en at «Én mangler.» er det siste som sies. En kan også savne tid og skilling der, særlig hvis tidligere baner har vist det, men det har jeg ikke sett. Den strøkne setningen om en rolig kveld merker en neppe.

**4. Hvilken hører best sammen med det som er sagt før?**
II. Ravnen har nettopp sagt «Nå har Loke ham» og «Kommer du? Han hater å vente». Da er det riktig at slutten peker på den som mangler. I lover derimot en rolig kveld rett etterpå, som om broren var glemt, og gjemmer ham nederst i en liste.

Dette er galt med II:
- «Én mangler.» sier ikke hvem. Rett etter runer og linjer kan det leses som en rune eller en stasjon.
- Ravnen sier ingenting ved huset, så kortet må bære det alene.
- Tid, skilling og brakteat er borte fra kortet, så en får ikke vite der at brakteaten ikke ble funnet.

</details>

<details><summary>reader 2: I is after, II before</summary>

**1. Utgave I**
Brøytebilen våkner, og vikingen holder seg over den, treffer taket og får den til å parkere. «Gamle Oslo er fri.» Så løper han forbi en ravn og fram til et opplyst hus der det står «Hjem». Sluttkortet er kort: ti av ti runer, LARS HANSEN, linje 2 er åpen, og for seg selv i hvitt: «Én mangler.» Huset og vikingen synes fortsatt over kortet. Jeg sitter igjen med at jeg er hjemme og byen er reddet, men at noen ikke er med. Jeg leser det som broren til ravnen.

**2. Utgave II**
Kampen og hjemkomsten er de samme, men brøytebilen blir også kalt «Det siste mellom deg og en rolig kveld». Sluttkortet er langt: tid og ny bestetid, brakteat ikke funnet, 51 av 66 skilling, ingen tapte hjerter, runene på norsk og engelsk, og så linjene. «Én mangler» står sist, i grått, i samme avsnitt som linje 1. Kortet dekker nesten hele huset og vikingen. Jeg sitter igjen med et resultat og lite av savnet.

**3. Er noe annerledes for den som spiller?**
Ja, sluttkortet, men ikke selve spillingen: Bildene fra kampen er like.
- **I II** kan en uten å ha sett I merke at det er mye tekst, at samme setning kommer på engelsk, og at huset blir borte. «Én mangler» er lett å overse, eller å ta for brakteaten eller en skilling.
- **I I** kan en merke at «Én mangler» står alene. En kan også savne tid og skilling, siden begge telles underveis.
- Den ekstra setningen om brøytebilen tror jeg få ville stusse over.

**4. Hvilken hører best sammen med det som er sagt før?**
Utgave I. Ravnen har nettopp sagt «Nå har Loke ham» og «Han hater å vente». Da bør det at én mangler, være det siste en sitter igjen med, og det er det i I. I II drukner det i tall, og «det siste mellom deg og en rolig kveld» skurrer når broren ennå ikke er hentet, om det ikke er ment ironisk.

Dette er galt med I:
- «Én mangler» er fortsatt uklart. Rett etter «Ti av ti runer» kan det leses som en rune eller en ting, og ingenting på kortet peker mot broren.
- Ravnen ved huset sier ingenting, så koblingen må spilleren gjøre selv.
- Den som bryr seg om tid, skilling og brakteat, får ikke vite på kortet hvordan det gikk.

</details>

#### The call at the edge, in Akershus



<details><summary>first try, reader 1: I is before, II after</summary>

**1. Utgave I**
Vikingen løper og hopper over murene på festningen, forbi en ravn med et lite norsk flagg ved seg, leopardmønstrede bein som spreller, og rosa neonfiender. En stor, lys ring brer seg over bildet, og like etter roper en ravn utenfor bildet. Han går fra 3 til 10 mynter og mister ingen hjerter. Jeg sitter igjen med fart og en rar, pyntet festning. Ravnen er noe jeg passerte, og jeg vet ikke hva ropet eller ringen gjaldt.

**2. Utgave II**
Det samme løpet, med de samme myntene og hjertene. Forskjellen er at det står «Vindr!» med bitte små bokstaver ved venstre kant, på to av bildene (0:11.3 og 0:11.7), omtrent når ravnen roper. Jeg sitter igjen med det samme, pluss et ord jeg så vidt rakk å se. Det ligner norrønt for «vind», men ingenting jeg ser, forklarer hva det skal bety her.

**3. Merker en forskjellen?**
Bare ordet «Vindr!», og bare hvis en får øye på det. Det er lite, står kort og ligger ute ved kanten mens en ser fremover. På 0:11.7 står det rett over vikingen, så det kan se ut som om det er han som sier det. Ellers ser jeg ingen forskjell. Den som spiller I, vil neppe merke at noe mangler.

**4. Hvilken hører best sammen med det som er sagt før?**
II, men knapt. Ravnene har snakket hele veien, og den ene sa «Følg med». Da passer det at ropet er et ord og ikke bare en lyd. Ingen av dem fører saken om broren eller Loke videre her.

Det som er galt med II:
- Ordet er for lite og kommer når ravnen alt er ute av bildet, så det er uklart hvem som roper.
- Ravnene har snakket vanlig norsk til nå, og så kommer et fremmed ord uten forklaring.
- Jeg ser ikke at ordet fører til noe i det som følger.

</details>

<details><summary>first try, reader 2: I is after, II before</summary>

**1.** Vikingen løper og hopper over festningsmurene. På en flaggstang henger en leopardmønstret tights med rosa og hvitt nederst, og en ravn lander ved siden av. En lys ring brer seg over bildet, tightsen løsner og flyr foran ham over takene, og et norsk flagg er synlig ved ravnen. Så står det «Vindr!» med liten skrift ved venstre kant i to bilder, omtrent et halvt sekund. Han løper videre mot tårnet med alle tre hjertene og 10 av 79 mynter.

Jeg sitter igjen med at ravnen ropte på vinden, og at den tok tightsen. At det er ravnen som roper, slutter jeg av teksten under arket og av at den er utenfor bildet på den siden.

**2.** Det samme skjer, med samme tider, hopp og mynter, men «Vindr!» står der ikke. Jeg sitter igjen med en rar tights som blåste av stanga og fløy av gårde. Ringen og ravnen tyder på at ravnen gjorde det, men det må jeg gjette meg til.

**3.** Ja, men lite. I I kan en merke at det dukker opp et ord, hvis en rekker å se det i fart. I II er det ikke noe i bildene som virker borte, så der merker en neppe at noe mangler. Ravneropet er oppgitt i begge, men jeg kan ikke høre om det låter likt. Selve spillingen ser lik ut.

**4.** I, med knapp margin. Ravnene har snakket fra starten, og en av dem sa «Følg med». Da passer det at ravnen har et ord for det den gjør, og «Vindr!» knytter ropet til vindkastet.

Det som er galt med I, er at ordet er lite, kort og kommer etter at tightsen har løsnet. Det står dessuten ved kanten mens ravnen er ute av bildet, og i det andre bildet havner det rett over hodet på vikingen, så det ser ut som han sier det. Ravnene har ellers snakket vanlig norsk, så den gammelmodige formen kan også forvirre. Ingen av utgavene viser noen tydelig kobling til broren eller Loke i dette øyeblikket.

</details>

<details><summary>reader 1: I is before, II after</summary>

**1. Utgave I**
Vikingen løper og hopper mot høyre, fra murtrinnene over tårnet og bort til de hvite bygningene. Han passerer en ravn som sitter ved et lite norsk flagg på tårnet, og en lys ring brer seg utover. Så roper en ravn utenfor bildet, men ingenting på skjermen viser det. Han løper videre forbi rosa fiender og har 10 av 79 mynter og tre hjerter til slutt. Jeg sitter igjen med fart, mynter og leopardbein på tak og flaggstang. Ravnen var noe jeg løp forbi, og jeg vet ikke hva den ville.

**2. Utgave II**
Løpet er det samme, med samme tider, mynter og hjerter. Men når ravnen roper, står det «◂ Vindr!» med liten skrift ved venstre kant, på bildene ved 0:11.3 og 0:11.7. Ved 0:12.1 er det borte. Jeg sitter igjen med at noen bak meg ropte noe, kanskje et navn, men ikke med hva det betyr.

**3. Er noe annerledes for den som spiller?**
Ja, ropet har fått ord og retning. Det kan merkes uten å ha sett den andre utgaven, men det er lett å overse: Skriften er bitte liten, står helt i kanten og er borte på rundt et sekund, mens spilleren ser mot høyre. I utgave I kan en ikke merke at noe mangler. Uten lyd får en ikke vite at noen ropte. Ellers ser jeg ingen forskjell.

**4. Hvilken hører best sammen med det som er sagt før?**
Utgave II, med liten margin. Ravnen har sagt at broren er borte og at «vi må hente ham». Da betyr det noe at en ravn roper, og at en ser hvor ropet kommer fra. Er «Vindr» et navn, kan det være broren det ropes på, men det er min gjetning.

Det som er galt med II:
- «Vindr» er ikke nevnt før, så ordet forklarer ingenting. Det kan like gjerne leses som vind eller et kraftord.
- Teksten sier ikke hvem som roper.
- Den er for liten og for kort til å leses i fart.
- Pilen peker bakover mens spilleren løper fremover, så det er uklart om en skal snu eller bare høre det.

</details>

<details><summary>reader 2: I is after, II before</summary>

**1. Utgave I**

Vikingen hopper fra muren, forbi en ravn ved et lite norsk flagg, og videre over murkanten mellom rosa fiender. To strømpebein i leopardmønster henger først fra flaggstangen og stikker siden opp bak takene. En lys ring brer seg over bildet ved 0:10.7. Ved 0:11.3 og 0:11.7 står det «◂ Vindr!» i liten skrift ved venstre kant, mens ravnen roper utenfor bildet. Han mister ingen hjerter og går fra 3 til 10 av 79 i telleren.

Jeg sitter igjen med fart, rare bein og at noen bak meg ropte et ord. Jeg ser ikke hva ropet fører til.

**2. Utgave II**

Det samme løpet, med samme tider, fiender, ring og teller. Ravnen roper også her, men det står ingenting på skjermen om det. Jeg sitter igjen med farten og beina. Ropet er bare en lyd, og ringen står uforklart.

**3. Er noe annerledes for den som spiller?**

Ja, men lite. Det eneste jeg finner, er «◂ Vindr!», som står i I og mangler i II. I I kan en merke at noen roper, hva som ropes og at det kommer fra venstre, også uten lyd. Skriften er liten, står kort og ligger i kanten mens en ser fremover, så mange vil nok gå glipp av den. Den som spiller II, vil neppe merke at noe mangler.

**4. Hvilken hører best sammen med det som er sagt før?**

Utgave I, med liten margin. Ravnene har snakket fra begynnelsen, og den ene har sagt «Følg med». Da passer det at ropet har ord og retning.

Det som er galt med I:
- «Vindr!» blir ikke forklart. Det ligner norrønt for vind, men jeg ser ikke om det er et navn, en advarsel eller en kraft.
- Pilen peker bakover, mens spilleren løper fremover.
- Teksten er for liten og for kort fremme til å leses i fart.
- Ingenting her knytter ropet tydelig til broren som skal hentes.

</details>

#### The fire



<details><summary>reader 1: I is before, II after</summary>

**1. Utgave I**
Vikingen løper gjennom mørk skog med lykt. En stein reiser seg og viser seg å være et troll med hockeysveis fra Loke. Det blir til stein, en tredjedel om gangen, til sola står opp og banen er klart. Jeg sitter igjen med en fin bossidé og en god overgang fra natt til morgen. Trollet er morsomt, og litt synd på. Om ravnen og broren får jeg ingenting nytt, bare et rop utenfor bildet.

**2. Utgave II**
Det samme skjer, men rett før trollet sitter vikingen ved et bål, og ravnen forteller om broren sin. Han ser ti trekk framover, men det ellevte er som regel en vegg. Han sa «Følg med», fløy rett i Akershus festning og lo hele veien hjem. «Jeg bar ham.» Så er de stille litt. Det er dette jeg sitter igjen med, mer enn trollet: Broren er blitt en bestemt person, og ravnen savner ham uten å si det.

**3. Merkes det uten å ha sett den andre?**
Ja, i II. Løpet stanser, klokka står på 0:31.9, ansiktene kommer i nærbilde, og «Hopp» blir til «Videre». Etterpå er trollkampen, tiden og resultatet de samme. Den som spiller I, vil neppe merke at noe mangler.

**4. Hvilken hører best sammen med det som er sagt før?**
II. «Følg med» er det aller første som blir sagt, av den andre ravnen, og her får ordene en historie. «Hm?» kommer også igjen. «Broren min kom ikke hjem i går» får mer tyngde når vi hører at ravnen en gang bar ham hjem. I holder fast ved Loke og tonen i skiltene, men lar letingen etter broren ligge.

Dette er galt med II:
- Samtalen stanser farten rett før bossen, og den handler ikke om trollet.
- Rådet om å lokke trollet inn i lyset kommer samtidig med at ravnen begynner å snakke, så det er lett å miste.
- «Videre» ligger der «Hopp» lå. Den som er midt i et hopp, kan komme til å trykke bort en replikk.
- Ingenting etterpå tar opp igjen det ravnen fortalte, heller ikke sluttskjermen.

</details>

<details><summary>reader 2: I is after, II before</summary>

**1. Utgave I**
Vikingen løper gjennom mørket og havner ved et bål, og klokka står på 0:31.9 mens ravnen forteller. Broren ser ti trekk framover, men det ellevte er som regel en vegg. Han sa «Følg med», fløy rett i Akershus festning og lo hele veien hjem. «Jeg bar ham.» Så er det stille litt før trollet kommer, blir lyst til stein, og sola står opp.

Jeg sitter igjen med broren: skarp, overmodig og morsom. Og med at ravnen er glad i ham og er den som bærer. «Jeg bar ham» er morsomt og sårt på én gang.

**2. Utgave II**
Det samme løpet, men uten stans og samtale. Det går rett fra skogen til trollet, som blir til stein på samme måte, med samme tid og like mange skilling. Jeg sitter igjen med trollet med hockeysveis og soloppgangen. Det er en fin og tydelig seier, men den sier ikke noe om ravnen eller broren.

**3. Merkes forskjellen?**
Ja, i I. Løpet stanser, ansiktene fyller nedre del av skjermen, og «Hopp» blir til «Videre». Det merker en uten å ha sett den andre. I II er det ikke noe som røper at noe mangler. En vil neppe savne samtalen, bare ikke få vite mer om broren her.

**4. Hvilken hører best sammen med det som er sagt før?**
Utgave I. Den første replikken i spillet er den andre ravnens «Følg med.», og her får den en historie. «Hele veien hjem» svarer også på «Broren min kom ikke hjem i går»: Sist bar ravnen ham hjem, nå må han hentes. II motsier ingenting, men lar tråden ligge.

Dette er galt med I:
- Den stanser et løp i fart, rett før banens største kamp. Den som vil spille, må trykke seg gjennom fem replikker fra ravnen og et «Hm?».
- Rådet om å lokke trollet inn i lyset kommer like ved samtalen og kan drukne i den. Det gjentas riktignok senere.
- Trollet kommer så tett på at «Jeg bar ham» får kort tid til å virke.
- «Følg med» ble sagt helt i begynnelsen, så noen vil ha glemt det og gå glipp av koblingen.
- Det er trangt på skjermen: «Rykk» og «Videre» ligger delvis over ansiktene, og stedsskiltet er kuttet i kanten.

</details>

#### The old save



<details><summary>first try, reader 1: I is before, II after</summary>

**1. Utgave I**
- Spilleren står på et nattlig T-banekart ved Bygdøy, den første banen som ikke er tatt.
- Banen går forbi Fram, Kon-Tiki og Osebergskipet. Underveis får en skjoldet, og banen fullføres på 1:01.2 med 42 av 67 skilling og uten å miste et hjerte. Brakteaten blir ikke funnet.
- Den ellevte runen lyser, og på kartet er Vigeland neste.
- Jeg sitter igjen med framgang, en ny evne og litt museumshistorie. Jeg vet ikke hvem jeg er, hvorfor jeg samler runer, eller hvem som er motstanderen.

**2. Utgave II**
- To ravner sitter ved et brettspill over Oslo om natten. Byen blir rosa, den ene sier «Følg med.» og flyr ut i den, og den andre sitter igjen til det blir dag.
- Så starter Langkaia, den første banen. En ravn forteller at broren ikke kom hjem, at Loke er i byen, og at «vi må hente ham».
- Det slutter midt i banen, etter 25,6 sekunder, med en ravn ved to rosa støvler på påler.
- Jeg sitter igjen med et oppdrag, en motstander og en ravn med tørr humor, men ingen ny framgang.

**3. Merkes det uten å ha sett den andre?**
Ja.
- I II merker en at en er tilbake på bane 1, selv om ti runer alt er tatt. Ingenting på bildene forklarer hvorfor.
- I I fortsetter en der en slapp. En kan merke at ingen sier hva det hele gjelder, men ikke at en bestemt scene mangler.

**4. Hvilken hører best sammen med det som er sagt før?**
Ingenting er sagt før, så på replikkene alene kan ingen av dem vinne. Målt mot situasjonen, ti baner spilt og seks igjen, velger jeg I, fordi den går rett til den ellevte. II passer bedre for en som begynner helt på nytt, selv om den er klart best på å fortelle hvorfor en spiller.

Dette er galt med I:
- Den som har vært lenge borte, får ingen påminnelse om historien. Verken Loke eller ravnene blir nevnt.
- Hjelpeteksten snakker om piltaster, Shift og R på en mobil med knapper på skjermen. Det samme gjelder II.
- Skjoldet forklares med «Hold pil ned», mens knappen på skjermen heter «Skjold».

</details>

<details><summary>first try, reader 2: I is after, II before</summary>

**1. Utgave I**

Det åpner med to ravner over et brettspill, høyt over Oslo om natten. Byen blir rosa og neonfarget, den ene ravnen sier «Følg med.» og flyr ut i den. Så blir det morgen, og den andre sitter alene igjen.

Deretter starter Langkaia, med markøren på den første runen, enda ti runer alt er gull. Ravnen på benken forteller at broren ikke kom hjem, at Loke er i byen, og at «vi må hente ham». Vikingen løper videre, og arket slutter midt i banen, på 32 av 79 skilling.

Jeg sitter igjen med et oppdrag og en grunn til å spille: finn broren. Men jeg har ikke kommet lenger enn jeg var.

**2. Utgave II**

Det åpner på T-banekartet, ved Bygdøy, den ellevte banen. Vikingen går gjennom museene, får skjoldet og fullfører på 1:01.2 uten å miste et hjerte. Den ellevte runen blir gull, og på kartet er Vigeland neste.

Jeg sitter igjen med en ny bane, en ny evne og fem baner igjen. Jeg vet ikke hvorfor vikingen gjør dette. Verken ravnene, broren eller Loke er nevnt.

**3. Merkes forskjellen uten å ha sett den andre?**

Ja.
- **I I** merker spilleren at hen er tilbake på en bane som alt er klart, mens runene øverst viser ti ferdige. Det kan virke som om spillet har glemt hvor hen var, eller som en ny start med historie.
- **I II** merker spilleren at spillet husker hvor hen var. Hen kan også merke at ingenting minner om hva det handler om, men ikke at en bestemt scene mangler.

**4. Hvilken hører best sammen med det som er sagt før?**

Ingenting er sagt før, så på ordene alene passer ingen bedre enn den andre. Ut fra situasjonen, ti baner spilt og seks igjen, velger jeg II, fordi den fortsetter der spilleren slapp.

Det som er galt med II, er at den ikke gir noen påminnelse etter lang tid: ikke hvem man er, hva man leter etter eller hvorfor. Historien i I er nettopp det som mangler. Hjelpeteksten viser også til piltaster, Shift og «pil ned», enda dette er en mobil med knapper på skjermen. Tastaturhjelpen ved banestart har I også.

</details>

<details><summary>reader 1: I is before, II after</summary>

**1. Utgave I**
Spilleren står på T-banekartet ved Bygdøy, den ellevte banen, og spiller den fra start til mål. Det går forbi Fram, Kon-Tiki og Osebergskipet, og underveis får en skjoldet. Banen er ferdig på 1:01.2, med 42 av 67 skilling og uten tapt hjerte, men brakteaten er ikke funnet. Så er en tilbake på kartet, med den ellevte runen tent og Vigeland som neste stopp.

Jeg sitter igjen med framgang, en ny evne og litt museumshistorie. Jeg vet ikke hvorfor vikingen er ute, eller hva runene skal brukes til.

**2. Utgave II**
To ravner sitter ved et brettspill over byen om natten. Den ene sier «Følg med», byen blir neonfarget, og den flyr ut. Om morgenen er bare den andre igjen. Så er spilleren på Langkaia, den første banen, som alt er merket som klart. Der forteller ravnen at broren ikke kom hjem, at Loke er i byen, og at «vi må hente ham».

Jeg sitter igjen med et oppdrag, en motstander og en ravn å følge. Banen er ikke ferdig når bildene slutter, og ingen ny rune er tent.

**3. Merker spilleren noe uten å ha sett den andre?**
Ja, mest i II. Der har en ti runer, men er tilbake på den første banen og får en historie som høres ut som en begynnelse. Det kan kjennes som om spillet har startet på nytt. Bildene viser ikke om spilleren valgte banen selv eller ble satt der.

I I fortsetter en der en slapp. En kan merke at ingen forklarer hva det hele gjelder, men ikke at en scene med ravner mangler.

**4. Hvilken hører best sammen med det som er sagt før?**
Ingenting er sagt før, så replikkene kan ikke avgjøre det. Ut fra situasjonen, ti baner spilt og seks igjen, velger jeg I, fordi den går rett på den ellevte. II er klart bedre til å gi en grunn til å spille, men passer dårligere med hvor langt spilleren er kommet.

Dette er galt med I:
- Den som har vært lenge borte, får ingen påminnelse om historien eller målet.
- Hjelpen snakker om piltaster, Shift og X, og skjoldet om «pil ned», enda spilleren har knapper på skjermen. Tastaturhjelpen står også i II.

</details>

<details><summary>reader 2: I is after, II before</summary>

**1. Utgave I**

To ravner sitter over Oslo om natten med et brettspill. Byen blir rosa og neonfarget, den ene sier «Følg med.» og flyr ut i den. Så er det dag, og den andre sitter alene.

Deretter står spilleren på kartet ved Langkaia, som alt er krysset av, og spiller den banen. Ravnen på benken sier at broren ikke kom hjem, at Loke er i byen, og at «vi må hente ham». Arket slutter midt i banen, etter 34 sekunder.

Jeg sitter igjen med et oppdrag, en motstander og en følgesvenn, men ingen ny rune og ingen fullført bane.

**2. Utgave II**

Spilleren står på kartet ved Bygdøy, den ellevte banen, og spiller den helt ut: båter, Fram, Kon-Tiki og Osebergskipet. Underveis får en skjoldet. Banen er ferdig på 1:01.2, den ellevte runen lyser, og Vigeland er neste.

Jeg sitter igjen med framgang, en ny evne og litt museumshistorie. Jeg vet ikke hvorfor vikingen gjør dette, og verken Loke eller ravnene er nevnt.

**3. Merkes forskjellen uten å ha sett den andre?**

Ja. I I merker en at det fortelles en historie, og at en er på en bane en alt har klart. I II merker en at en fortsetter der en slapp, og får noe nytt å bruke. At historien mangler i II, merker en neppe som et hull, bare som et spill uten forklaring.

**4. Hvilken hører best sammen med det som er sagt før?**

Ingenting er sagt før, så ingen av dem kan stemme eller skurre med det. Jeg kan bare måle mot situasjonen: ti baner klart, seks igjen. Da velger jeg II, med liten margin, fordi den går rett til det som er uspilt. I er den bedre åpningen på en fortelling, men den kommer som en begynnelse for en som har ti baner bak seg, og fører til den første av dem. Om spillet sender en dit eller spilleren valgte det selv, kan jeg ikke se.

Dette er galt med II:
- Den som har vært lenge borte, får ingen påminnelse om hva det hele gjelder, og ingen grunn til å fortsette utover neste rune.
- Det står «Ny bestetid» på en bane som ser ut til å være spilt for første gang.
- Skjoldet forklares med «Hold pil ned», enda mobilen har en egen Skjold-knapp. Hjelpeteksten om piltaster og Shift har samme feil, men den står i begge utgavene.

</details>
