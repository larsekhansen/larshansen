# Order 81, after: depth in layers

Built on the branch `depth` (from origin/main 6526791, the order e3d5faf), 12 December 2026. Measured as `before.md` was: the built page
served on port 5185 and shot in headless Firefox, stepped by hand. Nobody has scrolled it on a phone: what only a person can judge is
at the end. ADR 0063; the HANDOVER's "Order 81: depth"; DESIGN's "Frames, shadows and depth", item 12. Before: `before.md`. The aspect
map: `aspects.md`.

## Each item

1. **The near band (G41): done, in every level and the encore.** `alive/band.ts`: dark plain shapes along the foot of the view, each
   level's kinds as data (`art.band`; Langkaia's `LANGKAIA_BAND` in feel's file), at 1.5 times the camera on a canvas of its own (in
   front of the street, behind him and the words). Silhouettes in the level's air toward near-black, never a role's colour (the palette
   test takes them as a field); a gap of about 130 art pixels between pieces, at most half of any 240-wide view and 30 art pixels high
   (`fore.test.ts`). It never reaches the lane: it sinks under his feet's line and six pixels, under the lowest top anything stands on
   and under the foot of anything he must read on the screen, and comes back a pixel a frame; never under the pad's buttons. The frame
   walk holds that at every screen it takes (`band` in `game/framewalk.ts`). With reduced motion it goes at the ground's speed. Order
   23's things in front are as they were; its rule now names the band (ADR 0063, ADR 0047 amended).
2. **More layers and the upright sky (G42): done, the upright sky partly.** Six depth canvases (0.12, 0.2, 0.4, 0.6, 1, 1.5): six to
   nine speeds every level (below). A mid-ground at 0.6 (`alive/midground.ts`, `art.midground`): the place's buildings, trees, ships,
   towers or pillars on a bank of land behind the street, at 60 % of the near layer's haze, windows lit after dusk; over a pit with
   nothing at its foot neither bank nor piece (Holmenkollen). Gamlebyen gained a near layer (its nearer roofs, 0.4). Upright, three
   bands of cloudlets (0.05, 0.04 and 0.03 of the camera) and a far ridge at 0.06 under the far row, faint or dark at night. All
   painted once and copied; the frame cost below.
3. **Vertical parallax (G43): done, eased.** Each far layer and the mid-ground is drawn `(1 - f) * rise` higher than the ground puts it,
   `rise` being how far the view stands over where it rests for him on the street here, eased toward 32 pixels; the band sinks half as
   much again. Each moved layer's foot is copied down under it (the skirt). Tested from the levels' data: at each level's highest,
   lowest and furthest-from-rest camera, upright and on its side, the gap test finds nothing the share opens (`render/depthcheck.ts`,
   the frame walk; it was shown to catch a gap: with the easing off, Vigelandsparken's plateau opened one 109 by 83, upright and on its
   side).
4. **Pictures: taken.** Below.
5. **Docs: written.** ADR 0063 and its row; ADR 0047 amended (order 23's rule names the band) and its row; HANDOVER; DESIGN; the
   handbook (start-here, roadmap's "In flight", four lessons, resources); LEVELS.html's pictures retaken (FACTS counts no layers:
   unchanged); `before.md`, this, `aspects.md`.

## By level

Speeds counted as in `before.md`; the upright sky's four (0.03, 0.04, 0.05, 0.06) come on top of every level's count upright.

The empty upright sky is `before.md`'s measure (`skyshare.py`): mean of the level's three places, the least and the most. It counts a
row of one flat colour as empty, so the far ridge's body (a flat band of land) counts as sky there; a fairer count
beside it (`skyfair.py`: a plain row is sky only where its colour is the sky's, the same row of the before picture) and the tallest
plain stretch of sky follow the table. The heaviest frame: draws (rectangles and copies) a frame at the level's heaviest place of 85 a
size, `?debug&perf`, before and after; the order's rule is 10 % at most.

| Level | Speeds after (new in bold) | Count before, after | The band | The mid-ground | Empty upright sky before, after | Heaviest 390 x 844 before, after (draws, growth) | Heaviest 844 x 390 |
|---|---|---|---|---|---|---|---|
| Langkaia | 0.12, 0.2, fjord plane, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | rock, kelp, bollard, post | warehouse, ship, crane | 50 % (30 to 70), 43 % (29 to 64) | 7,788 to 7,807 (+0.2 %) | 7,987 to 8,009 (+0.3 %) |
| Akershus | 0.12, 0.2, fjord plane, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | rock, grass, post | tower, wall, tree | 22 % (14 to 31), 19 % (14 to 27) | 4,680 to 4,765 (+1.8 %) | 4,584 to 4,616 (+0.7 %) |
| Rådhuset | 0.12, 0.2, fjord plane, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | bollard, railing, rock, post | block, house, ship, tree | 31 % (0 to 51), 27 % (0 to 45) | 2,785 to 2,892 (+3.8 %) | 2,838 to 2,841 (+0.1 %) |
| Slottet | 0.12, 0.16, 0.2, 0.3, 0.4, **0.6**, 1, **1.5**, 1.75 | 7, 9 | railing, grass, bench | tree, house, block, birch | 32 % (23 to 39), 30 % (21 to 38) | 4,717 to 4,758 (+0.9 %) | 4,826 to 4,847 (+0.4 %) |
| Holmenkollen | 0.12, 0.2, snow plane, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | branch, stump, snowbank | spruce, cabin, birch | 29 % (10 to 54), 23 % (10 to 34) | 6,413 to 6,424 (+0.2 %) | 6,501 to 6,528 (+0.4 %) |
| Akerselva | 0.12, 0.16, 0.2, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | rock, fern, grass, railing | warehouse, house, tree, birch | 36 % (31 to 39), 32 % (27 to 34) | 6,587 to 6,591 (+0.1 %) | 6,697 to 6,704 (+0.1 %) |
| Nordmarka | 0.12, 0.16, 0.2, 0.3, 0.4, **0.6**, 1, **1.5**, 1.75 | 7, 9 | branch, stump, fern, rock | spruce, birch, cabin | 11 % (0 to 33), 11 % (0 to 33) | 6,359 to 6,382 (+0.4 %) | 4,256 to 4,262 (+0.1 %) |
| Stortinget | 0.12, 0.2, 0.3, 0.4, **0.6**, 1, **1.5** | 5, 7 | railing, bollard, bench, post | pillar | 9 % (0 to 15), 8 % (0 to 14) | 3,231 to 3,231 (+0.0 %) | 2,939 to 2,941 (+0.1 %) |
| Ekeberg | 0.12, 0.2, 0.3, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | fern, stump, rock, branch, grass | tree, spruce, house, birch | 22 % (0 to 39), 20 % (0 to 36) | 6,425 to 6,521 (+1.5 %) | 6,718 to 6,766 (+0.7 %) |
| Gamle Oslo (`nabolaget`) | 0.12, 0.16, 0.2, 0.3, 0.4, **0.6**, 1, **1.5** | 6, 8 | railing, bollard, snowbank, post | house, block, tree | 35 % (31 to 42), 34 % (30 to 40) | 9,612 to 9,638 (+0.3 %) | 9,708 to 9,734 (+0.3 %) |
| Bygdøy | 0.12, 0.2, fjord plane, 0.4, **0.6**, 1, **1.5** | 5, 7 | rock, kelp, post, grass | tree, house, birch, ship | 26 % (13 to 33), 21 % (11 to 26) | 4,111 to 4,114 (+0.1 %) | 4,178 to 4,181 (+0.1 %) |
| Vigelandsparken | 0.12, 0.15, 0.2, 0.3, 0.4, **0.6**, 1, **1.5** | 6, 8 | grass, railing, bench | tree, hedge, birch | 31 % (26 to 35), 26 % (20 to 34) | 5,272 to 5,275 (+0.1 %) | 5,358 to 5,361 (+0.1 %) |
| Korketrekkeren | 0.12, 0.2, water plane, 0.4, **0.6**, 1, **1.5** | 5, 7 | branch, snowbank, stump | spruce, cabin | 22 % (2 to 36), 20 % (2 to 32) | 2,899 to 2,949 (+1.7 %) | 2,993 to 3,045 (+1.7 %) |
| Østensjøvannet | 0.12, 0.2, lake plane, 0.4, **0.6**, 1, **1.5**, 1.75 | 6, 8 | reeds, grass, rock | birch, tree, house, spruce | 39 % (32 to 45), 43 % (26 to 63) | 9,233 to 9,259 (+0.3 %) | 9,367 to 9,393 (+0.3 %) |
| Bjørvika | 0.12, 0.2, fjord plane, 0.4, **0.6**, 1, **1.5** | 5, 7 | bollard, rock, barrier, kelp | block, crane, ship, warehouse | 36 % (33 to 42), 31 % (28 to 37) | 8,247 to 8,453 (+2.5 %) | 8,183 to 8,389 (+2.5 %) |
| Gamlebyen | 0.12, 0.2, **0.4**, **0.6**, 1, **1.5** | 3, 6 | headstone, graverail, grass | house, tree, church | 65 % (45 to 85), 64 % (46 to 85) | 5,580 to 5,758 (+3.2 %) | 5,328 to 5,537 (+3.9 %) |
| The encore | 0.12, 0.2, 0.4, **0.6**, 1, **1.5** | 4, 6 | barrier, grass, rock | tent, tree | 34 % (25 to 41), 29 % (22 to 35) | 2,081 to 2,085 (+0.2 %) | 2,176 to 2,180 (+0.2 %) |

So every level has six speeds or more (six to nine; Gamlebyen and the encore six, from three and four), ten to thirteen upright. No
level's heaviest frame draws more than 4 % more (Gamlebyen on its side, +3.9 %; Rådhuset upright +3.8 %); the copies a frame grow 1 to
9 % (the encore upright, 279 to 303), within the rule too. The frame's time on the Pi's headless Firefox (noisy, "about" only): upright
39.0 ms to 43.4 on average over the 85 places (median +4.2 ms, about a tenth), on its side 22.9 to 23.8 (median +0.9). Before
the skirt was bounded (below) it was +7.8 ms upright: `../../../../../docs/games/handbook/lessons.md`, "Self-copies are not free".

The upright sky, counted fairly:

| Level | Plain sky rows (fair count), before and after | The tallest plain stretch of sky, before and after |
|---|---|---|
| Akerselva | 36 %, 31 % | 13 %, 6 % |
| Akershus | 22 %, 16 % | 10 %, 5 % |
| Bjørvika | 36 %, 29 % | 15 %, 8 % |
| Bygdøy | 26 %, 20 % | 14 %, 6 % |
| Ekeberg | 22 %, 20 % | 11 %, 5 % |
| The encore | 34 %, 29 % | 18 %, 7 % |
| Gamlebyen | 65 %, 62 % | 30 %, 28 % |
| Holmenkollen | 29 %, 18 % | 8 %, 8 % |
| Korketrekkeren | 22 %, 20 % | 9 %, 6 % |
| Langkaia | 50 %, 45 % | 16 %, 11 % |
| Gamle Oslo | 35 %, 34 % | 20 %, 14 % |
| Nordmarka | 11 %, 11 % | 5 %, 5 % |
| Østensjøvannet | 39 %, 42 % | 19 %, 8 % |
| Rådhuset | 31 %, 24 % | 13 %, 8 % |
| Slottet | 32 %, 27 % | 18 %, 8 % |
| Stortinget | 9 %, 8 % | 1 %, 1 % |
| Vigelandsparken | 31 %, 23 % | 17 %, 7 % |

The sky's plain rows fall by 0 to 11 points; the tallest plain stretch halves in most levels (the bands and the ridge break it), but
not at night: Gamlebyen's sky is still two thirds plain and Gamle Oslo's a third (the cloudlets are faint and the ridge dark at
night, and at twilight, as Østensjøvannet's sky is: there the cloudlets are a shade off the sky, seen up close and not by the measure).
Østensjøvannet's plain rows rose by three points, which I could not explain from its pictures (the ridge is there, the bands faint).
**Partly done**: the sky is layered, not full; by night and at twilight it is nearly as plain as it was.

## The measures

All on the Pi, one heavy job at a time; scripts and logs under `~/.cache/claude-scratch-larshansen/o81/` (`bin/`, `tests/`,
`timing/`, `work/`).

- **Tests.** pixelkit 185 pass, maze 269, landing 18, qr 23, no fails. The viking suite: 757 pass, 0 fail (main 753), and with
  `REACH=classic` 757 pass, 0 fail.
- **Typechecks.** `tsc --noEmit` inside each app and package and from the root (viking, landing, iron-maze, portfolio, qr, pixelkit,
  maze): all fourteen exit 0.
- **Build.** `bun run build` at the root: every app built, exit 0, no error (`work/build-root.log`, and again on the last code,
  `work/build-root2.log`).
- **The first script.** 58,157 bytes by GNU gzip (was 58,000: +157; the cap 58,500), `index-4-76_iMW.js`, raw 143,877, the same in
  the root build. Each chunk's growth (gzip, before to after): feel +7,244 (the band, the mid-ground, the street's line, the skirt,
  Langkaia's band; 72,211 to 79,455); gamlebyen +242 (its near layer); the other levels +50 to +107 each (their `band` and `midground`
  lines); index +157; the rest between -2 and +10. In all 446,610 to 455,278 (+8,668).
- **The front page.** 28 of 28 reference pictures byte-identical (taken from the root build served on 5186). `apps/landing`,
  `packages/`, `infra/`, `.github/` and `docs/games/aspects/`: no change against origin/main 6526791.
- **Run files, the maze, the ghosts.** Every run file byte for byte as order 80's (origin/main's code): the sloppy player on seeds 201
  to 260 at ±2 and ±4 in every level and the encore, classic, snappy and snappy on its own routes, 17 files each, the same md5s. The
  maze: its runs on origin/main's archive and on the branch print the same, the ghosts are the same file, and main's ghosts replayed on
  the branch end all seven in the finish.
- **`hear.ts --check`.** Clean: "none at -1 dBFS or over" (exit 0).
- **Order 51's walk.** All 380 pictures differ (190 by day, 190 under each level's sky, 390 x 844, against order 80's walk on
  origin/main's code), as they must: every frame has the band at its foot, the mid-ground behind the street, upright the cloud bands
  and the ridge, and where the view stands over the street the far layers higher. The change starts 144 pixels down at the highest
  (the sky's bands) and at 287 in the middle one; it covers 7.1 % of the picture in the middle one, 35.8 % at the most (a high camera,
  the far view lifted). What the walk held about reading is held in the suite since order 65 (what lies over a target, in
  `game/frame.test.ts`): green, and the band's own check there (nothing he must read under it at any screen) with it.
- **The palette and fore tests.** Green; the palette test takes the band's and the mid-ground's colours as fields and holds six
  depths painted in every level; `fore.test.ts` holds the band sparse, low, dark and off the roles' colours in every level.
- **The heaviest frame, by level.** Draws grow at most +3.9 % (Gamlebyen on its side), +3.8 % (Rådhuset upright), every other level
  +3.2 % or less: inside the 10 %. Images drawn grow +1 to +8.6 % (the encore upright, 279 to 303; the copied canvases). Frame time,
  `?debug&perf` in headless Firefox on the Pi (not a phone's): upright 39.0 ms to 43.4 on average over the 85 places (median +4.2 ms,
  about a tenth), on its side 22.9 to 23.8 (median +0.9). Per level in the table above; all of it in `work/perfcmp.txt`.
- **The suite's time.** Against origin/main's archive in the same hour, in turn: main 251.9 s, the branch 260.1, main 252.0, the branch
  265.2: +10.7 s on average (+8.2 and +13.2); `REACH=classic` 275.4. The first timing (13:50 to 14:13) was +16.3 on average (+12.5 and
  +20.1), over the rule: the frame walk's new checks ran at every screen every third step and cost more than the walk did (its file 29.9
  s to 63.2 in the suite). Made cheaper with the same answers (each map's tops and each step's carriers worked out once, the band
  checked once a camera a step, only what is on the screen tried against it, a hole read from its own fill and not a scan of the view),
  shown again to catch the uncapped gap. The band's part of it is in the page's code too (feel +248 bytes): it draws the same rows:
  twelve places upright taken again on the last build (Korketrekkeren's run, Bygdøy's and Akerselva's carriers, Gamlebyen, Holmenkollen,
  Langkaia; middle and heaviest) are byte for byte the pictures below. All in `timing/times.txt` and `timing/times-1.txt`.

## Pictures

Under `~/.cache/claude-scratch-larshansen/o81/shots/` (not in the repo). Taken with `tools/glance/hand.ts` and `tools/shots.ts`
through `bin/shoot.ts`, the same places, frames and seeds as `before.md`'s (`work/shots-*.tsv`: each level's start, middle and
heaviest place; each level's own sky, `feel=classic`), before from origin/main's build on 5184, after from this branch's on 5185.

- `before/plain`, `after/plain-390x844`, `after/plain-844x390`: every level's three places at both sizes, no pad (51 a size; on its
  side 50, as before: Nabolaget's heaviest place there is its middle and has its file name, as `before.md` says).
- `before/phone`, `after/phone`: the same with the touch pad, both sizes (103 each).
- `before/nb-*`, `after/nb-*`: every level's start in Norwegian, both sizes (17 each); the words are the same, the band and the
  mid-ground behind them.
- `sheet-390x844.png`, `sheet-844x390.png`: the contact sheets, every level's middle place, before beside after.
- LEVELS.html's pictures, `docs/games/shots/01-langkaia.png` to `17-encore.png` (with `16-gamlebyen-dawn.png`), retaken by
  `tools/pictures.ts`; the map's and the maze's came out byte for byte the same and are not in the change.

Show Lars first, in `shots/first5/` (before and after side by side):

1. `1-sheet-all-levels-390x844.png`: every level upright, before above after: the sky's bands and ridge, the mid-ground, the band.
2. `2-vigelandsparken-middle-390x844.png`: the upright sky most changed (cloud bands at three speeds, the ridge), the mid-ground's trees.
3. `3-radhuset-middle-844x390.png`: on its side, the mid-ground's houses behind the quay and the band's dark shapes at the foot.
4. `4-holmenkollen-middle-390x844.png`: the view high on the jump, the far layers lifted, the pit open as it was.
5. `5-bjorvika-middle-phone-390x844.png`: with the pad, the band at the foot held off the buttons, on a phone's frame.

## What only a person can judge

- Whether the scrolling reads as deep and smooth on a phone (V5.5-1): the layers part as he climbs, and the band sinks and comes back.
  Does the band's coming back (a pixel a frame) read as calm or as a stutter? Does the parting read as depth or as wobble?
- Whether the band frames the play or pulls the eye from him, upright especially (V4, G38).
- Whether each level's band and mid-ground fit the place (a person who knows Oslo).
- Whether the upright sky's bands and ridge read as a sky or as stripes.
- Whether six canvases cost a phone more than the Pi's headless Firefox shows (the browser puts the canvases together, not the game).

## To undo, one line each

- The band: in `src/main.ts`'s render, the call `feel.band(kit.depth(1.5), …)` taken out (one level's: its `band:` line in `art`;
  Langkaia's: `?? (def.id === "langkaia" ? LANGKAIA_BAND : undefined)` in `render/feel.ts`).
- The mid-ground: in the same line of `src/main.ts`, `farPass(kit.depth(0.6), () => feel!.midground(…), …)` taken out (one level's:
  its `midground:` line).
- Vertical parallax: in `src/main.ts`, `rise = feel?.rise(…) ?? 0` made `rise = 0` (every layer and the band stand as before).
- The skirt alone: in `farPass`, the line `if (s) feel?.skirt(…)` taken out.
- The upright sky's cloud bands: `alive/upright.ts`, `(w.bands ?? 3)` made `(w.bands ?? 0)`; one level's: `bands: 0` in its `weather`.
- The far ridge: `alive/upright.ts`, `if (w.ridge !== 0)` made `if (w.ridge)`; one level's: `ridge: 0`.
- Gamlebyen's near layer: `near: () => near(),` in `levels/gamlebyen.ts`'s art.
- The two new canvases: `openPage([0.12, 0.2, 0.4, 0.6, 1, 1.5], …)` back to its four, once the band and the mid-ground are out.

## Departures

- The contact sheets are whole views made by my own `bin/montage.py`, not `tools/glance/sheet.py`, which crops round a marked subject
  (an enemy, a platform) and has nothing to mark in a layer.
- The vertical share is eased toward 32 pixels (`soften`), not the whole of the view's rise: past that the far layers go with the
  ground as before. With the whole share Vigelandsparken's plateau opened a gap no skirt could fill without doubling the layers.
- The upright sky is partly filled: by night and at twilight it is nearly as plain as before.
- The evening ridge's rim is drawn toward a rose (`#c9a0a8`), not the evening's own amber, which came within 9 of the coin's colour
  (the upright test).
- `render/lights.test.ts` gained a row for Gamlebyen's near layer (its windows are lights).
- Langkaia's band is in feel's chunk (`LANGKAIA_BAND` in `alive/band.ts`), not in its level file: Langkaia is in the first script.
- The heaviest frame is within 10 % by its draws, `before.md`'s measure; by time on the Pi upright it is about a tenth more on average
  (39.0 to 43.4 ms), on its side 4 %.

## Doubts

- The frame times are the Pi's headless Firefox at a pixel ratio of 1; a phone puts six canvases together, not four, at three times
  the pixels, and nobody has timed that.
- The gap test looks at the frame walk's screens (each level's highest, lowest and furthest-from-rest camera, both sizes), not every
  frame; a gap between them would pass it. The pictures (85 places a size) showed none.
- Østensjøvannet's plain upright sky rose three points by `skyshare.py`; I could not see why.
- The band's coming back a pixel a frame after it sank under him may read as a slow slide on a phone.

## Found, not fixed

- Nothing in the repo outside what the order changed. The two pictures missing from `before.md`'s sets (Langkaia's start at one size,
  Nabolaget's heaviest on its side) are my scripts' naming, not the game's tools'.
