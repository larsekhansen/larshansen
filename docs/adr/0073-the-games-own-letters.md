# 0073. The game's own letters: one pixel typeface drawn in code for Vikingfjorden, every word in the world in it at a whole number of device pixels a glyph pixel and never smaller than the bar's numbers, on plates in the bar's hand; the cards' paragraphs stay in the system font

Decided 2026-12-14 by the order 91 implementer, on the lead's order (`docs/games/orders/91-the-games-own-letters.md`), from the aspect
map's V1 (visual identity: V1.2, words in the game's own hand) and I1 (interface: I1.5, I1.7). Supersedes `docs/games/PLAN.md`'s
"Words" line ("System font, drawn on the sharp text canvas. Weights 600 for signs, 700 for banners.") for the viking page only; the
front page and the maze's own page keep it. Within [0002](0002-code-drawn-pixels-no-asset-files.md) (the letters are bits in a source file, drawn as
pixels: no font or image file), [0036](0036-drawn-once-and-copied.md) (each line drawn once and copied), [0039](0039-colour-says-what-a-thing-is.md)
(the speech role's white and dark plate kept) and [0001](0001-front-page-is-the-cloth.md) (the kit's part is opt-in; the front page
untouched), which stand. Amends [0067](0067-the-bar-and-the-pause-in-the-games-hand.md) (the bar's numbers and the cards' titles and buttons now in
the letters). Before and after: `apps/viking/tools/review/o91/`.

## Context

Every word the game drew (a sign's bubble, a board's words, the place's name, a boss's plate, the encore's talk, the bar's numbers, the
cards) was the system font: whatever the phone had, anti-aliased, the only thing on the screen not drawn per pixel. Order 85 had put
the bar and the cards in the game's own hand; their words were still web text. On an iPhone the bubbles' words were 12 CSS px (capitals
8.75 px tall), the boards' 11 (8.0): smaller than the bar's numbers (16 px bold, capitals 11.66 px).

## Decision

1. **The face** (`apps/viking/src/render/letters.ts`): 115 glyphs drawn for the game: A to Z and a to z, Æ Ø Å æ ø å, the digits (one
   width, four pixels, so a running clock does not move; a narrow zero against the round O), the punctuation the game writes (. , : ; !
   ? ' " ’ ‘ “ ” « » - – — ( ) / & + % … · × ° # * =), the four arrows and ¤, and é è ê á ó ü ö ä É Ü Ö Ä. A capital is seven pixels,
   the x-height five, descenders two, accents on two rows over a capital: an eleven-row box. One-pixel stroke, proportional, a pixel
   between letters, three for a space, and 29 pairs a pixel closer (Ty To Te Ta Tr Tu Tå Tø Va Yo Ya Ye LT LY LV AT, P F T Y V r before a
   full stop or comma, f.). Its look: an A with a gable, cut corners on the bowls, Å's ring a diamond standing on the A's gable, Ø's slash
   out of its bowl at both ends, I with bars, l with a foot to the right, 1 with a flag and a foot. Packed as two base-64 digits a column
   (1,164 characters for all of it); `apps/viking/tools/letters.ts` draws the specimen, prints every glyph as rows of `#` and `.`, and
   packs such rows back. An outline a glyph pixel round
   every letter, for words over the picture (`paint`'s `edge`, `edgePath`), is in the face and held by its test; nothing uses it yet:
   every word in the world stands on a plate, and the pad draws its words' ink line from the same rows itself.
2. **Sizes.** A glyph pixel is a whole number of device pixels, never smoothed: for the world's words the least whole number whose
   capital is at least the bar's numbers' (11.66 CSS px) and the kit's bubble size (`cellOf`). On a phone at a ratio of 3 that is 5
   device pixels, the art pixel itself (iPhone, Android, upright and on its side where the art is 5); at the Pixel's 2.625 it is 5 (the
   art's 5, capitals 13.33 px); on a desktop at 1 it is 2 (half the art's 4, capitals 14 px); on a small phone on its side at 2 it is 4
   against the art's 3. Where the grid and readability disagree, readability: the cell is never made smaller to match the art. Titles
   (a place's name, a boss's name) are 1.6 times the words, rounded (8 on a phone at 3: capitals 18.67 px). The page's own words: the
   bar's numbers capitals 13 px or more (6 at 3: their one-pixel stroke read lighter than the bold system font at 11.66), the cards'
   titles 1.4 times their buttons and at least the 18 px bold they were, the buttons 11.66. The table for every screen is in
   `apps/viking/tools/review/o91/after.md`.
3. **Plates in the bar's hand.** A bubble is the speech role's white with an ink edge a glyph pixel wide and its corners cut, 14 glyph
   pixels tall (23.3 CSS px on a phone at 3, where the kit's pill was 24); the line in the ink. The place's name and a boss's name stand
   on the role's dark plate with an edge of the bar's darkest blue, cut corners, a lit line along the top, the name in the cards' cream
   and the line under it in the bar's dim; a boss's line in its glamour, the rule under its name a glyph pixel's line drawn out from the
   middle. The hint's frame is a glyph pixel of the use cyan round the bubble's plate, its corners cut. The encore's talk panel is a
   bubble's plate. No rounded pill is left in the world.
4. **Signs.** A board's words are the sign paint at the world's cell; the board is as wide as they are and 8 art pixels, as before. Where
   a capital and a descender do not fit ten art pixels (a glyph pixel larger than the art's) the board is taller (`boardRowsOf`, grown up
   from its foot over a door and on a post, down from its top under a station): 13 rows on a small phone on its side at 2, ten
   everywhere else. The kit's `Board` has an optional `h`; its `signBoard` draws it; the front page never sets it.
5. **Where they load, and no flash.** The face and its hand (`render/lettering.ts`) are in feel's file, which every first scene already
   waits for: the letters are put on as it arrives, before anything is drawn in a scene. The bar is up before that, so its numbers are
   hidden until the letters are on or known to be off (`html.typed`). If feel's file does not come the first time, the visit stays in the
   system font. The loading board (up before feel's file) stays in the system font.
6. **The kit's hook** (`packages/pixelkit/src/text.ts`, `hand`): where a page sets `hand.own`, the kit's bubble, its wrapping, the plated
   banner and its rectangle, a board's width and its words are measured and drawn by it. None unless set: the front page and the maze
   never set it, and every path without it is as it was.
7. **The page's own words** (the bar's clock, best time and counts; every card's title and buttons, the pause's "How it ran" and its
   Copy and Back among them; the opening card's title and button): an inline SVG of the letters' pixels in the element's own colour,
   redrawn as the page changes the text, the text kept in the element at no size for a reader and a copy. The pad's four words are the
   face too, as written (not in capitals), with their line of the ink round them, at 3 or 2 CSS px a cell.
8. **What stays in the system font, and why:** the cards' paragraphs (a level's end lines, the story's lines, "How it ran"'s line and
   its copied text, the broken step's line), the loading board, the help line, the map's control for the body ("Feel: snappy"), the
   site's links in the bar and the maze's own page. Measured first: a card's paragraph (14 px, capitals 10.2 px) sets about 42
   characters in a 300 px line; the letters at a phone's cell (capitals 11.67 px) about 43. Size and length do not decide it. What
   does: a paragraph is HTML that the browser wraps to the card's width and to a reader's own text size, that is selected, copied and
   searched, and that carries the clear card's small icons in its lines; in the letters each would be a picture broken into lines by
   code. And a one-pixel face reads well in a label and less well in running text (a judgement, not measured here). The face is for
   short words; Lars can say otherwise (`for-lars.md`). "How it ran"'s copied text is plain text by its nature.
9. **`?type=system`** draws every word as before: the hook is not set, the bar's numbers and the cards are web text, the pad's words are
   order 87's capitals, the boards ten pixels. Its pictures are byte-identical to the build before (`o91/after.md`).

## Consequences

- Every word in play is in the face: `render/letters.test.ts` reads every string the game can draw (every module's words by language,
  every level as loaded, the map's boards, the kit's scene words, the page's own: arrows, times, counts) and fails on a character with no
  glyph. A new word with a new character must have its glyph drawn first (`bun tools/letters.ts --rows`, add it, `--pack`).
- The walk's model of the words (`game/framewalk.ts`) measures the letters (`TYPE=system` measures the system font as before); the boss
  plate's, the pad's and the answers' tests measure them too. Three birds rest a few pixels under a sign board's edge on the small phone
  on its side at 2, where the letters are larger than the art; named in `alive/answers.test.ts`.
- `render/contrast.test.ts` holds every lettered word on its plate at 4.5 to 1 or more.
- The face is the game's own: a word that is not in it falls back to a question mark, never to the system font.
- To undo: do not call `install` (in `main.ts`'s `typed`), and the page is as before; the kit's hook and `Board.h` then do nothing.

## Amended by order 102 ([0084](0084-one-hand.md))

- **Point 8:** the map's control for the body (and since order 97 the one for the thumb), the site's name and its links in the bar, and
  the mound's bar inside the page are in the letters now, lettered from feel's file (`letterPage`). What stays in the system font, each
  for its reason: the cards' paragraphs and the pause's line, the help line (a sentence the browser wraps), the loading board (up before
  feel's file), the raven's talk in the mound (`packages/maze`'s) and the maze's own page.

## Amended by order 108 (20 December 2026)

The story's opening lines, left in the system font on the opening card, are now drawn in the letters, a beat at a time, by the way in
([0090](0090-the-way-in.md)).
