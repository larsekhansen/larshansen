# 0153. The button says what it does

Decided 2027-01-01 by the order 156 implementer, on the lead's order (`docs/games/orders/156-and-who-would-have-fetched-me.md`). It builds on [0137](0137-how-a-talk-is-turned-and-left.md) and [0149](0149-the-last-call.md), and amends [0095](0095-the-pause-by-every-hand.md) for the keys.

## Context

The large button on the touch pad says «Hopp». It said so through every talk as well, where it turns a line, and through the silences, where it does nothing. Nobody was told that the picture waits for them. Newcomers in three rounds wrote that they pressed to see whether the game had stopped. On the card when a game is over two newcomers of three pressed the arrows, and nothing came of it.

## Decision

> A button says what it does just now. Where nobody is to hurry them it says «…»: not yet.

- **While a line waits** it says «Videre», *Next*. As a talk opens it keeps its own word, as long as a jump on its way is still a jump.
- **In a silence** it is dim and has three dots. (As built it was empty. Changed by the lead at the review, see below.)
- **Without a pad** there is a small key at the balloon's lower edge, once the line can have been read, and never later than three seconds. It neither moves nor blinks. Over a page on a level it stands in the page's corner.
- **While they talk** the shield's button and the way in's are away. They lay over the viking's face upright.
- **On a card** the arrows move between the buttons, and Enter and Space choose, as the game pad has done since 0095. A jump pressed as the last life goes chooses nothing.

## Why

What three who were told nothing said of each:

| | |
|---|---|
| The key at the balloon's edge | three of three: press to go on |
| The button with *Next* | three of three: the next line |
| The button, dim and with no word | three of three: pressing it would do nothing; an empty place, or one that is off while they talk |

**Three dots and not nothing.** Empty, it told them that a press would do nothing, and not that something was coming. One newcomer of two wrote afterwards that «the silent panels looked stuck». Six readers were shown the cranes' silence as two stills: with the empty button three of three thought that they were waiting for the game and were in doubt («I'd tap the faint box»); with the dots three of three read «not yet», and would touch nothing. No newcomer has played it with the dots.

## Consequences

- To undo the word and the key: `git revert` of the commit that adds `raven/mark.ts`. To undo the keys on a card: of the one that adds `keyed` to `alive/padpause.ts`.
- The words (`ON`, `NOT_YET`) are in `raven/panel.ts`, not among the game's: only a talk needs them, and the first script has no room.
- The browser gave a card's first button the focus all along, and Enter and Space pressed it. The newcomers' Enter did nothing because a headless Firefox's window has no focus: a bare button on an empty page does nothing there either. The arrows had never been tied to anything.

## Considered and not chosen

- **A line that says «trykk for å gå videre».** It explains, in the middle of what somebody says.
- **A mark that blinks.** It hurries whoever reads.
