# Order 74, item 1: the snappy game, walked

Walked on branch `snappy-walked` before anything changed, from `origin/main` at `988901c` (order 73 merged, PR #121), unpacked and built
in `~/.cache/claude-scratch-larshansen/o74/origin/` (its first script 56,618 bytes) and served on 5186. Every level of both lines, the
encore, the map and the mound's entrance, with the snappy body (the page's own) on its own routes (`?debug&auto`; order 72's route where a
level has one, `ROUTES=snappy` for the tools). Lars has not played; no level, box, number of either body or rule of play is retuned.
Pictures and working files are outside the repository, in `~/.cache/claude-scratch-larshansen/o74/` (`shots/`, `out/`, `work/`, `docs/`,
`bin/`).

## How it was walked

1. **Every step, counted** (`bin/walk74.ts`, about a minute): each level's and the encore's scripted route with each body on its own
   route (the classic body on the classic route, the snappy body on its own), every step played by the real rules with feel attached as
   the page attaches it (`before`, the rules, the kit's footsteps and jump, the page's `react` and feel's, `step`), and per step: his frame
   as the page draws it (`feel.pose`); every sound asked (the kit's by `react`, feel's voices, the footsteps); what of his frame is drawn
   inside a solid tile; his shadow's ground (`groundUnder`, as `cast` finds it) against his feet; new dust against his feet; the camera
   as `camera()` frames it at 390 x 844 and 844 x 390 (a pixel ratio of 3, the pad up, one step a frame: `game/frame.ts`'s `frame`), his
   room to the screen's edge he runs toward and the camera's change of speed from frame to frame; each sign's words (he stands where it
   speaks) and its board on each screen; what answers him (orders 54 to 56): the step it is set off, where it is against him, how many
   steps it stays on the upright screen. Results: `out/walk/` (origin/main) and `out/walk-after/` (the branch), `faults.json` and a file a
   level and body.
2. **The frame test's camera, with the snappy body** (`bin/framesnappy.ts`): `game/frame.test.ts`'s checks (he and the ground six tiles
   ahead never under a button; the camera's lift for the pad under half the screen; no jolt over 24 CSS px) at its 46 screens (six sizes,
   three pixel ratios, a notch, a notch on one side), for the snappy body on its own routes. The test itself walks the classic body.
3. **One step a frame** (`bin/moments74.ts`, `bin/strips74.ts`, which is `tools/glance/strips.ts` leaving a level its own sky): from the
   census, every moment of the order's list each route meets, a strip of 8 to 20 frames cropped round him at three times, the sounds of
   each step under it: the first boarding and leaving of each carrier, every cannon and drum, a sheep, the first world's flight beside his
   own first jump at a run, two stomps, the first two dashes, a bench, the first flag, the rune, the first ice, belt and inrun, onto and off
   the sledge, the first wind, a stop's skid and a turn's, a landing from high, each sign as he passes it, and the first two places of
   each fault the census named: 368 strips. Staged beside them (the routes lose no heart, fall in no water and go through no door): a hit
   at Langkaia, Akerselva, Nordmarka and Bygdøy (`x01-langkaia-hit`, `x06-akerselva-hit`, ...; `-hit-after` from the hit on), a fall
   into Langkaia's harbour and Østensjøvannet's lake (`x01-langkaia-splash`, `x14-ostensjovannet-splash`; `-water`, the run along the
   pier and over the pads), Langkaia's T-bane door and the mound's door at Nordmarka (`x01-langkaia-door`, `x07-nordmarka-mound-door`),
   the line map at a run, a station's door and the mound's stop (`x00-map-run`, `x00-map-station-door`, `x00-map-mound`). Each at 390 x
   844 by day
   (`shots/strips390/<name>_day_390.png`) and at 844 x 390 under the level's own sky (`shots/strips844/<name>_own_844.png`), the names in
   `work/strips/moments.tsv`, `extra.tsv`, `water.tsv`, `fix.tsv`, `fix2.tsv`, `splash.tsv`: 384 strips at each size.
4. **The whole walk as a phone opens it** (`tools/links.ts --doc`, order 63's method; `bin/places74.ts`, `bin/mkwalk74.py`): every level
   and the encore along the snappy route under its own sky, the start, 170 steps on, every 240 world pixels upright and 400 on its side,
   every 300 steps of a boss: 326 pictures at 390 x 844 (`shots/walk-main/own390/`) and 223 at 844 x 390 (`own844/`); the map in its
   states, the opening card, every level's card and the three endings, the mound (`shots/walk-extra/extra390/`, `extra844/`, 27 each).
5. **The sounds** (`tools/hear.ts --runs` with `FEEL=snappy ROUTES=snappy`: the sloppy player on the snappy routes, seeds 201 to 210 at
   +-2 and +-4, 340 runs; `bin/twice.py` counts a sound asked twice on one step).

Then the pictures were looked at a level at a time, each fault's strip at the step the census named, and before beside after for each
mend (`shots/mends/`).

## A row a level

Each fault: its picture, then **mended** (item 2, here), **for Lars** (only he can say, or it is the levels', which do not change), or
**left** (with why). The census numbers are the classic body's / the snappy body's, each on its own route, origin/main.

| # | Level | Looked at (strips) | Faults, with a picture | Mark |
|---|---|---|---|---|
| 1 | Langkaia | 30: seven carriers on and off (the rafts among them), two stomps and the world's flight off them, his jump at a run, a landing from high, a bench, a flag, a stop, four signs, the rune; a hit, the harbour, the T-bane door | His shadow fell on the ground below while his middle was past a ledge's edge, his box still on it: 35 / 24 steps along the route (`01-langkaia-fault-shadow-s308`; `shots/mends/pair-01-langkaia-shadow-s303.png`) | mended |
| | | | A foot's pixel in the tile a slope runs into, one step (`01-langkaia-fault-inside-s13`) | left: inside his box, a box on a slope; nobody's |
| | | | His facing turns step by step in the air as the route steers onto a pigeon (7 steps, snappy only: `01-langkaia-stomp-s401`) | left: the scripted player's aim, whose keys flip each step with the snappy body's strong hand in the air; a person's do not |
| 2 | Akershus | 22: seven cannons' throws, the world's flight off a stomp beside his jump, a landing from high, a bench, a flag, a stop, a turn, four signs, the rune | His shadow at a ledge's edge: 24 / 17 steps (`02-akershus-fault-shadow-s94`) | mended |
| | | | The fourth sign speaks 7 steps with either body (`02-akershus-sign-3-s2272`): the route passes it in the air | for Lars (the signs, below) |
| | | | Facing step by step at the route's marks, in the air (42 steps, snappy only) | left: the scripted player's |
| 3 | Rådhuset | 24: the bells, four carriers on and off, two stomps, the world's flight, a landing from high, a turn, a bench, a flag, four signs, the rune | His shadow at a ledge's edge: 11 / 7 steps (`03-radhuset-fault-shadow-s1069`) | mended |
| | | | The sparrows by the terminal set off by his landing 68 px past them (snappy, step 971) | left: they answer a landing within twice their reach, as order 54 made them, and stay on the screen 121 steps (two seconds) |
| 4 | Slottet | 23: four carriers, two drums, the bells, stomps and the world's flight, a stop, four signs, the rune | His shadow 40 px below him for as long as he stood at a carrier's edge with his middle past it: 111 / 205 steps (`shots/mends/pair-04-slottet-shadow-s566.png`) | mended |
| 5 | Holmenkollen | 24: ice, the snow cannon, two carriers on and off, the belt, the inrun, two stomps, the world's flight, a landing from high, a flag, a stop, four signs, the rune | His shadow at a ledge's edge: 6 / 10 steps (`05-holmenkollen-fault-shadow-s305`) | mended |
| | | | Upright, as he leaves the jump's top at x 1292 the level's floor drops and the camera's first eased frame moves 19.5 art pixels (26 CSS px), with either body (census, step 822 / 660) | for Lars: the kit's camera eases by a time constant, so a far target makes its largest move first; the level's floor is the level's |
| 6 | Akerselva | 32: nine carriers on and off (logs, buckets), two dashes through the air, the wind, a landing from high, a turn, a flag, four signs, the rune; a hit | His shadow at a ledge's edge: 22 / 11 steps (`06-akerselva-fault-short-2-s305` shows one) | mended |
| 7 | Nordmarka | 19: the troll's fight, a dash, a stop, a turn, stomps, a flag, three signs, the rune; a hit, the mound's door | His shadow at a ledge's edge: 21 / 5 steps (`07-nordmarka-fault-shadow-s356`) | mended |
| 8 | Stortinget | 22: three carriers on and off, the walkway's belt, a dash, stomps, a turn, a flag, three signs, the rune | Dropping down beside a wall from a ledge that goes, his cape streaming up behind him (order 73's fall) drawn into the wall 2 steps, with either body (census step 1830; `shots/mends/pair-08-stortinget-cape-s1827.png`) | mended |
| | | | His shadow at a ledge's edge: 31 / 28 steps (`08-stortinget-fault-shadow-s820`) | mended |
| | | | Facing step by step at the route's marks (109 steps, snappy only, nearly all in the air) | left: the scripted player's |
| 9 | Ekeberg | 17: the sheep's bounce, a carrier, the wind, stomps, a stop, a turn, a flag, three signs, the rune | His shadow 64 px below him standing at a ledge's edge: 42 / 156 steps (`shots/mends/pair-09-ekeberg-shadow-s1356.png`) | mended |
| | | | The third sign speaks no step (the route passes over it) | for Lars (the signs) |
| 10 | Gamle Oslo | 25: the plough's fight, two drums, ice, the wind, two carriers, a dash, stomps, a stop, a turn, a flag, four signs, the rune | His shadow at a ledge's edge: 65 / 28 steps | mended |
| 11 | Bygdøy | 23: three carriers on and off, the bells, stomps, a turn, a flag, four signs, the rune; a hit | His shadow at a ledge's edge: 25 / 17 steps (`11-bygdoy-fault-shadow-s779`) | mended |
| | | | Facing step by step at the route's marks on the rocking decks (97 steps, snappy only) | left: the scripted player's |
| 12 | Vigelandsparken | 18: two carriers on and off, the statues, the bells, a stomp, a flag, three signs, the rune | Dropping down a shaft by a wall, his streaming cape and raised arm drawn into the wall 7 steps (snappy, `12-vigelandsparken-fault-inside-s1332`; `shots/mends/pair-12-vigelandsparken-cape-s1328.png`) | mended |
| | | | The shield on his back reaches into that wall too, with either body (the same pictures) | left: the shield's own drawing on his back (`drawShieldOn`, since order 14), four pixels out of his box; the next small mend of its kind |
| | | | His shadow at a ledge's edge: 38 / 26 steps; after the mend 3 / 3: a step on a rising lift 2 px over his feet, a step landing on a statue the shadows do not see (`groundUnder`) | mended; the last two left (a step each) |
| 13 | Korketrekkeren | 12: onto and off the sledge, stomps, the world's flight, a landing from high, a flag, three signs, the rune | The sledge's lean flickered pose to pose with its slope: 23 / 22 flickers, 30 / 30 poses under three steps (`13-korketrekkeren-fault-short-s611`; `shots/mends/pair-13-korketrekkeren-sledge-s606.png`) | mended |
| | | | The camera pans ahead as the sledge sets off (its first eased frame 9.8 art pixels upright, 14.2 on its side) and back as he gets off | left: the sledge's look ahead (`lead`), as designed, eased; either body |
| 14 | Østensjøvannet | 14: the pads, the swans, stomps, the world's flight, a turn, a landing from high, a flag, three signs, the rune; a fall into the lake | His shadow at a ledge's edge: 7 / 3 steps (`14-ostensjovannet-fault-shadow-s928`) | mended |
| 15 | Bjørvika | 36: ten carriers on and off (the hooks), the wind, stomps, the world's flight, a landing from high, a turn, a stop, a bench, a flag, three signs, the rune | Two hooks turning at their landings on one step asked the ding-dong twice: 2 / 4 times along the routes, 74 in the 340 sloppy runs with the snappy body (`15-bjorvika-fault-twice-s3431`, its step's sounds under it) | mended |
| | | | His shadow at a ledge's edge: 2 / 1 steps | mended |
| 16 | Gamlebyen | 21: the serpent's fight, the ruins that rise, two carriers, stomps, a stop, a turn, a bench, a flag, four signs, the rune | His shadow at a ledge's edge: 13 / 10 steps (`16-gamlebyen-fault-shadow-s159`) | mended |
| 17 | The encore | 6: a flag, a bench, the world's flight off a bounce beside his jump at a run, a landing from high, a stop; and the walk through the fight, its talk panel and its card | none | |
| | The map, the mound | the map at a run, a station's door, the mound's stop (`x00-map-*`), Nordmarka's mound door (`x07-nordmarka-mound-door`), the map's states, the cards and the endings (`shots/walk-extra/`) | none | |
| | Everywhere | | The standing landing's squash shows a step or two before he walks on into the dip (order 73's choice): 85 / 66 times along the routes, and from high 20 / 57 (the snappy body walks on sooner) | for Lars: whether it pops |
| | Everywhere | | A sign speaks only while he stands within 28 px of it: at a full run 35 steps with the classic body, 28 with the snappy body (0.58 and 0.47 s; below) | for Lars: the levels do not change |
| | Everywhere (the page) | | A jump pressed while the helmet comes down on arriving from the front page was swallowed for its 70 steps (order 72 had left it) | mended (item 2) |
| | Everywhere (his look) | | With the gold feather the knit's white turned gold with the pompom (order 73 found it; `shots/mends/knit-gold-feather.png`) | mended (item 2) |

## Every route counted, origin/main and the branch

Classic / snappy, each body on its own route (`out/walk/faults.json`, `out/walk-after/faults.json`).

| Counted along the routes | origin/main | branch |
|---|---|---|
| Steps of his shadow away from his feet on the ground (more than a pixel) | 453 / 548 | 3 / 3 (Vigelandsparken: above) |
| Steps with his drawing inside a solid tile | 4 / 12 | 2 / 1 (Langkaia's slope, inside his box) |
| Sledge poses under three steps; flickers (a pose and back within three steps) | 30 / 30; 23 / 22 | 0 / 0; 0 / 0 |
| Steps a sound was asked twice | 2 / 4 (Bjørvika's ding-dong) | 0 / 0 |
| Poses under three steps not cut by his own jump (all levels); flickers | 157 / 177; 28 / 27 | 127 / 147; 5 / 5 (the landings above, a bench sat on for a step by the route; a fall of a step between two run frames off a lip) |
| Running legs going backwards on the ground; footsteps with no walk; a jump's or a landing's sound with none | 0 / 0 | 0 / 0 |
| New dust more than 6 px from his feet | 0 / 0 | 0 / 0 |
| His body nearer the edge he runs toward than a tile and a half (24 art px), 390 x 844 and 844 x 390 | never (the nearest 31 / 31 px, Gamlebyen) | the same |
| The camera's largest change of speed in a frame (art px), upright / on its side | 20.2 / 20.5 and 14.2 / 14.1 (above: Holmenkollen, Korketrekkeren); a turn's 5.4 to 6.0 everywhere | the same |
| What answers him set off: in all; behind him; on the screen under 30 steps | 144 / 142; 0 / 1; 0 / 0 | the same |

Facing that turns and turns back within three steps: 0 / 380, all the scripted player's keys at its marks and aims (above), none a
person's.

## The camera with the snappy body, at the frame test's 46 screens

`bin/framesnappy.ts`, the same walk as `game/frame.test.ts`'s with each body on its own route: never under a button with either body; the
camera's jolt for the pad (its move in a frame beyond what it moves without the buttons) at most 15.1 CSS px with the snappy body
(Vigelandsparken at 667 x 375 with a notch on the left) and 12.5 with the classic body (the test allows 24): the snappy body's faster fall
lifts the camera a little harder; the lift for the pad at most 141.9 px with either (Gamlebyen at 932 x 430 with a notch), under half the
screen. Nothing to mend; HANDOVER and ADR 0059 say the test walks the classic body.

## Signs, talk panels and cards: how long they are up

A sign speaks only while he stands within 28 px of it (`render` in `main.ts`): its words come and go with him. Steps each sign's words
showed along the routes (classic / snappy), and at a full run on flat ground (56 px at his run: 35 steps, 0.58 s; 28, 0.47 s):

| Level | Its signs' words, steps along the route |
|---|---|
| Langkaia | 32 / 26, 30 / 24, 24 / 19, 35 / 28 |
| Akershus | 28 / 23, 31 / 194 (the snappy route waits there), 24 / 21, 7 / 7 |
| Rådhuset | 35 / 28, 35 / 28, 37 / 29, 35 / 28 |
| Slottet | 35 / 28, 99 / 56, 18 / 13, 33 / 28 |
| Holmenkollen | 35 / 28, 22 / 15, 40 / 32, 18 / 12 |
| Akerselva | 35 / 28 each of four |
| Nordmarka | 35 / 28 each of three |
| Stortinget | 35 / 28, 45 / 32, 18 / 14 |
| Ekeberg | 31 / 22, 35 / 28, 0 / 0, 42 / 31 |
| Gamle Oslo | 35 / 28, 22 / 20, 37 / 27, 31 / 25 |
| Bygdøy | 31 / 25, 23 / 16, 24 / 18, 53 / 68 |
| Vigelandsparken | 41 / 31, 35 / 28, 35 / 28 |
| Korketrekkeren | 30 / 22, 46 / 37, 35 / 28 |
| Østensjøvannet | 41 / 31, 35 / 28, 42 / 31 |
| Bjørvika | 35 / 28, 60 / 113, 33 / 27 |
| Gamlebyen | 23 / 16, 35 / 28, 44 / 32, 35 / 28 |

So at a run every sign's words are up under a second with either body, a fifth less with the snappy one; a sign's board is on the screen
far longer (159 to 367 steps upright). A fault to name, not to mend (levels do not change): for Lars, `for-lars.md`'s first item. A boss's
line (180 steps; a miss's hint 300), the encore's talk panel (a line 180 steps, placed by order 65's rule) and the card after a rune (six
seconds, a key after 0.4 s) are kept by the clock, not by where he is: no body outruns them.

## What answers him

Set off along the routes (classic / snappy): Langkaia 4 / 4, Akershus 5 / 5, Rådhuset 5 / 5, Slottet 88 / 86 (the crowd's flags),
Holmenkollen 9 / 9, Akerselva 1 / 1, Ekeberg 1 / 1, Bygdøy 6 / 6, Vigelandsparken 12 / 12, Korketrekkeren 11 / 11, Østensjøvannet 1 / 1,
Bjørvika 1 / 1; the fewest steps one stayed on the upright screen after it was set off 42 / 43 (Korketrekkeren's powder off the bank, from
the sledge), the middle 55 to 121. Each is asked every step by his distance, so no pace passes one unset; one was set off behind him (the
sparrows, above). Nothing to mend.

## The sounds

`tools/hear.ts --runs`, the snappy body on its own routes (340 runs, `hear/main-snappyR/`): the only sound asked twice on one step was
Bjørvika's ding-dong (74 times); nothing else, and nothing asked on a step where what it answers did not happen (the census: no footstep
without a walk, no jump or landing sound without one). Mended; `o74/after.md` has the count after.

## Looked at, and nothing to mend

- **Poses**: no running legs going backwards, no pose the wrong way round but the scripted player's aim in the air (above); the skid, the
  lean, the stretch, the fall with arms and cape up, the low dash, the crouch on the inrun, the feather's jump read in place at both sizes,
  on light, dark and white ground (the strips).
- **On carriers**: in the boarding strips looked at frame by frame (the rafts and the ferry at Langkaia, the stands at Slottet, the
  chairlift and the lift's cage at Holmenkollen, Akerselva's logs, Nordmarka's moose, the trains, the hooks) he stands on its drawn top
  from the step he lands on it, in whole pixels with it (the kit's `rideShown`), his shadow on it.
- **The world's flights beside his own jump**: a cannon's, a drum's, a sheep's and a stomp's flights fly at the classic pace (ADR 0059),
  slower than his own jump beside them, each drawn with the jump's poses by that pace (order 73): as designed, for Lars (`o72/retune.md`).
- **Dust and the puff**: every new mote within 6 px of his feet.
- **The camera's edge**: never nearer than 31 art px with either body at either size.
- **What answers him**: none passed unset; one behind him, seen two seconds.
