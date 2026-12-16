# Order 100: S2 scored again (the lead moves the scores)

**S2 Level design and spaces: 3 of 5 (target 4), unchanged; confidence low for S2.6, medium for S2.2 and S2.7.**

| Sub-aspect | Before | After | Evidence |
|---|---|---|---|
| S2.2 Rhythm, rests and intensity | not measured, not written (S2.2-3 absent) | measured and written: S2.2-3 met | `tools/review/rhythm.ts`; DESIGN.md "The shape of each level": groups and rests per level and body. S2.2-1 partly: by the tool's reach (five tiles) several flags fall inside a group (`after.md`), though no enemy is at a flag (ADR 0008, held by `levels.test.ts`). S4.1-1 (builds to a peak near the end) not checked. |
| S2.6 Spatial variety (the waits, G27) | over a third of a clear standing still at eight levels (classic) | the same: no ride or beat changed | `before.md` (every wait over 3 s per level and body, as a ride or a beat); ADR 0082: cuts built at three levels and put back, each moving the sloppy player's difficulty past the bound. The rule (a ride or a beat at most 3 s outside a boss) is written in DESIGN.md as a target. |
| S2.7 Checkpoints | computed, not measured ("about 10 to 25 s") | measured: no level over a minute | the longest between two checkpoints on the perfect route is 52.5 s (Gamlebyen, its last bench to the rune through the serpent), on the sloppy player's median clear 53.1 s; every other level 29 s or less on either (classic; the snappy body's in `after.md`). S2.7-1 met. |

Score: 3 stays. What would move S2 to 4: the waits cut within Lars's difficulty (a walker's patrol given a start phase so what follows a
ride keeps its phase, ADR 0082), the four-part brief checked as parts, and a person's word on whether a level is a pleasure to cross.
