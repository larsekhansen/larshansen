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
- 15:35 Built `script.json` (what a player sees and hears, no reasons), `view.py`, `readers.py` (eight readers, three models, a part at a time). First run, on the version before the rewrite:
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
- 15:45 `spoken-norwegian.md` in (study A, second half). Its writer made the checklist before opening the story, then read every line with it. The pattern: English puts the words straight ahead where
  spoken Norwegian clefts («det er han som ...») or adds a small «da». To change: «Eller så han ikke hånda» (reads as "eller så ..."), «Det sier bare jotner», «En gang husket jeg ham som forsiktig»,
  «Du tar bakken. Jeg tar lufta.» (an American heist film), «Funket hva?». Should change: «Men denne gangen har Loke ham», «Og hvem må hente ham? Hver gang?», «Husker han det aldri?», «Sett deg.»
  (an order, not a politeness), «kanten holder», «Og hvem skulle ha hentet meg?». Quite right as they are: about thirty, «Nå er han død igjen.» among them, which it proposed by itself. Its own
  warning: the same kind of reader may have the same ear.
