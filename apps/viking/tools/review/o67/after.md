# Order 67: the plainest things, again: what was done

Built on branch `plainest-again` from `origin/main` at `1ea9735` (order 66 merged) on 6 December 2026
(`docs/games/orders/67-the-plainest-again.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin,
door, enemy placement or behaviour, no word (`game/story.ts` and every words file untouched; the fault kept in `game/faults.test.ts`
kept). Drawing only, and the props test's tables for it. Nobody real drawn; no real band, logo or artwork (the Wheel of Life and the
ship are the game's own drawings of them; no name is written on anything: Fram's name is four blocks as before, the kiosk's sign is
blocks).

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o67/`: `shots/handback/` (each thing before
and after at four times, `<thing>-4x.png`, and in place as a phone opens it at 390 x 844 and 844 x 390, by day and under its sky,
`<thing>-inplace.png`), `shots/four/c4/` (the four-times pictures of both builds), `shots/inplace67/` (the in-place page from both
builds), `shots/screens-main-390/` (the screens between, item 1), `walk/main/`, `walk/wip/` (order 51's walk from both builds),
`figures-main/`, `figures/` (the page of every figure from both), `work/` (lists, logs, sheets, `mont/` the montages), `docs/` (the
pages of addresses), `bin/` (the scratch scripts, named in `handbook/resources.md`), `sloppy/`, `runs/`, `main/` (origin/main unpacked
and built, served on 5186 and 5187; the branch's build on 5184 and 5185).

## Item by item

| Item | Done? |
|---|---|
| 1. Mark everything again | Done: `before.md`. Every sheet of the figures tool (192 on origin/main) in montages; every level every 22 columns at 390 x 844 by day and under its own sky (380 pictures) and the encore; the screens between (the map in its states, the cards, the mound's seven levels, the encore; 39 addresses as a phone opens them); the candidates at four times by day and under their skies (44). Order 51's table again with the mark of orders 51 to 53, 57, 58 and 65 beside today's; nine 3s, ranked, then the worst 2s; what is left by its idea named |
| 2. Redraw from the top | Done for all nine 3s and one of the worst 2s (Østensjøvannet's hides): thirteen things in ten places (below). Not strictly in the ranking's order: Bygdøy's were taken together while its file was open (the ranking's 1, then 5, 4, then 3, 2, 6, 7, 8, 9, then the hides); each was finished (drawn, photographed at four times, its tests) before the next. Every one reads better to my eye in place at phone size than what it replaced (the pictures in `shots/handback/`); none was kept old |
| 3. Mark the table again | Done: below, every remaining 3 (none) and 2 named with why it stays |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars: three lines), DESIGN ("Props at arm's length"), ADR 0051 amended (and its line in the index), `before.md`, this file; LEVELS.html's pictures retaken where they changed (below) |

## 2. What was redrawn, from the top

Each is a piece of the props kit kept and copied while it is on the screen (one copy a frame where it was tens to hundreds of
rectangles), or a carrier's piece copied where it goes; each keeps its place, its box and its beat, and every top he stands on, every
door and every ledge is the map's and where it was, to the pixel. Every colour passes the palette, props, warning and lights tests
(the props test's tables below). Nothing new moves, with reduced motion or without: every piece is still, and the carriers move as
they did. Before and after: `shots/handback/<thing>-4x.png` and `<thing>-inplace.png`.

| # | Thing | Where (file, function) | Was | Now | Mark |
|---|---|---|---|---|---|
| 1 | **The Oseberg ship on its cradle** | `levels/bygdoy.ts` (`osebergPiece`, `longship`) | rows of two browns in bands of four, a dark bar for the gunwale, square shields of eight pixels in cream and yellow, its stems strings of 3 x 3 blocks, the mast a bar, the cradle three blocks; kept in strips | a clinker hull of oak: eleven strakes a side running level amidships and sweeping up into the stems, each lit along its top and shaded at its lap, rivets along the laps, a scarf where planks meet, the top strake lit under the gunwale, the lower strakes in the hall's shadow, the keel darkest; the gunwale he walks lit along its top, where it was; the oar ports along its side, the four the oars come out of at the stern first; the stems five pixels thick tapering to two, rising and curling into spirals, lit on the side toward the light, carved down their middle, the prow's spiral ending in a snake's head; the mast lit down its left on its step, its cap, the stays; the cradle's timbers with their grain. No shields (see "Departures") | 3, 1 |
| 2 | **St. Clement's ruin** | `levels/gamlebyen.ts` (`churchPiece`, `church`) | a mass of one dark grey in two-pixel columns with a ragged top, a joint line every ten pixels, a paler block now and then; two arched windows as dark cut-outs; and its joints and blocks drawn on above its broken top, a lattice in the sky (see "Found") | rubble in rough courses three to five pixels deep, each stone its own width and shade, lit along its top and left, its foot and right in shade, the mortar dark between; the broken top lit along its stones, weeds and grass growing out of it; the two arched windows in dressed stone, their voussoirs lit on the arch's left, the night through them, a sill. Its outline is the old one; its top is no ledge, as before | 3, 1 |
| 3 | **Frognerseteren and the sledge shed** | `levels/korketrekkeren.ts` (`frognerPiece`, `frognerseteren`) | log walls as bands four pixels high of two browns with a dark line, warm windows as squares with a bar, the roof eighteen rows of one shingle with a pale row every fourth, the balcony's rail bars in a warm brown | the props kit's log wall: round tarred logs lit along their tops, the chinking, checks and knots, the ends standing out at the corners; the windows framed in the carving's weathered wood, small panes of warm glass, a mullion and a transom, a sill; the props kit's shingles in courses with snow along the ridge and caught on the courses, the eaves' snow as before; the balcony's floor and a rail of turned balusters in the carving's wood, its posts; the shed in lighter logs. The dragon heads, the barge board and the skis are the kit's, over it, as before; the hire sledges as before | 3, 1 |
| 4 | **The loft over the passage and the two storehouses** | `levels/bygdoy.ts` (`loftPiece`, `loft`, `storehouse`, `turfRoof`, `carvedDoor`) | logs as bands of two tars five pixels high with a dark line, their ends squares, the turf a band with dots, the loft's shingles rows of one tar and its dragon heads blocks of two and three pixels, a door of two tones, stilts as bars | the kit's log wall in tarred logs; turf roofs lit along their grass with tufts over the edge, the bark and the boards under it; carved doors of planks in a twisted frame with an iron lock plate; the stilts lit down their left, each capped with a flat stone under the house and standing on one; the loft's gallery on turned posts, its framed windows (lit after dark as before), its passage, the kit's shingles and the kit's dragon heads at its ridge's ends. The ridges the slingers stand on and the passage's height are where they were | 3, 1 |
| 5 | **Fram and Gjøa** | `levels/bygdoy.ts` (`framPiece`, `fram`, `gjoaPiece`, `gjoa`) | Fram's hull rows of two blacks a column at a time, a cream band, square portholes, three masts of lines with yards, a bowsprit of blocks; Gjøa white rows over a black band; kept in strips | Fram carvel-built: planks four pixels deep with the caulked seam between, a butt joint now and then, lit along the topsides and turning into shade down the round of her belly, her bottom tarred brown; the yellow rail and its pale moulding; round portholes in brass rims with their glass and a glint (lit after dark as before); her name four blocks as before; the masts lit down their left, their tops and yards lit along their tops, the shrouds; the bowsprit a spar; the cradle's posts on their stones. Gjøa white planks with their seams over a black band and keel, her mast and stay, the posts into her hold. The rocking decks are drawn over them as before | 3, 1 |
| 6 | **Ekeberg's three wooden houses at the hill's foot** | `levels/ekeberg.ts` (`gamlebyen`), `alive/building.ts` (`woodenHouse`) | a wall of one paint with a line every four pixels, a white bar at each end, a gable of one red, two windows as white squares | the props kit's old wooden house (Vaterland's of order 53, moved into the kit verbatim): boards with their joints and grain, white corner boards and frieze, windows of six panes framed in white with sills (lit after dark), a gable of red tiles with white barge boards, a brick chimney, a footing of stone. The ochre house a paler ochre, as Vaterland's | 3, 1 |
| 7 | **The Bygdøy ferry, the ticket kiosk at Rådhusbrygga, two bollards** | `levels/bygdoy.ts` (`ferryPiece`, `ferry`, `kioskPiece`, `bollardPiece`, `radhusbrygga`) | the ferry nine rows of white, red and shade stepping in at the bow, a white box with three square windows, a red funnel, a rail of two lines; the kiosk a green box with dark lines, a white band and a window; the bollards boxes under a bar | the ferry's hull of plates with their seams, raked at both ends, the red band lit along its top, the waterline in shade; the wheelhouse with three framed windows (lit after dark as before), its roof lit along its front, a door, a lifebuoy on its side; the funnel red under a black top with a white band; a rail on stanchions. The kiosk in green boards with their joints and grain, white corner boards and a frieze, the eave lit along its front, a window of four panes framed with its sill (lit after dark as before), the sign on its roof a white board in a dark frame with the ferry's band and a line of type as blocks. Two cast-iron bollards lit at their top left | 3, 1 |
| 8 | **The balsa raft and the reed boat** | `levels/bygdoy.ts` (`raftPiece`, `reedPiece`) | blocks of balsa in two tones, a bamboo box under a gable, a sail of one cream with a red square; columns of two tones, a box, a striped sail | the raft's balsa logs side by side, their round ends lit with their rings, the lashings across them, wet at the water; a cabin of bamboo canes with their nodes under a thatch of leaves, its doorway dark; an A-shaped mast of two poles, the yard and the square sail in its cloths with the sun on it, square as before. The reed boat's bundles of reed in their lashings rising to its curled ends, a reed hut with its doorway, its mast and striped sail | 3, 1 |
| 9 | **The Wheel of Life** | `levels/vigelandsparken.ts` (`wheelPiece`, `wheel`) | eighteen squares of five pixels in two greys round a circle and a dotted ring inside them | sculpted in the park's granite (`silhouette`, `sculpt`), lit from the top left by its own outline: seven figures lying along the ring head to foot, each with its legs, its body thickening to the hips and shoulders, its round head, an arm reaching across the gap to the next one's feet, the sky through the gaps, creases at the hips. The rune stands inside it, as before | 3, 1 |
| 10 | **Østensjøvannet's two hides and the platform over the shallows** | `levels/ostensjovannet.ts` (`hidePiece`, `hide`) | a box of boards in one brown with a line every five pixels, a black slit, legs as bars, a rail of bars | weathered boards upright with their joints, their lit edges and streaks of grain, the eaves' shade; the viewing slit with its flap hinged up over it and its sill lit; the legs as posts lit down their left, braced in an X, darker at the water; the platform's rail lit along its top on its posts. The decks and the roofs he stands on are the map's, where they were | 2, 1 |

**For whoever draws next** (DESIGN's "Props at arm's length"): the props kit has `logWall` and `shingles` (`alive/props.ts`) and
`woodenHouse` (`alive/building.ts`); a figure in stone is `silhouette` and `sculpt`, as the Wheel of Life is.

## 3. The table again

`before.md`'s table with this order's rows marked again. **No 3 remains.** The 2s that remain, each with why it stays:

- What is thrown: the slinger's stone, the squirrel's cone, the stone rings (at the limit of their size, order 52; left by the order).
- Rådhuset's ferry (a white hull with one band beside the bells and the kiosk; it reads as a ferry, plates and windows drawn per pixel
  since order 28: the next for a look at Rådhuset).
- Holmenkollen's lift by the tower (a bar on a wire beside the tower's frame; it reads as its lift).
- Fram's and Gjøa's rocking decks and the yard's boat (segments of a few rows that move; they go with the hulls under them, which read now).
- Akershus's copper spire and the well (the spire reads in copper at its size; the well is small).
- Rådhuset's tower windows and reliefs (small grey slits in rows, friezes of strokes; the brick holds and they read as windows and
  friezes at a phone's size: the next for a look at Rådhuset, with its ferry).
- Holmenkollen's station shelter, the big spruce and the snow cave (the spruce reads as one of the level's spruces, drawn as they all
  are; the cave as a hollow; the shelter is small).
- Nordmarka's Ullevålseter, the mound outside Jernhaugen and Sognsvann's shelter (in the forest's dark, seen in his lamp's circle only;
  the map's barrow, the same place, was redrawn in order 57 and could be the mound's drawing if the dark ever lifts there).
- Stortinget's kiosk and ticket machines (plain by being a kiosk under the ground, as order 48 quietened the station).
- Ekeberg's quarry (rectangles, but with the drill holes, cracks and a rust stain that say what it is).
- Vigelandsparken's Monolith (it reads as the Monolith at a phone's size; its figures are squares: the next for a look at the park).
- Gamlebyen's guard towers' posts (bars under the map's ledges, which read).
- Gamle Oslo's houses, church, Kruttverket, yellow house and block (ADR 0014: personal places, left).
- The map's lanterns; the mound's rotten floor (its cracks are its tell and must stay the strongest thing on it), the groove, the seat,
  the entrance, the pit and the lanterns (left by their ideas; order 65 looked).
- At 1 but near a 2: the fortress guard's coat (a block of one plum with a strap).

Every other row of `before.md` is 1, or left by its idea as that table says (the night skies, the Scream sky, Vigelandsparken's
statues, Langkaia's own drawing, Holmenkollen's grey cover, Korketrekkeren's run).

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass, `apps/landing` 18 pass, `apps/viking` 588 pass (origin/main 588: no test added); 0 fail anywhere. Changed tests: `alive/props.test.ts` (the kinds Bygdøy, Ekeberg, Vigelandsparken, Korketrekkeren, Gamlebyen and Østensjøvannet must draw, `EXPECTED`; Bygdøy's and Korketrekkeren's old flat colours in `OLD`); `alive/figures.ts` names the thirteen new kinds in both languages |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,047 bytes by GNU gzip (`gzip -c <file>`; origin/main 56,050: 3 fewer, the chunks' hashed names; raw 138,580 as before). Under 60 kB and under 56,050 + 200. Nothing of order 67 is in it |
| Files that grew (GNU gzip; raw in brackets) | Bygdøy's 12,996 to 16,580 (+3,584; +8,704: its ships, yard, ferry, kiosk, rafts), feel's file 63,607 to 64,268 (+661; +1,724: `logWall`, `shingles`, `woodenHouse`), Gamlebyen's 19,195 to 19,831 (+636; +1,355: the ruin), Korketrekkeren's 9,061 to 9,537 (+476; +1,118: Frognerseteren), Østensjøvannet's 9,503 to 9,836 (+333; +751: the hides), Vigelandsparken's 9,748 to 9,997 (+249; +490: the wheel), Ekeberg's 10,996 to 11,202 (+206; +442: the houses); Akerselva's 15,843 to 15,572 (-271; -696: Vaterland's house is the kit's now). Every other file within 1 byte |
| The viking suite's time | Alone, in turn, the same hour (13:42 to 13:58), the preview servers stopped: the branch 241.99 and 245.19 s, origin/main 244.51 and 246.22 s; 588 tests on both, 0 fail; on the means 1.8 s less (the order allows 5 more). Bygdøy's ships are pieces now where they were kept strips, which a test draws whole once a strip (order 53's lesson), so its walks cost no more |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's root build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`sloppy/{main,wip}/md5.txt`; the same as order 66 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish (`runs/`) |
| Lars's addresses | `tools/links.ts` against this branch's build: 87 of 87 came up as named; `--form`: 87 addresses, no fault (no address added or changed; three lines added to the "Look at" lines of Bygdøy, Korketrekkeren and Gamlebyen; its ten things ten) |
| Cost a frame | `tools/glance/perf.ts` at every redrawn thing's place and Vaterland's as a control, by day and under its sky, 390 x 844 and 844 x 390, both builds (`work/perf-{main,wip}-*.tsv`): fewer rectangles at every place, none more. At 390 x 844 by day: the ship 3,850 to 3,655 (-195), Fram 4,247 to 4,052, the loft 4,245 to 3,945 (-300), the storehouses 4,401 to 3,996 (-405), the start 4,171 to 3,976, the raft 4,037 to 3,842, the reed boat 3,987 to 3,792 (each -195: the strips Bygdøy's ships were kept in are gone), the ruin 2,160 to 1,179 (-981), Frognerseteren 1,408 to 1,186 (-222), Ekeberg's houses 5,775 to 5,655 (-120), the wheel 3,947 to 3,875 (-72), the hides 6,436 to 6,361 and 6,309 to 6,234 (-75); under their skies the same differences. On its side the same, within a rectangle. Copies +1 to +7 (a piece a thing). Vaterland's place the same to the rectangle and the copy. The order allows +60 rectangles |
| Pictures of every level against origin/main | Order 51's walk (every level every 22 columns at 390 x 844, by day and under its own sky) from both builds: 380 pictures, 336 byte-identical; the 44 that differ (22 places by day and the same 22 under their sky) each where a redrawn thing stands: Bygdøy columns 0 and 22 (the kiosk, the bollards, the ferry), 66 to 110 (Fram and Gjøa), 132 and 154 (the raft and the reed boat), 176 and 198 (the ship, the loft), 220 and 242 (the storehouses); Ekeberg 0 and 22 (the houses); Gamlebyen 22 and 44 (the ruin); Korketrekkeren 0 and 22 (Frognerseteren); Østensjøvannet 0 and 22 (the first hide), 88 and 110 (the platform), 242 (the last hide). Akerselva byte-identical everywhere (Vaterland's house moved into the kit); Vigelandsparken's walk does not reach the wheel (column 240; its last place is 220) and is byte-identical. No other level differs |
| LEVELS.html | All 23 pictures retaken from this branch's build (`tools/pictures.ts`): 21 byte-identical; two changed and committed, `13-korketrekkeren` (Frognerseteren) and `14-ostensjovannet` (the first hide), their words kept true (the shot's and the beat's lines name order 67). The FACTS block unchanged (no level's geometry changed) |
| The page of every figure | 205 files from the branch, 192 from origin/main (`figures/`, `figures-main/`): thirteen new (`prop-oseberg ship`, `prop-fram`, `prop-gjoa`, `prop-loft`, `prop-storehouse`, `prop-bygdoy ferry`, `prop-bollard`, `prop-balsa raft`, `prop-reed boat`, `prop-church ruin`, `prop-frognerseteren`, `prop-wheel of life`, `prop-bird hide`), four changed (`carrier-bygdoy`: the ferry, the raft and the reed boat as carriers; `prop-dragon head`: the loft's carving beside the others; `prop-harbour kiosk`: Bygdøy's beside Rådhuset's; `prop-wooden house`: Ekeberg's three beside Vaterland's), the other 188 byte-identical; `figures.json` has the new kinds and their names |
| Reduced motion | Nothing new moves: every new piece is still, the carriers move as before; `render/reduced.test.ts` passes (12) |

## What only a person can judge, as a list for Lars

- Bygdøy: does the Oseberg ship read as the Oseberg ship in its hall, its high curled stems and clinker planks, without the row of shields
  it had (they read as coins at a phone's size, and the real ship has none)? Fram in her planks and round portholes, Gjøa white?
- Bygdøy's yard: do the storehouses and the loft read as old tarred log buildings (stabbur), with the kit's dragon heads on the loft?
- Bygdøy's start: the kiosk at Rådhusbrygga and the ferry with its lifebuoy, and the raft's bamboo cabin and A-shaped mast: better, or busier?
- Gamlebyen: St. Clement's ruin as rubble stone with weeds on its broken top, at night under its sky. (The lattice that stood over it in
  the sky is gone: was it ever taken for something?)
- Korketrekkeren: Frognerseteren's round logs, framed windows and snow on its shingles at the first screen.
- Ekeberg: the three wooden houses at the start drawn as Akerselva's Vaterland houses are.
- Vigelandsparken: the Wheel of Life as a wreath of figures round the rune, not a ring of squares: do the figures read at a phone's size?
- Østensjøvannet: the hides' boards and braces.
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

- **Thirteen things in ten places, a little over eight to twelve**: Bygdøy alone had five of the nine 3s (its Oseberg ship, Fram and
  Gjøa, its yard's storehouses, its start's ferry and kiosk, its rafts), each a small piece once the brushes were there. Each was
  finished, photographed and tested before the next. One of the worst 2s (Østensjøvannet's hides) was done after the nine 3s; the other
  2s are named with why.
- **The Oseberg ship has no shields.** Redrawn round with a boss in their old cream and yellow, they read at a phone's size as a row of
  skillings along the gunwale he walks; the real ship stands in its hall without shields (the yellow and black ones the old comment named
  hung on the Gokstad ship). Its top strake is lit instead, so its sheer still reads as a line. The raft's sun stays a square for the same
  reason (round, it read as a coin beside the coins over the water).
- **Found and mended: St. Clement's ruin drew in the sky.** Its joints and paler blocks were drawn on every row from its highest point
  down, so above its broken top they stood as a dashed lattice in the sky, since the level was built; every walk picture of Gamlebyen's
  second screen showed it. Its stones keep inside its outline now.
- **Vaterland's house is the kit's now** (`woodenHouse`), moved verbatim with Akerselva's materials passed in: Akerselva's walk pictures
  are byte-identical, and its file is 271 bytes smaller gzipped (the drawing is in feel's file now, shared with Ekeberg).
- **Frognerseteren's balcony is the carving's weathered wood** (it was a warm brown): the kit's carving tone, as its dragon heads and barge
  board have been since order 50; a warm brown as a prop comes near a coin's copper.
- **Ekeberg's ochre house is paler** (Vaterland's ochre mixed further toward its block grey): the old paint is 2.2 from a coin's gold, and
  the props test holds the level to 10.
- **The props test's tables**: thirteen new kinds named (`EXPECTED`, `figures.ts`), Bygdøy's and Korketrekkeren's old flat colours added to
  `OLD` (the ships', rafts', storehouses', ferry's and kiosk's; Frognerseteren's warm glass), as order 52's rule says, only where the new
  drawing needed the old bound.
- **The kinds**: Bygdøy's ferry is its own kind (`bygdoy ferry`), not Rådhuset's (`ferry`, named "the City Hall ferry"); its kiosk shares
  the kind `harbour kiosk` with Rådhuset's terminal (both stand at Rådhusbrygga), so that sheet shows both.
- **Not done**: Rådhuset's ferry, its tower's windows and reliefs, Holmenkollen's lift, shelter, big spruce and cave, Nordmarka's house,
  mound and shelter, Akershus's spire and well, Stortinget's kiosk, Ekeberg's quarry, the Monolith, Gamlebyen's guard towers' posts (at
  2, why in item 3). Nothing seen at speed or on a real phone; no sound.
