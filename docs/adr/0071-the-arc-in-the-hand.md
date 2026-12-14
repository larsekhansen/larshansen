# 0071. The arc in the hand: four rules a player never notices, only misses, in the snappy body

Decided 2026-12-13 by the order 89 implementer, on the lead's order (`docs/games/orders/89-the-arc-in-the-hand.md`), from the aspect
map's P3 (movement and physics feel: P3.2, P3.3, P3.8), gaps G05 (#305), G06 (#306) and G07 (#307). Amends [0003](0003-fixed-body-constants.md)
and [0059](0059-two-bodies-snappy-by-default.md). Within [0048](0048-the-edge.md) (coyote and buffer as they are),
[0061](0061-heard-and-felt.md) (the presses kept: G08 was done there and is not redone), [0001](0001-front-page-is-the-cloth.md) and
[0005](0005-checking-without-a-player.md) (the front page untouched), which stand. Before and after: `apps/viking/tools/review/o89/`.

## Context

Lars holds the games to Silksong's bar; of its controls he said "its really godlike here", and of ours "it really doesnt feel polished".
The aspect map scored P3 2.5 of 4. What the best games in the genre do quietly, and the snappy body did not (`o89/before.md`):

- **G05.** A jump that clipped a ceiling's corner by a pixel stopped dead; a dash that clipped a step's or a lintel's corner stopped at
  it; a fall a pixel or two short of a ledge fell on past it.
- **G06.** One gravity all the way up: no hang at the top in which to aim a landing.
- **G07.** His own jumps ran on the snappy body's clock (K = 1.25 times the classic one); everything the world threw him into (a stomp's
  bounce, a cannon, a drum, a sheep, a knock) flew on the classic body's slower clock. After a stomp he floated like someone else.

Celeste is the measured reference: corner correction of 4 px, and half gravity near the top of a held jump (while its speed is under
40 px/s, where its gravity is 900 px/s²).

## Decision

Four rules, each a field of the kit's `Feel` (`packages/pixelkit/src/config.ts`) that `CLASSIC` leaves off and `SNAPPY` sets
(`packages/pixelkit/src/snappy.ts`). The classic body (the front page, the maze, `?feel=classic`, `REACH=classic`) steps as it did, to
the bit.

1. **Corner** (`corner: 4`, px). Rising into a ceiling with only the outer 4 px or less of his head under it, he is slid sideways clear of
   it and the rise goes on (`moveY` in `physics.ts`, `slide` in `assist.ts`); only while rising, only into room that is free. A one-way ledge overhead is no
   ceiling, as before. A dash whose front clips a corner at his feet by 4 px or less (a step, a ledge, solid or one-way from the side) is
   lifted onto it, and at his head by 4 px or less (a lintel) dropped under it; the dash goes on (`round` in `assist.ts`).
2. **Ledge** (`ledge: 3`, px). Falling past a ledge he moves toward, his feet 3 px or less under its top, he is put on it.
3. **Apex** (`apex: { below: 1.083, gravity: 0.5 }`). With the jump held and his speed up or down under 1.083 px a step, gravity is
   halved. 1.083 is Celeste's window (40 px/s at 900 px/s², a time of 2.7 steps of its gravity) in the snappy body's rising gravity
   (0.406 px a step²). Not in a throw, not after walking off an edge (`coyote`), not on the ground. A jump let go keeps its cut (0.45), so
   a short hop is the hop it was, step for step.
4. **Clock** (`clock: 1.25`, K). What the world throws him into flies on his own clock: its speeds times K, falling by his own gravity,
   so the arc is the same in space and run through in four fifths of the time (`launch` and `bounce` in `physics.ts`; `thrown` is
   `"own"`). The launch speed up is K v less (K - 1) G / 2K (G his gravity for that way): the fixed-step integration is not quite
   scale-free, and that term makes the rise exact; what is left, from where gravity switches at the top, is under 0.6 px.

Bounds on all four: the corner and ledge rules never lift him higher than his feet have been since he left the ground (`Body.peak`):
so a ledge out of a jump's reach stays out of it, with the pole's dash too (three tiles up: `arc.test.ts`); never into a solid tile, out
of the world, or into anything that hurts (`World.hazards`: the viking game's map carries its hazards' boxes, live or resting). Where the world
holds his speed in px a step (a jump on ground with no grip, the inrun's lip, the sledge), the flight stays on the world's clock
(`thrown` is `true`), as 0059 has it: scaled, Korketrekkeren's gap from the sledge and the inrun's flight to the rune would change.

The numbers (`o89/after.md`): the held jump 45.0 px high to 46.1 (+1.1; classic 45.6), its running reach 54 px to 64, 27 steps in the
air to 32, 8 steps within 4 px of the top to 11; the short hop 13.1 px, 28 px, 14 steps, unchanged; the feather's second jump 90 to 92.3
high and 108 to 126 far. The world's throws: each arc the same in space within 0.56 px (sampled by distance), in about four fifths of
the steps (a cannon 42 to 34, a sheep 50 to 40, a held stomp 42 to 34, a knock 22 to 17).

**Switches, under `?debug` only**: `&corner=0`, `&ledge=0`, `&apex=0`, `&clock=0` turn a rule off (`snappyFor` in
`apps/viking/src/render/feel.ts`); all four off is the snappy body before order 89, byte for byte (its run files are order 71's and 72's).
The review's tools take `OFF=corner,ledge,apex,clock` (or `OFF=all`) the same way (`tools/review/common.ts`).

## Consequences

- The two lifts' code is the kit's `assist.ts`, carried by `SNAPPY` (`assist`) and built into the feel file with `snappy.ts`: in
  `physics.ts` it put the viking page's first script at 59,371 bytes gzipped, over the 59,100 the order allowed; now 59,072. The level's
  hazards reach the rules as boxes (`World.hazards`).
- Every body, the classic one too, is made with `peak` (`createBody`): written first at a step, it slowed the reach search by 45 %
  across the levels in one process. It is `undefined` until a body with a `corner` or `ledge` rule leaves the ground; the classic body
  never reads it.
- A throw with speed across is leaned on by his keys K² times as hard a step on his clock (`launch.steer`), so a flight leaned on lands
  where it did; at its old size the lean came to 0.64 of itself over the shorter flight.
- The snappy body's run files are a new reference (`o89/levels.md`); the classic body's are order 70's, byte for byte, and the maze's
  runs and ghosts as they were.
- Three snappy routes changed, each for a reason in its file: Vigelandsparken's jump onto the plinth aims a tile shorter (the hang carried
  him onto the plinth statue's head); Rådhuset's waits a third of a second on the square before its pigeon (the stomp came after the
  route's 30 steps of holding the jump, so the camera lurched and a gull wound up out of view); Akershus, a snappy route of its own now,
  lets go of the jump at the top of the leap under the first crow (held, the hang carried the sloppy player into its swoop, 17 hits in
  60 runs against 8) and walks straight into the cannon over the ditch (a walk's hop came down in its mouth and steered against the shot). The feather's way to Rådhuset's bracteate
  lets go of the way 30 steps into the jump. No rule was changed to fit a route.
- What the world throws at speed comes sooner: Akershus's brazier after the cannon is in view 50 steps before it is within a tile of him
  on the narrowest upright phones (58 before; ADR 0008 asks 60; it was a known exception and stays one, `SHORT` in `game/frame.test.ts`).
- 0059's "the world's flights fly as they always did, by the classic body's gravity" holds now only where the world holds his speed; its
  "Not chosen" of a hang at the top and of time-scaling the world's throws are reversed for the snappy body.
- 0003's "jumps 46 px high and 54 px far" is the classic body's; the snappy body's held jump is 46.1 px high and 64 px far.

## How to undo

Each rule is one line of `SNAPPY` in `packages/pixelkit/src/snappy.ts`: delete `corner`, `ledge`, `apex` or `clock` (or all four) and
the snappy body is as it was without it; the code that reads them does nothing without them. For one visit, the address switches above.

## Not chosen

- **A ledge "grab"** (hanging from a ledge's edge, climbing up): a new move, not a forgiveness; the levels were never measured for it.
- **Corner correction on the way down** (a head that clips a ceiling falling): nothing to forgive there.
- **Lifting by the ledge rule as far as the corner rule** (4 px): 3 is enough for "a pixel or two short", and less lifting is less
  that a level's heights can lose.
- **The apex on every flight** (throws too): a throw is the world's; the hang is in his own jump, which he holds.
- **Hazards that move** (enemies) kept out of the rules' moves: the rules move him by 4 px at most and only where he already nearly is.
