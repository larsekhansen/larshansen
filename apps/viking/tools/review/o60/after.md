# Order 60: every word on the screen: what was done

Built on branch `every-word` from `origin/main` at `86b1a49` (after order 59, PR #107). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Every string a player sees is byte for byte as it
was (`game/story.ts` untouched); only where a line breaks, where words stand, and the bar's slots at one size changed.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o60/`: `census/before/`, `census/after/` (the
census from origin/main's build and the branch's, a JSON line a frame, and each run's log); `shots/before/`, `shots/after/` (each fault's
address from both builds, as a phone opens it: `tools/links.ts`, a pixel ratio of 3, a coarse pointer, the page laid out with the pad);
`shots/pairs/` (before beside after, and four times crops); `shots/crowd-*` (the encore's crowd at four moments at 390 x 844 and 844 x
390, both builds); `docs/` (the pages of addresses); `work/` (lists, logs, measures); `bin/` (the scratch scripts, named in
`handbook/resources.md`); `sloppy/`, `runs/` (the run files and the maze's runs, both builds); `figures/`, `figures-main/`;
`levels-main/`, `levels-wip/` (LEVELS.html's pictures from both builds).

## Item by item

| Item | Done? |
|---|---|
| 1. Find every case | Done: `tools/words.ts` (kept) and `before.md`, worst first, a picture of each |
| 2. Mend them | Done: every fault of `before.md` but the talk panel's (below); the test on the pad's walk, shown to fail on two planted faults |
| 4. For Lars | Done: three questions and the crowd's in `for-lars.md`, each with an address checked by `tools/links.ts`; Gamle Oslo's sign marked mended there, in the roadmap and in `o59/after.md` |
| 3a. The encore's crowd | Done: a low jetty under it (below); it reads better to me, Lars to judge |
| 3b. Nordmarka's `x=1000` and `x=1150` | Done: the cause found (pools of the bog: water first in those columns), mended in `src/debug.ts` only, with a test |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, for-lars), ADR 0043 and 0052 amended (and their lines in the index), `before.md`, this file; LEVELS.html's 23 pictures from both builds byte-identical, none retaken (below) |

## 1. The census, and the list

`before.md`: how it was looked at, and the faults worst first with a picture of each. `tools/words.ts` is kept: run it against any
build (`--viking=<base>`), and it ends with 1 on a fault.

## 2. What was mended, and how

All of it in the viking page's own handling of its words, in feel's file (`render/say.ts`, called through `feel.fit`, `feel.settle` and
`feel.besideBoss`); the kit's bubble, its drawing and the front page are as they were (28 of 28). The text's size and the plates' style
are as they were: a longer line is more plates, each line its own, as a bubble with two lines has always been.

1. **A line too wide for the screen is broken** (`fitLine`): into as few lines as fit across the screen and its safe sides (each plate's
   padding and six pixels from the edge counted), never inside a word (a word wider than the room would stand alone), at the end of a
   sentence where both halves fit, else at a colon or a comma, else where the lines come out most even. Measured in the bubble's own font
   at the size it is drawn (`600 12px system-ui` on every phone here), and kept by line and room, so it is measured once. A line that fits
   is left whole. Gamle Oslo's first sign at 390 wide: "The roofs are slippery." / "The washing lines are not for hanging on." (pictures
   `shots/pairs/p390en-01-nabolaget.png` and its four times crop). In the Pi's DejaVu Sans Bold, at 360 wide 22 lines in English and 16 in
   Norwegian break (signs, the mound's, a boss's), at 390 15 and 5 (`work/fit-all.txt`); a phone's own font is narrower, so fewer break.
2. **Clear of the bar** (`placed`): where the stack's top line would stand under the bar, it is lowered to four pixels under the bar, as far
   as its foot stays over his head; where that is not far enough (a short phone on its side: the pad lifts him to about a third of the way
   down, ADR 0043, and two lines over his head reach under the bar), the words stand beside him from just under the bar down, on the side
   of who speaks (the sign, the mound) where that has the room, else the other, fitted again to the room between him and the screen's edge
   and ending before a control of the pad it would reach (beside the mound at 667 x 375 the slot over the jump). On the map at 360 x 640 with a notch the bar is 251 px tall and the mound's two lines become a narrow
   column of six plates beside him (`shots/pairs/p360en-02-kart.png`): every word read, choppier than it would be with room.
3. **A boss's words** (`besideBoss`): where the page has always put them (beside its head, on the side away from him) when that is clear of
   him, its head, the pad's controls and the bar; else the first clear of: on his side, over its head, high just under the bar over it, the
   same three with each line broken to half the screen, high beside him on either side (fitted to the room there); else the one that covers
   least. It keeps the place it stood in the frame before while that stays clear, so the words do not jump about as he moves. The screen
   reader hears a bubble's whole words, as before (the page now notices a new line by all its words, not its first line, which may break
   differently from frame to frame).
4. **The place's name keeps off a bubble** (`plated`'s `keep` in `main.ts`): where both its places would meet a bubble's plates it waits
   until the words have gone, as it waits for the opening card (where they meet him or what he meets it still goes, as since order 21). On a
   phone on its side it stood over the first sign's top line at eleven levels' starts (`shots/pairs/p844en-01-akershus.png`).
5. **The bar at 667 x 375** in a level of line 2 with the runes lit: the slots 14 px wide where they were 17, the run's gaps 6 where they
   were 10 (the last rule of `styles.css`, only on a phone on its side under 760 px wide while a level is on); the sound button out of the
   notch (`shots/pairs/hud-01-bjorvika.png`; a first try at 15 px left it 5 px in, by the census).
6. **The hint's cyan frame** (`feel.hint`) keeps off the safe sides as the kit's bubble it frames does. Without a touch screen there are no
   safe sides set, so nothing a player sees changed.

Not mended: **the encore's talk panel over him** (fault 9 of `before.md`): order 47's panel keeps the room it found for a line while the
line shows, and on a phone on its side he can jump into it; mending it means moving a panel as he moves, which ADR 0057 chose not to do
(it never jumps from under the floor to under the bar as he jumps). Left for a decision.

What "slid" means after: the census notes a bubble whose plates no longer stand over the sign that speaks; after the mend that is the
words beside him (2 above), by design, at 667 x 375 and on the map's tall bar.

### The test

`game/frame.test.ts`, on the walk the pad's test already makes (every level's route, the camera framed as the page frames it with the pad):
667 x 375 joins its sizes at a pixel ratio of 2 (the pad's own check passes there too); at 360 x 640 and 390 x 844 (a pixel ratio of 3) and
667 x 375 (2), with and without a notch (and one side's notch on its side), in both languages: every sign's words (on a touch screen and with keys)
as the route meets it and with him at either end of where it speaks and under it, the camera on him; every boss's line as the route
makes it say it, and every line of its words where it first speaks with no sign speaking; his own words as the shield is given. Each
placed as the page places it (`fitLines`, `placed`, `besideBoss`, the kit's `stack`), measured in DejaVu Sans Bold's widths
(`render/widest.ts`): every plate on the screen and off its safe sides, under the bar, over the home bar's strip, clear of every control of
the pad and of him. Shown to fail: `PLANT=edge bun test src/game/frame.test.ts` (a sign's words pushed to the screen's edge, not slid
back) and `PLANT=unfit` (no line broken: the page before this order), both below. The file took 8.2 s alone before and 10.0 s after
(the suite's time below).

`render/say.test.ts`: every line said in a bubble in the game (signs with keys and on a touch screen, every boss's words, a padlocked
door's, the mound's, every shut station's, the shield's), in both languages, broken for 360, 390 and 430 upright and 667 and 844 on its
side with a notch: each piece fits, no word broken, changed or moved (the pieces rejoined are the line), a line that fits left whole;
where a sentence's end is chosen; the placing (lowered, beside him on the right side, clear of a control; a boss's words where they always
stood when clear, else clear).

Planted, the frame test's first lines (`work/planted.txt`):

    == PLANT=edge
    360x640@2, sign 0, -27 from it: "The Opera, seen from behind." off the side (-110 to 110)
    == PLANT=unfit
    360x640@2, sign 1, -27 from it: "Runesmia and Verkstedet moved down to the quay." off the side (6 to 375)

## 3. Two small things from order 59

**The encore's crowd** (`jetty` in `levels/encore.ts`): a low jetty along the near side under their feet, in the gangway's own weathered
planks (its deck lit along the top, the planks' ends every ten pixels or so, a nail now and then, the front beam in shadow), on piles every
32 pixels going down into the water with the water's line round each, fainter under it. Drawn only, under the deck's line (from 31 rows
under it), no box, nothing he meets; kept and copied (two pieces of 128). Before and after at 390 x 844 and 844 x 390 through the fight's
moments (steps 1, 330, 760, 1100): `shots/crowd-before-*`, `shots/crowd-after-*`, `shots/pairs/crowd-moments.png`. To my eye it reads as
people standing on a pier in front of the stage where it read as people in the water; Lars to judge (`for-lars.md`).

**Nordmarka's `?debug&x=1000` and `x=1150`**: both are pools of the bog (`ww` over its bed in those columns). The page's `x` reading asks
the map for the first thing to stand on from the top (`surfaceBelow`), which stops at water and says there is none, and then the page does
not move him (it puts him in the air only with a `y`). Not play code: the page's `?x` handling in `main.ts` meeting the kit's map. Mended in
`src/debug.ts` only: `groundNear` finds the nearest column either way, a pixel at a time and at most four tiles off, whose first thing is
ground, and `landNear` puts him there (as `place` does) before a stepped page's steps (the debug file's `readHarness` wraps the kit's) or,
for a live page, after its first frame. `x=1000` now stands him at 1024 and `x=1150` at 1135, each at its pool's edge. Held by `src/debug.test.ts` (both pools and a
column of ground; moved only where x has no ground and no `y`). Nothing happens without `?debug`.

## 4. For Lars

`handbook/for-lars.md`: under Gamle Oslo, the first sign marked mended (the question of its wording, 2, stands); under the encore, the
crowd on its jetty; under "Check once", three questions (a long sign's line broken in two; a sign's words beside him on a small phone on
its side; a boss's words moved off him), each with an address. Gamle Oslo's sign marked mended also where order 59 named it (the
roadmap's "Next", `o59/after.md`). The page's form: 68 addresses, no fault (`tools/links.ts --form`); every address opened against the
branch's build: below.

## The census again, after

`~/.cache/claude-scratch-larshansen/o60/census/final/`, the branch's last build: the twenty runs (the map's frames at 360, 667 and 844 taken
again after the last change to words beside him), 10,508 frames. No line of words off the screen or in a notch or the home bar's strip,
under the bar, under a control, under the help line or under another plate; no bubble over him or over a boss's head; nothing of the bar
off the screen or in a notch; no word broken anywhere; every control's label fits. Left: the encore's talk panel over him as he jumps (6
frames, its two languages' line, 667 and 844 on its side; not mended, above). Noted and not faults: 319 frames at 667 x 375 and 844 x 390
where a sign's or the mound's words stand beside him, not over the sign (by design, 2 above). Before: 334 faults in 1,496 frames.

| Fault of `before.md` | Before | After |
|---|---|---|
| 1. A line off the screen's side (upright) | 23 lines, worst 170 px | none |
| 2. The map's words under its tall bar | 34 lines, worst 169 px | none (beside him, `shots/pairs/p360en-02-kart.png`, `p667en-03-kart.png`, `p844en-06-kart.png`) |
| 3. Off the top on its side | 14 lines, worst 85 px | none (`p844en-02-gamlebyen.png`, `p844en-03-bygdoy.png`) |
| 4. Signs under the bar on its side | every level's, worst 29 px | none (`p667en-01-langkaia.png`) |
| 5. Under the place's name | 30 lines at eleven levels' starts and the encore | none (`p844en-01-akershus.png`) |
| 6. A boss's words over him | 5 lines | none (`p390en-04-nabolaget.png`, `p390en-05-gamlebyen.png`) |
| 7. A boss's words under a control | 6 lines | none (`p844en-05-nabolaget.png`) |
| 8. The sound button in the notch | 57 px | none (`hud-01-bjorvika.png`) |
| 9. The talk panel over him | 2 lines | 2 lines (not mended) |

## Measures

- **The run files**: the sloppy player (`tools/review/fresh.ts`) on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on
  the branch and on origin/main's archive (`o60/main`, the repository at `86b1a49` with its packages): **17 of 17 byte-identical**
  (`sloppy/branch/md5.txt`, `sloppy/main/md5.txt`).
- **The maze's rules**: `packages/maze/tools/runs.ts` on both: the 18 runs identical, the ghosts byte-identical, origin/main's ghosts
  replayed on the branch to the finish on all seven (`runs/`).
- **Rectangles and copies a frame** (`tools/glance/perf.ts` at 390 x 844 at a pixel ratio of 1, as every order measured; nine places where
  words show or the crowd stands, both builds, `work/perf-main.tsv`, `perf-wip.tsv`): **the same rectangles at every place**; two colours
  more where a line is broken (one plate more); at the encore two or three copies more (the jetty's pieces).
- **The first script**: **56,051 bytes by GNU gzip** (origin/main 56,004: +47; raw 138,462 to 138,578: the page's calls into feel's file for
  its words, the place's name's `keep`, the screen reader's key; with the chunks' hashed names made alike, +8). The order allows +200.
  **Each file that grew** (GNU gzip): feel's 60,871 to 62,710 (+1,839: `render/say.ts` and the glue); the encore's 21,021 to 21,204 (+183:
  the jetty); the page's debug file 7,055 to 7,303 (+248: `groundNear`, `landNear`, its `readHarness`); the stylesheet 4,802 to 4,826 (+24);
  every other file the same but for its hashed name (a few bytes either way).
- **Pictures**: LEVELS.html's 23 addresses (`tools/pictures.tsv`, 1280 x 800) from origin/main's build and the branch's: **23 of 23
  byte-identical** (`levels-main/`, `levels-wip/`; at 1280 x 800 nothing breaks or moves, and the encore's jetty lies under that picture's
  foot); none retaken. What differs at a phone's size: only where words stand, the bar at 667 x 375 on line 2, and the encore's jetty (the
  pairs in `shots/pairs/`).
- **The page of every figure** (`bun tools/figures.ts`, into `o60/figures/`, and origin/main's into `figures-main/`): 182 sheets and
  `figures.json`, **all byte-identical**; none changed, none new (the jetty is a stage's band, not a figure).
- **Reduced motion**: nothing new moves (words are placed, not animated; the jetty is a still piece); `render/reduced.test.ts` passes.
- **`review.sh o60`** (the planner's script, `~/.cache/claude-scratch-larshansen/o60/review/o60-check.txt`): tsc clean inside
  `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze` and `apps/viking` and from the root with `-p` on each (the
  workspace's TypeScript 5.9.3); `bun test` `packages/pixelkit` 157 pass, `packages/maze` 268 pass, `apps/landing` 18 pass,
  `apps/viking` **578 pass, 0 fail** (origin/main 570: `render/say.test.ts` 6 and `src/debug.test.ts` 2 are new; `game/frame.test.ts`
  gained 667 x 375 and the words in its 16); `bun run build` at the root clean, every app; the first script 56,051 bytes; **the front page
  28 of 28 byte-identical** with the references on disk; **for-lars.md's 68 of 68 addresses came up as named** (its 64 of order 59 and this
  order's 4, from the branch's build, stepped ones now laid out again with the pad as a phone does); no headless Firefox left.
- **`bun test`, the viking suite, alone** (`work/suite.txt`, each log beside it): the branch **253.3 and 252.0 s**, origin/main's archive
  **247.7, 247.4 and 250.0 s**, in turn the same hour, 578 tests against 570: on the means **+4.4 s** (the order allows 5). A first version
  of the frame test's words (two pixel ratios a size, every other step) took 255.7 and 253.0 s, +6.0 on the means, and was trimmed. By file
  alone: `game/frame.test.ts` 8.2 to 10.0 s, `render/say.test.ts` about 0.6 s, `src/debug.test.ts` a tenth more.

## What only a person can judge, as a list for Lars

- Whether a long sign's line broken in two reads well where it breaks (at a sentence's end where it can), on his phone, whose own font is
  narrower than the Pi's and breaks fewer lines (Bygdøy's Fram, Gamle Oslo's first sign).
- On a small phone on its side: whether a sign's words standing beside him, from just under the bar, still read as that sign's; and on the
  map, the mound's words beside him.
- Whether a boss's words, where the screen's edge used to push them over him, still read as the plough's or the serpent's where they now
  stand (on his side, over it, high under the bar), and whether they move about too much as he moves (they keep their place while it is
  clear).
- Whether the place's name waiting until a sign's words have gone at a level's start is right, or it should go.
- The bar at 667 x 375 on line 2: the slots a little narrower; still easy to read?
- The encore's crowd on its jetty: standing on something now, or still in the water?
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

- **Departures**: the order's item 2 names a bubble's tail; the game's bubbles have none (the kit's plates are pills), so "a tail pointing
  off its speaker" was measured as a bubble no longer over who speaks, and the words placed beside him at 667 x 375 are, by that measure,
  off the sign they speak for, on purpose (there is no room over him). Beside the order's list of faults the census also counted a bubble
  over him or over a boss's head (the page's own rule since order 13) and something of the bar in a notch; both were found and mended. The
  boss words' placing goes beyond "sliding along its anchor": where the slide put them over him or under the pad they now stand in another
  place. `tools/links.ts` changed (`--lang`, `profile` exported, stepped pictures laid out again as a phone does); its 64 addresses of order
  59 come up as before (below). 667 x 375 joined the pad's test's sizes. The hint's cyan frame keeps off the safe sides (no change a player
  sees). `game/frame.test.ts` holds words at one pixel ratio a size (3 upright, 2 at 667 x 375, the iPhone SE's), not all three of the pad's
  test, and every third step at a sign and every sixth while a boss speaks (its time: a first version with more added about 7 s to the
  suite, over the order's 5).
- **Doubts**: the widths the tests measure with are DejaVu Sans Bold's summed glyph by glyph (a little wider than a browser lays a line out);
  a phone's font may break a line in a different place than the pictures here show, never wider. On the map at 360 x 640 with a notch the
  bar is 251 px tall, and the mound's words stand beside him in a narrow column (`p360en-02-kart.png`): every word read, choppy. The
  census covers the maze's start lines and help line inside the page, not its later lines (a curse, the key, a stone): the maze's own
  `talk.test.ts` holds its panel and order 36 broke its bubble's lines to fit. Cards were not in this order's list and were not measured
  again (orders 41, 42, 57). The edge arrow has no words (the kit's door highlight's label shows only with a mouse over a header link).
- **Found and not fixed**: the encore's talk panel keeps the room it found for a line while the line shows, and on a phone on its side he
  can jump into it (order 47's panel, ADR 0057: it does not move as he moves); left for a decision. The census's browser keeps the progress
  its routes make between levels, so line 2's levels are measured with every rune lit (a returning player's bar); a first visit's bar is
  narrower.
