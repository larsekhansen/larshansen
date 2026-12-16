# Order 103: after

The branch `between` from origin/main (order 102 merged). Before: `before.md`. ADR 0085. Proposed scores: `aspects.md`. The speeds
after: `speeds-after.md`. The figures against the new layer: `contrast.md`.

## 1. Each item

1. **Count the speeds: done.** `alive/speeds.test.ts` (about 10 s, four workers) counts, for every level and the encore, on its side
   and upright, the distinct speeds that carry 16 pixels or more nothing nearer covers, at twelve places of its scripted route, prints
   the table, and holds each level's count anywhere and across most of the route. The before (`before.md`) was committed with it.
2. **The layer between: done, in every level and the encore.** A seventh canvas at 0.8 of the camera, a few nearer pieces at 0.9 on
   it (`alive/between.ts`, `art.between`). Each level's own things (its row in the table below), hazed into the far air, lamps lit
   after dusk, following the camera vertically by their own share upright (ADR 0063), dropped at rung 0, at the ground's speed with
   reduced motion. Behind the street's canvas: nothing new is drawn over him, an enemy or a pickup. Cost: one canvas composed a frame
   and one copy a piece (two to five on a screen): each level's heaviest frame at most +0.4 % draws, about 0.6 ms more a frame at the
   ten heaviest places; the first script 6 bytes more (58,446).
3. **More speeds where fewest: partly.** A farther mid-ground row at 0.5 (Akershus, Holmenkollen, Gamlebyen, Stortinget) and the layer
   denser at Akershus, Bygdøy, Bjørvika and Stortinget. On its side every level shows 10 to 13 speeds somewhere; across most of the
   route 9 to 11, but **Akershus and Stortinget, 7**. Upright 11 to 34 anywhere; across most of it 19 to 34 but **Stortinget, 9**.
   Why: Akershus's route climbs the fortress far over the street's line the layers stand on (at most places the 0.5, 0.6, 0.8 and 0.9
   rows are under the view); Stortinget's station wall (the street's backdrop) covers the band behind the lane. Both need the level's
   own place for a layer, not more of the same; not done.
4. **Night skies (#338 item 1): not reached.** Slottet's and Østensjøvannet's tall sky after dark lit from under by the town's glow:
   Slottet 30.0 to 29.6 %, Østensjøvannet 30.4 (unchanged), Stortinget 34.8 (unchanged). More thin clouds after dark were tried and
   taken back (a quarter of a point). The empty rows are the band between the bar and the ridge, and at Stortinget the station's tiled
   wall darkened by the night's tint (no sky at all). The test now prints every level's night count and holds the three where they are.

## 2. Speeds per level, before and after

`alive/speeds.test.ts`; before at item 1's commit, after on the final code (`speeds-after.md` has every speed by name). On its side
(844 x 390): anywhere along the route, then across most of it. Upright (390 x 844): anywhere, then most.

| Level | Side before | Side after | Upright before | Upright after |
|---|---|---|---|---|
| Langkaia | 10, 9 | 12, 11 | 29, 28 | 31, 30 |
| Akershus | 10, 7 | 13, **7** | 20, 18 | 23, 19 |
| Rådhuset | 10, 9 | 12, 11 | 18, 18 | 20, 20 |
| Slottet | 10, 9 | 12, 11 | 21, 20 | 23, 20 |
| Holmenkollen | 8, 6 | 11, 9 | 25, 25 | 28, 28 |
| Akerselva | 10, 9 | 12, 10 | 20, 19 | 22, 19 |
| Nordmarka | 8, 7 | 10, 9 | 29, 26 | 31, 28 |
| Stortinget | 8, 7 | 11, **7** | 8, 8 | 11, **9** |
| Ekeberg | 9, 8 | 11, 10 | 17, 17 | 19, 19 |
| Nabolaget | 8, 8 | 10, 10 | 27, 26 | 29, 28 |
| Bygdøy | 9, 9 | 11, 11 | 23, 23 | 25, 23 |
| Vigelandsparken | 9, 9 | 11, 11 | 22, 22 | 24, 24 |
| Korketrekkeren | 9, 9 | 11, 11 | 23, 23 | 25, 25 |
| Østensjøvannet | 9, 9 | 11, 11 | 32, 32 | 34, 34 |
| Bjørvika | 9, 9 | 11, 9 | 23, 23 | 25, 25 |
| Gamlebyen | 8, 6 | 11, 9 | 29, 27 | 32, 30 |
| The encore | 8, 8 | 10, 10 | 22, 21 | 24, 21 |

In bold, under the order's nine on its side and eleven upright across most of the route. Upright the tall sky's own speeds are most of
the count (`speeds-after.md`); Stortinget, which has no tall sky (the station), is the poorest.

## 3. The layer between, by level

Each at 0.8 of the camera, the nearer ones at 0.9. Lowest figure contrast (ΔE, CIEDE2000, him and the level's enemies against the
layer's colours at the level's hour, `contrast.md`); the before column there is the same figures against what stood behind the lane.

| Level | At 0.8 | Nearer, at 0.9 | Lowest ΔE |
|---|---|---|---|
| Langkaia | masts, lamps, bollards, railings | bollards, lamps | 11.5 |
| Akershus | trunks, mooring posts, lamps, a mast, a parapet, a flag (denser, gap 80) | posts, a lamp | 9.1 |
| Rådhuset | lamps, masts, bollards, trunks, railings | bollards, lamps | 10.0 |
| Slottet | lamps, trunks, railings, birches | lamps, trunks | 16.2 |
| Holmenkollen | spruces, fences, a flag, birches, in snow | spruces, posts | 14.0 |
| Akerselva | lamps, trunks, railings, birches | lamps, trunks | 15.4 |
| Nordmarka | spruces, birches (gap 90) | spruces, birches | 7.9 |
| Stortinget | columns, lamps (gap 70) | columns | 11.6 |
| Ekeberg | trunks, spruces, lamps, birches | trunks, spruces | 12.7 |
| Nabolaget | lamps, trunks, fences, birches, in snow | lamps, posts | 11.5 |
| Bygdøy | trunks, masts, birches, fences (gap 80) | posts, trunks | 12.0 |
| Vigelandsparken | lamps, trunks, railings | lamps, trunks | 17.2 |
| Korketrekkeren | spruces, lamps, fences, in snow | spruces, lamps | 11.0 |
| Østensjøvannet | reeds, birches, trunks, fences | reeds, birches | **7.7** |
| Bjørvika | lamps, fences, masts, bollards (gap 80) | bollards, lamps | 9.4 |
| Gamlebyen | the churchyard's trunks and wall, lamps, birches | trunks, lamps | 13.6 |
| The encore | light towers, flags, trunks, lamps | flags, trunks | 12.7 |

The farther mid-ground row at 0.5: Akershus (towers, ships, walls), Holmenkollen (spruces, a cabin), Gamlebyen (houses, trees),
Stortinget (pillars). The lowest of all: 7.7 at Østensjøvannet (his grey #6b7480 against the reeds' hazed green #778263); before, the
lowest against what stood behind the lane was 3.2 (the same level, his blue against the water). Colours only: where a figure crosses a
piece was not measured in pictures.

## 4. The night upright, before and after

The eye's stricter count, the rows over his head at night (`render/upright.test.ts`): Slottet 30.0 to **29.6 %**, Østensjøvannet 30.4
to **30.4 %**, Stortinget 34.8 to **34.8 %**. The order's 25 % not reached at any of the three. Held by the test at 30, 30.5 and 35 %.

## 5. The measures

All held: suites green, tsc clean, the build clean and the first script under its limit, the run files and the maze's ghosts
byte-identical, the front page 28 of 28, hear.ts, links in one run, the frame walk (`game/frame.test.ts`, in the suite), the mirrored walk no worse, the suite +11.7 s, the
draws +0.4 % at most.

Mine, on the branch:
- **Viking suite** after item 1's commit: 989 pass, 0 fail (348 s). After items 2 and 3 to 4: not run on its own (section 9); the
  chain's suites below are the measure on the final code.
- **The speeds test** and **the layer's no-pop test** (`alive/between.test.ts`: 57,094 pieces followed step to step, 0 popped): pass.
  The palette, fore and air tests pass (47).
- **The night test** (`render/upright.test.ts -t "at night"`): passes, holding the three where they are.
- **The contrast table** (`contrast.md`): lowest 7.7 ΔE.

The measures chain (`~/.cache/claude-scratch-larshansen/o103/bin/measures103.sh` on 8a1b48b, the final code; each result in
`~/.cache/claude-scratch-larshansen/o103/work/`):
- **tsc**: 0 lines in each app and package (`tsc.txt`).
- **The root build** (`bun run build`): exit 0; the first script **58,446 bytes** gzipped (origin/main 58,440; the limit 58,500).
- **Order 51's walk**: 380 frames, 113 byte-identical, 267 differ (`walk-final.txt`). The most changed are Østensjøvannet's twelve
  frames in its own sky (36,000 px each): the town's glow added for item 4 lights its twilight clouds and horizon from under, mauve
  (looked at: calm, but it did not move the night count; section 9). Next, Gamlebyen's harbour (5,600 px: the farther row's house and
  trees and the layer's wall behind the pier, seen between its piles as the mid-ground's house was before) and Korketrekkeren
  (4,300 px: dark spruces of the layer behind an enemy and the barrier). Looked at, those three.
- **Draws** (ADR 0063's rule, `?debug&perf`, rects and copies, `perf-max.txt`): each level's heaviest frame grows at most **+0.4 %**
  (Gamlebyen upright; the heads on its side), within the 10 %. 85 places upright; on its side the 10 places of order 99's list (two
  levels only).
- **Frame time** at the ten heaviest places, two runs each: upright 46.9 to **47.6 ms** mean (Nordmarka's middle 71.1 to 71.3 ms, the
  heaviest), on its side 18.0 to **18.6 ms**. About 0.6 ms more a frame (the seventh canvas composed); headless Firefox on the Pi, not
  a phone.
- **The mirrored walk**: 33 pass, 1 fail (Korketrekkeren), as order 102's.
- **The suites** the same hour: origin/main's 988 pass, 0 fail (321.5 s); the branch's **992 pass, 0 fail (333.2 s, +11.7 s**, within
  the 15); with `REACH=classic` 992 pass, 0 fail (339.3 s). The classic proofs 32 pass, 0 fail. Pixelkit 226 (and with
  `REACH=classic`), maze 269, landing 18, qr 23: all pass (`packages.txt`).
- **tsc from the root**: there is no project there, so tsc prints its help: 144 lines on the branch and on origin/main when run again
  by hand; the chain's first count on the branch was 147 (three lines more, not kept; I take them for bunx's own lines, not verified).
- **The front page**: 28 of 28 byte-identical (`front.txt`). **`hear.ts --check`**: exit 0.

- **links.ts**: 238 of 238 addresses came up as named, exit 0, in one run (2,047 s; the three new ones are for-lars's).
- **The run files**: 51 of 51 byte-identical with order 102's (classic, snappy, snappy on its own routes; `runfiles.txt`). **The
  maze's ghosts** byte-identical (07b7a1800948 both); its runs' report differs only in the line naming the folder (`maze-runs.diff`).

Every measure of the chain finished (`work/measures.log`, MEASURESDONE 15:07).

## 6. Pictures

Under `~/.cache/claude-scratch-larshansen/o103/shots/`: `before-side/`, `before-upright/` (origin/main's build) and `after-side/`,
`after-upright/` (the final build), every level's middle and the encore, classic feel; `parallax-before-side/` and
`parallax-after-side/` (Rådhuset, Vigelandsparken, Nabolaget, three frames 40 art px of camera apart); `night-before/`, `night-after/`
(Slottet, Østensjøvannet, Stortinget upright at night); contact sheets in `sheets/`. Looked at, all. The first five for the lead:

1. `parallax-after-side/vigelandsparken-{0,1,2}.png` against `parallax-before-side/`: darker crowns and lamp posts behind the bridge's
   parapet, sliding between the far trees and the lane. The clearest of the order.
2. `parallax-after-side/radhuset-{0,1,2}.png`: a tree and small lamps behind the quay; the tree stands behind him and behind the
   Rådhusbrygga sign in the second frame (the sign and he are over it, and read).
3. `after-side/korketrekkeren.png` against `before-side/`: a spruce of the layer stands right behind the red and white barrier; it
   still reads, but the spot is busier. The one place I doubt.
4. `after-side/gamlebyen.png`: night; a trunk and a lit lamp at the left, quiet.
5. `after-side/stortinget.png` and `after-upright/stortinget.png` against before: no change to see. The station's wall covers the
   layer; this is the level the order wanted most.

At most middles the layer is hard to see in a still (Akershus: he is high over the water; Slottet: the facades); it shows in motion and
at the street's height. No person has seen it move.

## 7. For Lars

`docs/games/handbook/for-lars.md`, "The depth between (103)": Slottet's park (do the lamps and trees feel close?), Langkaia at night
(the quay's lit lamps and masts; too busy?), Nordmarka (do the spruce trunks ever hide what is coming?).

## 8. Undo, each change one line

- The layer between everywhere: drop `0.8` from `openPage([...])` and from main.ts's `for (const f of [0.6, 0.8])` and `light.ts`'s list.
- One level's layer: delete its `between:` line in `src/levels/<level>.ts` (Langkaia's: `LANGKAIA_BETWEEN` in feel's file).
- The farther row at one level: delete `farther: {...}` from its `midground:`.
- Posts and reeds in water: `between.ts`'s clearance kind back to `p.kind === "mast" ? "ship" : "house"`.
- The mast's warm stays: `#b3a88f` back to `#7b7f84` in `lantern`'s mast.
- The night glow at Slottet and Østensjøvannet: drop `glow: "#5a4868"` from their `skyBand`.
- The speeds count: delete `alive/speeds.test.ts`, `speedcount.ts`, `speeds.worker.ts`; `sped()` returns true on the page and may stay.
- The night's held count: `NIGHT_HELD` and its test in `render/upright.test.ts`.

## 9. Departures, doubts, found and not fixed

- **Item 3 not met at two levels**: Akershus and Stortinget keep 7 speeds across most of the route on their side, Stortinget 9
  upright (the order: 9 and 11). Akershus's route climbs the fortress far over the street's line the layers stand on
  (`alive/rise.ts`'s `streetAt`); Stortinget's station wall (`art.back`) covers the band behind the lane.
- **Item 4 not met**: the three nights stay at 29.6 to 34.8 %. More thin clouds after dark (`alive/upright.ts`) gave a quarter of a
  point and were taken back. Stortinget's rows over his head are the station's wall darkened by the night's tint, not a sky.
- **The layer is behind the street's backdrop**, so where that backdrop fills the band behind the lane it is seen only in its gaps
  (Stortinget, Slottet's facades): a departure from "close behind him" there, chosen so nothing new is ever over him (ADR 0085).
- **The suite after each item**: run after item 1 (989 pass, 0 fail, 348 s); not run on its own after items 2 and 3 to 4, to keep one
  heavy job at a time; the chain's suites on the final code are the measure (section 5).
- **Found, not fixed**: the upright test's composer (`render/uprightframe.ts`) does not draw the mid-ground or the layer between, so
  its counts leave them out (drawing them there changed none of the three nights; taken back).
- **Østensjøvannet's glow**: added for item 4, it changes its own twilight sky (the walk's most changed frames: the lower clouds and
  the horizon lit mauve from under) and did not move its night count. Calm to my eye; one line to undo (section 8) if the lead or Lars
  would rather not have a change that bought nothing measured.
- **Doubt**: Korketrekkeren's middle, a spruce right behind the red and white barrier (picture 3 above).
- **Doubt**: the speed count counts a speed from 16 pixels nothing nearer covers; a thin sliver counts as much as a row of trees.
  "Most of the route" (half of twelve places) is the stricter figure and the one the order asked for.
- **Colours only**: the contrast table compares colours, not where a figure crosses a piece.
- **Not seen in motion** by a person; the parallax stills are three frames.
- **Found in review (the lead)**: on Gamlebyen's jetty at night on its side (`after-side/gamlebyen.png`, 0:46) the layer's pieces show
  their lower part through the gap under the deck: a house's lit windows and a tree's trunk standing in the water. The pieces stand on
  the street's line with their feet run on under it; where the street is a deck over water the feet are seen. Filed, not fixed.
- **The lead's review** (review.sh on 06ba14e): exit 0 ten times; the viking suite 992 pass, 0 fail; links.ts 238 of 238; the first
  script 58,446 bytes; the front page 28 of 28; no headless Firefox left. Looked at: the parallax stills at Vigelandsparken and
  Rådhuset, every level on its side after, Korketrekkeren and Gamlebyen before and after, the three nights upright.

## 10. The branch and commits

`between`, from origin/main (order 102 merged), not pushed:
b4015a8 the order; 86faf30 item 1, the speeds counted; 40f73ad item 2, the layer between; ca9b4ac items 3 and 4; eee9920 for-lars;
8a1b48b the mast's stays and the contrast table; 80a51e6 ADR 0085 and the docs; 49dfade a comment and the table's header; 46721da
and the next, this after.md. Nothing runs in the background.
