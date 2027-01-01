# 0147. The talk that stops him

Decided 2027-01-01 by the order 154 implementer, on the lead's order (`docs/games/orders/154-again.md`). One exception to [0137](0137-how-a-talk-is-turned-and-left.md), where a talk begins when he stands still and never otherwise. The exception stands in `docs/games/STORY.md`, and Lars said yes to it there. It builds on [0144](0144-how-a-page-is-come-to-and-left.md).

## Context

A minute after Ekeberg nobody has said a word. Then somebody does. It has to come at the player, who is on his way somewhere else.

## Decision

- **In the lane behind the church in Gamle Oslo, once, he is stopped in the middle of a step.** Just past the first gravestone, on the ground and on his feet. Whoever jumps or dashes there is stopped as he lands. Nothing of his run is left when the page goes.
- **Only whoever has been told of Ekeberg,** and not been told this (`AFTER` in `raven/story.ts`). A save with runes and no story has the level as it was, without the raven, until then.
- **Before it there is nothing of him:** nobody on the flags, nobody who calls, one voice of the music, and no fox and no owl in the lane. He is not pointed at either.
- **The page is order 147's,** over the level, painted ahead in a worker of its own. First nobody speaks; then a line a press. A press in that quiet is remembered and does not cut it short. The first line stands a second whatever he does.
- **He may walk on.** A way pressed anew leaves the page once the first line has stood its second, and he goes that step. A way he held as he came is not pressed anew. Then it is told, as any talk he walks away from.
- **On glass every tap turns,** and there is no walking on. See below.
- **Under the first word there is nothing but the word:** the snow's sound goes too.
- **Then he comes along.** The raven is on the stone, flies low past the viking and sits down on the next flag. He waits three quarters of a second for one who stands, and goes at once after one who goes. The music comes back with him: one voice as he flies, two as he sits, all of it by the church's tower. From there on he is in his places as in any level (0136). He calls here on no visit.
- **It is told when the talk is over,** by its last line or because he left it.
- Where there is no picture to show in time, the level goes on as ever, and it is told another time.

## Consequences

- It is laid over the level. No tile, coin or count is another, and the kept runs are the same to the byte. The fox and the owl are moved out of reach, and stay in their lists.
- **Taking `nabolaget` out of `TALKS` in `raven/story.ts` takes the stop, the quiet and the sky of 0148 out,** in one line.
- `page/over.ts` takes its pictures from `page/pages.ts`, so a third page needs an entry there and a painter.
- What he did not stay for is not painted: the worker stops when he leaves the page.
- No other talk may stop him. STORY.md has one exception, and this is it.

## Considered and not chosen

- **Holding a finger to leave.** The page is turned with that same finger, and a slow press would lose him the talk for good.
- **His buttons on the page.** They would stand over the faces.
- **A swipe.** Nothing else in the game has one, so nobody would find it.
- **Stopping him in the air.** He would hang there.
