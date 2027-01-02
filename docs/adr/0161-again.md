# 0161. "Igjen": what is told is told again, and what is won is not touched

Decided 2027-01-02 by the order 158 implementer, on the lead's order (`docs/games/orders/158-keep-up.md`). It builds on [0137](0137-how-a-talk-is-turned-and-left.md) (the story is kept apart from the runes) and [0159](0159-when-it-is-over.md).

## Context

The last thing the brother says is «Igjen?», and the raven puts a cap back on the first square. Whoever wanted that had to clear the browser, and lost all they had won.

## Decision

> A button on the card after the last show, every time it comes while they are both home. It takes away what has been told, and nothing else.

- **What it takes away** is three things: the list of what has been told (`viking.story`, all but the page he has just had), the way in on the map (`viking.told`), and Loki on the quay (`viking.quay`). `retell` in `raven/story.ts` names them, and a test fills every key that the code has and holds the rest to the letter.
- **What it does not:** runes, times, coins, bracteates, the double jump, the pole, the shield, the gold, help, and every setting. Those keys it does not know.
- **That it has been over once** is kept in a key of its own, `viking.again`, and stays whatever is told after it.
- **Nothing is taken away before the page has been turned or passed.** Whoever closes the browser in the middle of it is still at the end.
- **The card waits** when the button is on it. It used to go by itself after six seconds, by any key and by a tap beside it; a choice is not made that way. The keys and the pad move between the two buttons as on the other cards, and «Til kartet» is the one that is ready.
- **Whoever does not press it** finds it where it was: on that card, as often as the last show is played. There is no other place, and no word for one.

## Consequences

- **The feather in his belt is the story's and not his wardrobe's:** it is gone when it is told again, and he has it from Ekeberg on, as the first time.
- **What cannot be true the second time,** and is let be: Langkaia's line under its name, «Synkvervingen starter på kaia», is for whoever has not cleared it; a boss is not met for the first time again; the two endings on the cards come with a rune, and he has them all.
- In the second telling the last show is without them till Gamle Oslo has been told, as for an old save ([0156](0156-the-way-home.md)).

## Considered and not chosen

- **Among the settings.** One word, «Igjen», and nothing round it that says what.
- **A board on the map that one can sit down by.** It is the loveliest of them, and something new to find and explain. The chairs and the caps on line 1 when it is over are for another round, and it may belong there.
- **Asking once more before it begins.** Nothing that has been won is at stake.
