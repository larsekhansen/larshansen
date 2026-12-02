# Order 62: everything a thumb can press: what was done

Built on branch `thumb-targets` from `origin/main` at `0b1430e` (after order 61, PR #109). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Every string a player sees is byte for byte as it
was (`game/story.ts` untouched); what changed is where some targets stand and where every target answers, in both pages' stylesheets and
the maze's panel.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o62/`: `census/` (each census a folder, a JSON
line a frame: `targets-before`, `targets-after`, `bars-after`, `staged`; `targets-before-first`, the first run with the measure's noise);
`shots/cases/before/` and `shots/cases/after/` (each case as a phone opens it, every target's box drawn over it, in place and the bar at
four times); `shots/pairs/` (before beside after, in place and at four times); `shots/gap/` (every upright level from origin/main's build
and from one with the run's row gaps closed); `shots/same/` (every level from both builds); `shots/staged/` (the maze's three lines);
`work/` (tables, logs, measures); `bin/` (the scratch scripts, named in `handbook/resources.md`); `sloppy/`, `runs/` (the run files and
the maze's runs, both checkouts); `figures/`, `figures-main/`; `levels-main/`, `levels-wip/`; `main/` (origin/main unpacked, built and
served on 5186 and 5187); `gap/` (origin/main with the row gaps closed, scratch only).

## Item by item

| Item | Done? |
|---|---|
| 1. Find every case | Done: `tools/words.ts --what=targets` (kept), 33 states in both pages at five sizes, both languages, with and without a notch, each target as the browser hits it; `before.md` lists them worst first with a picture of each |
| 2. Mend them | Done: every case in `before.md` but the notes and the looks (kept, with why); the run's row gaps looked at and kept (what closing them moves, below); the test on the bar's model and the frame test's walk, shown to fail on the planted fault |
| 3. The three lines order 61 did not reach | Done: staged (a debug option, `records=gold`, and the census's `--what=lines`), measured at five sizes, both languages, with and without a notch: none cut, covered, under the bar or over him; nothing to mend |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, conversations, for-lars), ADR 0043 amended (and its line in the index), `before.md`, this file |

## 1. Every case

`before.md`: how it was looked at (each target asked pixel by pixel as the browser hits it), what it found worst first, a picture of each,
the notes, and what looks pressable and is not. In short: order 61's three (the maze's own sound off the screen at its fifth and seventh
levels at 360 px and in the right notch on its side; the mound's level a target of 35 x 18; the run's row gaps), and eleven more: the
mound's way out and the own page's link, level and sound over the screen's top, the way out and the link into the notch; the mound's
level under its way out at 360 px (levels 4, 5, 7); the own page's link under its level upright (every level); the level list's Close
over its first row and its rows 6 px apart; on its side the run's row over the map's and the cards' links (35 px), the rune slots over the
map's sound under 390 px (36 px), and on line 1's ending (ten runes lit) and on the map and cards from 390 px with every rune lit the slots'
ticks over the links (32 to 43 px). Several came from order 61's own layouts, which measured boxes, not where they answer.

## 2. What was mended, and how

In the viking page's stylesheet (`apps/viking/src/styles.css`), the maze's own page's (`apps/iron-maze/src/styles.css`) and the maze's
panel's (`packages/maze/src/panel.ts`, both pages' level list); no markup changed, nothing in the kit (`packages/pixelkit` untouched).
Each rule has order 62's comment and how to undo it; what moves is the planner's call on Lars's behalf (`handbook/conversations.md`,
"Order 62"), each asked in `for-lars.md` with an address checked by `tools/links.ts`.

1. **On its side, on the map and on a card, the run's row over the links** (order 61's rule, `flex-wrap: wrap`, put the run's row after the
   links, so it lay over their reach and they answered 35 px tall): wrapped the other way (`wrap-reverse`), the run's row stands on top,
   where it stands during a level (the sound at the top right, 0 to 56 px, as in play), and the links under it, their 56 px targets whole,
   reaching over the picture as the sound's do. The links move 34 px down, the run's row 30 px up; the bar stays 69 px; where one row
   fits (844 x 390 but with a notch, line 2 and gold; 932 x 430) nothing moves (`shots/pairs/p667-01-kart-x4.png`,
   `p667-02-bjorvika.png`).
2. **On the map under 390 px, the rune slots over the sound** (order 61's layout: the sound beside the name, the runes under it): the
   runes' row 8 px lower (`margin-top`), so the sound answers 44 px or more across its middle (8 and not 6: a 56 px disc's own curve
   takes 1.5 px off its middle third). The links under the runes move 8 px with them, 14 px clear of the sound's target; the map's bar
   175 to 183 px (222 to 230 with a notch), measured (`census/bars-after/`) and held in `levels/kart.test.ts`; the place's name plate,
   which stands under the bar, 8 px lower; the map's picture otherwise as it was (`p360-08-kart.png`, `p360-09-kart-x4.png`).
3. **In the mound inside the viking page**: the level ("3 / 7") follows the way out, before the mound's name (`order`), so it is in the
   header's first line at every level and size and never under the way out; it answers 56 x 46 px from its left edge down (an
   absolutely placed `::before`: its look, the words and the dotted line, as before), 10 px from the way out's target, with 12 px more
   before the name so the name's words are not under it. The way out's target starts at the bar's padding, 4 px over its row, and
   reaches 14 px under it as before (46 px tall, 56 before with 10 of it over the screen); its pill and its word byte for byte where they
   were (10 px of padding under the word). The mound's name goes to the header's second line at 360 px (it was there already at levels
   4, 5 and 7); the bar is as tall as before but at 360 px at levels 4, 5 and 7, where the level's own line (17.7 px, a line of words
   and its dotted edge) left the second line: 1 px lower there (`p360-01-1-x4.png`, `p360-02-5-x4.png`).
4. **On the maze's own page**: every target starts at the bar's padding, 8 px over its row, and reaches under it as far as before (the
   link and the level 50 px tall, the sound 52), the pill, the words and the disc byte for byte where they were; on its side with a notch
   the sound's right margin stops at the notch (`max(-8px, min(0px, safe-right - 16px))`: without a notch -8 px as before), the sound and
   the run 8 px further in. Upright: the sound at the bar's top right (placed absolutely, at the height of the link's pill, as far in as
   before), the level first in the run, the run from the left, the run held 32 px tall as it was with the sound in it (so the maze below
   does not move: byte for byte at every level, `p360-04-maze1`, `05-maze5`, `06-maze7`). The link and the sound 28 px apart, the level
   69 px left of the link. Reached at any level, with any clock and any count of curses: the run upright holds no target but the level,
   at its left end.
5. **The level list, both pages**: the rows 8 px apart (`margin-top` 2 to 4 px), and the first 8 px under Close's target (the title at
   least 42 px tall, whatever the font: the rows 20 px lower, each next row 2 px more; Close and the title where they were). The list
   scrolls a little more on a short screen, as it did (`p360-07-maze3.png`, `p667-06-maze3.png`).
6. **Boxes square to the touch**: the links' and the mound's way out's boxes kept the kit's round ends (`border-radius: 99px`), so a 56 px
   target answered as a pill, less toward its ends; their pill is their `::before`, so the box has no fill or edge to show: square, it
   answers its whole rectangle. Nothing a thumb sees changes.
7. **A rune's tick takes no tap**: the lit slot's tick (a 12 px dot over its corner, 5 px over the slot) stood in the reach of the links
   over the runes, and on line 1's ending card (ten lit, the links in a row over them from 390 px and two by two at 360) left them 43 px
   tall where a thumb aims; `pointer-events: none` on it, so a tap there goes to what is under it.

Not mended, with why:

- **The run's row gaps during a level upright** (two gaps of 6 px, order 61's find): looked at with a scratch build of origin/main whose
  run's break is one gap of 6 (`~/.cache/claude-scratch-larshansen/o62/gap/`, served on 5188, every level and the encore at its start at
  360 x 640 and 390 x 844 from both builds, `shots/gap/`, `bin/gapshots.sh`): the bar 6 px lower, and **all 34 pictures differ**: the
  bar's second row (the sound, the clock, the hearts) 6 px up, and in 16 of the 17 levels the tall sky drawn under the bar upright (its
  wash, streaks, far clouds and stars start at the bar's foot: `art.sky(v, barRows)`), from 37 px down to 196 to 420 px; Stortinget (under
  the ground) only in the bar. The camera's top, the words' places under the bar and the place's name plate move with it too. The order
  allows it only where the bar gets lower and nothing else moves; the sound and the sky move: kept.
- **The notes** (`before.md`): where the bar's own rows lie under a target's reach and it still answers 44 px or more (the links over the
  runes from 390 px and on a card at 360; the map's sound over the runes at 360 now 44 to 51): kept; making the runes take no tap would
  let a tap on a rune slot follow a link.
- **The looks** (`before.md`): the rune slots and the maze's help line look pressable and do not answer; the levels ("3 / 7") and the list
  of levels' rows answer and look like words (a dotted line, a list): kept, for Lars.
- **The own page's sound upright reaches 8 px over the curses' count** at the fifth level at 360 px ("× 0" ends at x 313, the sound's
  target starts at 296, its foot 8 px into the run's row): words, not a target; a tap on the count's top toggles the sound.

### The test, and the bar's model

`render/barmodel.ts` (for tests; no page draws with it) now also says where every target in the bar is, as the browser hits it: the sound
(at its row's end, past it where the row is wider than its room), the site's links (in a row, two by two under 390 px, under the run on
its side), and in the mound the way out, the level (its widened area) and the sound, from the mound's header packed into lines as the
browser packs it; and `mazeBarModel` lays out the maze's own page's bar (the site's name and the link, the run; upright the level first and
the sound at the top right), both from each declaration as written (`lengthOf` reads `calc`, `min`, `max` and the safe area's insets;
`plain`, DejaVu Sans Book's widths beside the Bold ones in `render/widest.ts`, for the words drawn at normal weight). A rule it reads that is
gone or changed in kind is an error. Against the browser (`bin/modelcheck62.ts`, the census `targets-after`): see "The census again".

`game/frame.test.ts` has a new test: at 360 x 640 and 390 x 844 upright and 667 x 375 on its side, without a notch, with one and with one
side's, every target in the bar (a level with ten or sixteen slots, skilling or none; the map with line 2 open or not, gold or not; the
mound at each of its seven levels; the maze's own page at each, the clock and the curses at their widest, "9:59.9" and "× 99") and every
control of the pad (in a level the move pad, the way in or the shield, the dash and the jump; on the map the move pad, the way in and the
jump), wholly on the screen, out of the notch's and the home bar's strips, at least 44 px each way, and 8 px or more from every other.
Shown to fail on a planted fault: `PLANT=push bun test src/game/frame.test.ts` pushes the sound 21 px right in both pages' stylesheets (the
viking page's `#mute` a right margin of -21 px; the maze's own page's upright the same, and on its side its right margin -29 px), and the
test fails 177 times, among them:

    + "360x640, a level (ten slots, skilling): sound off the screen (315, 46, 371, 102 of 360 x 640)",
    + "360x640, the mound in this page at its level 1: sound off the screen (315, 7.3, 371, 63.3 of 360 x 640)",
    + "360x640, the maze's own page at its level 1: sound off the screen (317, 0, 373, 50 of 360 x 640)",

What it does not hold: what lies over a target (a row of the bar over its reach), which only the census sees; the cards' buttons (laid
out in the card's flow; the census holds them: every one 56 px tall, on the screen and out of the strips).

## 3. The three lines order 61 did not reach

The snake's curse ("The snakes eat your sort. Try again."), the pit's ("There was a hole there. Now there is a hole with you in it.")
and "The mound-dweller sleeps on. Come back any time.", in both languages, in both pages. The census's `--what=lines` stages them
(`page-staged`, `own-staged`): standing in the second level's first snake's way (`at=12,7&walk=0,0`), on the fourth's rotten floor until
it falls (`at=12,16`), and the seventh cleared by the scripted player with the gold feather held already, which no option gave: the
maze's debug file's `records=gold` (as `records=all`, and `viking.featherGold` set; lazy, under `?debug` only). Measured as order 60
measured a frame, ten steps after each line is said (its panel in) and ninety after, at 360 x 640, 390 x 844, 430 x 932, 667 x 375 and
844 x 390, both languages, with and without a notch (`census/staged/`): each line in 40 frames a page, **none cut, covered, under the bar
or over him**. The only faults the run printed are the pit's line sliding in from the left in the frame taken ninety steps after the
fourth level's start line (said while that frame waited; order 61 named the same in its census: measured again ten and ninety steps after
it is said, clean) and the own page's sound off the screen at its seventh level at 360 px (item 2, mended). Nothing to mend. Pictures:
`shots/staged/360/three.png` (the maze's own page; the mound inside the viking page draws after headless Firefox takes its picture).

## The census again, after

`census/targets-after/` (the same 33 states at the five sizes, both languages, with and without a notch, 660 frames, against the
branch's build), with the mound's states measured once more after the last change (the level's area 46 px tall, `targets-after-mound/`,
spliced into `targets-final/`; no other state reads that rule); the summary `work/tsummary-final.md`:

- **No target off the screen, in a safe strip, under 44 px where a thumb aims, over another or nearer than 8 px to one, anywhere.**
  Every fault of `before.md`'s 108 groups is gone: of the census before's cases (a kind, a place, a target, a size, a language and a safe
  area), 1,068 are not in the census after, 942 of them faults and 126 notes; none is new.
- The notes left (`partly under`, 44 groups): the bar's own rows under a target's reach where it still answers 44 px or more: the map's
  and the cards' links over the runes upright (46 px where a thumb aims at 390 with a notch), the map's sound over the runes at 360 x 640
  (44). On its side, none.
- The least any target answers where a thumb aims: the map's sound at 360 x 640, 44 px; the links, the mound's way out and its level
  46; the maze's own link and level 50; every card's button and the level list's rows 54 to 56; the pad 66 and more.
- **The bar's model against it** (`bin/modelcheck62.ts`, the shown clock and curses): **1,080 of 1,080 targets** where the census put
  them, every edge within a pixel (the sound, the links, the mound's way out, level and sound, the maze's own link, level and sound, at
  the five sizes, both languages, with and without a notch). Its heights against the bars census on the branch (`census/bars-after/`,
  order 61's `modelcheck.ts`): **240 of 240**. The bar's height changed only on the map upright under 390 px (175 to 183, 222 to 230
  with a notch) and in the mound at 360 px at levels 4, 5 and 7 (54.6 to 53.7 px, the sound 0.5 px higher, as at its other levels); every other state as before, the maze's own page's
  included (83 px upright, 130 with a notch, 49 and 83 on its side).

Pictures (`o62/shots/cases/`): each case before and after as a phone opens it, every target's box drawn over it (red at fault, amber a
note, green fine; solid where it answers, dotted its box), in place and the bar at four times: `before-marked/`, `after-marked/`, and
side by side in `pairs/` (40 files: the 20 cases in place and at four times). Unmarked pairs in `shots/pairs/` (`p360-*`, `p667-*`).

## Measures

- **The run files**: the sloppy player (`tools/review/fresh.ts`) on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on
  the branch and on origin/main's archive (`o62/main`, the repository at `0b1430e` with its packages): **17 of 17 byte-identical**
  (`sloppy/main/md5.txt`, `sloppy/branch/md5.txt`).
- **The maze's rules**: `packages/maze/tools/runs.ts` on both: the 18 runs the same, the ghosts byte-identical, origin/main's ghosts
  replayed on the branch to the finish on all seven (`runs/`).
- **Rectangles and copies a frame** (`tools/glance/perf.ts`, with `&touch`, at 360 x 640, 390 x 844 and 667 x 375: the map at its start,
  the mound, the gate and its end, with a notch and without and on its side, a level of each line with and without a notch; both builds,
  `work/perf-compare.txt`): **the same rectangles, colours and copies at all 30 places**.
- **The first script**: **56,041 bytes by GNU gzip** (origin/main 56,047: 6 fewer; raw 138,578 as before: only the chunks' hashed names
  differ; nothing of order 62 is in it). The order allows +200. **Each file that grew** (GNU gzip; raw in brackets): the viking page's
  stylesheet 4,905 to 4,996 (+91; +592: the rules and their comments); the maze's scene chunk 20,526 to 20,527 (+1; +50: the level
  list's two rules); the maze's debug chunk in the viking build 3,538 to 3,556 (+18; +73: `records=gold`); the maze's own page's first
  script 33,002 to 33,013 (+11; +50: the same two rules), its stylesheet 2,119 to 2,262 (+143; +843), its debug chunk 3,642 to 3,662
  (+20; +73); the viking page's debug chunk 7,305 to 7,312 (+7; raw the same: hashed names).
- **Pictures**: LEVELS.html's 23 addresses (`tools/pictures.tsv`, 1280 x 800, a mouse) from both builds: **23 of 23 byte-identical**
  (`levels-main/`, `levels-wip/`); none retaken. Every level and the encore at its start, upright at 360 x 640 and 390 x 844 and on its
  side at 667 x 375 with a notch, as a phone opens it, from both builds: **51 of 51 byte-identical** (`shots/same/`, `bin/same.sh`): no
  level's picture differs anywhere. What differs, each named in item 2: the bar where a target moved (the map and the cards on its side
  and upright under 390 px, the mound's header, the maze's own page's bar, the level list), the place's name plate on the map under 390
  px (8 px lower, under the bar), the maze below the mound's bar at 360 px at levels 4, 5 and 7 (1 px). The maze below the maze's own
  page's bar is byte for byte as it was at every level (`p360-04-maze1`, `05-maze5`, `06-maze7`, `p667-*-maze5`).
- **The page of every figure** (`bun tools/figures.ts`, into `o62/figures/`, and origin/main's into `figures-main/`): 182 sheets and
  `figures.json`, **all byte-identical**; none changed, none new.
- **The front page**: **28 of 28 byte-identical** with the references on disk (`frontgate.sh`; the kit is untouched).
- **Tests and tsc** (`work/checks.txt`): `tsc --noEmit` clean inside `packages/pixelkit`, `packages/maze`, `apps/landing`,
  `apps/iron-maze` and `apps/viking` and from the root with `-p` on each; `bun test` `packages/pixelkit` 157 pass, `packages/maze` 268
  pass, `apps/landing` 18 pass, `apps/viking` below; `bun run build` at the root clean, every app.
- **`bun test`, the viking suite, alone** (`work/suite.txt`, each log beside it): the branch **255.72 and 251.98 s**, origin/main's archive
  **254.59 and 258.52 s**, in turn the same hour, 581 tests against 580 (the targets test in `game/frame.test.ts` is new): on the means
  **2.7 s less** (the order allows 5 more). The new test alone takes under half a second to a second and a half (`bun test src/game/frame.test.ts
  -t "every target"`: the model's layout, no browser).
- **The page for Lars**: `tools/links.ts --form`: 74 addresses, no fault (four new: the map on its side, the mound's level, the maze's
  own sound, the level list); every address opened against the branch's build: **74 of 74 came up as named** once `tools/links.ts`
  learnt to wait for the mound inside the viking page and draw it (73 of 74 before: its picture was the page's background).

## What only a person can judge, as a list for Lars

- On a phone on its side, on the map and on a card: the runes, the lives and the sound on top (as in a level), the four links under
  them. Does it read as one bar, and are the links where a thumb looks for the site's ways out?
- In the mound inside the game: "3 / 7" now beside "Vikingfjorden" (the way out), the mound's name on the line under it, and both
  targets reach 14 px over that line's words (a tap on the top of the name or the clock answers the way out or the level, as the way
  out's target always lay over the line under it). Does the level still read as "which level, tap to choose", and is the way out never
  pressed by mistake?
- On the maze's own page upright: the sound at the top right beside the link, the level first under the site's name. Where a thumb looks
  for them?
- The list of levels: its rows a little further apart, the first a little lower under its title. Still one list on a short phone?
- What looks pressable and is not (the rune slots, the maze's help line at the foot) and what answers and looks like words (the level's
  "3 / 7" with its dotted line, the list's rows): does any of it fool a thumb?
- None of it has been touched on a real phone; headless Firefox's hit testing is the measure, and its notch is pretended (47 / 34 / 21 px).

## Departures, doubts, found and not fixed

- **Departures**: the order named three faults; the census found eleven more, and the mends went to all of them but the notes and the
  looks (each named in item 2). Two of the mends reverse or change order 61's layouts (the run under the links on its side, now over them;
  the runes under 390 px 8 px lower, the map's bar 183 px where order 61 made it 175): each is the planner's call, recorded with its undo.
  A target's floor was read as 44 px where a thumb aims, across the middle third of where it answers (not its box): a target whose edge
  something covers is as small as it is there; the targets that reached over the screen's top were cut to the bar's padding, 46 and 50 px
  tall (not 56), so they reach no further over the row under them than before. `tools/links.ts` learnt the mound inside the viking page
  (`#jernhaugen` with the maze's level), for the new question's address, waits for it and draws it after laying the page out again (its
  picture was the page's background). The census's bars check (`--what=bars`) counts a widened target too, as the targets census does.
  The mound's states were measured again after the last change (the level's area 56 to 46 px tall) and spliced into the census after;
  the other states do not read that rule. The "before" census was run three times as its measure was mended (`targets-before-first/`
  has the first); the table is the last, the same measure as after's.
- **Doubts**: the census and the model measure in DejaVu Sans, the widest font the game is seen in here; a phone's narrower font moves the
  targets after a word a few pixels left, never off the screen. Headless Firefox's hit testing at a pixel ratio of 3 is taken as a phone
  browser's; Safari's and Chrome's are not measured. The middle-third measure is this order's own rule of thumb.
- **Found and not fixed**: the run's row gaps during a level upright (kept, with what closing them moves); the notes (the bar's own rows
  under a target's reach where it still answers 44 px or more); the own page's sound reaching 8 px over the curses' count upright at 360
  px at the fifth level; the looks (for Lars); the case pictures of the mound inside the viking page show its bar over the page's
  background (taken before `tools/links.ts` learnt to wait for the mound and draw it; the bar is what they are for). Order 61's other leftovers stand: the map's bar at 360 x 640 is 183
  px (230 with a notch), over a fifth; a card's bar upright under 390 px as it was.
