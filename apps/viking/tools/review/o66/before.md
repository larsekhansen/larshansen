# Order 66, item 1: the quiet places, counted

Counted on branch `quiet-places` before any drawing changed, against `origin/main` at `2031e06` (order 65 merged). Nothing here is
retuned: no route, box, speed, timing, heart, coin, door, enemy placement or behaviour, no word. Pictures and scratch output in
`~/.cache/claude-scratch-larshansen/o66/` (not committed).

## How it was counted

With order 54 to 56's own tools, made into one the suite can run (`apps/viking/src/alive/quiet.ts`, for the tests and tools only, never
imported by the page). Along each level's scripted route a world tile column (16 art pixels) is **alive** when:

- **something there answers him**: an answer of the props kit where it stands (`alive/answers.ts`: a bird where it sits, a tuft, a branch,
  a rope, a crowd's flags, the snow his prints are in), or the level's own drawing on the street that changes with where he is
  (Østensjøvannet's mist that thins round him, Langkaia's gull on the jetty post, a bell he lands on); found as order 54's census found it,
  the street drawn with him at three places of a view and compared column by column;
- **something there lives by itself on the street**: what the street's backdrop, the invaders' scenery, the water, the flags, the
  carriers, the ledges on a beat or what is in front draw differently as the clock runs (water lapping, smoke, a flame, reeds swaying, a
  crowd's flags waving, a moose walking, a neon sign), found by drawing each path at four more steps of the clock with him far away, or a
  light lit there after dark under the level's own sky;
- **(order 66) anything else alive on the screen**: an enemy alive there at any step of the route (its box), a sheep, the troll or a boss,
  something thrown; or the level's own sky snowing (weather over all of it).

The drawing is as a browser draws it (kept pieces made once and copied, through a stand-in document whose canvases draw nothing), at views
320 x 200 laid every half a view along the route at his height, as order 54's census laid them. The far layers and the sky are left out:
they live over every level and are as far off as the sky. The **quietest stretch** is the longest run of the route's columns with none of
it; its seconds are at his walking pace (1.6 pixels a step, six columns a second) and as the scripted route takes it. **On the screen** is
the same with nothing alive within nine columns of him either side (an upright phone shows about 18 columns of the street).

The scratch scripts (`~/.cache/claude-scratch-larshansen/o66/bin/`): `quietrun.ts` (the count on a checkout, `whole` to count beneath
the snow), `alive66.ts` (every answer's columns and the first step at which the route sets it off), `table66.py` (this table),
`rank66.py` (every stretch of ten columns or more, longest first), `census.ts` and `censum.py` (order 55's census, run again for
comparison: its numbers are in `work/census-main.txt`). The suite holds the count (`alive/answers.test.ts`, item 4).

**How it differs from order 54's census** (run again on `origin/main`, `work/census-main.txt`): four more steps of the clock where the
census drew eleven, three places of him where it drew five, and an answer of the kit counted over every column it stands on, where the
census saw one only where its five places set it off (it was a floor of what answers him). At the street the two agree within two
columns at Langkaia, Akershus, Rådhuset, Slottet, Akerselva, Stortinget, Ekeberg, Gamle Oslo, Korketrekkeren, Østensjøvannet, Bjørvika
and the encore. Where an answer stands over columns the census's places missed, this count is shorter: Holmenkollen 36 (the census 48:
his prints in the path's snow), Nordmarka 23 (30: the ferns), Bygdøy 26 (31: the ropes), Gamlebyen 17 (20: the weeds). At
Vigelandsparken it is longer, 79 where the census had 52: the census's eleven steps caught the invaders' neon sign at column 195 in the
one step in 161 that it flickers, and these four do not; with the order's enemies counted the stretch there is 18 either way.

## The table

Columns are tile columns. **Answers**: each answer of the kit, grouped where several are alike, with the columns it stands over and where
the route first sets it off; and the level's own drawing that answers him, by its columns. **At the street**: order 54's measure (what
lives on the street, lights, answers). **With play**: and every enemy, sheep, troll, boss and thing thrown. **Order 66's count**: and the
level's own snow. **Screen**: the longest run of columns with nothing alive within nine columns of him.

| Level | Answers (where they stand; where the route first meets them) | At the street | With play | Order 66's count | Screen |
|---|---|---|---|---|---|
| Korketrekkeren | powder off the bank (43 to 149, 7; first met 8.5 s in, at 43); coal tits on the old fence (67 to 105, 3; first met 13.2 s in, at 64) | 40 (157 to 196) | 40 (157 to 196) | **40 (157 to 196)**, 6.7 s walking, 5.3 s on the route | 22 |
| Akershus | jackdaws on the outer wall (37 to 40; first met 9.2 s in, at 35); jackdaws on the wall by the gate (72 to 74; 14.4 s, at 70); jackdaws on the inner wall (99 to 103; 20.6 s, at 97); grass on the outer wall's walk (31 to 44; 8.5 s, at 31); grass on the wall by the gate (72 to 84; 14.6 s, at 72); grass in the ward (69 to 97; 19.4 s, at 89); grass on the inner wall's walk (98 to 122; 21.0 s, at 100); jackdaws on the wall before the keep (190 to 193; 34.4 s, at 190); grass on the wall past the turret (157 to 164; 30.9 s, at 159); grass on the wall before the keep (190 to 201; 34.6 s, at 193); grass on the wall by the keep (205 to 215; 37.6 s, at 206) | 36 (230 to 265) | 25 (165 to 189) | **25 (165 to 189)**, 4.2 s walking, 2.6 s on the route | 7 |
| Langkaia | a gull on a bollard (13 and 40, 2; first met 1.2 s in, at 12); its own drawing: 66 (the gull on the jetty post) | 23 (14 to 36) | 23 (14 to 36) | **23 (14 to 36)**, 3.8 s walking, 4.9 s on the route | 5 |
| Vigelandsparken | petals off the rose beds (114 to 134, 12; first met 23.6 s in, at 113); sparrows on the courtyard's hedge (139 to 152; 27.9 s, at 135) | 79 (153 to 231) | 18 (206 to 223) | **18 (206 to 223)**, 3.0 s walking, 3.6 s on the route | 0 |
| Rådhuset | sparrows on the lamps (12 to 66, 3; first met 1.2 s in, at 10); sparrows pecking on the promenade (19 to 28; 5.5 s, at 16); sparrows pecking by the terminal (56 to 62; 17.0 s, at 54); its own drawing: 21 | 28 (130 to 157) | 14 (161 to 174) | **14 (161 to 174)**, 2.3 s walking, 2.3 s on the route | 0 |
| Nordmarka | ferns at the trees' feet (14 to 194, 4; first met 1.6 s in, at 13) | 23 (195 to 217) | 12 (154 to 165) | **12 (154 to 165)**, 2.0 s walking, 1.8 s on the route | 1 |
| Bygdøy | the rope barriers round the ship (159 to 204; first met 46.7 s in, at 159) | 26 (51 to 76) | 12 (232 to 243) | **12 (232 to 243)**, 2.0 s walking, 2.4 s on the route | 0 |
| Bjørvika | a gull on the site fence (33 to 34; first met 4.6 s in, at 31) | 29 (4 to 32) | 12 (87 to 98) | **12 (87 to 98)**, 2.0 s walking, 2.3 s on the route | 0 |
| Ekeberg | long grass by the street (5 to 15; first met 0.1 s in, at 4); in the sculpture park (49 to 139; 12.2 s, at 50); over the quarry and up the bank (160 to 215; 44.7 s, at 160); a blackbird by the steel ring (87; 23.9 s, at 84) | 18 (216 to 233) | 11 (216 to 226) | **11 (216 to 226)**, 1.8 s walking, 1.8 s on the route | 0 |
| Østensjøvannet | reeds along the path (14 to 239, 4; first met 1.8 s in, at 14); mallards under the second hide (93 to 95; 17.5 s, at 89); its own drawing: 86 to 103, 240 to 250 (the mist round him, the sun as he walks east) | 37 (104 to 140) | 11 (130 to 140) | **11 (130 to 140)**, 1.8 s walking, 2.1 s on the route | 1 |
| Slottet | the crowd lifting its flags (0 to 211; first met 0.1 s in, at 4); pigeons on the palace square (205 to 208; 52.8 s, at 202) | 18 (212 to 229) | 10 (220 to 229) | **10 (220 to 229)**, 1.7 s walking, 2.1 s on the route | 1 |
| Gamlebyen | weeds in the park and on the ruin (28 to 91; first met 4.6 s in, at 28); its own drawing: 92 to 94, 175 to 176 | 17 (141 to 157) | 10 (12 to 21) | **10 (12 to 21)**, 1.7 s walking, 2.1 s on the route | 0 |
| Stortinget | none | 30 (4 to 33) | 8 (4 to 11) | **8 (4 to 11)**, 1.3 s walking, 1.3 s on the route | 0 |
| Akerselva | pigeons on Hjula's sills (102 to 107; first met 22.0 s in, at 99); plants on the banks (11 to 249, 3; 1.2 s, at 11) | 6 (240 to 245) | 6 (240 to 245) | **6 (240 to 245)**, 1.0 s walking, 2.0 s on the route | 0 |
| The encore | none (the show) | 4 (7 to 10) | 4 (7 to 10) | **4 (7 to 10)**, 0.7 s walking, 0.8 s on the route | 0 |
| Holmenkollen | snow off the spruces (15 to 156, 8; first met 1.6 s in, at 15); snow off the old spruce's branches (79 to 86, 2; 13.1 s, at 78); his prints in the path's snow (0 to 191; 0.1 s, at 6) | 36 (207 to 242) | 17 (226 to 242) | **0**: its own sky snows all along | 0 |
| Gamle Oslo | none of the kit (its headlamp in the lane, the Pi's light: its own) | 24 (124 to 147) | 15 (124 to 138) | **0**: its own sky snows all along | 0 |

The counts in `work/quiet66-before.json` (and every column's reason); every stretch of ten columns or more in `work/rank-before.txt`.

**On the screen nothing is quiet for long anywhere**: with nothing alive within nine columns of him either side, the longest run is 22
columns at Korketrekkeren (the gap, ridden at the sledge's speed), 7 at Akershus, 5 at Langkaia, 1 or 0 elsewhere. So every stretch
below is quiet where he is, with something alive at the screen's edge.

## The ranking: each level's quietest stretch

Each looked at in place at 390 x 844 by day and under the level's own sky (`shots/look/quiet1-390/`), and at four times round him
(`shots/look/four/`).

1. **Korketrekkeren, 40 columns (157 to 196)**: the steep bit after the crossing, the gap where the old bridge over the stream is gone,
   and the long landing, ridden on the sledge (5.3 s). Spruces either side; the stumps of the old bridge stand at the gap's two lips.
2. **Akershus, 25 (165 to 189)**: the harbour between the two piers, crossed by the cannons' shots (2.6 s): he is in the air over the
   water from pier top to pier top.
3. **Langkaia, 23 (14 to 36)**: the quay under the Opera's roof, past Runesmia and the crates to Verkstedet, between the gulls on the
   bollards at 13 and 40.
4. **Vigelandsparken, 18 (206 to 223)**: the plateau's steps down to the Wheel of Life, a skilling on every step, the ring-throwers over
   them.
5. **Rådhuset, 14 (161 to 174)**: the passage through the east tower, two tiles tall, and the roof past it to the flag.
6. **Nordmarka, 12 (154 to 165)**: the forest floor before the troll's clearing, in the dark, between trees, under his headlamp.
7. **Bygdøy, 12 (232 to 243)**: the museum's yard, on the grass between the last storehouse and the stepped gable.
8. **Bjørvika, 12 (87 to 98)**: a floor of the building site under "The hook".
9. Then Ekeberg 11 (the viewpoint's deck), Østensjøvannet 11 (the island's east end), Slottet 10 (the palace's front), Gamlebyen 10 (the
   ruins at the start), Stortinget 8 (the ticket hall), Akerselva 6, the encore 4; Holmenkollen and Gamle Oslo 0 (snow falls all along;
   beneath it 17 and 15).

Every stretch of ten columns or more, not only each level's longest, is in `work/rank-before.txt`: Korketrekkeren has three in the first
six (the gap; 106 to 138, the low branches; 236 to 255, the run-out), Akershus three in the first eight (the harbour; 235 to 258, the
keep's top; 131 to 147). The order's table is a row a level, so its ranking is of each level's quietest stretch.

## What the roadmap knew, against the count

- **Østensjøvannet's island (37 columns)**: 37 at the street still (104 to 140); with the order's enemies counted it is not quiet: three
  nesting gulls dive from their rocks and a coot walks there. Its quiet part is 11 columns at the island's east end, where the bench and
  its flag stand. Ninth by the count, not in the first eight.
- **Bygdøy, one answer**: seventh by the count (its yard). In.
- **Gamlebyen, one answer**: its quietest is 10 columns at the start, between two lamps, before the stones rise. Twelfth.
- **Stortinget, none**: its quietest is 8 columns in the ticket hall at the start. Thirteenth.

## What fits, as answers of these places (for item 2)

Small, natural and unhurried, of the place itself, a little older than today (ADR 0058's calm side), resting by the resting rule (a tile
from coins, things to take, doors' and benches' marks, enemies, checkpoints' flags and cannons; nothing behind a sign's board), and no
likeness of an enemy of the game: its pigeons, gulls, crows, owls, magpies, ducks, geese, swans, coots, cats, foxes, hedgehogs, squirrels
and hares are glammed somewhere (`look:` in the levels), so a new bird is one of none of those kinds.

- **Korketrekkeren's gap**: a dipper (fossekall, the country's own bird, a bird of fast streams that stays through the winter) on the
  stump of the old bridge at the gap's far lip, that flies off ahead of the sledge.
- **Akershus's harbour**: a pair of eiders (ærfugl, the fjord's own duck round the fortress and the islands) on the water between the
  piers, that paddle off as he flies over.
- **Langkaia's quay**: white wagtails (linerle, the bird that runs ahead along a quay's edge), that fly off as he comes down the quay;
  from feel's file, as its gulls are (the first script's level).
- **Bygdøy's yard**: a pair of fieldfares (gråtrost, the farmyard's and the lawn's thrush) on the grass by the storehouse.
- **Vigelandsparken's steps**: none fits: a skilling on every step and the ring-throwers over them; a bird there would stand by a coin or
  under a throw.
- **Rådhuset's passage**: none fits: a passage two tiles tall inside the tower, where a bird could not fly off; the roof past it holds the
  flag, a sign and the bench.
- **Nordmarka's forest floor**: none fits: in the dark only his lamp shows what is there; its owls are the invaders' (two glammed owls
  along its route); its ferns at the trees' feet answer him under the lamp.
- **Bjørvika's floor**: none fits that the site's own life (the hooks, the sheets, the welder, the gusts) and its gull on the fence do not
  already give.
