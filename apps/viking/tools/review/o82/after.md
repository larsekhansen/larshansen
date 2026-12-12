# Order 82, after: a colour script

Built on the branch `colour-script` (from origin/main da786fe; the order 529ae43), 12 December 2026. Measured as `before.md` was: the
built page served on port 5185 and shot in headless Firefox, stepped by hand, a pixel ratio of 1. Nobody has looked at it on a phone:
what only a person can judge is at the end. The plan: `docs/games/COLOUR.md`; ADR 0064; the HANDOVER's "Order 82: a colour script";
DESIGN's "The colour script: each place its sky". Before: `before.md`. The aspect map: `aspects.md`.

## Each item

1. **Look first: done.** `before.md`: the strip as it was (`tools/glance/colours.ts` and `strip.py`, the page's `?debug&layers`, named
   in `handbook/resources.md`), the shared skies, the plain upright sky at night and at twilight by order 81's count, and him in the
   colour test.
2. **Him in the colour test (G69): done, first.** `render/palette.test.ts`, "him, against every ground and sky": by day his blue
   (`b B x`), after dusk his white (`W P`) as the page dims him (`dressed`), each 10 or more off every field of every level and every
   colour of the sky it is drawn under, in every hour every level can show. It held before any sky changed and holds after (least
   distances below). A rule over his figure's share was measured and not set (`before.md`): it could not fail.
3. **The colour script (G33): done.** `docs/games/COLOUR.md`: each level's hour and weather, sky and mood; each line's shape and why;
   each level against its neighbours; the upright sky after dark; where the game and the plan differed and what was changed; the strip
   before and after (`docs/games/shots/colour-strip.png`); how a new level gets its colours. Written first, changed where the game came
   out otherwise (Akershus; four colours the colour test moved; Rådhuset's rain).
4. **A sky for each place (G68): done for the ten levels that shared a sky with a neighbour.** A level's own sky in an hour is data in its
   file (`LevelDef.looks`, `SkyLook` in `levels/types.ts`): top and horizon, a band of light, the sun's place and colour, its clouds
   (fair-weather puffs, high streaks or a grey deck: how many, lit, shade, a seed) and rain far off. A variant of its hour: the tint,
   the dark line and the lights follow the hour (ADR 0054). Drawn by `alive/heavens.ts` (feel's file: its sun, clouds and rain painted
   once and copied) through an opt-in painter of the kit's `beginLayers` (`paint`; the front page gives none and its 28 pictures are
   byte-identical). The far layers' haze goes toward the look's horizon (`airOf`, `render/haze.ts`), so the whole view takes its
   light; order 81's upright cloud bands and ridge take its colours (`toneOf`, `alive/upright.ts`). Every test that draws a sky draws
   the level's own (`skyPainter`, `render/fields.ts`). Langkaia keeps Oslo's real sky (by day the kit's; Akershus beside it has its
   own in every hour). Ekeberg keeps the kit's evening under the Scream's bands; the twilight and night levels keep the kit's (no two
   neighbours share one); Stortinget shows no sky.
5. **The upright sky after dark (#243): done, Gamlebyen and Østensjøvannet first.** Stars in two sheets at their own speeds with the
   camera (0.004 and 0.009), nine thin lens clouds across the upper sky lit by the moon (`MOONLIT`; at twilight the last light low in
   the north) and from under by a city's glow, order 81's cloud bands lit a little by the moon, the far ridge against the sky's glow (at night the northern lights, which every
   night sky of the kit's has, are its glow and are left uncovered),
   lit windows along it where a town lies (Gamlebyen, Gamle Oslo, Bjørvika, Ekeberg, Rådhuset, Langkaia; a few across the lake at
   Østensjøvannet). The aurora is where it was (Gamlebyen, Gamle Oslo). Recounted below.
6. **Order 81's loose ends: done.** #246: the mid-ground keeps off water (but ships) and from behind edge markers and yellow-painted
   ledges, every tile column under a piece looked at (`midClear`, `midPlaced`; `alive/fore.test.ts` walks every level at two widths and
   reads the map under each placed piece; it fails under the old three-point rule, on Langkaia's warehouse over a ledge). #244: the
   band's snowbanks are plain snow lit along the top, its boughs one mass of needles under the limb. #247: the ridge's foot fades into
   the air in steps and Holmenkollen's stands 18 lower: no flat stripe under it.
7. **Pictures: taken.** Below.
8. **Docs: written.** ADR 0064 and its row; `COLOUR.md`; the HANDOVER's order 82 section; DESIGN's colour script; the handbook
   (start-here's rows for orders 81 and 82, roadmap's "In flight", three lessons, resources' row for the strip tool); LEVELS.html's
   pictures retaken; `before.md`, this, `aspects.md`.

## The strip

`docs/games/shots/colour-strip.png`: the upper strip before, the lower after (each level's start and middle, line 1, line 2 and the
encore; over each a small picture of its middle on its side). Made as in `before.md`, from the build served on 5185. The key colours
after (start, middle):

| Level | Sky | Far | Street | Light |
|---|---|---|---|---|
| Langkaia | `#76b0e1`, `#79b1e2` | `#b7cbd7`, `#9dbdd3` | `#e2e3db`, `#3b7ba5` | `#fbfbf8`, `#eaead6` |
| Akershus | `#e7d9c3`, `#eddbc2` | `#c4ced2`, `#94b7cd` | `#80786e`, `#e3dfd1` | `#eee1cb`, `#eae7de` |
| Rådhuset | `#99a4b0`, `#99a4b0` | `#b0bdc8`, `#aebac4` | `#7c756c`, `#b2ab9f` | `#bdc2c0`, `#cecfc5` |
| Slottet | `#6caaec`, `#6caaec` | (none), `#c1cbca` | `#565555`, `#554c49` | `#f0eee6`, `#eceadf` |
| Holmenkollen | `#c3d2dd`, `#c1d0dc` | `#647e6a`, `#a9c0d2` | `#dce6ed`, `#dbe6ec` | `#fcfeff`, `#ebf1f6` |
| Akerselva | `#7fb3cf`, `#7fb3cf` | `#8faf85`, `#b4c2af` | `#6a4a30`, `#848682` | `#c6d4c0`, `#dbe3d4` |
| Nordmarka | `#394880`, (none) | `#324764`, `#384b69` | `#2a2839`, `#060714` | `#7281b3`, `#38404e` |
| Stortinget | (none), (none) | `#1b1922`, `#1b1921` | `#d2cdc0`, `#67615e` | `#ddd8cb`, `#e2d8bc` |
| Ekeberg | `#615367`, `#675667` | `#615169`, `#615169` | `#624146`, `#603f41` | `#cdb18f`, `#af8c76` |
| Gamle Oslo | `#121c3c`, `#121c3c` | `#31364c`, `#3f455f` | `#202133`, `#443445` | `#787778`, `#d9bb69` |
| Bygdøy | `#6aace3`, `#5fa5e1` | `#85ad8f`, `#85ae8d` | `#88867b`, `#c0c1b2` | `#cdd9d4`, `#f1f1eb` |
| Vigelandsparken | `#a4c4df`, `#a2c2df` | `#9eb289`, `#9cb186` | `#5e432d`, `#60432d` | `#dbdfde`, `#d9ddd8` |
| Korketrekkeren | `#6a578a`, `#675688` | `#ac9bb0`, `#766d75` | `#b7adc1`, `#bcb0c2` | `#dbc4ae`, `#c2b5c5` |
| Østensjøvannet | `#37467e`, `#37467e` | `#4e618a`, `#53648f` | `#484852`, `#464651` | `#8c97a5`, `#828eb0` |
| Bjørvika | `#603f5f`, `#62405f` | `#91787f`, `#8f777f` | `#84747d`, `#514865` | `#c5aa95`, `#b5987c` |
| Gamlebyen | `#151f3e`, `#0e1734` | `#191f3a`, `#20283d` | `#272532`, `#193558` | `#5a5556`, `#5c6067` |
| The encore | `#622766`, `#632866` | `#986c7d`, `#96697a` | `#422a3e`, `#482b42` | `#ab8a92`, `#ae8c8e` |

How far apart (CIEDE2000) each level's sky and far colours stand from the next on its line (the larger of start and middle):

| Neighbours | Sky apart before → after | Far apart before → after |
|---|---|---|
| Langkaia, Akershus | 1.2 → 34.3 | 4.5 → 4.4 |
| Akershus, Rådhuset | 1.2 → 24.0 | 7.9 → 7.2 |
| Rådhuset, Slottet | 1.3 → 14.5 | 6.8 → 6.9 |
| Slottet, Holmenkollen | 1.0 → 18.1 | 8.1 → 9.1 |
| Holmenkollen, Akerselva | 1.3 → 13.2 | 15.0 → 17.1 |
| Akerselva, Nordmarka | 38.3 → 40.6 | 45.1 → 49.3 |
| Nordmarka, Stortinget | none shows → none shows | 18.8 → 18.8 |
| Stortinget, Ekeberg | none shows → none shows | 21.5 → 21.5 |
| Ekeberg, Gamle Oslo | 23.1 → 23.1 | 13.8 → 13.8 |
| Bygdøy, Vigelandsparken | 0.3 → 11.5 | 3.1 → 6.9 |
| Vigelandsparken, Korketrekkeren | 40.1 → 37.0 | 34.2 → 34.8 |
| Korketrekkeren, Østensjøvannet | 15.0 → 12.3 | 30.0 → 28.0 |
| Østensjøvannet, Bjørvika | 24.8 → 16.8 | 23.2 → 22.4 |
| Bjørvika, Gamlebyen | 32.0 → 20.9 | 33.9 → 35.3 |

Every pair of neighbours on a line now stands 11.5 or more apart in its sky (six pairs were 0.3 to 1.3). Three pairs came closer than
before and stay well apart: Korketrekkeren and Østensjøvannet 15.0 to 12.3 (a violet evening beside the blue twilight), Østensjøvannet
and Bjørvika 24.8 to 16.8, Bjørvika and Gamlebyen 32.0 to 20.9 (Bjørvika's evening is darker and redder than the kit's). The far colours
of five pairs stay under 10 apart (Langkaia and Akershus 4.4, Akershus and Rådhuset 7.2, Rådhuset and Slottet 6.9, Slottet and
Holmenkollen 9.1, Bygdøy and Vigelandsparken 6.9): the far views are each level's own drawing and were not recoloured; their haze goes toward each sky's horizon,
which moved them a little. The skies carry the difference.

The arc, read off the strip: line 1 by day blue (Langkaia, the kit's), a pale gold morning, grey rain, the deepest blue at noon, a pale
grey-blue winter day, a green-blue afternoon, then the twilight, the station (no sky), the Scream's evening and the winter night; line 2
a strong blue noon, a pale soft afternoon, violet evening, blue twilight, plum dusk, night, and the encore's magenta. As planned
(`COLOUR.md`); whether it reads as one day at play is for a person.

## By level

| Level | Sky (its middle) before → after | Mood | Plain upright sky, own | Heaviest frame upright (draws) | On its side |
|---|---|---|---|---|---|
| Langkaia | `#79b1e2` (the same) | the harbour as it is right now | 24 → 24 % | 7807 → 7792 (-0.2 %) | 8009 → 7991 (-0.2 %) |
| Akershus | `#73ade0` → `#eddbc2` | a clear gold morning on the walls | 19 → 21 % | 4765 → 4455 (-6.5 %) | 4616 → 4306 (-6.7 %) |
| Rådhuset | `#78b1e2` → `#99a4b0` | a grey wet forenoon by the harbour | 27 → 5 % | 2892 → 2582 (-10.7 %) | 2841 → 2531 (-10.9 %) |
| Slottet | `#72ade0` → `#6caaec` | a bright holiday noon | 30 → 24 % | 4758 → 4448 (-6.5 %) | 4847 → 4537 (-6.4 %) |
| Holmenkollen | `#76afe1` → `#c1d0dc` | a white still winter day on the hill | 23 → 30 % | 6424 → 6114 (-4.8 %) | 6528 → 6218 (-4.7 %) |
| Akerselva | `#78b1e2` → `#7fb3cf` | a warm green afternoon by the falls | 32 → 28 % | 6591 → 6281 (-4.7 %) | 6704 → 6394 (-4.6 %) |
| Nordmarka | none shows (the forest) | a blue summer night under the spruce | 11 → 9 % | 6382 → 6383 (+0.0 %) | 4262 → 4262 (+0.0 %) |
| Stortinget | none shows | under the city, bright tile and lamplight | 8 → 8 % | 3231 → 3231 (+0.0 %) | 2941 → 2941 (+0.0 %) |
| Ekeberg | `#675667` (the same) | a burning evening over the city | 20 → 20 % | 6521 → 6521 (+0.0 %) | 6766 → 6766 (+0.0 %) |
| Gamle Oslo | `#121c3c` (the same) | a snowy winter night, walking home | 34 → 28 % | 9638 → 9629 (-0.1 %) | 9734 → 9725 (-0.1 %) |
| Bygdøy | `#72ade0` → `#5fa5e1` | a bright salt noon by the sea | 21 → 27 % | 4114 → 3804 (-7.5 %) | 4181 → 3871 (-7.4 %) |
| Vigelandsparken | `#73ade0` → `#a2c2df` | a soft warm summer afternoon in the park | 26 → 24 % | 5275 → 4965 (-5.9 %) | 5361 → 5051 (-5.8 %) |
| Korketrekkeren | `#5c5067` → `#675688` | a pink cold evening on the sledge run | 20 → 22 % | 2949 → 2627 (-10.9 %) | 3045 → 2723 (-10.6 %) |
| Østensjøvannet | `#37467e` (the same) | a blue hour at the lake | 43 → 39 % | 9259 → 9260 (+0.0 %) | 9393 → 9393 (+0.0 %) |
| Bjørvika | `#806468` → `#62405f` | the harbour's last warm light | 31 → 34 % | 8453 → 8092 (-4.3 %) | 8389 → 8028 (-4.3 %) |
| Gamlebyen | `#0e1734` (the same) | night over the ruins | 64 → 58 % | 5758 → 5758 (+0.0 %) | 5537 → 5537 (+0.0 %) |
| The encore | `#5d5067` → `#632866` | a loud glam evening on the water | 29 → 37 % | 2085 → 1763 (-15.4 %) | 2180 → 1858 (-14.8 %) |

The sky is the dominant colour of the sky a player sees at the level's middle on its side (the strip); the mood is the plan's
(`COLOUR.md`). The plain upright sky is order 81's count under the level's own sky (its three places; for the night and twilight
levels that is their own hour; after dark for every level below). The heaviest frame is each level's heaviest place by draws (the
`?debug&perf` harness, `tools/glance/perf.ts`), against order 81's after (the same build as origin/main's drawing): no level heavier;
the ten looks draw 4 to 15 % fewer (the kit's clouds were drawn in discs and rectangles, a look's are copied pieces), at the cost of
a few more copies (images up 1 to 4 %, Rådhuset's rain 11 %). Milliseconds a frame were within the harness's noise (Rådhuset 42 to
41 upright, Nordmarka 83 to 78, Gamlebyen 46 to 44).

## The plain sky after dark, recounted

Upright at 390 x 844, each level forced to night and to twilight, its three places (start, middle, heaviest), as in `before.md`. Order
81's count (`skyshare.py`: rows of one flat colour above the skyline, over the view under the bar) finds its skyline afresh in each
picture, and the after-dark ridge, darker against its glow, moved the skyline in a few pictures (Korketrekkeren's at night, Akershus's
at twilight), so the count moved for that and not for the sky. The fair count is over the same rows: the after picture's plain rows
above the before picture's skyline (`o82/bin/skysame.py`), with the tallest run of plain rows. Both are given; the means are order 81's.

| Level | Night, over the same rows | the tallest plain stretch | (order 81's count) | Twilight, over the same rows | the tallest plain stretch | (order 81's count) |
|---|---|---|---|---|---|---|
| Langkaia | 43 → 37 % | 13 → 9 % | 43 → 37 % | 27 → 24 % | 5 → 4 % | 27 → 24 % |
| Akershus | 27 → 22 % | 10 → 6 % | 27 → 22 % | 20 → 17 % | 6 → 5 % | 20 → 10 % |
| Rådhuset | 37 → 33 % | 13 → 9 % | 37 → 33 % | 30 → 25 % | 9 → 8 % | 30 → 25 % |
| Slottet | 37 → 30 % | 15 → 7 % | 37 → 30 % | 29 → 26 % | 8 → 7 % | 29 → 26 % |
| Holmenkollen | 34 → 30 % | 12 → 8 % | 34 → 30 % | 29 → 26 % | 9 → 7 % | 29 → 26 % |
| Akerselva | 42 → 35 % | 17 → 8 % | 42 → 35 % | 33 → 28 % | 6 → 5 % | 33 → 28 % |
| Nordmarka | 40 → 38 % | 15 → 13 % | 40 → 38 % | 11 → 9 % | 5 → 2 % | 11 → 9 % |
| Stortinget | 50 → 50 % | 29 → 29 % | 50 → 50 % | 35 → 35 % | 27 → 27 % | 35 → 35 % |
| Ekeberg | 24 → 20 % | 9 → 4 % | 24 → 20 % | 20 → 17 % | 5 → 4 % | 20 → 17 % |
| Gamle Oslo | 34 → 28 % | 14 → 6 % | 34 → 28 % | 33 → 28 % | 8 → 6 % | 33 → 28 % |
| Bygdøy | 27 → 22 % | 10 → 4 % | 27 → 22 % | 22 → 19 % | 6 → 4 % | 22 → 19 % |
| Vigelandsparken | 58 → 52 % | 24 → 21 % | 58 → 52 % | 37 → 33 % | 13 → 12 % | 37 → 33 % |
| Korketrekkeren | 60 → 54 % | 18 → 16 % | 60 → 32 % | 20 → 18 % | 6 → 4 % | 20 → 18 % |
| Østensjøvannet | 45 → 39 % | 14 → 6 % | 45 → 47 % | 43 → 39 % | 8 → 6 % | 43 → 39 % |
| Bjørvika | 40 → 33 % | 13 → 7 % | 40 → 33 % | 32 → 27 % | 8 → 6 % | 32 → 27 % |
| Gamlebyen | 64 → 58 % | 28 → 19 % | 64 → 58 % | 59 → 55 % | 20 → 19 % | 59 → 55 % |
| The encore | 34 → 29 % | 14 → 6 % | 34 → 29 % | 30 → 26 % | 7 → 5 % | 30 → 26 % |

At night the plain sky is 20 to 58 % of the upright view, a mean of 35 % (was 24 to 64 %, a mean of 41 %); at twilight 9 to 55 %,
a mean of 26 % (was 11 to 59 %, 30 %). The tallest plain stretch about halves in most levels. Gamlebyen, done first, is still the
plainest (58 % at night): its upright view is the tallest sky of the game over a low town, and nine thin clouds, the stars and the
ridge against the northern lights fill it only so far. Eighteen thin clouds were tried there and on Østensjøvannet: 3 points less
plain, and the sky read as rows of dashes; nine kept. Stortinget's count is its tunnel's wall at night, as before. Nordmarka's is its
forest's dark.

The day upright skies under the new looks, by order 81's count (under each level's own sky, its three places):

| Level | Before | After |
|---|---|---|
| Akershus | 19% (min 14, max 27) | 21% (min 13, max 35) |
| Rådhuset | 27% (min 0, max 45) | 5% (min 0, max 14) |
| Slottet | 30% (min 21, max 38) | 24% (min 22, max 27) |
| Holmenkollen | 23% (min 10, max 34) | 30% (min 13, max 52) |
| Akerselva | 32% (min 27, max 34) | 28% (min 23, max 32) |
| Bygdøy | 21% (min 11, max 26) | 27% (min 16, max 32) |
| Vigelandsparken | 26% (min 20, max 34) | 24% (min 19, max 30) |
| Korketrekkeren | 20% (min 2, max 32) | 22% (min 1, max 35) |
| Bjørvika | 31% (min 28, max 37) | 34% (min 31, max 37) |
| The encore | 29% (min 22, max 35) | 37% (min 31, max 42) |

Rådhuset's rain fills its sky (27 to 5 %), Slottet's and Akerselva's fair-weather clouds a little; the clear looks are plainer than
the kit's seven clouds were: Bygdøy (21 to 27 %, a sea noon with few clouds), Holmenkollen (23 to 30 %, a white still winter day), the
encore (29 to 37 %, thin streaks on magenta), Bjørvika, Akershus and Korketrekkeren by 2 or 3 points. That is the look chosen (a
clear sky reads clear), and it stays within what order 81 held over his head (`upright.test.ts`), but it is plainer: a cost, and for
the lead to weigh. A look's clouds are as dense on the tall upright sky as on its side (more of them, not the same few spread thinner).

## Him, in the colour test

`render/palette.test.ts`, "him, against every ground and sky" (commit 095fd0e, before any sky changed), holds after every new sky. At
the least, after: by day his blue 10.2 (Bjørvika's `#546485`, a field), at evening his white 10.4 (Langkaia's white), at twilight 14.1,
at night 13.6 (the kit's stars). No sky came near him; the four sky colours the colour test moved had come near an enemy's colours or the calm blue (`COLOUR.md`,
"Where the game and the plan differed").

## Pictures

All under `~/.cache/claude-scratch-larshansen/o82/shots/`, from the builds of origin/main (with `?debug&layers` only) and of the
branch, at a pixel ratio of 1:
- `before/` and `after/`: `own-390x844` and `own-844x390` (every level's start, middle and heaviest place under its own sky, Langkaia
  by day: 51 a size), `night-390x844` and `twilight-390x844` (the same upright, forced to night and to twilight), `nightmid-844x390`
  (each middle at night on its side). Every pair was looked at, in sheets: `pair-own-390-middle.png`, `pair-own-390-start.png`,
  `pair-own-844-middle.png` (before beside after), and crops of Holmenkollen's ridge, the northern lights over Gamlebyen and Gamle Oslo,
  Østensjøvannet's and Gamlebyen's night.
- The two strips side by side: `../work/strip-both.png` (also `docs/games/shots/colour-strip.png`).
- The contact sheets of every level and the encore after: `contact-after-390x844.png` and `contact-after-844x390.png`.
- **The first five to show Lars**, in `first5/`: 1, the colour strip before and after; 2, every level upright after, in line order
  (the arc at a glance); 3, line 1's first six upright before and after (the shared blue gone: gold, grey rain, deep blue, white,
  green-blue); 4, the four after-dark levels upright before and after (thin clouds, stars at two speeds, the ridge against the
  glow); 5, every level on its side after.

What the pictures show, by eye: each of the ten looks reads as its own sky at both sizes; Rådhuset's rain is a grey wash with streaks
of rain, the plainest change of mood; Akershus's gold is strongest upright (the band fills the upper third) and faint on its side
(only the band's top shows over the walls); Vigelandsparken's soft afternoon is pale, close to white near the horizon. Holmenkollen's
flat stripe under the ridge reads as mist going into the valley. The night skies have thin clouds where there were none, faint, and
the ridge stands out against the twilight's glow; under the northern lights nothing changed but the clouds and stars.

## What only a person can judge

- Whether each mood can be named from one picture (V3.5-2): the phrases are in `COLOUR.md`; show the first five and ask.
- Whether line 1 reads as one day and line 2 as a long evening going down, at play and not in a strip.
- Whether anything in the new skies pulls the eye from him on a phone (the test holds colour distance, not attention): Bjørvika's red
  band and the encore's magenta are the loudest.
- Whether Rådhuset's rain is calm enough (it moves a little with the camera) and whether the thin clouds at night look like clouds or
  like lines at the phone's real size.
- Whether the mid-ground's pieces coming and going at water's edges (#246's rule) is noticed while running.
- Whether the brighter, plainer upright skies of the clear looks (Bygdøy, Holmenkollen, the encore) read as clear air or as empty.

## Undo, each in one line

- A level's own sky: its `looks: LOOKS,` line in `levels/<level>.ts` (its sky, haze and upright sky go back to the kit's hour).
- Every look at once: `feelFile?.heaven(scene.def, sky.phase)` in `main.ts`'s `beginLayers` call (the kit's sky drawn again; the haze
  still goes toward the look's horizon until `airOf`'s `def.looks?.[phase]?.low ??` is taken out too, which is the second line).
- The kit's opt-in (`paint = drawSky`, `beginLayers` in `packages/pixelkit/src/scene.ts`, the only change in the kit): unused once
  `main.ts` passes no painter (the line above); the front page never passes one.
- The upright sky after dark (stars at two speeds, thin clouds, the ridge's glow): `const dark = ...` in `skyBand` to `false`.
- The moon on order 81's cloud bands: `const moon = MOONLIT[tone.phase];` in `cloudlet` to `undefined`.
- A ridge's lit windows: the level's `windows:` in its sky weather.
- A look's clouds as dense upright as on its side: `const n = Math.round(...)` in `drawLook` to `c.n`.
- The ridge's foot fading into the air (#247): `d < 9 ? body : fade[...]` in `ridge` to `body`; Holmenkollen's lower ridge, its
  `ridgeDown: 18`.
- The mid-ground off water and from behind edge markers (#246): `if (!midClear(...)) continue;` in `midPlaced`, back to the three
  `openAt` checks (the old line in git).
- The band's snowbanks (#244): `if (kind === "snowbank") return ...` in `band.ts`'s rounded shapes (and `|| kind === "snowbank"` back
  in the line under it, for the old lit top). Its boughs: two lines, the needles' `len` and the `if` under it (in git), not one.
- Him in the colour test: the test "him, against every ground and sky" in `palette.test.ts` (a test only).
- `?debug&layers`: its line in `debug.ts` (the debug file only).

## The measures

- **Tests.** `bun test` green: pixelkit 185, maze 269, landing 18, qr 23; viking 759 of 759 (origin/main's 757 and two new: him in
  the colour test, the mid-ground off water and from behind edge markers), and 759 of 759 with `REACH=classic` (`tests/`,
  `timing/times.txt`). `palette.test.ts` and `lights.test.ts` green in it, every level under its new sky in every hour it can show.
- **Typechecks.** `tsc --noEmit` clean inside each of viking, landing, iron-maze, portfolio, qr, pixelkit and maze, and from the root
  for each (fourteen, exit 0).
- **Build.** `bun run build` at the root: every app built, exit 0 (`work/build-root.log`).
- **The first script.** 58,205 bytes by GNU gzip (origin/main 58,157: +48; the cap 58,500), `index-B-62f_Yi.js`, the same in the
  root build: the painter passed to the kit and the look's horizon in `airOf`. Each chunk's growth against a build of origin/main's
  archive (GNU gzip): feel +2,068 (the looks' painter, the upright sky's tones and after-dark sky, the mid-ground's rule, the band;
  79,455 to 81,523); the debug file +438 (`?debug&layers`); the ten levels with a look +101 to +130 each (their `LOOKS`), Gamlebyen,
  Gamle Oslo, Ekeberg and Østensjøvannet +13 to +19 (their windows and glow); index +48; the rest within 6 either way (the chunks'
  hashed names). In all +3,748.
- **The front page.** 28 of 28 reference pictures byte-identical (the root build's front page served on 5186, compared with
  `docs/games/handbook/scripts/cmpfront.py`). `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`: no change against
  origin/main da786fe; in `packages/` only `beginLayers`'s opt-in.
- **Run files, the maze, the ghosts.** Every run file byte for byte as order 81's (origin/main's code): the sloppy player on seeds 201
  to 260 at ±2 and ±4 in every level and the encore, classic, snappy and snappy on its own routes, 17 files each, the same md5s. The
  maze: its runs on origin/main's archive and on the branch print the same, the ghosts are the same file, and main's ghosts replayed on
  the branch end all seven in the finish.
- **`hear.ts --check`.** Clean: "none at -1 dBFS or over" (exit 0).
- **Order 51's walk.** 380 pictures (190 by day, 190 under the walk's second sky, 390 x 844) against order 81's walk on origin/main's
  code: 23 the same, 357 differ, as they must. By day the ten levels with a look differ over the whole view (their sky, the far layers'
  haze toward its horizon, the upright sky in its colours); every other level in about rows 470 to 610 (the far ridge's foot fading
  into the air, #247) and where the mid-ground's pieces stand or no longer stand (#246); Stortinget in 3 frames only (rows 523 to 644, a
  mid-ground piece over its track bed). Under the second sky the thin clouds and the stars over the upper sky as well. The walk's
  census, what lies over anything he must read, is held in the suite since order 65 (`game/frame.test.ts`): green, and the light
  census (`lights.test.ts`) with it. The list: `walk/diff.txt`.
- **The heaviest frame, by level.** No level heavier (above); draws -15.4 % to +0.0 %, inside 5 %. Frame time, `?debug&perf` in
  headless Firefox on the Pi: upright 43.4 ms to 42.4 on average over the 85 places (median -1.0), on its side 23.8 to 24.4 (median
  +0.6). All in `work/perfcmp.txt`.
- **The suite's time.** Against origin/main's archive in the same hour, in turn: main 261.9 s, the branch 268.4, main 260.7, the
  branch 266.7: +6.3 s on average (+6.5 and +6.0); `REACH=classic` 280.6. (`timing/times.txt`.)
- **Nothing left running.** The preview servers on 5184, 5185 and 5186 stopped; no Firefox of mine; no `/tmp/tmp-*.xpi`.

## Departures, doubts, found and not fixed

Departures from the order, one a line:
- Ten levels have a sky of their own, not every level: the twilight and night levels, Ekeberg and Langkaia keep the kit's, since no
  neighbour on their line shares it (`COLOUR.md`); Stortinget shows no sky.
- Four of the plan's colours were moved by the colour test (Korketrekkeren's horizon, Bjørvika's band and horizon, Holmenkollen's top,
  Akershus's horizon) and Akershus's morning was made warmer after the strip; the plan was changed to match (`COLOUR.md`).
- Under the northern lights no glow is drawn over the ridge, and every night sky of the kit's has them, so the city's glow over the
  ridge shows at twilight only; at night the ridge stands against the northern lights' band (`skyBand`).
- Rådhuset's rain falls over the whole upright sky as well as under its clouds: the deck alone left 26 % of the sky over his head
  plain against the 24 % order 81 holds (`upright.test.ts`).
- The bough's change (#244) undoes in two lines, not one (`band.ts`); the snowbank's in one with the line under it.
- LEVELS.html's Langkaia was not retaken: by day it is byte-identical (checked with `&sky=day`), and at the hour of retaking Oslo's
  real sky was night.
- Start-here's table had no row for order 81; one was added beside order 82's.

Doubts:
- #246's rule hides a piece wherever the street under any of its columns is water (but ships) or a one-way ledge stands within a tile
  over the street: by a probe, 0 to 44 % of the piece-frames a level shows (Akerselva 44 %, Østensjøvannet 39 %, Bjørvika 35 %,
  Stortinget 34 %: its track bed is water to the map, Langkaia 28 %; ledges 0 to 13 %). Pieces come and go at water's edges as at
  pits (`alive/midground.ts`, `midClear`).
- The clear looks' upright day skies are plainer than under the kit's seven clouds (Bygdøy, Holmenkollen, the encore; above).
- Until feel's file has arrived (the first frames, under the title card) the kit's sky is drawn, while the far layers already fade
  toward the look's horizon (`airOf` is in the first script); the same if feel's file never comes (`main.ts`).
- The plain-sky count moves with its own skyline; the same-rows count is fairer but is mine, not order 81's (`o82/bin/skysame.py`).
- His day margin is 10.2 against Bjørvika's far field `#546485`, which shows by day only by the T key (`palette.test.ts`).
- A look's clouds are placed by a sine hash; two engines could round its last bit apart and place a cloud differently (positions
  only, never colours; the kit's stones use the same hash) (`alive/heavens.ts`).

Found and not fixed:
- The kit's `seeded` gives near first numbers for near seeds; other places that seed by index may bunch the same way
  (`packages/pixelkit/src/paint.ts`; in this order only the looks' clouds were mended).
- One heavy place does not draw within the picture tool's 30 s on its side (Gamle Oslo's heavy1, steps 3265, at 844 x 390); taken
  with a longer wait (`o82/bin/shoot.ts`).
