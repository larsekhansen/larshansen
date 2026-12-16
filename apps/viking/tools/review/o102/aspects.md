# Order 102: proposed scores (the lead moves them)

## V1 Art direction and visual identity (V1.2, coherence across assets): 3.5 to 4 proposed

- **V1.2-1** (one hand on five screenshots; list the pieces that do not belong): on the fifteen pictures (`before.md`, `after.md`) the
  pieces outside the hand went from 58 to 12. Every short label is in the game's letters now: the map's Feel and Walk, the site's name and
  its links, the mound's bar (way out, level, name, clock, curses), beside the bar's numbers, the cards' titles and buttons, the boards,
  the bubbles and the pad's words (orders 85 and 91). The twelve left are running text by a written choice (the cards' paragraphs, the
  pause's line, the help line: ADR 0073 point 8, ADR 0084 point 5) and the raven's talk in the mound (`packages/maze`'s, named). Met, but
  for the running text, which ADR 0084 states as a deliberate contrast: a smooth paragraph on the game's plate.
- Why not more: the raven's talk is still a second hand inside the mound; whether the page reads as one thing is a person's judgement
  (Lars, `for-lars.md` "One hand (102)"). Confidence medium.

## I1 HUD, text and legibility (I1.7, interface coherence): 3.5 to 4 proposed

- **I1.7-1** (the HUD, cards, map and menus in the art's hand, or a stated and consistent contrast; count and a written reason): every
  control and label of the viking page's interface is drawn in the art's hand (plates since order 85, words since orders 91 and 102); what
  is left in the system font is listed with its reason in ADR 0084 point 5 and DESIGN.md's words rule. Met.
- Legibility held: every new word at a whole number of device pixels a glyph pixel, capitals 11.67 CSS px or more (13 for the site's name
  and the mound's numbers), contrast 8.4 to 15.8 to 1 (`render/contrast.test.ts`); every target 44 x 44 px or more (the links upright
  keep 44 px least width, 8 px apart).
- Why not more: the help line and the loading board are still the system font on the game's plate; small text on a phone at arm's length
  is a person's judgement (I1.1-2 stays unknown). Confidence medium.

## Evidence

`apps/viking/tools/review/o102/before.md` and `after.md`; pictures in `~/.cache/claude-scratch-larshansen/o102/shots/`
(`before-*`, `after-*`, `b2-*`); ADR 0084.
