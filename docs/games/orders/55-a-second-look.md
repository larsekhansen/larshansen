# Order 55: a second look, and the rest of the answers

Written 30 November 2026, after order 54. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Orders 51 to 53 redrew
what stood plain and order 54 gave eight levels things that answer him
(`apps/viking/tools/review/o54/after.md`). Nobody has seen any of that on a phone. This
order first looks again, critically, at what those four orders added, and mends what does
not read; then gives the levels order 54 left their answers. Drawing and small motion
only: nothing that changes where he can go, what hurts him, or what a run file records.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 54, the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o54/` (both files).
- `git fetch origin`; `git checkout --no-track -b second-look origin/main`. First
  commit: this order, as `docs/games/orders/55-a-second-look.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o55/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,010 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. A second look at orders 51 to 54

For every thing those orders drew or added (their `after.md` files list them): look at it
in place at 390 x 844 and 844 x 390, by day, under its level's sky and after dark, with
him beside it, as a stranger would at arm's length. Write
`apps/viking/tools/review/o55/second-look.md`, a row a thing: does it read as what it is;
does it draw the eye from a danger, a coin, a door or the way on; does it fit its
neighbours; is it noise at that size. Then mend, from the worst:

- Known doubts to settle one way or the other, each shown: Holmenkollen's footprints
  (the planner could barely see them in the strips: make them read as prints in snow,
  or take them out); the petals and the bog's rings (seen at all?); the stall's
  stockfish (read as fish?); the slinger's stone and the squirrel's cone; the bronze
  bells (Rådhuset lost its brightest things: does the level still have a sparkle of its
  calm side?); the darker train in the dark station; the paler ochre house at Vaterland;
  Bygdøy's halls behind the ships (quiet or busy?); the two statues.
- A thing that cannot be made to read is taken out, and said so. A thing that reads is
  left alone: this is not a second redraw.
- Reduced motion: order 54's birds simply vanish as he arrives; if a still that says
  "they flew" (the birds drawn once already in the air, gone at the next state) reads
  better without movement, do it; else leave.

## 2. The rest of the answers

By order 54's kinds, rules and tests (`alive/answers.ts`; read only, no random from the
game, reduced motion still, nothing in a warning's colour or shape), for the levels it
left, each finished before the next, two or three answers of the place where the level's
own warnings allow:

- Akershus: the walls from column 151 to 217 (order 54 named a fourth flock and grass);
- Østensjøvannet: reeds that part, a duck or coot that paddles off, rings (only where no
  warning of its own is a ring);
- Ekeberg: long grass and a bird off a sculpture;
- Akerselva: the river bank's plants, a bird off a mill's sill;
- Slottet: someone in the crowd turns a head or lifts a flag as he passes (nobody real,
  no new face), pigeons on the square's gravel;
- Bjørvika, Stortinget, the encore: only if something of the place plainly fits (a gull
  off a bollard; a newspaper's page on the platform; a bulb that dims as he passes on
  Loki's stage is the loud side's and may be loud); else say why not.
- Langkaia stays as it is unless an answer lives wholly in `feel` and costs the first
  script nothing; if so, one (gulls off the quay's bollards).

Each shown as a strip of frames at four times size and in place at 390 x 844 by day and
under the level's sky, and its still under reduced motion.

## 3. Mark the tables again

`apps/viking/tools/review/o55/after.md`: order 54's table again with the quiet stretches
measured by its census, and what the second look changed, took out and left.

Cost: no place more than +40 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o55/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o55/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 (the look for everything, then the mends from the worst); item 2 in the
order written, a level finished before the next;
item 3 for what was done. Each thing
finished properly before the next. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o55/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
