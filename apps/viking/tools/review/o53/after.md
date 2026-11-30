# Order 53: the places still drawn in rectangles

Built on branch `places-in-rectangles` on 29 and 30 November 2026 (`docs/games/orders/53-the-places-in-rectangles.md`). Lars has not
played: no route, box, frame count, speed, timing, heart, enemy placement or word changed (no line of `game/story.ts` or of the maze's
`i18n.ts`; nobody real drawn or named: the theatre's two statues are plain bronze figures, nobody's likeness, with no name on them, and the
old drawing's comment that named two real people names nobody now; no shop's, works' or museum's name is written: every board's name is
blocks). The plans of 28 November were not touched. Pictures in `~/.cache/claude-scratch-larshansen/o53/shots/` (not committed); scratch
scripts in `~/.cache/claude-scratch-larshansen/o53/bin/`.

Each thing below is a piece of the props kit kept and copied while it is on the screen, unless said; it keeps its place, and every ledge,
door and top he stands on is the map's and where it was. They are built from the props kit's new **building parts**
(`alive/building.ts`: walls of plaster, brick, cut stone and concrete; framed windows, square, round-headed or an iron frame of small panes;
hoods, small pediments, arches; cornices, columns with their capitals and bases, a pediment, a balustrade; a mill chimney; a statue), so
the next building, or a level rebuilt, has them. Every colour passes the palette, props, warning and lights tests. Before and after at four
times (two builds' pictures at 1280 x 850) and in place at 390 x 844 and 844 x 390, by day and under the level's own sky (`shots/`).

## 1. Slottet's public buildings

Done (`storting`, `stortingFront`, `theatre`, `theatreFront`, `university`, `universityFront` in `levels/slottet.ts`). They were a wall
colour with course lines every four or six rows, columns as bars of two tones and one grid of windows (`windowRow`), some 300 rectangles a
frame drawn wherever he stood.

- **Stortinget** (192 x 118): yellow brick in courses (its own old yellow and its courses' shade, with a light) on a plinth of grey granite
  in courses; a band course between the floors, a granite cornice with dentils, a low slate roof over the wings; the pavilions at its ends
  stand forward, lit down their left with their shadow beside them, quoins of granite, and a window of three lights on each floor; the wings'
  main floor round-headed under granite arches, their ground floor under lintels with a keystone; **the round hall** stands forward and
  higher in five facets that turn from the light (lit, lit, the face, the face, shaded) with granite pilasters between them, a tall
  round-headed window in each over a lower one, its cornice, a balustrade on its parapet and a low dome of slate in ribs with its lantern; the
  flag on the lantern (its pole moved two pixels right, onto the hall's axis, and a pole's length higher). It ends where the town house by
  Spikersuppa begins (it stood on behind it): a light registered behind that house would have shone through it after dark.
- **The theatre** (160 x 114): pale stone (the old pale yellow gone toward stone) with quoins; a rusticated ground floor with three arched
  doors in the middle (fanlights, two leaves of oak) and round-headed windows on the wings; the middle stands forward between two pairs of
  Corinthian columns with three tall round-headed windows between them; the wings' windows under small pediments on the left and hoods on the
  right, a sunk panel under each; the cornice; balustrades on the wings' attic and the middle's attic higher, a plain sunk panel (no
  inscription) and a pediment with a round window; the stage house's slate roof behind. **Two statues** before it (`statue` in the kit):
  plain bronze figures in long coats on granite plinths, one hand on the chest, one facing each way.
- **The University** (272 x 104): a white render gone a little grey with its dressings in the trim's white; the middle a portico of six
  Ionic columns on three steps, the middle bay wider for the great door (two leaves under a hood) and a window over it, the entablature and
  the pediment over the portico; two wings of three floors (round-headed windows in the rusticated ground floor, the main floor's windows
  under small pediments and hoods in turn, the top floor's small and square), the wings' ends standing forward with quoins and wider
  pediments, a cornice with brackets and a low hipped slate roof.
- No floor's windows are one grid with the next's, nor the pavilions' with the wings'. Nothing has a ledge; no cornice has a lit top over a
  shadow that reads as one. Their panes are lit after dark while each is on the screen (`render/lights.test.ts`: `windowRow`'s row gone into
  `storting`'s, `theatre`'s and `university`'s).
- Before and after: `shots/slottet-4x.png`, `shots/slottet-night-4x.png`, `shots/slottet-inplace-*.png`.

## 2. Akerselva

Done, all of it (`levels/akerselva.ts`), and Hjula veveri behind the wheel, which the order did not name but which stood in rectangles
beside the wheel itself. The wheel and the logs are as they were. Each was drawn wherever he stood; now each is a piece while on the screen.

| Thing | Was | Now |
|---|---|---|
| The T-bane's glass at Nydalen (`nydalen`) | a pale box with mullion lines, a white slab on top | a glass hall in its steel frame: mullions lit on their left, transoms, the sky in the panes lighter toward the top and in a broad band across them, the hall's floor and two pillars behind the glass; its roof slab with its edge lit and its shadow, a foot of concrete; the station's board in blue enamel with a white field and the name in blocks |
| Myrens verksted (`verksted`) | a red box with lines, a sawtooth of grey triangles, rectangles for windows and a gate | brick in courses over a plinth of cut stone; the sawtooth roof each tooth a slope of zinc in seams rising to the north light's steep glass in iron bars; a sandstone cornice on a corbel table; arched iron windows of small panes in pairs under sandstone arches, sills; the great gate in its sandstone arch with a fanlight of radiating bars, two leaves of planks bound in iron, a wicket; the board over it (blocks, no name) |
| The chimneys (`chimney`, the kit's `chimneyStack`) | a column of brick with lines and a dark top | tapering, brick in courses lit down its left, iron bands, an iron cap and the corbelled crown black with soot, the soot run down in streaks |
| Nydalsdammen (`dam`) | blocks in four greys, stripes of moss, a box hatch | cut stone in courses, each block lit along its top and left and darker toward the foot; wet streaks and moss under the spout, moss in a few joints; the crest of dressed stone, the pond over it, an iron railing with caps and a glint; the sluice of planks bound in iron between iron posts, its crossbar, spindle and handwheel; the spout's lip; wet stones where the water lands |
| Bjølsen's silo and mill house (`bjolsen`) | three white boxes with lines, a red box under a roof drawn upside down | three concrete bins shaded as round with the lifts of their formwork, tie holes and the weather's stains running down, the splash at their feet; the headhouse with its windows; the board (blocks); the mill house in brick under a hipped roof of tiles the right way up, round-headed windows over and square ones under |
| Hjula veveri (`hjula`) | a brick box with line courses, flat arched windows | brick in courses over a plinth of cut stone, a sandstone band; round-headed iron windows of small panes under sandstone arches, the third bricked up long ago in darker brick set back, the fifth with the lamp on; the loading door of planks bound in iron with its hoist beam, rope and block; ivy up the corner; the roof's slate edge under the map's ledge; the board moved up between the floors (it hid the lower windows' heads) |
| Runesmia and its anvil (`runesmia`) | a grey box with lines, a stepped grey roof, an anvil of two rectangles | cut stone in courses, wet toward its foot; a slate roof in courses with its verges lit and shaded; the anvil (face, waist, horn) on its block of timber, a piece of its own drawn in front of the door as before; the door and its forge as they were |
| The footbridges (`footbridge`, `archBridge`) | posts and a rail as lines, legs as bars | the tailrace's: posts lit with a cap, a top rail with a glint now and then, a middle rail and a brace in each bay, legs of timber wet toward the water with a waling and braces; Nydalen's arch: planks along the ramp (its top where it was) with their joints, the stringer under them, a rail on posts, two stilts down into the pool |
| The flume (`flume`) | a brown bar with a line of water, trestles as splayed lines | a channel of wet planks in two courses bound in iron, the water in it with foam; three trestles of splayed legs lit on their left, an X between them, a tie, a cap under the channel, their feet on stones |
| Aamodt bru (`aamodt`) | two grey stone boxes, a chain as a line, hangers | towers of cut stone in courses with an arch through each (its ring of voussoirs) and a cornice and pyramid cap, an iron saddle; the chain link by link, two pixels deep; the backstays down to anchor stones either side; hangers with their clamps; a cast-iron railing of diagonals along the deck (the map's ledge) |
| Vaterland's houses (`vaterland`) | boards as lines, white windows, red roofs drawn upside down (an inverted triangle on each) | painted boards with their joints and grain on a footing of stone, white corner boards and frieze, windows of six panes framed in white with sills, gables of red tiles in courses the right way up with white barge boards, a brick chimney each; the ochre house a paler ochre (its old paint was 2.2 from a coin's gold, and a coin stands in front of it) |

Before and after: `shots/akerselva-4x-day.png`, `shots/akerselva-4x-night.png`, `shots/akerselva-inplace-*.png`.

## 3. The smaller ones

Each finished before the next, in the order written.

- **Bygdøy** (done). Fram's hall (`framHall`): its boards each a shade of its own with its joint, a streak of grain now and then, a knot,
  nails in rows where the purlins are behind, darker in the shade under the roof's edge; the A's glued beams lit on their left with a
  lamination's line and on steel shoes bolted to the floor; the glass gable in mullions and transoms, the sky in it lighter toward the top; the
  doors' head. The Kon-Tiki hall (`kontikiHall`): rendered panels lit down their left, a plinth of stone in courses, the long roof in
  standing seams, windows framed with their glass, glint, mullion, transom and sill, the band with its name in blocks. The viking ship hall
  (`shipHall`): the stone courses quieter, each vault lit toward its left and shaded toward its right with its rib shaded as round, pilasters
  with capitals and bases, tall round-headed windows deep in the wall (the reveal's shade, the glass lighter toward the top, bars, a sill),
  brass posts lit, the doorway in round-headed with its reveal and the doorway out framed. The museum's stepped gable (`gableEnd`) the same,
  with the shade under each step's ledge. Each hall's walls are a piece of their own under the ships, which stay in their kept strips (see "Departures"). **The boathouses**
  (`boathouse`, one piece each): red boards with their joints and grain on a footing of stone, white corner boards, the door to the water in
  its white frame with a clinker boat's bow coming out of the dark, the gable over the roof's ledge in boards with white barge boards and a
  window of four panes. Before and after: `shots/bygdoy-4x-day.png`, `shots/bygdoy-4x-night.png`, `shots/bygdoy-inplace-*.png`.
- **Rådhuset's ferry terminal** (done; `terminal`, `kioskFront`): a harbour kiosk of mint boards with their joints and grain on a footing of
  stone at the water, white corner boards and a fascia under the roof he stands on (the map's ledge; nothing lit of its own there), two
  windows framed in white, four panes each, with sills, the doorway in its white frame, the ticket window's board with its letters lit
  (blocks), a timetable in its case. It lights its own windows now (the kit's `pane` drew them: the lights test's `pane props` row at Rådhuset
  went into `terminal`'s).
- **Ekeberg's trestle and stone gate** (done; `trestle`, `stoneGate`): a riveted plate girder along the slope (the rail where it was, the top
  flange lit, the web with stiffeners, the bottom flange in shade) on steel legs lit down their left with rivets on their flange, an X between
  each two and a tie, each on a footing; the stone gate's two legs (16 high under the lintel he walks below) rough-hewn granite with the
  chisel's marks, the lintel's shadow across their tops and grass at their feet; the tram stop's board on its post with a shadow line.
- **Korketrekkeren's gap and Midtstuen's shelter** (done; `gap`, `midtstuen`): the gully's snow in drifts whose crusts catch the light and
  whose hollows are in the dusk's blue, two rocks showing through, the stream between rims of ice with foam, stones capped with snow, the old
  bridge's stumps of tarred timber with splintered tops, an iron strap and snow on what is left (one piece of scenery, `custom`; see
  "Departures"); Midtstuen's shelter a roof of shingle in courses on posts of tarred timber braced to its beam, a back wall of boards, the
  notice board framed in timber with notices on it (lit after dark as before), snow on the roof.
- **Vigelandsparken's rose garden** (done; `roseGarden`): each bed a piece (box edging, three bushes lit on their tops and shaded under,
  roses open and in bud in two reds); the pergola's posts and beam shaded; the courtyard's hedge clipped square in clumps of leaves lit at
  their top left, shaded toward its foot, its top uneven with growth (no flat lit band: nothing to stand on there).
- **Gamle Oslo's block, its houses and Langkaia's drawing**: left, as the order says (ADR 0014; the first script).
- Before and after of the smaller ones: `shots/smaller-4x.png`, `shots/smaller-inplace-*.png`; LEVELS.html's four changed pictures,
  `shots/levels-html-changed.png`.

## 4. The table again

Order 52's table (`../o52/after.md`) with this order's rows marked again (in bold: a mark redrawn shows both; order 52's bold is taken off).
**No 3 remains. The 2s that remain, each with why it stays**:

- What is thrown: the slinger's stone, the squirrel's cone and Vigelandsparken's stone rings (four to six pixels inside a two-pixel outline;
  their colour and shape tell them apart, ADR 0051; order 52 drew the bolt and the stone and cone to the limit of their size).
- Akershus's hoist (small, and he is busy on it while it moves; order 51 drew its chains link by link and its platform iron-bound).
- Gamle Oslo's wooden houses and the one modern block among them (ADR 0014: personal places, not tidied; the order left them).
- At 1 but near a 2, as order 51 named them: the fortress guard's coat (a block of one plum with a strap) and Gamlebyen's guard towers (two
  grey slabs on legs); Langkaia's own drawing (the first script's level: what it draws is paid by every visitor, ADR 0035).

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
| The brown cheese | everywhere | 12 x 7: a block seen a little from above (order 52): its top lit and ridged by the slicer with a thin slice curling up off it, its face, its right side in shade, the rind at its foot | a Norwegian's lunch | taken: a life | 2 to 1 (order 52; a small gain: the slice is four pixels, the block reads as one) |
| What is thrown: arrows, chips, snowballs, a nesting gull's dive | their levels | small, each its own shape | of their thrower | hurt: red outline | 1 |
| What is thrown: sling stones, bolts, pine cones, stone rings | Bygdøy, Bjørvika, Nordmarka and Ekeberg, Vigelandsparken | four to seven pixels in the lean's neon (order 52): the bolt a head two wide and four high on a threaded shank five long, its head on top as it tumbles; the stone a pebble longer than high, its facets lit; the cone longer than wide, its stalk at one end, its scales in rows; the stone rings as they were | of their thrower | hurt | 2 (the bolt reads as a bolt now; the stone and the cone have no room for more inside a two-pixel outline: said, and left, as the order allows) |
| The maze's figures (the adder, the raven, the dweller, the key, the stones) | Jernhaugen | redrawn in orders 36 to 39 | the mound's own | as the maze has them | 1 |

### The carriers (what he rides)

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| The rafts, the rowing boat (Langkaia), the ferry and the gondola (Rådhuset), Bygdøy's ferry, raft and reed boat, the trams, the chairlift, the logs and buckets, the banners and the Guard, the fountain's jets, the crane hooks and sheets | their levels | per-pixel pieces (orders 28 to 32) | of their place | rides: the paint on top, black marks where it moves | 1 |
| Rådhuset's bells of the carillon | Rådhuset | bronze, a little gone toward olive (order 52), each sized by its note: a rounded crown, the shoulder and sound bow's mouldings, a band of lettering too small to read, the waist flaring to the lip, lit down its left, the lip's shadow, the clapper's ball; the oak yoke with iron bands at its ends; one piece a note and a sway | the carillon is Rådhuset's | stands on the yoke (painted) | 2 to 1 (order 52) |
| Rådhuset's lift to the roof | Rådhuset | a steel plate under the paint on a cable | the window cleaners' | rides | 1 |
| Stortinget's trains | Stortinget | one piece a train (order 52), copied under a clip to what shows of it over the platforms, at the tunnel mouths and in the slot: a livery of the game's own (a warm grey-white body, a band of bottle green round lit windows, a green stripe and skirt), doors framed with tall lit windows, a gangway, bogies with wheels, a rounded front with a headlamp, a destination board (DEPOT for the local, EKEBERG for the express), no line's number | the T-bane's own | rides the roof (painted) | 2 to 1 (order 52) |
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
| **Rådhuset: the ferry terminal at Rådhusbrygga** | Rådhuset | one piece (order 53): a harbour kiosk of mint boards with their joints and grain on a footing of stone, white corner boards and a fascia under the roof he stands on, two windows framed in white with sills, the doorway in its frame, the ticket window's board lit, a timetable in its case | a harbour kiosk | stands on its roof (the map's ledge) | 2 to **1** (order 53) |
| Slottet: the town houses on Karl Johan and the hotel on its corner | Slottet | each house one piece of its own (order 52): plaster in a muted colour lit from the top left, framed windows with sills and shadows (plain, hooded, small pediments, round heads), string courses, a cornice with brackets or dentils, a roof of red tiles, slate or a mansard with dormers, brick chimneys, shops behind dark fascias with no names, two arched doorways, two oriels; the hotel the same, with its quoins, consoles under the map's balconies, its tower's clock and a dome of weathered copper | the 17 May street, honestly 19th century | behind him; some ledges are the map's | 2 to 1 (order 52; no two neighbours alike) |
| **Slottet: Stortinget, the theatre, the University** | Slottet | each one piece (order 53) from the kit's building parts: Stortinget's yellow brick in courses on a granite plinth, its pavilions forward with quoins and windows of three lights, the round hall forward and higher in five facets turning from the light under a balustrade and a low dome of slate with its lantern and flag; the theatre's pale stone, rusticated below with three arched doors, paired Corinthian columns, tall arched windows, small pediments and hoods on its wings, an attic with balustrades and a pediment with a round window, two plain bronze figures on plinths before it; the University's Ionic portico of six on its steps, its pediment, wings of three floors (round heads below, pediments and hoods in turn, small squares above) | the 17 May street, honestly 19th century | behind him; no ledges | 2 to **1** (order 53; no floor's windows one grid with the next's) |
| Slottet: the palace | Slottet | one piece (order 52): pale yellow plaster lit from the top left, the pavilions and the middle standing forward with quoins, a rusticated ground floor on a granite plinth, windows framed with glass, glints, sills, hoods and small pediments, panels under them, band, string and main cornices with dentils, a low hipped slate roof and chimneys; the portico's six columns and the great door, the giant order over the balcony, the pediment with the flagpole on its apex; the square in front gravel with two lamp posts | the level's goal | stands on its balcony ledges | 2 to 1 (order 52) |
| Holmenkollen: the station, the spruces, the cave, the jump's tower and inrun, the chairlift, the snow cannon, the crowd | Holmenkollen | per pixel where orders 28 to 48 drew; since order 52 the jump's tower a steel frame (columns, girders, X-bracing over its net), a glazed room under a roof slab and railing, snow on every girder; the start hut's red planks; the inrun on a truss with braced legs on snow-capped footings, its deck as it was; the judges' box beside the landing hill | the jump is the place | rides the inrun | 2 to 1 (order 52) |
| **Akerselva: the T-bane's glass, the workshop, the chimneys, the dam, the silo, the wheel, the smithy, the bridges, the flume, Vaterland's houses** | Akerselva | pieces of the props kit (order 53): Nydalen's glass hall in its steel with the sky in it; Myrens verksted's brick under a sawtooth roof of zinc and north lights, arched iron windows in pairs, the gate in its sandstone arch; the chimneys banded in iron with sooty crowns; the dam's cut stone wet and mossed under the spout, its sluice of timber and iron with its wheel; the silo's three concrete bins shaded as round with their lifts and stains, the mill house's hipped roof of tiles; Hjula veveri's brick and arched windows (one bricked up), its loading door and hoist, ivy; Runesmia's stone and slate, the anvil; the footbridges and the flume in wet timber on braced trestles; Aamodt bru's towers, chains link by link, backstays, a cast-iron railing; Vaterland's houses in painted boards under red tile gables (they stood on roofs drawn upside down). The wheel and the logs as they were | the river's old industry, the calm side | stands on bridges, the flume, buckets | 2 to **1** (order 53) |
| Nordmarka: the spruces, Ullevålseter, the mound, the marsh, the clearing | Nordmarka | per pixel trees; the house a dark timber block under the lamp | the forest | lane, ledges | 1 |
| Stortinget: the ticket hall, the platforms, the kiosk, the boards, the tunnels, the cabinet | Stortinget | per pixel tiles, kept rock | honestly modern, quietened (order 48) | lane, ledges | 1 |
| **Ekeberg: the Scream sky, Gamlebyen at its foot, the trestle, the stone gate, the quarry, the viewpoint's railing** | Ekeberg | per pixel where order 28 drew; since order 53 the trestle a riveted plate girder (flanges, web, stiffeners) on steel legs braced in an X with ties, on footings; the stone gate's legs rough-hewn granite with the chisel's marks | the park on the hill | rides the tram on the trestle | 2 to **1** (order 53) |
| Ekeberg's sculptures (Skulpturparken: a bronze head, a steel ring, a granite block, a reclining figure, a tall figure, two heads) | Ekeberg | rectangles: the head a disc of two browns with two dark lines for eyes, the ring a circle of squares in two greys, the block in stripes, the reclining figure three boxes; none lit from the left, no face, no casting or chisel marks; beside the squirrel and the magpie drawn per pixel | the sculpture park, the level's idea | stands on their tops (painted) | 1 (order 51: redrawn) |
| Ekebergrestauranten | Ekeberg | rectangles: a white box with a grid of dark windows | the functionalist restaurant on the brow, white and square (it is plain, but flat here: no render, no frames, no terrace) | behind the viewpoint's deck | 1 (order 51: redrawn; a small gain) |
| Gamle Oslo: the wooden houses along the roofs, their slate roofs, the chimneys, the church and its tower, Kruttverket, the yellow house, the plate, the lane | Gamle Oslo | the roofs' slate per pixel (order 26); the houses' walls one colour with a line every four pixels, windows as white crosses | the old wooden town, the calm side; personal places (ADR 0014: left as they are) | walks the roofs | 2 (left: personal details are not tidied) |
| Gamle Oslo: the block among the houses | Gamle Oslo | a grey box with a grid of dark windows | the one modern block on the walk | stands on its roof | 2 (it is a plain block; ADR 0014's street, left) |
| **Bygdøy: Fram's hall, Fram, Gjøa, the Kon-Tiki hall, the viking ship hall and the Oseberg ship, the storehouses, the boathouse** | Bygdøy | the ships per pixel strakes; the storehouses in logs; since order 53 Fram's hall boards each its own shade with joints, grain, knots and nails, its glued beams lit and on steel shoes, its glass gable in mullions; the Kon-Tiki hall's rendered panels, standing-seam roof, framed windows; the ship hall's vaults lit and shaded, pilasters with capitals, deep round-headed windows, the doorway's arch; the boathouses one piece each in red boards with their gable, barge boards, window and door with a bow in it | the museums | stands on decks and beams | 2 to **1** (order 53) |
| Vigelandsparken's fountain (the basin, six giants holding up the bowl) | Vigelandsparken | rectangles: the giants as six grey bars, the bowl a grey slab, the column a bar; no figure, no bronze; beside the gate, the bridge's bronzes and the statues drawn per pixel | Vigeland's fountain, the park's own: bronze giants | stands on the bowl's rim and the column's top (painted) | 1 (order 51: redrawn) |
| **Vigelandsparken: the gate, the bridge, the rose garden, the Monolith, the plateau, the Wheel of Life** | Vigelandsparken | the gate per pixel (order 31); the Monolith a granite column with figures in its texture; since order 53 the rose beds one piece each (box edging, bushes lit and shaded, roses open and in bud) and the courtyard's hedge clipped in clumps with an uneven top | the park | stands on plinths and slabs | 2 to **1** (order 53; the Monolith holds at its size) |
| **Korketrekkeren: Frognerseteren, the run, the spruces, the crossing, the gap, the lit trail, Midtstuen** | Korketrekkeren | per pixel where orders 31 to 50 drew; since order 53 the gap a gully of snow in drifts with rocks, a stream between rims of ice, stones capped with snow and the old bridge's splintered stumps with an iron strap; Midtstuen's shelter a shingled roof on braced posts of tarred timber with a back wall of boards and a framed notice board | the sledge run | rides the run | 2 to **1** (order 53) |
| Østensjøvannet: the hide, the boardwalk, the reeds, the banks, the stones | Østensjøvannet | per pixel banks and stones; the hide in plank lines | the lake | stands on the hide, pads, the heron | 1 |
| Østensjøvannet's nest rocks (where the nesting gulls sit) | Østensjøvannet | rectangles: three grey trapezoids of one grey with a darker line every nine rows and a pale band on top; beside the bank's stones drawn per pixel with moss | rock islets in the lake | the gulls nest on them; he does not stand on them | 1 (order 51: redrawn) |
| Bjørvika: the building site (glass, slabs, girders, shafts, columns, the cranes, the hut, the container, the fence) | Bjørvika | per pixel where order 28 drew; the glass facade in a grid | honestly modern | stands on slabs and girders | 1 |
| Gamlebyen: the ruins, the church, the bishop's house, the town wall, the guard towers, the quay, the last longship | Gamlebyen | ruins in the textured set; the guard towers two grey slabs on legs | the medieval town | stands on walls and towers | 1 (the towers 2) |
| Gamlebyen's market hall | Gamlebyen | rectangles: a wall of one dark brown with a line every four pixels, a roof of one brown in steps, a dark door, and its "dragon heads" two-pixel strokes that read as sticks; 160 x 64 of nearly flat colour at the end of the town | the medieval market: tarred upright planks, a shingle roof, carved heads (the national romantic side) | stands on its eave (painted) | 1 (order 51: redrawn, with the stall) |
| The encore: the stage, the towers, the truss, the speaker stacks, the park | the encore | per pixel; sequins and bulbs (order 48) | Loki's stage, loud | stands on stacks and the floor | 1 |

## Measures

As run on the Pi on 29 and 30 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o53/bin/`; origin/main as an archive of `d42f2b8`
in `o53/main` with the checkout's `node_modules` copied in, built into `o53/dist-main` and served on 5184; the branch's final build in
`o53/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`; origin/main's also equal to order 52's branch's).
  Bygdøy's taken again on the last commit (its walls out of the kept strips): byte-identical.
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 264, `apps/landing` 18, `apps/viking` 557 pass, 0 fail
  (557 on origin/main: no test added). Changed tests: `alive/props.test.ts` (the kinds Slottet, Akerselva, Bygdøy, Rådhuset, Ekeberg,
  Korketrekkeren and Vigelandsparken must draw, `EXPECTED`; Bygdøy's boathouses' old colours, `OLD`, its first props; a note at Slottet's
  and Akerselva's that their old colours were not added), `render/lights.test.ts` (Slottet: `windowRow`'s row gone into `storting`'s,
  `theatre`'s and `university`'s; Rådhuset: `pane props` gone into `terminal`'s).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Sizes** (GNU gzip of the built files, origin/main to the branch): the first script **56,026 to 56,012 bytes** (-14; raw 138,483 to 138,474:
  the chunks' hashed names and one export fewer, `windowRow`'s; a build on the way was 56,046, +20, see "Departures"). Grown: Akerselva's file
  11,015 to 14,969 (+3,954: its mills, dam, silo, smithy, bridges, flume, chain bridge and houses), Slottet's 14,617 to 17,319 (+2,702:
  Stortinget, the theatre and its statues, the University), `feel`'s file 52,325 to 54,686 (+2,361: the building parts, `rectsOf`), Bygdøy's
  11,023 to 12,825 (+1,802: the halls' texture and their pieces, the boathouses), Korketrekkeren's 7,874 to 8,694 (+820: the gully, the
  shelter), Ekeberg's 10,019 to 10,641 (+622: the trestle, the gate), Rådhuset's 7,157 to 7,680 (+523: the kiosk), Vigelandsparken's 9,006 to
  9,439 (+433: the roses, the hedge); every other file within 8 bytes (its imports' hashed names). (The files by GNU gzip of their content;
  the first script by `gzip -c` of the file, as every order has measured it.)
- **Cost a frame** (`tools/glance/perf.ts` at 390 x 844 on both builds, 221 places: every walk place of the seven levels by day and under its
  sky, and every place photographed at four times): **no place draws more than 4 rectangles more** (Midtstuen's: the snow on the shelter's roof
  and its notices, +4); 179 of 221 draw fewer, 38 the same. Akerselva 3,014 to 3,065 fewer at every place (everything it redrew was drawn
  wherever he stood; the most now 8,183 where it was 11,248), Ekeberg 1,043 fewer at every place (the trestle and the gate), Slottet 295 fewer
  at every place (the public buildings), Vigelandsparken 154 fewer, Korketrekkeren up to 142 fewer, Bygdøy up to 102 fewer (the boathouses;
  the halls' walls a piece each under the ships' strips, copies -2 to +2; measured again after that change), Rådhuset 44 to 53 fewer. Copies a frame: at most +22 (Vigelandsparken's rose beds, each a piece
  copied, where they were 6 rectangles each), +0 to +6 elsewhere.
- **Pictures of every level** (`walkdiff.py`): the walk (every level every 22 columns at 390 x 844, by day and under its sky) from both builds,
  380 pictures each: **310 byte-identical**; the 70 that differ, each where a redrawn thing stands (by day and under the sky alike): Akerselva
  columns 0 (Nydalen's glass), 22 (the dam), 44 (Myrens verksted and its chimney), 66 (the silo and mill house), 88 (Hjula's corner at the
  view's edge), 110 (Hjula, its chimney), 132 (Runesmia, the footbridge), 154 (30 pixels: the flume's end at the view's edge), 176 (Aamodt bru),
  198 (its right tower and backstay), 242 (Vaterland's houses); Bygdøy 44 and 66 (the boathouses), 88 and 110 (Fram's hall), 132 and 154 (the
  Kon-Tiki hall, the ship hall's end), 176 and 198 (the ship hall), 242 (the stepped gable); Ekeberg 0, 22 and 44 (the trestle, the gate);
  Korketrekkeren 176 (the gap) and 242 (Midtstuen); Rådhuset 22 and 44 (the terminal); Slottet 44 to 132 (Stortinget, the theatre and its
  statues, the University); Vigelandsparken 110 to 154 (the rose beds, the hedge). No other level differs anywhere.
- **LEVELS.html's pictures** (`tools/pictures.ts` from the branch's build): of the seven levels' pictures retaken, four changed and are
  committed: `04-slottet` (Stortinget), `06-akerselva` (Myrens verksted), `09-ekeberg` (the trestle) and `11-bygdoy` (the boathouse); Rådhuset's,
  Vigelandsparken's and Korketrekkeren's came out byte-identical. Its words kept true: Akerselva's caption names the brick workshop under its
  sawtooth roof, Ekeberg's the tram on its trestle. The FACTS block is unchanged (`tools/facts.ts`: no level's geometry changed).
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o53/figures/`; origin/main's in
  `figures-before/`): 170 sheets where there were 146. **New** (24): `prop-anvil`, `prop-arch bridge`, `prop-boathouse`, `prop-chain bridge`,
  `prop-chimney`, `prop-dam`, `prop-flume`, `prop-footbridge`, `prop-gate leg`, `prop-harbour kiosk`, `prop-hedge`, `prop-rose bed`,
  `prop-shelter`, `prop-silo`, `prop-smithy`, `prop-station hall`, `prop-statue`, `prop-storting`, `prop-theatre`, `prop-trestle`,
  `prop-university`, `prop-weaving mill`, `prop-wooden house`, `prop-workshop`. **Changed**: none (the other 146 byte-identical); in
  `figures.json` the new kinds and their pieces.
- **Front page**: the 28 pictures **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against
  `/tmp/shots-before-jernhaugen`, the front page built from the branch; the kit, the front page and the maze are untouched).
- **Reduced motion**: nothing new moves. Every new piece is still; the falls, the smoke, the forge and the fountain move as before.
- **The suite's time** (`suite.sh`: the branch and origin/main in turn, alone, the preview servers stopped), twice each: the branch 253.5 and 258.7 s, origin/main 271.4 and 275.9 s the same hour,
  557 tests on both: the branch is faster. Before the last change it was slower (296.5 and 283.9 s against 270.2 and 268.6 s): Bygdøy's walls
  drawn in finer columns inside kept strips, which the tests draw once a strip (see "Departures"); after it, with a prop's runs joined into
  rectangles where there is no page, the tests that walk every level got quicker (`palette.test.ts` and `props.test.ts` among them).

## For Lars to judge

- **Stortinget, the theatre and the University**: Karl Johan's public buildings as he knows them? The round hall's five facets and its low
  dome; the theatre's paired columns and pediment (no inscription); the University's portico. The two statues before the theatre are nobody:
  do they read as statues?
- **Akerselva**: the mills in red brick with arched iron windows, the sawtooth roof, the silo's concrete, the dam and its sluice, Aamodt bru's
  chains and towers: the river's old industry, calm? Vaterland's houses now have their roofs the right way up, and the ochre one is paler (it
  was near a coin's gold, with a coin in front of it).
- **Bygdøy's halls**: Fram's hall in boards with its beams, the Kon-Tiki hall, the ship hall's vaults and windows: still quiet behind the
  ships, or now too busy?
- **The smaller ones**: the ferry terminal as a harbour kiosk; the trestle's girder and braced legs under the tram; the gully at
  Korketrekkeren's gap (drifts, the stream, the old bridge's stumps); Midtstuen's shelter; the rose beds and the clipped hedge.
- None of it has been seen on a real phone or at speed.

## Departures, doubts, found and not fixed

- **Hjula veveri was redrawn with Akerselva**, though the order's list did not name it: it stood in rectangles beside the wheel, the level's
  picture, and is the river's old industry. Its board moved up between the floors (it covered the lower windows' heads); the lamp-lit window is
  the fifth (the old sixth stood under the loading door).
- **Roofs upside down**: Vaterland's three houses and Bjølsen's mill house had their widest row at the top since the level was built (an
  inverted triangle on each); they are drawn as gables and a hipped roof now. Found by looking at the outline before the shading (order 51's
  lesson about Akershus castle's roofs).
- **Stortinget is 28 pixels narrower**, 14 each side (it ends where the town house by Spikersuppa begins; it stood on behind it): a light registered behind
  that house would have shone through it after dark. Its flag moved 2 pixels right onto the hall's axis and a pole's length higher.
- **Bygdøy's halls' walls are pieces of their own, not part of their kept strips** (`wallPiece`; the ships stay in their strips, drawn over
  them): outside a browser `keptStrips` draws its whole drawing once for every strip, and with the walls' finer columns the viking suite was
  some 15 s slower than origin/main's (two runs each: 296.5 and 283.9 s against 270.2 and 268.6 s; Bygdøy's `levelPaint` 5.0 s where it was
  2.0). As pieces the tests draw them once a view (`levelPaint` 1.9 s). Where there is no page a prop's runs are now drawn joined down its
  rows into rectangles (`rectsOf` in `alive/ground.ts`). Bygdøy's 24 walk pictures and 18 pictures at four times were taken again from the
  build after it: byte-identical. Their texture is in columns and short streaks (boards, grain, joints), drawn as rectangles.
- **Korketrekkeren's gully is scenery, not a prop** (`custom` from the textured set's module and `drawProp`, one piece copied): its snow is the
  slope's own, as near the calm outline's pale as the slope always was, and the props test's bounds are for things. Its first draft's crusts in
  rows read as chevron wallpaper; they are broken now.
- **The props test's table**: Slottet's and Akerselva's old flat colours were not added (their new props keep inside the stricter bounds;
  adding Slottet's let a colour come to 7.3 from the paint's teal where it was 10). Bygdøy's boathouses' old colours were added (its first
  props). Two palette names only the first script used (`METAL.pipeShine`, `PLANTS.hedgeEdge`) were first used in lazy files and made the
  first script export one more name (20 bytes); the colours are mixed in the levels now.
- **Rådhuset's terminal lights its own windows**: the kit's `pane` drew and lit them; the lights test's `pane props` row at Rådhuset went into
  `terminal`'s.
- **The stone gate's legs are 16 pixels tall** (under a lintel of the map's tiles, which the textured set draws): there is room only for the
  stone's lit face, its chisel marks and the lintel's shadow.
- **Not checked**: anything at speed, on a real phone, or heard. The pictures at 390 x 844 and 844 x 390 are at a pixel ratio of 1.
