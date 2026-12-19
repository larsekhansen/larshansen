# Order 106: before

origin/main `e0a1471` (order 105 merged), measured 19 December 2026 before any change of order 106.

## The sloppy players, help off (there is no help on origin/main)

The snappy body on its own routes (`FEEL=snappy ROUTES=snappy`, as order 72 measured), seeds 201 to 260 at ±2 and ±4: 120 runs a level.
These are order 105's run files (`~/.cache/claude-scratch-larshansen/o105/sloppy/f-snappyr/`), the same code as origin/main's for the
rules (order 105 changed only drawing; its 51 run files were byte-identical to order 104's). "Game overs" are runs that ended in one: the
players do not press "Try again". A clean clear is a clear without a heart lost.

| Level | Clears | Game overs | Gave up, off route, time | Hearts lost / run | Lives lost / run | Clean clears |
|---|---|---|---|---|---|---|
| langkaia | 119/120 | 0 | 1 | 0.82 | 0.09 | 66 |
| akershus | 103/120 | 0 | 17 | 1.18 | 0.10 | 39 |
| radhuset | 120/120 | 0 | 0 | 0.87 | 0.02 | 52 |
| slottet | 120/120 | 0 | 0 | 0.78 | 0.03 | 50 |
| holmenkollen | 102/120 | 0 | 18 | 0.16 | 0.00 | 89 |
| akerselva | 120/120 | 0 | 0 | 1.22 | 0.17 | 42 |
| nordmarka | 109/120 | 11 | 0 | 2.00 | 0.29 | 10 |
| stortinget | 111/120 | 0 | 9 | 0.42 | 0.02 | 81 |
| ekeberg | 113/120 | 0 | 7 | 2.02 | 0.31 | 10 |
| nabolaget | 71/120 | 0 | 49 | 1.12 | 0.12 | 25 |
| bygdoy | 120/120 | 0 | 0 | 0.60 | 0.01 | 67 |
| vigelandsparken | 120/120 | 0 | 0 | 1.54 | 0.14 | 20 |
| korketrekkeren | 120/120 | 0 | 0 | 0.07 | 0.00 | 112 |
| ostensjovannet | 120/120 | 0 | 0 | 0.38 | 0.01 | 90 |
| bjorvika | 120/120 | 0 | 0 | 0.90 | 0.07 | 60 |
| gamlebyen | 120/120 | 0 | 0 | 0.69 | 0.03 | 62 |
| encore | 120/120 | 0 | 0 | 0.38 | 0.00 | 80 |
| all | 1928/2040 | 11 | 101 | 0.89 | 0.08 | 955 |

11 Game overs in 2,040 runs: the sloppy players resynchronise to the route after every fall, so they lose three lives rarely. Most of what
they fail at is getting lost (gave up, off route, out of time: 101), which help does not touch.

## The bar (three hearts)

What `render/barmodel.ts` lays out in a level (the widest clock, 99 lives, the widest skilling count), on origin/main's stylesheet: each
row's width against its room, CSS px. Upright the runes have a row of their own and the clock, hearts, lives, skilling and the pause the
next; on its side one row. The run's row upright at 360 x 640 has 2 px to spare; at 390, 32; at 412, 54. On its side at 800 x 360 with a
notch on both sides and sixteen runes, 36. Five hearts at the same size add 46 px: upright under 412 px they would wrap the row.

| Size | Ten runes: the run's row | Sixteen: the run's row |
|---|---|---|
| 360 x 640 | 338 of 340 | 338 of 340 |
| 390 x 844 | 338 of 370 | 338 of 370 |
| 412 x 915 | 338 of 392 | 338 of 392 |
| 844 x 390 | 601 of 824 (601 of 750 notched) | 670 of 824 (670 of 750 notched) |
| 800 x 360 | 601 of 780 (601 of 706 notched) | 670 of 780 (670 of 706 notched) |
| 1280 x 800 | 601 of 1260 | 670 of 1260 |

## The first script

58,446 bytes gzipped (GNU gzip, `index-WPS-QQKj.js`). The order's limit: 58,500.

## Pictures

`~/.cache/claude-scratch-larshansen/o106/shots/before/<phone>-<en|nb>/map.png` and `map-times.png` (the line map, with and without times),
`shots/before-level/<phone>-<en|nb>/level.png` (Langkaia's start, the bar with three hearts), each phone `360x640`, `iphone` (390 x 844),
`pixel` (412 x 915), `iphone-side` (844 x 390), `800x360` and `desk` (1280 x 800), taken from origin/main's build as a phone shows them.
