# Order 68: the next look: what was done

Built on branch `next-look` from `origin/main` at `cb9177c` (order 67 merged) on 6 December 2026 (`docs/games/orders/68-the-next-look.md`).
Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin, door, enemy placement or behaviour, no word
(`game/story.ts` and every words file untouched; the fault kept in `game/faults.test.ts` kept). Drawing and tests only. Nobody real drawn;
no real band, logo or artwork: Rådhuset's relief and frieze and the Monolith are the game's own invented figures of the kind, not copies
of the works on the building or in the park; no name is written on anything.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o68/`: `shots/handback/` (each thing before and
after at four times, `<thing>-4x.png`, and in place as a phone opens it at 390 x 844 and 844 x 390, by day and under its sky,
`<thing>-inplace.png`), `shots/four/c4/{main,wip}/` (the four-times pictures of both builds), `shots/ip68/{main,wip}-<size>/` (the in-place
page from both builds), `shots/ra68/` (Rådhuset's nine places, item 1's look first), `walk/{main,wip}/` (order 51's walk from both builds),
`figures-main/`, `figures/` (the page of every figure from both), `work/` (lists, logs, sheets), `docs/` (the pages of addresses), `bin/`
(the scratch scripts, named in `handbook/resources.md`), `sloppy/`, `runs/`, `main/` (origin/main unpacked and built, served on 5186 and
5187; the branch's build on 5184 and 5185).

## Item by item

| Item | Done? |
|---|---|
| 1. Rådhuset as one place | Done. Its set pieces photographed first in place at nine places, both sizes, by day and at night, and at four times (`before.md`), and the five plainest redrawn: the ferry, the towers' windows, the relief over the passage, the frieze along the middle building (the reliefs and friezes the order named), and the passage. The clock, the lantern, the merlons, the upper brick, the fountain's figure, the plaque and the pilasters looked at and kept, each with why (`before.md`, item 5 below) |
| 2. The Monolith | Done: a column of bodies climbing, in the park's granite, its plinth and steps dressed. Its outline, height and every ledge to the pixel, but for its tip, which had floated two rows over the column (see "Departures") |
| 3. The small things | Done, in the order written, each finished (drawn, photographed at four times and in place, its tests) before the next: Holmenkollen's lift (shaft and cage), station shelter and snow cave (the big spruce left, as the order says); Akershus's well and copper spire; the fortress guard's coat; Ekeberg's quarry; Fram's, Gjøa's and the yard boat's rocking decks. None kept old: each reads better to my eye in place at phone size than what it replaced |
| 4. Three tests off the suite's thread | Done for all three: the palette, warning and reduced-motion tests' drawing in workers, their names, counts and assertions as they were, each failing on a planted fault; the suite's time below |
| 5. The table again | Done: below, every one of order 67's remaining 2s marked again, every remaining 2 named with why |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars: three lines, its ten things ten, its links green), DESIGN ("Props at arm's length"), ADR 0051 amended (and its line in the index), `before.md`, this file; LEVELS.html's pictures retaken where they changed (below). `history.md` untouched (the planner's on merge) |

## 1 to 3. What was redrawn

Each is a piece of the props kit kept and copied while it is on the screen (one copy where it was tens to hundreds of rectangles), or a
carrier's piece copied where it goes; each keeps its place, its box and its beat, and every top he stands on, every door, every ledge and
every carrier's deck is the map's and where it was, to the pixel. Every colour passes the palette, props, warning and lights tests (the
props test's tables below). Nothing new moves, with reduced motion or without: every piece is still, the carriers and the decks move as they
did. Before and after: `shots/handback/<thing>-4x.png` and `<thing>-inplace.png`.

| # | Thing | Where (file, function) | Was | Now | Mark |
|---|---|---|---|---|---|
| 1 | **Rådhuset's island ferry** | `levels/radhuset.ts` (`ferryPiece`, `ferry`) | a white hull in one tone with a seam every sixteen pixels, a red band, a saloon of seven windows in frames of one tone, a rail of posts, the funnel | its own boat, not Bygdøy's: a harbour boat whose saloon runs the length of the main deck under the roof he rides, its wheelhouse at the bow end under the same roof behind raked windows, an open deck aft; the hull's welded plates in two strakes with staggered butts, the sheer lit along the rubbing strake, the bow raked and flared and the stern near square, the hull into shade toward the water, the red band lit along its top, a dark boot-top; the saloon's windows in rounded frames with the eave's shade over the glass and a glint, lit after dark over the same glass; the roof where it was; its rail on stanchions with a mid rail; a short mast; the funnel aft; the bow's rail and a bollard, the aft deck's rail with a lifebuoy | 2, 1 |
| 2 | **The towers' 104 windows** | `levels/radhuset.ts` (`towerWindowPiece`, `towerWindow`, `windows`) | a grey slit of six by eleven with a mullion in a frame of paler brick, three rectangles each | each set into the brick under a lintel of bricks on end, the reveal's head and its left side in shade and its right lit, the glass in a steel frame of a mullion and two transoms, the panes under the head darker, a streak of sky in the lower right ones, a granite sill lit along its top and its shadow on the brick; the glass where it was, lit after dark as before; the five small windows under the west tower's cornice the same, short | 2, 1 |
| 3 | **The granite relief over the passage** | `levels/radhuset.ts` (`reliefPiece`, `worker`, `reliefFrame`, `sculptOver`) | a pale band in a frame, its figures a square, a bar and two bars of one darker tone | six invented figures of the city at work, sculpted in pale granite from their outlines (`silhouette`, `sculpt`), lit from the top left, each throwing its shadow on the sunk ground at its lower right: a smith at the anvil, a fisherman hauling his net, a builder with a block on his shoulder, a woman with a sheaf, a carpenter with his axe up over a log, a mother leading a child; a moulded frame lit at its top left, its shadow on the brick | 3, 1 |
| 4 | **The painted frieze along the middle building** | `levels/radhuset.ts` (`friezePiece`) | the same pale band nineteen tiles long, figures of strokes | carved and painted wood in an oak frame of rope moulding, on a painted ground: the sea's waves at both ends and a serpent coiling in them, a longship under a striped sail with its oars, a great ash with an eagle in its crown, a rider, one blowing a long horn toward the serpent; each figure sculpted in its own painted colour, back to front, throwing its shadow on the ground. Invented; of the kind, not the town hall's | 3, 1 |
| 5 | **The passage through the west tower** | `levels/radhuset.ts` (`passagePiece`, `passage`) | one dark fill with three lamps of three by four pixels | its back wall in brick in the passage's shade with its courses and joints, the soffit darkest where the tower's face throws its shadow in, a granite kerb along its floor; three small iron lanterns on their brackets, their glass in the lamps' yellow over the piece as before, and their light | 2, 1 |
| 6 | **The Monolith** | `levels/vigelandsparken.ts` (`monolithPiece`, `monolith`) | a granite column in rows lit at its left, its figures 3 x 3 squares with a stroke under each, the bodies under the ledges bars with a square for a head; its tip floating two rows over the column | a column of bodies climbing and holding on to one another, two a tier on alternate sides, each with its head, its back, an arm reaching up to the one above, an arm across and its legs braced on the one below, smaller toward the top; each body lit where the pixel above or to its left is not its own, in shade where the one below or to its right is not, the mass behind in deep shade; under each of the four ledges a figure lying out from the column with its head at the ledge's end and an arm hanging; the plinth and three steps in dressed granite, treads lit, risers jointed; the tip joined to the column | 2, 1 (a person to judge whether the bodies read one by one at a phone's size) |
| 7 | **Holmenkollen's lift by the tower** | `levels/holmenkollen.ts` (`shaftPiece`, `cagePiece`, `liftCage`) | two grey bars with dots between them and a bar across their top; the cage a grey floor under a rail of lines | the shaft a lattice of the jump's white steel, its two columns lit down their left, braced in an X in every bay with a strut between, its head frame carrying the sheave the cable runs over, a concrete footing; the cage a floor of tread plate (where it was), its side bars and mid rail, a hanger where the cable takes it, its top rail the darker red of order 33 | 2, 1 |
| 8 | **The station's shelter roof** | `levels/holmenkollen.ts` (`shelterPiece`) | a bar of slate with two rows of snow on it | the snow lying a hand deep, heaped and rounded, lit along its top, its lip curling over the edge; a fascia of slate lit along its top over its soffit's shade; a bracket under it at each post | 2, 1 |
| 9 | **The snow cave** | `levels/holmenkollen.ts` (`cavePiece`, `cave`) | one flat blue-grey with a fleck here and there | packed snow in its layers, a wavy line between them a shade darker, the vault's underside darkest along the top, the daylight falling in through the hole he drops through lighting the wall under it and spreading as it falls, a few glints of ice | 2, 1 |
| 10 | **Akershus's well** | `levels/akershus.ts` (`wellPiece`, `well`) | two blocks of stone, two bars for posts, a roof of stepped lines, a chain | the curb's dressed stones each side of the shaft he drops through under a lit coping; two oak posts lit down their left with their grain; the windlass's roller with the rope wound on it and the iron crank; a little slate roof, its verges; the rope down to a bucket hanging in the shaft's mouth | 2, 1 |
| 11 | **Akershus's copper spire** | `levels/akershus.ts` (`spirePiece`, `spire`) | rows of copper lit at their left and shaded at their right, a paler row every ninth, a window | old copper in standing seams running up the cone, cross seams staggered between them, the patina lit down the cone's left and in shade down its right, darker streaks where the rain runs off each cross seam; a dormer with its window (lit after dark as before) under a cap of its own; the finial's rod, collar and ball; in a snowing sky the snow on the lit side's cross seams, as before. Its outline the old one | 2, 1 |
| 12 | **The fortress guard's coat** | `levels/akershus.ts` (`GUARD_TOP`) | a block of one plum with a strap | its front's edge down the middle with two buttons on it, a lit fold, the strap's buckle, the hem in pleats; glammed in the enemy palette, natural in his navy (white buttons); his box, his frames' count, his beat, his outline and every pixel outside the coat as they were (orders 38 to 40) | 1 (near 2), 1 |
| 13 | **Ekeberg's quarry faces** | `levels/ekeberg.ts` (`quarryPiece`, `quarry`) | bands of one grey with a paler patch where a slab came away, drill lines, a crack, a rust stain | cut rock in its beds, a bedding plane every eight to twelve rows lit along the bed's top and dark in the parting under it, the joints running down through the beds stepped from one bed to the next, each block its own shade, lit at its top and left; each bench's top lit; the fresher rock paler where slabs came away; the drill holes in twos and threes, some half down, the crack and the rust stain, as before | 2, 1 |
| 14 | **Fram's, Gjøa's and the yard boat's rocking decks** | `levels/bygdoy.ts` (`deckSegment`, `deckArt`) | a segment a lit line, the deck in one tone, its shade and a band of Fram's black, the rail in her yellow on every deck | each deck planked as the hull it stands on: the scrubbed deck lit, the covering board and its shade, a plank's butt now and then; Fram's yellow rail and her black carvel planks with their caulked seams, Gjøa's black rail band over her white planks, the yard boat's tarred clinker strakes; the rail on stanchions in each ship's own colour. A small piece for each kind of segment, copied where the deck has it at its tilt this step; its box, rocking and timing the deck's, to the frame | 2, 1 |

**For whoever draws next** (DESIGN's "Props at arm's length"): a column of many figures is lit body by body (a map of which body each pixel
is; `monolithPiece`), figures in a relief throw their shadow on the ground they stand proud of (`sculptOver`, `reliefFrame` in
`levels/radhuset.ts`), and a thing that moves a segment at a time is a small piece a segment (`deckSegment`).

## 4. The three tests off the suite's thread

Each test's drawing was moved, verbatim but for being handed a level at a time, from the test file into a module of its own, and is
answered in a worker: `render/palette.walk.ts` (each level's enemies along its route through `outlined` on a stand-in document; each level's
paint by layer by day with its materials' local contrast; the skies), `render/warning.walk.ts` (each scene's views by day: what he meets,
the scenery, the lights and the far layers' colours; and each scene's far layers under every sky), `render/reduced.walk.ts` (every part of
the reduced-motion test that draws a scene: the scenery, the things, the movers, what feel draws, after dusk, the bosses, the jumpers'
tells, the answers, the ledges and the map). Each `*.worker.ts` answers a job with its walk; `render/workers.ts` hands a file's jobs to a
pool of four workers kept for its tests (`workerPool`; each loads the game once) and closes it after them. The tests assert on what comes
back. The rune's flight (one small shape recorded 51 times, no level, no stand-in canvas) and the cards (the stylesheet read) are still
done on the thread.

- **Names, counts, assertions**: the three files' test names and their `expect` lines are the same as origin/main's (`diff` of each),
  but one: the reduced-motion test's plough without reduced motion reads its worker's answer (`got[4].length`) where it called `boss`.
  30, 6 and 12 tests, as before; the suite's count 588 on both, as order 67 left it.
- **The same drawing gives the same tables**: origin/main's three test files, put beside the branch's in the branch's tree and run alone,
  printed every table (the palette's fields, bands, materials, roles and pad; the warning test's near-red colours, lights and far view; the
  reduced-motion test's list of what changes) the same as the moved tests, line for line.
- **A worker loads what the thread had**: the first move of the palette's walk found "the gull has no eyes": the worker had not loaded
  feel's file (the test file imports it), so Langkaia's invaders drew plain. Each walk module imports feel's file now.
- **Planted faults** (one a test file, each taken out again, `git diff` empty after):
  - Palette: the plum's light in the enemy palette's letters (`alive/foes.ts`, `M`) set to `#8a2f9a`, not of the palette. Two tests failed:
    "every enemy look's colours, and what it throws, come from the enemy palette and nothing else" (`"pigeon: #8a2f9a"`, `"gull: #8a2f9a"`,
    `"rat: #8a2f9a"`, `"brazier: #8a2f9a"`, `"guard: #8a2f9a"`, ... in its list) and the glow's test (`"slinger #12 in bygdoy, winding up:
    #ff7a1a #c23a8f"`); 28 pass, 2 fail.
  - Warning: Rådhuset's ferry's band in the kit's ferry red (`BAND = PAINT.ferryRed`, 6.1 from the warning red). "what carries him ...
    within 10 of the warning red, but by name" failed: `"radhuset #c8302b (6.1 from it): 118 pixels at the most in a view (at 1280,600), by
    ferry radhuset < carrier radhuset"`; 5 pass, 1 fail.
  - Reduced motion: Rådhuset's fountain's jets drawn with reduced motion (its `if (view.reduced) return;` taken out). "every level's scenery
    ... draws the same at every step of the clock but the world's own motion named here" failed: `+ "radhuset front"`; 11 pass, 1 fail.
- **Alone, on a quiet Pi** (`bun test <file>`, the branch's drawing): the palette test 25.74 s on the thread, 13.10 s in workers; the
  warning test 9.97 and 5.39 s; the reduced-motion test 42.64 s on the thread, 34.80 s with four new workers a test, 23.54 s with the pool.
- **The suite's time**: alone, in turn, the same hour (20:00 to 20:19), the preview servers stopped, nothing else running: the branch 218.13
  and 211.44 s, origin/main 244.61 and 243.28 s; 588 tests on both, 0 fail. On the means, 29.2 s less (214.79 against 243.95 s).

## 5. The table again

Order 67's list of what remained at 2, each line marked again:

| Order 67's 2 | Now | Why |
|---|---|---|
| What is thrown: the slinger's stone, the squirrel's cone, the stone rings | 2 | left: at the limit of their size (order 52); not this order |
| Rådhuset's ferry | 1 | redrawn (1 above) |
| Holmenkollen's lift by the tower | 1 | redrawn (7) |
| Fram's and Gjøa's rocking decks and the yard's boat | 1 | redrawn (14) |
| Akershus's copper spire and the well | 1 | redrawn (10, 11) |
| Rådhuset's tower windows and reliefs | 1 | redrawn (2, 3, 4) |
| Holmenkollen's station shelter, the big spruce and the snow cave | 1, 2, 1 | the shelter and the cave redrawn (8, 9); the big spruce stays 2: it is drawn as all the level's spruces are (the order) |
| Nordmarka's Ullevålseter, the mound outside Jernhaugen, Sognsvann's shelter | 2 | left on purpose by the order: in the forest's dark, seen only in his lamp's circle |
| Stortinget's kiosk and ticket machines | 2 | left on purpose by the order: order 48 quietened the station |
| Ekeberg's quarry | 1 | redrawn (13) |
| Vigelandsparken's Monolith | 1 | redrawn (6); whether its bodies read one by one at a phone's size is for a person |
| Gamlebyen's guard towers' posts | 2 | left on purpose by the order: bars under the map's ledges, which read |
| Gamle Oslo's houses, church, Kruttverket, yellow house, block | 2 | left: ADR 0014 |
| The map's lanterns; the mound's rotten floor, groove, seat, entrance, pit and lanterns | 2 | left by their ideas (order 65 looked; the rotten floor's cracks are its tell) |
| At 1 near 2: the fortress guard's coat | 1 | redrawn (12) |

New 2s, found by item 1 at Rådhuset and kept, each with why: the clock's face (flat cream, but large, bold, and it reads as a clock); the
fountain's figure (two bars, small, in the pool's middle under its bells); the clock tower's upper brick behind him (lines of one tone, but
it reads as brick, behind him and high up); the parapet's merlons (small, at the top); the lantern on its corner (a plaster tile drawing
that reads as the lantern, lit after dark); the plaque's arms on the clock tower's face (two rectangles, too small to read as arms, and too
small to carry arms that read); the west tower's pilasters and its cornice windows (they read as corners and as a row of windows high up).
**No 3 remains.** Every other row of order 67's table is 1, or left by its idea as that table says.

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass, `apps/landing` 18 pass, `apps/viking` 588 pass (origin/main 588: no test added, none taken out); 0 fail anywhere. Changed tests: `alive/props.test.ts` (the kinds Rådhuset, Vigelandsparken, Holmenkollen, Akershus, Ekeberg and Bygdøy must draw, `EXPECTED`; Akershus's copper spire's old copper in `OLD`); `alive/figures.ts` names the thirteen new kinds in both languages; `render/palette.test.ts`, `render/warning.test.ts` and `render/reduced.test.ts` draw in workers (item 4) |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,059 bytes by GNU gzip (`gzip -c <file>`; origin/main 56,047: 12 more, the chunks' hashed names; raw 138,580 as before). Under 60 kB and under 56,047 + 200. Nothing of order 68 is in it |
| Files that grew (GNU gzip; raw in brackets) | Rådhuset's 7,985 to 10,955 (+2,970; +7,634: the ferry, windows, relief, frieze, passage), Vigelandsparken's 9,997 to 10,993 (+996; +2,013: the Monolith), Akershus's 8,566 to 9,510 (+944; +1,995: the spire, the well, the guard's coat), Holmenkollen's 8,737 to 9,489 (+752; +1,853: the lift, the shelter, the cave), Ekeberg's 11,202 to 11,579 (+377; +920: the quarry), Bygdøy's 16,580 to 16,899 (+319; +755: the decks). Every other file within 5 bytes (the hashed names), raw the same; the test-only walk modules and workers are in no build |
| The viking suite's time | Alone, in turn, the same hour (20:00 to 20:19), the preview servers stopped: the branch 218.13 and 211.44 s, origin/main 244.61 and 243.28 s; 588 tests on both, 0 fail; on the means 29.2 s less (item 4) |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's root build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`sloppy/{main,wip}/md5.txt`; the same as orders 66 and 67 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish (`runs/`) |
| Lars's addresses | `tools/links.ts` against this branch's build: 87 of 87 came up as named; `--form`: 87 addresses, no fault (no address added or changed; three lines added to the "Look at" lines of Akershus, Rådhuset and Vigelandsparken; its ten things ten) |
| Cost a frame | `tools/glance/perf.ts` at every redrawn thing's place (the in-place page's thirty places) and Vaterland's at Akerselva as a control, by day and under its sky, 390 x 844 and 844 x 390, both builds (`work/perf-{main,wip}-*.tsv`, summed in `work/perfsum.txt`): fewer rectangles at every place, none more. A level's old drawing of these things was drawn wherever he stood (rows of rectangles not culled by the view), so each level falls by the same count at every one of its places: Rådhuset 517 by day and 505 under its sky (the windows, the reliefs, the passage), Vigelandsparken 563 (the Monolith), Holmenkollen 441 (the cave's back wall a column a pixel, the shelter, the shaft), Akershus 196 (the spire's rows, the well), Ekeberg 278 (the quarry), Bygdøy 738 (the three decks, six rectangles a segment). At 390 x 844 by day, for instance: the ferry 3,135 to 2,618, the Monolith 4,846 to 4,283, the lift 6,832 to 6,391, the well 4,684 to 4,488, the quarry 6,160 to 5,882, Fram's deck 4,390 to 3,652. Copies +0 to +60 (a piece a thing, a window or a deck's segment a copy: Rådhuset's relief place +60, its windows' +45, the frieze's +33; Fram's deck +48, Gjøa's +44, the yard boat's +40; elsewhere +0 to +2). The control the same to the rectangle and the copy. The order allows +60 rectangles |
| Pictures of every level against origin/main | Order 51's walk (every level every 22 columns at 390 x 844, by day and under its own sky) from both builds: 380 pictures, 332 byte-identical; the 48 that differ (24 places by day and the same 24 under their sky, `work/walkdiff.txt`) each where a redrawn thing stands: Rådhuset columns 88 (the ferry), 154, 176 and 198 (the towers' windows, the relief, the passage, the frieze); Vigelandsparken 176 (the Monolith); Holmenkollen 0 (the station's shelter), 22 and 44 (the snow cave), 198 (the lift); Akershus 0, 22, 88, 110, 198 and 220 (the fortress guards' coats, a few pixels each where a guard stands: 1 to 28 pixels by day), 44 and 66 (the well), 264 (the spire); Ekeberg 132 and 154 (the quarry); Bygdøy 66, 88 and 110 (Fram's and Gjøa's decks), 220 (the yard boat). No other level differs |
| LEVELS.html | All 23 pictures retaken from this branch's build (`tools/pictures.ts`): 22 byte-identical; one changed and committed, `02-akershus` (the well in the ward, at the picture's right), its shot's words kept true (they name the well and order 68). The FACTS block unchanged (`tools/facts.ts` wrote it the same: no level's geometry changed) |
| The page of every figure | 219 files from the branch, 206 from origin/main (`figures/`, `figures-main/`): thirteen new (`prop-tower window`, `prop-town hall relief`, `prop-town hall frieze`, `prop-town hall passage`, `prop-monolith`, `prop-lift shaft`, `prop-lift cage`, `prop-station shelter`, `prop-snow cave`, `prop-copper spire`, `prop-well`, `prop-quarry face`, `prop-rocking deck`), four changed (`prop-ferry` and `carrier-radhuset`: Rådhuset's ferry; `carrier-holmenkollen`: the lift's cage; `enemy-guard`: his coat), the other 201 byte-identical; `figures.json` has the new kinds and their names |
| Reduced motion | Nothing new moves: every new piece is still; the carriers and the decks move as before (Bygdøy's front is named for its decks, as it was); `render/reduced.test.ts` passes (12) |

## What only a person can judge, as a list for Lars

- Rådhuset: does the ferry read as the island ferry, not as Bygdøy's? Do the windows read as windows in deep brick, or as dark holes (they
  were paler before)? Do the relief's six figures and the frieze's ship, tree, rider and horn read at a phone's size, or are they busy?
- Vigelandsparken: the Monolith as a column of climbing bodies, or as a knotted column (from afar the real one is both)?
- Holmenkollen: the lift's lattice and sheave, the shelter's snow, the cave's light through its hole.
- Akershus: the copper spire's seams and dormer; the well with its windlass and bucket; the guard's buttons and buckle (glammed and plain).
- Ekeberg: the quarry in its beds and joints: cut rock, or a wall of blocks?
- Bygdøy: the rocking decks planked as Fram's black, Gjøa's white and the yard boat's tar, in motion.
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

- **Found and mended: the Monolith's tip floated.** Its rounded tip was drawn two rows above the column (rows `top - 6` to `top - 3`, the
  column from `top`) since the level was built; the two rows between are filled at the tip's own widths, 9 and 10 pixels a side. The order
  says its outline stays to the pixel: this is the one place it does not, by those two rows; its height, the column's sides and every ledge
  are as they were.
- **A fifth thing at Rådhuset**: the passage was the plainest after the four the order named, drawn with them.
- **The props test's tables**: thirteen new kinds named (`EXPECTED`, `alive/figures.ts`); Akershus's copper spire's old flat colours added to
  `OLD` (its patina 7.3 from the platforms' teal, as it always was), as order 52's rule says, only where the new drawing needed the old bound.
  The passage's lanterns keep their glass in the lamps' yellow drawn over the piece (as a prop's colour it is 7.7 from the paint).
- **The deck's pieces**: a rocking deck is now a copy a segment (forty-eight for Fram's) where it was six rectangles a segment.
- **Not done**: what the order leaves on purpose (Stortinget's kiosk, Nordmarka's dark places, Gamlebyen's posts, Gamle Oslo, what is
  thrown, the map's lanterns and the mound's pieces); the 2s found at Rådhuset and kept. Nothing seen at speed or on a real phone; no sound.
