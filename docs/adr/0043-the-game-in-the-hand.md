# 0043. The game in the hand: on a phone the screen is the game's, and the pad lies over it

Decided 2026-11-16 by the order 21 implementer, on the planner's order (order 21, "in the hand"), after Lars said
of orders 18 to 20 "i like what i see. keep going". He plays on a phone. Builds on [0019](0019-the-view-on-an-upright-phone.md);
adjusts [0021](0021-the-upright-view-stands-him-two-thirds-down.md) (on a touch screen the two thirds are counted from
the pad); keeps [0015](0015-solid-header-in-viking.md)'s solid bar.

## Context
Measured before the change (`apps/viking/tools/review/o21/before.md`, every screen state at 360 x 640, 390 x 844 and
430 x 932 upright and 844 x 390 and 932 x 430 on its side, at a pixel ratio of 3 with a coarse pointer):

- The game's picture got 63 to 74 % of the height upright and 55 to 60 % on its side: the bar was four rows upright
  (144 px: the name, the links, the runes, the run) and two on its side (75 to 78 px), and the touch pad a solid band
  of 96 px under the picture.
- Of the touch targets, the links were 19 to 22 px tall and 3 to 6 px apart, restart and sound 30 x 30; the pad's
  buttons were 64 px tall, but at 360 x 640 with five of them the jump was 54 px wide and ran 6 px off the screen.
  Left and right were two buttons, each holding its finger (pointer capture) even when it slid off.
- Vålerenga's tenth-rune card ran under the pad at 360 x 640.
- On a touch screen the help line never showed, so the shield given, the sledge mounted and the pole were never said there.

## Decision
On a touch screen (`(pointer: coarse)`, or `?debug&touch` to look at it without one):

1. **The game gets the screen.** The stage fills the window; nothing solid lies under the picture. While a level is
   on and the window is under 1024 x 600, the bar is the run alone (the runes, the clock, the hearts, the lives, the
   skilling, the sound): the name, the site's links, the gold count and the restart fold away (the body's `playing`
   class). Upright it is two rows (85 px), on its side one thin row (39 px). On the map and on a card the links are
   whole again.
2. **The help line is for keyboards.** On a touch screen it is only a note of what just changed (the pole, the shield,
   the sledge mounted or left), in the pad's words (`PAD_WORDS` in `render/pad.ts`), for five seconds, at most two
   lines at 360 wide, placed under the bar (and the banner) or else just over the pad, wherever it covers neither him
   nor the ground ahead of him; with nowhere clear it waits.
3. **The banner does not sit on what matters.** It stands where it always stood, or right under the bar; if both
   places would cover him, an enemy, something thrown or something to take, it has gone (every screen, not only phones).
4. **Buttons fit thumbs** (`padLayout`): the move pad (one wide control: the half under the finger is the way he
   walks, and the finger slides across without lifting) in the bottom left corner; the jump, the biggest, in the
   bottom right corner and the lowest there; the dash to its left a little higher; and one slot that says what up or
   down does here (Go in at a door, Sit at a bench, Shield where he has it, Duck on the sledge, Go in dimmed where
   there is nothing to do: the order's "the shield (or Duck on the sledge, Up at a door)"), over the move pad upright
   (the left thumb walks, or does up and down where he cannot walk) and over the jump on its side. Every target
   56 x 56 CSS pixels or more, 8 or more apart, inside
   `env(safe-area-inset-*)`; the bar's buttons and links are 56 x 56 targets with their look at the top, the card's
   buttons 56 tall. A control with nothing to do now is dimmed: the dash resting or spent, the shield in the air, the
   way in with no door or bench.
5. **A button answers the thumb.** Each finger is followed on its own (`createThumbs`, `wireThumbs`): it holds the
   control it went down on while it is over it; sliding off lets go, sliding back holds again; a control is held while
   any finger holds it, so a second finger never cancels the first and lifting one never lets go of the other's. The
   screen turning, the window losing focus or the page being hidden lets go of everything. Pressed shows in the event
   that pressed it, with no transition. Tested with synthetic pointer events (`render/pad.test.ts`).
6. **The pad does not hide the game.** The buttons are see-through over the picture. The camera (`roomy` in
   `game/frame.ts`) stands him at most two thirds of the way down the screen above the pad's bottom row (ADR 0021's
   two thirds, counted from the pad's top; the map's bottom row goes on down under him), so the pad lies over ground
   he has passed. Where he still comes under a button (near a level's ends, where the camera stops, or under the
   raised slot) it lifts him just above it, easing from a tile and a half before and leading a fall by the camera's
   own lag, and it never lets him be under one. Tested along every level's scripted route at the five sizes, three
   pixel ratios, with and without a notch (`game/frame.test.ts`), with the camera never moving more than 24 px in a
   frame beyond its own motion (without a notch).
7. **Nothing else moves the page** while a level is on: the stage takes no panning, zooming or double-tap
   (`touch-action: none`), the page no selection or callout; `touch-action: manipulation` everywhere (no 300 ms
   delay); a card scrolls if the screen cannot hold it, and never goes under the bar.
8. **Turning the phone** lets go of every finger and lays everything out again; the level goes on.
9. **The buttons are furniture**: greys and white, see-through; none of the roles' colours (ADR 0039); nothing on
   them moves by itself.

The pad's code and the camera's room for it are a chunk of their own (`render/pad.ts`, `game/frame.ts`, 3.1 kB
gzipped), fetched on a touch screen only, with the first scene; the first script went from 59.00 to 59.47 kB. The kit gained `viewFor` (the stage's sizing, pure, for the tests) and `platedRect` (where the plated banner
stands); the front page is byte-identical. A desktop with a mouse is unchanged.

## Consequences
- After (`o21/after.md`): the picture gets 87 to 91 % of the height in a level upright and 90 to 91 % on its side;
  68 to 86 % upright on the map and on a card, where the links are whole. No target under 56 x 56; the nearest two
  10 px apart on the pad, 8 between the links (two by two under 420 px) and between a card's buttons. Nothing measured had him or the ground ahead under a button, the banner
  over anything, or a key named on a touch screen.
- Without a restart in the bar during a level on a phone, a level starts again from the Game over card, or by going
  out to the map and in again.
- On its side the stage is now the window's whole height, so the kit's sizing (about 192 art pixels high) draws the
  game larger there: 2 CSS pixels to an art pixel at a pixel ratio of 3 where it was 1.33, 26 tiles across 844 px
  instead of 40. Upright the scale is unchanged (the 240-pixel width, ADR 0019, decides it).
- He stands higher on the screen than before (upright about half way down at 360 x 640 and 390 x 844 instead of two
  thirds), with the ground he has passed under the pad. Near a level's ends the camera stands him higher still, over
  the buttons (at most 118 to 138 px more on its side, at Gamlebyen's start).
- With a notch on its side (insets of 47 px each side) the pad stands further in: a turn on landing beside the dash
  jumps the camera up to 72 px in a frame, 17 frames in all sixteen routes, most in the bosses' fights.
- None of it has been touched by a person: synthetic pointer events and pictures in a headless browser only.

## Not chosen
- Hiding the pad's buttons that have nothing to do: a button that comes and goes moves under a thumb looking for it.
  Dimmed, every button stays where the thumb learned it.
- A way-in button of its own over the move pad on its side: a level starts there, so the camera had to stand him
  160 px higher at every start. Lifting him only at the last moment (the first try): 34 % of the steps on its side
  were lifted, by jumps of up to 80 px in a frame where he turned or fell near a button.
- A solid band for the pad under the picture, as before: on its side it took a quarter of the height.
- A menu button for the site's links during a level: the order folds them away and brings them back on the map and
  the cards, where a player looks up.
- Letting the camera go past a level's ends so he never stands over a button: it would show what the levels do not draw.

## Amended by order 31 (21 November 2026)
"A card ... never goes under the bar" held on a touch screen only, because only the pad gave CSS the bar's height (`--bar`). With
a mouse in a window as narrow as a phone the header wraps its runes to two rows and covered a card's top. The page's camera now
sets `--bar` every frame on any screen, and the game's own cards (a level's end, Game over, the opening, the loading board) keep
below it and scroll if the window is too short. Touch screens and wide windows are byte-identical to before.

## Amended by order 37 (23 November 2026): the camera on a phone with a notch
"With a notch on its side ... a turn on landing beside the dash jumps the camera up to 72 px in a frame" (above) was a turn, standing as
often as landing: the six tiles ahead flip to his other side and meet a button the notch has pushed in before the easing camera's x has
followed, and the rule that they are never under a button lifts it at once. The camera now eases for the ground ahead either way
(`eitherWay` in `game/frame.ts`), so a turn finds the other side clear already. Along every route (`game/frame.test.ts`, which now holds
it with a notch on both sides and on one side, as Android phones report a cutout) the most the camera moves in a frame beyond where it
would have gone without the buttons is 12 px (76 before); in the page, six turns that moved it 85, 72, 71, 57, 55 and 35 px in a frame
move it at most 20, 13, 20, 18, 11 and 10 (`?debug&live`). What it costs: on its side he is lifted a little more often (without a notch 54
to 57 % of a route's frames, with one 72 to 76 %; the most lift unchanged; upright unchanged), and moves of 9 to 12 px a frame, the camera
starting to ease, are about twice as frequent on its side with a notch. A speech bubble keeps off the safe sides as the buttons do (the
kit's `safeSides`, set by the pad; the maze's raven spoke under a left notch). No browser here has a notch: `?debug&safe=left|right|sides|
upright` pretends one (every stylesheet reads a safe area as `var(--safe-*, env(safe-area-inset-*))`).

## Amended by order 42 (24 November 2026): the edges of the screen
Order 41 left three things at the screen's edges, which a touch target had to move to mend (`apps/viking/tools/review/o41/after.md`):

- **A card's foot keeps off the home bar's strip.** On a phone on its side with a home bar (21 px), the story's opening card and the maze's
  level list reached 11 px into its strip: a card was as tall as the screen less 10 px. Now its foot is 10 px over the screen's or at the safe
  area's edge, whichever is higher, and it scrolls when its words do not fit (`body.touch .card`, `#finish` and `.card.story` in
  `styles.css`). With no home bar nothing moves. On the maze's own page the level list (from 18 % down) ran past the screen's foot on a
  phone on its side with a notch or without, its last rows out of reach: its foot is kept the same way there (`packages/maze/src/panel.ts`),
  so that page's picture without a notch changed too (the list's foot shows).
- **The place's name waits for the opening card, and the pad is hidden under it.** At the first visit the plate with "T-banen" came up under the
  story's card; it is held back until the card has gone, and then shows its full time. On a short phone (360 x 640, 667 x 375) the card's button
  lay under the move pad and the jump: the style sheet hides the pad while the card is up (`body:has(.card.story) .pad`); it is not turned off,
  so the camera keeps the pad's room and the map does not move when the card goes.
- **The map's boards keep clear of the pad.** On the line map the boards under the stations, hung in rows since order 41, came close to
  the move pad and the jump on a phone on its side (Ekeberg's, line 1 nearly done; and in the first frame, framed before the pad is up,
  under it). On a touch screen the camera keeps everything from him down to the lowest board clear of the pad's bottom row across the
  whole view (`below` in `game/frame.ts`), the same lift everywhere on the flat deck; and at the line's start a board stands clear of a
  notch on the left (`stationBoards` in `levels/kartArt.ts`). The raised slot (the way in, over the jump on its side) stands over the deck
  itself by this record's design: the boards pass under it at the screen's edge as the stations do. The lift is nothing upright and on its
  side up to 45 px (every station timed, a notch), and it stops where the stations' doors would go under the bar: on a short phone on its
  side (667 x 375) the map's bar is two rows of links, three with line 2's runes (97 or 159 of 375 px), and there the stations come first
  and the lowest boards may reach the pad. Held by `levels/kart.test.ts` at 390 x 844, 844 x 390, 360 x 640 and 667 x 375, without a notch
  and with one on either side or both.
- **Not mended, for a later decision**: that tall bar over the map on a short phone (upright at 360 x 640 it is 204 px, 251 with a notch);
  laying it out again for those sizes moves the site's links, thumb targets on a phone without a notch.

## Amended by order 45 (25 November 2026): where he stands upright, and the far layers there
Orders 43 and 44 gave every level a far view of its place, and both found it a thin strip upright. Order 45 looked at every level upright on a
phone's own view (293 x 634 art pixels at 390 x 844 and a pixel ratio of 3, 271 x 481 at 360 x 640: earlier pictures at a pixel ratio of 1 showed a
third more), at five places of each and swept along each whole route (`apps/viking/tools/review/o45/before.md`). Decided by the planner on Lars's
behalf, as a look that is easy to undo:

- **Where he stands: as before.** Two thirds of the way down from the canvas's top to the pad's bottom row (0.60 of the screen at both sizes), wherever
  the level's top does not hold the camera. The screen is shared alike in every level that walks a street: about 40 % sky, a strip of far view and
  street, 45 % ground. Standing him lower shows more of the plain sky, higher more of the plain ground; neither fills the screen, and what he must see
  is in view where he stands (the route climbs at most 256 CSS pixels over his feet within a view, which shows 420 above them; 16 tiles below, 4.7 of
  them under the pad's row). The fill is drawing (the sky and the band under the ground, `alive/upright.ts`, below), not the camera. Not chosen: letting
  the camera rise over a level's top upright (on Akershus's upper walls it holds him at 0.17 of the screen, the walls below him), which would show
  more plain sky over him there.
- **The far layers rise with him upright, as on a wide screen.** `climbed` (order 20, ADR 0042) raises a level's far layers as the view climbs above
  where it stands over the level's ground; it returned nothing upright ("whose far layers are already moved round him"), but what the far layers place
  in the world (every landmark of orders 43 and 44, the hills' and the water's lines) stays at its world height upright, so from Akershus's walls
  Rådhuset's towers never showed upright and from Slottet's banners the ridge with the jump never showed half. Now upright it reckons the view the far
  layers are drawn for (`FAR_VIEW_H`, 220 high round him, `render/backdrop.ts`), so from the walls and the towers the horizon stays at his eye as on a
  wide screen. It changes only the four levels that raise their far layers (Akershus, Rådhuset, Slottet, Vigelandsparken), only upright.
- **What it costs.** Lifted upright, the fjord's receding plane (`drawFjord`'s, ADR 0047) runs hundreds of pixels down from the horizon to the quay, and
  its even strips two or three pixels tall were two hundred strips, 479 and 648 copies a frame more at Akershus and Rådhuset. Upright, a band lifted
  so (`Plane.tall` in `alive/depth.ts`) is a dozen strips, each half again as tall as the one above, as a plane's are toward the eye, from one texture
  for every height (the band's height changes as he climbs; the even strips made a texture a height): at most 10 copies a frame more than before.
- **The rules do not see it.** The camera is the same code as before; the sloppy player's run files are byte-identical; the pad covers what it covered.
  On its side and on a desktop every picture is byte-identical.

Undoing it: `climbed` in `render/backdrop.ts` back to `if (view.h > view.w) return 0` (one line).

## Amended by order 46 (25 November 2026): the dark under the ground, and the sky's horizon upright
Decided by the planner on Lars's behalf, as looks that are easy to undo (`apps/viking/tools/review/o46/after.md`, `handbook/conversations.md`):

- **The ground under him goes down in its own tones, not into a near-black.** Order 45's band ran to 0.75 to 0.8 of each level's dark, and under
  snow it read as a shadow over the screen. Of three tries shown side by side for each material (what stood; the band ending at its material's
  darkest ramp step; the darkening lower in fewer, broader layers) the first lighter one read best for all: snow to packed blue-grey snow and then
  rock, earth to dark wet earth, stone to its shaded courses, marble to its shadowed grey, water to its deep (`Under.deep` in `alive/upright.ts`,
  0.85 at its darkest; its layers' lines the tone lit and in the joint's shade, in water its depth strips). A pit's foot keeps the near-black.
  The pad's buttons hold order 41's measures over it. Rådhuset, Bygdøy and the encore were filled the same way.
- **Upright, the sky reaches its horizon's colour at his row** (the kit's `drawSky` takes the row, the canvas's foot by default, so the front page
  is as it was; the page hands it his row upright), so the far view stands against the horizon's air; it lay under the ground before. Every
  upright sky but the underground's changed; on its side and on a desktop nothing changed.

Undoing them: the `deep` line in a level's `under`; the last argument of `beginLayers` in `apps/viking/src/main.ts`.

## Amended by order 50 (29 November 2026): the opening card's button on a short screen
Decided by the planner on Lars's behalf, as a change that is easy to undo (`apps/viking/tools/review/o50/after.md`, item 4;
`handbook/conversations.md`): on a phone on its side order 42's card foot made the opening card scroll and left its one button under the
card's fold (at 667 x 375 all but its top). On a screen under 500 px tall the opening card is wider (up to 40 em, clear of a notch either
side), its words scroll inside it under a hairline, and its button stays at its foot, always in reach without scrolling. Upright nothing
moves. Undoing it: the `@media (max-height: 500px)` block after `#loading` in `apps/viking/src/styles.css`.

## Amended by order 51 (29 November 2026): the opening card's button upright on a short phone with a notch
Order 50 left it (its `after.md`): upright at 360 x 640 with a notch and a home bar the opening card is a few pixels taller than the room
left it, so it scrolled and its button's foot stood 2 px under the card's. On an upright screen 700 px tall or less the card's button row
keeps to the card's foot as on a phone on its side (`position: sticky`), in the card's own bottom margin, which the row now carries, in the
card's cream; no hairline. Where the card fits it draws exactly as before (every other upright picture byte-identical:
`apps/viking/tools/review/o51/after.md`); where it scrolls the button stays in reach. Undoing it: the `@media (orientation: portrait) and
(max-height: 700px)` block after order 50's in `apps/viking/src/styles.css`.

## Amended by order 58 (1 December 2026): the upright leftovers
Order 58 looked at every level upright again as the game stood after order 57 (`apps/viking/tools/review/o58/before.md`), counting every plain
row over his head and under his feet as well as the longest run, and filled what was plainest by drawing, upright only (nothing changed on its
side or on a desktop but Akershus's hoist, which is drawn so everywhere). Decided by the implementer within this record's rules, as looks that
are easy to undo:

- **Fair-weather clouds high over him** by day, lit from below at evening (`near` and `seed` in `alive/upright.ts`'s `Weather`): the largest
  at the top of the sky band, where an upright screen looks most nearly overhead, each level's own by its seed. None at night.
- **Snow falls behind the lane upright** wherever the sky snows (`snowBehind`, called from feel's hook in the street's backdrop pass): two
  sheets of far flakes, slower and fainter the farther, so the fall is fuller where the kit's 110 flakes were sparse over a tall view, and it
  can never hide what he meets (it is drawn before the lane). With reduced motion it holds still and moves only with the camera, as the kit's.
  The kit's own snow is unchanged (the front page draws it).
- **The dark stays the dark**: Nordmarka gets a few stars thinning toward the horizon under its forest's dark, nothing lightened.
- **The ground's own material past the map's foot** where the kit's repeated bottom row read as something else (Østensjøvannet's lake bed as
  deep water), and what a place's ground truly holds (Gamlebyen's medieval layer).
- **Held**: `render/upright.test.ts` holds each place filled at what is now true (all its plain rows, at the test's places or at a place beyond
  them), and the snow still with reduced motion and off every role.

Undoing them: `near` and `seed` in a level's sky; the line in feel's `invasion` hook that calls `snowBehind`; Nordmarka's `sky`;
Østensjøvannet's `under`; the `oldLayer` line in Gamlebyen's `UNDER.things`; each with its line in the test's `HELD`.

## Amended by order 60: every word on the screen

Every word the game shows in play was put on the screen at five phone sizes, upright and on its side, in both languages, with and
without a notch, and measured (`apps/viking/tools/words.ts`, `apps/viking/tools/review/o60/`). The kit's bubble draws each line of a
bubble as a plate of its own, centred over who speaks and slid along to stay on the screen; it never breaks a line, so a line wider than
the screen ran off its edge (Gamle Oslo's first sign at 390 wide, and 21 more, upright). On a short phone on its side the pad lifts him
to about a third of the way down (this ADR's room for the buttons), and two lines over his head reached under the bar. What the page now
does with its words, in feel's file (`render/say.ts`); the kit's bubble and the front page are as they were:

- **A line too wide for the screen is broken** into as few lines as fit, never inside a word, at the end of a sentence where it can, else
  where the lines come out most even; measured in the bubble's own font, so a phone's narrower font breaks fewer. Every word is as it is
  written, in its order; a line that fits is left whole.
- **Clear of the bar**: a stack whose top line would stand under the bar is lowered to just under it over his head; where that is not far
  enough, it stands beside him, on the side of who speaks where it has the room, from just under the bar down, fitted again to the room beside him and
  clear of the pad's controls.
- **A boss's words** stand where they always have (beside its head on the side away from him) when that is clear of him, its head, the
  pad and the bar; else on his side, over its head, high under the bar, the same with each line broken to half the screen, or beside him;
  the first clear, and where it stood the frame before while that stays clear.
- **The place's name keeps off a bubble**: it stands under the bar instead, or waits until the words have gone (for him and what he meets
  it still goes).
- **The bar on a short phone on its side** keeps its sound button out of a notch: in a level of line 2 at 667 x 375, the slots and gaps a
  little narrower.
- **Held**: `game/frame.test.ts` (on the walk it already made) holds every sign's, boss's and his own words at 360 and 390 upright and
  667 on its side (a pixel ratio of 3 upright, 2 on its side), with and without a notch, on the screen, under the bar, clear of the pad and of
  him; `render/say.test.ts` every line of the game at each phone's width.

Undoing them: `settle` and `besideBoss` in feel's file (and their two calls in `main.ts`), the place's name's `keep`, the last rule of
`styles.css`.

## Amended by order 61 (2 December 2026): the bar on small phones

Order 60 found that on the line map at 360 x 640 with a notch the bar was 251 px tall, two fifths of the screen, so the mound's words
stood beside him in a narrow column. Order 61 measured the bar in every state a player meets it, at five phone sizes and 932 x 430, in
both languages, with and without a notch (`apps/viking/tools/words.ts --what=bars`, `apps/viking/tools/review/o61/before.md`): during a
level it is within a fifth of an upright screen and a quarter of one on its side everywhere but upright at 360 x 640 with a notch (132 px,
the notch's 47 of it); the maze's is too; but on the map and on a card, where the site's links are whole again (point 1 above), the four
links wrapped into two rows under 420 px upright and on a short phone on its side, and the bar took 24 to 42 % of the screen. Decided by
the planner on Lars's behalf, as changes that are easy to undo (`handbook/conversations.md`); no target smaller in height, none under
56 px wide, none nearer another than 8 px, nothing dropped or reworded, no text resized:

- **Upright from 390 px the links share one row**, as from 420 px before (they fit at 390 in the widest font the game is seen in): the
  map's bar 204 to 140 px at 390 x 844, 251 to 187 with a notch. The two-by-two grid had stretched each link to half the bar's width; in
  a row each is as wide as its words with their padding, as on a wider phone.
- **Upright under 390 px, on the map**, the links still two by two: the lives, the gold and the sound beside the name, the runes, then the
  links (their targets 8 px from the sound's): 204 to 175 px, 251 to 222 with a notch. On a card as before (its run's row has no room
  beside the name).
- **On its side, on the map and on a card**, the bar wraps where the run has no room beside the links: the links one row, the run the
  row under it, 69 px (it was 97, or 159 with line 2 open and a notch, and a level's card then put its button off the screen). Where the
  one row fits nothing moves.
- **During a level nothing changed**, and the camera is as it was: the play area gained on the map is the camera's (`bounds.top` is the
  bar's height, as always). The safe area's top was counted once already.
- **The maze's own page** keeps its level list and its card after a level below its bar (with a notch the bar is taller than the 18 % and
  16 % they stood at: it covered the list's top and the card's title).
- **Held**: `render/barmodel.ts` lays the bar out from the stylesheets (each size read from the rule a phone of that size applies, the
  rows packed as the browser packs them, the words in the widest font) and agrees with the browser to the pixel at every size and state
  measured; `game/frame.test.ts` holds the bar during a level at every size it walks (no row wraps; its height as measured, and the words
  kept under it: 85 px upright at a first visit, where the test had assumed 80) and fails on a planted fault (`PLANT=wrap`, line 2's rune
  slots made too wide for an upright phone); `levels/kart.test.ts` holds the map's bar the same way, at its four sizes.

Undoing them: `max-width: 389px` back to `419px` over the two-by-two rule; the `@media (max-width: 389px)` block for `body.touch.on-map`
and the `@media (orientation: landscape) and (max-height: 599px)` block for `body.touch:not(.playing):not(.in-maze)`, each with order
61's comment, in `apps/viking/src/styles.css`; the rules under order 61's comment in `apps/iron-maze/src/styles.css`.

## Amended by order 62 (2 December 2026): everything a thumb can press

Point 4 above says every target is 56 x 56 or more and 8 or more apart, and order 21 measured each target's box. Order 62 measured every
target in both pages as the browser hits it (`apps/viking/tools/words.ts --what=targets`: every CSS pixel of each target asked which
element answers there, so a target's rounded corners, a pseudo-element that widens it, the screen's edges and whatever lies over it
count), in a level, on the map, in the mound, on every card, on the maze's own page at each of its levels, at five phone sizes, in both
languages, with and without a notch (`apps/viking/tools/review/o62/before.md`). What it found, beside order 61's three: in the mound at
360 px the level ("3 / 7", a target of 35 x 18) wrapped under the way out's target; on the maze's own page the link's target lay over the
level's upright at every level; the level list's Close lay over its first row; on the map under 390 px the rune slots lay over the
sound's target (36 px tall where a thumb aims), and on its side the run's row over the links' (35 px); and the targets that reached over
the screen's top (the way out by 10 px, the own page's link, level and sound by 4 to 6), into the notch with one. Decided by the planner
on Lars's behalf, as changes that are easy to undo (`handbook/conversations.md`):

- **A target is what the browser hits**, not its box: wholly on the screen and out of the notch's and the home bar's strips, at least
  44 px each way where a thumb aims (across the middle third of it, whatever lies over its edges), and nothing over another target; a
  target's look may be smaller than where it answers (the mound's level answers 56 x 46 px from its left edge down).
- **On its side, on the map and on a card, where the bar wraps**, the run's row stands on top, where it stands during a level, and the
  links under it, their targets whole (order 61 had them the other way). The bar is as tall as before.
- **On the map under 390 px** the runes stand 8 px lower, clear of the sound's target (the bar 183 px, 230 with a notch).
- **In the mound** the level stands beside the way out; the way out's target starts at the bar's padding.
- **On the maze's own page, upright**, the sound stands at the bar's top right beside the link and the level first in the run; on its
  side with a notch the sound's target stops at the notch.
- **The level list** in both pages: rows 8 px apart, the first 8 px under Close.
- **The run's row break during a level upright** (two gaps of 6 px where one was meant) is kept: closing it moves the sound 6 px and the
  tall sky drawn under the bar in sixteen of the seventeen upright levels.
- **Held**: `render/barmodel.ts` places every target in the bar (and `mazeBarModel` the maze's own page's) from the stylesheets as
  written, where the census put them; `game/frame.test.ts` holds every target in the bar and every control of the pad on the screen,
  out of the safe strips, at least 44 px and 8 px apart, in both pages at 360 and 390 upright and 667 on its side, and fails on a
  planted fault (`PLANT=push`, the sound 21 px right).

Undoing them: the rules under order 62's comments in `apps/viking/src/styles.css` (after `.mazehud .back:focus-visible::before`; before
the two-by-two rule; in order 61's landscape block, `wrap-reverse` back to `wrap`; in order 61's block under 390 px), in
`apps/iron-maze/src/styles.css`, and the two rules under order 62's note in `packages/maze/src/panel.ts`.

## Amended by order 63 (5 December 2026): what a level drew over the view's whole height

Order 63 walked the whole game once as a first-time player on a phone meets it (`apps/viking/tools/review/o63/walk.md`). Two levels drew
a see-through column from the view's top to its foot: Korketrekkeren's dusk under the trees (orders 15 and 16) and Østensjøvannet's mist
over the water (order 15). On a wide screen the view is short and the column covered about what it meant; upright (orders 45, 46, 58) it
was a curtain from the top of the tall sky down through the ground under the map, its edges seams through both. Each is drawn now only
over what it means, with a soft edge where it stops: the dusk from over the tallest spruce behind the run down to the view's foot, the
mist from 88 pixels over the water down to the water's top. On its side the mist is a bank on the water where it was a curtain to the
view's top. What a level draws across the view's height is drawn over what it covers, not the view: the upright view shows all of it.
Nordmarka's dark (by world x, through its sky) was looked at and left, as order 46 left it: the forest's dark is its idea.

## Amended by order 85 (13 December 2026): the pause in the bar, the map's bar folded

Point 1 above, on a phone: during a level the bar's run ends in the pause button, not the sound (the sound and Start again are on the
pause's card; the restart button is gone from the bar); on the line map the bar is folded as in a level (the runes, the lives, the gold,
the sound; no name, no links: 183 to 85 px at 360 x 640), the links whole again over the opening card and over a level's cards. Every
button's 56 x 56 target is square, so all of it answers. Decided by order 85; the reasons, the measures and the undo are in
[0067](0067-the-bar-and-the-pause-in-the-games-hand.md).

## Amended by order 87 (13 December 2026): the pad under the thumb

Point 5 (a button answers the thumb) and point 9 (the buttons are furniture). A finger no longer lets go the moment it slides off: the
move pad keeps its thumb until it is more than 128 px outside it and takes a thumb that lands within 24 px of it on no other control; its
middle 20 px stands; a button keeps its thumb within 32 px; a thumb slid 16 px inside the other of Dash and Jump presses that one and lets
go of the first; nothing else slides. Every release path lets go as before, and the lift is heard on the window too. The pad is drawn in
the bar's hand (ADR 0067): square plates of the night-blue board, see-through, pixel arrows and pixel words, pressed with a cream ring;
furniture now means the board's blues, its ink and its cream, greys and white, still none of the roles' colours and nothing moving by
itself. The targets are as they were. Decided by order 87; the numbers, the reasons, the measures and the undo are in
[0069](0069-the-pad-under-the-thumb.md).

## Amended by order 108 (20 December 2026): no opening card to fit

The story's opening card is gone ([0090](0090-the-way-in.md)): orders 42, 50 and 51's fitting of it (its foot off the home bar, its
button in reach on a short screen) has nothing left to fit. The way in keeps its own room (its padding: under the bar, clear of a notch
and the home bar) and hides the pad while it is up; the plate waits for it as it waited for the card.
