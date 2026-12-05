# Order 64: the mound walked, a tree that pops, and a shorter roadmap

Written 5 December 2026, after order 63. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. He is expected back any day. Order 63
walked the whole of Vikingfjorden as a first-time phone player and mended five places
where two orders' work met badly. It said what it did not walk: the maze's own page
(maze.larshansen.dev, `apps/iron-maze` on `packages/maze`) beyond what the mound inside
the viking page shows. It also left one thing found only in stills. This order does
those, and makes the roadmap short enough to read. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 63, orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b the-mound-walked origin/main`. First
  commit: this order, as `docs/games/orders/64-the-mound-walked.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o64/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,045 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. The maze's own page, walked once

By order 63's method (`apps/viking/tools/review/o63/walk.md`), as a first-time player on
a phone meets the maze's own page, at 390 x 844 and 844 x 390 and once at 360 x 640,
with the touch controls, in both languages, with reduced motion once, with and without
the pretended notch: the page as it opens, the level list, each of the seven levels
from its start along its route to its way out (the kept runs give you the route; step
them), the curses, the mound-dweller, the sliding walls, the pit, the rotten floor, the
lanterns, a death, a level cleared, the records panel, the ghost replay, the help line,
the sound button, and the way back to Vikingfjorden. Look for what order 63 looked for:
things drawn over each other that should not be, depth mistakes, a colour that says
the wrong thing (ADR 0044's roles; ADR 0056's rules for the mound), flicker between
frames of one state, words or panels over him or over a target, anything unfinished
beside its neighbours since orders 36, 37, 57, 61 and 62. Also walk the mound inside the
viking page once more at the same places and say where the two pages differ and whether
each difference is meant (ADR 0056 says which are).

Write `apps/viking/tools/review/o64/walk.md`: what was walked, every place found, ranked.

## 2. Mend what clashes there

Drawing only, by the rule of the order that made the thing; the maze's runs, ghosts
and fingerprints identical, order 62's targets test and order 60's words census green,
nothing the front page shares from the kit changed in its pictures. Where a mend would
move a control or change a word, do not: write it down for Lars with a picture. Each
mend shown before and after in place at both sizes and at four times.

## 3. Akerselva's tree at a fall's edge

Order 63 left: a tree of the terrace up a waterfall goes, between one frame and the
next, as the fall's edge passes under it on the screen (seen in stills only). Reproduce
it with stepped frames at 390 x 844 and 844 x 390 while he walks and while the camera
eases. If it pops, mend it by drawing only so no tree appears or disappears while it is
on the screen (it may be cut by the terrace it stands behind, as depth has it: ADR
0047), at no more than +20 rectangles a frame; a test, sharing a walk already made,
that no bank tree's being drawn changes between two frames in which its place is on
the screen, shown to fail on the old code. If it does not pop in motion, say so with
the strip and leave it.

Korketrekkeren's dusk: its top edge shows upright as a slanted line in the sky above
the spruces. That is a question put to Lars in `for-lars.md`; do NOT change it.

## 4. A roadmap one can read

`docs/games/handbook/roadmap.md` has grown a paragraph an order under "In flight" and
"Next" and a line of suite times an order under "Known debts". Without losing a fact:

- "In flight" keeps only what is in flight (this order while it is; "nothing" after).
- What each past order did and left moves to a new file,
  `docs/games/handbook/history.md`, an order a heading, newest first, the paragraphs as
  they are (moved, not rewritten); the suite's times as a small table there.
- "Next" becomes one list of what is still open today, each line a thing, with who it
  waits for (Lars, or nobody) and where it is written; drop what a later order did.
- Every link into the moved text from HANDOVER, the handbook and the ADRs still lands
  (grep for `roadmap.md#` and for the headings); start-here and the playbook say where
  history now lives and that a round adds its paragraph there.
- 100 columns at most in the lines you write; the status table's rows keep their first
  cells word for word (the planner's script replaces on them): "| Last live |",
  "| Built, waiting for review |", "| Weekly allowance |", and line 3 begins "As of".

`for-lars.md` gets a line for what this order mended or found, in its place; its ten
things stay ten; its links stay green (`tools/links.ts`).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o64/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o64/figures/`; say which sheets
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
2. Pictures in `~/.cache/claude-scratch-larshansen/o64/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
