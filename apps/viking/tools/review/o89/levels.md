# Order 89: the run files and the sloppy player's rates

The snappy body has four rules more (ADR 0071), so both of its sets of run files moved; the classic body's did not, nor the maze's. How
to take them: `docs/games/handbook/playbook.md` (seeds 201 to 260 at ±2 and ±4, every level of both lines and the encore, 2,040 runs a
set). Taken on origin/main (9a91632, order 89's own commit be362eb adds only the order) and on the branch, one set at a time. The
scripts: `~/.cache/claude-scratch-larshansen/o89/bin/` (`runs.sh`, `after.sh`, `md5cmp.sh`, `compare89.py`, `firesum.py`).

## 1. What did not change

- **The classic body** (no `FEEL`): all seventeen on the branch byte-identical with origin/main's and with order 70's list
  (`o71/levels.md`), taken again on the final code (after the lean, Akershus's route and the lifts' move), and after the two speed
  fixes on four levels (Langkaia, Akershus, Gamle Oslo, the encore), each the same.
- **The snappy body with the four rules off** (`FEEL=snappy OFF=all`, the classic routes): all seventeen byte-identical with order 71's
  snappy list (akerselva `455fd35cbfb6` ... vigelandsparken `fff9f3fd7b00`) and with origin/main's `FEEL=snappy` set: the body before
  the rules did not change. Taken again on the final code, all seventeen; after the speed fixes, the same four levels, the same.
- **The maze** (`packages/maze/tools/runs.ts` on the branch): its 18 runs, step for step and sum for sum, as origin/main's; its seven
  ghosts byte-identical; origin/main's ghosts replayed on the branch, all seven in the finish.
- **The scripted routes**: every level and the encore cleared by the bot with the snappy body on its own routes, no heart lost, the
  times as before but Akershus's (part 3 of `after.md`); the classic body's routes as before (the suite with `REACH=classic`).

## 2. The new references

- **The snappy body on the classic routes** (`FEEL=snappy`, order 71's reference): akerselva `295dd8f3dcbe`, akershus `2321ebb5a3e3`,
  bjorvika `ef277fdf2c85`, bygdoy `ec63779f8206`, ekeberg `0c0207ebddee`, encore `a047398e5280`, gamlebyen `96def7d66211`, holmenkollen
  `5fcb00b7ad01`, korketrekkeren `bd56a706c58b`, langkaia `ccc84594dcf4`, nabolaget `95b029bc0628`, nordmarka `f2a8e39289e4`,
  ostensjovannet `7654ab044aaf`, radhuset `cf4e7d3ae36f`, slottet `91c3926dcc03`, stortinget `7795043ab850`, vigelandsparken
  `87214faa06f6`. Each differs from order 71's.
- **The snappy body on its own routes** (`FEEL=snappy ROUTES=snappy`, order 72's reference): akerselva `801b98cb15fd`, akershus
  `c62ae93174e7`, bjorvika `ef277fdf2c85`, bygdoy `ec63779f8206`, ekeberg `f905052b22ed`, encore `a047398e5280`, gamlebyen `e1b01ab7422a`,
  holmenkollen `842a0be7c0b7`, korketrekkeren `bd56a706c58b`, langkaia `ccc84594dcf4`, nabolaget `95b029bc0628`, nordmarka `f2a8e39289e4`,
  ostensjovannet `7654ab044aaf`, radhuset `6200c28f2143`, slottet `91c3926dcc03`, stortinget `fc5d80d066bf`, vigelandsparken
  `6eb71e757ace`. Each differs from order 72's, as it must: the rules act in every level. All seventeen taken again after the two
  speed fixes (`after.md`, part 6): the same, byte for byte.

## 3. The sloppy player on the snappy body's own routes, before and after

| Level | ±2: before / after | ±4: before / after | Both: before / after (points) | Other ends, before; after | Hearts a run, before / after | Median clear, before / after | Where the hearts changed most (after less before, of 120 runs) |
|---|---|---|---|---|---|---|---|
| Langkaia | 60/60 / 60/60 | 56/60 / 59/60 | 96.7 / 99.2 (+2.5) | offroute 2, gaveup 2; offroute 1 | 1.02 / 0.83 | 72.3 s / 63.4 s | cols 100-109 walker:pigeon@107 -13; cols 60-69 fall -5 |
| Akershus festning | 36/60 / 58/60 | 27/60 / 45/60 | 52.5 / 85.8 (+33.3) | offroute 57; offroute 17 | 1.12 / 1.42 | 69.4 s / 67.8 s | cols 220-229 walker:guard@229 +11; cols 230-239 flyer:crow@233 +8 |
| Rådhuset | 60/60 / 60/60 | 59/60 / 60/60 | 99.2 / 100.0 (+0.8) | offroute 1; none | 1.07 / 1.00 | 84.8 s / 84.9 s | cols 100-109 walker:scooter@105 +10; cols 140-149 thrower:gull@146 -10 |
| Slottet | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.78 / 0.84 | 60.2 s / 61.1 s | cols 120-129 walker:hotdog@128 +28; cols 170-179 flyer:gull@175 -12 |
| Holmenkollen | 55/60 / 58/60 | 50/60 / 44/60 | 87.5 / 85.0 (-2.5) **(falls)** | offroute 14, timeout 1; offroute 18 | 0.39 / 0.24 | 43.9 s / 43.9 s | cols 200-209 spiky:grill@200 -28; cols 20-29 shot:kid@33 +17 |
| Akerselva | 60/60 / 60/60 | 54/60 / 60/60 | 95.0 / 100.0 (+5.0) | offroute 6; none | 1.64 / 1.35 | 72.3 s / 71.9 s | cols 60-69 jumper:salmon@70 -20; cols 220-229 jumper:salmon@229 -20 |
| Nordmarka | 59/60 / 59/60 | 52/60 / 50/60 | 92.5 / 90.8 (-1.7) **(falls)** | over 9; over 11 | 2.31 / 2.06 | 58.3 s / 58.2 s | cols 180-189 spiky:anthill@183 -32; cols 20-29 spiky:hedgehog@25 -29 |
| Stortinget | 57/60 / 57/60 | 46/60 / 54/60 | 85.8 / 92.5 (+6.7) | offroute 17; offroute 9 | 1.23 / 0.57 | 66.2 s / 68.2 s | cols 140-149 spiky:umbrella@145 -25; cols 10-19 walker:pigeon@12 -19 |
| Ekeberg | 51/60 / 60/60 | 43/60 / 55/60 | 78.3 / 95.8 (+17.5) | offroute 26; offroute 5 | 1.87 / 2.08 | 73.8 s / 76.7 s | cols 150-159 fall +28; cols 100-109 shot:squirrel@107 +26 |
| Gamle Oslo | 39/60 / 45/60 | 31/60 / 34/60 | 58.3 / 65.8 (+7.5) | offroute 43, gaveup 1, timeout 6; offroute 35, gaveup 1, timeout 5 | 1.62 / 1.22 | 109.1 s / 98.7 s | cols 200-209 fall -10; cols 50-59 thrower:kid@52 -8 |
| Bygdøy | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.85 / 0.76 | 84.9 s / 84.9 s | cols 210-219 thrower:slinger@214 -11; cols 50-59 flyer:gull@58 +8 |
| Vigelandsparken | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 1.33 / 1.56 | 55.8 s / 56.0 s | cols 140-149 spiky:statue@146 +35; cols 150-159 spiky:statue@146 -11 |
| Korketrekkeren | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.07 / 0.07 | 48.0 s / 48.0 s | cols 180-189 fall -1; cols 150-159 rail +1 |
| Østensjøvannet | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.52 / 0.38 | 45.9 s / 46.8 s | cols 180-189 fall -8; cols 50-59 fall -4 |
| Bjørvika | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 1.33 / 1.12 | 86.8 s / 86.8 s | cols 180-189 walker:pigeon@184 -8; cols 60-69 walker:rat@64 -5 |
| Gamlebyen | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 1.26 / 0.79 | 103.4 s / 103.2 s | cols 100-109 fall -17; cols 80-89 walker:guard@86 -16 |
| The encore | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.33 / 0.38 | 23.4 s / 23.6 s | cols 20-29 boss:strut +5; cols 10-19 boss:club +1 |

before: 1855 of 2040 runs clear (90.9%), 1.10 hearts a run
after: 1938 of 2040 runs clear (95.0%), 0.98 hearts a run
falls of more than 2 points: holmenkollen ±4 83.3 -> 73.3; nordmarka ±4 86.7 -> 83.3

Why Holmenkollen and Nordmarka fell at ±4, and what was mended at Akershus: `after.md`, parts 3 and 4. On 120 seeds more (301 to 420,
±4, `fresh.ts first=301 seeds=120`): Holmenkollen 94 before, 101 after; Nordmarka 102 before, 99 after (104 with the code a step
earlier).

## 4. On the classic routes (order 71's measure)

The levels with a snappy route of their own play the classic one here, which order 72 found says how well an old plan fits the snappy
body, not how hard the level is; the rest play the route they share.

| Level | ±2: before / after | ±4: before / after | Both: before / after (points) | Other ends, before; after | Hearts a run, before / after | Median clear, before / after | Where the hearts changed most (after less before, of 120 runs) |
|---|---|---|---|---|---|---|---|
| Langkaia | 60/60 / 60/60 | 56/60 / 59/60 | 96.7 / 99.2 (+2.5) | offroute 2, gaveup 2; offroute 1 | 1.02 / 0.83 | 72.3 s / 63.4 s | cols 100-109 walker:pigeon@107 -13; cols 60-69 fall -5 |
| Akershus festning | 36/60 / 38/60 | 27/60 / 27/60 | 52.5 / 54.2 (+1.7) | offroute 57; offroute 55 | 1.12 / 1.12 | 69.4 s / 70.6 s | cols 60-69 flyer:crow@66 +14; cols 80-89 walker:guard@82 -8 |
| Rådhuset | 31/60 / 58/60 | 33/60 / 53/60 | 53.3 / 92.5 (+39.2) | offroute 10, gaveup 46; offroute 9 | 1.07 / 0.97 | 81.0 s / 84.5 s | cols 140-149 thrower:gull@146 -16; cols 100-109 walker:scooter@105 +10 |
| Slottet | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.78 / 0.84 | 60.2 s / 61.1 s | cols 120-129 walker:hotdog@128 +28; cols 170-179 flyer:gull@175 -12 |
| Holmenkollen | 56/60 / 49/60 | 41/60 / 30/60 | 80.8 / 65.8 (-15.0) **(falls)** | offroute 11, timeout 12; offroute 15, timeout 26 | 0.37 / 0.20 | 43.9 s / 43.8 s | cols 200-209 spiky:grill@200 -27; cols 20-29 shot:kid@33 +17 |
| Akerselva | 24/60 / 50/60 | 31/60 / 42/60 | 45.8 / 76.7 (+30.8) | over 1, offroute 64; over 4, offroute 24 | 1.82 / 2.33 | 75.9 s / 74.7 s | cols 220-229 fall +99; cols 40-49 flyer:wasp@48 -46 |
| Nordmarka | 59/60 / 59/60 | 52/60 / 50/60 | 92.5 / 90.8 (-1.7) **(falls)** | over 9; over 11 | 2.31 / 2.06 | 58.3 s / 58.2 s | cols 180-189 spiky:anthill@183 -32; cols 20-29 spiky:hedgehog@25 -29 |
| Stortinget | 25/60 / 29/60 | 15/60 / 14/60 | 33.3 / 35.8 (+2.5) | offroute 80; offroute 77 | 1.23 / 0.57 | 66.1 s / 67.9 s | cols 140-149 spiky:umbrella@145 -25; cols 130-139 walker:scooter@139 -19 |
| Ekeberg | 31/60 / 17/60 | 11/60 / 8/60 | 35.0 / 20.8 (-14.2) **(falls)** | offroute 78; offroute 95 | 1.54 / 1.48 | 69.6 s / 74.4 s | cols 100-109 shot:squirrel@107 +26; cols 130-139 spiky:hedgehog@137 -13 |
| Gamle Oslo | 39/60 / 45/60 | 31/60 / 34/60 | 58.3 / 65.8 (+7.5) | offroute 43, gaveup 1, timeout 6; offroute 35, gaveup 1, timeout 5 | 1.62 / 1.22 | 109.1 s / 98.7 s | cols 200-209 fall -10; cols 50-59 thrower:kid@52 -8 |
| Bygdøy | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.85 / 0.76 | 84.9 s / 84.9 s | cols 210-219 thrower:slinger@214 -11; cols 160-169 walker:rat@164 -8 |
| Vigelandsparken | 60/60 / 36/60 | 60/60 / 26/60 | 100.0 / 51.7 (-48.3) **(falls)** | none; offroute 58 | 1.33 / 1.71 | 55.8 s / 56.0 s | cols 140-149 spiky:statue@146 +35; cols 150-159 spiky:statue@146 -11 |
| Korketrekkeren | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.07 / 0.07 | 48.0 s / 48.0 s | cols 150-159 rail +1; cols 180-189 fall -1 |
| Østensjøvannet | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.52 / 0.38 | 45.9 s / 46.8 s | cols 180-189 fall -8; cols 50-59 fall -4 |
| Bjørvika | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 1.33 / 1.12 | 86.8 s / 86.8 s | cols 180-189 walker:pigeon@184 -8; cols 60-69 walker:rat@64 -5 |
| Gamlebyen | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 1.18 / 1.15 | 103.6 s / 103.9 s | cols 70-79 walker:guard@78 +8; cols 190-199 walker:goose@195 -7 |
| The encore | 60/60 / 60/60 | 60/60 / 60/60 | 100.0 / 100.0 (+0.0) | none; none | 0.33 / 0.38 | 23.4 s / 23.6 s | cols 20-29 boss:strut +5; cols 10-19 boss:club +1 |

before: 1618 of 2040 runs clear (79.3%), 1.09 hearts a run
after: 1624 of 2040 runs clear (79.6%), 1.01 hearts a run
falls of more than 2 points: holmenkollen ±2 93.3 -> 81.7; holmenkollen ±4 68.3 -> 50.0; nordmarka ±4 86.7 -> 83.3; ekeberg ±2 51.7 -> 28.3; ekeberg ±4 18.3 -> 13.3; vigelandsparken ±2 100.0 -> 60.0; vigelandsparken ±4 100.0 -> 43.3

The falls: Vigelandsparken (the classic route's jump onto the plinth lands on the statue's head, every lost run at `walk to 3848`,
columns 236 to 240: what its own route mends), Holmenkollen (timed out on the deck before the inrun, column 214, 26 runs at ±4
against 12: the deck's last two pixels where the inrun does not reach, what its own route mends since order 72) and Ekeberg (off route
across the quarry on the sheep, columns 145 to 155: the steering lead its own route shortens since order 72; with the bounce on his clock
a lead tuned for the classic clock is further off). Nordmarka shares its route: part 3. Akershus on the classic route, which the
snappy body no longer plays, held (52.5 to 54.2): the leap under the crow at column 66 lost 12 runs against 6, the cannon over the
ditch 27 against 28, and the stretches between them fewer.
