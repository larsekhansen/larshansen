# Order 94: the hero in motion

Written 14 December 2026 by the lead session, after order 93 (the mix, heard through). This order covers the aspect map's V6
(animation and effects: 3 of a target 4, weight 3) and a piece of P5 (feedback and juice: 3 of a target 4, weight 3).

Lars on Silksong: "its art is soooo fucking good". Much of that is how the hero moves: a run where every footfall lands, a take-off
that gathers, a landing that gives, a turn that plants a heel. Ours runs on 4 frames, leaves the ground with no gathering, and turns
on the spot in a step. The skid, the rising stretch and the landing dip were drawn in orders 73 and 83. The shake that sells a stomp is
a fixed offset held for 6 steps that stops dead.

## Why

- **G44** (V6.1; impact 2, effort M; #329): the run is 4 frames and the jump has no anticipation. The state file says "lean
  against the 6 to 8 the 5-anchor asks", and there is no standing turn.
- **G19** (P5.2; impact 2, effort S; #330): the shake is a fixed 1 to 3 px offset with no decay
  (`apps/viking/src/render/feel.ts`, `jolt`: the same offset for 6 steps, then nothing).

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and V2, V6, P3 and P5 in `model.md` and `state.md`;
  - ADRs 0002, 0059, 0065 and 0074 (order 92: nothing may delay a press), and the records of orders 73 and 83 (the motion table, a
    lost life);
  - `apps/viking/tools/review/o73/` (the strips, and how they are made).
- **Then the code:**
  - the viking game's `alive/him.ts` (`MOTION`, `lean`, `SKID`, `STRETCH`, `dip`) and `him.test.ts`;
  - `render/feel.ts` (`moving`, `jolt`, `hold`);
  - `game/newest.ts` (order 92's drawing rule);
  - the kit's `him.ts` and `himviews.ts`, which are shared with the front page.
- **Branch.** The lead has made `motion` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o94/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page draws its own hero from the kit. Its 28 pictures stay byte-identical, so the new frames are the viking page's own.
- **Keep it lean.** This order is drawing and one small rule of the picture. No tool rebuilds, and no long measuring runs beyond what
  the measures below need.

## The rules that cannot bend

- **Nothing delays a press.** A pose is the picture's, never the rules'. He leaves the ground on the step the jump is taken, as order
  92 made it, and every run file (classic, snappy, snappy's own routes) and the maze stay byte-identical. A take-off pose may be shown
  only on a step where he is already rising.
- **The feet land.** In the run, a foot in contact with the ground does not slide against it by more than half an art pixel a step at
  any speed he runs (the snappy body's run, a walk from the pad, a slope, ice excepted). Measure it per frame, and hold it by a test.
- **One grid.** Every frame is whole art pixels in the role colours (ADR 0039). No smoothing, no scaled sprites: a squash or a
  stretch is a drawn frame, not a scale.
- **Readable at speed.** On the iPhone upright he is about 19 CSS px tall: every new pose must read as what it is at that size. Look at
  it there, not only at 4x.
- **The first script** stays under 59,700 bytes gzipped (59,398 now). If the frames do not fit, they load with feel's file, and he
  runs on the old 4 until it comes. Say which.

## 1. A run of 6 to 8 frames

Draw a run cycle of 6 to 8 frames for the snappy body: contact, down, pass and up for each foot, with the arms, the cape and the
pompom following through a frame behind the body.
- **The frame advances by the ground he covers, not by time,** so a walk from the pad and a full run both plant their feet. Say the
  stride's length in art px.
- **A walk** (under about half his run) may use the same frames, or a calmer cycle of its own. Say which, and why.
- Keep the lean of order 73.
- The classic body is unchanged, unless the same frames fit it with no rule changed. Say what you chose.

## 2. A take-off, a landing, a turn

- **Take-off:** the first step he rises shows a stretched gather (legs extending, arms up), then the rising stretch of order 73. No
  pose before the press is taken.
- **Landing:** the dip of order 73, and from a fall of more than about 3 tiles the deeper one, held a step longer. Check they read at
  phone size.
- **A standing turn:** facing the other way from a stand, one step of a turned-shoulder frame before the new facing's stand.
- **A turn at a run:** the skid of order 73 stays as it is.
- **An idle:** if he has none, a slow breath (a 1-pixel rise of the chest or the cape every second or so) after a moment standing.
  Never while a threat is near, if that is measurable. Say what you found and did.

## 3. A shake that decays (G19)

Replace `jolt`'s fixed offset with a shake that starts at its amplitude and decays to nothing over 6 to 10 steps:
- in the direction of the blow (a stomp down, a hurt away from what hit him, a boss's slam down, the troll's club where it lands);
- never moving the bar or the pad;
- off under reduced motion, as now;
- capped, so two blows at once never add past the larger.

Plot each kind's offset over its steps in after.md.

## Pictures, and looking at them

- **Strips** at 4x and at the iPhone's size:
  - the run cycle, before and after, on flat ground, a slope and the pad's walk;
  - a hop and a full jump;
  - a long fall's landing;
  - a standing turn;
  - the idle, if made.
- **Foot slide:** a picture of the feet's contact points over a stride.
- **The game:** three places, the iPhone upright, before and after, with him mid-run.

Look at every strip. Does the run read as running at 19 CSS px? Does any frame pop?

## Docs, in the same change

- **ADR 0076** (the hero in motion): the cycle, the poses, the foot rule, the shake. Add its row in `docs/adr/README.md`, and amend 0065
  or 0059 where they change.
- **DESIGN.md:** the motion table, extended.
- **HANDOVER:** a section for order 94.
- **The handbook:**
  - start-here, roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: where to watch him run, turn and land; the shake; a switch to compare (`?debug&motion=0` or similar).
- **`apps/viking/tools/review/o94/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your scores for V6 (V6.1) and P5 (P5.2, P5.3), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - every run file (classic, snappy, snappy's own routes) and the maze, byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why. Only his pose and the shake may differ.
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. The run cycle with its foot test.
2. The shake.
3. The take-off and the landings.
4. The standing turn.
5. The idle.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The frames:** how many, their names, the stride, the foot slide per frame before and after.
3. **The shake:** each kind's plot.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o94/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Does he run like a runner? Does the shake feel heavy or busy?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
