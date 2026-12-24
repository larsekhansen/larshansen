# Order 125: the implementer's scores for the aspects it touches

The lead moves the scores; these are the implementer's, with the evidence (`before.md` and `after.md` beside this).

| Aspect | Now | Proposed | Why |
|---|---|---|---|
| T1 Performance, frame pacing & loading | 3.5 of 5 | 4 | The stall is gone from play: over seventeen routes both ways up, frames that held by more than 12 ms went from 143 to 58, the worst from 242 ms to 25. Every frame of every route can be timed with one command, and a test without a clock fails when a level makes too much at once. The mean frame fell too (upright 25.5 to 24.6 ms, on its side 24.2 to 22.3). Not higher: a way in still costs two thirds of what it did, the browser's clearing up is untouched, and no number is from a phone. |
| P2 Responsiveness | 4 of 5 | hold | A press made in the frame that held was answered up to a third of a second late, and that is gone from the routes. Nothing else about the hand is changed, and no phone has been measured (P2.1-3). |

## The criteria this order moves (`docs/games/aspects/model.md`)

| Criterion | Before | After |
|---|---|---|
| T1.3-2 the first draw of a level or effect does not hitch | no: Fram's hall held 238 ms, the mud at Østensjøvannet 242, a way in 72 to 379 | partly: in play 25 ms at the most and 12 to 16 in most of what is left; a way in 64 to 239 |
| T1.3-1 garbage collection stays unseen | not measured | measured, not met: 12 to 60 ms in some frame or other, the same before and after. The next thing to look at |
| T1.2-4 no jitter in motion | not measured | on the Pi only: every frame of all seventeen routes is timed (`tools/first.ts`) |
| T1.7-2 draw cost checked in a test | bytes, and the still places by hand | also the work of making in any frame, counted without a clock (`game/making.test.ts`) |
| T1.7-3, T1.1-1 numbers from a real phone | absent | absent. Everything here is a Pi 5 with Firefox drawing in software |
