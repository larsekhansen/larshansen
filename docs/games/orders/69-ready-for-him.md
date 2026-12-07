# Order 69: ready for him

Written 6 December 2026, after order 68. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. He said he would be away "something like
2.5 weeks" from 17 November, so he may open the game and the handbook any day now, on
his phone (termux) or at the Pi. Orders 65 to 68 redrew or moved more than sixty things
since the last walk (order 63's, and order 64's of the mound). This order walks the
whole game once more as he will meet it, mends what the walk finds that is drawing, and
makes the pages he will read first short and true. `for-lars.md` gets shorter in this
order, not longer. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 68, orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o63/walk.md` and `o64/walk.md` (the method of a walk) and `o68/after.md` (its doubts), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b ready-for-him origin/main`. First
  commit: this order, as `docs/games/orders/69-ready-for-him.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o69/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,059 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. One walk, as he will meet it

By order 63's method (`apps/viking/tools/review/o63/walk.md`), in play order: the front
door into the viking page, the opening card, the map, each of the sixteen levels from
its start to its end at about ten places a level (every place orders 65 to 68 changed
among them: their `after.md` name them), the cards between, the encore, and the mound
from the viking page and from its own page. At 390 x 844 and 844 x 390, by day and
under each place's own sky, both languages where words show. Write
`apps/viking/tools/review/o69/walk.md`: a row a place, what is right, and every fault
seen, each marked drawing (this order may mend it), play or words (not this order: for
Lars) or nobody's (kept, with why). Look in particular for:

- a redrawn thing that fights its neighbours now (too dark, too busy, a different light,
  a different size of mark) or hides something he must see (a coin, a ledge, an enemy,
  a sign, a door, the paint he stands on);
- a thing cut by the screen's edge, the bar, the safe area or a card where it was not;
- a bird or beast of orders 54 to 66 resting on, in or behind a thing redrawn since
  (the resting rule, ADR 0051; `alive/answers.test.ts` must still say so);
- after dark: a lit window, lamp or glow that no longer sits on its redrawn thing.

## 2. Mend what the walk found, drawing only

From the worst, each shown before and after in place at both sizes, by day and under its
sky. Each keeps every box, place, beat and colour rule. Two doubts of order 68 are part
of the walk and are settled here by looking, not left again:

- Rådhuset's tower windows by day: "darker than before; deep-set windows or dark
  holes?". If they read as holes at a phone's size, give the glass by day a little of
  the sky (a pane or two paler, a glint at the top left) and keep the reveal; lit after
  dark as now. If they read as windows, leave them and say so with the picture.
- Ekeberg's quarry: "cut rock, or a wall of blocks?". If it reads as masonry, break
  the courses (beds of uneven depth, joints that do not line up, a slipped block, rubble
  at its foot); keep its drill holes, crack and rust stain.

Cost: no place more than +60 rectangles a frame at 390 x 844 (ADR 0036). Nothing new
moves with reduced motion. If a mend does not read better in place, keep the old.

## 3. The pages he reads first

He reads `docs/games/handbook/start-here.md`, then `for-lars.md`, possibly on a phone
in a terminal. Without losing one open question or one decision:

- A new page `docs/games/handbook/while-you-were-away.md`, at most 120 lines of at most
  100 characters: what changed since 17 November as he would see it playing, place by
  place in play order (a line or two a place, then the map, the cards, the encore, the
  mound, the tools), what was decided for him and how to undo each (from
  `conversations.md`), what waits for his word, and where everything else is. No
  order numbers in its sentences but as a pointer at a line's end. start-here's first
  screen points to it.
- `for-lars.md`: read every line against today's game. Take out a question a later
  round overtook (say which, in `o69/after.md`, with the round that overtook it);
  join the ones that ask the same thing of one place; keep its ten things ten and true
  to today's drawing; keep every address working (`tools/links.ts`, `--form`). It
  must end shorter than it starts; say by how many lines.
- `HANDOVER.md` and `start-here.md`: every sentence that is no longer true mended or
  taken out (a count, a file's name, a size, a thing since redrawn). No rewriting for
  style; `history.md` is not touched.

## 4. What a phone will show that the Pi cannot

Nobody has seen the game at speed. Without changing play: with `tools/glance/perf.ts`
(or the like already in the repository), the cost a frame at the ten heaviest places of
the walk at 390 x 844 and 844 x 390 against the same places at order 63 (its `after.md`)
and say whether anything grew; list the five heaviest places with their counts in
`o69/after.md` so that he knows where to look first if a phone stutters. Measure only;
mend nothing here unless a place grew by more than 300 rectangles since order 63.

## 5. The table of what remains

`apps/viking/tools/review/o69/after.md`: what the walk found and what was done with
each; what is left for Lars, each already in `for-lars.md` or added to it in the place
of a line taken out.

Not this order: anything marked "Lars" in the roadmap's "Next"; enemies' places; the
bar; words in the game; Korketrekkeren's dusk; Akerselva's trees; Holmenkollen's kid;
the plans of 28 November.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o69/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o69/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 for every place; item 2 from the worst; item 4; item 5; item 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o69/shots/`: the walk's pictures, and each mended thing before
   and after in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
