# Order 57: the mound, the map and the cards, each item and the measures

Built on branch `mound-map-cards` on 30 November and 1 December 2026 (`docs/games/orders/57-the-mound-the-map-the-cards.md`), from
`origin/main` at `4d28a67` (order 56 merged). Lars has not played: no route, wall, box, speed, timing, heart, coin, door, key or enemy
placement changed, in the levels or in the maze, and no word (no line of `game/story.ts`, the word tables or the maze's words; the limits
of ADRs 0050 and 0052 untouched). Nobody real is drawn or named. Pictures and scratch scripts in `~/.cache/claude-scratch-larshansen/o57/`
(not committed): `shots/before/`, `shots/after/` (every state of `work/states.tsv` upright and on its side, with touch and a pretended
notch, in both languages, from both builds: 164 pictures each), `shots/handback/` (each thing before and after at four times and in
place), `look/` (the trials), `perf/`, `walk/`, `figures/`, `figures-before/`, `runs/`, `sloppy/`, `timing/`, `bin/`.

## 1. Look first: done

`o57/before.md`: the mound in both pages, the line map and the cards on one table, a row a thing or a group, marked 1 to 3 by order 51's
method and ranked. The four 3s: the mound's hill and the void past the map's edge; the mound on the map and the dip's embankments; the
rotten floor's slabs; the longship at anchor. The 2s: a sliding wall's groove, the gate across line 2, the mound-dweller's seat, the cards,
the torches, the lanterns, the entrance's daylight, the pit. There is no pause, no settings and no language switch (as order 41 found).

## 2. Redraw from the top: done for six things and the cards; one tried and left

Each before and after, at four times and in place at 390 x 844 or 844 x 390, in `shots/handback/`.

1. **The mound's hill, and what lies past the map's edge** (`packages/maze/src/look.ts`: `DEEP`, `BURIED`, `ROOT`, `hillTile`,
   `hillBlock`; `render.ts`: `drawHillAround`). The hill was the kit's near-black, which the night's tint over the mound turned into a flat
   navy (#0e1128) round the tunnels; past the map's edge the void's flat warm black (#14110f) met it in a straight line: upright inside the
   viking page 30 to 43 % of the screen under the bar was the void and 17 to 28 % the navy (measured at the first level's start, level 2 and
   level 5). Now the hill is the mound's own dark earth: five tones of one umber chosen in daylight colours, as the floor's are, so the tint
   lands them on a warm near-black (the earth #251b22 after the tint, its red over its blue); clods in patches three pixels across, a joint
   where a darker clod meets a lighter, a crumb lit here and there; a stone buried in one tile of five (the walls' own stone gone dark in the
   earth, rounded, lit on its top left, its shadow below and to the right); a pebble now and then; a root wandering down through one tile of
   five, pale on its lit side. It runs on past the map's edge to the screen's: blocks four tiles square made once and copied, in the night's
   pass as the still layer is, the same hash of the place inside the map and out (no seam). In place: the mound fills the screen; the
   tunnels read as before (the floor is the lightest thing, the walls' lining between floor and hill). **What he can and cannot walk through**:
   the floor and the lining are unchanged; the floor never meets the hill (a wall of the lining stands between); every tone of the floor is
   14 or more (CIEDE2000, after the tint) off every tone of the hill but its crumbs (it was 25 off the navy), and the walls' faces stand a
   little further off the hill than they stood off the navy (8.7 for the face's middle tone, 7.0 before). The dark level is as dark: its
   torch rings cover the whole view as before (`z6-dark`, the same picture but where his light shows the hill's earth).
   Held by `packages/maze/src/warning.test.ts`, "the hill, inside the map and past its edge" (four tests: every tile of hill in every level's
   still layer is the hill's tile at that place; every block past the edge on all sides is the hill's own colours, more than four of them,
   earth 80 % and more; off every warning colour; warm after the tint and darker than the walls and the floor), each shown to fail on a
   planted fault (the kit's near-black back: "warm" fails; a red root: the still layer's and the hill's warning tests fail on all seven levels).
2. **The mound on the map, its embankments and the dip's ground** (`apps/viking/src/levels/kartArt.ts`: `moundPixels`, `bankCell`,
   `dipOnly`). The barrow is one piece of the props kit, painted once a sky and copied: turf a little darker and older than the garden's
   grass, lit on its left flank and in shade on its right, a lit rim along its crown, tufts over its outline, darkening toward its foot; a
   passage of dressed slabs (two jambs, a lintel, joints, lit along their top and left) held by iron cramps; two boulders at its foot; three
   standing stones on its crown, lichen on their lit sides, the middle one with a rune cut in it (most of the crown is behind the board
   "Jernhaugen", as before). The embankments under the branch's ramps (a column of one flat earth a pixel) are turf under the track, lit on
   the ramp that faces the sun, then the dip's own earth in clods with a stone and a pebble. On an upright screen the dip's ground goes on
   down through its layers into dark wet earth with stones and roots (order 45's brush, `underBand`, the dip's columns only: first tried on
   the whole map, it took the map's foot, open over the fjord, for a pit and darkened the fjord; seen and mended). The door, the ramps, the
   track and the paint where they were.
3. **The rotten floor's slabs** (levels 4 and 7; `render.ts`: `slabAt`, `SLAB_ROT`). Each was a slab of one tan with a lit edge and five
   specks: cardboard on the earth. Now soft old stone, kept as a piece a tile: the edge as before (lit along its top and left, dark along
   its foot and right), the face in patches of two close tones, worn pits, damp creeping up from its foot; low in contrast so the cracks,
   the tell (near-black, as before, in their three stages), still read first. **First tried and left**: rotten boards (four to a tile, a dark
   gap each, grain, nails): a better "rotten", but in place the gaps made a barcode that hid the cracks (looked at in place at 390 x 844 in
   both pages; that picture was not kept). In place at a phone's size the slab's change is small: it reads a little less like cardboard and the
   cracks read as before.
4. **The longship at anchor** at the end of the line (`kartArt.ts`: `shipPixels`). It was rectangles (a hull of one wood a column at a
   time with a lit line, square shields, a sail of flat stripes, the prow and the stern as two-pixel strokes), where Gamlebyen's longships
   are drawn per pixel since order 51. Now one piece in their way: a clinker hull (strakes two rows each, each lap in shade, lit on its sunny
   half, the keel's line curving up to the stems), round shields with an iron boss, red and pale by turns, the sail set and drawing (its
   stripes lit on the left and shaded to the right, its foot bellied, its edges roped), the yard and the mast lit down their left, the stays
   behind the sail, a dragon's head at the prow with an eye and open jaws, the stern's spiral. Where it lies, its size, its bob (none with
   reduced motion), its lantern (lit after dusk) and its reflection are as they were.
5. **The gate across line 2** (`kartArt.ts`: `gateCell`). One plywood colour with a line every eight pixels; now a hoarding of plywood
   sheets (each lit along its top, its joint in shade, the grain, a screw at each corner) between two timber posts lit on their left,
   weathered darker toward its foot; its dark edges and its warning stripe where they were.
6. **The torches in the mound** (`render.ts`, `drawWorld`). The flame was two pixels, a speck at a phone's size; now three tall over its
   stick, its foot a pixel wider each side, its heart white-hot, in a faint halo on the stone round it. Still with reduced motion, as before
   (the maze's reduced-motion test holds every level's world the same at every clock). Modest in place: the torches are seen as flames.
7. **The cards** (`apps/viking/src/styles.css`, `apps/iron-maze/src/styles.css`: `.card`). Every card in the viking page (a level's end,
   the two endings, the encore's card, Game over, the loading board, the failed load, the story's opening card, and the maze's cards inside
   it) and on the maze's own page (its level list, the card after a level, the finish card) is a panel in the game's grain: square corners,
   an edge two pixels of the ink (its one-pixel border, and one more inside it), a bevel two pixels wide lit along its top and left and in a
   warm shade along its foot and right. Inset shadows, inside the card's own border box: **every touch target and every card measured the
   same to the pixel** before and after (`bin/targets.py` over `measure.jsonl`: all 41 states upright and on its side in both languages, 164
   pictures a build, every target and card the same but two the before build had taken before its card came up, the failed load upright in
   English and the loading board on its side in Norwegian: taken again, the failed load's card has its targets where they were);
   **its words keep their size and their field** (the cream, (255, 252, 246), measured inside every card before and after), so their
   contrast is as it was (60 and more, order 41). Its edge as it reads (`bin/cardedge.py`: of its first five pixels the one furthest from
   the ground three pixels outside, the median over its four sides): over the light (a level's card on Langkaia's sky, Game over, the
   loading board, the opening card) 23.5 to 33.3 before, 50.6 to 60.9 after; over the dark (Gamle Oslo's night, the mound) 64.6 to 92.3
   before, 61.8 to 85.4 after (the dark edge meets the dark, and the cream inside it carries the edge, as before; the mound's ground round
   the maze's card changed too). On a short screen on its side the opening card's sticky button row lies over the bevel along its foot (its
   own cream), so there the edge is the one-pixel border. Nothing moves; the front page's cards are not touched (28 of 28).
8. **Tried and left: a sliding wall's groove** (`look/render-groove-trial.ts`, `shots/handback/8-groove-trial-not-taken-390x844.png`: before, the trial, on both pages): drawn as the very stone that rises,
   sunk flush in its slot (a dark gap round it, its top and left inner edge in the floor's shadow, its far lip lit). In place at a phone's
   size it read as a wall across the corridor, where he may walk while it sleeps; the old groove (an earthen bed with a grid of joints, a
   hatch at a glance) reads as floor he may cross. Kept as it was, at 2.
9. **Left at 2, with why**: the mound-dweller's seat (the dweller covers all but three pixels each side of it); the lanterns along the
   viaducts (a post and a brass box, two pixels wide at the map's scale; lit after dusk they read); the entrance's daylight on level 1 (a lit
   doorway at the screen's edge, read at once); the pit after a fall (a black hole with a pale rim, as a hole should).

## 3. The table marked again

| Thing | Before | After | Why it stands where it does |
|---|---|---|---|
| The mound's hill and what lies past the map's edge | 3 | 1 | the mound's own dark earth with stones and roots, to the screen's edge |
| The mound on the map and the dip's embankments | 3 | 1 | an old barrow, a passage of slabs, standing stones; turf and earth under the track |
| The rotten floor's slabs | 3 | 2 | stone now, its cracks first; in place a small change (the tell must stay the strongest thing on it) |
| The longship at anchor | 3 | 1 | drawn as Gamlebyen's |
| A sliding wall's groove | 2 | 2 | its redraw read as wall where he may walk: kept |
| The gate across line 2 | 2 | 1 | a plywood hoarding between posts |
| The mound-dweller's seat | 2 | 2 | mostly hidden behind the dweller; not redrawn |
| The cards (both pages) | 2 | 1 | panels in the game's grain, nothing moved; whether a person finds them right is Lars's |
| The torches | 2 | 1 | a flame with a heart and a halo |
| The lanterns, the entrance's daylight, the pit | 2 | 2 | small, and they read |
| The raven's place (added to `before.md`'s table here: it had been in the figures' row only) | 1 | 1 | on the lining's lit top nearest the pad, over the hill's earth now where the wall meets it |
| Everything else in `before.md` | 1 | 1 | not touched |

No 3s remain. The 2s that remain are named above with why.

## Measures

As run on the Pi (scratch scripts in `~/.cache/claude-scratch-larshansen/o57/bin/`; origin/main as an archive of `4d28a67` in `o57/main`
with the checkout's `node_modules` copied in, built into `o57/dist-main` and served on 5184 (viking) and 5185 (the maze's own page); the
branch built into `o57/dist-wip` on 5186 and 5187).

- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 268 (264 on origin/main: the hill's four), `apps/landing`
  18, `apps/viking` 563 pass (as on origin/main: this order adds no viking test), 0 fail.
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Sizes** (GNU gzip): the first script **56,013 to 56,000 bytes** (raw 138,474 to 138,464: the chunks' hashed names; nothing of this
  order is in it). Grown: the map's look (`kart`, fetched as the page starts; the map waits for it before it opens, `needed` in `main.ts`,
  so there is no pop-in: the bare map is never shown while it comes) 7,644 to 9,493 (+1,849: the barrow, the embankments, the longship, the
  hoarding, the dip's ground upright); the maze's scene file inside the viking page 19,720 to 20,522 (+802: the hill, the slabs, the
  torches); the viking stylesheet 4,763 to 4,802 (+39: the cards); the maze's own page's first script 32,095 to 32,955 (+860) and its
  stylesheet 1,998 to 2,050 (+52). `feel`'s file and every other within a few bytes (the chunks' hashed names).
- **Front page**: **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against `/tmp/shots-before-jernhaugen`, the front
  page built from the branch and served on 5180; neither the kit nor the front page touched).
- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`; the first twelve of each md5 as order 56's: Langkaia
  `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva
  `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy
  `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`,
  Gamlebyen `54db73ff6304`, the encore `112b3fb514ab`).
- **The maze's runs**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical (every level at key and pointer speed,
  the long way and through the teleport stones on levels 2 and 5), the ghosts written byte-identical, origin/main's seven ghosts replayed on
  the branch each ending in its finish. No wall, door, key, timing or sight line changed: the maze's rules (`rules.ts`, `levels.ts`) are not
  in the diff.
- **Cost a frame** (`?debug&perf` at 390 x 844 with touch on both builds, `perf/`): inside the viking page the maze's levels draw 2 to 30
  rectangles more a frame (level 5's the most: the torches' heart and halo) and level 4's 359 fewer (its slabs copied); 30 to 74 copies more
  (the hill's blocks past the map's edge, and level 4's slabs). On the maze's own page 6 to 15 rectangles more, level 4's 178 fewer; 0 to 19
  copies more. The map 431 to 637 rectangles fewer at its start, by the mound, at the gate and at the end by day and night (the mound, the
  embankments, the hoarding and the longship were rectangles, and are copies now), 3 copies more. The order's limit was +40 rectangles.
- **Pictures of every level**: the walk (every level and the encore every 22 columns at 390 x 844 by day, `bin/walkshots.sh`,
  `bin/walkdiff.py`) from both builds, 190 pictures each: **190 of 190 byte-identical**. Nothing of this order is drawn in a level: what
  changed is in the maze, on the line map and on the cards, and the pictures of those (164 states a build, `shots/before/`, `shots/after/`)
  differ where a redrawn thing stands and nowhere else: of the 82 upright pictures 10 are byte-identical (a level's title on its plate, the
  map where none of its redrawn things is in view: three stations cleared by day and by night, on line 2, by Akerselva), the 72 others show
  the hill (every picture of the mound, both pages), the map's mound, the gate or the longship, or a card; on its side 6 of 82 are
  byte-identical (the map is wider there, so its mound or its longship is in more of them).
- **LEVELS.html's pictures** (`tools/pictures.ts` from the branch's build): four changed and are committed, their words kept true: `kart`
  (the branch's embankment at its left edge; its caption, which said all ten were cleared and named Langkaia, now says what the picture
  shows), `kart-end` and `kart-encore` (the longship), `18-jernhaugen` (the hill, the torches); the other nineteen byte-identical. The FACTS
  block is unchanged (`tools/facts.ts`).
- **The page of every figure** (`bun tools/figures.ts` into `~/.cache/claude-scratch-larshansen/o57/figures/`, origin/main's in
  `figures-before/`): 181 sheets and `figures.json` on both, **none new, none changed**: the maze's figures are as they were, and the map's
  pieces and the mound's ground are not figures.
- **Both languages at 360 wide** (`shots/narrow/`, 360 x 640 with touch and a pretended notch, both builds, both languages): every card
  state of both pages (a level's card, both endings, the encore's, Game over, the failed load, the opening card, the maze's card, level list
  and finish card): 24 of 24 with every target and card where it was, every word on its card as before (the cards' words did not change and
  their boxes did not move). Looked at: the longest, Gamlebyen's ending in Norwegian, fits.
- **Reduced motion**: nothing new moves: the hill, the slabs, the barrow, the embankments, the hoarding and the cards are still; the torches
  are held still as before; the longship's bob is none with reduced motion as before (the maze's `reduced.test.ts`, the viking page's
  `render/reduced.test.ts`, both green).
- **The viking suite's time** (`bin/suite.sh`: the branch and origin/main in turn, alone, nothing else running, three rounds, 01:10 to
  01:35 on 1 December): the branch **249.7, 254.5 and 246.0 s** against origin/main's **250.8, 251.9 and 246.2 s**; the means 250.1 against
  249.6, **0.4 s more** (the order allowed 5); 563 tests on both (`timing/`, a JUnit report each).

## For Lars to judge

- Does the mound's hill read as earth in the dark, and do the tunnels still stand out from it as clearly as from the navy?
- On level 4, are the cracks still what you see first on the soft stone?
- Does the barrow on the map say "a way into somewhere old"?
- The cards: the game's own panels, or too heavy against the site's soft card? (One rule each in two style sheets to undo.)
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

- **The groove was tried and kept** (item 2.8): the order's rule ("what he can and cannot walk through reads at least as plainly") decided.
- **The rotten boards were tried and replaced by the slab** (item 2.3): their gaps hid the tell.
- **The slabs' change is small in place**; marked 2 after, not 1.
- **The cards over the dark**: their outer ink meets the dark ground and the cream inside carries the edge; measured as it reads it is as
  before. On a short screen on its side the opening card's sticky button row covers the bevel at its foot.
- **The map's caption was wrong before this order** (`kart.png`'s: "all ten cleared", "Langkaia with its best time", where the picture shows
  three cleared and Akershus to Holmenkollen): made true.
- **The maze's own page's first script grew 0.86 kB** (it has no budget): the hill's and the slabs' drawing are in it, as all of the maze is.
- **Not drawn on the page of every figure**: the map's barrow, longship and hoarding are custom pieces of the map's look, not kinds of the
  props kit, as the map's skylines and station marks have never been.
- **Housekeeping**: two `/tmp/tmp-*.xpi` files from 30 November (19:19 and 19:28, before this order's first browser) were removed with
  this order's own; `/tmp/shots-*` left alone.
