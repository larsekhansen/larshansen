# Order 125: no stall at first sight, before

origin/main (`ff043bc`), its build of order 124's last code, on the Pi 5 in headless Firefox, light on, 24 December 2026. Read by
`tools/first.ts <dist> --phone=iphone|iphone-side`: each level by its own route from a cold page, a frame drawn every two steps, two passes, each
frame counted at the quicker of the two; main and the changed build turn about, level by level, nothing else running. "Upright" is an
iPhone of 390 by 844 (235 by 508 in the picture's own pixels), "on its side" 844 by 390 (423 by 196).

**Over**: frames more than 12 ms over the median of the twenty round them, in which something was made (a canvas, or a kept piece). A
frame of a route takes 21 to 38 ms here; a phone is quicker, but its rooms are the same.

## The runs

| Level | Upright: over, the most | where (x) | On its side: over, the most | where (x) | Kept, MP, upright / side |
|---|---|---|---|---|---|
| Langkaia | 1, 19.2 ms | 841 | 1, 15.5 ms | 162 | 4.5 / 4.0 |
| Akershus | 12, 102.4 ms | 1389 | 15, 77.7 ms | 1405 | 7.0 / 70.3 |
| Rådhuset | 4, 20.8 ms | 2621 | 4, 25.0 ms | 209 | 4.1 / 111.2 |
| Slottet | 9, 73.1 ms | 3223 | 11, 74.5 ms | 3112 | 4.0 / 3.5 |
| Holmenkollen | 2, 16.6 ms | 3235 | 3, 20.5 ms | 3143 | 4.6 / 3.2 |
| Akerselva | 7, 23.7 ms | 1371 | 6, 43.6 ms | 262 | 3.4 / 2.9 |
| Nordmarka | 1, 12.6 ms | 2421 | 0, 10.0 ms |  | 6.9 / 6.0 |
| Stortinget | 1, 20.1 ms | 2204 | 0, 11.7 ms |  | 3.6 / 2.8 |
| Ekeberg | 4, 66.6 ms | 2105 | 4, 63.2 ms | 2013 | 3.7 / 2.9 |
| Gamle Oslo | 3, 15.4 ms | 1956 | 4, 19.1 ms | 2177 | 18.9 / 17.3 |
| Bygdøy | 9, 237.8 ms | 940 | 9, 215.9 ms | 825 | 7.9 / 7.6 |
| Vigelandsparken | 3, 28.5 ms | 2614 | 3, 22.0 ms | 2493 | 3.1 / 2.5 |
| Korketrekkeren | 0, 10.1 ms |  | 1, 12.1 ms | 1089 | 3.3 / 2.9 |
| Østensjøvannet | 9, 241.8 ms | 2055 | 0, 9.5 ms |  | 3.5 / 1.9 |
| Bjørvika | 1, 14.3 ms | 412 | 2, 14.0 ms | 130 | 3.1 / 2.9 |
| Gamlebyen | 3, 44.9 ms | 258 | 2, 30.2 ms | 287 | 4.8 / 3.6 |
| The encore | 4, 27.3 ms | 254 | 5, 29.0 ms | 254 | 2.7 / 2.4 |
| **All** | **73** | | **70** | | 89 / 248 |

What made the worst of them, one pass each the evening before (a single pass has the browser's clearing up in it too): three squares of stonework
of 128 by 128 at once at Akershus (136 ms); Fram's hall, 848 by 304, at Bygdøy (254) and the ship hall (87); the mud under the water, 720 by
320, at Østensjøvannet (242 and 129); the palace at Slottet (73) and the University (52); the town hall's brick at Rådhuset (61); the quarry at Ekeberg (64);
a weaving mill at Akerselva (33); the paper cranes at Gamle Oslo (44); the gap at Korketrekkeren (45).

**Bjørvika**: two frames of its route throw on origin/main (a riveter's shot that is not a number, see `after.md`, "Found and not fixed"); the
tool goes on past them.

**The water** kept a texture for each height he stood at and let none go: on its side a visit to Akershus or Rådhuset ends with most of the
megapixels in the last column.

**A life lost** makes nothing new anywhere.

## The ways in

Milliseconds of the first frame, from the line's map as through a T-bane door, against the same frame drawn again at once.

Upright:

| Level | From the map, cold | the same frame again | Second visit | again | After a lost life | again |
|---|---|---|---|---|---|---|
| Langkaia | 157 | 26 | 35 | 23 | 28 | 23 |
| Akershus | 202 | 22 | 34 | 20 | 24 | 19 |
| Rådhuset | 187 | 21 | 34 | 21 | 21 | 19 |
| Slottet | 379 | 27 | 39 | 25 | 31 | 24 |
| Holmenkollen | 253 | 24 | 36 | 22 | 26 | 21 |
| Akerselva | 253 | 30 | 41 | 28 | 35 | 28 |
| Nordmarka | 157 | 26 | 32 | 24 | 46 | 23 |
| Stortinget | 74 | 14 | 21 | 13 | 16 | 13 |
| Ekeberg | 241 | 32 | 44 | 30 | 38 | 29 |
| Gamle Oslo | 205 | 26 | 34 | 25 | 32 | 24 |
| Bygdøy | 230 | 21 | 31 | 20 | 29 | 20 |
| Vigelandsparken | 276 | 23 | 33 | 20 | 22 | 21 |
| Korketrekkeren | 278 | 26 | 37 | 24 | 32 | 23 |
| Østensjøvannet | 145 | 24 | 30 | 22 | 28 | 22 |
| Bjørvika | 211 | 28 | 40 | 26 | 32 | 26 |
| Gamlebyen | 150 | 25 | 35 | 22 | 27 | 22 |
| The encore | 217 | 19 | 25 | 20 | 18 | 19 |

On its side:

| Level | From the map, cold | the same frame again | Second visit | again | After a lost life | again |
|---|---|---|---|---|---|---|
| Langkaia | 111 | 21 | 31 | 19 | 22 | 18 |
| Akershus | 170 | 20 | 33 | 18 | 22 | 17 |
| Rådhuset | 148 | 19 | 30 | 17 | 19 | 16 |
| Slottet | 368 | 25 | 36 | 23 | 30 | 22 |
| Holmenkollen | 176 | 21 | 33 | 19 | 23 | 19 |
| Akerselva | 243 | 28 | 40 | 27 | 34 | 27 |
| Nordmarka | 132 | 26 | 33 | 24 | 46 | 23 |
| Stortinget | 72 | 13 | 20 | 12 | 16 | 12 |
| Ekeberg | 251 | 34 | 44 | 31 | 39 | 30 |
| Gamle Oslo | 150 | 21 | 30 | 21 | 27 | 19 |
| Bygdøy | 188 | 19 | 28 | 18 | 26 | 17 |
| Vigelandsparken | 246 | 21 | 30 | 19 | 20 | 18 |
| Korketrekkeren | 233 | 25 | 35 | 23 | 30 | 22 |
| Østensjøvannet | 126 | 22 | 29 | 20 | 25 | 20 |
| Bjørvika | 180 | 26 | 37 | 24 | 30 | 23 |
| Gamlebyen | 102 | 22 | 30 | 19 | 23 | 19 |
| The encore | 165 | 15 | 21 | 14 | 14 | 13 |

## The quality ladder

`src/game/ladder.ts` reads the 95th percentile of the last 120 gaps every 30 frames and steps down over 20 ms. One gap of 235 ms is one of
120: it never moved it. It takes six slow gaps among 120.
