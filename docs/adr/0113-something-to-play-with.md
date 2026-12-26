# 0113. What he may play with, and why it wins nothing

Decided 2026-12-26 by the order 134 implementer, on the lead's order (`docs/games/orders/134-something-to-play-while-he-waits.md`), from the aspect map's S4, P5, A1 and S2. Within
[0008](0008-hearts-lives-enemies-pits.md), [0039](0039-colour-says-what-a-thing-is.md), [0040](0040-felt-at-a-glance.md), [0044](0044-paint-says-where-to-go.md), [0062](0062-the-score.md), [0075](0075-the-mix-heard-through.md),
[0097](0097-the-mix-in-the-players-hand.md), [0098](0098-fair-warning.md), [0108](0108-what-it-should-feel-like.md) and [0112](0112-each-level-dressed-by-one-idea.md).

## Context

Along the proved routes he has no key down for 35 to 47 % of the four levels with the longest rides. Shorter waits would change how hard they are, and that is Lars's to say (#448). ADR 0108 refuses standing still with
nothing to do. What answered him until now were birds and grass: he passes, and it happens. Nothing was there to be played with.

The order's picture was bells on the wire and a jump for each. Measured, a jump on a ride does not bring him back: a body in the air does not keep the speed of what it left. Of 599 whole jumps straight up from the
chairlift, 234 miss the chair; from the ferry 391 end in the fjord (`apps/viking/tools/review/o134/before.md`).

## Decision

**1. A thing of the place sounds a note when his body comes to it, in that same step.** No button, no words, never held for the beat. What keeps it in tune is which note it is: D E F G A C, common to all of the score.

**2. On a ride the things hang at his chest, and the ride is the measure.** Standing still he is carried through the game's own theme, softly. **No jump is ever asked for on what moves sideways,** and nothing hangs just out
of reach there, for that asks for one.

**3. His feet are the second layer.** Each thing has a note of its own (deep is large), not "the next of the tune": so a step ahead meets the next sooner, a step back rings the last again, and a run plays the row. By his own
feet a thing rings harder and swings wider than when he is carried by.

**4. Hops only where the ground stands still or goes straight up,** where a jump always lands him where he stood.

**5. When each of a row has sounded, in any order, and one of them by his own doing, the place plays the phrase back from far away, once a visit,** and shows it: the things stir in turn, and where they are out of sight by then, what he stands on does (a passenger's head comes up in a window of the train for each note; the ferry's funnel puffs a ring). Whoever only stands has a quiet ride. Whoever plays is not tested.

**6. Nothing is won.** No coin, no heart, no mark on the map, no count, no word that it was right. A reward makes it a task: then a phrase can be missed, a wait is something one can do badly, and whoever cannot hear it has
lost something. It would also be a reason to stay on a carrier, and so a change to how hard a level is.

**7. It is never a lure.** Two tiles from what he uses and reads and from what is worth a detour (rune, bracteate, cheese, gift, shield); nine pixels from a coin; none in an arena; no enemy where he stands as he meets one. A test
proves it for every single thing in both bodies.

**8. It is lowest of all in the mix.** Rung it is about as loud as a stomp and four decibels under the coin, brushed seven under it, from far away nine; first to give way in the voice cap; the music leans back 3 dB for it.

## Consequences

- The rules never read any of it (`alive/chimes.ts` reads the play after each step, as `answers.ts` and `notice.ts` do). The run files and the ghosts are as they were.
- The place gives the instrument (0112): cowbells, the mills' bobbins, a railway's tell-tales, glass floats and enamel mugs. A bell at Rådhuset means a ledge that moves, so none hangs there.
- A row needs a ride with room between its coins. That is why the wheel at Akerselva and Stortinget's third train have none.
- With the sound off, the notes are seen to go up and down: size, and dashes at each side as one rings.

To undo it: take the `import "./<level>Chimes"` out of a level's file; all of it, `CHIMES.on = false` in `alive/chimes.ts` (`?debug&unplayed` shows the game without).
