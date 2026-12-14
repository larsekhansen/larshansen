# Order 89: the arc in the hand, after

Written as the order went (`orders/89-the-arc-in-the-hand.md`; ADR 0071). Before: `before.md`. The run files and the sloppy player's
rates: `levels.md`. Scratch (pictures, run files, scripts): `~/.cache/claude-scratch-larshansen/o89/`.

## 1. Each item

| Item | | What |
|---|---|---|
| 1. Corner correction on head bumps | done | `corner: 4` in `SNAPPY`; `moveY` slides a rising head clear of a ceiling's corner it clips by 4 px or less |
| 2. One clock for every flight | done | `clock: 1.25`; `launch` and `bounce` multiply a throw's speeds by K (the rise made exact), and it falls by his own gravity (`thrown: "own"`) |
| 3. The apex hang | done | `apex: { below: 1.083, gravity: 0.5 }`: half gravity near the top of a held jump |
| 4. Ledge help and the dash's corners | done | `ledge: 3`; the dash's corners by `corner` (`round` in `assist.ts`) |
| 5. The addresses for Lars | done | `?debug&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0` (`snappyFor` in `render/feel.ts`); `for-lars.md` |

Each rule is a field of the kit's `Feel` that `CLASSIC` leaves off (`packages/pixelkit/src/config.ts`), set in `SNAPPY` alone
(`packages/pixelkit/src/snappy.ts`). The code that reads them: `stepBody`, `dashStep`, `moveY`, `launch`, `bounce`
(`packages/pixelkit/src/physics.ts`), and the two lifts' helpers, `round`, `slide` and `clear`, in `packages/pixelkit/src/assist.ts`,
which `SNAPPY` carries as `assist`: about sixty lines in all. The lifts went into a file of their own late, for the first script's
budget (part 6): in physics.ts they put it at 59,371 bytes gzipped, over the order's 59,100; carried by the snappy body they go with
the feel file (`vite.config.ts` puts `assist.ts` with `snappy.ts`), and the hazards go to the rules as boxes (`World.hazards`), not as a
function the first script builds.

## 2. Each rule

**Corner (G05, P3.8).** 4 px, Celeste's. Rising into a solid tile over one of his two columns and not the other, with no more than 4 px
of his head under it, he is moved across to the corner's edge if there is room, and the rise goes on. A dash whose front, moved into a
new column, meets a tile's corner no more than 4 px over his feet (a step, or a one-way ledge from its side) is lifted onto it; no more
than 4 px under his head (solid), dropped under it; the dash goes on its whole way. Tested both ways (`packages/pixelkit/src/arc.test.ts`):
helped at 1 to 4 px on either side; not at 5, not under a ceiling over both his columns, not with a one-way ledge overhead (no ceiling,
as before), not falling, not with the classic body or the rule off; the dash lifted onto a step and a one-way shelf at 1 to 4 px, dropped
under a lintel at 1 to 4, not at 5, not onto a step with no room over it, through a one-way shelf level as before at 5.

**Ledge (G05, P3.8-1).** 3 px. Falling (his speed down 0 or more) and moving toward a ledge (solid, or one-way from its side), his feet
no more than 3 px under its top as his front comes into its column: on it. Tested: put on a solid ledge and a one-way plank at 1 to 3
px; not at 4, not rising, not standing still in the air, not with no room over the ledge, not from inside a one-way ledge crossing into
its next column, not with the classic body or the rule off.

**Bounds on both** (found while measuring, `arc.test.ts`): neither lifts him higher than his feet have been since he left the ground
(`Body.peak`), and neither moves him into anything that hurts (`World.hazards`, the level's hazards' boxes, live or resting, which
the viking game's map carries; the reach search's world too). Without the first, a dash at the top of a held jump (feet 46.1 px up)
lifted him onto a ledge three tiles (48 px) up, which no jump reaches (ADR 0003's "at most 2 up"); and on Stortinget the ledge help put
him on a ledge whose top his jump had peaked 1.9 px under (column 21), and from up there the route met the pigeon after it from the side:
a heart. With it, a full jump run at a
ledge three tiles up from anywhere, solid or one-way, with or without a dash at any of its steps, never ends on it (`arc.test.ts`).

**Apex (G06, P3.2).** Celeste halves gravity while the jump is held and |vy| is under 40 px/s, with a gravity of 900 px/s²: a window of
40/900 s of its gravity either side of the top. The same window of the snappy body's rising gravity (0.406 px a step²) is 1.083 px a
step; gravity there is halved. Only his own jump, held: not in a throw, not after walking off an edge with the jump held, not on the
ground. A jump let go keeps the cut (0.45) and never comes under 1.083 rising slowly with the jump held, so the short hop is the same hop,
step for step (tested with holds of 1, 3 and 6 steps).

| | Classic | Snappy before | Snappy after |
|---|---|---|---|
| Held jump, high (px) | 45.6 | 45.0 | 46.1 (+1.1) |
| Steps in the air | 34 | 27 | 32 |
| Steps within 4 px of the top | 10 | 8 | 11 |
| Running jump, far (px) | 54.4 | 54.0 | 64.0 (+10) |
| Short hop: high, far at a run, steps | 12.4, 27.2, 17 | 13.1, 28.0, 14 | 13.1, 28.0, 14 |
| The feather's two jumps: highest, farthest | 91.2, 108.8 | 90.0, 108.0 | 92.3, 126.0 |

The held jump is 1.1 px higher than before (0.5 px over the classic body's). It is 10 px longer at a run: the hang is 5 more steps in
the air at the top, at a full run 2 px a step. Celeste's hang adds about a seventh to its jump's time in the air; this one a fifth.

**Clock (G07, P3.3).** What the world throws him into (a stomp's bounce, a cannon, a drum, a sheep's bounce, a hit's knock, a spiky
thing's landing) flies on his clock: the speeds times K (1.25), falling by his own gravity, as his own jump does. With the fixed step
(speed added, then position) an arc is not quite the same in space when its speeds go up K times and its gravity K² (a step's
gravity is spread differently over it): the bare scaling landed a cannon 3 px short. So the speed up is K v less (K - 1) G / 2K, which
makes the rise exact; the fall is left with under 0.6 px, from the step where gravity switches at the top. Every throw sampled by
distance against its old arc (`arc.test.ts`, "every kind of throw flies the same arc in space"):

| Throw | Steps, before / after | Farthest apart in space (px) |
|---|---|---|
| Cannon (4, -6) | 42 / 34 | 0.56 |
| A throw back and up (-3, -7) | 50 / 40 | 0.44 |
| Drum (7) | 50 / 40 | 0.02 |
| Sheep (7) | 50 / 40 | 0.02 |
| Stomp, held (6) | 42 / 34 | 0.02 |
| Stomp, let go (4.2) | 29 / 23 | 0.03 |
| A hit's knock (1.8, -3.2) | 22 / 17 | 0.42 |
| A spiky thing's landing (1.8, -4.2) | 29 / 23 | 0.25 |
| A bounce at a full run, steered | 50 / 40 | 0.24 |

Where it lands differs by less than a step's travel (the cannon 2 px further, the knock 1.4 px shorter). In the air his keys answer at
his pace (`feel.ts`: a flight on his own clock is drawn and steered at his pace, as his jump is).

A throw with speed across (a cannon, a knock, a spiky thing's landing) is steered only gently: his keys lean on it by `launch.steer` a
step, never past the speed it has or a run. Found while measuring Akershus's cannon: on his clock the lean, at its old size a step over
four fifths of the steps, came to 0.64 of what it was, and a cannon leaned against came down 21 px further than before (22.9 px apart in
the air). So on his clock the lean is K² times a step (`stepBody`), and a flight leaned on is the one it was (`arc.test.ts`, "a throw
leaned on"):

| Throw, leaned on | Steps, before / after | Farthest apart (px) | Lands, before / after (x) |
|---|---|---|---|
| Cannon (4, -6), against | 42 / 34 | 0.52 | 511.6 / 511.9 |
| Cannon (4, -6), with | 42 / 34 | 0.56 | 568.0 / 570.0 |
| Cannon (-3, -7), against | 50 / 40 | 0.48 | 329.7 / 330.1 |
| A hit's knock, against | 22 / 17 | 0.31 | 376.2 / 376.7 |
| A spiky thing's landing, against | 29 / 23 | 0.29 | 425.0 / 424.8 |

Not on his clock: a flight where the world holds his speed in px a step (a jump on ground with no grip, the inrun's lip, the sledge's
jump). The world sets his speed across there every step (the sledge) or he leaves at the ground's own speed, so a K-times flight would
cross the same gaps in other places: Korketrekkeren's gap from the sledge, measured in order 71, and the inrun's flight to the rune. They
stay `thrown: true`, the world's clock, as ADR 0059 has it (tested: `snappy.test.ts`, the inrun the same step for step with order 89's
rules or without).

## 3. Where each rule fires

**On the scripted routes** (`FEEL=snappy ROUTES=snappy`, every level and the encore, each firing counted in a copy of the code that
reports it, `o89/bin/census.ts`): every route clear, no heart lost, the times as before to the tenth (Akershus 55.4 s on its new route).
The corner, the dash's corners and the ledge never fire on a route: the routes were made without them and land clean. The hang is in
3,817 steps (36 to 358 a level; none on Korketrekkeren, which is the sledge), and 85 throws fly on his clock (0 to 15 a level).

| Level | Route | Corner | Dash over / under | Ledge | Apex (steps of the hang, places) | Clock (throws) |
|---|---|---|---|---|---|---|
| Langkaia | clear 57.1 s, 0 hearts | 0 | 0 / 0 | 0 | 261, 48 | 5 |
| Akershus | clear 55.4 s, 0 hearts | 0 | 0 / 0 | 0 | 358, 60 | 15 |
| Rådhuset | clear 72.8 s, 0 hearts | 0 | 0 / 0 | 0 | 270, 42 | 7 |
| Slottet | clear 57.2 s, 0 hearts | 0 | 0 / 0 | 0 | 216, 32 | 2 |
| Holmenkollen | clear 43.6 s, 0 hearts | 0 | 0 / 0 | 0 | 126, 28 | 2 |
| Akerselva | clear 58.1 s, 0 hearts | 0 | 0 / 0 | 0 | 237, 50 | 0 |
| Nordmarka | clear 57.0 s, 0 hearts | 0 | 0 / 0 | 0 | 157, 32 | 1 |
| Stortinget | clear 59.9 s, 0 hearts | 0 | 0 / 0 | 0 | 274, 45 | 6 |
| Ekeberg | clear 59.5 s, 0 hearts | 0 | 0 / 0 | 0 | 207, 40 | 8 |
| Gamle Oslo | clear 65.8 s, 0 hearts | 0 | 0 / 0 | 0 | 289, 51 | 15 |
| Bygdøy | clear 64.5 s, 0 hearts | 0 | 0 / 0 | 0 | 297, 53 | 2 |
| Vigelandsparken | clear 40.5 s, 0 hearts | 0 | 0 / 0 | 0 | 180, 36 | 1 |
| Korketrekkeren | clear 49.6 s, 0 hearts | 0 | 0 / 0 | 0 | 0 | 3 |
| Østensjøvannet | clear 41.0 s, 0 hearts | 0 | 0 / 0 | 0 | 351, 69 | 1 |
| Bjørvika | clear 66.5 s, 0 hearts | 0 | 0 / 0 | 0 | 216, 39 | 2 |
| Gamlebyen | clear 93.2 s, 0 hearts | 0 | 0 / 0 | 0 | 342, 58 | 12 |
| The encore | clear 22.1 s, 0 hearts | 0 | 0 / 0 | 0 | 36, 7 | 3 |

Where the hang fires within two tiles of a hazard (Bjørvika's, 27 steps) it is a jump over it, as before; neither lift fires on a
route, so none is near one.

**On the sloppy player's runs** (2,040 runs, seeds 201 to 260 at ±2 and ±4, the snappy body on its own routes): where the corner and
the ledge do fire is where a late or early key puts a jump a few pixels wrong. Firings (the three places with the most, column,row:
count):

| Level | Corner (head) | Ledge | Clock (throws) |
|---|---|---|---|
| Langkaia | 0 | 44 at 11 places (213,13: 11; 141,16: 6; 154,8: 5) | 2,370 |
| Akershus | 109 at 5 (217,18: 49; 241,7: 23; 253,7: 22) | 132 at 10 (15,34: 40; 223,16: 24; 223,20: 16) | 6,923 |
| Rådhuset | 0 | 4 at 1 (76,48) | 3,978 |
| Slottet | 0 | 19 at 2 (226,14: 14; 211,16: 5) | 1,925 |
| Holmenkollen | 10 at 1 (31,10) | 2 at 2 | 1,180 |
| Akerselva | 0 | 65 at 6 (227,29: 30; 40,12: 15; 142,19: 7) | 635 |
| Nordmarka | 0 | 17 at 3 (158,18: 8; 82,18: 5; 102,18: 4) | 1,148 |
| Stortinget | 0 | 71 at 10 (163,16: 22; 78,14: 19; 72,16: 12) | 3,031 |
| Ekeberg | 2 at 1 (50,11) | 82 at 8 (83,10: 45; 177,11: 8; 75,12: 7) | 5,400 |
| Gamle Oslo | 0 | 73 at 6 (175,16: 42; 132,2: 12; 174,14: 8) | 21,956 |
| Bygdøy | 9 at 1 (211,18) | 45 at 7 (62,16: 12; 98,11: 7; 247,13: 7) | 1,678 |
| Vigelandsparken | 51 at 2 (153,19: 50) | 19 at 3 (175,16: 12; 153,17: 5) | 1,409 |
| Korketrekkeren | 0 | 0 | 1,443 |
| Østensjøvannet | 0 | 12 at 4 (244,15: 5; 102,15: 4) | 450 |
| Bjørvika | 0 | 8 at 2 (127,14: 4; 118,14: 4) | 1,494 |
| Gamlebyen | 0 | 75 at 8 (11,18: 46; 43,13: 10; 35,17: 6) | 6,355 |
| The encore | 0 | 0 | 1,810 |
| All | 181 | 668 | 63,185 |

The dash's corners never fired (the pole's dash is in few levels, and its routes dash in the open). The hang: 2.1 million steps.

**The sloppy player's finishing rates** (`levels.md` has the whole table): 1,855 of 2,040 runs finished before, 1,938 after (90.9 to
95.0 per cent), and 1.10 hearts a run to 0.98. Fifteen of the seventeen rose or held; two fell by more than 2 points at one ±k:

- **Holmenkollen at ±4**: 50 to 44 of 60 (±2 rose, 55 to 58). The runs lost end on the deck before the inrun (and one before the kids'
  jump), where no rule acts: the ±4 player let go of the way a few steps late, came onto the top of the inrun, walked back up it, and
  the inrun took him down with the way held back and no jump at the lip. Which runs draw the late key moves with every change upstream.
  On 120 seeds more (301 to 420, ±4) the branch finished 101 against origin/main's 94. Not mended.
- **Nordmarka at ±4**: 52 to 50 of 60, the two runs lost to game over in the troll's third round; ±2 held at 59. On the 120 seeds more,
  99 against 102. The fight's hurts shift from the troll's slam to its wind-up (the hang brings him down from the wave later) but do not
  rise in all (83 to 97 on the first seeds, 204 to 191 on the others), and the same 120 seeds gave 104 with the code a step earlier (the
  lean of part 2 not yet in): the count moves by three runs either way with any change. Within the noise as far as can be told; not
  mended. A person who holds jump over the wave lands a twelfth of a second later.

Akershus fell for a cause (the hang meeting a crow, and a hop into a cannon) and its route was mended (part 4): 52.5 to 85.8 per cent.

## 4. The routes

- **Vigelandsparken** (`levels/routes/vigelandsparken.ts`, a snappy route of its own since this order): off the step that comes and goes
  it aims a tile shorter onto the plinth. With the hang he came down on the plinth statue's head (stone while he faces it) by half a
  pixel, walked on off it with his back to it, and it woke under him: a heart. The rule did nothing wrong; the route aimed for the
  middle of the column the statue stands at the edge of.
- **Rådhuset** (`levels/routes/radhuset.ts`): a third of a second on the square before the stomp on its pigeon. With the hang the
  stomp came after the bot's 30 steps of holding the jump, a bounce as from a jump let go, lower and sooner; the camera came down to him
  25.6 CSS px in one frame on the 667 x 375 phone with its notch (24 the most, `game/frame.test.ts`), and the gull at column 146 began
  its wind-up a step before it was in view on the three upright phones. Standing 20 steps first, neither (a scan of 9 places and
  lengths: 20 before the stomp is the first that clears both).
- **Akershus** (`levels/routes/akershus.ts`, a snappy route of its own since this order, for the sloppy player; `leap` in `game/bot.ts`
  took a `hold` for it, 40 as before when not given). The scripted route was clear with no heart either way; the sloppy player at ±2
  finished 31 of 60 against 36 before. Two places. The leap over the wall-walk's first gap (column 62) now lets go of the jump at step
  13, where the hang would begin: held, he came down past the crow at column 66 five to eight pixels higher than before (at x 1031, y
  300 against 308), into its low swoop; the crow hit him in 17 runs of 60 at ±2 (8 before), knocked him back into the gap, and the run
  was lost. And the cannon at the end of the wall over the ditch (column 121) is walked into without first walking to it: stopped short
  by a late key, the walk hops (it hops whatever stops him), the hop with its hang came down in the cannon's mouth, the cannon fired him
  while the walk was still steering back for its mark (the throw's steering took his speed across from 4.25 to 0.9 px a step over the
  shot, measured before the lean was mended, part 2; a cannon leaned against on origin/main falls short as far), and he fell short into
  the ditch. 28 runs of 120 ended there after the rules, as many as before; with the crow's leap mended, 42, since more runs came that
  far. With both (and the lean of part 2): 58 of 60 at ±2 and 45 of 60 at ±4 (36 and 27 before the order).
- **The feather's way to Rådhuset's bracteate** (`levels/levels.test.ts`, the snappy body's only): the second jump at step 18 now goes
  higher (the hang at both tops) and carried him over the bracteate and off the roof; letting go of the way 30 steps in, he comes down on
  it.

## 5. What moved in the tests, and why

- `alive/him.test.ts`, the jump's poses at the same heights with either body: the fall pose's lowest is his last step in the air, which
  lies anywhere within that step's fall of the ground; with the hang the snappy body's came 1.2 px over the ground where the classic
  body's comes 4.7. The test now holds that one to "within the step's fall" for each body; every other pose's start and end still to
  2.5 px of the classic body's.
- `game/frame.test.ts`, Akershus's brazier after the cannon (a known exception to ADR 0008's second since order 84, 58 steps): the
  cannon's arc on his clock is the same in space, run through in four fifths of the time, so the brazier is in view 50 to 52 steps
  before it is within a tile of him on the three upright phones. `SHORT` says 50 and why.
- The order 71 tests of the snappy body's arcs and of the world's flights (`snappy.test.ts`) are the body before order 89 now
  (`without(SNAPPY, RULES)`); the new rules have their own (`arc.test.ts`).

## 6. The measures

- **Tests** (pass and fail counts read): the kit 215 pass 0 fail, the maze 269/0, the front page 18/0, the QR page 23/0; the viking
  suite 862 pass 0 fail, and with `REACH=classic` 862/0. The kit's new tests (`arc.test.ts`) take each rule both ways (part 2).
- **tsc**: clean inside each of the seven (`apps/viking`, `apps/landing`, `apps/iron-maze`, `apps/portfolio`, `apps/qr`,
  `packages/pixelkit`, `packages/maze`) and from the root. **`bun run build`** from the root: clean.
- **The first script**: 59,079 bytes gzipped (58,810 before, +269), under the 59,100. With the lifts in `physics.ts`, as the order
  had it, it was 59,371: so they moved to `assist.ts` (part 1, and a departure in part 8).
- **Each chunk's growth** (gzipped, `gzip -c`, origin/main's build against the branch's; `o89/work/chunks-final.txt`): the first
  script (`index`) +269; the feel file (`feel`, `snappy.ts` and now `assist.ts`) 93,452 to 93,985, +533; the snappy routes' chunks
  Rådhuset +89, Akershus +73 (its own route, new), Vigelandsparken +37; every other chunk -9 to +3, the minifier's names moving. All
  the scripts together +916 bytes.
- **The front page**: 28 of 28 pictures byte-identical with origin/main's, on the final build (`apps/landing` untouched; it builds
  the kit's `physics.ts`, which every body's `peak` now touches).
- **The classic body's run files**: all seventeen byte-identical with order 70's, on the final code; the snappy body with the four rules
  off, all seventeen as order 71's (`levels.md`, part 1).
- **The maze**: its 18 runs as origin/main's, its seven ghosts byte-identical, origin/main's ghosts replayed on the branch all in the
  finish.
- **`hear.ts --check`**: none at -1 dBFS or over (the loudest the encore's tune with its effects, -1.6 dB), as before.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, the phone's view, the snappy body): 362 of 380 frames
  byte-identical with origin/main's; 18 changed, nine places under both skies, all by the clock rule. At eight of them (Akershus 110
  and 198, Rådhuset 110, Holmenkollen 88, Stortinget 242, Nabolaget 154, Østensjøvannet 110, Bjørvika 176) the walk sets him down on
  something that knocks him back at the first step, and the knock now flies on his clock (1.8 and -3.2 px a step become 2.25 and
  -4.04), so the camera, which leads on his speed, stands elsewhere. At Akershus 176 the cannon's dotted aim is drawn: the same curve,
  its dots a fifth further apart (`o89/work/akc176.png`). The walk again on the final build (after the lifts moved and the speed
  fixes): all 380 frames byte-identical with the first branch walk.
- **The census of what lies over a target** (`tools/words.ts --what=targets`, cut to what a level and the map put up: a level at a
  first visit and returning, the encore, the map, a level's card; 390 x 844, both languages, with a notch and without; 20 frames):
  origin/main's build and the final one give the same lines, word for word. Four frames have a fault on both, the same one: a level's
  card, under whose bar the site's links lie (16.5 % of "Gamle Oslo" covered, and the rest); the rules draw nothing, so none moved.
- **links.ts**: `--form` 141 addresses, no fault; for-lars's ten new addresses (numbers 39 to 48) opened on the final build, 10 of 10
  came up as named.
- **The suite's time** (the viking suite alone, origin/main's archive and the branch in turn, the same hour): origin/main 285.9 s, the
  branch 290.1, origin/main 285.8, the branch 290.8 (00:46 to 01:01): +4.3 and +4.9 s, inside the 15. Before the two speed fixes (next)
  it was +30.5 and +25.7 (285.1 against 315.6, 287.3 against 313.0), over it; with `REACH=classic` on the final code 862 pass, 0 fail,
  296.1 s. All in `o89/timing/times.txt`.
- **The reach searches** (every level's snappy search, one after another in one process): origin/main 357.6 s, the branch 377.6
  (+5.6 %), the spots each found within a few of origin/main's (the rules reach a little more here and a little less there: Langkaia
  3,014 to 2,960, Bjørvika 4,826 to 4,898). Before the fixes, 355.5 to 515.0 (+45 %): Holmenkollen 13.6 s to 22.0, Nordmarka 3.9 to 6.4,
  though Holmenkollen alone in a process was only 12.7 to 14.0. The cause, found by turning the rules off in turn: with `corner` and `ledge`
  off the branch took what origin/main took. The body's `peak` was first written at its first step, which gave the engine more shapes of
  body the more levels a process had searched; and `round`, called at every falling step that moves across, made a closure each time.
  Every body is now made with `peak` (`createBody`, `peak: undefined`) and `round` has no closure. After the fixes the snappy body's run
  files on its own routes are the same, byte for byte (all seventeen), and so are the classic body's and the rules-off body's (four
  levels each). The step time of the scripted routes, origin/main against the branch: 25.33 and 25.40 µs a step against 26.00 and 25.77
  (+2.6 % and +1.5 %; the routes take 1,003 steps more in all, 56,836 to 57,839).
- **Frame time** (`?debug&perf`, headless Firefox on the Pi, 390 x 844 at a ratio of 1, order 82's 85 places with the page's own
  body, origin/main's build and the final one in turn, twice): 42.55 and 41.94 ms on average against 41.51 and 41.74, -1.5 % over both
  rounds (the medians 40.7 and 39.8 against 39.2 and 39.0): inside the 2 %. Draws differ at 46 places, from -1.9 % to +45.6 %, because
  `auto&steps=N` has the snappy body elsewhere at step N; the most at Stortinget's three heavy places (2,260 to 3,291), where the frame
  time stayed (33.5 to 34.3 ms). The heaviest frame of all 8,851 draws before, 8,852 after. `o89/work/perf-*.tsv`, `bin/perf89.py`.

## 7. Pictures

In `~/.cache/claude-scratch-larshansen/o89/shots/`, before blue and after orange, a dot a step:

- `level-langkaia-0-90.png`: the first ninety columns of Langkaia on the scripted route, his feet before and after: the longer jumps,
  and the first stomp now a bounce as from a jump let go (the bot's stomp, part 7).
- `arcs-open-sky.png`: the held jump, the hop, a cannon, a sheep, a stomp held, a knock, overlaid: the jump longer and higher at the
  top, the hop the same, every throw the same arc in space in four fifths of the steps.
- `case-corner.png`: a head bump 3 px under a ceiling's corner: before, stopped; after, slid clear and on up.
- `case-ledge.png`: a fall past a ledge, reaching it a pixel or two low: before, down past it; after, on it.
- `case-dash.png`: a dash at a step whose top is 3 px over his feet: before, stopped against it and down; after, over it and on.
- `level-akershus-40-120.png`: Akershus from column 40 to 120 on the scripted route: the first cannon's arc on his clock.

## 8. Departures, doubts, and what was found and not fixed

- **Departure: the lifts' logic is not in `physics.ts`** (`packages/pixelkit/src/assist.ts`, carried by `SNAPPY` as `assist`): the
  order said to keep it there; there it put the first script at 59,371 bytes, over the 59,100. The calls stay in `physics.ts`.
- **Doubt: the first script is 21 bytes under the line** (59,079 of 59,100): the next change to `physics.ts` may cross it.
- **Found and fixed: the reach search ran 45 % slower** with the first code (the body's `peak` added at its first step; a closure in
  `round`), the suite 26 to 30 s slower; now +6 % and +4 to +5 s (part 6). Every body is made with `peak`, the classic one too.
- **Departure: the world's own flights keep the world's clock** (`physics.ts`, `thrown: true`): a jump on ground with no grip, the
  inrun's lip and the sledge. The order asked for one clock for every flight; these hold his speed in px a step, and on his clock they
  would cross the levels' gaps elsewhere (ADR 0059's reason, kept).
- **Departure: Akershus's brazier after the cannon is in view 50 steps before it reaches him** (`game/frame.test.ts`, `SHORT`), 58
  before; ADR 0008 asks 60. The cannon's arc is the same in space and sooner; the brazier and the cannon did not move.
- **Doubt: the running jump is 10 px longer** (54 to 64, a fifth; Celeste's hang adds about a seventh to its time in the air). The
  levels' gaps were made for 54; every scripted route clears and the sloppy rates rose overall, but a hand may overshoot a small ledge.
- **Doubt: hazards are known to the rules only as the level's `hazards`** (`levelMap` in `game/play.ts`): an enemy or a thrown thing is
  not, so a lift could set him beside one. No firing in the census lies near a hazard; the enemies near a firing are listed in part 3.
- **Doubt: the bounds' 1e-6 px** (`round` in `assist.ts`): a lift is allowed when the ledge's top is no higher than his highest feet
  less a millionth of a pixel; tested at 0.5 px either side, not at the float's edge.
- **Found, not fixed: the bot's stomp holds the jump 30 steps** (`stomp` in `game/bot.ts`); with the hang a snappy jump is 32 steps, so
  most scripted snappy stomps now come down after the jump is let go and bounce as a stomp not held (held 58 to 24 across the routes).
  Holding 40 for bodies with a hang put them back (50 held) but made Nabolaget's plough fight 65.8 s to 130.2 s and Rådhuset 72.8 to
  76.8; left as it was. A person who holds jump bounces held.
- **Found, not fixed: incidental stomps vanish**: the scripted snappy routes stomp 54 times after, 65 before. Every stomp a route asks
  for still happens; those that went were by the way, a walk's hop over an enemy that used to come down on it (Slottet 4 to 0,
  Holmenkollen 3 to 1, Bygdøy 4 to 2, one each in Nordmarka, Østensjøvannet and Gamlebyen): the longer jump clears them. No route lost
  a clear or gained a heart by it.
- **Found, not fixed: the walk's hop holds the jump** (`walk` in `game/bot.ts`, `keys(dir, true, ...)`): a bot's hop over a step is a
  full held jump with the hang; at Akershus's cannon that carried a hop into the cannon's mouth (mended in the route, part 4). Other
  walks may meet the same in places the census did not find.
- **Found, not fixed: on the classic routes the snappy body's sloppy rates fell** at Vigelandsparken (100 to 52), Holmenkollen (81 to
  66) and Ekeberg (35 to 21), each at the place its own snappy route already mends (the plinth statue; the deck before the inrun; the
  sheep's bounce). The snappy body plays its own routes; those rates rose (part 3). The classic routes cannot change (the classic run
  files).
