# Order 86: before

Vikingfjorden on `origin/main` (d6caa7e, order 85 merged), as order 86 (`docs/games/orders/86-depth-that-lives.md`) found it. Pictures
as each phone takes them (`tools/shots.ts --phone=iphone` upright and `--phone=android-side`), each level's start and middle and three
frames a second apart at Langkaia, Holmenkollen and Østensjøvannet: `~/.cache/claude-scratch-larshansen/o86/shots/before/`. The scripts
that counted are under `~/.cache/claude-scratch-larshansen/o86/bin/` (named below).

## What moves on its own

Six depth canvases (the far layers at 0.12, 0.2 and 0.4 of the camera's speed, the mid-ground at 0.6, the street at 1, the near band
at 1.5) and the sky. What moved with the camera held still, by `moving.ts` (each layer drawn at clocks 600, 620, 640 and 660 at three
cameras along the level, on a phone on its side and upright; a layer whose drawing changes with the clock alone moves on its own):

| Level | Layers moving on their own | Which |
|---|---|---|
| Langkaia | 5 | the sky, far 0.2 and 0.4 (clouds, the boats), the street's backdrop (the Opera's flags), the tall sky |
| Akershus | 4 | the sky, far 0.2 and 0.4, the tall sky |
| Rådhuset | 4 | the sky, far 0.2 and 0.4, the tall sky |
| Slottet | 5 | the sky, far 0.12 and 0.2, the street's backdrop, the tall sky |
| Holmenkollen | 4 | the sky, the kit's snow in front, the tall sky, the street's backdrop |
| Akerselva | 5 | the sky, far 0.12 and 0.2, the street's backdrop, the tall sky |
| Nordmarka | 3 | the sky, the street's backdrop, the tall sky |
| Stortinget | 2 | the sky (none shows), the street's backdrop |
| Ekeberg | 4 | the sky, far 0.12, the street's backdrop, the tall sky |
| Gamle Oslo | 5 | the sky, far 0.2, the street's backdrop, the kit's snow in front, the tall sky |
| Bygdøy | 4 | the sky, far 0.2 and 0.4, the tall sky |
| Vigelandsparken | 3 | the sky, the street's backdrop, the tall sky |
| Korketrekkeren | 4 | the sky, far 0.12, the street's backdrop, the tall sky |
| Østensjøvannet | 4 | the sky, far 0.12, the street's backdrop, the tall sky |
| Bjørvika | 4 | the sky, far 0.12, the street's backdrop, the tall sky |
| Gamlebyen | 3 | the sky, the street's backdrop, the tall sky |
| The encore | 2 | the sky, the tall sky |

The mid-ground (order 81) and the near band never moved on their own. Nothing drifted between the far layers and the lane: no mist, no
smoke, no birds below the sky, no motes. In the pictures three frames a second apart only the clouds and a far boat moved.

## The upright frame (#245, #256)

- **The band, upright**: it rests with its foot at the view's foot. On the iPhone upright the lane stands about two thirds down and the
  band under a tall slab of ground fill, much of it under the pad's buttons, where it is clipped away (ADR 0043): in the pictures it
  hardly shows. By `depthnums.ts` (a model: him on the street two thirds down a 235 x 508 view, every 48 px along the level), the band's
  highest top stood this far under his feet (median, art pixels): see the table in `after.md`, column "before".
- **The plain sky, upright**: the share of the view's rows above the skyline that are empty (97 % of a row within 10 of its median;
  order 85's `skyshare.py`), at each level's own hour, start and middle: Akerselva 15 %, Akershus 18, Bjørvika 17, Bygdøy 21, Ekeberg
  23, the encore 31, Gamlebyen 16, Holmenkollen 37, Korketrekkeren 15, Langkaia 26, Gamle Oslo 9, Nordmarka 9, Østensjøvannet 31,
  Rådhuset 2, Slottet 11, Stortinget 10, Vigelandsparken 16. (Order 82 counted each level at night and by day over the sky alone; these
  count the view at the level's own hour, so they are not the same numbers as #256's.)

## The far views (#255)

The colour strip (`tools/glance/colours.ts` at 844 x 390, `strip.py`; order 82's places) on origin/main's build. The far colours of
neighbours on a line, CIEDE2000 (the larger of start's and middle's):

| Neighbours | Far apart |
|---|---|
| Langkaia, Akershus | 4.4 |
| Akershus, Rådhuset | 7.4 |
| Rådhuset, Slottet | 6.5 |
| Slottet, Holmenkollen | 8.5 |
| Holmenkollen, Akerselva | 17.9 |
| Akerselva, Nordmarka | 49.2 |
| Nordmarka, Stortinget | 21.9 |
| Stortinget, Ekeberg | 21.3 |
| Ekeberg, Gamle Oslo | 14.8 |
| Bygdøy, Vigelandsparken | 6.9 |
| Vigelandsparken, Korketrekkeren | 34.8 |
| Korketrekkeren, Østensjøvannet | 28.0 |
| Østensjøvannet, Bjørvika | 22.4 |
| Bjørvika, Gamlebyen | 35.3 |

Five pairs under 10: the day levels' far views were all one pale blue-grey (each far layer washed toward the sky's horizon by day).

## The mid-ground at water (#252) and the first frames (#254)

- A mid-ground piece that would stand over water, a pit or a ledge's paint was not drawn: it vanished between one frame and the next.
  By `depthnums.ts` (the camera stepping 6 px at widths 240 and 420): see `after.md`, column "before".
- The first scene waits for feel's file, so a level with a look opens with its own sky. Only where feel's file did not come (a failed
  load) did the haze fade toward the look's horizon over the kit's sky, and stay so.

## Seeds (#253)

The kit's `seeded` is Lehmer's: near seeds give near first numbers. Order 82 hashed the seeds of the sky's clouds (`alive/heavens.ts`).

## Cost

- First script 58,480 bytes gzipped (GNU gzip of `dist/assets/index-*.js`).
- The frame's cost on the Pi and the suite's time: measured in the same hour as the branch's, in `after.md`.
