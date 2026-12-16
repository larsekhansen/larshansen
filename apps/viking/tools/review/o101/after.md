# Order 101: after

Branch `phase` from origin/main d77724f. Every "before" is origin/main's (`before.md`); the sloppy player's "before" is order 100's
b100 sets, origin/main's byte for byte. Scratch: `~/.cache/claude-scratch-larshansen/o101/` (`work/` logs, `sloppy/` run files,
`shots/` pictures).

## The proof (item 1: every enemy has a phase, all 0)

On an archive of `eba0a45` (the item's own commit) against one of origin/main, run by `bin/proof.sh` (`work/proof.log`):

- The 51 run files (17 levels, classic, snappy on the classic routes, snappy on its own routes): 51 the same, 0 different
  (`work/proof-runfiles.txt`, md5 per file).
- The maze's runs: the same but for the line naming the output file; the ghosts' md5 the same (`work/proof-maze.diff`).
- The viking suite: 988 pass, 0 fail (`work/proof-suite.log`). The classic body's proofs (`REACH=classic`, `levels.test.ts`): 32 pass,
  0 fail (`work/proof-classic.log`).
- Order 51's walk, origin/main's build against eba0a45's: 380 of 380 byte-identical (`work/proof.log`).
- The first script at eba0a45 was 58,501 bytes gzipped, one over the bound; the next commit (`4fd86fb`, the phase written smaller)
  brings it back: 58,493 at the branch's head (`index-DIQP4d7x.js`).
- `game/phase.test.ts`: at Stortinget and Slottet every enemy given a phase of 437 steps is where the same enemy is 437 steps on (place,
  way, leap, throw), and a phase of 0 is no phase.

## The waits (perfect route, outside a boss's fight)

Standing still over the clear, and each wait over 3 s; in brackets the cut ride now. Seconds; `tools/review/waits.ts`, the snappy body
on its own routes (`FEEL=snappy ROUTES=snappy`).

| Level | Body | Clear | Standing still | Waits over 3 s, before | After |
|---|---|---|---|---|---|
| Stortinget | classic | 63.0 -> 60.2 | 22.6 (36 %) -> 19.9 (33 %) | tunnel 8.2, express coming 5.3, on the express 3.5, platform 2 3.2 | tunnel 5.4, express coming 5.3, on the express 3.5, platform 2 3.2 |
| Stortinget | snappy | 59.9 -> 57.1 | 25.1 (42 %) -> 22.3 (39 %) | tunnel 8.3, express coming 5.6, platform 2 4.5, on the express 3.6 | express coming 5.6, tunnel 5.5, platform 2 4.5, on the express 3.6 |
| Ekeberg | classic | 63.4 -> 59.8 | 16.6 (26 %) -> 13.0 (22 %) | trestle 7.9, first gust 4.2 | first gust 4.2 (trestle 2.9) |
| Ekeberg | snappy | 59.5 -> 55.9 | 21.3 (36 %) -> 17.8 (32 %) | trestle 8.0, first gust 4.4, the pond's gust 3.4 | first gust 4.4, the pond's gust 3.4 (trestle 2.9) |
| Slottet | classic | 61.3 -> 58.2 | 20.2 (33 %) -> 17.1 (29 %) | pond 4.5, second dig 4.1, the school's banner coming 3.7 | the school's banner coming 3.7 (pond 2.9, dig 2.6) |
| Slottet | snappy | 57.3 -> 54.1 | 23.2 (41 %) -> 20.1 (37 %) | pond 4.5, second dig 4.2, the school's banner coming 3.6 | the school's banner coming 3.6 (pond 2.9, dig 2.7) |
| Bygdøy | classic | 76.3 -> 72.9 | 27.5 (36 %) -> 24.2 (33 %) | the boat 5.8, the ferry at the quay 5.3, Fram's bow 3.2 | the boat 5.8, Fram's bow 3.2 (quay 1.9) |
| Bygdøy | snappy | 64.6 -> 61.2 | 23.9 (37 %) -> 20.5 (34 %) | the ferry at the quay 5.6 | none (quay 2.3) |

## The phases: what follows each ride

The steps saved, given to all after the ride as its phase (enemies) or its offset (carriers, timed ledges, beats). The meetings are the
perfect route's (`tools/review/meet.ts <level> all`, origin/main's archive against the branch, both bodies; `work/meet-*.txt`): the first
step he comes within five tiles across and four up or down of each enemy, its place, its way and its beat then.

| Level | Saved | Given to | Met as before |
|---|---|---|---|
| Stortinget | 168 (the local inside the tunnel: 240 steps at 1.8, 72 at 6) | the scooter, the umbrella, the track rat on platform 2; the rat on platform 3 and the track rat in the siding (the locals at platform 2 and the expresses come 168 sooner by the timetable itself) | all, both bodies, to the bit |
| Ekeberg | 215 (the tram from its street stop to the top) | the gusts' beats, every enemy past the top; the two wasps under the trestle, met on the ride, 76 and 140 | all, classic; snappy all but the first wasp, a step off |
| Slottet | 96 (the pond), 186 (and the second dig) | after the pond: the gull, the balloon sellers and their crates, the dig's banners, the gull over the balloons; after the dig: the hot-dog cart, pigeons, gulls, the Guard. The gull over the dig, met on the march: 129 | all but the gull over the dig, met 3.5 px (classic) and 4 px (snappy) off, at another point of its beat (139 and 119 would be exact; 129 is between) |
| Bygdøy | 200 (the ferry set on in its round) | the ferry, the drifting logs, Fram's deck, Gjøa, the yard, the oars, every enemy past the quay | all, both bodies, to the bit |

## Difficulty: the sloppy player against origin/main's run files

Seeds 201 to 260 at ±2 and ±4, 120 runs a level and body (`fresh.ts`; `bin/lv.sh`, `bin/cmp99.py`). Hearts a run is the mean of k = 2
and k = 4. "Same run" counts the runs that are the same run (outcome, every hurt by cause and column, end) the saved steps sooner. The
bound: hearts a run within 15 %, clears within 5 of 120. The snappy body is judged on its own routes; on the classic routes it is
order 71's reference that the body changed nothing, and is given.

| Level | Body | Clears | Hearts a run | Hurts | Same run | Within |
|---|---|---|---|---|---|---|
| Stortinget | classic | 90 -> 91 | 1.36 -> 1.36 (0 %) | 163 -> 163 | not counted (1 outcome gained, none lost) | yes |
| Stortinget | snappy (classic routes) | 46 -> 47 | 0.43 -> 0.42 (-2 %) | 51 -> 50 | not counted (5 gained, 4 lost) | (given) |
| Stortinget | snappy (own routes) | 113 -> 111 | 0.43 -> 0.42 (-2 %) | 51 -> 50 | not counted (none gained, 2 lost) | yes |
| Ekeberg | classic | 77 -> 77 | 1.40 -> 1.42 (+1 %) | 168 -> 170 | 115 | yes |
| Ekeberg | snappy (classic routes) | 28 -> 26 | 1.35 -> 1.39 (+3 %) | 162 -> 166 | 115 | (given) |
| Ekeberg | snappy (own routes) | 113 -> 113 | 2.02 -> 2.02 (0 %) | 243 -> 243 | 115 | yes |
| Slottet | classic | 120 -> 120 | 0.15 -> 0.15 (0 %) | 18 -> 18 | 118 | yes |
| Slottet | snappy (classic routes) | 120 -> 120 | 0.78 -> 0.78 (+1 %) | 93 -> 94 | 115 | (given) |
| Slottet | snappy (own routes) | 120 -> 120 | 0.78 -> 0.78 (+1 %) | 93 -> 94 | 115 | yes |
| Bygdøy | classic | 120 -> 120 | 0.47 -> 0.47 (0 %) | 56 -> 56 | 119 | yes |
| Bygdøy | snappy (classic routes) | 120 -> 120 | 0.60 -> 0.60 (0 %) | 72 -> 72 | 120 | (given) |
| Bygdøy | snappy (own routes) | 120 -> 120 | 0.60 -> 0.60 (0 %) | 72 -> 72 | 120 | yes |

### The tries put back, and what moved

Each passed the perfect route's meetings; the sloppy player found what the route did not do.

- **Slottet, the pond's march to column 59** (first try): classic 0.15 -> 0.22 hearts a run (+43 %), hurts 18 -> 26: falls at the
  balloon sellers (columns 95 to 101) 5 -> 9, the hot-dog cart 2 -> 4, the gull after the pond 6 -> 8, the gull at 175 3 -> 4, the
  gull at 217 2 -> 1; snappy +3 %. Only 82 of 120 classic runs were the same run sooner: the march ended a tile from where the route
  steps off, so a run standing at the banner's front stepped off while it still marched, and went on as another run. Ended at 58, 118
  are the same run.
- **Stortinget, stands cut 50 steps at both platforms, the local quick from platform 1, the express at 4.5 and the local at 2.6 in the
  cavern** (first try): snappy on its own routes 0.43 -> 0.51 (+20 %), hurts 51 -> 61 (the scooter 12 -> 18, the umbrella 1 -> 3,
  the rat on platform 1 4 -> 5, a fall 0 -> 1); classic +3 %, clears 90 -> 85.
- **Stortinget, no stands cut, the rest as before** (second try): classic clears 90 -> 96 (+6, past 5), hearts +3 %; hurts: the third
  rail 14 -> 18, the rat on platform 3 4 -> 7, the track rat on platform 2 5 -> 3, the scooter 20 -> 18, a fall 0 -> 1, the rat on
  platform 1 8 -> 9; snappy on its own routes 113 -> 116, +1 %. Only 2 of 120 classic runs were the same run: a sloppy run that lands
  on the local leaving platform 1 (stomping the rat there) was carried off at 6 px a step, and the express's jump at 4.5 is another
  jump. Quick only inside the tunnel, with the express as it was: within the bound on every body (above; `work/lv-c3.txt`), kept.

## Measures on the final code

On `a4dcd2f` (the code final), by `bin/measures101.sh` (04:25 to 06:35, `work/measures.log`); the suite and the three links again on
`28268b1` by the lead.

- **tsc:** 0 lines in every app and package; the root 144 lines, as origin/main's (144).
- **The first script:** 58,493 bytes gzipped (`index-DIQP4d7x.js`), bound 58,500; origin/main 58,449.
- **Run files:** 39 of 51 the same; the 12 that differ are Stortinget, Ekeberg, Slottet and Bygdøy on the three sets (`work/runfiles.txt`),
  every route clearing. The sloppy player's tables are above.
- **The maze:** its runs the same but for the line naming the output file; the ghosts' md5 the same (`work/maze-runs.diff`).
- **The viking suite:** on `a4dcd2f` 984 pass, 4 fail, with and without `REACH=classic` (317.5 s; origin/main 985 pass, 0 fail, 320.4 s
  the same hour). The four were the tests' moments (Departures); on `28268b1` 988 pass, 0 fail, 328.9 s (+8.5 s against origin/main,
  bound 15); `REACH=classic` 988 pass, 0 fail (338.1 s). The classic body's proofs 32 pass, 0 fail.
- **Packages:** pixelkit 226 (and with `REACH=classic`), maze 269, landing 18, qr 23: all pass.
- **The front page:** 28 of 28 byte-identical. **hear.ts --check:** exit 0, nothing at -1 dBFS or over.
- **Links:** 227 of 230 on `a4dcd2f` (2030 s); the three that failed moved (Departures) and 3 of 3 on `28268b1` (`links-fix/`).
- **Order 51's walk:** 308 of 380 byte-identical; the 72 that differ are the four levels only (Bygdøy 22, Ekeberg 20, Slottet 16,
  Stortinget 14, day and own sky alike), each a moment of the walk where the carriers and the things after the rides stand elsewhere
  (`work/walk-final.txt`).
- **Frame time:** 19 heavy places, iPhone upright and on its side, twice each: mean 36.88 ms before, 37.15 after (+0.7 %), median
  difference +0.20 ms; the ten heaviest 49.49 to 49.89 (+0.8 %); the same rectangles, colours and copies at 18 of 19 (`work/perf-sum.txt`).

## Pictures

`~/.cache/claude-scratch-larshansen/o101/shots/`: `before-iphone/`, `after-iphone/` (named by place and step) and their sides
(`*-iphone-side/`), 76 in all. Each ride's start, middle and end, and the first thing after it, on origin/main and the branch.

Looked at by the lead (sheets of the upright pairs): after each ride the scene is the same on both, the thing he meets in the same
place against him: Stortinget's bicycle on platform 2, Ekeberg's squirrel and its cone past the top, Slottet's gull after the pond and
the hot-dog cart after the dig, Bygdøy's gull over the ferry and the yard. During the rides the moments differ, as they should
(the wasps under the trestle, the trains in the tunnel). At Bygdøy's quay the place's name is still up when the ferry comes: he is there
sooner.

The first five to look at: `after-iphone/stortinget-tunnel-middle-1634.png`, `ekeberg-trestle-middle-415.png`,
`slottet-pond-middle-663.png`, `bygdoy-quay-ferry-in-222.png`, and `ekeberg-after-trestle-squirrel-1417.png` beside its before.

## For Lars

The "Shorter rides (101)" section in `docs/games/handbook/for-lars.md` (Stortinget at x=1360, Ekeberg x=240, Slottet x=700 and
x=1600, Bygdøy x=160). Only a person can say:
- Does each ride now feel short, and still like its place? Is the local through Stortinget's tunnel at 6 px a step too fast to feel
  like a train?
- Is anything after a ride now met at a worse moment than before (the gull over Slottet's dig is a compromise between the bodies)?

## Undo

- Stortinget: revert `933a5ec`. Slottet: revert `6aba1e5`. Bygdøy: revert `544bd0a`. Ekeberg: revert `9a10adb`.
- The kit's per-leg speeds for a path carrier: revert `c06e028` (after the levels that use it).
- The phase itself: `eba0a45` and `4fd86fb` change nothing while every phase is 0; revert them last.
- The four tests read with the phases (`aeb886a`): revert with the level they follow (Stortinget's quiet hold, Slottet's russ, Ekeberg's
  gust and flyers); the census's own clock is right either way.

## Departures

- **The first script:** `eba0a45` alone built one byte over the bound (58,501); `4fd86fb` writes the phase smaller.
- **Stortinget is the tunnel only:** the express coming (5.3 s), riding it (3.5 s) and platform 2's stand (3.2 s) are as on main; two
  fuller tries moved the difficulty past the bound (above) and were put back. The tunnel is 5.4 s, not 3.
- **Bygdøy's boat** (5.8 s, the shield up as each sling lets go) is not cut; the quay is.
- **Slottet's school banner coming** (3.7 s) and **Ekeberg's first gust** (4.2 s) are beats left as they were.
- **The gull over Slottet's dig** is given 129, between the two bodies' exact phases (139 and 119): met 3.5 and 4 px off.
- **A sloppy run that rides a local it was not waiting for** still goes on as another run (Stortinget).
- **Four tests read with the phases (lead, `aeb886a`):** the suite had run only on the proof (every phase 0). With the levels' phases
  it failed four, each a test's moment and not the game: the census drew Ekeberg's wasp and crow at clock steps their phase moved
  onto one frame twice (it now draws a look on its own clock, without the phase); Ekeberg's first gust is warning at step 0, so the
  tell test waits for its warning's first step; Stortinget's quiet count (order 66) finds the tunnel, 97 to 108, quiet, because the
  locals cross it at 6 px a step and are not there at the count's few moments: held at 12 (was 8), passed in 80 steps on the local;
  Slottet's russ no longer fill more than 8 pixels of any view of the warning walk, so their name is taken out, as that test asks.
- **Three links moved (lead):** order 101's Ekeberg and Bygdøy links stood him by an enemy that knocked him off (x=200 by the magpie,
  to 244; x=100 by the pigeon, to 56; a heart each), and order 40's gust link (x=992) now stands him in the first gust as it blows,
  which is warning from step 0 in its phase: 227 of 230 came up as named. Now x=240 (by the tram's street stop), x=160 (between the
  pigeon and the ferry) and x=896 (just before the gust, facing it); each stood 720 steps without moving or a heart lost.
- **The perfect route's meetings are not proof enough:** the sloppy player found what they missed (in `lessons.md`).
- **Process:** the builder ran the proof chain and a sloppy run at once (two heavy jobs), and was stopped near 350,000 tokens before
  the measures chain started; the lead committed Stortinget, the docs and the tools, and ran the measures.

## Branch

`phase` from origin/main d77724f: `e5bda44` (the order), `eba0a45` and `4fd86fb` (the phase), `c06e028` (the kit's per-leg speeds),
`9a10adb` (Ekeberg), `544bd0a` (Bygdøy), `6aba1e5` (Slottet), `933a5ec` (Stortinget, the lead), `a4dcd2f` (the docs and tools, the
lead), `aeb886a` (four tests read with the phases, the lead), `28268b1` (three links, a lesson, the lead), and this file's last
commit. Nothing of the builder's or the lead's is still running.
