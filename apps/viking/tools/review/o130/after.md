# Order 130, what was done

**`packages/pixelkit` changed by one opt-in**, in `src/stage.ts`: `Stage.minWidth`, which a page may set after it is open, read at each `resize`. Why: a level's distance is known only when the level
is, and the page is open long before. A page that does not set it (the front page, the maze) gets what `openPage` was given, as before.

Decision record: `docs/adr/0109-the-view-is-as-close-as-the-level-allows.md`. How a level earns it: DESIGN.md, "As close as the level allows". To see any level as it was: `?debug&wide`.

## 1. Each level

| Level | | Why |
|---|---|---|
| Langkaia, Rådhuset, Slottet, Akerselva, Stortinget, Ekeberg, Vigelandsparken, Østensjøvannet | **closer** | No fault of ADR 0008's promise on fourteen screens; as far ahead at a full run; no landing hidden that today's view shows |
| Akershus | 216 | After the cannon the brazier at column 58 comes into view 48, 45 and 45 steps before him. At 3.5 px a step no view 181 to 196 wide can show it sooner. The round's pair is therefore Langkaia and Slottet, as the order allows |
| Holmenkollen | 216 | No fault of the promise, but 36 to 39 px less ahead for about 94 steps on the inrun (columns 36 to 42), and 31 to 33 at column 120 |
| Korketrekkeren | 216 | The sledge leads the camera itself: the kid at column 23 throws 43 to 47 steps after it is seen, and he is within 16 px of the side for over 2,100 steps |
| Bygdøy, Bjørvika | 216 | Throwers that reach 12 tiles need 211 px |
| Nordmarka, Nabolaget, Gamlebyen, the encore | 216 | Bosses, by the order (#275) |

## 2. How it works

- **The view** (`alive/closer.ts`): one step of `k`, on a screen at least 1.65 times as tall as it is wide. Squatter ones (360 x 560) keep today's: there the closer view hides landings.
- **The camera** (`alive/lead.ts`): today's view with its back cut off. He is led by half of what the view lost, in the way he goes. After a turn the back waits 18 steps and is round by step 50.
- **At a level's start** the page's own view is held at the world's edge and shows more ahead than his lead alone would. The closer view's back is cut off from that picture. At Langkaia it stands 24 px
  farther still until he runs (`Closer.opens`), for a far layer goes less than the lane does: without it Loki's pointing hand and the end of his board were outside the picture on the 360-wide Android.
- **What is behind him** no longer pulls the view back before it can reach him, or when he outruns it.
- **Deep drops** (`Closer.down`): six of the levels name the edges where the view looks down. Most are for short screens alone.
- **A camera put on him at once** (a page that changes its size in the middle of a run: a browser's bars going away) counts on no trailing and on no more than a full run. Without it he was out of the
  closer view for a moment. In the page's own view he still can be: see "Found and not fixed".

## 3. The measures the order asks for

Today > closer, along each level's route with the page's body, in steps (60 a second) and art px. "-": nobody threw.

| Level | Phone | Least warning, near him | Of a throw | Ahead, full run, least | Standing, least | ¼ s after a turn | ¾ s after | Steps < 16 px of the side | < 40 px | standing < 16 | Fastest step across | Rows below at a drop, least |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Langkaia | iPhone | 89 > 87 | - > - | 109 > 147 | 134 > 127 | 105 > 66 | 145 > 145 | 6 > 88 | 127 > 1604 | 0 > 1 | 12.7 > 8.5 | 141 > 116 |
|  | 360 Android | 88 > 86 | - > - | 92 > 138 | 118 > 116 | 96 > 60 | 136 > 136 | 51 > 258 | 238 > 1888 | 0 > 9 | 11.8 > 7.8 | 132 > 109 |
|  | Pixel | 88 > 86 | - > - | 93 > 138 | 119 > 117 | 97 > 61 | 136 > 136 | 48 > 246 | 232 > 1871 | 0 > 8 | 11.8 > 7.9 | 135 > 111 |
| Rådhuset | iPhone | 62 > 62 | - > - | 148 > 148 | 82 > 46 | 93 > 54 | 60 > 43 | 4 > 74 | 112 > 1284 | 0 > 0 | 17.0 > 17.3 | 140 > 115 |
|  | 360 Android | 62 > 62 | - > - | 139 > 139 | 65 > 35 | 77 > 41 | 47 > 42 | 36 > 177 | 194 > 1789 | 0 > 0 | 16.0 > 16.2 | 131 > 109 |
|  | Pixel | 62 > 62 | - > - | 140 > 140 | 65 > 36 | 78 > 42 | 48 > 42 | 36 > 166 | 190 > 1739 | 0 > 0 | 16.0 > 16.3 | 134 > 110 |
| Slottet | iPhone | 77 > 65 | - > - | 107 > 146 | 110 > 130 | 151 > 151 | 163 > 163 | 0 > 124 | 155 > 1740 | 0 > 1 | 15.6 > 8.6 | 132 > 107 |
|  | 360 Android | 76 > 63 | - > - | 90 > 138 | 93 > 123 | 145 > 145 | 154 > 154 | 73 > 274 | 273 > 1981 | 0 > 6 | 15.4 > 7.8 | 123 > 102 |
|  | Pixel | 76 > 63 | - > - | 91 > 138 | 94 > 124 | 145 > 145 | 154 > 154 | 69 > 265 | 255 > 1965 | 0 > 6 | 15.4 > 7.9 | 126 > 102 |
| Akerselva | iPhone | 76 > 63 | - > - | 115 > 140 | 74 > 74 | 111 > 78 | 128 > 125 | 9 > 124 | 133 > 1503 | 0 > 3 | 16.0 > 13.4 | 120 > 97 |
|  | 360 Android | 75 > 60 | - > - | 98 > 131 | 71 > 74 | 106 > 72 | 114 > 117 | 59 > 307 | 290 > 1702 | 0 > 9 | 16.5 > 13.5 | 112 > 94 |
|  | Pixel | 75 > 60 | - > - | 99 > 132 | 72 > 74 | 106 > 73 | 115 > 118 | 55 > 299 | 280 > 1688 | 0 > 9 | 16.6 > 13.5 | 114 > 94 |
| Stortinget | iPhone | 72 > 72 | - > - | 121 > 146 | 52 > 50 | 101 > 65 | 143 > 136 | 0 > 37 | 80 > 1260 | 0 > 0 | 18.4 > 18.3 | 130 > 105 |
|  | 360 Android | 71 > 71 | - > - | 108 > 137 | 52 > 50 | 88 > 58 | 134 > 128 | 6 > 135 | 170 > 1733 | 0 > 10 | 17.3 > 17.4 | 121 > 98 |
|  | Pixel | 71 > 71 | - > - | 109 > 138 | 52 > 50 | 89 > 58 | 135 > 128 | 5 > 126 | 165 > 1711 | 0 > 10 | 17.4 > 17.4 | 123 > 100 |
| Ekeberg | iPhone | 83 > 76 | - > - | 101 > 112 | 59 > 95 | 64 > 38 | 64 > 113 | 11 > 133 | 191 > 1794 | 0 > 1 | 11.0 > 11.3 | 113 > 88 |
|  | 360 Android | 82 > 68 | - > - | 84 > 111 | 41 > 83 | 46 > 28 | 46 > 104 | 48 > 412 | 363 > 2100 | 0 > 78 | 10.3 > 11.6 | 105 > 84 |
|  | Pixel | 82 > 69 | - > - | 85 > 111 | 42 > 83 | 47 > 28 | 47 > 104 | 46 > 400 | 355 > 2088 | 0 > 75 | 10.3 > 11.6 | 107 > 84 |
| Vigelandsparken | iPhone | 64 > 63 | - > - | 90 > 158 | 117 > 139 | 108 > 119 | 119 > 156 | 94 > 412 | 351 > 1992 | 0 > 9 | 14.2 > 15.4 | 139 > 115 |
|  | 360 Android | 63 > 60 | - > - | 74 > 149 | 107 > 130 | 90 > 114 | 102 > 147 | 171 > 605 | 526 > 2107 | 0 > 15 | 13.0 > 16.1 | 131 > 107 |
|  | Pixel | 63 > 60 | - > - | 74 > 150 | 107 > 130 | 91 > 114 | 103 > 148 | 168 > 597 | 515 > 2103 | 0 > 15 | 13.1 > 16.1 | 133 > 109 |
| Østensjøvannet | iPhone | 99 > 87 | 87 > 87 | 117 > 153 | 118 > 155 | 113 > 138 | 162 > 162 | 0 > 123 | 187 > 1850 | 0 > 0 | 6.8 > 4.3 | 142 > 118 |
|  | 360 Android | 97 > 84 | 87 > 87 | 101 > 144 | 101 > 146 | 97 > 129 | 153 > 153 | 91 > 364 | 320 > 2305 | 0 > 1 | 8.5 > 4.7 | 134 > 110 |
|  | Pixel | 97 > 84 | 87 > 87 | 101 > 144 | 102 > 146 | 98 > 130 | 154 > 154 | 86 > 349 | 311 > 2286 | 0 > 1 | 8.4 > 4.6 | 136 > 113 |

- **Ahead at a full run** (held 20 steps, a second after a turn) is no less anywhere by more than 1.7 px, but at Akerselva, column 38, two places, just after he was thrown: 8.4 px on the iPhone, 14.3 on the Android.
- **The camera on a turn on plain ground:** its fastest step is 5.83 art px in both. In CSS px every step is a fifth larger, for everything is.
- **Every edge off the route too:** none hides a landing that today's view shows, on the three phones and on eleven more screens (390 x 664, 393 x 660, 375 x 629, 360 x 640, 412 x 732, 390 x 745, 360 x 740,
  375 x 667 at 2, 414 x 896 at 2, 393 x 852, 430 x 932), but for a pixel at five edges on 375 x 629.

## 4. Not met, or met by name

- **The rows below him** at a drop are 18 to 25 fewer (the last column). What he lands on is in view all the same.
- **A quarter of a second after a turn** he sees up to 39 px less the new way, in five levels; after three quarters it is the same or within 8 px, but at Rådhuset (60 to 43 on the iPhone).
- **Standing on Rådhuset's gondola facing right while it goes left** he sees 46 px to the right (82 before) and more to the left: the way he is carried counts as ahead.
- **He is nearer the side behind him.** At a full run 32 px on the iPhone and 26 on the Android, so he is under 40 px from it for 29 to 94 % of the walk (2 to 22 % before; most at Østensjøvannet, least at Rådhuset). Standing within 16 px: 0 to 15 steps, but 78 at Ekeberg on the Android, where
  he waits before a squirrel.
- **Four ledges behind him** (Langkaia columns 156 and 212, Stortinget 83, Vigelandsparken 174) come into view 17 steps before he leaves the ground for them down to 5 after it, on a route that turns and jumps at once.
  He had seen each for 90 steps or more, and it was out of view for 4 to 28.
- **The view's fastest step across** is higher at Ekeberg (10.3 to 11.6 on the Android) and Vigelandsparken (13.0 to 16.1), where he turns to an enemy and the view hurries to show it; the most in any level is
  18.3 (18.4 before). Down, it is 12.0 at Stortinget and 11.4 at Ekeberg (9.9 and 9.6), as the view stops looking up at something over him.
- **The least warning** is less in most rows and never under a second: the least is 60 steps.
- **At a start the T-bane door behind him** is partly out of view, and its sign with it, in the seven levels that open beside one; at Langkaia it is wholly out. At Langkaia's second flag the pink wig is cut by the view's
  right side on the Android.
- **At Slottet's second flag** a gull gets its arrow at the view's side where today it has none yet: the view stands farther ahead there, so the gull is nearer to it.
- **Flat rows** (`render/upright.test.ts`): on 360 x 640 Rådhuset's end is 31.7 % one wall of brick (the strip of fjord beside it is out of view), and Østensjøvannet's old mud 18.5 % (16.6). Both named.
- **Speeds that carry something** (`alive/speeds.test.ts`, order 103): one fewer across most of Slottet and Ekeberg, two fewer at Akerselva.
- **Stortinget's railing and bench** cover 94 of 180 px at one place, where the rule is half.

## 5. The other measures

On `c644e45`, whose `apps` and `packages` are the final ones but for this folder.

- **`&wide` upright** (iPhone): 86 of the 86 addresses of the 85-place list byte-identical to origin/main's build, to the pixel. **On its side and on a desktop**, without `&wide`: 86 of 86 each. **Upright without it**: 46 of 86
  the same; the 40 others are the eight closer levels' five each.
- **The 51 run files** (17 levels, three ways of playing) and **the maze's ghosts** byte-identical. **The front page** 28 of 28.
- **Suites**: the game's own 1279 pass, 0 fail in 399.1 s (origin/main's 1248 in 399.1 s, one after the other on the same machine); with `REACH=classic` and with `TYPE=system` 1279 and 0 each. pixelkit 233, the
  maze 269, the front page 18, no failure. The frame walk 55 of 55. The mirrored walk 33 pass, 1 fail (Korketrekkeren, as before). `tsc` clean in every app and `-p tools`; the root build exits 0.
- **Lars's four new addresses** came up as named against a local build (`tools/links.ts`, 4 of 4). The rest of the page was not run.
- **Pictures looked at**, today beside closer, on the iPhone and the 360 Android: each closer level's start, second flag and fullest place; Langkaia's show (order 128) from where he starts, where Loki, his hand, the tower
  and the board are whole; and all 29 signs of the eight levels, whose words are whole with him clear under them.
- **The first script**: 53,501 bytes gzipped, 27 more than main's 53,474.
- **A frame's cost** is the same: closer against the page's own, the same place drawn both ways in one page, 30 places a level, mean ms: iPhone 15.54 and 15.45 (Langkaia), 19.67 and 19.66 (Slottet), 14.53 and
  14.54 (Vigelandsparken); Android 13.79 and 14.06, 18.77 and 18.94, 13.43 and 13.37. Three in ten fewer art pixels did not make it faster.

## 6. Found and not fixed

- **A page that changes its size while he runs puts him outside the view for a moment**, in every level at the page's own width, and it did before this order. Walked at 360 x 800 with the camera put on him every tenth step: 8 px outside at a run, and up to 41 as he is thrown or dashes (Holmenkollen 41, Nordmarka 39, Akershus 26). The camera is put on him
  at once, but still counts on trailing behind (`LAG` in `alive/lead.ts`, twice). The closer view is mended (`Lead.put`). The page's own is left, for it must be byte-identical to today's. It also means that a
  still picture taken at a run (`&auto&steps=<n>`) shows him farther back than a player sees him, in every picture list since order 84.
