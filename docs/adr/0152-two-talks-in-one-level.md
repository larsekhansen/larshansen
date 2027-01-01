# 0152. Two talks in one level

Decided 2027-01-01 by the order 155 implementer, on the lead's order (`docs/games/orders/155-it-usually-works.md`). It amends [0137](0137-how-a-talk-is-turned-and-left.md) at one point: there was one talk to a level.

## Context

On Bygdøy the raven has something to say by the bench on the polar ship, and something else by the ship from the grave. So far a level's name was its talk's name too, all the way from `TALKS` to what is fetched and what is remembered.

## Decision

> A level's own talk has the level's name. Another one in the same level has the level's name and one of its own, `bygdoy/bench`, and a place says which it is for. Each is told by itself.

- `talk: true` on one of the raven's places is the level's own; `talk: "bench"` is the other.
- Whoever has run past the one still gets the other. He does not wait at a place whose talk is told.
- **At the rune he has the level's own to say, and never the other.** What belongs by a bench is said by the bench, this time or the next.
- They are painted one at a time, the one he has yet to come to first.

## Three more words for a place, which came of this round

Newcomers came up on the ship's deck, said hello to him, stood there for a third to two thirds of a second, and went on after the coins. He waits for two thirds, and flies on when somebody is 34 pixels past him.

- `soon: n`: so many steps are enough here (12 by the ship, 20 by the sledge). It is for places one comes up at and goes on from. Anywhere else it is two thirds of a second as before.
- `far: n`: whoever stops may be so far past him and is still spoken to, and he does not fly on before that (60, at both his places on the ship). Whoever hangs over the edge they came up by is spoken to there as well; anywhere else that is no ground to talk on.
- `slips: true`: he is off as soon as somebody comes running at what he sits on. For the sledge: it is about to be sat on.
