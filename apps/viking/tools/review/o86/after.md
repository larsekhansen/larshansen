# Order 86: after

Vikingfjorden on the branch `depth2` (from origin/main d6caa7e), as order 86 (`docs/games/orders/86-depth-that-lives.md`) left it; ADR
0068. Before: `before.md`. Pictures as each phone takes them (`tools/shots.ts --phone=iphone` upright, `--phone=android-side`):
`~/.cache/claude-scratch-larshansen/o86/shots/before/` and `.../after/`; the scripts that counted under `.../o86/bin/` (named below).
Written as the work went; the measures that ran last are in part 3.

## 1. The items

1. **The air moves (V5.1-2): done.** Every level and the encore has its own air at two to four depths, chosen from its place, hour and
   mood (`COLOUR.md`'s new table): mist, smoke and flocks far (0.3 of the camera's speed); smoke from the mid-ground's chimneys and
   funnels and birds wheeling over it (0.6); motes just behind the lane (0.85); two to four in front of it on the band's canvas (1.5),
   never over the stretch he reads or anything he must read (the frame walk holds it on every route). Sparse and slow: 2 to 4 mist banks,
   one flock in view about half the time, 5 to 16 motes behind the lane and 2 to 4 in front to a phone's view on its side; mist drifts 3
   to 6 art px a second, smoke rises 3, motes sway over about 6 seconds. Drawn in passes that already ran, by code, the kit's `seeded`
   with hashed seeds, in the place's air, at whole art pixels. With reduced motion what drifts stands still and nothing flies or falls.
2. **The upright frame (#245, #256): done for the band, partly for the sky.** Upright the band rests at 82 % of the view's height on a
   near bank that darkens to the foot: its highest top stands 60 to 68 art px under his feet where it stood 153 to 161 (part 2). The
   plainest tall skies have fair-weather clouds high over him, more streaks and bands, and after dusk a plane's light: empty sky over
   the view (start, middle and the frames a second apart) the encore 31 % to 20, Holmenkollen 37 to 23, Østensjøvannet 23 to 17,
   Bygdøy 21 to 19; Gamlebyen's night not (16 to 16: near clouds are not drawn at night and a grey cover made it plainer; part 7).
3. **Far views with their own light (#255): done.** Five day levels' far layers and mid-ground fade toward a light of their own
   (Akershus the morning's lilac shade, Rådhuset rain's green slate, Slottet a spring green, Bygdøy the summer sea, Vigelandsparken the
   warm afternoon). Every pair of neighbours on a line stands 10 or more apart in the strip's far colours: the least 11.1 (Bygdøy and
   Vigelandsparken), where five pairs stood 4.4 to 8.5.
4. **#252 and #254: done.** A mid-ground piece within 24 art px of water, a pit or a ledge's paint sinks into its bank by as much as it
   is near instead of vanishing: pops (a piece's shown height changing by half or more between two 6 px steps of the camera) 489 to 19
   over the game (part 2). The haze goes toward a look's horizon only while feel's file is there (the first scene waits for it, so this
   mattered only where feel's file failed to load).
5. **#253 and the cost: done (#253); the cost in part 3.** Every `seeded` call in the viking game checked: seven bunched (the first
   number of any seed under 1278 is under a hundredth) and are hashed through `alive/seeds.ts`; the sheep's (`game/sheep.ts`) bunches too
   and is a rule, left (part 7). The kit's generator is unchanged.

## 2. By level

What moves on its own (`moving.ts`: each layer drawn at clocks 600 to 660 with the camera held, at three cameras, wide and upright; a
layer counts when its drawing changes with the clock alone; "sky-tall" is the upright sky band); the band's highest top under his feet
upright (`depthnums.ts`, a model: him on the street two thirds down a 235 x 508 view, every 48 px along the level; the median, art px);
the empty share of the upright view (`skyshare86.py`: order 85's count, empty rows over the far view, the sky capped at 55 % of the
view under the bar so the near bank at the foot is not counted as sky; start and middle at the level's own hour, and at Langkaia,
Holmenkollen and Østensjøvannet the three frames a second apart; the iPhone's pictures).

| Level | Far (0.3) | Mid-ground (0.6) | Behind the lane (0.85) | In front (1.5) | Moving layers | Band under his feet upright | Empty sky upright |
|---|---|---|---|---|---|---|---|
| Langkaia | gulls | the ships' funnels smoking | spray | spray | 5 to 9 | 155 to 62 | 26 % to 25 |
| Akershus | mist | jackdaws round the tower | dust | dust | 4 to 8 | 157 to 64 | 18 to 17 |
| Rådhuset | mist (rain on the far shore) | gulls | rain | rain | 4 to 8 | 159 to 66 | 2 to 2 |
| Slottet | pigeons | (still) | blossom | blossom | 5 to 8 | 161 to 68 | 11 to 11 |
| Holmenkollen | mist | the cabins smoking | (the kit's snow in front) | the kit's snow | 4 to 6 | 157 to 64 | 37 to 23 |
| Akerselva | mist (the falls' spray) | gulls | seeds | seeds | 5 to 9 | 159 to 66 | 15 to 15 |
| Nordmarka | mist | the cabin smoking | moths | moths | 3 to 7 | 159 to 66 | 9 to 9 |
| Stortinget | (no sky) | (the pillars) | dust in the lamplight | dust | 2 to 4 | 159 to 66 | 7 to 7 |
| Ekeberg | smoke over the city, crows | chimneys smoking | leaves | leaves | 4 to 8 | 161 to 68 | 21 to 21 |
| Gamle Oslo | far chimneys smoking | chimneys smoking | (the kit's snow in front) | the kit's snow | 5 to 7 | 159 to 66 | 9 to 9 |
| Bygdøy | gulls | a funnel smoking | spray | spray | 4 to 8 | 157 to 64 | 21 to 19 |
| Vigelandsparken | pigeons | (the hedges) | seeds | seeds | 3 to 6 | 161 to 68 | 16 to 16 |
| Korketrekkeren | pink mist | the cabins smoking | flakes | flakes | 4 to 8 | 155 to 62 | 15 to 15 |
| Østensjøvannet | mist over the lake | a chimney smoking | moths | moths | 4 to 8 | 153 to 60 | 23 to 17 |
| Bjørvika | gulls | a funnel smoking | dust | dust | 4 to 8 | 159 to 66 | 17 to 17 |
| Gamlebyen | mist over the ruins | bats, chimney smoke | moths | moths | 3 to 7 | 161 to 68 | 16 to 16 |
| The encore | the stage's smoke | (the tents) | dust in the lights | (its glitter, as before) | 2 to 4 | 157 to 64 | 31 to 20 |

The new layers moving on their own are the far air (a depth of its own, 0.3), the mid-ground (which never moved on its own), the air
behind the lane (0.85, a depth of its own) and the near air (1.5). Every level gains two to four. The least band distance over the walk
upright fell from 147 to 157 to 54 to 64 art px (the band sinks under the room it keeps, as before: the frame walk finds no piece over
him or what he must read).

**The mid-ground at water (#252)** (`depthnums.ts`: widths 240 and 420, 196 tall, the camera stepping 6 px; a piece-frame is a piece
standing wholly in the view; hidden: not shown at all; a pop: its shown height changing by half its height or more in one step):

| Level | Hidden before, after | Pops before, after (of piece-frames) |
|---|---|---|
| Langkaia | 47 %, 47 % | 20, 0 (of 3272) |
| Akershus | 31, 32 | 54, 11 (of 5016) |
| Rådhuset | 15, 15 | 14, 0 |
| Slottet | 10, 10 | 18, 0 |
| Holmenkollen | 19, 19 | 36, 3 |
| Akerselva | 43, 43 | 57, 1 |
| Nordmarka | 14, 15 | 42, 0 |
| Stortinget | 37, 38 | 18, 0 |
| Ekeberg | 8, 8 | 42, 0 |
| Gamle Oslo | 19, 19 | 60, 3 |
| Bygdøy | 16, 16 | 19, 0 |
| Vigelandsparken | 11, 11 | 14, 0 |
| Korketrekkeren | 2, 2 | 5, 0 |
| Østensjøvannet | 41, 41 | 37, 0 |
| Bjørvika | 47, 47 | 34, 1 |
| Gamlebyen | 19, 19 | 19, 0 |
| The encore | 0, 0 | 0, 0 |

As much is hidden as before (a piece still never stands over water, a pit or a ledge's paint); it goes and comes by sinking. Akershus
keeps 11 pops: where the street steps up the fortress, the street's line under a piece moves with the view, and whether the paint of a
ledge stands within a tile over it changes at once (not looked into further; part 7).

**The far views (#255)** (the strip, `colours.ts` at 844 x 390 and `strip.py`; the larger of start's and middle's distance):

| Neighbours | Far apart before | After |
|---|---|---|
| Langkaia, Akershus | 4.4 | 11.5 |
| Akershus, Rådhuset | 7.4 | 14.9 |
| Rådhuset, Slottet | 6.5 | 18.0 |
| Slottet, Holmenkollen | 8.5 | 18.4 |
| Holmenkollen, Akerselva | 17.9 | 17.9 |
| Akerselva, Nordmarka | 49.2 | 49.2 |
| Nordmarka, Stortinget | 21.9 | 21.9 |
| Stortinget, Ekeberg | 21.3 | 21.3 |
| Ekeberg, Gamle Oslo | 14.8 | 14.8 |
| Bygdøy, Vigelandsparken | 6.9 | 11.1 |
| Vigelandsparken, Korketrekkeren | 34.8 | 36.3 |
| Korketrekkeren, Østensjøvannet | 28.0 | 28.0 |
| Østensjøvannet, Bjørvika | 22.4 | 22.4 |
| Bjørvika, Gamlebyen | 35.3 | 35.3 |

Tried on the way: a gold light at Akershus (15.2 from Langkaia, but its brick roofs came within 6 of a coin's copper:
`warning.test.ts`, `upright.test.ts`), then more haze at Akershus and Rådhuset (their greens within 9 of the copper under the evening's
tint). Both taken out.

## 3. Measures

All from `~/.cache/claude-scratch-larshansen/o86/bin/measures86.sh` on this Pi, 13 December 2026, one job at a time; origin/main is
d6caa7e (order 85 merged), built and served beside the branch's build.

- **Tests.** The viking suite on the branch: 839 pass, 0 fail (twice), and with `REACH=classic` 839 pass, 0 fail; on origin/main 832
  pass, 0 fail (twice). The seven new tests are `alive/air.test.ts`; the frame walk's new check is `expect(w.air)` in
  `game/frame.test.ts`. The maze 269 pass, 0 fail; pixelkit 185, 0; landing 18, 0; qr 23, 0. The colour tests (`palette`, `warning`,
  `upright`) and the foreground and frame tests are in the viking suite and pass.
- **The suite's time**, in turn in the same hour: origin/main 276.2 s and 274.1 s, the branch 283.9 s and 283.7 s: 8.7 s more on
  average (the rule: at most 15 s). With `REACH=classic` 293.4 s.
- **tsc**: clean inside each app and package and from the root (`tests/tsc-*.log`, exit 0 each); inside `apps/viking` again after the
  last code commit, clean.
- **`bun run build`** from the root: clean (exit 0).
- **The first script**: 58,524 bytes gzipped (58,480 on origin/main: +44; the budget 58,900). The chunks (`work/chunks.txt`): feel's
  86,617 to 89,740 (+3,123: `alive/air.ts`, the chimneys, the sinking, the bank, `seeds.ts`); each level's +21 to +58 (its `air`, the
  five far lights and the five skies); the scene +4, the score +1, debug -11; every route's within 4.
- **The front page**: 28 of 28 pictures byte-identical; `apps/landing`, `packages/pixelkit`, `packages/maze`, `infra/`, `.github/` and
  `docs/games/aspects/` have no change against origin/main.
- **Every run file**: the sloppy player's 17 levels classic, snappy and snappy on its own routes, each byte-identical to order 85's
  (17 of 17, 3 times). The maze's runs the same (only the line naming the ghosts' file differs), its ghosts byte-identical, and order
  85's ghosts replay on the branch as order 84's did on order 85 (7 of 7 in the finish, the same points).
- **`hear.ts --check`**: exit 0, none at -1 dBFS or over.
- **Nothing moving crosses what he must read**: `airFaults` in `game/framewalk.ts` checks every third step of every classic route in
  every level (the near motes' boxes against the read zone, every enemy with its tell, everything thrown, every pickup, the rune and the
  boss): no fault. `air.test.ts` plants one (motes drawn bare) and the check finds it.
- **The colour test**: every colour the air draws stands 10 or more off every role colour under every tint (`air.test.ts`); the far
  lights keep the far colours as far off the roles as the fields are held (`warning.test.ts`, `upright.test.ts`).
- **Order 51's walk** on the iPhone (every level every 22 columns, by day and under its own sky; origin/main's build and the branch's,
  both walked today): 380 of 380 frames change, as they should. Under 78 % of the view's height 45 to 80 % of the pixels a frame (the
  band on its near bank). Above it 4 to 15 % a level on average: the upright sky's hashed seeds (#253: the high streaks, the clouds,
  the far ridge's windows and waves are new shapes in new places, most of it a shift of two or three levels in a faint streak), the
  five far lights (Akershus, Rådhuset and Vigelandsparken 15 %), the filled skies (Holmenkollen 13 %, Østensjøvannet 14 %, the encore
  13 %), the chimneys and their smoke, the mist, the flocks and the motes (the rest 4 to 10 %); Stortinget, under ground, almost
  nothing above the band (its dust).
  `work/walkdiff.txt` lists each frame's box and count.
- **The frame's cost** (`tools/glance/perf.ts`, the iPhone upright and on its side, 85 places each, origin/main's build against the
  branch's): each level's heaviest frame by rectangles drawn, by images copied and by ms in headless Firefox.

| Level | Upright: rectangles | images | ms | On its side: rectangles | images | ms |
|---|---|---|---|---|---|---|
| Langkaia | 6794 to 6814 (+0.3%) | 489 to 491 (+0.4%) | 38.6 to 38.2 (-1.0%) | 7964 to 7982 (+0.2%) | 372 to 372 (+0.0%) | 37.4 to 38.0 (+1.6%) |
| Akershus | 3850 to 3880 (+0.8%) | 464 to 464 (+0.0%) | 20.7 to 21.0 (+1.4%) | 4315 to 4330 (+0.3%) | 762 to 764 (+0.3%) | 20.2 to 20.9 (+3.5%) |
| Rådhuset | 1881 to 1928 (+2.5%) | 446 to 449 (+0.7%) | 19.8 to 20.1 (+1.5%) | 2531 to 2565 (+1.3%) | 955 to 959 (+0.4%) | 18.9 to 20.3 (+7.4%) **over** |
| Slottet | 3729 to 3746 (+0.5%) | 649 to 649 (+0.0%) | 29.9 to 28.7 (-4.0%) | 4647 to 4665 (+0.4%) | 582 to 582 (+0.0%) | 29.5 to 30.2 (+2.4%) |
| Holmenkollen | 4780 to 4785 (+0.1%) | 437 to 459 (+5.0%) **over** | 26.3 to 27.2 (+3.4%) | 6271 to 6271 (+0.0%) | 398 to 412 (+3.5%) | 28.3 to 28.8 (+1.8%) |
| Akerselva | 5566 to 5595 (+0.5%) | 374 to 374 (+0.0%) | 25.8 to 26.4 (+2.3%) | 6392 to 6403 (+0.2%) | 320 to 323 (+0.9%) | 28.1 to 28.5 (+1.4%) |
| Nordmarka | 5274 to 5288 (+0.3%) | 464 to 471 (+1.5%) | 69.5 to 68.9 (-0.9%) | 4263 to 4270 (+0.2%) | 438 to 447 (+2.1%) | 78.5 to 80.1 (+2.0%) |
| Stortinget | 2107 to 2133 (+1.2%) | 493 to 493 (+0.0%) | 16.7 to 17.1 (+2.4%) | 2941 to 2956 (+0.5%) | 300 to 300 (+0.0%) | 15.2 to 16.0 (+5.3%) **over** |
| Ekeberg | 4483 to 4515 (+0.7%) | 481 to 499 (+3.7%) | 29.4 to 30.6 (+4.1%) | 6778 to 6802 (+0.4%) | 463 to 475 (+2.6%) | 34.4 to 35.6 (+3.5%) |
| Gamle Oslo | 8866 to 8871 (+0.1%) | 424 to 442 (+4.2%) | 36.1 to 35.2 (-2.5%) | 9699 to 9690 (-0.1%) | 314 to 344 (+9.6%) **over** | 33.7 to 34.2 (+1.5%) |
| Bygdøy | 2782 to 2803 (+0.8%) | 392 to 403 (+2.8%) | 20.8 to 20.8 (+0.0%) | 3869 to 3880 (+0.3%) | 321 to 321 (+0.0%) | 21.1 to 21.7 (+2.8%) |
| Vigelandsparken | 3772 to 3792 (+0.5%) | 366 to 366 (+0.0%) | 22.6 to 22.3 (-1.3%) | 5036 to 5056 (+0.4%) | 324 to 324 (+0.0%) | 24.3 to 25.9 (+6.6%) **over** |
| Korketrekkeren | 1793 to 1819 (+1.5%) | 516 to 518 (+0.4%) | 22.1 to 23.2 (+5.0%) | 2723 to 2737 (+0.5%) | 508 to 524 (+3.1%) | 21.4 to 22.7 (+6.1%) **over** |
| Østensjøvannet | 8031 to 8047 (+0.2%) | 453 to 468 (+3.3%) | 35.8 to 35.4 (-1.1%) | 9393 to 9400 (+0.1%) | 400 to 403 (+0.8%) | 39.9 to 42.3 (+6.0%) **over** |
| Bjørvika | 7079 to 7120 (+0.6%) | 528 to 528 (+0.0%) | 28.4 to 28.5 (+0.4%) | 8028 to 8036 (+0.1%) | 487 to 487 (+0.0%) | 29.5 to 30.8 (+4.4%) |
| Gamlebyen | 4589 to 4605 (+0.3%) | 440 to 453 (+3.0%) | 28.4 to 29.1 (+2.5%) | 5591 to 5598 (+0.1%) | 372 to 380 (+2.2%) | 28.1 to 30.0 (+6.8%) **over** |
| The encore | 1221 to 1244 (+1.9%) | 232 to 247 (+6.5%) **over** | 18.9 to 19.0 (+0.5%) | 1894 to 1906 (+0.6%) | 155 to 158 (+1.9%) | 18.0 to 18.2 (+1.1%) |

The rule (the heaviest frame of each level within 5 % of order 85's): by rectangles drawn, met everywhere (at most +2.5 %). By images,
three over: the encore upright +6.5 % and Holmenkollen upright +5.0 % (the clouds and streaks item 2 added to their tall skies, and the
band's pieces now in view upright), and Gamle Oslo on its side +9.6 % (smoke: six puffs a plume, far and mid-ground). By ms, upright
all within 5 % (Korketrekkeren +5.0 % at most); on its side six over, by 5.3 to 7.4 % (Rådhuset, Vigelandsparken, Korketrekkeren,
Østensjøvannet, Gamlebyen, Stortinget); the same build measured twice here differs by -4.3 to +2.9 % a level (origin/main against order
85's after, same code), so part of that is noise and part is not. **The average upright frame**: 25.88 to 25.96 ms (+0.3 %; median
+0.1 ms; the rule: no slower by more than 5 %). On its side 26.10 to 27.13 ms (+3.9 %; median +1.0 ms).

**How #248's 11 % could be won back** (none of it done here):
- Keep a far layer's canvas from the last frame when the camera has moved less than a device pixel at its speed and nothing on it moves
  on its own: at 0.12 and 0.2 that is most frames while he walks (the new air is drawn in the mid-ground's and the street's passes, so
  the three far canvases still hold nothing that moves on its own but what they held before).
- Paint the skirt (a far layer's foot copied down as the view rises) into the layer's sheet once, not copied each frame.
- Upright, paint the band's near bank once per view size and copy it as one image rather than four bands of fill.
- Smoke as one piece a plume a frame (painted once for each of a few frames of its cycle): six images a plume to one, which also takes
  Gamle Oslo's images back under 5 %.
- Measure on a phone first (#180): headless Firefox on the Pi draws on the CPU; a phone's canvas may not pay for the same things.

## 4. Pictures

Under `~/.cache/claude-scratch-larshansen/o86/`: `shots/before/` (origin/main's build) and `shots/after/` (the branch's), each with
`iphone/` (upright, 390 x 844 at 3) and `android-side/` (on its side), 43 a phone: every level's start and middle, and three frames a
second apart (steps 600, 660, 720) at Langkaia, Holmenkollen and Østensjøvannet. The contact sheets and crops are in `sheets/`. Every
pair was looked at; what was seen is in part 1 and part 7.

The first five, for Lars:

1. `sheets/upright-middle.png`: every level upright in its middle, before over after (the band on its near bank, the tall skies).
2. `sheets/moves-in-a-second.png`: what changes in one second at Langkaia, Holmenkollen and Østensjøvannet on its side, in magenta,
   before beside after (the mist, the smoke and the motes are the new marks; the clouds and the water moved before).
3. `sheets/strip.png`: each level's sky, far view, street and light before and after (the far row is #255).
4. `sheets/close-ostensjovannet.png`: the upright view at the lake, before beside after (the band's bank, the sky's added clouds).
5. `sheets/side-middle.png`: every level on its side in its middle, before beside after (little should differ: the air is sparse).

Also: `sheets/upright-start.png`, `sheets/side-start.png`, `sheets/frames-<level>-{before,after}.png` (the three frames a second
apart, upright), `sheets/close-akershus-side.png` (the lilac far light under the gold sky).

The share of the picture that changes from one second to the next (pixels moving more than a little, under the bar), before and
after: on its side Langkaia 1.8 % and 2.6 % to 1.9 and 2.7, Holmenkollen 0.5 and 0.5 to 0.8 and 0.8, Østensjøvannet 1.7 and 1.8 to
2.0 and 2.0; upright Langkaia 0.9 and 1.1 to 1.0 and 1.2, Holmenkollen 0.7 and 0.7 to 0.7 and 1.0, Østensjøvannet 0.9 and 1.0 to 1.4
and 1.1. The air adds a few tenths of a per cent of the picture a second: never still, and by this count not busy.

## 5. What only a person can judge

- Whether the air feels deep and alive while scrolling, and never busy: the pictures are stills and frames a second apart; nobody has
  watched it move on a phone.
- Whether a near mote ever catches the eye in play: the walk keeps them off what he reads, not off where he looks.
- Whether the band's near bank upright reads as near ground or as a dark band at the foot of the screen.
- Whether the far views' lights read as each place's own light, or as a tint (Akershus's lilac under a gold sky most of all).
- Whether the mist is too faint by day to be seen at all on a phone in daylight, and the smoke too faint after dusk.

## 6. Undo, each in one line

- The air at all: `airIn` in `render/feel.ts` returns `undefined` (or one level: take `air:` out of its `art`).
- The near motes only: `drawAirNear` not called in `feel.band` (and `air.near` out of the levels).
- The frame walk's check: the `airFaults` line in `game/framewalk.ts` and `expect(w.air)` in `game/frame.test.ts`.
- The chimneys: `chimneyOf` returns `null`.
- The mid-ground's sinking: `midPlaced` back to skipping a piece where `midClear` refuses it (`clearance` unused).
- The band upright: `BAND_UP = 1` in `alive/band.ts` (no bank is drawn then).
- The tall skies: the `near`, `seed`, `streaks`, `bands` and `plane` added in five levels' `UPRIGHT_SKY` or `skyBand` call.
- A far view's light: `farLight` out of the level (all of them: `farAirOf` returns `airOf`).
- The first frames' haze: `!!feelFile` out of `pass` in `main.ts`.
- The hashed seeds: `hashed(...)` back to the sums at the seven call sites (`alive/seeds.ts` lists the reason).

## 7. Departures, doubts, found and not fixed

Departures:
- The band upright no longer stands at the view's foot but at 82 % of its height on a near bank (`alive/band.ts`); 0063 §1 amended
  by 0068 §2. The bank runs on under the pad's buttons as a darkening; the band's pieces are still clipped round them.
- Every other house and every cabin in the mid-ground now has a chimney (`chimneyOf`, `alive/midground.ts`), so the mid-ground
  changes in every level with houses, smoke or not (order 51's walk frames change there).
- The far views' own light is a far light per level (`farLight`, `render/haze.ts` `farAirOf`), not more haze: more haze at Akershus
  and Rådhuset brought their greens within 9 of a coin's copper under the evening's tint (`warning.test.ts`), and was taken out.
- The far air (0.3) and the air behind the lane (0.85) are drawn in passes that already ran (the mid-ground's canvas and the street
  pass, at their own speeds), so the far air takes the mid-ground's haze, not a haze of its own.
- Rådhuset's rain motes fall with the kit's own rain (`packages/pixelkit/src/sky.ts`): two rains, at two depths.
- The cost rule is met by rectangles and by the average upright frame, not everywhere by images or by ms on its side: images +6.5 %
  at the encore and +5.0 % at Holmenkollen upright (the filled skies) and +9.6 % at Gamle Oslo on its side (smoke); ms on its side
  +5.3 to +7.4 % in six levels, within reach of this Pi's noise (part 3). Not tuned further; part 3 says what would win it back.

Doubts:
- Every measure of the upright frame is a model: the band's distance (`depthnums.ts`: 235 x 508, him two thirds down), the empty sky
  (`skyshare86.py`, the sky capped at 55 % of the view), the pops (`depthnums.ts`, steps of 6 px). None was measured on a phone.
- The upright test's model (`render/uprightframe.ts`) washed the far layers toward the level's air, not its far light, until the last
  code commit; it does now, as the page does (part 8).
- Østensjøvannet's middle upright: the band's bank shows a piece's dark shape standing on it, low (`sheets/close-ostensjovannet.png`);
  it reads as near ground to me, but it is the first thing under the pad a person sees.
- Whether one second's change of 1 to 3 % of the picture reads as alive or as nothing on a phone: counted in three levels only.

Found and not fixed:
- The kit's snowfall falls over the read zone in Holmenkollen and Gamle Oslo (`packages/pixelkit/src/sky.ts`): the near motes keep
  off it there, the kit's snow does not; making the kit's snow keep off would be opt-in work in the kit.
- The sheep's seeds bunch too (`game/sheep.ts`, `seeded(101 + i * 37)`): a rule, so hashing it would change the run files; left.
- Akershus keeps 11 pops of 5016 piece-frames where the street steps up the fortress (`midPlaced` in `alive/midground.ts`).
- Gamlebyen's night sky upright is as plain as before (16 %): the near clouds are not drawn at night and a grey cover made it plainer
  (`levels/gamlebyen.ts`, `skyBand`).
- Three single streams are left unhashed, where only their first number is biased (`starSheet` and `flakeSheet` in
  `alive/upright.ts`, `seeded(53)` in `render/backdrop.ts`).

## 8. The branch

`depth2`, from origin/main d6caa7e; not pushed, no PR. Its commits, oldest first:

- 78888b0 the order;
- 5bf4ffa the air that moves, the mid-ground sinking at water (#252);
- 43c7b5d the band upright on a near bank (#245), the tall skies and a plane's light (#256), the far lights (#255), the first frames'
  haze (#254), the hashed seeds (#253); ADR 0068 and its row, `COLOUR.md`, the handover, the handbook, `before.md`;
- cc50127, f501371, cd1af01 after.md as it went, `DESIGN.md`'s rule for the air, `aspects.md`, resources, start-here's row;
- 774d39a the upright test's model washes the far layers toward the far light, as the page does;
- the last: this file's measures, the walk and the end.

Nothing of this order's is left running: the preview servers on 5184, 5185 and 5186 were stopped by their PIDs, no headless Firefox is
left, and `/tmp/tmp-*.xpi` is empty. Lars's `post/` is untouched and uncommitted.
