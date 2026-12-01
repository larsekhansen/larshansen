# Order 59: ready for Lars

Written 1 December 2026, after order 58. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. He is back in a few days and will look
at everything orders 21 to 58 made, most likely on his phone and from a terminal on it.
Orders 51 to 58 have looked at every level, the mound, the map, the cards and the
upright view. This order makes his look quick, finds out one thing order 58 saw, pays the
tools' debts so he or another session can carry on without this session's scratch
folder, and gives the one place not yet looked at by order 51's method (the encore) its
turn. No play changes.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 58, order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b ready-for-lars origin/main`. First
  commit: this order, as `docs/games/orders/59-ready-for-lars.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o59/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (55,998 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Find out: the kids who never throw

Order 58 found that along the scripted routes of Holmenkollen and Gamle Oslo the kids
never throw (`p.shots` stays empty). Find out why, and write it down
(`apps/viking/tools/review/o59/kids.md`): is it only the routes (he passes before their
wind-up, or out of range), or does a kid never throw for a player either (step a level by
hand with him standing in range, facing and not facing, on the ground and above)? Since
which order (bisect by the orders' merges if it changed)? Is it what the level's design
doc and its order say they should do?

Do NOT change their behaviour, range, timing or placement: Lars has not played, and the
run files stay byte-identical. If it is a fault, add a test that states today's behaviour
and is marked plainly as "a fault kept until Lars says" with the one-line mend written
beside it, and put the question in `for-lars.md` and `conversations.md` ("Questions
waiting for Lars"). If it is only the routes, say so in `lessons.md` and stop.

## 2. A link for every question

`docs/games/handbook/for-lars.md` asks Lars many yes/no questions about places in the
game. For each question about something seen in a level, the mound, the map or a card,
add the address that shows it at once on the live site (the debug options the page
already has: level, place, skip, time of day, a staged state; `src/debug.ts` and
`resources.md`), as a full link to `https://larshansen.dev/viking/` or
`https://maze.larshansen.dev/`. Rules:

- Check first what the built, deployed page honours (the debug file is a lazy file of the
  build: confirm from `apps/viking/dist` served locally, not by calling the live site).
  If an option a question needs does not exist, add it to `src/debug.ts` only (lazy, not
  the first script; nothing happens without `?debug`), with a test.
- Every link is checked by a script, kept in `apps/viking/tools/` and run by a test or
  by the review script: it parses the links out of `for-lars.md`, opens each address
  against the local build stepped by hand, and fails if the level, place or state named
  does not come up. A picture of each into `~/.cache/claude-scratch-larshansen/o59/links/`;
  look at them: the thing asked about must be on the screen at 390 x 844.
- Only links are added and, where a question no longer matches what is drawn (orders 55
  to 58 changed some), the question is made true. No question is dropped; nothing else is
  reworded. The eight blocking questions at the top stay first and as they are.
- The page must read well in a terminal (plain text, lines under 100 columns, links on
  their own lines) and on GitHub.

## 3. The tools' debts

So that the work does not depend on this session's scratch folder:

- The front page's 28 reference pictures live in `/tmp/shots-before-jernhaugen` (RAM,
  lost at a reboot); a copy is in
  `~/.cache/claude-scratch-larshansen/front-reference/shots-before-jernhaugen`. Make the
  front-page check (`docs/games/handbook/scripts/frontgate.sh` and `review.sh`) read a
  path from one variable with the cache copy as its default, falling back to `/tmp` if
  the cache copy is missing; never write to either. Say in `resources.md` how the
  references are remade from the commit they were taken at, should both be lost (do not
  remake them now, and leave both folders alone).
- `review.sh` and `frontgate.sh` have a scratch path written into them: make `S` an
  argument or environment variable with a default under `~/.cache/claude-scratch-larshansen/`,
  and make the scripts fail with a plain sentence when something they need is missing.
- One short page, `docs/games/handbook/from-a-phone.md`: how to see where things stand
  and carry on from a terminal over ssh (what to read first, how to run the checks and
  how long they take on the Pi, how to see the live build's name, where pictures are and
  how to look at one without a screen, what is safe to delete, what never to touch).
  Linked from the handbook's README and start-here. Plain text, under 120 lines.
- Run both scripts as written in the playbook, from a fresh shell, and show their output.

## 4. The encore, by order 51's method

Loki's stage (order 29, ADR 0052; glamours in order 49) has not had order 51's look.
`apps/viking/tools/review/o59/before.md`: one table of everything drawn in the encore
(the stage, its floor, rigging, lights, curtains, the crowd or hall, his props, what is
thrown, what he stands on, the water mirror) at 390 x 844 and 844 x 390 through the
fight's moments, each marked 1 to 3 for how much is drawn beside the levels as they now
are, for fit (ADR 0058: this is the loud side at its loudest, neon, chrome, sequins, and
it should be drawn as richly as the calm side now is) and for whether what he does with
a thing shows. Redraw from the top, each finished before the next, by the methods of
orders 49 and 51 to 53. What must hold: the fight is untouched (run files byte-identical;
every box, tell, timing and colour rule of ADR 0044 and the palette, warning and glow
tests); Loki is the trickster of the myths and nobody real; no real band, song, logo,
likeness or lyric; nothing new moves with reduced motion; the encore's file is lazy and
may grow, the first script may not. Then `o59/after.md` with the table again.

Cost: no place more than +60 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o59/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o59/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: items 1, 2, 3, 4. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o59/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
