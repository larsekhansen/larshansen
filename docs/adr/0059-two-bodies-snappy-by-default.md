# 0059. Two bodies, the snappy one the viking game's

Decided 2026-12-07 by Lars, in words relayed by his other session (`docs/games/handbook/conversations.md`); how, by the planner in
order 71 (`docs/games/orders/71-snappy.md`) and its implementer. Amends [0003](0003-fixed-body-constants.md).

## Context

Lars, 7 December, relayed:

> "tell it to go ahead and fix the clunk. can you also ask it to tighten up controls and movement to it feels more snappy.
> inspiration is silksong for this, which is super snappy and responsive and fast."

[0003](0003-fixed-body-constants.md) fixed the body: `MOVE` and `JUMP` never retuned, new behaviour from the world (a surface, a zone,
a carrier, a launcher) or from abilities on top (the feather, the pole); the front page and the viking game feel the same; every gap
measured against two numbers. Nothing he has asked for since needed the body changed; this does. The inspiration is a feel (an instant
answer to the keys, strong control in the air, speed), not a thing to copy: no move, name, look or sound of another game is taken.
Nobody can feel anything on the Pi (its browsers run no live frames), so everything was done by measure, and the old body is kept one
press away for him to judge by playing.

## Decision

- **Two bodies in the kit.** A body's numbers are a value, `Feel` (`packages/pixelkit/src/config.ts`): its run, its jump, a throw's
  lean, its dash. A body carries the one it plays (`Body.feel`); one that carries none plays `CLASSIC`, today's numbers, the very
  objects `MOVE`, `JUMP`, `LAUNCH` and `DASH`, which stay exported for what reads them outside play. The kit's default is `CLASSIC`:
  the front page and the maze ask for nothing and are as they were, to the bit (the front page's 28 pictures byte-identical; every
  sloppy run file with the classic body byte-identical with order 70's).
- **The snappy body** (`SNAPPY`, `packages/pixelkit/src/snappy.ts`, one table under two knobs): `K` = 1.25 runs time faster, so his
  arcs keep their shape in space and are run through in 1/K of the steps (run 2.0 px a step, jump speed 6.25, both gravities times
  K squared, the fastest fall times K, the dash's three tiles in 8 steps); `SNAP` = 0.7 is the share of a full run his keys give or take
  in a step on firm ground and half that in the air (a full run in 2 steps, a stop in 2, a turn in 3, a turn in the air in 6, where the
  classic body takes 8, 5, 15 and 23). The jump's buffer 8 steps (6); coyote stays 10 ([0048](0048-the-edge.md)); the short hop's cut
  stays 0.45; a throw's lean is the classic one times K. Measured: the held jump 45.0 px high (45.6), its running reach 54.0 px (54.4),
  the feather's 90.0 (91.2), the short hop 13.1 (12.4), the dash 48 px; gravity was not adjusted.
- **The world is the world's** (0003's two kit rules stand). Ice, belts, wind, the inrun, carriers and launchers move him as they did,
  in px a step. On a surface his keys get the surface's grip of the snappy body's rates, as they got it of the classic body's (on ice
  he stops in 12 steps and 11 px, where firm ground takes 2; the classic body 42 and 33). What the world sends up (a launcher's throw, a
  drum, a bounce off a sheep or an enemy, a hit's knock, the inrun's lip, the sledge) flies as it always did: by the classic body's
  gravity and fastest fall, and across no faster than the classic run, until he lands, jumps himself (the feather) or dashes; his keys
  answer in it at the snappy body's rate. A jump where the world holds his speed (ground with no grip, an inrun; carried, the sledge) is
  the classic jump, its first step steered as the classic body's was. These three rules were the smallest mends to the body that kept
  every level as it is: without the first, the scripted routes of Akershus, Slottet, Holmenkollen and Ekeberg stuck or fell
  (Holmenkollen into the water off its snow cannon, Ekeberg off the sheep); without the second, the inrun's flight missed the rune
  hanging in it and Korketrekkeren's gap could not be jumped from the sledge; without the third (the run across a bounce's flight
  capped), Nabolaget's bracteate came within reach of the search without the feather, by a bounce in the chimney's warm air.
- **The viking game plays the snappy body by default**, from its first scene (the snappy table comes with feel's file, which every first
  scene waits for; without that file, the classic body). The classic one is one switch away: the address (`?feel=classic`,
  `?feel=snappy`), remembered in the page's store, and a control on the line map ("Feel: snappy" / "Feel: classic", "Følelse: kvikk" /
  "Følelse: klassisk") that says which is on and changes it, at once on the map and from the next level started.
- **Best times are kept by level and body**: the classic body's under the level's id as before, the snappy body's as `snappy:<id>`
  (`timeKey` in `game/progress.ts`). Every time kept before order 71 is the classic body's; the map's boards show the times of the body
  chosen.
- **The world is not retuned yet.** No route, platform, box, coin, door, enemy placement or behaviour, carrier, launcher or timing of a
  level changed, and no word but the control's. What the faster body does to each level is `apps/viking/tools/review/o71/levels.md`.

## Consequences

- The front page no longer feels the same as the viking game: it keeps the classic body (it was frozen by its 28 pictures; making it
  snappy is a decision of its own).
- Times of the two bodies are never compared; a player's old times stand beside new ones.
- The levels play easier with the snappy body until the world is retuned: he is a quarter faster against a world that is not, steers
  four times as hard in the air and stops at once (`o71/levels.md`). The scripted routes were made for the classic body and are kept
  (its run files must stay as they were): four go another way with the snappy body and are named in `levels/levels.test.ts`
  (`SNAPPY_ROUTES`); the reach and dead-end proofs hold for both bodies.
- The world's flights (bounces, throws, knocks, the inrun, the sledge's jump) still fly at the classic body's pace, slower than his own
  jump. That is the price of not retuning the world; it is the first thing to look at if a bounce feels floaty.
- The sloppy run files under the snappy body are a new reference (`FEEL=snappy` for the review's tools); under the classic body they are
  order 70's, byte for byte.

## How to undo

- The default: one line in `apps/viking/src/main.ts`, `classic`'s first value (`=== "classic"` made `!== "snappy"`), makes the classic
  body the default again; nothing else need change.
- For one player: the map's control, or `?feel=classic`.
- The bodies themselves: `SNAPPY`'s knobs in `packages/pixelkit/src/snappy.ts` ("faster still" is `K`; "a little less sharp" is `SNAP`).
- The three rules for the world's flights: `thrown` in `packages/pixelkit/src/physics.ts` (with the classic body they change nothing).

## Not chosen

- **Retuning the constants in place** (`MOVE`, `JUMP` themselves): the front page and the maze would have changed with the viking game,
  every classic run file would have moved, and there would be no old body to go back to for comparison while nobody has felt either.
- **Changing gravity's shape** (a faster fall than rise beyond the classic ratio, a hang at the top): it changes the arcs in space, so
  every gap in every level would have to be measured again, and the levels are not retuned in this order.
- **Per-level bodies**: 0003's reason stands; a body that changes under him from level to level makes his hands' memory worthless.
- **A third body** (between the two, or faster still): one switch between two is what can be judged by playing; a third waits until he
  has said more or less.
- **Time-scaling the world's throws too** (a cannon's speed times K, with the snappy gravity): it keeps the throw's path in space but
  moves him faster than the world moved him, against the order's rule that a launcher moves him as it did, in px a step.

## What waits for Lars

- More or less `K` (and `SNAP`), or back to the classic body: he plays Langkaia and Akerselva with both (`for-lars.md`, the first thing).
- The front page: classic, or snappy too.
- Retuning the world to the snappy body (its speeds by K, or only some things: the bounces' flights first), once he has felt it.

## Amended by order 72 (7 December 2026): the snappy body's own routes, its answers in its pace, and the hand

Order 72 (`docs/games/orders/72-snappy-the-rest.md`) made three things of this record more exact; no decision of it changed. Neither body's
numbers, none of the three rules for the world's flights, no level and no rule of play changed.

- **The game's own players play the snappy body with routes of its own.** Where the classic route's timing does not fit the snappy body,
  it has a route beside the classic one in the level's route file (`SNAPPY_OWN` in `apps/viking/src/levels/routes.ts`): Rådhuset (the leap
  onto the clock's hand half a second later), Holmenkollen (a jump at the third flag over the snow block; off the hut's deck onto the
  inrun), Akerselva (over the first rat and the hedgehog by a jump of their own; the dashes a fifth sooner), Stortinget (its last three
  hops), Ekeberg (the aim across the sheep), Gamlebyen (the stomps' aim); every other level and the encore play one route with both
  bodies. Every level's scripted route with the snappy body is held to all the classic route's asks (`SNAPPY_ROUTES` is empty), but the
  floor of forty seconds a level (Gamle Oslo eighty), which Østensjøvannet (38.4 s) and Gamle Oslo (60.4 s) clear under: the floor measures
  the level as built for the classic body. The sloppy player's run files on these routes (`FEEL=snappy ROUTES=snappy`) are a second
  reference beside order 71's (`FEEL=snappy`, the classic routes, kept byte for byte): the first honest measure of how much easier the
  faster body makes each level, `apps/viking/tools/review/o72/levels.md`. The consequence above, "four go another way with the snappy
  body", no longer holds.
- **What answers his own motion keeps his pace** (`apps/viking/tools/review/o72/answers.md`): footsteps by his stride with either body
  (the classic body at a full run on the steps it always had them); with the snappy body a landing heard from the same drop as the
  classic body's, the dash's streak and rush in its eight steps, and a puff of dust at his heel as he turns at a run. The camera's worst
  case (a turn right after a dash at 360 x 640) never brings him within a tile and a half of the screen's edge: ADR 0043 unchanged.
- **The hand** (`apps/viking/tools/review/o72/hand.md`): a direction tapped between two steps counts in the viking page (the kit's
  `intentFrom`, the front page's, unchanged), and the snappy body keeps a jump pressed in a door's wait as its buffer would. A respawn
  holds nothing (the body's buffer carries a press across it already). Both come with feel's file, as the snappy table does.

## Amended by order 73 (8 December 2026): his drawing in motion, and his footsteps

Order 73 (`docs/games/orders/73-him-in-motion.md`; `apps/viking/tools/review/o73/`) made two things of this record more exact; no decision
of it changed. Neither body's numbers, none of the three rules for the world's flights, no level, no rule of play and no word changed.

- **His poses keep his pace, and the world's flights the classic one.** What answers his own motion (order 72's amendment) now includes
  his frames: the jump's poses (a stretch going up fast, the kit's rise and top, the fall with his arms and cape up) are picked by his
  speed up or down in his own pace (`TOP_SPEED` times `paceOf`), so each shows at the same height with either body; in a flight the
  world sent him on (a bounce, a throw, a knock, the inrun's lip) by the classic pace, as that flight flies. The snappy body leans into
  its run (`MOTION.lean` in `apps/viking/src/alive/him.ts`); the classic body runs on the kit's frames as before. A skid, a landing at a
  run and the dash are picked by his body's own run (`feelOf(b).move.run`), so one drawing serves both.
- **His footsteps are his own walking** with either body: by his speed less a belt's, none where his keys have no grip (the inrun) or he
  is carried (the sledge); `ownSpeed` and `strideSteps` in `apps/viking/src/render/feel.ts`. The world still carries him as before.

## Amended by order 74 (8 December 2026): the arrival keeps a jump too, and the frame test's walk with the snappy body

Order 74 (`docs/games/orders/74-the-snappy-game-walked.md`; `apps/viking/tools/review/o74/`) walked the game with the snappy body and made
two things of this record more exact; no decision of it changed. Neither body's numbers, none of the three rules for the world's flights,
no level, no rule of play and no word changed.

- **The hand** (order 72's amendment): the snappy body keeps a jump pressed in the page's waits as its buffer would, a door's and since
  order 74 the arrival from the front page's (the helmet coming down, 70 steps; order 72 had left it to save the first script 10 bytes,
  and it cost 1). The keeper is the same (`createKeeper` in `apps/viking/src/game/hand.ts`); `main.ts`'s `stepOnce` tells it on every
  step the page holds him.
- **The camera with the snappy body**: `game/frame.test.ts` walks the classic body on the classic routes. With the snappy body on its own
  routes at the test's 46 screens he is never under a button either, and the camera's jolt for the pad is at most 15.1 CSS px (the classic
  body's 12.5) where the test allows 24 (`o74/walk.md`): the faster fall lifts the camera a little harder, inside ADR 0043's bound.

## Amended by order 75 (8 December 2026): the frame test walks the snappy body, and a landing is picked on its own step

Order 75 (`docs/games/orders/75-what-the-walk-left.md`; `apps/viking/tools/review/o75/`) mended what order 74's walk left and made two
things of this record more exact; no decision of it changed. Neither body's numbers, none of the three rules for the world's flights, no
level, no rule of play and no word changed.

- **The camera with the snappy body** (order 74's amendment): `game/frame.test.ts` now walks the snappy body on its own routes as well as
  the classic body on the classic ones, at its 46 screens (the camera's checks: never under a button, the lift under half the screen, no
  jolt over 24 CSS px), in about four and a half seconds more. Both bodies are also held to a camera that eases up or down no more than 24
  CSS px in a frame (`MOST` in `apps/viking/src/game/frame.ts`): upright at Holmenkollen, with either body, the level's floor dropping for a
  one-tile gap and rising past the gully the cannon throws him over moved it 26 to 30 px in a frame.
- **His landing** (order 73's amendment, his poses): which of the two shows, the squash or the dip on the run's own legs, is picked on the
  landing's own step by his speed across then (going the way he faces), so one drawing serves both bodies and never both show; the snappy
  body, which runs on sooner, showed a step of the squash and then the dip after 123 landings along its routes (the classic body 105).

## Amended by 0071 (13 December 2026, order 89): the snappy body's rules, and the world's throws on its clock

[0071](0071-the-arc-in-the-hand.md) adds four rules to the snappy body alone (a corner gone round, a ledge reached short stood on, a hang
at the top of a held jump, the world's throws on his clock). Two things this record says no longer hold for the snappy body: "What the
world sends up ... flies as it always did, by the classic body's gravity" holds now only where the world holds his speed (a jump on
ground with no grip, the inrun's lip, the sledge); every other throw flies the same arc in space in four fifths of the steps. And its
"Not chosen" of a hang at the top and of time-scaling the world's throws is reversed for the snappy body. Its sloppy run files are new
(`apps/viking/tools/review/o89/levels.md`); `OFF=all` in the review's tools gives this record's back, byte for byte.

## Amended by 0076 (14 December 2026, order 94): the snappy body's run of eight

Order 73's amendment said the snappy body leans into its run on the kit's legs, a frame every 3 px. Since order 94 it runs on eight
frames of its own (`MOTION.lean`; order 73's four are `MOTION.lean4`, shown with `?debug&motion=0`), 2 px a frame, the frame counted
on by the ground he covers each step so a planted foot holds at his run; a landing at a run on the same eight (`leanDip`,
`leanDipDeep`). The classic body runs on the kit's four as before. No number of either body changed. See
[0076](0076-the-hero-in-motion.md).
