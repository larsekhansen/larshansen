# Order 160, after

What was there before: `before.md`. **It gives the story away, and so does this.** No person has played it. Not one line of text has been added, changed or taken out.

## 1. What one who runs sees now, and how many saw it

Every place was filmed from a save, as somebody who runs, at 360x780 at three pixels to one, and shown as a strip of ten pictures to readers (language models) who had been told the story so far, two at a time, new ones each time, and not that anything was new. They were asked what they noticed first, who is there and what that one does or wants, and how sure they were.

| | Before | Now: saw it | Now: understood it |
|---|---|---|---|
| 1. The viking takes the feather ([ADR 0168](../../../../../docs/adr/0168-he-takes-the-feather.md)) | 0 of 2 | **2 of 2** in the form it has (10 of 10 over all its forms) | **2 of 2:** he picks up a feather somebody has left and keeps it, for the raven or in memory; nobody asks him and nobody sees it |
| 2. Loki on the fjord at Bjørvika ([ADR 0169](../../../../../docs/adr/0169-his-day-off.md)) | 0 of 2 | **4 of 4,** first of all | **4 of 4** that it is Loki with the brother in the chair, and that he fusses with him or shows him off. **0 of 4** that he points, or at what |
| 3a. The hole in the landing hill, Holmenkollen ([ADR 0170](../../../../../docs/adr/0170-what-he-tried.md)) | 0 of 2 (the prints) | **4 of 4** (the prints alone, twice as large: 0 of 2) | **4 of 4:** the brother tried the jump and crashed, "like the dent in the copper roof". Two of them named the prints too, which nobody did before |
| 3b. The nesting box in the mill wheel, Akerselva (ADR 0170) | 0 of 2 | **2 of 2,** first or second | **guessed, not known:** 2 of 2 "might be the raven's brother, riding the wheel, unwise". None saw that it is a nesting box |
| 4a. The raven during the plough ([ADR 0171](../../../../../docs/adr/0171-somewhere-else-to-be.md)) | 0 of 2 (he was not there) | **4 of 4** | untold 0 of 4: "watching". Asked which way he looks and what he thinks: 2 of 2 "does not care", "his mind is elsewhere, maybe on his brother" |
| 4b. The raven on the roof (over the window, where the view lies down) and the viking at his door (ADR 0171) | 0 of 2 | **2 of 2** the raven; **0 of 2** that the viking turns to the door and looks up | 2 of 2: he waits |

**What these numbers are worth.** Less than they look. The readers had ten still pictures before them and could look as long as they liked; and the second question asks straight out what there has to do with the story, who is there and who has been there. So "saw it" is: named it, when asked that. Their own words on a real run are in the fourth answer:

- **Loki:** the pink wig was the first thing for 4 of 4, but 2 of 4 say that they might miss him or the bird beside him, for he is low and they watch the hook.
- **The hole:** nobody named it first. 2 of 4 say that it is easy to run past. And all of them had just been reminded of the dent in the copper roof, which is most of the way to the answer; whoever plays has run past that dent three minutes before.
- **The raven on the mast:** nobody named him first, and 2 of 4 say that he is easy to miss. (The first two were told that the pictures were a fifth of a second apart; it was more than one, and one of them saw that. The last two were told right.)
- **The box:** seen first or second, and 1 of 2 says that it is too small to read at a run.
- Of the four for Loki two saw the first drawing and two the one that is there now; of the four for the hole two saw it with the prints that are there now and two with others.
- All of it was shown upright. Nobody was shown a phone on its side.

**The round in one sentence** was that somebody who runs sees what the story is about without one word. As far as such pictures can say, three of the places do that: the feather, which nobody can miss, for the game waits for it; Loki; and the hole. Two are seen and half understood (the box, the raven at the plough). One is there and was not noticed by these readers (the viking looks up).

## 2. What it costs

What is not met, first: **nobody saw the viking look at his door, and nobody knew what Loki points at** (above). Of the numbers, none is over its limit.

| | Before | After | Limit |
|---|---|---|---|
| The first script, gzip -9, both measured the same way today | 54,388 | 54,402 (+14) | +200, and 58,500 |
| Run files, 17 levels, three bodies | | 51 of 51 the same to the byte (Gamle Oslo and Bjørvika once more on the last commit: 6 of 6) | the same |
| The front page (28 pictures) | | its build is the same file for file (6 of 6), so its pictures are: none was taken again | identical |
| What a level fetches | | the same files in Akershus, Holmenkollen, Akerselva, Ekeberg and Gamle Oslo; Bjørvika fetches `raft`, `show` and `brother` besides | |
| `packages/`, `apps/landing`, `infra/`, `.github/`, `docs/games/story/` | | not touched | |
| Lines of text | | none added, changed or taken out | none |
| Image, font or audio files | | none | none |

**The clocks** (a step and its picture, ms, on the Pi without a graphics card, a phone's 360x780@3, turn about, alone on the machine; two passes each):

| | Before | After |
|---|---|---|
| Holmenkollen, the whole route | 27.2 (27.6, 26.9) | 27.0 (27.1, 27.0) |
| Akerselva, to the top of the wheel | 29.8 (29.8, 29.7) | 29.8 (29.4, 30.2) |
| Gamle Oslo, with most of the plough | 21.9 (21.7, 22.0) | 21.9 (21.9, 21.9) |
| Bjørvika, past the raft, as it was first (forty strokes) | 26.8 (26.7, 26.9) | 27.9 (27.8, 28.0) |
| Bjørvika, as it is (one copy) | 27.2 (26.5, 28.0) | 27.2 (27.6, 26.9) |
| Vigelandsparken, not touched, beside the first four | 24.0 (24.1, 24.0) | 24.8 (25.0, 24.7) |
| Vigelandsparken, not touched, beside the last | 24.4 (24.7, 24.1) | 24.0 (23.8, 24.3) |

The level that was not touched differs by 0.8 ms one way and 0.4 the other, so **nothing under about a millisecond can be told apart here.**

The raft by itself, switched on and off in turn while it is in view: 1.1 and 1.5 ms first, 0.0 and -1.0 now. The feather on Ekeberg was not clocked: it is one figure more, for three seconds.

**The suite:** 1766 tests in 127 files, in one process, alone: none fails (784 s). `tsc` is clean for the app and its tools.

**One save, to the end** (`tools/sitting/sit.ts`, nb, snappy, each from an empty browser to «Igjen» and Langkaia the second time): whoever runs, 16:30 of play and 6:07 told, ended 0; whoever reads, 16:42 and 6:32, ended 0. Both on the branch a few commits before its last. In them the tool passed the feather without looking: after the card it pressed on, as somebody would who thinks the game is back. That was mended in the game (no press passes it for the first three quarters of a second) and in the tool, and the runner was played again from Ekeberg to Gamle Oslo: he takes it, and then goes on. **The one who reads was not played again after that.**

**The clock of one who runs,** with the new things as things passed:

| Played | Level | What | Lines | Since the one before (s) | The clock stands (s) |
|---|---|---|---|---|---|
| 0:00 | langkaia | page: the first page | 5 | 0 | 21 |
| 0:00 | langkaia | passes Loki on the quay, and his hair |  | 1 |  |
| 0:10 | langkaia | the raven calls |  | 10 |  |
| 0:14 | langkaia | talk: langkaia | 6 | 4 | 12 |
| 1:00 | kart | the words on the map |  | 46 |  |
| 1:08 | akershus | passes the dent in the wall |  | 8 |  |
| 1:11 | akershus | the raven calls |  | 3 |  |
| 1:47 | akershus | passes the chair with a cap on it |  | 36 |  |
| 2:33 | radhuset | the raven calls |  | 47 |  |
| 2:42 | radhuset | passes Loki's poster |  | 9 |  |
| 2:56 | slottet | the raven calls |  | 14 |  |
| 2:58 | slottet | talk: slottet | 2 | 2 | 5 |
| 3:43 | slottet | passes Loki on the balcony, and his chair |  | 45 |  |
| 4:28 | holmenkollen | passes the footprints on the inrun |  | 45 |  |
| 4:31 | holmenkollen | passes the hole in the landing hill |  | 3 |  |
| 4:42 | akerselva | the raven calls |  | 11 |  |
| 4:55 | akerselva | passes the nesting box in the wheel |  | 13 |  |
| 5:24 | akerselva | passes the raven bathes |  | 29 |  |
| 5:40 | nordmarka | the raven calls |  | 16 |  |
| 6:07 | nordmarka | talk: nordmarka | 6 | 28 | 17 |
| 6:51 | stortinget | the raven calls |  | 44 |  |
| 7:11 | stortinget | talk: stortinget | 2 | 20 | 4 |
| 8:27 | ekeberg | he calls, and the right word comes back |  | 76 |  |
| 8:29 | ekeberg | page: ekeberg | 9 | 2 | 55 |
| 8:49 | nabolaget | page: nabolaget | 12 | 20 | 35 |
| 9:06 | nabolaget | passes the raven on the mast, his back to the plough |  | 17 |  |
| 9:43 | nabolaget | passes the raven on the roof at home |  | 37 |  |
| 10:52 | bygdoy | talk: bygdoy | 3 | 69 | 13 |
| 11:34 | vigelandsparken | talk: vigelandsparken | 3 | 43 | 11 |
| 12:26 | korketrekkeren | talk: korketrekkeren | 2 | 52 | 9 |
| 13:09 | ostensjovannet | talk: ostensjovannet | 2 | 43 | 14 |
| 13:30 | bjorvika | passes Loki on the fjord, with the chair |  | 22 |  |
| 14:17 | bjorvika | talk: bjorvika | 2 | 47 | 15 |
| 14:20 | gamlebyen | the raven says something in passing |  | 3 |  |
| 16:13 | encore | talk: encore/asks | 3 | 113 | 10 |
| 16:16 | encore | page: encore | 15 | 3 | 68 |
| 16:17 | encore | page: the first page, again | 5 | 2 | 21 |
| 16:27 | langkaia | the raven calls |  | 10 |  |

| The longest without anything of the story, for one who runs | Before | After |
|---|---|---|
| Gamle Oslo's page to the end of Bygdøy | 123 s | 69 s (the mast and the roof between) |
| Østensjøvannet to Bjørvika's talk | 68 s | 47 s (Loki on the fjord between) |
| Loki on the balcony to Akerselva's first flag | 45 s to the prints, which nobody saw | 45 s to the prints, and the hole three seconds after |
| Gamlebyen to the last show | 113 s | 113 s: nothing in this order was for it |

**On its side, on a wide screen and with reduced motion.** Everything was looked at on a phone on its side, and all but the feather at 1920x1080. That found the last mistake of the round, after the clocks and the first whole suite: the roof in Gamle Oslo is over the picture's edge wherever the view lies down, so **the raven at the door was not there at all for anybody with the phone on its side.** He is on the ledge over the window there now, and lower on the mast; and the raft clears the sign's words on phones whose view is a little over 240 high, which it did not. The readers were shown upright pictures only. On its side the hole comes into the picture only as he lands. With reduced motion Loki points from the first, and nothing falls out of the box; Holmenkollen and the door were not looked at with it. The feather was seen in both bodies.

**What was run on the last commit with code in it** (`afa4cd90`): `tsc`, the whole suite, the run files of Gamle Oslo and Bjørvika, and the size of the first script. **The clocks were not run again after it:** it moves three things and draws nothing more. The other 45 run files and both sittings are from before it.

## 3. Tried and dropped

- **The feather, three ways,** each filmed: bent with straight legs ("looked like he had fallen over"), down on his heels, and past it and back again ("a shovel", "burying"). Down on his heels was kept, and what he holds was drawn again three times: a paddle, a shield and a blade before it was a feather. Two of the last two still say that it was "a leaf, a paddle or a wing" first.
- **The prints at Holmenkollen** twice as large, in a band of new snow: 0 of 2. Straighter toes: they became arrows pointing the wrong way.
- **At Akerselva:** a nest of sticks (2 of 2 took it for the bird himself, tumbling); a darker one (a log); a nesting box with one round hole and one feather, the best drawing of them (0 of 2: "a white card with a black shape"); the same with two feathers out of a thin-roofed box (2 of 2 guessed right), and that with a whole red gable, which is what it is.
- **The raven at the plough** looking always to the right: then he looked at the plough, which comes from there.
- **A chair, empty, somewhere before Loki:** not built. There are two already.

## 4. Seen on the way, and not touched

Worst first.

1. **The signs' words stay up over everything that happens under them.** Asked whether anything annoyed them or stood in their way, every reader of the wheel, the hook and the plough named them (16 of 16): «Hjula veveri …» the whole ride on the wheel, «Kroken går fram og tilbake …» the whole wait for the hook, «Rett på taket.» again and again. They are in the sky and cover nothing that is in this order, but they take the eye first.
2. At Holmenkollen Loki's things are what everybody sees first (6 of 6: the hat, glasses and scarf for two, the scarf's end for four), and the glasses come loose on the inrun just where the prints are. That is some of why the prints were not seen.
3. Whoever plays Gamle Oslo again when the story is over has Loki's face in the sky behind the mast, and the raven is hard to see against it. He is dark on dark there.
4. The pad's «Gå inn», faint, where there is no door, was named by six of six at Holmenkollen as lying over the ground; one of them looked for the door.

## 5. To undo one

The reverts were tried and go through clean. The two first lie beside each other in `alive/company.ts`, so a `git revert` of one of them alone stops there; a line does it (tried as far as `tsc`, not played).

1. the feather: the line `stays: (then) => …` out of `raven/once.ts` (and its three tests). Then it lies there, and is in his belt in Gamle Oslo, as before
2. Loki: `raft: { … }` out of `ravens` in `levels/bjorvika.ts` (and `show/raft.test.ts`)
3. Holmenkollen: `git revert e9167666`; Akerselva: `git revert ebba851b`
4. Gamle Oslo: `git revert afa4cd90 260c8c67` (the first of them also lowers the raft again on some phones on their side: one line in `alive/company.ts`)

## 6. Every answer, whole

<details><summary>The feather, bent with straight legs (dropped)</summary>

**Reader 1**

1. He stands, stands, bends low to the ground, grabs something dark, lifts it, holds it up, holds it up, then it's gone and he stands with a hand out behind him, stays so, and stays so as the view shifts.
2. I think it's a black feather left by the brother, and he picks it up and keeps it to remember him or to give to the raven, though that is my guess.
3. I see no one watching (no raven, no Loki), and nothing asks him to: there's no text or prompt, and you pressed nothing.
4. Yes: the dark thing first looked like a paddle or shovel, I can't tell where it goes after the seventh picture, and the shape at his back later could be a hand, a wave or just part of the sprite.

**Reader 2**

1. He stands by a dark thing on the ground, bends right down to it (pictures 2–4), lifts it up beside his head and holds it there (5–7), then it is gone and he stands with a hand out behind him, maybe waving (8–10).
2. I think it is a black feather left from the raven's brother, and he picks it up to keep it or to say goodbye, but that is a guess.
3. I see nobody else: no raven, no Loki, only the two empty chairs, and nothing asks him to do it.
4. Yes: in picture 3 he first looked like he had fallen over, the dark thing could also be a shovel or paddle, and I can't tell whether he puts it away, drops it or lets it fly off.

</details>

<details><summary>The feather, down on his heels, the first drawing of it</summary>

**Reader 1**

1. The viking stands by the empty chairs, turns toward them, bends down low, comes up with a small dark thing (a feather, I think), holds it up for a moment, then it's gone and he stands with one arm out, maybe waving.
2. I think he found a feather the raven or his brother left behind and held it up to the sky as a goodbye, or to say he hasn't forgotten them, but that is my guess.
3. No one is visible watching or asking, neither the raven nor Loki, and nothing was said and I pressed nothing, so he seems to do it on his own.
4. Yes: the dark thing is tiny and could also be a shield, a phone or a bit of the raven, and at first the crouch looked like he was ducking or falling.

**Reader 2**

1. He stands by a small dark thing on the boards (1), steps to it (2), bends down (3–4), picks it up (5), holds it up for a moment (6–8), then puts it away and stands with empty hands (9–10).
2. I think it's a black feather the brother left behind, and he is keeping it for the raven, or in the brother's memory, though that's my guess.
3. I see no one watching (no raven, no Loki, only the empty chairs) and nothing asks him to, so he seems to do it on his own.
4. The dark thing is tiny: at first it looked like litter or a shadow, raised it could be a little shield or a phone, and I can't see where it goes in picture 9.

</details>

<details><summary>The feather, past it and back (dropped)</summary>

**Reader 1**

1. He stands by a small black thing on the boards (1–4, though I barely see it in 1), bends down to it (5), crouches with what looks like a shovel raised (6–8), stands up with the black thing gone (9), and seems to raise a hand, maybe in a wave (10).
2. I think he is burying or tidying away a black feather the raven or his brother left behind, as a quiet goodbye, but that is a guess.
3. I see no one watching and nothing asking him to: no raven, no Loki, no words, and I pressed nothing.
4. Yes: the black thing first looked like a scratch or twig, and the "shovel" could as easily be a shield or a sign, since it is only a few pixels.

**Reader 2**

1. He stands by the two empty chairs with a small dark thing beside him, bends down to it, crouches for three pictures with a blue-edged, diamond-like thing tilted up at his side, then stands again and seems to lift an arm.
2. My guess is that he picks up something left behind, maybe a black feather from the raven or his brother, and keeps or looks at it out of sympathy, as a small goodbye before leaving.
3. I see nobody watching or asking: no raven, no Loki, no words, and you pressed nothing, so he seems to do it on his own.
4. Yes: the dark thing is too small to name for sure, and the blue shape first looked to me like a shield or a shovel, so I don't know whether it's the same object, and the last raised arm could be a wave or just him getting up.

</details>

<details><summary>The feather, down on his heels, drawn narrower</summary>

**Reader 1**

1. He walks to something dark lying by the chairs, bends down, picks up a big black feather, holds it up for a moment, brings it in to his chest, and then it's gone, I think tucked away.
2. I think it's a feather from the brother, and he's keeping it for the raven, as a memory or to give back.
3. I see nobody watching and nobody asking: the raven has flown, Loki has left, and nothing is said.
4. Yes: the feather is tiny and hard to spot on the ground at first, and raised up it looked like a sword, paddle or shield before I read it as a feather.

**Reader 2**

1. He stands, bends down to a small dark thing on the planks, lifts it (it looks like a big black feather), holds it up, brings it in close as if tucking it away, and ends with a small raised hand.
2. I think he's keeping it in memory of the raven's brother (or for the raven), a quiet goodbye, though nothing says whose feather it is.
3. No one I can see is there or asks him: no raven, no Loki, no words, and I pressed nothing, so it seems to be his own choice.
4. At first the raised dark shape could pass for a shield, paddle or blade, and the last hand could be a wave or just him putting his arm down.

</details>

<details><summary>The feather, as it is</summary>

**Reader 1**

1. He stands; still stands; bends down by the chairs; comes up low with a dark feather at his left; straightens and holds it up on his right; keeps holding it; still holds it; swings it to his left; the feather is gone and a small arm or something sticks out to his left; he stays like that.
2. I think he picks up a feather left behind and keeps it to remember the brother, or to give to the raven later, but the pictures don't say which.
3. No, I see no one else there, no raven and no Loki, and nothing asks him to; it seems to be his own act.
4. The dark shape first looked like a wing, a leaf or a small shield, and I can't tell whether the last two pictures show him waving, having tucked the feather away, or something else.

**Reader 2**

1. He stands (1–2), crouches (3), comes up with what looks like a big dark feather (4), lifts it and holds it up on his right (5–7), brings it to his left (8), and then it's gone and he stands with a small arm or something sticking out to the left (9–10).
2. I think it's the brother's or the raven's feather, and he picks it up and keeps it to remember what happened, though that's my guess.
3. I see nobody watching or asking: no raven, no Loki, no words, and the two chairs behind him are empty.
4. Yes: the feather first looked a bit like a leaf, paddle or the raven itself, and I can't tell whether he tucks it away in 9–10 or whether that shape on his left is a hand, a wave or part of the feather.

</details>

<details><summary>Loki on the fjord, the first drawing</summary>

**Reader 1**

1. The big pink wig moving along under me, below the ledges, with the dark bird and chair beside it.
2. It's Loki, with the raven's brother on or by the chair, carrying him along and seeming to reach for or fuss with him; the pink, leopard-print statue shows Loki has been dressing up the city, and the raven on the right ledge is probably my companion.
3. Fairly sure about Loki and the brother, less sure what Loki is doing with his hand, and from these small pictures I can't tell if the brother is lifeless or could be a prop or trick.
4. The white sign stays up the whole stretch and repeats itself, and Loki sits low where I might miss him while watching the swinging hook and coins.

**Reader 2**

1. The big pink wig moving along underneath me: Loki, riding a raft-like platform with a black bird on a chair.
2. It's Loki with the brother still in the chair, carrying him alongside me; he seems to be fussing with or showing him off with his gloved hand, and I'd guess the raven on the ledge ahead is our friend following to get him back.
3. Very sure it's Loki and fairly sure it's the brother; less sure what Loki is doing or wants, and the ledge raven could be just another bird or an obstacle.
4. The white sign stays up the whole time and covers some sky, and Loki is low, in the dim part, so while running and jumping I might only catch the pink and miss the bird.

</details>

<details><summary>Loki on the fjord, as he is</summary>

**Reader 1**

1. The big pink wig at the bottom: Loki, bright against the grey, keeping pace below me.
2. Loki is on a little raft with the brother raven slumped or sitting in his chair, and seems to be fussing with him or showing him off, maybe to lure us; he's also dressed the statue in leopard print and pink, and the black raven ahead on the ledge looks like my friend watching.
3. Quite sure it's Loki and the chair with a raven, less sure what he's doing with his hand or whether the brother is alive; the raven ahead could be a different bird or an enemy.
4. The sign about the hook stays up the whole time and takes my eye, and with my thumbs busy on the crane hook and coins, Loki below is easy to see but hard to study; I don't know what the pink glowing thing at the right is.

**Reader 2**

1. The big pink wig below me: Loki, on a raft with a chair, keeping pace under me.
2. Loki has the raven's brother on the chair and seems to be reaching or fiddling at him, perhaps to show him off or tempt us to come get him; he has also been dressing up the Statue of Liberty in leopard print and pink, and the raven ahead of me on the roof is probably our friend.
3. Quite sure it's Loki and fairly sure that's the brother, but the bird is small and dark, so I can't tell if he's alive, and I don't know what Loki's hand is doing.
4. The sign about the hook stays up the whole time and covers the top of the view, and Loki is low down while I'm watching the moving hook and my jumps.

</details>

<details><summary>Holmenkollen, the prints alone, twice as large</summary>

**Reader 1**

1. The huge pink hat, sunglasses and striped scarf on the jump tower.
2. Loki has been here dressing up the tower in his pink style (the glasses and scarf then come loose and swing past), and a raven sits on a post near the end of the ramp, probably our companion, still searching for his brother.
3. Fairly sure it's Loki's doing, less sure about the raven: it could be the brother, and I see nothing showing what it wants, or any bottle cap.
4. Not much, though the flying glasses pulled my eyes off my viking, who is tiny, and the faint "Gå inn" box at the bottom left stayed there with no door I could see.

**Reader 2**

1. The huge pink hat, sunglasses and striped scarf on the ski jump tower, especially when the glasses came loose and swung down past me.
2. Loki has been here dressing up the tower in his loud style, and at the end a raven sits on a post, maybe the one with me or his brother, though I can't see what he wants.
3. I'm fairly sure the pink is Loki's doing, less sure who the raven is, and the glasses may have been blown off by wind, a trick or something I set off.
4. A little: the big glasses pulled my eyes off the slope, and the faint "Gå inn" box stayed in the corner, but nothing seemed to block my run.

</details>

<details><summary>Holmenkollen with the hole, as it is</summary>

**Reader 1**

1. The bright pink and yellow striped streamer curling across the top left, because nothing else in that pale snow is so loud.
2. The other raven has been here: bird tracks run along the ski jump and a blue bird-shaped print is splatted in the snow below, so I think he tried the jump himself (unwise as usual), flew off the end and crashed, while the pink is Loki dressing up the place; the black raven on the lamp post I take to be my companion watching.
3. Fairly sure about the crash print (it echoes the copper roof dent), less sure about the tracks, which look a bit like little aeroplanes, and the blue shape could be just decoration.
4. Not much: the "Gå inn" box and the dark bar cover the bottom, where the little white-and-pink creature is, and the bird print is low and half cut off at first, so I could easily run past it.

**Reader 2**

1. The bright pink and yellow-green striped streak curving across the sky at the top left, then the black raven on a lamp post.
2. The pink looks like Loki's doing (he's been dressing things up, maybe flying or leaving a trail), and the blue bird shape on the slope below might be where the brother crashed, like the copper roof dent, after trying something unwise like the ski jump.
3. Not very sure: the raven on the post could just be my companion or scenery, and the blue shape and arrow-like bird tracks on the ramp could be decoration or signs.
4. The "Gå inn" box and the control bar cover the bottom of the screen, where the little pink-edged creature runs, and the small figure and coins are hard to see against the pale background.

</details>

<details><summary>Holmenkollen with the hole, straighter toes (dropped)</summary>

**Reader 1**

1. The bright pink and yellow ribbon curving across the sky at the top, then the black raven perched on the lamp posts.
2. The pink looks like Loki's doing, and the raven is likely our companion (or his brother) waiting by the jump. The blue bird shape lying in the snow below makes me think the brother tried to fly or jump off here and crashed, like the dent in the copper roof.
3. Fairly unsure: the blue shape could be just decoration or an effect, and I can't tell which raven is on the post.
4. The "Gå inn" box and bottom controls cover part of the ground, including a little pink-white creature, and the small coins and faint effects are hard to see against the pale sky.

**Reader 2**

1. The bright pink and yellow striped band swooping across the sky at top left.
2. Loki's pink (so he or his dressing-up has been here), a black raven on the lamp posts, and a blue bird-shaped splat in the slope, which I read as the brother having tried the ski jump and crashed, like the dent in the castle roof.
3. Fairly sure about the pink, less about the splat (it could be decoration or a live bird), and I can't tell whether the perched raven is my companion or his brother.
4. The "Gå inn" box and dark strip cover the bottom left, where the small pink-and-white creature was, and the small splat low on the slope is easy to miss while running.

</details>

<details><summary>Akerselva, a nest of sticks (dropped)</summary>

**Reader 1**

1. The big brown shape tumbling around inside the waterwheel, right by the viking, from the first picture on.
2. I think it is the raven's brother, who tries unwise things, riding or caught in the wheel for fun, though it could also be where he has been and left something; a "LOKI" sign with a pink arc by the building at the end shows Loki has been here.
3. Not very sure about the brown shape: it looks large and ragged, so it could be a bundle of cloth, a log, an animal or just river junk; the Loki sign I am fairly sure of.
4. The white sign box stays up the whole time and takes a good chunk of the sky, and the Loki sign shows up only in the very last picture, so running past I might miss it.

**Reader 2**

1. The big brown flapping thing with black bits inside the water wheel, turning along with it.
2. I think it's the raven's brother, who tries unwise things and is riding (or stuck on) the wheel, and the pink "LOKI" poster at the end suggests Loki has been here or is advertising his show.
3. Not very sure about the brother (maybe 40%), since it looks huge and brown and could be a bundle of cloth, sticks or another animal, but the Loki sign is clearly readable.
4. The sign box stayed up the whole stretch, and running past, I had little time to make out the brown shape while watching the platforms.

</details>

<details><summary>Akerselva, a nesting box, two feathers, a thin roof</summary>

**Reader 1**

1. The big water wheel, and on it a tilted white sheet with a red edge and a black shape, turning round. At the very end, a sign saying "LOKI" in pink and yellow.
2. The LOKI sign suggests Loki has been here or is advertising his show; the black shape looks to me like a bird, maybe the brother raven who got onto the wheel because trying unwise things is his habit, though I see no live raven.
3. I'm fairly sure about Loki since his name is written, but unsure about the shape (maybe 40 % bird): it could be a black hand or guitar on a poster, or just mill decoration.
4. The sign box stayed up the whole stretch and the black shape was too small and turned to read at running speed, but nothing blocked the path.

**Reader 2**

1. The big water wheel, and the white thing with a red edge and a black shape riding round on it.
2. I think the black shape is a bird, maybe the raven's brother (or his mark) after trying an unwise ride on the wheel, and the "LOKI" poster at the end says Loki has been here, advertising himself.
3. Not very sure about the wheel thing (it could be a poster, a playing card or a black hand pointing), but I'm fairly sure about the Loki poster, though I only glimpsed it.
4. The white sign stayed up the whole way and said what I was already doing, but it didn't block my path.

</details>

<details><summary>Akerselva, one round hole and one feather (dropped)</summary>

**Reader 1**

1. The big turning wheel, and the white card with a black shape and a red triangle going round inside it.
2. At the very end there's a "LOKI" poster with a pink shape by the brick building, so Loki has been there or is advertising his show. I glimpsed it only in the last picture.
3. Fairly sure about the poster since it says LOKI. I don't know what the wheel card is: maybe a clue (a bird or a bottle?), maybe just a warning sign or decoration, and I see no raven for certain.
4. The sign box stays up the whole stretch and takes space, and the card on the wheel pulled my eye without telling me anything.

**Reader 2**

1. The big water wheel, and then the white card with a black shape and a red triangle turning on it. At the very end, the "LOKI" sign with a pink arc by the stone house.
2. Loki has been here, or is ahead, putting up his name in pink, probably to advertise his show; I'd guess the raven's brother came with him, but I see no raven.
3. Fairly sure about the Loki sign, but very unsure about the card: it could be a bird, a tail or feather, a dial, or just decoration, and the small black bits at 24.4 might be nothing.
4. The white sign stays up the whole stretch and takes up the top of the view, and the LOKI sign shows only in the last picture, so running past I could easily miss it.

</details>

<details><summary>Akerselva, as it is</summary>

**Reader 1**

1. The big water wheel, and then the red and white thing with a black shape that goes round inside it.
2. I think it's the raven's brother, caught on or riding the wheel with something of Loki's (another unwise idea), and the pink "LOKI" sign by the house at the end shows Loki has been here too.
3. The LOKI sign is clear, but I'm not sure about the black shape: it could be a bird, a hand or pointer on a poster, or just part of the wheel's decoration, and I can't tell what he wants.
4. The wheel and platforms pull my eyes while I time the jumps, and the black shape is too small and unclear to read on the run; the sign box also stays up the whole stretch, though it didn't block the path.

**Reader 2**

1. The big water wheel, and on it a white and red flag-like thing with a black shape that turns as the wheel goes round.
2. A sign saying "LOKI" with pink on it by the house at the end, so Loki has been here, probably advertising his show; the black shape might be the raven brother trying something unwise, riding the wheel.
3. Fairly sure about the Loki sign, but not about the black shape: it is small, and could be a bird, a pointing hand or just a painted mark on a poster.
4. The white sign box stayed up the whole time and took up space, though it didn't block the wheel or my path.

</details>

<details><summary>The plough, the raven looking to the right (dropped)</summary>

**Reader 1**

1. The brown snow plough, especially when it flashes red, with its headlight beam reaching toward me.
2. The plough is Loki's, sent to stop me, and a black raven sits on a pole watching. I take it to be my companion looking for his brother. The pink streaks in the sky make me think Loki has been dressing up the city.
3. I'm fairly sure about the plough, less about the raven (it could be the brother or just scenery), and the pink streaks could just be part of the northern lights.
4. The "Rett på taket." sign pops up over the plough again and again, and the small viking is easy to lose against the dark, busy background.

**Reader 2**

1. The big brown plough with its headlight, especially when it flashes red, and the "Rett på taket." sign (I read it as "straight onto the roof").
2. The plough is Loki's, sent to run me down; a raven sits on the poles watching, maybe my companion looking for his brother; the pink slashes in the sky look like Loki dressing up the city, and a tiny pink figure at the bottom right of the last picture might be Loki or a sign he has been there.
3. Fairly sure about the plough, less about the raven (it could be the brother, or just scenery) and the pink sky, and very unsure about the tiny figure, which I'd likely miss while running.
4. The white sign pops up right by the plough and pulls my eye from the action, and the raven and pink figure are dark or tiny enough to be easy to miss; the gaps between timestamps also look like about 1.4 seconds, not a fifth of a second.

</details>

<details><summary>The plough, as it is</summary>

**Reader 1**

1. The big green northern lights first, then the brown snow plough with its red glow and headlights.
2. The plough is Loki's, out to run me down; a raven sits on a pole watching (probably my companion), and the pink streaks in the sky and a tiny pink shape by the ground hint that Loki has dressed up the place or is nearby.
3. Fairly sure about the plough (the story says so), less about the raven, and unsure about the pink: it could be just aurora and scenery, and at running speed I might well miss the tiny shape.
4. The white signs stay up a long time and pull my eyes to the top, and the dark raven and small viking are easy to lose against the busy background.

**Reader 2**

1. The big snow plough with its red glow and headlights, then the white signs at the top.
2. The plough is Loki's, sent to run me down; a raven sits on the pole watching (my companion or the brother, I can't tell), and the pink streaks in the sky and a tiny pink figure far back by the ground in a few pictures may be Loki or his traces.
3. Fairly sure about the plough and the raven, but much less about the pink: the streaks could just be northern lights, and the little figure is too small to identify and I'd likely miss it while running.
4. The long signs cover the upper screen and take reading while I'm dodging, and the small viking is easy to lose against the busy background.

</details>

<details><summary>The plough, asked which way he looks and what he thinks of it</summary>

**Reader 1**

1. As far as I can tell from the tiny sprite, he looks left in every picture: away from the plough in 1, 8, 9 and 10, out over it while it's under him in 2–5, and with no plough in view in 6–7.
2. He seems not to care, as if it's your fight and he's just perched there, though it may only be that his sprite never turns.

**Reader 2**

1. As far as I can tell at this size, he looks left every time: away from the plough in 1, 8, 9 and 10, roughly over it in 2–5, and in 6–7 it's out of view (2 and 8 are hardest to read).
2. He seems not to care: he sits hunched and never turns to follow it, as if it's your fight and his mind is elsewhere (maybe on his brother, but that's my guess).

</details>

<details><summary>The door, as it is</summary>

**Reader 1**

1. The big black raven with the pale outline on the roof, right above "Hjem", against the northern lights.
2. I see my raven friend (I think) sitting on my home roof, shifting his head as if watching or waiting, while I stand by the door below; I see no pink, leopard print or other sign of Loki, and I can't tell what the raven wants.
3. Fairly sure it's a raven, less sure which one: probably my companion looking for his brother, but it could be the brother, or just a signal that the line is ending.
4. Not much in the scene; the rune bar and "Jernhaugen/GitHub" buttons cover the top in the last two pictures, and the flag and checkmark at the left edge are cut off.

**Reader 2**

1. The black raven with a white outline, sitting on the roof of the house marked "Hjem", against the green northern lights.
2. I read him as a raven from the story, either my companion or the brother under Loki. He just sits there and leans or turns a little; I can't see him say or want anything, and I see no pink or leopard print from Loki.
3. Not very sure which raven he is: most likely my companion waiting at home, but he could be the lost brother, or just a marker or decoration.
4. Nothing much blocked me; the "Hjem" sign and door marker draw the eye a bit, and the rune bar covers the top in the last two pictures.

</details>

