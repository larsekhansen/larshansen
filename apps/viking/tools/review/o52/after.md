# Order 52: the palace, and the rest of the plain things

Built on branch `palace-and-rest` on 29 November 2026 (`docs/games/orders/52-the-palace-and-the-rest.md`). Lars has not played: no route,
box, frame count, speed, timing, heart, enemy placement or word changed (no line of `game/story.ts` or of the maze's `i18n.ts`; nobody real
drawn or named; no real band, logo, artwork, shop's or hotel's name; the trains' boards name stations of the game's own line and no real
line's number). The plans of 28 November were not touched. Pictures in `~/.cache/claude-scratch-larshansen/o52/shots/` (not committed);
scratch scripts in `~/.cache/claude-scratch-larshansen/o52/bin/`.

Each thing below is a piece of the props kit (or a figure's own frames), kept and copied while it is on the screen; each keeps its box (where
it has one), its top where he stands, its frames' count, timing, speed and behaviour; every colour passes the palette, props, warning and
lights tests. Before and after at four times (`~/.cache/claude-scratch-larshansen/o52/pairs/<thing>/`, two builds' pictures at 1280 x 850) and
in place at 390 x 844 and 844 x 390, by day and under the level's own sky (`shots/`).

## 1. Slottet's palace

Done (`palace`, `palaceFront` in `levels/slottet.ts`). It was some 1,500 rectangles a frame drawn wherever he stood: a pale yellow wall with
lines, rows of slit windows, white columns, a pediment hidden under a tall hipped slate roof with dormers. Now one piece, 592 x 170:

- **The plaster**: pale yellow (`FACADE.palace`) with its ramp (its shadow, shade, face and light), a little render in it, the shadow the main
  cornice throws under it, lit from the top left.
- **Its masses**: the corner pavilions (three bays) and the middle (ten tiles, the balcony's) standing forward, each lit down its left edge,
  its right edge in shade and its shadow thrown on the wing beside it; quoins long and short at their corners.
- **Its floors**: a rusticated ground floor (a channel every six rows, its top in shadow, the course under it lit) on a plinth of pale granite;
  the band course over it; the main floor's tall windows under cornice hoods on the wings and small pediments on the pavilions and the
  middle's flanks, a sunk panel under each; a string course; the top floor's windows; the main cornice with its dentils under the eaves he
  walks (where the eaves' ledge stops, the roof's slate comes down over its crown, so nothing looks like a ledge that is not one).
- **The windows**: a frame lit on its left and over its head, shaded right and under; two casements and a transom; the glass dark under the
  head (the reveal's shadow) with a glint at the top left; the sill lit along its top and its shadow on the wall. After dark each pane is lit,
  the frame and mullion dark between them, while the palace is on the screen.
- **The middle**: six Tuscan columns under the balcony, shaded as round, each throwing its shadow on the portico's back wall in shadow; the
  great door between the middle pair (a stone surround, a fanlight, two leaves of dark oak in panels, brass handles); over the balcony a giant
  Corinthian order of six columns in line with them, the main floor's windows and the balcony's door between them; the pediment on the eaves,
  its raking cornices lit along the left slope and in shade along the right, its tympanum recessed in their shadow.
- **The low roof**: hipped, slate in courses, its hips lit and shaded, four plastered chimneys with their caps; the flagpole on the
  pediment's apex (moved 8 pixels right, onto the axis; the flourish's flag runs up it there).
- **Where he stands, and goes**: every ledge is the map's and where it was: the eaves, the balcony (its balusters as they were), and the two
  cornices over the ground floor's windows by the portico, which are drawn as continuous hoods carried on consoles; the terrace under it.
- **The square in front**: from the top of the last slope (column 196) gravel from the textured set (`GRAVEL`, through the level's
  `ground(c)`), pale and grey (a warmer gravel came near a coin's glint), and two lamp posts of the old town's cast iron (`lamp("old")`),
  either side of it, lit after dark. The crowd stands in front of most of it, as it stood in front of the street.
- **What Loki has laid over the level** is as it was and drawn after: the gull over the palace's left, the flamingo on the lawn before it.
- **The far view**: the level has no far view of the palace (its far layers are the city's roofs and the ridge with the jump). The line map's
  palace (`kartArt.ts`) is pale yellow with its windows, the portico's columns, the pediment and the flag, and agrees with the near one.
- Before and after: `shots/palace-*.png`.

## 2. Slottet's town houses

Done (`HOUSES`, `houseFront`, `townHouse`), and the hotel on the corner beside them (`grand`, `grandFront`), which stood plainer than its new
neighbours. Each house one piece, no two neighbours alike:

| House | Plaster | Windows | Roof | And |
|---|---|---|---|---|
| 1 (by the T-bane) | a pale ochre, its trim its own light | cornice hoods on the main floor | red tiles, two chimneys | |
| 2 | grey, white trim | small pediments on the main floor | a mansard of slate with dormers, two chimneys | brackets under the cornice |
| 3 | a muted Venetian red, white trim | round heads | slate, one chimney | an arched doorway |
| 4 | beige, its own trim | plain | red tiles, two chimneys | an oriel up its middle, brackets |
| 5 (by Spikersuppa) | a dusty pink, white trim | small pediments | red tiles, two chimneys | |
| 6 | sage, its own trim | hoods | a mansard with dormers, one chimney | an arched doorway, brackets |
| 7 (by the roadworks) | blue-grey, white trim | hoods | slate, two chimneys | |
| 8 | sand, its own trim | round heads | red tiles, one chimney | an oriel, brackets |

Every house: plaster lit down its left edge with a little render; framed windows with glass, glints, sills and shadows; string courses under
each floor; a cornice with brackets or dentils under the eaves; shops behind dark green fascias with no names on them, their glass and
mullions, lit after dark; its flag out from its wall as before. They abut now (they stood four pixels apart over the city behind). The colours
are the street's old ones mixed toward its grey where they came near a role: the ochre was 5.6 from a coin's gold and the mint 12 from the
platforms' teal; the ochre house is now a pale ochre and the mint one sage. **The hotel on the corner**: its cream plaster, quoins, framed
windows with hoods on its first floor, string courses, the cornice with dentils under the roof he walks, consoles under the map's two small
balconies, the foyer's glass and the sign over it in lamps (no name), the corner tower with a round clock and a dome of weathered copper (the
copper's own green came within 8 of the paint's teal), brick chimneys. Before and after: `shots/houses-*.png`.

Left at 2, named: Stortinget, the theatre and the University (public buildings, not the street's houses; their windows' grids still repeat).

## 3. The others left by order 51

Each by the same method, each finished before the next.

- **Holmenkollen's ski-jump tower** (done: `towerPiece`, `inrunPiece`, `judgesPiece` in `levels/holmenkollen.ts`). The tower, a pale grey box
  in lines, is a steel frame: three columns lit down their left, girders every sixteen rows with snow along their tops, an X of bracing in
  every bay, over the pale net that clads it (a fine diamond, lighter on its lit side); at its top a glazed room in its mullions under a roof
  slab with snow on it and a railing (after dark some of its panes are lit, not the band: a lit row reads as the paint); the flag as before.
  The start hut under it in red planks lit down their left, with battens, its window framed in white and the start gate's bar. The inrun's
  deck of packed snow and its grooves are exactly as they were, pixel for pixel; under them a truss of white steel (a top chord lit, the
  panel with its diagonals, the bottom chord and its shadow) and the legs where they were, every 40 pixels, now braced in an X between each
  two, each on a footing with snow on it; the kids' inrun the same. Beside the landing hill a judges' box on a concrete stem, five panes
  turned to the hill, snow on its roof, its foot under the hill's snow. Before and after: `shots/jump-*.png`.
- **The carillon's bells** (done: `bellShape` in `levels/radhuset.ts`). Bronze (a little gone toward olive), each sized by its note, the
  lowest the largest (13 rows and 24 wide down to 9 and 16): a rounded crown, the shoulder's and the sound bow's mouldings lit, a band of
  lettering too small to read on the larger ones, the waist flaring to the lip, lit down its left and in shade at its right, the lip's shadow;
  the clapper's ball under the mouth; hung by iron straps from its oak yoke, bound in iron at its ends. The yoke's top is where it was and
  the page paints it as before. The swinging bell the same. The gold was 7 from the paint's yellow and named in the palette test; bronze is 12
  or more off every role (ADR 0044 amended: the clock hand alone keeps that gold). Before and after: `shots/bells-*.png`.
- **Stortinget's trains** (done: `train`, `trainPiece` in `levels/stortinget.ts`). One piece a train, copied under a clip of the rectangles
  that show of it (over the platforms' edges, at the tunnel mouths, down into the slot) where it was drawn a column at a time. A livery of the
  game's own: a warm grey-white body, its roof's edge lit; a band of bottle green round its windows, lit from inside (it is under the ground),
  each pane's top a shade darker; a green stripe and skirt; two pairs of sliding doors a car framed in the green with tall lit windows and the
  seam between the leaves; a gangway between the cars; bogies with their wheels; a rounded front with a windscreen and a headlamp. Over the
  front car's first door a destination board in the green, its name in white: **DEPOT** for the local (the sign on platform 2 says the lower
  train goes to the depot) and **EKEBERG** for the express (the next station of the game's own line). No line's number: the front's blue
  roundel with 1 or 5 is gone, and with it the red stripe (its shade stays the red of the signs past the platforms' ends). The platforms'
  departure boards are as they were. Before and after: `shots/trains-*.png`.
- **The small thrown things and the brown cheese** (by their own frames; boxes, frames' count, timing, speed and colours as they were):
  - the riveter's bolt (`levels/bjorvika.ts`), 7 x 4: a hex head two wide and four high lit at its top left, a shank five long with its
    thread lit along its crests, a chamfered tip; standing as it tumbles it has its head on top. It was a head and thread run together into a
    blob. **Reads as a bolt now.**
  - the slinger's stone (`levels/bygdoy.ts`), 6 x 5: a pebble longer than it is high, its facets lit on its top left and in shade under it.
    It was a ball. A crack across it was tried and taken out: one dark pixel in its middle read as an eye. **At the limit of its size**: inside
    a two-pixel outline there is room for its shape and a lit side, no more.
  - the squirrel's cone (`render/looks.ts`, Nordmarka and Ekeberg), 5 x 7: a spruce cone longer than it is wide, its stalk at one end, its
    scales in rows lit at their tips; tumbling, it lies on its side. It was a diamond of checks. **At the limit of its size**, as the stone.
  - the brown cheese (`alive/things.ts`), 12 x 7: a block seen a little from above, its top lit and ridged where the slicer has been, a thin
    slice curling up off it, its face, its right side in shade, the rind at its foot. It was a slab. A small gain: the slice is four pixels.
    Its soft light after dark now covers its block only (rows 2 to 6): over the whole box it lit the notch's empty corners as grey pixels
    beside it (found in LEVELS.html's night pictures, mended).
  - Before and after: `shots/thrown-*.png`, the sheets `shots/sheet-*-before-over-after.png`.

## 4. The table again

Order 51's table (`../o51/after.md`) with this order's rows marked again (in bold: a mark redrawn shows both). The "Drawn" column of the rows
order 51 redrew still says what was there before it, as its table did; order 51's item 2 says what they are now. **No 3 remains. The 2s
that remain, each with why it stays**:

- Langkaia's own drawing (the first script's level: what it draws is paid by every visitor, ADR 0035) and Gamle Oslo's wooden houses and
  block (ADR 0014: personal places, not tidied): left on purpose.
- Slottet: Stortinget, the theatre and the University (public buildings beside the street's houses; their windows' grids repeat): next for a
  look at Slottet.
- What is thrown: the slinger's stone, the squirrel's cone and Vigelandsparken's stone rings (four to six pixels inside a two-pixel outline;
  their colour and shape tell them apart, ADR 0051); the bolt reads now.
- Akershus's hoist (small, and he is busy on it while it moves); Rådhuset's ferry terminal (a harbour kiosk of planks); Akerselva's busy
  river level (nothing plainer than its neighbours); Ekeberg's trestle and stone gate; Bygdøy's halls (wide pale walls, quiet by design
  behind the ships); Vigelandsparken's rose garden hedge; Korketrekkeren's Midtstuen (seen briefly at the end); Gamlebyen's guard towers; the
  fortress guard's coat (near a 2): as order 51 named them.

### The figures' sheets

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| Him (`him`, `maze-him`, `maze-ghost`) | everywhere | 24 colours, every frame per pixel, the knit band and helmet rivets (order 48) | wool and iron | the reference | 1 |
| The portraits (Loki, the hero, the raven) | the encore, the mound | 56 x 56 from parts, six and four expressions | Loki loud, the hero and the raven calm | beside words only | 1 |
| The gulls (the gull, the gull with chips, the nesting gull and its dive) | five levels, Rådhuset, Østensjøvannet | ramps, beats through shapes (order 38), crests | the fjord's birds, glammed | hurt: red outline | 1 |
| The crow, the magpie, the owl, the bat, the pigeon and the pigeon in flight | most levels | ramps, beats through shapes | Oslo's own birds | hurt | 1 |
| The rat, the track rat, the cat, the dog, the fox, the hare, the hedgehog, the squirrel | many | ramps, tails, faces; the fox in Loki's wig, the cat in his print (order 49) | Oslo's own | hurt | 1 |
| The fortress guard, the bishop's guard, the archer, the slinger | Akershus, Gamlebyen, Bygdøy | ramps; the guard's coat is a block of one plum with a strap; the slinger and the archer small and simple beside the dog and the goose | of their place | hurt | 1 (the guard near a 2: a box of a coat) |
| The ducks, the coot, the swan, the goose, the crab, the penguin | Akerselva, Østensjøvannet, Gamlebyen, Bygdøy | ramps; the swan's body a pale lump with its neck along the water at four times, it reads as a swan in place | of their place | hurt | 1 |
| The statues (granite, bronze), the ring-throwers, the Angry Boy | Vigelandsparken | ramps, stone that breathes not; the boa (order 49) | the park's idea | hurt, stone while watched | 1 |
| The kid, the sledger, the riveter, the trolley, the umbrella, the hot-dog cart, the grill, the brazier, the anthill, the wasp, the salmon | their levels | ramps, wind-ups, flames; the anthill a dome of one orange with dots | of their place, glammed | hurt | 1 |
| Figures of their place's own (the balloon cart, the forklift, the bicycle, the scooter) | Slottet, Bjørvika, Stortinget, Rådhuset | per pixel for their kept boxes (orders 38, 47, 48) | of their place | hurt | 1 |
| The troll | Nordmarka | five tones of hide and of stone, the spruce on its back (order 48) | stone and moss, older than the town | the boss: violet, red, pale by state | 1 |
| The plough, parked (its first row on `boss-plough`) | Gamle Oslo | the orange ramp darkened to one brown slab under two white strips of snow; a dull dark window, two black discs, a khaki blade; no fleet number, beacons, grille, tread or rod. Its awake frames beside it have all of them (order 48) | the municipality's own, under its snow | asleep it is calm: pale outline, stands in his way | 1 (order 51: redrawn) |
| The sea serpent | Gamlebyen | scales in rows, barnacles and kelp | the fjord's | the boss | 1 |
| Loki | the encore | from a rig of parts, every stage | loud | the boss | 1 |
| The heron, the sheep | Østensjøvannet, Akershus, Ekeberg | ramps | of their place, natural | stands on the heron (paint); sheep harmless, pale | 1 |
| The skilling, the bracteate, the rune stone, the feather, the shield, the pole, the bench, the flag | everywhere | ramps, turns, glints; the pole a line (as it is) | Oslo's coins, the old gold | taken: copper and amber; the bench and the sign in cyan corners | 1 |
| **The brown cheese** | everywhere | 12 x 7: a block seen a little from above (order 52): its top lit and ridged by the slicer with a thin slice curling up off it, its face, its right side in shade, the rind at its foot | a Norwegian's lunch | taken: a life | 2 to **1** (order 52; a small gain: the slice is four pixels, the block reads as one) |
| What is thrown: arrows, chips, snowballs, a nesting gull's dive | their levels | small, each its own shape | of their thrower | hurt: red outline | 1 |
| What is thrown: sling stones, bolts, pine cones, stone rings | Bygdøy, Bjørvika, Nordmarka and Ekeberg, Vigelandsparken | four to seven pixels in the lean's neon (order 52): the bolt a head two wide and four high on a threaded shank five long, its head on top as it tumbles; the stone a pebble longer than high, its facets lit; the cone longer than wide, its stalk at one end, its scales in rows; the stone rings as they were | of their thrower | hurt | 2 (the bolt reads as a bolt now; the stone and the cone have no room for more inside a two-pixel outline: said, and left, as the order allows) |
| The maze's figures (the adder, the raven, the dweller, the key, the stones) | Jernhaugen | redrawn in orders 36 to 39 | the mound's own | as the maze has them | 1 |

### The carriers (what he rides)

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| The rafts, the rowing boat (Langkaia), the ferry and the gondola (Rådhuset), Bygdøy's ferry, raft and reed boat, the trams, the chairlift, the logs and buckets, the banners and the Guard, the fountain's jets, the crane hooks and sheets | their levels | per-pixel pieces (orders 28 to 32) | of their place | rides: the paint on top, black marks where it moves | 1 |
| **Rådhuset's bells of the carillon** | Rådhuset | bronze, a little gone toward olive (order 52), each sized by its note: a rounded crown, the shoulder and sound bow's mouldings, a band of lettering too small to read, the waist flaring to the lip, lit down its left, the lip's shadow, the clapper's ball; the oak yoke with iron bands at its ends; one piece a note and a sway | the carillon is Rådhuset's | stands on the yoke (painted) | 2 to **1** (order 52) |
| Rådhuset's lift to the roof | Rådhuset | a steel plate under the paint on a cable | the window cleaners' | rides | 1 |
| **Stortinget's trains** | Stortinget | one piece a train (order 52), copied under a clip to what shows of it over the platforms, at the tunnel mouths and in the slot: a livery of the game's own (a warm grey-white body, a band of bottle green round lit windows, a green stripe and skirt), doors framed with tall lit windows, a gangway, bogies with wheels, a rounded front with a headlamp, a destination board (DEPOT for the local, EKEBERG for the express), no line's number | the T-bane's own | rides the roof (painted) | 2 to **1** (order 52) |
| The moose | Nordmarka | a 44 x 11 slab of one brown with flecks, legs as two lines each, a small head, antlers; no shoulder, no belly, no bell, no shag | the forest's own animal, natural | rides its back (painted: the top must stay flat) | 1 (order 51: redrawn) |
| Akershus's hoist | Akershus | rectangles: a plank in one brown with a light line, dotted chains, a box on the beam | the fortress's timber and iron | rides (painted) | 2 (order 51: redrawn; small, and he is busy on it) |
| Bjørvika's hoist and cages | Bjørvika | per pixel, steel | the building site | rides | 1 |
| Gamlebyen's longships (the three that bob at the quay) | Gamlebyen | rectangles: a hull bar of one brown, a plank, shields as squares in two cloths, a mast line and a yard, the stems as two-pixel strokes | the old town's harbour: the viking side of the theme | rides the deck (painted) | 1 (order 51: redrawn) |

### Every level's own set pieces

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| The T-bane's entrance, sign boards, benches, lamp posts, railings, doors, plank walls (every level) | all | the props kit and the textured set (orders 26, 28) | of each place | uses the doors and benches (cyan) | 1 |
| Langkaia: the Opera's roof, the sheds and Verkstedet, the sauna rafts and the club hut, the diving tower, the sailboat, the longship, the crane | Langkaia | per pixel where order 28 drew them; the Opera's slope and the diving tower's legs plain white | the fjord; Loki's billboard and neon saunas (order 49) | stands on roofs and decks | 1 (first script's level: left) |
| Akershus: the walls, merlons, the keep, the spire, the cannons, the well, the cellar | Akershus | the textured set's stone, kept; the spire in copper rows | the fortress | stands on walls | 1 |
| Akershus slott (the castle's buildings behind the walls) | Akershus | rectangles: white plaster as one flat white with faint course lines, windows as grey slits, a slate roof of one dark grey with dormers; beside walls of textured stone | the fortress's old palace: plaster over stone, a little older than today | behind him, not stood on | 1 (order 51: redrawn, with the stair tower) |
| Rådhuset: the brick towers, the windows, the reliefs, the clock, the lantern, the passage, the fountain | Rådhuset | brick kept in strips, windows in rows | of its place | stands on ledges | 1 |
| Rådhuset: the ferry terminal at Rådhusbrygga | Rådhuset | a green box of upright lines, two windows, a door; plain but of planks | a harbour kiosk | stands on its roof | 2 |
| **Slottet: the town houses on Karl Johan and the hotel on its corner** | Slottet | each house one piece of its own (order 52): plaster in a muted colour lit from the top left, framed windows with sills and shadows (plain, hooded, small pediments, round heads), string courses, a cornice with brackets or dentils, a roof of red tiles, slate or a mansard with dormers, brick chimneys, shops behind dark fascias with no names, two arched doorways, two oriels; the hotel the same, with its quoins, consoles under the map's balconies, its tower's clock and a dome of weathered copper | the 17 May street, honestly 19th century | behind him; some ledges are the map's | 2 to **1** (order 52; no two neighbours alike) |
| **Slottet: Stortinget, the theatre, the University** | Slottet | rectangles: a wall colour with course lines, columns, window grids repeated (order 21 drew them cheaper, the same pixels) | the 17 May street, honestly 19th century | behind him; some ledges are the map's | 2 (public buildings, not the street's houses: left by order 52, named for the next look) |
| **Slottet: the palace** | Slottet | one piece (order 52): pale yellow plaster lit from the top left, the pavilions and the middle standing forward with quoins, a rusticated ground floor on a granite plinth, windows framed with glass, glints, sills, hoods and small pediments, panels under them, band, string and main cornices with dentils, a low hipped slate roof and chimneys; the portico's six columns and the great door, the giant order over the balcony, the pediment with the flagpole on its apex; the square in front gravel with two lamp posts | the level's goal | stands on its balcony ledges | 2 to **1** (order 52) |
| **Holmenkollen: the station, the spruces, the cave, the jump's tower and inrun, the chairlift, the snow cannon, the crowd** | Holmenkollen | per pixel where orders 28 to 48 drew; since order 52 the jump's tower a steel frame (columns, girders, X-bracing over its net), a glazed room under a roof slab and railing, snow on every girder; the start hut's red planks; the inrun on a truss with braced legs on snow-capped footings, its deck as it was; the judges' box beside the landing hill | the jump is the place | rides the inrun | 2 to **1** (order 52) |
| Akerselva: the T-bane's glass, the workshop, the chimneys, the dam, the silo, the wheel, the smithy, the bridges, the flume, Vaterland's houses | Akerselva | rectangles with some lines; the wheel and the logs per pixel; the silo a white box with a window band; the flume's trestles plain | the river's old industry | stands on bridges, the flume, buckets | 2 (busy level; nothing much plainer than its neighbours) |
| Nordmarka: the spruces, Ullevålseter, the mound, the marsh, the clearing | Nordmarka | per pixel trees; the house a dark timber block under the lamp | the forest | lane, ledges | 1 |
| Stortinget: the ticket hall, the platforms, the kiosk, the boards, the tunnels, the cabinet | Stortinget | per pixel tiles, kept rock | honestly modern, quietened (order 48) | lane, ledges | 1 |
| Ekeberg: the Scream sky, Gamlebyen at its foot, the trestle, the stone gate, the quarry, the viewpoint's railing | Ekeberg | per pixel where order 28 drew; the trestle a grey girder in lines; the stone gate two grey legs | the park on the hill | rides the tram on the trestle | 2 (the trestle and the gate plain) |
| Ekeberg's sculptures (Skulpturparken: a bronze head, a steel ring, a granite block, a reclining figure, a tall figure, two heads) | Ekeberg | rectangles: the head a disc of two browns with two dark lines for eyes, the ring a circle of squares in two greys, the block in stripes, the reclining figure three boxes; none lit from the left, no face, no casting or chisel marks; beside the squirrel and the magpie drawn per pixel | the sculpture park, the level's idea | stands on their tops (painted) | 1 (order 51: redrawn) |
| Ekebergrestauranten | Ekeberg | rectangles: a white box with a grid of dark windows | the functionalist restaurant on the brow, white and square (it is plain, but flat here: no render, no frames, no terrace) | behind the viewpoint's deck | 1 (order 51: redrawn; a small gain) |
| Gamle Oslo: the wooden houses along the roofs, their slate roofs, the chimneys, the church and its tower, Kruttverket, the yellow house, the plate, the lane | Gamle Oslo | the roofs' slate per pixel (order 26); the houses' walls one colour with a line every four pixels, windows as white crosses | the old wooden town, the calm side; personal places (ADR 0014: left as they are) | walks the roofs | 2 (left: personal details are not tidied) |
| Gamle Oslo: the block among the houses | Gamle Oslo | a grey box with a grid of dark windows | the one modern block on the walk | stands on its roof | 2 (it is a plain block; ADR 0014's street, left) |
| Bygdøy: Fram's hall, Fram, Gjøa, the Kon-Tiki hall, the viking ship hall and the Oseberg ship, the storehouses, the boathouse | Bygdøy | the halls' walls in pale lines; the ships per pixel strakes; the storehouses in logs | the museums | stands on decks and beams | 2 (the halls' walls are wide pale planes, quiet by design behind ships) |
| Vigelandsparken's fountain (the basin, six giants holding up the bowl) | Vigelandsparken | rectangles: the giants as six grey bars, the bowl a grey slab, the column a bar; no figure, no bronze; beside the gate, the bridge's bronzes and the statues drawn per pixel | Vigeland's fountain, the park's own: bronze giants | stands on the bowl's rim and the column's top (painted) | 1 (order 51: redrawn) |
| Vigelandsparken: the gate, the bridge, the rose garden, the Monolith, the plateau, the Wheel of Life | Vigelandsparken | the gate per pixel (order 31); the Monolith a granite column with figures in its texture; the rose garden's hedge one dark green | the park | stands on plinths and slabs | 2 (the hedge flat; the Monolith holds at its size) |
| Korketrekkeren: Frognerseteren, the run, the spruces, the crossing, the gap, the lit trail, Midtstuen | Korketrekkeren | per pixel where orders 31 to 50 drew; the gap's sides plain; Midtstuen's shelter a roof on posts with a pale board | the sledge run | rides the run | 2 (Midtstuen plain; it is the end, seen briefly) |
| Østensjøvannet: the hide, the boardwalk, the reeds, the banks, the stones | Østensjøvannet | per pixel banks and stones; the hide in plank lines | the lake | stands on the hide, pads, the heron | 1 |
| Østensjøvannet's nest rocks (where the nesting gulls sit) | Østensjøvannet | rectangles: three grey trapezoids of one grey with a darker line every nine rows and a pale band on top; beside the bank's stones drawn per pixel with moss | rock islets in the lake | the gulls nest on them; he does not stand on them | 1 (order 51: redrawn) |
| Bjørvika: the building site (glass, slabs, girders, shafts, columns, the cranes, the hut, the container, the fence) | Bjørvika | per pixel where order 28 drew; the glass facade in a grid | honestly modern | stands on slabs and girders | 1 |
| Gamlebyen: the ruins, the church, the bishop's house, the town wall, the guard towers, the quay, the last longship | Gamlebyen | ruins in the textured set; the guard towers two grey slabs on legs | the medieval town | stands on walls and towers | 1 (the towers 2) |
| Gamlebyen's market hall | Gamlebyen | rectangles: a wall of one dark brown with a line every four pixels, a roof of one brown in steps, a dark door, and its "dragon heads" two-pixel strokes that read as sticks; 160 x 64 of nearly flat colour at the end of the town | the medieval market: tarred upright planks, a shingle roof, carved heads (the national romantic side) | stands on its eave (painted) | 1 (order 51: redrawn, with the stall) |
| The encore: the stage, the towers, the truss, the speaker stacks, the park | the encore | per pixel; sequins and bulbs (order 48) | Loki's stage, loud | stands on stacks and the floor | 1 |

## Measures

As run on the Pi on 29 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o52/bin/`; origin/main as an archive of `2f89021`
in `o52/main`, built into `o52/dist-main` and served on 5184; the branch's build in `o52/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`; origin/main's also equal to order 51's branch's).
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 264, `apps/landing` 18, `apps/viking` 557 pass, 0 fail
  (557 on origin/main: no test added). Changed tests: `alive/props.test.ts` (the kinds Slottet, Holmenkollen, Rådhuset and Stortinget must
  draw; the old flat colours of Slottet's palace, Holmenkollen's jump and Stortinget's trains in its table, `OLD`), `render/lights.test.ts`
  (Slottet: `win` gone into `palace`, `lamp alive/props` added for the square's lamps; the descriptions of `windowRow`, `townHouse`, `grand`
  and Holmenkollen's `jump` made true), `render/palette.test.ts` (the named gold near the paint is the clock hand's alone: a comment and its
  words).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Sizes** (GNU gzip of the built files, origin/main to the branch): the first script **56,023 to 56,026 bytes** (+3; its raw length the same,
  138,483: the chunks' hashed names in its preload map; "56.08 kB" as vite measures it). Nothing of this order's drawing is in it. Grown:
  Slottet's file 9,775 to 14,637 (+4,862: the palace, the town houses, the hotel), Holmenkollen's 7,192 to 8,507 (+1,315: the tower, the
  inrun, the judges' box), Stortinget's 10,621 to 11,177 (+556: the trains), Rådhuset's 6,753 to 7,178 (+425: the bells), the shared looks'
  3,423 to 3,444 (+21: the cone). Every other file within 6 bytes (its imports' hashed names), `feel`'s file +1 (the cheese).
- **Cost a frame** (`tools/glance/perf.ts` at 390 x 844 on both builds, 181 places: every walk place of Slottet, Holmenkollen, Rådhuset and
  Stortinget by day and under their skies, of Bygdøy, Bjørvika, Nordmarka and Ekeberg by day, and every place photographed in place): **no
  place draws more rectangles**; 124 of 181 draw fewer, 57 the same. Slottet 2,748 fewer at every place (the palace and the houses were drawn
  wherever he stood; the most now 4,463 where it was 7,211), Holmenkollen 3,380 fewer at every place (the inrun was a rectangle or five a
  column, the tower lines; the most now 6,925 where it was 10,305), Rådhuset 432 fewer at every place (the bells), Stortinget 83 to 1,434
  fewer where the trains are on the screen. Copies a frame: at most +12 (Rådhuset: the bells, each a piece copied where it was rectangles),
  +2 to +6 elsewhere; the shots and the cheese +0.
- **Pictures of every level** (`walkdiff.py`): the walk (every level every 22 columns at 390 x 844, by day and under its sky) from both builds,
  380 pictures (origin/main's are order 51's branch's, 29 of them taken again from origin/main's build and byte-identical): **296
  byte-identical**; the 84 that differ each where a redrawn thing stands: Slottet columns 0 to 110 (the town houses and the hotel), 198 and 220
  (the palace, the square and its lamps); Holmenkollen 176 to 220 (the kids' inrun, the tower, the hut, the inrun, the judges' box); Rådhuset 0,
  22, 110, 132, 176 and 198 (the bells); Stortinget 66 to 242 (the trains); and in fourteen levels one place each, 37 to 51 pixels (the brown
  cheese, 12 x 7, and after dusk its line round it): Akerselva 132, Akershus 44 and 66, Bjørvika 88, Bygdøy 88, Ekeberg 110, Gamlebyen 44 (its
  edge) and 66, Holmenkollen 22 and 44, Korketrekkeren 22, Langkaia 154, Gamle Oslo 132, Nordmarka 132, Østensjøvannet 0, Stortinget 22,
  Vigelandsparken 88. What is thrown flies in no walk picture (it is in the pictures in place).
- **LEVELS.html's pictures** (`tools/pictures.ts` from the branch's build): five of 23 changed and are committed: `04-slottet` (the pink house
  by Spikersuppa and the sage one beside it), and the brown cheese in `02-akershus`, `08-stortinget`, `14-ostensjovannet` and `16-gamlebyen`.
  Its words kept true: Slottet's caption said "the yellow palace front", which was Stortinget's yellow front and round hall; it says so now,
  and names the two town houses by Spikersuppa it shows. The FACTS block is unchanged (no level's geometry changed).
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o52/figures/`; origin/main's in
  `figures-before/`): 146 sheets where there were 138. **New**: `prop-bell`, `prop-grand`, `prop-inrun`, `prop-judges box`, `prop-jump tower`,
  `prop-palace`, `prop-town house`, `prop-train`. **Changed**: `carrier-radhuset` (the bells), `carrier-stortinget` (the trains),
  `pickup-cheese`, `prop-lamp old` (the square's lamps beside the old town's), `thrown-riveter`, `thrown-slinger`, `thrown-squirrel`. The
  other 131 byte-identical; in `figures.json` the new kinds and their pieces.
- **Front page**: the 28 pictures **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against
  `/tmp/shots-before-jernhaugen`, the front page built from the branch; the kit, the front page and the maze are untouched).
- **Reduced motion**: nothing new moves. Every new piece is still; the bells sway a pixel under him as before (still with reduced motion),
  the trains move as before.
- **The suite's time** (`suite.sh`, `suite3.sh`: the branch and origin/main in turn, alone, the preview servers stopped), three times
  each: the branch 281.9, 272.6 and 274.4 s; origin/main 273.3, 275.5 and 281.3 s the same hour. A mean of 276.3 s against 276.7 s; 557
  tests on both.

## For Lars to judge

- **Slottet's palace**: does it read as Slottet, its portico, balcony and pediment, with the low roof (the old drawing had a tall roof with
  dormers)? Does the flag on the pediment's apex sit right?
- **The town houses and the hotel**: Karl Johan's houses, each its own? Are the colours (pale ochre, grey, Venetian red, beige, pink, sage,
  blue-grey, sand) right for the street, or too pale beside the old strong ochre?
- **Holmenkollen's tower**: the steel frame and the glazed room at its top, the inrun's truss, the judges' box: the jump he knows?
- **The bells in bronze**: they were the brightest things at Rådhuset in gold; bronze is truer to a carillon and further from the paint's
  yellow. Better, or did the level lose a sparkle it needed?
- **The trains**: the livery (grey-white and bottle green) and the boards (DEPOT, EKEBERG): right for the game's T-bane?
- **The bolt, the stone, the cone and the cheese** at a glance on his phone: things to avoid, and a block of brown cheese with its slice?
- None of it has been seen on a real phone or at speed.

## Departures, doubts, found and not fixed

- **The hotel on the corner was redrawn with the town houses**, though item 2 named only the houses: beside its new neighbours it had become
  the plainest thing at the level's start, and he stands on its roof and balconies. Stortinget, the theatre and the University were not:
  they are public buildings, not houses, and are named at 2.
- **The palace's flagpole and flag moved 8 pixels right**, onto the axis of the balcony, the portico and the pediment (the rune and the
  bracteate are in column 229, 8 pixels left of it, as before); the flourish's flag runs up the pole there. Its roof is low and has no
  dormers, as asked ("the low roof"); the tall hipped roof with its dormers and their lit windows is gone.
- **The square's ground is gravel** from column 196 (the textured set's top band, through the level's `ground(c)`); its top is where it was
  and it is drawn as ground he walks on. The crowd stands in front of most of it.
- **The town houses abut**: each is four pixels wider, so the city no longer shows between them.
- **The palace's plinth** was first drawn with a lit top over a shadow, eight pixels over the terrace he walks; it read as a step and is drawn
  without them.
- **The trains' boards**: the local's says DEPOT, not a station's name, because the sign on platform 2 says the lower train goes to the
  depot; the express's says EKEBERG. The departure boards hanging over the platforms still show a line's number (1) with amber dashes for
  where: they are boards, not the trains, and were left.
- **The bells' gold** was a named exception near the paint's yellow (ADR 0044); bronze is not near it, and the exception is the clock hand's
  alone (ADR 0044 amended, `render/palette.test.ts`'s note changed). The bells are darker than they were: they no longer shine.
- **The props test's table** (`OLD`) has the old flat colours of Slottet's palace, Holmenkollen's jump and Stortinget's trains, which were
  scenery in rectangles and became props: their bounds are what those drawings were (the palace's cream 5 from a coin's glint, the jump's
  darkest steel 8.7 from his helmet, the trains' lit windows the kit's lamp, 7.7 from the paint), as order 51 did for the nest rocks.
- **Lights**: the palace's, the town houses', the hotel's and the jump's panes are registered only while each is on the screen (they were
  registered wherever he stood); the lights test's rows changed: `win` gone into `palace`, `lamp alive/props` added for the square's lamps,
  the descriptions of `windowRow`, `townHouse`, `grand` and `jump` made true. The tower's glazed room lights two panes in three.
- **The trains are clipped in the page only**: the tests' recorders ignore a canvas clip and see the whole piece where the page draws only
  what shows; no test's measure depends on it (the colour tests pass on the whole piece).
- **The cheese changed in every level** where it is seen (`alive/things.ts`, in feel's file), and so did the bolt, the stone and the cone
  wherever they fly: their pictures differ there.
- **The slinger's stone and the squirrel's cone are at the limit of their size**: a crack tried in the stone read as an eye and was taken
  out; neither holds more than its shape and a lit side inside a two-pixel outline.
- **Order 51's walk was used as origin/main's**: origin/main's drawing is order 51's branch's (its review touched two documents only); 29
  pictures retaken from origin/main's build were byte-identical to order 51's, so the walk was not taken twice.
- **Not checked**: anything at speed, on a real phone, or heard. The pictures at 390 x 844 and 844 x 390 are at a pixel ratio of 1 (an art
  pixel a screen pixel, more than a phone shows).
