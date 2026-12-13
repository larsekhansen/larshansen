# Order 85: before

The bar, the cards and the pause on `origin/main` (2ddaa82, order 84 merged), as the three phones and a desktop show them. Pictures
taken as each phone takes them (`tools/shots.ts --phone=iphone|android|pixel`, each upright and on its side, and `--size=1280x800`)
from origin/main's build: `~/.cache/claude-scratch-larshansen/o85/shots/before/<phone>/` (a level's start and middle, a night level's
middle, a line 2 level's middle, the pause's card, a broken step's card, a level's end card, the map, the map with every station, the
maze's bar). The bar's numbers are from origin/main's own bar model (`render/barmodel.ts`, which agrees with the browser to the pixel,
order 61), by `o85/bin/barnums.ts`.

## The bar

A cream strip (`rgb(255, 252, 246)`, ADR 0015), the kit's web words in the system font, the site's links as round white pills, the
rune slots rounded tiles (a lit one gold with a smooth tick disc, an empty one a dashed outline with the rune's strokes at 14 % ink,
1.3 to 1 on the cream), the clock in bold, the waffle hearts, the helmet, the skilling and the bracteate, then two round buttons with
smooth stroked icons: restart and sound. The world under it is drawn in pixels; the bar is not.

| Phone | In a level | On the map | The run's end button |
|---|---|---|---|
| iPhone 390 x 844 upright | 85 px (10.1 %) | 140.3 px (16.6 %) | the sound, 56 x 56 at 324, 46 |
| iPhone with its notch | 132 (47 of it the notch) | 187.3 | the sound at 324, 93 |
| iPhone on its side | 39 (10 %) | 39 (69 with a notch) | the sound at 778, 0 |
| Android 360 x 800 upright | 85 (10.6 %) | 183 (22.9 %; at 360 x 640, 28.6 %) | the sound at 294, 46 |
| Android on its side | 39 | 39 | the sound at 734, 0 |
| Pixel 412 x 915 upright | 85 (9.3 %) | 140.3 (15.3 %) | the sound at 346, 46 |
| Pixel on its side | 39 | 39 | the sound at 849, 0 |
| Desktop 1280 x 800 | 50 | 50 | the sound, 30 x 30; with the best time and gold showing, about 5 px of it past the screen's right edge |

On a phone during a level the bar folds (order 21): the name, the links, the gold count and the restart go; the sound stays at the run's
end. On the map and over any card (the pause's too) it unfolds: on the Android upright the pause's card stood under a bar of 204 px (the
name, the links two by two, the runes, the run).

**Sizes, CSS px**: the hearts 14 x 12 (seven art pixels drawn two across and not quite two down: squashed); the helmet 13 x 12 (seven by
six, not whole either way); the skilling 10 x 10; the bracteate 12 x 12; the rune glyphs strokes 14 x 20 (11 x 17 and 8 x 13 with
sixteen); the clock 16 px bold, at least 4.6 em wide; the best time 12 px; the site's links 11 px on a phone. The sound's target 56 x 56
on a phone, a disc of 30 at its top; its disc answers a thumb only inside the circle (the frame test treated it as a disc).

## The cards

The kit's cream card (order 57 gave it square corners, an ink edge and a bevel) with a soft drop shadow, the words in the ink, the main
button a maroon pill (cream on `#541321`, 13.7 to 1), the others white pills. The level's end, the endings, Game over, the pause, the
broken step, the loading board and the opening card are all this card; the maze's cards in the page too.

- **The pause's card**: "Paused", on a phone "Tap the card to resume." (with keys "Esc or P to resume."), Resume and To the map. No way
  to start again from it; the restart was the bar's button, one tap mid-run.
- **Contrast** (WCAG, the words on their plate): the bar's words 16.8 to 1, the best time (muted on cream) 5.8, the main button 13.7, the
  links 17.2, the help line (white on its see-through plate) 7.2 over white sky; the empty rune's strokes 1.3 (decoration). Nothing
  measured them before (G75); the stylesheet had 12 px (the best time, the maze's best) and 11 px (the site's links on a phone).

## The pause

Escape or P, or the page hidden or blurred (order 78). No button on a phone (ADR 0061: no room in the bar's row). Resume went on at
once, on the next step.

## The map on a phone (G78)

The bar's height above. Every station's tap target (the kit's `doorNear`: a tile either side of the door, three and a half tiles up from
its foot and 2 px under it), at 360 x 640 and 390 x 844 (`k` 5 at a ratio of 3, 1.667 CSS px an art px): **80 x 96.7 CSS px each**, the
nineteen doors of the map with every station open (`o85/work/stations/targets.txt`). None under 44. Stortinget's, Ekeberg's and
Nabolaget's targets meet edge to edge (they stand three tiles apart), 0 px between; every other pair 27 to 293 px apart. This order
does not change them.

## Size

The first script 58,463 bytes (GNU gzip), the budget's limit 60,000; the order asks under 59,000.
