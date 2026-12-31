# 0137. How a talk is turned, and how it is left

Decided 2026-12-31 by the order 150 implementer, on the lead's order (`docs/games/orders/150-the-raven-comes-along.md`). The look is [0133](0133-how-a-page-is-told.md)'s, the raven [0136](0136-the-raven-comes-along.md)'s.

## Context

The story has short talks in the levels. Lars wants them only where he stands still, and never to be held. A talk that opens over a platform game takes the buttons the player is playing with, and a press meant for the game must not be eaten by the talk, nor the other way round.

## Decision

> A talk opens for whoever stands still by the raven. A jump or a touch turns it. Left or right is somebody who wants on, and he goes in that very step.

- **Opens** when he has stood still by the raven for 40 steps (two thirds of a second) on ground that does not move, with nothing on its way at him, no sign half read, and the first faces painted. A breath before a jump is shorter.
- **Turns** at a jump, up, enter, or a touch anywhere but on the pad's left and right. What turned it does nothing else. Nothing turns by itself, and there is no hurry.
- **Is left** with left, right or the dash. The talk closes and he goes in the same step: a test presses each key at each of the first sixty steps.
  The raven has his answer then: he flies ahead, and begins again from the first line at the next place, not where he was left.
- **The first fifteen steps belong to the game.** A jump then is a jump, and the talk closes as if it had not begun.
- **The game holds its breath**: the clock, the enemies and the rides stand. No time, ghost or run file knows of it.
- **Whoever runs past is not stopped.** The raven tries again at the first flag, the pier and the longship, a little more put out each time. At the rune he gets to say it, before the card.
- **Told is told**, and kept in `viking.story`, a list of scenes apart from the runes and the levels. An old save has its runes and not the story. Whoever starts over is told it again.
- **The faces are painted by a worker** while he plays, from the same drawings as the pages, the ones the first line begins with first. A face takes 30 ms on the Pi, and there are about a hundred. If they are not there, the raven waits. The page only lays them down.
- **Alive.** Each line is a small score of faces: he says one thing, and his face goes on after it. Two pictures lie between two faces, and both of them blink. With reduced motion the faces change, and nothing lies between.
- **Read out**: a screen reader hears each line with who says it.

## Consequences

- The words are the script's to the letter (`docs/games/story/script.json`); a test holds them there. Who does what with his face is in `raven/acts.ts`, one table.
- `Loop`: a held step may give back less than nothing, and then the game takes that step itself (`tick` in `main.ts`).
- Under `?debug` everything is told, so no tool is held by a talk. `?debug&new` is Langkaia as to somebody who has never been here; `?debug&talk` only the talk. Neither remembers anything.
- To take the talk out: `const wants = false` in `alive/company.ts`. (Without `talk` on his places in the level he still says it at the rune.)

## Considered and not chosen

- **Words over his head while the game goes on.** Then it is a sign with feathers, and nobody sees his face.
- **Turns by itself after a while.** Too fast for one, too slow for another, and a silence is no longer a silence.
- **Painted on the page, a little a frame.** One face is three frames' worth of work on a small phone, and cannot be cut in pieces without drawing it differently.
