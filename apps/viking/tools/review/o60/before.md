# Order 60: every word on the screen, looked at first

Every word the game shows in play put on the screen one after another and measured, on `origin/main` at `86b1a49` (after order 59),
before anything was changed. Worst first, each with a picture of the fault.

## How it was looked at

`apps/viking/tools/words.ts` (kept): for each size, language and safe area one headless Firefox with a phone's profile (the
profile `tools/links.ts` makes: a pixel ratio of 3, a coarse pointer, so the touch pad is up; the language asked for), the game in a
frame of the same origin, driven through `window.__game` as order 59's link checker drives it. In every level (`?debug&told&touch
&level=<id>&auto&steps=0`): the place's name at the start; each sign with him standing four ways (at the left end of where it
speaks, facing it; under it facing right and facing left; at its right end facing it), the name taken away; then the scripted route
stepped by hand, a frame drawn whenever something starts to speak (a sign first in reach, a boss's line a sixth of a second, a second
and two and a half seconds after it, the shield given, a note on the help line; at the encore every third of a second), and where a
boss first speaks with no sign speaking, every other line of its words said there (as `?debug&say` says it). On the map with every
station cleared and with none: him at every station, beside the mound (its words while he has no feather), and every station's
words when it is shut (`?debug` opens every station, so those words were put up as `tryEnter` puts them). The maze's seven levels
inside the page (`#jernhaugen`, `steps=30`): the raven's start line and the help line.

Each frame is drawn by the page itself (`still`) with its words' canvas listened to: every line of words (its glyphs' box from
`measureText`) and every plate filled; and the page's own elements are read (the bar and each thing in it, the pad's controls, the
help line). Five sizes (360 x 640, 390 x 844, 430 x 932 upright; 667 x 375, 844 x 390 on its side), English and Norwegian, with and
without the pretended notch and home bar (`safe=upright`, `safe=sides`): twenty runs, 26 places each, 10,520 frames, about 17
minutes. The words in the world (a sign's or a door's name on its board, a station's board on the map) scroll with the street and
were not counted as off the screen.

What counts as a fault: a glyph off the screen; inside it but in the notch or the home bar's strip; under the bar; under a control
of the pad; under the help line; under a plate drawn after it (another bubble, the place's name, the talk panel); a bubble's plate
over him or a boss's head (the page's own rule for bosses since order 13); a word broken over two lines in the help line or a
control; a control's label wider than it; something of the bar off the screen or in a notch. Contrast was not measured again: the
plates' style is unchanged and `render/palette.test.ts` measures the bubble's words, the help line, the place's plate and the pad's
words over every level's ground under every sky (order 41).

The scratch scripts are in `~/.cache/claude-scratch-larshansen/o60/bin/` (`summary.py`, the faults grouped by kind, place and words;
`dump.ts` and `widths.py`, every word and its width in the font the Pi draws; `fit.ts`, how a line breaks; `shoot.sh`, the pictures
through `tools/links.ts --doc`), the census in `o60/census/before/` (a JSON line a frame), the pictures in `o60/shots/before/`.

## The faults, worst first

334 faults by kind, place and line, in 1,496 of the 10,520 frames (`o60/work/before-summary.txt`, `before-table.txt`).

| # | Fault | Where | Sizes | Worst | Lines | Picture |
|---|---|---|---|---|---|---|
| 1 | A line wider than the screen runs off its right edge (the kit's bubble does not break a line) | Signs upright: Bygdøy's Fram (170 px at 360), Langkaia's cold water (143), Gamle Oslo's first sign (94, order 59's), Nordmarka's lamp (80), Stortinget's lower train (63), Akerselva's Hjula (58), Holmenkollen's kids' jump (50), Ekeberg (43), Slottet's parade (36), Akershus's cannons (18); the mound's on the map (21, 360 with a notch) | 360, 390, 430 upright | 170 px | 22 sign lines and 1 of the mound's, in both languages | `p390en/01-nabolaget.png`, `p390en/02-bygdoy.png`, `p390en/03-langkaia.png`, `p390nb/01-langkaia.png`, `p360en/01-bygdoy.png` |
| 2 | Under the bar: on the map its words stand over the mound and the stations, under a tall bar | The mound's two lines while he has no feather, and every shut station's words | 360 x 640 upright (bar 251 px with a notch), 667 and 844 on its side | 169 px (the whole of the top line and more) | 34 (4 the mound's) | `p360en/02-kart.png`, `p844en/06-kart.png`, `p667en/03-kart.png` |
| 3 | Off the top of the screen and under the bar on a phone on its side: a stack of lines over a boss or a sign high on the screen | Gamlebyen's serpent waking (three lines, 85 px off the top), Bygdøy's Kon-Tiki sign (two lines, 69), Gamle Oslo's plough (41) | 667, 844 on its side | 85 px | 14 | `p844en/02-gamlebyen.png`, `p844en/03-bygdoy.png`, `p667nb/01-bygdoy.png`, `p667nb/02-nabolaget.png` |
| 4 | Under the bar on a phone on its side: every level's signs | Every level's signs with two lines (and some with one): the pad lifts him to about a third of the way down so the ground ahead is clear of the buttons (ADR 0043), and two lines over his head reach the bar | 667, 844 on its side | 29 px | every level's (204 counted in both languages, on a touch screen and with keys, with item 3's) | `p667en/01-langkaia.png`, `p844en/01-akershus.png` |
| 5 | Covered by the place's name: at a level's start, its first sign's words under the name's plate | Akershus, Slottet, Holmenkollen, Akerselva, Nordmarka, Stortinget, Ekeberg, Vigelandsparken, Gamlebyen, Korketrekkeren, Bjørvika; at the encore Loki's first hint | 667, 844 on its side | (the plate over a line) | 30 | `p844en/01-akershus.png` |
| 6 | A boss's words over him: beside the boss on the side away from him, the screen's edge slid them back over him | Gamle Oslo's plough waking (three lines) and its hits; Gamlebyen's serpent sinking | every size | (over him) | 5 | `p390en/04-nabolaget.png`, `p390en/05-gamlebyen.png` |
| 7 | A boss's words under a control of the pad | Gamle Oslo's plough's "Right on the roof." (the dash, the jump, the way in); Gamlebyen's serpent sinking (the shield) | 844, 667 on its side | (under a button) | 6 | `p844en/05-nabolaget.png` |
| 8 | The bar: the sound button 46 to 57 px into the right notch | Line 2's levels with progress (the sixteen runes lit, each with its gold edge) | 667 x 375 on its side with a notch | 57 px | (the sound) | `hud/01-bjorvika.png` |
| 9 | The talk panel over him as he jumps into it | The encore: "Careful. That jacket was rented." (the panel keeps the room it found for a line while the line shows) | 667, 844 on its side | (over him) | 2 | `p844en/04-encore.png` |

Found nothing wrong with: the help line's notes (on the screen, off the pad, no word broken); the pad's labels (each fits its
control, no word broken, in both languages); the place's name (on the screen and under the bar at every size); the maze's start lines
(order 36 broke them to fit) and its help line; the map's station boards (held by `levels/kart.test.ts`). No line anywhere was broken
inside a word: the words' canvas never breaks a line, and the page's elements break only at spaces. No bubble has a tail; "slid off
its speaker" was measured as a bubble whose plates no longer stand over the sign that speaks (none before).

## The font

On the Pi `system-ui` at weight 600 is DejaVu Sans Bold, wider than a phone's own (San Francisco, Roboto): at 12 px, the size of
every bubble on every phone here, Gamle Oslo's first line is 457 px with its plate where a 390-wide phone has 378. On a phone the same
lines are narrower, so fewer run off; the mend measures with the phone's own font, and the tests with this, the widest.
