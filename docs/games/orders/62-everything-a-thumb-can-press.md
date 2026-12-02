# Order 62: everything a thumb can press

Written 2 December 2026, after order 61. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. Orders 60 and 61 measured every word
and the bar. Order 61 found, and left for the planner, three things about what is
pressed: on the maze's own page upright at 360 wide the sound's touch area runs 21 px
off the screen at level 5 (5 px at level 7, 8 px into the notch on its side); in the
mound inside the viking page the level button in the bar is a 35 x 18 px target; and
during a level upright the run's row break leaves two 6 px gaps. This order measures
everything that can be pressed, in both pages, and mends what a thumb cannot hit. A
small order: do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 61, orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b thumb-targets origin/main`. First
  commit: this order, as `docs/games/orders/62-everything-a-thumb-can-press.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o62/` (not `/tmp`, which is RAM).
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

## 1. Find every case

With `apps/viking/tools/words.ts` (a new `--what=targets`; extend it, do not write
another) and the bar's model (`render/barmodel.ts`): every element that answers a tap
or a press, in the viking page (a level, the map, the mound, every card, the opening
card, the encore) and on the maze's own page (every level 1 to 7, its level list, its
cards), a first visit and a returning player, both languages, at 360 x 640, 390 x 844
and 430 x 932 upright and 667 x 375 and 844 x 390 on its side, with and without the
pretended notch and home bar. For each: its box as the browser hits it (not as it is
painted), and

- is any of it off the screen or inside the notch's or home bar's strip;
- is it smaller than 44 x 44 px (or than it is at 390 x 844 where that is already
  smaller on purpose: name those);
- is it closer than 8 px to another target, or under one;
- does something that looks pressable not answer, or something that answers look like
  plain text.

List in `apps/viking/tools/review/o62/before.md`, worst first, a picture of each.

## 2. Mend them

In the viking page's and the maze page's own stylesheets and markup (the kit's shared
chrome only by an option that defaults to today's, front page 28 of 28):

- nothing pressable off the screen or in the notch's strip, at any level of the maze;
- the mound's level button a full target (its hit area may be larger than its paint);
- nothing under 44 x 44 px that can be made so without moving a neighbour; where a
  neighbour must move, move it the least.

What must hold: the touch pad (move, jump, dash, shield, "Go in") stays where it is to
the pixel at every size, unless it is itself the fault; pictures at sizes with no fault
are byte-identical; every control that moves is recorded in `conversations.md` with how
to undo it and asked in `for-lars.md` with its checked address (order 61 did the same);
nothing in play changes and the run files are byte-identical. The run's row gaps upright
(12 px over every level): look at what closing them does to the pictures of every
upright level; do it only if the bar gets lower by it and nothing else moves, else say
what it would move and leave it.

A test on the bar's model and `game/frame.test.ts`'s walk: every target on the screen,
out of the safe strips, at least its floor in size, at 360 and 390 upright and 667 on
its side, in the viking page and the maze's own; shown to fail on a planted fault (the
sound pushed 21 px right).

## 3. The three lines order 61 did not reach

The snake's curse, the pit's line and "sleeps on" in the maze: stage each (a debug
option in the lazy debug file if none reaches them), measure as order 60 did, mend by
its rules if cut, covered or over him.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o62/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o62/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: items 1, 2, 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o62/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
