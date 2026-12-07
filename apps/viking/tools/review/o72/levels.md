# Order 72, item 1: the game's own players learn the snappy body

Order 71 played the classic body's scripted routes with the snappy body; four went another way (`SNAPPY_ROUTES`: Rådhuset did not clear,
Holmenkollen passed its third flag, Akerselva and Gamlebyen lost two hearts each), and its sloppy table said how well old plans fit the
snappy body, not how hard the levels are. Here the snappy body has routes of its own where it needs them, and the sloppy players play
those. No level, box, timing, heart, coin, door or enemy changed, nor either body's numbers: only the tests' and the tools' plans.

## 1. The scripted routes

`SNAPPY_OWN` in `apps/viking/src/levels/routes.ts`: each a copy of the classic route with the moves its timing needs changed, beside the
classic route in the level's own route file (`levels/routes/<id>.ts`, `<ID>_SNAPPY_ROUTE`); the classic routes are untouched. The other
ten levels and the encore play one route with both bodies. `?debug&auto` plays the route of the body he plays (`debug.ts`).

| Level | Classic route's clear | Snappy route's clear | What the snappy route does differently, and why |
|---|---|---|---|
| Langkaia | 61.5 s | 50.9 s | shared |
| Akershus festning | 57.4 s | 55.6 s | shared |
| Rådhuset | 77.0 s | 72.7 s | **its own**: the leap onto the clock's hand goes half a second after a tip has come to the bottom, not as it does: the snappy jump is the same arc in four fifths of the time and came down beside the tip before the tip came round (any leap 4 to 119 steps after the tip's first step at the bottom clears; 30 is well inside) |
| Slottet | 61.3 s | 57.3 s | shared |
| Holmenkollen | 44.1 s | 43.6 s | **its own**: over the snow block before the snow cannon by a jump aimed at the third flag behind it (the classic route's hop came down through the flag's pole; the snappy body, steering four times as hard, carried it 40 px over), and onto the inrun by walking on past the hut's deck before letting go (the classic body slides off the deck onto the inrun; the snappy body stops at once on the deck's last two pixels, where the inrun does not draw him: the sloppy player stood there until its time ran out in 25 of 120 runs) |
| Akerselva | 65.5 s | 57.9 s | **its own**: over the first rat and over the hedgehog by a jump of their own, taken 14 px off them (the classic route's walks hop each as it comes close: with the snappy body a quarter sooner, the rat walking away and the hedgehog toward him, the hop came down on them, the rat's bounce up into the first wasp: two hearts; 8 to 20 px clear the rat, 4 to 24 the hedgehog); and the ski pole's three dashes a fifth sooner into their jumps (10, 6 and 10 steps where the classic route's are 12, 8 and 12): the first came down on the far edge of the dry mill race, a step higher than the sloppy player's timing often puts him, which went off route there in 71 of 120 runs |
| Nordmarka | 60.6 s | 57.0 s | shared |
| Stortinget | 63.0 s | 53.4 s | **its own**: its last three hops up the steps at the end of the siding. The first two let go of the direction sooner (after 9 and 6 steps, where the classic route's let go after 12 and 12), so each comes down where the classic one does (the snappy body stops in the air at once; the classic body carries on); the third, up off the crate, is a jump straight up steered right from its sixth step (the snappy body, at a full run in two steps, walked off the crate whenever the sloppy player's keys came a few steps before the jump). With the classic hops the sloppy player went off route in 56 of its 120 runs, the scripted player cleared all the same |
| Ekeberg | 63.4 s | 59.5 s | **its own**: across the quarry on the sheep he steers for where his speed carries him in 5 steps, not 7. A sheep's bounce is the world's flight (ADR 0059) but his keys answer in it at the snappy body's rate, so with the classic aim he braked short; the sloppy player came down on the rock beside a sheep and went off route in 78 of 120 runs. An aim of 4 to 6 steps clears with no heart; 3 or less falls short of the first sheep |
| Gamle Oslo | 83.1 s | 60.4 s | shared |
| Bygdøy | 76.3 s | 64.3 s | shared |
| Vigelandsparken | 56.2 s | 44.8 s | shared |
| Korketrekkeren | 48.4 s | 49.6 s | shared |
| Østensjøvannet | 49.9 s | 38.4 s | shared |
| Bjørvika | 67.0 s | 66.3 s | shared |
| Gamlebyen | 103.5 s | 93.6 s | **its own**: every stomp aimed for where his speed carries him in 3 steps, not 7 (`stomp`'s `lead` in `game/bot.ts`, 7 by default as before): the classic aim braked short with the snappy body, which stops in the air in about 3 steps, and came down at the side of the first and third guards on the bishop's wall (two hearts). An aim of 0 to 6 steps clears with no heart; 3 is the middle |
| The encore | 22.9 s | 21.9 s | shared (the fight waits for Loki's poses) |

Every level's snappy route is held by `levels/levels.test.ts` to every ask the classic route is held to: it clears, the rune taken, no
fall, every flag raised in turn, no heart lost, under 150 s; and the feather's way to the bracteate along it (`goldWays`, built from either
body's routes) reaches it. `SNAPPY_ROUTES` and `SNAPPY_GOLD`, where a level that could not be held would be named, are empty. The encore's
test holds the snappy body's win as the classic one's (three stomps as he poses, no heart, he leaves). `bun sloppy.ts ks=0` with
`FEEL=snappy ROUTES=snappy` clears every level, as the review's README asks of any route.

**One ask is not held, and it is the level's, not the route's: the time floor.** The classic test holds a scripted clear to forty seconds or
more (Gamle Oslo eighty), the order's measure of a level as it was built. With the snappy body Østensjøvannet clears in 38.4 s and Gamle
Oslo in 60.4 s, under it (and under it in the snappy body's own time too: 80 s run a quarter faster is 64). No route is slowed to meet it
and no level was touched: the snappy test holds those two at 37 and 58 s (`SNAPPY_FLOOR`), so a change shows. It is item 4's matter.

## 2. The sloppy players on their own body's routes: the first honest measure

`fresh.ts`, seeds 201 to 260 at ±2 and ±4 (120 runs a level), every level and the encore: the classic body on the classic routes (order
70's and 71's run files, byte for byte) beside the snappy body on its own routes (`FEEL=snappy ROUTES=snappy`). Order 71's table set the
snappy body on the classic routes, and said how well old plans fit: the other ends below are now about as many with either body (snappy
185 of 2,040 runs end other than clear, classic 232), so the two columns compare levels, not plans. The scratch script
`~/.cache/claude-scratch-larshansen/o72/bin/compare72.py` writes the table; "where the scripted route gains its time" is `where.ts` (the
step each body's scripted route first reaches every 20th column: the two stretches where the snappy body gains most, and the one where it
gains least, a wait for the world it reaches sooner and waits out). The same runs a setting at a time, with the three places that took most
hearts with each body: `~/.cache/claude-scratch-larshansen/o72/out/compare-k.md` (order 71's `compare.py`).

| Level | Clears of 120, classic / snappy | Other ends, classic; snappy | Hearts a run, classic / snappy | Median clear, classic / snappy | Where the hearts changed most (snappy less classic, of 120 runs) | Where the scripted route gains its time |
|---|---|---|---|---|---|---|
| Langkaia | 114 / 116 | offroute 5, gaveup 1; offroute 2, gaveup 2 | 0.46 / 1.02 | 85.2 s / 72.3 s | cols 100-109 walker:pigeon@107 +14; cols 200-209 walker:pigeon@206 +11 | gains 10.6 s in all; most: cols 80-99 3.7 s, cols 200-219 1.6 s; least: cols 120-139 -1.7 s |
| Akershus festning | 67 / 63 | offroute 53; offroute 57 | 0.74 / 1.12 | 71.4 s / 69.4 s | cols 60-69 flyer:crow@66 +14; cols 190-199 walker:guard@198 +12 | gains 1.8 s in all; most: cols 200-219 1.0 s, cols 20-39 0.9 s; least: cols 140-159 -2.8 s |
| Rådhuset | 100 / 119 | offroute 18, gaveup 2; offroute 1 | 1.00 / 1.07 | 97.1 s / 84.8 s | cols 140-149 thrower:gull@146 +21; cols 70-79 fall -20 | gains 4.3 s in all; most: cols 120-139 3.3 s, cols 140-159 1.5 s; least: cols 180-199 -2.5 s |
| Slottet | 120 / 120 | none; none | 0.18 / 0.78 | 67.5 s / 60.2 s | cols 120-129 walker:hotdog@128 +22; cols 170-179 flyer:gull@175 +21 | gains 4.0 s in all; most: cols 80-99 3.7 s, cols 60-79 1.1 s; least: cols 180-199 -1.9 s |
| Holmenkollen | 113 / 105 | offroute 3, timeout 4; offroute 14, timeout 1 | 0.18 / 0.39 | 50.3 s / 43.9 s | cols 200-209 spiky:grill@200 +13; cols 100-109 fall +10 | gains 0.5 s in all; most: cols 80-99 0.9 s, cols 160-179 0.9 s; least: cols 140-159 -4.0 s |
| Akerselva | 118 / 114 | offroute 2; offroute 6 | 1.67 / 1.64 | 79.3 s / 72.3 s | cols 220-229 jumper:salmon@229 +42; cols 150-159 spiky:hedgehog@151 -37 | gains 7.6 s in all; most: cols 200-219 1.0 s, cols 180-199 0.8 s; least: cols 100-119 0.0 s |
| Nordmarka | 115 / 111 | over 5; over 9 | 1.32 / 2.31 | 67.8 s / 58.3 s | cols 170-179 flyer:bat@178 +44; cols 180-189 spiky:anthill@183 +26 | gains 3.6 s in all; most: cols 60-79 1.0 s, cols 180-199 0.8 s; least: cols 80-99 -2.9 s |
| Stortinget | 99 / 103 | offroute 21; offroute 17 | 1.53 / 1.23 | 77.2 s / 66.2 s | cols 140-149 spiky:umbrella@145 -34; cols 20-29 flyer:pigeonfly@26 -29 | gains 9.6 s in all; most: cols 160-179 5.2 s, cols 240-259 2.1 s; least: cols 80-99 -3.5 s |
| Ekeberg | 65 / 94 | offroute 55; offroute 26 | 1.55 / 1.87 | 77.8 s / 73.8 s | cols 100-109 shot:squirrel@107 -35; cols 10-19 walker:magpie@10 +17 | gains 3.9 s in all; most: cols 180-199 1.0 s, cols 100-119 0.9 s; least: cols 140-159 -1.4 s |
| Gamle Oslo | 59 / 70 | offroute 39, timeout 22; offroute 43, gaveup 1, timeout 6 | 1.35 / 1.62 | 103.6 s / 109.1 s | cols 50-59 thrower:kid@52 +18; cols 170-179 boss:charge -17 | gains 22.8 s in all; most: cols 120-139 5.9 s, cols 0-19 4.5 s; least: cols 180-199 0.1 s |
| Bygdøy | 120 / 120 | none; none | 0.60 / 0.85 | 95.7 s / 84.9 s | cols 40-49 flyer:gull@42 +19; cols 50-59 flyer:gull@58 -15 | gains 12.0 s in all; most: cols 220-239 6.7 s, cols 80-99 4.1 s; least: cols 200-219 -0.9 s |
| Vigelandsparken | 119 / 120 | offroute 1; none | 2.11 / 1.33 | 73.1 s / 55.8 s | cols 220-229 spiky:statue@227 -30; cols 140-149 spiky:statue@146 -19 | gains 11.4 s in all; most: cols 180-199 2.0 s, cols 220-239 1.8 s; least: cols 200-219 -0.3 s |
| Korketrekkeren | 120 / 120 | none; none | 0.12 / 0.07 | 50.3 s / 48.0 s | cols 150-159 rail -4; cols 180-189 fall -2 | gains -1.2 s in all; most: cols 20-39 0.6 s, cols 240-259 0.3 s; least: cols 0-19 -2.2 s |
| Østensjøvannet | 120 / 120 | none; none | 0.46 / 0.52 | 56.6 s / 45.9 s | cols 110-119 shot:nester@117 -8; cols 180-189 fall +4 | gains 11.5 s in all; most: cols 120-139 1.5 s, cols 100-119 1.4 s; least: cols 220-239 0.4 s |
| Bjørvika | 120 / 120 | none; none | 1.06 / 1.33 | 98.3 s / 86.8 s | cols 250-259 fall -18; cols 240-249 fall -18 | gains 0.7 s in all; most: cols 200-219 0.7 s, cols 0-19 0.6 s; least: cols 220-239 -1.5 s |
| Gamlebyen | 119 / 120 | offroute 1; none | 0.77 / 1.26 | 114.3 s / 103.4 s | cols 80-89 walker:guard@86 +22; cols 70-79 walker:guard@70 +12 | gains 9.9 s in all; most: cols 240-259 1.7 s, cols 40-59 1.1 s; least: cols 260-279 0.3 s |
| The encore | 120 / 120 | none; none | 0.37 / 0.33 | 24.5 s / 23.4 s | cols 10-19 boss:slam -9; cols 20-29 boss:strut +5 | gains 1.0 s in all; most: cols 0-19 0.6 s, cols 20-39 0.5 s; least: cols 20-39 0.5 s |

classic, its routes: 1,808 of 2,040 runs clear, 0.91 hearts a run. Snappy, its routes: 1,855 of 2,040 clear, 1.10 hearts a run.

**What it says, a level at a time** (the places from the last two columns and `compare-k.md`):

- **Langkaia**: a quarter quicker (85 to 72 s), half a heart more a run: the pigeons by the first harbour stretch and by the boathouse
  (cols 100 to 109 and 200 to 209); the time gained along the quay (cols 80 to 99), lost waiting for the second raft (cols 120 to 139).
- **Akershus festning**: the same clears (67 and 63: the off-route at the guards' wall, col 125, is the classic plan's too, 34 and 28 runs),
  a third of a heart more: the crow over the gate (cols 60 to 69) and the guard at cols 190 to 199; time gained on the walls, lost at
  the hoist's wait (cols 140 to 159).
- **Rådhuset**: more clears (100 to 119: at the classic plan's leap onto the clock's hand its sloppy player went off route 18 times, at the
  snappy route's once), the hearts the same: more from the second gull's throws (cols 140 to 149), fewer falls at
  the low bells (cols 70 to 79); time gained over the fountain's pool (cols 120 to 159).
- **Slottet**: clears all, 0.6 hearts more: the hot-dog cart (cols 120 to 129) and the gull over the balcony (cols 170 to 179); time
  gained along Karl Johan (cols 60 to 99).
- **Holmenkollen**: 113 to 105 clears (more off route at the very end, after the jump at the lip, col 246: 6 runs), the grill on the
  outrun twice as often (col 200) and falls at the icy steps (cols 100 to 109, 10 more); time the same (the inrun and the chair set it;
  the chair's wait, cols 140 to 159, loses 4 s of what the walk gained).
- **Akerselva**: the same clears and hearts, moved: the hedgehog jumped clear (37 fewer), the last pool's salmon met (42 more, col 229);
  time gained on the way to the last pool and over it (cols 180 to 219), the logs' waits as they were.
- **Nordmarka**: a heart more a run, the most of any level: the bat over the bog (cols 170 to 179, 44 more) and the anthill (cols 180
  to 189); four Game overs more in the troll's third round; time gained before the bog, lost at the moose's crossing (cols 80 to 99).
- **Stortinget**: a little better (99 to 103 clears, hearts 1.5 to 1.2): the umbrellas and the pigeons on the wing pass him sooner (34 and
  29 fewer); 11 s quicker, most of it on the express (cols 160 to 179).
- **Ekeberg**: far more clears (65 to 94: the classic plan's crossing on the sheep is the sloppy player's worst; the snappy aim misses less),
  a third of a heart more: fewer of the squirrel's cones (35 fewer), the magpie at the start more (17); time gained at the viewpoint.
- **Gamle Oslo**: more clears (59 to 70), a quarter heart more: the kid on the block's roof (cols 50 to 59, 18 more), the plough's charge
  less (17 fewer: he outruns it); the only level whose sloppy median clear is longer (104 to 109 s), though its scripted clear is 23 s
  shorter: more of the slow runs clear now (6 run out of time, where 22 did), and the plough's fight takes about as long with either body
  (its stretch, cols 180 to 199, gains 0.1 s).
- **Bygdøy**: the same, a quarter heart more: the gull over the first deck (cols 40 to 49); 11 s quicker, most on the ships (cols 220
  to 239) and the jetty (cols 80 to 99).
- **Vigelandsparken**: easier and quicker in every measure (hearts 2.1 to 1.3, 73 to 56 s): the statues turn on him less (30 and 19
  fewer): he is past them in fewer steps.
- **Korketrekkeren**, **Østensjøvannet**, **the encore**: about the same in hearts; Østensjøvannet 11 s quicker (the swans' stretches
  crossed sooner); the sledge and Loki set the other two.
- **Bjørvika**: 11 s quicker (the hooks' waits shorter to reach), a quarter heart more: the pigeons in the site (cols 170 to 189) and the
  third rail more often, the falls at the far end far fewer (36 fewer).
- **Gamlebyen**: clears all, half a heart more: the first two guards on the bishop's wall (cols 70 to 89, 34 more); 11 s quicker.

In one line: with routes made for it, the snappy body clears as often or more (1,855 to 1,808 of 2,040), a fifth of a heart more a run
(0.91 to 1.10), and a level takes 3 % to 24 % less time by the sloppy median (Gamle Oslo alone longer). A step's error carries it a quarter
further, so walkers, flyers and the edges of things take more hearts than they did (Nordmarka, Langkaia, Slottet, Gamlebyen), and what it
outruns takes fewer (Vigelandsparken's statues, Stortinget's umbrellas, Gamle Oslo's plough). Item 4's `retune.md` reads it for Lars.

## 3. The run files

- **The classic body** (no `FEEL`), all seventeen on the branch byte-identical with origin/main's: order 71's list (akerselva
  `40b9c2ab91b0` ... vigelandsparken `ac65016a97f9`, `o71/levels.md`).
- **The snappy body on the classic routes** (`FEEL=snappy`, order 71's reference for "the body did not change"), all seventeen on the
  branch byte-identical with origin/main's: order 71's list (akerselva `455fd35cbfb6` ... vigelandsparken `fff9f3fd7b00`).
- **The snappy body on its own routes** (`FEEL=snappy ROUTES=snappy`), the second reference: akerselva `48cf2d3e3b3b`, akershus
  `dc39fc64ac96`, bjorvika `fb25dfbcee55`, bygdoy `3b3b5cad1786`, ekeberg `d2e448929cfc`, encore `dab1183f0b3e`, gamlebyen `4ebffc492cd1`,
  holmenkollen `ce6e91b1db1e`, korketrekkeren `5e06d3a60a8d`, langkaia `ada68d925eaf`, nabolaget `8ecf55189924`, nordmarka `ffd69da85b6d`,
  ostensjovannet `499ada1bbebc`, radhuset `832112228c17`, slottet `3df915e28e72`, stortinget `1b77f8adfbc0`, vigelandsparken
  `fff9f3fd7b00`. The eleven that share a route are order 71's snappy files byte for byte. How to take them: `handbook/playbook.md`.
