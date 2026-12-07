# Order 72: snappy, the rest. What was done, and the measures

Branch `snappy-rest`, cut from origin/main at 209381a (order 71 merged). Lars's relayed words of 7 December: "tighten up controls and
movement to it feels more snappy ... super snappy and responsive and fast". Order 71 gave him the snappy body; this order did what was
still inside those words and needed no decision of his. No number of either body, none of ADR 0059's three rules for the world's flights,
no level, no rule of play and no word changed. Nobody can feel or hear anything on the Pi: every claim below is a count or a measure.

## First, a finding: one ask of the classic scripted route the snappy body is not held to

The levels test holds a classic scripted clear to at least forty seconds (Gamle Oslo eighty): the order's measure of a level as it was
built. With the snappy body Østensjøvannet clears in 38.4 s and Gamle Oslo in 60.4 s. No route was slowed to meet it and the levels were
left alone; the snappy test holds those two at 37 and 58 s (`SNAPPY_FLOOR` in `levels/levels.test.ts`) so a change shows. Every other ask
(clears, the rune, every flag in turn, no fall, no heart lost, the feather's way to the bracteate) is held for every level and the encore
with the snappy body; `SNAPPY_ROUTES` and `SNAPPY_GOLD` are empty. It is in `retune.md` for Lars.

## 1. The game's own players learn the snappy body: done

`levels.md`. Six levels have a snappy route of their own beside the classic one (Rådhuset, Holmenkollen, Akerselva and Gamlebyen, which
order 71 had named; Stortinget and Ekeberg, and more of Holmenkollen and Akerselva, where the sloppy player went off the classic plans two
to five times as often with the snappy body as with the classic one); the other ten and the encore share. The classic routes are as they
were (two were rewritten as functions of a number, Ekeberg's crossing on the sheep and Akerselva's last dash, with the classic numbers:
the classic run files byte for byte prove it). The sloppy players on each body's own routes, a level a row, with the places the difference
comes from: `levels.md`, section 2 (snappy 1,855 of 2,040 clear, 1.10 hearts a run; classic 1,808, 0.91). The three sets of run files and
how to take them: `levels.md` section 3 and the playbook.

## 2. What answers him keeps his pace: done

`answers.md`: every answer with its clock and whether it kept the snappy body's pace. Mended: footsteps by his stride with either body
(the classic body at a full run on the very steps it had them); with the snappy body a landing heard and its dust from the same drop as
the classic body's (10 px against 12; it was 7), the dash's streak (10-step marks) and rush (`quickDash`, 0.112 s) in its eight steps, and
a puff of three specks of dust at his heel on the step he turns at a run (none with reduced motion); the stripe of a lift or a train about
to leave asked of its timetable, as the ding-dong is (both bodies: drawing). The camera's worst case (a turn right after a dash, upright at
360 x 640): he never comes nearer than 6.4 tiles to the screen's edge ahead (the classic body 6.1), so nothing was mended there. The run's
frames, the landing's squash, the top of a jump, the turn's facing: each begins on the step of the key or the landing and none outlasts its
motion (`answers.md` has the steps). No word, level or rule changed.

## 3. His hand, measured: done

`hand.md`: every path from a key, a finger or a press to the body's first changed number, a row each, with a test each
(`game/hand.test.ts`). Mended in the viking page alone: a direction tapped and let go between two steps counts for the next step
(`handIntent`; the kit's `intentFrom`, the front page's, unchanged), with a test that fails without it; a jump pressed in the last steps of
a door's wait is taken on his first step in the next scene, the snappy body only, as its buffer would take it (the keeper; it changed no run
file: the players never meet a door's walk). A respawn holds nothing, so it needed nothing. Nothing in the page's listeners makes the
browser wait (no click where a pointer down would do, `touch-action` everywhere it should be, no passive listener that should prevent a
default, no double-tap zoom on the pad or a button).

## 4. For Lars, when he has played: done

`retune.md`, 62 lines: where it stands, and four ways (nothing; the world's flights by K; carriers, enemies and timed things by K for the
snappy body; only the places much easier), each with its cost in rounds and what it does to the classic body. No recommendation built.
`handbook/for-lars.md`: one line under its first item (518 lines, 517 before).

## Docs

ADR 0059 amended (and its row in the index); HANDOVER (order 72's section, the change guide's line on routes); the handbook (start-here's
row and state, the roadmap's status, "In flight" and line 3, the playbook's run files, lessons, resources); the review README; `o72/`.
"Next" in the roadmap had no line this order closes. LEVELS.html and the figures: "Measures".

## Measures

| Measure | Result |
|---|---|
| `review.sh` | `handbook/scripts/review.sh o72` on the branch at 3a938fb (only docs changed after it): every tsc exit 0, the four suites 0 fail, the root build clean, the first script 56,612 bytes, the front page 28 of 28, 90 of 90 addresses, no headless Firefox left (`~/.cache/claude-scratch-larshansen/o72/review/o72-check.txt`) |
| `bun test` | `packages/pixelkit` 166 pass (none added or changed: the kit's `afterStep` takes a defaulted parameter); `packages/maze` 269 pass; `apps/landing` 18 pass; `apps/viking` 650 pass (38 files; 635 on origin/main: 15 new, `game/hand.test.ts` 9, `render/feel.test.ts` 5, `levels/encore.test.ts` 1 (the snappy body's win); the levels test's snappy scripted clears and feather ways rewritten to play the snappy routes and hold every ask, the same 32 tests). None of the kit's, the landing's or the maze's tests was touched |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each), by `handbook/scripts/review.sh` |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,612 bytes by GNU gzip (56,434 on origin/main: 178 more, under the 200 allowed and the 60,000 limit; the chunks' hashed names in it move it by a few bytes from build to build). What grew: the first script 139,337 to 139,796 bytes raw (the page's calls into feel's file for the hand, the keeper and the footsteps; the kit's `afterStep` takes a page's footsteps); it was 56,744 at worst on the way, while the footsteps by stride lived in the kit's `scene.ts` (a module of the first script: `lessons.md`), then 56,622 with a keeper at the arrival too (taken out, 10 bytes). Feel's file 159,555 to 160,250 bytes (64,503 to 64,826 gzipped: `strideSteps`, `paceOf`, the turn's puff, `quickDash`, the hand and the keeper re-exported, the stripe by timetable). The routes' own chunks: Akerselva's 2,416 to 2,877, Stortinget's 1,813 to 2,182, Holmenkollen's 1,341 to 1,549, Rådhuset's 1,970 to 2,148, Gamlebyen's 3,296 to 3,417, Ekeberg's 1,776 to 1,883, the routes' table 4,491 to 4,508. Every other file the same length (a byte or two in gzip from the hashed names) |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh`, the branch's `apps/landing` build on 5180, the references on disk; the kit's `scene.ts` changed only in `afterStep`'s new, defaulted parameter) |
| Sloppy run files, classic body | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on an archive of the branch (254b8ea; nothing the players read changed after it): the seventeen md5 sums the same as origin/main's, run the same hour, and as order 71 listed them |
| Sloppy run files, snappy body, classic routes (`FEEL=snappy`) | The seventeen the same as origin/main's and as order 71 listed (order 71's reference for "the body did not change") |
| Sloppy run files, snappy body, its own routes (`FEEL=snappy ROUTES=snappy`) | The second reference, `levels.md` section 3; the eleven that share a route are order 71's snappy files byte for byte |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Sounds (`tools/hear.ts`) | `--check` (each level's loudest moment and the encore's tune, rendered again): the same eighteen peaks on both checkouts, none over 1.0. `--runs` (340 sloppy runs, the classic body) on both: every sound but the footsteps asked for on the same step; footsteps 45,537 before and 43,666 after, every one of a walk at a full run from its eighth step on (21,824) on the step it was; the rest: `answers.md`, "The footsteps, heard" |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), from origin/main's build and the branch's, both asking for the classic body (`&feel=classic`): 380 of 380 byte-identical (`~/.cache/claude-scratch-larshansen/o72/walk/`, `bin/walkdiff.py`). The stripe by timetable, the one change item 2 makes to the classic body's pictures, differs only on steps no walk picture is taken at (each is the first step at its place); `answers.md` names where |
| LEVELS.html | Its 23 pictures retaken (`tools/pictures.ts` against the branch's build): all 23 byte-identical with the committed ones, so none changed; its words true as they stand (the physics row says the snappy body is the viking game's since order 71) |
| The page of every figure | `tools/figures.ts` on both checkouts into `~/.cache/claude-scratch-larshansen/o72/figures/` and `figures-main/`: 219 files each, every one byte-identical; no sheet changed and none is new |
| Cost a frame | Rectangles, copies and images a frame (`tools/glance/perf.ts`) at the six places with a slow carrier or a train in view (Langkaia's rafts twice, Akerselva's logs twice, Bygdøy's rafts, Stortinget's trains), each with both bodies, and Holmenkollen's start, the map at a first visit and with every rune, the encore; origin/main's build and the branch's, 390 x 844 and 844 x 390: the same at all 32. What item 2 adds is drawn only as he moves (three specks at a turn, the dash's marks fewer steps old), from the forty particles feel keeps: nothing a frame more than order 54's answers allowed |
| The viking suite's time | Alone, in turn, the same hour (`~/.cache/claude-scratch-larshansen/o72/bin/suite.sh`): origin/main 241.4 and 237.4 s (635 tests), the branch 239.9 and 240.5 s (650 tests): 0.8 s more on the means, under the 15 s allowed. The snappy routes took the place of order 71's four named ones in the same 32 tests; the 15 new tests are light (the hand's and the answers' on a few steps of a level, the encore's one route) |
| for-lars.md's addresses | `review.sh` (`tools/links.ts` against the branch's build, the maze's on 5185): 90 of 90 came up as named; `--form` clean with the new line under the first item |

## What only a person can judge

- Whether the snappy routes' timings are what a person does (the clock's hand half a second after the bottom; the steps of Stortinget's
  siding; the aim across Ekeberg's sheep): they are plans that clear and fit the sloppy player, not a person's hands.
- Whether footsteps by his stride sound like his feet at a run, and whether the snappy body's quicker footsteps (every 11.2 steps, 0.19 s)
  are too busy; whether the quicker dash's rush (0.112 s) still reads as the pole's.
- Whether the puff of dust at his heel as the snappy body turns at a run is seen at speed on a phone, and whether it helps or is noise.
- Whether a tap shorter than a frame now moving him a step's worth (1.4 px with the snappy body) is welcome or a twitch; whether a jump
  pressed as he walks through a door should jump him in the next scene (the snappy body does now).
- `retune.md`: which of the four ways, once he has played.

## Found, not fixed

- Footsteps sound while he sits on Korketrekkeren's sledge (and slide down the inrun), with either rule: the kit counts a walk by his
  speed on the ground. A sound's matter for either body, not the snappy body's pace; left.
- A stripe's flash is asked of the timetable now, but a carrier's arrive and leave sounds were already (order 71); nothing else in feel's
  file asks a rounded place.
- The arrival from the front page swallows a jump in its 70 steps with either body (the keeper was taken out of it for the first script's
  room: 10 bytes).
