# 0020. Waiting is not length: the clear-time floor is 40 s

Decided 2026-11-14 by the order 12 implementer, while doing order 12's items 19 and 20 (cut every
forced wait to about 5 s, bring the share of the route spent standing under a third by making
waits shorter, not by adding walking). Adjusts the measure in [0009](0009-mario-length-levels.md).

## Context
0009's measure held each scripted clear to at least 60 s (Nabolaget 90 s), "reached by distance,
not waits". In practice several levels reached it partly by waiting: single chairs, slow lifts,
long ferry and bell rounds, a plough that took 11 s to come. Cutting those waits took 5 to 16 s
off Rådhuset, Holmenkollen, Nordmarka and Nabolaget without taking anything to do away.

## Decision
- The floor is now 40 s for a scripted clear (Nabolaget 80 s). The size of a level is held by its
  columns, 220 to 280, as before.
- The tests also now hold every level to: no dead end (the reach search's graph), no thrower that
  can reach a flag, a bench or a sign, and the bosses' rules on made-up levels.

## Consequences
- Holmenkollen clears in 44 s with the script (its inrun is fast, and its chair, lift and slabs no
  longer keep him waiting); a person takes longer. Every other level clears in 58 s or more.
- The routes stand still less: see `apps/viking/tools/review/after/`.

## Not chosen
- Keeping 60 s and adding walking or things to wait for. That is what the order forbids.
- Measuring "time moving" instead of the clear: a ride is part of a level, not idle.

## Goes with 0130 (30 December 2026, order 148)

[0130](0130-rides-that-wait-for-him.md): what this record began by making waits shorter, that one does by letting the ride wait for him, in Rådhuset first: its proved way went from 73 to 47 seconds with every danger on it left. The floor of 40 s holds.
