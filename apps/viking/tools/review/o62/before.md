# Order 62: everything a thumb can press, looked at first

On `origin/main` at `0b1430e` (after order 61), before anything was changed: every element that answers a tap or a press, in the viking
page and on the maze's own page, measured as the browser hits it.

## How it was looked at

Order 60's census (`apps/viking/tools/words.ts`) was taught one more (`--what=targets`, kept), run against origin/main's build (served on
5186, the maze's own page on 5187) as a phone opens it: one headless Firefox a size, language and safe area, a pixel ratio of 3, a coarse
pointer (the touch pad and the phone's bar), the page laid out again as a phone lays it out when its pad comes up (`__game.layout()`).
Five sizes: 360 x 640, 390 x 844 and 430 x 932 upright, 667 x 375 and 844 x 390 on its side; English and Norwegian; without and with the
pretended notch and home bar (`&safe=upright`: 47 px at the top, 34 at the foot; `&safe=sides`: 47 each side, 21 at the foot). 33 states:

- **The viking page**: a level at a first visit (Langkaia: the sound, the pad's move, way in and jump) and returning (Bjørvika, line 2:
  the dash and the shield too), the encore, the line map at a first visit and returning with gold (the site's links whole again), the
  mound inside the page at each of its seven levels (the way out, the level, the sound: the header's row is as wide as the level's
  name), its level list and its card after a level, and every card: the opening card, a level's end at a first visit and returning,
  line 1's and line 2's endings, the encore's, Game over, a failed load.
- **The maze's own page**: each of its seven levels, a returning player (records held), its level list, its card after a level and its
  finish card.

**A target as the browser hits it**: every element that answers (a link, a button, the pad's controls: `a[href], button, [role=button],
.pad .move`) has every CSS pixel of its shape asked of `elementFromPoint` (at the pixel's middle). Its shape is its border box with its
rounded corners (a 56 px disc is hit as a disc, a link with the kit's round ends as a pill) and any pseudo-element placed absolutely round
it (a hit area larger than its paint); where the answer is the target or inside it, the target answers there; where it is something else,
that lies over it; what is off the screen cannot be asked and is counted off; a target in a list or card that scrolls is clipped to its
visible box (what is past the fold is scrolled away, not off). "How tall" and "how wide" are the least across the middle third of where it
answers, so a target whose edge something covers is as small as it is there. Faults:

- `off`: part of it off the screen; `notch`: part of where it answers inside the notch's or the home bar's strip;
- `small`: under 44 px either way where a thumb aims (no target is smaller on purpose at 390 x 844: none is named);
- `near`: nearer than 8 px to another target, or over it; `covered`: part of it answers another target;
- `partly under`: part of its reach answers the bar's own rows or a card (not a target), and it still answers 44 px or more: a note.
- Also listed: what looks pressable and is not (an edged or filled round thing in the bar, the stage or the pad that is no target), and
  every target with no fill and no edge (words that answer).

A first run counted as "covered" every disc's corners, every pill's ends, a box's last fractional pixel and a scrolling list's rows past
its fold; those are rules of the measure, not faults of the page. The measure was mended and the census run again on origin/main: the
table below is that run's (`~/.cache/claude-scratch-larshansen/o62/census/targets-before/`, 660 frames; the summary
`work/tsummary-before.md` by `bin/tsummary.py`). The pictures: `o62/shots/cases/before/`, each state as a phone opens it, every target's
box drawn over it (`bin/annotate.py`: solid where it answers, dotted its box; red where the census found it at fault), in place and the bar
at four times (`-x4`).

## What it found, worst first

The two languages lay every target out alike (the maze's header words are the same in both; the links are the site's names); a size is
listed where any state at it has the fault. "Every level" is the maze's seven.

| # | What | Where | Sizes | Measure | Picture |
|---|---|---|---|---|---|
| 1 | The sound off the screen | The maze's own page at its fifth level (Skyveveggene) and its seventh (Haugbonden), and returning; the run is wider than the bar (order 61's find) | 360 x 640, with a notch and without | 21.2 px off at the fifth (it answers 35 x 56: a third of the disc gone), 4.6 at the seventh | `case-360x640-none/01-maze5`, `02-maze7` |
| 2 | The sound in the right notch | The maze's own page on its side, every level (its -8 px margin past the bar's padding) | 667 x 375, 844 x 390 with a notch | 8 px into the strip | `case-667x375-notch/01-maze5` |
| 3 | The way out over the screen's top, into the notch | The mound inside the viking page, every level, its list and its card (`margin: -14px 0` from a row 4 px under the top) | every size; with a notch upright, 10 px into the strip | 10 px over the top (9 on its side) | `case-360x640-notch/01-mound1` |
| 4 | The link, the level and the sound over the screen's top, the link into the notch | The maze's own page, every level and card (14 or 12 px over their rows, from 8 px of padding) | the link at every size (6 px; 6 into the strip upright with a notch), the level and the sound on its side (4 px) | 4 to 6 px | `case-667x375-none/01-maze5`, `case-360x640-notch/02-maze1` |
| 5 | The level under the way out | The mound inside the viking page at levels 4, 5 and 7: the header wraps, the level comes first in its second line, under the way out's reach | 360 x 640 | 54 % of it answers the way out: a tap on its top half leaves the mound | `case-360x640-none/04-mound5` |
| 6 | The link under the level | The maze's own page upright, every level and card: the link's reach (14 px under its row) and the level's (14 over its) overlap, the level drawn later | 360, 390, 430, with a notch and without | 26 % of the link answers the level (it answers 30 px tall there): a tap on its lower half opens the list of levels | `case-360x640-none/03-maze1` |
| 7 | The level a target of 35 x 18 | The mound inside the viking page, every level (order 61's find; the maze's own page's is 56 x 56) | every size | 35 x 18 px | `case-390x844-none/01-mound1` |
| 8 | The links 35 px tall | On its side, the map and every card, where the bar wraps (order 61's rule): the run's row, laid out after the links, lies over their reach | 667 x 375 always; 844 x 390 with a notch, line 2 open and gold found | 35 to 36 px where a thumb aims (21 to 67 wide) | `case-667x375-none/02-kart`, `case-667x375-notch/02-bjorvika` |
| 9 | The sound 36 px tall | The map under 390 px (order 61's layout: the sound beside the name, the runes under it), the opening card and a failed load over it: the rune slots lie over the sound's reach | 360 x 640, with a notch and without | 36 px over the ninth and tenth slots (52 wide) | `case-360x640-none/05-kart` |
| 10 | The links 32 to 43 px tall | Line 1's ending (ten runes lit): the lit slots' ticks stand 5 px over them, into the links' reach, and the links answer as pills (the kit's round ends) | every upright size and 667 x 375 | down to 6 x 32 px at a pill's end over a tick | `case-360x640-none/06-nabolaget`, `case-390x844-none/04-nabolaget` |
| 11 | GitHub 43 px tall | The map and every card from 390 px with every rune lit: a tick and its pill's round end | 390, 430 | 55 x 43 | `case-390x844-none/03-kart` |
| 12 | Close over the first row | The level list, both pages: Close's 56 px reach 12 px into its first row | every size | 3 % of the row answers Close: a tap on its right end closes the list | `case-390x844-none/02-maze3`, `05-mound3` |
| 13 | The rows 6 px apart | The level list, both pages | every size | 6 px (8 wanted) | the same |
| 14 | The run's row gaps | During a level upright, the run's row break gives two gaps of 6 px (order 61's find) | upright | 12 px where 6 was meant | `o62/shots/gap/` (item 2 of `after.md`) |

**Notes, not faults** (`partly under`): on the map and the cards from 390 px the links' reach over the rune slots (they answer 44 to 46 px
there), on a card at 360 px the lower links' (46 px), the map's sound at 360 x 640 without a lit rune under it (51 px). Discs and pills are
hit as their shapes (the sound's disc answers 79 % of its square): 56 px across either way, as point 4 of ADR 0043 says.

**What looks pressable and does not answer**: the rune slots (tiles with an edge; nothing happens on a tap; read as a count, as order 18
meant), and the help line at the foot of the maze in both pages (a dark pill like the pad's see-through buttons, saying "Drag a finger
anywhere to steer"; it goes at the first move). Kept: both are read, not pressed; for Lars.

**What answers and looks like words**: the level in the mound ("3 / 7", a dotted line under it) and on the maze's own page (a dotted
underline): they open the list of levels; the level list's rows (a number, a stone, a name, a record: a list a thumb picks from) and its
Close (a cross). Kept: a dotted line marks the level as a link is marked, and the list reads as one; for Lars.

**What holds everywhere**: every control of the pad at every size and safe area, on the screen, out of the strips, 66 px or more, 10 px or
more apart; the sound in a level at every size; every card's button 56 px tall, on the screen and out of the strips; the maze's card
after a level and its finish card; the links on the map upright from 390 px but for the ticks (11).
