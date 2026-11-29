# Order 51, item 1: everything drawn, looked at once for what is now the plainest

Looked at on branch `plainest-things` before any drawing changed, against `origin/main` at `69790ba` (order 50 merged). Nothing here is
retuned: no route, box, speed, timing, heart, enemy placement or word. Pictures in `~/.cache/claude-scratch-larshansen/o51/` (not committed).

## How it was looked at

- **The sheets**: `bun tools/figures.ts` on an archive of `origin/main` into `o51/figures-before/`: 129 sheets and `figures.json`, laid out
  four times size in five montages (`work/mont/`: enemies in three parts, the small things, the props, the carriers, the bosses with the
  portraits and him).
- **Every level in place**: `tools/glance/walk.ts --every=22` (a place every 22 columns along each route, where the route first stands
  past that column: 185 places) and the encore at five places, at 390 x 844 (a pixel ratio of 1: an art pixel a screen pixel, 391 x 845
  art pixels, more than a phone shows, so the whole of a set piece is in one picture), by day (`walk/main/day/`, 190 pictures) and under
  each level's own sky (`walk/main/own/`, 190; a level by day at night). Each level's pictures laid side by side, the lane's band at
  1.3 times (`work/lv/<level>.png`), and each thing that looked plain cropped at two or three times (`work/cand*.png`).
- **The drawing code** read beside the pictures, for what each thing is drawn with: per-pixel frames or pieces with a ramp
  (orders 23 to 50: `frame`, the props kit's `prop`, the textured set, the far view's brush) or rectangles in one or two tones (the
  old style, orders 1 to 22).
- What a mark means: **1** holds beside what stands next to it in play; **2** holds, with a weakness named; **3** is the plainest thing
  where it stands: flat colour in one or two tones, no mark of what it is made of or what it is, no light from the top left, beside
  neighbours drawn with ramps and grain.

Columns: **Drawn** (tones of its ramp, marks of its material and of what it is, light from the top left, against what is beside it in
play); **Place and theme** (ADR 0058: on the calm side wood, stone, wool, snow, water, things a little older than today; on Loki's side
neon, chrome, sequins); **What he does with it** (a thing he stands on, rides, pushes, takes or goes through says so by its drawing: orders
37 and 39's rules, ADR 0044's paint, cyan, red and pale); **Mark**.

## The figures' sheets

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
| **The plough, parked** (its first row on `boss-plough`) | Gamle Oslo | the orange ramp darkened to one brown slab under two white strips of snow; a dull dark window, two black discs, a khaki blade; no fleet number, beacons, grille, tread or rod. Its awake frames beside it have all of them (order 48) | the municipality's own, under its snow | asleep it is calm: pale outline, stands in his way | **3** (the awake frames 1) |
| The sea serpent | Gamlebyen | scales in rows, barnacles and kelp | the fjord's | the boss | 1 |
| Loki | the encore | from a rig of parts, every stage | loud | the boss | 1 |
| The heron, the sheep | Østensjøvannet, Akershus, Ekeberg | ramps | of their place, natural | stands on the heron (paint); sheep harmless, pale | 1 |
| The skilling, the bracteate, the rune stone, the feather, the shield, the pole, the bench, the flag | everywhere | ramps, turns, glints; the pole a line (as it is) | Oslo's coins, the old gold | taken: copper and amber; the bench and the sign in cyan corners | 1 |
| The brown cheese | everywhere | 12 x 7: a block lit on top, a slicer's grain, the rind darker; nothing says brunost but its colour | a Norwegian's lunch | taken: a life | 2 (a block; its slicer's curl would say what it is) |
| What is thrown: arrows, chips, snowballs, a nesting gull's dive | their levels | small, each its own shape | of their thrower | hurt: red outline | 1 |
| What is thrown: sling stones, bolts, pine cones, stone rings | Bygdøy, Bjørvika, Nordmarka and Ekeberg, Vigelandsparken | four to six pixels in the lean's neon: the stone a ball, the bolt a blob with no head, the cone a diamond with no scales | of their thrower | hurt | 2 (small by design, ADR 0051: their own colour tells a chip from a stone) |
| The maze's figures (the adder, the raven, the dweller, the key, the stones) | Jernhaugen | redrawn in orders 36 to 39 | the mound's own | as the maze has them | 1 |

## The carriers (what he rides)

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| The rafts, the rowing boat (Langkaia), the ferry and the gondola (Rådhuset), Bygdøy's ferry, raft and reed boat, the trams, the chairlift, the logs and buckets, the banners and the Guard, the fountain's jets, the crane hooks and sheets | their levels | per-pixel pieces (orders 28 to 32) | of their place | rides: the paint on top, black marks where it moves | 1 |
| Rådhuset's bells of the carillon | Rådhuset | rectangles: a gold bell a row at a time, lit at its left, dark at its right; an oak yoke as two bars | the carillon is Rådhuset's | stands on the yoke (painted) | 2 (it reads as a bell; shaded only in columns) |
| Rådhuset's lift to the roof | Rådhuset | a steel plate under the paint on a cable | the window cleaners' | rides | 1 |
| Stortinget's trains | Stortinget | a column at a time, clipped by the tunnels: white body, yellow-lit windows, a stripe, the line's number; flat white | the T-bane's own | rides the roof (painted) | 2 (order 28 left them: the clipping) |
| **The moose** | Nordmarka | a 44 x 11 slab of one brown with flecks, legs as two lines each, a small head, antlers; no shoulder, no belly, no bell, no shag | the forest's own animal, natural | rides its back (painted: the top must stay flat) | **3** |
| **Akershus's hoist** | Akershus | rectangles: a plank in one brown with a light line, dotted chains, a box on the beam | the fortress's timber and iron | rides (painted) | **3** |
| Bjørvika's hoist and cages | Bjørvika | per pixel, steel | the building site | rides | 1 |
| **Gamlebyen's longships** (the three that bob at the quay) | Gamlebyen | rectangles: a hull bar of one brown, a plank, shields as squares in two cloths, a mast line and a yard, the stems as two-pixel strokes | the old town's harbour: the viking side of the theme | rides the deck (painted) | **3** (the last longship at the end, by the serpent, is drawn per pixel and holds) |

## Every level's own set pieces

| Thing | Where | Drawn | Place and theme | What he does with it | Mark |
|---|---|---|---|---|---|
| The T-bane's entrance, sign boards, benches, lamp posts, railings, doors, plank walls (every level) | all | the props kit and the textured set (orders 26, 28) | of each place | uses the doors and benches (cyan) | 1 |
| Langkaia: the Opera's roof, the sheds and Verkstedet, the sauna rafts and the club hut, the diving tower, the sailboat, the longship, the crane | Langkaia | per pixel where order 28 drew them; the Opera's slope and the diving tower's legs plain white | the fjord; Loki's billboard and neon saunas (order 49) | stands on roofs and decks | 1 (first script's level: left) |
| Akershus: the walls, merlons, the keep, the spire, the cannons, the well, the cellar | Akershus | the textured set's stone, kept; the spire in copper rows | the fortress | stands on walls | 1 |
| **Akershus slott** (the castle's buildings behind the walls) | Akershus | rectangles: white plaster as one flat white with faint course lines, windows as grey slits, a slate roof of one dark grey with dormers; beside walls of textured stone | the fortress's old palace: plaster over stone, a little older than today | behind him, not stood on | **3** |
| Rådhuset: the brick towers, the windows, the reliefs, the clock, the lantern, the passage, the fountain | Rådhuset | brick kept in strips, windows in rows | of its place | stands on ledges | 1 |
| Rådhuset: the ferry terminal at Rådhusbrygga | Rådhuset | a green box of upright lines, two windows, a door; plain but of planks | a harbour kiosk | stands on its roof | 2 |
| Slottet: the town houses on Karl Johan, the Grand, Stortinget, the theatre, the university | Slottet | rectangles: a wall colour with course lines, window grids repeated, a cornice line (order 21 drew them cheaper, the same pixels) | the 17 May street, honestly 19th century | behind him; some ledges are the map's | 2 (flat walls, the windows' grids repeat: the HANDOVER's known weak spot since order 13) |
| Slottet: the palace | Slottet | rectangles: pale yellow, a rusticated floor in lines, the pediment, a slate roof; flat beside the crowd and the Guard | the level's goal | stands on its balcony ledges | 2 (flat, but it is the palace and reads so) |
| Holmenkollen: the station, the spruces, the cave, the jump's tower and inrun, the chairlift, the snow cannon, the crowd | Holmenkollen | per pixel where orders 28 to 48 drew; the jump's tower a pale grey box in lines, the inrun a grey slab on legs | the jump is the place | rides the inrun | 2 (the tower is plain; it is far behind him at the start and in front of him at the top) |
| Akerselva: the T-bane's glass, the workshop, the chimneys, the dam, the silo, the wheel, the smithy, the bridges, the flume, Vaterland's houses | Akerselva | rectangles with some lines; the wheel and the logs per pixel; the silo a white box with a window band; the flume's trestles plain | the river's old industry | stands on bridges, the flume, buckets | 2 (busy level; nothing much plainer than its neighbours) |
| Nordmarka: the spruces, Ullevålseter, the mound, the marsh, the clearing | Nordmarka | per pixel trees; the house a dark timber block under the lamp | the forest | lane, ledges | 1 |
| Stortinget: the ticket hall, the platforms, the kiosk, the boards, the tunnels, the cabinet | Stortinget | per pixel tiles, kept rock | honestly modern, quietened (order 48) | lane, ledges | 1 |
| Ekeberg: the Scream sky, Gamlebyen at its foot, the trestle, the stone gate, the quarry, the viewpoint's railing | Ekeberg | per pixel where order 28 drew; the trestle a grey girder in lines; the stone gate two grey legs | the park on the hill | rides the tram on the trestle | 2 (the trestle and the gate plain) |
| **Ekeberg's sculptures** (Skulpturparken: a bronze head, a steel ring, a granite block, a reclining figure, a tall figure, two heads) | Ekeberg | rectangles: the head a disc of two browns with two dark lines for eyes, the ring a circle of squares in two greys, the block in stripes, the reclining figure three boxes; none lit from the left, no face, no casting or chisel marks; beside the squirrel and the magpie drawn per pixel | the sculpture park, the level's idea | stands on their tops (painted) | **3** |
| **Ekebergrestauranten** | Ekeberg | rectangles: a white box with a grid of dark windows | the functionalist restaurant on the brow, white and square (it is plain, but flat here: no render, no frames, no terrace) | behind the viewpoint's deck | 2 |
| Gamle Oslo: the wooden houses along the roofs, their slate roofs, the chimneys, the church and its tower, Kruttverket, the yellow house, the plate, the lane | Gamle Oslo | the roofs' slate per pixel (order 26); the houses' walls one colour with a line every four pixels, windows as white crosses | the old wooden town, the calm side; personal places (ADR 0014: left as they are) | walks the roofs | 2 (left: personal details are not tidied) |
| Gamle Oslo: the block among the houses | Gamle Oslo | a grey box with a grid of dark windows | the one modern block on the walk | stands on its roof | 2 (it is a plain block; ADR 0014's street, left) |
| Bygdøy: Fram's hall, Fram, Gjøa, the Kon-Tiki hall, the viking ship hall and the Oseberg ship, the storehouses, the boathouse | Bygdøy | the halls' walls in pale lines; the ships per pixel strakes; the storehouses in logs | the museums | stands on decks and beams | 2 (the halls' walls are wide pale planes, quiet by design behind ships) |
| **Vigelandsparken's fountain** (the basin, six giants holding up the bowl) | Vigelandsparken | rectangles: the giants as six grey bars, the bowl a grey slab, the column a bar; no figure, no bronze; beside the gate, the bridge's bronzes and the statues drawn per pixel | Vigeland's fountain, the park's own: bronze giants | stands on the bowl's rim and the column's top (painted) | **3** |
| Vigelandsparken: the gate, the bridge, the rose garden, the Monolith, the plateau, the Wheel of Life | Vigelandsparken | the gate per pixel (order 31); the Monolith a granite column with figures in its texture; the rose garden's hedge one dark green | the park | stands on plinths and slabs | 2 (the hedge flat; the Monolith holds at its size) |
| Korketrekkeren: Frognerseteren, the run, the spruces, the crossing, the gap, the lit trail, Midtstuen | Korketrekkeren | per pixel where orders 31 to 50 drew; the gap's sides plain; Midtstuen's shelter a roof on posts with a pale board | the sledge run | rides the run | 2 (Midtstuen plain; it is the end, seen briefly) |
| Østensjøvannet: the hide, the boardwalk, the reeds, the banks, the stones | Østensjøvannet | per pixel banks and stones; the hide in plank lines | the lake | stands on the hide, pads, the heron | 1 |
| **Østensjøvannet's nest rocks** (where the nesting gulls sit) | Østensjøvannet | rectangles: three grey trapezoids of one grey with a darker line every nine rows and a pale band on top; beside the bank's stones drawn per pixel with moss | rock islets in the lake | the gulls nest on them; he does not stand on them | **3** |
| Bjørvika: the building site (glass, slabs, girders, shafts, columns, the cranes, the hut, the container, the fence) | Bjørvika | per pixel where order 28 drew; the glass facade in a grid | honestly modern | stands on slabs and girders | 1 |
| Gamlebyen: the ruins, the church, the bishop's house, the town wall, the guard towers, the quay, the last longship | Gamlebyen | ruins in the textured set; the guard towers two grey slabs on legs | the medieval town | stands on walls and towers | 1 (the towers 2) |
| **Gamlebyen's market hall** | Gamlebyen | rectangles: a wall of one dark brown with a line every four pixels, a roof of one brown in steps, a dark door, and its "dragon heads" two-pixel strokes that read as sticks; 160 x 64 of nearly flat colour at the end of the town | the medieval market: tarred upright planks, a shingle roof, carved heads (the national romantic side) | stands on its eave (painted) | **3** |
| The encore: the stage, the towers, the truss, the speaker stacks, the park | the encore | per pixel; sequins and bulbs (order 48) | Loki's stage, loud | stands on stacks and the floor | 1 |

## Ranking: the 3s and the worst 2s

From what lets its neighbours down most, in play, weighing how large it is, how near him and how often it is seen:

1. **Gamlebyen's market hall** (3): 160 x 64 pixels of nearly flat brown at the end of the old town, its dragon heads sticks; the
   national romantic side drawn worst where it should be best.
2. **Vigelandsparken's fountain** (3): the park's own giants as six grey bars, in the middle of the level, under the platforms he climbs.
3. **The moose** (3): the one animal he rides, a slab of one brown, beside the troll and the forest drawn pixel by pixel.
4. **The plough, parked** (3): the boss's first look, a dark slab, beside its own awake frames.
5. **Ekeberg's sculptures** (3): the sculpture park's idea in discs and boxes, each a thing he stands on.
6. **Gamlebyen's longships** (3): three rectangle boats he rides, in the level with the per-pixel longship at its end.
7. **Akershus slott** (3): flat white blocks between textured walls, in the middle of the climb.
8. **Akershus's hoist** (3): a plank on dotted chains in the moat.
9. **Østensjøvannet's nest rocks** (3): grey cones under three enemies.
10. Ekebergrestauranten (2), Slottet's palace (2), the brown cheese (2), what is thrown (the stone, the bolt, the cone: 2), the jump's tower
    (2), Slottet's town houses (2), the bells of the carillon (2), Stortinget's trains (2).

Left on purpose, whatever their mark: Langkaia's own drawing (the first script's level: anything there is paid by every visitor, ADR 0035),
Gamle Oslo's houses, block and yellow house (ADR 0014: personal places, not tidied), the far views (orders 43 to 46), the front page.
