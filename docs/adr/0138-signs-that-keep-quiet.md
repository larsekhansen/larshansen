# 0138. Signs that keep quiet

Decided 2026-12-31 by the order 150 implementer, on the lead's order (`docs/games/orders/150-the-raven-comes-along.md`). It amends [0114](0114-where-words-stand-while-he-plays.md).

## Context

A sign speaks as he runs by. At Langkaia that was four signs, and with them, the name of the place, Loki and now a raven, somebody had something to say nearly all the time. Lars does not want it noisy.

## Decision

> A sign marked `quiet` speaks to whoever stops at it, or is carried past it standing on something. It says nothing to whoever runs by. A small mark over its board says that there is something to read.

- Half a second at it (`LINGERS`, 30 steps). When he goes, its words go too, once they have stood as long as any must.
- **What he needs is never quiet.** A sign that warns cannot be: a test holds that.
- The mark is a scrap of a bubble with three dots. It stands still, is there by day and after dark, and goes while the sign speaks. Since the review of order 154 it also goes while the raven has the words: then the sign would say nothing, and two newcomers stood waiting for it.
- At Langkaia: the Opera, the quay and the longship. The cold water's sign speaks as before. No sign's words are changed.
- The raven and a sign never speak at once. A sign he stands at is read first; one he has left gives way to the raven, and comes back if it was not read.

## Consequences

- Other levels are as they were. `quiet: true` on a sign is all it takes, and taking it away is all it takes to undo it.
- `render/read.test.ts` lists the quiet signs: a new one is a decision.

## Considered and not chosen

- **Fewer signs.** What they say is good, and whoever stops wants it.
- **A key to read with.** Another thing to learn, and up is already the bench and the door.
