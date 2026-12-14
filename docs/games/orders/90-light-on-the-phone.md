# Order 90: light on the phone

Written 14 December 2026 by the lead session, after order 89 (the arc in the hand). This order is the aspect map's T1, performance,
frame pacing and loading, at 2.5 of a target 4 (weight 3, priority 4.5, confidence low). P2, responsiveness, shares its loop.

Lars on Silksong: its controls are "godlike". A body that answers at once is wasted on a frame that comes late. The only phone report
we have is lag (ADR 0036, 15 November). Since then, orders 81, 86 and 88 have added depth canvases, moving air and copied crowns. Each
was measured on the Pi's software renderer, and none on a phone. The first script also has 21 bytes left under order 89's budget.

## Why

`state.md` T1 (the red team lowered it from 3 to 2.5):
- **G51** (T1.1; impact 3, effort S; #180): no frame time has ever been measured on a phone. The owner once saw lag.
- **G52** (T1.8; impact 2, effort M; #311): nothing lowers its cost on a weak phone.
- **G53** (T1.6; impact 1, effort S; #312): idle screens (the map, a card, the pause) draw at the full display rate. There is no
  wake lock while he plays.
- **#248:** upright frames grew about 11 % on the Pi after order 81; six depth canvases and the skirt's copies are the likely cost.
- **#206:** the frame-time readout cannot show a stall over 100 ms, because the loop clamps a frame to 100 ms.
- **#214:** the readout does not appear on stepped pages, so it has no picture and no test.
- **#199:** the loop's guard covers only a step and a draw.

Only Lars can close G51, by playing on his phone. This order makes that one tap: the game measures itself where it runs and says the
numbers plainly. It also makes the game cheaper everywhere it can be without looking worse.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and T1 and P2 in `model.md` and `state.md`;
  - ADR 0036 (drawn once and copied) and the ADRs on the loop, depth and the air (`docs/adr/README.md` names them);
  - `apps/viking/tools/review/o81/after.md`, and the cost notes on #248;
  - the code: the kit's `scene.ts` (`createLoop`), `stage.ts` and `loop.ts`; the viking game's `main.ts` (`openPage`, `farPass`), `debug.ts`
    (`frameTimes`, `?debug&perf`), `render/`, `alive/air.ts`, and `vite.config.ts` (the first script's budget).
- **Branch.** The lead has made `light` from origin/main with this order as its first commit. Commit as you go on it. Do not push, do not
  delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that
    matches your own shell. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o90/`.
  - Headless Firefox here fires no animation frames, so the game is stepped by hand. Frame time on the Pi is the software renderer's.
    It is a fair way to compare two builds measured in turn on a quiet machine, and says nothing about a phone's GPU.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands. The front page shares the
  kit's loop and stage. Its 28 pictures stay byte-identical, so anything new in the kit is opt-in.

## The rules that cannot bend

- **Nothing about play changes.** Every run file (classic, snappy, snappy's own routes) and the maze's runs and ghosts stay
  byte-identical. The fixed step and its interpolation stay as they are.
- **Cheaper must not look worse at full quality.** On a phone that keeps up, every picture is what it was. Order 51's walk and the
  level pictures are byte-identical at full quality, or each difference is named and is invisible at 1x (say how you know).
- **Lower quality is a ladder, not a cliff.** On a weak phone, the game steps down one rung at a time, measured, and steps back up when
  it can:
  - Rungs drop the least-noticed things first: the air, then the far layers' motion, then glows, then the depth canvases' count.
  - It never drops anything the role code needs (red hurts, pale blue moves, yellow stands, cyan uses), him, an enemy, a hazard, a
    word, or a sound.
- **First script:** it must end smaller than it starts (59,079 bytes gzipped now). Win back at least 400 bytes, so the next orders
  have room. Give each chunk's growth.

## 1. The game measures itself, and says it (G51)

- A frame-time record that runs for every player, costs nearly nothing, and is not shown unless asked: the 50th, 95th and 99th
  percentile, the worst frame, and the count of frames over 20 ms and over 33 ms, per level.
  - Unclamped: the readout sees a stall over 100 ms even though the loop still clamps its catch-up (#206).
- `?perf` (no `?debug` needed) shows it on screen, and works on stepped pages too (#214).
- A short "how did it run" card that Lars can open from the pause card on his phone. It shows:
  - the device's numbers for the levels he played this visit;
  - the screen size, pixel ratio and quality rung;
  - one button that copies them as plain text he can paste into an issue.

  Nothing is sent anywhere: no network, no analytics (ADR 0014).
- **For Lars**, in `for-lars.md`: play three named levels on his phone, open the card, copy, paste into #180. Two minutes.

## 2. Idle screens rest, and the screen stays awake in play (G53)

- **The map, a level card, the pause card and the broken card:** when nothing on them moves, draw nothing until something changes
  (a press, a resize, a sound toggle). Animated parts that must move (a blinking cursor, a waving flag) draw at a low rate.
  - Measure frames drawn per second on each, before and after.
- **Screen Wake Lock** while a level is played, released on pause, on the map, and when the page is hidden. Where the browser lacks it,
  nothing happens.

## 3. Cheaper frames (#248)

- Profile the heaviest upright frames on the Pi (order 81's places, the encore, Gamle Oslo by night, Holmenkollen), using `?debug&perf`
  per drawer.
- Find what costs most for what it shows, and make it cheaper without changing a pixel at full quality:
  - fewer `drawImage` calls (merge depth canvases that never move apart);
  - skip what is fully covered or off screen;
  - don't redraw static canvases;
  - set colour once per run of rectangles.
- **Target:** upright frames back to order 80's average on the Pi (about 39 ms), or say how near and why not.

## 4. The quality ladder (G52)

- Watch the frame record during play. If the 95th percentile over the last few seconds is over budget (say 20 ms at 60 Hz), step down
  one rung. If it is well under for long enough, step back up. Use hysteresis so it never flickers between rungs.
- The rungs, each measured for what it saves on the Pi:
  1. the air (order 86);
  2. the far layers' slow motion;
  3. glows and soft light;
  4. fewer depth canvases.

  Give each rung's saving.
- `?quality=0..4` forces a rung, so Lars can see each one and pictures can be taken of each. Show each rung's picture at three places.
- The rung in use shows on the "how did it run" card.

## 5. Bytes back, and the guard (#199)

- Move into a later chunk what the first script carries but the first scene does not need. Aim for 400 bytes or more back, and say what
  moved and what it costs the first scene (it must still show without waiting).
- **The loop's guard (#199):** an error in an event handler, a promise or a lazily loaded module shows the same "broken" card that a
  step's error does, instead of a dead page.

## Pictures and measures

- **Pictures** at 390 x 844 and on the iPhone side, at full quality, before and after, at the heaviest places. Each rung at three places.
  The `?perf` readout, and the "how did it run" card in both languages.
- **Frame time on the Pi,** both builds in turn on a quiet machine: the average and the 95th percentile at 85 places upright and on the
  side; frames per second on the idle screens.

## Docs, in the same change

- **ADR 0072:** the self-measure, the idle rest, the wake lock, the ladder and its rungs, the bytes moved. Its row in
  `docs/adr/README.md`.
- **HANDOVER:** a section for order 90.
- **The handbook:** start-here, roadmap ("In flight" while building), lessons, resources, and `for-lars.md` (the two-minute phone
  check, and `?quality` to compare).
- **`apps/viking/tools/review/o90/`:** `before.md`, `after.md`, and `aspects.md` with your scores for T1 (T1.1, T1.6, T1.8) and P2, with
  evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:** `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root;
  `bun run build` clean. Read the pass and fail counts.
- **First script:** smaller than 59,079 bytes gzipped, by 400 or more.
- **Unchanged:**
  - every run file, all three sets, and the maze;
  - the front page, 28 of 28;
  - `hear.ts --check`;
  - order 51's walk at full quality, byte-identical or each difference named.
- **links.ts** passes, and every for-lars address comes up as named.
- **Suite time:** the viking suite's time against `origin/main` the same hour adds no more than 15 s.

## If you cannot do all of it

In this order:
1. The self-measure and `?perf` (#206, #214).
2. The "how did it run" card.
3. Idle screens rest, and the wake lock.
4. Bytes back.
5. Cheaper frames.
6. The ladder.
7. The guard.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Frame time on the Pi,** before and after, upright and on the side (the average and the 95th percentile at 85 places), and the
   idle screens' frames per second.
3. **Each rung:** what it drops, what it saves, and its pictures.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time.
5. **The pictures** under `~/.cache/claude-scratch-larshansen/o90/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge, and the two-minute phone check.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
