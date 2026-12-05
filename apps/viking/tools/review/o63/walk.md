# Order 63, item 1: one walk through all of it

Walked on branch `one-walk` before any drawing changed, from `origin/main` at `8f67346` (order 62 merged, PR #110), unpacked and built
in `~/.cache/claude-scratch-larshansen/o63/main/` and served on 5186 and 5187. Lars has not played; nothing here is retuned. Pictures and
working files are outside the repository, in `~/.cache/claude-scratch-larshansen/o63/` (`shots/`, `work/`, `docs/`, `bin/`).

## How it was walked

As a first-time player on a phone meets it: every address opened by `tools/links.ts` (a phone's profile: a pixel ratio of 3, a coarse
pointer, so the touch pad is up; a stepped page laid out again with its pad), with `--doc` pages of addresses written by
`o63/bin/mkwalk63.py` from `o63/bin/places63.ts` (each level's scripted route stepped in Bun: the start, 170 steps on, every time he has
come another 240 world pixels on, or 400 on its side, or climbed 144 or 240, every 300 steps of a boss's fight, the end). Each place is
the page at that step of the route (`?debug&told&level=<id>&auto&steps=N`), so the enemies, signs and bosses are where the route meets
them and every sign in reach is speaking.

| Set | Size | Pictures | What |
|---|---|---|---|
| `shots/walk-mainA/own390` | 390 x 844 | 331 | every level and the encore under its own sky (Langkaia's December winter) |
| `shots/walk-mainB/own844` | 844 x 390 | 225 | the same on its side |
| `shots/walk-mainC/day390` | 390 x 844 | 217 | by day, the eleven levels whose own sky is not the day's |
| `shots/walk-mainB/extra390`, `extra844` | both | 34 + 34 | the opening card, the map in seven states and at night, every level's end card, line 1's, line 2's and the encore's endings, the mound's seven levels |
| `shots/encore-main/<size>` | 390 x 844, 844 x 390, 360 x 640, 667 x 375 | 14 each | the encore to its end: each of Loki's lines as said, the fight at four moments with his shouts, the card, the stage from both sides |
| `shots/walk-mainC/reduced390` | 390 x 844 | 35 | with reduced motion, two places a level, the map |
| `shots/walk-mainC/nb390` | 390 x 844 | 51 | in Norwegian: everything between the levels and every level's first signs |
| `shots/birds-main` | 1280 x 850 (four times) | 49 | every bird, water bird and duck at rest, cropped where `?debug&where` says it stands, him put aside |
| `shots/strips/main`, `shots/strips2` | two and four times | 4 + 3 | stepped strips (13 frames, six steps apart): where a mend would move something (Akerselva's first fall, Slottet's square, Korketrekkeren's dusk, Østensjøvannet's mist), and Holmenkollen's snow by a sign, Vigelandsparken's petals, Slottet's crowd lifting its flags |

Looked at as sheets a level at a time (`o63/bin/sheets.py`, `work/sheets/`), then each place that caught the eye at one, two or four
times. The birds were also listed in Bun beside the three things order 56's resting rule leaves to the eye, a sign's board, a
checkpoint's flag and a cannon (`o63/bin/birds63.ts`): four stand within 28 pixels of one, each looked at. Everything below names the
orders whose work meets there; ranked by how much of the game it spoils, how near him, how often seen.

## What was found, worst first

### 1. Akerselva: trees in the sky on the lower terraces (orders 20, 23, 45, 58)

`shots/walk-mainA/own390/104` to `110` (an address: `?debug&told&pole&level=akerselva&auto&steps=2244`, Aamodt bru); on its side
`own844/71` to `73`. A row of birches and alders hangs over the far hills on long trunks that end in the air, half a level long upright,
with order 58's clouds behind them; on its side their trunks end over the town's roofs.

Why: `nearTrees` (the trees on the bank behind the path, the near layer) stands each tree on the terrace of its column `wx`. Since order 23
every other one is drawn farther, at 0.3 of the camera, at `wx * 4/3`: on screen those are the trees of columns a quarter of the level
behind him, so from the middle terrace on they stand one or two terraces up (at the bridge, 9 of the 17 trees on the screen stood 112
pixels over the street). Near a fall the nearer ones of the terrace up the fall do the same for a little way. On a wide screen the view
is short and most of it was over the top; order 45's upright view shows the whole row.

### 2. Korketrekkeren: a dark curtain through the evening sky (orders 15, 16, 32, 45, 58)

`own390/245` to `249` (`?debug&told&pole&shield&level=korketrekkeren&auto&steps=2338`); on its side `own844/165`, `166`. Where the run
goes into the trees at dusk (columns 192 to 240) the page darkens every column from the view's top to its foot: on a wide screen it is
the trees and a strip of sky; upright it is a curtain from the top of the screen through the evening sky and order 58's clouds lit from
below, its soft ends two seams down the whole screen.

### 3. Østensjøvannet: the mist from the stars to the mud (orders 15, 45, 46, 58)

`own390/258`, `259` (`?debug&told&pole&shield&level=ostensjovannet&auto&steps=1117`); on its side `own844/173`. The mist over the water
past the first swan is drawn the same way, every column from the view's top to its foot; upright it runs from the stars down through the
water and order 58's mud under the lake, and where it thins by him its edge is a seam through all of it.

### 4. Slottet: the pigeons on the palace square, behind the crowd's flags (orders 25, 26, 31, 48, 55, 56)

`shots/birds-main/27` to `29` (four times), `own390/71`. Order 55's three pigeons peck on the square's gravel, drawn behind the crowd
(order 25's people and their hand flags at the near kerb, in front); every third person holds a flag up, and two of them stood across two
of the three pigeons. At a phone's size they were not seen at all. Order 56's rule keeps a flag the crowd lifts off a coin, not the flags it
holds. Orders 31 and 48 already keep the crowd's flags down where a pigeon or a cart must be seen (`FLAGLESS` in `levels/slottet.ts`).

### 5. Akershus: the stair tower, a white shaft in the ward (orders 51, 45, 58)

`own390/24`, `25` (`?debug&told&level=akershus&auto&steps=1150`); on its side `own844/16`, `17`. Order 51's round stair tower was plaster
from its cap to the water's line, while the castle's blocks beside it turn to the fortress's stone under their plaster (`stoneWall`). Upright,
and on its side from the ward, it stood as a white column from the grass up past the walks: a lighthouse or a chimney, not a stair tower.
Order 58's lesson ("upright, look at what holds a thing up") had not reached it.

### 6. Nordmarka: the forest's dark in upright bands through the sky (orders 20, 45, 46, 58)

`own390/112` to `128`. The dark under the trees is worked out by world x and drawn as columns, so upright the night sky over the forest
is in vertical bands, lighter where the trees open. Order 46 looked at it and called Nordmarka "right as it is" (its dark is its idea);
order 58 put its stars under it. Left, as order 46 decided; it is in `for-lars.md` as a thing to look at.

### 7. Langkaia: the second gull under "The quay" (orders 26, 28, 55, 56)

`shots/birds-main/02` (four times). The gull on the bollard at column 40 stands at the foot of the sign's post, its head a few pixels under
the board's cyan corner. Signs are outside order 56's rule. At a phone's size it reads as a gull on a bollard by a sign, not as part of the
sign; kept.

### Looked at, and nothing to mend by drawing

- **The other birds near a sign, a flag or a cannon** (`birds-main/05`, `14`, `31`): Akershus's outer wall's jackdaw is on the merlon
  left of the cannon, clear of it; the jackdaw by the flag before the keep is a merlon off the pole; Hjula's pigeon on its sill is eight
  pixels from "Hjula"'s board. Every other resting bird stands on what it stands on (49 looked at).
- **Words against what orders 58 and 59 drew**: a bubble, the place's name and the talk panel are drawn on their own canvas over every
  layer, so no cloud, snowflake, crowd or jetty can come over them; none was seen to.
- **The encore** (`shots/encore-main/`, four sizes): upright the talk panel stands over the water mirror with the Shield button under it;
  on its side it stands over the crowd's row and the jetty, as order 47's panel finds its room there (and at step 440 on its side, with no
  room, his shout is a bubble beside him, as designed). The crowd and its jetty are never under a button upright. Nothing cut at the crowd's
  128-pixel seams (a shoulder's pixel at most).
- **The pad over play** (ADR 0043): on its side Gamlebyen's serpent rises under the Shield button (`own844/208`, `212`) and Holmenkollen's
  kid under the jump stands under the move pad (`own844/60`; that kid is the fault kept for Lars). The camera keeps him clear of the
  buttons, not a boss; not a drawing matter.
- **The level's name plate** at every start (step 1 of each level, both sizes): over sky or far view everywhere; it goes as before.
- **The map, the cards, the endings, the mound** (`extra390`, `extra844`, both languages): nothing over anything; the raven's panel over
  the start of each corridor on its side is order 48's, measured by orders 57 and 62.
- **Reduced motion** (`reduced390`): every level, the encore and the map as with motion, still; nothing missing or doubled.
- **Norwegian** (`nb390`): the same layouts as the English; order 60's census holds the words.
- **Flicker and pop-in**: nothing seen in the stills or the strips; stills cannot show a frame-to-frame fault, and no one has seen the
  game run here (headless Firefox fires no frames).

## How each was mended

In `after.md`, item 2.
