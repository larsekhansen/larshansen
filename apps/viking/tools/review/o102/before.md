# Order 102: before

origin/main at d8f0229 (order 101 merged, PR #358); the branch `hand` is it plus the order. Every number here is origin/main's.

## 1. What is not in the hand (V1.2-1), fifteen pictures

The five screens at three sizes, from origin/main's build (`vite build`, first script 58,493 bytes gzipped), each taken by
`tools/shots.ts` in headless Firefox:

- sizes: an iPhone upright (`--phone=iphone`, 390 x 844 at 3, touch), on its side (`--phone=iphone-side`, 844 x 390 at 3, touch), a
  desktop (`--size=1280x800`, at 1, a mouse);
- screens (`o102/work/five.tsv`): the line map `?debug&told&steps=30#kart`; a level while playing
  `?debug&told&level=langkaia&auto&steps=600#langkaia`; a level's end card `?debug&told&level=langkaia&card&steps=30#langkaia`; the pause
  `?debug&told&level=langkaia&auto&steps=600&paused#langkaia`; Jernhaugen inside the page `?debug&told&level=1&steps=30#jernhaugen`.
- pictures: `~/.cache/claude-scratch-larshansen/o102/shots/before-{iphone,iphone-side,desk}/{map,play,card,pause,mound}.png`.

A piece is one thing on the screen that is not drawn in the game's hand: words in the system font, a smooth or rounded shape, a gradient,
a stock icon. Each was looked at in the pictures; the stylesheet was read for rounded corners and gradients that show (none does: the
page's background gradient is under the canvas, every plate and button on these screens has square corners since order 85).

| Screen | iPhone upright | iPhone on its side | Desktop |
|---|---|---|---|
| The line map | 2: Feel, Walk | 2: Walk, Feel | 7: the site's name, its 4 links, Feel, the help line |
| A level, playing | 0 | 0 | 5: the site's name, its 4 links |
| The end card | 6: the site's name, its 4 links, the card's paragraphs | 1: the card's paragraphs | 7: the site's name, its 4 links, the card's paragraphs, the help line |
| The pause | 0 | 0 | 6: the site's name, its 4 links, the pause's line ("Esc or P to resume ...") |
| Jernhaugen inside the page | 7: the way out ("Vikingfjorden"), the level ("1 / 7", with a dotted underline), the level's name, the clock, the curses ("× 0"), the raven's talk, the help line | 7: the same | 8: the same and the site's name |
| **All** | **15** | **10** | **33** |

58 pieces on the fifteen pictures. By kind:

- **Short labels (this order's to draw):** the map's Feel and Walk (4 on the two phone sizes, 1 on the desktop); the site's name and its
  four links in the bar (5 on the upright card and on each desktop screen but the mound, where the name alone shows: 26); the
  mound's bar, its way out, level, name, clock and curses (15). 46 in all.
- **Running text, kept by ADR 0073 point 8:** the cards' paragraphs (3: the end card at each size), the pause's line on the desktop (1).
- **The help line** (5: the desktop map and card, and the mound at each size) and **the raven's talk in the mound** (3, drawn by
  `packages/maze`'s own `talk.ts` in the system font): for the ADR to decide or name.

Not on these screens but of the same kind: the loading board (up before feel's file), the mound's best time (`#mz-best`, shown once
there is one), the maze's own page (another page, not this order's).

Everything else on them is in the hand: the bar's runes, clock, hearts, counts, the pause and the sound (orders 85 and 91), the cards'
titles and buttons, the place's name and the boards, the pad and its words, the bubbles.

## 3. The mirrored pad's view (#347)

`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"` on origin/main: 28 pass, 6 fail (48 s), the same six as order 100's.
Worst per size (`o102/bin/mirrorsum.py` on `o102/work/mirror-before.keep.log`); the classic and snappy bodies' complaints are the same:

| Level | Lifted (over half the screen) | Jolts and moves over the walk's 24 px |
|---|---|---|
| Slottet | 190.5 at 667 x 375 with a notch (left, right, both) | none |
| Stortinget | 190.5 at 667 x 375 with a notch | 40 to 57 px at 667 x 375 and at 844 x 390 at 2, 2.625 and 3, with a notch or without |
| Gamlebyen | 202.5 at 667 x 375 with a notch; 203.0 to 203.4 at 844 x 390 at 2, 2.625 and 3 with a notch | 25 to 34 px at 844 x 390 at 2.625 and 932 x 430 |

The usual (unmirrored) walk passes everywhere.
