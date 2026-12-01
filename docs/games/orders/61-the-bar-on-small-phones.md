# Order 61: the bar on small phones, and the words order 60 did not reach

Written 1 December 2026, after order 60. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. Order 60 measured every word in play
and found, beside what it mended, that on the map at 360 x 640 with a notch the top bar
is 251 px tall (two fifths of the screen), so the mound's words stand in a narrow,
choppy column; and it did not measure the maze's later lines, the cards, or a first
visit's bar. This order looks at how much of a small screen the bar takes, in every
state, and finishes order 60's census. A small order: do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 60, orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b small-phone-bar origin/main`. First
  commit: this order, as `docs/games/orders/61-the-bar-on-small-phones.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o61/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,051 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. The bar's height, everywhere

With order 60's tool (`apps/viking/tools/words.ts`; extend it, do not write another):
the top bar's height and what is in it, in a level, on the map (by day, a shut station,
the mound's entrance, the encore open), in the maze inside the page and on the maze's
own page, for a first visit (no rune lit) and a returning player (all lit), in both
languages, at 360 x 640, 390 x 844 and 430 x 932 upright and 667 x 375 and 844 x 390 on
its side, with and without the pretended notch and home bar. A table in
`apps/viking/tools/review/o61/before.md`: height in px and as a share of the screen,
why it is that tall (which row wraps, what padding, the safe area), and the play area
left.

## 2. Mend the tall ones

Where the bar takes more than about a fifth of an upright screen or a quarter of one on
its side, and the cause is a row wrapping or padding counted twice (not the notch
itself), make it lower in the viking page's stylesheet and markup only (and the maze's
own page's if it has the same fault): narrower slots, a row that does not wrap, the
safe area's inset counted once. What must hold:

- Every control keeps at least its present size as a touch target (measure: 44 px or
  what it is now, whichever is larger); nothing in the bar is dropped or reworded; text
  keeps its size unless it is the only way, and then never under 12 px.
- Sizes where the bar is already within the limits are byte-identical in pictures.
- A control that moves on a screen is the planner's call on Lars's behalf: record each
  in `conversations.md` with how to undo it (order 50 did the same), and add it to
  `for-lars.md` with its address.
- The play area gained is the camera's as it is now (ADR 0043): nothing in play
  changes; run files byte-identical.
- The test of order 60 (`game/frame.test.ts`) holds the bar's height at the sizes it
  walks; shown to fail on a planted fault (a row made to wrap).

Show the map at 360 x 640 with a notch before and after, with the mound's words.

## 3. The words order 60 did not reach

- The maze's later lines (a curse, the key, a stone, the raven's lines, the end), in
  the page and on its own page: measured as order 60 measured, mended by order 60's
  rules if any is cut, covered or over him.
- The cards (the opening card, a level's end, both endings, Game over, a failed load,
  the encore's, the maze's card, level list and finish card), both pages, both
  languages, at the same sizes: any word cut, any button under the fold or in the home
  bar's strip, any card taller than the screen that does not scroll inside itself.
  Orders 41, 42, 50 and 57 looked at some sizes; this is all of them in one census.
- A first visit's bar in line 2's levels.

List in `o61/before.md`; mend; `o61/after.md` with the census again.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o61/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o61/figures/`; say which sheets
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
2. Pictures in `~/.cache/claude-scratch-larshansen/o61/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
