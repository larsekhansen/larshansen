# Order 73: him, in motion

Written 7 December 2026, after order 72. Lars's relayed words of 7 December
(`conversations.md`): "tighten up controls and movement to it feels more snappy ...
super snappy and responsive and fast", and of 28 November: "more detail on the
character anyway". Orders 71 and 72 made the body snappy and brought the sounds, the
dust and the hand to its pace. What is left inside those words is how he LOOKS while
he moves: his frames were drawn and timed for the classic body (orders 23 to 25, 38 to
40). A quick body reads as quick only if the drawing says so on the very step: a lean,
a stretch, a skid, a trailing cloak. The inspiration named is a feel only: no pose,
look, move or effect of another game is taken; he stays the viking of GRAIN.md. This
order is drawing and its timing. It changes NO number of either body, no box, no
level, no rule of play, no word. He has not played yet. Do it well and stop.

The plans in `docs/games/handbook/plans-28-nov.md` are NOT decided and NOT this order. Keep
what you draw reusable if levels are later rebuilt: figures, props and materials first,
a level's own set pieces second.

## Before you start

- Read `CLAUDE.md`, `docs/games/HANDOVER.md`, `docs/games/handbook/` (start-here, playbook,
  lessons, roadmap, history, conversations, resources), `apps/viking/docs/DESIGN.md` and `GRAIN.md`,
  ADRs 0003, 0014, 0035, 0036, 0039 to 0058 (0044, 0046, 0049, 0050, 0051, 0058), orders 26
  to 28, 38 to 40, 47 to 72 (71, 72 and ADR 0059 and `apps/viking/tools/review/o71/` and `o72/` above all; orders 23 to 25 and 38 to 40 and GRAIN.md for his frames), orders 51 to 53, 58, 67 and 68 and their `apps/viking/tools/review/oNN/before.md` and `after.md` (the method and the last marks), orders 54 to 56 and ADR 0051 above all (what answers him, the resting rule, order 65's signs, flags and cannons), orders 41, 42 and 50 (the cards and the safe area), order 29 and ADR 0052 (the encore), orders 44 to 46 and their `apps/viking/tools/review/o45/` and `o46/` (the upright view; ADR 0043 the camera), the orders that built `apps/viking/src/alive/` and `feel` (find
  them in start-here's table) and order 34, ADR 0055 and `apps/viking/tools/review/o34/after.md` (the encore's tune), orders 23 to 25 and 29 where they added sounds, `packages/pixelkit/src/sfx.ts`, `apps/viking/src/game/tune.ts` and `tune.test.ts`, `render/feel.ts` (where sounds are asked for), the maze's `nomusic.test.ts`, and `resources.md`'s "Hearing the encore's tune", orders 36 and 37 and ADR 0056 (the maze), the orders and ADRs of the map and of the cards (find them in start-here's table).
- `git fetch origin`; `git checkout --no-track -b in-motion origin/main`. First
  commit: this order, as `docs/games/orders/73-him-in-motion.md`. Commit as you
  go. Do not push, do not delete any branch.
- Bun only; run scratch scripts with `bun --no-install` and import by path: nothing you run
  reaches outside this machine (no `bunx` for a tool not already installed). Stop preview
  servers by port (`fuser -k <port>/tcp`) and kill your own headless browsers by PID only
  (never pkill by pattern); remove the `/tmp/tmp-*.xpi` files your browsers leave; leave
  the `/tmp/shots-*` folders alone. Never pipe a long run's only output into `tail`.
  Pictures go under `~/.cache/claude-scratch-larshansen/o73/` (not `/tmp`, which is RAM).
- Do not add, commit or touch `post/`, `apps/landing`, `infra/` or `.github/`. ADR 0014,
  0003, 0055 and 0059 stand: neither body's numbers change, nor the three rules for the world's flights. `game/story.ts` and the limits in ADRs 0050 and 0052 are not yours
  to change. No real person, band, logo or artwork is drawn. Write only plain text into
  docs (no control characters).
- Run files, the maze's runs, the front page and the first script: as "Measures that must
  hold" says below; this order changes them under neither body.
## 1. Look first: every state of him, step by step, with both bodies

With the figures tool and the harness, strips of him one step a frame at four times
size, classic above snappy, for: rest to a full run; a full run to rest; a turn at a
run; the held jump from press to landing; the short hop; the feather's second jump; a
fall off an edge; a landing from a jump and from a long fall; the dash on the ground
and in the air; a hit and its knock; a bounce off an enemy; a throw from a launcher;
the sledge and the inrun; on ice; climbing out of water or whatever other states the
page has (list them from the code, do not guess). Write
`apps/viking/tools/review/o73/before.md`, a row a state: which frames show on which
steps, what clock picks them (steps, distance, speed, the event), and what is wrong
at the snappy pace: a pose that comes late, a cycle that slides (feet not matching
the ground covered), a pose held so short it is never seen (under 3 steps), a state
with no pose of its own (the turn, the dash, the fall's top), a squash that outlasts
the motion. Mark each 1 to 3 and rank.

## 2. Redraw and retime from the top of the ranking

By GRAIN.md's ramps and light from the top left, in his own colours, every box, hit
box and frame size kept (a pose may reach outside his box only as his cloak and hair
already do), expect:

- **The run**: feet by distance so they never slide with either body; with the snappy
  body a forward lean and the cloak and braid streaming a pixel or two further; from
  rest his first step is already a running pose (the snappy body is at a full run in
  two steps: no walk-up frames it never has time for).
- **The stop and the turn**: a skid pose (heels in, body back) on the steps he stops
  or turns at a run, with order 72's puff; back to rest or to the run without a pop.
- **The jump**: a stretch on the way up, a tuck or spread at the top chosen by his
  upward speed, not by steps, so both bodies and the short hop show each pose at the
  right height; the fall with arms and cloak up; the feather's jump its own pose.
- **The landing**: a squash sized by how far he fell, over by the time he is a tile
  on at a run (it must never hold his feet while the body moves), none after a hop.
- **The dash**: a pose of its own, low and long, with the streaks of order 72; in the
  air too.
- **The hit, the bounce, the throw**: looked at, mended only where a pose is missing
  or late.

Each chosen by the body's own numbers (speed, distance) where that makes one drawing
serve both bodies; where the classic body's look would change, keep its old frames
for it unless the new one is plainly better at its pace too, and say which you did,
state by state. With reduced motion: poses change, nothing extra moves. The front
page shares his drawing through the kit: its 28 pictures stay byte-identical, so
anything new is the viking page's or behind a default that leaves the front page as
it is. The maze's man (ADR 0056) is not touched.

Shown, a state: the strip before and after, classic and snappy, at four times size;
and three moments in place at 390 x 844 (Langkaia by day, Nordmarka in his lamp,
Holmenkollen's snow) so he reads against light, dark and white ground.

## 3. One sound left by order 72

Footsteps sound while he sits on Korketrekkeren's sledge and slides down the inrun:
none where his keys have no grip or he is carried (either body). Show the count with
`tools/hear.ts` before and after; nothing else of the sound changes.

Cost: no more rectangles a frame for him than now by more than 12, at any state.

## Docs, in the same change

HANDOVER; the handbook (start-here's table; roadmap's status table, "In flight", "Next" (take out each line this order closes); history.md is the planner's on merge;
lessons; resources); GRAIN.md and DESIGN.md where his frames are described; an amendment to ADR 0059 only if something of it was made more exact (no decision of it changes); `apps/viking/tools/review/o73/`. LEVELS.html's pictures retaken with
`apps/viking/tools/pictures.ts` where they changed and its words kept true; the figures
tool rerun into `~/.cache/claude-scratch-larshansen/o73/figures/`; say which sheets
changed and which are new.

## Measures that must hold

- `bun test` green in all four packages; tsc clean inside each app and from the repo root
  (the workspace's own tsc); `bun run build` clean.
- The front page 28 of 28 byte-identical, `apps/landing` untouched and its tests green.
- Sloppy run files on seeds 201 to 260 for all 16 levels and the encore byte-identical
  with `origin/main` under the classic body AND under the snappy body (order 71's
  reference, `o71/levels.md`'s sums): no body, level or rule of play changes.
- Every sound `tools/hear.ts` measures identical (`--check`) but item 3's, named. Pictures
  of the order 51 walk differ only where he stands in them, each difference his own
  drawing; say how many.
- The maze's runs and ghost replay identical (the maze is not touched).
- First script under 60 kB (56,612 bytes now) and no larger than now by more than 200
  bytes.
- The viking suite's time against `origin/main` the same hour: add no more than 10 s.

## If you cannot do all of it

Order: item 1; item 2 (the run and the turn, the jump and the landing, the dash, then the rest); item 3. Docs for
what was done are never skipped.

## Hand back

1. Per item: done, partly, not, and why.
2. Item 1's table and the strips before and after; pictures under `~/.cache/claude-scratch-larshansen/o73/shots/`.
3. Tests, tsc, sizes (each file that grew), front page, run files, the maze's runs, cost a
   frame.
4. What only a person can judge, as a list for Lars.
5. Departures, doubts, found and not fixed. Branch and commits. Confirm nothing of yours is
   left running.
