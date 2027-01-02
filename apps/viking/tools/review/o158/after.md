# Order 158: keep up. What came of it

Branch `keep-up`. Records: ADR 0160 (the first page), 0161 (again), 0162 (somebody answers). How it is made: DESIGN, "The first page, and playing it all again". What was there before: `before.md`.

**A player notices,** the first time, two big birds over a board game on the edge of a roof, and Oslo below them. They notice it before the game would have been there. The one to the left is lit pink and is off; in the morning the other one is alone, and then they stand on the Opera in the same morning. Whoever has had the end notices a second button, «Igjen».

## 1. What was done

| Part | |
|---|---|
| 1. The page, four pictures | done |
| 2. The first minute belongs to whoever plays | done. The numbers: section 7 |
| 3. «Igjen» | done, on the card after the last show. Found again later in the same place |
| The answer at the first flag | done |
| 5. Proof | done, but for what stands in section 15 |
| Sound | done, and **heard by nobody** |
| Records, addresses, handbook, lessons | done |

## 2. The two pairs of newcomers, and what the page is worth

Four newcomers (a language model that plays from the screen, upright, and is told only what the buttons do). Two from an empty browser with the page, two on main. One in English and one in Norwegian in each pair. All four came through Langkaia and up on the map.

| | With the page | Without it |
|---|---|---|
| Who is missing | "I think he's the raven who turned pink in the opening, said 'Keep up.' and left." / "he may be the second raven at the board game in the opening, the one that turned pink and was gone afterwards, but that's my own inference" | "Who he was beyond that, I don't know." / "I don't know who the brother was" |
| What they want next | **"Find the brother."** / **"Find the brother."** First, both of them, and then the level | "Walk on to Akershus and play the second level. I want to find the brother" / "play Akershus […] and find out about the brother" |
| The picture they remember | the two ravens over the board, and the pink coming up the street. Both | the raven from near on the quay, in the talk. Both |
| In the way before they could play | the opening, which both pressed through. "I liked it." | no |
| The opening text about the prize, on the map | one skipped it at its first picture ("Still a slideshow"), one read it whole | one skipped it after one picture, one read it whole |

**The difference, said plainly.** All four want the brother back, with the page and without it: the talk on the bollard does that by itself. What the page does is that there is somebody to find. With it he is one they have seen, and he comes first. Without it he is a word. Neither of the two was held up by it, and neither passed it. It took them 7 and 8.5 seconds of the game's time.

**What it does not do.** Neither of them said for certain that the one who went is the brother. They guess it, and say that they guess. Nobody tells them, and the order wants it so.

**The two texts are not in each other's way,** as far as four can say: one in each pair skips the one about the prize, and for the same reason, that the pictures go by slowly. One without the page wrote that "the reason for it all arrived late", after a whole level.

## 3. The readers

They were told nothing. Three for each picture by itself, three for the second and third side by side, and three for the whole row (the four, and two on the way). Two rounds: after the first the king's move was made longer, the ski jump was drawn anew and the balloon's tail was moved. The answers here are from the second round.

| | Who will be gone |
|---|---|
| Picture 1, by itself | the right one, three of three. All three say that it is a weak guess (in the first round: right, left, right) |
| Picture 2, by itself | **the left one, three of three**, thinner and more ragged. Weakly (first round: the same) |
| Picture 3, by itself | right; "I don't really know", and then left; left |
| Pictures 2 and 3 side by side | right, right, left. "Little better than a coin toss" |
| The whole row | **the left one, three of three.** They began to think so at «Følg med.», and knew it as he went (first round: the same) |

- **So one does not know it beforehand. One sees it.** Nobody has to guess in the game: the picture where he goes comes by itself after his line. But whoever looks for a sign of it in picture 1 finds the wrong one, since ours sits hunched.
- **The king.** All three of the whole row saw in the second round that he moved it: "he made his move", "like a last move". In the first round two of three had hardly seen it.
- **Where it is:** Oslo, every one of them. Most named the Opera, the City Hall, the Palace and the ski jump.
- **How long they have played:** "over a hundred games", "months or years".
- **«Følg med.»** To the other bird, to the player, or both: nobody is certain. Three of three in the row say that it can mean *pay attention* and *come along* as well. It is Lars's line, and it is said again at Nordmarka, where one learns whose it was. English *Keep up.* was taken as it is meant.
- **Why the city turns pink** nobody knows, and all three of the row ask.
- **What they remember:** the morning with one bird (one), the city as it is lit (two).
- **The tail of the balloon** ended a little above the bill. It reaches it now; nobody has been asked since.

## 4. The answer at the first flag

Four who had been given the whole story were shown the second telling's Langkaia, the talk and then the flag.

- **Four of four understood it:** it is the brother, from below, with the word he learned there.
- **Four of four thought it funny first, and then a little sad or strange.** All four put it down to nobody saying anything about it.
- **Four of four want the talk before the flag,** as it is. The other way about the raven would seem deaf.
- All four thought that they would hear it, and that whoever runs or has the sound off could miss the letters.

It was a read one and not a played one. Nobody has come to it from the button.

## 5. «Igjen»: what it takes away, and what not

Tried on a real save, without `?debug`: two lines cleared, the story told to Gamlebyen, the gifts, the gold, the double jump, help off, the mound half done. The last show and the way home were played through to the card.

| | Before the press | While the page is up | After |
|---|---|---|---|
| `viking.story` | everything, and `encore` | the same | `opening` |
| `viking.told`, `viking.quay` | there | there | gone; Loki is on the quay again, and writes the last one himself |
| `viking.again` | not there | not there | `1` |
| Everything else, letter by letter | | the same | the same |

- **The card** has «Til kartet», which is ready, and «Igjen». The arrows go from one to the other and Enter takes it. A tap beside the card does nothing, and it does not go by itself while there is a choice on it.
- **Nothing is taken away before the page is turned or passed.**
- **`raven/story.test.ts`** fills every key the code has, tells it again and wants the others back to the letter.
- **Starting over** (among the settings) clears `viking.again` too.

**What cannot be true the second time,** and is let be:

1. The raven says that his brother did not come home, and then his brother answers. It is meant so.
2. The feather in the viking's belt is gone till Ekeberg. It is the story's. The one that gives the double jump he keeps.
3. All the levels are open, so the story can be met out of its order. So it can with an old save.
4. «Synkvervingen starter på kaia», under Langkaia's name, is only for whoever has not cleared it.
5. The two endings that come with the tenth and the sixteenth rune do not come again: he has the runes.
6. The last show is an ordinary last show, with no chairs and no «Igjen», till Gamle Oslo has been told again.

## 6. Every way out, and every kind of save

Each in a browser of its own, at the plain address unless something else is said.

| | What happened |
|---|---|
| Passed at the board, in the lights, at the line, as he goes, in the morning | Langkaia, told, clock at 0:00.0. Five of five |
| Escape | the same |
| Loaded again in the middle | the page from its first picture; nothing written |
| Left with Back | leaves the game, as it does today from Langkaia's first picture. Not tried in a browser: the page writes nothing in the history |
| With no workers | the same pictures, to the morning |
| Less motion | nothing flies or creeps: the lights are on, he has moved, he has gone. Five pictures, each turned by a press |
| One level cleared; line 1; line 1 and nothing told; everything, and over; over and begun again | the map, no page |
| Something told and no progress; only the page told; only Loki seen on the quay | Langkaia, no page |
| `#kart` with an empty browser | the map, no page |
| `?debug`, `?debug&level=langkaia`, `?debug&new&level=langkaia` | no page |
| `?debug&new&first&level=langkaia` | the page; nothing written |
| `?debug&new&again&level=langkaia` (and `&x=930`) | the second telling; nothing written |

`/viking/#langkaia` from an empty browser does meet the page: it is a first visit, and the first visit has always been written so.

@@NUMBERS@@

## 8. Departures from the order, and why

1. **The card waits when «Igjen» is on it.** It went by itself after six seconds and at any key. A choice is not made that way.
2. **The later place to find it is the same card,** each time the last show is played while they are both home. Every other place wanted a word of its own or something new to find. It costs whoever changes their mind one last show.
3. **Langkaia begins by day for whoever has read the page to the morning,** whatever the clock says, that once. Otherwise the morning went over into the night in one step.
4. **«Igjen» also takes away two small things that are not the raven's:** the way in on the map, and Loki on the quay. They are the beginning of it.
5. **The answer comes every time** at Langkaia's first flag for whoever has once pressed the button, and not only the next time.
6. **No place in the history for the page.** Back goes out of the game, and the page comes again from the start.

## 9. Tried and dropped

- **The page as the other pages are,** over the level while it runs. It waited for the game's own files, and a step taken under it moved Langkaia's run.
- **The lights over four seconds and a bit** with a press that did nothing. Now 3.8, and a press hurries them.
- **The king moved one square.** Two of three did not see it.
- **The ski jump as one white line on the ridge.** It was taken for a scratch.
- **The flag's answer before the talk.** Four of four would not have it.
- **«Igjen» among the settings,** and a board on the map to sit down by. See ADR 0161.

## 10. Found and not mended, worst first

1. **Upright, the map's three buttons lie over the last line of the sign by Langkaia,** and that is the line that says that the raven's brother is gone. Three of four newcomers wrote it. On main too.
2. **The card after the last show is narrower than its own title upright** (360 pixels wide): «Ekstranummer · Middelalderparken» loses a letter at each end. On main too.
3. **The opening text about the prize goes slowly for whoever reads fast,** and there is no way to turn to its next picture. Two of four left it for that. On main too, and it was to be left alone.
4. **The help line speaks of arrows** in the newcomers' browser, which has no touch. As in every round.
5. **The rune looks like something extra** and not like the end of the level. Three of four climbed for it and were surprised that it was over.
6. **Nobody knows why the city turns pink** till the map. The page puts the question, and the answer comes a level later.

## 11. To undo it

| | One line |
|---|---|
| The page | `const page = null` in `start()` in `src/main.ts` |
| «Igjen» | take out the line with `offer = m.offer(` in `src/alive/company.ts` |
| The answer at the flag | take out `below` in `src/levels/langkaia.ts` |
| Langkaia by day after the page | take out `scene.skies = skyControl("day"` in `start()` in `src/main.ts` |

@@UNDO@@

## 12. For the next round

- **What it is to play the levels when it is over.** Two ravens in a level, the caps and the chairs on line 1. The board on the map that one could sit down by belongs there, and could be a better home for «Igjen» than the card.
- **`viking.again` is there to be asked** (`retold()`), and only one thing asks it so far.
- **The page's painters can draw Oslo at any hour** from the top of Barcode (`town.ts`): night, lit, morning.

## 13. What only a person can judge

- Whether one leans forward at the first picture, or looks for the button that takes it away.
- Whether «Følg med.» is heard as the last thing he says, or as the game's own advice.
- All of the sound: the lights that come on, the line, the wings, the morning, and the voice out of the water.
- Whether the answer at the flag is funny when one has waited weeks for it.
- Whether the first picture is there in time on a phone on a train.

## 14. What was asked

The newcomers, after they had played: *What is this about? Who is missing, and who was he? What do you want to do next? Was anything in the way before you could play? Which picture do you remember?*

**With the page, in English**

> **What is it about?** Loki has come to town and is glamming Oslo up in neon pink. I play a small man with a helmet, and a raven asks for help fetching his brother. The title card said "Oslo, glammed".
>
> **Who is missing?** The raven's brother, who "didn't come home last night" and "can't resist" when Loki's in town. I think he's the raven who turned pink in the opening, said "Keep up." and left. I never saw a name. My guess is that the two are Odin's ravens, Huginn and Muninn, but that comes from what I know of Norse myth, not from anything I read in the game.
>
> **What do I want to do next?** Find the brother. I'd go on to the next level, and maybe back to Langkaia for the bracteate that "hangs high" and the 28 coins I missed. I'd also like to read the news sign.
>
> **Was anything in the way before I could play?** Only the opening scene with the ravens, which I clicked through with Next (there was a Skip button). I liked it. Once in the level, a help box about arrow keys and Space sat at the top of the screen, but it didn't stop me playing.
>
> **Which picture do I remember?** The two big ravens hunched over their board game above night-time Oslo, before the pink crept up the main street.

**With the page, in Norwegian**

> **What is this about?** Donald Trump didn't get the Peace Prize, sulked, and paid Loki to make Oslo sad. Loki did it his own way, covering the city in an 80s neon glamour spell. A Viking with a metro card is all that stands between Oslo and eternal hairspray.
>
> **Who is missing?** The crow's brother, who didn't come home yesterday. About who he was, I only know that he loves that sort of thing, meaning Loki being in town. I think he may be the second raven at the board game in the opening, the one that turned pink and was gone afterwards, but that's my own inference.
>
> **What do I want to do next?** Find the brother. I'd also like to go back for the bracteate that "hangs high" and the coins I missed.
>
> **Was anything in the way before I could play?** Only the opening scene, which I tapped through with "Videre". It had a "Hopp over" (skip) button, and I saw no menus or sign-ups before it.
>
> **Which picture do I remember?** The two big ravens over their board game, with night-time Oslo stretching away behind them and the pink light creeping up the main street.

**Without it, in English**

> **What is it about?** Donald Trump didn't get the Peace Prize, sulked, and paid Loki to make Oslo sorry. Loki took the money and put an 80s glamour on the city with neon and hair spray instead. You're a viking with a T-bane card, out to stop it.
>
> **Who is missing, and who was he?** The raven's brother. He didn't come home last night, Loki is in town, and he "can't resist". Who he was beyond that, I don't know. I never saw a name. Two ravens and a viking makes me think of Odin's pair, Huginn and Muninn, but that's my guess, not something the game told me.
>
> **What do I want to do next?** Walk on to Akershus and play the second level. I want to find the brother, and I'd like to go back for the bracteate that "hangs high".
>
> **Was anything in the way before I could play?** No. My first look was already the little man outside a door on top of the Opera, with the buttons ready. The keyboard hint and the story slides came later.
>
> **Which picture do I remember?** The close-up on the quay: the viking's worried face in one frame and the big black raven in the other, saying "My brother didn't come home last night."

**Without it, in Norwegian**

> **What it's about:** Donald Trump didn't get the Peace Prize, sulked, and paid Loki, and Loki "glammed up" Oslo. You play a small man in a helmet crossing the city, collecting coins and runes and freeing creatures that I think are under the glam.
>
> **Who is missing:** the raven's brother, who didn't come home yesterday. The raven says his brother loves that sort of thing and that we have to fetch him. I don't know who the brother was: I saw no name. A talking raven, a brother and Loki make me think of Odin's two ravens, Hugin and Munin, but that is my guess, not something the game told me.
>
> **What I want to do next:** play Akershus. I'd like to read the sign at "Porten", see what the pink thing on the wall is, and find out about the brother. I'd also like another go at Langkaia for the pendant that hangs high.
>
> **Anything in the way before playing:** no. The first screen was already the game, with him standing by the door on the Opera roof. A hint about the keys appeared after I started walking, but it didn't stop me. It talks about arrow keys and the space bar, although I was on a phone with buttons.
>
> **The picture I remember:** the raven turning to face straight out, with two round white eyes, saying "Vi må hente ham" ("We have to fetch him"), while the man beside him looks worried.

## 15. Not checked

@@NOT@@
