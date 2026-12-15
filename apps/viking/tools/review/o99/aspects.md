# Order 99: V6 and P4, the implementer's reading

The aspect map's scores are the lead's (`docs/games/aspects/state.md`). This is the implementer's reading after order 99, with evidence;
the lead moves the scores. Nothing here has been tried by a person or seen on a phone.

| Aspect | Before (state.md) | After (proposed) | Why |
|---|---|---|---|
| V6 Animation & effects (V6.4) | 3.5 | 3.5, V6.4-2 met | Each boss now animated richer than an enemy (a hit of 4 stages, an end of 6 to 11 frames); nobody has seen them move |
| P4 Combat, enemies & bosses (P4.2) | 3 | 3 (the count is in: about a tenth fewer hits, clears held) | P4.2-1 met (his hurt area inside his drawing); whether fights feel fair is a person's call, and the hits per run per level are the chain's |

## V6 Animation & effects

- **V6.4-2 (bosses animated richer than enemies): met by frame counts** (`after.md` §2). A hit: before 1 pose and a white flash (the
  troll 2 distinct drawings per hit, the serpent 1); after 4 stages (struck with a flash in its own colours, recoil by order 94's shake,
  stagger, itself): 12 distinct per hit for the troll and the serpent, 20 for the plough (8 before, its beacons' beat), 56 for Loki.
  An end: the troll all stone in a step before, now 11 frames limb by limb (21 distinct); the plough dark at once (1), now 10 frames
  (32 distinct); the serpent 3 stages (59), now 8 (87); Loki 4 frames before he walks, now 6.
- Reduced motion keeps every flash and drops every swing (`alive/motion.test.ts`, "the blow that lands (order 99)").
- Not moved: nobody has seen a blow land at speed; whether it feels heavy is V6.4's and P4.6's person-only part.

## P4 Combat, enemies & bosses

- **P4.2-1 (the body's hurt area the same as, or smaller than, its drawing): met.** 8 x 12 inside his 10 x 14 body (1 px each side, 2 at the top; the order's 6 x 11 was measured too kind); his stomp, ground
  and the shield's answer to an enemy are his body; pictures in `o99/shots/hurtbox*` (`?debug&box`).
- **P4.2-2 (stomp and hurt consistent)** holds: a stomp is still his whole body coming down on a top.
- At 8 x 12 the hits a run fell by about a tenth with each body (0.911 to 0.816 classic, 1.008 to 0.909 snappy, 0.979 to 0.891 on
  the snappy's own routes; `after.md` §3); clears held. Only Holmenkollen, the level that hurt least, fell by more than a third (22
  hits in 120 runs to 13 classic, 24 to 12 snappy). The order's 6 x 11 fell by 16 to 19 %, and by more than a third at seven levels
  and bodies.
- A boss's touch now meets his shield 1 px later than an enemy's (`after.md` §8): a small inconsistency for P4.2-2.
