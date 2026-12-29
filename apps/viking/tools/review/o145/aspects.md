# Order 145: the implementer's scores for the aspects it touches

The lead moves the scores; these are the implementer's, with the evidence (`before.md` and `after.md` beside this).

| Aspect | Now | Proposed | Why |
|---|---|---|---|
| T1 Performance, frame pacing & loading | 3.5, confidence low | 3.5, and the confidence still low | Every frame is lighter: 26.3 ms on the mean upright (main 29.1, before the dressing 29.3), 26.7 on its side (28.2, 26.9), and a page no longer grows: 20.4 megapixels after all levels, not 50.3. But the aim is met only in part (four levels over it on the mean on its side, the slowest twentieth over it in four upright and nine on its side), as many frames as before hold because something is made, and none of it has been seen on a phone |
| T4 Robustness, bugs & QA | 3.5 | 3.5 | A new `Map` of canvases that nobody empties is found by a test, and so is a canvas held in a constant; every number in the play is asked for along every route (#443, item 5). Neither has caught anything in the game as it stands, so this keeps what is there and adds nothing a player has seen |

**What holds T1 down is not on the Pi.** No frame of the dressed game has been timed on a phone, and everything here is Firefox painting with a processor. The number that would move it is Lars's: "How it ran", pasted into #180 after four or five levels in one go (`for-lars.md`).
