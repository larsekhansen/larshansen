# Order 71: snappy. What was done, and the measures

Branch `snappy`, cut from origin/main at 7d30dc0. Lars's relayed words of 7 December: "go ahead and fix the clunk", and "tighten up controls
and movement to it feels more snappy ... super snappy and responsive and fast". ADR 0059. Nobody can feel or hear anything on the Pi:
every claim below is a count or a measure, and what only a person can judge is listed at the end.

## 1. The clunk: done

`render/feel.ts`'s `step` asked whether a carrier that stops on its way (a lift, a path with `stops`) stood still by comparing its drawn
place, in whole pixels, with the step before; a log or a raft moving under a pixel a step stands still in that rounding on every second or
third step, and a raft bobs while it waits, so the clunk ("arrive") and the ding-dong ("leave") were asked for again and again. The code's
own comment says what they mark: "a clunk as one comes to a stop; a ding-dong two thirds of a second before it leaves" (order 19, ADR 0040).
Now both ask the carrier's own timetable (`resting`: a lift in its wait at either end, a path at one of its stops, `untilStop` in the kit's
`carrier.ts`): the clunk on the step it comes to rest, the ding-dong once, 40 steps before it goes on (at once for a shorter stop), and one
of each a step however many stop together (a raft is two carriers, its deck and its cabin's roof, and two rafts meet in the middle). The
hooks of Bjørvika (which never stop) are as they were. The dust a clunk throws up goes with it: by a slow carrier there is now a puff at
each arrival, where there was one with every false clunk (drawing, a consequence of the mend).

A test (`render/feel.test.ts`, "a slow carrier clunks once ...") steps one of Akerselva's logs and Langkaia's drifting raft (deck and
roof) through two rounds: 2 clunks and 2 ding-dongs, and 4 and 4. On the old `feel.ts` it fails: 132 clunks and 6 ding-dongs for the log.

With `tools/hear.ts`, the sloppy player's 340 runs (seeds 201 to 210 at ±2 and ±4, every level and the encore, the classic body: the same
runs, only the mend between them) on origin/main and on the branch (`~/.cache/claude-scratch-larshansen/o71/bin/arrive.ts`):

| | Arrive a minute, before | After | Most at once, before / after | Longest stretch with one every 3 steps or less, before / after |
|---|---|---|---|---|
| Akerselva | 1,990.4 (33 a second) | 22.9 (one in 2.6 s) | 4 / 1 | 48.1 s / 3 steps (two logs on two stretches) |
| Langkaia | 449.6 (7.5 a second) | 4.2 | 4 / 1 | 2.0 s / none |
| Bygdøy | 49.8 | 3.7 | 2 / 1 | 5 steps / none |
| Every other level | 2.7 to 14.2 | 2.5 to 14.2 | 1 or 2 / 1 or 2 | none |

The ding-dong likewise: Akerselva 100.0 a minute to 25.0, Langkaia 32.2 to 5.1. Each level's loudest moment (the summed peak over 2.5 s,
`--worst`, `tools/hear/worst.json` taken again): Langkaia 0.1490 (-16.5 dB) to 0.0554 (-25.1 dB), Akerselva 0.1324 (-17.6) to 0.0793
(-22.0), Bygdøy 0.0743 to 0.0467, Stortinget 0.0539 to 0.0499, Vigelandsparken 0.0598 to 0.0590; the other twelve unchanged (their loudest
moments had no clunk). The loudest moment of a level is now Akershus's thud and door, 0.0870 (-21.2 dB); of the game the encore's tune
with its effects, 0.1052 (-19.6 dB), as before. `o70/sounds.md` written again from the mended runs by `hear.ts --table`: the arrive's row
(its shortest gap 0 steps to 1), the five levels' worst rows and the closing line changed; nothing else. `hear.test.ts` renders the new
worst cases and passes.

## 2. Two bodies in the kit, the old one the default: done

- `Feel` (`config.ts`) holds a body's numbers: `move` (`MOVE`'s), `jump` (`JUMP`'s), `launch` (`LAUNCH`'s), `dash` (`DASH`'s), and a
  name. `CLASSIC` is the very objects `MOVE`, `JUMP`, `LAUNCH`, `DASH` (so the edge studies that set `JUMP.coyoteSteps` still study the
  classic body). `SNAPPY` is in `snappy.ts`, with `FEELS` by name.
- **The body carries it** (`Body.feel`; `createBody(x, bottom, feel?)`; `feelOf(b)` reads it, `CLASSIC` when absent). Chosen over the
  scene setting it because a body made without one is the body there always was: nothing global to set or forget between two plays (the
  tests and the review's tools run many plays in one process, and the reach search's workers each play their own), the classic path reads
  the same objects and computes the same numbers in the same order, and a copy of a body (`{ ...p.body }`: the careful walk, the sloppy
  player's look-ahead, the search) carries its feel with it. `stepBody` takes its numbers from the body's feel; `dashStep` is given the
  feel's dash speed by its callers; `surfaceSpeed` and `keepsSpeed` take the body's `move` and run (the surface's default is the classic
  body's, for the kit's tests); the launchers and zones read no body number (their throws and pushes are the world's); `play.ts` reads the
  dash and the run from `feelOf(b)`, `newPlay(def, { feel })` gives a play's body its feel, `cannonArc` draws a cannon's arc with the
  play's body; `reach.ts`'s `search(..., { feel })` makes every searched body with it and reads its run and dash; `reachlevel.ts` and
  `reach.worker.ts` pass a body by name.
- **Who still reads `MOVE`, `JUMP`, `DASH`, `LAUNCH`** (outside play, each looked at): `packages/pixelkit/src/surface.ts` (`MOVE` as
  `surfaceSpeed`'s default for callers that give none: the kit's tests); `apps/viking/src/levels/levels.test.ts` (`MOVE.run`: the battery,
  Korketrekkeren's ride and the plough's range are measured against the classic run, as the levels were built); `game/rules.test.ts`
  (`DASH`: the classic dash's length); `packages/pixelkit/src/launcher.test.ts`, `surface.test.ts`, `zone.test.ts` (the classic body's,
  unchanged); `apps/viking/tools/review/coyote.ts`, `edge.ts`, `edgeplace.ts` (they set `JUMP.coyoteSteps` for a study: the classic body's)
  and `deadends.ts` (its own copy of the search: the classic body). None was changed. `packages/maze/src/ghost.ts`'s `JUMP` is a letter of
  its own, not the body's.
- The front page and the maze give no feel. Front page 28 of 28 byte-identical; the kit's (166), the landing's (18) and the maze's (269)
  tests green, none edited.

## 3. The snappy body: done

`SNAPPY` (`packages/pixelkit/src/snappy.ts`), two knobs at the top: `K` = 1.25 (time) and `SNAP` = 0.7 (response). Its numbers, the
arcs, the response, the surfaces, the input path, the drawing and the camera, all measured: `feel.md`. In short: run 2.0, a full run in 2
steps (classic 8), a stop in 2 (5), a turn in 3 (15), in the air 6 (23); the held jump 45.0 px (45.6) in 27 steps (34); its running reach
54.0 (54.4); the feather's 90.0 (91.2); the short hop 13.1 (12.4); the dash 48 px in 8 steps (10); buffer 8 (6), coyote 10. Gravity was not
adjusted. A test in steps: `packages/pixelkit/src/snappy.test.ts`.

**Mends to the body the levels needed** (ADR 0059; the order's rule: the body, not the level): the world's flights (a throw, a drum, a
bounce off a sheep or an enemy, a hit's knock, the inrun's lip) fall by the classic body's gravity and go across no faster than the classic
run until he lands, jumps himself or dashes; a jump where the world holds his speed (an inrun, the sledge) is the classic jump, its first
step steered as the classic body's was. What each mended is in `levels.md`, section 1.

**The world's grip**: grip scales the snappy body's rates as it scaled the classic one's; on ice he stops in 12 steps and 11 px (classic 42
and 33): he slides, a third as far. Belts, pushes, carriers and launchers move him as they did in px a step. Table: `feel.md`.

**No step lost**: from a key, the move pad or the jump button, the first step after the event moves him or lifts him, with either body
(`game/hand.test.ts`); nothing in the page's input path costs a step, so nothing was mended. Not mended: a direction tapped and let go
within one step (under 17 ms) is not seen, with either body (the kit's `intentFrom` reads what is held; it is the front page's too).
Landing holds no input: the landing pose is drawing only.

**His drawing**: the run's frames were by distance already (order 23, 3 px a frame); the dust, the prints and the answers trigger as
before; the camera measured at a full run, a turn and a dash at 390 x 844 and 844 x 390, and he stays inside the share of the screen the
classic body keeps him in (42.5 to 54.8 % classic, 42.5 to 53.9 % snappy upright): the look-ahead was not scaled. `feel.md`.

**The page**: the snappy body by default (`main.ts`: `classic` and `body()`; the snappy table comes with feel's file, named in
`vite.config.ts`, which every first scene waits for; without it, the classic body). `?feel=classic` or `?feel=snappy` sets it, remembered in
the page's store (`viking.feel`; where storage is refused it lasts the visit). The control on the line map (`#feel` in `index.html`; wired
by the map's look, `levels/kartArt.ts` `feelControl`, its words in `KART_WORDS`: "Feel: snappy" / "Feel: classic", "Følelse: kvikk" /
"Følelse: klassisk"; styled in `styles.css`): a panel in the cards' grain, 44 px tall at least, in the top left under the bar (upright under
the place's name, whose plate is as wide as the screen there), hidden off the map, in the mound and under any card. A press changes the
body **at once on the map** (safe: it is pressed between two steps and on the map nothing throws him) and for every level started after.
Where it stands, as the browser hits it (`tools/words.ts --what=targets --only=map-first,map-all,card-story`, five sizes, both
languages, with and without a pretended notch and home bar; CSS pixels, left, top, right, bottom): upright under the place's name,
at 360 x 640 (12, 249, 138, 293) in English and to 146 in Norwegian ("Følelse: kvikk" is 8 px wider), 296 to 340 with a notch; at
390 x 844 and 430 x 932 (12, 200 to 206, 138, 244 to 250), 247 to 297 with a notch; in every one 44 px tall and 126 or 134 wide,
nothing over it, nothing within 8 px, inside the safe area, and it is not there under the story's opening card. On its side it went through three places: 10 px
under the bar at the left, where the bar's links, whose targets answer 56 px tall and so reach about 20 px under the bar, lay over its top
9 to 11 px ("covered", "near" and "small" in the census at 667 x 375 and 844 x 390); 30 px under the bar at the left, clear of them, but
where the bar wraps to two rows (844 x 390 with a notch and every rune) its foot came 3 px over a station's rune board and its tick; at the
foot of the screen between the move pad and the jump, where at 667 x 375 it lay over the stations' name boards (the camera keeps them low
there). It stands now, on a touch screen on its side, at the top right, 10 px under the bar and never higher than 66 px (10 px under the
sound's target): at 844 x 390 (706, 66, 832, 110), with a notch (659, 66, 785, 110) and (659, 79, 785, 123) where the bar wraps; at 667 x
375 (529, 79, 655, 123), with a notch from 482; in Norwegian 8 px wider to the left; 44 px tall, nothing over it, nothing within 8 px, in
the safe area (the census again at those two sizes: no fault of the control's). With a mouse it stays at the top left, 30 px under the
bar (`docs/games/shots/kart.png`). Never over a station: the line walked at seven places from Hjem to the encore at the four sizes upright and on its side (and in
Norwegian at 360 x 640; on its side again with a notch and every rune, where the bar wraps), `~/.cache/claude-scratch-larshansen/o71/
shots/mapwalk-*.png`, `mapwalk3-*.png` and `topright.png`: the stations, their rune boards and the line's signs stand below it
everywhere (upright 150 px and more below it; on its side with the bar wrapped at 844 x 390 the rune boards' tops about 15 px below its
foot, the nearest).

**Best times** kept by level and body: `timeKey(id, body)` in `game/progress.ts` (the classic body's under the id, the snappy one's as
`snappy:<id>`); `clearLevel` takes the key; the map's boards and the bar show the times of the body chosen; the encore's too. Every time
kept before order 71 is the classic body's and shows when the classic body is chosen. `game/progress.test.ts` holds it.

The harness reads `feel=` like any address (a stepped page plays the body asked for); `tools/links.ts` knows it (`feel` among the page's
options, a name it checks, and in the browser that he plays that body: `judge`; `tools/links.test.ts`).

## 4. What the faster body does to each level: done

`levels.md`: the proofs for both bodies; the scripted and sloppy players for both; where the faster body changes what a level means;
a line a level for Lars. No level, enemy, carrier or timing was changed.

## 5. Measured, since it cannot be felt: done

`feel.md`: the table in steps and milliseconds, classic beside snappy, every row the order asks; plots in
`~/.cache/claude-scratch-larshansen/o71/shots/feel-*.png` (13, and `feel-sheet.png`).

## 6. The decision, written down: done

ADR 0059; ADR 0003 amended and its row in the index; 0043 and 0048 unchanged (the camera's and coyote's numbers did not change).
`conversations.md`: his words with the date and the relay, what was decided for him and how to undo each, question 15. `for-lars.md`:
the first of its ten things (in place of the clouds upright, the weakest: a mood with nothing to choose between), four addresses.
`while-you-were-away.md`: two lines, in place of "the sixteen levels play as they did".

## Docs

HANDOVER (its order 71 section; the kit and the reach search's notes; order 70's found-not-mended marked mended), the handbook (start-here's
row and state; the roadmap's status, "In flight" and the clunk's line out of "Next"; the playbook's run files; lessons; resources), the
review README, `o71/`. LEVELS.html: the four pictures of the line map retaken (`tools/pictures.ts`; each differs from before only in the control's box, 126 x 44 at the top left), their words and the physics row brought up to date; the other nineteen retaken and byte-identical (the two that step a scripted route, Gamlebyen's dawn and the encore, now ask for the classic body in `pictures.tsv`, as their moments were made with it). The page of every figure (`tools/figures.ts`, into
`~/.cache/claude-scratch-larshansen/o71/figures/`, and origin/main's into `figures-main/`): 219 files each, every one byte-identical; no
sheet changed and none is new (his frames are as they were).

## Measures

| Measure | Result |
|---|---|
| `bun test` | `packages/pixelkit` 166 pass (19 files; 157 before, the new `snappy.test.ts` 9); `packages/maze` 269 pass; `apps/landing` 18 pass; `apps/viking` 635 pass (38 files; 597 on origin/main: the new tests are the snappy body's reach proofs 32 in place of the classic body's, the snappy scripted clears 16 and feather ways 16, `hand.test.ts` 3, a clunk 1, times 1, run files 1). The classic body's proofs, the playbook's check: 32 pass in 111 s. None of the kit's, the landing's or the maze's tests was edited |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each) |
| `bun run build` | clean: every app built from the root, exit 0, no error or warning |
| First script | 56,434 bytes by GNU gzip (56,043 on origin/main: 391 more, under the 400 allowed and the 60,000 limit; the chunks' hashed names in it move it by a few bytes from build to build). The files that grew: the first script 138.58 to 139.35 kB (the kit's `config.ts`, `physics.ts`, `surface.ts`; `play.ts`, `progress.ts`, `main.ts`); feel's file 159.06 to 159.56 kB (64.17 to 64.50 gzipped: the snappy table, the clunk's timetable); the map's look 20.95 to 21.22 kB (the control and its words); the stylesheet 23.20 to 23.87 kB (the control). It was 56,740 at first: the snappy table moved into the kit's own `snappy.ts`, named into feel's file (which every first scene waits for), and the control into the map's look |
| Front page | 28 of 28 byte-identical (`handbook/scripts/frontgate.sh`, the branch's `apps/landing` build on 5180, against the references on disk) |
| Sloppy run files, classic body | Seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main's archive and the branch: the 17 files' md5 sums the same, as orders 66 to 70 listed (`levels.md`) |
| Sloppy run files, snappy body | Recorded as the new reference (`FEEL=snappy`; md5 sums in `levels.md`); how to take them in the playbook |
| The maze's runs | `packages/maze/tools/runs.ts` on both checkouts: every level, both speeds, 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), from origin/main's build and from the branch's with `&feel=classic`: 354 byte-identical, 26 differ, at 13 places both ways (Akerselva columns 66, 198, 220, 242; Bygdøy 0; Ekeberg 22; Langkaia 88, 132; Rådhuset 88, 154; Stortinget 176; Vigelandsparken 88, 110), each by 2 to 8 single pixels: on origin/main they are the pale dust (235, 225, 205) that the false clunk threw up at a slow carrier's two ends in the picture's one step, on the branch the carrier or the water under them. Item 1's mend, not the body: no picture differs anywhere else (`~/.cache/claude-scratch-larshansen/o71/walk/`, `bin/walkdiff.py`) |
| Cost a frame | Rectangles a frame (`tools/glance/perf.ts`, ten places where something changed: Langkaia's rafts, Akerselva's logs, Bygdøy's rafts, Stortinget's trains, Holmenkollen, the map at a first visit and with every rune, the encore; both builds, 390 x 844 and 844 x 390): the same at seven places, 20 to 24 fewer by Langkaia's drifting raft and Akerselva's logs (the false clunk's dust gone), two images fewer on the map with every rune; the map's control is an element of the page, not drawn. Nothing costs more |
| The viking suite's time | Alone, the same hour, in turn: origin/main 219.1, 218.7 and 216.4 s (597 tests); the branch as handed back 243.4 and 239.6 s (635 tests): 23.4 s more on the means (the snappy body's scripted clears and feather ways, and the three levels' run files: the run files' test alone 20.7 s, the snappy routes' 32 tests 3.4 s, both in the suite beside its other work). With both bodies' proofs in it the branch took 357.2 s (667 tests), 138 s more: so the classic body's proofs are a check of their own (the playbook) and the suite keeps three levels' classic run files byte for byte (`game/runfiles.test.ts`) |
| Reach and dead ends | Both bodies, every level: `levels.md`, section 1 |
| The page of every figure | 219 files from each checkout, every one byte-identical |
| LEVELS.html | Four of 23 pictures changed (the line map's: the control, nothing else); 19 byte-identical; the words kept true (the map's caption, the physics row) |
| The targets census | `tools/words.ts --what=targets` (the map at a first visit and with every rune, the story's card; five sizes, both languages, with and without a notch) on origin/main's build and the branch's: the same 108 faults on both (the bar's links and the sound answering partly under the bar: there on origin/main as they are, not this order's), none naming the control |
| for-lars.md's addresses | `tools/links.ts` against the branch's build (the maze's on 5185): 90 of 90 addresses came up as named, the four new ones with the body they name (`judge` asks it) |
| Tests changed, and why | Added: `packages/pixelkit/src/snappy.test.ts` (new), `apps/viking/src/game/hand.test.ts` (new), `game/runfiles.test.ts` (new), a test each in `render/feel.test.ts` (the clunk; it fails on the old code), `game/progress.test.ts` (times by body) and `tools/links.test.ts` (the `feel` parameter). Changed: `levels/levels.test.ts`'s reach tests take a body (`REACH`; their names begin with it, `snappy:` or `classic:`), and the suite proves the snappy body's (the classic body's moved to the playbook's check, for the suite's time); its scripted clear and feather tests have a snappy twin each, with the four classic-timed routes named (`SNAPPY_ROUTES`, `SNAPPY_GOLD`); `opts` takes a body. No test of the kit, the landing or the maze was touched, and none reads `MOVE` or `JUMP` that had to be given the classic body |
