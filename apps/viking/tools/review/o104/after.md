# Order 104: after

The branch `grain` (on origin/main 9468cec). Code final at 38a6aa6 (items 1, 2, 4 and 6). Items 3 and 5 not done.

## 1. The items

1. **The jetty (#367 item 3): done.** `deckAt` (`alive/rise.ts`) marks the columns whose street is a deck over water or a gap. Every
   piece of the mid-ground's two rows and the layer between standing behind one is cut 4 px (`UNDER_DECK`) under the deck's own top
   (`surfaceAt`: the street's line is eased over the lower quay and the water beside the deck, 214 where Gamlebyen's deck is 208) or
   the street's line where that is higher (`deckCut`, `alive/midground.ts`), moved by the layer's share of the rise so it falls under
   the deck on the screen (`cutRow`, `cutAbove`, `RISE` from feel's `rise`); sunk pieces and windows lit after dusk are cut there too.
   The deck's five rows of planks hide the cut. First tried: placing none there; the suite's speed count (`alive/speeds.test.ts`) fell
   at Gamlebyen from 9 speeds across most of its route to 5 on its side (30 to 26 upright) and at Langkaia upright 30 to 29, so the
   pieces are kept and cut. Then the picture at 0:46 still showed the farther row's house, a trunk and a lit window under the deck (the
   eased line and the share), mended in 38a6aa6. The test (`alive/between.test.ts`, "nothing of it shows through a gap under the
   street"): 217,896 columns over decks, gaps and pits in every level; 21 views showing the layer under the deck on origin/main, 4 with
   the cut at the eased line, 0 now. Before over after at 0:46: `~/.cache/claude-scratch-larshansen/o104/crops/jetty-before-after.png`
   (the gap now shows the jetty's posts, the far bank and the water).
2. **The ground under the lane: done for the textured set's earth in every level** (`alive/ground.ts`, `deepEarth`, `deepMarks`): it
   darkens in clods from the second tile down, by lightness and the ramp's cooler shade, carries roots, seams, stones and pebbles (sand:
   ripples and a shell), placed by each piece's key; a level's own earth and concrete now know their depth. The top tile is as it was.
   **Not done: Korketrekkeren** (the snow under the run is the level's own drawing, rectangles every frame; marks there would be draws
   every frame), still 54 % plain by the order's bar. Stortinget's and Bjørvika's concrete only darken where they have depth; Bygdøy's
   hall floor (blocks) got the stains of item 4, not marks of its own.
3. **The materials that could not turn (#303 item 1): not done.** Out of time and context; brick, marble, the props' wood, the sand
   band, the water's shade and stone's light are as order 88 left them.
4. **No wall repeats (#303 item 2): done.** Blocks and deep earth in eight variants, the even columns' four and the odd columns' four
   (`piece()`), a water stain on two, a crack on two.
5. **Ekeberg's trees (#303 item 3): not done.** Out of time and context.
6. **The tool (#303 item 5): done.** `tools/glance/behind.ts` tints the street's layer for the hour and lays a level's own dark over it.

## 2. The plainness under the lane

`bun tools/glance/plain.ts --md --places=middle.tsv` (definitions in `before.md`). Before:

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

After:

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

By the order's bar (one colour on 62 of 64) every level is under 40 % but Korketrekkeren (54 %, not changed: item 2). By the second bar
("plain at a glance", 56 of 64) the five plainest went: Ekeberg 65 to 12 %, Nordmarka 60 to 31 %, Korketrekkeren 60 to 60 %
(not changed), Gamlebyen 59 to 18 %, Bygdøy 34 to 32 % (its middle is the Kon-Tiki hall's slab floor: blocks, which got only the
stains); every level but Korketrekkeren is under 40 % by both bars.

## 3. The walls

`bun tools/glance/repeat.ts --md`: identical faces side by side. Before: 2,571 pairs in all, at most 125 in one view of 30 by 15 tiles
(Rådhuset; Akershus 122, Gamlebyen 116, Slottet 113). After:

| Level | Wall tiles | Identical pairs side by side | Most in one view of 30 columns by 15 rows | Where (column) | Materials |
|---|---|---|---|---|---|
| langkaia | 377 | 0 | 0 |  |  |
| akershus | 2933 | 0 | 0 |  |  |
| radhuset | 1868 | 0 | 0 |  |  |
| slottet | 1696 | 0 | 0 |  |  |
| holmenkollen | 0 | 0 | 0 |  |  |
| akerselva | 0 | 0 | 0 |  |  |
| nordmarka | 0 | 0 | 0 |  |  |
| stortinget | 153 | 0 | 0 |  |  |
| ekeberg | 528 | 0 | 0 |  |  |
| nabolaget | 2 | 0 | 0 |  |  |
| bygdoy | 510 | 0 | 0 |  |  |
| vigelandsparken | 399 | 0 | 0 |  |  |
| korketrekkeren | 0 | 0 | 0 |  |  |
| ostensjovannet | 0 | 0 | 0 |  |  |
| bjorvika | 2316 | 0 | 0 |  |  |
| gamlebyen | 849 | 0 | 0 |  |  |
| encore | 0 | 0 | 0 |  |  |
| all | | 0 | 0 | | |

## 4. The loud views behind the lane

`bun tools/glance/behind.ts --md`, with the night: 19 before, 19 after, the same views (Nordmarka 17, its dark blue night at a value of
0.15; Gamle Oslo 2, at 1440 and 3360). With `--plain` (no night, as order 88 measured): 1 before and after (Gamle Oslo 3360, the tram).
No backdrop was changed. The table is `before.md`'s.

## 5. Measures

Finished by the builder:

- **The viking suite** after items 2 and 4 (3280afe): 993 pass, 0 fail, 337 s (after item 1's first form: 992 pass, 1 fail, the speed
  count, which led to cutting rather than removing). After the final jetty commit (38a6aa6): `alive/between.test.ts` and
  `alive/speeds.test.ts` 4 pass, 0 fail; the colour tests (`render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`,
  `alive/craft.test.ts`) 44 pass, 0 fail on 3280afe, the ratchet unloosened.
- **tsc** (the chain on 38a6aa6): apps/viking, apps/landing, apps/iron-maze, apps/qr, apps/portfolio, packages/pixelkit, packages/maze
  0 lines each. From the root `bunx tsc --noEmit` printed its help (144 lines; 1 line on the origin/main archive): there is no
  tsconfig at the root; review.sh's own root check is the one to read.
- **The first script**: 58,449 bytes gzipped (`bun run build` from the root, exit 0; origin/main 58,446).
- **Pictures**: 51 after (17 on its side, 17 upright, 17 at 1280 x 800).

**Running when the builder handed back** (`~/.cache/claude-scratch-larshansen/o104/bin/measures104.sh`, started 11:54 on 38a6aa6, its
log `work/measures.log`, about two hours): order 51's walk (both builds), perf at the 85 places twice before and after, the mirrored
walk, the suites (origin/main, the branch, the branch with the classic body) and their times, the classic proofs, the packages' tests,
the front page's 28 pictures, `hear.ts --check`, links.ts, and the run files and the maze's ghosts against order 103's. The lead
finishes these. The cost should not move: no new rectangle or copy a frame (one copy a tile as before; the cut is a clip on pieces
already drawn), but it is not yet measured.

**Finished by the lead** (the chain's log `work/measures.log`, ended 14:23; perf rerun by `o104/bin/perfagain.sh`, `work/perf-max.txt`):

- **The suites:** origin/main 992 pass, 0 fail, 331.2 s; the branch 993 pass, 0 fail, 332.5 s; the branch with `REACH=classic` 993
  pass, 0 fail, 341.3 s. Classic proofs 32 pass, 0 fail. The packages' tests pass.
- **Unchanged:** the run files 51 of 51 byte-identical to order 103's (classic, snappy, snappy's own routes); the maze's runs differ
  only in the path they name; its ghosts identical (07b7a1800948). The front page 28 of 28 byte-identical. `hear.ts --check` exit 0.
- **Order 51's walk:** 118 of 380 frames byte- or pixel-identical, 262 changed (the ground under the lane and the walls' faces).
- **The mirrored walk:** 33 pass, 1 fail (Korketrekkeren), as order 103's.
- **links.ts:** 241 of 241 addresses came up as named, in one run.
- **Cost** (the chain's perf step ran without the places lists and measured nothing; rerun by the lead at 14:24): draws at a level's
  heaviest frame +0.2 % at most (Vigelandsparken 2,664 to 2,668; Akerselva +2, Ekeberg +1, every other level the same), upright; on its
  side the same. Frame time at the ten heaviest places 48.8 to 49.1 ms upright (Nordmarka's night the heaviest, 72 to 73 ms), 17.7 to
  17.7 on its side.

## 6. Pictures

`~/.cache/claude-scratch-larshansen/o104/shots/`: `before-side`, `before-upright`, `before-desk` (origin/main) and `after-side`,
`after-upright`, `after-desk` (38a6aa6), 17 each; `try-side/gamlebyen.png` (the jetty at 0:46 on 38a6aa6). Crops:
`~/.cache/claude-scratch-larshansen/o104/crops/` (`jetty-before-after.png`, `jetty-gap-try.png`, `desk-*.png` before | after at 2x,
`deep-try2.png` and `nm-try3.png` from the tool). What the plainness counted: `plain-before/*.ppm`, `plain-now/*.ppm` (`--raw`).

The first five to look at: `crops/jetty-before-after.png` (the gap under the deck); `crops/desk-ekeberg.png` (the earth, before |
after: clods are square-ish, 4 x 4); `after-side/nordmarka.png` (its earth now goes near black at depth, the deepest tone of its
ramp); `after-side/gamlebyen.png` (the quay's earth); `after-side/akershus.png` (the fortress, eight variants).

## 7. For Lars (what only a person can judge)

- Does the ground under the lane read as earth (Ekeberg, Gamlebyen, Nordmarka) on a phone, or as noise? Are the clods too square?
- Does anything under the lane pull the eye off him? Nordmarka's goes near black at depth: too dark?
- Akershus: can he find the same stone twice? Do the stains read as an old wall or as dirt?
- Gamlebyen's jetty at night: does the gap under the deck read as water and the far bank?

## 8. Undo, each in one line

- The deck: `deckCut` returns `undefined` (`alive/midground.ts`); `surfaceAt`, `deckAt` and `RISE` may stay unused.
- The deep earth: `earth()`'s `k.depth >= 1` branch and `deepMarks` out (`alive/ground.ts`).
- The depths: `DEPTHS` back to 3 and `tile()`'s depth line out.
- The walls: `piece()`'s `v` back to `Math.floor(hash(c, r, 7) * 4)`, the stain out, the crack on `v === 3`.
- The tool: `behind.ts --plain`.

## 9. Departures, doubts, found and not fixed

- **Items 3 and 5 not done** (the materials that could not turn; Ekeberg's trees): out of context; #303 items 1 and 3 stay open.
- **Korketrekkeren** (54 % plain, 60 % at a glance) not changed: its snow is the level's own per-frame drawing (`levels/korketrekkeren.ts`,
  `theRun`); marks there need a cached piece first.
- **The order's plainness bar** passed nearly everything before any change; a second bar (56 of 64) is added and both are printed.
- **The lead's diagnosis of the jetty** was half right: the house was the mid-ground's farther row (0.5), not the layer between, and it
  stood in the gap because the street's line is eased under the deck beside the lower quay. Both rows and the layer are cut now.
- **The loud views with the night** are 19, not 1: Nordmarka's dark blue night counts by HSV saturation at a value of 0.15. Whether a
  value floor belongs in the measure is the lead's to decide (`behind.ts`).
- **Clods are square** (a 4 x 4 noise): they read as soil at desktop size; rounder clods are a tuning of `deepEarth` if Lars finds them
  blocky.
- **Nordmarka's deep earth** is its ramp's darkest (the trunks' near black) at two thirds: right for a night forest, maybe too dark.
- **Bygdøy's middle** is the Kon-Tiki hall's floor (blocks), not sand: it got stains, not ripples (32 % at a glance).
- **The root tsc** printed its help in the chain (no tsconfig at the root); not a change of this order.

## 10. The branch

`grain`, on origin/main 9468cec: 6f6dd3f (the order), 697acda and d48168e (item 1, first forms), a2fa436 (before.md, the tools,
item 6), 3280afe (items 2 and 4), 32ecf2d (docs), 38a6aa6 (item 1, final), 58b6cca (docs), and this file's commit. Not pushed.
