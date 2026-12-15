# Order 95: every fight in view

Written 15 December 2026 by the lead session, after order 94 (the hero in motion). This order covers the aspect map's V4
(readability and visual hierarchy: 3 of a target 4, weight 3), and the bosses' loose ends from the backlog.

Lars plays on an iPhone. Silksong's fights are where its craft shows most, and every one of them keeps the boss in sight. In ours, on
an upright phone, the troll is wholly in view only 71 to 74 % of its fight and the plough 59 to 62 % (#275): for about a third of the
plough's fight its tells are off the screen. On a phone on its side, the plough stands under the Jump and Dash buttons for a third of
its fight (#265). Away from the bosses, the camera's lean toward threats puts him within 16 px of the view's side in 5 to 9 % of
steps (#274). This order makes the fights readable on the phones the game is played on, and closes the bosses' small visual faults
left since order 77.

## Why

- **#275:** upright, the troll and the plough are wholly in view for less of their fights at the new scale (ADR 0066).
- **#265:** on its side, the plough stands under the Jump and Dash buttons in a third of its fight.
- **#274:** the camera's lean toward threats puts him at the view's side in 5 to 9 % of steps, and `dangerOf` counts his full run
  toward a thing he only faces.
- **#149:** Frognerseteren's dragon heads go behind the bar on a phone on its side.
- **#162, #161, #163:**
  - the troll's club vanishes in one step when the troll turns to stone;
  - the beaten serpent's gold burst sits 66 px above its head;
  - the serpent's spit goes a step sooner than other thrown things.
- **#332, item 1:** standing still on a belt never counts as standing, so he never breathes there.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and V4 in `model.md` and `state.md`;
  - ADRs 0008, 0017, 0019, 0065, 0066 and 0076, and the records of orders 77, 83 and 84 (the bosses, the moments, the upright
    scale);
  - the seven issues above.
- **Then the code:**
  - the viking game's `alive/arena.ts` (`framedX`), `alive/lead.ts` (`threats`, `dangerOf`), `alive/upright.ts`;
  - `game/frame.test.ts` (the promise walk, `SHORT`);
  - the three bosses' levels (`levels/nordmarka.ts` and the plough's and serpent's), and the encore's Loki;
  - `render/feel.ts` where it draws a beaten boss.
- **Branch.** The lead has made `fights` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o95/`.
  - The measures script carried from round to round leaks previews on 5186 and 5187 (#332, item 7). Fix your copy first.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical.
- **Keep it lean.** No tool rebuilds, and no measuring runs beyond what the measures below need. Run the full measures once, at the
  end.

## The rules that cannot bend

- **The camera is the picture's.** Every run file (classic, snappy, snappy's own routes) and the maze stay byte-identical.
  - If any rule reads the camera (an enemy that wakes when in view, a thrower that waits for the edge), find it first and say so.
  - If a framing change would change a run, stop that change and report it instead.
- **ADR 0008's promise holds.** An enemy is visible for a second before it can reach him. Count the promise walk's faults before and
  after; they must not rise on any view.
- **He never leaves his room.** A fight's framing may lean toward the boss, but he stays wholly in view, and away from the side by the
  margin the lead already keeps.
- **No jolts.** A new target is eased to, never jumped to. Reduced motion as now.
- **The first script** stays under 59,700 bytes gzipped (59,398 now).

## 1. The bosses in view upright (#275)

On the three upright phones the game measures (and at 240), raise the share of each fight's steps where the boss is wholly in view:
- the troll and the plough to at least 90 % (from 71 to 74 and 59 to 62);
- the serpent and Loki no worse than now.

Ways, in the order to try:
- frame between him and the boss's body when the arena does not fit, rather than the arena's middle;
- pull the view down so the boss's body, not only its head, is in;
- if neither is enough, a narrower arena for one boss. That changes a level and its run files, so say why before doing it, and do it
  only if the first two fall short.

Measure what is thrown at him, too: a thrown thing in view a second before it can reach him, as the promise asks.

## 2. On its side, nothing under the thumbs (#265, #149)

- **Clear of the pad:** with the touch controls shown on a phone on its side, the boss's body and its tells are clear of the move
  pad's and the buttons' rectangles in at least 95 % of each fight's steps (the plough 68 % now).
- **The dragon heads:** Frognerseteren's dragon heads do not go behind the bar on a phone on its side.

## 3. Him at the side (#274)

- **Lean less:** the lean toward threats keeps his middle at least 16 art px from the view's side in at least 98 % of the routes'
  steps (from 90.8 to 95.1), without adding a single promise fault.
- **A threat he only faces:** `dangerOf` stops counting his full run toward a thing he only faces and does not move toward. Say what it
  counts now.

## 4. The bosses' loose ends (#162, #161, #163)

- **The troll's club:** it turns to stone with the troll and stays where it fell, or falls as stone. No vanishing in one step.
- **The serpent's gold burst:** it rises from where its head lay.
- **The serpent's spit:** drawn until the step it strikes, as order 76 made it for every other thrown thing.

## 5. The belt (#332, item 1)

Standing still on a belt counts as standing: drop `Math.abs(b.vx) <= 0.2` from `his.stood` in `render/feel.ts`'s `moving`, or say why
not. Check that order 94's foot rule and its tests still hold.

## Pictures, and looking at them

- **Each boss's fight, upright** (390 x 844), before and after: a strip of 8 moments, with the boss's rectangle outlined.
- **The plough on its side** (844 x 390), with the touch controls drawn, before and after.
- **Frognerseteren on its side**, at the dragon heads.
- **Stortinget's middle place upright**, standing still (the picture #274 names).
- **The troll's dawn, the serpent's end and its spit:** before and after, step by step.

Look at every picture. Is the boss's whole body in? Does the view swing?

## Docs, in the same change

- **ADR 0077** (every fight in view). Add its row in `docs/adr/README.md`, and amend 0065 and 0066 where they change.
- **DESIGN.md:** the camera's rules, as they now are.
- **HANDOVER:** a section for order 95.
- **The handbook:**
  - start-here, roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: each boss upright and on its side, with a switch to compare (`?debug&fight=0` or similar).
- **`apps/viking/tools/review/o95/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your score for V4 (V4.1, V4.4), with evidence. The lead moves the scores.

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
- **Order 51's walk:** say how many frames changed and why. Only the view's place and the bosses' drawn ends may differ.
- **The promise walk's faults:** before and after, on each view.
- **The fight shares:** wholly in view, and clear of the pad, before and after, per boss and per phone.
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. Item 1, the bosses in view upright.
2. Item 2, nothing under the thumbs.
3. Item 4, the bosses' loose ends.
4. Item 3, him at the side.
5. Item 5, the belt.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The shares:** wholly in view and clear of the pad, before and after, per boss and per phone; the promise faults; him at the side.
3. **Rules that read the camera:** any found.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o95/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Does the view swing too much in a fight?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
