# Order 149, what was done

**Whole: the four that answer him (section 1 of the order), the troll's tree (2), the plough's bank (3), the iPhone's sound and the riveters (4, its first two of three things).** Decision records: `docs/adr/0134` (what an enemy may do), `0135` (a boss's last round). How it is made: DESIGN.md, "They answer him". What was before: `before.md`.

**Nobody has played it.** Everything below is reckoned by a program that plays, or seen on film. No sound has been heard.

## 1. What a player notices

He runs at the pigeon and it takes off; he walks at it and it stays. The gull hangs still over him and cries, and comes down where he stood. The rat sits up and is gone. The guard bangs his heels, marches to him, and stands there with his rifle up as if somebody had asked him to.

In its last round the troll pulls up a spruce, holds it over its head against the dawn, is happy for half a second, and throws it at him. The plough does what the plough does to everybody in Oslo: it leaves a bank of snow in front of him.

## 2. The four, at Langkaia and Akershus

| | Who has the word | The tell, before anything can hurt | Afterwards |
|---|---|---|---|
| Pigeon | all four at Langkaia | none is needed: it hurts nobody from the duck (10 steps) until it stands again | comes down at the far end of its own ground, two to four tiles off, over his head if that is behind him |
| Gull | two of three at Langkaia (columns 153 and 182) | hangs still and cries, 50 steps | alone for 8 seconds |
| Rat | Langkaia's one, Akershus's two | it goes away from him; sits up 22 steps first | 3 seconds |
| Guard | three of seven at Akershus (23 on the quay, 82 on the gate wall, 198 on the long wall) | bangs his heels 40 steps, then 0.4 pixels a step, slower than anybody walks | back to his beat when he has gone 8 tiles |

**Seldom:** on the proved way, 57 seconds, there are three at Langkaia (the rat, two gulls), and at Akershus two guards in 55.

**Nobody can end standing for ever before a guard.** He can be jumped and stomped from a standstill, and when he is left alone he goes back. Held in `game/answer.test.ts` for each of the three, on both bodies.

## 3. The numbers

**The proved ways**, seconds (the limit in brackets). Nobody loses a heart.

| Body | Langkaia | Akershus | Nordmarka | Vålerenga |
|---|---|---|---|---|
| snappy | 56.57 (56.6) | 55.40 (55.4) | 56.57 (57.0) | 65.82 (65.8) |
| classic | 61.33 (61.5) | 57.30 (57.4) | 60.27 (60.6) | 83.52 (83.5) |

**The careless player**, hearts a run, the mean of the two sets of 60 seeds; and how many of the 120 get through. The snappy body on its own routes is what the page gives.

| Level | Body | ±2 before → now | through | ±4 before → now | through |
|---|---|---|---|---|---|
| Langkaia | snappy | 0.32 → 0.20 | 120 → 120 | 1.18 → 1.07 | 118 → 118 |
| | classic | 0.12 → 0.05 | 119 → 118 | 0.99 → 0.68 | 113 → 114 |
| Akershus | snappy | 0.43 → 0.40 | 117 → 117 | 1.86 → 1.43 | 85 → 79 |
| | classic | 0.28 → 0.28 | 94 → 92 | 0.97 → 0.95 | 37 → 39 |
| Nordmarka | snappy | 1.17 → 1.11 | 119 → 119 | 2.33 → 2.10 | 106 → 111 |
| | classic | 1.85 → 1.47 | 113 → 119 | 2.44 → 2.22 | 114 → 116 |
| Vålerenga | snappy | 0.68 → 0.68 | 79 → 79 | 1.54 → 1.54 | 65 → 65 |
| | classic | 0.98 → 0.98 | 84 → 84 | 1.63 → 1.63 | 52 → 52 |

Langkaia is not harder on either body, at either slip. In one of its eight cells, seeds 301 to 360 at ±4 with the snappy body, it is 1.17 → 1.25; with the other set it is 1.20 → 0.90.

**Each reaction by itself** (the other words taken out of the level), the change in hearts a run, mean of both sets:

| | snappy ±2 | snappy ±4 | classic ±2 | classic ±4 |
|---|---|---|---|---|
| Langkaia, the pigeons alone | −0.17 | −0.25 | −0.05 | −0.33 |
| the gulls alone | −0.01 | −0.02 | 0.00 | +0.01 |
| the rat alone | +0.01 | **+0.18** | 0.00 | +0.02 |
| Akershus, the guards alone | −0.03 | −0.43 | −0.01 | −0.01 |
| the rats alone | 0.00 | 0.00 | 0.00 | 0.00 |
| Nordmarka, the tree | −0.06 | −0.23 | −0.38 | −0.22 |
| Vålerenga, the bank | 0.00 | 0.00 | 0.00 | 0.00 |

**The rat at Langkaia hides behind the pigeons.** By itself it makes ±4 a fifth of a heart dearer with the snappy body. It does not bite more (15 hits before, 13 with it alone), but he comes to the rafts and the crane a little later, and in the careless player's runs that is more falls in the water (columns 164 and 188). With all of them together the level is easier than before. If Langkaia is to have no reaction that costs by itself, the rat's word at column 150 is the one to take out.

**What is not met, first.** "All 60 get through wherever all 60 do today": the classic body at Langkaia, ±2, seeds 301 to 360, goes from 60 to 59. Seed 313 loses its way at column 114, where main's own runs lose theirs at ±4 (seeds 222 and 301); nothing had touched him. The snappy body has no such case.

**Three things to read with care.**

- *Akershus's rats cost nothing because the snappy way never meets them:* they are in the yard, and it goes along the wall. The classic way meets one.
- *Vålerenga's zeros mean that nobody was there.* The careless player waits for the tram up on the terrace, and a bank is only for him who stands in the street. So a second player was sent down there to walk and jump by lot for 40 seconds (200 of them): 0.07 hearts each with the bank and 0.07 without, 143 banks thrown, ten of the hits by the snow.
- *Akershus at ±4 has six fewer through.* Eleven of those that stop there stop in the yard behind the gate (columns 104 to 112), where three stopped before. They have come down off the wall and the tool knows no way on. A person has one: ledges lead up at columns 98 and 126.

## 4. The troll's last tree

Two hits taken and backed off to the end, it heaves for 40 steps, holds the tree up for 30, and throws. The trunk goes 40 pixels through the air and then rolls at 1.5 pixels a step, slower than he runs and faster than the wave. One spruce at each end of the clearing, so two at the most; the hole stays. It waits until he is within nine tiles, or two seconds.

The shield does not stop the trunk: it comes along the ground, as the wave does, and one rule for both is easier. The round is no longer to win, for the troll follows its own tree, and in this round it reels and backs off a little quicker.

## 5. The plough's bank

A charge that ends with him in the street within six tiles of the blade: it backs off, blade coming up, 40 steps; tips it, and the shadow lies on the street from then; throws after 30; the snow lands after 30 more. Seventy steps from the first lift to the throw, a hundred to the landing. Not again for ten seconds.

- **The tram** is the way, as before: the proved way is the same to the step.
- **A second way up**: a jump off the bank as the plough comes, open for 37 or 38 steps (six tenths of a second) of every pass. Too soon and he is run into.
- **Nobody is shut in**: from right before the blade he gets out over the bank while it revs.
- **It works on film**, both ways up, so the grit was not needed.

## 6. The two small answers

- **#204.** With "effects only" the page tells an iPhone `ambient`, else `playback`: as it opens (at the first press), at each press of the card's button, at the music's slider, and when the bar's switch brings all of it back. `mixes` in the kit's `SfxOptions`, which only this page gives. **What it costs:** as `ambient` the ring switch mutes the effects, as it does any such page.
- **#508, 1.** Two of Bjørvika's riveters stand in the baskets of boom lifts and two in baskets hung from the jib. Nothing under them has an edge to walk along. Rules untouched.
- **#508, 2 is not begun** (the encore's quay, Holmenkollen's station roof, Akershus's dark wall, Gamle Oslo's fence).

## 7. The checks

The last commit with code in it is f2e696e7. Its parent, b2ee1d71, differs from it in one thing, how the bank of snow is drawn: 81 rectangles where it was about 450, and the same picture. That was shown by painting the old code and the new side by side, all 18 heaps the fight can draw, colours and lights. The table says which of the two each check was made on.

| | |
|---|---|
| The whole viking suite in one process, f2e696e7 | 1500 pass, 0 fail (710 s) |
| pixelkit, the maze, the front page; `tsc` everywhere, f2e696e7 | 244, 270 and 18 pass; exit 0 |
| The front page's pictures, f2e696e7 | 28 of 28 the same |
| The other thirteen levels' run files (seeds 201 to 260, three bodies), b2ee1d71 or before | 39 of 39 the same to the byte |
| The 85 places against the live build, dressed and undressed, both ways up, b2ee1d71 or before | the same to the pixel but at Langkaia (3), Akershus (4) and Nordmarka (3), looked at: he is another place in his run at that step. Vålerenga's are the same. Two at Rådhuset are blank on both (#513) |
| The first script, gzipped, f2e696e7 | 54,167 (54,041 before; at most 54,741) |
| `render/easy.test.ts` | no new exception |
| Lars's five addresses, f2e696e7 | opened and looked at; he stood at the pigeon's, the gull's and the guard's for 20 seconds in the rules alone and lost nothing |

**What a frame costs**, milliseconds, the mean over each level's proved way; the live build and this one turn about and back (a b b a), alone on the machine, b2ee1d71. Two passes of the same build differ by 0.1 to 1.5, and Bygdøy, where nothing is changed, by 0.25 and 0.37 between the builds.

| Level | Upright, live → now | On its side, live → now |
|---|---|---|
| Langkaia | 23.6 → 23.7 | 26.2 → 26.6 |
| Akershus | 29.3 → 28.8 | 27.5 → 28.0 |
| Nordmarka | 34.9 → 34.9 | 31.6 → 32.0 |
| Vålerenga | 34.4 → 34.8 | 31.0 → 30.6 |
| Bjørvika | 33.7 → 33.6 | 30.0 → 30.0 |
| Bygdøy (untouched) | 29.7 → 30.0 | 28.0 → 27.6 |

The two fights' last rounds by themselves, every second step drawn five times, the builds turn about:

| | Upright, live → now | On its side, live → now |
|---|---|---|
| The plough's (7 turns each) | 19.4 → 19.5 | 19.2 → 19.4 |
| The troll's (6 turns each) | 19.7 → 19.9 | 21.9 → 22.1 |

One build's own turns lie 0.6 to 1.7 apart, so none of the four differences is certain by itself; but all four go the same way. **A frame in the two last rounds is probably 0.1 to 0.3 ms dearer, about one in a hundred: "no dearer" is not quite met there.** Over whole levels nothing stands out of the noise.

**First seen** (ADR 0103, 12 ms), from a cold start, six turns of each build:

- *The bank:* no step where it is over 12 ms time after time. One turn of six had a single 14.6; the live build had such ones too.
- *The tree:* each new picture of it costs 2 to 5 ms. Twelve steps after the throw one of them meets three others in the same frame (two small ones the live build has there too, and the troll's walk), and **that frame is 21 to 24 ms over the same frame drawn again, every time; the live build has 14 to 17 at the same step.** Not mended: nothing in it is over 12 by itself.
- *On the proved ways* two of Nordmarka's frames with the tree in them are 12.2 ms over their neighbours: upright its first picture as it is pulled, on its side one in the air.

## 8. Which should be next, and what each takes

1. **Pigeons, gulls and rats elsewhere:** the frames and the rules are there. A word, a look at the place, and the numbers: an hour or two a level. Rådhuset (four pigeons, two gulls) and Slottet (four pigeons, five gulls) first; then Bjørvika's, Stortinget's and Akerselva's. At Slottet give the gull's word to one or two, not five.
2. **Gamle Oslo's goose.** Everybody in Norway knows what a goose does: neck out, hissing, at you, until you are off its grass. A new rule and three or four frames. The one that would be laughed at most.
3. **Vålerenga's cat:** stops, sits down, looks at him, and will not be hurried. Hardly a rule at all.
4. **The fox** (Holmenkollen, Nordmarka, Vålerenga): halts, looks over its shoulder, trots off. The rat's rule, other frames.
5. **Bygdøy's penguin** walks after him. It is funny and it is the one that needs most care, for it comes nearer.
6. **Gamle Oslo's three guards** can have the word as they are, where nobody lands blind.

Not the crow, and not the throwers: they have their own thing.

## 9. Tried and dropped

- All seven guards, at 0.6 pixels a step: +0.56 hearts a run at Akershus (classic, ±2), the keep's guard from 7 hits to 42.
- The gull crying while the rat was next to him: 44 hits in 120 runs. Now it cries only when he has nothing else near.
- A steeper dive: it was over before it could be seen.
- A goose step for the guard. He marches; that is enough.
- The plough throwing from where its charge ends: the bank lay under its own blade, or where it never came again.
- The plough backing off quicker (2.2 pixels a step): its tail went out of the picture upright.

## 10. Departures from the order

- Three of seven guards and two of three gulls (why: ADR 0134).
- The pigeon goes over his head when its own ground ends in front of him; the order said away from him. It is harmless while it does.
- The guard marches at 0.4 pixels a step; the order had no number.
- The plough backs off before it tips, and only leaves a bank for him who is in the street, near. Up on the terrace or the tram nothing is new.
- The three seconds in which the bank's round goes by say the old hint, "It keeps to the middle now", as every round without a hit did.
- Two more spruces stand in the troll's clearing than before, one at each end, from the start: a tree that is to be pulled up has to be there first.

## 11. Undo

Each `git revert` here was tried: it goes in without a conflict and `tsc` is clean. The tests were not run after any of them.

| What | How |
|---|---|
| One creature | its word (`answers: …`) out of `levels/langkaia.ts` or `levels/akershus.ts` |
| The four | `git revert f2e696e7 ab453014 b578e02b e332ec2b` (the plough's and the troll's go with them), and Akershus's old md5 back in `game/runfiles.test.ts` (b2ee1d71 has it) |
| The troll's tree | after the plough's: `git revert f2e696e7 ab453014 b578e02b`. By itself it conflicts in `render/feel.ts` and `render/reduced.walk.ts`, where the plough's lines stand next to its own |
| The plough's bank | `git revert f2e696e7 ab453014` |
| The iPhone's sound | the line `mixes: …` out of `SFX_OPTS` in `render/feel.ts`, or `git revert 6c185575` |
| The riveters' baskets | `git revert b2ee1d71 170333fc` (the first also holds Akershus's new run file: keep that line in `game/runfiles.test.ts`) |

## 12. Found and not mended, worst first

1. **#508, 2 is not begun** (section 6).
2. **The careless player gets lost in Akershus's yard** (columns 104 to 112) and at Langkaia's column 114. A person has a way on; the tool does not know it, so "how many get through" at ±4 says less there than it seems to.
3. **It never meets the plough in the street**, so Vålerenga's fight is not measured by it at all, before this round or after.
4. **The troll's card takes 28 to 36 ms to be made** the first time it is shown, on the live build too, and some of Vålerenga's roofs as much.
5. The old hint, "It keeps to the middle now", stands while the bank is thrown (section 10).

## 13. What only a thumb can judge

- Whether the pigeon is funny the third time, and whether three reactions in a minute is seldom.
- Whether 50 steps of a gull hanging still is time enough to walk out from under it with a thumb.
- Whether anybody sees that the bank is a way up to the cab, and whether the jump off it feels fair.
- Whether the troll's half second with the tree over its head is long enough to laugh at.
- The sounds: they are made and called, and nobody has heard them.

## 14. Not checked

- **Nobody has played it, on any phone.** The iPhone's sound (#204) is held by tests of what the page asks for; that iOS then lets the player's music go on has not been tried.
- No sound has been listened to.
- All pictures, films and clocks are headless Firefox on the Raspberry Pi: no Safari, no Chrome, and WebGL not at all.
- The 85 places, the thirteen levels' run files, the level clocks and the films are from b2ee1d71 or before it, not from f2e696e7.
- The rest of `for-lars.md`'s addresses (older rounds') were not all opened: the first sixteen were, this round's five among them.

## 15. At the review (the lead)

Two mends, before the full run of the checks:

- **The troll holds its tree up.** Its arms were drawn behind its face and ended where the roots began, so on film the tree grew out of its head. Now the arms go up wide of its head, a hand on each side of the roots, and the tree is ten pixels higher (`HELD`, `levels/nordmarkaFight.ts`), with air between the roots and its hair. The rules are untouched: from when the tree leaves its hands it is where it was (its picture comes down the last pixels in the air). Both ways up at 360 x 780 the whole tree is in the picture.
- **The pigeon that crosses back in the air** went to the ends of its `range` as counted in tiles, whatever stood there. Now it asks `beat()`, as it does when it sets off: no farther than a wall or an edge lets it walk. At Langkaia nothing stands there. The careless player again, both sets of seeds: snappy ±2 0.20 and ±4 1.07, as in section 3; classic ±2 0.05, as there, and ±4 0.75 where section 3 has 0.68 (0.99 before the round). As many get through.
