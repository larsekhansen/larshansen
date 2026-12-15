# 0081. The blow that lands: each boss a hit reaction and an end of its own; his hurt area inside his body

Decided 2026-12-15 by the order 99 implementer, on the lead's order (`docs/games/orders/99-the-blow-that-lands.md`), from the aspect
map's G45 (V6.4, #349) and G58 (P4.2, #350). Amends [0008](0008-hearts-lives-enemies-pits.md) (what of him an enemy's touch must
reach). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (every frame drawn in code), [0003](0003-fixed-body-constants.md)
and [0059](0059-two-bodies-snappy-by-default.md) (neither body's numbers change), [0074](0074-nothing-in-the-way.md) (nothing holds a
press), [0076](0076-the-hero-in-motion.md) (the shake it reuses) and [0011](0011-levels-on-demand-60kb.md), which stand. Before and
after: `apps/viking/tools/review/o99/`.

## Context

Silksong's fights are its peaks: every blow lands on the boss's body. Ours answered a blow with the enemies' machinery (a white flash
and the page's 4-step hold) and ended in a step or two: the troll all stone on the step of its last hit, the plough dark at once. And
the hero was hurt by any pixel of his 10 x 14 body (the kit's `PLAYER`), so a walker's edge that brushed his elbow cost a heart, where
the genre's standard is a hurt area smaller than the drawing.

## Decision

1. **Each boss feels the blow** (drawing only; `src/alive/blow.ts`, each boss in its own file; DESIGN.md, "The blow that lands"). Each
   frame is chosen by the steps since the rules' own phase began, so no box, speed, timing or rule changed, and no flinch holds him or a
   press.
   - *A hit reaction*: struck (the blow's 4 steps: knocked from where the blow landed, a flash in its own colours, never the enemies'
     white), recoil (swinging back by order 94's `shakeAt`), a beat of stagger to step 40, then itself. Reduced motion keeps the flash
     and drops the swing. A blow on a boss shakes the view as a stomp on an enemy does, and its burst's second colour is its own
     (`LevelDef.bossFlash`).
   - *An end of six frames or more*: the troll turns to stone limb by limb, frozen as it was struck with its arm over its eyes, and stays
     so; the plough stalls, its blade drops into the snow, its lights go out one by one; the serpent hisses once, slides back and sinks,
     the water goes still; Loki, plain, looks down at himself, shrugs, sips from his thermos, nods to the crowd and walks off.
   - `?debug&blow=0` (`BLOW99` in `src/alive/parts.ts`): as order 98 left them.
2. **His hurt area** (`HURT` and `hurtOver` in `src/game/hurt.ts`): his body less 1 px each side and 2 px at the top (8 x 12), his feet's
   row as it was. An enemy's touch, a throw, the troll's body, club and wave, a boss's body and what it throws or lashes, and the third
   rail (the kit's `hazardTouched`, opt-in `side` and `top`) must reach it to cost a heart. His stomp, his ground and a raised shield's
   answer to an enemy are his whole body, as before. The viking page's own: the front page and the maze keep the kit's whole body.
   - *One exception*: Vigelandsparken's statues hurt at his whole body (`LevelRules.whole`). They turn to stone the step their body meets
     his (`watched`), so a touch inside his body would never come: they would have become harmless.
   - `?debug&hurt=0`: his whole body, as before. `?debug&box`: his body, his hurt area and every enemy's box drawn over him.
   - 0008 amended: an enemy's touch is its box reaching his hurt area. Its promise (a threat visible a second before it can reach him)
     holds a fortiori: what must reach further reaches him later.

## Consequences

- The run files change where a hit no longer lands, under both bodies; every route still clears, and the maze's runs and ghosts are
  byte-identical (`o99/after.md`, counted per level and body). Two of the suite's three classic files have new sums (`runfiles.test.ts`; Korketrekkeren's did not move).
- **Why 1 and 2, not 2 and 3**: the order asked for 2 px each side and 3 at the top, and to propose a smaller shrink if hits fell by more
  than a third. With 2 and 3 they fell 16 to 19 % overall but by more than a third at several levels (the classic body: Akershus 41 %,
  Bygdøy 35 %, Gamlebyen 44 %, Holmenkollen 59 %; the snappy: Bjørvika 44 %, Stortinget 43 %, Holmenkollen 50 %). The lead chose the
  smaller shrink, 1 and 2, nearer the genre's usual proportion (`o99/after.md` §3 has both counts).
- A boss's touch meets his raised shield when it reaches his hurt area (the boss's own `hurts` is asked), 1 px later than before; an
  enemy's still at his body.
- The first script 58,341 to 58,445 bytes gzipped (the hurt area's test in `play.ts`; the order's ceiling 58,500).
- The stone troll stands with its arm over its eyes for the rest of the visit; the beaten plough's blade lies in the snow.

## Not chosen

- A smaller hurt area for the bosses' or the enemies' boxes instead of his (the boxes are the levels' and the order kept them).
- Retuning a level that became easier: the order says to measure and propose (`o99/after.md`).
- New sounds: each end keeps its event's sound (order 93's sting, the fanfare).

## Undo

- The bosses: `BLOW99.on = false` in `src/alive/parts.ts` (the drawing as order 98 left it), or revert the item 1 commit.
- The hurt area: `HURT = { side: 0, top: 0 }` in `src/game/hurt.ts` (his whole body; the run files are order 98's again), or revert the
  item 2 commit.
