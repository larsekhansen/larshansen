# Order 100: the way through

Written 15 December 2026 by the lead session, after order 99 (the blow that lands). This order covers:
- the aspect map's S2 (level design and spaces: 3 of a target 4, weight 3, confidence low), its sub-aspects S2.6 (waits), S2.2 (rhythm)
  and S2.7 (checkpoints). No order since the map was made has worked on S2;
- one bug a left-handed player meets: #347 (the mirrored pad lifts the view at three levels on a phone on its side).

Silksong keeps you moving. A ride is short, or it is a fight while it lasts; a wait is a choice, not a toll. Our levels make him stand
still too much. On the perfect route today (`tools/review/waits.ts`, run by the lead on origin/main `dad3697`), the share of a clear
spent standing still is:
- Rådhuset 38 %, Akerselva 36 %, Stortinget 36 %, Bygdøy 36 %, Nordmarka 34 % (the troll's fight), Slottet 33 %, Bjørvika 29 %, Ekeberg 26 %.

Waits over 3 s outside a boss's fight:
- Stortinget 4: 8.2 s riding through the tunnel, 5.3 s under the express, 3.5 s on it, 3.2 s for a local;
- Slottet 3: 4.5 s across the pond, 4.1 s across the second dig, 3.7 s for the school's banner;
- Bygdøy 3: 5.8 s on the boat's middle, 5.3 s for the ferry at the quay, 3.2 s on Fram's bow;
- Akerselva 2: 3.5 s to the big rock, 3.3 s for a bucket;
- Ekeberg 2: 7.9 s up the trestle, 4.2 s for the first gust to still;
- Rådhuset, Holmenkollen, Vigelandsparken and Bjørvika 1 each: 3.5 s at the pool's bell, 3.4 s on the chair, 3.4 s at the step's foot,
  3.5 s for the traverse's first hook.

Nobody has written down where a level's challenges come and where it rests (G26).

## Why

- **G27** (S2.6; impact 2, effort S; #354): over a third of three levels' routes was spent standing on carriers at order 13. It still is, at
  six levels. The first step: measure it again per level with today's routes and bodies, and cut any forced wait over 3 s.
- **G26** (S2.2; impact 2, effort M; #355): rhythm groups and rests are neither designed nor measured. The four-part brief (teach, practise,
  twist, set piece) is not checked as parts. The first step: draw the groups and rests from the maps and routes, and write them in DESIGN.md.
- **#347:** with the pad mirrored (`?walk=right`, order 97), on a phone on its side with a notch, the view is lifted for the pad by 190
  to 203 px at Slottet, Stortinget and Gamlebyen, both bodies. `MIRROR=1` frame walk: 6 fail on origin/main.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and S2 in `model.md` and `state.md`;
  - ADRs 0005 (the reach search), 0008 (the promise), 0009 (a level's length), 0055 (difficulty follows the place), 0079 (the pad) and 0081;
  - `apps/viking/docs/DESIGN.md` ("The levels", "Difficulty and enemies follow the place");
  - `apps/viking/tools/review/o34/thematic.md`'s head: Lars said to leave every level's difficulty as it is.
- **Then the code:**
  - `tools/review/waits.ts` and `standing.ts`;
  - the carriers and timed rules of the levels named above (`src/levels/*.ts`, `src/game/play.ts`, the kit's carriers);
  - the routes (`src/game/bot.ts` and each level's moves), the sloppy player (`tools/review/sloppy.ts`) and the run files;
  - for #347: `src/game/framewalk.ts`, `frame.test.ts`, the camera's room for the pad, `render/pad.ts`.
- **Branch.** The lead has made `way` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o100/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical.
- **Your context is limited.** The last three builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short.
  - Copy order 99's measures chain (`~/.cache/claude-scratch-larshansen/o99/bin/`) and start it the moment the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Difficulty stays where Lars left it** (28 November, `o34/thematic.md`). For each level and body, the sloppy player's hearts a run
  may move by at most 15 % against order 99's files, and its clears by at most 5 of 120. A level that moves more is put back, or the
  change is left out and named.
- **ADR 0008's promise holds:** a threat is visible a second before it can reach him, never on a blind landing, never at a flag or
  bench. `levels.test.ts`'s rules stay green. The reach search still finds no dead end, and every secret is still reachable.
- **A level keeps its idea.** A carrier that is the level's rule (the tunnel's trains, the trestle, the boats, the chair) stays the
  rule. Make the ride shorter or quicker, give him something to do on it, or make the wait a choice (a riskier way that needs none). Do
  not take the carrier out.
- **Boss fights are not touched.** The troll's, the plough's and the serpent's waits are their tells.
- **Nothing delays a press.**
- **The first script** stays at most 58,500 bytes gzipped (58,449 now).
- **The maze is byte-identical.**

## 1. No toll of standing (G27)

1. Measure the standing share and every wait of 1 s or more, per level, with both bodies, on origin/main. Use `waits.ts` and
   `standing.ts`; add the snappy body if they lack it. Write the table in before.md.
2. Sort each wait of 3 s or more, outside a boss's fight, into one of three kinds:
   - **a ride:** a carrier he cannot leave without loss;
   - **a beat:** a timed rule he must wait out;
   - **a choice:** the route waits, but a way without the wait exists. Show it, by a route or by the reach search.
3. Cut every ride and beat over 3 s to 3 s or less, by the means in "A level keeps its idea". Begin with Stortinget's tunnel (8.2 s),
   Ekeberg's trestle (7.9 s), Bygdøy's boat (5.8 s) and quay (5.3 s), and Slottet's pond (4.5 s) and dig (4.1 s).
   - Where a cut would break a rule that cannot bend, leave that wait as it is and say why.
   - Aim for no level over 30 % standing still outside a boss's fight. Report what you reach.
4. The routes and the sloppy player are re-run. Count the run files that change, per level and body; every route still clears.

## 2. The mirrored pad (#347)

The camera's room for the pad reckons with the mirrored pad as with the usual one. `MIRROR=1 bun test src/game/frame.test.ts -t "pad
does not hide"` passes, both bodies. Then make the mirrored walk part of the suite, so it cannot fail unseen again: in the test itself,
or as a second run in it. Keep suite time within the budget below.

## 3. The shape of each level (G26, S2.7)

1. A tool, `tools/review/rhythm.ts`. For each level, along the perfect route and with both bodies, it lists:
   - **groups:** stretches with a threat or hazard within reach;
   - **rests:** stretches with none;
   - **the checkpoints:** flags and benches, with the longest time between two on the perfect route and on the sloppy player's median
     run (S2.7-1: about a minute at most).
2. Write each level's groups and rests in DESIGN.md as a table (S2.2-3), with the four-part brief (teach, practise, twist, set piece)
   named against its columns where you can see it.
3. **Fix only what breaks a must:**
   - a stretch between checkpoints over 60 s on the perfect route (S2.7-1): add a flag;
   - a group with no rest after it before a flag or bench (S2.2-1).
   - Everything else you see (the flattest stretch, a part of the brief missing): list it in after.md for a later round. Do not change it.

## Pictures, and looking at them

- **Each changed carrier or beat:** before and after, at its place, upright and on its side at an iPhone's size.
- **The mirrored pad** at Slottet, Stortinget and Gamlebyen on its side (667 x 375 and 844 x 390), before and after.
- **Any flag added.**

## Docs, in the same change

- **ADR 0082** (the way through: the waits, the mirrored pad's room, the shape written down). Add its row in `docs/adr/README.md`, and
  amend 0079 for the pad.
- **DESIGN.md:** the rhythm table and the rule on waits (a ride or a beat at most 3 s outside a boss's fight).
- **HANDOVER:** a section for order 100.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: each changed ride or beat, to try.
- **`apps/viking/tools/review/o100/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your score for S2 (S2.2, S2.6 and S2.7), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Run files:**
  - changed only where a ride, a beat or a flag changed, counted per level and body, every route clearing;
  - hearts a run and clears per level and body within the bounds above;
  - the maze byte-identical.
- **Unchanged:**
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time no more than 20 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. Item 1 for Stortinget, Ekeberg, Bygdøy and Slottet.
2. Item 2, the mirrored pad.
3. Item 3, the tool and the table.
4. Item 1 for the rest.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The waits:** per level and body, standing share and waits over 3 s, before and after; each wait's kind and what was done.
3. **Difficulty:** hearts a run and clears per level and body, before and after, against the bounds.
4. **The rhythm:** the table, and the list of what you saw and left.
5. **The measures:** tests, tsc, sizes, the front page, run files, maze, the walk, the links, suite time and frame time; which did not
   finish.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o100/shots/`, with the first five to look at.
7. **For Lars:** what only a person can judge. Does a ride now feel short? Is any wait missed?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
