# Order 104: before

Measured on the branch `grain` before any drawing change (origin/main's drawing, 9468cec; the commit of item 1, the jetty, changes only
where the mid-ground and the layer between stand, which none of these three measures draws). The tools are new or changed in this order
and run on the same code before and after.

## The plainness of the ground under the lane (item 2)

`bun tools/glance/plain.ts --md --places=middle.tsv`: each level's middle as the review's pictures take it (the route after the
picture's steps, framed as the page frames it on an iPhone on its side, 844 x 390 at 3), the street's canvas and its backdrop drawn as the
page draws them, cut into 8 x 8 cells of art pixels. A cell is under the lane where all of it is drawn in solid ground at or below the
first top in its column (or under a level's own ground), not under water and not a deck over it (a jetty's
planks, with the water drawn under them). **Plain**: one colour on 62 of its 64 pixels or more (the
order's measure: one colour, or one colour and at most two other pixels). **Plain at a glance**: one colour on 56 or more, a speckle over
a flat fill: a second measure, because by the order's alone every level but Korketrekkeren is already under 40 %, while the eye reads
Ekeberg's earth and Bygdøy's sand as one colour with a speckle (the speckle and the strata break nearly every 8 x 8 cell). Slottet and
Holmenkollen show no ground under the lane at their middle (the street is at the screen's foot; he is in the air over the jump).

| Level | Cells under the lane | Plain (62 of 64) | Share | Plain at a glance (56 of 64) | Share |
|---|---|---|---|---|---|
| langkaia | 0 | 0 | none | 0 | none |
| akershus | 72 | 0 | 0 % | 0 | 0 % |
| radhuset | 148 | 0 | 0 % | 0 | 0 % |
| slottet | 0 | 0 | none | 0 | none |
| holmenkollen | 0 | 0 | none | 0 | none |
| akerselva | 130 | 0 | 0 % | 1 | 1 % |
| nordmarka | 410 | 56 | 14 % | 246 | 60 % |
| stortinget | 320 | 0 | 0 % | 10 | 3 % |
| ekeberg | 326 | 27 | 8 % | 211 | 65 % |
| nabolaget | 288 | 50 | 17 % | 92 | 32 % |
| bygdoy | 250 | 47 | 19 % | 84 | 34 % |
| vigelandsparken | 458 | 0 | 0 % | 35 | 8 % |
| korketrekkeren | 553 | 299 | 54 % | 334 | 60 % |
| ostensjovannet | 520 | 29 | 6 % | 145 | 28 % |
| bjorvika | 320 | 0 | 0 % | 75 | 23 % |
| gamlebyen | 180 | 14 | 8 % | 106 | 59 % |
| encore | 6 | 0 | 0 % | 0 | 0 % |
| all | 3981 | 522 | 13 % | 1339 | 34 % |

The five plainest by the second measure: Ekeberg (the earth beside the quarry, 65 %), Nordmarka (the forest's earth, 60 %),
Korketrekkeren (the snow under the run, 60 %), Gamlebyen (the earth under the quay's kerb, 59 %) and Bygdøy (the sand, 34 %). Langkaia's
middle is its jetty over the water (a deck: not counted). Stortinget's platform bed, which the lead named, is 3 % at a glance: its
joints and stains break the cells, though its grey reads flat at phone size.

## Walls that repeat (item 4)

`bun tools/glance/repeat.ts --md`: every tile of every level drawn from the textured set, the whole map; two tiles side by side are the
same face where they were copied from the same piece. Blocks only (quay, fortress, marble, brick, setts, slabs, the levels' own). A view:
30 columns by 15 rows (a phone on its side shows about 32 by 15 tiles).

| Level | Wall tiles | Identical pairs side by side | Most in one view of 30 columns by 15 rows | Where (column) | Materials |
|---|---|---|---|---|---|
| langkaia | 377 | 72 | 31 | 28 to 57 | quay |
| akershus | 2933 | 630 | 122 | 214 to 243 | fortress, quay |
| radhuset | 1868 | 434 | 125 | 178 to 207 | brick, quay, rh-quay |
| slottet | 1696 | 405 | 113 | 220 to 249 | sl-terrace, sl-under |
| holmenkollen | 0 | 0 | 0 |  |  |
| akerselva | 0 | 0 | 0 |  |  |
| nordmarka | 0 | 0 | 0 |  |  |
| stortinget | 153 | 0 | 0 |  |  |
| ekeberg | 528 | 102 | 84 | 185 to 214 | ek-quarry |
| nabolaget | 2 | 0 | 0 |  |  |
| bygdoy | 510 | 130 | 41 | 157 to 186 | quay, by-hall |
| vigelandsparken | 399 | 87 | 65 | 183 to 212 | vg-granite |
| korketrekkeren | 0 | 0 | 0 |  |  |
| ostensjovannet | 0 | 0 | 0 |  |  |
| bjorvika | 2316 | 495 | 87 | 36 to 65 | bj-glass |
| gamlebyen | 849 | 216 | 116 | 145 to 174 | gb-stone |
| encore | 0 | 0 | 0 |  |  |
| all | | 2571 | 125 | | |

## The loud views behind the lane (item 6)

`bun tools/glance/behind.ts --md`, the tool as order 88 left it (`--plain`: no tint, no dark), then as the page draws it after dusk (the
hour's tint over the street's layer, and a level's own dark over it as deep as it lies, its depth over a view the mean of its columns).

As order 88 left it (no tint): 1 loud view (Gamle Oslo at 3360, the tram he rides).

With the tint and the dark:

| Level | Backdrop behind the lane: s50 / s90, v50 (whole level) | Its loudest view: s90 at x (share) | Mid-ground: s50 / s90, v50 | Loud views |
|---|---|---|---|---|
| langkaia | 0.41 / 0.54, 0.63 | 0.54 at 3040 (21 %) | 0.09 / 0.09, 0.61 | none |
| akershus | 0.07 / 0.10, 0.36 | 0.10 at 3360 (43 %) | 0.19 / 0.19, 0.57 | none |
| radhuset | 0.21 / 0.43, 0.66 | 0.22 at 320 (19 %) | 0.01 / 0.01, 0.62 | none |
| slottet | 0.20 / 0.38, 0.77 | 0.46 at 800 (49 %) | 0.02 / 0.02, 0.64 | none |
| holmenkollen | 0.10 / 0.33, 0.80 | 0.14 at 3520 (11 %) | 0.03 / 0.03, 0.68 | none |
| akerselva | 0.27 / 0.58, 0.61 | 0.58 at 0 (20 %) | 0.22 / 0.22, 0.56 | none |
| nordmarka | 0.63 / 0.64, 0.15 | 0.70 at 2560 (29 %) | 0.46 / 0.46, 0.18 | 17: 320, 480, 640, 800, 960, 1120, 1600, 2080 ... |
| stortinget | 0.08 / 0.21, 0.85 | 0.45 at 960 (69 %) | 0.04 / 0.04, 0.45 | none |
| ekeberg | 0.20 / 0.33, 0.54 | 0.47 at 0 (20 %) | 0.16 / 0.16, 0.43 | none |
| nabolaget | 0.28 / 0.46, 0.29 | 0.79 at 3360 (25 %) | 0.33 / 0.33, 0.32 | 2: 1440, 3360 |
| bygdoy | 0.08 / 0.39, 0.87 | 0.59 at 1920 (39 %) | 0.10 / 0.10, 0.62 | none |
| vigelandsparken | 0.57 / 0.60, 0.61 | 0.60 at 320 (18 %) | 0.10 / 0.10, 0.64 | none |
| korketrekkeren | 0.10 / 0.19, 0.77 | 0.33 at 0 (20 %) | 0.12 / 0.12, 0.59 | none |
| ostensjovannet | 0.17 / 0.29, 0.39 | 0.27 at 3840 (12 %) | 0.29 / 0.29, 0.44 | none |
| bjorvika | 0.19 / 0.22, 0.42 | 0.21 at 960 (13 %) | 0.15 / 0.15, 0.54 | none |
| gamlebyen | 0.35 / 0.42, 0.20 | 0.43 at 2880 (29 %) | 0.41 / 0.41, 0.25 | none |
| encore | 0.38 / 0.42, 0.27 | 0.42 at 0 (21 %) | 0.19 / 0.19, 0.51 | none |

So with the night drawn as the page draws it the count is not 1 but 19: Gamle Oslo 2 (1440 and 3360) and Nordmarka 17. Nordmarka's are
its summer night's blue over the forest: the twilight tint and the forest's dark lie over the backdrop, its middle value 0.15, and a
colour that dark and that blue has a high HSV saturation though the eye reads it as dark, not loud. The count is the reference for this
order (no backdrop is redrawn here, so it should not move); whether a dark colour's saturation should count is the lead's to decide.

## Pictures

`~/.cache/claude-scratch-larshansen/o104/shots/`: `before-side/` and `before-upright/` (every level's middle on an iPhone, 17 each),
`before-desk/` (1280 x 800, 17), from origin/main's build. Gamlebyen's jetty at 0:46 is `before-side/gamlebyen.png`. The counted cells:
`~/.cache/claude-scratch-larshansen/o104/plain-before/*.ppm` (plain cells red, the others green).
