# Order 148, what was done

**Whole: the jump in every level (section 1), Rådhuset (2), the trial's removal (3), the rule for how hard a level may be (4).** Decision records: `docs/adr/0129` (the jump), `0130` (rides that wait), `0131` (how much harder or easier). How it is made: DESIGN.md, "Keeping him moving". What was before: `before.md`.

**Nobody has played it.** Everything below is reckoned by a program that plays, or seen on film. Whether a jump that goes along with the ferry feels like his own, and whether the tower is a dance, only a thumb can say.

## 1. The jump

Both of his bodies have it, by one line where a play is made (`his()` in `src/game/play.ts`), in the sixteen levels and the encore. The front page and the maze do not.

**He lands on what he jumped from.** Straight up, the key held to the end, from the middle of each ride that goes sideways, the snappy body. The classic body also has none past it.

| Level | Before: on it / on something higher / past it | Now |
|---|---|---|
| Langkaia | 20 / 8 / 0 | 14 / 14 / 0 |
| Rådhuset | 3 / 2 / 25 | 28 / 2 / 0 |
| Slottet | 47 / 0 / 42 | 89 / 0 / 0 |
| Holmenkollen | 0 / 0 / 22 | 22 / 0 / 0 |
| Akerselva | 0 / 0 / 6 | 6 / 0 / 0 |
| Nordmarka | 0 / 0 / 15 | 15 / 0 / 0 |
| Stortinget | 40 / 34 / 14 | 68 / 20 / 0 |
| Ekeberg | 1 / 0 / 9 | 10 / 0 / 0 |
| Vålerenga | 0 / 0 / 23 | 23 / 0 / 0 |
| Bygdøy | 17 / 0 / 10 | 27 / 0 / 0 |
| Bjørvika | 3 / 0 / 84 | 87 / 0 / 0 |

`src/game/keeps.test.ts` holds it, with a short and a whole jump and both bodies.

**One thing in the trial's jump was wrong and is mended.** Where two rides alike meet in one place, he could change from the one to the other in the air. Holmenkollen's chairs pass each other at one height, and a jump there sometimes went off with the wrong chair. He now follows the one that goes on as his did.

**Forward off a moving ferry.** Watched on film from Rådhuset's ferry and Bygdøy's, and off Bjørvika's hook (Bjørvika has no ferry). Counted, a leap her way off a ferry at 2 px a step, from 38 places along her roof, those that end in the water (`~/.cache/claude-scratch-larshansen/o148/study/forward.ts`, the snappy body):

| The thumb | In the water, before | Now | Off a ferry that lies still |
|---|---|---|---|
| held down to the end: a short, a middling, a whole jump | 0, 0, 0 | 20, 28, 35 | 20, 28, 35 |
| let go at the top of the jump | 5 to 11 | 0 to 5 | 8 to 19 |
| turned back | 12 to 26 | 0 | 3 to 5 |

So it is not the jump that is new, it is that she no longer follows under him. He who holds on goes over the bow, exactly as he would if she lay at the quay, and he who lets go comes down on her. He goes in 16 to 19 px ahead of her bow; off a ferry that lies still it is 25 to 37. On film it reads as a leap over the bow, and it is his. **`FADE` and `AGAINST` are left as they were.**

**What he hears and sees:** nothing tells him that he goes along, and nothing was added. The thing he left stays under his feet; that says it.

**The proved ways.** Three had one press timed anew, as the trial had said: Akerselva (off the third log 6 to 11 px before its end), Stortinget (straight up onto the express, no longer forward; and he lets it go by before the siding), Vålerenga (off a tram's roof before it takes him along). Three more needed a small thing that the trial had not seen, for it only asked whether they clear:

- Slottet: he walks out onto the school's banner only until it has him (he lost five seconds there), and stands half a second on the far side of the dig, or he is thrown from one of the two on the hill to the other.
- Nordmarka: the leap off the moose held two steps longer. It turns as he leaps, and he goes along with it until he is past its nose.
- The tests' ways to the gold in Nordmarka, at Stortinget and in Bjørvika lean back a little now, to stay under it.

**One coin moved:** Stortinget's at 2632,220 three tiles on, to 2680,220. Somebody who jumps straight up off a train took it 9 times of 38 before; with the jump where it stood 3 of 38; where it is now 24 of 65.

**One step more, also at Stortinget.** An express goes by the last steps with its roof 24 px under the top one. Somebody who comes down on that roof and jumps on is taken along now, over the rune and down behind the steps, and these are two px higher than he jumps. He had to wait there for the next express. It happened in 8 of the careless player's 120 runs, and never before. There is a step behind them now, the same as the one in front (column 272). No ledge that was there has moved.

**Akerselva, "find the three".** It was the measuring tool that was shut out, not a person. All of them stood in the pocket under the bank before the curtain (x 2269), where the cheese is. Two ledges lead up from it, and the tool did not know them. It gave runs up there on the game as it was too, 3 of 120. It knows the way now (`RECOVER` in `tools/review/sloppy.ts`), and all 240 of its runs get through now (237 of 240 before).

## 2. Rådhuset

| The proved way | Before | Now | Limit |
|---|---|---|---|
| Time | 72.8 s | 47.2 s | under 50 |
| Standing still | 47 % | 19 % | 20 % |

**One way for both bodies.** The snappy one's own was there to meet the clock's hand on time, and the hand waits now. The classic body takes 56.7 s (77.0 before, on a route of its own).

**The tower: a dance, with its rest in it.** Decided on two films, the proved way and a whole run of a careful player who hesitates (82 seconds). It is four bells up, the ride across on the big bell's rod, six bells up. The ride is the breath: 1.8 s on the proved way and about 4 for the careful one, with nothing to press while the last note rings out and the town goes by. Each bell gives three seconds from his foot, so who wants to stand can.
**No breath was added.** Two seconds of standing would have to be taken from him, and would bring the standing to 22 %.

**The smoke rings** (#501, item 8): they run to their end when he stays aboard at the far quay. They asked where the ferry had been with a clock that had stood still since.

**The gold and the rune.** The rune is moved from column 203 to 200, left of where he comes up (202). The gold stays on the lantern at 207, right of it. Upright and on its side both are in view as he comes up, and the rune is not taken on the way up (looked for in the careless player's runs). At the finish the clock is cut by 4 to 10 px at the right edge upright.

**The same fault elsewhere,** how the gold lies to the rune on the proved way:

| Level | The gold | |
|---|---|---|
| **Slottet** | straight over the rune, five rows up | **the same fault:** the way up to it goes past the rune, and touching it ends the level |
| Akershus | four columns before the rune and three rows up, 0.9 s before | near, but he passes the gold first |
| Holmenkollen | 3 s before | no |
| Bjørvika | 5.6 s before | no |
| Østensjøvannet, Stortinget, Korketrekkeren, Vigelandsparken, Bygdøy | 12 to 21 s before | no |
| Langkaia, Akerselva, Nordmarka, Ekeberg, Vålerenga, Gamlebyen | 37 s before or more | no |

Not mended, as the order said. Slottet's is a rune moved a few columns.

**The sign about the bells** stands at column 14, before the first bells, with its words and its label as they were. It was at column 177, after two rows of bells. "The roof" is still true there: the first bells lead up to the terminal's roof.

**For the lead to ask Lars: its words.** "Klokkene kommer og går. / Vent på den neste." and "The bells come and go. / Wait for the next one." The next one comes to him now. One suggestion:

> Klokkene kommer og går. / Den neste kommer når du lander.
>
> The bells come and go. / The next one comes when you land.

**What waits looks as if it waits.** The rope, the bollards, the smoke and the ticking hand were looked at by day, after dark, in snow and on 17 May, and read in all four. The rope, the bollards and the smoke have no yellow edge, and none of them looks like something to stand on.

**Loki's neon heart** by the quay moved from the lamp post at column 100 to the one at column 66. The way comes down 28 px from the old one now, and the rule is three tiles (order 27).

**Who comes back with an old best time from Rådhuset** sees it on the map and in the header as before. It is kept until it is beaten, and it will be beaten the first time he goes through, by some twenty seconds, for the waits are gone: "A new best time." His gold stays found, his coins and his clean run too. The line's sum of best times goes down with it. One thing is not kept, as with any level that is rebuilt (ADR 0093): somebody who was in the middle of Rådhuset or Stortinget less than an hour before this goes live begins that level at its start.

No goal, medal or praise in the game asks for a time but "A new best time".

## 3. The trial is gone

`try=` with its lines in `debug.ts`, `main.ts`, `vite.config.ts` and `tools/links.ts`, its route, its test, and `radhusetTry.ts`. An old address with `try=moving` opens the level as it is now.

## 4. How hard a level may be

[ADR 0131](../../../../../docs/adr/0131-how-much-harder-or-easier.md) has the rule in the order's words, and how it is counted. Mended or pointed to it: ADRs 0039, 0055, 0082 and 0083, the handbook's playbook, lessons and start-here, HANDOVER.md, DESIGN.md. No test compares hearts. **The aspect map is the lead's:** nothing in its method holds a level to what it was; `model.md` S3.1 asks for a curve "as intended", and 0131 belongs beside it.

## 5. The numbers, level by level

**The proved ways, seconds.** Nobody loses a heart on any of them.

| | Before, snappy / classic | Now |
|---|---|---|
| Rådhuset | 72.8 / 77.0 | 47.2 / 56.7 |
| Langkaia | 57.1 / 61.5 | 56.6 / 61.5 |
| Slottet | 54.1 / 58.2 | 54.2 / 58.2 |
| Vålerenga | 65.8 / 83.1 | 65.8 / 83.5 |
| Bjørvika | 66.5 / 67.0 | 66.5 / 66.9 |
| The other twelve | | the same |

**The careless player,** the snappy body on its own routes, 60 runs a cell. In each cell: seeds 201 to 260 before → now; then seeds 301 to 360. (Vålerenga is `nabolaget` in the code.)

| Level | Through, ±2 | ±4 | Hearts, ±2 | ±4 | Still, ±2 | ±4 |
|---|---|---|---|---|---|---|
| Langkaia | 60 → 60; 60 → 60 | 59 → 59; 59 → 59 | 0.22 → 0.35; 0.22 → 0.30 | 1.42 → 1.20; 1.25 → 1.17 | 21 % → 21 %; 21 % → 22 % | 19 % → 19 %; 19 % → 19 % |
| Akershus | the same to the byte | | | | | |
| Rådhuset | 60 → 60; 60 → 60 | 60 → 60; 60 → 60 | 0.43 → 0.45; 0.43 → 0.53 | 1.30 → 1.53; 1.68 → 1.43 | 42 % → 18 %; 42 % → 19 % | 39 % → 18 %; 40 % → 18 % |
| Slottet | 60 → 60; 60 → 60 | 60 → 60; 60 → 60 | 0.70 → 0.42; 0.52 → 0.22 | 0.87 → 0.65; 1.07 → 1.00 | 36 % → 40 %; 37 % → 40 % | 33 % → 36 %; 33 % → 37 % |
| Holmenkollen | 58 → 54; 59 → 56 | 44 → 41; 53 → 49 | 0.02 → 0.02; 0.03 → 0.00 | 0.30 → 0.27; 0.18 → 0.22 | 31 % → 31 %; 31 % → 31 % | 28 % → 28 %; 28 % → 28 % |
| Akerselva | 60 → 60; 60 → 60 | 60 → 60; 57 → 60 | 0.85 → 0.77; 0.88 → 0.60 | 1.58 → 1.55; 1.67 → 1.50 | 42 % → 41 %; 42 % → 41 % | 41 % → 41 %; 41 % → 40 % |
| Nordmarka | 59 → 59; 59 → 60 | 50 → 52; 51 → 54 | 1.22 → 1.12; 1.18 → 1.22 | 2.78 → 2.40; 2.52 → 2.25 | 42 % → 41 %; 41 % → 42 % | 43 % → 41 %; 42 % → 42 % |
| Stortinget | 58 → 59; 59 → 60 | 53 → 56; 55 → 51 | 0.28 → 0.32; 0.27 → 0.25 | 0.55 → 0.68; 0.93 → 0.73 | 31 % → 31 %; 32 % → 33 % | 28 % → 29 %; 29 % → 30 % |
| Ekeberg | 60 → 60; 60 → 60 | 53 → 59; 59 → 59 | 1.32 → 1.28; 1.18 → 1.37 | 2.73 → 2.60; 2.28 → 2.72 | 28 % → 28 %; 27 % → 28 % | 25 % → 25 %; 25 % → 24 % |
| Vålerenga | 43 → 46; 32 → 33 | 28 → 32; 31 → 33 | 0.75 → 0.68; 0.70 → 0.67 | 1.48 → 1.47; 1.58 → 1.62 | 16 % → 18 %; 16 % → 18 % | 15 % → 16 %; 15 % → 15 % |
| Bygdøy | 60 → 60; 60 → 60 | 60 → 60; 60 → 60 | 0.17 → 0.18; 0.22 → 0.17 | 1.03 → 1.10; 1.15 → 0.90 | 39 % → 41 %; 40 % → 39 % | 40 % → 40 %; 40 % → 40 % |
| Vigelandsparken | the same to the byte | | | | | |
| Korketrekkeren | the same to the byte | | | | | |
| Østensjøvannet | the same to the byte | | | | | |
| Bjørvika | 60 → 60; 60 → 60 | 60 → 60; 60 → 60 | 0.33 → 0.23; 0.33 → 0.33 | 1.52 → 1.55; 1.47 → 1.45 | 41 % → 41 %; 41 % → 41 % | 44 % → 44 %; 44 % → 44 % |
| Gamlebyen | the same to the byte | | | | | |
| The encore | the same to the byte | | | | | |

**No cell has moved by half a heart.** The most is Ekeberg, seeds 301 to 360 at four steps' slip: 2.28 → 2.72. Wherever all 60 got through, all 60 do.

**Two cells look worse in who gets through, and were looked at.**

- Holmenkollen, fewer in all four cells (214 → 200 of 240). All of them are at the lip of the ski jump or after it, where there is no ride. On 480 runs more, with new seeds (401 to 640), it is 420 before and 417 now. It was chance.
- Stortinget, seeds 301 to 360 at four steps' slip, 55 → 51: the tool stands between the last crate and the steps, where it stood before too, 10 times of 240, 12 now. It is one crate up from there, for somebody who looks.

At Slottet he stands still a little more than before (36 → 40 % at two steps' slip), and it costs him a little less. He stands on the school's banner all the way over now, where he used to walk to its front first, and there is the half second beyond the dig.

**"Through" is what the tool manages, not what a person can.** It gives a run up where it stands in a place its route never goes to and it knows no way back from. No place in any level is without a way on: the search for all he can reach (`game/reach.ts`, now with the rides' speed) finds none, with either body.

**The six levels without a ride that goes sideways** (Akershus, Vigelandsparken, Korketrekkeren, Østensjøvannet, Gamlebyen, the encore): every run file is the same to the byte, in three settings (the classic body; the snappy one on the classic route; the snappy one on its own).

## 6. What else was held to

| | Limit | Now |
|---|---|---|
| Pictures of the 86 listed places, upright and on its side | the same, but for what changed | the same to the pixel wherever nothing was changed. Where the way he is shown on (`auto`) has another tempo now, the place itself was compared with him put there: the same, but for Stortinget's moved coin. Rådhuset's were looked at: the rune, the bells' sign and the bollard are what differs |
| The front page | 28 of 28 | 28 of 28, byte for byte |
| The maze's runs and ghosts | untouched | the same to the byte |
| What he can stand on | as order 146 left it | `render/easy.test.ts` passes, no exception added |
| A jump does not move the view on its side | also along with a ferry | held by `game/jump-still.test.ts` |
| First script, `gzip -9` | 54,274 (order 146's 53,674 and 600) | 53,991 |
| A frame on the mean, upright and on its side | not dearer than main | under order 146's means; see below |
| Every place he can reach has a way on | both bodies | none without, in all sixteen levels |

**The clocks.** Five levels, not all seventeen: main's build and this one turn about, alone on the machine, the whole way through, ms a frame on the mean.

| | Upright, main → now | On its side |
|---|---|---|
| Langkaia | 22.1 → 22.6 | 24.6 → 25.0 |
| Slottet | 25.2 → 25.6 | 28.4 → 27.6 |
| Stortinget | 23.6 → 23.9 | 25.5 → 25.5 |
| Bjørvika | 33.5 → 33.4 | 28.8 → 27.7 |
| Rådhuset | 21.7 → 23.5 | 24.6 → 26.7 |
| The five | 25.2 → 25.8 | 26.4 → 26.5 |

Order 146's 27.2 and 27.5 are for all the levels together, so they are not quite the same measure. In the first four nothing but his jump is new, and the difference goes both ways.
**Rådhuset costs more on the mean because the way through it is another:** the cheap frames, where he stood and nothing went on, are the ones that are gone. On the way through, a frame from the lift on was also 4 to 6 ms dearer than main's at the same place. Put there and drawn 120 times it is not: 15.5 and 15.6 ms on the lift, the same on the roofs, up to 1 ms more on the bells, where the notes come closer together; and a frame on the lift makes the same number of strokes. That he comes there eleven seconds sooner, while the page is still at work on other things, is a guess at why.

**The suites.** Viking: 1453 pass in groups, and 1429 in one process without `tools/hear.test.ts` (756 s). The levels once more with the classic body: 240. Landing 18, pixelkit 243, maze 270. No failure in any. Types and the build from the root are clean.

**Three numbers in tests were moved, each by name and with its reason beside it.** None is about what he can stand on (`render/easy.test.ts` passes with the exceptions it had).

- `alive/speeds.test.ts` counts how many layers go at speeds of their own at twelve places along the way. Slottet 23 → 22 and Rådhuset 11 → 10, for the twelve places fall elsewhere now. Counted at 24 or 36 places they are as before.
- `game/closer.test.ts`, how long what he comes down on has been in view: off the school's banner at Slottet and off the local at Stortinget 23 steps before he leaves the ground on a 390 x 844 phone (the bound is 25, and 27 was the least at Stortinget). He flies up to a tile further there now. At Langkaia, column 156, a ledge behind him has been in view 54 steps of the 60 asked for.

## 7. Which level next for rides that wait

Where the time goes on the proved way (`~/.cache/claude-scratch-larshansen/o148/bin/waits.ts`, each stretch of three quarters of a second or more):

| Level | Still | Before a ride, or for another thing | On a ride | In front of the boss |
|---|---|---|---|---|
| Bjørvika | 43 % of 66 s | 9 s | 16 s | |
| Akerselva | 42 % of 58 s | 5 s | 19 s | |
| Nordmarka | 45 % of 57 s | 4 s | 2 s | 19 s, the troll |
| Gamlebyen | 43 % of 93 s | | 2 s | 37 s, the sea serpent |

**Bjørvika.** It has the most to win of the four, and a crane that waits for its load is what a crane does. What it takes:

- Its six hooks and three sheets are of the kind `travel`, which eases at each end and never stops. `stopsOf` in `levels/waits.ts` knows paths and lifts. Either it learns `travel`, or the hooks become paths with stops.
- Two winds blow on beats of their own, over the shafts and over the traverse (`GUST_BEAT`, `TRAVERSE_GUST`), and the way over is made for the calm between them. They have to begin when he comes, or a hook that waits for him sets off into the wind.
- `bjorvikaRides.ts`, a chunk of its own for `waits.ts` in `vite.config.ts`, and a new proved way.
- It will not come down to a fifth by this alone: 16 of the 28 seconds he stands **on** a hook that goes. Shorter hooks, or something to do on them, is the other half.

**Akerselva** is second. The logs come down a river, and a log that lies still in a river needs a reason (a boom, a stone). There is less waiting before them to take away.

**Nordmarka and Gamlebyen are not about rides.** He stands before the troll and before the serpent until they have done what they do. There it is the enemy that should answer him, and ADR 0131 gives leave for that. The troll first: it is also where the careless player loses his last life.

## 8. Found, and not mended

- **Slottet's gold hangs straight over the rune** (above).
- **He runs at the very edge of the picture.** Upright on a Galaxy S25 he is 0 to 2 px from the left edge for up to a thousand steps in a row in several levels. It is the same on main.
- **Where two rides overlap, the first in the list takes him,** not the one he came down on.
- **The classic body's shortest tap sinks through a lift that goes up** and he falls off it: 697 of 1,479 taps, 650 of 1,392 before. An old rule of the kit's. The snappy body never does.
- **Rådhuset's clock is cut by the right edge** at the finish, upright, by 4 to 10 px.
