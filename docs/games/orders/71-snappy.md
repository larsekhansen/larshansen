# Order 71: snappy

Written 7 December 2026, after order 70. Lars read the status of the work on 7 December
and answered through his other session (a relay; recorded in `conversations.md` by this
order, word for word):

> "tell it to go ahead and fix the clunk. can you also ask it to tighten up controls and
> movement to it feels more snappy. inspiration is silksong for this, which is super
> snappy and responsive and fast."

So this order changes play, for the first time since he left: the body. The inspiration
is a feel (instant response, strong control in the air, speed), not a thing to copy:
no move, name, look or sound of another game is taken. Nobody can feel anything on the
Pi (its browsers run no live frames): everything here is by measure, and Lars judges it
by playing. So the old body stays one switch away, exactly as it was. The world is NOT
retuned in this order: no route, platform, box, enemy, carrier or timing of a level
changes. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 68, orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b snappy origin/main`. First
  commit: this order, as `docs/games/orders/71-snappy.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o71/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014
  and 0055 stand; ADR 0003 is amended by this order (item 2). `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them on purpose under the new body and not at all
  under the old.
## 1. The clunk

Order 70 found (`apps/viking/tools/review/o70/after.md`): `feel`'s "arrive" compares a
carrier's rounded drawn position with the step before, so by Akerselva's logs it sounds
about 33 times a second for up to 48 s, and four at once in step by Langkaia's rafts.
Mend it in `apps/viking/src/render/feel.ts` so that "arrive" sounds once when a carrier
that was moving comes to rest at a stop (or whatever the code's own comments say it was
meant to mark; read them and the order that added it), never from rounding, and never
more than once for one arrival. With `tools/hear.ts`: the count of "arrive" a second at
both places before and after, each level's summed peak before and after
(`tools/hear/worst.json` taken again), and `o70/sounds.md`'s worst-case rows brought up
to date. A test that fails on the old code.

## 2. Two bodies in the kit, the old one the default

`packages/pixelkit/src/config.ts` has `MOVE`, `JUMP`, `LAUNCH` and `DASH`; `physics.ts`,
`surface.ts`, the viking's `game/play.ts`, `game/reach.ts` and tools read them. Make the
body's numbers a value that is passed or set, not constants read everywhere:

- a `Feel` (name it as fits the kit) holding every number of `MOVE`, `JUMP`, `LAUNCH`
  and `DASH`; `CLASSIC` is today's numbers exactly; the kit's default is `CLASSIC`, so
  the front page and anything that does not ask is as it was to the bit (28 of 28; the
  kit's and the landing's tests untouched and green);
- `stepBody`, `dashStep`, the surfaces, the launchers, the zones and the viking's reach
  searches take the body's feel from one place (the body carries it, or the scene sets
  it: choose what keeps a classic run byte-identical and say why);
- `MOVE`, `JUMP`, `DASH`, `LAUNCH` stay exported as the classic numbers for what still
  reads them outside play (docs, tools), each such reader looked at and named.

## 3. The snappy body

`SNAPPY`, in one small table with its two knobs at the top, so that "faster still" or
"a little less" is one line:

- **Time, by a factor `k` = 1.25.** His arcs keep their shape in space and are run
  through faster: run `1.6 k` (2.0 px a step); jump speed `5 k`; both gravities by
  `k * k`; the fastest fall by `k`; the dash the same three tiles in `10 / k` steps (8);
  the feather's jump as the jump. By arithmetic and by a test in steps: the held jump's
  height within 1 px of classic's 46 and its running reach within 2 px of 54; the
  feather's 91 and 101 within 2 px; the short hop's height within 1 px (the cut stays
  0.45); the dash 48 px level. If whole steps make one of these miss, adjust gravity,
  not the levels, and say what you did.
- **Response.** On the ground top speed from rest in 2 steps and rest from top speed in
  2 (classic 7 and 5); a full turn in 3 (classic 15). In the air a full turn in about 6
  steps (classic 23). The jump's buffer 8 steps
  (classic 6); coyote time stays 10 steps. Thrown by a launcher the lean stays as it is
  times `k`.
- **The world's grip is the world's.** Ice, belts, wind, the inrun and the launchers are
  the world (ADR 0003's two kit rules): on ice he must still slide (grip scales the
  snappy response as it scaled the classic one: say how, and show a table of steps to
  stop on each surface under both bodies); a belt, a push, a carrier and a launcher move
  him as they did in px a step.
- **No step lost between the hand and the body.** Measure in steps, for keys and for
  the touch pad and the jump button: from the event to the first step in which he
  moves or leaves the ground, under both bodies. If the page's input path costs a step
  (an intent read a frame late, a pad's slide threshold, a press handled on release),
  mend it for both bodies only where that keeps classic's run files identical (they are
  driven by intents, so it should); otherwise for snappy only. Landing: no step in
  which a pressed direction or jump is ignored; if a landing pose holds input, end that
  for snappy.
- **His drawing keeps up.** The run's frames by distance, not by time, so his feet do not
  skate at 2.0 px a step (say what it is now); the dust, the prints in snow and the
  answers of orders 54 to 66 (grass, birds) triggered as before; the camera's easing
  measured at a full-speed run, a turn and a dash at 390 x 844 and 844 x 390: he stays
  inside the same share of the screen as under classic, or the camera's look-ahead is
  scaled for snappy and said so (ADR 0043).

The viking page plays snappy by default. Classic is one switch away, in two places:

- the address: `?feel=classic` or `?feel=snappy`, remembered (the page's own store, with
  the care the page already takes when storage is not there);
- on the line map, one small control in the game's grain that says which body is on and
  changes it, in both languages (English "Feel: snappy" and "Feel: classic"; Norwegian
  "Følelse: kvikk" and "Følelse: klassisk"), a real button of a thumb's size by order
  61's measures, clear of the bar and the safe area at 360 x 640, 390 x 844, 844 x 390
  and 667 x 375, never over a station. It takes effect at the next level's start (or at
  once if that is safe: say which). The harness and `tools/links.ts` know the parameter.

Best times: a run under snappy is not comparable with one under classic. Keep them
apart (a time is kept by level and body), and say what happens to times already kept
(they are classic's).

## 4. What the faster body does to each level: a report, no retuning

The world keeps its speed, so he is a quarter faster against it. For every level and the
encore, under both bodies, into `apps/viking/tools/review/o71/levels.md`:

- every reach proof and every level test (what must be reachable is; what must not be,
  without the feather or the pole, is not): green under both, or named;
- the automatic players (the sloppy runs, seeds 201 to 260 at their two sloppiness
  settings; any better player the tools have): how many finish, in how many steps, hearts
  lost, deaths by place, classic beside snappy;
- by search or by reading the level: any place the faster body breaks what the level
  means: a carrier he must ride that he now outruns or cannot board, a chase (the
  plough, a boss's charge, anything that pursues) he now simply leaves behind, a timed
  gate or a volley he now walks through, a spot where the stronger steering in the air
  lets him land where the level's order of things is skipped, a place where 2.0 px a
  step puts him through or onto something the classic body never met (thin walls, one-
  tile ledges, the dash's 6 px a step against walls: prove no tunnelling), the kept
  fault of Holmenkollen's kid unchanged;
- a list for Lars, a line a level: easier, the same or harder, and what he might want
  retuned once he has felt it (speeds of the world by `k`? only some things?), with the
  number that says so. Do NOT retune; if a level cannot be finished under snappy at
  all, stop and say so first in the hand-back, and make the smallest mend only to the
  body, not the level.

## 5. Measured, since it cannot be felt

`apps/viking/tools/review/o71/feel.md`, classic beside snappy, in steps and in
milliseconds at 60 steps a second: rest to top speed; top speed to rest; a full turn on
the ground and in the air; press to leaving the ground; the jump's time up, down and
whole; the short hop; the dash; a tile crossed; the three-tile gap jumped, from press
to landing; the same on ice; from a hit to control again. One plot a row if the tools
can draw it (position against time, both bodies), as PNGs the planner will look at.

## 6. The decision, written down

- A new ADR, `docs/adr/0059-two-bodies-snappy-by-default.md` (the next free number if
  that is taken), by the house's form: the context (his words above, ADR 0003), the
  decision (two bodies; snappy the viking's default; `k` and the response numbers; arcs
  kept in space; the world not retuned yet; the front page and the maze on the old
  body), the consequences (the front page no longer feels the same as the viking game;
  times kept apart; the levels play easier until retuned), how to undo (the default is
  one line; the control; `?feel=classic`), what was not chosen and why (retuning the
  constants in place; changing gravity's shape; per-level bodies; a third body), and
  what waits for Lars (more or less `k`; the front page; retuning the world). ADR 0003
  gets an "Amended by 0059" paragraph and its line in the index; ADR 0048 (coyote) and
  0043 (the camera) only if their numbers changed.
- `conversations.md`: his words above with the date and that they came by relay; what
  was decided for him here and how to undo each.
- `for-lars.md`: this goes to the very top of its ten things in place of the weakest of
  them (ten stay ten): play Langkaia and Akerselva under both bodies with the map's
  control and say more, less or back; the addresses for both. `while-you-were-away.md`:
  two lines, in place.

Not this order: retuning any level, enemy or carrier; the maze; the front page; the
touch buttons' layout; sounds other than item 1; any drawing but the control of item 3
and his run's frames if they must follow distance; words but the control's; the plans
of 28 November.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); an ADR's amendment where a decision changed (ADR 0051 if a set
piece's rule did); `apps/viking/tools/review/o71/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o71/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green: the
  kit's default body is the old one, to the bit.
- Under the classic body: sloppy run files on seeds 201 to 260 for all 16 levels and the
  encore byte-identical with `origin/main`; every picture of the order 51 walk identical.
- The maze's runs and ghost replay identical (the maze is not touched).
- Under the snappy body: every reach proof and every level test green; new run files
  recorded as the new reference and how to take them written in the playbook.
- First script under 60 kB (56,043 bytes now) and no larger than now by more than 400
  bytes.
- The viking suite's time against `origin/main` the same hour: say what it adds; if more
  than 30 s, move the classic body's proofs to a check of their own named in the
  playbook's list of what a reviewer runs, keeping in the suite the classic run files'
  identity for three levels.

## If you cannot do all of it

Order: item 1; item 2; item 3; item 5; item 4; item 6. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. The tables of items 3 and 5; any pictures under `~/.cache/claude-scratch-larshansen/o71/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
