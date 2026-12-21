# Order 113: the aspects it touches

The builder's reading, for the lead, who moves the scores (`docs/games/aspects/` is not this order's to change). Evidence in
`o113/before.md`, `o113/after.md` and ADR 0095.

## P1 Controls & input: 3.5 now; 3.5 proposed (4 once a pad has been held to it)

**What changed.**
- **P1.4-1** (should: a connected pad plays the whole game with a standard mapping): **closer to met.** Before, a pad played every level
  and the map but could not pause a level, nor reach the pause card's buttons, nor leave a level's end card under reduced motion; on a
  Game over it could move the focus onto buttons not shown (`before.md`). Now Start pauses (as Escape), the cross or the stick and A and
  B drive the pause card and the settings card over it, a level's end is left by A, and only buttons shown are reached
  (`alive/padpause.ts`; `alive/padpause.test.ts`, 12 tests). The mapping is the standard layout's (A 0, B 1, Start 9, the cross 12 to
  15). Still not by a pad: the mound's pause (there is none, by any hand but leaving) and a broken step's card (the loop gives no steps
  there and the pause card's frame reads only the pause card).
- **P1.4-2** (should: no stuck input across connect, disconnect): **held, and widened to the pause.** Whatever a pad held as the pause
  came or went is let go and must be pressed again (`letGo`), as order 87 did for a pulled pad; tested with a held walk and the A that
  pressed Resume.
- **P1.4-3** (nice: the pad's own glyphs): **partly.** The pause card's line names the pad's buttons in words ("Start or B to resume, the
  cross and A to choose.") where the pad paused or was the last device used; no glyphs.
- G17's "no pad prompts" is met for the pause card's line as order 97 met it for the help line.

**Why not 4 yet.** Nobody has held a pad to any of it (the Pi has none); the move pad's comfort gaps (G14 to G16, P1.9) are this
aspect's weight and are untouched.

## I2 Menus, screens & flow: 3.5 now; 4 proposed

**What changed.**
- **I2.4-1** (must: a pause reachable in play by one input on every device): **met for every device in a level** (keys: Escape or P;
  touch: the bar's button; a pad: Start, new), and on the map by every hand (the settings card: Escape or P, its Settings control, Start).
  The mound still has none but leaving (Escape), by any hand; ADR 0095 point 6 lists what the maze would need.
- **I2.4-2** (must: pauses when hidden, resumes without loss): unchanged in a level (it pauses; going on is a press); on the map nothing
  is at stake; in the mound the steps stop while hidden and go on at once (unchanged).
- **I2.4-3** (should: restart and leaving not hit by accident): unchanged; a pad reaches Start again and To the map only by moving the
  focus to them and pressing A, never by Start or B (which resume).
- The cards: every card of the game's is now reachable by every hand in level play (the pause card by a pad was the gap), and the
  settings card fits a small phone on its side with Back in view (667 x 375, 640 x 360; `after.md`'s pictures).

**Why 4.** The must items of I2.4 are met for a level by every hand, which was the gap G77 named (no pause by any input, then none by a
pad); what remains (the mound's pause, a covered-but-visible page) is narrower. Confidence medium: no pad has paused a real game.

## X1 Accessibility & options: 3.5 now; 3.5 (no move)

Small gains: the settings card (the place of the access line) fits small phones on their side without scrolling; a pad player sees
where the focus is on a card (`body.gamepad-hand` draws the keys' ring after a tap or a click, when a browser would not); the pause card names
a pad's buttons. Keys, touch and the screen reader are unchanged (the card's line is in the `status` region as before). Not enough to
move the score.
