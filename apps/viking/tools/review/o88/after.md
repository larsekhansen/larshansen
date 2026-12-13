# Order 88: after

Vikingfjorden on the branch `craft` after order 88 (`docs/games/orders/88-the-craft-of-the-pixels.md`; ADR 0070). Before: `before.md`
(at `96ec02b`'s parent, origin/main 3180b8f with order 87). Pictures and working files: `~/.cache/claude-scratch-larshansen/o88/`.

## 1. The items

- **1. Materials that read (G35): done for stone, earth, foliage, the planks and the crate, the water's top and the day's clouds; partly
  for brick, marble, the props' wood, the sand band, the water's shade and stone's light**, which the roles' colours leave no room to
  turn (they are redrawn or quietened where named, not turned).
  - *The ramps.* Every material's ramp is worked out once from the tones it was given (`toned` in `alive/ground.ts`, with
    `alive/ramp.ts`): from its face each step toward the light turns toward a warm pole (CIELAB hue 80), each step into shade toward a
    cool one (285; a grey toward 200), 16 degrees a step, chroma a little less toward the light and more into the shade. Each tone is
    then blended back toward its given colour (`kept`) until no role's colour is nearer than the order-26 ratchet allows, so a material
    turns as far as it can and no further. Bands over earth (grass, sand) turn 9 a step. Snow, ice, steel and the girder stay as given.
  - *Stone*: blocks lit along their top and left edge, shaded bottom and right, the joint the ramp's coolest, a pit in some blocks,
    fewer specks (`blocks`). The fortress's small stones lit on top only on half of them (its local contrast stays under the figures').
  - *Earth*: strata a pixel up and down, broken, every 9 rows; darker clods the deeper it lies; a stone (4 x 2, lit on its upper left,
    its shadow under it, in the quay's stone) in about one tile in six at one of three heights. The shared earth tile never told its
    painter how deep it lay (every tile was depth 0); now it does (0 to 3), and a stone is part of a piece's key, so a wide wall's
    stones are not in rows.
  - *Foliage*: `crown(w, h, seed)` (`alive/crown.ts`) gives a crown as clumps: a ring of clumps and an inner few, each lit on its upper
    left with a darker core, the whole lit from the upper left, a ragged edge and a few leaves sticking out at the top, shining leaves
    on the lit side. Used by the mid-ground's trees and birches (with snow on the up-facing leaves in winter), the park's limes
    (Vigelandsparken), the banks' alders and birches (Akerselva), Slottet's park and near trees, Østensjøvannet's bank, Bygdøy's woods,
    Ekeberg's park birches; each tree drawn once and copied (`stamp`). Spruce tiers lit on their left half. Five-tone leaf ramps turning 14 a step (`alive/craft.ts`).
  - *Water*: the lane's surface tile is now a piece (`alive/water.ts`): the light's row on top, ripples and flecks in the face, two
    deeper bands below, copied from the ground's sheets as a tile is; the moving glints as before. Without feel's file the plain water
    as before (`LAP.top`).
  - *Clouds*: the kit's day cloud (drawn where a level keeps no hour of its own, by day: Langkaia, the first level, by the clock) is
    drawn as the places' cumulus: lit top, shaded underside, in the day's colours, through an opt-in hook in the kit
    (`CLOUD.draw`, `packages/pixelkit/src/sky.ts`; the front page never sets it). At evening the cumulus's warm underside came 7.5 from
    an enemy's pink, so evening, twilight, night and a level's own hour keep the kit's clouds.
  - *Brick and wood*: the planks' and the crate's shade turned 20 degrees cooler; the props' wood, brick and marble could not turn
    (each turn came within the ratchet of a coin's copper or an enemy's red).
- **2. Quiet behind the play (G36): done.** Measured under each level's own hour (`tools/glance/behind.ts`, changed after `before.md`
  to use the level's hour; the before column below is the same tool on origin/main). Every view that stood within 0.1 of the figures
  is quietened (`quiet`: chroma down a quarter to 0.3, light and hue kept), but one in Gamle Oslo that is the tram he rides. Wide walls'
  repetition: the earth's stones out of rows; walls of stone still four variants a material (see 7).
- **3. One rule for sub-pixel motion (G37): done (written; not a fault, so nothing changed).** `apps/viking/docs/DESIGN.md`, "How things
  move by less than a pixel". One rule: a canvas glides by device pixels, what is on it stands on whole art pixels, him included. What a
  phone shows is written there; only a phone can say whether his rocking within half an art pixel, or a slow cloud's 5-device-pixel
  step, is seen. `GRAIN.md` said he was drawn on the sharp text layer; he is not (corrected).

## 2. Before and after, in numbers

### The materials' ramps

`tools/glance/ramps.ts --md`, as in `before.md` (hue a step from darkest to lightest, "+" where the lighter is the warmer; "grey" where
a tone has too little colour for a hue).

| Family | Material | Before: tones, hue a step, range L* / CIEDE2000 | After: tones, hue a step, range L* / CIEDE2000 |
|---|---|---|---|
| stone | quay granite | #4b4741 #6c665e #7d776e #8c857a; 3, 3, 1; 25 / 23.5 | #424a3f #67685d #7d776e #8c857a; +23, +29, 1; 25 / 24.8 |
| stone | fortress | #5c5750 #6c665e #7d776e #8c857a; 1, 3, 1; 19 / 18.1 | #535a4e #67685d #7d776e #8c857a; +18, +29, 1; 19 / 19.6 |
| stone | marble | unchanged; 0, grey, grey; 15 / 9.8 | unchanged (no room: a turn comes near a role) |
| stone | rock | #3f3b38 #5f5c58 #736e66 #7d776e #918b84; grey, grey, 1, 6; 33 / 29.8 | #363e36 #5a5d57 #736e66 #7d776e #918b82; grey, grey, 1, 0; 33 / 30.6 |
| earth | earth (Langkaia, Akerselva) | #4e3826 #503823 #6b4a2f; +1, -2; L* 26 26 34; 9 / 8.0 | #47271c #52362a #6b4a2f; +4, +15; L* 20 26 34; 15 / 13.0 |
| earth | grass over it (Akerselva) | #3f7d35 #4d8f40 #5aa04a #78b16b; 0, 0, -1; 20 / 18.4 | #477a5b #508d59 #5aa04a #78b16b; +9, +9, -1; 20 / 20.3 |
| earth | sand over it (Langkaia) | unchanged | unchanged (no room) |
| earth | path (Vigelandsparken) | #68625b #706b63 #958e84; 7, 2; 17 / 17.5 | #5f6559 #6b6d62 #958e84; +12, +34; 17 / 18.9 |
| earth | the bed under water | unchanged | unchanged |
| foliage | mid-ground tree | #4a5f48 #5b7354 #71876a; +4, 0; 16 / 15.3 | 5 tones #3a4f46 to #929274; +15, +14, +14, +14; 28 / 29.2 |
| foliage | mid-ground spruce | #33473d #40574b #536a5d; +1, +2; 14 / 12.0 | 5 tones #2b3938 to #687262; +19, +12, +13, +14; 24 / 21.0 |
| foliage | park lime | #46703a #5f8f46 #79a85a; +4, +2; 21 / 20.7 | 5 tones #3a6952 to #aeaa66; +14 each; 28 / 32.4 |
| foliage | bank alder (Akerselva) | two tones, flat discs | 5 tones #2f6350 to #a0a662; +15, +14, +14, +13; 28 / 33.1 |
| foliage | bank birch (Akerselva) | two tones, flat discs | 5 tones #669d7a to #e3d37c; +14 each; 24 / 28.0 |
| brick | brick | unchanged; +2, -2; 14 / 13.1 | unchanged (no room: an enemy's red) |
| brick | mill brick | #70382a #8a3e2c #a14a35 #b06755; 0, 0, -1; 21 / 18.7 | quietened: #683d31 #7f4536 #945241 #a46d5e; -1, 0, 0; 21 / 18.6 |
| wood | jetty planks, deck | #5a3d24 ...; +3, 0, +3; 33 / 31.9 | #5c3b2e #7d5630 #9a6a3a #b38f6b; +20, 0, +3; 34 / 33.0 |
| wood | crate | #3d2612 ...; +2, 0, +2; 31 / 26.4 | #3e251c #6e4824 #7d5530 #9a6a3a; +20, 0, +2; 31 / 28.1 |
| wood | wood (props) | unchanged | unchanged (no room: a coin's copper) |
| water | lane water | #2a6384 #2b6a8e #34759e #3d7fae, foam mixed in; 0, 3, 3, +14, +11; 53 / 43.9 | #2b6a8e #34759e #3d7fae #5c95bd #82b1d0; 3, 3, 5, +5; 28 / 25.7 (its shade cannot turn: his blue) |
| cloud | the kit's day cloud | #ffffff; one tone | #bcc6d1 #c8d1dc #dde6ef #f1f5f9 #ffffff; 3, 5, grey, grey; 21 / 14.2 |

So: stone's shade and joint turn 18 to 29 degrees (its light cannot: an enemy's floor), earth's three tones stand 20, 26 and 34 of L*
apart (they were 26, 26, 34), every crown is five tones turning 14 a step, the planks' and crate's shade 20, and the day's cloud has a
shaded underside. Brick, marble, the props' wood and the water's shade have no room under the order-26 ratchet; the ratchet was not
loosened.

### What stands right behind the lane

`tools/glance/behind.ts --md`: the view every 160 px along each level under its own hour; the street's own backdrop with its haze,
saturation (HSV) at its middle and its loudest tenth (s90), value at its middle. The figures' middle saturation 0.71; loud: s90 0.61 or
more where it covers 10 % of the view or more. Before: the same tool on origin/main (3180b8f).

| Level | Before: s50 / s90, v50; loudest view | Loud views before | After: s50 / s90, v50; loudest view | Loud views after |
|---|---|---|---|---|
| Langkaia | 0.41 / 0.62, 0.70; 0.63 at 160 | 5 (160, 320, 3040, 3200, 3360) | 0.41 / 0.54, 0.63; 0.54 at 3040 | none |
| Akershus | 0.07 / 0.10, 0.36; 0.10 | none | the same | none |
| Rådhuset | 0.21 / 0.43, 0.66; 0.22 | none | the same | none |
| Slottet | 0.20 / 0.38, 0.77; 0.46 | none | the same | none |
| Holmenkollen | 0.10 / 0.33, 0.80; 0.14 | none | the same | none |
| Akerselva | 0.27 / 0.61, 0.65; 0.66 at 3840 | 2 (3680, 3840) | 0.27 / 0.58, 0.61; 0.58 at 0 | none |
| Nordmarka | 0.52 / 0.52, 0.31; 0.63 at 0 | 2 (0, 160) | 0.52 / 0.52, 0.31; 0.60 at 1760 | none |
| Stortinget | 0.08 / 0.21, 0.85; 0.45 | none | the same | none |
| Ekeberg | 0.20 / 0.38, 0.58; 0.70 at 0 | 1 (0) | 0.20 / 0.38, 0.58; 0.58 at 0 | none |
| Gamle Oslo | 0.08 / 0.56, 0.61; 0.79 at 3360 | 9 | 0.08 / 0.54, 0.61; 0.79 at 3360 | 1 (3360: the tram he rides) |
| Bygdøy | 0.08 / 0.39, 0.87; 0.63 at 640 | 2 (640, 800) | 0.08 / 0.39, 0.87; 0.59 at 1920 | none |
| Vigelandsparken | 0.57 / 0.60, 0.61; 0.60 at 320 | none | the same (the farther limes with less in them) | none |
| Korketrekkeren | 0.06 / 0.17, 0.93; 0.40 | none | the same | none |
| Østensjøvannet | 0.28 / 0.39, 0.54; 0.30 | none | the same | none |
| Bjørvika | 0.16 / 0.19, 0.42; 0.19 | none | the same | none |
| Gamlebyen | 0.09 / 0.51, 0.29; 0.51 | none | the same | none |
| The encore | 0.30 / 0.37, 0.19; 0.37 | none | the same | none |

Loud views: 23 before, 1 after (the tram in Gamle Oslo, a thing he rides, drawn in the backdrop's pass). What was quietened, by
`quiet` (the chroma down, the lightness and hue kept): Langkaia's red and ochre sheds (`PAINT.red`, `redLine` by 0.3, `ochre`,
`ochreLine` by 0.25) and the longship's sail stripes (0.3); Akerselva's mills' brick (0.25), its painted red houses (0.3), the infill
and the mills' tiles (0.25); Ekeberg's red houses (0.3) and its tiles (0.25); Gamle Oslo's red and ochre houses and plank walls (0.3,
0.25); Bygdøy's boat (0.3); Nordmarka's lake (0.3, in four tones that turn). The mid-ground was already quiet everywhere.

Nordmarka's s50 and s90 are its own dusk's blue (the lake and the sky's haze over the backdrop); its loudest tenth is 0.60, under the
line. The tool draws Gamle Oslo's backdrop without its night (the page tints it with `render/night.ts`), so the numbers there are
louder than the eye sees.

## 3. Measures

- **Tests**: the viking suite on the branch 862 pass, 0 fail (47 files; three times, and once more after the last code commit), with
  `REACH=classic` 862 pass, 0 fail; origin/main's 859 pass, 0 fail. The kit 189 pass, 0 fail; the maze 269 pass, 0 fail; the front
  page 18 pass, 0 fail; qr 23 pass, 0 fail. New: `alive/craft.test.ts` (2: the first script's written-out colours are `quiet`'s; feel's
  craft imports no level's file) and in `alive/ground.test.ts` "every material is drawn warmer toward its light and cooler into its
  shade" (each tone with colour no farther from its pole than the tone it was given; more turned than there are materials).
- **The colour tests, unloosened**: `render/palette.test.ts` 33 pass, 0 fail (the order-26 ratchet, the enemies 10 off every field in
  every tint, him off the fields and sky, the band, the local contrast, the dark lane's outline), `render/warning.test.ts` passes, in
  the suite. Two failed on the way and were met by the art, not the tests: the kit's evening cloud drawn as cumulus came 7.5 from an
  enemy's pink (evening keeps the kit's clouds), and the red outline read less well in Gamle Oslo's lane (35.3, against its red
  houses) than under Nordmarka's trees (36.4) while the kit's clouds were drawn as cumulus there too (a level with its own hour now keeps
  the kit's clouds, and Gamle Oslo's houses are quietened: the lane 34.5 against the forest 33.8).
- **tsc**: clean inside every app and package and from the root (14 runs, each exit 0, no output).
- **`bun run build`** at the root: exit 0.
- **The first script**: 58,544 to 58,810 bytes gzipped (+266; under 58,900): the two hooks (`LAP.top` in `render/tiles.ts`, the kit's
  `CLOUD.draw` in `sky.ts`), the written-out colours in Langkaia's file and the longship's. Feel's file 89,706 to 93,452 (+3,746: the
  ramps, the guard, the crowns, the water). Each level's file: Ekeberg +148, Vigelandsparken +129, Østensjøvannet +107, Bygdøy +85,
  Akerselva +78, Nordmarka +57, Slottet +44, Gamle Oslo +33; the rest within 14 bytes either way (`work/chunks.txt`).
- **Unchanged**: the front page's 28 pictures byte-identical (28 of 28); `apps/landing` untouched; every run file byte-identical to
  order 87's (classic, snappy, snappy on its own routes: 17 levels each, the sloppy player on seeds 201 to 260 at 2 and 4); the maze's
  runs and ghosts identical, order 87's ghosts replayed (7 of 7 end in the finish); `hear.ts --check` exit 0, none at -1 dBFS or over.
- **Links**: the four new addresses in `for-lars.md` (35 to 38) come up as named (`tools/links.ts`, 4 of 4).
- **The suite's time**, origin/main against the branch in the same hour, in turn: main 283.4 and 285.9 s, the branch 282.9 and
  287.6 s (+1.1 s on the mean; at most +15 allowed); `REACH=classic` 293.1 s.
- **Order 51's walk** on the iPhone (every level every 22 columns, by day and under its own sky; origin/main's build and the final
  branch's): 366 of 380 frames change, 14 are byte-identical (Rådhuset 4, Bygdøy 6 inside its halls, Holmenkollen 2, Korketrekkeren
  2). What changes is the ground's materials turned and redrawn (stone, earth, planks, the grass and path bands), the crowns, the
  water's top, the day's clouds where the kit's sky is drawn and the quietened paint, wherever each is in view; nothing he plays with,
  no figure, no word. Most: Akershus (a mean of 15.7 % of a frame's pixels, at most 33.6 %: its fortress and quay fill the view),
  Slottet 12.6 %, Vigelandsparken 8.5 %, Gamle Oslo 6.5 %, Akerselva 6.3 %; least: Holmenkollen and Korketrekkeren 0.1 and 0.2 %
  (snow and ice stay as given), Bjørvika 0.8 %. `work/walkdiff.txt` lists each frame's box and count.
- **The frame's cost** (`tools/glance/perf.ts`, the iPhone upright and on its side, 85 places each; origin/main's build and the final
  branch's measured in turn with nothing else running): each level's heaviest frame by rectangles drawn, by images copied and by ms a
  frame in headless Firefox. No level's heaviest frame draws more than before (0 % to -43 %: crowns copied, not drawn in rows); images
  grow where trees became copies (Vigelandsparken +10 % and +20 %, Østensjøvannet +8 % and +17 %, Bygdøy +5 % and +11 %, the encore
  +2 % and +10 %: the water's top); ms at most +3.4 % (Akershus on its side, where nothing it draws changed: the noise), and less in
  most levels. (A first run, while typechecks ran beside it, read
  up to +70 % in ms in levels nothing had changed in; it is not used.)

| Level | Upright: rectangles | images | ms | On its side: rectangles | images | ms |
|---|---|---|---|---|---|---|
| Langkaia | 6814 to 6782 (-0.5%) | 491 to 491 (+0.0%) | 44.3 to 41.1 (-7.2%) | 7982 to 7928 (-0.7%) | 372 to 386 (+3.8%) | 38.5 to 38.8 (+0.8%) |
| Akershus | 3880 to 3880 (+0.0%) | 464 to 464 (+0.0%) | 23.4 to 21.4 (-8.5%) | 4330 to 4330 (+0.0%) | 764 to 764 (+0.0%) | 20.7 to 21.4 (+3.4%) |
| Rådhuset | 1928 to 1928 (+0.0%) | 449 to 449 (+0.0%) | 23.1 to 22.7 (-1.7%) | 2565 to 2527 (-1.5%) | 959 to 959 (+0.0%) | 19.9 to 20.1 (+1.0%) |
| Slottet | 3746 to 2903 (-22.5%) | 649 to 666 (+2.6%) | 29.6 to 27.9 (-5.7%) | 4665 to 3670 (-21.3%) | 582 to 606 (+4.1%) | 33.1 to 29.4 (-11.2%) |
| Holmenkollen | 4785 to 4785 (+0.0%) | 459 to 459 (+0.0%) | 28.1 to 27.3 (-2.8%) | 6271 to 6271 (+0.0%) | 412 to 412 (+0.0%) | 29.0 to 28.6 (-1.4%) |
| Akerselva | 5595 to 5571 (-0.4%) | 374 to 377 (+0.8%) | 28.0 to 26.5 (-5.4%) | 6403 to 6355 (-0.7%) | 323 to 327 (+1.2%) | 29.0 to 29.2 (+0.7%) |
| Nordmarka | 5288 to 5290 (+0.0%) | 471 to 471 (+0.0%) | 71.1 to 69.4 (-2.4%) | 4270 to 4272 (+0.0%) | 447 to 447 (+0.0%) | 80.0 to 79.9 (-0.1%) |
| Stortinget | 2133 to 2133 (+0.0%) | 493 to 493 (+0.0%) | 17.9 to 17.5 (-2.2%) | 2956 to 2956 (+0.0%) | 300 to 300 (+0.0%) | 16.0 to 15.9 (-0.6%) |
| Ekeberg | 4515 to 4472 (-1.0%) | 499 to 501 (+0.4%) | 31.3 to 31.5 (+0.6%) | 6802 to 6747 (-0.8%) | 475 to 483 (+1.7%) | 35.7 to 36.2 (+1.4%) |
| Gamle Oslo | 8871 to 8871 (+0.0%) | 442 to 442 (+0.0%) | 37.8 to 36.9 (-2.4%) | 9690 to 9690 (+0.0%) | 344 to 344 (+0.0%) | 34.8 to 34.7 (-0.3%) |
| Bygdøy | 2803 to 2479 (-11.6%) | 403 to 421 (+4.5%) | 22.4 to 20.4 (-8.9%) | 3880 to 3514 (-9.4%) | 321 to 357 (+11.2%) | 22.0 to 20.1 (-8.6%) |
| Vigelandsparken | 3792 to 2317 (-38.9%) | 366 to 401 (+9.6%) | 24.3 to 20.6 (-15.2%) | 5056 to 2895 (-42.7%) | 324 to 388 (+19.8%) | 25.2 to 19.9 (-21.0%) |
| Korketrekkeren | 1819 to 1819 (+0.0%) | 518 to 518 (+0.0%) | 23.1 to 23.1 (+0.0%) | 2737 to 2737 (+0.0%) | 524 to 524 (+0.0%) | 22.3 to 22.5 (+0.9%) |
| Østensjøvannet | 8047 to 7695 (-4.4%) | 468 to 504 (+7.7%) | 38.0 to 35.8 (-5.8%) | 9400 to 8951 (-4.8%) | 403 to 473 (+17.4%) | 41.7 to 41.1 (-1.4%) |
| Bjørvika | 7120 to 7120 (+0.0%) | 528 to 528 (+0.0%) | 30.6 to 28.9 (-5.6%) | 8036 to 8036 (+0.0%) | 487 to 487 (+0.0%) | 31.5 to 31.8 (+1.0%) |
| Gamlebyen | 4605 to 4573 (-0.7%) | 453 to 453 (+0.0%) | 29.7 to 29.4 (-1.0%) | 5598 to 5544 (-1.0%) | 380 to 380 (+0.0%) | 29.5 to 29.9 (+1.4%) |
| The encore | 1244 to 1214 (-2.4%) | 247 to 251 (+1.6%) | 20.2 to 19.7 (-2.5%) | 1906 to 1850 (-2.9%) | 158 to 174 (+10.1%) | 18.1 to 18.5 (+2.2%) |

## 4. Pictures

All under `~/.cache/claude-scratch-larshansen/o88/shots/`:
- `before/` and `after/`, each `desktop/` (1280 x 800, an art pixel four screen pixels) and `iphone/` (as the iPhone shows it
  upright): every level's start and middle under its own sky, 34 a size.
- `contact-desktop.png` (every level, start and middle, before beside after; in two halves, `contact-desktop-1.png` and `-2.png`),
  `contact-iphone-start.png` and `contact-iphone-middle.png` (before over after, the 17 in line order).
- `crops/`: the materials close, before beside after, at four times (320 x 160 screen px, 80 x 40 art px): `stone.png` (Akershus's
  wall), `stone-tower.png`, `earth.png` (Akerselva), `foliage.png` (Akerselva's banks), `water.png` (the river), `park-limes.png`
  (Vigelandsparken), `wood-jetty.png` (Langkaia), `clouds.png` (Langkaia's kit sky), `painted-houses.png` (Ekeberg's red house,
  quietened); `all.png` all of them.
- `look/`: the working pairs (`desk/<level>.png`, start and middle, before over after, at half size).

Looked at, every pair: the materials read as stone (blocks with a lit top and a shaded joint), earth (layers, a stone now and then),
leaves (clumps lit from the upper left, no discs), wood and water (a lit surface over deeper rows); he is still first in every level
upright (the figures keep their saturation; the backdrops lost theirs); each level keeps its light (Nordmarka's dusk, Gamle Oslo's
night, Ekeberg's evening, the encore's stage are as they were; the ramps turn under each level's own tint). The first five to look at:
1. `crops/foliage.png`: the river's trees, discs before, clumps after.
2. `crops/stone.png`: Akershus's wall, the lit top edge and the joint.
3. `look/desk/akerselva.png`: the river's start, its earth, water and trees together.
4. `crops/earth.png`: the earth's layers and stones (and that no row of stones stands in line).
5. `contact-iphone-start.png`: every level upright, before over after, for the light each keeps.

## 5. What only a person can judge

- Whether the materials read as stone, earth, leaves, wood and water on a phone in a hand, at speed.
- Whether the crowns' new clumps and lights, behind the lane, pull the eye more than the flat discs did (they are quieter by
  saturation, busier by shape).
- Whether the fortress's joints, now a cool grey-green (blue came near his helmet), read as shade or as moss.
- Whether he still comes first in Vigelandsparken, where the limes stand close behind him.
- Whether anything steps or shimmers when the camera follows him: his rocking within half an art pixel, a slow cloud's 5-device-pixel
  step (V2.7-2; `apps/viking/docs/DESIGN.md`).
- Four questions with addresses are in `docs/games/handbook/for-lars.md`, "The craft of the pixels (88)".

## 6. Undo, each in one line

- The ramps: `toned` in `alive/ground.ts` returns its grain as given (one line); `ground.test.ts`'s `HUE_SPREAD` back to 40 and its
  order-88 test out.
- Stone: `blocks`'s bevel, pits and specks back to `96ec02b`'s (`alive/ground.ts`).
- Earth: `earth`'s strata, clods and stone back to `96ec02b`'s, and `shared`'s `depth` and `piece`'s `stone` out.
- Crowns: the callers of `crown` (`alive/midground.ts`; `parkTrees` in `levels/vigelandsparken.ts`, `nearTrees` in `levels/akerselva.ts`,
  `parkTree` and `nearTrees` in `levels/slottet.ts`, `bankTrees` in `levels/ostensjovannet.ts`) back to `96ec02b`'s.
- Water: `LAP.top = waterTop` out of `render/feel.ts`.
- Clouds: `CLOUD.draw = ...` out of `alive/heavens.ts` (the kit's hook may stay, unused).
- Quiet: each `quiet(...)` back to its colour (the levels named in part 2, `render/ship.ts`; the written-out colours in
  `levels/langkaia.ts` and `render/ship.ts` back to `PAINT.*` and `PALETTE.sailStripe`, and `alive/craft.test.ts`'s first test out).
- The rule for less than a pixel: a section of `apps/viking/docs/DESIGN.md` (nothing in code changed).

## 7. Departures, doubts, found and not fixed

- **Departure, the ground test's hue band**: 0049's 40 degrees across a material became 72 (`alive/ground.test.ts`, `HUE_SPREAD`), so
  a ramp can turn; recorded in ADR 0070. Span and local contrast as they were.
- **Departure, the kit**: an opt-in hook, `CLOUD.draw`, in `packages/pixelkit/src/sky.ts` (four lines; the front page never sets it;
  its 28 pictures byte-identical).
- **Departure, the first script**: +266 bytes for two hooks and the written-out colours (`render/tiles.ts` `LAP.top`; `levels/langkaia.ts`
  and `render/ship.ts`, held equal to `quiet`'s by `alive/craft.test.ts`), under the budget.
- **Departure, the measuring tool**: `tools/glance/behind.ts` was changed after `before.md` to measure each level under its own hour
  (`before.md`'s table is by day); the before column in part 2 is the changed tool on origin/main.
- **Not turned, no room**: brick, marble, the props' wood, the sand band and the water's shade (each turn came within the order-26
  ratchet of a coin's copper, an enemy's red or his blue: `kept` in `alive/ramp.ts`); the ratchet was not loosened. G35 is partly met.
- **Doubt, the stone's joints**: they turn a cool grey-green, not blue (blue came near his helmet); at Akershus they may read as moss
  (`QUAY`, `FORTRESS` through `toned`, `alive/ground.ts`).
- **Doubt, the crowns behind the lane**: quieter by saturation, busier by shape than the discs were; the park's farther row has less in
  it, the nearer row all of it (`levels/vigelandsparken.ts`, `parkTrees`).
- **Doubt, the clouds**: the cumulus is drawn at the kit's width but reads a little smaller (its puffs leave its ends open); at
  evening, twilight and night, and in a level with its own hour, the kit's clouds stay (`alive/heavens.ts`).
- **Found and not fixed, a loud view**: Gamle Oslo at x 3360 is the tram he rides, drawn in the backdrop's pass (`levels/nabolaget.ts`,
  `tram`); `behind.ts` counts it. And `behind.ts` draws Gamle Oslo without its night (`render/night.ts`), so it reads louder there
  than it is.
- **Found and not fixed, repetition**: walls of stone are still four variants a material (ADR 0049); only the earth's stones were taken
  out of rows (`piece` in `alive/ground.ts`). A wide quay or fortress wall still shows its crack on a quarter of its faces.
- **Found and not fixed, discs left**: Ekeberg's far ridge's trees (at 0.2, `levels/ekeberg.ts`, the evening woods) and the birch on
  its quarry bench are still drawn as ellipses: small and far, or a single one.
- **Found and fixed on the way**: feel's file imported Vigelandsparken's and Akerselva's files (through the park's and the river's
  swatches in `alive/craft.ts`), they import feel's, and in the browser no level came; every test passed. The ramps of a level's own
  swatches are worked out in its file now, and `alive/craft.test.ts` holds it (lessons.md).
- **Found and fixed on the way**: the shared earth tile never told its painter how deep it lay (`shared` in `alive/ground.ts`), so
  order 26's depth did nothing there; now it does.
- **Found and fixed on the way**: `GRAIN.md` said he was drawn on the sharp text layer; he is on the street's canvas.
- **Not re-run, the census of what lies over a target** (`tools/words.ts --what=targets`): the order changed no element, box or
  style, and the census reads the page's elements; nothing it reads changed.
- **The water's range**: before, `ramps.ts` listed the foam mixed into the water's lightest tones (53 of L*); after, the surface piece's
  five tones (28); the glints still draw the foam's mix over it, as before.

## 8. The branch

The branch `craft`, from origin/main 3180b8f (order 87 merged), not pushed:
- `8ac4c51` the order; `96ec02b` look first (`ramps.ts`, `behind.ts`, `before.md`);
- `0499a28` the craft of the pixels (ramps that turn, materials redrawn, quiet behind the lane, the rule written in DESIGN.md);
- `3c6f9a5` the record and the docs (ADR 0070, 0049 amended, COLOUR.md, GRAIN.md, the handover, the handbook);
- `abc8b54` Bygdøy's woods and Ekeberg's park birches as crowns, the water's top from the ground's sheets;
- then this file, `aspects.md`, and the last words in DESIGN.md and ADR 0070.

Working files (pictures, measures, scripts): `~/.cache/claude-scratch-larshansen/o88/` (`bin/` the scripts: `pics88.sh`,
`measures88.sh`, `final88.sh`, `crops88.py`, `contact88.py`, `perfcmp88.py`; `work/` the tables and logs).
