# Order 69: ready for him: what was done

Built on branch `ready-for-him` from `origin/main` at `4a3e933` (order 68 merged, PR #116) on 7 December 2026
(`docs/games/orders/69-ready-for-him.md`). Lars has not played; nothing was retuned: no route, box, speed, timing, heart, coin, door,
enemy placement or behaviour, no word (`game/story.ts` and every words file untouched; the fault kept in `game/faults.test.ts` kept).
Drawing and docs only. Nobody real is drawn; no band, logo or artwork.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o69/`: `shots/walk-mainA`, `walk-mainB`,
`walk-mainC`, `encore-main`, `mazewalk` (the walk, origin/main's build; `walk.md` names every set), `shots/pockets` (every pocket of air
under the ground), `shots/iter/` (each mend from both builds as a phone opens it), `shots/handback/` (each mended thing before beside
after, in place at both sizes by day and under its sky, and its piece enlarged), `work/` (sheets, logs, the perf tables), `docs/` (the
pages of addresses), `bin/` (the scratch scripts, named in `handbook/resources.md`), `sloppy/`, `runs/`, `figures/`, `figures-main/`,
`walk/` (order 51's walk from both builds), `main/` (origin/main unpacked and built, served on 5186 and 5187; the branch's build on 5184
and 5185; order 63's build from order 64's folder on 5188).

## Item by item

| Item | Done? |
|---|---|
| 1. One walk, as he will meet it | Done: `walk.md`. The front door, the opening card, the map, each of the sixteen levels along its route (17 to 32 places a level upright, 11 to 24 on its side, the encore 9 and 8), the cards, the encore at four sizes, the mound from this page and from its own; 390 x 844 and 844 x 390, under each place's own sky and by day, Norwegian, reduced motion; every place orders 65 to 68 changed, by day and under its sky, both sizes. Eleven things found, each marked |
| 2. Mend what the walk found, drawing only | Done for the three marked drawing, worst first: Slottet's chamber under Karl Johan, Rådhuset's tower windows, Ekeberg's quarry (order 68's two doubts settled by looking: both read as the doubt feared, both mended). Each reads better in place at phone size to my eye; none kept old |
| 3. The pages he reads first | Done: `handbook/while-you-were-away.md` (120 lines, none over 100 characters); start-here's first screen points to it; `for-lars.md` 530 to 510 lines (below: what went and why); HANDOVER and start-here read through and every sentence found no longer true mended |
| 4. What a phone will show that the Pi cannot | Done: the cost a frame at every place of the walk, both sizes, on the branch and on order 63's build (below); nothing grew by more than 300 rectangles, so nothing was mended for it |
| 5. The table of what remains | Done: below |
| Docs | HANDOVER (its rows and section, the plain things, the suite's time), the handbook (start-here, roadmap, lessons, resources, README, for-lars, the new page), DESIGN ("Props at arm's length"), ADR 0051 amended (and its line in the index), `walk.md`, this file; LEVELS.html's pictures retaken (below). `history.md` and `conversations.md` untouched |

## 1. The walk

`walk.md`. 1,742 pictures from origin/main's build (`walk.md` names each set: 331 places upright and 225 on its side under each
place's own sky, 217 and 149 by day, 80 and 80 at the places orders 65 to 68 changed, 34 and 34 between the levels, 51 and 51 in Norwegian,
35 with reduced motion, the encore at four sizes, the mound in both pages at both sizes and in Norwegian, the front door), every one of
`tools/links.ts`'s checks "came up as named" but the front door's three (it names the map for `untold`, and a first visit from the front
page starts at Langkaia: as designed); 28 more of every pocket of air under the ground. Eleven things found, three marked drawing and
mended, the rest kept with why.

## 2. What was mended, and how

Each by drawing only, in its level's own file; each before beside after in `shots/handback/`.

1. **Slottet's chamber under Karl Johan** (`chamber` in `levels/slottet.ts`, called in the level's `back` after the digs). Its tiles
   (columns 131 to 138, rows 24 to 26, the manhole at 133, the grate at 136 and 137) had nothing drawn behind them, so the sky showed:
   a pale rectangle under the street at both sizes on every pass, a dark blue one at night. An old brick chamber in deep shade now (the
   brick red at 0.72 toward the ink, its courses every five rows darker), the street slab's shadow along its top, the daylight down the
   manhole and through the grate on its back wall, four iron rungs under the manhole, a pipe along the wall at the height of the ground's
   old water main either side. Twenty-odd rectangles, drawn only while the chamber is on the screen. No tile, coin, ledge or box moved.
   `1-chamber-inplace-390x844.png`, `-844x390.png` (by day and at night).
2. **Rådhuset's tower windows by day** (`towerWindowPiece`, `TOWER_GLASS` in `levels/radhuset.ts`). Order 68 asked: "darker than before;
   deep-set windows or dark holes?" At a phone's size, holes: eight by fifteen screen pixels of dark slate in a dark frame. The glass
   takes a little of the sky now: the right pane under the first transom pale with it, a glint at the glass's top left, a streak across
   the left pane, the sky in the lower right as before; the reveal, lintel and sill as they were; lit after dark as before (the lights
   cover the glass; only the mullion is the piece's). The glass's ramp is four tones, its darkest to lightest 36.6 (the props test holds
   a material under the figures' 38.7; a first try with a near-white glint was 58.8 and failed it, so the glint is the pale pane's tone).
   One piece, copied as before: 104 windows, the same copies. `2-windows-inplace-390x844.png`, `-844x390.png`, `2-windows-x8.png`.
3. **Ekeberg's quarry faces** (`quarryPiece` in `levels/ekeberg.ts`). Order 68 asked: "cut rock, or a wall of blocks?" A wall of blocks,
   most of all on its side: courses of one depth, a joint in each, every block its own flat shade. Now the beds are of uneven depth
   (3 to 14 rows), wander along their length and some pinch out before the face's end; a few joints, 30 to 76 pixels apart, each running
   aslant through one to three beds; each bed its own shade of the rock with the rock's grain in small patches; on the middle face a block
   slipped, the gap dark over it and its top lit; at each face's foot rubble, broken stones lit at their top left. The drill holes, the
   crack and the rust stain, the benches' lit tops and the box as before; the same five colours. A first try had more dark beds and
   darker rubble and was busy beside the coins; the one kept is calmer. One piece, as before.
   `3-quarry-inplace-390x844.png`, `-844x390.png`, `3-quarry-x4.png`.

**Not mended, each with why** (`walk.md`, rows 4 to 11): Akerselva's trees and Nordmarka's bands (Lars's, outside this order); the relief
under the bar on its side at one step (the camera's); the pit under Gjøa (a pit); the snow cave on its side (reads as a hollow); the
encore placed by `x` under the pad (a harness placement); no opening card at the front door (as designed).

## 3. The pages he reads first

- **`handbook/while-you-were-away.md`**: 120 lines, the longest 100 characters, plain text: what changed since 17 November as he would
  see it playing, everywhere first, then line 1 and line 2 a place a line or two in play order, then the map and the cards, the encore,
  the mound, the tools; what was decided for him and how to undo each (from `conversations.md`: edge forgiveness, the still tells, the
  dark rim and the moonlit stone, the far places, the upright view, calm Oslo, the opening card's button, the bar); what waits for his
  word (the nine questions of `for-lars.md`); where everything else is. An order's number only at a line's end, as a pointer.
- **start-here**: its first screen points to the new page; its state line says order 69 is built and waiting.
- **`for-lars.md`: 530 lines to 510, 20 fewer.** Its ten things ten and true to today's drawing (each looked at in the walk); its nine
  questions under "Only you can answer these" word for word; all 87 addresses kept (the same set) and `tools/links.ts --form` clean. What
  went, line by line, and why:

| Line(s) before | What it was | Why it went | Overtaken by |
|---|---|---|---|
| 52 to 64 | "While you were away": five bullets of what changed | the new page says it place by place; a two-line pointer stands there | order 69 (this page) |
| 145 to 148 | Akershus: "Is each landmark there, and where it should be? (43)" as its own question | joined with "From the walls, does the far view at your eye read as height?": one place, one far view; both addresses kept | joined |
| 201 to 204 | Akerselva: "Over the first fall, is the bank too bare now? (64)" as its own question | joined with "The trees behind the river: on the ground now? (63)": both ask of the bank trees; both addresses kept | order 64 (its trees by a fall overtook 63's) |
| 256 to 258 | Gamle Oslo: "Mended in order 60: on a narrow phone its first line ran off ..." | a report of a mend, not a question; the sign's question and its three wordings stand | order 60 |
| 376 to 380 | The maze: "(they were cut at its edges) and a curse's red frame goes round the whole screen (it was one stripe)" | reports of order 64's mends, not questions; the question (one of the two to go?) stands | order 64 |
| 389 to 390 | "Does a pressed button read as pressed under your thumb, on snow and in the dark? (41)" | joined with the line below: one question of the pad's buttons on snow and in the dark | joined |
| 413 to 420 | The bar: "Are the sound and the links where your thumb looks for them, upright and on its side? (61)" and "On a phone with a notch the maze's level list and its card ... (61)" | the first's "on its side" was overtaken by order 62, which put the runes and the sound over the links; joined with 62's question as one; the second joined with 62's "The list of levels" | order 62 |
| 422 to 428 | "Four moved:" and "On its side, on the map and on a card: the runes and the sound stay on top ... Right? (62)" | joined with 61's question above (its address kept) | joined |
| 456 | "The clouds: weather, or clutter? (58)" | widened to "The sky and its clouds: weather, or clutter; the ground going down, not a black band? (45, 46, 58)" | joined |
| 473 | Check once: "the see-through buttons on snow and in the dark." | the same question as order 41's pressed button on snow and in the dark (above), joined there | joined |
| 491 to 492 | Check once: "upright: the sky as weather, not clutter; the ground going down, not a black band (45, 46)." | the same question as order 58's clouds, of the same upright sky, joined there | joined |

  Added: three "Look at" lines for this order's mends (Rådhuset's windows, Ekeberg's quarry, Slottet's chamber), the "last: 69" date,
  and the joined questions' wording. No question was taken out without its ask standing in another; no decision is in `for-lars.md` that
  is not still there.
- **HANDOVER and start-here, read through**: every sentence found no longer true mended, none rewritten for style:
  - HANDOVER's first lines: "by order 68's" was its last keeper; "and by order 69's" added.
  - "How it came to be": its rows stopped at order 66 (orders 67 and 68 had none), so it read as if the game stood at order 66; rows
    for orders 67, 68 and 69 added, each pointing to its order and section.
  - "Speed": "the heaviest now Holmenkollen, 10,141" (order 26) is no longer true; order 69's measure added (the heaviest now Gamle Oslo's
    plough fight, 9,706; Holmenkollen 6,499 at most).
  - "The deploy" ("the viking suite, which since order 56 takes about 255 s alone") and "Margins" ("The viking test suite takes about
    250 s alone since order 31", "about 48 s the reduced-motion test"): since order 68 the suite takes about 214 s alone and the
    reduced-motion test about 24 s; both mended with this order's runs.
  - "Known weak spots", 6: "Still plain: the stone under Akershus's quay ..., the moose and the troll are small, Karl Johan's window grids
    repeat": three of those were redrawn since (the ground textured in order 26, the moose in order 51, the houses each their own in order
    52); kept as the list order 16 wrote, with what became of each beside it.
  - start-here: its state line and table (order 69's row), its first screen (the new page), the first script's bytes (order 69's added).
  - `from-a-phone.md`: "bun test # about 250 s" made this order's time.
  Every file HANDOVER and start-here name in backticks was looked up by a script: each exists in the repository or is a scratch tool named
  as one.

## 4. What a phone will show that the Pi cannot

Measured with `tools/glance/perf.ts` (rectangles, colours and copies a frame, and the Pi's milliseconds, which are its software
renderer's and say little of a phone's) at **every place of the walk**: its 331 places upright at 390 x 844 and its 225 on its side at
844 x 390, each the route's own step under the place's own sky, on this branch's build and on order 63's (`origin/main` at `2922c4a`, built
in order 64's scratch folder; `o69/bin/perfwalk.sh`, `perfcmp69.py`; the tables in `work/perfwalk-{o63,wip}-<size>.tsv`, the comparison in
`work/perfcmp.txt`).

**Nothing grew by more than 300 rectangles since order 63; nothing grew by more than 24.** At both sizes every place is the same as order
63's or fewer, but two places at Slottet (the chamber under Karl Johan, +24 rectangles, this order's mend; the order allows +60). Fewer,
level by level, from orders 64 to 68's kept pieces: Bygdøy 933 to 1,143 fewer, Gamlebyen up to 981, Vigelandsparken 635, Rådhuset 517,
Akerselva 282 to 501, Holmenkollen 441, Ekeberg 398 to 410, Korketrekkeren up to 222, Akershus 192 to 196, Østensjøvannet 75; Langkaia,
Nordmarka, Stortinget, Gamle Oslo, Bjørvika and the encore the same. On the means 217 fewer a place upright and 210 on its side.

The ten heaviest at each size are the same eight places of Gamle Oslo's plough fight (9,487 to 9,610 upright, 9,591 to 9,706 on its side,
each the same as order 63's) and Østensjøvannet's last stretch (9,211 and 9,228 upright, 8,453 to 9,362 on its side, each 75 fewer).

**The five heaviest places of the game, a place each, where to look first if a phone stutters** (rectangles a frame on its side and
upright; copies upright; the address opens the place):

| # | Place | 844 x 390 | 390 x 844 | Copies upright | Address |
|---|---|---|---|---|---|
| 1 | Gamle Oslo, the plough's fight in the snow clearing (x 2,656) | 9,706 | 9,610 | 576 | `?debug&told&pole&level=nabolaget&auto&steps=3265` |
| 2 | Østensjøvannet, its last stretch to the rune (x 4,011) | 9,362 | 9,228 | 493 | `?debug&told&pole&shield&level=ostensjovannet&auto&steps=2994` |
| 3 | Bjørvika, the building site's first hooks (x 1,275 to 1,296) | 8,183 | 8,247 | 711 | `?debug&told&pole&shield&level=bjorvika&auto&steps=1049` |
| 4 | Langkaia, the rafts and the ship at its end (x 3,248 to 3,293) | 7,987 | 7,779 | 594 | `?debug&told&level=langkaia&auto&steps=3235&sky=winter` |
| 5 | Akerselva, the lower river by Vaterland (x 3,282 to 3,479) | 6,737 | 6,614 | 388 | `?debug&told&pole&level=akerselva&auto&steps=3283&sky=day` |

Next after them: Ekeberg's quarry and pond (6,427 to 6,709), Holmenkollen's tower (6,412 to 6,499), Nordmarka's last stretch (6,359
upright; the Pi's slowest frame of all, 105 ms, the forest's dark). Every place of the walk is under 10,000 rectangles a frame at both
sizes; order 26's heaviest, Holmenkollen at 10,141, is now 6,499 at its heaviest. Mended for this item: nothing (no place grew).


## 5. The table of what remains

What the walk found and what was done with each (`walk.md`):

| Found | Mark | Done |
|---|---|---|
| Slottet's chamber under Karl Johan showed the sky | drawing | mended |
| Rådhuset's tower windows read as holes by day | drawing | mended |
| Ekeberg's quarry read as a wall of blocks | drawing | mended |
| Akerselva's far bank trees over the town's roofs at the lower terraces | drawing, Lars's | kept: the roadmap's "Akerselva's trees by a fall", outside this order; in `for-lars.md` (Akerselva) |
| Nordmarka's dark in upright bands | drawing, Lars's | kept: order 46's call; in `for-lars.md` (Nordmarka) |
| Rådhuset's relief under the bar on its side at one step | nobody's | kept: the camera's |
| The pit under Gjøa a flat dark hole | nobody's | kept: a pit |
| The snow cave on its side a paler recess | nobody's | kept: reads as a hollow |
| The encore placed by `x` under the pad at 667 x 375 | nobody's | kept: not a route |
| The front page's help line runs off a phone's width with a mouse | nobody's | kept: a touch screen hides it and shows the pad; the front page is frozen |
| No opening card at the front door | nobody's | kept: it comes on the map, as designed |

What is left for Lars, each in `for-lars.md`: whether Rådhuset's windows now read as glass catching the sky, Ekeberg's quarry as cut
rock in beds, Slottet's chamber as an old brick chamber (each in its place's "Look at" line, under the place's questions); and every
question that was there before, none lost.

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass (alone; in company with three browsers, a perf run and the sloppy player one test timed out at 5 s, 268 pass: see Departures), `apps/landing` 18 pass, `apps/viking` 588 pass (four runs; origin/main 588: no test added or taken out); 0 fail anywhere. The props, palette, warning, reduced-motion, upright, lights and figures tests run alone after each mend: green |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,043 bytes by GNU gzip (`gzip -c`; origin/main 56,059: 16 fewer, the chunks' hashed names; raw 138,580 both). Under 60 kB and not larger than now. Nothing of order 69 is in it |
| Files that grew (GNU gzip; raw in brackets) | Ekeberg's 11,579 to 12,163 (+584; 25,647 to 26,992: the quarry), Slottet's 17,659 to 17,896 (+237; 41,033 to 41,595: the chamber), Rådhuset's 10,955 to 11,006 (+51; 24,829 to 24,922: the windows' glass). Every other file within 5 bytes (the hashed names) |
| The viking suite's time | Alone, in turn, the same hour (02:39 to 02:56), the preview servers stopped, nothing else running: the branch 213.10 and 214.56 s, origin/main 212.14 and 213.39 s; 588 tests each, 0 fail; on the means 1.1 s more (213.83 against 212.77 s), within the 5 s allowed |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's `apps/landing` build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`sloppy/{main,branch}/md5.txt`), the same as orders 66 to 68 listed: Langkaia `dd2406a1c3c0`, Akershus `49f3e97eed34`, Rådhuset `cff8003d1f27`, Slottet `0a1e506dd82b`, Holmenkollen `18922a6cdd8b`, Akerselva `40b9c2ab91b0`, Nordmarka `58bfcf501657`, Stortinget `d327a7905945`, Ekeberg `0de3bcfdf03a`, Gamle Oslo `ec4e38c6dea5`, Bygdøy `452e8abd9652`, Vigelandsparken `ac65016a97f9`, Korketrekkeren `90ecd44e4ead`, Østensjøvannet `7bb99e49f57b`, Bjørvika `1fdbdf511c68`, Gamlebyen `54db73ff6304`, the encore `112b3fb514ab` |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish (`runs/`) |
| Lars's addresses | `tools/links.ts` against this branch's build: 87 of 87 came up as named; `--form`: 87 addresses, no fault (the same 87 addresses as before; none added, none dropped) |
| Cost a frame | Item 4: every place of the walk at both sizes against order 63's build; the most any grew is 24 rectangles (Slottet's chamber), copies the same; nothing grew by more than 300. Within the order's +60 a frame for a mend |
| Pictures of every level against origin/main | Order 51's walk (every level every 22 columns at 390 x 844, by day and under its own sky) from both builds: 380 pictures, 371 byte-identical; the nine that differ each where a mended thing stands: Ekeberg columns 132 and 154 by day and under its sky (the quarry), Slottet column 132 by day and under its sky (the chamber), Rådhuset columns 154, 176 and 198 by day (the towers' windows; under its night sky the lights cover the glass and the pictures are byte-identical). No other level differs |
| LEVELS.html | All 23 pictures retaken from this branch's build (`tools/pictures.ts`): all byte-identical (none shows a mended place), so none is replaced and its words stand; the FACTS block written again by `tools/facts.ts` and unchanged (no level's geometry changed) |
| The page of every figure | `tools/figures.ts` into `o69/figures/` and origin/main's into `o69/figures-main/`: 219 files each; none new; two changed, `prop-tower window` (the glass by day) and `prop-quarry face` (its beds and joints); `figures.json` unchanged. The chamber is rectangles of the level's back, not a figure |
| Reduced motion | Nothing new moves: the windows and the quarry are still pieces; the chamber is still rectangles; `render/reduced.test.ts` passes |

## What only a person can judge, as a list for Lars

- Rådhuset: the tower windows by day, glass catching the sky, or still dark?
- Ekeberg: the quarry, cut rock in its beds with rubble, or busy?
- Slottet: the chamber under the street, an old brick chamber with light coming in?
- Everything in the walk: none of it seen at speed or on a real phone, no sound heard; the walk is still pictures.
- Where a phone stutters first, if it does: the five heaviest places below.

## Departures, doubts, found and not fixed

- **A third mend the order did not name**: Slottet's chamber under Karl Johan was found by the walk, not named by the order. It was the
  worst thing found (a hole of sky under the street on every pass, missed by order 63's walk too), drawing only, and done first.
- **Order 68's two doubts were both answered "the doubt was right"** and both mended, where the order allowed leaving either with a
  picture. The windows' mend is small (a pale pane, a glint, a streak); whether it is enough at speed is for a person.
- **The glint is not a white**: the order suggested "a glint at the top left"; the props test's band for a material (darkest to lightest
  under the figures' 38.7) would not hold a near-white in the glass's ramp (58.8), so the glint is the pale pane's tone (36.6). A brighter
  glint drawn over the piece, as the lamps' glass is, was not tried.
- **The quarry's first try was busier** (more dark beds, darker rubble): at a phone's size it fought the coins over it a little; the
  calmer one is kept. Its drill holes were kept as the order says, though at a phone's size their long dark lines are now the strongest
  mark on the face.
- **The front door's three addresses "did not come up as named"** in `tools/links.ts`: the tool names the map for `untold`, while a first
  visit from the front page starts at Langkaia, as the page is built to. The pictures are right; the tool's expectation is not.
- **The maze's suite once failed in company**: `packages/maze/src/reduced.test.ts`'s "every sliding wall through its warning" timed out
  (5 s) while three browsers, a perf run and the sloppy player ran; nothing in `packages/maze` changed; run alone it passed (Measures).
- **The walk took long on a busy Pi**: three streams of Firefox with a perf run and the sloppy player beside them, about five pictures a
  minute a stream; 1,742 pictures in some two hours (`handbook/lessons.md`).
- **Not walked again**: the encore's music and every sound (headless Firefox plays none); a real notch (orders 60 to 62 measured it, and
  nothing of this order moves a target); the mound's curses at every level (order 64's walk did; its rules and drawing are as they were).
- **Nothing seen at speed or on a real phone.**

