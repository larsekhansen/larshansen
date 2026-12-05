# Order 64: the mound walked, a tree that pops, and a shorter roadmap: what was done

Built on branch `the-mound-walked` from `origin/main` at `2922c4a` (after order 63, PR #111). Lars has not played; nothing was retuned:
no route, box, speed, timing, heart, coin, door, key, enemy placement, enemy behaviour or word, in the levels or in the maze. Every string a
player sees is byte for byte as it was (`game/story.ts`, `packages/maze/src/i18n.ts` and every words file untouched); what changed is
drawing in the maze's scene and the raven's panel, Akerselva's bank trees, a test, and the docs.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o64/`: `shots/walk-main/` (the maze's own
page) and `shots/walk-main-m/` (the mound inside this page), origin/main's build, each set named in `walk.md`; `shots/pairs/mends-*`
(each mended place in both pages from origin/main's build and the branch's, upright and on its side, as a phone opens it);
`shots/trees/{main,wip}/` (Akerselva's stepped and live strips); `shots/handback/` (each thing before over after, in place at both
sizes and at four times); `work/` (sheets, logs, tables, measures), `docs/` (the pages of addresses), `bin/` (the scratch scripts, named
in `handbook/resources.md`), `sloppy/`, `runs/` (the run files and the maze's runs, both checkouts), `figures/`, `figures-main/`,
`levels-main/`, `levels-wip/`, `main/` (origin/main unpacked, built and served on 5186 and 5187).

## Item by item

| Item | Done? |
|---|---|
| 1. The maze's own page, walked once | Done: `walk.md` (how, what was found, ranked, and where the two pages differ and whether each is meant) |
| 2. Mend what clashes there | Done for the two that are drawing: the raven's words under a card, a curse's frame. Left with why: the card repeating the raven's line (words: for Lars), the panel over corridors on its side (order 48's place), a wall's groove (order 57's call), the help line's ends round the level list (the page's chrome) |
| 3. Akerselva's tree at a fall's edge | Reproduced (it pops, and some flicker) and mended by drawing; a test on the frame test's walk, shown to fail on the old rule |
| 4. A roadmap one can read | Done: `roadmap.md` (status, this order in flight, "Next" one list), `history.md` (every past round's paragraphs as they were, newest first, the suite's times a table), start-here and the playbook say where history lives |
| Docs | HANDOVER, the handbook (start-here, roadmap, history, lessons, resources, playbook, README, from-a-phone, for-lars), ADRs 0047, 0056 and 0057 amended (and their lines in the index), ADR 0051's pointer into the moved text, the maze's README (its first script's size), `walk.md`, this file |

## 1. The walk

`walk.md`.

## 2. What was mended, and how

Each by drawing only, in the maze's package, by the rule of the order that made the thing; each before beside after in
`shots/handback/` (`1-raven-under-card-inplace-390x844.png`, `-844x390.png`, `-x4.png`; `2-curse-frame-...`).

1. **The raven's words under a card** (`talk.ts`: `ravenLayout` takes the cards over the scene, `cards`, and keeps its box off them as
   off him; `scene.ts`: `cardsOver`, every `.card` shown, in the stage's CSS pixels, read each frame the raven speaks; ADR 0057 amended).
   The panel stands where order 48 put it while that is clear, else at the other place, else nowhere until the card goes; the bubble (the
   panel's fallback) is not drawn while a card is up. Upright on the maze's own page the feather's line moves to the foot under the card
   (`mends-390x844/06`); on its side, in both pages, there is no room clear of the card and the raven waits (`mends-844x390/03`, `04`, `15`,
   `18`); with the level list open over a level's start line the line is back when it closes (`08`, `09`, `19`, `20`). No word changed and
   none is said at another time; the screen reader's line is as it was.
2. **A curse's frame** (`scene.ts`; ADR 0056 amended): round what the screen shows of the stage (`clientWidth`, `clientHeight`, no larger
   than the canvas), its top at the bar's foot. All four sides now, in both pages (`2-curse-frame-x4.png`: the right and bottom edges
   before and after, and the top under the bar). Not drawn with reduced motion, as before.

**Left, with why**: the card after a level repeating the raven's line beside it (who says what is a word matter: `for-lars.md`, "The
maze"); the raven's panel over the corridors at the top on its side (order 48's place, named by order 63); a sliding wall's groove as a
hatch (order 57 tried and kept it); the help line's ends round the level list on its side and at 360 x 640 (the page's own words and
chrome, order 42 found it; hiding it is not drawing). Each in `walk.md` with its picture, and in the roadmap's "Next".

## 3. Akerselva's tree at a fall's edge

**Reproduced.** Order 63 drew no bank tree where the street under it on the screen was a terrace lower than its own. The street goes
under a far layer's tree faster than the tree goes (the layer at 0.3 or 0.4 of the camera), so up a fall a tree that stood on its terrace
went from the screen between one frame and the next as the fall's edge passed under its trunk. Along the scripted route, with the
camera framed as the page frames it each step, snapped (a stepped page) and eased (the page as it runs; `o64/bin/treewalk.ts`, origin/main's
rule): upright at 390 x 844 seven trees went at the two falls (tree 30 at step 1266, 21 at 1277, 39 at 2065, 52 at 2084, 37 at 2103, 50 at
2128, 35 at 2131), on its side at 844 x 390 ten. Swept a quarter of a pixel at a time (`o64/bin/pops.ts`), some go, come back and go
again within half a pixel of the camera (trees 30, 37, 50 upright: a flicker). In the page, as a phone shows it (`o64/bin/phonestrip.ts`:
the viking page in a frame at a pixel ratio of 3 with its pad, consecutive frames laid side by side; `--mode=step` stepping as a stepped
page does, the camera snapped, while he walks; `--mode=live` the page's own frames a sixtieth of a second apart, the camera easing):
`shots/trees/main/up-step-1260.png` (frames 1263 to 1269: of the two birches over the top of the first fall one is gone at 1266),
`up-step-2124.png` (two trees over the cliff at Aamodt bru go at 2128 and 2131), `up-live-1262.png`, `up-live-2126.png`,
`side-step-1262.png`, `side-step-2060.png`, `side-live-1262.png`.

**Mended by drawing** (`bankTrees` in `levels/akerselva.ts`; ADR 0047 amended). A tree that would, at any moment it is drawn on a view
of this width, come over a street a terrace lower than its own stands on that lower terrace all the while (the lowest terrace under its
trunk, worked out once for a view's width from where the camera is furthest on with the tree still drawn). While it is over its own,
higher terrace, that terrace's ground in front hides it whole (a tree is at most 77 pixels tall, a terrace step 112); the fall's face
uncovers it as he passes, a few pixels a frame, as depth has it. No tree comes or goes on the screen, none stands on nothing, and none
moves up or down. Of the 56 bank trees, 8 stand on the lower terrace on an upright phone (the seven that went, and one that was never
drawn), 11 on its side, 8 at 1280 x 800. What it looks like: the birches that stood over the top of the first fall and the trees over the cliff at Aamodt bru
stand on the bank below each, and come out from behind the fall's edge and the cliff as he goes down past them; and for about a screen
before each fall the upper bank has those few trees fewer (`3-akerselva-trees-along-the-route-inplace-390x844.png`, `-844x390.png`: six
places along the route from both builds, the same at the start and at the end, the trees fewer by the silo and over the first fall)
(`shots/handback/3-akerselva-trees-up-step-1260-x4.png`, `-up-step-2124-inplace.png`, `-x4.png`, `-up-live-*`, `-side-*`). Each tree is a
piece drawn once and copied (the kit's `stamp`, ADR 0036): pixel for pixel the rows it was drawn in, so every tree that did not move is
where it was.

**The test** (`game/frame.test.ts`, on the walk "the pad does not hide the game" already makes for every level at every phone size, the
camera easing as the page's does): for Akerselva, at every view's width, between two steps in which a tree's place (its crown's extent) is
on the screen it is drawn in both or in neither, and no tree drawn stands on nothing. `PLANT=pop` reads the trees by origin/main's rule (a
tree over a street a terrace lower not drawn, standing on its own): it fails, "390x844@3, step 1273: tree 30 goes at x 86" and seven more
lines. The pure `bankTrees` is what the page draws from, so the test reads what is drawn.

**Cost** (`tools/glance/perf.ts`, rectangles and copies a frame; 25 places along Akerselva's route through both falls, both builds,
`work/perf-compare.txt`): at 390 x 844 306 to 501 rectangles fewer at every place and 14 to 18 copies more; at 844 x 390 338 to 531
fewer and 16 to 20 more (6,734 to 6,290 rectangles at step 1262 upright, the first fall). Within the order's +20 rectangles everywhere:
no place draws more. Akerselva's own file 485 bytes more gzipped (15,360 to 15,845 by GNU gzip), and it now fetches the kit's `kept`,
as the levels that keep or stamp their drawing do (`vite.config.ts`).

## 4. The roadmap

`docs/games/handbook/roadmap.md`: line 3 begins "As of", the status table's rows keep their first cells word for word ("| Date |", "| Last
live |", "| Built, waiting for review |", "| Lars |", "| Weekly allowance |", "| Paused? |"), "Built, waiting for review" says order 64 on
branch `the-mound-walked`; "In flight" is this order alone (it says "Nothing" once merged); "Next" is one list, a thing a line, 44 lines:
who it waits for (Lars, 16; nobody, 28: the planner may take it up) and where it is written, each checked against the later orders and
dropped where a later order did it (orders 40 to 43's and 45's leftovers, most of 48's, 49's, 51's and 52's, 61's two sounds and level
target, 59's sign); "After that", the questions and the tools' debts as they were, but the suite's times, a pointer and the last numbers.
Every line written is 100 columns or fewer (the rows of the status table not rewritten and the debts' old lines are as they were).

`docs/games/handbook/history.md`: every paragraph of the old "In flight" (38, orders 63 to 26) and "Next" (26) moved as it was under its
order's heading, newest first (what it did, then what it left; orders 34 to 37's shared paragraph under a heading of its own); the
suite's times a table of 27 orders (orders 52 and 57 from HANDOVER, which the roadmap's line had left out) with the morning of order 35.
Moved by a script (`o64/bin/history.py`, from `origin/main`'s roadmap), so no paragraph was retyped. Links: nothing in HANDOVER, the
handbook or the ADRs pointed at an anchor in the roadmap (`roadmap.md#` nowhere); its ideas (4, 5, 8, 11, named by HANDOVER and ADRs
0052 and 0056) and the checklist conversations.md points at stayed in it; ADR 0051's "listed in the roadmap" now says where the list is.
Start-here ("What to do first"), the playbook (its step "Docs"), the handbook's README and from-a-phone say where history lives and that
a round adds its paragraphs there.

`for-lars.md`: in Akerselva's block a line (the trees by a fall) and a question with its address (is the bank over the first fall
too bare now?), and five lines in "The maze" (the raven's words and the frame, and the repeated line, a question); its ten things ten,
its form clean (`tools/links.ts --form`: 86 addresses, no fault); every address opened against this branch's build as a phone opens
it: 85 of 85 came up as named before the new one (`o64/work/links.log`, `shots/links/`), and the new one 1 of 1 (`shots/links-new/`).

## Measures

| Measure | Result |
|---|---|
| Tests | `packages/pixelkit` 157 pass, `packages/maze` 269 pass (one more: the panel never under a card), `apps/landing` 18 pass, `apps/viking` 581 pass (the frame test holds the bank trees on its walk); 0 fail anywhere |
| The new tests shown to fail | `game/frame.test.ts -t akerselva` with `PLANT=pop` (the trees read by origin/main's rule): fails, "390x844@3, step 1273: tree 30 goes at x 86" and seven more; `packages/maze/src/talk.test.ts`'s new test against the layout without `cards` puts the panel at the top under the card and fails |
| tsc | Exit 0 inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root with the workspace's own TypeScript (`apps/viking/node_modules/.bin/tsc -p <each>`) |
| `bun run build` | Exit 0 at the root |
| First script | 56,054 bytes by GNU gzip (origin/main 56,045: 9 more, the chunks' hashed names; raw 138,580, origin/main 138,578; under 60 kB, under 56,045 + 200). Nothing of order 64 is in it |
| Files that grew (gzipped, GNU gzip) | `akerselva` 15,360 to 15,845 (485: the trees' plan and pieces; it now also imports the kit's `kept` chunk, as other levels do); the maze's scene file inside this page 20,530 to 20,708 (178) and its talk panel 3,222 to 3,264 (42); the maze's own page's first script 33,013 to 33,171 (158) and its talk panel 3,165 to 3,207 (42); every other chunk within 5 bytes (its imports' hashed names), the stylesheets byte for byte |
| The viking suite's time | Alone, in turn, the same hour (19:29 to 19:45): the branch 252.58 and 251.38 s, origin/main 253.22 and 256.48 s; 581 tests each, 0 fail; 2.9 s less on average (`o64/work/suite-*.log`). Akerselva's case of the frame test alone (`-t akerselva`), on a quiet Pi: 1.78 and 1.84 s on the branch, 1.25 and 1.22 s on origin/main: the tree check costs about 0.6 s, within the whole suite's spread run to run |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh` against the references on disk, from this branch's root build served on 5180; nothing in `packages/pixelkit` or `apps/landing` touched) |
| Sloppy run files | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same (`o64/sloppy/{main,branch}/md5.txt`) |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, both ways, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's ghosts replayed on the branch, each ends where it did, in its finish (`o64/runs/`) |
| Words (order 60's census) | `tools/words.ts` against this branch's build, five sizes, both languages, with and without a notch (10,520 frames, `o64/census/words/`): 319 noted frames, order 60's two kinds only (313 `slid`, a sign's words beside him on a short phone on its side with a notch and on the map's tall bar; 6 the encore's talk panel over him), the same 144 groups by kind, place and words as order 63's census, line for line (`o64/work/words-summary.txt`) |
| Targets (order 62) | No stylesheet, markup or bar touched; `game/frame.test.ts` (the bar's model and the pad, every target in both pages) green in the suite |
| Lars's addresses | `tools/links.ts` against this branch's build: 85 of 85 came up as named, and the one added since 1 of 1; `--form`: 86 addresses, no fault |
| Cost a frame | Akerselva (`tools/glance/perf.ts`, 25 places along the route through both falls): 306 to 501 rectangles fewer upright and 338 to 531 on its side, 14 to 20 copies more; the mound (`?debug&perf` of the maze's harness, four places in each page, both builds): the same rectangles to one, a copy fewer where the raven waits under a card |
| Pictures of every level against origin/main | Akerselva's differ where the bank trees by the two falls stand, from about a screen before each fall to past it (the strips, `shots/trees/`; six places along the route, `3-akerselva-trees-along-the-route-*`), and are byte-identical elsewhere (its start, its end, LEVELS.html's picture of it: drawn once and copied, a tree is the same pixels); no other level's file changed; LEVELS.html's 23 pictures byte-identical from both builds (one race retaken, above); the mound's pictures differ where the raven's panel was under a card and at a curse's frame (`shots/pairs/mends-*`) |
| LEVELS.html | None of its pictures changed (none shows a fall at Akerselva at 1280 x 800); its words name nothing this order changed |
| The page of every figure | 183 files from each build, all byte-identical: none changed, none new |

## What only a person can judge

- Akerselva: whether a tree coming out from behind a fall's edge as he goes down past it reads as a tree on the bank below, and is not
  noticed as a thing appearing; and whether the upper bank a screen before each fall, and the top of the first fall without its two
  birches, are too bare. Seen only in stepped strips and stills.
- The maze: whether the raven waiting while a card is up (on its side, and on the own page under a feather's card) loses anything; and
  whether the card after a level should keep the raven's line or the raven should (both say it now).
- A curse's frame on all four sides: whether it reads as the curse's flash round the screen, or too much (it was a stripe).
- Everything in the walk: none of it has been seen at speed or on a real phone; the walk is still pictures and stepped strips.

## Departures, doubts, found and not fixed

- **Does it read better than the pop?** I judged so: a tree that vanishes between two frames is what a player sees at speed; a bank a
  few trees barer for a screen before each fall is not a fault. But the upper bank near the falls is barer than it was (8 of 56 trees
  upright stand below instead), and that is a change a person may not like: for Lars (`for-lars.md`).
- **The trees by the falls moved, they did not stay**: the two birches over the top of the first fall and the trees over the cliff at
  Aamodt bru stood there (until the fall's edge passed under them, and those at Aamodt bru already a little above the cliff, whose rock
  is lower than the terrace the trees were given); now they stand on the bank below, behind the fall's edge. Trees that were never drawn
  (over a lower street from the moment they came on the screen) are drawn too, on the lower bank: a few more trees there than before.
  Hiding the popping trees altogether was the other way that adds nothing a frame; it leaves the banks by the falls bare. A bank of the
  upper terrace drawn behind the lower street (what parallax would show) was not tried: a new block of ground over the town.
- **A tree's terrace is worked out for the view's width**: on a phone of another width, or turned, a tree near a fall may stand on the
  other terrace. Within one view nothing changes; a turn lays everything out again.
- **The terraces are the level's three, by column** (`terrace`, as order 63 had them): where the ground under the trees is not its
  terrace's (Aamodt bru's cliff, lower than the middle terrace), a tree can still stand a little above the ground it is drawn over;
  none was seen to after the mend, in the strips and the 25 places measured.
- **The raven waits while a card is up**: on its side in both pages, and wherever neither place is clear, the panel with the feather's or
  the end's line is not drawn while the card after a level is up (the card says the same line); its bubble is not drawn while any card
  is up either. The screen reader hears the line as before. `cardsOver` reads every `.card` the document shows; in the viking page the
  fjord's cards are hidden while he is in the mound.
- **Left for the planner**: the help line's ends round the level list on its side (the page's chrome); the card's line and the raven's
  the same words (for Lars).
- **LEVELS.html**: its 23 pictures from both builds the same but one, Bjørvika's, whose bar showed no skilling's coin in the work build's
  picture: taken again twice from each build, all four byte-identical with origin/main's first (a race of the picture with the bar's
  coin, not this order's). None retaken; its words name nothing this order changed.
- **The page of every figure**: `tools/figures.ts` into `o64/figures/` and origin/main's into `o64/figures-main/`: 183 files each, all
  byte-identical; none changed, none new (Akerselva's bank trees are scenery, not a figure).
- **`tools/links.ts` reads only the maze options `for-lars.md` uses**: the walk's pages of other addresses (`bot`, `walk`, `at`,
  `records`, `ghost`, `levels`, `end`, `safe`, `touch`) were called faults of form by it, and their pictures taken all the same: its
  "came up as named" counts in the walk's logs are not a measure of the walk.
- **The maze's own page's first script** 33,013 to 33,171 bytes by GNU gzip (158 more: `cardsOver` and the curse's frame are in the
  scene, which that page carries in its first script); no budget holds it (ADR 0056: 34.4 after order 36, 31.9 after order 37).
- **ADR 0051** (an old record) had one sentence pointed at the moved text; no other record changed but by amendment.
- **Not walked**: sound (headless Firefox plays none, the sound button's pressed state not staged: a fresh profile has the site's mute
  off); a real notch; the own page's way back to the live site, not followed (it leaves for larshansen.dev).
