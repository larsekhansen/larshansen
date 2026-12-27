# 0119. What a level is dressed up in may come along with him

Decided 2026-12-27 by the order 140 implementer, on the lead's order (`docs/games/orders/140-the-snowball.md`), from the aspect map's Q1, W2, S4 and P5, and V4 and S5 for its second part.
Amends [0112](0112-each-level-dressed-by-one-idea.md) (each level dressed by one idea of its own) and [0118](0118-the-dressing-may-know-the-levels-own-rule.md) (the dressing may know where he is, for the level's own rule). Within [0014](0014-personal-details-discreetly.md), [0039](0039-colour-says-what-a-thing-is.md), [0044](0044-paint-says-where-to-go.md),
[0098](0098-fair-warning.md), [0103](0103-made-as-it-comes-into-view.md), [0114](0114-where-words-stand-while-he-plays.md) and [0117](0117-what-is-far-away-stands-still.md).

## Context

Korketrekkeren is a sledge run. He cannot stop, so a joke that stands still is gone in half a second, and the run had none of Loki's things on it. Below the run lies the emptiest place in the game: a hundred art pixels of untouched snow, where nothing he needs ever is. Above it is where he reads: branches, coins, barriers, sledgers.

A thing that goes with him is new in two ways. Everything else Loki has put up stands where it stands. And everything else in the game that moves with him is something he must do something about.

## Decision

**1. One thing may come along.** At the top stands Loki in snow, larger than life. At the first flag his head comes off, and from there it rolls down the near slope beside the run, runs into the next of his things at each flag, takes it with it and is larger. At the bottom it stops, and falls apart: a heap with everything of his in it, and on top the small head it began as.

**2. Its place, its size and its turning follow from his `x` alone, and nothing is remembered.** `ballX(hx)` is a line through points that never turns back. So a lost life, a new start, an address with `&x=` and a test need no word about it, and if he stands still it waits. What a flag gives back is timed by that flag, as everywhere else; what the ball does at it is
timed by where he is. The two meet because he cannot stand still on a run.

**3. It has a mind of its own, within that.** It lags behind him over the three bumps in the run and hops the humps in the snow as he takes them, jumps a stump, goes behind a bank of snow and comes out with a small spruce on it, is held by his string of lamps until it gives, and leaps the gap beside him. All of it is in the line and in what stands beside it.

**4. It is below the run, and that is what keeps it from being a danger.** What can hurt him, and what he must read, is on the run or above it. The order before this one asked for the ball on the far slope, behind all of that. So:

- it is never over the run's surface but at the gap, and there below his feet and clear of the edge he must land on;
- it has no outline and nothing of the red; what is Loki's on it has his pinks and limes, as everything he has put up;
- it is never behind him, a sledger, a branch, a barrier, a bump, the gap's edges or a coin;
- while a sign's words are up at the foot of the picture it is not at their plate.

`levels/korketrekkerenHis.test.ts` walks the proved route with it, every step, both ways up, and holds the least distance to each of these.

**5. It is wider than it looks, and rolls as wide as it is.** What sticks out of it carries it. A ball with a hot tub on it that turned as fast as a bare one flickered on a large screen; as wide as its things it turns slowly, and one sees them go round (`render/flash.test.ts` takes it at its largest).

**6. What the flags give back is quiet.** A window lit, a hare that listens, a snowman that was somebody else's all the time, a stack of wood with a sledge against it, three lanterns of snow, somebody walking home with a sleeper on the sledge, a furrow. Loki's evening makes a noise from end to end. This one does not.

## Consequences

- With reduced motion nothing rolls: at each flag it stands there, larger, with what it has taken, and fades from one place to the next.
- Its pictures are many: 24 turns of each of 17 sizes. They are made a few rows a step, before they are needed (`ahead`). One that is not ready is waited for, with the last one shown, and never made whole in one frame.
- A drawing that depends on his `x` is given it by the level's `Art.front`. The rules never read the ball.
- One thing on the whole run comes along. Two would be company, and he would look for the difference.
- Another level may have something that comes along if there is a place in it where nothing is ever read. Most have none: on a street the ground below him is the ground he stands on.

## Considered and not chosen

- **On the far slope, behind the run.** It would have stood behind every branch, coin and sledger he must see.
- **On the run, behind him or before him.** Before him it is a danger; behind him there are forty pixels of picture upright, and a ball that chases him is another game.
- **A ball with a speed of its own, stepped by the clock.** It would have to be remembered, put back when he loses a life and told where it is by every address and test.
- **A ball that knows the flags and not his place.** It would have been in front of him or gone, by how fast he took each stretch.

To undo it: `git revert` of order 140's commits.
