# Order 122: after (lighter frames)

Built 23 December 2026 on branch `light` from origin/main `4734511`. Before: `before.md` (item 0). Scratch:
`~/.cache/claude-scratch-larshansen/o122/` (`bin/measures122.sh`, its log `work/measures.log`).

## 1. Each item

| Item | State | In short |
|---|---|---|
| 0 Where the time goes | done | `before.md`: the 85 places twice upright and on its side (the noise), each drawer timed at the ten heaviest upright and five on its side by a scratch lap patch, the ideas of #248 and #314.4 checked in the code, the cuts planned |
| 1 Nordmarka | done | its night cuts only the lights on the screen, its dawn ridges in fewer fills: its middle 72.1 to 39.7 ms upright (the aim: under 50), its four heaviest 51.5 to 72.1 ms to 34.8 to 40.2 (§4) |
| 2 The far layers and the depth canvases | done in part | a clear canvas drawn straight onto (six passes of eight, at every place), Østensjøvannet's sun in fewer lights; #248's other ideas measured and left (`before.md`); the ten heaviest upright 48.6 to 35.8 ms, none heavier beyond the noise (§4) |
| 3 The heaviest at rest | checked, nothing changed | §2 below |
| 4 Rung 1 keeps the key light | done | `KEY` lights (`alive/props.ts`): Gamlebyen's moon, sky glow and reflection, Østensjøvannet's sun, the encore's beams; ADR 0072 amended; pictures in §4 |
| 5 Small | not done | the banner and the readout under `?debug&steps&perf` (#314.3) not looked at; the per-drawer timing kept as a scratch patch, not in the page (§8) |

## 2. Item 0's table, before and after


**Upright**, the mean of origin/main's 10 heaviest (ms a frame, before / after; one pass each, the readable build with laps):

| drawer | before | after |
|---|---|---|
| the night | 17.6 | 6.5 |
| far layers (3) | 3.7 | 2.8 |
| mid-ground, band, skirt | 1.7 | 1.5 |
| street backdrop | 4.4 | 4.4 |
| lane | 2.5 | 2.5 |
| things | 2.4 | 2.3 |
| sky, clears, tall sky | 3.1 | 3.1 |
| after dusk | 0.8 | 0.8 |
| words, overlay, him, fore, bar | 2.8 | 2.8 |
| the passes (haze, tint, lights, copy) | 9.6 | 8.1 |
| **whole frame** | 48.5 | 34.9 |

By place: nordmarka-middle 77.0 to 43.7, nordmarka-heavy3 72.5 to 38.4, nordmarka-heavy1 55.6 to 35.1, nordmarka-heavy2 51.1 to 33.5, nordmarka-start 44.1 to 23.9, ostensjovannet-heavy3 41.7 to 34.9, nabolaget-middle 36.9 to 36.6, ostensjovannet-heavy1 36.9 to 34.8, ostensjovannet-heavy2 36.9 to 35.3, langkaia-start 31.8 to 32.8.

**On its side**, the mean of origin/main's 5 heaviest (ms a frame, before / after; one pass each, the readable build with laps):

| drawer | before | after |
|---|---|---|
| the night | 32.8 | 12.8 |
| far layers (3) | 6.6 | 3.4 |
| mid-ground, band, skirt | 1.6 | 1.6 |
| street backdrop | 2.3 | 2.6 |
| lane | 2.4 | 2.3 |
| things | 1.8 | 1.9 |
| sky, clears, tall sky | 1.3 | 1.4 |
| after dusk | 0.8 | 1.0 |
| words, overlay, him, fore, bar | 2.8 | 3.1 |
| the passes (haze, tint, lights, copy) | 4.4 | 3.8 |
| **whole frame** | 56.8 | 33.7 |

By place: nordmarka-start 65.9 to 32.4, nordmarka-heavy3 60.2 to 36.4, nordmarka-middle 60.0 to 36.3, nordmarka-heavy1 53.1 to 31.7, nordmarka-heavy2 45.0 to 31.8.

The night is still Nordmarka's largest part (20 ms at its middle upright): every row of the dark is still worked out and joined, though
away from the lights each row is the night's alone (§8, the next cut). Østensjøvannet's sun is still about 10 ms of lights: a band's
columns differ in their alpha from one column to the next nearer the sun, so few merge. Gamle Oslo's street backdrop (`brick`,
`archWindow`, 11.5 ms) was not touched.

**Item 3, the heaviest at rest** (read in the code, `game/rest.ts` and `screen` in `main.ts`; a headless Firefox here fires no animation
frames, so no screen's rate could be counted live): the station card and the line's ending card are cards (`state.card`), drawn at 15
a second once they have stood 30 frames, the world stepping behind them as order 90 chose; the pause rests to the minute (order 119);
the listening page (`?listen`) is a list over the map, which rests at 15 a second when nothing on it moves. The maze's own screens (its
cards in the mound) are drawn every frame (`screen` is `"maze"`, never rested): the viking page cannot tell when the maze's picture
stands still without asking `packages/maze`, which is hands off for this order. Not fixed; named in §8.

## 3. Each cut

No canvas is added by any cut (0 megapixels upright and on its side); nothing is kept from one frame to the next, so nothing has to be
made again.

| Cut | What it does | Saved (the lap build, one pass) | Proof it is the same |
|---|---|---|---|
| 1 Nordmarka's night, the lights on the screen (`render/night.ts` `onScreen`, `culled`) | `drawNight` leaves out every light wholly off the screen (two pixels to spare) before `drawDark` and the lamp's pass ask each of them in every row | the night 51.8 to 20.3 ms at the middle upright, 26 to 11 at its heavy places, 41 to 18 on its side | `render/night.test.ts` (new): every pixel's fills compared, all lights against the lights on the screen, 2 screens (upright and on its side), every 211 px along the whole trail, two heights, both ways: 144 places, 0 differ (the chain ran it at 3 screens, three heights and every 173 px: 396, 0 differ; trimmed after, 19.4 to 10.1 s for its file); the pictures (§4) |
| 2 A clear canvas drawn straight onto (`pass` in `render/light.ts`; `clean` in `main.ts`) | the far layers, the mid-ground and the street's backdrop drawn, hazed, tinted and lit on their own canvas, not on the kit's scratch and copied | the copy 1.2 to 1.6 ms a frame to 0.2 to 0.4, and a clear of the view a pass | source-over onto a clear canvas is the source; the pictures (§4) |
| 3 Nordmarka's ridges in fewer fills (`farRidges`) | the dawn's five bands one rectangle each (a column each before); the ridge's columns, then the spruce tops, a colour set once each; `mix` once | far 0.12 at its dawn 6.1 to 0.8 ms upright, 10.7 to 1.5 on its side | the same rectangles (a band's columns side by side; each column's two fills in the same order, no column touching another); the pictures |
| 4 Østensjøvannet's sun in fewer lights (`farShore`) | a band's columns of one colour and height as one light, the disc's pieces of one colour as one | about 2 ms at its three heavy places | the bands never meet, nor a band's columns; each pixel gets the same one fill; the pictures |

**Tried and dropped**: none built and dropped. Not tried, and why, in `before.md` (#248's far canvases kept at the top rung, the skirt
once, the bank once, the smoke as one piece) and §8.

## 4. The measures

The chain (`bin/measures122.sh`) ran from 02:55 to 06:41 on the final code (`572b69f`; what came after it is the docs and the new test trimmed, `6d192bc`). Every measure finished.

- **tsc**: clean inside each app and package, `-p tools` in `apps/viking`, and review.sh's root check (`tsc --noEmit -p <each>` from
  the root: exit 0, five of five). (The chain's bare `tsc` at the root prints its help, 141 lines, as at order 121: there is no root
  tsconfig.)
- **Sizes** (`work/build-root.log`, `work/chunks.txt`): the root build clean; the first script 53,212 to 53,171 bytes gzipped (41 fewer);
  no chunk grew by 1 kB (the light file +145 bytes, the night's file +125, Østensjøvannet's +104).
- **The 85 places' pictures** (`work/pics-m85-f85.txt`): upright as an iPhone takes them and on its side, origin/main's build against the
  final one, at the quality the page picks by itself and with the page's motion on: **170 of 170 byte-identical**, none missing.
- **Frame time and draws** (`work/perf-summary.txt`, `work/perf-max.txt`; `?debug&perf`, origin/main's build and the final one
  alternated, before, after, before, after, two passes each, nothing else running; the mean of the two passes):

  | | origin/main | after | the noise (the same build twice: median, 95th, most) |
  |---|---|---|---|
  | Upright, the 85, mean | 27.05 ms | 25.08 ms | 2.1 %, 5.0 %, 13.6 % |
  | Upright, the ten heaviest (origin/main's) | 48.6 ms | 35.8 ms | |
  | Upright, the ten heaviest after (its own) | | 36.7 ms | |
  | Nordmarka's middle upright | 72.1 ms | 39.7 ms | |
  | On its side, the 85, mean | 25.48 ms | 24.12 ms | 3.9 %, 10.5 %, 15.3 % |
  | On its side, the ten heaviest of the 85 | 47.1 ms | 34.6 ms | |
  | On its side, order 121's ten (the plough, the heads) | 18.4 ms | 17.9 ms | 1.3 %, 4.9 %, 5.8 % |

  The heaviest before, upright: Nordmarka's middle 72.1 to 39.7, its third heavy place 72.1 to 40.2, its first 57.5 to 35.1, its second
  51.5 to 34.8, its start 42.9 to 25.2, Langkaia's start 41.3 to 40.1 (first in the list: a cold browser, `before.md`), Gamle Oslo's
  middle 37.8 to 37.4, Østensjøvannet's three 37.5, 37.2 and 36.7 to 35.3, 35.5 and 34.2. On its side Nordmarka's five 62.0, 61.7, 61.1,
  53.6 and 45.7 to 25.4, 36.3, 36.7, 31.9 and 31.6. **Heavier beyond the noise** (both after passes over both before passes, by more
  than the noise's 95th percentile): none, upright or on its side. **Draws**: rectangles and copies over the 85 upright 346,034 to
  342,609 (-1.0 %), on its side -1.3 %; no level's heaviest frame grew (most growth +0.0 %).
- **Order 78's day walk** (`work/walk-final.txt`): 380 of 380 frames byte-identical, none named.
- **Item 4, every level by night at rung 1** (`work/rungs.tsv`: each level's middle by night, with Gamlebyen's serpent's end at step
  5778 and Østensjøvannet's sun; at rungs 1 and 2; origin/main's build and the final one, upright and on its side;
  `work/pics-r-main-r-final.txt`): rung 2 byte-identical everywhere (19 of 19, both ways). **Rung 1 changed in three frames, each way
  up**: `gamlebyen5778-night-q1` (the dawn sky's glow, the low moon or sun and its halo, the hills' shade and rim, the reflection and
  the warm wash back: before, rung 1 differed from rung 2 in 51.5 % of the picture, after in 0.0 %), `gamlebyen-night-q1` (the moon's
  reflection column on the water and its glow), `ostensjovannet270-night-q1` (the sun gold with its eight bands of glow, where rung 1
  left a grey disc: 9.6 % to 0.0 %). Every other level by night at rung 1 is byte-identical to before (the encore's beams are not in
  its middle's view). What rung 1 still drops: Gamle Oslo's soft panes and glows (2.5 % of its picture), the lamps' pools. Side by side:
  `shots-rungs-iphone.png`, `shots-rungs-iphone-side.png`; after, rung 2 beside rung 1: `shots-rungs-q2-*.png` (looked at).
- **Rung 1 still saves time** against the top rung at the five heaviest places by night (the final build, two passes each, iPhone
  upright; `work/perf-rung*-iphone.tsv`): Nordmarka 38.9 to 34.3 ms, Gamle Oslo 36.1 to 27.5, Østensjøvannet's sun 36.1 to 22.1, Langkaia
  34.5 to 26.2, Slottet 31.7 to 23.4. Against rung 2, rung 1 now saves little (Gamle Oslo 30.1 to 27.5; elsewhere within 0.5 ms either
  way): what it drops is small, by design; the steps down that save are 3 (the air) and 2 (the far layers kept).
- **The suites** (`timing/times.txt`, one after the other, nothing else running): origin/main 1,170 pass, 0 fail, 350.5 s; the branch
  1,171 pass, 0 fail, 375.1 s; the branch with the classic body (`REACH=classic`) 1,171 pass, 0 fail, 372.9 s. The classic proofs 32
  pass, 0 fail. The packages: pixelkit 233 pass (and 233 with the classic body), the maze 269, the front page 18, the QR app 23, none
  failing. The frame walk with the system font (`TYPE=system`) 55 pass, 0 fail. The mirrored walk (`MIRROR=1`) 33 pass, 1 fail: the
  pad over Korketrekkeren, the same one failure as at order 121 (`work/mirror-final.log`), not this order's.
- **The front page** (`work/front.txt`): 28 of 28 pictures byte-identical to origin/main's.
- **The run files and the maze** (`work/runfiles.txt`, `work/maze-runs.diff`): the 51 run files (the classic body, the snappy body on
  the classic routes and on its own) byte-identical to order 120's references; the maze's runs the same but for the line naming where
  the ghosts were written; the ghosts byte-identical (`07b7a1800948` both).
- **The links** (`work/links.log`): 325 of 325 addresses came up as named, 2,727 s. No binary file in the change.
- **Suite time**: the branch's suite was 24.6 s slower than origin/main's in the chain (375.1 against 350.5 s), most of it the new
  night test (its file 19.4 s alone, then); trimmed after the chain to 10.1 s for its file (origin/main's 2.8 s): the suite about 7 s longer than origin/main's, by that file.
- **The contact sheet** of the ten heaviest places upright, after: `~/.cache/claude-scratch-larshansen/o122/shots-heaviest-upright.png`
  (looked at: each place as before, Nordmarka's dark, its dawn, Østensjøvannet's sun).

## 5. Files

Under `~/.cache/claude-scratch-larshansen/o122/`: look first at `shots-heaviest-upright.png` (the ten heaviest places upright, after),
then `shots-rungs-iphone.png` and `shots-rungs-iphone-side.png` (every level by night at rung 1, origin/main's and after, side by side)
and `shots-rungs-q2-*.png` (after, rung 2 beside rung 1: what rung 1 still drops). The pictures: `pics/m85`, `pics/f85` (the 85 places,
upright and on its side), `pics/r-main`, `pics/r-final` (the rungs). The tables: `work/perf-summary.txt`, `work/perf-max.txt`,
`work/perf-*.tsv` (each pass), `work/perf-lap*-*.tsv` (by drawer), `work/pics-*.txt`, `work/walk-final.txt`, `work/runfiles.txt`,
`work/front.txt`, `work/links.log`, `work/measures.log`. The tools: `bin/measures122.sh` and what it calls; `bin/lapon.py`,
`bin/lapoff.py`, `bin/kitlap.patch`, `bin/build.sh <tag> lap`, `bin/lapdev.sh`, `bin/laps.py` (the per-drawer timing).

## 6. For Lars

- A phone at Nordmarka with the numbers in the corner, then "How it ran" (for-lars, "Lighter frames (122)", 1): the Pi says a third
  lighter; only a phone can say whether the forest still stutters.
- Gamlebyen by night held at rung 1 (for-lars 2): the moon, its glow and its reflection should be there; whether what rung 1 still
  drops is missed at all.

## 7. Undo

- Cut 1: `culled.on = false` in `render/night.ts` (or the `splice` line in `drawNight`).
- Cut 2: `clean` always false in `main.ts`'s `pass` (or `pass` taken out of the light file's object).
- Cut 3: `farRidges` in `levels/nordmarka.ts` as it was (`git show 4734511:apps/viking/src/levels/nordmarka.ts`).
- Cut 4: the sun's bands and disc in `levels/ostensjovannet.ts` as they were (the same).
- Item 4: `KEY` in `alive/props.ts` set to `"soft"`.
- The new test: the last `describe` in `render/night.test.ts`.

## 8. Departures, doubts, and found and not fixed

- The order's "rung 0" read as the page's own quality: in the code the page picks rung 4 by itself (everything), and rung 0 is the
  lowest (`render/light.ts`); "rung 0 stays byte-identical" is held as rungs 4, 3 and 2 byte-identical, and item 4 changes rungs 1 and 0.
- Item 5's per-drawer timing is not in `?debug&perf`: it adds a call at each drawer of `render` (the first script), so it stays a scratch
  patch with a how-to (HANDOVER, order 122); `bin/lapon.py` puts it in and `lapoff.py` takes it out.
- #314 item 3 (the banner and the readout under `?debug&steps&perf`, `debug.ts`) not looked at.
- The maze's own screens draw every frame (`screen` in `main.ts` is `"maze"`, never rested): the viking page cannot tell when the maze's
  picture stands still without `packages/maze`, hands off here.
- Nordmarka's night is still 20 ms at its middle upright (`render/night.ts`, the kit's `drawDark`): every row of the dark is worked
  out and joined though the rows away from every light are the night's alone. A copy of `drawDark` in the app that works that row out
  once a frame and reuses it (the same runs, so the same rectangles) is the next cut; not started (the order's half of the context).
- Gamle Oslo's street backdrop is 11.5 ms (`levels/nabolaget.ts` `brick`, `archWindow`, 2,600 rectangles a frame), Langkaia's opera is
  drawn whole each frame, off the screen too (`levels/langkaia.ts:226`, the first script's level): not touched.
- Østensjøvannet's sun is still about 10 ms of lights (`levels/ostensjovannet.ts` `farShore`): nearer the sun a band's alpha changes
  every column, so few columns merge; the kit draws each light with a colour string parsed anew.
- The kit's pass tints and hazes the whole view for every layer (`stage.ts` `pass`, about 5 ms of a night frame); not touched.
- On its side, the first pass after an upright pass measured several of Langkaia's places 7 to 13 % heavier; the second pass did not:
  the side's noise (most 15.3 %).
- Not every test ran after every commit: the viking suite ran once on the first two code commits and item 4 together (1,171 pass, 0
  fail, 369.5 s), and again in the chain.

## 9. Branch and commits

Branch `light` from origin/main `4734511`, not pushed: the order (`5e603f9`), item 0 (`9124f98`), the cuts (`f2dad57`), item 4
(`9d5895b`), ADR 0101 and the docs (`572b69f`, `adc9098`), then `after.md` with each measure, the numbers in the docs from the chain,
the name of Gamlebyen, and the night test trimmed (`6d192bc`). Nothing of this order's is still running.
