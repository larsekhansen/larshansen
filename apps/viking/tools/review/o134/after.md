# Order 134, what was done

No rule is changed, nothing in `packages/`, and no picture with `?debug&unplayed`. Decision record: `docs/adr/0113-something-to-play-with.md`. How to add one and how to space a ride: DESIGN.md, "Something to play with".
Pictures: `~/.cache/claude-scratch-larshansen/o134/pics/played/`. Sounds: `o134/sound/`, and "To play on" on `?listen`.

## 1. What hangs where

| Level | Row | Things | How it is met | The place's answer |
|---|---|---|---|---|
| Holmenkollen | **The chairlift**: the race's cowbells on a line from mast to mast | 7: D A G A F E D | carried through, or by his feet | the bells stir in turn |
| | The tower's lift | 4: D A G A | from side to side | the same |
| Akerselva | The bank before the pool: bobbins on one string | 3: a tap rings one, a jump two, a whole jump three | a hop where he waits | the same |
| | The pool's first, second and third log | 4, 2 and 3: A D C D, A G, F E D | carried through, or by his feet | the same (the second has too few notes for one) |
| Stortinget | The first ride, from the platform into the tunnel: a railway's tell-tales, of pipe | 4: D A G A | carried through, or run | a passenger's head comes up in a window for each note, the higher the note the higher |
| | **The second ride** | 7: the theme's first two bars as they are written | the same | the same |
| Rådhuset | The ferry: fishermen's glass floats | 4: D A G A, and backwards home | carried through, or by his feet | the funnel puffs a ring for each note, a deep one large |
| | The window cleaners' lift: enamel mugs on its cables | 5: D A F E D | from side to side | the mugs stir in turn |

Ten rows, 43 things. Standing still on a ride he hears the phrase softly, once. By his own feet a thing rings harder and brighter and swings wider, a step back rings the last again, and within 70 steps it is 5 dB quieter. When each
of a row has sounded, in any order, and one of them by his own doing, the place plays it back, once a visit. It wins nothing.

**Why it is not bells on the wire and a jump for each,** as the order had it: `before.md`. The lead agreed on 26 December, and the order says so.

## 2. The waits again

Along the snappy routes the levels are proved with, waits of a second and a half and more. "Within reach": he is carried to a thing within a second, or one hangs a step or two from him, or over his head where the ground
stands still (`waits2.ts`).

| Level | Standing still | Of it, something within reach | Ride by ride |
|---|---|---|---|
| Holmenkollen | 15.4 s of 44 | **76 %** | the chairlift 7.5 s: all of it; the lift 2.8: 89 %; before the chair 2.5: 21 % |
| Stortinget | 22.3 s of 57 | 43 % | the roofs 5.5 s: 73 %, 5.6: all of it, 3.6: none; under the board 4.5: none; the platform 2.1: none |
| Akerselva | 24.4 s of 58 | 36 % | the bank 2.1 s: all; the last pool's logs 2.7: all, 3.6: 41 %, 1.6: none; the wheel 4.0 and a log 1.7: none |
| Rådhuset | 33.9 s of 73 | **15 %** | the ferry 2.7 s: all; the lift 2.5: 90 %; six waits, on his feet and on the clock's hands, 14.6 in all: none |

The waits are as long as they were (#448). Rådhuset is the level that stands still the most, and the least of it is mended: its waits are beside benches, signs and the bells that mean something.

## 3. Safe

`alive/chimes.test.ts` proves it for every thing, in both bodies, and says why where one is wrong. On every carrier that goes there, standing in front, in the middle and at the back: he meets each without a jump, he is not hurt, and
never in the same step as a coin. Where a jump rings it: a tap and a whole jump from every place he can stand bring him back to where he stood, with no enemy in the way in half a minute. Two tiles from flags, benches, signs, doors,
cannons, drums, the rune, bracteates, cheeses and gifts; nine pixels from a coin. The proof is tried on things moved over the water, out of reach, on to a coin and to a flag, and it fails each time.

## 4. In the mix

| | Loudest twentieth of a second, LUFS |
|---|---|
| A coin, a stomp, a blow (for comparison) | -17.5, -21.0, -15.6 |
| Rung by his feet | -21.6 to -19.9 |
| Brushed as he is carried by | -24.5 to -23.2 |
| From far away | -26.7 to -25.1 |

As first made they were five to eight decibels over the coin. In its own band the middle note stands over its level's music and bed (the median of sixty moments, the music 3 dB back) by 5 to 17 dB rung, 2 to 14 brushed, and 5 to 13
from far away; in the worst tenth of the moments the bobbins and mugs are under it (`margins2.ts`). They are effects, so "effects only" and "off" hold for them. They have the lowest rank in the voice cap. The place's answer waits for a
stinger or a boss, and is dropped if it has to wait more than four seconds.

`tools/hear.ts --check`: none at -1 dBFS or over. It has a new case, each instrument at its loudest in the same step as the loudest moment of the sixteen levels: -1.1 dBFS, as the stingers have. With the level's music under them the
rows add 0 to 1.4 LU at their loudest moment.

## 5. Seen

- **Coins and ledges are as easy to see as before.** The first run found seven places lower: the cord behind a coin, a knot at a ledge's corner. Everything was moved out to nine pixels. Along the four routes
  (`contrast2.ts` against `&unplayed`, a look every 12 steps, by day on an Android phone and by night on an iPhone), one thing of 372 is lower, in 4,210 looks by day and 4,587 by night: a coin by the chairlift, 19.1 to 16.9 in one look of 20 by day, 18.9 to 17.7 by
  night, as the bell beside it swings.
- **Its colours are nobody else's**: 12 or more (CIE76) from every colour of a coin, the paint, a warning, an enemy and the use mark.
- **Reduced motion**: a thing rung hangs a pixel aside for three quarters of a second and is straight again; a passenger is there or is not; a ring stands still over the funnel.
- **Flashing**: the largest three lit at once are under a quarter of ADR 0098's limit.
- **With the sound off** the notes are seen to go up and down by size, and by the dashes at each side as one rings.

## 6. Measures

| | |
|---|---|
| The run files, the maze's ghosts | 51 of 51 and the ghosts byte-identical to origin/main's |
| The 85 places with `&unplayed` against origin/main's | the same to the pixel, upright and on the side |
| The front page | 28 of 28 byte-identical; nothing in `apps/landing` or `packages/` is touched, its sounds among it |
| The first script | 53,557 bytes gzipped, as on main (limit 100 more; 58,500 the wall) |
| A frame, with them and without, along each route (Android's size) | 0.04 to 0.07 ms more upright, 0.07 at Akerselva on its side (limit 0.3) |
| First sight | none of these over 12 ms. The first run had a bell at 14.3: every piece is now made ahead, one a picture |
| Suites | viking 1307 pass, 0 fail, and the same with `REACH=classic` and with `TYPE=system`; pixelkit 233, maze 269, landing 18, 0 fail. 442.1 s against 431.4 on main: 10.7 s more (limit 15) |
| The frame walk, the mirrored walk | 55 pass; 33 pass and 1 fail (Korketrekkeren), as on main |
| tsc in every app and `-p tools`, the root build | clean |

The suites, tsc, the build, `--check`, the 85 places and the night's contrast ran on `fc8bd15`, the last commit with code. The run files, the ghosts, the front page, the day's contrast, the walks, the other packages' suites and the
clocks ran on `9e8d76d`; between the two only the listening page, `tools/hear.ts`, `tools/links.ts` and a test changed.

## 7. Not met, and not checked

- **Nobody has heard it.** Loudness, peaks and what stands over the music are measured. Whether a bobbin sounds like wood is for an ear.
- **Nobody has played it with a thumb.** Two scripts have: one takes every note, one only stands. That a step or two reaches the next thing is counted, not felt.
- **Rådhuset is hardly helped**: 15 % of its waits (section 2). Akerselva's wheel, its first logs and its last two, and Stortinget's third ride have nothing: coins, a sign and the buckets are in the way.
- **At Stortinget the last two notes of the second ride's answer have no sign**: the train is down in its slot by then.
- **A coin by the chairlift is a little harder to see in the one look when the bell beside it swings** (section 5).
- **The music leans back 3 dB as a note sounds, and no more than that.** The order asked whether it should thin while he plays; it already thins when he stands still for four seconds, and a second rule on top of it was not tried.
- **The first sights of the levels' own pieces** at Akerselva (2) and Stortinget (9) are over 12 ms in this run: the station's floors and shafts, and recoloured enemies. None is of this round; order 133 counted 1 and 4. The live build was not
  measured beside it.

## 8. Found, and not mended

- **A jump from a carrier leaves it at no speed.** From the ferry's roof 391 of 599 whole jumps straight up end in the fjord. The kit's rule, and so not mine; but to a player it may feel like a fault. It is why no thing here asks for a jump on a ride.
- **Where the chairlift's two chairs pass each other, the kit hands him from the one to the other,** and he goes back the way he came. It is part of why the proved route waits 7.5 s there.
- **In the classic body a tap on Rådhuset's lift falls through its floor**: it rises 2 px a step, and he is under its top before he falls.

The lead's mend in review: the passengers have faces (`FACES` in `levels/stortingetChimes.ts`); as dark shapes alone they read as boxes at a phone's size.

To undo it: take the import of `<level>Chimes` out of a level's file (and at Stortinget and Rådhuset the call beside the carrier); all of it, `CHIMES.on = false` in `alive/chimes.ts`.
