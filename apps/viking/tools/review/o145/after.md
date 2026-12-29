# Order 145: as light as before, after

Measured on the Pi (headless Firefox, alone on the machine) on 29 December 2026, by the same tools and in the same way as [`before.md`](before.md). **before** is `432151b` (the last before the dressing), **main** is `3c90a5e3`, **now** is this branch. The three were timed turn about in the same hours, so the numbers of before and main here are new ones and not copied from `before.md`.

**In short.**

- **A frame is lighter than before the dressing upright, and as light on its side:** 26.3 ms on the mean of all seventeen levels where it was 29.3 before and 29.1 on main; on its side 26.7, 26.9 and 28.2.
- **The aim is missed in part.** On its side four levels are over it on the mean, Ekeberg by the most (1.6 ms over before); the slowest twentieth is over it in four levels upright and nine on its side, Gamle Oslo by the most (4.0).
- **Frames that hold because something was made are no fewer:** 56 upright, where main had 38 and it was 45 before. Nothing was done about them, and the count is a loose one (main alone has given 38, 59 and 69).
- **A page lasts an evening:** after all seventeen levels it holds 20.4 megapixels of canvas where main holds 50.3.
- **No picture changed.**

## 1. The frames

Milliseconds a frame. The slowest twentieth is the mean of the slowest five in a hundred; "after flags" is the hundred steps after each flag. Worst first, by now against before.

Each level was played on main, now, before, and then on main, now, before again, alone on the machine, from 15:48 to 19:50; a frame counts by the quicker of its two turns. All levels together, each build agrees with itself to 0.3 ms on the mean and 0.8 on the slowest twentieth from one turn to the next. A single level does so less well: half of them within 0.2 to 0.6 ms on the mean and 0.5 to 1.9 on the slowest twentieth, and the worst 1.5 and 7.1. **Now is under main in both turns** in 17 of 17 levels upright and in 15 of 17 on its side (not Stortinget and Vigelandsparken).

### Upright

| | mean: before / main / now | slowest twentieth: before / main / now | after flags, mean: before / main / now | after flags, slowest: before / main / now |
|---|---:|---:|---:|---:|
| Holmenkollen | 31.2 / 33.7 / 31.4 | 54.8 / 55.8 / 54.3 | 29.7 / 32.6 / 30.2 | 40.0 / 42.6 / 43.5 |
| Korketrekkeren | 30.2 / 32.3 / 30.1 | 37.9 / 42.6 / 40.5 | 29.5 / 31.9 / 30.2 | 38.7 / 41.3 / 45.9 |
| Gamlebyen | 27.1 / 29.7 / 26.5 | 37.3 / 42.7 / 39.3 | 29.1 / 33.7 / 30.4 | 38.8 / 45.6 / 40.8 |
| Bygdøy | 27.3 / 27.6 / 26.7 | 49.0 / 49.4 / 48.6 | 29.5 / 30.9 / 29.5 | 51.0 / 51.7 / 50.7 |
| Akershus | 26.5 / 29.0 / 25.8 | 33.9 / 38.5 / 35.8 | 25.9 / 29.9 / 27.1 | 34.4 / 38.6 / 38.2 |
| Nordmarka | 32.8 / 33.9 / 31.5 | 42.2 / 43.6 / 43.3 | 33.4 / 35.2 / 33.3 | 42.9 / 43.7 / 43.2 |
| Gamle Oslo | 32.9 / 34.2 / 31.1 | 47.1 / 49.3 / 46.4 | 32.8 / 36.0 / 33.1 | 45.4 / 50.9 / 47.8 |
| Bjørvika | 32.7 / 33.0 / 30.7 | 44.0 / 43.0 / 40.6 | 33.5 / 34.2 / 32.0 | 46.7 / 44.4 / 41.8 |
| The encore | 28.0 / 28.4 / 25.8 | 40.3 / 40.8 / 39.3 | 27.7 / 30.9 / 27.6 | 42.9 / 52.7 / 44.5 |
| Ekeberg | 31.9 / 30.2 / 28.3 | 41.4 / 40.8 / 39.1 | 32.0 / 30.4 / 28.6 | 42.2 / 42.1 / 41.9 |
| Stortinget | 24.9 / 21.5 / 21.2 | 35.5 / 31.8 / 31.2 | 25.6 / 23.5 / 22.8 | 35.2 / 33.9 / 32.2 |
| Vigelandsparken | 26.6 / 24.5 / 22.7 | 36.8 / 35.0 / 32.4 | 26.6 / 25.2 / 23.3 | 38.6 / 35.8 / 34.4 |
| Rådhuset | 24.5 / 22.2 / 20.2 | 33.6 / 31.9 / 29.5 | 25.3 / 24.2 / 22.2 | 34.8 / 32.2 / 29.6 |
| Langkaia | 25.0 / 23.4 / 20.3 | 33.9 / 32.7 / 28.9 | 24.3 / 23.1 / 19.7 | 31.9 / 31.7 / 26.4 |
| Åkerselva | 32.5 / 30.7 / 26.9 | 42.6 / 40.1 / 38.5 | 31.5 / 30.2 / 26.8 | 40.1 / 38.0 / 36.6 |
| Østensjøvannet | 31.8 / 30.2 / 25.5 | 40.5 / 39.7 / 34.2 | 32.3 / 30.8 / 26.6 | 41.1 / 39.1 / 34.9 |
| Slottet | 32.9 / 31.0 / 23.2 | 43.9 / 41.0 / 33.7 | 33.3 / 31.4 / 23.3 | 44.2 / 39.9 / 34.5 |
| **All, the mean** | 29.3 / 29.1 / 26.3 | 40.9 / 41.1 / 38.6 | 29.5 / 30.2 / 27.4 | 40.5 / 41.4 / 39.2 |

### On its side

| | mean: before / main / now | slowest twentieth: before / main / now | after flags, mean: before / main / now | after flags, slowest: before / main / now |
|---|---:|---:|---:|---:|
| Ekeberg | 31.2 / 34.0 / 32.8 | 40.2 / 46.2 / 43.8 | 30.8 / 34.8 / 33.4 | 41.2 / 49.9 / 45.8 |
| Stortinget | 22.5 / 23.3 / 23.9 | 32.1 / 32.7 / 33.7 | 23.9 / 25.4 / 25.6 | 33.6 / 34.7 / 35.6 |
| Holmenkollen | 26.8 / 28.8 / 27.8 | 48.8 / 50.5 / 48.9 | 25.3 / 27.9 / 26.9 | 32.0 / 34.6 / 35.0 |
| Bygdøy | 24.9 / 26.8 / 25.8 | 42.8 / 45.0 / 44.5 | 26.5 / 28.1 / 27.4 | 44.7 / 46.5 / 45.8 |
| Rådhuset | 22.4 / 24.1 / 22.7 | 29.8 / 32.1 / 32.4 | 22.8 / 26.3 / 24.6 | 29.7 / 32.4 / 30.6 |
| Langkaia | 23.2 / 24.9 / 23.3 | 32.7 / 33.7 / 31.6 | 21.6 / 24.4 / 23.1 | 29.2 / 32.4 / 31.8 |
| Korketrekkeren | 27.7 / 29.0 / 27.9 | 35.0 / 37.9 / 35.6 | 27.5 / 28.9 / 28.1 | 36.0 / 38.5 / 37.3 |
| Vigelandsparken | 26.0 / 26.9 / 26.0 | 34.9 / 35.6 / 35.9 | 26.2 / 27.9 / 27.5 | 35.4 / 37.2 / 38.6 |
| Åkerselva | 30.0 / 31.5 / 29.7 | 42.3 / 42.6 / 42.0 | 28.8 / 31.3 / 29.1 | 41.1 / 42.8 / 42.9 |
| Bjørvika | 27.9 / 29.0 / 27.7 | 37.0 / 38.7 / 37.6 | 28.0 / 29.6 / 28.1 | 37.3 / 39.2 / 38.7 |
| Gamle Oslo | 28.4 / 29.6 / 28.2 | 39.9 / 44.8 / 43.9 | 28.3 / 31.5 / 29.7 | 39.5 / 45.7 / 44.0 |
| Nordmarka | 29.3 / 30.0 / 28.9 | 40.1 / 40.4 / 39.5 | 30.0 / 30.9 / 30.0 | 38.8 / 39.5 / 40.0 |
| Akershus | 25.3 / 26.9 / 24.5 | 32.8 / 35.1 / 31.4 | 25.5 / 27.5 / 25.4 | 33.3 / 34.5 / 32.0 |
| Gamlebyen | 25.3 / 25.8 / 24.3 | 33.8 / 36.8 / 36.1 | 27.3 / 28.6 / 27.8 | 36.3 / 36.8 / 38.8 |
| The encore | 27.0 / 27.0 / 25.4 | 40.8 / 39.7 / 36.0 | 25.7 / 26.8 / 25.0 | 42.8 / 46.9 / 43.3 |
| Østensjøvannet | 30.1 / 30.1 / 28.3 | 40.7 / 39.0 / 37.8 | 30.8 / 30.8 / 29.5 | 40.7 / 39.8 / 38.8 |
| Slottet | 30.1 / 31.8 / 26.8 | 40.4 / 43.1 / 36.0 | 30.1 / 32.4 / 27.0 | 41.1 / 44.3 / 37.9 |
| **All, the mean** | 26.9 / 28.2 / 26.7 | 37.9 / 39.6 / 38.0 | 27.0 / 29.0 / 27.5 | 37.2 / 39.7 / 38.6 |

### Against the aim

At most what it was before the dressing + 0.5 ms, for every level.

| | Met | Missed, by how much it is over *before* |
|---|---:|---|
| The mean, upright | 17 of 17 | |
| The mean, on its side | 13 of 17 | Ekeberg 1.6, Stortinget 1.4, Holmenkollen 1.0, Bygdøy 0.9 |
| The slowest twentieth, upright | 13 of 17 | Korketrekkeren 2.6, Gamlebyen 2.0, Akershus 1.9, Nordmarka 1.1 |
| The slowest twentieth, on its side | 8 of 17 | Gamle Oslo 4.0, Ekeberg 3.6, Rådhuset 2.6, Gamlebyen 2.3, Bygdøy 1.7, Stortinget 1.6, Vigelandsparken 1.0, Korketrekkeren 0.6, Bjørvika 0.6 |
| No frame over 12 ms because something was made | no | 56 upright and 45 on its side, see 2 |

What is over at Ekeberg on its side is the farthest hills (1.4 ms more than before the dressing) and the far pieces kept with them (0.5). Most of that is the dressing itself, which no cut here touches; but 0.5 of the hills' 1.4 is over main as well, though they are drawn as on main but for one question a rectangle, whether its layer is watched. Whether that question is the 0.5 I have not found out. Stortinget on its side is the one level where now is also over main, by 0.6 ms, spread over drawers no cut touches; one level differs from itself by as much.

### The load before each run

The load average of the last minute, as each run began, in the order main, now, before, main, now, before. The machine was at 0.80 when the first began; the rest is what the run before it left behind.

| | upright, from | load before each of the six runs | on its side, from | load before each of the six runs |
|---|---|---|---|---|
| Langkaia | 15:48 | 0.80 3.54 4.41 4.26 4.47 3.95 | 17:51 | 3.92 4.44 3.98 3.97 4.61 3.76 |
| Akershus | 15:54 | 3.92 3.53 3.72 3.67 4.14 4.78 | 17:57 | 4.08 3.50 4.09 3.94 4.01 3.78 |
| Rådhuset | 16:01 | 4.39 4.04 4.11 4.25 3.81 3.63 | 18:04 | 4.36 4.28 4.18 3.86 3.74 3.68 |
| Slottet | 16:09 | 3.83 3.41 3.52 3.32 3.61 3.88 | 18:12 | 3.58 3.11 3.67 3.88 3.33 3.52 |
| Holmenkollen | 16:16 | 3.85 4.08 4.07 3.79 3.99 3.72 | 18:19 | 3.54 3.49 3.73 4.40 5.33 5.09 |
| Åkerselva | 16:23 | 4.48 3.71 3.10 3.51 3.30 3.87 | 18:25 | 4.26 3.76 3.75 3.56 3.08 2.84 |
| Nordmarka | 16:31 | 3.92 3.89 3.41 3.99 3.14 3.48 | 18:33 | 2.92 3.64 4.01 4.10 3.29 3.13 |
| Stortinget | 16:39 | 3.56 3.94 4.03 4.18 4.27 3.93 | 18:41 | 3.66 4.30 4.05 4.00 4.13 3.76 |
| Ekeberg | 16:45 | 3.53 4.03 3.42 3.75 4.18 3.79 | 18:47 | 4.28 3.47 3.28 3.17 2.70 3.00 |
| Gamle Oslo | 16:53 | 3.05 2.90 2.67 2.86 3.15 3.52 | 18:55 | 4.29 3.65 3.86 3.68 4.07 3.28 |
| Bygdøy | 17:02 | 3.81 4.43 4.05 3.60 3.70 3.63 | 19:04 | 3.87 3.87 5.34 3.74 4.49 3.94 |
| Vigelandsparken | 17:10 | 3.69 3.89 3.60 4.31 5.01 4.74 | 19:11 | 3.83 4.80 5.06 4.91 4.80 5.45 |
| Korketrekkeren | 17:15 | 4.42 4.69 4.26 4.18 4.40 4.39 | 19:17 | 5.53 4.37 5.14 4.20 4.06 4.22 |
| Østensjøvannet | 17:22 | 4.92 3.82 3.75 3.91 4.06 4.16 | 19:23 | 4.02 4.15 4.12 3.95 3.57 4.27 |
| Bjørvika | 17:28 | 4.13 3.13 3.47 3.67 3.66 3.23 | 19:29 | 4.35 3.57 2.95 3.33 3.22 3.93 |
| Gamlebyen | 17:36 | 3.04 3.38 3.45 3.47 3.46 3.72 | 19:37 | 3.18 3.67 3.38 3.44 3.04 3.53 |
| The encore | 17:47 | 3.04 3.45 3.94 4.28 4.14 3.88 | 19:47 | 3.44 3.75 3.90 4.20 4.26 4.10 |

### The dearest stretches

| where (steps, x) | before | main | now | what of now (ms) |
|---|---:|---:|---:|---|
| Gamle Oslo, 1000 to 1200, x 1408 | 41.9 | 47.7 | 43.0 | night 7.0, lane 4.9, l.tint 3.5, sky 3.2, overlay 3.1, fall 2.7, back 2.5, things 2.3, tallsky 1.9 |
| Gamle Oslo, 800 to 1000, x 1122 | 42.2 | 42.3 | 40.2 | night 5.0, l.tint 3.5, lane 3.2, sky 3.2, fall 3.0, overlay 2.9, back 2.8, hud 2.0, tallsky 2.0 |
| Bygdøy, 2800 to 3000, x 2960 | 37.4 | 38.6 | 37.4 | fore 13.9, lane 3.3, fall 2.2, sky 2.0, overlay 1.9, things 1.9, far12 1.7, l.haze 1.5, back 1.3 |
| Bjørvika, 800 to 1000, x 1082 | 39.4 | 38.3 | 37.2 | lane 4.2, sky 3.3, l.tint 3.3, fall 2.5, far12 2.5, overlay 2.4, far20 2.0, l.haze 1.9, back 1.8 |
| Nordmarka, 1200 to 1400, x 1644 | 36.9 | 36.8 | 36.6 | night 6.2, lane 4.5, sky 3.0, overlay 2.5, fall 2.3, l.tint 2.0, tallsky 2.0, things 1.7, l.haze 1.6 |
| Nordmarka, 1000 to 1200, x 1434 | 36.5 | 38.8 | 36.3 | night 6.3, lane 4.6, sky 2.8, overlay 2.4, fall 2.4, l.tint 2.0, things 1.9, l.haze 1.7, tallsky 1.7 |
| Gamlebyen, 1200 to 1400, x 1868 | 34.3 | 37.9 | 36.2 | lane 6.2, sky 3.7, fall 2.9, tallsky 2.9, l.tint 2.7, overlay 2.5, l.haze 1.7, farworn 1.7, far12 1.6 |
| Bjørvika, 1000 to 1200, x 1248 | 39.8 | 39.3 | 35.8 | lane 4.2, l.tint 3.3, sky 3.2, fall 2.6, far12 2.4, overlay 2.4, far20 1.9, l.haze 1.9, skirt 1.6 |
| Holmenkollen, 2600 to 2800, x 3800 | 37.2 | 37.8 | 35.8 | fore 8.7, lane 3.8, fall 3.2, far20 2.5, back 2.4, overlay 2.2, far12 2.0, sky 2.0, l.haze 1.6 |
| Holmenkollen, 800 to 1000, x 1592 | 32.4 | 36.4 | 35.4 | lane 5.5, overlay 3.3, sky 2.9, far20 2.9, fall 2.6, far12 2.5, tallsky 2.1, l.haze 1.9, things 1.5 |

### What each part gives

Each part left out in turn and the rest timed, upright. This was taken at 14:33 to 14:41 on the build before the last change (all seven layers were still watched), so it shows what the parts are worth beside each other, and not the last build.

| Left out | Mean of 29 still places, ms | In play, ms more a frame |
|---|---:|---|
| nothing | 20.9 | |
| haze, tint and copy held to the box | 23.7 | not taken |
| what is beside the view is not drawn | 23.0 | Langkaia 2.6, Akershus 3.8, Holmenkollen 1.2, Nordmarka 2.0 |
| both, and the parade: main | 25.7 | |

Slottet's parade cannot be told from the rest by this. What is drawn behind him there costs 5.4 ms less than on main, on its side, and only a part of that is the parade.

## 2. Frames over 12 ms because something was made

**Missed, and not worked on.** A frame counts when it takes over 12 ms more than the frames round it and something was made in it.

| | before | main | now |
|---|---:|---:|---:|
| Upright, over 12 ms | 45 | 38 | 56 |
| of them over 16 and over 20 | 17, 6 | 12, 4 | 22, 4 |
| On its side, over 12 ms | 41 | 49 | 45 |
| of them over 16 and over 20 | 15, 6 | 19, 9 | 17, 6 |
| Upright, at the same step in both turns, each turn by itself | 32 | 27 | 34 |

The count is a loose one: main alone gave 69 upright in `before.md` and 59 this morning, and 38 now. So I read no gain in it and cannot say that there is no loss. The cuts make nothing that was not made before within a level; what is let go is made again only when he comes back two levels later.

All 56 upright are here, with the dearest thing made in each. Why each is left: its piece is made in one frame, and to make it in strips or ahead is a cut a piece, for which there was no time in this round. A time beside a piece is what it took at most, for the browser's own clearing up falls in it too. The ones worth taking first are those that come again in every timing: Slottet's palace, university and paving; Loki's portraits in the encore; the street in Gamle Oslo; Stortinget's shafts and washed walls; the quarry at Ekeberg.

| Where | ms over the frames round it | The dearest thing made in it, and its ms |
|---|---:|---|
| The encore, x 254 (step 98) | 25.0 | `loki-delighted-0 56x56 39.6` |
| Akershus, x 1608 (step 1116) | 23.6 | `id tree 22x25 591  #c2a46a,#a46a5c,#d8cbb0,#9aa7ad,#... 17.2` |
| Gamle Oslo, x 1299 (step 928) | 21.5 | `nb-street 2 33 0 0 0 32.3` |
| The encore, x 289 (step 278) | 21.0 | `loki-shout-0 56x56 27.4` |
| Stortinget, x 822 (step 520) | 19.6 | `washed first 192x118 8.1` |
| Stortinget, x 387 (step 232) | 18.6 | `st-shaft 0 9.9` |
| Slottet, x 1798 (step 1612) | 18.4 | `university 272x104 19.5` |
| Slottet, x 3223 (step 2666) | 18.3 | `palace 160x170 18.1` |
| Ekeberg, x 2105 (step 2086) | 18.2 | `ek-quarry 3 0 0 0 0 22.6` |
| Slottet, x 1241 (step 984) | 17.9 | `earth #dcd9d1 #c4c1b8 #65625b paving 2 3 0 0 0 33.9` |
| The encore, x 232 (step 1118) | 17.8 | `ff#8a7a6a3,0,5,1;#8a7a6a2,1,1,1;#6a5a4c3,1,1,1;#8a7a... 16.2` |
| Gamlebyen, x 379 (step 184) | 17.6 | `gb-stone 0 7 0 0 0 22.0` |
| Gamle Oslo, x 1460 (step 1032) | 17.4 | `back0/4 34.5` |
| Slottet, x 3267 (step 2688) | 17.0 | `far between lamp 7x32 748  #3c4a44 6.3` |
| Holmenkollen, x 1986 (step 994) | 17.0 | `id spruce 13x22 79 s #c2a46a,#a46a5c,#d8cbb0,#9aa7ad... 17.4` |
| Nordmarka, x 2189 (step 1474) | 16.8 | `backDown0/3 29.8` |
| Akershus, x 1738 (step 1184) | 16.6 | `2e#fff0cc0,0,1,1;#c23a8f0,1,1,1;#d8ff8a2,1,1,1;#c8ff... 33.0` |
| Stortinget, x 3523 (step 2902) | 16.3 | `washed third 192x86 11.5` |
| Langkaia, x 843 (step 478) | 16.2 | `net harbour 3 78x11 10.5` |
| Åkerselva, x 1626 (step 1164) | 16.2 | `2e#ff00cc2,0,1,1;#ff00cc0,0,1,1;#1a0f142,1,1,1;#1a0f... 45.9` |
| Nordmarka, x 3164 (step 1962) | 16.2 | `ff#77726a0,23,3,1;#615c553,23,14,1;#9a958c0,22,5,1;#... 28.2` |
| Nordmarka, x 3164 (step 1968) | 16.2 | `5 8 517 #ff00cc The troll Nordmarka's headliner 517x163 32.4` |
| Korketrekkeren, x 1152 (step 994) | 16.0 | `canvas 64x64` |
| Gamle Oslo, x 1124 (step 758) | 15.6 | `street lane 640x96 30.1` |
| Bygdøy, x 2828 (step 2734) | 15.6 | `bygdoy day far by-wood 56 8.2` |
| Rådhuset, x 2546 (step 2492) | 15.0 | `town hall passage  9.2` |
| Gamle Oslo, x 1148 (step 838) | 14.7 | `nb-street 1 0 2 0 0 26.3` |
| The encore, x 232 (step 1146) | 14.7 | `beam own #ffedda 0 113x99 18.9` |
| Bygdøy, x 1066 (step 840) | 14.5 | `fram  18.1` |
| Stortinget, x 2878 (step 2606) | 14.4 | `shale 3008 0 12.5` |
| Stortinget, x 182 (step 58) | 14.3 | `stortinget day far far rock 128 -256 8.3` |
| Bygdøy, x 1246 (step 1084) | 14.0 | `bygdoy day far by-wood 28 15.0` |
| Gamle Oslo, x 1115 (step 750) | 13.9 | `night's veil 235x330 28.5` |
| Bjørvika, x 1432 (step 1158) | 13.7 | `a piece's canvas 4x4 25.3` |
| Vigelandsparken, x 2574 (step 1678) | 13.6 | `ledge 3 10 19.2` |
| Slottet, x 1820 (step 1626) | 13.4 | `start1/1 34.8` |
| Ekeberg, x 1553 (step 1484) | 13.4 | `flinch1/1 37.3` |
| Akershus, x 1602 (step 1114) | 13.3 | `castle 144 18 70  12.6` |
| Bygdøy, x 2562 (step 2266) | 13.1 | `oseberg ship  8.3` |
| Korketrekkeren, x 1155 (step 996) | 13.1 | `startBack0/1 39.3` |
| Vigelandsparken, x 2746 (step 1768) | 13 | `his hair, off the tower, 60 12.1` |
| Slottet, x 663 (step 306) | 12.9 | `net harbour 3 78x18 15.3` |
| Østensjøvannet, x 1787 (step 1076) | 12.9 | `nest rock 123 14.8` |
| Akershus, x 4105 (step 3274) | 12.8 | `rock 3 35 0 0 0 16.9` |
| Rådhuset, x 1327 (step 1426) | 12.7 | `under0/1 25.8` |
| Slottet, x 1550 (step 1154) | 12.7 | `2e#c23a8f#1a0f140,0,1,1;#d2ffe61,0,1,1;#1a0f142,0,1,... 22.1` |
| Åkerselva, x 1670 (step 1186) | 12.7 | `akerselva day far ae-bank 44 14.1` |
| Bygdøy, x 940 (step 766) | 12.5 | `earth #d8c590 #b9a36d #92774e sand 0 0 6 0 3 21.8` |
| Vigelandsparken, x 2056 (step 1232) | 12.5 | `mid hedge 31x7 432  #c2a46a,#a46a5c,#d8cbb0,#9aa7ad,#... 9.8` |
| Slottet, x 631 (step 290) | 12.4 | `earth #dcd9d1 #c4c1b8 #65625b paving 1 1 0 0 3 28.3` |
| Stortinget, x 504 (step 324) | 12.4 | `st-shaft 128 16.1` |
| Korketrekkeren, x 1375 (step 1146) | 12.4 | `canvas 68x68` |
| Vigelandsparken, x 1082 (step 554) | 12.3 | `fountain giant 11 9.4` |
| Slottet, x 434 (step 184) | 12.2 | `3 1 1 0 18.6` |
| Nordmarka, x 1666 (step 1154) | 12.2 | `2e#ff7a1a#1a0f148,0,1,1;#1a0f1411,0,1,1;#ff7a1a8,1,1... 26.7` |
| Nordmarka, x 2421 (step 1590) | 12.1 | `nm-gorge 22.6` |

## 3. What a page holds

The same evening: every level by its proved way, the line's map between them, Langkaia again at the end; the browser clears up before each count.

Upright:

| after | before: canvases | MP | the tab, MB | main: canvases | MP | the tab, MB | now: canvases | MP | the tab, MB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Langkaia | 660 | 8.7 | 317 | 808 | 8.8 | 280 | 801 | 8.6 | 273 |
| Akershus | 951 | 12.1 | 452 | 1,303 | 13.4 | 461 | 1,296 | 13.2 | 467 |
| Rådhuset | 1,216 | 10.7 | 486 | 1,734 | 12.3 | 508 | 1,369 | 10.7 | 491 |
| Slottet | 1,634 | 12.2 | 658 | 2,361 | 14.7 | 693 | 1,556 | 11.9 | 622 |
| Holmenkollen | 2,002 | 13.9 | 674 | 2,722 | 17.3 | 758 | 1,637 | 12.6 | 678 |
| Åkerselva | 2,310 | 14.9 | 529 | 2,986 | 19.3 | 566 | 1,700 | 12.5 | 637 |
| Nordmarka | 2,058 | 19.8 | 714 | 4,523 | 26.1 | 826 | 2,768 | 16.8 | 719 |
| Stortinget | 2,329 | 20.7 | 718 | 4,722 | 27.0 | 785 | 2,432 | 15.7 | 664 |
| Ekeberg | 2,883 | 21.1 | 745 | 5,682 | 28.2 | 857 | 1,947 | 13.0 | 694 |
| Gamle Oslo | 4,430 | 30.3 | 802 | 5,869 | 36.4 | 988 | 3,735 | 20.7 | 800 |
| Bygdøy | 4,979 | 34.8 | 888 | 5,828 | 40.2 | 1003 | 2,446 | 21.5 | 794 |
| Vigelandsparken | 3,203 | 26.6 | 826 | 5,711 | 37.2 | 939 | 1,858 | 12.9 | 697 |
| Korketrekkeren | 3,722 | 27.6 | 875 | 6,213 | 37.0 | 1015 | 2,321 | 12.9 | 779 |
| Østensjøvannet | 4,111 | 29.6 | 889 | 6,933 | 39.2 | 987 | 2,254 | 13.4 | 741 |
| Bjørvika | 4,504 | 30.5 | 761 | 7,597 | 41.3 | 916 | 2,164 | 12.9 | 624 |
| Gamlebyen | 5,295 | 32.8 | 948 | 8,462 | 48.0 | 1123 | 2,953 | 19.1 | 830 |
| The encore | 5,756 | 36.5 | 934 | 8,895 | 50.3 | 1104 | 2,445 | 20.4 | 813 |
| Langkaia again | 5,746 | 35.2 | 923 | 8,302 | 48.1 | 1036 | 1,268 | 12.4 | 682 |

Main and now were run after one another at 19:51 and 20:04 (load average before them 1.44 and 1.41), before in the night; main held as many canvases as in the night, after every level.

On its side, after the encore and after Langkaia again (taken in the morning, now by the build before the last change, which changes nothing in when a canvas goes):

| after | before: canvases | MP | the tab, MB | main: canvases | MP | the tab, MB | now: canvases | MP | the tab, MB |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| The encore | 5,169 | 34.2 | 851 | 8,372 | 46.1 | 1058 | 2,353 | 15.8 | 783 |
| Langkaia again | 5,146 | 33.0 | 831 | 7,787 | 44.4 | 1037 | 1,228 | 11.8 | 708 |

**Canvases added:** none.

**What is left in it, and mended by nobody:** of the tab's own memory 164 to 205 MB is one picture, the coin beside the count: its background is an SVG five by five units large, and Firefox unpacks it at 6,400 x 6,400. It was so before the dressing too. I did not find out why it does so, and do not know whether Safari does.

## 4. The same pictures

main against this branch, the last commit with code. "Same" is every pixel of every canvas.

| What | How many | Same |
|---|---:|---:|
| The 86 places, upright, and on its side | 172 | 172 |
| The same with `&undressed` | 172 | 172 |
| The same with `&reduced` | 172 | 172 |
| The same at the ladder's lowest rung, `&quality=0` | 172 | 172 |
| **Along the whole route of every level,** all seventeen on one page as he plays them and Langkaia once more at the end: every 60th step, and every 10th for a hundred steps after each flag, upright | 2,092 | 2,078 |
| the same on its side | 2,092 | 2,077 |
| **Every level twice on one page,** the whole line and then the whole line again, so that each comes back long after its pictures were let go; the clock held; upright (by the build before the last change, which changes nothing in when a picture goes) | 3,953 | 3,953 |

**The 29 that differ are all Gamle Oslo's sky,** and it differs from itself: his northern lights there are made in the time a frame has left over (`performance.now`, order 136), so what has been made by a given step depends on the clock. Main against main, played twice, differs in 30 of its 135 pictures. With the clock held still both builds make the same: 135 of 135 both ways up, with the three levels before it on the same page (590 of 590), and in the twice-played line above. So nothing of this is mine, but I cannot say it of a clock that runs.

**Langkaia the last time is not Langkaia the first time, on main either.** Played twice on end on main it differs from itself in 11 of 107 pictures, and at the end of an evening in nearly all: a level that has been cleared shows it. What can be asked is that main and this branch are alike the last time too, and they are: 107 of 107, both ways up.

## 5. What was done

| | Cut | Where | To undo |
|---|---|---|---|
| 1 | **Everything painted stands on a shelf, and one place lets it go:** what he saw in neither of the last two levels goes when he comes into the next ([ADR 0125](../../../../../docs/adr/0125-a-levels-own-pictures-go.md)). A test finds a `Map` of canvases outside it, and a canvas held in a constant | `alive/shelf.ts`, `into` and `tidy` in `render/feel.ts` | `into` made to do nothing |
| 2 | **A canvas knows where it is drawn on:** haze, tint and copy go there and no further on every layer but the two farthest, and what falls wholly beside the view is not drawn ([ADR 0126](../../../../../docs/adr/0126-a-canvas-knows-where-it-is-drawn-on.md)) | `alive/drawnon.ts`, `render/light.ts`, `alive/falling.ts` | the block `if (kit !== watched)` in `render/light.ts` |
| 3 | **Slottet's parade is drawn where he sees it** | `parade` in `levels/slottet.ts` | take the `seen(x - 8, x + 40)` out of its loop |
| 4 | **Order 141's marked boxes taken out,** 79 lines: every canvas knows it now | `alive/dressed.ts`, two levels | revert the commit |
| 5 | **Part 3:** every number in the play is a number, asked along every route | `game/bot.ts`, `game/numbers.test.ts` | revert the commit |

The kit has three opt-ins that the viking page alone sets, `STAMPS.kept`, `SHEETS.now` and `WATCHED.fill`, and `Stage` names its spare canvas.

## 6. Tried, and not kept

All of these gave the same pixels in the short list of pictures (29 places, both ways up). They went because they gave nothing, or less than one run differs from the next.

| Tried | On a bench | In the game |
|---|---|---|
| Only the box that was drawn on is wiped | less | **dearer**: the canvas of the words +1.4 ms a frame, the sky's +0.5 (Langkaia, one run, broken off). The likeliest reason: a canvas that has been shown must be copied whole before a part of it is wiped. I did not read it in Firefox's source |
| A veil over everything (a gift's moment, a fade) blended only in the box, and laid *under* the nothing round it | 24 ms to 10 | nothing: 29.9 and 30.1 ms at Holmenkollen. There is always something at both ends of the view, and one box round it is the view |
| The sky's colours kept on a canvas while the horizon stands still | 1.0 ms to 0.2 | 0.3 ms on the mean of four levels, 0.18 dearer in one of them. It asked for a hook in the kit and a canvas |
| The strokes of a flag's ring that are past the view left out | 0.1 to 0.3 a stroke | nothing: 1.15 and 1.21 ms while a ring goes |
| The canvas of the words watched too | | 0.05 to 0.4 ms |
| The two farthest layers watched too | | the farthest was **dearer** in fifteen levels of seventeen both ways up: 0.5 ms on the mean upright, 1.0 on its side, 3.6 at Ekeberg there. Hills right across the view in single columns (2,234 rectangles in one frame at Ekeberg), each of them noted and none of them beside it |
| Far pieces asked for by name first | | nothing |

**Nothing was found that would have been worth a pixel,** so there is none to show.

## 7. Measures

On the last commit with code, `3fa169a3`; the build checked here is the one the pictures and the times were taken of.

| What | Asked | Is |
|---|---|---|
| The viking suite | green | 1,441 of 1,441, 105 files of 105, in 375 s |
| the same with `REACH=classic` | green | 1,441 of 1,441 |
| the same with `TYPE=system` | green | 1,434 of 1,441 in groups; the seven are `debug.test.ts`, which pass by themselves (7 of 7). See below |
| pixelkit, maze, landing | green | 241, 269 and 18, none fails |
| The mirrored walk | 34 of 34 | 34 of 34 |
| `tsc` in each app, the kit, and viking's tools | clean | clean |
| The root build | builds | builds |
| The 51 run files, and the ghosts | byte-identical | 51 of 51, and identical |
| The front page | 28 of 28 | 28 of 28 |
| The first script, gzipped | main's + 300 bytes | 53,520 bytes, main's 53,464: + 56 |
| The suite's time | at most main's | main's was not taken: not answered |

**The seven are not this round's.** `src/game/settings.test.ts` leaves `localStorage` so that nothing can be put in its place, and `src/debug.test.ts` run after it in the same process then fails seven of its tests. On main the same two files in that order fail the same seven, with and without `TYPE=system`. My way of running the suite in groups happened to put them so; `bun test` by itself takes `debug.test.ts` first. Not mended.

## 8. Departures

- **The cuts were drafted while the clock of part 0 ran** (said in `before.md`): they were not committed before the plan was, and no time of any of them had been taken.
- **The code changed after the first end measures.** They showed the farthest layer dearer than on main on its side, so the two farthest layers are watched no more, and all times above, the short lists of pictures and the whole routes were taken again on the last build. Of the build before it are only: "What each part gives", the evening on its side, and the line played twice on one page.
- **Runs taken after 14:46 beside another session's browsers were thrown away,** none of them is here.
- **What the line's map costs, and the suite's time against main's, were not timed again** on the last build.

## 9. Not checked

- **No phone and no Safari.** What is said here is said of Firefox on a Pi, where the processor paints. A phone's graphics chip hazes a whole canvas for next to nothing; there the drawing that is left out counts and the haze hardly does. That a canvas made one pixel large gives its memory back at once is what WebKit's own pages say, not something I have seen.
- **No frame of the game's own running loop was looked at.** The pictures are of the game stepped by hand.
