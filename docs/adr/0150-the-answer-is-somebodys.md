# 0150. The answer is somebody's

Decided 2027-01-01 by the order 155 implementer, on the lead's order (`docs/games/orders/155-it-usually-works.md`). It amends [0143](0143-the-right-word-once.md), which said that the answer has no box and is pale letters on the wind.

## Context

At the end of Ekeberg the raven calls «Vindr.» and «Váfuðr.» comes back. Four of four newcomers, in two rounds, had read the word, and two of them knew it again as the raven's own. None thought that somebody had *said* it. All of line 2 leans on there being somebody who answers.

## Decision

> The answer stands in a balloon, and the balloon's tail goes out of the picture to the right.

- **As thin as air:** one broken line, pale, with the sky through it. The letters are 0143's. It comes in from the edge on the wind, all of it at once, for the raven is off before it has been read; and the wind takes it, pixel by pixel. It is no shout.
- **The tail is long and bends away to the right,** to the edge of the picture, where there is nobody. That is what the pages and the talks have taught: a tail points at who speaks.
- **He hears it.** While he listens he looks back at the viking. When it comes his head goes up and round toward it, before he is off.
- **Nothing else of the scene is another,** and not its length by a step.

## Why this one

Each was shown to six who were told nothing, as four stills: he calls, the word comes, he goes, the empty deck. *Who says what here? Who is he listening to?*

| | Whose is the word? |
|---|---|
| As it was: letters alone | six of six: the raven says both |
| The letters with a tail and no balloon | six of six: not the raven; most of them, the wind itself |
| **The balloon as thin as air, with the tail** | **six of six: somebody off to the right who is not seen** |
| A balloon as in the talks, of paper, with the tail | six of six: somebody off to the right |

The third is the quietest that is understood.

## Consequences

- To undo it: `git revert` of the two commits that touch `raven/wind.ts`.
- **It stands under the page's bar.** On a phone on its side the bar cut the word's head off, and it read «Vatudr.».
- A balloon is no longer Loki's alone in the levels (0143 had that as a reason against one). The station's is pink, out of a horn, and has an edge as thick as a finger.
- The readers saw stills. Whether somebody who is running sees it is for the newcomers and for Lars.
