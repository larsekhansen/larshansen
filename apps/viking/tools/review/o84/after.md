# Order 84, after: him on an upright phone

Branch `upright`, from `origin/main` cba28e3; not pushed. What was built, measured and looked at, in the order's eight parts. Before:
`before.md`; the aspects and the scores proposed: `aspects.md`; ADR 0066. Everything here was seen in pictures taken as each phone
takes them (`tools/shots.ts --phone=`), stepped by the debug harness, and measured along every level's route with the page's own
camera. Nobody has seen it move on a phone.

## 1. Each item

1. **Pictures as a phone shows them (#264), and the sizes (G40): done.** `tools/shots.ts --phone=iphone|android|pixel` (each with
   `-side`, or any `WxH@ratio`; `--dpr=` and `--touch` alone) gives a fresh profile the phone's pixel ratio and a touch pointer, so
   the page lays out its pad and its bar and draws the phone's own view. `apps/viking/tools/links.ts` writes the ratio whole (2.625).
   `handbook/resources.md` says which phones the tools stand for and how to take each. `before.md` has the three phones' `k` and
   views, every figure's, boss's, thrown thing's and tell's size in CSS px on each, the 24 under 16 CSS px, and finding him on the
   iPhone. Order 51's walk is taken with `--phone=iphone` from now (the scratch `walk.sh`).
2. **The upright scale (G23, G38): done, 216.** `MIN_WIDTH = 216` in `src/view.ts` (it was 240 in `main.ts`): the three phones step
   from `k` 4 to 5. Chosen over keeping 240 (him 19 CSS px, found by where he stands, and the promise not held at 240 either: 43
   faults), over 196 (`k` 6 on the iPhone: the longest throw does not fit beside him), and over a rule per phone (it would have given
   the iPhone 235 and left both Androids at 271, where he was smallest). The promise is tested on the three phones
   (`game/frame.test.ts`, every route; `alive/lead.test.ts`, the worst cases): it holds but at one place, named in the test. ADR 0066
   amends 0019. Where he stands (0021) is unchanged.
3. **Him found by shape (G38): done, a rim by day upright.** His warm pale rim, which he had only after dusk, by day too on an upright
   view (`DAY_RIM` and `HIM_RIM` in `render/feel.ts`; `?debug&rim=none|dark|warm` compares). This is the order's second way (his dusk
   outline all day upright); its first, a one-pixel pale rim by day, is the same thing for him, as his dusk rim is pale and warm. A
   dark rim (`rim=dark`) is there to compare and was not judged. The warm rim reads on every ground but the palest (there his tunic and
   helmet do it). `render/palette.test.ts` holds it 16.6 or more off every other role (the nearest the warning orange),
   and where it melts into a pale field his tunic and helmet stand 36.9 or more off it. Judged on the iPhone side by side with before
   and with the same view without it (`shots/sheets/rim-iphone.png`).
4. **The camera in motion (G24): done.** `alive/lead.ts`: the look ahead turns over 18 steps (0.3 s; the order's 15 to 20), and grows
   with his speed (his speed times the kit's lag, 7.8 steps, made up, and 12 steps more, smoothed over a quarter of a second): 46 px
   ahead at a full run (6 before), 22 standing (as before). A turn at a full run changes the camera's speed by at most 1.15 px in a
   step (the kit's 5.46). Then, for the promise at 216: what can reach him is kept in view with him (`threats`), and a thrower the
   view cannot show has its edge arrow while it could throw at him within a second (`arrowFor`). Order 83's arenas: the lead itself
   changes no boss's share (fight.ts at 240 with the new camera gives order 83's numbers); the scale costs the troll and the plough
   8 to 12 points upright (part 3). Every stepped camera test passes (the frame test's 54, `kart`, `moments`, `answers`, `talk`, `fore`).
5. **The encore's glitter (G39): done. The plough under the pad (#265): partly.** The sequins are half as dense (0.11 to 0.055 on the
   crests, 0.025 to 0.0125 in the troughs) and none lie within four tiles over the stage floor (`CLEAR`), where he and Loki's throws
   are; the swags under the bulbs as they were. On its side the arena's framing gives him and the boss room off the pad's columns where
   the view has room spare (`padSides` in `view.ts`, `framedX` in `alive/arena.ts`): the plough clear of the pad 68 → 72 % of its fight
   on the iPhone (classic 61 → 64 %), the Androids unchanged (80 and 84 %); where he and the plough do not both fit, nothing changes.

## 2. Per phone

| | iPhone 390 x 844 at 3 | Android 360 x 800 at 3 | Pixel 412 x 915 at 2.625 |
|---|---|---|---|
| Upright: `k`, view, before → after | 4, 294 x 634 → 5, 235 x 508 | 4, 271 x 601 → 5, 217 x 481 | 4, 272 x 602 → 5, 218 x 482 |
| On its side (unchanged) | 6, 423 x 196 | 5, 481 x 217 | 5, 482 x 218 |
| Him, upright, CSS px | 12 x 18.7 → 15 x 23.3 | 12 x 18.7 → 15 x 23.3 | 13.7 x 21.3 → 17.1 x 26.7 |
| Him on its side | 18 x 28 | 15 x 23.3 | 17.1 x 26.7 |
| The smallest tell (the "!", 5 x 9 art px), upright | 6.7 x 12 → 8.3 x 15 | 6.7 x 12 → 8.3 x 15 | 7.6 x 13.7 → 9.5 x 17.1 |
| The edge arrow (6 x 9), upright | 8 x 12 → 10 x 15 | 8 x 12 → 10 x 15 | 9.1 x 13.7 → 11.4 x 17.1 |
| The promise's least margin, before (240) | 43 steps (Akershus's brazier, column 58, after the cannon); a throw 39 (Korketrekkeren's kid at its start) | 39 (the brazier); a throw 39 (the kid) | 39 (the brazier); a throw 39 (the kid) |
| After (216) | 60 (the brazier); a throw 61 (Vigelandsparken's ringer, column 196) | 58 (the brazier, the one fault); a throw 61 (the ringer) | 58 (the brazier, the one fault); a throw 61 (the ringer) |
| Faults along every route, before → after | 11 → 0 | 16 → 1 | 16 → 1 |

Every other figure grows by the same quarter upright (`before.md`'s table times 1.25). Under 16 CSS px on the smallest phone after: 18
(24 before): him (15 wide), the skilling (8.3), every thrown thing (the rivet 6.7 high, the arrow 8.3, the snowball and Vigelandsparken's
shot 10.0, Østensjøvannet's 11.7, the serpent's ball 13.3), the salmon and the track rat waiting (8.3), the gull, rat, crow, wasp and bat
(15.0 high), the pigeon in flight (13.3), the "!" (8.3 wide) and the edge arrow (10.0 wide).

Other phones (`o84/bin/tables.py`): 375 x 812 and 393 x 852 at 3 step as the iPhone (226 and 237 across, him 23.3); 384 x 854 at 2.8125
to 217 (24.9); 440 x 956 at 3 to 221 (28.0); 402 to 430 wide at 3 and 412 at 3.5 are as they were (`k` already 5 or 6), and so is every phone at 2
(`k` 2 or 3, 241 to 321 across).

## 3. The measures

- **The promise (ADR 0008), walked** (`promiseWalk`; `o84/bin/promise.ts` four ways, along every level's snappy route on the three
  phones upright). Faults over the three phones, the iPhone, the Android and the Pixel together:

  | Level | 240, the kit's camera (before) | 216, the kit's camera | 216, the lead alone | 216, the page |
  |---|---|---|---|---|
  | Akershus | 7 | 11 | 3 | 2 |
  | Bjørvika | 9 | 16 | 3 | 0 |
  | Korketrekkeren | 6 | 6 | 3 | 0 |
  | Akerselva | 5 | 10 | 5 | 0 |
  | Slottet | 3 | 8 | 6 | 0 |
  | Holmenkollen, Nordmarka, Vigelandsparken | 3 each | 6, 10, 9 | 0, 3, 2 | 0 |
  | Stortinget, Ekeberg | 2 each | 8, 3 | 4, 0 | 0 |
  | Rådhuset, Langkaia, Gamle Oslo, Bygdøy, Østensjøvannet, Gamlebyen, the encore | 0 | 7, 2, 8, 3, 8, 2, 0 | 2, 0, 0, 0, 0, 0, 0 | 0 |
  | All | 43 | 117 | 31 | 2 |

  The page's two are one place on the Android and the Pixel: Akershus's brazier at column 58, which the cannon shoots him toward at
  3.5 px a step; it is first in view 58 steps before he is within a tile of it (60 on the iPhone). `game/frame.test.ts` walks every
  route on the three phones and names it (`SHORT`) with its floor; with `PLANT=blind` (the page's camera without `threats`) the test
  fails on nine levels, so it can fail. `alive/lead.test.ts` meets every kind of thing that can reach him at a full run on three views
  and a thrower at every tenth of its beat; without `threats` the riveter throws from off screen (tested to fail).
- **The bosses upright** (`o84/bin/fight.ts`, order 83's, at the phones' own views; the share of the fight with the boss's whole body
  in view, the iPhone, the Android, the Pixel; snappy, the classic body in brackets):

  | Boss | Before | After |
  |---|---|---|
  | The troll | 83, 79, 79 (83, 78, 78) | 74, 71, 71 (73, 70, 70) |
  | The plough | 72, 67, 67 (65, 59, 59) | 62, 59, 59 (53, 49, 49) |
  | The serpent | 100 (100) | 99, 98, 98 (99, 97, 98) |
  | Loki | 98 (98) | 97 (97, 96, 97) |

  On its side every boss's share is as before; the plough clear of the pad 68 → 72 % on the iPhone (61 → 64 % classic), the encore
  99 → 100 % on the Android. With the new camera at 240 every number is order 83's: the loss is the scale's. Without the narrow room
  (`NARROW`) the serpent fell to 68 % on the Androids. Order 83's after the arenas: the troll 63 → 83, the plough 44 → 72 upright; the
  troll and the plough are still well above where they were before order 83.
- **The pad upright**: along every route on the three phones, he and the ground ahead under a button at no step, before or after; the
  view lifted for the pad at 85 % of the steps before and 82 % after, at most 69 → 70 CSS px.
- **The empty sky upright** (`skyshare.py`, on the iPhone's 34 pictures): 20 % of the view under the bar before, 17 % after.
- **His place in the view** (`promiseWalk`): his middle within 16 art px of the view's side at 0.1 % of the steps before, 4.9 % (the
  iPhone), 9.2 % and 9.0 % after; within 40 px at 1.4 to 3.0 % before, 15.8 to 22.1 % after.
- **Order 51's walk** (every level every 22 columns, by day and under each level's own sky: 380 frames). Taken as every walk before it,
  at a ratio of 1 (391 across; `k` is 1 at either least width there, so the scale does not show and what changed is the camera and the
  drawing): origin/main's frames are byte for byte order 83's. The branch's: 100 byte-identical (1 by day, 99 under the levels' own
  skies, where the day rim is not drawn); 120 changed round him only (his day rim: 109 by day, 11 under skies that are day); 74 with
  the view moved a few pixels across (37 a sky: the camera keeping something that can reach him in view, or his speed's lead where he
  moves in the step); 86 with some hundreds to a few thousand pixels changed away from him (43 a sky: the far ridges' edges and the
  birds a pixel over where the camera's aim moved by under a pixel, and at the encore, 5 a sky, the glitter). Looked at: Ekeberg,
  Akerselva, Stortinget, Korketrekkeren and Akershus side by side (`o84/work/walkdiff-*.png`, `walk-big.png`). Then taken again at
  the iPhone's own view (`--phone=iphone`, 235 across; `o84/walk/branchphone/`, 380 frames, none blank): the walk later orders compare
  against. What lies over a target is held by `alive/fore.test.ts` at 216 across now, and passes.
- **Tests**: the viking suite 818 of 818 (774 on origin/main), and with `REACH=classic` 818 of 818; the kit 185, the maze 269, the
  front page 18, the QR page 23, all passing. The first full run on the branch failed one: `render/upright.test.ts`'s hold on
  Østensjøvannet's lake (part 7); held at the new scale, every run since is green.
- **tsc**: clean inside each app and package (viking, landing, iron-maze, portfolio, qr, pixelkit, maze) and from the root.
- **The viking suite's time**, in turn between 03:04 and 03:27: origin/main 267.7 s and 264.6 s, the branch 273.4 s and 269.4 s: +5.2 s
  on the means (the limit +15 s). With `REACH=classic` 281.2 s.
- **The build**: `bun run build` from the root, clean. **The first script** 58,463 bytes gzipped (GNU gzip), 104 more than origin/main's
  58,359, under the 58,700 asked: `src/view.ts` (the least width upright and the pad's sides on its side) and `main.ts`'s call. The
  other chunks: feel's file +868 (the lead, the threats, the arrows' rule, the narrow arenas' room and the pad's sides, his day rim),
  debug +68 (`rim=`), the encore +17 (the band and the density), the levels and the rest within 7 either way (their hashed names).
- **The front page**: 28 of 28 byte-identical, from the root build; `apps/landing` untouched.
- **Run files**: the sloppy player on every level of both lines and the encore, 17 files a set, three sets (the classic body, the
  snappy body, the snappy body on its own routes): every file's md5 the same as order 83's.
- **The maze**: its runs and ghosts byte-identical to order 83's; origin/main's ghosts replayed on the branch end all 7 in the finish.
- **hear.ts --check**: exit 0; nothing at -1 dBFS or over (the loudest -1.6 dB, the encore's tune with its effects, as before).
- **The heaviest frames** (`tools/glance/perf.ts` at order 83's 85 places, a level's heaviest by rectangles drawn and by images; before
  from origin/main's build, after from the branch's, in turn). At the iPhone's own view (`--phone=iphone`, new in perf.ts) every level
  draws less: rectangles 3 to 16 % fewer, images 13 to 32 % fewer (the view is a fifth narrower). On its side (`iphone-side`) at most
  +2.1 % rectangles and +3.1 % images (the camera's lean). At a ratio of 1 as order 83 measured (the same 391 across): at most +1.7 %
  rectangles upright and +2.1 % on its side, origin/main's equal to order 83's; images at most +0.7 % on its side and +6.0 % upright
  in one level, Akershus (822 to 871 at its third heavy place, where the camera now stands a little across), the rest within 5 %.
  The tables: `o84/work/perf-<before|after>-<size>.tsv`, compared by `o84/bin/perfcmp84.py` (`work/perfcmp84.txt`).

## 4. Pictures

Under `~/.cache/claude-scratch-larshansen/o84/shots/`: `before/<phone>/` and `after/<phone>/` for `iphone`, `android`, `pixel` and
each `-side`: each level's start and middle by day, each boss's fight (`boss-<name>-100` and `-200`: frames after it wakes, with
`?debug&film`), the encore's start and middle; 42 a phone, 504 in all. `rimnone/iphone/` the same places after without the day rim.
Sheets in `sheets/`: `levels-iphone-start.png` and `levels-iphone-middle.png` (every level upright on the iPhone, before over after),
`bosses-iphone.png`, `side-iphone.png`, `rim-iphone.png` (him at 12 places: before, after without the rim, after). Every pair was looked
at. Pairs of single places are in `work/` (`pair-<place>.png`).

The first five to look at (copied into `shots/first5/`):
1. `1-langkaia-middle.png`: the quay upright on the iPhone, before and after. Him and everything a quarter larger; the street a
   taller band.
2. `2-rim.png`: him at Slottet, in the encore and at Ekeberg, before, after without the rim, after.
3. `3-encore.png`: the encore's stage, before and after: he stands on plain dark cloth.
4. `4-stortinget-middle.png`: before and after, where the camera leans toward what can reach him and puts him near the view's side.
   The cost to see.
5. `5-bosses.png`: the four bosses' fights upright, before over after: the troll out of view where before it was at the edge.

Looked at: is he found at a glance? Larger, and with the rim he reads as a figure on every ground but the palest; at Slottet he is
still among figures of his size. Is anything thrown from off screen? Not in any picture; the walk says not along any route. Is the
street a thin band? Less: it fills a quarter more of the screen's height, and the empty sky is 17 % of the view (20 % before); still a
tall sky over a street.

## 5. What only a person can judge

- Whether he is found at a glance on a phone (V4.1-1's under a second), and whether a quarter larger is worth 60 art pixels less of
  the level across.
- The camera's lean toward what can reach him: care or fidgeting? Along the routes his middle is within 16 art px of the view's side in
  5 to 9 % of the steps (0.1 % before), within 40 in 16 to 22 % (1 to 3 %).
- The lead at a run (46 px) and the turn over 0.3 s: calm, or slow to come round?
- The day rim: an edge, or a sticker? (`?debug&rim=none` to compare.)
- The encore with half its glitter and a plain band over the floor: still loud glamour?
- The "!" at 8 x 15 CSS px and the thrown things at 7 to 13: read at speed?

## 6. Every undo, one line each

- The scale: `MIN_WIDTH = 240` in `apps/viking/src/view.ts`.
- The lead: the line `focus.x += leadOf(...)` and `focus.facing = 0` in `framing` in `render/feel.ts` (two lines).
- What can reach him kept in view: the `threats(...)` call in `framing`.
- A thrower's arrow by its reach: `arrowFor`'s thrower line back to the flyer's rule.
- The narrow arenas' room: `NARROW.below = 0` in `alive/arena.ts`.
- The plough off the pad on its side: the `pad` argument to `frameArena` in `framing`, `undefined`.
- His rim by day: `HIM_RIM.day = "none"` in `render/feel.ts`.
- The encore's band: `CLEAR = 0` in `levels/encore.ts`; its density, the two numbers in `SPANGLES` doubled.

## 7. Departures, doubts, found and not fixed

- **Departure: more camera than the order asked for.** It asked for a lead that grows with speed and an eased turn, and, if the scale broke
  the promise, a longer look ahead. The lead alone left 31 faults at 216; the threats kept in view (`threats`, `alive/lead.ts`) and a
  thrower's arrow by its reach (`arrowFor`) took them to 2. A bigger change to how the camera behaves than "a lead".
- **Doubt: he no longer stands in one place on the screen.** The lean toward threats puts his middle within 16 art px of the view's side
  in 5 to 9 % of the steps along the routes (0.1 % before; `promiseWalk`'s counts). Found by position is weaker; the rim is meant to
  make up for it. Not judged by a person.
- **Doubt: his run counted when he only faces a thing** (`dangerOf`: `Math.sign(d) === b.facing ? run : 0`). Standing, facing a walker
  up to about 280 px away, the camera leans to it as if he might run at it. Without that term: 5 faults (Holmenkollen's hot dog he
  drops to, 43 to 51 steps) and the side share 3 to 5 %. Kept for the promise; one line to drop.
- **Known exception: Akershus's brazier after the cannon**, first in view 58 steps before he is within a tile of it on the 217 and 218
  views (60 on the iPhone; 39 to 43 before). At the cannon's 3.5 px a step a second ahead is 210 px, and with him in his
  room and the brazier's body that asks for about 230 across: the iPhone's 235 holds it, the Androids' 217 and 218 cannot. Named in
  `game/frame.test.ts` (`SHORT`), with its floor.
- **Cost: the troll's and the plough's fights upright** show the boss whole 8 to 12 points less of the time (part 3, "The bosses"); the
  serpent and Loki 1 or 2.
- **#265 partly:** on its side, where he and the plough do not both fit, the plough still stands under Jump and Dash (frame 200 of its
  fight, `shots/sheets/side-iphone.png`, the same before and after).
- **The glitter's band** clears the lower four tiles of a 94 px backdrop, so most of the backdrop is plain dark cloth now; the halving
  matters only in the top 40 px. Whether that is too little glamour is Lars's.
- **`alive/fore.ts`:** the foreground pieces were held to a tenth of the narrowest view (24 of 240); the mast is 24, a ninth of 216.
  Not changed; its comment says so and `fore.test.ts` still holds 24.
- **A hold moved: `render/upright.test.ts`'s Østensjøvannet** (the plain rows under his feet over the lake, held since order 58 at 15.5
  % of the screen) measured 16.6 % at 216 across: the same rows of the lake's old mud, a quarter larger. Held now at 17.5 %, the old
  number kept in its words. Found by the full suite in the measures; my own runs before had left that file out.
- **The promise is walked with the snappy body's own routes only** (`promiseWalk`); the classic body's routes are not walked for it.
- **Calm enemies count as seen** in the promise's walk (a guard still stone is in view as it is); it would otherwise fault Gamlebyen's
  guards.
- **Found, not fixed: a stepped picture with `?debug&rim=` on a touch phone is framed without the pad's lift** (`afterStart` in
  `src/debug.ts` waits for feel's file before `begin`, as `natural` does, and the picture shows the view as before the pad came up).
  The live addresses in `for-lars.md` are not stepped and not touched by it; my rim sheet crops round him in each picture.
- **Found, not fixed: the encore's middle place** (`x=960`) stands him at the map's right end, half off the screen, before and after
  (the view stops at the map's end).
- **The machinery:** 105859c was committed while one frame test failed (a check that grepped for passes); 9eb813e mended it. Rådhuset's
  middle place was moved to x 1560 for both before and after (at 1760 a pigeon had hit him in the picture).

## 8. The branch

`upright`, from `origin/main` cba28e3; not pushed, no pull request. Commits, oldest first: the order (b4a830f); pictures as a phone
shows them (7cd8b73); the scale, the camera's lead, the threats kept in view, the day rim (4ddd5a2); the encore's glitter and the pad's sides on its side (105859c); the
pad's room for him and the boss both (9eb813e, mending a frame test 105859c left failing); the docs, `before.md`, `aspects.md`, the
walk's counts and perf.ts's `--phone` (eab3f7d); the upright frame's hold at the new scale (0b70c08); this page and for-lars's day
skies (f738f81); a line of ADR 0066 and this note (the last two). `git log --oneline origin/main..upright`. Nothing of mine is left running: the preview servers on 5184 and 5185 and
the front page's on 5186 stopped by their PIDs, no headless Firefox, no `/tmp/tmp-*.xpi` (eight from the perf runs removed).
