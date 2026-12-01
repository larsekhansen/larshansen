# Order 57, item 1: the mound, the map and the cards, looked at first

Looked at on branch `mound-map-cards` before any drawing changed, from builds of `origin/main` at `4d28a67` (order 56 merged): the viking
page served on 5184 and the maze's own page (`apps/iron-maze`) on 5185. Nothing here is retuned: no route, wall, box, speed, timing, heart,
coin, door, key, enemy placement or word. Pictures, outside the repository, in `~/.cache/claude-scratch-larshansen/o57/shots/before/`.

## How it was looked at

- **The states** (`o57/work/states.tsv`, 41): the mound inside the viking page at every level (the first level's start, middle, end and a
  curse; the adders of level 2, the key and the gate of level 3, the crumbling floor of level 4, the sliding walls of level 5, the dark of
  level 6, the mound-dweller's chamber of level 7), its level list and the card after a level; the same on the maze's own page with its
  finish card; the line map at its start, with three stations cleared by day and by night, by the mound's stop, at line 2's gate, on line 2,
  at the end of both lines by day and by night, and with the story's opening card; a level's title on its plate (Akershus), a level's card,
  line 1's and line 2's endings, the encore's card, Game over, the loading board and the failed load.
- **The conditions**: each at 390 x 844 upright with a pretended notch and home bar (`&touch&safe=upright`) and at 844 x 390 on its side
  with a notch on the left (`&touch&safe=left`), in English and in Norwegian (`--lang=nb-NO`), at a pixel ratio of 3 as a phone's, the
  picture at the page's CSS size (order 41's `screens.ts`, copied to `o57/bin/` and taught to wait for the maze's "drawn"): 164 pictures,
  none failed. The maze's still layers were also drawn straight from `look.ts` (`o57/bin/still.ts`), plain and under the night's tint as
  the scene's pass lays it, with three tiles of what lies past the map's edge, at two times.
- **The drawing code** read beside the pictures (`packages/maze/src/look.ts`, `render.ts`, `panel.ts`; `apps/viking/src/levels/kartArt.ts`,
  `kart.ts`; `src/styles.css`, the kit's `chrome.css`): per-pixel pieces with a ramp (orders 23 to 56) or rectangles in one or two tones.
- **Marks** as order 51's: **1** holds beside what stands next to it; **2** holds, with a weakness named; **3** is the plainest thing where
  it stands: flat colour in one or two tones, no mark of what it is made of, no light from the top left, beside neighbours drawn with ramps.
  Columns: **Drawn** (GRAIN.md's ramps, light from the top left, the material's marks, against what is beside it); **Place and theme**
  (ADR 0058 and 0056: the mound older, darker, iron and earth and rune stone, not Oslo and no glamour; the map and the cards the calm side
  unless they are Loki's); **Says what it is for** (what can be pressed or gone through says so).

## The mound (Jernhaugen), in both pages

| Thing | Where | Drawn | Place and theme | Says what it is for | Mark |
|---|---|---|---|---|---|
| **The hill round the tunnels, and what lies past the map's edge** | every level; the viking page upright most | the kit's near-black (`P.moundDeep`) with a speck in 25 pixels, a 2 x 2 stone in three tiles of ten, a root; the night's tint over the mound turns it into a flat navy (about #0e1128) that reads as night sky or water round the tunnels, its stones gone. Past the map's edge the void's flat warm black (#14110f) meets it in a straight line. Measured in place: inside the viking page upright the void is 30 to 43 % of the screen under the bar and the navy hill another 17 to 28 % (at the first level's start, at level 2 and level 5); on its side the navy is 37 % | iron and earth: the hill should be the mound's earth | the tunnels read (the walls' lining between), but the hill is not the mound | **3** |
| The floor | every level | packed earth in five tones, mottled, pebbles lit top left, a worn flagstone in one tile of seven, the walls' shadow on it (order 36) | earth | he walks it: the lightest thing | 1 |
| The walls' lining, their faces, the iron bands and cramps | every level | courses lit top left, a lit lip, a shaded foot, the iron band riveted (order 36) | stone and iron | the curse's rust-red line along every wall says "do not touch" | 1 |
| Corners and doorways (the entrance, the way on, its frame) | every level | dressed stone in courses, the way deeper three steps down into the dark, its corners in the use cyan | stone | the way on says so (cyan corners, the glow as he nears) | 1 |
| The entrance's daylight | level 1 | a flat rectangle of two tones (sky over foam), and three lines of light on the floor | the world outside | reads as a lit doorway at the left edge | 2 |
| **The crumbling floor** | levels 4 and 7 | rectangles: a slab of one tan (#8d7455) with a one-pixel lit top and left and dark foot and right, five specks; its cracks in three stages are the tell; after it falls a black rectangle with a pale rim. Beside the mottled earth and its flagstones lit top left it reads as cardboard laid on the floor | old stone flags, rotten (the level's name) | the cracks say "do not stand"; the pit reads as a hole | **3** |
| **A sliding wall's groove** (while it sleeps) | levels 5 and 7 | rectangles: a brown bed with a lit edge and a grid of dark joints every eight pixels; in place a wooden hatch with cross boards | a wall that comes and goes: stone | it is floor while it sleeps; it reads as a trapdoor, not as the top of a wall sunk in the floor | 2 |
| The sliding wall standing, its warning | levels 5 and 7 | the lining's stone with its banded face, the curse line; a white outline before it rises (steady with reduced motion) | stone | says "wall" and "about to" | 1 |
| The iron gate and its rune plate | level 3 | bars lit and shaded, a plate with the rune in the curse's red, blue once the key is taken | iron | says "shut" until the key | 1 |
| The torches on the walls | every level | a stick and a ring of iron, the flame two pixels of light that flicker, a pool on the floor | iron and fire | the mound's own light; at phone size small dots of flame over their pools | 2 |
| The dark, and his light | level 6 (the dark); every level (his light) | the kit's torch rings, lit stones and the way on clear; three warm rings round him | the dark of the mound | what he cannot see is black, as the play needs | 1 |
| The raven's place (row added when the table was marked again: it was in the row below only) | every level | it perches on the top of the wall nearest the start pad, over the floor (no perch of its own: the lining's lit top is its ledge); its portrait beside its words at the top of the screen (order 48) | the mound's own bird on the mound's stone | it speaks; nothing to do with it | 1 |
| The standing stones, the key, the teleport stones, the raven, the adders | their levels | per pixel (orders 36 to 39, 48) | the mound's own | the key in the take-gold, the adders' warning red, the stones lit blue | 1 |
| **The mound-dweller's seat** | level 7 | rectangles: a back slab and a seat in three greys with one lit line, under a figure drawn per pixel | rune stone | the chamber's throne | 2 |
| The pit after a fall | levels 4 and 7 | a black rectangle with a pale rim along its top and a speck | a hole | reads as a hole | 2 |
| The way out (the HUD: "Vikingfjorden", the level and n of 7, the clock, the curses, sound) | both pages | the site's chrome: cream bar, pills, text | the site's | the way out and the level a button each, 56 tall on a touch screen | 1 |
| The level list | both pages | the kit's cream card, a row a level with its marks' stone in pixels | the site's | every row a button; not reached greyed with words | 1 |
| The card after a level, and the finish card (the maze's own page) | both pages | the kit's cream card; the marks' stone in pixels; "NEW BEST" | the site's | its buttons | 2 (plain chrome, as the fjord's) |

## The line map

| Thing | Where | Drawn | Place and theme | Says what it is for | Mark |
|---|---|---|---|---|---|
| The ground it is drawn on: the fjord, its hills, the water going down under the viaduct | everywhere on the map | the shared far layers (`drawOsloHills`, `drawFjord`), the water in bands darkening down with the light of a wave (order 28); held right upright by orders 45 and 46 | Oslo's fjord: calm | scenery | 1 |
| The viaducts, the decks, the piers | both lines | per pixel (order 28): the line's colour in a band lit along its top, bolts and joints, piers of concrete into the water | the T-bane | he walks the deck (its top) | 1 |
| The stations' marks, their padlocks, the boards | every station | per pixel (orders 28, 41); boards in rows | the line map's enamel | open from shut by shape since order 41 | 1 |
| The skylines and the rune stones over them, the mirror balls | every station | per pixel (order 28); the runes in the header's language | each place's own; the balls Loki's | done or not by shape (gold with a tick or a dashed slot) | 1 |
| **The mound on the map (the secret way to Jernhaugen)** | the map's start, in the dip under line 1 | rectangles: a hill of two greens a column at a time with dark flecks, three standing stones as grey bars with one lit line, the doorway's jambs and lintel as flat grey blocks round the plank door. On a phone on its side at the start it stands in the middle of the screen, the first thing on the map | the mound is older, darker, iron and earth and rune stone (ADR 0056); here a bright green bump | its door says so (the use cyan, the board) | **3** |
| **The dip's embankments, under the branch's ramps** | the same place | a column of one flat earth brown under each ramp's red track, two triangles 48 pixels across, beside the dip's own textured ground (the textured set's earth with its grass band and pebbles, order 26) | earth | scenery under the track he walks | **3** |
| The dip's ground and the branch's bridge | the same place | the textured set (order 26); the bridge's light deck | earth, grass | its yellow paint at both lips says where to stand | 1 |
| Hjem, the story's sign, the news | the map's start | per pixel (order 28) | the Opera's stage tower | its door says so | 1 |
| Where he stands | everywhere | him, his sheet | wool and iron | "Go in" at a door | 1 |
| **The gate across line 2** (until Gamle Oslo is cleared) | at line 1's end | rectangles: boards of one hoarding colour up to the sky in lines every eight pixels, two dark edges, a warning stripe | a hoarding of Oslo's own (calm) | says "shut" with its sign | 2 |
| Line 2 before it opens | line 2 | the same drawing at 0.4 | | "not yet" by faintness and the gate | 1 |
| **The longship at anchor** (both lines done) | the end of line 2 | rectangles: a hull of one dark wood a column at a time with a lit top line, square shields in two colours, a mast and a yard, a sail of stripes, the prow and the stern's curl as two-pixel strokes; its reflection in lines. Gamlebyen's longships at its quay are drawn per pixel since order 51 (clinker strakes, round shields, the furled sail) | the viking side of the calm; the game's last picture | scenery, in view after the last level | **3** |
| The lanterns along the viaducts (both lines done) | everywhere on the map | a post and a brass box of rectangles, lit after dusk | | | 2 |
| Loki's mark for the encore: the stage on the water | past the longship | per pixel (orders 29, 48) | Loki's: loud while glammed, plain once seen | its stop glows until seen | 1 |
| The place's name on its plate ("T-banen", "Line 1, ten stops") | the map, every level's start | the kit's plate | the calm side | n/a | 1 |

## The cards and screens

| Thing | Where | Drawn | Place and theme | Says what it is for | Mark |
|---|---|---|---|---|---|
| A level's title (its name and line on the plate) | every level's start | the kit's dark plate, the words in white, fading at two and a half seconds | calm | n/a | 1 |
| The story's opening card ("Oslo, glammed") | the map, the first visit | the kit's cream card, the site's type; on its side its words scroll over its button (order 50) | it tells of the glamour, in the calm card | "To the line", 56 tall | 2 (plain chrome) |
| A level's card (the rune and the place, the time, the bracteate, the skilling, a clean run) | every level's end | the kit's cream card; the bracteate and the skilling in pixels beside their lines (order 41); its button fills a line as it goes by itself | calm | "To the map", 56 tall | 2 (plain chrome) |
| Line 1's and line 2's endings, the encore's card | their ends | as a level's card, longer | calm; the encore's words Loki's | as above | 2 |
| Game over ("Try again", "To the map") | any level | the kit's cream card | calm | two buttons, 56 tall | 2 |
| The loading board, the failed load | between | the kit's cream card | calm | "Try again" on a failed load | 2 |
| The pause, the settings, a language switch | | none: a hidden page stops and catches up a few steps (order 41); the page speaks the browser's language | | | n/a |

Measured for the words on the cards (order 41's numbers, as they stand: nothing about the cards changed since): the ink on the cream 60
and more (CIEDE2000), the plate's words 44 to 90 off it. The cards are the site's chrome, shared in their base (`chrome.css`) with the
front page and the maze's own page; the viking page has its own rules on top (`styles.css`).

## The ranking

From what lets its neighbours down most, in play, weighing how large it is, how near him and how often it is seen:

1. **The mound's hill, and the void past the map's edge** (3): every level of the maze; upright inside the viking page about three
   fifths of the screen under the bar is flat dark (a warm black band and a navy field), and the navy reads as water or sky, not earth.
2. **The mound on the map and the dip's embankments** (3): the map's start, the first thing on the map on a phone on its side; a bright
   green bump and two flat brown triangles where the game's secret way into an older, darker place should be.
3. **The crumbling floor** (3): levels 4 and 7; flat slabs that read as cardboard on the floor beside the mound's mottled earth.
4. **The longship at anchor** (3): the game's last picture, in rectangles, where Gamlebyen's longships are drawn per pixel.
5. A sliding wall's groove (2): reads as a wooden hatch.
6. The gate across line 2 (2): a plank column to the sky.
7. The mound-dweller's seat (2).
8. The cards (2): plain chrome over a world drawn per pixel. Words and touch targets are not this order's; anything drawn on them must
   leave every target where it is and every word as it is.
9. The torches (2), the lanterns (2), the entrance's daylight (2), the pit (2).
