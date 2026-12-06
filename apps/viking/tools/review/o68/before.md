# Order 68, item 1: Rådhuset, looked at as one place

Looked at on branch `next-look` before any drawing changed, from `origin/main` at `cb9177c` (order 67 merged), built and served on port
5186. Nothing here is retuned: no route, box, speed, timing, heart, coin, door, enemy placement or word. Pictures and working files in
`~/.cache/claude-scratch-larshansen/o68/` (not committed).

## How it was looked at

- **In place, as a phone opens it**: nine places along the level, by day and under the night (Rådhuset is a day level; its other sky is
  the night), at 390 x 844 and 844 x 390 through `tools/links.ts --doc` (a pixel ratio of 3, a coarse pointer, the page laid out again):
  the start at Rådhusbrygga (x 360), the island ferry at its quay (x 1170) and from the far quay (x 1560), the square and its fountain
  (x 1960), the west tower's foot and the lift (x 2560), the passage through the west tower (x 2680), the middle building's roof (x 2950),
  the clock tower's block (x 3250, its top floor) and its parapet (x 3250, the top). 36 pictures (`docs/ra68.md`, `shots/ra68/main-*`), and
  each day's and night's set side by side (`work/ra-before-day.png`, `work/ra-before-night.png`).
- **At four times**: the ferry at two steps of its crossing, the west tower's windows, the relief over the passage, the middle building's
  frieze and windows, the clock tower's windows, its top (1280 x 850 at a pixel ratio of 1, by day and at night: `shots/four/c4/main/ra-*`).
- **The drawing code** (`levels/radhuset.ts`) read beside the pictures for what each thing is drawn with: per-pixel pieces with a ramp
  (orders 28 to 53: the ferry, the gondola, the bells, the kiosk, the lamps, the railing) or rectangles in one or two tones.
- Marks as in orders 51 and 67: **1** holds beside what stands next to it in play; **2** holds, with a weakness named; **3** is the plainest
  thing where it stands, flat colour in one or two tones beside neighbours drawn with ramps and grain.

## The level's set pieces, start to end

| Where | Thing | Drawn | Mark |
|---|---|---|---|
| Start (columns 0 to 40) | The T-bane's door, the sign, the square's lamps, the quay's granite | the props kit and the textured set (orders 26, 28) | 1 |
| Start | The harbour kiosk at Rådhusbrygga, its roof the first ledge | a piece of the building parts (order 53) | 1 |
| Start | The three low bells over the promenade | bronze bells by size on their oak yokes (order 52) | 1 |
| Start | Akershus, Aker Brygge, Hovedøya across the water | far pieces (order 43) | 1 |
| The crossing (columns 76 to 95) | **The island ferry**, the roof he rides | one piece (order 28): a white hull in one tone with a seam every sixteen pixels, a red band of two rows, a saloon of seven windows in frames of one tone, a rail of posts on the roof, the funnel | 2 (the plainest thing at the crossing, between the kiosk and the bells; it reads as a ferry) |
| The square (columns 96 to 157) | The paving, the pool's bells, the scooter, the pigeons, the sparrows | the textured set; the bells and the figures per pixel | 1 |
| The square | The fountain in the pool | a basin's edge of two blocks, a bronze figure of two rectangles on a plinth, the jets | 2 (small, at the pool's middle; its figure is two bars, but the jets and the bells over the pool carry the place) |
| The west tower (columns 158 to 172) | The lift (the window cleaners' gondola) on its ropes | a steel cradle piece (order 28) | 1 |
| The west tower | The tower's brick, its lighter pilasters at the corners | the tiles' brick in courses; the pilasters flat strips | 1 (the pilasters 2: flat, but they read as the corners) |
| The west tower, the middle building, the clock tower | **The windows**, 104 of them in rows | each a grey slit of six by eleven with a mullion, in a frame of paler brick one pixel wide: three rectangles | 2, the plainest of the towers' faces (the most repeated thing in the level, and the same slit on all three faces) |
| The west tower, over the passage | **The granite relief** | a pale band in a frame, its "figures" a square for a head, a bar for a body and two bars for arms, cut in one darker tone | 3 beside the bells and the kiosk: strokes, not figures |
| The west tower | **The passage through it** (he walks through) | one dark fill of brick in shade with three lamps of three by four pixels | 2 (dark, as a passage is; nothing in it) |
| The west tower's top | Its cornice and the row of small square windows under the roof | a band of pale stone and five squares of glass in frames | 2 (high up, seen from the passage's roof) |
| The middle building (columns 173 to 196) | **The frieze** under the roof he stands on | the same pale band as the relief, nineteen tiles long, figures of strokes | 3, the longest plain thing in the level, right under where he walks |
| Between the towers | The carillon's bells, the swinging bell | bronze bells by size (orders 52, 55) | 1 |
| The clock tower (columns 197 to 208) | The face below the clock: its piers, bands and the plaque with the city's arms | kept strips of rectangles (order 20) | 2 (flush bands, so they read as wall; the plaque's arms two rectangles, too small to read as arms) |
| The clock tower | The clock and its gilded hand's tips (he rides the tips) | a cream disc with a gold rim and hour marks, the hour hand; the tips gold with the paint | 1 (the tips) and 2 (the face: flat cream, but large, bold, and it reads as a clock) |
| The clock tower's top | Its upper brick behind him, the balcony's railing, the parapet's merlons, the lantern on its corner | the brick in lines of one tone (kept strips); the kit's cast-iron bars; merlons squares lit along their top; the lantern a plaster tile drawing with its lit window and a copper roof | 1 (the railing); 2 (the brick reads as brick behind him; the merlons small; the lantern reads as the lantern) |

## Plainest beside its neighbours now

1. **The frieze along the middle building** (3): nineteen tiles of a pale band with figures of strokes, right under the roof he walks
   from the bench to the carillon, beside the bronze bells of order 52.
2. **The relief over the passage** (3): the same strokes, framed, over the passage he walks through.
3. **The towers' windows** (2): 104 grey slits in rows on three faces, the same three rectangles each; they read as windows, but they are
   the most repeated thing in the level and the flattest.
4. **The island ferry** (2): a white box with one band beside the kiosk and the bells; it reads as a ferry; the first thing he rides here.
5. **The passage** (2): one dark fill and three lamp squares, which he walks through.
6. At 2 and left: the clock's face (it reads as a clock at a phone's size, bold and large), the fountain's figure (small, in the middle of the
   pool), the clock tower's upper brick, merlons and lantern (high up, behind him, and each reads as what it is), the face's plaque, the
   pilasters, the west tower's cornice windows.

The order asked for at least the first four. The passage was done with them, as the fifth.
