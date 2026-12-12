# Order 81, before: how deep the picture was after order 80

Measured on the branch's start (origin/main 6526791 with the order, e3d5faf), 12 December 2026, before any change: the built page
(`bun run build`, its `dist` kept beside the work) served on port 5184 and shot in headless Firefox, stepped by hand. Nobody has seen
the game on a phone for this: the Pi cannot render WebGL, and this game is canvas 2D, so the pictures are the real page.

## How each thing was counted

- **Scroll speeds.** The distinct speeds, as a share of the camera's, that things on the screen move across at while he runs: the depth
  canvases a level draws on (0.12, 0.2, 0.4 and the street's 1, `main.ts` line 87), the speeds its far art adds inside a canvas
  (`spedX` in `alive/depth.ts`: a piece at its own speed; a receding plane of water or snow, `plane()` and the fjord's, counted as one
  though its rows go at a range), and order 23's things in front (1.75, `alive/fore.ts`). The sky's own drift and anything moving on
  its own clock (gulls, boats, flags) are not counted. Under reduced motion every layer goes at 1.
- **Foreground pieces.** `FORE` in `alive/fore.ts`, by level.
- **Empty upright sky.** In the pictures at 390 x 844 (a pixel ratio of 1, the page's bar included), the share of the view under the bar
  that is rows of nothing but sky above the skyline: a row is empty when 97 % of its pixels lie within 10 of its median colour on every
  channel (a cloud, a star, a gull or the level's name in it make it not empty); the skyline is the first row from which ten rows
  running have 60 % of their pixels off their median. Mean of the level's three places, with the least and the most
  (`skyshare.py` in the scratch folder; it is a measure of emptiness, not of beauty: a night sky full of stars reads as full).
- **Frame cost.** `?debug&perf` (50 frames drawn by hand, the draws counted: `fillRect`, `drawImage`, and the time, which on the Pi's
  headless Firefox is noisy and only good for "about"), at 85 places a size: each level's start and middle and the three heaviest of
  order 69's walk, `&feel=classic`. The heaviest place by rectangles is the one given; the order's rule (at most 10 % more after) is
  held against these.

## By level

Speeds: what moves at each, then the count.

| Level | Speeds before | Count | In front (order 23) | Empty upright sky | Heaviest, 390 x 844 (rects / images / ms) | Heaviest, 844 x 390 |
|---|---|---|---|---|---|---|
| Langkaia | 0.12, 0.2, fjord plane, 0.4, 1, 1.75 | 6 | 1: a mast | 50 % (30 to 70) | 7,788 / 594 / 43 (heavy, x 15) | 7,987 / 255 / 24 (x 10) |
| Akershus | 0.12, 0.2, fjord plane, 0.4, 1, 1.75 | 6 | 1: a post | 22 % (14 to 31) | 4,680 / 709 / 29 (x 34) | 4,584 / 737 / 17 (x 24) |
| Rådhuset | 0.12, 0.2, fjord plane, 0.4, 1, 1.75 | 6 | 1: a post | 31 % (0 to 51) | 2,785 / 755 / 29 (x 56) | 2,838 / 225 / 12 (x 31) |
| Slottet | 0.12, 0.16, 0.2, 0.3, 0.4, 1, 1.75 | 7 | 3: a post, two trunks | 32 % (23 to 39) | 4,717 / 840 / 36 (x 70) | 4,826 / 481 / 24 (x 47) |
| Holmenkollen | 0.12, 0.2, snow plane, 0.4, 1, 1.75 | 6 | 2: trunks | 29 % (10 to 54) | 6,413 / 659 / 42 (x 88) | 6,501 / 296 / 25 (x 59) |
| Akerselva | 0.12, 0.16, 0.2, 0.4, 1, 1.75 | 6 | 1: a trunk | 36 % (31 to 39) | 6,587 / 388 / 36 (x 108) | 6,697 / 131 / 25 (x 71) |
| Nordmarka | 0.12, 0.16, 0.2, 0.3, 0.4, 1, 1.75 | 7 | 3: trunks | 11 % (0 to 33) | 6,359 / 643 / 78 (x 131) | 4,256 / 374 / 58 (x 81) |
| Stortinget | 0.12, 0.2, 0.3, 0.4, 1 | 5 | none | 9 % (0 to 15) | 3,231 / 1,157 / 29 (x 148) | 2,939 / 143 / 13 (x 99) |
| Ekeberg | 0.12, 0.2, 0.3, 0.4, 1, 1.75 | 6 | 2: trunks | 22 % (0 to 39) | 6,425 / 577 / 46 (x 163) | 6,718 / 320 / 29 (x 108) |
| Gamle Oslo (`nabolaget`) | 0.12, 0.16, 0.2, 0.3, 0.4, 1 | 6 | none | 35 % (31 to 42) | 9,612 / 576 / 52 (x 184) | 9,708 / 219 / 30 (middle, x 123) |
| Bygdøy | 0.12, 0.2, fjord plane, 0.4, 1 | 5 | none | 26 % (13 to 33) | 4,111 / 622 / 31 (x 198) | 4,178 / 274 / 18 (x 134) |
| Vigelandsparken | 0.12, 0.15, 0.2, 0.3, 0.4, 1 | 6 | none | 31 % (26 to 35) | 5,272 / 438 / 34 (x 221) | 5,358 / 177 / 22 (x 148) |
| Korketrekkeren | 0.12, 0.2, water plane, 0.4, 1 | 5 | none | 22 % (2 to 36) | 2,899 / 279 / 33 (x 246) | 2,993 / 280 / 18 (x 165) |
| Østensjøvannet | 0.12, 0.2, lake plane, 0.4, 1, 1.75 | 6 | 1: reeds | 39 % (32 to 45) | 9,233 / 493 / 54 (x 270) | 9,367 / 194 / 39 (x 180) |
| Bjørvika | 0.12, 0.2, fjord plane, 0.4, 1 | 5 | none | 36 % (33 to 42) | 8,247 / 711 / 43 (x 277) | 8,183 / 425 / 26 (x 185) |
| Gamlebyen | 0.12, 0.2, 1 | 3 | none | 65 % (45 to 85) | 5,580 / 148 / 41 (x 319) | 5,328 / 144 / 24 (x 214) |
| The encore | 0.12, 0.2, 0.4, 1 | 4 | none | 34 % (25 to 41) | 2,081 / 159 / 26 (x 326) | 2,176 / 115 / 12 (x 221) |

So: four levels under five speeds (Gamlebyen has no near layer at all: three), no level at six counting a band, because there was
none; fifteen pieces in front in nine levels, none in seven (Stortinget, Gamle Oslo, Bygdøy, Vigelandsparken, Korketrekkeren,
Bjørvika, Gamlebyen) nor in the encore. Nothing in any level moves vertically at a speed of its own: every far layer is drawn in the
world and goes up and down with the ground, except where a level lifts it by hand as the view climbs (`climbed()` in
`render/backdrop.ts`: Akershus, Rådhuset, Slottet, Vigelandsparken) and, upright, the far view's fixed lift round him (order 45).

## The upright sky

Upright, the view under the bar is two to three times as tall as the far view is drawn for (`FAR_VIEW_H` 220), so the sky over the far
layers is the tallest thing on the screen: at 390 x 844 between a fifth and two thirds of the view is rows of nothing but the sky's
gradient (most levels about a third; Gamlebyen's night 65 %, with 85 % at its last fight; Langkaia's winter night half). What is in it:
order 45's and 58's sky life (`alive/upright.ts`: streaks, far clouds, a near cumulus, stars at night, birds in some levels), a few
clouds high up and nothing between them and the skyline. The far view sits in a thin band near the middle of the screen, the street
under it, and under the street the ground's fill to the pad.

## Pictures

Under `~/.cache/claude-scratch-larshansen/o81/shots/before/`: `plain/` (`bun tools/shots.ts`'s way, a pixel ratio of 1, no pad) and
`phone/` (`tools/glance/hand.ts`, a pixel ratio of 3, touch, the pad up), each at 390 x 844 and 844 x 390, for each level its start, its
middle and its heaviest place (order 69's walk), with `&feel=classic&sky=` its own sky: 51 places a size, 203 pictures. One is
missing: Gamle Oslo's heaviest at 844 x 390 (the same file name as its middle; the middle is the heaviest there). The plain pictures
of both sizes share one folder and are told apart by their size; Langkaia's start is there at one size only (the two had one name).
The words in the pictures are English (the headless browser's language); Norwegian is taken after, where words show.
