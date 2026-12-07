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
<!-- TARGETS -->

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
review README, `o71/`. LEVELS.html: <!-- PICTURES -->. The page of every figure (`tools/figures.ts`, into
`~/.cache/claude-scratch-larshansen/o71/figures/`, and origin/main's into `figures-main/`): 219 files each, every one byte-identical; no
sheet changed and none is new (his frames are as they were).

## Measures

<!-- MEASURES -->
