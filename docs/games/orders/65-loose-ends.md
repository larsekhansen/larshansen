# Order 65: loose ends nobody is waiting for

Written 5 December 2026, after order 64. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. He is expected back any day, and
`for-lars.md` is long enough: this order must add as little as it can to what he is
asked. The roadmap's "Next" now lists what is open and who it waits for. This order
takes the lines marked "Nobody" that can be closed by measure or by a plain mend, and
leaves alone every line that was left by its idea. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 64, orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b loose-ends origin/main`. First
  commit: this order, as `docs/games/orders/65-loose-ends.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o65/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,054 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Two places where chrome lies over something

- On its side and at 360 x 640 the help line's ends peep out round the mound's level
  list (`o64/walk.md`), in both pages. While a card or the level list is up the help
  line does not show (it comes back as it was when the card goes); no control moves, no
  word changes. Before and after at 844 x 390 and 360 x 640, both pages, both languages.
- On its side the encore's talk panel keeps the room it found for a line while the line
  shows, so he can jump into it (`o60/after.md`). Give the panel order 60's rule for
  bubbles (`render/say.ts`): it keeps clear of him, the bar and the pad, and if he
  comes into it while a line shows it moves once to the other clear place (never
  back and forth: one move a line) or, where there is none, lets him be drawn over
  it. Order 60's words census shows that kind of fault gone or says what remains;
  a test, sharing a walk already made, shown to fail on the old code.

## 2. What only a census holds, held by the suite

Each by sharing a walk or a recorder already made (`render/fields.ts`), each shown to
fail on a planted fault, the viking suite no more than 5 s slower in all:

- what lies over a target (order 62: the census measures it, the suite does not);
- the cards, measured by the bar's model as the bar is (order 62);
- Ekeberg's fjord, drawn only upright, held by no test (order 46);
- signs' boards, checkpoints' flags and the cannons in the resting rule of order 56
  (looked at by eye then), if they pass as they are; if one does not, say so, show
  it, and mend it only if the mend is drawing.

## 3. The map's pieces on the page of every figure

`tools/figures.ts` writes no sheet for the map's pieces and the mound's map cards
(order 57). Add them (a sheet a piece or a group of like pieces, `figures.json` with
names in both languages, as the others), run the tool into
`~/.cache/claude-scratch-larshansen/o65/figures/`, and say which sheets are new. Nothing
drawn changes.

## 4. The mound's things left at 2

Order 57 left at 2: the mound-dweller's seat (hidden behind him), the entrance's
daylight, the pit, the lanterns. Look at each in place at phone size in both pages.
Redraw one only if the new drawing reads better there than the old (ADR 0056's rules
for the mound: no glamour, earth, stone, iron, old wood, light from its lanterns), with
before and after at four times and in place; else keep it and say why in a line. The
sliding wall's groove was tried in order 57 and kept: leave it. The maze's runs,
ghosts and fingerprints identical.

## 5. The reduced-motion test's second, the frame test's seven

`o56/after.md`: the reduced-motion test is about a second slower in the suite than
alone, and the frame test takes 7 s (more now with orders 60 to 64 on its walk). Find
where the time goes; mend it at its root if that is a small change to tests or tools
only; say what it was. Do not weaken what either holds.

Not this order: anything marked "Lars" in the roadmap's "Next"; the things left at 2 by
their ideas (the night skies, the Scream sky, Vigelandsparken's statues, Langkaia's own
drawing, Gamle Oslo's houses); the bar's layouts; Korketrekkeren's dusk; Akerselva's
trees; Holmenkollen's kid.

`for-lars.md`: at most three new lines in all, each in its place; its ten things stay
ten; its links stay green (`tools/links.ts`).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o65/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o65/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: items 1, 2, 3, 4, 5. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o65/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
