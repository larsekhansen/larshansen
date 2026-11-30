# Order 54, item 1: what answers him, and what lives by itself, level by level

Looked at on branch `what-answers-him` before any drawing changed, against `origin/main` at `103962b` (order 53 merged). Nothing here
is retuned: no route, box, speed, timing, heart, enemy placement or word. Pictures and scratch output in
`~/.cache/claude-scratch-larshansen/o54/` (not committed).

## How it was looked at

- **The walk, still**: every level every 22 columns along its route and the encore at five places, at 390 x 844, by day and under its
  own sky, from origin/main's build (`walk/main/day/`, `walk/main/own/`, 190 pictures each; order 51's place lists), laid side by side
  for the stretches named below (`work/*.png`).
- **The walk, moving** (a still picture cannot show motion, and a headless browser here runs no frames): `bin/census.ts` draws every
  level as the page does, in a browser's way (kept pieces copied), at views 320 x 200 laid every half a view along the scripted route
  at his height. Each drawing path (the sky, the far, middle and near layers, the street's backdrop, the invaders' scenery, the water,
  the tiles, what is in front, the flags, the carriers) is recorded with a fingerprint per tile column of the world:
  - **Lives by itself**: him far away, the clock run over 240 steps without reduced motion; a column whose drawing changes lives. Then
    the same with reduced motion: what still changes.
  - **Answers him**: the clock held, him put at five places of the view at the route's height (walked up to each over six steps, so a
    drawing with a memory of its own sees him come) and far away; a column of the street's paths whose drawing changes with where he is
    answers him (the far layers read his place for their parallax, so they are left out).
  - Where a column changes, a second pass names the functions that drew differently there (from the stack).
  - **Lights after dark** at the street (the backdrop, the invaders' scenery, the tiles, what is in front, under the level's own sky when
    it is not the day's) are counted as living, as the order lists them.
  - **The longest stretch** is the longest run of columns of the walk (from where the route starts to where it ends) where nothing at
    the street lives (water, flags, carriers, smoke, a flame, a bird, people), no light is lit after dark, and nothing answers him.
    The sky, the far layers' gulls and the fjord's drifting planes live over every level that has them and are named, not counted:
    they are as far off as the sky.
- **The answers to events** (`render/feel.ts`, order 19, ADR 0040) are the same in every level and are listed once below; each level's
  row names only what is its own. The code was read for every place a level's drawing reads where he is (`v.him`) and every event of
  its own a sound or a picture answers.

The census's numbers are in `work/census-main.json` and `work/census-main.txt` (`bin/censum.py`).

## What answers him in every level (`render/feel.ts`)

Dust when he turns at speed and when he lands, a thud and a jolt after a fall of more than three tiles, the dash's streak, the feather's
trail; a skilling's copper ring, the cheese and the bracteate rising, the header's counts swelling; a stomp's glitter and the glamour
breaking into the invader's natural self, a dud stomp's spark; a hit's red flash and hold; a splash in the water's colours where he went
in, dust off a pit's edge, a ring closing on him where he is put back; a flag's tick, a bench's ring and tick; the "!" over what turns
on him, the edge arrow; the rune stone's breathing ring of light when he is near it, the ring of daylight when he takes it; doors' and
benches' cyan corners. Each with its sound (`VOICES`, `SOUND_OF`). These answer the rules' events, the same everywhere: none of them is
of a place.

## The table

What answers him is of the place, beyond the events above; what lives is what moves or is lit by itself at arm's length. Columns are
tile columns (16 art pixels). **Fits** is against ADR 0058 (the calm side small, natural, unhurried; Loki's side loud).

A mark: **1** something of the place answers him (beyond its mechanics) and nothing at arm's length is quiet for long; **2** one of the
two is missing (it answers only through its mechanics, or a long stretch is quiet); **3** neither: nothing of the place answers him,
and a long stretch (60 columns or more) has nothing living at arm's length.

| Level | What answers him there now (where in the code) | What lives by itself (columns) | Longest quiet stretch | Fits | Mark |
|---|---|---|---|---|---|
| Langkaia (day) | the gull on the jetty's last post flies off when he comes within 56 px (`perchedGull`, `levels/langkaia.ts`: rectangles, a bird of five pixels); the rowing boat and rafts carry him | the water lapping at the quays (62 to 221), the sauna rafts bobbing and their stoves' smoke (69 to 193), the club hut's smoke, the 3D printer in Verkstedet's window (36), the mooring rope's slack (237 to 244), far gulls, the fjord's planes, LOKI's neon (181) | 31 (5 to 35: the Opera's roof) | calm and of the fjord; the billboard is Loki's | 1 (the first script's level: left by rule) |
| Akershus (day) | none of its own: the cannons take him in and fire him, the hoist carries him (mechanics, with their sounds) | the fire baskets' flames in the keep (218, 229), the hoist (148 to 150), the water at the start (0 to 4), far gulls, the fjord | **125** (7 to 131: the outer wall, the gate, the long wall walk, the castle's buildings, the tower) | the fortress is all stone and nothing on it lives: no bird on a merlon, no grass that stirs | **3** |
| Rådhuset (day) | a bell he lands on rings its note and glows (`ev.bell`, `bellShape(on)`, `levels/radhuset.ts`), the swinging bell too; the lift's ding-dong (`feel`) | the fountain (125), the water (76 to 128), the ferry and the gondola (74 to 97), the bells and the clock's hand on their beats (158 to 206), far gulls | 70 (4 to 73: the square and the towers' foot) | the square is empty: Rådhusplassen without a bird | 2 |
| Slottet (17 May) | the bass drums boom and throw him (`ev.drum`); the banners carry him | the crowd's hand flags waving (0 to 196), flags flying on the buildings, the banners and the school's banner, Spikersuppa's water, birds over the town | 18 (212 to 229: the palace square) | the 17 May street, busy as it is; the crowd does not see him | 2 |
| Holmenkollen (winter day) | none of its own: the chairlift's ding-dong (`feel`), the inrun draws him on (mechanics) | the flag on the jump's tower (210), the lift cage (139 to 150) | **134** (5 to 138: the station, the steps, the spruces along the path, the snow cannon, the slope to the chairlift) | snow and spruces, calm, but nothing in them answers: the snow on the branches never falls, he leaves no mark in it | **3** |
| Akerselva (day) | none of its own: the falls push him, the logs and buckets carry him (mechanics) | the river behind the mills, the falls' foam, the wheel and its buckets, the chimneys' smoke, the reeds swaying, the logs (8 to 239) | 6 (240 to 245) | the river's old industry, alive | 2 |
| Nordmarka (twilight) | his headlamp lights the forest the way he faces (`render/night.ts`); the troll wakes as he comes | Ullevålseter's chimney smoke (130), the lamp guttering, the moose's walk (86 to 104), its two lit windows | 87 (131 to 217: the forest past Ullevålseter to the troll's clearing) | the dark is its idea; under the lamp the forest floor is bare, nothing of the forest stirs as he passes | 2 |
| Stortinget (day) | none of its own: the escalators and the walkway carry him, the trains ding-dong (`feel`) | the escalators' steps (34 to 60), the trains on their timetable (53 to 275), the platform boards counting down (74 to 77, 167 to 170) | 30 (4 to 33: the ticket hall) | honestly modern, quietened; a station's life is its trains | 2 |
| Ekeberg (evening) | none of its own but the sheep that bleat when he bounces off them (`ev.bleat`) | the gusts' leaves (57 to 246), the tram on its trestle (0 to 48), the fjord's glints, the town's lights below | 32 (159 to 190: the quarry's top) | the park on the hill, the Scream's sky | 2 |
| Gamle Oslo (winter night) | his headlamp in the lane behind the church (`drawNightKept`); the Pi's light turns green at the rune | the chimneys' smoke, Kruttverket's window, the washing on the line, the tram, lit windows all along (12 to 210) | 24 (124 to 147) | the old wooden east side at night, lived in | 1 |
| Bygdøy (day) | none of its own: the decks rock under him, the bundles glug as they sink (`feel`), the ferry and rafts carry him | the water at the piers (12 to 225), the ferry, the balsa raft and the reed boat (10 to 148), the oars' bank (77 to 108, 215 to 224), far gulls, the fjord | **62** (153 to 214: Fram's hall, the Kon-Tiki hall, the ship hall) | the museums' halls and boathouses, calm; nothing on their roofs or at their water answers | **3** |
| Vigelandsparken (day) | none of its own: the statues walk while his back is turned and grind as they wake (`feel`, the statues' rules) | the fountain's jets (87 to 102), the pond (56 to 103), the loose slab on the boy's beat (56 to 59), the Wheel's step (232 to 235) | **91** (104 to 194: the rose garden, the courtyard's hedge, the Monolith's plateau) | the park in summer, but its roses and lawns stand like stone | **3** |
| Korketrekkeren (evening) | none of its own: he rides the sledge (its speed lines are his), the crossing's barrier and lights (mechanics) | the lit trail's lanterns (197 to 234), the crossing's lights (153 to 156), the far fjord's planes | **124** (29 to 152: the run from Frognerseteren down through the forest to the crossing) | spruces heavy with snow over the run, and not a flake falls as the sledge goes by | **3** |
| Østensjøvannet (twilight) | the mist thins round him and closes behind (`mist`), the sun rises as he walks toward the east (`sunrise`, `sunUp`, `levels/ostensjovannet.ts`); the swans hiss and come, the pads glug, the heron flies off (`feel`) | the reeds swaying (14 to 238), the water (18 to 196), the mist drifting, the ridge's lit windows | 37 (104 to 140) | the lake at dawn, calm | 1 |
| Bjørvika (evening) | none of its own: the hooks clunk and ding-dong (`feel`), the hoist | the hooks, the hoist and the sheets on their beats (34 to 239), the gusts' dust (139 to 256), the welder's sparks, the cranes' and the site's lights | 30 (4 to 33) | honestly modern, a building site, busy | 2 |
| Gamlebyen (night) | the ruins' stones rise as he comes, two walls close behind him with dust and a tremble (`closing`), a tower builds itself under him, the bishop's guards wake (ADR 0028, the level's rules) | the torches' light, the water mirror and the harbour (99 to 272), the longships bobbing (223 to 234), the last longship (261 to 271) | 60 (32 to 91: the ruins before the water mirror) | the medieval town at night; its answers are its mechanics, the ruins' grass and the torches stand still | 2 |
| The encore (evening) | the show starts as he comes onto the stage (the lights come up, the ball turns), Loki's every move | the stage's bulbs and neon, the water mirror | 4 (7 to 10) | Loki's stage, loud | 1 |

With reduced motion the same things live but held still: the carriers, ledges and timetables move as the world does (they are the play),
Ekeberg's gusts' leaves, Bjørvika's gusts and the welder's sparks, Akerselva's wheel, the boards counting down and the loose slab come
with their beats, held in place (`render/reduced.test.ts`'s `MOVES`); every flame, ripple, sway and flag is held (`view.reduced`).

## The ranking (the poorest first)

1. **Holmenkollen** (3; 134 quiet columns): snow and spruces all along, and nothing in them answers.
2. **Akershus** (3; 125): stone walls with nothing on them.
3. **Korketrekkeren** (3; 124): the run through snow-laden spruces, nothing falls.
4. **Vigelandsparken** (3; 91): the rose garden and lawns stand still.
5. **Bygdøy** (3; 62): the halls, the boathouses and their water.
6. **Nordmarka** (2; 87): the forest floor under the lamp.
7. **Rådhuset** (2; 70): the empty square.
8. **Gamlebyen** (2; 60): the ruins' grass and the torches.
9. Then Ekeberg (2; 32), Stortinget (2; 30), Bjørvika (2; 30), Slottet (2; 18), Akerselva (2; 6); and at 1 Gamle Oslo, Østensjøvannet,
   the encore and Langkaia (the first script's level, left by the order's rule: whatever it draws costs every visitor).

## What fits, as answers of these places (for item 2)

Small, natural and unhurried, of the place itself, and nothing that could be read as a danger, a thing to take or a tell:

- Snow that falls from a spruce's laden branch when he passes under it or lands near (Holmenkollen, Korketrekkeren); his footprints in
  fresh snow (Holmenkollen).
- Small birds that lift off a wall, a roof or a hedge when he comes near or lands near, and come back once he has gone (jackdaws on
  Akershus's merlons; sparrows in Vigelandsparken's hedge; gulls on Bygdøy's roofs; on Rådhusplassen).
- Grass, ferns or weeds that bend aside as he walks through and spring back (Akershus's courtyard, Nordmarka's forest floor, Gamlebyen's
  ruins), roses that drop a petal (Vigelandsparken).
- Not taken, with why: a window or lamp that warms as he passes after dark (a light that changes with where he is would need every
  light's census and colour rules again, ADR 0054, and could read as a thing to use); a flag that stirs with his dash (the level flags
  are the checkpoints', which already answer him by their tick); a bell that swings more (Rådhuset's bells already ring and glow).
- No sound: no sound of these families exists (wings, snow, leaves, grass), and the order adds none.
