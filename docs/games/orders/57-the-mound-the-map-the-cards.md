# Order 57: the mound, the map and the cards

Written 30 November 2026, after order 56. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." and the theme of ADR 0058 (calm,
quaint, Nordic-national-romantic Oslo against loud neon glamour). Orders 51 to 56 looked at
everything drawn in the sixteen levels. Three places were outside that look: the maze in
the mound (Jernhaugen), whose figures order 36 redrew but whose walls, floors and things
have not been looked at since; the map between levels; and the cards and screens around
play (the opening card, a level's title, the end of a level, the pause). This order
looks at those by order 51's method and redraws what stands plain. Drawing only.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 56, the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o51/before.md` (the method), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b mound-map-cards origin/main`. First
  commit: this order, as `docs/games/orders/57-the-mound-the-map-the-cards.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o57/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003 and 0055 stand. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical with
  `origin/main`; the maze's runs and ghost replay identical. Front page 28 of 28 (so
  nothing the front page shares from the kit may change its pictures). First script under
  60 kB (56,013 bytes now) and no larger than now by more than 200 bytes.
- If a change does not read better than what it replaces, in place at phone size, keep the
  old and say so.

## 1. Look first: one table

`apps/viking/tools/review/o57/before.md`, a row a thing or a group of like things, with
pictures at 390 x 844 and 844 x 390 (the maze both inside the viking page and in its own
app, `apps/iron-maze`; both languages for anything with words):

- The mound: walls, floors, corners and doorways, the dark and its light, torches or
  lamps, the things on the floor, the doors, keys or whatever it has, the way out, its
  far end, the raven's place, its HUD and its level list.
- The map: the ground it is drawn on, the fjord, the lines and stations, each level's
  mark, where he stands, what is done and not done, Loki's mark for the encore, the
  secret way to the mound.
- The cards and screens: the opening card, a level's title card, the end of a level
  (times, coins), the encore's cards, the pause, "again", the settings if any.

For each: how much is drawn beside the levels as they now are (GRAIN.md's ramps, light
from the top left, the material's marks); whether it fits ADR 0058 (the mound is not
Oslo and keeps out of the glamour on purpose, ADR 0056: older, darker, iron and earth
and rune stone; the map and the cards are the calm side unless they are Loki's); whether
what can be pressed or gone through says so; a mark from 1 to 3 and a ranking.

## 2. Redraw from the top

As many as can be done well, each finished before the next, by the methods of orders 51
to 53. What must hold:

- The maze's play is untouched: its runs' fingerprints and ghosts identical, no wall,
  door, key, timing or sight line changed; what he can and cannot walk through reads at
  least as plainly as before (show it); its darkness stays as dark where the play
  depends on not seeing.
- `packages/maze` and `packages/pixelkit` are shared: the front page stays 28 of 28, and
  the maze's own app is shown before and after as well.
- The map and the cards: every touch target stays where it is, to the pixel, and as
  large; every word stays as it is (words are not this order's); text keeps its contrast
  (measure it) and its size; nothing new moves with reduced motion; both languages at
  360 wide still fit.
- The first script holds the opening card and perhaps the map's start: if a redraw would
  cost it bytes, put the drawing in a lazy file with no pop-in (show it) or leave it and
  say what it would cost.

## 3. Mark the table again

`apps/viking/tools/review/o57/after.md`: the table again, every remaining 3 and 2 named
with why; and add a short block each for the mound, the map and the cards to
`docs/games/handbook/for-lars.md` where a new question for him arises (only questions
this order raises; nothing else in that page is reworded).

Cost: no place more than +40 rectangles a frame at 390 x 844, kept and copied where it
holds still (ADR 0036). Nothing new moves with reduced motion.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next";
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o57/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o57/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add no more than 5 s).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1 for all three; item 2 from the top, a thing finished before the next; item 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o57/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
