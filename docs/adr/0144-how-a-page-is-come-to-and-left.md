# 0144. How a page is come to and left

Decided 2026-12-31 by the order 153 implementer, on the lead's order (`docs/games/orders/153-the-right-answer.md`). It adds to [0133](0133-how-a-page-is-told.md): the page has been a page of its own until now, and is up over a level here.

## Context

He comes to the page at a run, with his thumb on the button. He leaves it five steps from a rune. In between he is somewhere else, and what he does there must not be done to the viking.

## Decision

- **It opens by itself** when he is on his feet before the chair: not in the air, not mid-dash. Whoever jumps the whole way gets it all the same, a few steps on. It never opens before its first picture is painted.
- **It is painted while he plays, in a worker** (`page/painter.ts`), for the screen as it is. Nothing of it is painted in a frame he runs in. Turned round, the phone gets the pictures painted again.
- **The first moment is his run's.** For nine tenths of a second no press turns anything, and after that not before there has been half a second between two presses; but never longer than 2.2 seconds. After that every press turns at once.
- **Whoever only waits is told, once.** When the first picture has stood four seconds, the talk's own small mark comes in its corner (`TELLS` in `page/turning.ts`), and is gone for good with the first press. No words, and nothing of the kind on any other picture. (The lead's, 2027-01-01: one of two newcomers had stopped there and guessed.)
- **Back turns back.** Each turn is an entry in the history. On the first picture Back does nothing, however often. When the page goes, it goes back over its own entries, and his Back is what it was. The address is not touched, so `game/wayout.ts` and the hash know nothing of it.
- **Escape leaves at once,** to where the last picture would have left him.
- **While it is up nothing under it hears, moves or is read.** No step is taken, so the clock, the ghost and the wind stand. The tab lost and found again leaves the page up, not the pause.
- **Afterwards the level is his after sixteen steps,** while the page is still fading. A press too many is swallowed. Whoever has taken hold of a way in the meantime has it; a key he held through the page he must let go of first.
- **Everything he hears stops at the hand,** in the middle of a gust. Before it there is a little wind and a poster flapping.

## Consequences

- The page's pictures are the same as behind `?debug&page=ekeberg`, by the same painters. Which of them the level has is `OVER_LEVEL` in `page/turns.ts`.
- A page over another level needs its list, its place to open and its place to stand, and nothing new here.

## Considered and not chosen

- **A press to open it.** There would have to be a sign that says so.
- **Painting when it opens.** The first picture takes a tenth of a second on this machine, and the next ones as long.
- **Counting the first press.** Everyone who came at a run would have lost the first picture.
