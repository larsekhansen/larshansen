# 0168. He takes the feather himself, when the card is gone, and nobody sees it

Decided 2027-01-02 by the order 160 implementer, on the lead's order (`docs/games/orders/160-on-the-way.md`). It amends [0145](0145-the-rune-that-does-not-help.md) ("He cannot take it") and [0146](0146-the-feather-in-his-belt.md) ("it never comes or goes while he plays").

## Context

On Ekeberg a feather lies on the boards, and in Gamle Oslo it is in his belt. Nobody had seen it get there. It is the only thing in the story the viking does of his own accord, and it was done between two levels.

## Decision

> When the card after the rune on Ekeberg goes, and before the map: he goes the five steps back, gets down by the feather, has it in his hand, turns from the chairs with it, looks at it, and puts it in his belt behind him. Two and a half seconds and the steps there.

- **Nobody asks him and nobody sees it.** No word, no sound but his boots on the planks, no light. The raven is gone.
- **The press that takes the card away is the player's own** (or its six seconds, as for every card). From three quarters of a second after it a press passes what he does, and he has the feather all the same. (Any key is a press, as for the card. Before that it is from somebody who thinks the game is back and wants to walk: the sitting that plays the whole game did just that, and never saw him take it.)
- **While the rune is taken it lies where it lay.** The rune that does not help, and its card, are as they were (0145).
- **He gets down on his heels.** Three ways were filmed at the size he is on a phone and shown to readers: bent with straight legs he had fallen over; gone past it and turned back, it was a shovel; down on his heels it was a feather, and he kept it for somebody.
- It is moved and drawn by the page (`raven/takes.ts`, in the file of what happens once on Ekeberg). The level is over, and the rules know nothing of it.

## Consequences

- The picture stays on the place where the feather lay while he is at it, or the chairs would slide out of it as he turns.
- It is seen once, by whoever has just heard what happened there. A second visit has nothing to take.
- The card is put away but not gone while he is at it, and a card rests at fifteen pictures a second ([0072](0072-light-on-the-phone.md)). From the evening it went live the page draws every frame as soon as the card is hidden (`rest` in `render/light.ts`).

## Considered and not chosen

- **Taking it in the play,** by walking over it: then it is a thing to collect, and whoever runs past does not have it.
- **Under the rune's flight.** The lights come on one by one just then, and there is to be one thing to look at.
- **A sound when he has it.** Then something was won.
