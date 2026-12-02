# Order 61: the bar on small phones: what was done

Built on branch `small-phone-bar` from `origin/main` at `4f40ebf` (after order 60, PR #108). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Every string a player sees is byte for byte as it
was (`game/story.ts` untouched); what changed is where the bar's things stand on the line map and on a card on a small phone, and where the
maze's own page puts its cards with a notch.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o61/`: `census/` (each census a folder, a JSON
line a frame: `bars-before`, `bars-after`, `cards-before`, `cards-after`, `lines-before`, `kart-before`, `kart-after`, `line2-first`);
`shots/before/`, `shots/after/` (each thing from both builds as a phone opens it: `tools/links.ts`, a pixel ratio of 3, a coarse pointer,
a stepped page laid out again with its pad); `shots/pairs/` (before beside after in place, and the top of the screen at four times its
CSS size); `docs/` (the pages of addresses); `work/` (tables, logs, measures); `bin/` (the scratch scripts, named in
`handbook/resources.md`); `sloppy/`, `runs/` (the run files and the maze's runs, both builds); `figures/`, `figures-main/`;
`levels-main/`, `levels-wip/` (LEVELS.html's pictures from both builds); `main/` (origin/main unpacked, built and served on 5186 and 5187).

## Item by item

| Item | Done? |
|---|---|
| 1. The bar's height, everywhere | Done: `tools/words.ts --what=bars` (kept) and `before.md`'s table: fifteen states, six sizes, both languages, with and without a notch; why each is that tall; the play area left |
| 2. Mend the tall ones | Done on the line map and the cards (below); a card upright under 390 px not lowered (why below); the level's bar at 360 x 640 with a notch, the maze's own page there and the map at 430 x 932 with a notch left (the notch is the cause); the frame test holds the bar during a level (and the map's test the map's), shown to fail on a planted row that wraps |
| 3. The words order 60 did not reach | Done: every card in both pages (two faults, mended), the maze's later lines in both pages (below), line 2's levels at a first visit (no fault) |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, conversations, for-lars), ADR 0043 amended (and its line in the index), `before.md`, this file |

## 1. The bar, measured

`before.md`: how it was looked at, the bar's height in every state at every size (with and without a notch, both languages laid out
alike), why it is that tall, what is over the limit and why. In short: during a level the bar is two rows upright (85 px at a first visit,
79 with line 2's sixteen slots) and one on its side (39), within a fifth and a quarter everywhere but at 360 x 640 with a notch (132 px,
20.6 %: the notch's 47); the maze's bars are within them but for the maze's own page at 360 x 640 with a notch (130, the notch); on the
line map and on a card, where the site's links are whole, the links wrapped, two by two upright under 420 px (204 px, 251 with a notch: up
to 39 % of the screen) and inside the bar's one row on a short phone on its side (97 px, 159 with line 2 and a notch, 221 with gold too:
up to 59 %), and at 844 x 390 with a notch, line 2 open and gold found (97). The safe area's top was counted once already.

## 2. What was mended, and how

In the viking page's stylesheet only (`apps/viking/src/styles.css`, three rules, each with order 61's comment and how to undo it) and the
maze's own page's (`apps/iron-maze/src/styles.css`, and `--bar` set in its `main.ts`); no markup changed. Nothing in a level moved: the bar
during a level is as it was at every size, and so is every level's picture.

1. **Upright from 390 px the four links share one row** (the two-by-two rule now under 390 px, where it was under 420): they fit at 390 in
   DejaVu Sans Bold, the widest font the game is seen in here (362 of the 370 px the bar's padding leaves), each the same 56 px target 8 px
   from the next, as from 420 px they always were. The map's and a card's bar at 390 x 844: 204.3 to 140.3 px (198.3 to 134.3 with line 2's
   runes), with a notch 251.3 to 187.3 (245.3 to 181.3): 24.2 % to 16.6 % of the screen, 29.8 % to 22.2 % with a notch.
2. **Upright under 390 px, on the map**, where the links do not fit one row in the widest font (382 px needed): the lives, the gold and the
   sound stand beside the name, the runes under them, the links two by two under the runes (`display: contents` on the run, its parts
   ordered among the bar's; the runes' row 34 px either way, the links 2 px further down, so their targets keep 8 px from the sound's).
   204.3 to 175 px at 360 x 640, with a notch 251.3 to 222: 31.9 % to 27.3 %, 39.3 % to 34.7 %. Still over a fifth: the four links' two
   rows (92 px, each a 56 px target) and the sound's target, which cannot stand beside them at 8 px, are most of it; nothing smaller is
   possible without a smaller target or text under its size.
3. **On its side, on the map and on a card, the bar wraps** (`flex-wrap: wrap`, the links' own list not): where the run has no room beside
   the links it takes the row under them; where it has, nothing moves. At 667 x 375 always: 97, 159 or 221 px to 69 (25.9 to 58.9 % to
   18.4 %); at 844 x 390 with a notch, line 2 open and gold found 97 to 69; at 844 x 390 otherwise and at 932 x 430 one row, 39, as before.
   A first try that did this only under 760 px wide (as order 60's rule for the playing bar) mended 667 x 375 and missed 844 x 390 with a
   notch and gold, which the bar's model found (below).
4. **The maze's own page keeps its cards below its bar** (`apps/iron-maze/src/styles.css`): its level list stood at 18 % of the screen and
   its card after a level at 16 %, and with a notch its bar is taller than that (130 px of 640 upright, 83 of 375 on its side), so it
   covered the list's top (15 px: its edge and the top of Close's target) and the card's title (23 to 28 px). The page sets `--bar` where the bar ends (as the viking page has since order 31) and each
   card stands at the lower of its old place and 10 px under the bar, its height kept off the home bar's strip as order 42 kept it. Without
   a notch nothing moves.

Not lowered, with why:

- **A card upright under 390 px**: on a card the run's last row holds the clock, the hearts and lives and the skilling as well (287 px),
  which has no room beside the name (109 px) at 360 wide; the bar is as it was there (204.3 px, 251.3 with a notch). On its side and from
  390 px upright a card's bar is the map's (1 and 3).
- **A level's bar at 360 x 640 with a notch** (132 px, 20.6 %), **the maze's own page's there** (130 px, 20.3 %) and **the map's at
  430 x 932 with a notch** (187.3 px, 20.1 %): just over a fifth by the notch's own 47 px (85, 83 and 140.3 without, each within the limit);
  the order mends a bar the notch did not make tall, and a size within the limit stays as it was.
- **The run's row break during a level** gives the runes' row two gaps of 6 px (12): taking one out would move every upright level's
  picture where the bar is within the limits.

The planner's call for the targets that move, with how to undo each: `handbook/conversations.md` ("Order 61: the bar on small phones");
in `for-lars.md` with an address. ADR 0043 amended.

### The test, and the bar's model

`render/barmodel.ts` (for tests; no page draws with it) lays the top bar out on a phone from the stylesheets themselves: every size it
uses is read from the rule a phone of that size applies, by that rule's media and selector as written (`decl`; a rule it reads that is
gone or renamed is an error, not a silent default), the bar's things packed into rows as the browser packs them (a row is wider than its
room or it is not; on its side off a level the run goes under the links where it has no room beside them), the counts at their widest
(two-digit lives, "88/88" skilling) in DejaVu Sans Bold's widths (`render/widest.ts`). Against the browser (`o61/bin/modelcheck.ts`, the
census `bars-after` with a visit's three lives): **240 of 240** level and map states at the six sizes, both languages, with and without a
notch, to the pixel.

`game/frame.test.ts` now takes the bar's height during a level from the model (the tallest a player meets: 85 px upright at a first visit,
where it assumed 80, and 39 on its side, where it assumed 40), so every sign's and boss's words are held under the bar the page has; and a
new test holds, at every size the walk frames (360 x 640, 390 x 844, 430 x 932, 844 x 390, 932 x 430, 667 x 375), without a notch, with
one and with one side's, ten slots or sixteen, skilling or none, that no row of the bar is wider than its room and that it is as tall as
the browser measured it. Shown to fail on a planted fault: `PLANT=wrap bun test src/game/frame.test.ts` widens line 2's rune slots in
the stylesheet it reads (18 px to 24), and the runes' row no longer fits an upright phone:

    + "360x640, sixteen slots, skilling: a row wider than its room (runes runes2: 426 px in 340)",
    + "390x844, sixteen slots, skilling: a row wider than its room (runes runes2: 426 px in 370)",

`levels/kart.test.ts` takes the map's bar from the model too (its constants were order 42's pictures: 204, 97, 159) and holds it the same
way at its four sizes, line 2 open or not, gold found or not, with a notch on both sides, on one, or none. Its walk with the lower bar: no
board under the pad or a notch, the lift at most 45 px as before; the boards that reached the pad where the stations came first, at
667 x 375 with line 2 and a notch, no longer do (that note is no longer printed).

The model found what the census had not tried: given a returning player's two-digit lives and the gold count, the map's one row on its
side had no room at 844 x 390 with a notch, line 2 open and gold found; the browser then wrapped the links inside it (97 px, `bars-before`
`map-gold`). The side rule (3 above) was made to let the bar wrap wherever that happens.

## 3. The words order 60 did not reach

**The cards** (`--what=cards`, `census/cards-before/` and `cards-after/`; `before.md` has every card's table): no word cut or broken
inside a word in any card at any size before or after, and no card taller than its room that does not scroll inside itself. The seven
faults of `before.md`, all on a phone with a notch, are gone:

| Card | Size, with a notch | Before | After |
|---|---|---|---|
| A level's end, returning (line 2 open) | 667 x 375 | "To the map" 24 px under the card's fold, in the home bar's strip, off the screen (the bar 159 px) | the bar 69 px; the card whole, its button in reach (`shots/pairs/m667en-04-bjorvika.png`) |
| Line 2's ending | 667 x 375 | its button 61 px under the fold, off the screen | in reach (`m667en-05-gamlebyen.png`) |
| The encore's | 667 x 375 | its button 3 px under the fold | in reach (`m667en-06-encore.png`) |
| The maze's own level list | 360 x 640, 667 x 375 | under the bar by 15 px (its edge, the top of Close's target) | 10 px under the bar; at 360 x 640 it scrolls 22 px inside itself (`z360en-01-maze3.png`) |
| The maze's own card after a level | 360 x 640, 667 x 375 | under the bar by 28 and 23 px: its title | 10 px under the bar, whole (`z360en-02-maze1.png`) |

Where the bar over a card is lower, the card (which stands 10 px under the bar, or at 22 % of the screen where that is lower) starts
higher: upright at 390 x 844 by 22 to 28 px (64 with a notch), on its side at 667 x 375 by 24.5 px (86.5 with line 2 and a notch), and
at 360 x 640 the opening card and a failed load's, which stand over the map, by 29 px; everything in them as before. The maze's own
page's cards stand lower with a notch (25 to 38 px at 360 x 640 and 667 x 375), and its card after a level 5 px lower at 390 x 844 with
a notch, where it stood 5 px under the bar's foot and now stands 10 (the viking page's rule; with no notch it stands where it did).
Every other card at every size measured the same to the tenth of a pixel (198 of the 280 the two censuses share; the branch's census
has the 56 frames of 932 x 430 too).

**A first visit's bar in line 2's levels** (the words census with `--progress=line1`, `census/line2-first/`): the bar is the same as a
returning player's (sixteen slots, six of them empty: 79 px upright, 126 with a notch, 39 on its side; an empty slot is as wide as a lit
one), and line 2's six levels' words stand where order 60's census (`o60/census/final/`, every rune lit) put them: of 2,600 frames
2,594 the same to the pixel, the same 108 notes of words beside him on its side (order 60's design), no fault. The six others are a
level's first frame at 667 x 375 where the place's name plate stood in one census and not yet in the other (Vigelandsparken's,
Bjørvika's; on its side the bar is 39 px in both); no sign's words differ.

**The maze's later lines** (`--what=lines`, `census/lines-before/`; `before.md`): nineteen of the raven's lines in both languages, in both
pages, at five sizes with and without a notch, 4,160 frames: none cut, covered, under the bar or over him once its panel is in. Nothing was
mended (none was at fault); the branch's census at 360 x 640 and 667 x 375 (`census/lines-after/`) measured them the same. The snake's
and the pit's curses and "the mound-dweller sleeps on" were not reached by the scripted player or the walks (each shorter than the
feather's line, measured in the same panel; the maze's `talk.test.ts` holds every line's panel).

## The census again, after

**The bar** (`census/bars-after/`, the same fifteen states at the six sizes, both languages, with and without a notch; the table in
`work/bartable-after.md`): every state but these is the same height as before, to the tenth of a pixel, and the languages lay it out alike:

| State | Size | Before, no notch / notch (px) | After (px) | Share after, no notch / notch |
|---|---|---|---|---|
| The map by day, first visit | 360x640 | 204.3 / 251.3 | 175 / 222 | 27.3% / 34.7% |
| The map by day, first visit | 390x844 | 204.3 / 251.3 | 140.3 / 187.3 | 16.6% / 22.2% |
| The map by day, first visit | 667x375 | 97 / 97 | 69 / 69 | 18.4% / 18.4% |
| The map at a shut station | 360x640 | 204.3 / 251.3 | 175 / 222 | 27.3% / 34.7% |
| The map at a shut station | 390x844 | 204.3 / 251.3 | 140.3 / 187.3 | 16.6% / 22.2% |
| The map at a shut station | 667x375 | 97 / 97 | 69 / 69 | 18.4% / 18.4% |
| The map at the mound's entrance | 360x640 | 204.3 / 251.3 | 175 / 222 | 27.3% / 34.7% |
| The map at the mound's entrance | 390x844 | 204.3 / 251.3 | 140.3 / 187.3 | 16.6% / 22.2% |
| The map at the mound's entrance | 667x375 | 97 / 97 | 69 / 69 | 18.4% / 18.4% |
| The map at line 2's gate | 360x640 | 198.3 / 245.3 | 175 / 222 | 27.3% / 34.7% |
| The map at line 2's gate | 390x844 | 198.3 / 245.3 | 134.3 / 181.3 | 15.9% / 21.5% |
| The map at line 2's gate | 667x375 | 97 / 159 | 69 / 69 | 18.4% / 18.4% |
| The map, every rune, the encore open | 360x640 | 198.3 / 245.3 | 175 / 222 | 27.3% / 34.7% |
| The map, every rune, the encore open | 390x844 | 198.3 / 245.3 | 134.3 / 181.3 | 15.9% / 21.5% |
| The map, every rune, the encore open | 667x375 | 97 / 159 | 69 / 69 | 18.4% / 18.4% |
| The map, every rune, gold found | 360x640 | 198.3 / 245.3 | 175 / 222 | 27.3% / 34.7% |
| The map, every rune, gold found | 390x844 | 198.3 / 245.3 | 134.3 / 181.3 | 15.9% / 21.5% |
| The map, every rune, gold found | 667x375 | 97 / 221 | 69 / 69 | 18.4% / 18.4% |
| The map, every rune, gold found | 844x390 | 39 / 97 | 39 / 69 | 10.0% / 17.7% |
| A level's card, first visit | 390x844 | 204.3 / 251.3 | 140.3 / 187.3 | 16.6% / 22.2% |
| A level's card, first visit | 667x375 | 97 / 97 | 69 / 69 | 18.4% / 18.4% |
| A level's card, returning | 390x844 | 198.3 / 245.3 | 134.3 / 181.3 | 15.9% / 21.5% |
| A level's card, returning | 667x375 | 97 / 159 | 69 / 69 | 18.4% / 18.4% |
| A level's card, returning, gold found | 390x844 | 198.3 / 245.3 | 134.3 / 181.3 | 15.9% / 21.5% |
| A level's card, returning, gold found | 667x375 | 97 / 221 | 69 / 69 | 18.4% / 18.4% |
| A level's card, returning, gold found | 844x390 | 39 / 97 | 39 / 69 | 10.0% / 17.7% |

Over the limit after: the map at 360 x 640 (27.3 %, 34.7 % with a notch; why above), the map and a card at 390 x 844 with a notch
(22.2 % and 21.5 %, the notch's 47 px: 16.6 and 15.9 % without), and, as before, a card at 360 x 640, a level at 360 x 640 with a notch,
the maze's own page there and the map at 430 x 932 with a notch. The headline, the map at 360 x 640 with a notch and the mound's words:
before, the bar 251 px and the mound's two lines a column of five or six plates beside him; after, the bar 222 px and the words three lines over
his head (`census/kart-after/`; `shots/pairs/m360en-01-kart.png`, `m360nb-01-kart.png`). Order 60's words census on the map at every size
again (`kart-before`, `kart-after`, 1,160 frames each): no word off the screen, in a notch, under the bar, a control or another plate; the
notes of words beside him on a short phone on its side 10 before, 8 after.

**The cards**: above (no fault after). **The maze's later lines**: as before (no fault).

## Measures

- **The run files**: the sloppy player (`tools/review/fresh.ts`) on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on
  the branch and on origin/main's archive (`o61/main`, the repository at `4f40ebf` with its packages): **17 of 17 byte-identical**
  (`work/md5-main.txt`, `work/md5-branch.txt`).
- **The maze's rules**: `packages/maze/tools/runs.ts` on both: the 18 runs the same, the ghosts byte-identical, origin/main's ghosts
  replayed on the branch to the finish on all seven (`runs/`).
- **Rectangles and copies a frame** (`tools/glance/perf.ts`, with `&touch`, at 390 x 844 and 360 x 640: the map at its start, the mound,
  the gate and its end, with a notch and without, and a level of each line; both builds, `work/perf-*.tsv`): **the same rectangles and
  copies at every place**; at the mound at 360 x 640 three colours more or six fewer (the mound's words three plates where they were five).
- **The first script**: **56,047 bytes by GNU gzip** (origin/main 56,051: 4 fewer; raw 138,578 as before: only the chunks' hashed names differ, the stylesheet's among them; nothing of order 61 is in it). The order allows +200. **Each file that grew** (GNU gzip): the viking page's stylesheet 4,807 to 4,886 bytes (+79, raw
  +517: the three rules and their comments); the maze's own page's stylesheet 2,031 to 2,100 (+69) and its first script 32,937 to 32,984
  (+47: `barEnds`); every other file the same but for its hashed names (a few bytes either way).
- **Pictures**: LEVELS.html's 23 addresses (`tools/pictures.tsv`, 1280 x 800, a mouse) from both builds: **23 of 23 byte-identical**
  (`levels-main/`, `levels-wip/`); none retaken. At a phone's size, what must not change (`docs/s*.md`: levels of both lines at all six
  sizes with and without a notch, the maze in both pages, the map and a card at 430 x 932, 844 x 390 and 932 x 430 where the bar is within
  the limits): **19 of 19 byte-identical** (`shots/same-main/`, `shots/same-wip/`). What differs, each named: the map and a card where the
  bar is lower (`shots/pairs/`), the maze's own page's cards with a notch. No level's picture differs anywhere.
- **The page of every figure** (`bun tools/figures.ts`, into `o61/figures/`, and origin/main's into `figures-main/`): 182 sheets and
  `figures.json`, **all byte-identical**; none changed, none new.
- **The front page**: **28 of 28 byte-identical** with the references on disk (`frontgate.sh`; the kit is untouched).
- **Tests and tsc** (`work/checks.txt`): `tsc --noEmit` clean inside `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze` and `apps/viking` and from the root with `-p` on each (the workspace's TypeScript 5.9.3); `bun test` `packages/pixelkit` 157 pass, `packages/maze` 268 pass, `apps/landing` 18 pass, `apps/viking` below; `bun run build` at the root clean, every app.
- **`bun test`, the viking suite, alone** (`work/suite.txt`, each log beside it): the branch **256.35 and 261.37 s**, origin/main's archive
  **255.59 and 255.20 s**, in turn the same hour, 580 tests against 578 (the bar's test in `game/frame.test.ts` and the map's in
  `levels/kart.test.ts` are new): on the means **+3.5 s** (the order allows 5). By file alone: `game/frame.test.ts` 9.8 s on origin/main, 10.3 and 10.9 s here (its
  words now kept under the model's bar and the bar's own test), `levels/kart.test.ts` 0.4 s as before.
- **The page for Lars**: `tools/links.ts --form`: 70 addresses, no fault (two new: the map's bar, the maze's level list with a notch);
  every address opened against the branch's build: **70 of 70 came up as named** (`o61/links/`, `work/links.log`). The first, the game's
  own address with no `?debug`, came up "blank" at first: headless Firefox fires no frames and nothing can step a page without `?debug`,
  so its picture is the bar over the page's background, on origin/main too; there the map's tall bar reached into the middle three fifths
  the blank test reads and it passed, here the lower bar does not. `tools/links.ts` no longer judges that address blank (a departure,
  below).

## What only a person can judge, as a list for Lars

- On the map on a phone under 390 px wide (360 x 640): the sound and the lives now beside the name at the top, the runes under them and
  the four links last. Is the sound where a thumb looks for it, and do the links still read as the site's way out?
- From 390 px wide upright, and on its side: the four links in one row, each as wide as its words (where two by two they were each half the
  bar wide). Easy to hit, still?
- On its side on the map and on a card: the links one row, the runes, the lives and the sound a row under them. Does the bar read as one
  bar, and is the sound where it was for the thumb?
- On a phone with a notch, the maze's own page: its level list and its card after a level a little lower, the list scrolling a little at
  360 x 640.
- Whether the mound's words at 360 x 640 now read well over his head (three lines, where they were a column of five beside him).
- None of it has been seen on a real phone, with a real notch, or at speed.

## Departures, doubts, found and not fixed

- **Departures**: "Every control keeps at least its present size as a touch target (44 px or what it is now, whichever is larger)" was read
  as each target's size as a target, 56 px tall and at least 56 wide, 8 px from the next, which every target keeps. Upright at 390 to 419 px
  the two-by-two grid had stretched each link to half the bar's width (181 px at 390); in one row each is as wide as its words with their
  padding (59 to 106 px), as on every phone 420 px or wider and on its side. If that reading is wrong, undo item 1 alone (`389px` back to
  `419px`): the map's bar at 390 x 844 goes back to 204 px. The maze's own page was mended for its cards (item 3's), not for its bar's
  height, which is within the limits but for the notch. `tools/links.ts` learnt the maze's `levels` option (for the new question's
  address), and no longer judges the game's own address (no `?debug`, a live page headless Firefox cannot draw) blank. The order's sizes were measured and the frame test's sixth (932 x 430) too.
- **Doubts**: the census and the model measure in DejaVu Sans Bold, the widest font the game is seen in here; in a phone's narrower font the
  links may fit one row below 390 px (not measured), but the rule waits for 390, where they fit here. A real notch's insets differ from the pretended 47 / 34 / 21 px.
  The scrollbars in the pictures (a scrolling card or list) take width in headless Firefox; a phone's do not.
- **Found and not fixed**: the maze's level button in the viking page's bar while in the mound is a 35 x 18 px target (the maze's own page
  has a 56 px one; no target was to be made larger here); on the maze's own page upright at 360 wide the run's row has no room at level 5
  ("Skyveveggene") and level 7 ("Haugbonden"), and the sound's target runs 21 and 5 px off the screen's right edge (at level 5 about a
  third of its disc: the one fault here a player would see), and on its side with a notch its target reaches 8 px into the right notch at
  every level (its -8 px margin; the disc clear of it). Mending the first means a narrower gap in that row (every level's bar at 360 moves,
  where it is within the limits) or letting the sound wrap to a row of its own at those two levels (a taller bar there); left for the
  planner, with both. The run's row break during a level gives two gaps of 6 px between the runes and the rest upright (12 px), left
  for the same reason. A card's bar upright under 390 px is as it was. Order 60's encore talk panel over him on its side stands as it was.
