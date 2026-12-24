# Order 125: no stall at first sight, after

The implementer's hand-back for `orders/125-no-stall-at-first-sight.md`, on `ahead` (from origin/main `ff043bc`). Before: `before.md`;
scores: `aspects.md`; the decision: ADR 0103. Scratch and every raw table: `~/.cache/claude-scratch-larshansen/o125/`.

**The kit was touched**: `packages/pixelkit/src/paint.ts` has two opt-ins, both unset unless a page sets them, and only the viking page does.
`STONEWORK.square` paints one kept square of stonework; why: the kit asks and paints each of its 16,384 pixels, and three such squares came
in at once at Akershus's start (49,152 rectangles in one frame, the longest stall there). `MIXED.by` keeps a mixed colour; why: painters mix
the same two tones for every pixel of a darker brick. Unset, the kit runs the code it ran.

**A few things read on the way, before the numbers**

- **The browser's own clearing up** costs 12 to 60 ms in some frame or other of every route, before and after, with something made in that
  frame or not. It is not what this order is about, and it is not gone. The game plays the same steps each time, so the tool runs each route
  twice and counts each frame at the quicker of the two.
- **The quality ladder** (`src/game/ladder.ts`) reads the 95th percentile of the last 120 gaps, so one frame of 235 ms never moved it, nor
  two or five: it takes six slow frames in 120. It did not step down for a frame that made something before this order, and does not now.

## 1. Each section of the order

| Section | State | Why |
|---|---|---|
| 1 the tool and the guard | Done | `tools/first.ts`; `game/making.test.ts` counts rectangles and pixels written, needs no clock, and has a control: with Akershus's stonework made as on main it counts 66,889 in a frame where 16,000 is the limit (the most any level makes now is 12,887, Bygdøy upright) |
| 2 the runs | Partly | From 143 frames over to 58, the worst from 242 ms to 25; the aim was none (below) |
| 3 the way in | Partly | About two thirds of today's, not half (below) |
| 4 if there is room | Done | The light at Akerselva and Ekeberg on their side costs 0.9 to 2.7 ms at all ten places now, where five were over 3 (3.5 to 3.9): the shafts were worked out anew each frame before their kept sheet was asked for. #433 items 2 and 4: Gamle Oslo's brick and windows are pieces, 4 to 8 ms a frame less at its three heaviest places; the opera is left out once he is well past it |

## 2. The runs: the table

`tools/first.ts`, as in `before.md`: over 12 ms and something made, then the most any frame was over; two passes each, main and this code turn about,
level by level, in the same night. Ekeberg, Gamle Oslo and Vigelandsparken were changed once more afterwards and timed again, main beside them. The
last two columns are the megapixels of canvas kept at the end of a visit.

<!-- RUNS -->
| Level | Upright, before | after | On its side, before | after | Kept, MP: upright | side |
|---|---|---|---|---|---|---|
| Langkaia | 1, 19.2 | 1, 12.9 | 1, 15.5 | 1, 13.3 | 4.5 → 4.6 | 4.0 → 4.0 |
| Akershus | 12, 102.4 | 0, 9.7 | 15, 77.7 | 1, 12.2 | 7.0 → 7.0 | 70.3 → 11.6 |
| Rådhuset | 4, 20.8 | 0, 9.2 | 4, 25.0 | 0, 10.2 | 4.1 → 4.2 | 111.2 → 25.0 |
| Slottet | 9, 73.1 | 10, 21.9 | 11, 74.5 | 8, 18.2 | 4.0 → 3.7 | 3.5 → 3.2 |
| Holmenkollen | 2, 16.6 | 0, 10.6 | 3, 20.5 | 0, 7.1 | 4.6 → 4.7 | 3.2 → 3.3 |
| Akerselva | 7, 23.7 | 2, 13.7 | 6, 43.6 | 1, 13.1 | 3.4 → 3.3 | 2.9 → 2.9 |
| Nordmarka | 1, 12.6 | 0, 11.5 | 0, 10.0 | 0, 9.5 | 6.9 → 5.6 | 6.0 → 4.8 |
| Stortinget | 1, 20.1 | 2, 15.1 | 0, 11.7 | 1, 13.6 | 3.6 → 3.5 | 2.8 → 2.7 |
| Ekeberg | 4, 66.6 | 2, 14.4 | 4, 63.2 | 2, 12.5 | 3.7 → 3.5 | 2.9 → 2.7 |
| Gamle Oslo | 3, 15.4 | 3, 19.1 | 4, 19.1 | 1, 12.7 | 18.9 → 9.9 | 17.3 → 8.4 |
| Bygdøy | 9, 237.8 | 4, 15.3 | 9, 215.9 | 3, 16.4 | 7.9 → 7.9 | 7.6 → 7.4 |
| Vigelandsparken | 3, 28.5 | 2, 17.9 | 3, 22.0 | 1, 17.3 | 3.1 → 3.0 | 2.5 → 2.4 |
| Korketrekkeren | 0, 10.1 | 0, 8.2 | 1, 12.1 | 3, 16.3 | 3.3 → 3.2 | 2.9 → 2.8 |
| Østensjøvannet | 9, 241.8 | 0, 10.2 | 0, 9.5 | 1, 12.4 | 3.5 → 3.5 | 1.9 → 1.9 |
| Bjørvika | 1, 14.3 | 0, 11.9 | 2, 14.0 | 1, 14.2 | 3.1 → 3.0 | 2.9 → 2.8 |
| Gamlebyen | 3, 44.9 | 1, 15.7 | 2, 30.2 | 1, 14.1 | 4.8 → 4.1 | 3.6 → 2.8 |
| The encore | 4, 27.3 | 4, 25.4 | 5, 29.0 | 2, 23.3 | 2.7 → 2.5 | 2.4 → 2.2 |
| **All** | **73, 242** | **31, 25** | **70, 216** | **27, 23** | 89 → 77 | 248 → 91 |
<!-- /RUNS -->

**What it reaches.** No frame that made something is over at Akershus upright (102 ms over before, 10 now) nor at Rådhuset either way up; Akershus on its side has
one, at 12.2. The two worst of all, Fram's hall (238) and the mud at Østensjøvannet (242), are 15 and 10. Of 143 frames over in all thirty-four runs 58
are left: 43 of them 12 to 16 ms over, ten 16 to 20, five 20 to 25 (two at Slottet, three in the encore). **The aim of none over 12 is not reached everywhere.** What is left over 14, and why:

- **Slottet, 22 upright and 18 on its side**: the palace, the University and the town houses. A front's painter is run for its first 96 columns at once, and its code
  is cold the first time: the same painter's second stretch is quicker. The 17 May crowd makes this level's frames uneven before and after.
- **The encore, 25 and 23**: the two faces in the talk, painted when each first speaks. They cannot be made in strips; they are seen whole.
- **Gamle Oslo, 19 upright at x 90**: the first frames after the way in; sixteen small things at once.
- **The Monolith, 18 and 17**: which body a pixel belongs to is worked out for all of it before the first strip.
- **Bygdøy 15 and 16, Gamlebyen 16 and 14, Korketrekkeren 16 on its side, Stortinget 15, Ekeberg 14, Bjørvika 14**: several small pieces in one frame, none of them large.

**A frame slow in both passes with little or nothing made** is there too, in main's runs as in these, now one step and now another from build to build (Ekeberg
at step 1848 was 56 ms over in one build and nothing in the next, with nothing changed there): the browser compiling anew what it had compiled. Not
something a piece can be blamed for, and not mended here.

## 3. The way in

The first frame in from the line's map, cold, in ms; "over" is over the same frame drawn again at once. The aim was half.

<!-- WAYS -->

Upright:

| Level | Cold, before → after | Over the same frame again, before → after | Of it left | Before order 124, over | Second visit, before → after |
|---|---|---|---|---|---|
| Langkaia | 157 → 118 | 132 → 95 | 72 % | 98 | 35 → 32 |
| Akershus | 202 → 136 | 180 → 116 | 64 % | 91 | 34 → 33 |
| Rådhuset | 187 → 128 | 166 → 107 | 65 % | 87 | 34 → 33 |
| Slottet | 379 → 232 | 352 → 205 | 58 % | 221 | 39 → 37 |
| Holmenkollen | 253 → 181 | 229 → 158 | 69 % | 109 | 36 → 36 |
| Akerselva | 253 → 170 | 223 → 143 | 64 % | 103 | 41 → 38 |
| Nordmarka | 157 → 132 | 131 → 107 | 82 % | 126 | 32 → 32 |
| Stortinget | 74 → 64 | 60 → 50 | 83 % | 60 | 21 → 20 |
| Ekeberg | 241 → 166 | 209 → 136 | 65 % | 132 | 44 → 42 |
| Gamle Oslo | 205 → 144 | 179 → 118 | 66 % | 173 | 34 → 35 |
| Bygdøy | 230 → 155 | 208 → 135 | 65 % | 119 | 31 → 31 |
| Vigelandsparken | 276 → 187 | 253 → 166 | 65 % | 128 | 33 → 32 |
| Korketrekkeren | 278 → 180 | 252 → 156 | 62 % | 116 | 37 → 35 |
| Østensjøvannet | 145 → 120 | 121 → 97 | 80 % | 123 | 30 → 30 |
| Bjørvika | 211 → 145 | 183 → 119 | 65 % | 93 | 40 → 40 |
| Gamlebyen | 150 → 108 | 125 → 84 | 68 % | 123 | 35 → 34 |
| The encore | 217 → 104 | 198 → 84 | 42 % | 190 | 25 → 24 |
| **All added** | | **3202 → 2076** | **65 %** | **2092** | |

On its side:

| Level | Cold, before → after | Over the same frame again, before → after | Of it left | Before order 124, over | Second visit, before → after |
|---|---|---|---|---|---|
| Langkaia | 111 → 100 | 90 → 78 | 86 % | 60 | 31 → 31 |
| Akershus | 170 → 131 | 150 → 112 | 75 % | 64 | 33 → 33 |
| Rådhuset | 148 → 110 | 129 → 91 | 70 % | 61 | 30 → 29 |
| Slottet | 368 → 239 | 344 → 215 | 63 % | 203 | 36 → 34 |
| Holmenkollen | 176 → 132 | 156 → 113 | 73 % | 65 | 33 → 31 |
| Akerselva | 243 → 182 | 215 → 157 | 73 % | 105 | 40 → 36 |
| Nordmarka | 132 → 125 | 106 → 100 | 94 % | 110 | 33 → 33 |
| Stortinget | 72 → 64 | 58 → 51 | 87 % | 59 | 20 → 20 |
| Ekeberg | 251 → 174 | 217 → 142 | 65 % | 124 | 44 → 43 |
| Gamle Oslo | 150 → 130 | 129 → 109 | 85 % | 127 | 30 → 29 |
| Bygdøy | 188 → 142 | 169 → 124 | 73 % | 95 | 28 → 29 |
| Vigelandsparken | 246 → 191 | 225 → 172 | 76 % | 107 | 30 → 28 |
| Korketrekkeren | 233 → 162 | 208 → 140 | 67 % | 81 | 35 → 32 |
| Østensjøvannet | 126 → 116 | 104 → 95 | 91 % | 103 | 29 → 28 |
| Bjørvika | 180 → 129 | 154 → 104 | 68 % | 68 | 37 → 35 |
| Gamlebyen | 102 → 93 | 80 → 72 | 90 % | 84 | 30 → 29 |
| The encore | 165 → 98 | 149 → 83 | 56 % | 156 | 21 → 21 |
| **All added** | | **2682 → 1957** | **73 %** | **1671** | |
<!-- /WAYS -->

**Not reached: the way in is about two thirds of what it was upright and three quarters on its side, not half**; only the encore is under half, upright. Why: in the first frame everything in view is new at
once, and nothing of it can wait without being seen to. What was wasteful in it is gone; what is left is spread thin over some three hundred
functions, a few ms each at most, most of it code the browser runs for the first time and has not compiled (the second visit makes as little and
is 30 to 45 ms). The next step would be to make the first view while he stands at the door on the map (ADR 0103, "Tried or thought of").
**Against the build before order 124**: upright the seventeen together are what they were then (2,076 ms over against 2,092), but not each of them:
nine are over, most of all Holmenkollen (+49), Akerselva and Korketrekkeren (+40) and Vigelandsparken (+38). On its side they are 17 % over (1,957 against 1,671).
**The second visit** is no slower than it was, a lost life makes nothing, no wait was added, and he can move from the same step (the routes' pictures and the run files are the same).

## 4. What was chosen for each large piece

"Strips": made 16 columns at a time as they come into view, their light with them. "Cheaper": the same pixels with less work. Nothing is made
ahead (ADR 0103 says why).

| Piece | On origin/main, the frame that made it | Chosen |
|---|---|---|
| Stonework squares 128 by 128 (Akershus, three at once) | 136 ms | Cheaper: a rectangle a block, through the kit's opt-in |
| Fram's hall, 848 by 304 (Bygdøy) | 254 ms | Both: strips, its painter run for 96 columns at a time |
| The ship hall and Kon-Tiki's hall, the ships in them (Bygdøy) | 87 ms | Both, as Fram's |
| The mud under the water, 720 by 320 (Østensjøvannet) | 242 and 129 ms | Strips |
| The palace, the University, the Grand, the town houses (Slottet) | 73 ms | Both: strips, their walls' loops keep to the stretch |
| The quarry's face (Ekeberg) | 64 ms | Both: beds and joints marked once each, then strips |
| The town hall's brick, frieze and bells (Rådhuset) | 68 ms | Both: strips; a figure lays out only the rows it stands in |
| Hjula weaving mill, the mast and the far bank (Akerselva) | 33 ms | Strips |
| The jump tower (Holmenkollen), the gap's sides (Korketrekkeren), the market's stalls (Gamlebyen) | 25, 45 and 22 ms | Strips |
| The Monolith and the giants' fountain (Vigelandsparken) | 28 ms | Both, as the frieze |
| What moves, with its outline and glow (the paper cranes, a bell, a rat) | 20 to 60 ms the first time | Cheaper: written as pixels on one canvas where there were four; the outline alone only when the dark wants it |
| The sheets of light: leaf shade, dappled light, tree shade, the net of light, fields, a wall's rake | up to 40 ms | Both: each hole or tree marks its own shade once; a sheet wider than 64 is painted in strips of 32 when copied |
| The water's textures | a new one for each height he stood at, never let go | Cheaper: written as pixels; 24 kept |
| Clouds, ridges, stars (every level's sky) | most of a way in | Strips; asked for first and worked out after; what is mostly nothing or one colour says so |
| Faces in a talk (the encore) | 32 ms | Cheaper: the outline asked once a pixel, painted a colour at a time |
| Gamle Oslo's brick factory and its windows (#433) | 2,600 rectangles in every frame | Kept as pieces |

## 5. The mean frame

The 85 places, two passes each, main and this code turn about (`glance/perf.ts`), ms:

| | Upright | On its side |
|---|---|---|
| Mean of the 85 | 25.45 → 24.62 | 24.21 → 22.30 |
| The ten heaviest, their mean | 35.9 → 34.9 | 35.4 → 33.1 |
| Rectangles a frame | 3,638 → 3,445 | 4,371 → 4,175 |
| Most over at one place | Nordmarka +1.0, Ekeberg +0.9 | Slottet +2.4 (one place; the rest +0.4 or less) |
| Most under | Gamle Oslo -6.2 | Gamle Oslo -8.4 |

What the light costs at Akerselva and Ekeberg on their side (light on less light off, the middle of three passes each):

| Place | Main | Now | | Place | Main | Now |
|---|---|---|---|---|---|---|
| Akerselva, start | 1.3 | 0.9 | | Ekeberg, start | 3.6 | 2.7 |
| Akerselva, middle | 2.4 | 1.5 | | Ekeberg, middle | 3.5 | 2.5 |
| Akerselva, heavy 1 | 3.8 | 2.4 | | Ekeberg, heavy 1 | 2.5 | 1.2 |
| Akerselva, heavy 2 | 3.8 | 1.8 | | Ekeberg, heavy 2 | 3.0 | 1.8 |
| Akerselva, heavy 3 | 3.9 | 2.4 | | Ekeberg, heavy 3 | 1.6 | 1.5 |

Of the ten heaviest one by one, three upright read heavier: Langkaia's start 39.5 → 40.2, Nordmarka's heavy 3 38.0 → 39.0 and heavy 1 34.2 → 34.5. The two
passes of one build differ by as much there (Langkaia 40.7 and 38.2 on main, 40.6 and 39.9 now; Nordmarka 38.4 and 37.6, 38.3 and 39.7), so two passes cannot
say whether that is real. On its side none is heavier.

Nothing is made ahead, so nothing is spent on it in any frame. Slottet's one place on its side (step 2875) is 2 to 3 ms up in both passes of this
still measure, with fewer rectangles and copies; along the route the 56 frames round it take the same (27.1 and 28.9 before, 28.1 and 27.6 now).

## 6. The rules that cannot bend, and the measures

| Rule or measure | Result |
|---|---|
| The routes' pictures: every canvas on the page, every forty steps | The order asked for three routes; all seventeen, both ways up: **2,994 of 2,994 the same** as origin/main's |
| The 85 places both ways up, light on, and off | **340 of 340 the same** (170 on, 170 off) |
| Order 78's day walk | **380 of 380 the same** |
| The front page | **28 of 28 the same** |
| The 51 run files; the maze's ghosts | **51 of 51 the same**; the maze's runs and ghosts the same (against order 124's, which is origin/main now) |
| Mean frame | lower both ways up; three of the ten heaviest upright read 0.3 to 1.0 ms heavier, within what two passes differ (section 5) |
| Memory kept | 89 → 77 MP added up over the seventeen upright, 248 → 91 on its side; three levels upright keep 0.1 MP more (Langkaia, Rådhuset, Holmenkollen), Holmenkollen on its side too |
| The quality ladder | never moved by a frame that made something, before or now (top of this page) |
| First script | 53,227 → 53,356 bytes gzipped by the root build (+129; 400 allowed; the limit is 58,500) |
| tsc in each app and package, and `-p tools` | clean |
| Suites | viking 1,190 pass, 0 fail; the same with `REACH=classic` and with `TYPE=system`; pixelkit 233 (and with `REACH=classic`), maze 269, landing 18, qr 23, 0 fail |
| The suite's time | 360 s against origin/main's 370 (1,184 tests), one after the other, alone; the guard is 14 s of it |
| Frame walk; mirrored walk | 55 pass, 0 fail; 33 pass, 1 fail (Korketrekkeren, as on main) |
| Links, whole | 333 of 333 addresses came up as named, one run of 50 minutes (332 before; one is new in for-lars) |
| Images, sounds, fonts added | none |

## 7. Found, and not fixed

- **A riveter's shot that is not a number** (`apps/viking/src/game/enemies.ts`, about line 256): when he runs at exactly the shot's own speed the
  leading shot divides by nought, and drawing it throws, which on the page shows the "something broke" card. Seen at Bjørvika, step 2880, x about 3500,
  two frames, on origin/main too. The same shot is used at Bygdøy, Gamlebyen and Korketrekkeren. Not mended here: nothing the game does was to change.
- **A ridge's lit windows come again 64 rows down** (`apps/viking/src/alive/upright.ts`, `ridge`: `lit` is keyed by `x * 64`), pale dots in the ridge's foot
  where the ground does not hide it. Kept, to the pixel.
- **The browser's clearing up** is now the longest thing in most routes (12 to 60 ms). What the frame allocates is the next thing to look at.
- **Bjørvika's pictures past the throw** were compared with a scratch tool that goes on after it.

## 8. For Lars

Only a person can judge: Akershus from its start at a run, on a phone, the first time since the page was opened. The question is in
`docs/games/handbook/for-lars.md`.

## 9. Undo

`git revert` this order's commits as one (the merge commit, once it is merged). Nothing is stored and nothing else depends on it.
