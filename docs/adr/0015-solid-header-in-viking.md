# 0015. The viking game's header is solid

Decided by the batch D implementer on 2026-11-14 while fixing a reported fault; accepted by the
planner. Lars has not seen it.

## Context
The shared header bar is 86 % opaque. Over a night sky or the dark overlay it looked grey
(measured about 220, 218, 215), which read as a bug in Nordmarka and Nabolaget.

## Decision
In the viking page the header is solid cream, the same in every level and sky. The front page
keeps its frosted bar (changing it would break the byte-identical gate, 0005).

## Consequences
The two pages' headers differ slightly by day: the viking one is a little whiter and warmer.

## Not chosen
- Leaving it frosted and accepting grey in dark levels.
- Making both solid: a deliberate change to the front page, which needs Lars's say and new
  reference screenshots.

## Amended by order 57 (1 December 2026): the game's cards in its grain
The viking page's cards (a level's end, the two endings, the encore's, Game over, the loading board, the story's opening card, and the
maze's cards inside it) and the maze's own page's were the site's cream card from the kit's `chrome.css`: a hairline and a soft round
corner, over a world drawn per pixel (order 41 left them as "the site's chrome"). Decided by order 57
(`docs/games/orders/57-the-mound-the-map-the-cards.md`): in those two pages a card is a panel of the game's own, square, its edge two pixels
of the ink, a bevel inside it lit along its top and left and in a warm shade along its foot and right, as the game lights everything from
the top left. Drawn as inset shadows inside the card's own border box, so nothing in it moves (every button and card measured the same to the
pixel, `apps/viking/tools/review/o57/after.md`) and its words keep their cream; its edge now reads on white snow and sky, where the hairline
was lost. The front page keeps the kit's card (the byte-identical gate, 0005). Undo: the `.card` rule in `apps/viking/src/styles.css` and in
`apps/iron-maze/src/styles.css`.

## Amended by order 85 (13 December 2026): the bar and the cards on the game's board
The bar is no longer cream: it is solid still, in the night-blue of the plates the game draws place names and bosses' names on
(`#1d2030`), with pixel edges, its runes, hearts, counts and buttons in pixels, and the viking page's cards (not the maze's) are boards of
the same blue with the cream's words. Decided by order 85 (`docs/games/orders/85-the-bar-and-the-pause.md`); the reasons and the undo are in
[0067](0067-the-bar-and-the-pause-in-the-games-hand.md). The front page keeps the kit's frosted bar and cream card.
