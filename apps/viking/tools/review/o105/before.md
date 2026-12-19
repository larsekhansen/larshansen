# Order 105: before

origin/main (order 104 merged, PR #370; its code is order 104's final, `38a6aa6`). The pictures before are order 104's after-pictures
(the same code; pictures are deterministic), copied to `~/.cache/claude-scratch-larshansen/o105/shots/before-{side,upright,desk}/`.

## Where each material that could not turn is seen

Every level's tiles drawn from the textured set over its whole map, by material (`o105/bin/census.ts`, a tile is 16 x 16 art px):

| Material | Where (tiles) | How much of a view |
|---|---|---|
| Stone's light (dressed blocks: the quay's granite and the levels' own stone) | quay: Langkaia 300, Akershus 130, Rådhuset 304, Bygdøy 60; Rådhuset's own quay 858; Slottet's stone under the palace 3,032 and its terrace 120; Gamlebyen's stone 849; Bjørvika's granite 432; Vigelandsparken's granite 399; Bygdøy's hall 540; Ekeberg's quarry 484; the fortress (small stones) at Akershus 2,803 | The most seen: a wall or a quay in 9 of 16 levels, a fifth to half of a view at Akershus, Slottet, Rådhuset and Gamlebyen |
| Brick | Rådhuset 1,344 (the city hall's walls); Akerselva's mills (the level's own `MILL_BRICK`, props); Ekeberg's chimneys (props) | The second: Rådhuset's walls fill most of a view where they stand (columns 161 to 208) |
| The water's shade | the lane's water, its top tile, in every level and the encore (875 surface tiles) | A band at the foot of a view in most levels |
| The sand band | Bygdøy's beach (69 columns), Langkaia's ground (all of it, but under water: the bed's sand) | Bygdøy's first screens |
| Marble | Langkaia's Opera (77 tiles; the first level) | The Opera's roof he runs up, the first thing he climbs |
| The props' wood | the props kit's `WOOD`: a rowboat, the sauna rafts' cabins, plank walls (5 levels) | Small things at arm's length |

The materials' ramps (`bun tools/glance/ramps.ts --md`), as order 88 and 104 left them: brick #63342a #86402f #9b4a3a (+2, -2; its
light was its face), marble #c9c8c0 #d6d5cd #e4e3dc #f3f2ee (grey), the quay's granite #424a3f #67685d #7d776e #8c857a (its light
#8c857a not turned), the props' wood #5a3d24 #6d4b2b #9a6a3a #b38f6b (not turned), the lane water #2b6a8e #34759e #3d7fae #5c95bd
#82b1d0 (its shade not turned).

What stops a hue turn (each full turn against `kept`'s floor, `o105/bin/explore.ts`): brick's light comes within 2.9 of a coin's copper
(#8f5326; it stood 11.1); its shade toward an enemy's plum; marble's shade toward an enemy's mint (#d2ffe6) and its light toward what he
takes (#fff0c0); stone's light toward a coin's copper and his skin; the props' wood's light toward his skin (#d29a70, 10.1); the water's
shade toward his blue. Lighter at the same hue is refused by the same floor wherever `FAR` (the greatest any level's ground stood from a
role before order 26) is farther than the tone stands: every lighter tone comes nearer some role it stood within `FAR` of.

## The plainness under the lane

`bun tools/glance/plain.ts --md --places=middle.tsv` (order 104's measure; definitions in `../o104/before.md`):

| Level | Cells under the lane | Plain (62 of 64) | Share | Plain at a glance (56 of 64) | Share | Drawn as |
|---|---|---|---|---|---|---|
| langkaia | 0 | 0 | none | 0 | none |  |
| akershus | 72 | 0 | 0 % | 0 | 0 % | fortress 72 |
| radhuset | 148 | 0 | 0 % | 0 | 0 % | earth 74, rh-quay 74 |
| slottet | 0 | 0 | none | 0 | none |  |
| holmenkollen | 0 | 0 | none | 0 | none |  |
| akerselva | 130 | 0 | 0 % | 1 | 1 % | ak-rock 130 |
| nordmarka | 410 | 15 | 4 % | 128 | 31 % | nm-floor 410 |
| stortinget | 320 | 0 | 0 % | 11 | 3 % | st-concrete 266, st-floor 54 |
| ekeberg | 326 | 10 | 3 % | 38 | 12 % | ek-grass 281, ek-quarry 45 |
| nabolaget | 288 | 50 | 17 % | 92 | 32 % | nb-street 196, the level's own 92 |
| bygdoy | 250 | 42 | 17 % | 81 | 32 % | by-hall under 171, bed 36, the level's own 24 |
| vigelandsparken | 458 | 2 | 0 % | 25 | 5 % | vg-path 104, vg-soil 1 104, vg-soil 2 104 |
| korketrekkeren | 553 | 299 | 54 % | 334 | 60 % | the level's own 553 |
| ostensjovannet | 520 | 29 | 6 % | 145 | 28 % | the level's own 468, ov-bank 52 |
| bjorvika | 320 | 0 | 0 % | 54 | 17 % | bj-glass 224, bj-concrete 96 |
| gamlebyen | 180 | 14 | 8 % | 33 | 18 % | earth 180 |
| encore | 6 | 0 | 0 % | 0 | 0 % | earth 6 |
| all | 3981 | 461 | 12 % | 942 | 24 % | |

## The loud views behind the lane

`bun tools/glance/behind.ts --md` (with the night, as the page draws it), with order 105's floor (a colour darker than a value of 0.25
counts as unsaturated) and without it:

| Level | Backdrop behind the lane: s50 / s90, v50 (whole level) | Its loudest view: s90 at x (share) | Mid-ground: s50 / s90, v50 | Loud views, with the floor | Without it |
|---|---|---|---|---|---|
| langkaia | 0.41 / 0.54, 0.63 | 0.54 at 3040 (21 %) | 0.09 / 0.09, 0.61 | none | none |
| akershus | 0.07 / 0.10, 0.36 | 0.10 at 3360 (43 %) | 0.19 / 0.19, 0.57 | none | none |
| radhuset | 0.21 / 0.43, 0.66 | 0.22 at 320 (19 %) | 0.01 / 0.01, 0.62 | none | none |
| slottet | 0.20 / 0.38, 0.77 | 0.46 at 800 (49 %) | 0.02 / 0.02, 0.64 | none | none |
| holmenkollen | 0.10 / 0.33, 0.80 | 0.14 at 3520 (11 %) | 0.03 / 0.03, 0.68 | none | none |
| akerselva | 0.27 / 0.58, 0.61 | 0.58 at 0 (20 %) | 0.22 / 0.22, 0.56 | none | none |
| nordmarka | 0.63 / 0.64, 0.15 | 0.70 at 2560 (29 %) | 0.46 / 0.46, 0.18 | none | 17: 320, 480, 640, 800, 960, 1120, 1600, 2080 ... |
| stortinget | 0.08 / 0.21, 0.85 | 0.45 at 960 (69 %) | 0.04 / 0.04, 0.45 | none | none |
| ekeberg | 0.20 / 0.33, 0.54 | 0.47 at 0 (20 %) | 0.16 / 0.16, 0.43 | none | none |
| nabolaget | 0.28 / 0.46, 0.29 | 0.79 at 3360 (25 %) | 0.33 / 0.33, 0.32 | 1: 3360 | 2: 1440, 3360 |
| bygdoy | 0.08 / 0.39, 0.87 | 0.59 at 1920 (39 %) | 0.10 / 0.10, 0.62 | none | none |
| vigelandsparken | 0.57 / 0.60, 0.61 | 0.60 at 320 (18 %) | 0.10 / 0.10, 0.64 | none | none |
| korketrekkeren | 0.10 / 0.19, 0.77 | 0.33 at 0 (20 %) | 0.12 / 0.12, 0.59 | none | none |
| ostensjovannet | 0.17 / 0.29, 0.39 | 0.27 at 3840 (12 %) | 0.29 / 0.29, 0.44 | none | none |
| bjorvika | 0.19 / 0.22, 0.42 | 0.21 at 960 (13 %) | 0.15 / 0.15, 0.54 | none | none |
| gamlebyen | 0.35 / 0.42, 0.20 | 0.43 at 2880 (29 %) | 0.41 / 0.41, 0.25 | none | none |
| encore | 0.38 / 0.42, 0.27 | 0.42 at 0 (21 %) | 0.19 / 0.19, 0.51 | none | none |
| all | | | | 1 | 19 |

`--plain` (no tint, no dark), with the floor and without it:

| Level | Backdrop behind the lane: s50 / s90, v50 (whole level) | Its loudest view: s90 at x (share) | Mid-ground: s50 / s90, v50 | Loud views, with the floor | Without it |
| nordmarka | 0.52 / 0.52, 0.31 | 0.60 at 1760 (33 %) | 0.16 / 0.16, 0.44 | none | none |
| nabolaget | 0.08 / 0.54, 0.61 | 0.79 at 3360 (25 %) | 0.08 / 0.08, 0.60 | 1: 3360 | 1: 3360 |
| all | | | | 1 | 1 |

Without the floor, with the night: 19 (Nordmarka 17, Nabolaget 2). With it: 1 (Nabolaget at 3360), as `--plain`.

## Pictures

- Every level's middle on its side, upright (iPhone) and at desktop size: `o105/shots/before-{side,upright,desk}/`.
- The materials as walls of tiles (`swatch.ts`, the same pieces the page copies), before and after at 4x: `o105/crops/swatch-*.png`.
