# The colour script

What colour and light each place of Vikingfjorden has, and how they move along each line toward its end and the encore, planned the
way a film's colour script is: each place against its neighbours, each line as one shape (order 82, G33, ADR 0064). The levels were
coloured one by one until order 82; this page is the plan they are now held to. When a level changes its sky, or a new level comes,
change this page in the same change (the last section says how).

The words: a level's **hour** is the kit's phase it is drawn under (`day`, `evening`, `twilight`, `night`: the tint over everything but
the sky, the dark line after dusk and the lights, ADR 0054, follow from it and nothing else). Its **sky** is what is drawn over the hour:
the kit's (`pixelkit/sky.ts`) or, since order 82, its own (`LevelDef.looks`, `alive/heavens.ts`): the same hour in the place's colours
and weather. A **sky family** is one sky as seen: the kit's sky of an hour is one family; each place's own sky is a family of its own.
Its **key colours** are the dominant colours a player sees in a picture of its start and its middle, by layer (`tools/glance/strip.py`):
the sky, what is far (the far layers and the mid-ground), the street (what he runs on and what stands right behind it), and the light
(the brightest twentieth of the picture).

## Each level

Line 1, LARS HANSEN: one day in the city, from the harbour's own hour through a morning, a wet forenoon, a holiday noon, a winter day
on the hill and an afternoon by the river, into a summer night in the forest, under the city, a burning evening, and home through a
winter night.

| # | Level | Hour and weather | Sky (own, or the kit's) | Mood |
|---|---|---|---|---|
| 1 | Langkaia | the player's own (`sky: null`): Oslo's real hour | the kit's of that hour | the harbour as it is right now |
| 2 | Akershus | day: a clear morning | own: a blue top going to a wide band of pale gold, the sun low in the east (left), four high streaks | a clear gold morning on the walls |
| 3 | Rådhuset | day: rain | own: a grey sky, a low grey deck of cloud, rain falling far off, no sun | a grey wet forenoon by the harbour |
| 4 | Slottet | day: 17 May, the flags out | own: a deep clear blue, the sun high, big white fair-weather clouds | a bright holiday noon |
| 5 | Holmenkollen | day: winter, snow | own: a pale cold blue going to near white, the winter sun low, thin streaks | a white still winter day on the hill |
| 6 | Akerselva | day: afternoon | own: blue going to a green-gold horizon, the sun in the west (right), soft clouds | a warm green afternoon by the falls |
| 7 | Nordmarka | twilight: a summer night | the kit's twilight, the forest's own dark and his headlamp | a blue summer night under the spruce |
| 8 | Stortinget | day, under the ground: no sky shows | none seen (`underground`): its light is the tiles' white and the lamps' warm yellow | under the city, bright tile and lamplight |
| 9 | Ekeberg | evening | the kit's evening under the Scream's five waving bands (broad ribbons since order 114, each with a lit crest and a violet trough; upright three more rise into the tall sky, fading into the evening) | a burning evening over the city |
| 10 | Gamle Oslo (`nabolaget`) | night: winter, snow, the northern lights | the kit's winter night | a snowy winter night, walking home |

Line 2, VIKING: one long summer day from noon at the sea to night in the old town, with a winter evening on the sledge run in it, then
the encore's loud glam evening on the water.

| # | Level | Hour and weather | Sky (own, or the kit's) | Mood |
|---|---|---|---|---|
| 11 | Bygdøy | day: noon | own: a strong blue going to a bright sea-pale horizon, the sun overhead, two small clouds | a bright salt noon by the sea |
| 12 | Vigelandsparken | day: afternoon | own: a soft blue going to a warm peach haze, the sun in the west, many soft clouds | a soft warm summer afternoon in the park |
| 13 | Korketrekkeren | evening: winter, snow | own: violet over pink, the sun low behind the hill (left), pink streaks | a pink cold evening on the sledge run |
| 14 | Østensjøvannet | twilight: a summer night at the lake, mist | the kit's twilight, a skein of geese | a blue hour at the lake |
| 15 | Bjørvika | evening | own: deep blue over a dull rose band and a pale apricot horizon, the low orange sun on the water (right), long streaks lit apricot | the harbour's last warm light |
| 16 | Gamlebyen | night | the kit's night, the moon, the northern lights in winter | night over the ruins |
| | The encore | evening | own: deep purple over magenta and pink, a big low sun, pink streaks | a loud glam evening on the water |

The key colours each level shows, measured, are in the strips below and in `apps/viking/tools/review/o82/after.md`.

## The arc

**Line 1: a day that turns to night.** The line is a journey across Oslo in one day: it starts at the harbour in the player's own
hour, climbs through the morning (Akershus) to the brightest noon (Slottet), stays bright and goes white and cold on the mountain
(Holmenkollen), warms in the afternoon by the river (Akerselva), and then goes down: a blue summer night in the forest (Nordmarka, the
first boss), the closed light of the station under the city (Stortinget), the burning evening seen from the hill (Ekeberg) and a
winter night walking home (Gamle Oslo, the last boss). The shape: **light rising to noon, then falling, with one flare (Ekeberg)
before the dark**. Why this one: the levels already were this (Slottet's 17 May noon, Nordmarka's night, Ekeberg's Scream, Gamle
Oslo's night walk home); the plan gives the first half the same care, so the line reads as one day and not as six days alike and then
four different ones. The cold line warming to a glam close fits line 2's end better.

**Line 2: a long summer day going down to a glam close.** The line starts in the full light of noon by the sea (Bygdøy), softens in
the park's afternoon (Vigelandsparken), goes to pink and violet on the winter evening of the sledge run (Korketrekkeren), to the blue
hour at the lake (Østensjøvannet), to the last warm light in the harbour (Bjørvika) and to night over the old town (Gamlebyen). The
encore, past its end, is the loudest sky of the game: a glam stage evening in purple and pink. The shape: **light falling steadily from
noon to night, its warmth rising to the harbour's sunset, and the encore's loud evening after the dark**. Why: line 2 is the harder
line and goes into the glamour's heart (ADR 0058: calm Oslo, loud glamour); its colour going down into the dark and then bursting at
the festival says that without a word.

**Langkaia and the real sky.** Langkaia follows Oslo's real hour (`sky: null`), so the first level of line 1 is whatever hour the
player plays in: by day the kit's plain day sky, at evening, twilight or night the kit's. Its neighbour Akershus has its own morning sky
in any of them, so the neighbour rule holds in every hour. The arc's first step changes with it: by day the line opens in the plain
light of the harbour and rises into the morning; at night it opens in the dark and the morning comes as daybreak. Both read; neither
breaks the shape.

## Neighbours

No two neighbouring levels on a line share a sky family. How each differs from the next (the distance of their skies' key colours,
CIEDE2000, before and after, is in `after.md`):

Line 1:
- Langkaia and Akershus: the kit's plain sky of the player's hour against Akershus's own morning (a wide pale gold band, the sun in the east).
- Akershus and Rådhuset: a clear morning against a grey rain.
- Rådhuset and Slottet: grey rain against the brightest blue with big white clouds.
- Slottet and Holmenkollen: a deep summer blue with a high sun against a pale cold winter sky with the sun low.
- Holmenkollen and Akerselva: cold white against warm green-gold, the sun on the other side.
- Akerselva and Nordmarka: day against twilight.
- Nordmarka and Stortinget: a night sky against none (under the ground).
- Stortinget and Ekeberg: none against the Scream's evening.
- Ekeberg and Gamle Oslo: evening against a winter night.

Line 2:
- Bygdøy and Vigelandsparken: a strong blue noon with the sun overhead against a soft blue going to peach, the sun in the west, many clouds.
- Vigelandsparken and Korketrekkeren: day against evening.
- Korketrekkeren and Østensjøvannet: a pink evening against the blue twilight.
- Østensjøvannet and Bjørvika: the blue twilight against a rose and apricot sunset.
- Bjørvika and Gamlebyen: evening against night.
- Gamlebyen and the encore (past the end): night against the loud glam evening.

## The upright sky after dark

On a phone held upright the sky over the far view is tall, and after dark it was a plain gradient. Since order 82 (#243) every upright
sky at night and at twilight holds stars in two sheets at their own speeds, nine thin clouds lit on top by the moon (at twilight by the
last light low in the north) and from under by a city's glow where one lies under them, and the far ridge standing dark against the
sky's glow (where the northern lights are, as on every night of the kit's, they are its glow, and nothing is drawn over them). Where a town lies on the ridge its windows are lit, warm and dim (Gamlebyen, Gamle Oslo, Bjørvika, Ekeberg, Rådhuset and
Langkaia; a few across the lake at Østensjøvannet). A rainy look's rain falls over the whole tall sky (Rådhuset). By day the tall sky
takes each place's own colours: its cloud bands and its ridge are lit and shaded in the look's light. Since order 117 (#409) the moon stands in it
too: the kit draws it 96 pixels over the world's horizon, and upright the far view is lifted round him, so it stayed behind the far
view; where the far ridge hides the kit's whole disc, the tall sky draws it (the kit's crescent) with its halo, lifted as the far view
is, 96 over the ridge's foot (Gamlebyen, Gamle Oslo, Vigelandsparken's night); where part of the kit's shows (Østensjøvannet's
twilight) it is left as it was, so there is never more than one (`render/upright.test.ts`). Kampen kirke
at Gamle Oslo has both belfry openings and its clock lit and the moon on its spire's edge; nothing else of it is lit.

## What each tall sky holds (order 96)

Upright the top half of the screen is sky, and a gradient alone is not something in it (ADR 0078). Each level's tall sky holds, in its
hour and weather, from what was there and what order 96 added (the added in the second column; `skyBand`'s fields in each level's file):

| Level | Added by order 96 | What was there |
|---|---|---|
| Langkaia | high thin cloud (2), gulls over the harbour (2), low cloud along the far ridge (2), the moon's halo, a plane's light after dusk | fair-weather clouds (2), streaks, far clouds, a flock; after dark stars, thin clouds, the northern lights in winter, the ridge's windows |
| Akershus | high thin cloud, gulls over the harbour (1), low cloud along the ridge | its gold morning's clouds and streaks, far clouds, jackdaws |
| Rådhuset | low cloud under the rain (grey; after dark lit from under by the town) | the grey deck, rain over the whole sky, clouds, streaks |
| Slottet | high thin cloud, low cloud along the ridge | 17 May's fair-weather clouds (3), streaks, far clouds, a flock |
| Holmenkollen | the cover's own shape: darker bellies and a lighter seam in two rows; low cloud along the ridge | the grey cover, fair-weather clouds under it (2), cloud bands, a flock |
| Akerselva | high thin cloud, a gull up the river (1), low cloud along the ridge | soft clouds, streaks, far clouds, a flock |
| Nordmarka | high thin cloud in the summer night's last light, fair-weather clouds (2), low cloud along the ridge, the moon's halo at night | stars, thin clouds lit by the last light, the ridge |
| Stortinget | nothing: no sky shows | |
| Ekeberg | the Scream's three upper ribbons (order 114), high thin cloud lit warm under it, low cloud lit from under by the city, a plane's light | the Scream's five bands, stars, the ridge's windows, a flock |
| Gamle Oslo | low cloud lit from under by the town (2), a plane's light, the moon's halo; by day high thin cloud and fair-weather clouds | stars, thin clouds, the northern lights, the ridge's windows |
| Bygdøy | high thin cloud, gulls over the sea (2), low cloud along the ridge (3) | fair-weather clouds (3), a contrail now crossing slowly, cloud bands, streaks, a flock |
| Vigelandsparken | high thin cloud, low cloud along the ridge | many soft clouds, a contrail now crossing, streaks, a flock |
| Korketrekkeren | high thin cloud lit warm under it, low cloud along the ridge, a plane's light | pink streaks, clouds, a contrail now crossing, a flock |
| Østensjøvannet | high thin cloud in the blue hour (faint), low cloud along the far shore (3), the moon's halo | the skein of geese, stars, thin clouds, cloud bands, a few lit windows, a plane's light |
| Bjørvika | high thin cloud lit warm under it, gulls over the harbour (2), low cloud, a plane's light | long streaks, a contrail now crossing, clouds, the ridge's windows |
| Gamlebyen | low cloud lit from under by the town (2), the moon's halo; by day and at evening high thin cloud and fair-weather clouds (2) | stars, thin clouds, the northern lights in winter, cloud bands, the ridge's windows, a plane's light |
| The encore | high thin cloud lit warm under it, low cloud along the ridge | pink streaks, fair-weather clouds (3), cloud bands, a plane's light |

Nothing in it is as bright, saturated or quick as a figure or a tell, nothing is red; with reduced motion it holds still. The halo is
drawn round the kit's moon only where it shows (not under a cover, nor where a level's own sky has no moon). No new northern lights.

## The air that moves and the far view's light (order 86)

Each level's air moves at its own depths, from its place, hour and mood (ADR 0068, `apps/viking/src/alive/air.ts`; data in each level's
file as `air`): far (0.3 of the camera's speed, over the far land), mid (the mid-ground's 0.6), just behind the lane (0.85), and a few in
front of it (the band's 1.5), never over what he reads.

| Level | Far | Mid-ground | Behind the lane | In front | Far view's light |
|---|---|---|---|---|---|
| Langkaia | gulls over the fjord | the ships' funnels smoking | salt spray | spray | the air (the kit's sky of the hour) |
| Akershus | a gold morning mist along the fjord | jackdaws round the tower | dust in the low sun | dust | the morning's lilac shade |
| Rådhuset | rain veiling the far shore | gulls over the quay | rain | rain | rain's green slate over the fjord |
| Slottet | pigeons over the park | (the row stands still) | blossom on 17 May | blossom | a spring day's green |
| Holmenkollen | cloud drifting over the far hills | the cabins smoking | (the kit's snow falls in front) | snow | the air (a winter's white) |
| Akerselva | the falls' spray lying low | gulls along the river | seeds | seeds | the air |
| Nordmarka | mist in the forest | the cabin smoking | moths in the summer night | moths | the air |
| Stortinget | (no sky) | (the pillars stand still) | dust in the lamplight | dust | (under the ground) |
| Ekeberg | smoke over the city, crows going home | chimneys smoking | leaves off the hill | leaves | the air (the Scream's evening) |
| Gamle Oslo | chimneys smoking far off | chimneys smoking | (the kit's snow falls in front) | snow | the air |
| Bygdøy | gulls over the fjord | a ship's funnel smoking | salt spray | spray | the summer sea's |
| Vigelandsparken | pigeons over the park | (the hedges stand still) | seeds in the warm afternoon | seeds | the afternoon's warm gold |
| Korketrekkeren | pink mist in the valley | the cabins smoking | a few flakes | flakes | the air |
| Østensjøvannet | mist over the lake | a chimney smoking | moths in the blue hour | moths | the air |
| Bjørvika | gulls over the harbour | a ship's funnel smoking | the building site's dust | dust | the air |
| Gamlebyen | mist over the ruins | bats, chimney smoke | moths | moths | the air |
| The encore | the stage's smoke over the water | (the tents stand still) | dust in the stage's lights | (its glitter) | the air |

**The far view's light.** By day the far layers were washed toward the sky's horizon, so every day level's far view came out one pale
blue-grey and five pairs of neighbours stood under 10 apart in the strip. Where a level names its far light for its hour (`farLight`),
its far layers and mid-ground are washed toward it instead: now every pair of neighbours on a line stands 10 or more apart in the far
colours (the least, Bygdøy and Vigelandsparken, 11.1; numbers in `apps/viking/tools/review/o86/after.md`). A far light must keep
the far colours off the roles under every tint (`warning.test.ts`, `upright.test.ts`): Akershus's gold drew its brick roofs toward a
coin's copper, so its morning light on the far land is the lilac of the shade under its gold sky.

## The light that falls (order 124)

What each place's light does to what stands in it (ADR 0102; `falls` in each level's file, Langkaia's in `alive/falls.ts`). The side is where the
light comes from. The last seven are the dark places (order 126, ADR 0104). The mound's inside is not here: it has the light it had.

| Place | From | Light | Shade | What only this place has |
|---|---|---|---|---|
| Langkaia, night | the moon, right; the foyer's glass | lamp warm `#ffcf9a`, moon `#d6dfef` | near-black blue `#0d1230` | the Opera as a lantern: its glass in long bars on the marble, LOKI's pink on the stone, the city upside down in the fjord |
| Langkaia, day | the sun, right | white | clear blue `#5b74b4` | marble so white that its shade is blue; the harbour's net on quay and hulls |
| Langkaia, evening | the low sun, right | `#ffcf98` | violet `#2a2058` | the whole sunset in the foyer's glass |
| Langkaia, twilight | the sky's last band; the lamps | lilac `#d9d3ee`, lamp warm | `#10164a` | both lights at once |
| Akershus | the low sun, left | gold `#ffeec2` | violet `#2e2c60` | light raking along the wall, the merlons' teeth on the walk, a beam from each slit in the dark keep |
| Rådhuset | a break in the cloud, far out | rain's pale `#f4f0e8` | `#1c2438` | a curtain of light on the fjord; the wet quay holding lamps, houses and him upside down |
| Slottet | the noon sun, right | near white `#fffae6` | street blue `#26305e` | a gable's shade aslant over the street's fronts; the University and the palace almost white, shade only under the cornice, in the windows' reveals and between the columns |
| Holmenkollen | the winter sun, low left | frost `#fff0d2` | cold blue `#24305a` | an ice ring round the sun, the spruces' long shade on the snow |
| Akerselva | the afternoon sun, right | `#fff2cf` | river blue `#1f2a56` | shafts seen on the far bank's trees and mills (none in the open sky) and down in the water, its net on the piers, a piece of a bow in the spray |
| Ekeberg | the burning sky, right | `#ffcfae`, lamps `#ffd6a4` | violet `#2a1f58` | the quarry lit on its upper benches alone, the tram's windows running along the ground |
| Bygdøy | the noon sun, overhead | `#fff8de` | sea blue `#1f2a56` | hard small shade, the net on the quay's stone; in the ship hall one long fall of light from each high window |
| Vigelandsparken | the sun in the west, right | `#fff1c2` | cool violet `#2b2a62` | shafts let in by the limes' crowns, on them and between their trunks (none in the open sky), and patches of sun on the gravel |
| Korketrekkeren | the sun behind the hill, left; the lamps | pink `#ffcdb4`, lamp warm `#ffd6a4` | blue snow `#34408c` | the spruces' shade over the run, the lodge's windows laid out on the snow |
| Bjørvika | the last sun, on the water, right | apricot `#ffcf9c` | `#241c4e` | the sun held row by row in the towers' glass, open shafts lit down to a slanting line |
| Nordmarka | his headlamp; far off the hut's window, the mound's torch, fireflies; at the end the sun, right | lamp warm `#ffdca8`; the dawn `#ffd9ae`, `#ffb39c` | the forest's blue `#060a20` | the dark is three ranks of spruces, and one cone goes through them; then a clearing in the sun |
| Gamle Oslo | the moon, right; lamps, windows, the plough | lamp warm `#ffd6a4`, moon `#cfdcff` | night blue, the snow's own `#8c9ed6` | Kruttverket's windows on the snow with whoever stands in them; the plough seen by its own light |
| Stortinget | tubes, the cavern's lamps, the trains | tube `#fff2cf`, the cavern's lamps `#ffe9b8` | cold blue `#0e1430` | a cone from each tube on the tiles; the rock overhead lit from under at its lip; a train that is light first |
| Gamlebyen | the moon, right; the flames; at the end the sun over the water | flame `#ffd6a4`, moon `#cfdcff`, dawn `#ffd9ae` | the moon's own blue `#8c9ed6` | the moon and every torch in a road of its own on the harbour, mist warm where a flame stands in it |
| Østensjøvannet | the evening's last band, left; the moon; at the end the sun, right | rose `#e6ccd8`, then the dawn's `#ffd9ae` | lake blue `#101a40` | mist that is rose and later gold, trees upside down in the lake |
| The encore | six beams; the footlights; the low sun, right | pale pink, lilac `#d8c8ff`, plain white `#fff4dc`, the sun `#ffd9c0` | violet `#1a0a28` | beams that land: on the deck, on the first rows' heads, in the water |
| The line map | Oslo's hour: the sun or the moon where it stands; the places' windows | sun `#fff4d0`, evening `#ffc890`, moon `#c4cfee`, station `#ffd9ae` | `#101a40` | each place on its head in the fjord, its windows drawn out under it; no light on the red deck or the boards |
| The line map's days (order 127) | as the hour; jul's candles and tree, the bonfires, the rockets | lying snow `#ffffff`, `#f2f5fa`, its shade `#cfd8e6`; candle `#ffc68c`, `#ffdcb0`, the tree `#fff3de`; rockets gold `#f4d68a`, white `#e9eefb`, green `#8abf9f`, red `#c0746c` | winter's water `#1d3048`, ice `#c4d3e2` | warm small lights against blue snow; every light long in dark water. None of Loki's neon |

## Ramps that turn, and quiet behind the lane (order 88)

Every material's tones turn with the light (ADR 0070, `apps/viking/src/alive/ramp.ts`): each step toward the light warmer (toward
CIELAB hue 80, a gold), each step into shade cooler (toward 285, a blue-violet; a grey toward 200, a blue-green), about 16 degrees a
step, as far as the roles' colours leave room. The poles are the same in every level; a level's own hour and tint lie over them as
before, so each level keeps its light. Where a turn would bring a tone within the order-26 ratchet of a role's colour (a coin's copper,
an enemy's red or pink, his blue), it turns less or not at all: brick, marble, the props' wood, the sand and the water's shade.

What stands right behind the lane is kept at least 0.1 below the figures' saturation (their middle 0.71; `tools/glance/behind.ts`,
under each level's own hour). Oslo's painted red and ochre, its brick and the lakes, where they stood there, are quietened by `quiet`:
their chroma down a quarter to 0.3, their lightness and hue kept, so a red house is still a red house. Numbers, level by level, in
`apps/viking/tools/review/o88/after.md`.

For a new level: its materials turn by themselves (`toned`); measure its backdrop with `behind.ts`; quieten what is loud with `quiet`.

## Where the game and the plan differed

The plan was written first; where the game came out otherwise, the plan was changed (above) or the game was:
- **Akershus** was planned as a clean blue to a gold-white horizon, a cold clear morning. Built so, its sky stood 2.1 from Langkaia's
  plain day in the strip: what the eye sees of a sky is mostly its upper half, and that was the same blue. A wide band of pale gold
  in its upper third made it a gold morning, 13 apart. The plan now says so.
- **The colour test moved five colours**, the moods kept: Korketrekkeren's horizon from salmon to pink (the salmon stood 8.5 from an
  enemy's coral); Bjørvika's band from crimson to a dull rose, its horizon from orange to a pale apricot (within 9 and 8 of the
  enemies' magenta and orange) and its streaks from orange and plum to apricot and a dark blue-violet (within 10 of the coral and the
  plum, once the clouds were spread over the sky); Holmenkollen's top from a winter blue to a grey-blue (within 10 of the calm blue); Akershus's horizon
  from warm cream to a cool cream (it drew a far roof within 10 of a coin's copper). The evening ridges fade toward the clouds' violet,
  not the low sun's orange (between the two lie a coin's browns).
- **Rådhuset's** grey deck alone left 26 % of the upright sky over his head plain, against the 24 % order 81 held; rain falling over
  the whole tall sky met it.
- **Stortinget** has no look: no sky shows under the ground.

## The colour strip

As it was, before order 82, and as it is after (each level's start and middle, line 1, line 2 and the encore; above each a small picture
of its middle; made by `apps/viking/tools/glance/colours.ts` and `strip.py`):

![The colour strip before and after order 82](shots/colour-strip.png)

## How a new level gets its colours

1. Choose its hour and weather from its place and from where it stands on its line (the arc above): what hour the line is at there.
2. If its hour's kit sky is free on both sides (neither neighbour on its line shows the same family), it may use it. Otherwise give it
   its own (`looks` in its file: `top`, `low`, a `band` if the light has one, its `sun`, its `clouds`, `rain`): data, a variant of its
   hour, never a new hour.
3. Write its row in the tables here, its mood in one plain phrase, and how it differs from its neighbours.
4. Run `palette.test.ts`: every role, enemy, platform and he himself (by day his blue, after dusk his white, ADR 0064) stand 10 or more
   off its sky and its fields in every hour.
5. Take the strip again (`tools/glance/colours.ts`, then `strip.py`) and look: its sky and far colours stand apart from its neighbours'.
6. Give it its moving air (`air:` in its `art`: what is far, in the mid-ground, behind the lane and in front, from its place and hour;
   order 86's table above) and, if its far colours stand within 10 of a neighbour's, its far view's own light (`farLight`).
7. Give it its light that falls (`falls`; the table above, and DESIGN's "Light that falls"): the same sun as its sky's, on the same side.
