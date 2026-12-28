# Order 144, what was done

**Part 1, Rådhuset as a trial: whole. Part 2, the map shows where the gold is: whole. Part 3: the list of coins is in section 5; the clock in `light.test.ts` was already mended, in order 124.** Without the word in the address the rules are what they were, to the byte. Decision records: `docs/adr/0123-a-trial-behind-an-address.md` and `0124-the-map-shows-where-the-gold-is.md`. How it is made: DESIGN.md, "Keeping him moving: a trial" and "The map's gold". What was before: `before.md`. Pictures: `~/.cache/claude-scratch-larshansen/o144/show/`.

**Nobody has played it.** Everything below is reckoned by a program that plays, or seen in pictures. Whether a jump that goes with the ferry feels right, only a thumb can say.

## 1. The run through Rådhuset

`?debug&told&level=radhuset&try=moving`, and each half alone with `try=jump` and `try=ride`.

| The proved way through | Today | The trial |
|---|---|---|
| Time | 72.8 s | 47.1 s |
| Running | 19.9 s, 27 % | 19.1 s, 41 % |
| In the air | 17.9 s, 25 % | 17.8 s, 38 % |
| Standing and waiting | 24.4 s, 34 % | 0.7 s, 2 % |
| Standing on a ride | 9.5 s, 13 % | 8.3 s, 18 % |
| Walking on a ride | 1.1 s, 2 % | 1.1 s, 2 % |
| **Standing still in all** | **47 %** | **19 %** |

He runs and jumps for as long as before, for the way is the same and so is every danger on it. What is gone is what he stood for.

**Five times he still stands,** and I left them: for the gull that is about to throw (0.7 s; to go then is to be hit), and on the ferry (2.3 s), the lift (2.4), the bell on its rod (1.9) and the clock's hand (1.7). Those four are the breaths of the level. They come after 14, 29, 38 and 44 seconds, and each has something to look at: the fjord, the town sinking away, the drop, the clock's face.

**Better, or only faster?** On paper better in the first two thirds: a run, a ride with a view, a run, a ride. In the tower, from the carillon to the clock, ten bells and the one on its rod now follow one another, and there I am not sure. Today one stands on every bell long enough to hear it. It may be a dance, or it may be a staircase.

### If he comes too late

| At worst away | Today | The trial |
|---|---|---|
| The ferry | 5.2 s | 2.8 s |
| The lift | 5.0 s | 2.8 s |
| The bell on its rod | 3.8 s | 3.3 s |

Never later than today, from any place and at any moment of the round (a test asks). A ride leaves 31 steps after his foot is on it and says so all that time. A bell stands for two seconds from his foot and warns for the last one, as [ADR 0098](../../../../../docs/adr/0098-fair-warning.md) has it.

The ferry's tune (order 134) rings at +37, +53 and +18 steps where today it rings at +36, +54 and +18.

### The careless player

60 runs in each cell, two and four steps' slip. Seeds 201 to 260, and 301 to 360 to see how much is chance.

| Slip | | Gets through | Hearts | New tries | Seconds | Stands still |
|---|---|---|---|---|---|---|
| 2 | today | 60, 60 | 0.43, 0.43 | 1.05, 1.23 | 81.2, 81.4 | 42 %, 42 % |
| 2 | **the trial** | 60, 60 | 0.48, 0.57 | 0.33, 0.20 | 58.0, 58.0 | 18 %, 19 % |
| 2 | the rides alone | 60 | 0.55 | 0.45 | 58.6 | 18 % |
| 2 | the jump alone | 60 | 0.38 | 1.27 | 81.5 | 42 % |
| 4 | today | 60, 60 | 1.30, 1.68 | 3.77, 3.65 | 93.6, 94.0 | 39 %, 40 % |
| 4 | **the trial** | 60, 59 | 1.37, 1.40 | 0.93, 0.98 | 67.8, 67.8 | 18 %, 18 % |
| 4 | the rides alone | 60 | 1.52 | 0.85 | 67.6 | 19 % |
| 4 | the jump alone | 59 | 1.35 | 3.43 | 90.6 | 39 % |

Two numbers are the two sets of seeds. The limits were half a heart, no more tries and 20 %, and all are met: the most a heart moves is 0.28 down and 0.14 up (the rides alone: 0.22 up). The one that did not get through with four steps' slip is the test player losing itself on the floor under the clock, not a place without a way out: the tip that waits hangs 30 px over that floor. The jump alone changes little here for one who follows the route, since the route mostly leaves a ride when it stands at its stop.

## 2. The jump

While he is over what he left he goes with it, step for step. Past its edge he has the speed it had, and 8 % of it goes in every step, and 0.15 px more for every step he steers against it. A wall takes it and a landing takes it. Only sideways: off the lift he goes as high as off the floor.

| Straight up, back where he stood | Today | With it |
|---|---|---|
| The ferry | 196 of 564 | 564 of 564 |
| The bell on its rod | 312 of 900 | 900 of 900 |

| A leap off the edge, how far he comes | Off the ground | Off a ride at 2 px a step, today | With it |
|---|---|---|---|
| Forward, with it | 64 px | 66 | 95 |
| Back, against it | 64 px | 62 | 51 |

In the step he leaves it and the step he lands his speed over the ground changes by 0 to 1 px, which is the rounding. **There is one thing to get used to:** a whole jump forward off a ferry that goes the same way takes him past what he used to land on, and more of those jumps end in the water (135 of 189 from the ferry's roof, today 75). It is what anybody would expect of a jump off something that moves, but it is another jump than the one he knows.

**Tried and dropped:** the speed frozen at take-off (460 of 564 from the ferry: she stops while he is in the air, and he flies on without her); going with it wherever he is in the air (she steers him from far off); the speed kept whole till he lands (it takes him twice as far, and he slides on when he turns); fading by 3, 5 and 12 % (the proved ways and the hearts are the same within chance, with 8 a leap off a ride goes half as far again as one off the ground, and no farther).

## 3. What a yes would cost

The jump turned on in every level, on paper. All 70 rides that go sideways, the same presses with and without: straight up, forward and back. The careless player on seeds 201 to 260. Nothing is mended.

| Level | Rides sideways | Straight up: back on it, today > with | in the water | Forward or back: in the water | Land somewhere else | Hearts a run ±2 | ±4 | Proved way clears |
|---|---|---|---|---|---|---|---|---|
| Langkaia | 6 | 637 > 846 of 1092 | 96 > 0 | 1028 > 1041 of 2184 | 18 % | 0.22 > 0.33 | 1.42 > 1.32 | yes |
| Rådhuset | 4 | 337 > 615 of 729 | 124 > 0 | 230 > 345 of 1458 | 22 % | 0.43 > 0.38 | 1.30 > 1.35 | yes |
| Slottet | 8 | 651 > 1083 of 1149 | 104 > 0 | 386 > 448 of 2298 | 19 % | 0.70 > 0.68 | 0.87 > 0.65 | yes, 54.1 > 57.3 s |
| Holmenkollen | 2 | 170 > 326 of 360 | 152 > 0 | 352 > 345 of 720 | 26 % | 0.02 > 0.02 | 0.30 > 0.27 | yes |
| Akerselva | 22 | 1938 > 2579 of 3202 | 577 > 175 | 1540 > 1558 of 6404 | 10 % | 0.85 > 1.03 | 1.58 > 1.68 | **no**: at the last logs (3448) he comes down in the water |
| Nordmarka | 1 | 56 > 192 of 192 | 118 > 0 | 134 > 228 of 384 | 49 % | 1.22 > 1.08 | 2.78 > 2.80 | yes |
| Stortinget | 10 | 564 > 855 of 1101 | 163 > 26 | 368 > 303 of 2202 | 35 % | 0.28 > 0.50 | 0.55 > 0.80 | **no**: the jump onto the express (2552) lands past it |
| Ekeberg | 3 | 193 > 345 of 366 | 21 > 21 | 1 > 7 of 732 | 29 % | 1.32 > 1.35 | 2.73 > 2.35 | yes |
| Nabolaget | 2 | 79 > 277 of 305 | 15 > 12 | 12 > 9 of 610 | 48 % | 0.75 > 0.75 | 1.48 > 1.53 | **no**: the dash off the terrace onto the cab (2584) |
| Bygdøy | 3 | 405 > 534 of 534 | 129 > 0 | 459 > 614 of 1068 | 27 % | 0.17 > 0.12 | 1.03 > 0.78 | yes |
| Bjørvika | 9 | 538 > 1583 of 1620 | 989 > 29 | 1135 > 1323 of 3240 | 33 % | 0.33 > 0.23 | 1.52 > 1.52 | yes |
| All | 70 | 5568 > 9235 of 10650 | 2488 > 263 | 5645 > 6221 of 21300 | 22 % | | | 14 of 17 |

Akershus, Vigelandsparken, Korketrekkeren, Østensjøvannet, Gamlebyen and the encore have no ride that goes sideways and are the same to the step.

**In words.** Straight up is nearly always right where it used to be a gamble: 2,488 falls become 263. Forward and back there is a tenth more to fall in. **Three proved ways have to be timed anew** (Akerselva, Stortinget, Nabolaget: one jump in each), whatever the rate it fades by. Hearts move by less than four tenths in any level and go both ways. Akerselva is the one to look at first: at four steps' slip 57 of 60 get through, today 60. The routes' times and the ghosts for the levels with rides would have to be taken again.

**A yes to the rides** costs a round for each level that is to have them, since what waits and what comes has to be chosen place by place. By how much he stands today, Rådhuset was the worst.

## 4. The map

By each station he has cleared hangs the bracteate he found, left of the rune's stone, or a dashed empty ring where it is missing. By one he has not cleared there is nothing. What he brings back falls into its ring while he looks, turning, with a coin's sound, once. With all sixteen they hang on strings of beads, and a gleam goes down the line.

Seen on the last build: all sixteen stations, both ways up, by day, by night, on 24 December and on 17 May, with every other one found (`o144/pics/all-up.png`, `all-side.png`); none, some and all found, upright. Seen on an earlier build of the round: a desk's window by night, 24 December by night, reduced motion. It hangs higher where a roof stands behind it, for an empty ring is lost on brick, and on 17 May over the flags.

## 5. Coins over a ride

#471's other half: what hangs where a straight jump off a ride used to miss it. For each coin over a ride: he stands somewhere on the ride, at some moment while it passes under, and jumps straight up. How often he gets it, today and with the jump.

| Level | Coins over rides that a straight jump reaches | Today | With it | Gain most |
|---|---|---|---|---|
| Langkaia | 11 of 15 | 12 % | 20 % | 2008,220; 2040,220; 2072,220 |
| Rådhuset | 6 of 15 | 11 % | 22 % | the ferry's three, 1288 to 1416,716 |
| Slottet | 9 of 10 | 15 % | 32 % | 3320,252; 3288,252 |
| Akerselva | 3 of 14 | 10 % | 14 % | 3544,460 |
| Stortinget | 13 of 14 | 17 % | 36 % | 1240,220; 1224,220 |
| Ekeberg | 1 of 2 | 0 | 2 of 3 | **392,268: never today** |
| Nabolaget | 4 of 6 | 7 % | 11 % | 3336,236 |
| Bygdøy | 11 of 16 | 16 % | 35 % | 312,268; 248,268 |
| Bjørvika | 21 of 21 | 20 % | 38 % | 2664,204; 2312,204 |

The others are got from the ground or the next ledge. None gets out of reach. One is harder: Stortinget's 2632,220, 45 of 190 today and 15 with it. And one habit turns round: today he who jumps when he is *exactly* under a coin gets it five times in six, and with it every second time, for he goes on with the ride. One has to jump a moment before. No bell gains or loses by a straight jump.

## 6. Measures

All on fb62dbdd, the last commit with code of the game in it.

| What | Limit | Measured |
|---|---|---|
| The 51 run files, without the word | byte-identical | 51 of 51 |
| The maze's runs and ghosts | byte-identical | identical |
| The 86 places, upright and on its side, dressed | the same | 86 of 86 and 86 of 86, to the pixel |
| The front page | 28 of 28 | 28 of 28, byte for byte |
| The trial: hearts, new tries, standing still | ±0.5; no more; 20 % | at most 0.28; a sixth to a third of today's; 18 to 19 % |
| The first script, gzipped | +400 bytes | +118 (53,464 against 53,346, both by `gzip -9`) |
| A frame of the map, all found, by night, three passes each | no more | 16.4, 16.3 and 15.5 ms at three places; main 16.6, 16.4 and 15.7 (software, on the Pi) |
| `bun test`, viking | green, +15 s | 514 s against 505.7 s for the same code before this order (order 143, the night before): +9 s. 1431 pass and **1 fail**, see below |
| `REACH=classic`, `TYPE=system` | green | classic 1431 pass and the same 1 fail; system, after it was mended, 1432 pass |
| `bun test`, kit, maze, front page | green | 241, 269 and 18 pass |
| tsc in the five apps, the kit and `-p tools`; the root build | clean | clean |
| The mirrored walk | 34 of 34 | 34 of 34 |

**The one that failed** was the check of `for-lars.md`: `tools/links.ts` did not know the word `try` in an address. Mended in f91e16f0, with a planted fault (no trial of another level), and run again by itself for both bodies: green. No code of the game changed after the measures.

The two addresses were opened by the same tool on this build and came up as named, and each was played to its end on the page: today's Rådhuset writes a time to what is saved, the trial writes nothing.

The map is not among the 86 places. It is the one picture that is meant to differ, and was looked at by eye. What the trial's own frames cost was not timed: it draws what the level draws, and a rope, a bollard and three puffs of smoke.

## 7. Departures

1. **`light.test.ts` is not touched.** Order 124 gave it its clock (#438). I ran it eight times across a whole minute and it held each time.
2. **The trial has a route of its own** (`RADHUSET_TRY_ROUTE`), and it may have to: the old one stands at each bell's very edge because it had a second to walk there in. Every jump and danger in it is the same.
3. **The bell on its rod still makes one wait up to 3.3 s if one has just missed it,** 0.5 s less than today.
4. **Rådhuset's sign "Wait for the next one."** is hardly true in the trial. No word may be changed, so it stands.
5. **A coin's sound** as the gold falls into its place, which the order left to me.
6. **The gold hangs at different heights** along the line, by what stands behind it.

## 8. Undo

**All of it:** `git revert -m 1 <the merge>`. **The trial alone:** `git revert fb62dbdd a1bbea99 45fcf1ed`, tried in a clone: no conflict, tsc clean; the trial's section in DESIGN.md and ADR 0123 then stay, and get a line that says what the answer was. **The map alone:** `git revert 53bfd6a5 6e211bc4`; it stops once, in DESIGN.md, where the trial's section stays.
