# 0047. Depth: a plane that recedes, more speeds, things that drift, something in front now and then

Decided 2026-11-16 by the planner (order 23, section 3), from what Open Surge does (the research record,
`docs/games/research/2026-11-16-reference-games.md`, and `docs/games/GRAIN.md`'s "Depth"). Carried out by the order 23
implementer. Within ADR 0036's rule (what never changes is drawn once and copied) and order 22's haze.

## Decision
- **The receding plane** (`apps/viking/src/alive/depth.ts`, `plane`): a band of water or snow from the horizon to the lane
  cut into thin strips (two pixels at the top, growing to four to nine nearer him), each a little faster than the one above
  and (water) drifting a little faster, so the band reads as a plane running away. Each strip is drawn once into a kept
  texture and copied each frame: three copies a strip, no rectangles. Drawn inside its layer's pass, so the haze and the
  night's tint go over it as over the layer. Where: the fjord of `drawFjord` (Langkaia, Akershus, Rådhuset, Bygdøy and the
  line map, through a hook the first script carries, `DEPTH.fjord`, filled by `feel`'s file), Bjørvika's fjord, the lake at
  Østensjøvannet, Holmenkollen's snowfield under the ridges and Korketrekkeren's fjord under its hills. Not Akerselva's
  river or Gamlebyen's harbour: they are in the lane, drawn by the tiles, with no water behind it to recede.
- **More speeds**: a piece of a far layer may be drawn at a speed of its own on its layer's canvas (`spedX`, within half
  a pixel of where a canvas of its own would put it). Where a level had three speeds between the sky and the lane, the rows
  it has were split, every other one a little farther and slower and drawn first: the near trees or columns at 0.3 and 0.4,
  the middle roofs or spruces at 0.16 and 0.2 (Akerselva, Nordmarka, Slottet, Vålerenga, Vigelandsparken, Stortinget,
  Ekeberg's near park). With the planes' strips every level but Ekeberg (four) and Gamlebyen (two canvases, its far layer a
  drawing of the dawn) has five speeds or more. Nothing new was drawn for it.
- **Drift**: the sky's clouds already drift, each at its own pace by its size; a sailing boat crosses the fjord's plane at
  its own pace; Bjørvika's ferry and sail and the gulls over the water were there. Smoke, far birds over every level and the
  T-bane far away were not added.
- **Something in front of him** (`alive/fore.ts`): a lamp post, a mast, a trunk, reeds, passing between him and the screen
  at 1.75 times the camera's speed, near-black and plain, 3 to 14 art pixels wide (under a tenth of the narrowest view).
  Never where the stretch it crosses ahead of him (from three and a half tiles before where it passes him to six after)
  has a jump of the route, a pit or water, an enemy's patrol or a pickup: `alive/fore.test.ts` holds it from the level's own
  data and its route. That leaves room in nine levels (one to three things each); seven have none, their skilling, jumps and
  patrols too close together. On a touch screen nothing of it is drawn over the pad's buttons. Off with reduced motion: there
  every layer goes at the camera's speed, and a thing in front would only stand in the way.

## Consequences
- Rectangles a frame: the planes replace a column a pixel of flat water (and Bjørvika's nine bands of swell a column) with
  copies: Bjørvika's most from 14,391 to 9,497 at 390 x 844. The split rows draw as many as before, the slower half spaced
  as the row was (spaced at its own speed it put a third more on the screen, up to 760 rectangles more a frame). Every
  place of every level draws fewer than before order 23: `apps/viking/tools/review/o23/perf.md`.
- Pictures can show a plane only as two moments: the strips nearer him have slid further.

## Not chosen
- A canvas per speed: five stacked canvases already cost a composition each frame.
- A shadow of the haze on each strip: the layer's own haze goes over the plane, as over the rest of the layer.

## Amended by order 43 (24 November 2026): the far view says where he is
Lars, of the game (22 November): "It's more of an ode to Oslo." Order 43 looked at every level's far view (`apps/viking/tools/review/o43/before.md`)
and found the layers this record set up (the planes, the speeds) carrying little of the place: five levels shared the same hills and far shore,
Rådhuset's harbour front showed four plain blocks on the wrong side, landmarks that were there came round two to five times a screen. Decided by
the planner's order, carried out by its implementer: **what a person who knows Oslo looks for from a place stands in its far view, roughly where
it is seen from, once.** A landmark is a far piece (`apps/viking/src/alive/far.ts`): a silhouette that can be told at phone size, painted once in
three or four tones of its material lit from the top left and copied (ADR 0036), washed by its layer's haze; about half its windows lit after dusk
(ADR 0054). It is placed by the world x it is seen from (a thing in a far layer is in the middle of the screen when the camera's middle is at its
world x, with reduced motion too), and nothing repeats within two screens. Where a level's own trees hid its far view they stand back where the
place opens (Bygdøy by the open water, Vigelandsparken round the Monolith's plateau), and where the view climbs the far layers rise with it
(`climbed`: Rådhuset's towers, Akershus's walls, Vigelandsparken's plateau). Done for Rådhuset, Akershus, Bygdøy, Vigelandsparken and Holmenkollen
(`o43/after.md`); the other levels' far views are as they were. DESIGN's "Frames, shadows and depth", item 9.

## Amended by order 44 (24 November 2026): the rest of the far view, by the places the planner gave
Order 43 left seven far views at mark 2, most because its implementer could not look a place up and would not guess. Order 44 gave the
places from the planner's own knowledge of Oslo (not looked up; they wait for Lars: `docs/games/handbook/conversations.md`) and finished
the table (`apps/viking/tools/review/o44/after.md`), by order 43's method and brush. Decided with it:
- **The jump seen from the town** is drawn as one looks up into it (its hill opens toward the town): the inrun steep, the landing hill's
  clearing fanning out under it; and the TV tower stands on the ridge above and behind it, a little to its right and clearly higher, a thin
  mast with a thick collar near its top (Vigelandsparken, Bygdøy, Slottet).
- **Where a level's walk runs the other way from the compass**, a landmark stands on the side the line map puts it (Gamle Oslo: the city and
  Ekeberg to the left, as the map has the centre and Ekeberg left of Gamle Oslo; Kampen kirke the other way).
- **Where the level's nearer layers hide the far view** they stand back once where the place's own ground opens (Østensjøvannet's bank trees
  over the long crossing, Korketrekkeren's spruces over the crossing and the gap), as order 43 opened Bygdøy's woods; and a landmark goes in
  the farthest layer where the middle one lies under the view (Kampen kirke).
- **Langkaia's own far view** is in `feel`'s file (`alive/langkaiafar.ts`), asked for through the props kit's hook, as Langkaia's props are
  (ADR 0053): its level is the first script's, whose shared far layers stay as they are.
- **No invented landmark**: Østensjøvannet's far view is its reed beds, the ridge's blocks and Østmarka's line.

## Amended by order 63 (5 December 2026): a thing in a layer stands where the layer shows it

Akerselva's trees on the bank behind the path (the near layer, every other one farther since order 23) stood each on the terrace of its
own world column; but the farther ones are drawn at 0.3 of the camera at a third further on, so on screen they were the trees of columns
a quarter of the level behind him, and from the middle terrace on they stood a terrace or two up, their trunks ending in the air (a row of
trees in the sky on an upright phone, over the town's roofs on its side; `apps/viking/tools/review/o63/walk.md`). Now each stands on the
terrace of the column where its layer shows it at the screen's middle (`u`), and none is drawn where the street under it on the screen is
a terrace lower than its own: it would stand on nothing, so it goes behind the fall's edge as the edge passes under it. A thing a layer
places by a world column takes the column of its own place in that layer.

## Amended by order 64 (5 December 2026): a thing a layer cannot stand on its own ground stands behind what hides it

Order 63 drew no bank tree at Akerselva where the street under it on the screen was a terrace lower than its own (it would stand on
nothing). But the street goes under a far layer's thing faster than the thing goes, so up a fall a tree that stood on its terrace a
moment before went from the screen between one frame and the next as the fall's edge passed under it, and some went, came and went
again within half a pixel of the camera (seven trees on an upright phone along the route, ten on its side; stepped strips while he
walks and while the camera eases: `apps/viking/tools/review/o64/after.md`). Now a tree that would, at any moment it is drawn, come over
a street a terrace lower than its own stands on that lower terrace all the while (`bankTrees` in `levels/akerselva.ts`, worked out once
for a view's width): while it is over its own terrace the terrace in front hides it, and the fall's face uncovers it as he passes. No tree
comes or goes on the screen and none stands on nothing; the frame test's walk holds both (`game/frame.test.ts`, `PLANT=pop` fails). The
trees that stood by the top of a fall stand on the bank below it. Each tree is a piece drawn once and copied (ADR 0036): the near layer
draws about thirty rectangles a tree fewer. A thing a layer places on a terrace takes a terrace it can stand on everywhere it is drawn.

## Amended by order 81 (12 December 2026): the near band is not a thing in front
Order 81 (ADR [0063](0063-depth-in-layers.md)) added a near band along the foot of the view at 1.5 times the camera, every level. The
rule above ("something in front of him only where nothing he must read is ahead") now names what it covers: what passes *between him
and the screen* (the masts, posts, trunks and reeds of `alive/fore.ts`), at most four a level, as before. The near band never crosses
the lane: it sinks under his feet's line, under what he can stand on and under the foot of anything he must read on the screen, and
never lies under the pad's buttons; the frame test's walk holds that at every screen. Order 23's view that a canvas per speed costs a
composition each frame was weighed again: the band and the mid-ground have canvases of their own (six), within the cost rule of ADR
0063 (a level's heaviest frame at most 10 % more).
