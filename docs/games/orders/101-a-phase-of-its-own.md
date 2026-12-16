# Order 101: a phase of its own

Written 16 December 2026 by the lead session, after order 100 (the way through). This order covers the aspect map's S2 (level design
and spaces: 3 of a target 4, weight 3), its sub-aspect S2.6: the waits (G27, #354). It is order 100's item 1 again, with the tool order
100 found missing.

Order 100 built shorter rides at Stortinget, Ekeberg and Slottet. Each met the 3 s rule on both bodies' routes. Each was put back,
because the sloppy player's difficulty moved far past Lars's bound:
- Slottet: hearts a run +160 % with the classic body, +72 % with the snappy on its own routes;
- Stortinget: -26 % and +41 %;
- Ekeberg: -15 % and -24 %, clears 77 to 69.

The cause (ADR 0082, point 2) is one: a shorter ride brings him to every timed thing after it in another phase of its beat. A ride's
end also synchronises every sloppy run, so the phase he meets next is the same for all of them. Give the things after a ride the phase
they had when he came before, and the level after the ride is what it was. Only he gets there sooner.

Flyers, throwers and jumpers have `offset` (`EnemyDef.offset`, steps added to their clock). Walkers do not: a walker's patrol is
stepped from the level's start. Neither do some timed rules.

## Why

- **G27** (S2.6; impact 2, effort S; #354): eight levels spend a quarter or more of a clear standing still, most of it on rides. The
  waits over 3 s outside a boss's fight are measured per level and body in `apps/viking/tools/review/o100/before.md`. The worst:
  - Stortinget's tunnel, 8.2 s;
  - Ekeberg's trestle, 7.9 s;
  - Bygdøy's boat, 5.8 s, and its quay, 5.3 s;
  - Slottet's pond, 4.5 s, and its dig, 4.1 s.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - S2 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0008 (the promise), 0020 (waiting is not length), 0055 (difficulty follows the place) and **0082 (order 100: read all of it)**;
  - `apps/viking/tools/review/o100/` (`before.md`, `after.md`);
  - the head of `apps/viking/tools/review/o34/thematic.md`: Lars said to leave every level's difficulty as it is.
- **Then the code and order 100's patch:**
  - `~/.cache/claude-scratch-larshansen/o100/work/item1-tried.patch` (the three cuts, and the kit's per-leg speed `legs` for a path
    carrier) and `stortinget-tried.patch`. Start from them; do not build the cuts again from nothing.
  - `src/game/enemies.ts` (`clock`, `offset`, the walkers' patrol), `src/game/play.ts`, and each level's timed rules;
  - `tools/review/waits.ts`, `standing.ts`, `rhythm.ts`, `sloppy.ts`, and the run files.
- **Branch.** The lead has made `phase` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` or `pgrep -f` plus kill with a pattern that matches your
    own shell's command line: order 100's builder killed its own shell that way. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o101/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. A kit change (`legs`) is opt-in and leaves the front page alone.
- **Your context is limited.** The last four builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short.
  - The sloppy player is your measure for every cut. Run it on the one level you are changing (both bodies, and the snappy body's own
    routes), not on all of them, until the code is final.
  - Copy order 100's measures chain (`~/.cache/claude-scratch-larshansen/o100/bin/` if it is there, else o99's) and start it the moment
    the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Difficulty stays where Lars left it.** For each level and body, the sloppy player's hearts a run may move by at most 15 % against
  origin/main's run files, and its clears by at most 5 of 120. A level that moves more is put back and named.
- **ADR 0008's promise holds:** a threat is visible a second before it can reach him, never on a blind landing, never at a flag or
  bench. `levels.test.ts`'s rules stay green. The reach search still finds no dead end, and every secret is still reachable.
- **A level keeps its idea** (ADR 0082, point 1): a carrier that is the level's rule stays the rule.
- **Boss fights are not touched.**
- **Nothing delays a press.**
- **The first script** stays at most 58,500 bytes gzipped (58,449 now).
- **The maze is byte-identical.**

## 1. A phase for everything that keeps time

1. Give every enemy a phase: `offset` reaches walkers too. A walker with an offset of n starts where its patrol would be after n steps,
   going the way it would then go. Do the same for each timed rule or carrier a cut needs (a gust, a banner, a train, a bell) that has
   no phase of its own yet.
2. **Proof:** with every new phase at 0, all 51 run files are byte-identical to origin/main's, and so are the suites and order 51's walk.
   Commit this alone before any cut.

## 2. The cuts again, re-phased

For each level:
1. Apply order 100's cut.
2. Measure Δ, the steps the ride now saves on the perfect route.
3. Give every timed thing he meets after the ride a phase that puts it where it was when he came before: usually +Δ, the same for all of
   them. Check by the perfect route that he meets each in the same phase as before (a table: thing, step met before and after, phase
   met before and after).
4. Run the sloppy player on that level, both bodies and the snappy body's own routes, against origin/main's files.
5. Keep the cut only within the bounds.

In this order:
1. Stortinget's tunnel, express and local.
2. Ekeberg's trestle.
3. Slottet's pond and dig.
4. Bygdøy's boat and quay. Order 100 did not try these; cut them by the same means.

If a level's cut still moves difficulty past the bound with the phases right, put it back. Write down which things after it moved, and
by how many hurts. That is for the lead and Lars.

## Pictures, and looking at them

- **Each changed ride:** its start, middle and end, before and after, upright and on its side, at an iPhone's size.
- **The first thing he meets after each ride:** before and after, in the step he comes to it. It should look the same.

## Docs, in the same change

- **ADR 0083** (a phase of its own), amending 0082. Add its row in `docs/adr/README.md`.
- **DESIGN.md:** the rule that a cut keeps the phase of what follows, and the waits table brought up to date.
- **HANDOVER:** a section for order 101.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: each changed ride, to try.
- **`apps/viking/tools/review/o101/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your score for S2 (S2.6), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Run files:**
  - changed only at the levels whose ride changed, counted per level and body, every route clearing;
  - hearts a run and clears for every level and body within the bounds above;
  - the maze byte-identical.
- **Unchanged:**
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. Item 1 and its proof.
2. Stortinget.
3. Ekeberg.
4. Slottet.
5. Bygdøy.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done.

## Hand back

1. **Each item and level:** done, partly or not, and why.
2. **The proof:** run files, suites and walk with every phase at 0.
3. **The waits:** per changed level and body, standing share and waits over 3 s, before and after.
4. **The phases:** per changed level, Δ, and the things re-phased, met in the same phase or not.
5. **Difficulty:** hearts a run and clears per level and body, before and after, against the bounds.
6. **The measures:** tests, tsc, sizes, the front page, run files, maze, the walk, the links, suite time and frame time; which did not
   finish.
7. **Pictures** under `~/.cache/claude-scratch-larshansen/o101/shots/`, with the first five to look at.
8. **For Lars:** what only a person can judge. Does each ride now feel short and still like its place (is the tunnel's train too fast)?
9. **Undo:** every change in one line.
10. **Departures, doubts, and found and not fixed:** one line each, with where.
11. **The branch and commits.** Say what of yours is still running, if anything.
