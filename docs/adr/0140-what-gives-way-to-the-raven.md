# 0140. What gives way to the raven

Decided 2026-12-31 by the order 151 implementer, on the lead's order (`docs/games/orders/151-the-trail.md`). It amends [0136](0136-the-raven-comes-along.md), [0137](0137-how-a-talk-is-turned-and-left.md) and [0138](0138-signs-that-keep-quiet.md) at one point each.

## Context

At Slottet his call is the first line of a talk, and the level has more signs than Langkaia. A sign he had cut short came back after him, far from where it stood, and with the talk counted in there were more words than before.

## Decision

- **A call can be a first line** (0137). Where the level's scene is told from the call (`"call"` in `TALKS`, `raven/story.ts`), whoever stands there gets the second line some two seconds after it. Whoever ran on has heard the first. Told somewhere else in the level, it begins with the first.
- **A sign the raven cuts does not come back** if it has stood as long as any sign must (90 steps) (0138). For two seconds after a talk no sign says anything.
- **The view looks back at him** (0136). While he calls and listens, for a viking who has gone up to 96 pixels past him *and stopped*, the picture leans back until the raven is in it, 60 pixels at most, and glides home again. Never for one who runs.
- **Where something answers he stays till it has** (0136), also when the viking has run on.
- **He does not begin where the listener is about to be fetched** (0137). Where moving ground comes for the viking within four seconds he calls, and that is all; the rest is said in the next place, from the first line. It is so at one place today: Slottet's first flag, where a banner lifts whoever stands within twelve pixels of it every three seconds. And whoever came over that flag, thrown by the drum, and stands by the raven all the same, is told from the first line although he was never called to.

## Consequences

- One table says which scene a level has: `TALKS` in `raven/story.ts`, one word a level. The lines and the faces are in `raven/scenes.ts`, which is fetched only with a talk.
- The view's lean is in the drawing alone (`company.leans`). The rules do not know of it.

## Considered and not chosen

- **He calls later, when the viking has stopped.** Most never stop, and would never hear him.
- **He sits further on than the flag.** Then it is not from the flag he calls, and the flag is what the eye is on.
