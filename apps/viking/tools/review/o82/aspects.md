# Order 82: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(as moved after order 81: V1 3, V3 2.5, V4 2.5, V5 3). Everything here was seen in still pictures from headless Firefox and checked by
tests and the colour strip: nobody has looked at it on a phone, and no one has named a mood from a picture.

## V1 Art direction & visual identity: 3, proposed 3.5 (target 5; confidence medium)

Against the anchors: the 3-anchor names two faults this order was for, "no colour script plans the order of levels" and "several
levels share one sky"; both are gone. The rest of the 3-anchor's faults stand (the interface and its words are a second, smooth hand,
G34/G74), and the 5-anchor's "any single screenshot names the game" is a person's judgement. Half a point.

### V1.3 Colour script: proposed 4 (was about 1.5)
- **V1.3-1 (each level has a planned palette, time of day and mood, written down): met, 16 of 16 and the encore.**
  `docs/games/COLOUR.md`: each level's hour and weather, its sky (its own or the kit's, said which), its mood in one phrase; the key
  colours measured from its start and middle in `after.md`. The plan names how a new level gets its colours (five steps) and is held
  to the game: where they differed, it was changed (Akershus, four colours the test moved, Rådhuset's rain; `COLOUR.md`, "Where the
  game and the plan differed").
- **V1.3-2 (a planned arc of colour and light; a colour strip exists): met.** Each line's shape is chosen and said why (line 1: light
  rising to noon, falling, with one flare at Ekeberg before the dark; line 2: from noon by the sea down to night, its warmth rising to
  the harbour's sunset, then the encore's loud evening). The strip (`docs/games/shots/colour-strip.png`, made by
  `tools/glance/colours.ts` and `strip.py`) shows it before and after: before, the first six of line 1 and the first two of line 2
  one blue; after, blue, gold, grey, deep blue, pale grey-blue, green-blue, then the dark half; line 2 blue, pale blue, violet, blue
  twilight, plum, night, and the encore magenta.
- Why not 5: the arc is planned and measured, not seen by a person at play (does line 1 read as one day?); Langkaia's real hour makes
  the line's first step whatever the hour is (accepted in the plan); the far colours of five neighbour pairs still stand under 10
  apart (Langkaia and Akershus 4.4, Akershus and Rådhuset 7.2, Rådhuset and Slottet 6.9, Slottet and Holmenkollen 9.1, Bygdøy and
  Vigelandsparken 6.9): the skies
  carry the difference, the far views less.

## V3 Colour, light & atmosphere: 2.5, proposed 3 (target 4; confidence medium)

Against the anchors: the 3-anchor's positive half holds and its faults "the hero separated by value from every ground (tested)" (was
not) and "many day levels share one sky" are mended; "bright day backdrops crowd the lane", "figures get no light from lamps" and "no
one has checked whether a mood can be named" stand. So 3, not more.

### V3.1 Value structure: proposed 2.5 to 3 (V3.1-2 met)
- **V3.1-2 (the hero separated from every ground; the minimum CIEDE2000 against a stated threshold): met.** `render/palette.test.ts`,
  "him, against every ground and sky": by day his blue, after dusk his white as the page dims him, each 10 or more off every field of
  every level and every colour of the sky he is drawn under, in every hour each level can show. At the least (after): by day his blue
  10.2 (Bjørvika's `#546485`), at evening his white 10.4, at twilight 14.1, at night 13.6 (Langkaia's white, the kit's stars). Planted
  colours fail it (`before.md`).
- V3.1-1 (the lane strongest, far layers compressed): partly, as before. The far layers now fade toward each place's own horizon
  (`airOf`), so their value moves with the sky (Rådhuset's far view greyer, Akershus's warmer); not measured as bands.

### V3.5 Mood per place: proposed 3.5 (was about 2)
- **V3.5-1 (each place differs from its neighbours; distinct sky and palette families): met.** Sky families across the sixteen levels
  and the encore: 4 before (the kit's day under nine levels, its evening under four, twilight under two, night under two) and 14 after
  (ten levels' own skies, the kit's day under Langkaia by day, its evening under Ekeberg's bands, its twilight under Nordmarka and
  Østensjøvannet on different lines, its night under Gamle Oslo and Gamlebyen on different lines; Stortinget shows none). No two
  neighbours on a line share one. Their skies' dominant colours stand 11.5 to 40.6 apart (CIEDE2000) where they stood 0.3 to 1.3
  apart in six pairs (`after.md`).
- V3.5-2 (the mood can be named from a screenshot by three observers): unknown. The intended moods are written (`COLOUR.md`); the
  pictures to show first are in `after.md`.
- V3.4-2 (weather where the place calls for it): Rådhuset's grey rain is new (a deck of cloud and rain falling far off, over the whole
  tall sky upright); the snow and the northern lights are as they were.

## V4 Readability & visual hierarchy: 2.5, holds (proposed 2.5; confidence medium)

- The colour test now holds him (V4.1's measurable half), and every new sky colour is held 10 off every role, enemy and platform
  colour, upright too (`palette.test.ts`, `upright.test.ts`, `warning.test.ts`): no new sky is a role's colour, and the lit windows on
  the far ridge are kept off the coins' colours (`WINDOW`).
- #246: the mid-ground no longer stands behind a one-way ledge's paint or an edge marker within a tile over the street (it did at
  Langkaia's warehouse, for one), held by a test: less behind what he must read (V4.4).
- #244: the band's snowbanks and boughs read as things, not dark slabs (judge on `after.md`'s pictures).
- What keeps it at 2.5: nothing here changes how fast he is found at phone size (V4.1-1 needs a person), and the encore's glitter is
  as it was.

## V5 Depth, parallax & layering: 3, holds (proposed 3; confidence medium)

- The upright sky after dark (#243): stars in two sheets at their own speeds (0.004 and 0.009 of the camera), nine thin clouds each at
  its own (0.01 to 0.042), the ridge against the sky's glow at twilight (against the northern lights at night) with lit windows: up to
  eleven more speeds upright after dark (V5.1-1, V5.1-2: the clouds drift as well). Order 81's count of plain rows fell at night in every level but
  Stortinget (whose count is its tunnel's wall), 2 to 7 points over the same rows, and the tallest plain stretch about halved in most
  (`after.md`); but Gamlebyen's night sky is still more than half plain by the count (58 %).
- The far layers fade toward each place's own horizon: atmospheric perspective in the place's light (V5.2).
- #247: Holmenkollen's flat stripe under the lifted ridge is gone (the ridge's foot fades into the air; its ridge lower).
- Costs: the mid-ground's rule hides a piece wherever the street under any of its columns is water or a ledge's paint stands within a
  tile over the street: 0 to 44 % of the piece-frames a level shows (Akerselva 44 %, Østensjøvannet 39 %, Bjørvika 35 %), so pieces
  come and go at water's edges as they did at pits (a pop the band's easing does not have). Upright by day the plain sky rose in the
  levels whose own sky is clearer than the kit's seven clouds (by `after.md`'s count).
