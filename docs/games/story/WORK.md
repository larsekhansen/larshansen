# The work on the story: parts, method, log

Begun 30 December 2026, 15:25. Lars, before he left:

> Gåd gjennom språk og replikker og slikt for naturlig språk. Make in non-trite if possible. Take head from great movies and written works if that makes sense. Make study some analyses
> of tropes and so on and how to avoid them. But first, divide up the work in a way that makes sense. delmål. ... When done i want a short film that sums up the work and creative
> functions used and so on. Like an analysis done on our own work. Critique the work like you would a great work. Then use that critique to make it better. And just find similar smart
> ways to make sure bias isnt an issue. But in case we use a looooot of tokens on this, plan out the ideas and write them down - both first, and as you go.

The story is [`../STORY.md`](../STORY.md). Whoever picks this up: read the log at the end first; it says what is done and what is next.

## What a story in a game can be divided into

1. **The thought**: what it is about, and whether events carry it or only words.
2. **The people**: what each wants, hides and never says; how each talks.
3. **The chain**: what follows from what; what is planted and what is paid.
4. **The scenes**: what is going on under the words in each.
5. **The lines**: natural Norwegian, natural English, each its own text.
6. **The pictures and the silence**: what is told without words.
7. **The player's hand**: what he does himself.
8. **The time**: spacing over sixteen levels, short sittings, forgetting.
9. **The borrowed**: tropes, myth, other works; what is ours in how we use them.

Parts 1, 3 and 7 had their first round today (three analyses). The weakest known are 5 (Lars found a line that is not Norwegian in a minute) and 9 (nobody has looked for it).

## The parts of the work

| # | Goal | Done when |
|---|---|---|
| A | **Study.** Which tropes the story touches, what makes each trite, how admired works got away with the same thing. What makes written Norwegian talk sound spoken | Two short papers with sources, `tropes.md` and `spoken-norwegian.md`, each ending in a checklist |
| B | **The criteria, fixed before the rewrite.** So that the rewrite is not judged by what it happens to be good at | A list in this file, committed before any line is changed |
| C | **The lines.** Every line against the checklist; other ways for each weak one | Blind test passed, see below |
| D | **The scenes and the tropes.** Changes in what happens, only where A shows that it is needed | The new version, with what was changed and why |
| E | **The critique.** The whole read as one reads a great work, by somebody who does not know who made it, and by somebody whose task is to show that it is trite | `critique.md` |
| F | **The rewrite after the critique** | Preferred blind to the version before it, or the older one stays |
| G | **The film.** Two to three minutes: what it is, how it is made, which devices, what is still weak | A film he can open on his phone |

## The criteria (B), fixed at 15:26 on 30 December, before any line was changed

Measured on readers who get only what a player sees and hears, eight of them, two or more models:

1. **The goal.** After Langkaia alone, at least 7 of 8 can say whom he is looking for and what the player is to do.
2. **The death is real.** After Ekeberg and before "Again", at least 7 of 8 believe that the brother is dead, and none calls the scream funny.
3. **The turn works.** At "Again", at least 6 of 8 say that it is funny, and at least 6 of 8 say that it does not make the scream false.
4. **The question is open.** Asked at the end why the brother died, at least three of the four answers are named, and none by more than half of the readers.
5. **The one unspoken thing is found.** At least 4 of 8 say, unasked, that the raven has a part in his brother's death or blames himself.
6. **The end.** At least 6 of 8 can say what «Nei.» and «Igjen?» mean at the end, in their own words, and do not all say the same.

Measured on the lines:

7. **Norwegian.** Blind judges who find the control lines say of every line that a living person could have said it.
8. **Short.** No line over 60 signs; no more words in all than the second version has.
9. **Nothing is said that the picture already shows,** and nobody says what the story is about.

Judged:

10. **No device stands as the study calls worn,** unless the reason is written down.
11. **What Lars has decided stands:** the brothers, the killing by Loki, the scream in the old tongue, "Again" after the grief, the question that is never answered, the names that are never said.

## Against our own bias

- **He who writes does not judge.** Judges get no history, no reasons, no names of versions.
- **Blind and shuffled.** Old and new lie side by side as A and B in random order, drawn by a script; the key is opened afterwards.
- **Control lines.** Lars said that «Nå har han gått og dødd igjen» is not idiomatic; a reader of ours had praised it. So that line, others known to be bad, and lines from real
  Norwegian people lie among ours. A judge that does not find them is not believed.
- **A test and not an opinion, where one can be made.** Readers get only what a player sees and answer: who is the bird, what do you want, what happened, why did he die? If one answer to the
  last takes nearly everybody, "never settled" has failed, whatever we think of the lines.
- **Different models** judge, for one model has one taste. They are still all relatives of the writer: what none of them can find, only people can. That is said, not hidden.
- **A stop.** Two rounds of rewriting at most. A new version that is not preferred blind is thrown away.
- **Weak results are written down** as well as good ones.

## What it may cost

The week stood at 24 % when this began. This work stops at 34 %, whatever is left undone, and the film is made from what there is. Checked between the parts.
The machine: the lead is measuring order 148. Nothing heavy (browser, encoding) runs without asking it first.

## Log

- 15:25 Plan written. Next: A, two readers with web access; B, the criteria.
- 15:28 Built `script.json` (what a player sees and hears, no reasons), `view.py`, `readers.py` (eight readers, three models, a part at a time). First run, on the version before the rewrite:
  `read-1-before.json`.

  | Criterion | Wanted | Got | |
  |---|---|---|---|
  | 1 the goal | 7 of 8 | 5 | fails: the three smallest models think the raven is looking for Loki. Two more think the brother's name is Vindr |
  | 2 the death | 7 of 8, nobody laughs | 8, nobody | holds; but the scream is "a Munch gimmick", "disturbingly put on", "predictable" to three |
  | 3 the turn | 6 funny, 6 "not false" | 6, 4 | fails: four say it makes the scream a little false. Nobody says yes outright |
  | 4 the open question | three answers, none over half | four, but one has 6 of 8 | **fails**: nearly everybody believes he stepped in to save his brother |
  | 5 the unspoken | 4 of 8 | 6 | holds, and it is the best thing in it: "he calls him an idiot instead" |
  | 6 the end | 6 of 8 | 7 | holds: "a generous lie", "do you want to die on me once more?" |

  Called weakest: «Herregud. Og det er han som skal være den smarte!» (two), «Samme vind. Finere ord.» ("a writer explaining his password"), «Én rune var for lite. Vi prøver seks.» ("the
  game giving me my task"), «... Nei. Det er jeg som husker.» (one; three others call it the best), the text about the president (two, and three ask where he went). Not understood: the Old
  Norse words, and «Spør ham om han mente det.» (three). Called best: «... Det er jeg som husker.» (3), «Stolen er varm ennå.» (2), «Han sa at det var tirsdag.» (2), «Og hvem skulle ha hentet meg?»

  An idea that came of it, for D: the brother does not step into the way of a hand. He takes Loki's wig. «Følg med.» Then the hand comes, as it always comes for the wig: in the game's very
  first five seconds the wig is left hanging in the air and a hand comes up for it (ADR 0106). A god made ridiculous by a bird, and a hand that only wanted its hair back: idiot, whim, plan, to draw the
  anger from his brother, or he never saw it. Nothing in it says which.
- 15:32 `spoken-norwegian.md` in (study A, second half). Its writer made the checklist before opening the story, then read every line with it. The pattern: English puts the words straight ahead where
  spoken Norwegian clefts («det er han som ...») or adds a small «da». To change: «Eller så han ikke hånda» (reads as "eller så ..."), «Det sier bare jotner», «En gang husket jeg ham som forsiktig»,
  «Du tar bakken. Jeg tar lufta.» (an American heist film), «Funket hva?». Should change: «Men denne gangen har Loke ham», «Og hvem må hente ham? Hver gang?», «Husker han det aldri?», «Sett deg.»
  (an order, not a politeness), «kanten holder», «Og hvem skulle ha hentet meg?». Quite right as they are: about thirty, «Nå er han død igjen.» among them, which it proposed by itself. Its own
  warning: the same kind of reader may have the same ear.
- 15:35 `tropes.md` in (study A, first half): 21 devices, 11 saved, 4 unsure, 6 worn wholly or partly. Two of our lines had another life already: "Watch this" (an old joke about last words) and "it was
  Tuesday" (a film villain's famous line).
- 15:39 **The blind judges of single lines failed their own test** (`lines.py`, `lines-1-judges-that-failed.json`): all five passed «Nå har han gått og dødd igjen», the very line Lars had thrown out. So nothing they said is
  used, and criterion 7 cannot be met this way. Instead `archive.py` counts phrases in the National Library's scanned books and newspapers, an ear not related to the writer: «vær så god og sitt» 8 128,
  «gått og dødd» 5; «holdt nebbet» over «holdt nebb» two to one in books. The last word on the Norwegian is Lars's.
- 15:37-15:47 C and D as one, five versions, read by the eight after three of them. What the readers and the side-by-side test undid again: «Han sa trikken var forsinket» (seven of eight wanted the weekday back;
  it is now Wednesday, Odin's own day, which nobody points out), «Også vind. Han må alltid ha et finere ord», «Det var ikke ham», «Hadde det vært meg, hvem skulle hentet meg da?», the silence at Østensjøvannet.
  What they kept: he takes the wig; the hand that has fetched it once before; the raven lays its beak to his, as when they met; Loki bows with him in his arm like a bouquet; "He doesn't hear well when he's dead."

  | Criterion | Wanted | Before | Now |
  |---|---|---|---|
  | 1 the goal | 7 of 8 | 5 | **8** |
  | 2 the death | 7 of 8 | 8 | 8 (5 in the version between, when nobody saw him lie there) |
  | 3 funny; not false | 6; 6 | 6; 4 | **7; 6** |
  | 4 the open question | none over half | 6 of 8 on one | **4 of 8** "impossible to say", 3 yes, 1 no |
  | 5 the unspoken | 4 of 8 | 6 | 6 |
  | 6 the end | 6 of 8 | 7 | 5, but two answered about another «Nei.»; asked again below |
  | 8 the length | 274 / 283 words | 274 / 283 | 274 / 280 |

  Side by side with the version before, half of the judges getting them the other way round (`ab.py`): 8 of 8 would keep the new one, 8 find it funnier, 7 are more struck by the death, 6 find the old one more worn and
  none the new one. The last words with the wig in his beak against the same scene silent: 8 of 8 for the wig. They are all models, and models may share a taste; that is what this cannot tell us.
  Not solved: three of eight call the text about the president the weakest thing in it. It is Lars's own premise and stands in the game today, so it is for him to say.
- 15:49 **E, the critique.** Four critics, blind ([`critics/`](critics/)); what they said and what came of it is in [`critique.md`](critique.md). The prosecutor gave up the case: "that the whole is trite, I cannot prove."
- 15:50-15:56 **F, two rounds.** First round: the player calls when the raven cannot; the feather lies dead; the president to Rådhuset; «Han kom bare for parykken». Against the version before: 7 of 8 keep it, 8 more struck, 8 find the old one more worn.
  Second round: small things one at a time, eight judges each. The seat line 8 to 0; staying in the bow over looking at his hand 7 to 1; without the warm chair 7 to 1.
- 15:54 **Two faults in the method, found on the way.** (1) "What was better in the other one?" makes everybody name something, so a wish to have a line back is worth little until it is tested alone. (2) A control: with the best lines taken out one at a time,
  the judges kept «Jeg bar ham.» 8 to 0 but would have cut «Og hvem skulle ha hentet meg?» 7 to 1, the line readers most often call the best. They like silence too well. So a cut is never decided by them alone; the readers' understanding goes first.
- 15:57 **The last measurement, the two hard ones done twice.**

  | Criterion | Wanted | Approved version | Final |
  |---|---|---|---|
  | 1 the goal | 7 of 8 | 5 | **8** |
  | 2 the death believed | 7 of 8 | 8 | **16 of 16** |
  | 2 ... and nobody calls the scream funny | nobody | nobody | 1 and 1: **not met**; the same kind of reader both times ("a Munch joke") |
  | 3 "Again" is funny | 6 of 8 | 6 | 5 and 5: **not met** |
  | 3 ... and does not make the scream false | 6 of 8 | 4 | 4 and 3: **not met**; the rest say "a little", nobody "yes" |
  | 4 did he mean to die | none over half | "stepped in the way" 6 | cannot say 4, yes 2, no 2 |
  | 5 the raven blames himself, said unasked | 4 of 8 | 6 | 6 |
  | 6 the end understood | 6 of 8 | 7 | 8 on «Nei.»; on «Igjen?» 5, and 3 who hear only that it all repeats itself |
  | 7 every Norwegian line natural | blind judges | - | **cannot be tested so**; counted in the National Library, and left to Lars |
  | 8 no longer than before | 274 / 283 words | 274 / 283 | 269 / 265 |
  | 11 what Lars decided stands | yes | yes | yes, but the president's card, which is asked about |

  In between, two single readings gave 7 and 6 on criterion 3, and were written down here as met. Read twice it is not. One reading by eight is not enough to tell five from seven; believe the earlier numbers accordingly.
  Side by side, the approved version against the final: 8 of 8 keep the final, 8 find it funnier, 6 are more struck by the death, 5 find the old one more worn and 1 the new.
- 16:00-16:10 **G, the film.** "Fuglen som lette etter broren sin", 3 minutes 26 seconds, longer than the two to three planned: every note stands at least long enough to be read, and the seven seconds more are the film waiting for whoever watches to press Call.
  Twelve chapters: the story in half a minute, six devices, the critique, how bias was kept out, what is still weak, the end. A page drawn in code with the game's own figures, in [`film/`](film/): `film.js` is the film, `page.html` the page round it,
  `build.py` puts them together, `index.html` is the result and opens as it is. Checked without a browser by `check.ts` (plays to the end, waits at Call, jumps) and `frames.ts`; then looked at twice in a browser, phone and desktop width.
  What the checking found: the page did not start at all (one name used twice), and three claims said more than the numbers do. They were changed: "two judges had heard it in many films", not all of them; "new lines did not help", not "however we write it".
  Every quotation in the film stands word for word in the raw answers.
- 18:26-18:40 **The last words, spelled again.** The game's lead had the page drawn and shown to readers who had seen nothing before it: of twelve asked, none heard «Følg med» in «Fø'gh mhe'.» and seven heard "Fuck me". Our own readers had come the whole way
  and heard it right in 46 of 48. Both are true, and a line that needs the whole way there is too weak. [`mumble.py`](mumble.py) shows each reader one spelling, cold.

  | Spelling | Heard as «Følg med» / "Keep up", cold | Something rude named | How full the mouth is, 0 to 10 |
  |---|---|---|---|
  | «Fø'gh mhe'.» (before) | 3 of 10 | 4 of 10 | 7.9 |
  | **«Følll mmed.»** | **10 of 10** | **0** | 6.3 |
  | «Følllmmed.» | 9 of 10 | 0 | 7.2 |
  | «Fmøl mmed.» | 7 of 10 | 1 | 7.7 |
  | "Hee' uh'." (before) | 4 of 8 | 0 | 8.1 |
  | **"Keeph uph."** | **7 of 8** | 0 | 6.6 |

  A round before it with eight spellings asked for "even if it was rude", which put the thought in their heads; it is kept (`cold-1-*.json`) but not counted. After the whole way there, 7 of 8 write «Følg med» and one copies the line. Against silence the new
  spelling wins 6 to 2; the old one won 8 to 0. It was chosen all the same: what it loses is taste, and what the old one lost was the scene.
  **Corrected at the same time:** the table above said that nobody laughed at the scream. One reader of eight did, in both of the last readings, and again today.
