# Order 91: before

origin/main at 51c91d9 (order 90 merged), built and photographed on the Pi before any change. Every word in the world was the system
font (`system-ui`: San Francisco on an iPhone, Roboto on an Android, DejaVu Sans on the Pi), anti-aliased on the text canvas; the bar's
numbers and the cards were web text in the order-85 hand. Sizes are the code's (`fontPx()` is 11 CSS px on every phone at 3 and 2.625,
17 on a desktop at 1280 x 800); a capital is 0.729 of the size and an x-height 0.547 (DejaVu Sans, the widest font the page falls back
to; San Francisco's are a little smaller). Stroke widths are the font's at that weight, anti-aliased, so never a whole device pixel.

## Every kind of word, on an iPhone (390 x 844 at 3; art pixel 5 device px)

| Kind | Font | Capital, CSS px | x-height, CSS px | Stroke | Plate | Contrast, worst |
|---|---|---|---|---|---|---|
| A sign's bubble, a boss's shout, a hint | 600 12 px | 8.75 | 6.6 | about 1.3 CSS px, smoothed | white at 0.96, a rounded pill 24 px tall | 15.8 |
| A board's words | 600 11 px | 8.0 | 6.0 | about 1.2, smoothed | the board's wood | 5.3 (on its lit top) |
| The place's name | 700 19 px | 13.9 | 10.4 | about 2.2, smoothed | rgba(20, 22, 34, 0.74), rounded | 7.7 (the plate over white) |
| The line under it | 500 12 px, white at 0.88 | 8.75 | 6.6 | about 1.0 | the same | 6.4 |
| A boss's name on its plate | 700 24 px | 17.5 | 13.1 | about 2.8 | rgba(20, 22, 34, 0.8), rounded | 9.6 |
| A boss's line, in its glamour | 600 13 px | 9.5 | 7.1 | about 1.4 | the same | **2.8** (hot pink and magenta, the plate over white) |
| The encore's talk | 600 12 px | 8.75 | 6.6 | about 1.3 | white at 0.96, rounded | 15.8 |
| The bar's numbers | 700 16 px | 11.66 | 8.75 | about 2.3 | the bar's night blue | order 85's, held |
| A card's title | 700 18 px | 13.1 | 9.8 | about 2.5 | the card | order 85's |
| A card's button | 600 14 px | 10.2 | 7.7 | about 1.5 | the button | order 85's |
| The pad's words | order 87's own capitals, 3 x 5 cells | 15 (3 px a cell) or 10 (2) | (capitals only) | a cell, whole device px | over the picture, an ink line round them | 14.9 |

The floor the order sets, the bar's numbers: capitals 11.66 CSS px. Under it before: the bubbles, the boards, the line under the name,
a boss's line, the talk, the buttons.

## The first script and the chunks (GNU gzip of `dist/assets/*`)

The first script `index-*.js` 58,585 bytes. Feel's file 93,969 (zlib, vite's own count), the pad's 5,241, the stylesheet 6,133.

## Pictures

`~/.cache/claude-scratch-larshansen/o91/shots/before-*/`: the iPhone, the iPhone and the Pixel on their sides, an Android, 1280 x 800;
every level's start upright (`starts-before/`). Taken from origin/main's build on port 5184.
