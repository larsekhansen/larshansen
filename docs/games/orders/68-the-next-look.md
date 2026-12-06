# Order 68: the next look

Written 6 December 2026, after order 67. Lars has still not played: no route, box, speed,
timing, hearts, enemy placement or word changes. His standing word of 17 November: "keep
looking for more assets that should have increased details. and consider them with the
rest of the game. interaction, fit, thematics, etc." Order 67 marked everything again,
redrew every 3 and named the 2s it left, two of them as "the next for a look": Rådhuset
(its ferry, its tower's windows and reliefs) and Vigelandsparken's Monolith. This order
takes those, the small things beside them in that list, and one debt in the tests. All
of it but item 4 is drawing; item 4 changes no picture. `for-lars.md` is long enough:
add as little as you can to what he is asked. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 67, orders 51 to 53, 58 and 67 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and `apps/viking/tools/review/o67/before.md` and `after.md` (the last marks, and "For whoever draws next"), orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b next-look origin/main`. First
  commit: this order, as `docs/games/orders/68-the-next-look.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o68/` (not `/tmp`, which is RAM).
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

## 1. Rådhuset, looked at as one place

Order 67: "Rådhuset's ferry (a white hull with one band beside the bells and the kiosk)"
and "Rådhuset's tower windows and reliefs (small grey slits in rows, friezes of
strokes)". Take pictures of the whole level's set pieces in place first (start, middle,
end; 390 x 844 and 844 x 390; by day and under its sky) and say in
`apps/viking/tools/review/o68/before.md` what is plainest beside its neighbours now.
Then redraw, at least:

- the ferry: as Bygdøy's ferry of order 67 was done (plates and seams, the band lit along
  its top, a wheelhouse with framed windows, a funnel, a rail on stanchions), but its own
  boat, not a copy: the two are not the same ferry;
- the two towers' windows: set into the brick with a reveal in shade, a sill, their
  glass, lit after dark as now if they are lit now;
- the reliefs and friezes: invented figures and ornament in stone and painted wood by the
  kit's `silhouette` and `sculpt` where a figure is meant, not strokes. No real artwork
  is copied: they are of the kind, not the ones on the building.

What he stands on, rides or goes through keeps its place to the pixel. The carillon and
its bells (order 52) and the brick (order 28) stay unless they are now the plainest.

## 2. The Monolith

Vigelandsparken's Monolith: "it reads as the Monolith at a phone's size; its figures are
squares". Redraw it as the Wheel of Life was in order 67 (`silhouette`, `sculpt`, the
park's granite, lit from the top left by its own outline): a column of bodies climbing
and holding each other, rounded, each with a head, a back, limbs, thinning to the top;
its plinth and steps in dressed granite. Its outline, its height and anything he stands
on stay to the pixel. The park's other statues stay as they are (left by their idea).

## 3. The small things order 67 named

Each by the same method, each finished before the next, each left with a sentence if no
drawing reads better at its size:

- Holmenkollen: the lift by the tower, the station shelter, the snow cave (the big
  spruce stays: it is drawn as all the level's spruces are);
- Akershus: the well (its stones, its windlass, its roof if it has one) and the copper
  spire (its seams and patina, lit down its left);
- the fortress guard's coat: "a block of one plum with a strap". A figure: his box, his
  frames' count, his beat and his tell stay; more of the coat only (its folds, buttons,
  the strap's buckle, the hem), natural and glammed, by orders 38 to 40;
- Ekeberg's quarry: its faces in cut rock with their beds and joints, keeping its drill
  holes, cracks and rust stain;
- Fram's and Gjøa's rocking decks and the yard's boat on Bygdøy: planked as the hulls
  under them are now. They move: their boxes, their rocking and their timing stay to
  the frame.

Left on purpose, not this order: Stortinget's kiosk and machines (order 48 quietened the
station); Nordmarka's Ullevålseter, mound and Sognsvann shelter (in the dark); Gamlebyen's
guard towers' posts; Gamle Oslo's houses, church and block (ADR 0014); what is thrown; the
map's lanterns and the mound's pieces; everything `o67/after.md` says is left by its idea.

For items 1 to 3: each thing shown before and after at four times size and in place at
390 x 844 and 844 x 390, by day and under its sky. Each keeps every colour rule (ADR
0044's warning red, the paint, the roles; the tests of orders 37 to 67). Cost: no place
more than +60 rectangles a frame at 390 x 844, kept and copied where it holds still (ADR
0036). Nothing new moves with reduced motion. If a redraw does not read better in place
at phone size, keep the old and say so.

## 4. Three tests still drawing on the suite's thread

The roadmap's "Known debts in the tools" and order 65: the frame test's walk went into
workers (`game/framewalk.ts`, `frame.worker.ts`) and order 66's quiet count too
(`alive/quiet.worker.ts`). The palette, the warning and the reduced-motion tests still
draw on the suite's thread. Move their drawing into workers the same way, without
changing what any of them asserts:

- each test's assertions, names and count stay; the suite's count of tests does not fall;
- each is shown to fail still on a planted fault (one fault a test, taken out again), and
  the faults and what they printed are written down in `after.md`;
- the viking suite's time alone, twice, against `origin/main` the same hour: say what it
  saved. If one of the three saves nothing or cannot be moved without changing what it
  proves, leave it and say why.

No picture, no build output and no first-script byte changes by this item.

## 5. Mark the table again

`apps/viking/tools/review/o68/after.md`: order 67's list of what remained at 2, each line
marked again, every remaining 2 named with why it stays.

Not this order: anything marked "Lars" in the roadmap's "Next"; enemies' places; the
bar; words; Korketrekkeren's dusk; Akerselva's trees; Holmenkollen's kid.

`for-lars.md`: at most three new lines in all, each in its place; its ten things stay
ten; its links stay green (`tools/links.ts`).

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o68/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o68/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean; the first script's bytes; the viking
  suite's time against `origin/main` the same hour (add nothing: item 4 should take time off it).
- Front page 28 of 28; run files and the maze's runs as said above; pictures of every
  level differ from `origin/main` only where a redrawn thing stands, each named.

## If you cannot do all of it

Order: item 1; item 2; item 3 in the order written, each thing finished before the next; item 4; item 5 for what was done. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Pictures in `~/.cache/claude-scratch-larshansen/o68/shots/`: each thing before and
   after at four times size and in place.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
