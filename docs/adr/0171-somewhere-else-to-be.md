# 0171. The raven turns his back to the plough, and waits on the roof at home

Decided 2027-01-02 by the order 160 implementer, on the lead's order (`docs/games/orders/160-on-the-way.md`). It amends [0147](0147-the-talk-that-stops-him.md) and [0136](0136-the-raven-comes-along.md): in Gamle Oslo not all his places are flags, and he does not go when the rune is taken.

## Context

In Gamle Oslo he has just said whom they are looking for, and then comes the longest fight of the line, and he was not in the picture for any of it. After the rune he flew off, the viking stood for four seconds before his own door, and the card said «Én mangler».

## Decision

> While the plough is awake he sits high on a mast beyond the street with his back to it, whichever way it comes, and now and then looks over his shoulder, whether they are done. When it is beaten he flies ahead to the roof of the yellow house, and stays there. The viking has the rune, turns to his door, and then looks up.

- **No hint and never in the way.** He is behind the street and above it, moves with the far end of the picture, and does nothing that has to do with the fight's clock.
- **At the door nothing is said.** The card comes as before, half a second and a little after he has looked up.

## Consequences

- He is there on every visit, as his flags are.
- The mast is his alone (`aside` in `levels/types.ts`), and so is the roof (`ends`).
- Where the view lies down, a phone on its side or a wide screen, the roof is over the picture's edge. There he is on the ledge over the window, and lower on the mast (`low`).

## Considered and not chosen

- **On the plough,** as on a flag: then he is a mark to aim at.
- **That he flies round and calls.** It is a fight; whoever looks at him is hit.
