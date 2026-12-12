# Order 82, before: the colours of the game as it was

Written before any sky was changed, from a build of `origin/main` (da786fe, order 81 merged) with only `?debug&layers` added to the
debug file (`src/debug.ts`, fetched only under `?debug`: nothing a player sees changes, and its first script grew by 4 bytes, the debug
file's new name). The one change made before this page: him in the colour test (`render/palette.test.ts`, commit 095fd0e; at the end).

## How it was looked at

- **The colour strip.** A small tool, `tools/glance/colours.ts` (named in `docs/games/handbook/resources.md`): it opens each place in
  one headless Firefox, where the page counts the colours each layer shows as a player sees them (`?debug&layers`: at every art pixel
  under the bar, the nearest canvas that covers it, the sky's where none does), and writes them a line a place. Then
  `tools/glance/strip.py` takes each layer's dominant colour (its colours grouped in three by k-means in CIE Lab, by the pixels each
  covers: the largest group's mean) and draws the strip: for each level in line order, its start and its middle side by side; the
  rows are the **sky**, what is **far** (the far layers and the mid-ground), the **street** (what he runs on and what stands right
  behind it) and the **light** (the brightest twentieth of the whole picture). It also writes how far apart (CIEDE2000) each level's
  sky and far colours stand from the next level's on its line.
- **The places.** Order 81's: each level's start and middle (the same steps of order 51's routes), under its own sky, on its side at
  844 x 390, a pixel ratio of 1; Langkaia, whose sky is Oslo's real one, by day.
- **The pictures.** Every level's start, middle and heaviest place under its own sky at both sizes (51 a size), and the same upright at
  night and at twilight, and each middle at night on its side: `~/.cache/claude-scratch-larshansen/o82/shots/before/`.

## The strip

`docs/games/shots/colour-strip.png` (the upper strip; the lower is after order 82). Its colours (start, middle):

| Level | Sky | Far | Street | Light |
|---|---|---|---|---|
| Langkaia | `#76b0e1`, `#79b1e2` | `#b7cbd7`, `#9fbed3` | `#e2e3db`, `#3b7ba5` | `#fbfbf8`, `#eaead5` |
| Akershus | `#73ade0`, `#73ade0` | `#b6cbda`, `#88b5d3` | `#80786e`, `#e0ded2` | `#d7e0dd`, `#e6e5df` |
| Rådhuset | `#78b1e1`, `#78b1e2` | `#b2c8d8`, `#afc4d3` | `#7c756c`, `#b2ab9f` | `#cfd9d9`, `#e0e1d6` |
| Slottet | `#72ade0`, `#72ade0` | (none at its start), `#b9c8c8` | `#555554`, `#534b48` | `#f6f4ef`, `#f2f1e9` |
| Holmenkollen | `#77b0e1`, `#76afe1` | `#647e6a`, `#a9c0d2` | `#dce6ed`, `#dbe6ec` | `#fcfeff`, `#eaf0f6` |
| Akerselva | `#71ace0`, `#78b1e2` | `#86ab93`, `#a6bebe` | `#694a30`, `#848683` | `#c1d3c9`, `#d0dfdc` |
| Nordmarka | `#394880`, (none) | `#324764`, `#384b69` | `#2a2839`, `#060714` | `#7281b3`, `#38404e` |
| Stortinget | (none), (none) | `#1b1922`, `#1b1921` | `#d2cdc0`, `#67615e` | `#ddd8cb`, `#e2d8bc` |
| Ekeberg | `#615367`, `#675667` | `#615169`, `#615169` | `#624146`, `#603f41` | `#cdb18f`, `#af8c76` |
| Gamle Oslo | `#121c3c`, `#121c3c` | `#31364c`, `#3f455f` | `#202133`, `#443445` | `#787778`, `#d9bb69` |
| Bygdøy | `#77b0e1`, `#72ade0` | `#83aa8f`, `#83ab8e` | `#88867b`, `#c0c1b3` | `#edeee5`, `#f2f2ee` |
| Vigelandsparken | `#75afe1`, `#73ade0` | `#90b396`, `#8eb293` | `#5e432d`, `#60432d` | `#d3ddde`, `#d6dbd8` |
| Korketrekkeren | `#5f5267`, `#5c5067` | `#af969a`, `#796965` | `#b7adc0`, `#bcafbf` | `#dbc4ad`, `#c3b4c2` |
| Østensjøvannet | `#37467e`, `#37467e` | `#4e618a`, `#53648d` | `#484852`, `#464651` | `#8c97a5`, `#838fb0` |
| Bjørvika | `#615267`, `#806468` | `#906f74`, `#8e6e75` | `#84747d`, `#514865` | `#e6be9c`, `#b99878` |
| Gamlebyen | `#151f3e`, `#0e1734` | `#191f3a`, `#20283d` | `#272532`, `#193558` | `#5a5556`, `#5c6067` |
| The encore | `#675667`, `#5d5067` | `#9c7c75`, `#9c7c74` | `#422c3c`, `#472d40` | `#b3968e`, `#b09388` |

What the strip shows: the first six of line 1 (Langkaia by day to Akerselva) and the first two of line 2 are one sky: the same blue
(`#71ace0` to `#79b1e2`, a difference no eye sees) over far colours that are the same pale blue-grey in four of them (the far layers
washed toward the day's one horizon colour). The street and the light tell them apart; the sky does not. From Nordmarka on, line 1
changes at every step; line 2 changes from Korketrekkeren on. The evening levels (Ekeberg, Korketrekkeren, Bjørvika, the encore) share
the evening sky's mauve (`#5c5067` to `#675667`) and differ in their far colours.

## Shared skies

By how each level names its sky (`sky:` in `levels/*.ts`) and by the strip:

- **One sky:** the kit's `day` gradient (`#4f96d8` to `#cde8f5`), its sun at the same place and its seven clouds (`pixelkit/sky.ts`,
  `CLOUDS`, seeded once: the same seven at the same places in every level), under Akershus, Rådhuset, Akerselva, Stortinget, Bygdøy and
  Vigelandsparken (`sky: "day"`), Slottet (`17mai`: the day sky with flags), Holmenkollen (`winterday`: the day sky with snow) and
  Langkaia by day. Stortinget never shows it (`underground`: its far layers fill the view).
- **One sky:** the kit's `evening` gradient and low sun under Ekeberg (with the Scream's five waving bands of its own over it),
  Korketrekkeren, Bjørvika and the encore.
- **Twilight:** Nordmarka and Østensjøvannet (different lines). **Night:** Gamlebyen (`night`) and Gamle Oslo (`winter`: night with
  snow), both with the northern lights (different lines).
- **One cloud set:** every level under a kit sky shows the same seven clouds; upright, order 58's cumulus and order 81's cloudlet bands
  and ridge are each level's own (a seed a level) in the hour's colours.
- **Far palettes:** each level's far layers are its own, but by day they are washed toward the one horizon colour, so they come close.
  Neighbours on a line whose skies stand less than 2 apart (CIEDE2000) and whose far colours less than 10:

| Neighbours | Sky apart | Far apart |
|---|---|---|
| Langkaia, Akershus | 1.2 | 4.5 |
| Akershus, Rådhuset | 1.2 | 7.9 |
| Rådhuset, Slottet | 1.3 | 6.8 |
| Slottet, Holmenkollen | 1.0 | 8.1 |
| Holmenkollen, Akerselva | 1.3 | 15.0 |
| Bygdøy, Vigelandsparken | 0.3 | 3.1 |

Every other pair of neighbours stands 15 or more apart in its sky and 13 or more in its far colours (Akerselva and Nordmarka 38 and
45; Ekeberg and Gamle Oslo 23 and 14; Korketrekkeren and Østensjøvannet 15 and 30). So five neighbours in a row on line 1 and the first
two on line 2 share a sky family: more than the order's six, since Slottet's and Holmenkollen's are the same day sky.

## Plain sky after dark

Order 81's count (`skyshare.py`): upright at 390 x 844, the share of the view under the bar in rows of one flat colour (97 % of a row
within 10 of its median) above the skyline, the mean of the level's three places (least, most). Each level was forced to night and to
twilight (`&sky=night`, `&sky=twilight`); the third column is under its own sky, for comparison.

| Level | Night | Twilight | Own sky |
|---|---|---|---|
| Langkaia | 43 % (29 to 65) | 27 % (2 to 55) | 24 % (by day) |
| Akershus | 27 % (22 to 30) | 20 % (14 to 29) | 19 % |
| Rådhuset | 37 % (0 to 55) | 30 % (0 to 49) | 27 % |
| Slottet | 37 % (26 to 45) | 29 % (22 to 37) | 30 % |
| Holmenkollen | 34 % (12 to 64) | 29 % (10 to 53) | 23 % |
| Akerselva | 42 % (37 to 46) | 33 % (28 to 35) | 32 % |
| Nordmarka | 40 % (0 to 81) | 11 % (0 to 33) | 11 % (twilight) |
| Stortinget | 50 % (37 to 69) | 35 % (14 to 49) | 8 % |
| Ekeberg | 24 % (2 to 43) | 20 % (0 to 37) | 20 % |
| Gamle Oslo | 34 % (30 to 40) | 33 % (29 to 38) | 34 % (night) |
| Bygdøy | 27 % (19 to 34) | 22 % (12 to 27) | 21 % |
| Vigelandsparken | 58 % (43 to 67) | 37 % (25 to 50) | 26 % |
| Korketrekkeren | 60 % (38 to 74) | 20 % (2 to 33) | 20 % |
| Østensjøvannet | 45 % (28 to 65) | 43 % (26 to 63) | 43 % (twilight) |
| Bjørvika | 40 % (32 to 47) | 32 % (27 to 38) | 31 % |
| Gamlebyen | 64 % (46 to 85) | 59 % (43 to 78) | 64 % (night) |
| The encore | 34 % (26 to 41) | 30 % (22 to 35) | 29 % |

At night the plain sky is 24 to 64 % of the upright view (a mean of 41 %); at twilight 11 to 59 % (a mean of 30 %); by day under
their own skies 8 to 32 %. Gamlebyen is the plainest in both (its upright sky is a dark gradient with faint stars and the northern
lights' band, its far ridge almost the sky's colour), then Korketrekkeren and Vigelandsparken at night and Østensjøvannet at
twilight (a blue gradient with a skein of geese). The count reads a flat dark wall as sky too (Stortinget's tunnel at night, 50 %):
it is the same count before and after.

## Him, in the colour test (done first, before any sky)

Until order 82 the colour test checked enemies, roles and platforms against every level's fields and skies, but not him (`state.md`
V3, V3.1-2). His 82 pixels standing (`pixelkit/him.ts`, `HIM.stand`): a fifth are his tunic's blues (`#2b4c8c`, `#2850c8`,
`#24448f`), a fifth skin, a fourteenth white (the pompom and the knit band), the rest iron, leather and the cape's wood. On a phone he
is a small blue and white figure, and the page dims him after dusk (`dressed`). The test added (`render/palette.test.ts`, "him,
against every ground and sky"): by day his blue, after dusk his white, as the page dims him, each stand 10 or more off every field of
every level and every colour of the sky it is drawn under, in every hour every level can show. As it was:

| Hour | What of him | The least distance, and where |
|---|---|---|
| Day | his blue | 10.2 (`#546485`, Bjørvika's far layer, by day) |
| Evening | his white | 10.4 (`#ffffff`, Langkaia) |
| Twilight | his white | 14.1 |
| Night | his white | 13.6 (the sky's star `#ffffff`, Langkaia) |

It was shown to fail on planted colours: `#2d4f90` beside him by day (his blue 1.1 off it), `#c8cad4` after dusk (his white 6.4, 3.0
and 1.1). Two other rules were tried and dropped, as they could not fail: "his blue or his white, whichever stands further, 20 or more
off" (they are about 60 apart, so no colour comes near both), and "at least half of his pixels 10 or more off any one colour" (a search
of the colour grid found no colour that takes more than 34 % of him by day, `#2a3c54`, or 40 % at night, `#362a30`).
