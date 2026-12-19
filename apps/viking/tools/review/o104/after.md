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

| encore | 0 | 0 | 0 |  |  |
| all | | 0 | 0 | | |

## 4. The loud views behind the lane

`bun tools/glance/behind.ts --md`, with the night: 19 before, 19 after, the same views (Nordmarka 17, its dark blue night at a value of
0.15; Gamle Oslo 2, at 1440 and 3360). With `--plain` (no night, as order 88 measured): 1 before and after (Gamle Oslo 3360, the tram).
No backdrop was changed. The table is `before.md`'s.
