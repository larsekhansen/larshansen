# Order 154: again

Written 1 January 2027 by the lead session. A minute ago the raven lost his brother. **This round puts the minute after into the game: a winter night with nobody on the flags, a voice in a dark lane that says "Again.", and the raven turning out to be mostly annoyed.** It is where the story stops being a sorrow and becomes an errand, and where the player gets back what he had before Ekeberg: company, and something to do.

It serves **W1** (story and characters), **W3** (tone and humour) and **S4** (pacing: what a quiet is worth after a loud thing). Of the three promises ([0108](../../adr/0108-what-it-should-feel-like.md)) it is the second and the third: *it is Oslo, and you want it back*, and that one wants to go on.

**What a player will notice:** Gamle Oslo is quiet when he comes. No raven, hardly any music, snow. There is a feather in the viking's belt. In the lane behind the church somebody stops him in the middle of a step. A dozen lines later he has laughed at least once, he knows what they are going to do, and there is a black bird on the next flag again.

**Lars has not answered about Ekeberg's pictures or about which quiet is right** (#503). On his word of 30 December (*"just go for it … and then i guess iterate or rewrite after an analysis"*) this goes in now, made so that all of it can be taken out by one line. The quiet before the first line is two seconds. He has not been told how long each of the three is, and nothing he reads may say so.

Read `STORY.md` whole first, "Gamle Oslo" and "For whoever builds it" twice. Then ADR 0133, 0143, 0144 and 0145, order 153's `after.md` section 9 (`apps/viking/tools/review/o153/after.md`), order 147's section 8, and issue #513.

## What carries this round

**The quiet, the first word, and the third line.** The first «Igjen.» is said with the face from Ekeberg. The annoyance comes at the third line and not before. If the smile comes too early the death was a joke; if it never comes, the player goes on to line 2 with a stone in his shoe. If you have time for one thing twice, it is the way from the last roof to the first line: what he sees, how long, what is not there.

A joke is never inside the heavy moment, only after it. No line is changed.

## 1. The first time, and every other time

- **It has a first time,** as Ekeberg has (`told("nabolaget")`, one entry in `TALKS`): only where Ekeberg has been told and this has not. A save that has the runes and not the story gets the level as it is today until Ekeberg has been told.
- **It is told when the talk is over,** by its last picture or because he left it.
- **It is laid over the level.** Map, counts, run files, ghosts and best times stay the same to the byte, and every other time the level is as it was, with the raven in his places.

## 2. The night he comes to

The first time only:

- **Loki does not gloat.** The northern lights over the town are his head, and he grins (ADR 0115). The first time the grin is not there, from the first frame on: his hair and his shades hang there with no mouth. Look at it whole. If a face without a mouth is worse than one that grins, say so, and let the grin go with the first flag instead. Whatever else goes at which flag stays.
- **Nobody on the flags, and nobody calls.** Nothing remarks on it.
- **Hardly any music:** the snow, his steps, one instrument at the most. It comes back after the talk (part 4). The first flag, the first roofs and the first enemies are as they are.
- **The feather is in his belt.** From now on it is there in every level, wherever Ekeberg has been told, till the wind comes back at the very end of the story. It does not stir: not when he runs, not when he jumps, not in any wind. It is three or four pixels on a small figure, so try it on him in snow, in the dark, in summer and against the forest, both ways round. In the lane's large picture it was taken for a wing under the cape by three of six (#513): mend that there too, if an hour does it.

## 3. The lane

- **The first time, the lane is bare from where he comes down off the last roof to the flag:** no fox and no owl. He is going to stand still there for a while.
- **He is stopped just past the first gravestone (column 87),** on the ground, on his feet. The raven is not seen before it, nor is he pointed at. Whoever jumps the whole way is stopped a few steps further on, as on Ekeberg.
- **The page over the level** (`page/over.ts`), with order 147's own pictures (`page/again.ts`): first the lane with nobody speaking, for two seconds; then the lines, one a press. A press in the quiet is remembered. The first line stands for a second at the least. The first moment is deaf, as on Ekeberg.
- **He may walk on.** STORY.md: each press turns one line, and walking on closes it. A way pressed anew (not one he held as he came) leaves the page once the first line has stood its second. On the glass every tap turns; think out what "walking on" is there, and if there is nothing good, leave it at taps and say so.
- **It snows in the pictures,** as behind the address. Nothing is painted while he runs that takes more than 12 ms ([0103](../../adr/0103-made-as-it-comes-into-view.md)).
- **Sound:** the snow and the church's quiet. The raven's voice under each line as in his other talks. Nothing under «Igjen.» but the word.

## 4. Coming?

- **When the page goes the raven is on the gravestone, and flies:** past him, low, to the flag at column 98, and sits there. It is the first time since Ekeberg that there is somebody on a flag. He must be seen to go there, by one who runs on at once and by one who stands.
- **From there on he is where he is in every level:** the tower's flag, the flag by Kruttverket, the last one by the yellow house. Four to six places, by the rules of ADR 0136. He never calls here, on no visit: after Ekeberg there is nobody to call.
- **The music comes back with him,** a voice at a time, and is whole before the plough wakes.
- **The street at the end stays exactly as it is.** So does the plough, the yellow house and the sky's last flag.

## 5. The words that end the story too early

From STORY.md, "For whoever builds it". They are in `game/story.ts`, which a test holds to a hash: change these and nothing else in it, and move the hash.

- `endOne`: «Linje 1 er vanlige Oslo igjen. Én mangler.» / "Line 1 is plain Oslo again. One is missing."
- `endTwo`: «Synkvervingen letter. Det er én forestilling igjen.» / "The glamour lifts. There is one show left."
- **The sign by Langkaia on the map** gets one line that says where we were: «Broren til ravnen er borte.» / "The raven's brother is missing.", and from Ekeberg on «Loke har ham.» / "Loki has him.", for whoever has been told each. It has four lines now; it must not get longer to look at than it is. The lines about the president stay where they are till Lars has answered.

## 6. Signs

Four in this level. Which keep quiet (0138), sign by sign, no word changed, and none that warns. The share of steps with words up lower than today, the talk not counted, and said with it.

## Not in this round

Line 2's talks. The board on the benches. The opening page. Moving the president's card. New pictures for the talk, but for the feather. Anything about Ekeberg but what section "Prove it" asks.

## Prove it

- **Two newcomers,** one at a time, told nothing. **They begin at Slottet's talk** (it is there he says what the brother is to answer; order 153's two began after it, and neither understood that the word in the sky was an answer), then Nordmarka's fire, then Ekeberg from the flag before the last, then Gamle Oslo to the end or as far as they come. After: *What was the word in the sky at Ekeberg? What did the raven say in the lane, in your own words? When did you first smile after Ekeberg, if you did? What do you want to do now? Did anything seem broken?* Answers whole in `after.md`.
- **Three readers told nothing** for the sky without a grin (what is this, what is it doing), and three for the feather on the small viking, before and after having seen the feather on the deck.
- **Films,** upright and on its side: from the last roof to the raven on the flag, one who runs and one who stands. Look at them whole.
- **Every way he can go:** runs, hops, dashes, stops before the stone, goes back, falls and comes again, loses a life after the talk.
- **Hammering, Back, Escape, turning the phone, losing the tab, reduced motion, a screen reader's text:** each tried in this page too.
- Every run file, ghost and best time the same to the byte. The other levels' pictures the same but for the feather, and that only where Ekeberg is told: the tools' pictures tell nothing, so they must be identical. The front page's 28 identical.
- **Weight:** first script at most 300 bytes gzipped more, never over 58,500. The page's files fetched only by whoever is to see it. Clocks in the lane and on the first roofs level with main.
- `packages/maze` untouched, `packages/pixelkit` only as a viking-only opt-in. No image, font or audio files. Nothing personal, nobody real. No wording that says of any house whose it is.

## Addresses

For Lars and for me, whatever is saved in his browser, and saving nothing: one from the last roof before the lane, and one from the start of the level as it is the first time. Stand there twenty seconds in the rules alone, and look where he is afterwards. The old ones (`?debug&page=…`) go on working.

## Records

ADRs from 0146 for what is decided anew: at least the feather that goes with him, and the talk that stops him (it goes against "only when he stands still", which is Lars's own rule from 29 December; STORY.md has it as the one exception, and he said yes to that). DESIGN.md, HANDOVER.md, the handbook, lessons. `for-lars.md`: the addresses and **one** question. Working notes in `apps/viking/tools/review/o154/`: `before.md`, `after.md`, `aspects.md`.

## If you cannot do all of it

The lane and the talk, very good. Then the raven on the flag after it, and the feather. Then the sky without a grin and the quiet before. Then the words in part 5. Then the signs. Start nothing new when about half of what you can hold is used. **Half of this must not go live:** the one line that takes it out goes in the hand-back, and is tried.

## Hand back

What a player notices, first; the newcomers' answers; what you departed from and why; what you found and did not fix; the numbers, what is not met first; what only a person can judge; and for Bygdøy (the next one, where he calls once more and nobody answers, and the board stands by the bench) what it needs from this. The films, and three stills I should look at: the sky he comes to, him in the lane the step before he is stopped, and the raven on the flag. Commit as you go, one cut a commit, so that each can be undone alone.
