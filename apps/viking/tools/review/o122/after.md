# Order 122: after (lighter frames)

Built 23 December 2026 on branch `light` from origin/main `4734511`. Before: `before.md` (item 0). Scratch:
`~/.cache/claude-scratch-larshansen/o122/` (`bin/measures122.sh`, its log `work/measures.log`).

## 1. Each item

| Item | State | In short |
|---|---|---|
| 0 Where the time goes | done | `before.md`: the 85 places twice upright and on its side (the noise), each drawer timed at the ten heaviest upright and five on its side by a scratch lap patch, the ideas of #248 and #314.4 checked in the code, the cuts planned |
| 1 Nordmarka | done | its night cuts only the lights on the screen, its dawn ridges in fewer fills: its middle 77.0 to 43.7 ms upright (the aim: under 50), its four heaviest 51 to 77 ms to 33 to 44 (one pass each, the lap build; the chain's two passes in §4) |
| 2 The far layers and the depth canvases | done in part | a clear canvas drawn straight onto (six passes of eight, at every place), Østensjøvannet's sun in fewer lights; #248's other ideas measured and left (`before.md`); the ten heaviest under 40 ms (§4) |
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
| 1 Nordmarka's night, the lights on the screen (`render/night.ts` `onScreen`, `culled`) | `drawNight` leaves out every light wholly off the screen (two pixels to spare) before `drawDark` and the lamp's pass ask each of them in every row | the night 51.8 to 20.3 ms at the middle upright, 26 to 11 at its heavy places, 41 to 18 on its side | `render/night.test.ts` (new): every pixel's fills compared, all lights against the lights on the screen, 3 screens, along the whole trail, three heights, both ways: 0 differ; the pictures (§4) |
| 2 A clear canvas drawn straight onto (`pass` in `render/light.ts`; `clean` in `main.ts`) | the far layers, the mid-ground and the street's backdrop drawn, hazed, tinted and lit on their own canvas, not on the kit's scratch and copied | the copy 1.2 to 1.6 ms a frame to 0.2 to 0.4, and a clear of the view a pass | source-over onto a clear canvas is the source; the pictures (§4) |
| 3 Nordmarka's ridges in fewer fills (`farRidges`) | the dawn's five bands one rectangle each (a column each before); the ridge's columns, then the spruce tops, a colour set once each; `mix` once | far 0.12 at its dawn 6.1 to 0.8 ms upright, 10.7 to 1.5 on its side | the same rectangles (a band's columns side by side; each column's two fills in the same order, no column touching another); the pictures |
| 4 Østensjøvannet's sun in fewer lights (`farShore`) | a band's columns of one colour and height as one light, the disc's pieces of one colour as one | about 2 ms at its three heavy places | the bands never meet, nor a band's columns; each pixel gets the same one fill; the pictures |

**Tried and dropped**: none built and dropped. Not tried, and why, in `before.md` (#248's far canvases kept at the top rung, the skirt
once, the bank once, the smoke as one piece) and §8.

## 4. The measures

Pending: the chain (`bin/measures122.sh`) started at 02:55 on the final code (`572b69f`); each measure is written here as it finishes.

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
- **The contact sheet** of the ten heaviest places upright, after: `~/.cache/claude-scratch-larshansen/o122/shots-heaviest-upright.png`
  (looked at: each place as before, Nordmarka's dark, its dawn, Østensjøvannet's sun).
