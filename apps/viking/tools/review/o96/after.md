# Order 96: a sky never empty (after)

The hand-back of the order 96 implementer, on the branch `sky` from origin/main 88ea823. Before: `before.md` (how everything was
counted, and what there was). The aspects and the score proposed: `aspects.md`. The decision: ADR 0078. The tools and their outputs:
`~/.cache/claude-scratch-larshansen/o96/` (`bin/`, `work/`), the pictures in `shots/`. Every share here is counted in bun from the
upright frame as `render/upright.test.ts` composes it, or from pictures of the builds stepped by hand in headless Firefox; nobody has
seen any of it move.

## 1. Each item

1. **The upright sky (#256): done.** Every level's tall sky holds more than a gradient, by day and after dark, as `COLOUR.md` gives
   its hour and weather (part 2): high thin cloud in bands, low cloud lying along the far ridge's foot, the moon's soft halo, gulls
   by the sea and the river, the contrail crossing slowly, and under Holmenkollen's grey cover its bellies and seam. By the test's
   count (the order's measure) every level's plain rows over his head are 25.0 % of the screen or under under every sky (Gamlebyen by
   day 36.7 % and at evening 30.9 % before), and the upright test now holds 30 % by day, at its own hour and at night. The order's
   58 % and 39 % were order 82's picture count at a pixel ratio of 1 (`before.md`); on today's view the test's count gave 25.0 and 24.8
   for Gamlebyen and Østensjøvannet at night before, 21.1 and 23.5 after. The stricter eye's count (order 81's rule, added to
   `render/uprightframe.ts` and printed by the test) went down in every level but Holmenkollen at night (26.3 → 27.0) and the
   underground Stortinget; it is 30 % or over only at night at Slottet (30.0), Østensjøvannet (30.4) and Stortinget (34.8, its
   station's roof). A sky-share figure of the eye's is not held by any test.
2. **The kit's snow over the read stretch (#289): done.** On the viking page the kit's flakes keep off what the near motes keep off
   (thinned over 14 px round it, each at its own distance), opt-in in feel's file; the kit and the front page are unchanged. The frame
   walk's `airFaults` counts the kit's snow where a level snows and finds none; along the classic routes upright the snow met what he
   reads in every frame before (part 3).
3. **Order 86's loose ends (#290): done.**
   1. *Akershus's mid-ground pops*: none now (11 → 0; 19 → 0 over the game), as much hidden as before in every level; held by
      `fore.test.ts` (part 4).
   2. *`starSheet`, `flakeSheet`, `seeded(53)`*: none bunches (`before.md`); left unhashed, as the order says to hash only if they
      bunch. The one bias is Lehmer's first draw at an edge (x 0, y 2, offset 0).
   3. *The Østensjøvannet band piece*: looked at upright at its start, middle and by day (`work/ov-band.png`). The rock and the reeds on
      the near bank are the darkest shapes on a dark bank (the rock's mean luma 39 to 52 against the bank's 50 to 60, its darkest 23 to
      30; him and the figures 150 and over), under the pad's buttons. They read as near ground to me and do not pull the eye from him:
      left where they are.
   4. *What moves in a second*: counted in all sixteen levels and the encore, upright and on its side, before and after (part 4).
   The sheep's seeds are left alone.

## 2. Each level's plain share, before and after, and what its sky holds

The test's count (rows over his head with detail on under 1 % of the row, as a share of the screen under the bar; the most over five
places of the route at 390 x 844 and 360 x 640), before → after, %:

| Level | its own hour | by day | at evening | at twilight | at night | the most, the test / the eye |
|---|---|---|---|---|---|---|
| Langkaia | 18.7 → 15.4 | 23.5 → 18.0 | 20.2 → 15.7 | 15.2 → 11.3 | 18.7 → 15.4 | 23.5 → 18.0 / 28.7 → 25.7 |
| Akershus | 22.8 → 19.3 | 22.8 → 19.3 | 17.0 → 13.5 | 14.8 → 11.7 | 20.4 → 16.7 | 22.8 → 19.3 / 25.2 → 23.0 |
| Rådhuset | 17.2 → 15.7 | 17.2 → 15.7 | 22.8 → 21.4 | 16.9 → 16.6 | 15.7 → 14.8 | 22.8 → 21.4 / 14.3 → 12.6 |
| Slottet | 21.7 → 17.8 | 21.7 → 17.8 | 22.0 → 17.0 | 20.5 → 16.9 | 24.0 → 22.3 | 24.0 → 22.3 / 31.1 → 30.0 |
| Holmenkollen | 19.6 → 18.7 | 19.6 → 18.7 | 18.0 → 17.4 | 15.4 → 14.8 | 19.1 → 16.5 | 19.6 → 18.7 / 26.3 → 27.0 |
| Akerselva | 15.4 → 11.3 | 15.4 → 11.3 | 16.1 → 12.0 | 13.7 → 9.8 | 17.4 → 15.4 | 17.4 → 15.4 / 26.3 → 24.6 |
| Nordmarka | 14.1 → 7.8 | 21.1 → 12.4 | 18.0 → 9.3 | 14.1 → 7.8 | 12.4 → 12.6 | 21.1 → 12.6 / 21.3 → 17.4 |
| Stortinget | 1.8 → 1.8 | 1.8 → 1.8 | 1.8 → 1.8 | 1.8 → 1.8 | 24.3 → 24.3 | 24.3 → 24.3 / 34.8 → 34.8 |
| Ekeberg | 24.3 → 21.5 | 25.4 → 22.6 | 24.3 → 21.5 | 18.3 → 17.2 | 17.0 → 17.0 | 25.4 → 22.6 / 24.6 → 22.8 |
| Gamle Oslo | 14.8 → 11.1 | 25.2 → 13.3 | 20.2 → 10.4 | 14.6 → 7.8 | 14.8 → 11.1 | 25.2 → 13.3 / 25.2 → 19.6 |
| Bygdøy | 21.1 → 15.9 | 21.1 → 15.9 | 19.8 → 15.0 | 18.9 → 16.1 | 22.6 → 20.0 | 22.6 → 20.0 / 30.2 → 28.0 |
| Vigelandsparken | 16.3 → 13.7 | 16.3 → 13.7 | 18.7 → 13.3 | 16.1 → 12.2 | 23.3 → 19.6 | 23.3 → 19.6 / 28.3 → 26.3 |
| Korketrekkeren | 15.0 → 12.8 | 13.0 → 11.3 | 15.0 → 12.8 | 10.4 → 9.3 | 13.3 → 13.0 | 15.0 → 13.0 / 20.0 → 20.0 |
| Østensjøvannet | 21.7 → 18.9 | 28.9 → 25.0 | 27.6 → 24.1 | 21.7 → 18.9 | 24.8 → 23.5 | 28.9 → 25.0 / 32.0 → 30.4 |
| Bjørvika | 15.9 → 11.3 | 15.0 → 10.7 | 15.9 → 11.3 | 11.1 → 8.0 | 11.1 → 8.3 | 15.9 → 11.3 / 20.5 → 18.4 |
| Gamlebyen | 25.0 → 21.1 | 36.7 → 18.7 | 30.9 → 16.7 | 25.0 → 13.9 | 25.0 → 21.1 | 36.7 → 21.1 / 36.3 → 27.0 |
| the encore | 10.7 → 9.8 | 9.8 → 8.0 | 10.7 → 9.8 | 7.2 → 6.1 | 7.8 → 7.8 | 10.7 → 9.8 / 12.4 → 12.2 |

The eye's count (a row empty when 97 % of it lies within 10 of its median), before → after, %:

| Level | its own hour | by day | at evening | at twilight | at night |
|---|---|---|---|---|---|
| Langkaia | 28.7 → 25.7 | 25.0 → 20.7 | 24.1 → 19.1 | 21.1 → 17.6 | 28.7 → 25.7 |
| Akershus | 25.2 → 22.2 | 25.2 → 22.2 | 18.7 → 15.7 | 18.3 → 15.2 | 25.2 → 23.0 |
| Rådhuset | 13.6 → 10.7 | 13.6 → 10.7 | 14.3 → 12.6 | 12.4 → 11.7 | 13.3 → 10.7 |
| Slottet | 24.0 → 20.4 | 24.0 → 20.4 | 24.9 → 20.7 | 24.6 → 22.3 | 31.1 → 30.0 |
| Holmenkollen | 22.8 → 22.4 | 22.8 → 22.4 | 20.7 → 17.6 | 17.2 → 16.7 | 26.3 → 27.0 |
| Akerselva | 18.9 → 15.0 | 18.9 → 15.0 | 19.1 → 15.4 | 18.5 → 14.8 | 26.3 → 24.6 |
| Nordmarka | 18.7 → 9.8 | 21.3 → 12.0 | 21.3 → 11.7 | 18.7 → 9.8 | 18.3 → 17.4 |
| Stortinget | 10.0 → 10.0 | 10.0 → 10.0 | 26.7 → 26.7 | 26.7 → 26.7 | 34.8 → 34.8 |
| Ekeberg | 24.6 → 22.0 | 24.6 → 22.0 | 24.6 → 22.0 | 21.3 → 20.2 | 22.8 → 22.8 |
| Gamle Oslo | 23.9 → 19.6 | 25.2 → 14.6 | 25.2 → 13.9 | 22.0 → 11.7 | 23.9 → 19.6 |
| Bygdøy | 23.9 → 18.5 | 23.9 → 18.5 | 23.7 → 18.0 | 22.6 → 18.7 | 30.2 → 28.0 |
| Vigelandsparken | 18.3 → 16.5 | 18.3 → 16.5 | 16.9 → 12.6 | 13.7 → 11.6 | 28.3 → 26.3 |
| Korketrekkeren | 17.6 → 15.7 | 14.6 → 12.8 | 17.6 → 15.7 | 12.8 → 11.1 | 20.0 → 20.0 |
| Østensjøvannet | 27.0 → 23.9 | 30.9 → 27.8 | 30.9 → 27.8 | 27.0 → 23.9 | 32.0 → 30.4 |
| Bjørvika | 18.9 → 15.2 | 16.9 → 13.4 | 18.9 → 15.2 | 18.4 → 14.8 | 20.5 → 18.4 |
| Gamlebyen | 33.3 → 27.0 | 36.3 → 18.5 | 36.3 → 16.7 | 32.8 → 17.4 | 33.3 → 27.0 |
| the encore | 12.4 → 11.5 | 9.8 → 8.3 | 12.4 → 11.5 | 8.0 → 6.5 | 12.2 → 12.2 |

What each sky now holds is `COLOUR.md`'s "What each tall sky holds" (a row a level: what order 96 added, what was there). In short:
high thin cloud everywhere but Rådhuset (rain) and Holmenkollen (its cover), and never at night; low cloud along the ridge in every
level with a ridge (after dark lit from under by the town where it has a glow: Langkaia, Rådhuset, Ekeberg, Gamle Oslo, Bjørvika,
Gamlebyen); the moon's halo after dark wherever the kit's moon shows; gulls at Langkaia, Akershus, Akerselva, Bygdøy and Bjørvika; a
plane's light after dusk added at Langkaia, Ekeberg, Gamle Oslo, Korketrekkeren and Bjørvika; fair-weather clouds added by day and at
twilight at Nordmarka, Gamle Oslo and Gamlebyen; the cover's bellies at Holmenkollen.

Where the plain rows were (marked row by row, `bin/skypng.ts MARK=1`): most in a band between the far ridge's foot and the far view, in
every level alike; the low cloud lies there now. What is left at night is mostly that band where no town's glow lights the low cloud
(Østensjøvannet, Bygdøy and Slottet at night are not their own hours) and the gaps between the thin clouds near the bar.

## 3. The kit's snow over what he reads, before and after

`bin/snowcount.ts`: the classic route of each level where the kit's snow falls, on an upright iPhone (235 x 508 art px, him a third
across and two thirds down), every third step, the frame walk's `airFaults` with the kit's snow (each flake a mote one row tall)
against what he must read (the stretch he reads, every enemy with room for its tell, what is thrown, pickups, the rune, the
bracteate, the cheese), with nothing kept off (before) and as the page keeps it off (after):

| Level (sky) | Frames | Before: frames with a flake over it | Flake-and-box meetings | After |
|---|---|---|---|---|
| Holmenkollen (its winter day) | 882 | 882 (100 %) | 11,014 (12.5 a frame) | none |
| Gamle Oslo (its winter night) | 1,663 | 1,663 (100 %) | 18,472 (11.1 a frame) | none |
| Langkaia (under a winter sky) | 1,230 | 1,230 (100 %) | 14,080 (11.4 a frame) | none |

The frame walk (`game/frame.test.ts` through `walkLevel`) now asks it every third step on every screen of these three levels' classic
walks, and `air.test.ts` plants the fault (the kit's flakes with nothing kept off are found at Holmenkollen and Gamle Oslo; kept off,
none, with more than 70 % of the flakes still falling). The snow thins over 14 px round what he reads, each flake going at its own
distance (the kit draws them all in one colour, so none can fade); the snow behind the lane (order 58) still falls behind him.

## 4. Measures

**The mid-ground's pops** (#290; `bin/pops.ts`, order 86's `depthnums.ts`: widths 240 and 420, 196 tall, the camera stepping 6 px; a
pop is a piece wholly in view whose shown height changes by half its height or more in one step; hidden, a piece not shown at all;
sunk in part, shown but not whole). Pops 19 → 0 in the game: Akershus 11 → 0, Holmenkollen 3 → 0, Gamle Oslo 3 → 0, Akerselva 1 → 0,
Bjørvika 1 → 0. Hidden as before within a point (Akershus 32 → 31 %, Stortinget 38 → 37, the rest the same). Sunk in part as before
but where the pops were (Akershus 6.9 → 9.5 %, Gamle Oslo 13.1 → 14.0, Holmenkollen 5.5 → 5.2, Bjørvika 7.7 → 7.4; the rest within
0.1). `work/pops-main.txt`, `work/pops-after.txt`; the strips `shots/sheets/4-akershus-where-the-street-steps.png` (before: the wall by
the step stands whole, then is gone in one step; after: it sinks into its bank over four steps).

**What moves in a second** (#290 item 4; `bin/moved.py`): each level's middle at steps 600 and 660 (a second apart, the camera held,
him standing), the share of the picture under the bar whose pixels change, %, before → after:

| Level | Upright: all | its upper half (the tall sky) | On its side: all |
|---|---|---|---|
| Langkaia | 1.00 → 1.12 | 0.73 → 0.77 | 2.08 → 2.08 |
| Akershus | 0.34 → 0.40 | 0.50 → 0.61 | 0.84 → 0.84 |
| Rådhuset | 8.60 → 8.67 | 4.13 → 4.17 | 4.13 → 4.13 |
| Slottet | 3.70 → 3.70 | 1.22 → 1.22 | 10.59 → 10.59 |
| Holmenkollen | 0.63 → 0.78 | 0.80 → 1.07 | 0.71 → 0.63 |
| Akerselva | 0.70 → 0.70 | 0.83 → 0.83 | 0.75 → 0.75 |
| Nordmarka | 1.25 → 1.22 | 0.39 → 0.34 | 1.91 → 1.91 |
| Stortinget | 11.83 → 11.83 | 7.40 → 7.40 | 6.50 → 6.50 |
| Ekeberg | 1.37 → 1.41 | 1.80 → 1.83 | 5.24 → 5.24 |
| Gamle Oslo | 4.96 → 5.19 | 1.10 → 1.43 | 1.75 → 1.67 |
| Bygdøy | 0.59 → 0.76 | 0.38 → 0.57 | 1.18 → 1.18 |
| Vigelandsparken | 0.38 → 0.51 | 0.70 → 0.92 | 1.52 → 1.52 |
| Korketrekkeren | 37.85 → 38.20 | 10.48 → 10.96 | 73.43 → 73.43 |
| Østensjøvannet | 1.21 → 1.21 | 1.41 → 1.40 | 2.10 → 2.10 |
| Bjørvika | 0.17 → 0.27 | 0.31 → 0.50 | 1.19 → 1.19 |
| Gamlebyen | 1.17 → 1.02 | 2.12 → 1.82 | 4.19 → 4.19 |
| the encore | 0.68 → 0.67 | 1.31 → 1.29 | 0.35 → 0.35 |

Upright the tall sky moves a little more in ten levels (from a few hundredths to a third of a point of the screen, half a point on the
sledge run: gulls, low cloud, the cover's bellies, the crossing contrail), never much; on its side nothing changes but the snow thinned
round him (Holmenkollen, Gamle Oslo). The far things are slow by design: high thin cloud drifts about 0.2 art px a second of its own,
low cloud 0.3 to 0.4, the contrail 2, so in a second the cloud hardly moves a pixel. Korketrekkeren is the sledge run (the
view moves with him), Stortinget the trains, Rådhuset the rain, Slottet the crowd. Where nothing new moves in a second (Akerselva,
Slottet, the encore) the gulls were out of view at that place or the level has none. Gamlebyen and Nordmarka a little less: the low
cloud lies in front of part of what moved behind it (at Gamlebyen a band of rows near the horizon, 423 to 433 of 844, moved less and
the rows just under it more).

**Order 51's walk** (`bin/walk.sh`: every level every 22 columns, by day and under its own sky, the iPhone upright, from origin/main's
build and the branch's; `bin/walkdiff.py`, `bin/walklow.py`, `work/walkdiff.txt`): 380 pictures, 33 byte-identical (all 26 of
Stortinget, under the street; four of Bjørvika's and three of Bygdøy's, where nothing new was in view), 347 changed. Every change lies in the tall
sky (screen rows 135 to 534 of 844) but these, each as the order allows:
- Akershus at column 132, both skies: the mid-ground's tower by the street's step stands a little taller (846 px, rows 757 to 825):
  the pops' mend easing it there.
- Holmenkollen and Gamle Oslo under their own skies: 20 to 136 px of snow round him gone (rows 540 to 778): the snow kept off.
- Gamlebyen under its own sky, columns 154 to 264: 8 to 52 px of stars low behind the town moved: the level's new `seed: 13` (for its
  added fair-weather clouds) also places its stars; Gamle Oslo (`seed: 11`) and Nordmarka (`seed: 10`) likewise, higher up.

**The rules and the gates** (on the final code, a04bde8 with the docs after it; one heavy job at a time, `bin/measures96.sh`):

| Measure | Result |
|---|---|
| `bun test` in apps/viking | 953 pass, 0 fail (318.1 s); with `REACH=classic` 953 pass, 0 fail (322.2 s) |
| The suite's time against origin/main's in the same hour | origin/main 952 pass, 0 fail in 311.3 s at 09:53; the branch 318.1 s at 09:59: +6.8 s (at most 15) |
| `bun test` in packages/pixelkit, packages/maze, apps/landing, apps/qr | 223, 269, 18 and 23 pass, 0 fail; pixelkit with `REACH=classic` 223 pass, 0 fail |
| `tsc --noEmit` (the workspace's 5.9.3) | clean inside each of pixelkit, maze, landing, iron-maze and viking, and from the root with `-p` each; inside qr and portfolio clean |
| `bun run build` from the root | every app exits 0 |
| The first script, gzipped | 59,437 bytes (59,398 before; at most 59,700). Feel's file +1.82 kB (102.11 → 103.93), each level's file +0.02 to +0.03, 35 of 54 files unchanged (`work/chunks.txt`) |
| The run files | classic, snappy and snappy's own routes: 51 of 51 byte-identical to order 95's (origin/main's play code); the maze's runs the same but for the path they name, its ghosts the same (07b7a1800948), origin/main's ghosts replayed the same |
| The front page | 28 of 28 pictures byte-identical |
| `hear.ts --check` | exit 0; nothing at −1 dBFS or over |
| `airFaults` | the kit's snow: none along the three snowy levels' classic walks in the frame walk (part 3); every frame before |
| `tools/links.ts` | 200 addresses in two parts (`--only`, as it takes longer than its 20 minutes): 196 came up as named; the four that did not were this order's in `for-lars.md` (Bygdøy at x 2113 is over water and needs `y=280`; the encore at x 960 is where he falls, now x 600); mended, those and their neighbours (101 to 108) 8 of 8; `--form` 200 addresses, 0 faults |
| Frame time at the 15 heaviest places (order 86's list, `work/places-heavy.tsv`), before and after in turn, three runs each | upright 38.66 → 38.84 ms (+0.4 %), the ten heaviest +0.1 %, the five heaviest (Nordmarka) 57.17 → 57.17; on its side 38.29 → 37.93 (−0.9 %), the ten heaviest −1.1 %. One run to the next differs by up to 3.6 %; the first two runs alone gave +2.1 % upright, so a third was run (`work/perf-summary3.txt`). Upright the page copies 3 to 7 more pieces a frame; on its side it draws 23 to 28 fewer rectangles where it snows (fewer flakes) and is otherwise the same |
| Reduced motion | the cirrus, the low cloud, the bellies and the gulls stand still (`across` and the gulls' clock take 0 under `view.reduced`); the wing beat is off |
| Nothing faster than 3 Hz | the gulls' wing beat: 2.5 a second, for 0.4 s in each 3.7; nothing else new blinks (the plane's light was there before; it is only added to five more skies) |

## 5. Pictures

Under `~/.cache/claude-scratch-larshansen/o96/shots/`: `before/` (origin/main's build) and `after/` (the branch's final build), each
with `places/` (every level upright on the iPhone, 390 x 844 at 3, at its middle under its own hour, by day and at night, and its start;
Holmenkollen and Gamle Oslo in the snow at steps 600, 660 and 720), `move/` and `moveside/` (each level's middle a second apart, upright
and on its side). The sheets, in `shots/sheets/`; the first five to look at:

1. `sheets/2-the-five-larger.png`: Gamlebyen and Østensjøvannet at night, Bygdøy, Holmenkollen and the encore by day, before and after,
   at the phone's size (390 px a picture).
2. `sheets/1-every-level-own-hour.png`: every level upright under its own hour, before (top row) and after (bottom), small.
3. `sheets/3-snow-over-the-read-zone.png`: Holmenkollen and Gamle Oslo in the snow round him, three moments each, before and after.
4. `sheets/4-akershus-where-the-street-steps.png`: Akershus's mid-ground at the step, ten 6 px steps of the camera, before and after
   (drawn in bun as the page draws it; the bank laid back where the page clips a sinking piece).
5. `sheets/5-the-tall-sky-alone.png`: the tall sky alone in every level under its own hour (Langkaia by day), as the upright test
   composes it, before and after, in bun (each art pixel one pixel). And `work/cmp4.png`: Gamlebyen and Østensjøvannet's empty rows
   marked in red at the left edge, from a first try (the band between the ridge's foot and the far view, where the low cloud now lies).

`shots/after-v1/` is a first after build whose mid-ground mend was dropped (part 8); not to be looked at.

## 6. For Lars: what only a person can judge

- Whether the sky over him reads as alive and quiet on the phone upright, or as busy: nobody has seen any of it move. The five places
  are in `for-lars.md` ("A sky never empty (96)"), each new and with `&tall=0`.
- Whether the gulls, wheeling slowly with a wing beat now and then, catch the eye away from him at Bygdøy and the harbours.
- Whether the snow at Holmenkollen and Gamle Oslo looks thinned round him or cut out round him (14 px of thinning; each flake goes at
  its own distance).
- Whether the low cloud along the far hills reads as cloud, or as a stripe, at Gamlebyen and Gamle Oslo after dark (lit from under by
  the town), and at Østensjøvannet (only touched by the moon).
- Whether the moon's halo at Østensjøvannet and Gamlebyen is soft enough, or should go.
- Whether the cover's bellies at Holmenkollen read as the cloud's underside or as lines.

## 7. Undo, each in one line

- The whole order's drawing: `TALL96.on = false` in `apps/viking/src/alive/upright.ts` (or `?debug&tall=0` to look): the tall sky and
  the kit's snow as they were.
- One level's new sky: take `cirrus`, `low`, `gulls`, `horizon` (and the added `plane`, `near`, `seed`) out of its `skyBand` call.
- The snow alone: take `snow: feel?.snow(o.snow, p) ?? o.snow,` out of the page's `drawOverlay` call in `main.ts`.
- The mid-ground's pops: `clearance` in `alive/midground.ts` back to its order 86 body (drop the `!flat` branch, `near` and `refused`).
- The 30 % rule: `PLAIN_SKY` and its line in `render/upright.test.ts`; the night measured over his head: `night` in `flats`.
- The snow in the frame walk: `snowy` in `walkLevel` and the `snow` argument of `airFaults` (`game/framewalk.ts`).
- Or revert the order 96 commits on `sky`; nothing of play changes either way.

## 8. Departures, doubts, found and not fixed (one line each, with where)

- Departure: the order's 58 % and 39 % were order 82's picture count; by the test's count (the order's measure) only Gamlebyen by day (36.7) and at evening (30.9) were over 30 before (`before.md`).
- Departure: the 30 % is held on the test's count only; the eye's count is printed beside it and held by nothing (`render/upright.test.ts`).
- Departure: the pops' mend is not behind `TALL96` (`alive/midground.ts`); `?debug&tall=0` shows the old sky and snow over the new mid-ground.
- Departure: the first pops commit (0064326, rows x 2) sank pieces just over a flat street (the encore 0 → 46 % of the time); a04bde8 replaces it. Squash on merge if wanted.
- Doubt: the eye's count at night stays 30 % or over at Slottet (30.0), Østensjøvannet (30.4) and Stortinget (34.8, its station roof); Holmenkollen at night rose 26.3 → 27.0 (likely the low cloud's flat body over the ridge's detail; not proven) (`work/after-table.md`).
- Doubt: the gulls' body by day is the kit's cloud white (#f4f4ef), lighter than his lightest pixels; five pixels, wheeling at about 5 px a second, the wing beat 2.5 times a second for 0.4 s in 3.7 (`skyBand`, `alive/upright.ts`).
- Doubt: the snow is thinned by dropping flakes, not fading them (the kit draws every flake in one colour), so its edge round him may read as a hole (`snowOff`, `alive/air.ts`).
- Doubt: Gamlebyen's low cloud lies across the foot of its aurora curtains; COLOUR.md's aurora is unchanged but its foot is cut (`levels/gamlebyen.ts`, `low: 2`).
- Doubt: Korketrekkeren's "moves in a second" (38 % upright, 73 % on its side) is the sledge run's moving view, not the sky; it says nothing about the far layers there (`bin/moved.py`).
- Found, not fixed: at night the ground under his feet is plain in many rows where the night is not the level's own hour: Rådhuset 36.2 % of the screen, Østensjøvannet's held under-share 24.6 % (the night is measured over his head only, `flats` in `render/uprightframe.ts`).
- Found, not fixed: the seeded streams' one bias, Lehmer's first draw at an edge (x 0, y 2, offset 0); none bunches, so left unhashed (`starSheet`, `flakeSheet`, `seeded(53)`; `before.md`).
- Found, not fixed: `tools/links.ts` takes longer than its 20-minute limit over its 200 addresses; run here in two parts with `--only` (the tool's limit unchanged).
- Departure: Gamlebyen, Gamle Oslo and Nordmarka got a `seed` (13, 11, 10) for their added fair-weather clouds; it also places their stars, so after dark their stars stand elsewhere than before (`levels/*.ts`, `skyBand`).
- Departure: a third frame-time pair was run (about three minutes) as the first two runs differed by 3.6 % from each other and gave +2.1 % upright (`work/perf-summary3.txt`).
- Departure: two of `for-lars.md`'s order 96 links were mended after the links run (Bygdøy's needed `y=280`; the encore's x 960 → 600) and checked again, 8 of 8 (`docs/games/handbook/for-lars.md`).
- Doubt: the encore's picture in `sheets/2-the-five-larger.png` is at x 960, where he is in the air at the screen's right edge; the sky is what it shows (`work/places.tsv`).

## 9. The branch, the commits, and what is left running

The branch `sky`, from origin/main 88ea823 (order 95 merged); not pushed, no pull request, nothing merged or deleted, nothing on main.
Lars's `post/` untouched and uncommitted. The commits, oldest first:

- a019ca3 Order 96: a sky never empty (the order, the lead's)
- b73893e Order 96: the upright sky never empty (#256)
- 5a31efe Order 96: the kit's snow kept off what he reads (#289)
- 0064326 Order 96: no mid-ground pops where the street steps (#290) (the first mend, replaced by a04bde8)
- 19c4776 Order 96: docs: ADR 0078, before.md, COLOUR.md's skies, the handover, the handbook
- a04bde8 Order 96: the mid-ground eases by its own travel where the street steps (#290)
- e593290 Order 96: docs: the pops in ADR 0078 and the handover; after.md and aspects.md begun
- and the last: after.md finished, the handover's and ADR 0078's undo lines, for-lars's two links.

Nothing of this order's is left running: no preview on 5184 to 5189, no headless Firefox, no `/tmp/tmp-*.xpi`.
