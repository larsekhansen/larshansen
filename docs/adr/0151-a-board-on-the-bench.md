# 0151. A board on the bench, and the viking beside it

Decided 2027-01-01 by the order 155 implementer, on the lead's order (`docs/games/orders/155-it-usually-works.md`).

## Context

The viking has sat down on every bench since Langkaia. On line 2 somebody has been there before him: the raven and his brother were in the middle of a game. It should be a thing before it is a story, and it should be funny that he may not sit.

## Decision

> On every bench of line 2 lies a game somebody has left, for whoever has been told of Gamle Oslo, and every time from then on. He rests there as ever, and does not sit on the bench: he sits down on the ground beside it.

- **One drawing, the same on all seven** ([0139](0139-the-trail-is-found-not-shown.md)): a board of 20 by 8 pixels with red bottle caps, grey stones, and one brass piece by itself. It lies **at the edge** and not in the corner, for that is what the raven says of it: "He holds that the edge is enough."
- **The rules know nothing of it** (`alive/rests.ts`). Up at the bench fills his hearts and keeps his place, to the step. What is drawn is another: he goes round to the end of the bench on the side he faces, sits down on the ground with his back against it, and now and then looks over his shoulder at the board.
- **The words say what he does:** the button "Rest here" / «Hvil her», the label "sit down beside it" / «sett deg ved siden av». The button has room for nine letters.
- It takes no light, hides no edge and no coin, and cannot be taken.

## Consequences

- To undo it: `boarded` in `raven/story.ts` to `() => false`. The raven's three lines at Bygdøy's bench are then about a board that is not there: take `"bygdoy/bench"` out of `TALKS` too.
- A new bench on line 2 gets its board by itself.
- Under `?debug` there is none, so the tools' pictures are as they were; `?debug&talk` has it.

## Considered and not chosen

These were drawn beside each other, large, and not built into the game:

- **Leaning on the end of it.** He only stands there.
- **Chin on the seat, looking at the board.** The best of them as an idea. At his size he is bent over with his back to whoever plays, and might be pushing the bench.
- **Knees up, and sitting turned round toward it.** Both are a crouch, and not somebody who has given up on the seat. Legs straight out on the ground say that.
