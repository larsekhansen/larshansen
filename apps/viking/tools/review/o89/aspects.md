# Order 89: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(P3 2.5, P1 3). The evidence is the code, the kit's tests (`packages/pixelkit/src/arc.test.ts`), the arcs and throws measured before and
after (`after.md`, part 2), where each rule fires on the routes and in the sloppy player's 2,040 runs (`after.md`, part 3) and the run
files (`levels.md`). Nobody has played it: every number here is the body's, not a hand's.

## P3 Movement & physics feel: 2.5, proposed 3 (target 4; confidence low)

The 3-anchor reads "quick starts, stops and turns; variable jump; faster fall than rise, capped; coyote time and a jump buffer; exact
collision. But no apex ease, no spatial forgiveness (corner nudge, ledge help), special moves that do not chain, more than one gravity
for the hero's flights, and no person has tuned it." Of its five buts, four are answered for the snappy body (the apex, the corner and
the ledge, the special moves chaining since order 78, one gravity for every flight he is thrown into); the fifth, a person's tuning, is
not. The red team's reasons for 2.5 were "no corner correction, no apex ease, never tuned by a person, the default body changed without
side-by-side play": the first two are answered, the other two stand, and now with four rules more that no hand has felt. So 3, not more:
the 5-anchor's "every phase of the arc shaped on purpose; forgiveness in time and in space; ... under one gravity" is met in the code,
its "tuned by people with side-by-side variants" is not, though the variants are now one address each (`&corner=0` and the rest).

### P3.2 Jump
- **P3.2-3 (gravity eases at the apex so the player can aim a landing): met, from absent.** Half gravity while the jump is held and his
  speed is under 1.083 px a step, Celeste's window (40 px/s at 900 px/s²) in the snappy body's gravity. Measured: 8 to 11 steps within
  4 px of the top of a held jump; 27 to 32 steps in the air; 1.1 px higher (45.0 to 46.1); 10 px longer at a run (54 to 64).
- **P3.2-1 (releasing jump early gives a shorter jump): met, held.** The short hop is the same hop step for step (13.1 px, 14 steps):
  a jump let go keeps its cut and never comes into the window with the jump held (`arc.test.ts`, holds of 1, 3 and 6 steps).
- **P3.2-2: met, held** (gravity 0.406 up, 0.656 down, cap 6.875; the hang is halved gravity near the top only).

### P3.3 Air control & momentum
- **P3.3-3 (one consistent gravity governs every flight the player is in): met, from not met; the exceptions listed.** A stomp's bounce,
  a cannon, a drum, a sheep, a knock and a spiky thing's landing fly on his clock (speeds times K, his gravity, the keys' lean on a
  throw K² a step), the same arcs in space within 0.56 px, leaned on or not, in four fifths of the steps (`after.md`, the throws tables). The exceptions, stated: where the world holds his speed
  in px a step (a jump on the inrun's ground, its lip, the sledge), the flight is the world's (the classic clock), as ADR 0059 has it,
  since scaled it would cross the levels' gaps elsewhere.

### P3.8 Spatial forgiveness & intent assists (with P3.5-3)
- **P3.5-3 (a head bump or a dash into a corner is nudged round it): met, from absent.** 4 px (Celeste's 4; his body is 10 px wide, so
  0.4 of it; Celeste's 8 px hitbox, 0.5): a rising head slid clear, a dash lifted over a step's corner or dropped under a lintel's.
- **P3.8-1 (a jump that ends a pixel or two below a ledge's top, or inside a one-way platform's top, lifts the hero onto it): met, from
  absent.** 3 px, a solid ledge or a one-way one from its side.
- Both bounded: never higher than his feet have been since he left the ground, never into a hazard or a solid tile (`after.md`, part 2):
  tested by sweeping every run-up and every dash at a ledge three tiles up (never reached) and by hazards placed where each would put him.
- **P3.8-2 (pickup and goal areas larger than drawn): not checked**, untouched.

## P1 Controls & input: 3, proposed 3 (unchanged; confidence medium)

The order touches P1 only through the hand's experience of the body: a jump that clips a corner, a stomp's bounce that floats, a
ledge missed by a pixel are what a hand feels as "the controls", but none of them is an input dropped, stuck or misread (P1.6), and
none of P1's must items moves: no input path, pad, key or button changed. What it adds for P1 is the means to judge by hand, the four switches under `?debug`
(`for-lars.md`, "The arc in the hand"), which is P3's G09 more than P1's. Unchanged at 3.
