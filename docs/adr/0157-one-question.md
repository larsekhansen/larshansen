# 0157. One question, when he has nothing left to take off

Decided 2027-01-01 by the order 157 implementer, on the lead's order (`docs/games/orders/157-was-that-important.md`), from Lars's words in [`STORY.md`](../games/STORY.md). It builds on [0137](0137-how-a-talk-is-turned-and-left.md) and amends [0052](0052-the-encore.md) for one visit.

## Context

When the last piece of the glamour is off, Loki stands there plain, shrugs, drinks from his thermos, says that it was a lovely crowd, and goes. He has killed somebody. He is to ask one thing, and it is not to be funny.

## Decision

> Loki speaks with his own face, for the only time: three lines, two of them his, and they are held like any other talk.

- **It comes in the place of his leaving line,** in the time he stands there anyway. The line's words stay in the file, and he says them every other time.
- **He neither shrugs, drinks nor nods,** and he does not turn round on his way out.
- **His own face is drawn from the page at Ekeberg,** without the wig and the shades: thin hair, paint under the eyes, a grey jumper. He looks down at the chair as he says the first line, and at the raven as he asks.
- **The raven thinks for nearly three seconds** before he answers. He looks at his brother first.
- **It is not true, and nobody says so.** At Ekeberg the brother looked at ours the whole way.
- **The view goes over to the front row** while they talk, so that the one it is about is in the picture.
- **A way pressed anew leaves it,** as ever. Then he goes, and the page comes all the same.

## Why

Four who had seen Ekeberg's page, each alone: is it true, and why does he say it? Four of four: no, or only of the wig. Three of four: he is being kind. One leaned to the knife, and two of the three had the knife as the second thought. Nobody found it funny in the place.

## Consequences

- To take out the question alone: `talks.set(ASKS, …)` in `alive/company.ts`. Then he says his leaving line.
- A talk may be Loki's too (`who: "loki"`, `LOKI` in `raven/cast.ts`). He stands in the viking's place.
- The run is over when the last piece is off. What he asks is not in the time.

## Considered and not chosen

- **His portrait from the panel in the fight.** It is a mask, and grins.
- **The question after he has turned to go.** It is then something he remembers on his way out.
