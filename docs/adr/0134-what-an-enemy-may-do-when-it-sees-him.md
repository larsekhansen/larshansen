# 0134. What an enemy may do when it sees him

Decided 2026-12-30 by the order 149 implementer, on the lead's order (`docs/games/orders/149-they-answer-him.md`), from Lars's yes to [#448](https://github.com/larsekhansen/larshansen/issues/448) on 29 December: "a small, always warned
reaction for each kind, tried first at Langkaia and Akershus". It goes on from [0111](0111-what-an-enemy-shows-and-what-it-does.md), which decided what an enemy *shows*. Within [0098](0098-fair-warning.md) (fair warning) and
[0131](0131-how-much-harder-or-easier.md) (how much harder a level may get).

## Context

What walks and flies went to and fro and never read where he was. Since 0111 it looked at him, and its feet went on as if he were not there. Lars said the town feels a little empty, "like a simulacra", and that he does not want it crowded or noisy.
So nothing is added to the town: what is in it already wakes up.

## Decision

> Each creature gets one thing it does because he is there, and it is what that creature is like, not a stronger enemy.

If a reaction only makes an enemy cleverer, it is the wrong one. The four that are made:

| Look | What it does | What he can use it for |
|---|---|---|
| Pigeon | Nothing to somebody who walks. From him who runs at it, or lands beside it, it ducks and flaps up to the far end of its own ground, over his head if that is behind him. It hurts nobody from the duck until it stands again | He who walks can stomp it; he who runs has an open road |
| Gull | Hangs still, wings out, and cries for 50 steps; then one dive to where he **was** when it cried, and up to its line again | Moving is enough, and it comes down to where he can land on it |
| Rat | Sits up, and bolts away from him to the far end of its ground; stays there until he has gone by | It is only in the way of somebody who corners it |
| Guard | Halts, bangs its heels, marches to the end of its beat towards him, and presents arms there as long as he is near | It stands still: a mark for a jump or a stomp |

**The rules for every one, and for the next:**

1. **Warned.** What could hurt him begins with a tell of its own in the outline, 30 steps or more (`TELL`). The start and the turned head of 0111 are not that tell. What goes away from him may be quicker.
2. **Seldom, one thing at a time.** Afterwards it is what it was, for some seconds. Two dives never come at once, and **a gull does not cry while another enemy is near him**: when it did, over the rat at Langkaia, it cost 44 hits in 120 runs.
3. **It learns nothing.** The same thing done to it gives the same answer. Nothing is drawn by lot; a number that has to vary comes from the step count.
4. **Its own ground.** Never outside its `range`, over an edge or into a wall, but for the gull's dive, which ends over the ground. What was safe to stand on is safe still: flags, benches, signs, the place he comes back to, and **where he lands after
   a jump whose end he cannot see**.
5. **One word in the level's data** (`answers: flies` in an `EnemyDef`), not a rule for the game. Without the word it is the old enemy to the step. So not every one of a look has to have it: three of Akershus's seven guards do.
6. **He can always get by.** A guard at attention lets nobody be stuck: he can be jumped and stomped, and if he is left alone he goes back to his beat.

**What still holds of 0111.** All of it, but for the words "only throwers read where he is". What it *shows* is still the drawing's (`alive/notice.ts`), and what it *does* is learnt from the rules' own reading of him (`game/answer.ts`), never from what the drawing has
noticed. A creature that answers is drawn by its reaction's frames for as long as that lasts, and by 0111 before and after.

## Consequences

- A new look gets its reaction as DESIGN.md says ("They answer him"): a rule in `game/answer.ts`, frames in `alive/answer.ts` for all three of its selves, a word in one level, a look at the film, and then the numbers.
- The test players are told (`threat()` in `game/bot.ts`): they read that a gull has cried, and where it will come down.
- `game/answer.test.ts` holds rules 1 to 4 and 6 along both levels, on both bodies.
- `?debug&unanswered` shows the game without any of it.

To undo one creature: take its word out of the level. To undo all four: the reverts in `tools/review/o149/after.md`, section 11, the two last rounds first.

## Considered and not chosen

- **All seven guards at Akershus.** It cost half a heart a run (the keep's guard went from 7 hits to 42): the one who misses the climb lands where he would be standing.
- **A quicker march (0.6 pixels a step).** He became a thing that attacks. At 0.4 he is a guard with all day.
- **The gull over the rafts at Langkaia.** There he stands on what floats and has nowhere to move to.
- **The crow.** Left exactly as it is: a black bird that follows him may one day be a friend, and must not have been an enemy first.
