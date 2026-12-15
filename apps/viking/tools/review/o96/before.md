# Order 96: a sky never empty (before)

Looked at on the branch `sky` from origin/main (88ea823, order 95 merged) before anything of order 96 was changed. The tools are in
`~/.cache/claude-scratch-larshansen/o96/bin/`, their outputs in `work/`, the pictures in `shots/before/`.

## How it was looked at

- **The plain sky, the test's count** (`bin/plain.ts`, which runs `flats` in `render/uprightframe.ts` as `render/upright.test.ts` does):
  upright at 390 x 844 at 3 and 360 x 640 at 3, at the five places of each level's route (the start, the highest, the middle, the end and
  one more), the rows over his head from the bar's foot to his head where under 1 % of the row's pixels differ from a neighbour by over
  24 (summed RGB), as a share of the screen under the bar; the most over the places and sizes. One run a sky: its own hour (Langkaia's
  is the night), day, evening, twilight, night. `work/plain-before-<sky>.tsv`.
- **The plain sky, the eye's count** (order 81's rule, added to `uprightframe.ts` as `rows(…, eye)` and `Flats.empty`): the same rows,
  but a row is empty when 97 % of its pixels lie within 10 of the row's median on every channel. A gradient alone, or a scatter of stars
  one pixel each, passes the test's count (each star is a neighbour difference) but is empty to this one. The order's figures (58 %
  Gamlebyen at night, 39 % Østensjøvannet) came from order 82's picture count (`skyshare.py` on screenshots at a pixel ratio of 1,
  before order 84 made `k` 5); on today's view and today's art neither count gives anything near them.
- **Bunching** (`bin/bunch.ts`): each of `starSheet` (`alive/upright.ts`), `flakeSheet` (the same file) and `seeded(53)`
  (`render/backdrop.ts`, the far houses' offsets) drawn as the code draws them; the Clark-Evans ratio of nearest neighbours against the
  same count from 200 random seeds (5th to 95th), a chi-square over an 8 x 8 grid, the first point of each, points sharing a pixel.
- **Pictures**: the before build (`before-dist`, first script 59,398 bytes gzipped) served on 5186 and stepped by hand in headless
  Firefox with `?debug`: every level upright at its middle under its own hour, by day and at night, and its start
  (`shots/before/places/`, 73); each level's middle at steps 600 and 660 upright and on its side (`move/`, `moveside/`, 34 + 34).

## What there was

The plain rows over his head, as a share of the screen under the bar: the test's count / the eye's count (%, the most over five
places and two sizes):

| Level | its own hour | by day | at evening | at twilight | at night |
|---|---|---|---|---|---|
| Langkaia | 18.7 / 28.7 | 23.5 / 25.0 | 20.2 / 24.1 | 15.2 / 21.1 | 18.7 / 28.7 |
| Akershus | 22.8 / 25.2 | 22.8 / 25.2 | 17.0 / 18.7 | 14.8 / 18.3 | 20.4 / 25.2 |
| Rådhuset | 17.2 / 13.6 | 17.2 / 13.6 | 22.8 / 14.3 | 16.9 / 12.4 | 15.7 / 13.3 |
| Slottet | 21.7 / 24.0 | 21.7 / 24.0 | 22.0 / 24.9 | 20.5 / 24.6 | 24.0 / 31.1 |
| Holmenkollen | 19.6 / 22.8 | 19.6 / 22.8 | 18.0 / 20.7 | 15.4 / 17.2 | 19.1 / 26.3 |
| Akerselva | 15.4 / 18.9 | 15.4 / 18.9 | 16.1 / 19.1 | 13.7 / 18.5 | 17.4 / 26.3 |
| Nordmarka | 14.1 / 18.7 | 21.1 / 21.3 | 18.0 / 21.3 | 14.1 / 18.7 | 12.4 / 18.3 |
| Stortinget | 1.8 / 10.0 | 1.8 / 10.0 | 1.8 / 26.7 | 1.8 / 26.7 | 24.3 / 34.8 |
| Ekeberg | 24.3 / 24.6 | 25.4 / 24.6 | 24.3 / 24.6 | 18.3 / 21.3 | 17.0 / 22.8 |
| Gamle Oslo | 14.8 / 23.9 | 25.2 / 25.2 | 20.2 / 25.2 | 14.6 / 22.0 | 14.8 / 23.9 |
| Bygdøy | 21.1 / 23.9 | 21.1 / 23.9 | 19.8 / 23.7 | 18.9 / 22.6 | 22.6 / 30.2 |
| Vigelandsparken | 16.3 / 18.3 | 16.3 / 18.3 | 18.7 / 16.9 | 16.1 / 13.7 | 23.3 / 28.3 |
| Korketrekkeren | 15.0 / 17.6 | 13.0 / 14.6 | 15.0 / 17.6 | 10.4 / 12.8 | 13.3 / 20.0 |
| Østensjøvannet | 21.7 / 27.0 | 28.9 / 30.9 | 27.6 / 30.9 | 21.7 / 27.0 | 24.8 / 32.0 |
| Bjørvika | 15.9 / 18.9 | 15.0 / 16.9 | 15.9 / 18.9 | 11.1 / 18.4 | 11.1 / 20.5 |
| Gamlebyen | 25.0 / 33.3 | 36.7 / 36.3 | 30.9 / 36.3 | 25.0 / 32.8 | 25.0 / 33.3 |
| the encore | 10.7 / 12.4 | 9.8 / 9.8 | 10.7 / 12.4 | 7.2 / 8.0 | 7.8 / 12.2 |

So by the test's count (the order's measure) only Gamlebyen by day (36.7) and at evening (30.9) were over 30 %; every level was at
25 % or under at its own hour. By the eye's count Gamlebyen (33 to 36 under every sky), Østensjøvannet (by day, at evening and at
night), Slottet and Bygdøy at night and Stortinget at night (its station's roof, not a sky) were over 30.

Where the plain rows lay, marked row by row on the plainest places (`bin/skypng.ts` with `MARK=1`): two places, every level alike.
First, between the high clouds near the bar, where the sky is its gradient and a few streaks. Second, and the most, a band 30 to 50 art
px tall between the far ridge's foot and the far view round him, where the ridge, the air and the haze over it are one flat colour.
At night the stars break the test's rows (each is a neighbour difference) but not the eye's.

**Bunching** (`work/bunch-before.txt`): none of the three bunch. The Clark-Evans ratios lie inside random seeds' 5th to 95th range
(the night's far stars 0.98 against 0.89 to 1.11; near 0.95 against 0.79 to 1.22; twilight 0.90 and 1.16; the flakes 1.05 and 0.95,
both sheets together 1.04), the grid chi-square 0.44 to 1.23, no two night stars in one pixel. The one bias is Lehmer's first draw
(near 0 for a small seed): each star sheet's first star sits at x 0, each flake sheet's first flake at y 2, the first far house at
offset 0. A point at the edge, not a clump.
