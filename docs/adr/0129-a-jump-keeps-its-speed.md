# 0129. A jump keeps the speed of what it left

Decided 2026-12-30 by the order 148 implementer, on the lead's order (`docs/games/orders/148-keeps-its-speed.md`), after Lars's yes to [#471](https://github.com/larsekhansen/larshansen/issues/471) on 29 December.
Amends [0003](0003-fixed-body-constants.md) (what still holds of it is below). Ends one half of the trial in [0123](0123-a-trial-behind-an-address.md). Within [0059](0059-two-bodies-snappy-by-default.md).

## Context

He stands on the ferry, jumps straight up, and comes down in the fjord: the ferry went on, and he did not. It was so on everything that moves, in eleven of the sixteen levels, from the first one on. A child
who has jumped on a bus knows better. Whoever plays for the first time learns that the game is wrong, and then that he had better stand still on a ride, which is the opposite of what a ride is for.

## Decision

**1. In the air over what he left he goes along with it, step for step,** also as it sets off, stops or turns. He comes down where he would have come down had it stood still.

**2. Past its edge he is his own.** He has the speed it had, and it dies away: 8 % of it goes in a step, and 0.15 px a step more when he steers against it (`FADE` and `AGAINST` in `packages/pixelkit/src/keep.ts`). A
wall takes it, a landing takes it, and so does being put somewhere else.

**3. Only sideways.** A lift throws nobody. A bell that hangs and a floor that lies still give nothing.

**4. It belongs to both of his bodies in this game, and is given in one place:** `his()` in `src/game/play.ts`, where a play is made. No level can ask for it or be without it. The kit's bodies
(`CLASSIC`, `SNAPPY`) do not have it: the front page and the maze are as they were, to the byte.

**5. Where two alike meet in the same place he follows the one that goes on as his did.** The chairs of Holmenkollen's lift pass each other at one height, and without this a jump there sometimes changed chair and way.

**6. Nothing tells him that he goes along.** Neither a sound nor a line behind him was added. On film it reads by itself: the thing he left stays under his feet.

## What still holds of 0003

- **No number of his is changed.** His run, his jump, how high and how far from the floor, the dash and the feather are what they were, in both bodies.
- **No level retunes him.** The rule is one, everywhere, and it is his and not the level's.
- **New behaviour comes from the world.** The speed is the ride's. He is given what it had, and no more.
- **What does not hold any more:** "every gap can be measured against two numbers" is true from the ground. Off a ride that goes his way he gets further over the ground: a leap at a run from something at 2 px a step takes him 95 px, not 64. Every search for what he can reach
  (`game/reach.ts`) counts it, with the ride's greatest speed and no fading while he is over any of its way, which is more than the game gives him.

## Consequences

- Straight up off everything that goes sideways, in every level, he lands on what he left or on something higher (`game/keeps.test.ts`). Before, it was as many as none at Holmenkollen, Akerselva, Nordmarka and Vålerenga, and three of ninety at
  Bjørvika.
- Forward off a ferry that goes the same way he now flies past what he used to come down on, for the ferry used to follow under him. With the thumb held he ends in the water exactly as often as off a ferry that lies still. With
  the thumb turned back he always comes down on her, and with it let go at the top of the jump nearly always (0 to 5 of 38 in the water; 5 to 11 before). That is why the two numbers in point 2 were left as they were.
- The proved ways of Akerselva, Stortinget, Vålerenga, Slottet and Nordmarka have a press or a wait timed anew, and the tests' ways to the gold in Nordmarka, at Stortinget and in Bjørvika lean back a little to stay under it.
- One coin at Stortinget moved three tiles, for he flew past it. There is a step more there, behind the last ones: off the roof of an express he can fly over the rune now, and could not get back up (`tools/review/o148/after.md`).
- On a phone on its side the view does not move in a jump, also not in one that goes along with a ride (`game/jump-still.test.ts`; 0128).

## Considered and not chosen

- **The speed at take-off and no more; with him wherever he is; kept whole till he lands; a lift too:** 0123 has why each was dropped.
- **A stronger brake past the edge,** so that a leap over the bow falls shorter. It makes the leap he meant weaker, and the one he did not mean is stopped by letting go.
- **A streak or a breath of wind as he goes along.** It would say "something special" about what should be the most ordinary thing in the world.
- **A rule in each level that has rides.** Then the next level forgets it.

To undo it: `git revert` of order 148's commit "a jump keeps the speed of what it left". Rådhuset's rides stand without it: its proved way clears with the jump off too.
