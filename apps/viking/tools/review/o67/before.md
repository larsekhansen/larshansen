# Order 67, item 1: everything drawn, marked again

Looked at on branch `plainest-again` before any drawing changed, against `origin/main` at `1ea9735` (order 66 merged). Nothing here is
retuned: no route, box, speed, timing, heart, coin, door, enemy placement or word. Pictures and working files in
`~/.cache/claude-scratch-larshansen/o67/` (not committed).

Order 51 marked everything drawn from 1 to 3 and orders 51 to 53 and 58 redrew from the top of that ranking. Fifteen rounds later the
neighbours have changed: what was a 2 beside plain things, or a 1 because nothing round it was drawn better, may be the plainest thing on
its screen now. This table marks everything again by order 51's method, against what stands next to it today.

## How it was looked at

- **The sheets**: `bun tools/figures.ts` on an archive of `origin/main` into `o67/figures-main/`: 192 sheets and `figures.json` (the map's
  and the mound's pieces of order 65 and the answers of orders 54 to 66 among them), laid out at twice their art size in montages
  (`work/mont/`: the props in three, the carriers, the enemies' first rows, the small things, the answers, the map's and the maze's).
- **Every level in place**: order 51's list (a place every 22 columns along each route, where the route first stands past that column, and
  the encore at five places: 190 places) at 390 x 844 (a pixel ratio of 1: an art pixel a screen pixel, so a set piece is whole in one
  picture) by day and under each level's own sky (a level by day at night), from origin/main's build on port 5186 (`walk/main/day`,
  `walk/main/own`, 380 pictures); each level's pictures side by side (`work/lv-<level>-day.png`) and what looked plain cropped at twice.
- **The screens between and the encore**: a page of 39 addresses (`docs/screens67.md`: the map in its states by day and at night, every
  level's card, the endings, the mound's seven levels inside the page, the encore at three places by day and under its sky) as a phone opens
  them at 390 x 844 (`tools/links.ts --doc`, `shots/screens-main-390/`).
- **The candidates at four times**: every thing that looked plain, at 1280 x 850 (four screen pixels an art pixel) by day and under its
  sky (`work/c4.tsv`, 44 pictures, `shots/four/c4/main/`). They are the "before" of item 2.
- **The drawing code** read beside the pictures for what each thing is drawn with: per-pixel pieces with a ramp (orders 23 to 66: `frame`,
  the props kit's `prop`, the building parts, the textured set, the far brush) or rectangles in one or two tones (the old style, orders 1 to
  22). A scratch count of the rectangles each drawing function of each level still draws (`bin/rcount.py` in the session's scratch)
  pointed at the old ones: Bygdøy's ships and storehouses (some 130 calls), Nordmarka's house and mound, Korketrekkeren's Frognerseteren,
  Gamlebyen's ruin, Ekeberg's houses at the start.
- What a mark means, as in order 51: **1** holds beside what stands next to it in play; **2** holds, with a weakness named; **3** is the
  plainest thing where it stands: flat colour in one or two tones, no mark of what it is made of or what it is, no light from the top left,
  beside neighbours drawn with ramps and grain.

Columns: **Drawn** (what it is drawn with today, against what is beside it in play); **Place and theme** (ADR 0058: on the calm side wood,
stone, wool, snow, water, things a little older than today; on Loki's side neon, chrome, sequins); **What he does with it** (a thing he
stands on, rides, pushes, takes or goes through says so by its drawing: ADR 0044's paint, cyan, red and pale); **51-58** (the mark the last
of orders 51, 52, 53, 57, 58, 59 and 65 gave it; a row new to the table has none); **Now**.

## The figures' sheets

| Thing | Where | Drawn | Place and theme | What he does with it | 51-58 | Now |
|---|---|---|---|---|---|---|
| Him (`him`, `maze-him`, `maze-ghost`) | everywhere | 24 colours, every frame per pixel, the knit band and rivets (order 48); his back and face in the maze (order 37) | wool and iron | the reference | 1 | 1 |
| The portraits (Loki, the hero, the raven) | the encore, the mound | 56 x 56 from parts | Loki loud, the hero and the raven calm | beside words only | 1 | 1 |
| The gulls, the crow, the magpie, the owl, the bat, the pigeon, flying and walking | most levels | ramps, beats through shapes (order 38), steady glows (order 50) | Oslo's birds, glammed | hurt: red outline | 1 | 1 |
| The rat, the track rat, the cat, the dog, the fox, the hare, the hedgehog, the squirrel | many | ramps, tails, faces; the fox in Loki's wig, the cat in his print (order 49) | Oslo's own | hurt | 1 | 1 |
| The fortress guard, the bishop's guard, the archer, the slinger | Akershus, Gamlebyen, Bygdøy | ramps; the guard's coat a block of one plum with a strap | of their place | hurt | 1 (near 2) | 1 (near 2: the coat; not redrawn, a figure he stomps, its box kept) |
| The ducks, the coot, the swan, the goose, the crab, the penguin | Akerselva, Østensjøvannet, Gamlebyen, Bygdøy | ramps | of their place | hurt | 1 | 1 |
| The statues, the ring-throwers, the Angry Boy | Vigelandsparken | ramps; the boa (order 49) | the park's idea | hurt, stone while watched | 1 | 1 (left by their idea) |
| The kid, the sledger, the riveter, the trolley, the umbrella, the hot-dog cart, the grill, the brazier, the anthill, the wasp, the salmon | their levels | ramps, wind-ups, flames; the anthill a dome of one orange with dots | of their place, glammed | hurt | 1 | 1 |
| Figures of their place's own (the balloon cart, the forklift, the bicycle, the scooter) | Slottet, Bjørvika, Stortinget, Rådhuset | per pixel (orders 38, 47, 48) | of their place | hurt | 1 | 1 |
| The troll, the plough (awake and parked), the sea serpent, Loki | the bosses | per pixel; the plough parked redrawn (order 51) | each of its side | the bosses | 1 | 1 |
| The heron, the sheep | Østensjøvannet, Akershus, Ekeberg | ramps | natural | the heron stood on (paint); sheep pale | 1 | 1 |
| The skilling, the bracteate, the rune stone, the feather, the shield, the pole, the bench, the flag, the brown cheese | everywhere | ramps, turns, glints; the cheese a block with its slice (order 52) | Oslo's coins, the old gold | taken; the bench in cyan | 1 | 1 |
| What is thrown: arrows, chips, snowballs, the dive, the bolt | their levels | small, each its own shape; the bolt a bolt (order 52) | of their thrower | hurt | 1 | 1 |
| What is thrown: the slinger's stone, the squirrel's cone, the stone rings | Bygdøy, Nordmarka, Ekeberg, Vigelandsparken | four to seven pixels inside a two-pixel outline | of their thrower | hurt | 2 | 2 (left: at the limit of their size, order 52) |
| The answers: the jackdaw, the sparrow, the coal tit, the pigeon, the blackbird, the gull, the mallards, the dipper, the eiders, the wagtail, the fieldfare; the grass, the ferns, the bank plants, the rope | their levels | per pixel letter maps in their own ramps (orders 54 to 66) | the calm side, of each place | nothing: they answer him | 1 | 1 |
| The maze's figures (the adder, the raven, the dweller, the key, the stones, the portal) and the mound's pieces (`maze-hill`, `maze-slab`) | Jernhaugen | per pixel (orders 36 to 39, 57) | the mound's own | as the maze has them | 1 | 1 |
| The map's pieces (`map-barrow`, `map-embankment`, `map-hoarding`, `map-longship`) | the line map | per pixel (order 57) | of the line | the barrow's door is used | 1 | 1 |

## The carriers (what he rides)

| Thing | Where | Drawn | Place and theme | What he does with it | 51-58 | Now |
|---|---|---|---|---|---|---|
| Langkaia's sauna rafts, pontoons and rowing boat | Langkaia | per-pixel pieces (orders 28, 40, 49) | the fjord | rides | 1 | 1 (the first script's level: left) |
| Rådhuset's ferry | Rådhuset | one piece of plates (order 28): a white hull, its band, saloon windows framed, a rail, the funnel | the harbour's | rides its roof (painted) | 1 | 2 (a white box with one band beside the bells of order 52 and the kiosk of order 53; it reads as a ferry) |
| Rådhuset's gondola (the window cleaners' lift) | Rådhuset | a steel cradle piece (order 28) on rope lines | the tower's | rides | 1 | 1 |
| **Bygdøy's ferry** | Bygdøy, the crossing from Rådhusbrygga | rectangles: nine rows of white, red and shade stepping in at the bow, a white box for a wheelhouse with three square windows, a red funnel, a rail of two lines; its wake in dashes | the little Bygdøy ferry: painted steel | rides its deck (painted), the first thing line 2 asks of him | (in the "trams and boats" row: 1) | **3** |
| **Bygdøy's balsa raft and reed boat** | Bygdøy, between the halls | rectangles: logs as eight-pixel blocks in two tones, a bamboo box under a gable, a pole, a sail of one cream with a red square; the reed boat columns of two tones, a box, a striped sail | Kon-Tiki and the reed boat outside their museum | rides them (painted) | 1 | **3** |
| The trams, the chairlift, the logs and buckets, Slottet's banners and the Guard, the fountain's jets, the crane hooks and sheets, Bjørvika's hoist and cages | their levels | per-pixel pieces (orders 28 to 32) | of their place | rides | 1 | 1 |
| Holmenkollen's lift by the tower | Holmenkollen | a grey bar on a wire beside the tower's steel frame (order 52) | the jump's | rides | (not in the table) | 2 (a bar; it is seen beside the tower's frame and reads as its lift) |
| Rådhuset's bells, Stortinget's trains, the moose, Akershus's hoist, Gamlebyen's longships | their levels | redrawn in orders 51, 52 and 58 | of their place | rides | 1 | 1 |
| Fram's and Gjøa's rocking decks, the yard's boat | Bygdøy | rectangles a segment: a lit line, the deck, its shade, the black hull's band, a rail on posts | the ships' scrubbed decks | rides (painted) | (in Bygdøy's row) | 2 (thin and moving; they go with Fram below) |

## Every level's own set pieces

| Thing | Where | Drawn | Place and theme | What he does with it | 51-58 | Now |
|---|---|---|---|---|---|---|
| The T-bane's entrance, sign boards, benches, lamp posts, railings, doors, plank walls | all | the props kit and the textured set (orders 26, 28) | of each place | the doors and benches (cyan) | 1 | 1 |
| Langkaia's own drawing | Langkaia | per pixel where order 28 drew it; the Opera's slope plain white | the fjord; Loki's billboard (order 49) | roofs and decks | 1 | 1 (the first script's level: left, ADR 0035) |
| Akershus: the walls, merlons, keep, cannons, the castle and its stair tower, the hoist and its frame | Akershus | the textured set's stone; the castle per pixel (orders 51, 63); the hoist (51, 58) | the fortress | walls | 1 | 1 |
| Akershus: the copper spire on the keep, the well in the ward | Akershus | rows of copper lit at their left and shaded at their right; the well's stones, posts and roof in rectangles | the fortress | the spire's walk is a ledge | (in the walls' row: 1) | 2 (the spire reads at its size in copper beside the stair tower's cone; the well is small) |
| Rådhuset: the brick towers, their windows, the reliefs, the clock, the lantern, the passage, the fountain | Rådhuset | brick in the textured set; the windows grey slits of three by seven in rows; the reliefs bands of grey strokes | of its place | ledges | 1 | 2 (the windows small and alike, the reliefs abstract strokes; the brick holds and they read at a phone's size as windows and friezes) |
| Rådhuset's ferry terminal | Rådhuset | one piece (order 53) | a harbour kiosk | its roof | 1 | 1 |
| Slottet: the palace, the town houses, the hotel, Stortinget, the theatre, the University | Slottet | pieces from the building parts (orders 52, 53) | 17 May | ledges | 1 | 1 |
| Holmenkollen: the jump's tower, inrun and judges' box, the chairs | Holmenkollen | per pixel (orders 32, 52) | the jump | rides the inrun | 1 | 1 |
| Holmenkollen: the station's shelter, the big spruce he climbs, the snow cave | Holmenkollen | rectangles: a slate bar with snow on posts; the spruce tiers of one green with a row of snow in each; the cave's back wall a flat blue-grey | the hill under snow | the spruce's branches are ledges; the cave a hollow he goes through | (in the row above: 2, then 1) | 2 (the spruce reads as a spruce in the level's own drawing of spruces; the cave reads as a hollow; the shelter is small) |
| Akerselva: everything but the wheel and the logs | Akerselva | pieces from the building parts (order 53) | the river's old industry | bridges, the flume | 1 | 1 |
| Nordmarka: the spruces, the marsh, the clearing | Nordmarka | per pixel trees | the forest | lane, ledges | 1 | 1 |
| Nordmarka: Ullevålseter, the mound (Jernhaugen from outside), Sognsvann's shelter | Nordmarka | rectangles: the house a timber block in lines with log ends, a turf roof in steps; the mound a bump of one green a column at a time, three grey bars, a frame of flat grey; the shelter a slate bar on posts | the forest's dark | the house's gallery a ledge; the mound's door used (cyan) | (Nordmarka's row: 1) | 2 (all three in the forest's dark, seen only in his lamp's circle; the map's barrow, the same place, was redrawn in order 57) |
| Stortinget: the halls, platforms, kiosk, boards, tunnels, trains | Stortinget | per pixel tiles and rock; the kiosk and the ticket machines red boxes in rectangles | honestly modern, quietened (order 48) | lane, ledges, the kiosk's door | 1 | 1 (the kiosk 2: plain by being a kiosk under the ground) |
| Ekeberg: the Scream sky, the trestle, the gate, the sculptures, the restaurant, the quarry, the viewpoint | Ekeberg | per pixel (orders 28, 51, 53); the quarry's benches rectangles with drill holes, cracks and a rust stain | the park on the hill | rides the tram | 1 | 1 (the quarry 2: rectangles, but with the marks of what it is) |
| **Ekeberg: the three wooden houses at the start** (by the T-bane and the tram stop) | Ekeberg | rectangles: a wall of one paint with a line every four pixels, a white bar at each end, a gable of one red, two windows as white squares round dark glass; the tram's glass shelter in lines | the old wooden houses at the hill's foot (Vaterland's, redrawn in order 53, were drawn the same way) | behind him; the T-bane's door in the first | (in Ekeberg's row: 2, then 1) | **3** |
| Gamle Oslo: the houses, the church, Kruttverket, the yellow house, the block | Gamle Oslo | the roofs' slate per pixel; walls one colour with lines | personal places | roofs | 2 | 2 (left, ADR 0014) |
| Bygdøy's halls and boathouses | Bygdøy | pieces and wall pieces (order 53) | the museums | galleries, roofs | 1 | 1 |
| **Bygdøy: the Oseberg ship on its cradle** | Bygdøy, the ship hall | rectangles: rows of two browns in bands of four, narrowing to the keel, a dark bar for the gunwale, square shields of eight pixels in two colours, its stems strings of 3 x 3 blocks in a curve, the mast a bar, the cradle three blocks | the viking ship hall's reason: the calm side's viking ship; beside the hall's vaults of order 53, and Gamlebyen's clinker longships of order 51 | walks its gunwale; the oars are its stair | (in "the ships per pixel strakes": 1) | **3** |
| **Bygdøy: Fram and Gjøa** | Bygdøy, Fram's hall | rectangles: Fram's hull rows of two blacks a column at a time, a cream band, square portholes, three masts of lines with yards, a bowsprit of blocks, FRAM as four yellow bars; Gjøa white rows over a black band | the polar ships in their hall of boards (order 53) | the foredeck and the rocking decks | 1 | **3** |
| **Bygdøy: the loft over the passage and the two storehouses** | Bygdøy, the yard | rectangles: logs as bands of two tars five pixels high with a dark line, log ends as squares, a turf roof a band with dots, the loft's shingles in rows, its dragon heads two and three pixel blocks, a door of two tones, stilts as bars | the yard's old storehouses (stabbur): tarred logs, turf, carved heads, the national romantic side | the passage under the loft; the slingers stand on the ridges | (in "the storehouses in logs": 1) | **3** |
| **Bygdøy: Rådhusbrygga's ticket kiosk at the start** | Bygdøy | rectangles: a green box with dark lines, a white band, a window, a sign of white with two bars | the kiosk at the quay where the ferry leaves (Rådhuset's own kiosk at the same quay was redrawn in order 53) | behind him | (Bygdøy's row: 1) | **3** |
| Vigelandsparken: the gate, the bridge and its bronzes, the fountain's giants, the rose beds and hedge, the plateau | Vigelandsparken | per pixel (orders 31, 51, 53); the bridge's parapet a band of granite with posts | the park | plinths and slabs | 1 | 1 |
| Vigelandsparken: the Monolith | Vigelandsparken | a granite column in rows lit at its left, its figures 3 x 3 squares with a stroke under each, the bodies under the ledges bars with a square head | the park's idea | climbs the ledges on it | 1 ("holds at its size") | 2 (it reads as the Monolith at a phone's size; its figures are squares) |
| **Vigelandsparken: the Wheel of Life** | Vigelandsparken, at the level's end round the rune | eighteen squares of five pixels in two greys round a circle, a dotted inner ring | the park's last sculpture, the rune in it | the rune inside it | (not in the table) | **3** |
| Korketrekkeren: the run, the spruces, the gap, the lit trail, Midtstuen | Korketrekkeren | per pixel (orders 31 to 53) | the sledge run | rides the run | 1 | 1 |
| **Korketrekkeren: Frognerseteren** (the log house at the top, and the sledge shed) | Korketrekkeren, the level's first screen | rectangles: its log walls bands four pixels high of two browns with a dark line, warm windows as squares with a bar, the roof eighteen rows of one shingle with a pale row every fourth, the balcony's rail bars; the props kit's dragon heads and barge board (orders 48, 50) and skis on it | Frognerseteren, the city's dragon-style log house: the national romantic side at its best | the kids stand on its balcony; its roof's top a ledge; the shed's roof stood on | (in Korketrekkeren's row: 2, then 1) | **3** |
| Østensjøvannet: the banks, stones, reeds, the nest rocks | Østensjøvannet | per pixel (orders 26, 51) | the lake | pads, the heron | 1 | 1 |
| Østensjøvannet: the two bird hides (at the start and the end) | Østensjøvannet | a box of planks in one brown with a line every few pixels, a dark slit, posts as bars | the lake's birdwatchers' hides | their roofs and decks are ledges | (in the row above: 1) | 2 (plank lines in one tone; they read as wooden hides) |
| Bjørvika: the building site, its glass facade, slabs, shafts, cranes, hut, container, fence | Bjørvika | per pixel where order 28 drew; the glass facade a navy grid | honestly modern | slabs, girders | 1 | 1 (the facade plain by being a curtain wall under construction) |
| Gamlebyen: the ruins' stones, the bishop's house, the town wall, the quay, the market hall and stall, the longships | Gamlebyen | the textured set; pieces (order 51) | the medieval town | walls, towers, decks | 1 | 1 |
| **Gamlebyen: St. Clement's ruin** (the church's broken walls behind the first stones) | Gamlebyen, its second screen | rectangles: a mass of one dark grey in two-pixel columns with a ragged top, a joint line every ten pixels, a paler block now and then; two arched windows and the gable's as dark cut-outs | the medieval church ruin, the level's name ("The ruins"), the calm side's oldest stone; beside the textured stone of the tower and the town wall | behind him; its top is no ledge | (in Gamlebyen's row: 1) | **3** |
| Gamlebyen: the guard towers on the town wall | Gamlebyen | the kit's ledges with their textured slabs, on posts of one grey | the town wall's | the archers stand on them; he does too | 1 (the towers 2) | 2 (the posts are bars; the slabs are the map's ledges and read) |
| The encore: the stage, the towers, the truss, the stacks, the crowd, the park | the encore | per pixel (orders 29, 48, 59) | Loki's stage, the calm crowd | stacks and the floor | 1 | 1 |

## The map, the mound, the cards

| Thing | 51-58 | Now | Why |
|---|---|---|---|
| The map: the fjord, the viaducts, the stations' marks and boards, the skylines, the rune stones and balls, the barrow, the embankments, the hoarding, the longship at anchor, the encore's stage | 1 | 1 | per pixel (orders 28, 41, 57) |
| The map's lanterns along the viaducts | 2 | 2 | left: order 65 looked (by day two pixels of brass, after dusk a row of lamps) |
| The mound: the hill, the floor, the walls, the doorways, the gate, the torches, the dark, the raven's place | 1 | 1 | orders 36 to 57 |
| The mound: the rotten floor's slabs | 2 | 2 | stone since order 57, its cracks first: the tell must stay the strongest thing on it |
| The mound: the sliding wall's groove, the dweller's seat, the entrance's daylight, the pit, the lanterns | 2 | 2 | left by their ideas (order 65 looked: none would read better) |
| The cards (both pages), the bar, the pad | 1 | 1 | panels in the game's grain (order 57) |

## Left by their ideas, not to be redrawn whatever their mark

The night skies, Ekeberg's Scream sky, Vigelandsparken's statues, Langkaia's own drawing and Gamle Oslo's houses (the first script; ADR
0014), Holmenkollen's grey cover, Korketrekkeren's run, the sliding wall's groove, the mound's seat, entrance, pit and lanterns (order 65
looked), the slinger's stone and the squirrel's cone (at the limit of their size).

## Ranking: the 3s and the worst 2s

From what lets its neighbours down most in play, weighing how large it is, how near him and how often it is seen:

1. **Bygdøy's Oseberg ship** (3): some 450 x 75 pixels of brown bands with square shields, the thing the ship hall is for, under his
   feet along its whole gunwale, beside the vaults order 53 drew and the clinker longships order 51 drew at Gamlebyen.
2. **Gamlebyen's St. Clement's ruin** (3): a flat dark mass 240 pixels wide behind the level's first stones, the level's name.
3. **Korketrekkeren's Frognerseteren** (3): the level's first screen, the national romantic house its carvings were added to, its walls
   still bands.
4. **Bygdøy's loft and storehouses** (3): the yard's old timber, bands of two tars, the slingers' perches.
5. **Bygdøy's Fram and Gjøa** (3): rows of two blacks under masts of lines, in the hall of boards.
6. **Ekeberg's wooden houses at the start** (3): the level's first screen, drawn as Vaterland's were before order 53.
7. **Bygdøy's ferry and the kiosk at Rådhusbrygga** (3): line 2's first screen and its first ride.
8. **Bygdøy's balsa raft and reed boat** (3): two rides, blocks and boxes.
9. **Vigelandsparken's Wheel of Life** (3): the level's last sculpture, round its rune, eighteen squares.
10. The worst 2s: Østensjøvannet's hides, Rådhuset's windows and reliefs, Rådhuset's ferry, Nordmarka's house, mound and shelter (in the
    dark), Holmenkollen's big spruce, cave and station, Gamlebyen's guard towers' posts, the Monolith, Akershus's spire and well, Stortinget's
    kiosk.

Every other row holds at 1, or at 2 left by its idea, with why in its row.
