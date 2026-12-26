# 0114. Where words stand while he plays

Decided 2026-12-26 by the order 135 implementer, on the lead's order (`docs/games/orders/135-read-it-while-you-run.md`), from the aspect map's V4, I1, S5 and P6. Amends [0043](0043-the-game-in-the-hand.md) (its bubbles: a sign's words are
no longer one) and order 75's rule that a sign's words stay up on the sign. Within [0021](0021-the-upright-view-stands-him-two-thirds-down.md), [0067](0067-the-bar-and-the-pause-in-the-games-hand.md), [0073](0073-the-games-own-letters.md) and [0098](0098-fair-warning.md).

## Context

A sign spoke in a bubble thirty pixels over its own foot: the air he jumps through. Walked along the routes the levels are proved with, both bodies and both languages, on an iPhone held upright:

- for 26 % of the time they were seen, he stood in front of his own words, and they lay over enemies, coins and ledges as well;
- 92 signs of 228 were up long enough to be read (74 on its side, 95 on a desktop). Order 75 kept them up after he had passed, but on the sign, and the sign goes out of the picture with the street.

Whoever stopped could read them. The game asks nobody to stop.

## Decision

**1. Words he may run away from stand still on the screen, not in the world.** They stand where he does not go: in the sky under the bar, where the place's name stands. The camera rests him two thirds down (0021), so upright there are
150 to 320 CSS pixels between the bar and his head at the top of a jump, and three rows take 80.

**2. A phone on its side has no such sky** (20 to 55 pixels). There they stand at the foot of the screen between the thumbs, as a film's. It was measured level by level: at the foot there is only ground he is not going to, in most places. Seven
signs in five levels have it the other way about, and upright eight signs in seven levels, whose way goes up into the sky. They are named in two lists, not guessed as he plays.

**3. They never lie over anything he needs,** and that is asked every frame, not only proved: him, enemies, what is thrown, what he can take, the ledges he could land on next. If one comes, the words move once to the other place; after
that they step aside and come back. To move is worse than to stand still, so it is done once only. To be away for a moment is better than to hide the ledge.

**4. They are up as long as it takes to read them while doing something else:** a second to look up and fifteen letters a second. When the next sign waits, seventeen a second, and never less. A sign waits for the one before it.

**5. One voice at a time.** Who gives way to whom is a table in DESIGN.md, "Who has the words". What stops him (a boss's name, a gift) wins over all; a boss over a sign, whose words come back once; the place's name gives way to a sign
that waits; the pad's note waits for both.

**6. What a boss says stays beside the boss.** It tells of what the boss is about to do, and the eye is there. The same goes for the key at a door: it is a label on a thing.

**7. A small tail points down at the sign while it is on the screen.** That is all that says who speaks.

## Tried and not chosen

- **The words come up over the sign and rise to their place** in a second and a half. They are read while they move, and cross his coins and his ledge on the way.
- **A dotted thread from the words to the sign.** Beautiful in one picture, a line across the jump in eight.
- **To wait half a second before moving to the other place,** in case it clears. Tried at 30 and 60 steps: fewer moves, but the words were away 25 and 43 % longer and blinked more often.
- **To hold the game, or slow it.** The order forbids it, and rightly.

## Consequences

- Nothing of the rules reads any of it. The run files and the ghosts are as they were.
- 223 of 232 signs are read to the end, on every screen but one, and he is never behind them. What is left is a boss that wakes at the sign (Gamle Oslo's, Gamlebyen's) and Korketrekkeren's last, which stands a second before the finish. To
  mend those is to move a sign, which is a level's.
- On a phone on its side the words step aside at least once for four signs in ten. That is the price of a screen 390 pixels high.
- A new level's sign is walked by `render/read.test.ts` without being asked. Moving a ledge or a coin can fail it.
- The words no longer hang on the sign. Whoever looks at the post sees only the board; the tail is what ties them together, and only while the sign is in the picture.

To undo it: revert the commits of order 135; no level and no saved thing knows of it.
