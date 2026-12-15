# Order 97: under the thumbs

Written 15 December 2026 by the lead session, after order 96 (a sky never empty). This order covers the aspect map's P1 (controls and
input: 3 of a target 4, weight 3), and the controls' loose ends from the backlog.

Lars plays on an iPhone. Silksong's controls are the bar he named: the hero does what the thumb meant, at once, every time. Order 87
let the move pad keep a thumb that drifts up to 128 px off it, but left and right are still read against the pad's own middle. A thumb
that has drifted 60 px past the pad's right end must slide back 148 px to turn him left (#297). The pad's "Go in" is set on two lines
in its square button, a tall, cramped stack on a phone on its side (#318, item 2). A shield tapped in the air is dropped, though a dash
pressed early is kept (#208). A jump pressed in a dash fires a step late on moving ground (#202). A gamepad pulled mid-hold leaves its
actions held (#294). There is no mirrored layout for a left-handed player (#295).

## Why

- **#297:**
  1. Left and right are read against the pad's fixed middle, not against where the thumb is.
  2. The kit's `.pad` rules reach the viking page and are overridden there.
- **#318, item 2:** "Go in" is set on two lines.
- **#208:** a shield tapped in the air is not kept.
- **#202:** a jump kept through a dash comes a step late on moving ground.
- **#294 (G17):** a gamepad pulled mid-hold leaves held actions stuck, and the prompts do not follow the last device used.
- **#295 (G15):** no mirrored layout.
- **#212:** on a phone on its side with touch, a card hides the timer, hearts and coins.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and P1 and P2 in `model.md` and `state.md`;
  - ADRs 0024, 0069, 0073 and 0074, and the records of orders 78, 85, 87 and 92;
  - the seven issues above.
- **Then the code:**
  - the viking game's `render/pad.ts` (`SLACK`, `DEAD`) and `pad.test.ts`;
  - `game/shield.ts`, `game/play.ts` (`standing`, the buffers of order 78), `game/locks.test.ts` (the cancel table);
  - `render/barmodel.ts`, `render/lettering.ts`;
  - the kit's `input.ts` and `chrome.css`, which are shared with the front page.
- **Branch.** The lead has made `thumbs` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o97/`.
  - `links.ts` is over its 20-minute limit. Raise the limit in the tool (or let it take a `--part`), so one run covers the list.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. Any change in the kit is opt-in or scoped to the viking page.
- **Keep it lean.** No tool rebuilds, and no measuring runs beyond what the measures below need. Run the full measures once, at the
  end.

## The rules that cannot bend

- **The pad's changes are input, not rules.** The move pad's middle, its slack and the mirrored layout change which keys the page
  presses. They change no rule, so every run file stays byte-identical.
- **Rule changes, if any, are named and few.**
  - Items 3 and 4 (the shield and the jump through a dash) are rule changes.
  - Run files may change only where a run presses those things. Say which files changed, why, and that every route still clears.
  - The classic body and the maze are unchanged.
- **The cancel table holds.** Every row of DESIGN.md's cancel table still holds, by `game/locks.test.ts`. Add rows for what changes.
- **Nothing delays a press** (ADR 0074).
- **The first script** stays under 59,700 bytes gzipped (59,437 now).

## 1. The pad follows the thumb (#297)

Left and right are read against where the thumb is, not the pad's fixed middle:
- a thumb that has drifted turns him the other way after a slide of the dead zone and a little, not across the whole pad;
- a thumb that comes back to rest never flickers between left and right;
- the slack of order 87 stays.

Choose the rule (a middle that trails the thumb by the dead zone, or the turn read against where the thumb last held the other way),
write it in DESIGN.md, and test it as `pad.test.ts` tests the slack: a thumb's path in, the presses out. Give the slide needed to turn
from 0, 30, 60 and 128 px of drift, before and after.

Also (#297, item 2): scope the kit's `.pad` rules so they no longer reach the viking page. The front page stays byte-identical.

## 2. Go in on one line (#318, item 2)

The pad's "Go in" sits on one line in its button, upright and on its side, in both languages ("Gå inn"). Use a smaller cell for that
button only, or a wider button, keeping the pad's touch targets at least as large as now. Look at it on the three phones, both ways up.

## 3. A shield tapped in the air (#208)

A shield pressed in the air within the same window a dash pressed early is kept (order 78) is kept, and raised on landing if still held,
or for its least time if only tapped. Say which, and add its row to the cancel table.

## 4. A jump through a dash on moving ground (#202)

A jump pressed in a dash fires on the step the dash ends, on moving ground as on still ground: `standing` counts the carrier.

## 5. A gamepad pulled (#294, G17)

- **Release:** when no pad is found, every action the pad held is released.
- **Prompts:** the help line's words follow the last device used (keys, touch or pad), switched live.

## 6. A mirrored layout (#295, G15)

A switch on the map, and on the pause card if it fits, for the pad on the right and the buttons on the left. It is remembered like the
other switches, and works on its side and upright. The pad and its slack work the same mirrored.

## 7. The bar on its side under a card (#212)

During a card on a phone on its side with touch, the bar keeps the timer, the hearts and the coins, or say why it cannot.

## Pictures, and looking at them

- **The pad, upright and on its side**, on the three phones, before and after, with "Go in" and its Norwegian.
- **A thumb's path** across the pad drawn over it, with where each press turned him: before and after.
- **The mirrored layout**, upright and on its side.
- **The bar on its side under a card**, before and after.

## Docs, in the same change

- **ADR 0079** (under the thumbs). Add its row in `docs/adr/README.md`, and amend 0069 and 0074 where they change.
- **DESIGN.md:** the pad's rule, and the cancel table's new rows.
- **HANDOVER:** a section for order 97.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: what to try with a thumb, with a switch to compare (`?debug&thumb=0` or similar).
- **`apps/viking/tools/review/o97/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your score for P1 (P1.1, P1.4, P1.5, P1.8), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Run files:**
  - classic and the maze byte-identical;
  - snappy's changed only where items 3 and 4 say, each named, every route still clearing.
- **Unchanged:**
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. Item 1, the pad follows the thumb.
2. Item 2, "Go in" on one line.
3. Items 3 and 4, the shield and the jump.
4. Item 5, the gamepad.
5. Item 7, the bar.
6. Item 6, the mirrored layout.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The pad:** the slide to turn from each drift, before and after; the rule chosen.
3. **Run files:** which changed, and why.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o97/shots/`, with the first five to look at.
6. **For Lars:** what only a thumb can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
