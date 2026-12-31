# 0139. The trail is found, not shown

Decided 2026-12-31 by the order 151 implementer, on the lead's order (`docs/games/orders/151-the-trail.md`), from the story Lars approved ([0132](0132-the-raven-looks-for-his-brother.md)).

## Context

The raven looks for his brother, and the levels are where the brother has been. A game that wants something found usually says so: a glint, a sound, an arrow, a line of text. Then it is an errand. Order 147 taught that what works is what is not said.

## Decision

> What the brother left behind stands in the level like anything else there. Nobody points at it: no sign, no arrow, no glow, no sound, no word. The raven may look at it too long, and then look away.

- **Seen by whoever runs, understood by whoever stops.** It stands clear of what is round it, close to where he passes, and is in the picture for a second or more upright. Whoever runs past has lost nothing and is told nothing.
- **It is a thing first.** It is drawn until somebody who knows nothing of the story says what it *is*: a mark where a bird flew into the wall, a chair, something small that was left on it. What it means is not asked for.
- **What comes again is the very same.** The chair is one drawing (`alive/chair.ts`), with the same cap on it, wherever it stands. So is the way the raven sits down in it (`small`). Nothing else in a level may look like it by chance.
- **It is never counted.** No score, no list, no "1 of 4".
- **Whatever he sees, he does once a level, and only where it is in the picture.** The dent, a crow that was stomped, Loki on the balcony.
- **What answers him is something that was there.** At Rådhuset it is the bells, and they answer also for whoever has run on, since they hang over his way.

So far: the dent and the first chair at Akershus, the poster at Rådhuset, the second chair at Slottet.

## Consequences

- He cannot stand on any of it, take it or be hurt by it. The rules do not know that it is there: run files, ghosts and times are the same.
- Somebody may play the whole game and not see it. That is the price, and it is paid on purpose.
- A new thing on the trail is shown to readers who have not seen the text, one at a time, before it goes in. What they get wrong decides how it is drawn (`apps/viking/tools/review/o151/after.md` has what each of them said).

## Considered and not chosen

- **The raven tells what it is.** Then there is nothing left to find.
- **The cap larger, with its face to us.** Then it can be seen from afar, and it is a cushion, an orb, a hat or a prize (eleven readers, seven drawings; none said "bottle cap"). A cushion belongs on a chair, and a prize that cannot be taken is a fault. It lies there small. That somebody left something on the seat is enough; what it is the story tells later.
- **The dent in the sun.** The raking light made it a bat. It is in the shade beside it.
