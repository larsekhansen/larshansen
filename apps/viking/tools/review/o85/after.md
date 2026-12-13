# Order 85, after: the bar and the pause, in the game's own hand

Branch `bar`, from `origin/main` 2ddaa82 (order 84 merged); not pushed. What was built, measured and looked at, in the order's eight
parts. Before: `before.md`; the aspects and the scores proposed: `aspects.md`; ADR 0067. Everything here was seen in pictures taken as
each phone takes them (`tools/shots.ts --phone=`), stepped by the debug harness, measured by the bar's model and the census in headless
Firefox, and held by tests. Nobody has pressed the pause on a phone.

## 1. Each item

1. **A pause under the thumb (G77, #181): done.** The bar's restart button is gone; in a level the pause button stands at the run's end:
   on a phone where the sound stood (the top right, a 56 x 56 target, its plate 30 x 30 at the top; the sound is on the pause's card and
   M), on a desktop where the restart stood, before the sound. It shows two bars, and a play arrow saying "Resume" while paused, so the
   thumb that paused finds the way back where it is. The pause's card: Resume (the main button, focused), Start again, To the map, the
   sound (its name the bar's sound button's, "Sound off" or "Sound on"); upright a column as wide as the card, on its side and on a
   desktop a row. R still starts again at once on a keyboard (also while paused). Going on is always a press: the page coming back never
   resumes. **The beat**: 20 steps, a third of a second, the world shown still as a hold is (none while the encore's band plays: its notes
   are on the level's clock). **Blur on a phone**: `blur` and `visibilitychange` both pause (order 78). A call's full screen, the home
   screen, the app switcher and the lock hide the page; whether a notification banner or the shade blurs it in a mobile browser cannot be
   checked on this Pi. What would catch more: the audio context turning `interrupted` (iOS, on a call or Siri), and the Page Lifecycle's
   `freeze` and `pagehide` (ADR 0067 point 5); not added. **Tests**: `game/pause.test.ts` (9): a press on the pause button holds the
   steps, Resume lets them go after the beat; the same button goes on; no pause over a card or the map; hidden pauses and coming back
   does not go on; a broken step is not lifted by Resume; Start again lifts the stop at once; the page has the pause and no restart, the
   card's buttons in their order, the words in both languages.
2. **The bar in the game's own hand (G74, G76): done.** CSS and inline pixel SVG (ADR 0067 point 1): a board in the night-blue of the
   in-world plates (`#1d2030`, the page's `theme-color` the same) with pixel edges and a hard shadow; the runes in pixels from their own
   cells (an empty slot a well, a lit one a gold tile with a pixel tick); the hearts 21 x 21 CSS px (14 x 12, squashed), the helmet
   21 x 18 (13 x 12), the skilling 15 x 15 (10), the bracteate 24 x 24 (12): three and two CSS px an art pixel, whole device pixels at a
   ratio of 1, 2 or 3; square plates with pixel icons for the pause and the sound; the counts in the cream, their tick colours lit for the
   board. A lost heart was already seen going (feel's `brokenHeart`, order 41); kept. The maze's bar in this page is the same board; its
   level, clock and curses read on it (pictures). **The site's header**: in play on a phone folded as since order 21 (no name, no
   links); on the map on a phone folded too (item 4); over the opening card and every card in a level the links come back; on a desktop
   the whole bar, the links plates on the board. The links stay in the page as the kit's list the game reads its doors from
   (`data-door`), and work without JavaScript.
3. **The cards in the same hand: done, for every card of this page; the maze's keep theirs.** A level's end, the endings, Game over, the
   pause, a broken step, the loading board and the opening card: the board's blue, a two-pixel ink edge with a bevel, a hard shadow, the
   words in the cream, one set of buttons (a plate each), the main one in the cream with the ink on it. **Text**: every word in the bar
   and the cards 13 px or more but the site's links on a phone (11 px; at 13 they do not fit one row at 390 x 844, 412 px in 370), held
   by `render/contrast.test.ts` with that one place named. **Contrast**: every text and plate pair 4.5 to 1 or more, held by the same test
   (the least: a lit rune on its gold, 6.1). **Kept as they were**: order 83's in-world plates (the place's name, a boss's name; already
   the board's blue with white words), and the maze's own cards in this page (its level list, its end: its stylesheet, order 57).
4. **The map on a small phone (G78): done.** Every station's target measured at 360 x 640 and 390 x 844: 80 x 96.7 CSS px each, none
   under 44 (`before.md`); Stortinget's, Ekeberg's and Nabolaget's meet edge to edge. The bar folded as in a level: 183 to 85 px at
   360 x 640 (28.6 % to 13.3 %), 140.3 to 85 at 390 x 844, on its side 39 (69 before with a notch). Under the opening card as order 61
   laid it out.

## 2. Per phone

The bar's height, CSS px (`o85/bin/barnums.ts` from the branch's model; the census in the browser agrees: part 3). The run's end button
in a level is the pause after, the sound before, in the same place; its distance to the move pad's nearest edge upright, to the jump's
on its side.

| Phone | In a level | On the map | Over the opening card | Run's end target | To the pad |
|---|---|---|---|---|---|
| iPhone 390 x 844 | 85 (as before) | 140.3 to 85 | 140.3 (as before) | 56 x 56 at 324, 46 | 676 to move |
| iPhone with its notch | 132 (85 under the notch) | 187.3 to 132 | 187.3 | 56 x 56 at 324, 93 | 598 |
| iPhone on its side | 39 | 39 | 39 | 56 x 56 at 778, 0 | 234 to jump |
| iPhone on its side, notch | 39 | 69 to 39 | 69 | 56 x 56 at 741, 0 | 213 |
| Android 360 x 800 | 85 | 183 to 85 | 183 | 56 x 56 at 294, 46 | 627 |
| Android on its side | 39 | 39 | 39 to 69 | 56 x 56 at 734, 0 | 204 |
| Pixel 412 x 915 | 85 | 140.3 to 85 | 140.3 | 56 x 56 at 346, 46 | 750 |
| Pixel on its side | 39 | 39 | 39 | 56 x 56 at 849, 0 | 256 |
| Desktop 1280 x 800 | 50 | 50 | 50 | the pause 30 x 30 before the sound | |

**Sizes on every phone**: the hearts 14 x 12 to 21 x 21 CSS px (63 x 63 device px on the iPhone and the Android, 55 x 55 on the Pixel;
on a 667 x 375 phone on its side 14 x 14); the helmet 13 x 12 to 21 x 18; the skilling 10 to 15; the bracteate 12 to 24; the clock's
figures 16 px bold as before (its box at least 68.8 px wide, 73.6 before; "0:00.0" 56 px across); the runes' glyphs 7 x 11 cells at two CSS px
(14 x 22; 11 x 17 and 8 x 13 strokes before), one CSS px in the narrow slots of all sixteen.

## 3. The measures

- **Tests**: the viking suite on the final tree 832 of 832 (272.8 s; the tree of commit 13a087b). Before the late fix (the bar over a level's card, `?debug&card`'s frame;
  part 7), in turn between 05:50 and 06:13: the branch 832 of 832 twice and with `REACH=classic` 832 of 832; origin/main 818 of 818
  twice. The kit 185, the maze 269, the front page 18, the QR page 23, all passing.
- **tsc**: clean inside each app and package (viking, landing, iron-maze, portfolio, qr, pixelkit, maze) and from the root; inside
  viking again after the late fix.
- **The viking suite's time**, in turn: origin/main 272.7 s and 273.3 s, the branch 272.9 s and 270.6 s: 1.2 s less on the means (the
  limit +15 s). With `REACH=classic` 285.9 s.
- **The build**: `bun run build` from the root, clean (with the late fix). **The first script** 58,480 bytes gzipped (GNU gzip, 58,448
  at -9), 17 more than origin/main's 58,463, under the 59,000 asked. The pause's controller (`game/pause.ts`, 697 bytes gzipped alone)
  came in and the bar's runes went out to feel's file with their strokes (`barRunes`, `RUNE_STROKES` into `game/runecells.ts`); the
  restart's handler went. The other chunks: feel's file +356 (the bar's runes in pixels, the counts' lit colours), debug +6 (`&card`'s
  frame), the levels and the rest within 6 either way (their hashed names). The stylesheet is not counted against the budget.
- **The front page**: 28 of 28 byte-identical, from the root build; `apps/landing` untouched.
- **Run files**: the sloppy player on every level of both lines and the encore, 17 files a set, three sets (the classic body, the
  snappy body, the snappy body on its own routes): every file's md5 the same as order 84's.
- **The maze**: its runs and ghosts byte-identical to order 84's; order 84's ghosts replayed on the branch end all 7 in the finish.
- **hear.ts --check**: exit 0; nothing at -1 dBFS or over (the loudest -1.6 dB, the encore's tune with its effects, as before).
- **Order 51's walk** at the iPhone's own view (`--phone=iphone`, 380 frames, against order 84's `o84/walk/branchphone`): none
  byte-identical, as every frame has the bar; 358 differ in the bar alone (rows 0 to 91: the bar's 85 and its shadow); 22 differ under it
  too, and there only in the help line's plate (a board now, square, where it was a round see-through pill): Korketrekkeren's sledge
  note at 10 columns by day and under its sky, Bygdøy's shield note at one (`o85/work/walkdiff85.txt`, `walkdiff-help.png`). The
  picture of the world is the same in every frame.
- **The heaviest frames** (`tools/glance/perf.ts` at order 83's 85 places, before from origin/main's build, after from the branch's, at
  the iPhone's own view upright and on its side): every place draws the same rectangles and images as before, 85 of 85 both ways (the
  bar is the page's, not the canvas's; what it costs the browser to lay out is not measured here).
- **links.ts**: for-lars #27 to #30 came up as named, 4 of 4.
- **The census in the browser** (`tools/words.ts` on the final build at five sizes, both languages, with and without a notch;
  `o85/census/`):
  - **Bars**: 0 frames with a fault. The bar's height, CSS px (360 x 640, 390 x 844, 430 x 932 upright; 667 x 375, 844 x 390 on the
    side; the notch adds 47 upright): in a level 85 (79 with line 2's runes), 39 on its side, as before; **the map folded 85 (79 with
    line 2's runes), 39 on its side**, as the model says (`levels/kart.test.ts`' `HELD_FOLDED`); the mound in this page 53.7 (39 on its
    side); over a level's card 204.3 at 360 (198.3 with sixteen runes), 140.3 at 390 and 430 (134.3), 69 at 667 x 375, 39 at 844 x 390
    (69 with a notch and gold). In the pictures over a broken step's card the bar is as high as before on all six phone ways (139, 203,
    139 upright; 38 on its side); it was 233 on the Android at 428c8a4, before the late fix.
  - **Cards**: 0 frames with a fault (the pause's card with its four buttons among them; the loading board notes "never said it had
    drawn", as a hanging fetch never draws).
  - **Targets**: 84 frames with a fault, all of one kind and **as before this order**: over every card upright (the opening card, a
    level's end, the endings, the encore, Game over) the site's links' targets are partly answered by the bar itself, not the link:
    Gamle Oslo 16.5 %, QR-verkstedet 15.7 %, Jernhaugen 16.3 %, GitHub 7.2 % at 390 x 844 (7 places at each of 3 upright sizes, both
    languages, with and without a notch: 84). On origin/main's build the same places give the same fault: 15.3, 14.2, 15.1 and 6.8 %
    (`census/targets-before.log`); origin/main's `&card` staging hid it on its level's ends (the bar in play), and at 360 x 640 its map
    and opening card had the sound covered 11.3 % too (gone: the map's bar is folded). Found and not fixed (part 7).

## 4. Pictures

Under `~/.cache/claude-scratch-larshansen/o85/shots/`, each place on the three phones upright and on their side and a desktop at
1280 x 800 (`bin/pics.sh`, the places in `work/places.tsv`): a level's start and middle, a night level's middle, a line 2 level's middle,
the pause's card, a broken step's card, a level's end card, the map, the map with every station, the mound's bar.
- `before/` from origin/main's build; `after2/` from the final build (13a087b; with a level's end with every rune and gold,
  `finish-all`); `after/` from 428c8a4, before the late fix (part 7): its level's-end pictures are the staging's.
- **Every pair looked at**: `sheets/all2-<phone>.png` (before beside after, ten places a phone). Under the bar the world is the same in
  every pair of a level's start and middle, a night level and line 2 (pixel for pixel, but the help line's plate on a desktop); in
  `after/` the Android's banner stood 30 px lower at a level's first step (the wrap of part 7), in `after2/` it is where it was.
- **Contact sheets**: `sheets/bars.png` (the bar at a level's middle on every phone and the desktop, before over after, at 2x upright),
  `sheets/cards-1.png` to `cards-3.png` (the pause, a level's end, a broken step; the iPhone, the Android on its side, the desktop),
  `sheets/map.png` (the map's bar upright on the three phones).
- **The first five to show Lars** (`first5/`, before beside after): 1. the bar in a level, iPhone; 2. the pause and its card, iPhone;
  3. a level's end, iPhone (the before is staged under the bar in play); 4. the map's bar folded, Android; 5. a level on its side,
  Android.
- The cards with the bar over them, after the late fix, on the three phones: `work/after2-cards.png`; with all sixteen runes and gold:
  `work/finish-all.png`.

## 5. What only a person can judge

- Whether the bar and the cards look like the game's own, or like a dark website: the board's blue, its pixel edges, the cream words in
  the system font (the font stays, ADR 0067 point 1).
- Whether the pause is where the thumb finds it (the top right in a level, where the sound was), and whether a thumb reaching up there
  mid-run pauses by accident.
- Whether the beat on resume is right: a third of a second still, then the world moves. Too short, the thumb is not on the pad yet; too
  long, it feels stuck. `RESUME_BEAT` in `game/pause.ts`.
- Whether the hearts read in a glance mid-jump at 21 x 21, and a lost one (its outline) from a full one.
- Whether Start again is guarded enough (a press after a press), and whether the sound one press further during a level is missed.
- Whether a notification banner or the shade pauses the game on a real phone (item 1).

## 6. Every undo, one line each

Each in `apps/viking/src/styles.css` unless said.
- The board and the cards: take out the section headed "Order 85 (ADR 0067)" at the end, and `theme-color` back to `#fffcf6` in
  `index.html`.
- The pause on touch: the restart button back in `index.html` and its handler in `main.ts` (order 84's), `game/pause.ts` out (and its
  test), the card's `again` and `sound` out of `cardActions` in `game/card.ts`.
- The beat: `RESUME_BEAT = 0` in `game/pause.ts`.
- The map folded: the rule under "The line map on a phone (order 85, G78)", and `:has(.card.story)` off order 61's rules.
- The bar over a level's card: the rule under "Over a level's card on a phone" (the clock, the hearts, the skilling back).
- The larger hearts and counts: the sizes under "Three CSS pixels to an art pixel" and "The skilling and the bracteate in the bar".
- The best time: `1399px` and `1499px` back to the sixteen-only rule at 1359 px; the clock's `min-width` back to 4.6em.
- The bar's runes in pixels: `barRunes` out of `render/dusk.ts` and its call in `main.ts` (the strokes back as order 84 drew them).
- `?debug&card` drawing its frame: `frame()` out of the line in `debug.ts`.

## 7. Departures, doubts, found and not fixed

Departures from the order:
- The site's links on a phone stay 11 px (G75 partly): at 13 they do not fit one row at 390 x 844 nor beside the run on its side; held as
  the one named place in `render/contrast.test.ts`. On a phone they show only over a card now.
- The sound is not in the bar during a level on a phone (the pause has its place); it is on the pause's card and M. One press further.
- The best time beside the clock shows from 1400 px only (1500 with sixteen runes; it was from 1360 with sixteen, always with ten): the
  larger hearts took its room. It is on the level's card and the map's boards.
- Over a level's card on a phone the bar shows no clock, hearts or skilling upright (as on its side already): with the larger counts
  the sound took a row of its own at 360 px (`styles.css`, "Over a level's card on a phone"; ADR 0067 point 8).
- The maze's own cards in this page (its level list, its end) keep the cream: their stylesheet is the maze's, for both its pages.
- Order 83's in-world plates (the place's name, a boss's name) are unchanged: already the board's blue with white words.

Doubts:
- On a phone's map a screen reader no longer finds the site's links in the bar (folded, as in a level since order 21); they are in the
  page over every card, and the map's doors are in the world. Lars may miss them (for-lars #30).
- On the Pixel (2.625) an art pixel is 7.9 device px: the hearts are not whole device pixels there, as no picture on that phone is.
- On a phone on its side with a card, the model's widest case (two-digit lives and gold, ten runes) wraps the bar at 800 x 360 (39 to
  69 px); with ten runes and the counts a player has it is one row (pictures), with sixteen it wraps (found and not fixed, below).
- Whether a banner or the shade blurs the page in a mobile browser: unknown here (ADR 0067 point 5).
- The empty rune's faint glyph is 2.1 to 1 on its well: decoration (the slot's state is the well against the gold tile), not held by the
  contrast test.

Found and not fixed:
- The census's targets: over a card upright the site's links answer a press on 84 to 85 % of their 56 px targets; the rest (7 to 16 %)
  answers the bar itself, not the link (part 3). As before this order (15.3 % on origin/main, 16.5 % now for Gamle Oslo at 390 x 844).
  Where in the target the bar answers was not looked into.
- On an 800 x 360 phone on its side (the Android) with line 2's runes, the bar over a level's card wraps to two rows (39 to 69 px):
  the larger helmet and bracteate (21 and 24 px, 13 and 12 before) leave the links, sixteen runes, the lives, the gold and the sound no
  room in one row (`work/finish-all.png`; the iPhone's 844 has room). The card stands under it. At a line 2 level's first step there,
  where the bar is unfolded for one frame, the level's banner stands 30 px lower (Bygdøy, `shots/after2/android-side/line2-middle.png`).
  A fix would be the helmet and the bracteate at their old sizes on a phone on its side while not in play (`styles.css` and the model's
  `small()` in `render/barmodel.ts`); not made, for want of a run of the suite, the pictures and the census after it.
- A count's tick (the skilling's or the gold's: `ticked` in `render/feel.ts`) swells it to 1.35 for a quarter second from its middle;
  at the skilling's larger size its left edge reaches 2 px over the lives' digit for that moment (1 px before this order).
- The maze's own page and its cards are as order 57 left them (the order is the viking page's).

Found and fixed on the way:
- At 1280 x 800 with the best time and gold the bar's last button stood about 5 px past the screen's edge before this order
  (`styles.css`, the best time from 1400 px).
- The bar's model read a card's em as 16 px where the card's is 14 (`render/barmodel.ts`, `cardModel`): it said the pause's card fitted
  one row on a phone on its side where it wrapped.
- `?debug&card` staged a level's end under the bar in play (no frame after the card): the level's-end pictures and the census's card
  bars were of the wrong bar (`debug.ts`; lessons).

## 8. The branch

Branch `bar`, from `origin/main` 2ddaa82; not pushed, no pull request. Its commits:
- 8f1fc18 the order;
- 428c8a4 the pause on touch, the bar and the cards in the game's hand, the map's bar folded (the suite 832 of 832 before it);
- 13a087b the bar over a level's card on a phone, and `?debug&card`'s frame (the late fix; the suite 832 of 832 on its tree);
- 1fe90c2 ADR 0067, the handover, DESIGN, the handbook, before.md, aspects.md, after.md with the measures then taken;
- the last: after.md with the census, the pictures and this part; ADR 0067's consequence for 800 x 360.

Lars's `post/` untouched and uncommitted; `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/` untouched. Nothing of this order
is left running: the preview servers on 5184 to 5187 stopped by their PIDs, no headless Firefox, no `/tmp/tmp-*.xpi`. The scratch
(pictures, logs, scripts) stays in `~/.cache/claude-scratch-larshansen/o85/`.
