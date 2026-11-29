# Order 50: steady glows, and small things found

Written 29 November 2026, after order 49. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. This is a small mending order from what
orders 41 to 49 found and left. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0043 the camera and the safe area, 0044,
  0050, 0058), orders 41, 42, 48 and 49 and `apps/viking/tools/review/o49/after.md` (its
  "found and not fixed", and `o49/bin/glowhue.ts` if it was committed; else write the
  like).
- `git fetch origin`; `git checkout --no-track -b steady-glows origin/main`. First commit:
  this order, as `docs/games/orders/50-steady-glows.md`. Commit as you go. Do not push, do
  not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Pictures go under
  `~/.cache/claude-scratch-larshansen/o50/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. Write only plain text into docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28. First
  script under 60 kB (55,985 bytes now) and no larger than now by more than 200 bytes.

## 1. Glows that change colour with the beat

Order 49 found that after dark the glow of the gulls, the crows, the salmon, Nordmarka's
squirrel, the sledgers, the nesting gull and Akershus's brazier changes colour between the
frames of their beat, also with reduced motion. A glow should be one colour for a figure
through its beat (the figure's glamour colour, or its own light), and with reduced motion
nothing about it may flicker.

- List every look and prop whose glow's hue or strength differs between frames of one
  state (the tool, over every level it is met in, under that level's sky and at night).
- Mend each so the glow is steady through a state (a state's change, such as a tell or a
  glamour breaking, may still change it, as now).
- A test, sharing a walk already made: no look's glow changes hue within one state; shown
  to fail on a planted fault.
- Before and after for each at four times size, at night.

## 2. A test that depends on its neighbours

`render/night.test.ts` fails when run in one process right after the warning, palette,
upright and props test files, and passes alone and in the full suite. Find the shared
state (a cache, a kept canvas, a module-level setting one file leaves changed) and mend it
at its root so each file leaves things as it found them; say what it was. Do not paper
over it by reordering.

## 3. Frognerseteren's dragon heads

Order 49's doubt: the carved dragon heads on the ridge are thin and could read as birds
on poles at phone size. Look at 390 x 844 and 844 x 390, by day and at night. If they do
not read as carved dragon heads of a timber building, redraw them within the same prop
(thicker neck growing out of the ridge beam, the open jaw and curled tongue of the
dragon style, the same weathered wood) or, if no drawing reads at that size, take them
off and keep the barge board and the skis. Show old and new.

## 4. The opening card on a notched phone on its side

Orders 41 and 42 left this: at 844 x 390 with a notch and a home bar, the story's opening
card and the maze's level list reach into the home bar's strip, so the card's button can
stand under the fold. Mend it in the viking page's own card (not the front page's, which
is frozen, and not the kit's shared chrome unless the front page stays 28 of 28): the card
keeps off the safe area's foot and scrolls inside itself if it must, with its button
always reachable without scrolling the page. This moves a touch target on that screen
only; it is the planner's call on Lars's behalf (record it in `conversations.md` with how
to undo). Show it at 844 x 390 and 667 x 375 with and without the pretended notch and
home bar, both languages; upright sizes byte-identical.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources; `conversations.md` for item 4); `apps/viking/tools/review/o50/`
(`after.md`). LEVELS.html's pictures retaken with `apps/viking/tools/pictures.ts` where
they changed; the figures tool rerun into `~/.cache/claude-scratch-larshansen/o50/figures/`;
say which sheets changed.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; day pictures of every
  level byte-identical with `origin/main` except Korketrekkeren if item 3 changed it;
  night pictures differ only where a glow was steadied, each named.

## If you cannot do all of it

Order: items 1, 2, 3, 4. Docs for what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o50/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
