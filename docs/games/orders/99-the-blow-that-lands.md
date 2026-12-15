# Order 99: the blow that lands

Written 15 December 2026 by the lead session, after order 98 (room, and the raft). This order covers:
- the aspect map's V6 (animation: 3.5 of a target 4, weight 3), its sub-aspect V6.4, the bosses;
- P4 (combat, enemies and bosses: 3 of a target 4, weight 2), its sub-aspect P4.2, a fair hurt.

Silksong's fights are its peaks. Every blow lands on the boss's body: it flinches, it flashes, it staggers. When it is beaten, it goes
in a sequence you remember. Order 77 set our bosses turning with their weight and looked at each as he hits it. Still, a boss answers a
stomp with the enemies' machinery: a flash and a hold, no frame of its own (G45). Its end is a few frames. And the hero is hurt by any
pixel of his drawn body: a walker's edge that brushes his elbow costs a heart (G58), where the genre's standard is a hurt area smaller
than the drawing.

## Why

- **G45** (V6.4; impact 2, effort M; #349): bosses are animated with the enemies' machinery (order 77, since merged, gave them turns). The first step: give each boss a
  hit reaction and a beaten sequence of 6 or more frames.
- **G58** (P4.2; impact 2, effort S; #350): his hurt area is his full body. The first step: shrink it by 2 px each side and 3 px
  at the top, the stomp and ground boxes unchanged, and run the scripted players again.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and V6 and P4 in `model.md` and `state.md`;
  - ADRs 0008 (the promise), 0017 (Game over at a boss), 0059, 0074 (the cancel table) and 0076 (the hero in motion);
  - the records of orders 77 (the bosses in motion), 83 (a lost life) and 95 (every fight in view).
- **Then the code:**
  - the three bosses' levels (`levels/nordmarka.ts` and the plough's and serpent's) and the encore's Loki;
  - `render/feel.ts` where it draws a boss hit and a boss beaten, and `SHAKES` (order 94);
  - `game/play.ts` and the kit's `config.ts` (his boxes: his 10 x 14 body is read from the kit's config, which the front page shares), `game/enemies.ts`, and the scripted players.
- **Branch.** The lead has made `blow` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o99/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. His hurt area changes on the viking page only.
- **Your context is limited.** The last two builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short.
  - Copy order 98's measures chain (`~/.cache/claude-scratch-larshansen/o98/bin/`) and start it the moment the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Item 1 is drawing.** The bosses' reactions and ends change no box, speed, timing or rule. No run file changes for it.
- **Item 2 is the one rule change.**
  - His hurt area shrinks; his stomp box and ground box do not.
  - Run files change where a hit no longer lands. Name the count per level and body, and show that every route still clears.
  - ADR 0008's promise (a threat visible a second before it can reach him) still holds.
  - The maze is byte-identical.
- **Nothing delays a press.** A boss's flinch never holds him.
- **The first script** stays at most 58,500 bytes gzipped. The new frames load with feel's or the levels' files.

## 1. The bosses feel the blow (G45)

For each boss (the troll, the plough, the serpent, and Loki in the encore):
- **A hit reaction** of its own, 2 to 4 frames: the body recoils from where the blow landed, a flash in its own colours (not the
  enemies' white), and a beat of stagger before its next tell. Use the decaying shake of order 94 where it fits. Reduced motion keeps the
  flash and drops the shake.
- **A beaten sequence** of 6 or more frames, telling how it goes:
  - the troll turning to stone limb by limb (with its club, as order 95 left it);
  - the plough stalling, its blade dropping, its lights going out;
  - the serpent sinking as its words say;
  - Loki in the way the encore's story ends.
  - Give each its sound's beat (order 93's sting) where it already has one. No new sound.
- **Read at phone size.** Look at every frame upright on an iPhone.

## 2. A fair hurt (G58)

Shrink his hurt area: 2 px each side and 3 px at the top to start. Then measure, with both bodies:
- the sloppy player's clears and hearts per run before and after, per level;
- the runs that now pass where an edge brushed him.

If 2 and 3 make a level too easy by the scripted players (hearts per run down by more than a third), say so and propose a smaller
shrink rather than tuning the level. Write the hurt area in DESIGN.md beside the stomp box.

## Pictures, and looking at them

- **Each boss:** its hit reaction and its beaten sequence, strips at 4x and at iPhone size, before and after.
- **His hurt area:** drawn over him (`?debug&box`) beside a walker's edge, before and after.

## Docs, in the same change

- **ADR 0081** (the blow that lands). Add its row in `docs/adr/README.md`, and amend 0008 where the hurt area is written.
- **DESIGN.md:** the boxes, and the bosses' states.
- **HANDOVER:** a section for order 99.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: each boss's blow and end to watch, with a switch to compare (`?debug&blow=0` or similar).
- **`apps/viking/tools/review/o99/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your scores for V6 (V6.4) and P4 (P4.2), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Run files:**
  - changed only by item 2, counted per level and body, every route clearing;
  - the maze byte-identical.
- **Unchanged:**
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places and in each
  boss's fight.

## If you cannot do all of it

In this order:
1. Item 1 for the troll and the plough.
2. Item 2, the hurt area.
3. Item 1 for the serpent and Loki.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The bosses:** frames per state before and after, per boss.
3. **The hurt area:** the box before and after; clears, hearts per run and changed run files per level and body.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, the links, suite time and frame time;
   which did not finish.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o99/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Does a blow on a boss feel heavy? Is the hurt fair?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
