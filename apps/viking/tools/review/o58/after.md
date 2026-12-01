# Order 58: the upright leftovers: what was done

Built on branch `upright-leftovers` from `origin/main` at `9f49e9b` (after order 57, PR #105). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement or word. Drawing only, one test extended, and the page's one call to feel's
backdrop hook handing it the view (`v`) where it handed the view's clock (`v.t`).

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o58/`: `shots/handback/` (each thing before and after,
in place as a phone shows it, and four times a crop of it), `shots/before/` and `shots/after/` (the look-first addresses and the extra ones at
390 x 844 and 360 x 640 from origin/main's build and the final one), `shots/side-main/` and `shots/side-wip/` (on its side, 844 x 390, both
builds), `shots/final/` (Østensjøvannet, Gamlebyen and 24 controls from the final build), `shots/busy-main/`, `shots/busy-final/` (the busiest
places for the snow), `shots/hoist-main/`, `shots/hoist-final/`, `shots/hoist-side-*/` (the hoist in place upright and on its side),
`levels-main/`, `levels-wip/` (LEVELS.html's addresses), `figures/` and `figures-main/` (the figures tool on both), `work/` (lists, measures,
composites, logs), `bin/` (the scripts, named in `handbook/resources.md`), `sloppy/`, `runs/`, `timing/`, `front/`, `main/` (an archive of
origin/main with its node modules).

## Item by item

| Item | Done? |
|---|---|
| 1. Look first | Done: `before.md` (order 46's table marked again; every level and the encore at five places, the map in its states, both upright sizes, by day and under its own sky; the test's measure, and every plain row as well as the longest run; a ranking worst first) |
| 2. Fill from the top | Done for the ranking's 3s and 2s down to its eleventh line, a place finished before the next: Østensjøvannet's lake, Gamlebyen's old town, Slottet's, Langkaia's, Vigelandsparken's and Akerselva's skies, the falling snow, Korketrekkeren's sky, Nordmarka's dark, and the 1s' skies (Akershus, Rådhuset, Bygdøy, Bjørvika). Not filled, with why: Holmenkollen's grey cover (its fill is the snow), the night skies, Ekeberg's Scream sky, Korketrekkeren's run, Akerselva's Grefsenkollen (below) |
| 3. Akershus's hoist | Done: a frame of oak in the moat under its beam (below) |
| 4. Mark the table again | Done: the table below; `for-lars.md`, one block ("Upright, since 58") |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars), DESIGN ("In the hand" item 10), ADR 0043 amended (and its line in the index), `before.md`, this file. LEVELS.html unchanged (its pictures are at 1280 x 800, where nothing it shows changed: below) |

## 2. What was filled, from the top

Each a place finished before the next, upright only (the page asks `art.sky` and `art.under` only where the view is taller than wide, and
the snow is drawn only there), in the order of `before.md`'s ranking. Before and after, in place and at four times: `shots/handback/`.

1. **Østensjøvannet, under the lake** (3, to 1). Past the map's foot the kit's `drawBelow` carried the lake's bottom row, its bed, down to the
   screen's foot, so under a two-tile lake a third of the screen was the bed's dim blue tile repeated, which read as deep water. Its `art.under`
   is now `lakeMud`: each run of the lake's columns one kept piece of the lake's old mud from the map's foot down (`mudRun`, 320 deep), darker
   deeper, in the island's own bands (order 20's `bank`: a band of peat and a paler line in every tile's height at a height of its own, so they
   run on from the island across the lake's columns), pebbles and a lens of clay. The island's ground is as it was. Tried first and not kept:
   order 45's `underBand` under lake and island alike (its dark smoothed the island's layered bed and the plain rows there grew from 0.27 to
   0.32 of the screen); one flat fill a column (plainer than the bed it replaced). The measure does not see the reason for it: the repeated
   bed had its stones and weed in every tile, so at three quarters along the lake (by day 0.01 to 0.06, under its own sky 0.02 to 0.10 of the
   screen under his feet) the mud is plainer by it, and over the lake at the quarter, where it is held, less plain (0.185 to 0.150 at the most).
   Kept for what it reads as: the lake on its bed of mud, one ground with the island's.
2. **Gamlebyen, under the old town** (3, to 2). In its band's `things` (`oldLayer`): three tiles down under the old town (not under the
   harbour, `WET`), the medieval town's layer, a tile at a time and kept: darker than the earth over it, with charcoal, bone and a sherd of pot,
   a line of sand under it; for four tiles now and then (three groups in ten) a buried course of fieldstones in two rows, dull and darker than
   the pale stones that rise in the lane; now and then a pile's stump. At night under the street's tint it shows as a band with a wall in it.
   All plain rows under him 0.447 to 0.401 at the most (the test's places; 0.45 to 0.40 at the five). Still 2: under the band the earth is one dark again, as it should be going down.
3. **Slottet's 17 May sky** (2, to 1). Three fair-weather clouds high over Karl Johan (`near: 3, seed: 4`), the largest at the top of the band.
   The cloud (`cumulus` in `alive/upright.ts`): lobes standing on a flat base, the middle ones tallest and the end ones smaller so its sides
   round in; lit along its top, each lobe lit to its upper left and in shade to its lower right, a seam where a lower lobe lies in front of a
   higher, rows of shade over a base ragged by a pixel; by day white over a blue-grey base (12.4 off the calm outline, where a first base came
   10.4 off it), at evening a violet top over a base lit warm from below, at twilight dim, none at night. A level's `seed` gives its own
   shapes and places. All plain rows over his head 0.40 to 0.31 at the most (five places), 0.399 to 0.315 at the test's.
4. **Langkaia's sky by day** (2, to 1). Two near clouds (`SKY` in `alive/langkaiafar.ts`, feel's file: the first script carries none of it,
   and the first scene waits for feel's file, so they are in its first frame: `01-langkaia-first-day`, a picture after one step). 0.39 to
   0.32 at the most. At night none (the stars and the curtains as before).
5. **Holmenkollen's sky and snow** (2, stays 2 for the sky). The grey cover's wash is smooth; what fills it is the snow (item 8). Clouds under
   a cover would be wrong.
6. **Vigelandsparken's sky** (2, to 1): three near clouds; 0.36 to 0.29.
7. **Akerselva's sky** (2, to 1): two near clouds; 0.34 to 0.26. Grefsenkollen behind the T-bane's hall at the start is left, as orders 45
   and 46 left it: a landmark behind the level's own nearer building, not a band, and order 44's place for it.
8. **The falling snow** (2, to 1). `snowBehind` (`alive/upright.ts`), called from feel's `invasion` hook, which the page calls in the street's
   backdrop pass after a level's `back` (it now hands the hook the view, not only its clock; the first script 2 bytes shorter raw), where the
   view is taller than wide and the sky snows: two sheets of far flakes, a pixel each, kept (300 x 640: 190 in the farther, greyer one; 120 in
   the nearer, whiter one), falling at 0.16 and 0.26 pixels a step against the kit's 0.25 to 0.6, drifting a little against the wind, swaying
   three pixels, moving with the camera at 0.08 and 0.16 of its speed. Opaque: under the night's tint an alpha on top of it lost them. Drawn
   before the lane's tiles and everything he meets, it fills the sky and the far view and can hide no ledge and no thrown thing (`shots/handback/
   snow-holmenkollen-busiest-*`, `snow-gamle-oslo-busiest-*`: a kid winding up to throw beside the ledges, staged; `snow-gamle-oslo-boss-*`, the
   plough's fight). With reduced motion it holds
   still and moves only with the camera, as the kit's does. The kit's 110 flakes in front are unchanged (the front page draws them). Where:
   Holmenkollen, Gamle Oslo; Langkaia and the map whenever their sky snows (December to February by the clock). At night it is faint, as far
   snow in the dark is; by day it reads as a thicker fall.
9. **Korketrekkeren's evening sky** (2, to 1): two near clouds in the evening's tones; 0.31 to 0.28. The run's snow under him is the level's
   own slope with its spruces and stakes: left. No snow falls here (its sky is a clear evening's; nothing was added that would change it).
10. **Nordmarka's dark** (2, stays 2 by its idea). Its first `art.sky`: 46 stars thinning toward the horizon. They lie under the forest's
    dark as everything does (`drawNight` is drawn over them), so the dark is as dark as before and the headlamp's circle the play's only light;
    over the trees a star or two shows through, and in the open by the lake at the start, where the dark has not come, the first stars of a
    summer night. Nothing lightened; no lamp added (a light would be a light after dark, ADR 0054, and needs a reason in the place).
11. **Akershus, Rådhuset, Bygdøy, Bjørvika** (1, stay 1): two near clouds each (Bjørvika's in the evening's tones), so no two day levels share
    the same sky: 0.31 to 0.29, 0.30 to 0.24, 0.30 to 0.24, 0.30 to 0.27.

**Left by their ideas, with why**: the night skies of Gamle Oslo and Gamlebyen (stars, the curtains, the moon: plain only by a measure that
cannot count stars), Ekeberg's Scream sky, the encore's stage and its water mirror (order 46), Stortinget (under the ground), the maps.

**Langkaia** (the first script's level): what is added there, the near clouds and the snow behind, lives in feel's file (`alive/langkaiafar.ts`,
`alive/upright.ts`), which the first scene waits for: no pop-in (`01-langkaia-first-day`, `01-langkaia-first-winter`: the frame after one step,
clouds there). The first script's own bytes: below.

**On its side** (844 x 390): nothing of item 2 is drawn there. The hoist (item 3) is drawn on every screen; where the moat is in view on its side
the pictures differ by it (below).

## 3. Akershus's hoist

The hoist (order 51's beam with its pulley block, chains link by link and iron-bound platform) hung its beam in the air over the moat: on its
side the beam and the water are seldom in view together, upright they always are, and nothing held it up. Two posts of the hoist's own
weathered oak (`OAK`, `IRON`, the same materials, so the props test holds them as before) now stand in the moat either side of the platform's
way, four pixels each, lit down the left, grain, an iron band every 56 pixels, a knee brace at the top of each under the beam and above where
the platform stops, darker below the water line and into the bed (`frame` in `hoist`, one piece kept, `levels/akershus.ts`). Nothing crosses the
platform's way; its box, timing and behaviour as they were. Not drawn: rope for the chains (order 51's chains read), a counterweight stone (it
would ride up and down beside the platform, opposite it, and read as a second thing to ride). 2 to 1. `shots/hoist-main/`, `shots/hoist-new/`,
`shots/handback/hoist-*`.

## 4. The table again

`before.md`'s table with the marks after this order, and all plain rows over his head and under his feet (the most of the five places, both
sizes, both skies, and the mean), origin/main and now (`work/flats-main.tsv`, `work/flats-final.tsv`; the longest run, the test's own measure,
is the same as before everywhere and under a fifth). Every 3 and 2 that remains is named with why.

| Level | Before | Now | All plain over: before, now | All plain under: before, now | Why |
|---|---|---|---|---|---|
| Langkaia | 2 | 1 | 0.39 (0.21), 0.32 (0.18) | 0.30, as before | Two near clouds by day, from feel's file; the stars and curtains after dusk; the snow behind in winter |
| Akershus | 1 | 1 | 0.31 (0.19), 0.29 (0.13) | 0.00 | Two near clouds; the hoist on its frame |
| Rådhuset | 1 | 1 | 0.30 (0.16), 0.24 (0.11) | 0.15, as before | Two near clouds |
| Slottet | 2 | 1 | 0.40 (0.24), 0.31 (0.17) | 0.21, as before | Three near clouds over 17 May |
| Holmenkollen | 2 | **2** | 0.39 (0.33), as before | 0.14, as before | The snow behind the lane fills its air (not in this measure, which draws no snow); the grey cover's smooth wash is a cover's, and clouds under it would be wrong |
| Akerselva | 2 | **2** | 0.34 (0.24), 0.26 (0.17) | 0.16, as before | Two near clouds. Still 2 for Grefsenkollen behind the T-bane's hall at the start (a landmark behind the level's own building; order 44's place for it, not a band) |
| Nordmarka | 2 | **2** | 0.29 (0.20), 0.29 (0.18) | 0.01 | A few stars under the dark; the dark is its idea and stays dark (this measure draws no dark) |
| Stortinget | 1 | 1 | 0.01 | 0.05 | Under the ground |
| Ekeberg | 2 | **2** | 0.32 (0.23), as before | 0.23 (0.16), as before | The Scream's banded sky is its idea; the hillside's earth has its stones and roots (order 45) and the fjord below the viewpoint holds |
| Gamle Oslo | 2 | **2** | 0.46 (0.26), as before | 0.31 (0.11), as before | A winter night: stars, curtains, the moon (plain only to a measure that cannot count stars); the snow behind falls faint under the night's tint, as far snow in the dark |
| Bygdøy | 1 | 1 | 0.30 (0.15), 0.24 (0.12) | 0.23, as before | Two near clouds |
| Vigelandsparken | 2 | 1 | 0.36 (0.23), 0.29 (0.17) | 0.21, as before | Three near clouds |
| Korketrekkeren | 2 | **2** | 0.31 (0.24), 0.28 (0.20) | 0.32 (0.25), as before | Two near clouds in the evening's tones. Still 2 for the run's snow under him: the level's own slope with its spruces and stakes, not a band |
| Østensjøvannet | 3 | 1 | 0.38 (0.25), as before | 0.27 (0.15), 0.27 (0.17) | The lake's mud past the map's foot in the island's bands, where the bed's tile repeated as deep water (by this measure plainer at three quarters, less plain over the lake where it is held: item 2) |
| Bjørvika | 1 | 1 | 0.30 (0.12), 0.27 (0.09) | 0.03 | Two near clouds in the evening's tones |
| Gamlebyen | 3 | **2** | 0.45 (0.23), as before | 0.45 (0.25), 0.40 (0.24) | The medieval layer under the old town. Still 2: the night sky is its idea, and under the layer the earth goes on down dark, as it should |
| The encore | 1 | 1 | 0.25 (0.17) | 0.28 (0.21) | As order 46 left it; the stage's dark is its idea |
| The maps | 1 | 1 | | | The snow behind in winter |
| Falling snow | 2 | 1 | | | Behind the lane upright, wherever it falls |
| Akershus's hoist | 2 | 1 | | | On its frame (item 3) |

**No 3 remains.** The 2s: Holmenkollen, Akerselva, Nordmarka, Ekeberg, Gamle Oslo, Korketrekkeren, Gamlebyen, each with why above.

**The test** (`render/upright.test.ts`): order 46's flat bands as before (none named, none over a fifth); and `HELD`, each level this order
filled held a little over what is now true by all its plain rows, over his head or under his feet, at the test's four places or, for
Østensjøvannet's lake, at a place of `HELD_AT`'s the four do not reach ("over the lake", the route's place nearest x 1034). Before and the bound:
Langkaia 0.437 to 0.375, Akershus 0.302 to 0.285, Rådhuset 0.291 to 0.24, Slottet 0.399 to 0.32, Akerselva 0.354 to 0.275, Bygdøy 0.402 to
0.35, Vigelandsparken 0.361 to 0.295, Korketrekkeren 0.307 to 0.285, Bjørvika 0.301 to 0.275 over his head; Østensjøvannet over the lake 0.185
to 0.155 and Gamlebyen 0.447 to 0.405 under his feet. A planted fault: Slottet without its clouds fails it ("its plain rows over his head 39.9 %
of the screen, more than the 32.0 % held"). The snow: drawn at four moments with reduced motion in every level under a snowing sky, the same
calls (a planted fall that ignores reduced motion fails it in all seventeen); its colours, as the street's tint leaves them, off every role
under every sky, looked at once a sky (the flakes are the same wherever they fall; a planted flake in the calm outline's blue fails it, 0.0),
with the two hooks' (least: the calm outline 11.6, his tunic 11.3, what he takes 13.1, a boss's now 21.6, the paint 22.3, the
warning red 22.4, things to use 16.5).

## Measures

- **Rectangles and copies a frame** (`tools/glance/perf.ts` at 390 x 844, its view 391 x 845 at a pixel ratio of 1 as every order measured;
  every address of the look-first batch and the extra ones, 171, origin/main's build and the work build, `work/perf-main.tsv`, `perf-wip.tsv`;
  Østensjøvannet, Gamlebyen and Akershus again from the final build, `perf-final.tsv`; the hoist and the busiest places, `perf-extra-*.tsv`):
  **no rectangle more anywhere** (the order allows +60); copies at most: the near clouds +2 or +3, the snow behind +10 to +12 (two sheets, up
  to six copies each at this view's size; at a phone's 293 x 634 four), Langkaia in winter +15, the map in winter +12 to +15, Østensjøvannet
  +3, Gamlebyen +8 (+24 when its layer was a copy a tile; four columns a piece where the ground lies level, the same pixels), the hoist +1 (with
  Akershus's clouds +3; +9 rectangles at one step of the cannon's arc, the arc's own). Everything new is a piece kept and copied (ADR 0036).
- **The first script**: **55,998 bytes by GNU gzip** (origin/main 56,000; raw 138,462, origin/main 138,464: the page hands feel's hook `v`
  where it handed `v.t`); the work build's 56,017 was the chunks' hashed names. The order allows +200.
- **Each file that grew** (gzipped by zlib at 9, origin/main's build to the final one): `feel`'s file 59,910 to 60,734 (+824: the clouds, the
  snow, Langkaia's sky), Gamlebyen 18,628 to 19,167 (+539: its layer and its groups), Østensjøvannet 9,048 to 9,379 (+331: the lake's mud),
  Akershus 8,246 to 8,434 (+188: the hoist's frame), Nordmarka 11,874 to 11,893 (+19: its sky); every other file within 15 bytes (the chunks'
  names).
- **Upright pictures** (`shots/before/`, `shots/after/`, 171 addresses at both sizes): byte-identical where nothing of this order is drawn
  (Stortinget 5 of 5, Ekeberg 10 of 10, the encore 18 of 18, Langkaia's 5 at night, Nordmarka's 5 by day, Gamle Oslo's 5 by day, the maps but
  in winter); every other differs where a redrawn thing stands: the near clouds (every day picture of Langkaia, Akershus, Rådhuset, Slottet,
  Akerselva, Bygdøy, Vigelandsparken; every evening picture of Korketrekkeren and Bjørvika), the snow behind (Holmenkollen, Gamle Oslo's own
  sky, Langkaia and the maps in winter), Nordmarka's stars (its own sky), Østensjøvannet's mud (where the lake past the map's foot is in view:
  6 and 4 of 10 at the two sizes), Gamlebyen's layer (8 of 10, where the old town's ground is in view). The final build was checked against
  the work build the pictures were taken from on 24 controls and all of Gamlebyen's (identical: its layer drawn four columns a piece is the same
  pixels), and Østensjøvannet's 20 were taken from the final build (`shots/final/`).
- **On its side** (844 x 390, a phone at a pixel ratio of 3 with the pad: every level's start, middle and end by day and under its own sky,
  Langkaia, Holmenkollen and Gamle Oslo in winter, the map in two states by day, at night and in winter; 99 addresses, `work/side.tsv`): **98 of
  99 byte-identical** with origin/main's; the one that differs is Akershus's middle by day, in a column 9 pixels wide at the screen's right edge:
  the hoist's left post (`shots/handback/hoist-side-akershus-middle.png`), the thing item 3 redrew, better for it. Upright drawing is not drawn
  on its side.
- **LEVELS.html**: its 23 addresses (`tools/pictures.tsv`, 1280 x 800) from origin/main's build and the work build: **23 of 23 byte-identical**
  (`levels-main/`, `levels-wip/`); none retaken, its words kept (they describe no upright frame; the hoist is not in its Akershus picture).
- **The run files**: the sloppy player (`tools/review/fresh.ts`) on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on the
  branch and on origin/main's archive: **17 of 17 byte-identical** (`sloppy/branch/md5.txt`, `sloppy/main/md5.txt`).
- **The maze's rules**: `packages/maze/tools/runs.ts` on the branch and on origin/main's archive: the 18 runs identical, the ghosts
  byte-identical, and origin/main's ghosts replayed on the branch to the finish on all seven (`runs/`).
- **The front page**: **28 of 28** byte-identical to `/tmp/shots-before-jernhaugen/`, from the root build (`front/`). Nothing of the kit
  changed.
- **tsc, the build, the other packages' tests** (`work/checks.txt`): tsc clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`,
  `packages/maze` and `packages/pixelkit`, and from the repository's root with the workspace's TypeScript 5.9.3 on each (`-p`); `bun run build`
  at the root clean (every app; the viking first script `index-BHdVC4Je.js`, 55,998 bytes by GNU gzip); `packages/pixelkit` 157 pass,
  `packages/maze` 268 pass, `apps/landing` 18 pass, none fail.
- **`bun test`, the viking suite**: **564 pass, 0 fail** (origin/main 563: the snow's reduced-motion test is new), alone on a quiet Pi, the
  branch and origin/main's archive in turn the same hour, three rounds each (`timing/times.txt`, JUnit reports beside it): the branch **254.1,
  254.2 and 254.4 s**, origin/main **254.6, 247.9 and 249.1 s**: on the means **+3.7 s** (the order allows 5). `render/upright.test.ts` 7.9 to 9.9 s
  of it (the snow's two checks, the place over the lake, every plain row counted with the longest run); `render/reduced.test.ts` 47.9 to 50.1 s on
  the means (it draws nothing new: the wide view; not looked into further). A first set of rounds (`timing/first/`) had the snow's colours looked
  at in every level and place, 257.0 against 250.3 s in its one pair: they are looked at once a sky now. `packages/pixelkit` 157 pass,
  `packages/maze` 268 pass, `apps/landing` 18 pass, none fail.
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o58/figures/`, and origin/main's into
  `figures-main/`): 181 sheets, none new; two changed, `prop-hoist` (its new piece, `frame`) and `carrier-akershus` (the hoist as a carrier,
  on its frame); `figures.json` lists the hoist's `frame` among its pieces. Nothing else of this order is a figure (the clouds, the snow, the
  stars, the mud and the layer are bands of a level's sky and ground).
- **Reduced motion**: nothing new moves. The near clouds drift by the level's clock and hold still with it, as the far clouds do; the snow
  behind holds still and moves only with the camera; the stars, the mud, the layer and the hoist's frame are still pieces. Held by
  `render/upright.test.ts` (the two hooks at four moments in every level and sky, and the snow at four moments in every level under a snowing
  sky).

## What only a person can judge, as a list for Lars

- Whether the fair-weather clouds high over him read as weather and depth (big near ones overhead, small far ones low), or as clutter; at
  evening, whether the violet clouds lit from below read as an evening's or as smoke.
- Whether the snow behind the street reads as a thicker fall with the kit's flakes in front of him, or as dust; whether it is enough at
  night, where the street's tint makes it faint.
- Whether Gamlebyen's buried wall and piles read as the old town under the ground, and never as something to reach.
- Whether Østensjøvannet's lake now reads as a lake on its bed of mud (it read as deep water).
- Whether Nordmarka's few stars over the trees are right for its summer night, or the dark should have none.
- Whether Akershus's hoist on its frame reads as a hoist, and whether the frame's posts in the cannon's arc are ever in the way of the eye.
- Whether any of it shows as it should on a real phone and at speed.

## Departures, doubts, found and not fixed

- **Departures**: the look counted every plain row as well as the test's longest run (the order asked for the measure those orders used; it
  is used, and the second is said beside it). The near clouds went to every day and evening level, not only the plainest, so no two levels
  share one sky (cheap: a copy each). Østensjøvannet's lake is by its measure plainer at three quarters than the repeated bed it replaced (item
  2 says why it was kept). The snow behind is drawn from feel's backdrop hook for every level, so the page hands the hook the view (`v`) where
  it handed its clock (`v.t`): the one change to the first script's source. The encore's five places by distance stood on its stage; its fight
  was taken at four moments as well. The busiest places for the snow were staged with a thrower winding up (`?debug&on=windup:<i>&skip=40`,
  `work/busy.tsv`), since along the scripted routes of Holmenkollen and Gamle Oslo no thrown thing is in the air (`p.shots` stays empty).
- **Doubts**: the snow behind at night is faint (the street's tint darkens it as it darkens what is far; drawing it after the tint would make
  it a light, which ADR 0054 does not allow); at a phone's 360 x 640 three near clouds fill much of Slottet's short sky; the clouds' evening
  violet and the far clouds' flat peach are two looks in one sky (near and far, on purpose); the hoist's posts stand in the cannon's arc's
  picture (drawing only; nothing collides).
- **Found and not fixed**: along Holmenkollen's and Gamle Oslo's scripted routes their kids never throw (not looked into: the routes may
  stomp them or pass them out of their reach first; the sloppy player is another matter); Korketrekkeren has no falling snow (its sky is a clear evening; making it snow would change its sky's other
  drawing); the upright test's composite draws no snow and no dark, so Holmenkollen's and Nordmarka's fills are held by their own tests only
  (reduced motion, colours); the map's first state's composite is not in the upright test (it walks the levels and the encore).
