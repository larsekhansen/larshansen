# Order 89: the arc in the hand

Written 13 December 2026 by the lead session, after order 88 (the craft of the pixels). This order is the aspect map's P3, movement and
physics feel, at 2.5 of a target 4 (weight 3, priority 4.5, confidence low).

Lars on Silksong, 11 December: "its reponsiveness in controls (its really godlike here)". Lars on our game: "it really doesnt feel
polished". Order 87 made the touch pad hold the thumb. This order is about the body under it: what he does when a jump clips a corner,
what the top of the arc feels like, and whether every flight runs on the same clock.

## Why

`state.md` P3. The red team lowered it from 3 to 2.5:
- **G05** (P3.8; impact 2, effort S; #305): no corner correction on head bumps or dashes, and no ledge help. A jump that clips a
  ceiling corner by one pixel just stops (`physics.ts`, the head bump zeroes the rise). A jump that falls a pixel or two short of a ledge
  falls (P3.8-1 absent).
- **G06** (P3.2; impact 2, effort S; #306): no apex ease. Gravity is one rule (`physics.ts:196`), with nothing different near the
  top, so the arc has no hang in which to aim a landing. The game's own research named Celeste's hang and kept it out (ADR 0003).
- **G07** (P3.3; impact 2, effort M; #307): two gravities. His own jumps run on the snappy body's clock. Every thrown flight (stomp
  bounce, cannon, sheep, knockback) flies on the classic body's slower clock (`physics.ts:181`, `fly = b.thrown ? CLASSIC : feel`). After
  a stomp he floats like a different character.
- G08 (the dash swallowing a jump) is already done: order 78 keeps a jump pressed in a dash and fires it when the dash ends
  (`play.ts`, `KEEP`, `DASH_CANCEL`; #178 closed). `state.md` still lists it; leave it, the lead corrects the map.

The best games in the genre do all four quietly. Celeste is the measured reference: corner correction of a few pixels, half gravity at
the apex while jump is held. Silksong does the same family of things. None of it shows; the player only
notices when it is missing.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` (all of "The sloppy run files") and `lessons.md` (newest first).
  - `docs/games/aspects/README.md`, and P3 in `model.md` and `state.md`. Also read P1 and P2 for the controls around it.
  - The ADRs on the bodies and the routes: 0003, 0018, 0059 and others; `docs/adr/README.md` names them.
  - `apps/viking/tools/review/o71/feel.md` and `levels.md`, and `o72/levels.md` (the two bodies, the snappy routes, the three sets of
    run files).
  - The code:
    - the kit: `config.ts`, `snappy.ts` and `physics.ts`;
    - the viking game: `game/play.ts` (the dash, the jump, `thrown`), `levels/routes.ts` (`SNAPPY_OWN`), `game/bot.ts`,
      `levels/levels.test.ts` and `game/runfiles.test.ts`.
- **Branch.** The lead has made `arc` from origin/main, with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a run-file set, a browser batch), with `pi-guard` watching. A full set of
    sloppy run files takes about 20 minutes alone; run nothing else beside it.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line.
  - Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures, run files and working files under `~/.cache/claude-scratch-larshansen/o89/`.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.

## The rules that cannot bend

- **The classic body does not change.** The front page and `REACH=classic` play it. Every new rule is a field of `Feel` that `CLASSIC`
  leaves off, so:
  - the front page's 28 pictures stay byte-identical;
  - the classic body's run files (order 70's) stay byte-identical;
  - the maze's runs and ghosts stay byte-identical.

  Only the snappy body, the viking page's, gets the new rules.
- **Every level can still be finished, and no more easily cheesed.**
  - Corner correction and ledge help must not carry him past anything the level means to stop: a spike's edge, a closed gate, a one-way
    ledge from below, a ceiling over a secret.
  - Test each rule against the places it must not help, as well as the places it must.
- **The world keeps its shapes.** A cannon's arc, a sheep's throw and a stomp's height land where they land now. G07 changes the clock
  they run on, not their paths. That is the snappy body's own idea (`snappy.ts`): speeds times K, gravities times K squared, the arc the
  same in space and run through in 1/K of the steps.
- **Small.** Each rule is a few numbers and a few lines in `physics.ts`. No new system.

## 1. The corner forgives (G05)

- **Head bumps.** When he rises into a ceiling and only the outer few pixels of his head overlap it (`CORNER`, start at 4 art px, and
  measure), slide him sideways clear of it and keep the rise. Do this only while rising, and only if the space he slides into is free.
  It must not slide him into a wall, through a one-way ledge's underside, or over a hazard's edge.
- **Dashes.** When a level dash clips a floor or a ledge's corner by a few pixels at its foot (`CORNER` again, or its own), lift him onto
  it and keep the dash. When it clips a ceiling corner at its head, drop him under it.
- **Ledge help.** When he falls past a ledge he is moving toward, and his feet are within `LEDGE` px under its top (start at 2 or 3),
  put him on it. This is P3.8-1.
- Test every case both ways: helped where it must, not helped where it must not (spikes, gates, one-way ledges, the encore's tight
  places). Measure how many places in the seventeen levels each rule ever fires on the snappy routes.

## 2. A hang at the top (G06)

- Near the apex (|vy| under a threshold), while jump is held, gravity is lower (`APEX`, Celeste's is half, applied while |vy| < 40 px/s
  in its units). Scale both into the snappy body's steps and say the numbers.
- Released jump keeps its cut (0.45). The apex ease never makes him rise higher than today's full jump by more than a pixel or two, and
  says by how much. A route that needs the exact height today must still work.
- Measure the arc before and after: the time spent within 4 px of the top, the full jump's height and length, and the short hop's.

## 3. One clock for every flight (G07)

- A thrown flight of the snappy body runs on the snappy body's clock. Launch speeds are multiplied by K and its gravities by K squared,
  so the arc keeps its shape in space. This covers the stomp bounce, the cannon, the sheep, knockback and anything else that sets
  `thrown`.
- Check the paths are unchanged in space: for each kind of throw, overlay the old arc and the new arc (positions sampled by distance,
  not by step). They must agree within a pixel.
- Where timing matters (something he must catch, a moving platform under a cannon's landing), say what changed and check the route still
  holds.

## 4. Each rule on its own address, for Lars

Lars is the only one who can tune these (G09, waits for him).
- Give each rule a debug address switch: `&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0`. With all four at 0 the snappy body is
  today's, byte for byte.
- Add a short section to `for-lars.md`: what each rule does, where to feel it (a level and a place), and the address with it off. Three
  minutes of play, side by side.

## Run files and reachability

This order changes the snappy body. So:
- **Classic:** order 70's files, byte for byte, all seventeen. The maze's runs and ghosts: byte for byte.
- **Snappy** (`FEEL=snappy`, and `FEEL=snappy ROUTES=snappy`): take both sets again. Every level and the encore must be finished by the
  bot on its route. For the sloppy players (seeds 201 to 260 at ±2 and ±4), give each level's rate of finishing before and after; none
  may fall by more than 2 points without a reason you can show. If a route breaks, fix the route (`SNAPPY_OWN`) rather than the rule,
  and say so.
- **New reference:** give the new md5 sums in `apps/viking/tools/review/o89/levels.md`, the way `o72/levels.md` does. Update the
  playbook's paragraph on the sets to name them.

## Docs, in the same change

- **ADR 0071**, the arc in the hand: the four rules and their numbers, why each is on the snappy body only, and the run files' new
  reference. It amends 0003 (the hang kept out) and 0059. Add its row in `docs/adr/README.md`.
- **DESIGN.md** (the body), the **HANDOVER** section for order 89, and the **handbook**:
  - start-here, roadmap ("In flight" while building), lessons, resources and `for-lars.md`;
  - the playbook's run-file paragraph.
- **`apps/viking/tools/review/o89/`:** `before.md`, `after.md`, `levels.md`, and `aspects.md` with your scores for P3 (P3.2, P3.3,
  P3.8) and P1, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests:**
  - `bun test` is green in all four packages, and with `REACH=classic`.
  - New tests in the kit cover each rule, both ways: helped where it must be, not where it must not.
  - Read the pass and fail counts; do not grep for "pass" alone.
- **tsc and build:** tsc is clean inside each app and from the root. `bun run build` is clean.
- **The first script** stays under 59,100 bytes gzipped (58,810 now). Keep the numbers in `snappy.ts` and the logic in `physics.ts`
  small. Give each chunk's growth.
- **Unchanged:** the front page (28 of 28 byte-identical, `apps/landing` untouched); the classic run files; the maze; `hear.ts --check`.
- **The census** of what lies over a target, and order 51's walk: say how many frames changed and why. The walk plays the snappy body,
  so some frames will move.
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** the viking suite's time against `origin/main` the same hour adds no more than 15 s. Frame time is unchanged within 2 %.

## If you cannot do all of it

In this order:
1. Corner correction on head bumps, with its tests.
2. One clock for every flight.
3. The apex hang.
4. Ledge help and the dash's corners.
5. The addresses for Lars.

Whatever you do, the run files and reachability for it are done in full. Docs for what was done are never skipped. Write `after.md` as
you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Per rule:** its numbers, where it fires (count per level on the snappy routes), and the places it must not help, tested.
3. **The arc** before and after: height, length, time near the top. Show the thrown flights' arcs overlaid in space.
4. **Run files:** classic unchanged (md5); the snappy sets' new sums; each level's sloppy finishing rate before and after.
5. **The measures:** tests, tsc, sizes, the front page, the maze, the walk, suite time and frame time.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o89/shots/`: the arcs drawn on a level (before in one colour, after in
   another), a corner-correction case, and a ledge-help case. Name the first five to look at.
7. **For Lars:** what only a person can judge. Does the top of the jump hang enough or too much? Does anything feel like the game
   cheating for him? Does the stomp's bounce now feel like his own jump?
8. **Undo:** every rule in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Confirm nothing of yours is left running.
