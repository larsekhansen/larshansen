# Order 96: a sky never empty (after)

The hand-back of the order 96 implementer, on the branch `sky` from origin/main 88ea823. Before: `before.md` (how everything was
counted, and what there was). The aspects and the score proposed: `aspects.md`. The decision: ADR 0078. The tools and their outputs:
`~/.cache/claude-scratch-larshansen/o96/` (`bin/`, `work/`), the pictures in `shots/`. Every share here is counted in bun from the
upright frame as `render/upright.test.ts` composes it, or from pictures of the builds stepped by hand in headless Firefox; nobody has
seen any of it move.

## 1. Each item

1. **The upright sky (#256): done.** Every level's tall sky holds more than a gradient, by day and after dark, as `COLOUR.md` gives
   its hour and weather (part 2): high thin cloud in bands, low cloud lying along the far ridge's foot, the moon's soft halo, gulls
   by the sea and the river, the contrail crossing slowly, and under Holmenkollen's grey cover its bellies and seam. By the test's
   count (the order's measure) every level's plain rows over his head are 25.0 % of the screen or under under every sky (Gamlebyen by
   day 36.7 % and at evening 30.9 % before), and the upright test now holds 30 % by day, at its own hour and at night. The order's
   58 % and 39 % were order 82's picture count at a pixel ratio of 1 (`before.md`); on today's view the test's count gave 25.0 and 24.8
   for Gamlebyen and Østensjøvannet at night before, 21.1 and 23.5 after. The stricter eye's count (order 81's rule, added to
   `render/uprightframe.ts` and printed by the test) went down in every level but Holmenkollen at night (26.3 → 27.0) and the
   underground Stortinget; it is 30 % or over only at night at Slottet (30.0), Østensjøvannet (30.4) and Stortinget (34.8, its
   station's roof). A sky-share figure of the eye's is not held by any test.
2. **The kit's snow over the read stretch (#289): done.** On the viking page the kit's flakes keep off what the near motes keep off
   (thinned over 14 px round it, each at its own distance), opt-in in feel's file; the kit and the front page are unchanged. The frame
   walk's `airFaults` counts the kit's snow where a level snows and finds none; along the classic routes upright the snow met what he
   reads in every frame before (part 3).
3. **Order 86's loose ends (#290): done.**
   1. *Akershus's mid-ground pops*: none now (11 → 0; 19 → 0 over the game), as much hidden as before in every level; held by
      `fore.test.ts` (part 4).
   2. *`starSheet`, `flakeSheet`, `seeded(53)`*: none bunches (`before.md`); left unhashed, as the order says to hash only if they
      bunch. The one bias is Lehmer's first draw at an edge (x 0, y 2, offset 0).
   3. *The Østensjøvannet band piece*: looked at upright at its start, middle and by day (`work/ov-band.png`). The rock and the reeds on
      the near bank are the darkest shapes on a dark bank (the rock's mean luma 39 to 52 against the bank's 50 to 60, its darkest 23 to
      30; him and the figures 150 and over), under the pad's buttons. They read as near ground to me and do not pull the eye from him:
      left where they are.
   4. *What moves in a second*: counted in all sixteen levels and the encore, upright and on its side, before and after (part 4).
   The sheep's seeds are left alone.

## 2. Each level's plain share, before and after, and what its sky holds

The test's count (rows over his head with detail on under 1 % of the row, as a share of the screen under the bar; the most over five
places of the route at 390 x 844 and 360 x 640), before → after, %:

| Level | its own hour | by day | at evening | at twilight | at night | the most, the test / the eye |
|---|---|---|---|---|---|---|
| Langkaia | 18.7 → 15.4 | 23.5 → 18.0 | 20.2 → 15.7 | 15.2 → 11.3 | 18.7 → 15.4 | 23.5 → 18.0 / 28.7 → 25.7 |
| Akershus | 22.8 → 19.3 | 22.8 → 19.3 | 17.0 → 13.5 | 14.8 → 11.7 | 20.4 → 16.7 | 22.8 → 19.3 / 25.2 → 23.0 |
| Rådhuset | 17.2 → 15.7 | 17.2 → 15.7 | 22.8 → 21.4 | 16.9 → 16.6 | 15.7 → 14.8 | 22.8 → 21.4 / 14.3 → 12.6 |
| Slottet | 21.7 → 17.8 | 21.7 → 17.8 | 22.0 → 17.0 | 20.5 → 16.9 | 24.0 → 22.3 | 24.0 → 22.3 / 31.1 → 30.0 |
| Holmenkollen | 19.6 → 18.7 | 19.6 → 18.7 | 18.0 → 17.4 | 15.4 → 14.8 | 19.1 → 16.5 | 19.6 → 18.7 / 26.3 → 27.0 |
| Akerselva | 15.4 → 11.3 | 15.4 → 11.3 | 16.1 → 12.0 | 13.7 → 9.8 | 17.4 → 15.4 | 17.4 → 15.4 / 26.3 → 24.6 |
| Nordmarka | 14.1 → 7.8 | 21.1 → 12.4 | 18.0 → 9.3 | 14.1 → 7.8 | 12.4 → 12.6 | 21.1 → 12.6 / 21.3 → 17.4 |
| Stortinget | 1.8 → 1.8 | 1.8 → 1.8 | 1.8 → 1.8 | 1.8 → 1.8 | 24.3 → 24.3 | 24.3 → 24.3 / 34.8 → 34.8 |
| Ekeberg | 24.3 → 21.5 | 25.4 → 22.6 | 24.3 → 21.5 | 18.3 → 17.2 | 17.0 → 17.0 | 25.4 → 22.6 / 24.6 → 22.8 |
| Gamle Oslo | 14.8 → 11.1 | 25.2 → 13.3 | 20.2 → 10.4 | 14.6 → 7.8 | 14.8 → 11.1 | 25.2 → 13.3 / 25.2 → 19.6 |
| Bygdøy | 21.1 → 15.9 | 21.1 → 15.9 | 19.8 → 15.0 | 18.9 → 16.1 | 22.6 → 20.0 | 22.6 → 20.0 / 30.2 → 28.0 |
| Vigelandsparken | 16.3 → 13.7 | 16.3 → 13.7 | 18.7 → 13.3 | 16.1 → 12.2 | 23.3 → 19.6 | 23.3 → 19.6 / 28.3 → 26.3 |
| Korketrekkeren | 15.0 → 12.8 | 13.0 → 11.3 | 15.0 → 12.8 | 10.4 → 9.3 | 13.3 → 13.0 | 15.0 → 13.0 / 20.0 → 20.0 |
| Østensjøvannet | 21.7 → 18.9 | 28.9 → 25.0 | 27.6 → 24.1 | 21.7 → 18.9 | 24.8 → 23.5 | 28.9 → 25.0 / 32.0 → 30.4 |
| Bjørvika | 15.9 → 11.3 | 15.0 → 10.7 | 15.9 → 11.3 | 11.1 → 8.0 | 11.1 → 8.3 | 15.9 → 11.3 / 20.5 → 18.4 |
| Gamlebyen | 25.0 → 21.1 | 36.7 → 18.7 | 30.9 → 16.7 | 25.0 → 13.9 | 25.0 → 21.1 | 36.7 → 21.1 / 36.3 → 27.0 |
| the encore | 10.7 → 9.8 | 9.8 → 8.0 | 10.7 → 9.8 | 7.2 → 6.1 | 7.8 → 7.8 | 10.7 → 9.8 / 12.4 → 12.2 |

The eye's count (a row empty when 97 % of it lies within 10 of its median), before → after, %:

| Level | its own hour | by day | at evening | at twilight | at night |
|---|---|---|---|---|---|
| Langkaia | 28.7 → 25.7 | 25.0 → 20.7 | 24.1 → 19.1 | 21.1 → 17.6 | 28.7 → 25.7 |
| Akershus | 25.2 → 22.2 | 25.2 → 22.2 | 18.7 → 15.7 | 18.3 → 15.2 | 25.2 → 23.0 |
| Rådhuset | 13.6 → 10.7 | 13.6 → 10.7 | 14.3 → 12.6 | 12.4 → 11.7 | 13.3 → 10.7 |
| Slottet | 24.0 → 20.4 | 24.0 → 20.4 | 24.9 → 20.7 | 24.6 → 22.3 | 31.1 → 30.0 |
| Holmenkollen | 22.8 → 22.4 | 22.8 → 22.4 | 20.7 → 17.6 | 17.2 → 16.7 | 26.3 → 27.0 |
| Akerselva | 18.9 → 15.0 | 18.9 → 15.0 | 19.1 → 15.4 | 18.5 → 14.8 | 26.3 → 24.6 |
| Nordmarka | 18.7 → 9.8 | 21.3 → 12.0 | 21.3 → 11.7 | 18.7 → 9.8 | 18.3 → 17.4 |
| Stortinget | 10.0 → 10.0 | 10.0 → 10.0 | 26.7 → 26.7 | 26.7 → 26.7 | 34.8 → 34.8 |
| Ekeberg | 24.6 → 22.0 | 24.6 → 22.0 | 24.6 → 22.0 | 21.3 → 20.2 | 22.8 → 22.8 |
| Gamle Oslo | 23.9 → 19.6 | 25.2 → 14.6 | 25.2 → 13.9 | 22.0 → 11.7 | 23.9 → 19.6 |
| Bygdøy | 23.9 → 18.5 | 23.9 → 18.5 | 23.7 → 18.0 | 22.6 → 18.7 | 30.2 → 28.0 |
| Vigelandsparken | 18.3 → 16.5 | 18.3 → 16.5 | 16.9 → 12.6 | 13.7 → 11.6 | 28.3 → 26.3 |
| Korketrekkeren | 17.6 → 15.7 | 14.6 → 12.8 | 17.6 → 15.7 | 12.8 → 11.1 | 20.0 → 20.0 |
| Østensjøvannet | 27.0 → 23.9 | 30.9 → 27.8 | 30.9 → 27.8 | 27.0 → 23.9 | 32.0 → 30.4 |
| Bjørvika | 18.9 → 15.2 | 16.9 → 13.4 | 18.9 → 15.2 | 18.4 → 14.8 | 20.5 → 18.4 |
| Gamlebyen | 33.3 → 27.0 | 36.3 → 18.5 | 36.3 → 16.7 | 32.8 → 17.4 | 33.3 → 27.0 |
| the encore | 12.4 → 11.5 | 9.8 → 8.3 | 12.4 → 11.5 | 8.0 → 6.5 | 12.2 → 12.2 |

What each sky now holds is `COLOUR.md`'s "What each tall sky holds" (a row a level: what order 96 added, what was there). In short:
high thin cloud everywhere but Rådhuset (rain) and Holmenkollen (its cover), and never at night; low cloud along the ridge in every
level with a ridge (after dark lit from under by the town where it has a glow: Langkaia, Rådhuset, Ekeberg, Gamle Oslo, Bjørvika,
Gamlebyen); the moon's halo after dark wherever the kit's moon shows; gulls at Langkaia, Akershus, Akerselva, Bygdøy and Bjørvika; a
plane's light after dusk added at Langkaia, Ekeberg, Gamle Oslo, Korketrekkeren and Bjørvika; fair-weather clouds added by day and at
twilight at Nordmarka, Gamle Oslo and Gamlebyen; the cover's bellies at Holmenkollen.

Where the plain rows were (marked row by row, `bin/skypng.ts MARK=1`): most in a band between the far ridge's foot and the far view, in
every level alike; the low cloud lies there now. What is left at night is mostly that band where no town's glow lights the low cloud
(Østensjøvannet, Bygdøy and Slottet at night are not their own hours) and the gaps between the thin clouds near the bar.
