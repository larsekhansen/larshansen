# Order 91: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(V1 3.5, I1 3). The evidence is the code, its tests (`render/letters.test.ts`, `render/contrast.test.ts`, `render/pad.test.ts`,
`alive/moments.test.ts`, `alive/answers.test.ts`, `game/frame.test.ts`), the pictures in `~/.cache/claude-scratch-larshansen/o91/shots/`
and the measures in `after.md`. Nobody has looked at it on a phone: whether the letters read at arm's length, and whether they look like
the game, are a person's to say (`for-lars.md`, "The game's own letters").

## V1 Art direction & visual identity: 3.5, proposed 3.5 (target 5; confidence medium, the same)

### V1.2 Coherence across assets
- **V1.2-1 (figures, places, interface and effects read as one hand on five screenshots): partly, closer.** On the five the order names
  (the first card, Langkaia's start, a sign, Akerselva's bubbles, the pause card; `sheets/iphone-1.png`, `iphone-2.png`): before, every
  word was smooth system type, 25 to 40 words a screen. After, every word in the world (bubbles, boards, the place's name, a boss's
  plate, the encore's talk), the bar's numbers, every card's title and buttons and the pad's words are the game's pixels at whole device
  pixels, on plates with pixel edges and cut corners; no rounded pill is left in the world. Still in another hand, counted on the five:
  the cards' paragraphs (system type by a written choice, ADR 0073), the site's header and links over the first card and the map, the
  map's "Feel" button, the help line. Four pieces where there were about twelve.
- The anchor's 3 names "the interface and its words are a second hand" among four lacks; one of the four is now largely answered, the
  colour script (order 82) another, and the header is still there. Not 4: the anchor asks for one hand in everything on screen, and the
  site's header and the cards' paragraphs are not. I propose it stays 3.5, with the note that V1.2's share of the gap is smaller.

## I1 HUD, text & legibility: 3, proposed 3.5 (target 4; confidence medium, the same)

### I1.4 Typography
- **I1.4-1 (type fits the art): met, from absent, for every word but the paragraphs.** One face drawn for the game (`render/letters.ts`):
  capitals seven pixels, a one-pixel stroke, at the art pixel itself on a phone at 3 (5 device pixels) and the Pixel at 2.625, half of
  it on a desktop. The specimen: `shots/letters-specimen.png`.
- **I1.4-2 (text at least the platform minimum on the target phone): met in the world, from partly.** No word in the world is under the
  bar's numbers' capital (11.66 CSS px); before, the bubbles' capitals were 8.75 and the boards' 8.0. On an iPhone: bubbles 11.67, boards
  11.67, the place's name 18.67, the bar's numbers 14, the cards' titles 16.33, buttons 11.67 (`after.md`, part 3). The site's links on
  a phone are still 11 px (named in `contrast.test.ts` since order 85).

### I1.5 Legibility & contrast
- **I1.5-1 (text meets contrast on every background): met, from absent in the state file (order 85 measured the bar and the cards).**
  Every lettered word on its plate is now held by `render/contrast.test.ts`, the worst background under each plate taken: bubbles 17.2,
  the place's name 17.6, the line under it 9.3, a boss's title on its lit row 13.1, a sign's words on a board's lit top 5.3, the pad's
  words over their ink 14.9, a boss's line in its glamour 5.2 (it was 2.8: hot pink on the old plate over white). Nothing under 4.5.
- **I1.5-2 (text in the world has a plate or outline): met, as before**; the plates are now opaque where they were 0.74 to 0.96.

### I1.7 Interface coherence
- **I1.7-1 (HUD, cards, map and menus in the art's hand, or a stated contrast): met, from partly.** The bar, cards and buttons were the
  art's hand since order 85 but their words were not; now they are, and what stays in the system font is a written choice with its
  reasons (ADR 0073, part 8: paragraphs wrap, are selected and copied). The site's header is still the web's, by ADR 0001's choice (the
  site's chrome), shown on a phone only over the map and the cards.
- **I1.7-2 (the touch controls belong to the art's hand): met, as order 87 made it**; their words are now the face, in natural case.

The anchor's 3 lists five lacks: the words in a hand apart (answered), text under 12 CSS px (answered in the world; the site's links
remain), contrast never measured (answered since 85, now every word), icons in two styles (order 85), and whether health reads in a
glance (unjudged). Three of five answered and a fourth in part: I propose 3.5. Not 4: nobody has read the letters on a phone, and the
anchor's 5 asks for a reading at a glance that only a person can give.
