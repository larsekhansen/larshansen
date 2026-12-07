# Order 71, item 4: what the faster body does to each level (a report, no retuning)

The world keeps its speed and the snappy body is a quarter faster against it: he runs 2.0 px a step where the world was built for 1.6,
reaches a full run in two steps and turns in three, steers four times as hard in the air (a turn in 6 steps, 23 before), and jumps the
same arcs in four fifths of the time. What the world sends up (throws, drums, bounces, a hit's knock, the inrun, the sledge's jump) flies
as it did (ADR 0059). Nothing here was retuned: no route, platform, box, coin, door, enemy placement or behaviour, carrier, launcher or
timing. Every number below was taken on branch `snappy`; the classic body's are byte for byte origin/main's.

## 1. The proofs: what must be reachable is, what must not be is not

Every level's reach and dead-end search (`game/reach.ts` through `reach.worker.ts`, as the suite runs it, with every moving thing
everywhere at once and every enemy a trampoline), with each body; the bracteate searched without the feather (with the pole), the rune
and the dead ends with what he is sure to have:

<!-- REACH -->

**Without the mends to the body it would not have been so** (ADR 0059's three rules for the world's flights; found in this order and
made before anything else was measured): with the snappy gravity on what the world throws, the scripted routes of Akershus, Slottet,
Holmenkollen (into the water off the snow cannon) and Ekeberg (off the sheep) stuck or fell; with the jump off the inrun and the sledge
his own, Holmenkollen's rune was missed in its flight and Korketrekkeren's gap could not be jumped from the sledge (59 px of flight
against a 64 px gap at the sledge's 2.2 px a step; the classic jump's 34 steps make 75); and with the run across a bounce's flight his
own, the search took Nabolaget's bracteate without the feather (a bounce in the chimney's warm air steered at 2.0 px a step came 0.2 px
into the bracteate's box). Each was mended in the body; no level and no test was changed for it.

**The kept fault** of Holmenkollen's kid (`game/faults.test.ts`) is unchanged: the test stands him still on the kid's ground, so no body
enters it, and it passes on the branch as it does on origin/main; the kid still throws nothing.

## 2. The automatic players

**The scripted players** (the level tests' routes, `levels/routes/`, played through the real rules; the better player the tools have):
every route was made for the classic body and is kept as it is, so where it is timed for the classic body it may go another way with the
snappy one. With the snappy body (`levels.test.ts`, "with the snappy body (order 71) the scripted player clears it ..."):

| Level | Classic: scripted clear | Snappy | What differs with the snappy body |
|---|---|---|---|
| Langkaia | 61.5 s | 50.9 s | |
| Akershus festning | 57.4 s | 55.6 s | |
| Rådhuset | 77.0 s | not cleared | its leap onto the clock's hand waits for the tip at the bottom and goes then, timed for the classic jump: the snappy one comes down beside the tip and the script ends under the rune, which the search reaches; the feather's way to the bracteate starts with the same leap |
| Slottet | 61.3 s | 57.3 s | |
| Holmenkollen | 44.1 s | 43.6 s | a hop of its walk to the snow cannon passes 43 px over the third flag's pole: that flag is not raised |
| Akerselva | 65.5 s | 57.9 s | two hearts: it jumps into the first wasp's wave and comes down on the hedgehog (its walks a quarter sooner, the world's beat not) |
| Nordmarka | 60.6 s | 57.0 s | |
| Stortinget | 63.0 s | 53.4 s | |
| Ekeberg | 63.4 s | 59.5 s | |
| Gamle Oslo | 83.1 s | 60.4 s | |
| Bygdøy | 76.3 s | 64.3 s | |
| Vigelandsparken | 56.2 s | 44.8 s | |
| Korketrekkeren | 48.4 s | 49.6 s | (the sledge sets the pace) |
| Østensjøvannet | 49.9 s | 38.4 s | |
| Bjørvika | 67.0 s | 66.3 s | (the hooks set the pace) |
| Gamlebyen | 103.5 s | 95.3 s | two hearts: its stomps on the first two guards, aimed for the classic body's air, come down at a guard's side |
| The encore | 22.9 s | 21.9 s | (Loki sets the pace) |

These four are named in `levels.test.ts` (`SNAPPY_ROUTES`, `SNAPPY_GOLD`) and held there as they are, so a change shows; every other
level is held to all the classic body's clear asks (every flag, no heart, no fall). The feather's ways to the bracteates all reach them
with the snappy body but Rådhuset's.

**The sloppy players** (`fresh.ts`, seeds 201 to 260 at ±2 and ±4, every level and the encore; `FEEL=snappy` for the snappy body): the
same routes with a person's timing laid over every key. They play the classic body's plan with the snappy body's speed, so where a route
waits, hops or aims for the classic body they go off it ("offroute": the player stops when it is somewhere the route never goes) or walk
into a beat the route was timed against. Their numbers say how the classic plans fare, not how hard a level is for a person with the
snappy body; read the median clears (the time a level takes) and where the hearts went.

<!-- RUNS -->

## 3. Where the faster body breaks what a level means

Found by the searches, by the routes and by reading each level; measured where a number could be had.

- **A carrier he must ride**: none he now outruns or cannot board. Every route that rides one (Langkaia's rafts, Rådhuset's ferry, lift,
  bells and swing, Slottet's banner, Holmenkollen's chairs and lift, Akerselva's logs and buckets, Nordmarka's moose, Stortinget's trains,
  Bygdøy's decks and rafts, Østensjøvannet's pads, Bjørvika's hooks, Korketrekkeren's sledge) boards and rides with the snappy body but
  Rådhuset's clock hand, where the route's leap is timed for the classic jump (a person times it to the jump he has; the search reaches it).
  Boarding is easier: he steers four times as hard on the way down.
- **Chases he now leaves behind**: Gamle Oslo's plough drives at 1.2, 1.35 and 1.5 px a step and charges at 2.8: running from it, he
  gained 0.1 to 0.4 px a step with the classic body and gains 0.5 to 0.8 with the snappy one; its charge still outruns him. The troll walks
  at 0.8 to 1.1 and its wave at 1.4, Loki struts at 1.2 to 1.4 and charges at 2.8: both bodies outran all but the charges. Korketrekkeren's
  sledgers ride slower than the sledge, which sets his speed with either body. None of them is a chase he must not leave: the bosses are
  fought by stomping, which the snappy body's air control makes easier to aim.
- **Timed gates and volleys he now walks through**: a tile takes him 8 steps (10 before), so a gap on a beat (Rådhuset's bells, Holmenkollen's
  slabs, Østensjøvannet's sinking pads, a closing wall) is crossed in four fifths of the time it was built for, and a stop on the ground ends
  in 2 steps where it took 5. Østensjøvannet's swans let him be for four seconds in their stretch and the stretches were crossed in three:
  now in about four fifths of that (its scripted clear 49.9 to 38.4 s). The throwers' volleys (kids, gulls, slingers, squirrels) come at his
  old pace; he is past a thrower's reach of seven tiles in 56 steps, where it took 70.
- **The wind and the water**: a gust or a current is the world's push in px a step, so against his 2.0 he makes 1.35 px a step into
  Bjørvika's strongest gust (0.65), where he made 0.95: 42 % more headway into the wind. A push up is weaker too: Gamle Oslo's
  warm air (0.55 up) lifted the classic body when it fell (0.42 down) and slows the snappy one's fall without stopping it (0.66 down); rising
  in it he still climbs (the route's way up the chimney is unchanged, and its bracteate stays out of reach without the feather). A
  waterfall's push down adds to the snappy body's faster fall.
- **Stronger steering in the air** skipping a level's order of things: no rune, bracteate or dead end changes (section 1). One flag is
  passed over in the air by a route (Holmenkollen's third, above); a flag passed over is only a later place to come back to.
- **Ice**: on Holmenkollen's ice he stops in 12 steps and 11 px (classic 42 and 33): a third of the slide (`feel.md`).
- **Things he could go through** (2.0 px a step running, 6 px a step dashing, 6.875 px a step falling at most): no tunnelling is possible.
  A wall is a whole tile (16 px) and the body is 10 x 14; a step across moves at most 6 px (a dash) or the world's throw (Holmenkollen's
  cannon 5 px, at most the inrun's cap of 3.8 on the ground), less than a tile, and `moveX` stops at the column the leading edge enters;
  a fall moves at most 6.875 px a step, less than a tile, and `moveY` lands on the row the feet enter, one-way ledges too (it asks where
  the feet were the step before). A carrier is landed on by its top whether it moved or he did (`landOnCarrier`). To pass something
  without touching it in any step he would have to move, against it, more than his width (10) and its width together in one step across,
  or his height (14) and its height down: the smallest things he meets are a thrown thing (5 x 5) and the third rail (4 px tall), so at
  least 15 px across or 18 down, where he moves at most 8.8 across against anything (a 6 px dash into the plough's 2.8 charge) and 6.875
  down. Coins (8 x 8), the cheese, the bracteate and the rune likewise cannot be passed untouched. The search, which plays the real `stepBody`, found nothing new on the
  other side of any wall.

## 4. For Lars: a line a level

Easier, the same or harder with the snappy body, and what he might want retuned once he has felt it (nothing is retuned yet). "Scripted"
is the route's clear (a perfect player); "sloppy" the median clear and hearts a run at ±4.

| Level | With the snappy body | The numbers (classic, then snappy) | He might want retuned, once he has felt it |
|---|---|---|---|
| Langkaia | easier to move; the rafts set the pace | scripted 61.5 to 50.9 s; sloppy 98.4 to 78.5 s, hearts 0.77 to 1.58 (the plans walk into the pigeons sooner) | the rafts' drift (0.4 to 0.6 px a step) by K, so their waits keep their share |
| Akershus festning | easier, but for the battery | scripted 57.4 to 55.6 s; sloppy 85.8 to 74.8 s | the cannons' throws by K, if a throw feels floaty beside his jump |
| Rådhuset | easier to move; one leap to time anew | scripted not cleared (the clock's hand, timed for the classic jump; the search reaches the rune); sloppy 129.5 to 93.4 s | the clock's turn (480 steps) and the bells' beats by K |
| Slottet | easier | scripted 61.3 to 57.3 s; sloppy 71.7 to 61.3 s | the banner and the drum, if their flights feel slow |
| Holmenkollen | easier: ice a third as slippery | scripted 44.1 to 43.6 s (the inrun sets the pace); ice's slide 33 to 11 px | ice's grip for the snappy body (a third of now slides as before) |
| Akerselva | easier to run; the logs set the pace | scripted 65.5 to 57.9 s; sloppy 90.1 to 75.9 s | the logs (0.45 px a step) by K; the falls' push |
| Nordmarka | easier | scripted 60.6 to 57.0 s; sloppy 68.6 to 59.3 s | the troll's walk and wave, if the fight feels slow |
| Stortinget | easier; the trains set the pace | scripted 63.0 to 53.4 s; sloppy 85.6 to 67.0 s | the trains' timetable by K |
| Ekeberg | easier: 42 % more headway into the gusts | scripted 63.4 to 59.5 s; sloppy 91.3 to 89.5 s | the gusts by K; the sheep's bounces |
| Gamle Oslo | easier: the plough left behind faster | scripted 83.1 to 60.4 s (the most of any level); gains 0.5 to 0.8 px a step on the driving plough, 0.1 to 0.4 before | the plough's drive (1.2 to 1.5) and charge by K; the warm air's lift (it no longer holds a falling man up) |
| Bygdøy | easier | scripted 76.3 to 64.3 s; sloppy 99.2 to 86.4 s | the decks' rocking and the rafts by K |
| Vigelandsparken | easier | scripted 56.2 to 44.8 s; sloppy 78.2 to 57.2 s, hearts 2.32 to 1.62 | the statues' turning by K |
| Korketrekkeren | the same: the sledge sets the pace | scripted 48.4 to 49.6 s | nothing (the sledge is the world's) |
| Østensjøvannet | easier: the swans' four seconds are long | scripted 49.9 to 38.4 s; sloppy 58.9 to 48.3 s | the swans' patience and the pads' sinking by K |
| Bjørvika | the same: the hooks set the pace; easier in the gusts | scripted 67.0 to 66.3 s; sloppy 115.5 to 94.8 s | the gusts by K |
| Gamlebyen | easier to move; the serpent sets the fight's pace | scripted 103.5 to 95.3 s; sloppy 120.2 to 108.1 s | the serpent's moves by K |
| The encore | the same: Loki sets the pace | scripted 22.9 to 21.9 s; sloppy 27.0 to 23.7 s, hearts 0.65 to 0.37 | Loki's strut and charge by K |

In one line: every level is at least as easy with the snappy body and most are easier, by the time a scripted clear takes (12 of 16
levels 3 % to 27 % shorter; where the world sets the pace, Holmenkollen, Korketrekkeren and Bjørvika, within 3 %; Rådhuset's route does not clear); where a set piece throws him it still flies at the old pace,
the first thing he may find slow. Retuning the world by K (its carriers, beats, gusts and bosses a quarter faster) would give the old
balance back at the new speed; retuning only some things (the bounces' and throws' flights first) keeps most of the ease.
