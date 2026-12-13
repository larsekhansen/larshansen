# Order 89: the arc in the hand, after

Written as the order went (`orders/89-the-arc-in-the-hand.md`; ADR 0071). Before: `before.md`. The run files and the sloppy player's
rates: `levels.md`. Scratch (pictures, run files, scripts): `~/.cache/claude-scratch-larshansen/o89/`.

## 1. Each item

| Item | | What |
|---|---|---|
| 1. Corner correction on head bumps | done | `corner: 4` in `SNAPPY`; `moveY` slides a rising head clear of a ceiling's corner it clips by 4 px or less |
| 2. One clock for every flight | done | `clock: 1.25`; `launch` and `bounce` multiply a throw's speeds by K (the rise made exact), and it falls by his own gravity (`thrown: "own"`) |
| 3. The apex hang | done | `apex: { below: 1.083, gravity: 0.5 }`: half gravity near the top of a held jump |
| 4. Ledge help and the dash's corners | done | `ledge: 3`; the dash's corners by `corner` (`round` in `physics.ts`) |
| 5. The addresses for Lars | done | `?debug&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0` (`snappyFor` in `render/feel.ts`); `for-lars.md` |

Each rule is a field of the kit's `Feel` that `CLASSIC` leaves off (`packages/pixelkit/src/config.ts`), set in `SNAPPY` alone
(`packages/pixelkit/src/snappy.ts`). The code that reads them: `stepBody`, `dashStep`, `moveY`, `launch`, `bounce`, and two helpers,
`round` and `clear` (`packages/pixelkit/src/physics.ts`), about sixty lines.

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
(`Body.peak`), and neither moves him into anything that hurts (`World.hurts`, which the viking game's map answers from the level's
hazards, live or resting; the reach search's world asks the same). Without the first, a dash at the top of a held jump (feet 46.1 px up)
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

Not on his clock: a flight where the world holds his speed in px a step (a jump on ground with no grip, the inrun's lip, the sledge's
jump). The world sets his speed across there every step (the sledge) or he leaves at the ground's own speed, so a K-times flight would
cross the same gaps in other places: Korketrekkeren's gap from the sledge, measured in order 71, and the inrun's flight to the rune. They
stay `thrown: true`, the world's clock, as ADR 0059 has it (tested: `snappy.test.ts`, the inrun the same step for step with order 89's
rules or without).

## 3. Where each rule fires

(To come: the census of each rule on the snappy routes and on the sloppy player's runs, by level.)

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
