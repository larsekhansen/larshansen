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

| Level | Rune reached, classic / snappy | Bracteate without the feather, classic / snappy | Spots he can stand on, classic / snappy | Dead ends, classic / snappy |
|---|---|---|---|---|
| Langkaia | yes / yes | no / no | 2927 / 2960 | 0 / 0 |
| Akershus festning | yes / yes | no / no | 6549 / 6701 | 0 / 0 |
| Rådhuset | yes / yes | no / no | 4924 / 4924 | 0 / 0 |
| Slottet | yes / yes | no / no | 5042 / 5157 | 0 / 0 |
| Holmenkollen | (the inrun's speed: the scripted route) | no / no | 2713 / 2713 | 0 / 0 |
| Akerselva | yes / yes | no / no | 4388 / 4388 | 0 / 0 |
| Nordmarka | yes / yes | no / no | 1069 / 1069 | 0 / 0 |
| Stortinget | yes / yes | no / no | 5053 / 5053 | 0 / 0 |
| Ekeberg | yes / yes | no / no | 4050 / 4058 | 0 / 0 |
| Gamle Oslo | yes / yes | no / no | 3259 / 3326 | 0 / 0 |
| Bygdøy | yes / yes | no / no | 2809 / 2828 | 0 / 0 |
| Vigelandsparken | yes / yes | no / no | 3085 / 3085 | 0 / 0 |
| Korketrekkeren | yes / yes | no / no | 1955 / 1963 | 0 / 0 |
| Østensjøvannet | yes / yes | no / no | 1468 / 1501 | 0 / 0 |
| Bjørvika | yes / yes | no / no | 2440 / 2413 | 0 / 0 |
| Gamlebyen | yes / yes | no / no | 2341 / 2341 | 0 / 0 |

Every proof holds for both bodies: no bracteate within reach without the feather, every rune reached (Holmenkollen's needs the inrun's
speed, which the search does not model; the scripted route takes it with either body), no dead end (no spot he can get to from which
neither the rune nor a fall that puts him back can be reached). The snappy body's search stands in a few more places (152 more spots of
6,701 at Akershus, the most; 27 fewer at Bjørvika; the search counts spots 4 px apart, and a body that stops in 2 steps and turns in 3
stops in other places along the same floors); none of them reaches what it must not. In the suite (`levels/levels.test.ts`) the snappy body's proofs run every time;
the classic body's are a check of their own (`REACH=classic bun test src/levels/levels.test.ts -t "classic:"`, 32 tests, all pass, 111 s
alone), named in the playbook.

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

| Level | k | Classic: clear, other ends | Snappy: clear, other ends | Median clear, steps (s) classic / snappy | Hearts a run classic / snappy | Lives a run classic / snappy | Where hearts went, classic | Where hearts went, snappy |
|---|---|---|---|---|---|---|---|---|
| Langkaia | ±2 | 59/60, offroute 1 | 60/60, none | 4513 (75.2) / 3977 (66.3) | 0.15 / 0.45 | 0.00 / 0.00 | cols 40-49 walker:pigeon@48 5, cols 90-99 fall 2, cols 150-159 walker:rat@150 1 | cols 200-209 walker:pigeon@206 8, cols 100-109 walker:pigeon@107 6, cols 40-49 walker:pigeon@48 3 |
| Langkaia | ±4 | 55/60, offroute 4, gaveup 1 | 56/60, offroute 2, gaveup 2 | 5906 (98.4) / 4707 (78.5) | 0.77 / 1.58 | 0.03 / 0.20 | cols 90-99 fall 14, cols 100-109 walker:pigeon@107 7, cols 60-69 fall 4 | cols 90-99 fall 17, cols 100-109 walker:pigeon@107 15, cols 60-69 fall 10 |
| Akershus | ±2 | 46/60, offroute 14 | 36/60, offroute 24 | 4258 (71.0) / 4029 (67.2) | 0.52 / 0.65 | 0.00 / 0.00 | cols 220-229 walker:guard@223 10, cols 70-79 walker:guard@77 9, cols 220-229 walker:guard@229 5 | cols 70-79 walker:guard@77 9, cols 60-69 flyer:crow@66 8, cols 80-89 walker:guard@82 5 |
| Akershus | ±4 | 21/60, offroute 39 | 27/60, offroute 33 | 5148 (85.8) / 4490 (74.8) | 0.97 / 1.58 | 0.03 / 0.12 | cols 80-89 walker:guard@82 12, cols 70-79 walker:guard@77 12, cols 230-239 flyer:crow@233 5 | cols 70-79 walker:guard@77 12, cols 230-239 flyer:crow@233 12, cols 190-199 walker:guard@198 11 |
| Rådhuset | ±2 | 55/60, offroute 5 | 31/60, offroute 5, gaveup 24 | 5353 (89.2) / 4620 (77.0) | 0.77 / 0.42 | 0.00 / 0.00 | cols 100-109 walker:scooter@105 22, cols 70-79 fall 9, cols 50-59 walker:pigeon@52 6 | cols 100-109 walker:scooter@105 11, cols 110-119 walker:pigeon@110 3, cols 100-109 walker:pigeon@110 3 |
| Rådhuset | ±4 | 45/60, offroute 13, gaveup 2 | 33/60, offroute 5, gaveup 22 | 7772 (129.5) / 5606 (93.4) | 1.23 / 1.73 | 0.05 / 0.05 | cols 100-109 walker:scooter@105 19, cols 70-79 fall 16, cols 50-59 walker:pigeon@52 8 | cols 140-149 thrower:gull@146 28, cols 30-39 thrower:gull@40 15, cols 100-109 walker:scooter@105 13 |
| Slottet | ±2 | 60/60, none | 60/60, none | 3802 (63.4) / 3520 (58.7) | 0.05 / 0.45 | 0.00 / 0.00 | cols 210-219 flyer:gull@217 1, cols 100-109 fall 1, cols 60-69 flyer:gull@64 1 | cols 120-129 walker:hotdog@128 10, cols 170-179 flyer:gull@175 8, cols 90-99 fall 4 |
| Slottet | ±4 | 60/60, none | 60/60, none | 4299 (71.7) / 3676 (61.3) | 0.32 / 1.12 | 0.02 / 0.10 | cols 60-69 flyer:gull@64 6, cols 170-179 flyer:gull@175 5, cols 100-109 fall 3 | cols 170-179 flyer:gull@175 18, cols 90-99 fall 15, cols 120-129 walker:hotdog@128 14 |
| Holmenkollen | ±2 | 59/60, offroute 1 | 56/60, timeout 4 | 2652 (44.2) / 2635 (43.9) | 0.10 / 0.22 | 0.00 / 0.00 | cols 200-209 spiky:grill@200 6 | cols 200-209 spiky:grill@200 10, cols 190-199 spiky:grill@200 3 |
| Holmenkollen | ±4 | 54/60, offroute 2, timeout 4 | 41/60, offroute 11, timeout 8 | 3443 (57.4) / 2635 (43.9) | 0.27 / 0.52 | 0.00 / 0.00 | cols 200-209 spiky:grill@200 10, cols 30-39 shot:kid@33 5, cols 190-199 spiky:grill@200 1 | cols 200-209 spiky:grill@200 17, cols 100-109 fall 10, cols 20-29 shot:kid@33 3 |
| Akerselva | ±2 | 60/60, none | 24/60, offroute 36 | 4457 (74.3) / 4590 (76.5) | 0.82 / 1.53 | 0.10 / 0.38 | cols 220-229 fall 23, cols 150-159 spiky:hedgehog@151 15, cols 200-209 fall 6 | cols 40-49 flyer:wasp@48 24, cols 220-229 flyer:gull@222 21, cols 220-229 fall 17 |
| Akerselva | ±4 | 58/60, offroute 2 | 31/60, over 1, offroute 28 | 5407 (90.1) / 4555 (75.9) | 2.52 / 2.10 | 0.55 / 0.47 | cols 220-229 fall 39, cols 150-159 spiky:hedgehog@151 22, cols 60-69 fall 16 | cols 220-229 fall 32, cols 40-49 flyer:wasp@48 29, cols 220-229 flyer:gull@222 22 |
| Nordmarka | ±2 | 59/60, over 1 | 59/60, over 1 | 4048 (67.5) / 3475 (57.9) | 0.65 / 1.45 | 0.05 / 0.12 | cols 210-219 troll:stuck 12, cols 200-209 troll:stuck 6, cols 210-219 troll:windup 6 | cols 170-179 flyer:bat@178 27, cols 180-189 spiky:anthill@183 23, cols 210-219 troll:stuck 11 |
| Nordmarka | ±4 | 56/60, over 4 | 52/60, over 8 | 4117 (68.6) / 3558 (59.3) | 2.00 / 3.17 | 0.35 / 0.68 | cols 200-209 troll:stuck 17, cols 210-219 troll:stuck 16, cols 100-109 fall 14 | cols 170-179 flyer:bat@178 32, cols 210-219 troll:stuck 22, cols 200-209 troll:stuck 21 |
| Stortinget | ±2 | 56/60, offroute 4 | 25/60, offroute 35 | 4431 (73.8) / 3803 (63.4) | 1.28 / 0.82 | 0.07 / 0.00 | cols 140-149 spiky:umbrella@145 37, cols 20-29 flyer:pigeonfly@26 21, cols 130-139 walker:scooter@139 8 | cols 130-139 walker:scooter@139 15, cols 140-149 spiky:umbrella@145 13, cols 10-19 walker:pigeon@12 8 |
| Stortinget | ±4 | 43/60, offroute 17 | 15/60, offroute 45 | 5138 (85.6) / 4023 (67.0) | 1.78 / 1.65 | 0.23 / 0.15 | cols 140-149 spiky:umbrella@145 27, cols 130-139 walker:scooter@139 16, cols 40-49 walker:trolley@47 11 | cols 130-139 walker:scooter@139 19, cols 140-149 spiky:umbrella@145 17, cols 10-19 walker:pigeon@12 17 |
| Ekeberg | ±2 | 38/60, offroute 22 | 31/60, offroute 29 | 4341 (72.3) / 4119 (68.7) | 1.38 / 1.07 | 0.10 / 0.03 | cols 100-109 shot:squirrel@107 35, cols 90-99 thrower:squirrel@97 24, cols 230-239 walker:magpie@230 10 | cols 90-99 thrower:squirrel@97 20, cols 100-109 shot:squirrel@107 7, cols 110-119 walker:magpie@116 7 |
| Ekeberg | ±4 | 27/60, offroute 33 | 11/60, offroute 49 | 5481 (91.3) / 5368 (89.5) | 1.72 / 2.02 | 0.22 / 0.33 | cols 90-99 thrower:squirrel@97 23, cols 100-109 shot:squirrel@107 21, cols 100-109 thrower:squirrel@107 13 | cols 90-99 thrower:squirrel@97 28, cols 100-109 thrower:squirrel@107 22, cols 10-19 walker:magpie@10 14 |
| Gamle Oslo | ±2 | 35/60, offroute 13, timeout 12 | 39/60, offroute 20, timeout 1 | 5989 (99.8) / 6253 (104.2) | 1.07 / 0.92 | 0.08 / 0.07 | cols 170-179 boss:charge 11, cols 100-109 walker:cat@104 9, cols 140-149 flyer:crow@141 9 | cols 200-209 fall 11, cols 90-99 flyer:owl@96 8, cols 150-159 walker:cat@153 7 |
| Gamle Oslo | ±4 | 24/60, offroute 26, timeout 10 | 31/60, offroute 23, gaveup 1, timeout 5 | 6329 (105.5) / 6689 (111.5) | 1.63 / 2.32 | 0.23 / 0.43 | cols 100-109 walker:cat@104 13, cols 140-149 flyer:crow@141 11, cols 50-59 shot:kid@52 11 | cols 50-59 thrower:kid@52 22, cols 100-109 walker:cat@104 14, cols 140-149 flyer:crow@141 14 |
| Bygdøy | ±2 | 60/60, none | 60/60, none | 5274 (87.9) / 4561 (76.0) | 0.40 / 0.23 | 0.00 / 0.00 | cols 50-59 flyer:gull@58 14, cols 160-169 walker:rat@164 9, cols 40-49 flyer:gull@42 1 | cols 40-49 flyer:gull@42 6, cols 210-219 thrower:slinger@214 4, cols 160-169 walker:rat@164 3 |
| Bygdøy | ±4 | 60/60, none | 60/60, none | 5950 (99.2) / 5185 (86.4) | 0.80 / 1.47 | 0.02 / 0.15 | cols 210-219 thrower:slinger@214 10, cols 160-169 walker:rat@164 8, cols 210-219 shot:slinger@214 8 | cols 160-169 walker:rat@164 21, cols 210-219 thrower:slinger@214 18, cols 40-49 flyer:gull@42 14 |
| Vigelandsparken | ±2 | 60/60, none | 60/60, none | 4034 (67.2) / 3067 (51.1) | 1.90 / 1.05 | 0.22 / 0.05 | cols 120-129 spiky:statue@124 34, cols 220-229 spiky:statue@227 32, cols 140-149 spiky:statue@146 13 | cols 120-129 spiky:statue@124 23, cols 220-229 spiky:statue@227 16, cols 140-149 spiky:statue@146 8 |
| Vigelandsparken | ±4 | 59/60, offroute 1 | 60/60, none | 4694 (78.2) / 3433 (57.2) | 2.32 / 1.62 | 0.47 / 0.22 | cols 120-129 spiky:statue@124 27, cols 220-229 spiky:statue@227 27, cols 140-149 spiky:statue@146 19 | cols 120-129 spiky:statue@124 31, cols 150-159 spiky:statue@146 21, cols 220-229 spiky:statue@227 13 |
| Korketrekkeren | ±2 | 60/60, none | 60/60, none | 2948 (49.1) / 2849 (47.5) | 0.02 / 0.00 | 0.00 / 0.00 | cols 150-159 rail 1 | none |
| Korketrekkeren | ±4 | 60/60, none | 60/60, none | 3137 (52.3) / 2937 (49.0) | 0.23 / 0.15 | 0.02 / 0.00 | cols 180-189 fall 10, cols 150-159 rail 4 | cols 180-189 fall 8, cols 150-159 rail 1 |
| Østensjøvannet | ±2 | 60/60, none | 60/60, none | 3222 (53.7) / 2622 (43.7) | 0.20 / 0.13 | 0.00 / 0.02 | cols 80-89 fall 5, cols 90-99 fall 2, cols 50-59 fall 2 | cols 80-89 fall 3, cols 90-99 fall 2, cols 180-189 fall 2 |
| Østensjøvannet | ±4 | 60/60, none | 60/60, none | 3535 (58.9) / 2897 (48.3) | 0.72 / 0.90 | 0.07 / 0.03 | cols 80-89 fall 16, cols 110-119 shot:nester@117 11, cols 180-189 fall 11 | cols 80-89 fall 16, cols 180-189 fall 15, cols 50-59 fall 5 |
| Bjørvika | ±2 | 60/60, none | 60/60, none | 5712 (95.2) / 4474 (74.6) | 0.52 / 0.60 | 0.00 / 0.00 | cols 250-259 fall 8, cols 120-129 rail 6, cols 180-189 walker:pigeon@184 4 | cols 180-189 walker:pigeon@184 13, cols 120-129 rail 13, cols 170-179 walker:pigeon@178 5 |
| Bjørvika | ±4 | 60/60, none | 60/60, none | 6927 (115.5) / 5691 (94.8) | 1.60 / 2.07 | 0.10 / 0.27 | cols 120-129 rail 18, cols 60-69 walker:rat@64 16, cols 240-249 fall 16 | cols 120-129 rail 18, cols 60-69 rail 12, cols 180-189 walker:pigeon@184 12 |
| Gamlebyen | ±2 | 60/60, none | 60/60, none | 6554 (109.2) / 6061 (101.0) | 0.47 / 0.87 | 0.00 / 0.03 | cols 70-79 walker:guard@78 13, cols 190-199 walker:goose@195 5, cols 200-209 walker:dog@210 3 | cols 70-79 walker:guard@70 14, cols 80-89 walker:guard@86 13, cols 190-199 walker:goose@195 10 |
| Gamlebyen | ±4 | 59/60, offroute 1 | 60/60, none | 7213 (120.2) / 6488 (108.1) | 1.07 / 1.48 | 0.05 / 0.10 | cols 70-79 walker:guard@78 12, cols 240-249 boss:spit 9, cols 100-109 fall 8 | cols 80-89 walker:guard@86 12, cols 70-79 walker:guard@70 11, cols 190-199 walker:goose@195 11 |
| the encore | ±2 | 60/60, none | 60/60, none | 1419 (23.6) / 1367 (22.8) | 0.08 / 0.30 | 0.00 / 0.00 | cols 20-29 boss:strut 5 | cols 20-29 boss:strut 18 |
| the encore | ±4 | 60/60, none | 60/60, none | 1619 (27.0) / 1422 (23.7) | 0.65 / 0.37 | 0.00 / 0.00 | cols 20-29 boss:strut 26, cols 10-19 boss:slam 13 | cols 20-29 boss:strut 18, cols 10-19 boss:slam 4 |

classic: 1808 of 2040 runs clear, 0.91 hearts a run
snappy: 1618 of 2040 runs clear, 1.09 hearts a run

"Other ends": `over` is Game over; `offroute`, the player stopped somewhere the route never goes; `gaveup`, the route ended without the
rune; `timeout`, five minutes passed. Where they went off with the snappy body (the move it was on): Akerselva "leap at 560" (63 of the
120 runs: the leap by the first wasp, whose wave the plan meets at another moment), Stortinget "walk to 4264" (56: the plan's "jump right,
let go after 12 steps" carries the snappy body a quarter further, onto another floor), Ekeberg "across on the sheep" (78, against 49 with
the classic body: the bounces fly as before, his steering in them does not), Rådhuset the end of the route (56: the clock's hand, as the
scripted player), Holmenkollen the inrun's lip (18 timeouts and off-routes, against 6). Read these as the classic plans' fit to the
snappy body. The median clears (the time a level takes) fall in every level but Akerselva at ±2 (74.3 to 76.5 s) and Gamle Oslo (99.8 to
104.2 s and 105.5 to 111.5 s), which rise a little; by how much each falls is in the table.

**The run files.** With the classic body (no `FEEL`), all seventeen byte-identical with origin/main's (order 70's, the md5 sums as orders
66 to 70 listed): akerselva `40b9c2ab91b0`, akershus `49f3e97eed34`, bjorvika `1fdbdf511c68`, bygdoy `452e8abd9652`, ekeberg `0de3bcfdf03a`, encore `112b3fb514ab`, gamlebyen `54db73ff6304`, holmenkollen `18922a6cdd8b`, korketrekkeren `90ecd44e4ead`, langkaia `dd2406a1c3c0`, nabolaget `ec4e38c6dea5`, nordmarka `58bfcf501657`, ostensjovannet `7bb99e49f57b`, radhuset `cff8003d1f27`, slottet `0a1e506dd82b`, stortinget `d327a7905945`, vigelandsparken `ac65016a97f9`. With the snappy body (`FEEL=snappy`), the new reference: akerselva `455fd35cbfb6`, akershus `dc39fc64ac96`, bjorvika `fb25dfbcee55`, bygdoy `3b3b5cad1786`, ekeberg `213c6214bc64`, encore `dab1183f0b3e`, gamlebyen `f002f2c9efc6`, holmenkollen `e411f49d9147`, korketrekkeren `5e06d3a60a8d`, langkaia `ada68d925eaf`, nabolaget `8ecf55189924`, nordmarka `ffd69da85b6d`, ostensjovannet `499ada1bbebc`, radhuset `7d77ae88f6af`, slottet `3df915e28e72`, stortinget `6ee39400b7bf`, vigelandsparken `fff9f3fd7b00`. How to take them: `handbook/playbook.md`. The maze's
runs on the branch, both ways (18 runs), each fingerprint as origin/main's, its seven ghosts byte-identical, and origin/main's ghosts
replayed on the branch each ending in its finish (the maze has no body of the viking game's).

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
