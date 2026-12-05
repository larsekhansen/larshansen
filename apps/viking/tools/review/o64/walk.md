# Order 64, item 1: the maze's own page walked once, and the mound inside this page at the same places

Walked on branch `the-mound-walked` before any drawing changed, from `origin/main` at `2922c4a` (order 63 merged, PR #111), unpacked
and built in `~/.cache/claude-scratch-larshansen/o64/main/` and served on 5186 (this page) and 5187 (the maze's own page,
maze.larshansen.dev's build). Lars has not played; nothing here is retuned. Pictures and working files are outside the repository, in
`~/.cache/claude-scratch-larshansen/o64/` (`shots/`, `work/`, `docs/`, `bin/`).

## How it was walked

As order 63 walked the fjord (`o63/walk.md`): every address opened by `tools/links.ts` as a phone opens it (a pixel ratio of 3, a
coarse pointer, so both pages are on a touch screen: the maze marks the page `mz-touch` and the help line says what a finger does),
from pages of addresses written by `o64/bin/mkmaze64.py`. The places, the same for both pages:

- **Each of the seven levels from its start along its route to its way out**: the start (step 30, after the level's fade, the help line
  and the raven's first line up); the scripted player's route at a finger's speed (`bot=pointer`, the player the maze's kept runs play:
  `packages/maze/tools/runs.ts`) stepped every 150 steps, and eight steps after each stone lit, the key taken and a teleport (levels 2
  and 5 also along the route through their teleport stones); the card after the level, 40 steps after the clear (`o64/bin/mazeplaces.ts`, `work/mazeplaces.jsonl`).
- **A curse (a death, in the maze) on every level**: walking into the wall from the start pad (`walk=-1,0`), twelve steps into the
  curse; and each level's own: an adder (levels 2 and 7), the pit when a slab of the rotten floor falls under him (levels 4 and 7),
  standing on a slab while it cracks (level 4, 70 and 110 steps); and at level 5's start a sliding wall's warning and its
  rise (`o64/bin/curses64.ts`, `work/curses.jsonl`).
- **Between the levels**: the level list on a first visit and with every level's record (`records=all`, the records panel); the ghost
  replay (`ghost`, the pointer run's ghost, him at key speed so the two part); the feather's line at level 3, the gold feather's and
  "sleeps on" at level 7 (`records=all`, `records=gold`); the maze's own page's finish card (`end`) and the page as it opens (live, 200
  frames by hand); and in this page the way back out to the line map (`out`) and the map a visitor comes back to from the maze's own
  page (`?from=maze`).
- **The lanterns** of the order are the mound's torches (the map's lanterns are the viking page's): seen at every level in place.
- **The sound button and the way back to Vikingfjorden** are in every picture's bar (the own page's link leaves for the live site: it
  was not followed; its address is the one `?from=maze` opens here).

| Set | Size | Pictures a page | What |
|---|---|---|---|
| `shots/walk-main/maze-own-full-plain-390x844`, `walk-main-m/maze-mound-full-plain-390x844` | 390 x 844 | 86 | everything above |
| `...-full-plain-844x390` | 844 x 390 | 86 | the same on its side |
| `...-full-plain-360x640` | 360 x 640 | 86 | the same on a small phone, once |
| `...-sub-up-390x844`, `...-sub-side-844x390` | both | 30 | with the pretended notch and home bar (`&touch&safe=upright`, `safe=left`): each level's start, a curse, its card, and everything between |
| `...-sub-plain-390x844-nb-NO`, `...-844x390-nb-NO` | both | 30 | the same in Norwegian |
| `...-sub-reduced-390x844` | 390 x 844 | 30 | the same with reduced motion |

Looked at as sheets a level at a time (`o64/bin/mazesheet.py`, `work/sheets/`), then each place that caught the eye at one or four
times, and the drawing code read beside them (`packages/maze/src/scene.ts`, `render.ts`, `talk.ts`, `panel.ts`; `apps/iron-maze/src/`).

## What was found, worst first

### 1. The cards over the raven's words (orders 36, 48, 57, 61)

`walk-main/maze-own-full-plain-844x390/74`, `82`, `83` (on its side: "The feather waits in [the card] Vikingfjorden."), `78`, `79` (the
level list over the start line), `85`; upright on the maze's own page `maze-own-full-plain-390x844/21`, `32`, `51`, `53`, `62`, `78`,
`79`, `82`; in this page on its side `walk-main-m/maze-mound-full-plain-844x390/37`, `82` to `84`. The card after a level, the level list
and the own page's finish card are the page's (HTML over the scene's canvases); the raven's panel (order 48: its portrait beside its
words at the top left under the bar, else at the foot, clear of him) was drawn under them, so its portrait and the ends of its words
peeped out round a card's edges and a sentence was cut in the middle. It happens whenever the raven is speaking as a card comes up: at
every clear that wins a feather or ends the mound (those lines stay while the card is up), within three seconds of lighting a stone or
taking a teleport stone before a clear (levels 2 and 5 by their teleport stones), and whenever the level list is opened while a line is
up (at every level's start). Upright in this page the panel is smaller (the view is the whole mound, ADR 0019) and stood clear of the card at
390 x 844; on the maze's own page, where the portrait is three CSS pixels an art pixel, it did not.

### 2. A curse's red frame, one stripe down the left (orders 9, 36, 37)

Every curse picture, both pages, every size: `maze-own-full-plain-390x844/08`, `22`, `23`; `walk-main-m/...-390x844/08`. The frame
"round the whole view that fades as the curse runs out" was drawn at the sharp canvas's edges, which reach up to an art pixel past the
screen's right and bottom edges (the view is a whole number of art pixels, one more than fills the screen) and under the bar at the top:
only its left side showed (three pixels wide on the own page, one in this page), which reads as a line, not as a frame.

### 3. The card after a level says the raven's line again (orders 36, 48)

`maze-own-full-plain-390x844/37`, `74`, `X` sheet `83`; in this page `walk-main-m/...-390x844/74`, `82`, `83`. The feather's lines and
the end's are said by the raven (its panel) and written again in the card in italics: the same words twice on the screen. Words and who
says them are not this order's: for Lars (`for-lars.md`, "The maze").

### 4. On its side the raven's panel lies over the corridors at the top (orders 48, 57, 62, 63)

`maze-own-full-plain-844x390/43`: at level 5's start the panel's words lie over a sliding wall's white warning outline for the seconds
the line is up. The panel's place is order 48's (the top left under the bar, clear of him), measured by orders 57 and 62 and named by
order 63 ("the raven's panel over the start of each corridor on its side"); the warning shows again as the line goes, and the wall is
far from him. Left.

### 5. A sliding wall's groove reads as a wooden hatch (order 57)

`maze-own-full-plain-390x844/43` to `48`. Order 57 tried it as the wall's own stone sunk in its slot and kept the old groove (the stone
read as wall across a corridor he may cross). Left, as order 57 decided.

### Looked at, and nothing to mend

- **The ghost replay**: on the maze's own page the view is a third of the mound across (`createStage` without a least width: a tall phone
  zooms in), so a ghost of a faster run is ahead and off the screen within seconds (`X-ghost` at 300 and 500 steps); at 360 x 640 and in
  this page, where the view is the whole mound, it is seen pale beside him (`maze-own-full-plain-360x640/81`, `walk-main-m/.../80`).
- **The help line** ("Drag a finger anywhere to steer. Let go and he stands.") at every start, both languages, wrapped on a small phone,
  over the floor clear of him; gone at his first move.
- **The level list and the records**: rows clear of Close (order 62), every level's time and curses, "Not reached yet" greyed.
  Opened before his first move, it stands over the help line at 360 x 640 and on its side in both pages, and on its side the help
  line's two ends peep out round it ("Dra" and "ds.", `walk-main/maze-own-full-plain-844x390/78`, `79`; order 42 found the list over
  the line on a short phone). The help line is the page's own words (order 36), not drawing; it goes at his first move. Left, for the
  planner: hiding the line while the list is up is a change to the page's chrome, which this order was not to make.
- **The adders, the pit, the rotten floor, the torches, the key, the gate, the stones, the teleport stones, the dark of level 6 and the
  mound-dweller's chamber**: as orders 36 to 39 and 57 drew them, in place at every size; the pit's black and its rim, the cracks first on
  the soft slabs, the flames three pixels with a white heart.
- **Reduced motion** (`...-sub-reduced`): nothing shakes or frames the view; the panel whole from its first frame.
- **The notch** (`...-sub-up`, `...-sub-side`): the bar, the cards and the list under it; the panel and the help line off the notch and
  the home bar (orders 37, 41, 61, 62).
- **Norwegian** (`...-nb-NO`): the same layouts; the raven's longer lines wrap in its panel.
- **The finish card staged at step 30** (`X-end`, the own page) stands over the raven's first line: only so staged; after the last level
  the raven's line is the gold feather's, whose panel stood at the foot. Mended with item 1 either way.
- **The way back**: in this page `out` comes back to the line map at the mound's stop (`X-back-map`); `?from=maze` (where the own page's
  link and its finish card lead) opens the map at the mound (`X-from-maze`).

## Where the two pages differ, and whether each is meant

| Difference | The maze's own page | Inside the viking page | Meant? |
|---|---|---|---|
| How much of the mound the view shows | zoomed until the corridor fills a tall phone (about a third of the mound across upright) | the whole mound across upright (the page keeps 240 art pixels, ADR 0019) | yes: ADR 0056, "Not chosen", a larger maze inside the viking page is the page's question |
| The raven's portrait | three CSS pixels an art pixel, large | smaller with the view | follows from the view |
| The bar | Lars Hansen and the link to Vikingfjorden, the sound at the top right; under them the level, the mound's name, the clock and the curses (order 62) | the way out ("Vikingfjorden", Back), the level, the mound's name, the sound; the clock and curses under them (orders 36, 62) | yes: order 62's targets |
| The way out | a link to larshansen.dev/viking/?from=maze; Esc or up on the first pad | Back (or the map where Back has nowhere to go, order 37) | yes: ADR 0056, order 37 |
| The lines at a feather and at the end | "The feather waits in Vikingfjorden.", "The gold feather waits in Vikingfjorden." | the feather's own words ("...jump once more in mid-air", "All seven. Your feather is gold now.") | yes: the standalone lines (order 9) |
| After the last level | its own finish card with the seven stones | out to the map, the feather's moment | yes |
| The page behind | the mound's earth colour | the viking page's | yes |

Everything else (the drawing, the help line, the cards' look, the list, reduced motion, the notch) is the same code and looks the same.

## How each was mended

In `after.md`, item 2.
