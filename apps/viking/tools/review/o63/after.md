# Order 63: one walk through all of it, and a short page for Lars: what was done

Built on branch `one-walk` from `origin/main` at `8f67346` (after order 62, PR #110). Lars has not played; nothing was retuned: no route,
box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Every string a player sees is byte for byte as it was
(`game/story.ts` untouched, no words file touched); what changed is drawing in five levels' own files and the docs.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o63/`: `shots/walk-mainA`, `walk-mainB`,
`walk-mainC` (the walk, origin/main's build), `shots/encore-main/` (the encore at four sizes), `shots/birds-main/` (every resting bird at
four times), `shots/strips/`, `shots/strips2/` (stepped strips), `shots/pairs/` (each mended place from origin/main's build and the
branch's, upright and on its side, as a phone opens it), `shots/four/` (the same at four times), `shots/handback/` (each mended thing before
beside after, in place at both sizes and at four times), `work/` (sheets, logs, tables, measures), `docs/` (the pages of addresses),
`bin/` (the scratch scripts, named in `handbook/resources.md`), `sloppy/`, `runs/` (the run files and the maze's runs, both checkouts),
`figures/`, `figures-main/`, `levels-main/`, `levels-wip/`, `main/` (origin/main unpacked, built and served on 5186 and 5187).

## Item by item

| Item | Done? |
|---|---|
| 1. One walk, start to end | Done: `walk.md` (how, what was found, worst first, with the place, its address and the orders that meet there) |
| 2. Mend what clashes | Done for the five that spoil a place; the two left are left by an earlier order's decision or read as meant (below) |
| 3. A short page for Lars | Done: `for-lars.md` opens with "If you have ten minutes", its walk is "If you have an hour", every block checked, every address checked; HANDOVER and start-here read once and corrected |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars), ADRs 0043, 0047 and 0051 amended (and their lines in the index), `walk.md`, this file |

## 1. The walk

`walk.md`. 331 places upright and 225 on its side along every level's route under its own sky, 217 upright by day, 68 between the levels,
the encore at four sizes, 35 with reduced motion, 51 in Norwegian, 49 birds at four times, seven strips. Seven things found where two
orders' work meets; five mended.

## 2. What was mended, and how

Each by drawing only, in the level's own file, by the rule of the order that made the thing; each before beside after in
`shots/handback/` (`<n>-<thing>-inplace-390x844.png`, `-inplace-844x390.png`, `-x4.png`).

1. **Akerselva's bank trees** (`nearTrees` in `levels/akerselva.ts`; ADR 0047 amended). Each tree takes the terrace of the column where its
   layer shows it at the screen's middle (`u`: its `wx` for the nearer half, `wx * 4/3` for the farther half that order 23 drew at 0.3),
   and none is drawn where the street under it on the screen is a terrace lower than its own. At Aamodt bru 9 of the 17 trees on the
   screen stood a terrace (112 px) over the street with nothing under them; none does now. On the first terrace, near the first fall, a
   few farther trees whose place is past the fall drop to their own terrace and so behind the ground there. A tree of the terrace up a
   fall goes as the fall's edge passes under it on the screen (a pop, at a fall, seen only in stills: for a person to judge).
2. **Korketrekkeren's dusk under the trees** (`front` in `levels/korketrekkeren.ts`; ADR 0043 amended). From `DUSK_TOP` (96 px, the tallest
   spruce behind the run) over the run, its top edge soft (twelve rows at half of it), down to the view's foot as before. Upright the evening sky
   and its clouds are clear over the trees; on its side the top 20 to 60 px of the view over the trees are the evening's again.
3. **Østensjøvannet's mist** (`mist` in `levels/ostensjovannet.ts`; ADR 0043 amended). From `MIST_TOP` (88 px) over the water, its top
   edge soft, down to the water's top, its foot soft; it still hides the far bank and never what is close to him (its alpha by his
   distance as before). Upright no curtain from the stars through the mud; on its side a bank on the water where the column reached the
   view's top, and the water under it clear. Its low wisp at the water line is as it was.
4. **Slottet's pigeons on the palace square** (`FLAGLESS` and `SQUARE_PIGEONS` in `levels/slottet.ts`; ADR 0051 amended). The crowd holds
   no flag up from six pixels before the first pigeon to eight past the third, by the rule orders 31 and 48 keep over the first pigeon and
   the carts; so no one there lifts one as he passes either. The pigeons, their places and the crowd's people as they were.
5. **Akershus's stair tower** (`stairTower` in `levels/akershus.ts`; ADR 0051 amended). Its plaster ends at the walk's line plus 20, where
   its neighbours' does, and under it the fortress's stone (`stoneWall`, the kit's, as theirs) goes on to the water's line; the piece's key
   is its new height (`stair 132`). Its cap, windows and light as they were.

**Left, with why**: Nordmarka's dark in bands upright (order 46's call: the forest's dark is its idea); Langkaia's gull by "The quay"
(reads as a gull on a bollard by a sign at a phone's size). No clash was settled by choosing between two orders' ideas: in each mended
place one order's drawing had outgrown the screen or the layer it was made for, and the mend keeps the other order's rule.

## 3. The page for Lars

- **"If you have ten minutes"** at the very top: ten things, a line and an address each, chosen as what most needs his eye and is
  cheapest to change (the kid under the jump, Gamle Oslo's first sign, Langkaia's loudness, the cards, the upright clouds, the palace,
  the hare, the map's bar on its side, Loki's faces, the mist), and a line on how to answer.
- The nine questions under "Only you can answer these" stand where they were, word for word (the order says eight; there are nine, and
  none was dropped or merged).
- **"If you have an hour"**: the walk through the game in play order, as it was, under that heading.
- **Every block checked against the game**: Akershus's tower, Slottet's pigeons, Akerselva's trees, Nordmarka's bands, Korketrekkeren's
  dusk and Østensjøvannet's mist noted (one new question with an address, Akerselva's trees; the mist is the tenth of the ten); the map's
  bar's share made true (a little over a quarter of a small phone, a third with a notch, since order 62); no question was about a thing
  gone. The "!" over a thrower's address was stepped (`steps=0&on=windup&skip=30`) and never showed the "!": feel raises it only for a
  thrower on the screen, and a stepped page frames its camera after its steps. It is live now, where the kid winds up and throws.
- **Every address**: `tools/links.ts` against this branch's build, 85 of 85 came up as named (the mist's address moved afterwards to
  where the mist shows, checked again: 1 of 1), and the new ones' pictures looked at; `--form` clean; no line over 80 columns (the
  Korketrekkeren trail's address unindented to fit).
- **HANDOVER and start-here** read through as a newcomer: corrected the hedgehog (a hare since order 47), the "left" notes that later
  orders took up (five: orders 40, 41, 48, 51 and 52's), the deploy's time beside the suite's, and the upright run row with a mouse (whole at
  390 now); both brought up to order 63. No file named in either has moved (every path in them looked up).

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 268 pass, `apps/landing` 18 pass, `apps/viking` 581 pass (four runs); 0 fail anywhere |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,045 bytes by GNU gzip (origin/main 56,041: 4 more, the chunks' hashed names; raw 138,578 both; under 60 kB, under 56,041 + 200). Grown, gzipped at level 9: `akerselva` 15,299 to 15,331 (32), `akershus` 8,432 to 8,447 (15), `korketrekkeren` 8,945 to 8,976 (31), `ostensjovannet` 9,380 to 9,468 (88), `slottet` 17,628 to 17,643 (15); every other chunk within 5 bytes (its imports' hashed names) |
| The viking suite's time | Alone, in turn, the same hour (13:52 to 14:10): the branch 255.29 and 247.56 s, origin/main 255.21 and 257.08 s; 581 tests each, 0 fail; 4.7 s less on average (`o63/work/suite-*.log`) |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`o63/sloppy/{main,branch}/md5.txt`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, both ways, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's ghosts replayed on the branch, each ends where it did (`o63/runs/`) |
| Words (order 60's census) | `tools/words.ts` against this branch's build, five sizes, both languages, with and without a notch (10,520 frames, `o63/census/words/`): no new fault. Its 319 noted frames are of order 60's two kinds only: `slid` (a sign's words beside him on a short phone on its side with a notch and on the map's tall bar, order 60's design) and the encore's talk panel over him (6 frames, order 60's "not mended"); order 60's own final census noted 325 of the same two kinds |
| Targets (order 62) | Nothing a target stands in changed (no stylesheet, markup or bar touched); `game/frame.test.ts` (the bar's model and the pad, every target) in the suite: green with the rest |
| Cost a frame (`tools/glance/perf.ts`, rectangles; both builds, 390 x 844 and 844 x 390, `work/perf-compare.txt`) | Akerselva 57 to 143 fewer where the trees stood up the terraces (6,906 to 6,763 at Aamodt bru upright), the same past them; Korketrekkeren 56 to 106 more in the dusk (2,881 to 2,987 at its worst, on its side), the same out of it; Østensjøvannet 48 to 81 more by the mist (7,773 to 7,854); Akershus 4 to 6 copies more (the tower's stone); Slottet 3 copies fewer (the flags) |
| Pictures of every level against origin/main | Differ only where a mended thing stands: LEVELS.html's 23 pictures byte-identical from both builds (none shows a mended place); the pairs (`shots/pairs/`) differ in the five places named, each boxed by `pairsheet.py` |
| LEVELS.html | Its pictures retaken from both builds (`tools/pictures.tsv`): all 23 the same, so none replaced; its words name none of the mended things wrongly |
| The page of every figure | `tools/figures.ts` into `o63/figures/` (and origin/main's into `o63/figures-main/`): 183 files each; one sheet changed, `prop-castle` (the stair tower's piece, now 132 + 24 rows over its stone: its key `stair 132` in `figures.json`), none new |

## What only a person can judge

- Akerselva: whether the trees behind the river read as standing on its banks upright and on its side, and whether a tree going behind a
  fall's edge as the edge passes under it is noticed at speed (seen only in stills).
- Korketrekkeren: whether the dusk under the trees, beginning over the treetops with a soft edge, reads as the trees' own dusk and not as
  a band.
- Østensjøvannet: whether the mist lying on the water (a bank with a soft top, the water under it clear) still hides the far bank as
  well as the curtain did, and reads better; on its side too, where it was a curtain to the view's top.
- Slottet: whether the three pigeons on the square are seen now, and whether the crowd with its flags down there still reads as cheering.
- Akershus: whether the stair tower on the fortress's stone reads as the castle's stair tower.
- Nordmarka's dark in bands upright (left as order 46 left it).
- Everything in the walk: none of it has been seen at speed or on a real phone; the walk is still pictures and stepped strips.

## Departures, doubts, found and not fixed

- **Nine blocking questions, not eight**: the order speaks of "the eight blocking questions"; `for-lars.md` has nine (the ninth, the kid
  under the jump, came with order 59). All nine stand where they were, word for word.
- **The "!" over a thrower's address** in `for-lars.md` was changed (stepped to live): `tools/links.ts` called the stepped one right, but its
  picture never showed the "!" (a stepped page frames its camera after its steps, and feel raises the mark only for a thrower on the
  screen). The question's words are as they were.
- **A tree goes behind a fall's edge** (Akerselva): drawn only where the street under it is not a terrace lower, a tree disappears as the
  fall's edge passes under it on the screen. Seen only in stills; a person may see it go. The other ways (each tree's foot following the
  street, or the whole row following the camera's terrace) move trees up and down by a terrace as he passes a fall, which is worse.
- **The mist and the dusk on a wide screen** changed too (the mist no longer reaches the view's top or lies over the water's body; the
  dusk's top 20 to 60 px of sky are the evening's again): the order asks for pictures to differ only where a redrawn thing stands; these are
  the redrawn things.
- **Nordmarka's bands**: found, left (order 46's call, written down in ADR 0043's amendment and for Lars).
- **Not walked**: the maze on its own page (maze.larshansen.dev) beyond what the mound inside the page shows; the encore's music (headless
  Firefox plays none); a notch (orders 60 to 62 measured it, nothing of this order moves a target).
- **The day pass** (`walk-mainC/day390`) shows the pinned-sky levels as no player sees them; looked at for anything unfinished that the
  dark hides, and nothing was.
