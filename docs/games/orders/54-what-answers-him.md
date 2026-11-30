# Order 54: what answers him

Written 30 November 2026, after order 53. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Orders 51 to 53 redrew
everything that stood plain; the table of `apps/viking/tools/review/o54/after.md` has no 3
and only 2s left on purpose. This order takes the other half of his sentence:
"interaction, fit". A place drawn well can still stand dead when he passes. This order
looks at what in each level answers him and what lives by itself, and fills the poorest.
It is drawing and small motion only: nothing that changes where he can go, what hurts
him, or what a run file records.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 53, the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o53/after.md`.
- `git fetch origin`; `git checkout --no-track -b what-answers-him origin/main`. First
  commit: this order, as `docs/games/orders/53-the-what-answers-him.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o54/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,012 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Look first: one table, a row a level

For all 16 levels and the encore, walking each start to end at 390 x 844 with motion on
and with reduced motion: write `apps/viking/tools/review/o54/before.md`:

- what answers him there now (things that move, sound, light or change because he
  passed, landed, dashed, stood still, went through a door, took a coin or broke a
  glamour), with where in the code;
- what lives by itself there (birds, water, flags, smoke, people, lights after dark);
- the longest stretch of the level, in columns, where nothing answers him and nothing
  lives;
- whether what is there fits the place and ADR 0058 (calm side: small, natural,
  unhurried; Loki's side: loud);
- a mark from 1 to 3 and a ranking.

## 2. Fill the poorest

From the top of the ranking, as many levels as can be done well (expect six to eight),
two or three answers each, of the place itself. Kinds that fit (yours to choose, these
are examples): grass, reeds, roses or snow-laden branches that bend or shed as he
passes; birds that lift off a roof when he lands near; a flag or awning that stirs with
his dash; a puddle or the water's edge that rings; lamp or window that warms as he comes
by after dark; a bell that swings a little when he lands on its yoke; dust off a beam;
a person in the crowd who turns a head. Rules:

- Nothing answers in a way that could be read as a danger or a thing to take: no warning
  red, no coin gold, no role colour (ADR 0044 and the palette tests), nothing that looks
  like a tell (ADR 0040).
- Nothing changes physics, boxes, timing or what a run file records; an answer reads the
  game's state and never writes it. Any randomness is the drawing's own and must not
  draw from the game's random stream.
- With reduced motion each answer is still or a single change of state without movement,
  and nothing flickers (the reduced-motion test, extended to the new answers and shown
  to fail on a planted fault).
- Lives in the lazy `feel` file or the level's own file, not the first script.
- Each answer also by its sound only if a sound of that family already exists; no new
  tune, no new loud sound (nobody has heard the sound yet).
- A test for each kind: it fires on its cause, it stops, and a run with it and without
  it records the same file.

Each shown as a strip of frames (before he arrives, as he passes, after) at four times
size and in place at 390 x 844 by day and under the level's sky, and its still under
reduced motion.

## 3. Mark the table again

`apps/viking/tools/review/o54/after.md`: the table again, with what was added and what
each level left has, named with why.

Cost: no place more than +40 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o54/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o54/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 for every level; item 2 from the top, a level finished before the next;
item 3 for what was done. Each thing
finished properly before the next. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o54/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
