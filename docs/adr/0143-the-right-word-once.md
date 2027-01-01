# 0143. The right word comes back, once

Decided 2026-12-31 by the order 153 implementer, on the lead's order (`docs/games/orders/153-the-right-answer.md`). It adds to [0136](0136-the-raven-comes-along.md) and changes nothing in it.

## Context

For eight levels the raven has called and nobody has answered, or the wrong one has. At the last flag on Ekeberg somebody answers rightly. It is the hinge of the story, and it is worth nothing the second time. The level under it is one people know, with coins, ghosts and best times in it.

## Decision

> What happens on Ekeberg happens once. It is laid over the level, and the level knows only how quiet it is afterwards.

- **It is no talk.** `TALKS` has a third word beside `stands` and `call`: `ekeberg: "once"`. Nobody is held and there is nothing to turn, up to the chair. The scene is `raven/once.ts`; what the level says of it is where things are (`ONCE` in `levels/ekeberg.ts`).
- **It is told when the rune is taken,** not when the page closes. Whoever leaves in between has it to come, whole. It is kept in `viking.story`, apart from the runes, so whoever had Ekeberg's rune before this gets it told.
- **The deck past the last flag is bare that one time.** What he could take or meet there is out of reach, not gone: the lists are as long as ever and the count in the bar is what it was. If nothing comes of it (the page's file never came), all of it is put back where it was and the level is as today.
- **Nobody is waited for and nobody is held.** Loki has his turn first. One who stands is called from the flag. One who has run on finds the raven ahead of him on the railing, and he calls there. Whoever dashes gets it sooner, as soon as the scream is over, or they would be at the chair first. Whoever stops where he is just outside the picture has the view look to where he sits, or he comes back. All of them see him call, all hear the answer, and he flies past them.
- **The answer is not like the station's.** There is no pink, no horn, no box and no exclamation mark: pale letters, thin, one by one, from the side of the screen the wind comes from, and a small bird's voice a third higher than his. He is off eight steps after it is heard, before it is over, and he does not stop.
- **What says "that way"** is the word once more, half as clear, for one who has not come far three and a half seconds later. There is no arrow and no sentence.
- **The music goes down under the call and does not come back** in this level.

## Consequences

- To take the scene out: take `ekeberg` out of `TALKS` in `raven/story.ts`. The level is then as it always was, with the raven along to the last flag.
- Run files, ghosts, best times and the map do not know of it: they are made without the page.
- Whoever loses a life, or comes back to a run kept past the flag, gets the call again from the beginning.

## Considered and not chosen

- **The deck built without coins and crows.** The map would have another number, and every run file and ghost with it.
- **Holding the viking while the raven calls.** Whoever is held does not want to run.
- **The word in a balloon, like the station's.** The station has taught that a balloon is Loki's.
