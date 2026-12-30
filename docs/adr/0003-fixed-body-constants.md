# 0003. Run and jump never change

Decided 2026-11-13 by the planner; stated in orders 7, 8 and 10 as the first rule.

## Context
The front page's person runs at 1.6 px a step and jumps 46 px high and 54 px far (3.4 tiles) at
60 steps a second. Ten levels with ice, wind, cannons and trains could each be tempted to retune him.

## Decision
`MOVE` and `JUMP` in `packages/pixelkit/src/config.ts` are never retuned. New behaviour comes
from the world (a surface's grip or belt, a zone's push, a carrier, a launcher) or from an
ability added on top: the raven's feather (a second jump in the air: 91 px high, 101 px far), the
ski pole (a dash: 3 tiles in 10 steps, level, once per time in the air).

## Consequences
- Every gap in every level can be measured against two numbers. Required gaps are at most 3
  tiles wide and 2 up.
- He feels the same on the front page and in level 10.
- Two small kit rules were added for the ski jump and are part of the world, not the body: on
  ground with zero grip he is drawn toward its belt speed, and leaving the ground faster than a
  run keeps that speed in the air.

## Not chosen
- A faster, floatier body for the platformer. Would have split the feel of the two games.
- Per-level constants. Would have made the reach proofs and the muscle memory worthless.

## Amended by 0059 (7 December 2026, order 71)

Lars asked for the controls and movement to feel "more snappy ... super snappy and responsive and fast". [0059](0059-two-bodies-snappy-by-default.md)
keeps this record's body as the classic one (`CLASSIC`: `MOVE`, `JUMP`, `LAUNCH` and `DASH` unchanged, the front page's and the
maze's, and the kit's default) and adds a second, the snappy one (`SNAPPY`, `packages/pixelkit/src/snappy.ts`), which the viking game
plays by default, the classic one a switch away. A body now carries the numbers it plays. This record's rule holds for each body:
neither is retuned per level, and the world's behaviour still comes from the world (its throws, bounces and pushes move him as they
did, in px a step, whichever body he has). Its "He feels the same on the front page and in level 10" no longer holds while the viking
game plays the snappy body.


## Amended by 0071 (13 December 2026, order 89)

[0071](0071-the-arc-in-the-hand.md) gives the snappy body four rules the classic one does not have: a corner clipped by a rising head or
a dash is gone round, a ledge reached a pixel or two short is stood on, gravity halves near the top of a held jump, and the world's
throws fly on his own clock. The classic body (`MOVE`, `JUMP`, the front page's) is as this record has it. The snappy body's held jump is
46.1 px high and 64 px far at a run; no rule lifts him higher than his feet have been, so the levels' "at most 2 up" holds for it too.

## Amended by 0129 (30 December 2026, order 148)

[0129](0129-a-jump-keeps-its-speed.md): in the viking game, in both bodies, a jump keeps the speed of what it left. No number of his is changed and no level retunes him; the speed is the ride's. What no longer holds is that every
gap can be measured against two numbers: from the ground it can, off a ride that goes his way he gets further. The front page and the maze are as this record has them.
