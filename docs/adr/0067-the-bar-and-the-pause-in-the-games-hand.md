# 0067. The bar, the cards and the pause in the game's own hand

Decided 2026-12-13 by the order 85 implementer, on the lead's order (`docs/games/orders/85-the-bar-and-the-pause.md`), from the aspect
map's I1 and I2 (gaps G74 to G78; issues #181, #279 to #282). Amends [0015](0015-solid-header-in-viking.md) (the bar's cream; order 57's
cards), [0043](0043-the-game-in-the-hand.md) (the bar on a phone: the restart and the sound in play, the map's links) and
[0061](0061-heard-and-felt.md) (no pause button on touch). Within [0001](0001-front-page-is-the-cloth.md) and [0005](0005-checking-without-a-player.md)
(the front page untouched, its 28 pictures byte-identical), [0011](0011-levels-on-demand-60kb.md) and [0035](0035-the-budget-enforced.md) (the first
script's budget), [0053](0053-without-feels-file.md) (without feel's file the bar's runes are plain slots, lit or not) and
[0065](0065-the-moments.md) (the holds), which stand.
Before and after: `apps/viking/tools/review/o85/`.

## Context

The bar over every picture was the site's: a cream strip, web words, round pills and smooth stroked icons beside a world drawn in
pixels (G74). The cards were the same cream (order 57 gave them square corners and a bevel). A phone had no pause but leaving the page
(G77; ADR 0061 left the button out for want of room). The restart button sat in the bar, one tap from losing a run. The hearts were
14 x 12 CSS px, seven art pixels drawn two across and not quite two down (G76). Nothing measured the words' contrast on their plates, and
some words were 11 px (G75). On the line map at 360 x 640 the bar took 183 px, 28 % of the screen (G78).

## Decision

**1. Drawn in CSS and inline pixel SVG, not on the canvas.** The bar and the cards stay HTML: their words stay text a screen reader
reads and a keyboard reaches, the header's links stay the doors the game reads (`data-door`) and work without JavaScript, nothing is
drawn per frame, and headless Firefox (no animation frames) shows them as a phone does. CSS and HTML do not count against the first
script's budget; the new JavaScript is the pause's controller (`game/pause.ts`, 697 bytes gzipped alone) and the bar's runes in pixels,
which come with feel's file (`barRunes` in `render/dusk.ts`; the runes' strokes moved into `game/runecells.ts` with them). A canvas bar
was not chosen: its words would need their own screen-reader text, the doors their own links, and it would draw every frame.

**2. The bar is a board of the game's own.** The night-blue of the plates the game draws place names and bosses' names on (`#1d2030`;
the page's `theme-color` the same, so a phone's browser paints round it in the same blue), a lit line along its top, a shade and an ink
line along its foot and a hard shadow under it: pixel edges, not a blur. On it, in the cards' cream:
- the runes in pixels (each a path of cells from `runeCells`, 7 by 11, two CSS px a cell where the slot holds it and one in the narrow
  slots of all sixteen): an empty slot a well cut into the board with its rune faint in it, a lit one a gold tile with the rune in the
  ink and a pixel tick on an ink square;
- the waffle hearts at three CSS px an art pixel, **21 x 21** (were 14 x 12, squashed), the helmet 21 x 18 (13 x 12), the skilling
  15 x 15 (10 x 10), the bracteate 24 x 24 (12 x 12): whole device pixels at a ratio of 1, 2 or 3 (at 2.625, a Pixel, a cell is 7.9
  device px, as every other picture on that phone). On a small phone on its side in a level (under 760 px wide, 667 x 375) the run's
  one row has no room for three: there the hearts, the helmet and the skilling are two CSS px an art pixel (14 x 14, 14 x 12, 10 x 10);
- the buttons square plates lit from the top left, their icons in pixels (`fill`, `crispEdges`): the pause two bars (a play arrow while
  paused), the sound a speaker with waves or a cross. On a phone the 56 x 56 target is square, so all of it answers (it was a disc).
- the counts in the cream, bold, their colours when they change lit for the board (`render/feel.ts`).
The clock's least width is 4.3 em (4.6): still wider than its widest time ("88:88.8", 68 px, in the widest font it is seen in), the room
the hearts took. The best time beside the clock shows from 1400 px (from 1500 with sixteen runes); at 1280 x 800 with the best time and
gold the sound already stood about 5 px past the screen's edge before this order.
The front page's bar is the kit's and is untouched (0001).

**3. The pause on touch is where the restart button stood, and Start again is on the pause's card.** In a level the bar's run ends in
the pause button (on a phone where the sound stood, at the top right; on a desktop where the restart stood, before the sound). A press
pauses: the loop gives no step, the sound is held, the card comes, and the button shows a play arrow and says "Resume", so the thumb
that paused finds the way back where it is. The card's buttons, Resume first (the main one, and focused for the keyboard), then Start
again, To the map, and the sound (its name the bar's sound button's, which it presses): upright a column as wide as the card, on its side
and on a desktop a row. A tap on the card anywhere but its other buttons resumes, as before. R still starts the level again at once on a
keyboard (also while paused); M still turns the sound. On a phone the sound button is not in the bar during a level (the pause has its
place); on the map, in the mound and over a level's other cards it is, and the pause is not.

**4. Resuming shows the world still for a beat.** 20 steps (a third of a second), drawn as a hold is (the last step whole, the camera
still): the thumb that pressed Resume gets to the pad before anything moves. None while the encore's band plays (its notes are on the
level's clock, as for every hold, ADR 0065). Never at once when the page comes back: going on is always a press.

**5. Leaving the page pauses, as before.** `visibilitychange` (hidden) and `blur` both pause. On a phone a call's full screen, the home
screen, the app switcher and the lock hide the page. A notification banner or the shade pulled down may not blur the page in a mobile
browser; none of it can be checked on this Pi. What would catch more: the audio context's state turning `interrupted` (iOS, on a call or
Siri), and the Page Lifecycle's `freeze` and `pagehide`. Not added: a pause that comes when nothing was interrupted would be worse.

**6. The cards are boards of the same hand.** A level's end, the endings, Game over, the pause, a broken step, the loading board and the
opening card: the board's blue, an edge of two ink pixels with the bevel inside it lit along the top and left and shaded along the foot
and right, a hard shadow; the words in the cream; one set of buttons, a plate each, the main one in the cream with the ink on it. The
maze's own cards in this page (its level list, its end) keep the cream: their stylesheet is the maze's, injected for both its pages
(order 57). The keyboard's ring on the board is a light gold (the kit's dark blue was lost on it). The in-world plates the canvas draws
(the place's name, a boss's name, order 83) stay as they are: they were already the board's blue with the cream's white words.

**7. Every word on its plate reads, held by a test.** `render/contrast.test.ts` reads both stylesheets as the browser cascades them and
holds every text and plate pair of the bar and the cards at 4.5 to 1 or more (WCAG AA for text; a see-through plate over the world's
white and black): the least is a lit rune on its gold, 6.1; the dim words 8.4; the rest 11.9 to 16.8. It holds every word in the bar and
the cards at 13 CSS px or more but one named place: the site's links on a phone, 11 px (order 21). At 13 px they do not fit one row at
390 x 844 (412 px in 370) nor beside the run on a phone on its side; since point 8 a phone shows them only over a card.

**8. On the line map a phone's bar is folded as in a level** (G78): the runes, then the lives, the gold and the sound; no name, no links.
85 px upright (10.6 % of 360 x 800, 13 % of 360 x 640; it was 183, 28 %), 39 on its side. The links come back over the opening card and
over every card in a level (as since order 21), and stay in the page, the list the game reads its doors from; on the map they are doors
in the world (home and Jernhaugen; QR-verkstedet and GitHub at Langkaia). Under the opening card the map's bar is as order 61 laid it out.
Over a level's card (its end, Game over, a broken step, the loading board) a phone's bar holds what the map's does, upright as it
already did on its side: the name and the links, the runes, then the lives, the gold and the sound. The card says the time and the
skilling. With the larger hearts and counts the clock, the hearts, the lives, the skilling, the gold and the sound had no room in one
row at 360 px: the sound took a row of its own, 30 px more (found in the pictures of a broken step; `?debug&card` staged the level's end
under the bar in play, and now draws the frame after it).
Every station's target on the map (the kit's `doorNear`: a tile either side of the door, three and a half tiles up from its foot) is
80 x 96.7 CSS px at 360 x 640 and 390 x 844 (`k` 5 at a ratio of 3); none is under 44. Stortinget's, Ekeberg's and Nabolaget's meet
edge to edge (they stand three tiles apart).

## Held

- `game/pause.test.ts`: the page's stop driven as the page drives it: a press on the pause button holds the steps and Resume lets them go
  after the beat; the same button goes on; none over a card or the map; the page hidden pauses and coming back does not go on; a broken
  step is not lifted by Resume; Start again lifts the stop at once. And the page: the pause in the bar, no restart, the card's buttons in
  their order, the words in both languages.
- `game/card.test.ts`: the pause's card's actions (resume, again, map, sound).
- `render/barmodel.ts` knows the pause at the run's end in a level and the sound elsewhere, the square targets, the hearts' and counts'
  sizes from their rules (two CSS px an art pixel on a short phone on its side), the pause's card (upright a column, its width; the
  card's em its own 14 px, where the model had read 16), and the map folded; `game/frame.test.ts` holds every target and card with them
  (the pause's card with its four buttons in both languages) and `levels/kart.test.ts` the map's bar folded (85, 79 with line 2's
  runes, 39 on its side, measured in the browser) and under the opening card as before.
- `render/contrast.test.ts`: point 7.

## Consequences

- On a phone the sound is a press further away during a level (the pause, then its card; or M on a keyboard).
- On a phone on its side under 1024 px with a card up (a level's end), the bar wraps where it did not at 800 x 360 (39 to 69 px): the
  larger lives and gold leave the run no room beside the links (seen with line 2's sixteen runes). The card stands under it, as order 31
  has it; at a line 2 level's first step there, where the bar is unfolded for one frame, the level's banner stands 30 px lower.
- On a phone over a level's card the bar no longer shows the clock, the hearts and the skilling upright (on its side it did not before
  either); the card says the time and the skilling.
- The best time is no longer in the bar below 1400 px (it is on the level's card and on the map's boards).
- A screen reader on a phone's map no longer finds the site's links there (they are folded, as in a level since order 21); they are
  in the page over every card.

## Not chosen

- **A canvas bar**: see point 1.
- **The pause on the clock** (tap the time): nothing says a clock pauses.
- **Resume at once**: the first frame after a press moved while the thumb was still on the glass.
- **The links at 13 px on a phone**: no room (point 7).
- **The map's bar smaller but unfolded**: the links two by two are 92 of its 183 px at 360 x 640; nothing smaller keeps them 56 px
  targets 8 px apart.

## Undo

Each in `apps/viking/src/styles.css` unless said: the board and the cards, take out the section headed "Order 85 (ADR 0067)" at the end
(and `theme-color` back to `#fffcf6` in `index.html`); the pause, the restart button back in `index.html` and its handler in `main.ts`
(order 84's), `game/pause.ts` out; the beat, `RESUME_BEAT = 0` in `game/pause.ts`; the map folded, the rule under "The line map on a
phone (order 85, G78)" and `:has(.card.story)` off order 61's rules; the bar over a level's card, the rule under "Over a level's
card on a phone"; the larger hearts, the sizes under "Three CSS pixels to an art
pixel"; the best time, `1399px` and `1499px` back to the sixteen-only rule.

## Amended by order 87 (13 December 2026): the pad in the same hand

The touch pad, the one part of a phone's screen this record left in the web's smooth style, is now drawn in this hand too, see-through:
square plates of the board (at 34 %, over the play), an edge of the ink, lit in the cream (not the board's lit blue, which is lost over a
level's dark), pixel arrows and the pad's words in pixel capitals in the cream with an ink line round them, a pad pixel that is a whole
number of device pixels. Pressed, a cream ring inside the edge. Decided by order 87; the measures and the undo are in
[0069](0069-the-pad-under-the-thumb.md).
