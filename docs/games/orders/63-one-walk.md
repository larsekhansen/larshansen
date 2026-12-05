# Order 63: one walk through all of it, and a short page for Lars

Written 5 December 2026, after order 62. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. He is expected back any day. Orders 51
to 62 each changed one kind of thing (set pieces, answers, the upright view, the
encore, words, the bar, targets) and each checked its own work. Nobody has walked the
whole game once since, looking at how those twelve orders' work sits together. This
order does that walk, mends what clashes, and makes what Lars reads first short. Do it
well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 62, orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b one-walk origin/main`. First
  commit: this order, as `docs/games/orders/63-one-walk.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o63/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,041 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. One walk, start to end

As a first-time player on a phone would meet it, at 390 x 844 and at 844 x 390, both
with the touch pad: the opening card, the map, every level of line 1 and line 2 in
order (start, every sign, every set piece, every answer, each boss or ending, the
level's end card), the mound's seven levels, the encore to its end, the endings. By day
and under each level's own sky; with motion (stepped strips of a second or two where
something moves) and once with reduced motion. English throughout and Norwegian for
anything with words. Use the tools that exist (`tools/words.ts`, `tools/links.ts`,
`tools/pictures.ts`, the walk of the earlier orders); write no new harness unless one
is missing.

You are looking for what no single order could see, where two orders' work meets:

- things drawn over each other that should not be (a near cloud over a sign's words or
  a talk panel; an answer's bird on or behind a sign, a redrawn building's ledge, the
  hoist's posts; far snow behind words; the encore's crowd and its jetty under the
  panel or the pad; a level's name plate over a redrawn thing);
- depth mistakes (a far thing in front of a near one; a prop's kept piece cut at a
  seam; a piece that pops in at the screen's edge as the camera moves);
- a colour that now reads as paint, warning or a thing to take beside its new
  neighbours (ADR 0044), or a redrawn thing that hides a platform's edge;
- anything flickering, one frame wrong, or different between two visits to the same
  place;
- anything plainly unfinished beside its neighbours.

Write each into `apps/viking/tools/review/o63/walk.md` with a picture, the place (its
address) and which orders meet there; rank them.

## 2. Mend what clashes

From the top, each finished before the next, by drawing only and by the rules of the
order that made each thing. No word, box, timing or route changes; run files and the
maze's runs byte-identical; the touch pad and every target of order 62 where they are
(its census and test stay green); order 60's words census stays without faults. If a
clash can only be settled by choosing between two orders' ideas, pick the one that
keeps play readable, say which, and put it in `for-lars.md`.

## 3. A short page for Lars

`docs/games/handbook/for-lars.md` has grown with every order since 56. Without dropping
or rewording any question below:

- Put at its very top a part headed "If you have ten minutes": at most ten things,
  each one line and one address, chosen as what most needs his eye and what would be
  cheapest to change now (the eight blocking questions stay where they are, after it,
  word for word). Say in one line how to answer (a word in any session, or a note
  under the question).
- After it, "If you have an hour": the levels in play order as now.
- Check every block against the game as it now is: a question about something a later
  order changed or removed is made true or marked "gone since order NN" (not deleted).
- Every address still checked by `tools/links.ts` (all green).
- It must read in a terminal 80 columns wide.

Then read `docs/games/HANDOVER.md` and the handbook's `start-here.md` once through as
a newcomer would and correct anything that is no longer true of the code (a file that
moved, a number that changed, a "not yet" that is done). Corrections only: no
restructuring.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o63/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o63/figures/`; say which sheets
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
2. Pictures in `~/.cache/claude-scratch-larshansen/o63/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
