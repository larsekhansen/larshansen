# 0163. After they have gone home the card says nothing

Decided 2027-01-02 by the order 159 implementer, on the lead's order (`docs/games/orders/159-in-one-sitting.md`). It does for the end what [0145](0145-the-rune-that-does-not-help.md) did for Ekeberg, and adds to [0159](0159-when-it-is-over.md) and [0161](0161-again.md).

## Context

The way home ends without words: a cap is put back on the first square. Two thirds of a second later a card said the time, that it was a new best, and «Scenelysene er bare lys igjen. Oslo går hjem, vanlig og ganske fornøyd.» Three critics who had had the whole game, each alone and asked nothing about it, said that it disturbed the end. What the critics said is in [`whole.md`](../games/story/whole.md), and in full in `apps/viking/tools/review/o159/after.md`.

## Decision

> The one time they go home, the card has its name and its two buttons, «Til kartet» and «Igjen», and no sound of its own.

- It is told by the last picture having come up on this visit (`still` in `raven/home.ts`). The card is the one Ekeberg has (`quietCard`), and stands low, so that he is seen.
- What he did is kept as ever, and his time stands on the map.
- Every other time the last show is played, the card is as it was, sentence and all. So also for whoever has no story.

## Considered and not chosen

- **No card.** «Igjen» is on it, and it is the brother's last word made into a button. One of the critics noticed that; it should stay.
- **A longer silence before it.** The press that takes the last picture away is the player's own. A wait after it would be felt as a fault.
