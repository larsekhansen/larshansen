# Order 85: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(I1 2.5, I2 3). Everything here was seen in pictures taken as each phone takes them (`tools/shots.ts --phone=`), measured by the bar's
model (which agrees with the browser to the pixel, order 61; the folded map's heights checked in the browser, `after.md`) and held by
tests. Nobody has used any of it on a phone: whether the bar looks like the game's own, whether the pause is where a thumb finds it, and
whether the beat on resume is right, are a person's to judge.

## I1 HUD, text & legibility: 2.5, proposed 3 (target 4; confidence medium)

The anchor for 3 says: the HUD folds to what matters and keeps clear of notches, information in the world, "but the words are system
type in a hand apart from the art, some text is under 12 CSS px, text contrast has never been measured, icons come in two styles, and
whether health reads in a glance is unjudged". Of those, contrast is now measured and held, the icons are one style (pixels), the bar
and cards are drawn in the art's hand, and the hearts are half as large again; the system type stays (a written choice) and 11 px
remains in one place. Half a point.

### I1.1 HUD content (G76)
- **I1.1-1 (every item earns its place): met, as before.** In play on a phone: the runes, the clock, the hearts, the lives, the
  skilling, the pause. The sound left the bar in play (it is on the pause's card, and M).
- **I1.1-2 (health readable in a glance): unknown, likely better.** The hearts 14 x 12 CSS px to 21 x 21 on every phone upright and on
  its side over 760 px wide (three CSS px an art pixel, square; 14 x 14 at 667 x 375 on its side), full ones crust and dough on the
  board, a lost one its dark outline only; the helmet 13 x 12 to 21 x 18. Seen at 3x in `o85/work/crop-a-bar.png` and in every after
  picture. A person must glance at it mid-jump.

### I1.5 Legibility & contrast (G75)
- **I1.5-1 (contrast on every background): met for the bar and the cards, held by a test.** `render/contrast.test.ts` reads both
  stylesheets as the browser cascades them and holds every text and plate pair at 4.5 to 1 or more, a see-through plate over the world's
  white and black: the bar's words 15.8, the dim words (the best time, the mound's level) 8.4, the links and buttons 13.1, the cards'
  words 15.8, the main button 16.8, the help line 11.9, a lit rune on its gold 6.1. Before: 16.8, 5.8, 17.2, 13.7, 7.2 (`before.md`).
  The empty rune's faint glyph is 2.1 to 1 on its well (1.3 before): decoration, the slot's state is the well against the gold tile.
- **I1.4-2 (text at the platform minimum): partly, as before.** The best time and the mound's best 12 px to 13; every word in the bar and
  the cards is 13 px or more but the site's links on a phone (11 px, held as the one named place by the same test). At 13 px they do not
  fit one row at 390 x 844 (412 px in 370); since this order a phone shows them only over a card.
- Not measured: the in-world plates the canvas draws (unchanged).

### I1.7 Interface coherence (G74)
- **I1.7-1 (HUD, cards, map and menus in the art's hand, or a stated choice): partly, more than before.** Drawn in the art's hand now:
  the bar (a board in the night-blue of the in-world plates, pixel edges, hard shadow), the rune slots and glyphs (pixels from the
  runes' own cells), the hearts, helmet, skilling and bracteate (whole CSS px an art pixel), the buttons (square plates, pixel icons),
  every card of the viking page and its buttons (one set, the main one in the cream). Outside the hand, stated: the system font (the
  kit's, shared with the front page; ADR 0067 point 1 and 0015), the maze's own cards in this page (its own hand, order 57), the site's
  links as plates when shown. Pieces outside the art's hand, by count: before the bar, its links, its two buttons, every card and its
  buttons (about 6 kinds); after the type and the maze's cards (2), both written reasons.
- **I1.7-2 (the touch controls in the art's hand): not changed.** The pad is as order 21 made it (see-through greys).
- **Only a person can judge** whether it now reads as the game's own (I1.7).

## I2 Menus, screens & flow: 3, proposed 3.5 (target 4; confidence medium)

The anchor for 3 names: no pause, nothing pauses when covered, restart unguarded, no gamepad, no message for an unsupported browser.
Now a pause by one input on every device (keys, and on touch the bar's button), restart behind the pause's card on touch, and the map's
targets measured. Covered-but-visible pages, gamepads and unsupported browsers are as they were. Half a point.

### I2.2 Map & level select (G78)
- **I2.2-2 (map targets hit by a thumb): measured, met.** Every station's target 80 x 96.7 CSS px at 360 x 640 and 390 x 844 (the
  kit's `doorNear`, `k` 5 at 3); none under 44. Stortinget's, Ekeberg's and Nabolaget's meet edge to edge (0 px apart; the stations
  stand three tiles apart), every other pair 27 to 293 px apart (`o85/work/stations/targets.txt`).
- **The bar on the map**: folded as in a level on a phone, 183 to 85 px at 360 x 800 and 360 x 640 (28.6 % to 13.3 % of 640), 140 to
  85 at 390 x 844, on its side 39 (69 before with a notch). The links whole again over the opening card and any card in a level.

### I2.4 Pause, restart & quit (G77)
- **I2.4-1 (a pause by one input on every device): met.** Keys: Escape, P (order 78). Touch: the bar's pause button, a 56 x 56 target
  (its plate 30 x 30 at the top) at the run's end at the top right, 627 to 750 px from the move pad upright and 204 to 256 px over the
  jump on its side (`o85/work/measure/bar-after.txt`). `game/pause.test.ts`: a press holds the steps, Resume lets them go.
- **I2.4-2 (pauses by itself when hidden or interrupted, resumes without loss): partly, as before, with a beat.** Hidden or blurred
  pauses (order 78); never resumes by itself; on resume the world is shown still for 20 steps (a third of a second), none while the
  encore's band plays. A notification banner or the shade pulled down may not blur the page in a mobile browser: not checkable on this Pi
  (ADR 0067 point 5 names what would catch more).
- **I2.4-3 (restart and leaving not hit by accident): met on touch.** The restart button is gone from the bar; Start again is on the
  pause's card, a press after a press; R on a keyboard still restarts at once (the order's choice). To the map is on the card as before.
- **Only a person can judge** whether the pause is where the thumb finds it, and whether the beat is right.
