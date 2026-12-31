# Order 151: the trail

Written 31 December 2026 by the lead session. Order 150 put a raven on the quay who says «Vi må hente ham.» After that the game has seventeen levels, and in sixteen of them nobody remembers it. Lars said yes to the story on 30 December ([`../STORY.md`](../STORY.md), [ADR 0132](../../adr/0132-the-raven-looks-for-his-brother.md)): "just go for it". **This round gives the search its first three stations: Akershus, Rådhuset and Slottet.** The brother has been in each of them, and he has just left.

It serves **W1** (story and characters) and **W3** (tone), and **S4** (something new in each level). Of the three promises ([0108](../../adr/0108-what-it-should-feel-like.md)) it is the second: *it is Oslo, and you want it back*. The first still wins: he does what you meant, at once.

**What a player will notice:** the raven is there in the next levels too. There is a hole in the fortress wall in the shape of a bird. Somewhere stands a single chair with a bottle cap on it, and further on another. The raven calls; first nobody answers, then the bells, and at Slottet he says what the answer ought to be. Then he sees Loki on the balcony, and flies.

Read `STORY.md` whole first, then order 150's `after.md` (`apps/viking/tools/review/o150/after.md`, section 8 above all) and DESIGN's "The raven who comes along". ADR 0136, 0137 and 0138 hold here too.

## What carries this round

Order 147 taught that what works is what is not said, and order 150 that the faces do the work. Here there are three lines of words in three levels. The rest is **what a player sees for himself**: a dent, a chair, a bottle cap, another chair. Nobody points at it, no sign explains it, no arrow, no glow, no sound to say that something was found. Whoever runs past has lost nothing. Whoever stops thinks: *was he here?* And at the second chair: *somebody is expected*.

So each thing must be **seen by one who runs** (stands clear of what is round it, long enough in the picture, at 360 x 780) and **understood by one who stops**. Show the pictures to readers who have not seen the text (as order 147 did, Sonnet, low effort), one at a time, and ask what they see. What they get wrong is the useful part.

## 1. Akershus: the wall, and a chair

- **The raven's places,** five to seven, as DESIGN says. Not the last flag: an enemy crow flies right there.
- **He calls from the first flag,** as at Langkaia, and nobody answers.
- **The dent.** In the wall of the fortress «aldri tatt ved beleiring» there is the mark of a bird that flew straight into it: wings out, bill first, cracks round it, a feather's outline or two. It is an old dent, weathered, with moss in it, not a bullet hole and not a cartoon. It is as large as a raven of ours is, and it is where he passes close, not far up. In Nordmarka the raven will tell who made it. **Here he only looks at it a little too long, and then looks away** (one pose, one place beside it).
- **The chair.** Where Loki's things stand further in: one chair, set out for an audience of one, turned toward his stage. On the seat lies a bottle cap. It is the same chair every time in the story (order 147 drew it: `chair` in `src/page/place.ts`), so take its shape and colour from there, small.

## 2. Rådhuset: only the bells

- **The raven's places.** It rains here: now and then he shakes himself.
- **He calls among the bells and not from the first flag:** from the flag under the towers. In the second and a half where nobody has answered before, **the bells answer.** A few strokes from the carillon that is there, soft, not a tune anybody knows. He looks up; then he sees what it was. That pose is the whole scene.
- **Loki's poster** hangs among the bells. At the bottom, in small letters that he can read who stops: «Betalt av en president som ikke fikk prisen.» / "Paid for by a president who did not get the prize." To the letter. Nobody is named or drawn ([0050](../../adr/0050-the-glamour.md)). The opening card is not touched: whether it moves here is a question Lars has not answered.

## 3. Slottet: the right word, and the balcony

- **At the first flag he calls, and then it becomes a talk** by the rules of ADR 0137 (stand still and you get it, run and you are not held, he tries again later):

> Vindr! / Da skal han svare «Váfuðr». / Samme vind. Finere ord.

  To the letter from [`../story/script.json`](../story/script.json), scene `slottet`; the test holds them there. The first line is the call itself, so he who runs has heard that much. The viking says nothing and has his face to say it with. On «Finere ord.» the raven thinks his brother is a show-off, and misses him; the second is not to be seen by anybody who asks him.
- **This line must have stuck when Ekeberg comes,** where the right answer comes at last and the raven is gone before it is over. A player who has not got it at the first flag gets it at the last place, as at Langkaia.
- **The balcony.** Loki waves there today, and goes in backwards behind his curtain, the wig last ([0110](../../adr/0110-he-may-be-nearly-caught.md); `src/show/balcony.ts`). Now the raven, wherever he sits, sees him, and **flies straight at him**: no small flight from place to place, but as fast as he can. He comes too late. The curtain sways. On the balcony stands one chair with a bottle cap on it. **He sits down in it,** for a moment, small. Then he flies on. No words, no sound but the wings. (In the last scene of the game he sits down in that chair again. So let it be the same chair, and the same way of sitting.)
- When the rune is taken Loki's curtain falls and the one the crowd did come for walks out, as today. See that the chair does not stand in the way of that.
- It must work for one who runs: the show is over well before he can be reached, and nothing waits for it.

## 4. When a crow is stomped

In every level that has the raven: he leans in, looks at the crow, and shakes his head. It is not him. Once a level is enough. (He must not do it for a pigeon.)

## 5. Signs that keep quiet

ADR 0138 in these three levels: a sign that only tells is quiet, one that warns or helps speaks as today. Decide sign by sign and say why; no word is changed. The share of the steps with words up must be lower than today in each of the three, the talk counted in.

## 6. What order 150 left that belongs here

- At the first flag he is half out of the picture for one who walks on during the silence. Look at how it is in these levels, and find something that helps everywhere if there is something simple (which way the view looks, where he sits, when he calls).
- One table for which scene a level has, instead of the one name in `alive/company.ts`. Nordmarka, Stortinget and Ekeberg come next: make what they need easy, and nothing more.

## Not in this round

Holmenkollen's footprints, Akerselva, Nordmarka's fire, Stortinget and Ekeberg. The opening page. Any other line of the story. Rules, enemies, ledges.

## Prove it

- **Newcomers,** two on your build (Sonnet, low effort, one at a time), who play Langkaia, Akershus, Rådhuset and Slottet in turn and are told nothing of the story. Ask afterwards: *What has happened here? What do you think has become of the brother? What does Loki want with him?* Answers whole in `after.md`. Did they see the dent, the chairs, the cap? Where did they learn the word that is the right answer?
- **One film of each level's scene,** upright: the dent, the bells, the balcony. Look at them whole. Is it crowded? Then take something away.
- Every run file, ghost and time identical to the byte. The other fourteen levels' pictures and the front page's 28 identical, Langkaia's too, but for the crow if there is one.
- He is never held, never hides anything, and never sits where one lands (the tests of order 150, extended to the three).
- **Weight:** first script at most 300 bytes gzipped more, never over 58,500. No frame dearer, timed turn about on this Pi. Nothing takes longer than 12 ms to be seen for the first time ([0103](../../adr/0103-made-as-it-comes-into-view.md)).
- `packages/maze` untouched. No image, font or audio files. Nothing personal, nobody real.

## Addresses

For Lars and for me: one for each scene, a little before it, whatever is saved in his browser, and saving nothing. Stand there twenty seconds in the rules alone before one goes in `for-lars.md` (lessons, order 146).

## Records

An ADR for the trail (what may be found and how it is not pointed at), and one more only if something in 0136 to 0138 had to give. The next free number is 0139. DESIGN.md, HANDOVER.md, the handbook, lessons. `for-lars.md`: the addresses and **one** question. Working notes in `apps/viking/tools/review/o151/`: `before.md`, `after.md`, `aspects.md` (what you believe each aspect did; the lead moves the scores).

## If you cannot do all of it

Slottet's talk and the balcony, very good. Then Akershus with the dent and the chair. Then Rådhuset. Then the signs. Then the crow. Start nothing new when about half of what you can hold is used.

## Hand back

What a player notices, first; the newcomers' answers; what you departed from and why; what you found and did not fix; the numbers; what only a person can judge; and for Holmenkollen, Nordmarka and Stortinget where he should sit and what it would take. The films, and three stills I should look at. Commit as you go, one scene a commit, so that each can be undone alone. Do not push.
