# Order 66: the quiet places

Written 6 December 2026, after order 65. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." Orders 54 to 56 gave the levels
things that answer him as he passes (birds that lift, grass that parts, a crowd that
cheers), each of its place, none to stomp or take. They left some places with one
answer or none. This order fills those, and nothing else. `for-lars.md` is long enough:
add as little as you can to what he is asked. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 65, orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b quiet-places origin/main`. First
  commit: this order, as `docs/games/orders/66-quiet-places.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o66/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,047 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Count first

With order 54 to 56's own tools, a table in `apps/viking/tools/review/o66/before.md`: for
every level and the encore, each answer, where along the route it is met, and the
longest stretch of the route (in columns and in seconds at a walking pace) on which
nothing answers him and nothing else is alive on the screen either (no enemy, carrier,
company, water's movement, crowd, weather). Rank the quietest stretches.

## 2. Fill the quietest, each of its place

Known from the roadmap: Østensjøvannet's quiet stretch (the island, 37 columns);
Bygdøy and Gamlebyen with one answer each; Stortinget with none (a newspaper's page did
not read). Take the table's top six to eight stretches, these among them if the count
agrees. For each, one answer that belongs there and nowhere else, on the calm side of
ADR 0058 (things of the place, a little older than today; no glamour):

- by ADR 0051 and DESIGN's "What answers him": harmless, never in a warning colour or a
  coin's, never reading as something to stomp, take, stand on or go through; it rests
  by the resting rule (a tile from coins, things to take, doors' and benches' marks,
  enemies, checkpoint flags and cannons; nothing behind a sign's board at phone width);
- it answers by drawing only: no box, no sound, nothing in the run files; with reduced
  motion it does not move (order 56's rule);
- drawn to the grain of orders 38 to 40 (GRAIN.md's ramps, light from the top left),
  at most +20 rectangles a frame where it stands, kept and copied where it holds still;
- ideas, to be bettered by what the place is: at Østensjøvannet a coot or a grebe on
  the water by the island, a dragonfly over the reeds; at Bygdøy a wagtail on the
  boathouse slip, bladderwrack that sways as he lands; at Gamlebyen a cat on the ruin
  wall that turns its head (not the leopard cat of order 49, which is an enemy: it
  must not be mistaken for it), ivy that stirs; at Stortinget, if anything reads in a
  station at that size (a sparrow under a bench, a hanging sign that swings as a train
  passes), else leave it with none and say why again.

Where a new kind of figure is drawn it joins `alive/figures.ts` and the figures tool
with a name in both languages. Each shown at four times size (every frame) and in
place at 390 x 844 and 844 x 390, by day and under its level's sky, before and after.

## 3. Akerselva's Grefsenkollen at the start

Order 58 left at 2: the far hill behind the hall at Akerselva's start. Look at it in
place at both sizes. If it reads as a flat shape beside the far views of order 44,
redraw it by their method (ADR 0047: the far layer's tones, no detail that competes
with the route); else keep it and say why. Order 43's far rule holds, upright too.

## 4. Held by the suite

The answers test of orders 54 to 56 and 65 covers every new answer (resting rule,
reduced motion, colour roles, the palette tests); the quietest-stretch count joins it as
a number a level that may not grow (shown to fail when an answer is taken out).

Not this order: anything marked "Lars" in the roadmap's "Next"; enemies or their
places; the things left by their ideas (the night skies, the Scream sky,
Vigelandsparken's statues, Langkaia's own drawing, Gamle Oslo's houses); the bar;
Korketrekkeren's dusk; Akerselva's trees; Holmenkollen's kid; the encore.

`for-lars.md`: at most three new lines in all, each in its place; its ten things stay
ten; its links stay green (`tools/links.ts`).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o66/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o66/figures/`; say which sheets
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
2. Pictures in `~/.cache/claude-scratch-larshansen/o66/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
