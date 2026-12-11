# Order 77: the bosses in motion. What was done, and the measures

Branch `bosses-in-motion`, cut from origin/main at 3bc0ec5 (order 76 merged). Order 76 marked how every enemy and boss moves and redrew
what the small ones shared; it left the bosses as they were and one strip it could not stage. This order took those up. Drawing only: no
box, speed, timing, step of a tell or a phase, placement, heart, rule of play, word or sound changed, and neither body's numbers (ADR
0003, 0014, 0055 and 0059 stand). Nobody can watch anything move on the Pi: every claim below is a strip stepped by hand, a count, a hash
of a step's pixels or a picture. How it was looked at, and what was found before: `before.md`. Pictures and strips are under
`~/.cache/claude-scratch-larshansen/o77/` (`shots/`, `strips/`, `work/`).

## 1. The troll's and the plough's turns: done

On the step a boss's facing changes and the next, it is drawn coming round with its weight; every other step as before.

| What | Now | Where | Undo |
|---|---|---|---|
| **The troll** | on the turn's first step its head and shoulders have come round past its middle, narrowed, while its body still faces the old way at three quarters of its width; on the second its body faces the new way at a little over half its width and its head and shoulders nearly home. Its eyes over the dark go with its head. Drawn widths 36 and 34 (47 every step before) | `TROLL_TURN` (each part's share of its width toward the new facing: [body, head and shoulders]), `trollTurn` in `levels/nordmarka.ts` | `TROLL_TURN = []` |
| **The plough** | on the first step its bonnet and blade have swung in close over its middle while its cab still faces the old way; on the second it faces the new way, its front nearly home and its cab narrowed; the snow on its blade is thrown off where the blade was, falling as it comes round. Its lights, rod and wheels go with their halves. The machine itself is drawn narrower on both steps; with the snow thrown off behind it what is drawn spans 86 and 104 px (82 before). Its flip and flip back at 3076 and 3077 (a frame each way before) are three steps coming round and back | `PLOUGH_TURN` ([cab half, front half]), `ploughTurn` in `levels/nabolaget.ts` | `PLOUGH_TURN = []` |
| How a boss's turn is noted | feel's `step` notes a boss's facing with the enemies' (`noteTurns(enemies, t, boss)`), and `turnedAgo` says how many steps ago it turned | `alive/parts.ts`, one line in `render/feel.ts` | (each table above) |

Not with reduced motion (it turns in a step, as before), nor the plough parked or beaten. No tell falls on a turn's two steps along the
routes (the troll's raised club, the plough's revving blade): its phase on those steps is `retreat`, `walk` or `drive`.

**Every other step as before**: each step of each fight along the snappy route hashed as its pixels end up, origin/main against the
branch (`bin/hashcmp.py`): the troll differs only at 2576 and 2577, 2707 and 2708, 3078 and 3079, 3161 and 3162 (its four turns, two
steps each); the plough only at 2714 and 2715, 2758 and 2759, 3032 and 3033, and 3076 to 3078; Loki on no step; with reduced motion the
troll and the plough on no step.

Pictures: the fights' strips before and after (`strips/before2/boss-troll.png`, `boss-plough.png`; `strips/after/`), each turn a step at
four times (`strips/iter-main/turn-troll-walk.png`, `turn-plough-drive.png` against `strips/iter/`), and in place at 390 x 844 and 844 x
390, glammed and natural, origin/main's picture over the branch's (`shots/pairs-troll-t1-390.png`, `pairs-plough-t1-390.png`,
`pairs-plough-t5-390.png`, `pairs-troll-t1-844.png`, `pairs-plough-t1-844.png`; every step in `shots/turns-main-390/`, `turns-b1-390/`,
`-844/`). **They read better**: the troll's head and shoulders come first and its bulk follows, as a heavy thing turns; the plough's front
swings round first, the snow off its blade showing which way it swung, and the cab follows. Natural is as glammed (a boss has no natural
self). Kept.

## 2. Every boss, hit and beaten, with him: done

Each boss's fight along its snappy route a step at a time (`before.md`): the step he hits it, the steps it hurts him, the step what it
throws hits him, and its going out. What did not agree, and what was done:

| What | Before | Now | Where | Undo |
|---|---|---|---|---|
| **The serpent's tail struck him unseen** | its tail along the quay drawn before its neck: standing at its neck (the lash at 3052, the tail's box 4015 to 4033, him 4007 to 4017) he was hurt by a tail hidden behind it, only its tip showing (`work/lash.png`) | the tail out of the water, which hurts, drawn over its neck in its warning outline: it sweeps the planks he stands on (`work/lash-after.png`); its fin in the water before it stays under, as before | `TAIL_OVER_NECK`, `serpentArt` in `levels/gamlebyen.ts` | `TAIL_OVER_NECK = false` |
| **The serpent, beaten, gone in a step** | its words say "The serpent sinks. The water goes still."; the picture had it lying dazed on the quay one step and nothing the next | it sinks: its head slides back off the planks in 12 steps and goes down into the water with its neck by step 30 (its dive's steps), its rows under the water's top not drawn; foam where it went under, less and lower, until step 60. Gone in a step with reduced motion, as before (`shots/item2-serpent-sinks-b2.png`, `strips/after/boss-serpent.png`'s last row) | `SINKING`, `sinkingArt`; the dazed drawing factored out as `lying` (the same pixels at rest) | `SINKING = { ..., steps: 0 }` |

Every serpent step but these the same as before: its pixels differ along the route only while its tail is out over the quay (3044 to
3075, 3504 to 3535, 3872 to 3904, 4111 to 4141, 4560 to 4589, 4919 to 4948) and from its beating (5066 to 5125).

What agreed, left as it was:
- **The troll**: the dawn, not he, hits it (he stands 25 to 27 px off); its club's slam on him 1 px apart; it goes to stone its own way.
- **Loki**: his feet 7 to 10 px into the hair he is stomped on (the hair the glam), 0 to 2 px off; his club and his strut 0 px from
  him; plain at last, him drawn over him.
- **The serpent's spit**: drawn on him on the hurt step (1 px), held in the four frames of the hit; gone the next step (order 76's thrown
  things stay two steps more; the serpent's ball is the level's own, `front`).
- **The plough's charge**: on the hurt step 0 px apart.

Written for Lars, not changed (a box each; `for-lars.md`, Gamle Oslo):
- **The plough's box is its cab's height over its whole length**: its first two stomps (2644, 2962) land on the box's top, 17 px over the
  bonnet drawn under his feet, held four steps while the words say "Right on the roof." (`shots/item2-plough-hit-main.png`). The third
  lands on the cab. A box that steps down over the bonnet, or a stomp that only counts on the cab, would make the picture true.
- **Its blade is drawn up to 19 px past its box's front**: on a charge its drawing runs into him some 8 steps (2291 to 2299) before it
  hurts him.

## 3. The salmon's stomp: done

Staged as it is played (`before.md`): from Akerselva's snappy route at step 700, riding the log over the salmon's pool at Bjølsen, a jump
off the log onto the salmon as it leaps and back onto the log. Two moments: its nose just out (the stomp at 803) and at the top of its
leap (806). The second is on the page by its own staging, `?debug&level=akerselva&auto&steps=700&keys=n783,j10,l16,r20&on=manual,stomp`
(the route to step 700, then these keys until he stomps it; `&skip=N` for N steps on).

| What | Before | Now | Where | Undo |
|---|---|---|---|---|
| Its going out | on the hit's two steps squashed in the calm outline (order 76's); then its natural self going out tail first, drawn over the river as it slowly sank: a grey arrowhead over the water for 40 steps, its lowest row 7 px under the water's top ten steps on and 37 px under it 44 steps on | its natural self drawn nose down, going back into the river head first; nothing of its dive drawn under the water's top (its lowest row 2 px under it ten steps on, the outline's rim; gone under by about step 24) | `diving` in `drawSalmon` (`levels/akerselva.ts`); `Broken.under` and `shapeAt`'s `under` in `alive/death.ts`; the water's top noted by feel's `react` at a jumper's stomp (`waterOf` in `render/feel.ts`) | `false &&` before `e.beatenAt` in `drawSalmon`; `under: waterOf.get(e)` out of feel's `broken` |

Strips, before and after (`strips/salmon/before/salmon.png`, `after/`, `before-apex/`, `after-apex/`; side by side in
`work/salmon-pair.png`, `work/salmon-pair-apex.png`); in place at 390 x 844 (`shots/salmon-main-390/`, `salmon-b3-390/`; the pair in
`shots/pairs-salmon-390.png`). **It reads as the fish slipping back into the river.** With reduced motion its natural self is drawn nose
down too, held still (nothing new moves).

## 4. The page for Lars: done (its cost a frame: one moment over, see the measures)

- **`while-you-were-away.md`**: 126 to 132 lines, still "17 November to 8 December" as the order asks. Order 75 had its lines (a sign's
  words stay; the shield kept out of walls); order 76 had none: a line under "Everywhere" (what you stomp squashes, they turn round, a
  snowball is drawn on you). Order 77 a line where he would see it: Nordmarka (the troll comes round head and shoulders first), Gamle
  Oslo (the plough swings round front and blade first), Akerselva (a salmon stomped from the log dives back into the river),
  Gamlebyen (the serpent's tail sweeps the quay; beaten, it sinks).
- **`for-lars.md`**, each question once: order 75's two were missing (a sign's words staying 1.5 to 4 s, added to the question on a
  sign's line break; Holmenkollen's camera dipping at the one-tile gap upright, under Holmenkollen with the route's address before it);
  order 76's was there; order 77's motion question after it, with the troll's, the plough's and the serpent's moments by the route
  (`auto&steps`) and the log over the salmon's pool his to jump (`&on=manual`: from step 700 his keys, not the route's); the plough's box
  under Gamle Oslo. "Kept true since by each order (last: 77, 11 December)". `tools/links.ts --form`: 97 addresses, 0 faults; every
  address opened by `review.sh` came up as named, and the six new ones' pictures were looked at (each in its fight, the salmon's on
  the log over Bjølsen).

## The table of order 76, these rows again

| Figure | Before (order 76) | After | Why |
|---|---|---|---|
| the troll | 1 / 2 / 1: **2** | 1 / 1 / 1: **1** | it comes round over two steps, head and shoulders first |
| the snow plough | 1 / 2 / 1: **2** | 1 / 1 / 1: **1** | it comes round over two steps, front and blade first; its box against its drawing is for Lars |
| the sea serpent | 1 / 1 / 1: **1** | 1 / 1 / 1: **1** | its tail is drawn where it strikes him; beaten, it sinks as its words say |
| Loki | 1 / 1 / 1: **1** | 1 / 1 / 1: **1** | as before |
| the salmon | 1 / 1 / 1: **1** (its stomp not staged) | 1 / 1 / 1: **1** (staged) | its dive goes under the river head first |

## Measures

| Measure | Result |
|---|---|
| `review.sh` | `handbook/scripts/review.sh o77` on the branch at c3bbefa (the game as at 9f8d632, the docs and the link check's `manual`): every tsc exit 0, the four suites 0 fail, the root build clean, the first script 56,699 bytes, the front page 28 of 28, 97 of 97 addresses as named (six new: the troll's, the plough's and the serpent's moments, the log over the salmon's pool, the plough's box, Holmenkollen's camera; each picture looked at), no headless Firefox left (`~/.cache/claude-scratch-larshansen/review/o77-check.txt`) |
| `bun test` | `apps/viking` 705 pass, 0 fail (40 files; 699 on origin/main: 6 new in `alive/motion.test.ts`, "the bosses' own turns", "the serpent, hit and beaten", "the salmon's stomp", each shown to fail on origin/main's drawing first); `packages/pixelkit` 166 pass, `packages/maze` 269 pass, `apps/landing` 18 pass (none of their files touched); 0 fail anywhere |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each), by `review.sh` |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,699 bytes by GNU gzip on the branch's build (9f8d632; 56,707 on origin/main's: 8 fewer, the chunks' hashed names); its raw length 139,953 on both. Nothing of the order is in it |
| Built files that grew (raw, then GNU gzip) | feel's file 171,867 to 172,209 (69,483 to 69,592: a boss's turn noted, the salmon's water noted); `nordmarka` 26,621 to 27,185 (11,912 to 12,187: the troll's turn); `nabolaget` 34,169 to 35,342 (15,852 to 16,309: the plough's turn); `gamlebyen` 45,128 to 45,872 (19,836 to 20,079: the tail over the neck, the sinking); `akerselva` 35,486 to 35,546 (15,575 to 15,599: the dive); every other built file the same length |
| Front page | 28 of 28 byte-identical (`frontgate.sh` through `review.sh`); `apps/landing`, `infra/`, `.github/` and `packages/` untouched |
| Sloppy run files, classic body | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on an archive of the branch (9f8d632): the seventeen md5 sums as order 71 listed them (`o71/levels.md`), every one |
| Sloppy run files, snappy body (`FEEL=snappy`, order 72's routes) | The seventeen md5 sums as order 71 listed them, every one |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Sounds (`tools/hear.ts --check`) | The same on origin/main's archive and the branch, byte for byte (none over 1.0; the loudest the encore's tune, 0.1132) |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), the page's own body, from the branch's build (9f8d632) against order 76's pictures of the same walk (its last build, whose game is origin/main's: only `o76/after.md` changed after it): **all 380 byte-identical** (`walk/walkdiff.txt`). No figure this order redrew stands in them changed: a stepped picture at step 1 shows no turn, no boss beaten and no stomp |
| LEVELS.html | Its 23 pictures retaken (`tools/pictures.ts` against the branch's build): all 23 byte-identical, none committed (none shows a boss turning, the serpent's tail or its sinking, or a salmon stomped); the words true as they stand |
| The page of every figure | `tools/figures.ts` on origin/main's archive and the branch's into `~/.cache/claude-scratch-larshansen/o77/figures-main/` and `figures/`: 219 files each, none new, none gone, **none changed**: its sheets show no boss coming round (a turn is noted step by step on the page; the plough's "turning" row is its third round's turn in the bank), no serpent beaten (its rows end at diving; its tail along the quay the same) and the salmon's natural self as the census draws it, not beaten. A row for each would be a change to the figures tool, not made |
| Cost a frame | `tools/glance/perf.ts` at 390 x 844 on origin/main's build and the branch's, at 35 moments (`perf/places.tsv`: each turn's step, the one before and after; the lash; the serpent beaten and 1 to 59 steps on; the salmon's stomp and 1 to 30 steps on): the turns 0 more (the troll) or 22 fewer (the plough) rectangles; the lash the same; the salmon the same or 2 fewer. **The serpent sinking: 73, 72, 61, 56 and 29 more** at 0, 1, 6, 14 and 24 steps after it is beaten (origin/main drew nothing there), then 8 more (the foam) to step 59. Over the +10 the order allows for its first 25 steps or so: the serpent's own lights after dark, a rectangle a row (`drawLights`, named on the dev server: `perf3-dev.tsv`), as on origin/main a step before, dazed at the same place (5065: 4,641 rectangles on origin/main against 4,655 on the branch's first sinking step). Not reduced: see departures (`perf/perf-main.tsv`, `perf-b3.tsv`, `perf2-main.tsv`) |
| The viking suite's time | Alone, in turn, the same afternoon (`bin/suite.sh`): origin/main 247.34 and 245.42 s (699 tests), the branch 255.05 and 240.21 s (705 tests): 1.3 s more on the means, within the 10 s allowed; `alive/motion.test.ts` alone, with the six new tests, 0.16 s |

## What only a person can judge, for Lars

- Whether the troll's and the plough's two steps of turning (33 ms) read as a heavy thing coming round, or as a flicker; whether the snow
  thrown off the plough's blade reads as snow.
- Whether the serpent's tail over its neck reads as a tail sweeping the quay in front of it, not as a second neck.
- Whether the serpent sinking reads as sinking, with its words.
- Whether the salmon going back nose first reads as a fish diving home.
- The plough's box against its drawing (a stomp over the bonnet; its blade into him before it hurts): a box each, for him to say.

## Departures, doubts, found and not fixed

- **A measure not met: the serpent sinking costs more than +10 rectangles a frame** for about its first 25 steps (73 more on the step it
  is beaten, 29 more 24 steps on, then 8 for the foam; `perf/perf-main.tsv`, `perf-b3.tsv`). Origin/main drew nothing there; what the
  branch draws is the serpent lying, which costs the same as it did a step before on origin/main, dazed at the same place (4,641
  rectangles at 5065 on origin/main, 4,655 at 5066 on the branch). On the dev server, where the counts are named (`perf/perf3-dev.tsv`),
  the difference is all `drawLights`: after the night's tint each row of the serpent's body registers its own lights (a little of its
  colour back, its moonlit back, its pale belly; `bodyRow` in `levels/gamlebyen.ts`), a rectangle each every frame, as it did dazed. Kept,
  because the frame is no heavier than that place's frame a step before. To meet the measure as written: the sinking serpent without its
  lights (dark under the night's tint from the step it is beaten, a pop), `SINKING.steps` shorter (fewer steps over), or `0` (undone). For
  the planner.
- **The Pi ran out of memory and restarted, twice, because of this order's scratch script** (11 December at 13:34, and the first try at
  this order on 9 December at midnight). The first `bosses77.ts` kept every step's rectangles of a boss's whole fight, and two copies of
  it ran at once (a stray `&` inside a command already in the background, then a second start). The Pi has no memory cgroup and only zram
  for swap, so it thrashed until its watchdog reset it; `/tmp` was lost, nothing under `~/.cache` or in the checkout. The script was
  rewritten (one boss a process, a cap of 7000 steps, a step's rectangles kept only in a ring of the last forty and the windows a strip
  shows, a line of numbers a step otherwise; at most 280 MB a process), run under `bin/guarded.sh` (stopped past a limit), one heavy job
  at a time and `free -m` watched. The coordinator's guard (`~/.local/bin/pi-guard`, its log `~/.local/state/pi-guard/blackbox.log`)
  killed nothing of mine since. In `handbook/lessons.md`.
- **The link check now accepts `on=manual`** (`tools/links.ts`, `EVENTS`): the page has long read it (`trigger` in `src/debug.ts`: from
  that step his keys, not the route's), and the check's list lacked it. With it `for-lars.md` puts him on the log over the salmon's pool,
  his to jump. A tool's list, not the game.
- **The hits on him are staged by the scratch tool**: the routes lose no heart. For the troll, the serpent and Loki the route runs until
  the moment and he then stands still until it hurts him; for the plough's charge he is put in its way as it wakes (`walkTo` in
  `bin/bosses77.ts`). The salmon's stomp is staged by the rules from the route (`before.md`). No moment of the page is moved.
- **Order 76's thrown things against the serpent's ball**: order 76 keeps a thrown thing two steps after it strikes him (`struck`); the
  serpent's ball is the level's own drawing and goes the step after (it is in the four held frames of the hit). Left, not this order's
  rule; for a later order if the held picture is felt.
- **`while-you-were-away.md` says "to 8 December"** as the order asks, though order 77 was built on 11 December; `for-lars.md` says
  "last: 77, 11 December".

Found, not mended:
- The plough's box against its drawing (item 2): a stomp on its front lands 17 px over the bonnet; its blade drawn up to 19 px past its
  box (`levels/nabolaget.ts`, `game/plough.ts`'s box). For Lars.
- Feel's gold burst for the beaten serpent is at its box's top, the reared head's height, 66 px over where its head lay on the quay
  (`render/feel.ts`: its burst on the boss's `beaten` event at the rules' `top`). For a later order if felt.
- The troll's club in front goes in a step as it turns to stone, and its glamour with it (the stone's change and the gold burst cover
  the step; `levels/nordmarka.ts`).
- The salmon's calm outline shows up to 2 px under the water's line as it dives (the rim is drawn round the clipped shape).
- The strips' tool draws a jumper's water outlined where the page draws it plain (order 76's note; the page is not affected).
- From order 76, still: the penguin's drawing a pixel or two narrower than its box; the track rat's small tell.

Branch `bosses-in-motion`, not pushed, on origin/main (3bc0ec5): the order (5e33a65); the troll's and the plough's turns (dd8f581); the
serpent's tail over its neck and its sinking (32a58c3); the salmon's dive (9f8d632); the docs, `before.md` and the link check's `manual`
(c3bbefa); `after.md` (the commit after it). Nothing of mine is left running: no preview server, no headless Firefox, no scratch loop.
