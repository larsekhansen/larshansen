# Order 98: room, and the raft

Written 15 December 2026 by the lead session, after order 97 (under the thumbs). This is a short round:
- a rule fault order 97 found;
- room in the first script, so later rounds can change it at all;
- the controls' loose ends that need that room.

It covers the aspect map's T1 (performance and loading), P3 (movement and physics) and P1 (controls).

A dash that ends a pixel inside a bobbing raft drops him through it, with both bodies (#341). Langkaia is the first level, and its
sauna rafts bob, so a new player meets this early. Order 97 left the viking page's first script at 59,689 bytes gzipped, 11 under the
line the order set (59,700; ADR 0035's limit is 60,000). Because there was no room, the mirrored layout's switch could not go on the
pause card (#342). Order 97 also left loose ends (#343).

## Why

- **#341:** a dash that ends a pixel inside a bobbing raft falls through it.
- **#342:** the first script has 11 bytes left, and the mirrored layout is not on the pause card.
- **#154:** order 42 named the next things to move out of the first script: the maze's glue and the bubbles' placing.
- **#343:**
  - a window blur leaves the gamepad's record stale;
  - the shield's card, the door hints and the signs' touch lines follow the screen, not the device;
  - on its side the map's Feel and Walk controls have no test keeping them clear of the boards.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - ADRs 0035 (the first script), 0074 (nothing delays a press; the cancel table) and 0079 (order 97);
  - the records of orders 42 and 97;
  - the four issues above.
- **Then the code:**
  - the viking game's `main.ts` (what the first script holds), `game/play.ts` (the dash's end, `standing`), `game/locks.test.ts`;
  - the kit's `assist.ts` (order 97's `deck`) and `input.ts` (`clear`), which are shared with the front page;
  - `levels/langkaia.ts` (the rafts).
- **Branch.** The lead has made `room` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o98/`.
  - Order 97's measures script (`~/.cache/claude-scratch-larshansen/o97/bin/measures97.sh`) runs every measure in one go, about two
    hours. Copy it, start it as soon as the code is final, and leave time for it: the last round had to hand back before it finished.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. Any change in the kit is opt-in or scoped to the viking page.
- **Keep it lean.** No tool rebuilds.

## The rules that cannot bend

- **Room changes nothing a player sees.** Moving code out of the first script changes when it loads, not what it does. Order 51's walk
  stays byte-identical for item 1 alone.
- **The raft's fix is a rule change, and the only one.**
  - Run files may change only where a dash ends inside moving ground. Name each changed file, say why, and show that every route still
    clears.
  - The maze stays byte-identical.
- **The cancel table holds,** by `game/locks.test.ts`.
- **The first script** ends at most 58,500 bytes gzipped (59,689 now), leaving at least 1,200 bytes of room.

## 1. Room in the first script (#342, #154)

Move what the first page does not need at once into files that load after it, as order 42 did. Start with the maze's glue and the
bubbles' placing (#154), and anything else the build's own map shows is used only later. The first script must end at most 58,500
bytes gzipped.
- List what moved, with its size, in after.md.
- Nothing a player sees changes, and no frame waits on a moved file where it did not before. Say how you checked.

## 2. The raft (#341)

A dash that ends with him overlapping moving ground by a pixel or two settles him onto it, with both bodies, as a dash that ends over
still ground does. Find the fault in the dash's end (`game/play.ts`), fix it there, and test it on Langkaia's bobbing rafts and the
drifting ones, at each phase of the bob.

## 3. The mirrored layout on the pause card (#342)

With the room from item 1, put the mirrored layout's switch on the pause card next to the others. It is remembered with the map's, in
both languages, upright and on its side.

## 4. The thumbs' loose ends (#343)

1. **A window blur:** it clears the kit's record of what the gamepad held, so a button held through a blur works when the window comes
   back. The front page stays byte-identical.
2. **Words that name a control** follow the last device used, as the help line now does: the shield's card, the door hints and the
   signs' touch lines.
3. **On its side:** a test keeps the map's Feel and Walk controls clear of the boards.

## Docs, in the same change

- **ADR 0080** (room, and the raft). Add its row in `docs/adr/README.md`, and amend 0035 and 0079 where they change.
- **DESIGN.md:** the dash's end, if its rule is written there.
- **HANDOVER:** a section for order 98.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the raft to try, and the pause card's new switch.
- **`apps/viking/tools/review/o98/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your scores for T1, P3 and P1 if they move, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Run files:**
  - classic and the maze byte-identical, unless the raft's fix changes a classic run; then name it;
  - snappy changed only where a dash ends inside moving ground, each named, every route still clearing.
- **Unchanged:**
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run, and every for-lars address comes up as named. Run the whole list, not only `--form`.
- **Time:** frame time within 2 % at the heaviest places; time to first frame on the Pi no slower than now.

## If you cannot do all of it

In this order:
1. Item 2, the raft.
2. Item 1, the room.
3. Item 3, the pause card's switch.
4. Item 4, the loose ends.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The first script:** before and after, and what moved where, with sizes.
3. **The raft:** the fault, the fix, and the run files that changed.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, the links, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o98/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
