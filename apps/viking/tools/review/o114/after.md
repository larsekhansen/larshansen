# Order 114: every place finished, after

Built on `finished` from origin/main aba9da8, 21 December 2026 (ADR 0096). Pictures (not committed) under
`~/.cache/claude-scratch-larshansen/o114/`: before `shots/before-*`, after `shots/after-*` (the same 25 places and seven throwers, the
same sizes, from the final build), Norsk at desktop `shots/after-desk-nb`, crops in `crops/`, every figure at 4x in `figs-before/` and
`figs-a/`.

## The items

| Item | Done? | What |
|---|---|---|
| 0. Measure | done | `before.md`: 22 things judged, with each issue's verdict |
| 1. Vigelandsparken | done | The bridge's bronzes (four people in motion, by turns mirrored), the plateau's granite groups (four), the walking statues (a neck, shoulders, hips), the Monolith (bodies to its tip), the Wheel of Life (seven bodies each lit by its own outline); Ekeberg's Scream sky in five broad ribbons, three more upright |
| 2. Gamle Oslo, what is thrown, the mark-2 places | partly | The slinger's stone and the squirrel's cone; Gamle Oslo's block. Not done: the wooden houses' grain, the night skies upright, Korketrekkeren's run upright (the order's order: what is thrown first) |
| 3. Each place its own far view | partly | #152: Slottet and Vigelandsparken draw the wooded ridge to the north-west; Akershus and the map keep the fjord (the same view, said why below). #151: Kampen kirke's belfry lit and the moon on its tower. Not done: Sagene kirke, Bygdøy's second gap |
| 4. Seen by Lars | done | A section in `for-lars.md`, "Every place finished (114)", eight addresses; `tools/links.ts` opens every address on that page, so they are in its run without a list of their own |

**Why in this order for item 2** (how much a player sees each): what is thrown is met in seven levels and must be read in flight; the
block is the last boss's level, walked over its roof; the night skies and the run upright are seen only upright and behind the lane.

**Akershus and the map keep the shared fjord.** From the fortress the view is the same water to the same far shore (Nesodden) that
Langkaia looks over, a kilometre along the same harbour; the line map stands for the city at the fjord, not a place. Slottet and
Vigelandsparken look up at the ridge, and now see it.

## What each place got

| Place | Before | After | Crops |
|---|---|---|---|
| The bridge's bronzes | posts of rectangles, a knob each, drawn every frame | sculpted people in motion, one piece each, copied | `crops/try1.png` (upright, 2x) |
| The plateau's groups | two posts a plinth | four groups: a woman with her children, an old couple, children climbing, a couple | `crops/try2.png`, `try6.png` |
| The Monolith | diagonal blobs in a grey column | bodies to its tip, each lit by its own outline | `crops/wheel-mono-a.png` (4x and 2x), `try2.png` |
| The Wheel of Life | one broken band | seven bodies, heads out, the creases dark | `crops/wheel-mono-a.png` |
| The walking statues | a post with a knob | a neck, shoulders wider than the waist, hips, knees | `crops/figs-a-sheet.png` |
| The Scream's sky | five thin lines | five broad ribbons, crest and trough; three more upright | `crops/ek-before.png`, `try1.png` |
| The slinger's stone, the squirrel's cone | the same blob | a pebble with a glint and a dark belly; an oval of lit scales | `crops/thrown-before-sheet.png` (4x), `crops/thrown-after.png` (2x and 8x, old and new) |
| Gamle Oslo's block | a flat box under a grid | storeys, framed bays, balconies, damp, parapet | `crops/try3.png` |
| Kampen kirke | dark on dark | belfry lit, the moon on its tower | `crops/try3.png` |
| Slottet's and Vigelandsparken's far hills | the fjord's far side | the wooded ridge, Tryvannshøgda behind, villas | `crops/try6.png` |

**Where a rule stopped me.** The props' colour rule (`alive/props.test.ts`): the bronze's lit tone (`bronzeLight`) as a prop came 9.48
from what he takes (its flat props 11.85, so at least 10): turned toward the patina (`mix(bronzeLight, patina, 0.3)`), which is also
the green-brown the order asks for. Nothing else in the colour tests or the ratchet refused anything; nothing was loosened.

## The measures

From `~/.cache/claude-scratch-larshansen/o114/bin/measures114.sh` on the final code (3883e5f; later commits are after.md only).

- **tsc**: 0 lines in each app and package; the root's own check 144 lines, as at origin/main (order 113's chain measured the same 144
  there; review.sh's root check is the one to read).
- **The first script**: 58,458 bytes gzipped by the root build (origin/main 58,460; at most 58,500). The root build exits 0.
- **The pictures**: the 25 places and 14 thrown moments before and after, as the final build draws them: 50 of 103 pairs differ, 53
  identical (Langkaia, Akershus, the map, Holmenkollen, Gamlebyen, Korketrekkeren, Akerselva, Bygdøy: nothing of theirs changed).
  The differing: Vigelandsparken's every place, Ekeberg's two, Gamle Oslo's block and Kampen (and one house on its side, where the block
  shows at the edge), Slottet's two. The thrown pictures caught no stone or cone in flight at the steps chosen (the two pairs are
  identical); the 4x sheets (`figs-*/thrown-*.png`) show them. Pairs side by side: `crops/pairs/<size>-<place>.png`.
- **Draws** (ADR 0063's rule, `?debug&perf`, rectangles and copies, order 86's 85 places upright on an iPhone, two runs each side):
  each level's heaviest frame the same but Ekeberg **+5.2 %** (4,551 to 4,787: the three upright ribbons; within the 10 %),
  Slottet -0.4 % and Vigelandsparken **-15.8 %** (2,668 to 2,247: the bridge's and the plateau's figures copied, not drawn as
  rectangles). On its side (order 103's ten heaviest places, the plough and the heads): unchanged. Ekeberg on its side is not among them;
  its five ribbons are three rectangles a four-pixel column where the lines were two a two-pixel one, so fewer there by construction.
- **Frame time** at the ten heaviest places (iPhone upright): mean 48.2 ms before, 48.9 after (Nordmarka's dark, none of them changed:
  noise between runs); on its side 18.3 to 18.4 ms. `work/perf-max.txt`.
- **Order 51's walk** (380 frames, every level every 22 columns, by day and under its own sky, on an iPhone): 315 byte-identical,
  **65 differ**: Ekeberg 24 (the Scream's ribbons), Vigelandsparken 22 (the figures, the Monolith, the ridge), Slottet 14 (the ridge
  where it shows), Gamle Oslo 5 (the block, Kampen). The most changed: Vigelandsparken at column 176 (the Monolith: bodies lit where
  dark blobs stood, the wooded ridge behind where the fjord's mauve hills stood) and Ekeberg at 242 (broad ribbons where lines stood),
  `crops/walk-most.png`. Every level not touched is byte-identical.
- **The loud views behind the lane** (`behind.ts --plain`): 1 in all, Gamle Oslo at 3360 as before; none at Ekeberg, Vigelandsparken
  or Slottet. **Walls' repeats** (`repeat.ts`): 0 identical pairs side by side. `work/behind-plain-after.md`, `repeat-after.md`.
- **The mirrored walk** (`MIRROR=1 ... -t "pad does not hide"`): 33 pass, 1 fail (Korketrekkeren), as order 113's.
- **The suites, in the same hour**: origin/main 1,101 pass 0 fail in 335.6 s; the branch 1,101 pass 0 fail in 336.3 s (+0.6 s; the
  frame walk, every route on its side and upright, is in it); the branch with `REACH=classic` 1,101 pass 0 fail in 345.2 s.
- **The classic body's proofs** (`REACH=classic ... -t "classic:"`): 32 pass, 0 fail.
- **The packages**: the front page 18 pass, the QR app 23, the maze 269, the kit 226 (and 226 with `REACH=classic`), 0 fail each.
- **The front page**: 28 of 28 byte-identical with the references (`apps/landing` and `packages/pixelkit` untouched by the branch);
  `hear.ts --check` exits 0 (nothing at -1 dBFS or over; no sound was touched).
- **links.ts**: 280 of 280 addresses came up as named in one run (exit 0, 2,406 s), the eight new ones of "Every place finished (114)"
  among them.
- **The run files**: all 51 (the classic, snappy and snappy-own-routes sets, seventeen each) byte-identical with order 113's; the maze's
  runs the same but for the line naming the output's folder, its ghosts the same (`07b7a1800948`). `work/runfiles.txt`.
- **Nothing binary** in the branch's change (0 image, font or sound files).
- **Both languages**: no word changed; the 25 places at desktop size in Norsk on the final build: `shots/after-desk-nb/` (the place
  names on the cards and the signs as in English, nothing clipped).
- **All measures finished**: `work/measures.log` ends `MEASURESDONE`, exit 0, 13:10.
- **The viking suite after each item's commit**: item 1, 1,100 pass 1 fail (the props' colour rule above, mended in the next commit);
  items 2 and 3, 1,101 pass 0 fail (334 s).

## Found and not fixed

- Sagene kirke at Akerselva stands behind the terrace's wall and the trees at its own place (`before.md`); Bygdøy's far view is seen
  through one gap. Left for a later round.
- Gamlebyen's tall sky upright is thin over the wall; Korketrekkeren's snow under the lane upright a plain band; Gamle Oslo's wooden
  houses' boards without grain. Left at their marks.
- #150 first meant the glamour, not the drawings (order 48's table: the statues and the Scream's sky left out of the glamour by the
  level's idea). Read here as the order reads it.

## Undo

Revert the branch's code commits (9dd05a5, 2507a5c): the figures, the Monolith, the Wheel, the Scream's sky, the stone, the cone, the
block, Kampen kirke and the two ridges go back together; nothing is stored, no setting or address changed. The docs commits stand or go
with them.
