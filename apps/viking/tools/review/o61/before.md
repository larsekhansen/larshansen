# Order 61: the bar on small phones, looked at first

On `origin/main` at `4f40ebf` (after order 60), before anything was changed: the top bar's height in every state a player meets it,
every card both pages put up, the maze's later lines, and a first visit's bar in line 2's levels.

## How it was looked at

Order 60's census (`apps/viking/tools/words.ts`) was taught three more (`--what=bars|cards|lines`, kept), run against origin/main's
build (served on 5186, the maze's own page on 5187) as a phone opens it: one headless Firefox a size, language and safe area, a pixel
ratio of 3, a coarse pointer (so the touch pad and the phone's bar), the page laid out again as a phone lays it out when its pad comes
up (`__game.layout()`). Six sizes: 360 x 640, 390 x 844, 430 x 932 upright, 667 x 375, 844 x 390 and 932 x 430 on its side (the
frame test's sixth); English and Norwegian; without and with the pretended notch and home bar (`&safe=upright`: 47 px at the top, 34 at
the foot; `&safe=sides`: 47 each side, 21 at the foot).

- **The bar** (`--what=bars`): a level of line 1 at a first visit (no rune lit, `&cleared=` with nothing) and returning (every rune,
  `&cleared=all`), a level of line 2 the first time there (line 1's ten lit) and returning (Bjørvika); the line map by day at a first
  visit, at a shut station, at the mound's entrance, at line 2's gate, with every rune and the encore open, and with gold found too
  (`&gold=all`); the maze inside the page (`#jernhaugen`) and on its own page; a level's card at a first visit, returning, and with gold
  found (on a card the site's links are whole again, ADR 0043). Each frame records the bar's box, its padding, the safe area's top, and
  every thing in it (the name, each link, each group of the run) with its border box and its box in the flow (its margins taken off: a
  56 px target with -14 px margins takes 28 px of its row), and the rows those make.
- **The cards** (`--what=cards`): the story's opening card (a first visit, `&untold`), a level's end at a first visit and returning,
  line 1's ending (Gamle Oslo with the other nine runes), line 2's ending (Gamlebyen with every rune), the encore's, Game over, the
  loading board (`&fetch=hang`) and a failed load (`&fetch=fail`); the maze's level list and its card after a level inside the page and
  on its own page, and the own page's finish card. For each card: its box, whether it scrolls inside itself, each button's foot against
  the card's fold and the home bar's strip, every word's own rectangles against the card's padding box (cut) and over two lines
  (broken), the card against the bar and the screen.
- **The maze's later lines** (`--what=lines`): in both pages, each of the seven levels played through by its scripted player from a
  fresh store (with teleport stones taken; level 3 wins the feather, the seventh the gold feather once the others are cleared), and each
  level walked into its walls four ways (the curses); a frame drawn ten steps after the raven says a line (its panel in) and ninety
  steps after (he has moved), measured as order 60 measured a frame (each glyph off the screen, in a notch, under the bar, under the
  help line or a plate, a plate over him).
- **A first visit's bar in line 2's levels** (the words census with `--progress=line1`, line 2's six levels).

The scratch scripts are in `~/.cache/claude-scratch-larshansen/o61/bin/` (`bartable.py` and `bars.py`, the bar census as a table;
`summary.py`, the cards and the lines; `censuses.sh`, the batch), the census in `o61/census/` (a JSON line a frame), the logs in
`o61/work/`.

## 1. The bar's height, everywhere

The two languages lay the bar out alike in every state (no word of a language is in it but in the maze's header, and those fit alike),
so the table has English's; a share over the limit (a fifth of an upright screen, a quarter of one on its side) is in bold. Rows are
listed top to bottom with their height in the flow; the play area left is the screen's height less the bar's.

| State | Size | Bar, no notch | Share | Bar, notch | Share | Rows (what: height in the flow) | Play area left, no notch / notch |
|---|---|---|---|---|---|---|---|
| A level of line 1, first visit (no rune) | 360x640 | 85 | 13.3% | 132 | **20.6%** | runes 34 / sound clock lives skilling 30 | 555 / 508 |
| A level of line 1, first visit (no rune) | 390x844 | 85 | 10.1% | 132 | 15.6% | runes 34 / sound clock lives skilling 30 | 759 / 712 |
| A level of line 1, first visit (no rune) | 430x932 | 85 | 9.1% | 132 | 14.2% | runes 34 / sound clock lives skilling 30 | 847 / 800 |
| A level of line 1, first visit (no rune) | 667x375 | 39 | 10.4% | 39 | 10.4% | sound runes clock lives skilling 30 | 336 / 336 |
| A level of line 1, first visit (no rune) | 844x390 | 39 | 10.0% | 39 | 10.0% | sound runes clock lives skilling 30 | 351 / 351 |
| A level of line 1, first visit (no rune) | 932x430 | 39 | 9.1% | 39 | 9.1% | sound runes clock lives skilling 30 | 391 / 391 |
| A level of line 1, returning (every rune) | 360x640 | 79 | 12.3% | 126 | 19.7% | runes runes2 28 / sound clock lives skilling 30 | 561 / 514 |
| A level of line 1, returning (every rune) | 390x844 | 79 | 9.4% | 126 | 14.9% | runes runes2 28 / sound clock lives skilling 30 | 765 / 718 |
| A level of line 1, returning (every rune) | 430x932 | 79 | 8.5% | 126 | 13.5% | runes runes2 28 / sound clock lives skilling 30 | 853 / 806 |
| A level of line 1, returning (every rune) | 667x375 | 39 | 10.4% | 39 | 10.4% | sound runes runes2 clock lives skilling 30 | 336 / 336 |
| A level of line 1, returning (every rune) | 844x390 | 39 | 10.0% | 39 | 10.0% | sound runes runes2 clock lives skilling 30 | 351 / 351 |
| A level of line 1, returning (every rune) | 932x430 | 39 | 9.1% | 39 | 9.1% | sound runes runes2 clock lives skilling 30 | 391 / 391 |
| A level of line 2, first time there (line 1 lit) | 360x640 | 79 | 12.3% | 126 | 19.7% | runes runes2 28 / sound clock lives skilling 30 | 561 / 514 |
| A level of line 2, first time there (line 1 lit) | 390x844 | 79 | 9.4% | 126 | 14.9% | runes runes2 28 / sound clock lives skilling 30 | 765 / 718 |
| A level of line 2, first time there (line 1 lit) | 430x932 | 79 | 8.5% | 126 | 13.5% | runes runes2 28 / sound clock lives skilling 30 | 853 / 806 |
| A level of line 2, first time there (line 1 lit) | 667x375 | 39 | 10.4% | 39 | 10.4% | sound runes runes2 clock lives skilling 30 | 336 / 336 |
| A level of line 2, first time there (line 1 lit) | 844x390 | 39 | 10.0% | 39 | 10.0% | sound runes runes2 clock lives skilling 30 | 351 / 351 |
| A level of line 2, first time there (line 1 lit) | 932x430 | 39 | 9.1% | 39 | 9.1% | sound runes runes2 clock lives skilling 30 | 391 / 391 |
| A level of line 2, returning | 360x640 | 79 | 12.3% | 126 | 19.7% | runes runes2 28 / sound clock lives skilling 30 | 561 / 514 |
| A level of line 2, returning | 390x844 | 79 | 9.4% | 126 | 14.9% | runes runes2 28 / sound clock lives skilling 30 | 765 / 718 |
| A level of line 2, returning | 430x932 | 79 | 8.5% | 126 | 13.5% | runes runes2 28 / sound clock lives skilling 30 | 853 / 806 |
| A level of line 2, returning | 667x375 | 39 | 10.4% | 39 | 10.4% | sound runes runes2 clock lives skilling 30 | 336 / 336 |
| A level of line 2, returning | 844x390 | 39 | 10.0% | 39 | 10.0% | sound runes runes2 clock lives skilling 30 | 351 / 351 |
| A level of line 2, returning | 932x430 | 39 | 9.1% | 39 | 9.1% | sound runes runes2 clock lives skilling 30 | 391 / 391 |
| The map by day, first visit | 360x640 | 204.3 | **31.9%** | 251.3 | **39.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 435.7 / 388.7 |
| The map by day, first visit | 390x844 | 204.3 | **24.2%** | 251.3 | **29.8%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 639.7 / 592.7 |
| The map by day, first visit | 430x932 | 140.3 | 15.1% | 187.3 | **20.1%** | name 19.3 / 4 links 28 / runes 34 / sound lives 30 | 791.7 / 744.7 |
| The map by day, first visit | 667x375 | 97 | **25.9%** | 97 | **25.9%** | 2 links 26 / sound runes lives 30 / 2 links 26 | 278 / 278 |
| The map by day, first visit | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes lives 30 | 351 / 351 |
| The map by day, first visit | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes lives 30 | 391 / 391 |
| The map at a shut station | 360x640 | 204.3 | **31.9%** | 251.3 | **39.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 435.7 / 388.7 |
| The map at a shut station | 390x844 | 204.3 | **24.2%** | 251.3 | **29.8%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 639.7 / 592.7 |
| The map at a shut station | 430x932 | 140.3 | 15.1% | 187.3 | **20.1%** | name 19.3 / 4 links 28 / runes 34 / sound lives 30 | 791.7 / 744.7 |
| The map at a shut station | 667x375 | 97 | **25.9%** | 97 | **25.9%** | 2 links 26 / sound runes lives 30 / 2 links 26 | 278 / 278 |
| The map at a shut station | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes lives 30 | 351 / 351 |
| The map at a shut station | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes lives 30 | 391 / 391 |
| The map at the mound's entrance | 360x640 | 204.3 | **31.9%** | 251.3 | **39.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 435.7 / 388.7 |
| The map at the mound's entrance | 390x844 | 204.3 | **24.2%** | 251.3 | **29.8%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound lives 30 | 639.7 / 592.7 |
| The map at the mound's entrance | 430x932 | 140.3 | 15.1% | 187.3 | **20.1%** | name 19.3 / 4 links 28 / runes 34 / sound lives 30 | 791.7 / 744.7 |
| The map at the mound's entrance | 667x375 | 97 | **25.9%** | 97 | **25.9%** | 2 links 26 / sound runes lives 30 / 2 links 26 | 278 / 278 |
| The map at the mound's entrance | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes lives 30 | 351 / 351 |
| The map at the mound's entrance | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes lives 30 | 391 / 391 |
| The map at line 2's gate | 360x640 | 198.3 | **31.0%** | 245.3 | **38.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives 30 | 441.7 / 394.7 |
| The map at line 2's gate | 390x844 | 198.3 | **23.5%** | 245.3 | **29.1%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives 30 | 645.7 / 598.7 |
| The map at line 2's gate | 430x932 | 134.3 | 14.4% | 181.3 | 19.5% | name 19.3 / 4 links 28 / runes runes2 28 / sound lives 30 | 797.7 / 750.7 |
| The map at line 2's gate | 667x375 | 97 | **25.9%** | 159 | **42.4%** | 2 links 26 / sound runes runes2 lives 30 / 2 links 26 | 278 / 216 |
| The map at line 2's gate | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes runes2 lives 30 | 351 / 351 |
| The map at line 2's gate | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes runes2 lives 30 | 391 / 391 |
| The map, every rune, the encore open | 360x640 | 198.3 | **31.0%** | 245.3 | **38.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives 30 | 441.7 / 394.7 |
| The map, every rune, the encore open | 390x844 | 198.3 | **23.5%** | 245.3 | **29.1%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives 30 | 645.7 / 598.7 |
| The map, every rune, the encore open | 430x932 | 134.3 | 14.4% | 181.3 | 19.5% | name 19.3 / 4 links 28 / runes runes2 28 / sound lives 30 | 797.7 / 750.7 |
| The map, every rune, the encore open | 667x375 | 97 | **25.9%** | 159 | **42.4%** | 2 links 26 / sound runes runes2 lives 30 / 2 links 26 | 278 / 216 |
| The map, every rune, the encore open | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes runes2 lives 30 | 351 / 351 |
| The map, every rune, the encore open | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes runes2 lives 30 | 391 / 391 |
| The map, every rune, gold found | 360x640 | 198.3 | **31.0%** | 245.3 | **38.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives gold 30 | 441.7 / 394.7 |
| The map, every rune, gold found | 390x844 | 198.3 | **23.5%** | 245.3 | **29.1%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound lives gold 30 | 645.7 / 598.7 |
| The map, every rune, gold found | 430x932 | 134.3 | 14.4% | 181.3 | 19.5% | name 19.3 / 4 links 28 / runes runes2 28 / sound lives gold 30 | 797.7 / 750.7 |
| The map, every rune, gold found | 667x375 | 97 | **25.9%** | 221 | **58.9%** | 2 links 26 / sound runes runes2 lives gold 30 / 2 links 26 | 278 / 154 |
| The map, every rune, gold found | 844x390 | 39 | 10.0% | 97 | 24.9% | 4 links sound runes runes2 lives gold 30 | 351 / 293 |
| The map, every rune, gold found | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes runes2 lives gold 30 | 391 / 391 |
| The maze inside the page | 360x640 | 53.7 | 8.4% | 100.7 | 15.7% | way out level name sound clock curses 44.7 | 586.3 / 539.3 |
| The maze inside the page | 390x844 | 53.7 | 6.4% | 100.7 | 11.9% | way out level name sound clock curses 44.7 | 790.3 / 743.3 |
| The maze inside the page | 430x932 | 53.7 | 5.8% | 100.7 | 10.8% | way out level name clock sound curses 44.7 | 878.3 / 831.3 |
| The maze inside the page | 667x375 | 39 | 10.4% | 39 | 10.4% | sound way out level name clock curses 30 | 336 / 336 |
| The maze inside the page | 844x390 | 39 | 10.0% | 39 | 10.0% | sound way out level name clock curses 30 | 351 / 351 |
| The maze inside the page | 932x430 | 39 | 9.1% | 39 | 9.1% | sound way out level name clock curses 30 | 391 / 391 |
| The maze's own page | 360x640 | 83 | 13.0% | 130 | **20.3%** | link name 28 / sound level name clock curses 32 | 557 / 510 |
| The maze's own page | 390x844 | 83 | 9.8% | 130 | 15.4% | link name 28 / sound level name clock curses 32 | 761 / 714 |
| The maze's own page | 430x932 | 83 | 8.9% | 130 | 13.9% | link name 28 / sound level name clock curses 32 | 849 / 802 |
| The maze's own page | 667x375 | 49 | 13.1% | 83 | 22.1% | sound link level name clock curses 32 | 326 / 292 |
| The maze's own page | 844x390 | 49 | 12.6% | 49 | 12.6% | sound link level name clock curses 32 | 341 / 341 |
| The maze's own page | 932x430 | 49 | 11.4% | 49 | 11.4% | 1 link sound link level name clock curses 32 | 381 / 381 |
| A level's card, first visit | 360x640 | 204.3 | **31.9%** | 251.3 | **39.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound clock lives skilling 30 | 435.7 / 388.7 |
| A level's card, first visit | 390x844 | 204.3 | **24.2%** | 251.3 | **29.8%** | name 19.3 / 2 links 28 / 2 links 28 / runes 34 / sound clock lives skilling 30 | 639.7 / 592.7 |
| A level's card, first visit | 430x932 | 140.3 | 15.1% | 187.3 | **20.1%** | name 19.3 / 4 links 28 / runes 34 / sound clock lives skilling 30 | 791.7 / 744.7 |
| A level's card, first visit | 667x375 | 97 | **25.9%** | 97 | **25.9%** | 2 links 26 / sound runes lives 30 / 2 links 26 | 278 / 278 |
| A level's card, first visit | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes lives 30 | 351 / 351 |
| A level's card, first visit | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes lives 30 | 391 / 391 |
| A level's card, returning | 360x640 | 198.3 | **31.0%** | 245.3 | **38.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound clock lives skilling 30 | 441.7 / 394.7 |
| A level's card, returning | 390x844 | 198.3 | **23.5%** | 245.3 | **29.1%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound clock lives skilling 30 | 645.7 / 598.7 |
| A level's card, returning | 430x932 | 134.3 | 14.4% | 181.3 | 19.5% | name 19.3 / 4 links 28 / runes runes2 28 / sound clock lives skilling 30 | 797.7 / 750.7 |
| A level's card, returning | 667x375 | 97 | **25.9%** | 159 | **42.4%** | 2 links 26 / sound runes runes2 lives 30 / 2 links 26 | 278 / 216 |
| A level's card, returning | 844x390 | 39 | 10.0% | 39 | 10.0% | 4 links sound runes runes2 lives 30 | 351 / 351 |
| A level's card, returning | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes runes2 lives 30 | 391 / 391 |
| A level's card, returning, gold found | 360x640 | 198.3 | **31.0%** | 245.3 | **38.3%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound clock lives skilling gold 30 | 441.7 / 394.7 |
| A level's card, returning, gold found | 390x844 | 198.3 | **23.5%** | 245.3 | **29.1%** | name 19.3 / 2 links 28 / 2 links 28 / runes runes2 28 / sound clock lives skilling gold 30 | 645.7 / 598.7 |
| A level's card, returning, gold found | 430x932 | 134.3 | 14.4% | 181.3 | 19.5% | name 19.3 / 4 links 28 / runes runes2 28 / sound clock lives skilling gold 30 | 797.7 / 750.7 |
| A level's card, returning, gold found | 667x375 | 97 | **25.9%** | 221 | **58.9%** | 2 links 26 / sound runes runes2 lives gold 30 / 2 links 26 | 278 / 154 |
| A level's card, returning, gold found | 844x390 | 39 | 10.0% | 97 | 24.9% | 4 links sound runes runes2 lives gold 30 | 351 / 293 |
| A level's card, returning, gold found | 932x430 | 39 | 9.1% | 39 | 9.1% | 4 links sound runes runes2 lives gold 30 | 391 / 391 |

English and Norwegian differ: nowhere (the bar has no words of a language but the maze's, and they fit alike)

### Why it is that tall

- **During a level, upright**: two rows (ADR 0043): the runes (slots 30 x 34 at a first visit, 18 x 28 with line 2's sixteen), and the
  clock, the hearts and lives, the skilling and the sound, whose 56 px target takes 30 px of its row (margins -4 and -22: its disc at
  its top, the rest over the picture). Between them the run's row break, an empty line of its own, gives two gaps of 6 px (12 where one
  was meant). The bar's padding 4 + 4 and its border 1: 85 px, 79 with sixteen slots; with a notch its top padding is 4 + 47: 132 and
  126. Over a fifth only at 360 x 640 with a notch (132 of 640, 20.6 %), and only by the notch's own 47 px (85 without).
- **During a level, on its side**: one row, the sound's 30 px: 39 px everywhere (the notch is at the sides). 10 to 11 %.
- **The maze inside the page**: one row whose header wraps inside it upright (the way out, the mound's name and the level, then the clock
  and the curses: 44.7 px), the sound beside: 53.7 px, 100.7 with a notch; on its side 39. At most 15.7 %.
- **The maze's own page**: the kit's padding (8 + 8); upright two rows (the name and the link, then the level's run: 83 px, 130 with a
  notch: 20.3 % at 360 x 640, the notch's 47 of it); on its side one row (49), two with a notch (83 of 375, 22.1 %, under a quarter).
- **The line map and a card, upright under 420 px**: the site's links are whole again, and two by two (ADR 0043: under 420 px they "do
  not fit one row"), each a 56 px target 8 px from the next: the name (19.3), the links' two rows (28, a gap of 36, 28), the runes (34
  or 28), the lives (the gold) and the sound (30), the same doubled gap under the runes: 204.3 px (198.3 with sixteen slots), with a
  notch 251.3. A quarter of the screen at 390 x 844 (24.2 %), a third at 360 x 640 (31.9 %), with a notch 29.8 % and 39.3 %. On a card the
  clock, the hearts and the skilling stand in the last row too.
- **The map and a card, upright from 420 px**: the links one row: 140.3 (134.3), with a notch 187.3 (181.3): 20.1 % at 430 x 932 with a
  notch, by the notch (15.1 % without).
- **The map and a card on its side**: the bar is one row that does not wrap (ADR 0043: "one thin row"); where the run leaves the links too
  little room they wrap inside it: at 667 x 375 two rows of links (97 px, 25.9 %), three with line 2's runes and a notch (159, 42.4 %),
  four with gold found too (221, 58.9 %); at 844 x 390 one row (39), but with a notch, line 2 open and gold found two rows of links (97,
  24.9 %). 932 x 430 one row in every state.
- **The safe area's inset** is counted once: the bar's top padding is 4 px and the inset; the camera's top (`bounds.top`) and the cards'
  (`--bar`) take the bar's whole height. Nothing counts it twice.

### Over the limit, and the cause

| Where | Sizes | Bar | Cause | The order's to mend? |
|---|---|---|---|---|
| The map, a card | 360 x 640, 390 x 844 upright, with a notch and without | 198 to 251 px (24 to 39 %) | the links wrap two by two (a row wrapping) | yes |
| The map, a card | 667 x 375 on its side, with a notch and without | 97 to 221 px (26 to 59 %) | the links wrap inside the one row (two to four rows) | yes |
| The map, a card, gold found | 844 x 390 with a notch | 97 px (24.9 %, under a quarter) | the links wrap inside the one row | under the limit, but a row wraps: mended with the rest |
| A level of line 1 at a first visit | 360 x 640 with a notch | 132 px (20.6 %) | the notch (85 without) | no |
| The maze's own page | 360 x 640 with a notch | 130 px (20.3 %) | the notch (83 without) | no |
| The map, a card | 430 x 932 with a notch | 187.3 px (20.1 %) | the notch (140.3 without) | no |

### Found beside the bar's height

- The maze inside the page: its level button in the bar (`mz-level`) is a target 35 x 18 px; the maze's own page's is 56 x 56 (order 36).
  Not this order's (no target is made larger here); listed.
- The maze's own page at its fifth and seventh levels upright at 360 wide (found by the maze-line census, below): the run's row is wider
  than the bar's room (the levels' longer names), so the sound's target runs 21 and 5 px off the screen's right edge (at level 5 a third
  of its disc); on its side with a notch its target reaches 8 px into the right notch (its -8 px margin), at every level, its disc clear
  of it. Listed.
- The run's row break during a level upright gives two gaps of 6 px between the runes and the rest (12 px). Mending it would move every
  upright level's picture by 6 px where the bar is within the limits, which the order does not allow. Listed.

## 3. The words order 60 did not reach

### The cards

Every card in both pages at the six sizes, both languages, with and without a notch (`o61/census/cards-before/`). No word is cut or
broken inside a word in any card; no card is taller than its room without scrolling inside itself (the story's opening card scrolls at
360 x 640 with a notch and on its side, its button kept at its foot since orders 50 and 51; line 2's ending on its side at 667 x 375; the
maze's level list on its side and at 360 x 640 with a notch). The faults, every one of them on a phone with a notch:

| Card | Size | Bar (px) | Card top to foot (px) | Scrolls | Buttons (foot; fold) | Faults |
|---|---|---|---|---|---|---|
| level-all | 667x375 | 97/159 | 107 to 317, 169 to 354 | no/yes | 298; 316, 377; 353 | button "To the map" under the fold by 24 (en notch); button "To the map" in the home bar's strip by 23 (en notch); button "To the map" off the screen (en notch); button "Til kartet" under the fold by 24 (nb notch); button "Til kartet" in the home bar's strip by 23 (nb notch); button "Til kartet" off the screen (nb notch) |
| end2 | 667x375 | 97/159 | 107 to 365, 169 to 354 | yes | 352; 364, 414; 353 | button "To the map" under the fold by 61.3 (en notch); button "To the map" in the home bar's strip by 60.3 (en notch); button "To the map" off the screen (en notch); button "Til kartet" under the fold by 61.3 (nb notch); button "Til kartet" in the home bar's strip by 60.3 (nb notch); button "Til kartet" off the screen (nb notch) |
| encore | 667x375 | 97/159 | 107 to 313, 169 to 354 | no/yes | 294; 312, 356; 353 | button "To the map" under the fold by 3.3 (en notch); button "To the map" in the home bar's strip by 2.3 (en notch); button "Til kartet" under the fold by 3.3 (nb notch); button "Til kartet" in the home bar's strip by 2.3 (nb notch) |
| own-levels | 360x640 | 83/130 | 115 to 605 | no | 172; 604 | under the bar by 14.8 (en notch, nb notch) |
| own-levels | 667x375 | 49/83 | 68 to 354, 68 to 365 | yes | 124; 354, 124; 364 | under the bar by 15.5 (en notch, nb notch) |
| own-done | 360x640 | 83/130 | 102 to 422 | no | 339; 420, 403; 420 | under the bar by 27.6 (en notch, nb notch) |
| own-done | 667x375 | 49/83 | 60 to 315 | no | 296; 314 | under the bar by 23 (en notch, nb notch) |

Legend: `level` a level's end at a first visit (Langkaia), `level-all` returning (Bjørvika, line 2 open), `end1` line 1's ending,
`end2` line 2's, `encore` the encore's, `over` Game over, `loading` the loading board, `failed` a failed load, `maze-levels` and
`maze-done` the maze's level list and its card after a level inside this page, `own-levels`, `own-done` and `own-end` the same and the
finish card on the maze's own page. Buttons: each one's foot and the card's fold (CSS px from the screen's top). The first three are the
bar's (159 px of 375 with line 2 open and a notch, `bars-before`); the other four are the maze's own page's cards standing at 18 % and
16 % of the screen under a bar taller than that.

### The maze's later lines

The maze in both pages at 360 x 640, 390 x 844, 430 x 932, 667 x 375 and 844 x 390, both languages, with and without a notch
(`o61/census/lines-before/`, 4,160 frames): every level played through by its scripted player (teleport stones taken) and walked into
its walls two ways. Nineteen of the raven's lines said, in both languages (38) (`work/lines-before-summary.txt`): every start line, the curses of
levels 1 to 7 by a wall (curse1, curse2Wall, curse3, curse5, curse7), the key, the stone, the teleport, the feather (this page) and the
feather waiting in Vikingfjorden (its own page), the gold feather in both forms. Not reached: the snake's curse, the pit's and "the
mound-dweller sleeps on" (the scripted player is never caught by a snake or a pit, and clears the seventh level with the six before it,
so the gold feather comes instead); each is shorter than "The mound-dweller yields. ...", which was measured in the same panel at every
size, and the maze's own `talk.test.ts` holds every line's panel off him, a notch, the home bar and the bar at four sizes.

What the census found:

- **No line cut, covered, under the bar or over him** in a frame where its panel is in (ten steps after the line came up, and ninety).
- In the frame the stepped page draws, a curse said in its first steps has its panel sliding in from the left (it comes in over eight
  steps, held still with reduced motion): those words are off the screen in that frame only (560 frames, the walks' first frames).
  Not a fault: the census measures each line again when its panel is in.
- **The maze's own page's sound button** (found here, not in a card): at 360 x 640 its bar's run row is wider than the room at level 5
  ("Skyveveggene") and level 7, and the sound's target runs 21 and 5 px off the screen's right edge (at level 5 a third of its disc);
  the run's row does not wrap. Listed under "found" (`after.md`).

### A first visit's bar in line 2's levels

The bar in a level of line 2 the first time a player is there (line 1's ten runes lit, line 2's six empty) is the same as a returning
player's: sixteen slots, an empty one as wide as a lit one, 79 px upright (126 with a notch), 39 on its side (`bars-before`,
`level2-first` against `level2-all`). Order 60's census measured line 2's words under a returning player's bar; the words census with
`--progress=line1` (`census/line2-first/`) measured them under a first visit's: below.

Line 2's six levels at a first visit, every word on the screen as order 60 put it there (`census/line2-first/`, 2,600 frames at the five
sizes, both languages, with and without a notch): no word off the screen, in a notch, under the bar, under a control or another plate, no
bubble over him; the same 108 notes of a sign's words standing beside him on its side (order 60's design) as order 60's census with every
rune lit, and 2,594 of the 2,600 frames the same to the pixel (the other six a level's first frame at 667 x 375 with the place's name plate
in one census and not yet in the other). A first visit's bar changes nothing in line 2.
