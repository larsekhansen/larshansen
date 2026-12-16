# 0084. One hand: the map's two controls, the site's name and its links and the mound's bar in the game's own letters; the help line, the loading board, the cards' paragraphs and the raven's talk stay in the system font, each for its reason; the mirrored pad's slot over the move pad on a phone on its side

Decided 2026-12-16 by the order 102 implementer, on the lead's order (`docs/games/orders/102-one-hand.md`), from the aspect map's V1.2
(one hand on screen) and I1.7 (the interface in the art's hand), #361, and #347. Amends [0073](0073-the-games-own-letters.md) (point 8:
what stays in the system font) and [0079](0079-under-the-thumbs.md) (point 6: where the slot stands with the pad mirrored). Within
[0002](0002-code-drawn-pixels-no-asset-files.md), [0067](0067-the-bar-and-the-pause-in-the-games-hand.md) and
[0001](0001-front-page-is-the-cloth.md) (the bar's base is the kit's and the front page's, untouched), which stand. Before and after:
`apps/viking/tools/review/o102/`.

## Context

Orders 85 and 91 put the bar, the cards, the place's name, the boards, the bubbles and the pad's words in the game's hand. ADR 0073
point 8 left a list in the system font. Counted on fifteen pictures (five screens at three sizes, `o102/before.md`), 58 pieces were
outside the hand: 46 of them short labels (the map's Feel and Walk, the site's name and its four links, the mound's way out, level, name,
clock and curses), the rest running text (the cards' paragraphs, the pause's line), the help line and the raven's talk in the mound.

## Decision

1. **The short labels in the letters.** The map's two controls (Feel, Walk), the site's name and its links in the bar, and the mound's bar
   inside the page (its way out, its level, its name, its clock, its best time, its curses) are set in the face as ADR 0073 point 7 sets
   the page's own words: an inline SVG of the letters' pixels in the element's own colour, the text kept in the element at no size for a
   reader, a copy and the game's own reading of the links (every link is a door). Sizes: a glyph pixel a whole number of device pixels;
   the site's name, the mound's clock, best time and curses at the bar's numbers' size (capitals 13 CSS px or more: 6 device pixels a
   glyph pixel at a ratio of 3, 2 CSS px at 1); the rest at the buttons' (capitals 11.67 px or more: 5 at 3, 2 at 1). Contrasts, held by
   `render/contrast.test.ts`: the controls 15.8 to 1, the site's name and the mound's name and clock on the bar 15.8, the links and the
   way out on their plates 13.1, the mound's level, best time and curses 8.4, its level under a finger or the keys 11.4.
2. **Where they load.** They are found and lettered from feel's file (`letterPage` in `render/lettering.ts`, called by `install`), by
   their place in `index.html`: the first script names none of them, and the order 91 lines that lettered the bar's numbers moved there
   too, so the first script is 59 bytes smaller (58,493 to 58,434 gzipped). Before feel's file the page shows what it showed (the map,
   where the controls stand, waits for feel's file).
3. **The links upright.** At the letters' least size the four links are 308 CSS px of words on an iPhone (a ratio of 3); with the system
   font's padding and 56 px least width they took a second row at 390 px. On a touch screen, lettered, each target keeps 3 px either side
   of its words and 44 px at the least, 8 px from the next, and its plate is drawn 2 px wider each side than its target: one row at 390.
   The bar's model (`render/barmodel.ts`) measures the letters at a ratio (3 unless told) and reads these rules; `TYPE=system` as before.
   Under a ratio of 3 the letters' whole device pixels make them wider (about 400 px of the 380 a Pixel's 412 px leaves, at 2.625; the
   same at 414 at 2), and GitHub took a row of its own: where the lettered links would not keep one row they are drawn in the system
   font, as before this record (`fitLinks` in `render/lettering.ts`, `.apps.plain`; the model the same). Under 390 px they stand two by
   two in the letters, as meant (the lead, in review).
   **The site's name** keeps the bold 16 px name's own box, its words unseen, its letters drawn over it from its left in its middle: in
   its letters' own box the bar over the opening card was 3 px taller, and every level's view under it was framed 3 px lower (order
   51's walk, 72 of 72 frames; the lead, in review). Now the bar is as tall as it was in any font and at any ratio.
4. **The mound's bar** keeps its height: the letters' box (two rows over a capital for accents, two under the foot for descenders) is
   not let make its lines taller than the system font's 16.67 px.
5. **What stays in the system font, and why** (amends 0073 point 8):
   - the cards' paragraphs and the pause's line, "How it ran"'s copied text: running text, wrapped by the browser to the card and to a
     reader's own size, selected and copied (0073 point 8, unchanged; Lars can say otherwise);
   - **the help line**: a sentence (or two) that the browser wraps to the screen's width and that changes with the last thing played
     with; in the letters it would be a picture broken into lines by code, the same case as a card's paragraph. It stays;
   - **the loading board**: it is up before feel's file, which brings the face; drawing it in the letters would put the face, or a part
     of it, in the first script, which has no room. It stays;
   - **the raven's talk in the mound**: drawn by `packages/maze` (`talk.ts`, the maze's own page's too), which this order does not touch;
     named for the maze's own order;
   - the maze's own page (another page, 0073 point 8).
6. **`?type=system`** draws every word as before: `install` is not called, so nothing is lettered; its pictures are origin/main's.
7. **The mirrored pad on its side (#347):** the slot the way in and the shield share stands over the move pad, at its outer edge, as it
   does upright (`padLayout` in `render/pad.ts`, in the pad's own file). On its side it had stood over the jump in both layouts, so that
   unmirrored it was not where he starts a level (the map's left edge, the move pad's corner); mirrored, over the jump, it was exactly
   there, and the camera lifted the view 190 to 203 px for it at Slottet, Stortinget and Gamlebyen (ADR 0082 point 3). Over the move pad
   it is at the right on its side in either layout, under the walking thumb when mirrored. The camera's rule (`roomy` in
   `game/frame.ts`) is unchanged: with the slot away from the start it reckons with the mirrored pad as with the usual one, the jump
   (88 px) where the move pad (72) stood. The unmirrored pad is as it was.

## Consequences

- Fifteen pictures counted again (`o102/after.md`): the short labels are in the hand; what is left is named in point 5.
- `render/letters.test.ts` reads the new words (the site's name and links from `index.html`, the mound's bar's words in both languages)
  and `render/contrast.test.ts` holds each new pair. `levels/kart.test.ts` measures the map's two controls in the letters, and
  `render/barmodel.ts` the links (`TYPE=system`: the system font, as before).
- The mirrored walk (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`, about 50 s on the Pi, so not in the suite: a
  command in `docs/games/handbook/playbook.md`) passes at Slottet, Stortinget and Gamlebyen; with the camera's furthest rise now at
  another place it finds a 39 x 22 hole under a far layer's foot at Korketrekkeren at 844 x 390 (a rise of 30, which the usual walk also
  reaches elsewhere), named in `o102/after.md` for an order of its own.
- A mirrored player on a phone on its side finds the way in and the shield under the right thumb, over the move pad, as upright.
- To undo: points 1 to 4, take `letterPage`'s new selectors out of `render/lettering.ts` and the order 102 section out of `styles.css`;
  point 7, `h > w || mirrored` back to `h > w` in `padLayout`.

## Not chosen

- **The links at a smaller glyph pixel** (4 device pixels at a ratio of 3, capitals 9.33 px, as wide as the system font's 11 px): under the
  least size every word in the face keeps (0073 point 2).
- **Letting the links wrap upright** (the first try): the bar took a fifth row over a card at 390 px (63 px taller), what order 61 had
  mended. The same under a ratio of 3 (point 3): there the system font, not a second row.
- **The site's name's letters in their own box, a margin to match** (`margin: -1.5px`, the builder's mend): the system font's line is
  the font's and the ratio's (19.33 px at 3 in the font the pictures are taken in), so a margin matches one font at one ratio; the
  level's plate still stood a pixel off.
- **The help line in the letters**: see point 5. A one-line help (the desktop's) would fit, a phone's wraps; two rules for one line
  would be a second hand of their own.
- **#347 in the camera** (order 100's two tries in `roomy`, room for the raised slot ahead of him only, or behind him over the ground
  only): jolts of 54 to 73 px on a turn, or the same 190 px lift, as he starts over the slot. Moving the slot is the start's framing
  left alone.
