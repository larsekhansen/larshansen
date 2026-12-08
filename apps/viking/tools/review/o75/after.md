# Order 75: what the walk left. What was done, and the measures

Branch `walk-left`, cut from origin/main at e6b8b15 (order 74 merged, PR #122). Order 74 walked the game with the snappy body and left a
few things it could not mend within its rule (no rule of the page changes); this order mends them, each small, for both bodies, each one
line to undo. No number of either body, none of ADR 0059's rules, no box, no level, no rule of play and no word in the game changed; the
kit, the front page, the maze and `game/story.ts` are as they were. Nobody can watch anything move on the Pi: every claim below is a
count, a strip stepped by hand, a live frame the page drew, or a picture.

The census behind most numbers: `~/.cache/claude-scratch-larshansen/o75/bin/census75.ts`, run on origin/main's archive and on the branch
(every level and the encore along its scripted route, each body on its own route, every step by the real rules with feel attached as the
page attaches it; the camera at 390 x 844 and 844 x 390 with the pad, a pixel ratio of 3; every landing; the shield as the checkout draws
it; every word the page shows on a touch screen, in both languages). Pictures under `~/.cache/claude-scratch-larshansen/o75/shots/`.

## 1. A sign he outruns: done

`render/say.ts`: `STAY` and `stayOf` (90 steps, 1.5 s, at least; 3.6 steps, 60 ms, a character beyond 20; 240 steps, 4 s, at most, from
the step it began to speak), `lingering` (the kept words: on the sign, given way at once to anything else that speaks, gone when their
time is up or where they would no longer stand clear), `standsClear` (where they were said, unmoved: not under the bar, not over a control
of the pad, not past the screen's foot). Feel's `linger` asks it with the bar and the pad as `settle` last had them; `main.ts`'s `render`
asks feel once, after the hint (`spoke`, the sign's own bubble this frame, beside it). The one line to undo it: that line in `render`.
Where he stands at a sign nothing changed. No bubble fades, before or after: the words go at once, as they always went; the same with
reduced motion. A table a level in `signs.md`.

| Along every route, both sizes, both languages | origin/main, classic / snappy | branch, classic / snappy |
|---|---|---|
| Signs whose words were up under 90 steps (1.5 s) at 390 x 844 in English | 57 of 58 / 56 of 58 | 3 of 58 / 6 of 58 |
| Steps with two texts at once | 0 / 0 | 0 / 0 |
| Steps with words under the bar, over a control of the pad, off the screen's side or foot | 0 / 0 | 0 / 0 |
| Steps the kept words stand behind him as he jumps up into them (he is drawn in front), 390 x 844 + 844 x 390, both languages | none kept | 8,657 / 8,138 of 38,056 / 37,488 |

How the kept words went along the snappy route (58 signs at two sizes): their time 77, the next sign 12, the pad 10 and the bar 5 (on its
side), a boss 6, a door 2, the card 1, the screen's foot 1; Ekeberg's third sign never speaks (the route passes over it in the air). The
six under 90 steps upright: Nordmarka's third (the troll, 83), Ekeberg's third (never), Gamle Oslo's third (the next sign, 89) and fourth
(the plough, 25), Korketrekkeren's third (the card, 64), Gamlebyen's fourth (the serpent, 70).

Pictures: Langkaia's first sign and Holmenkollen's second as the page draws them, `?debug&told&touch&level=<id>&auto&steps=<five before
it speaks>&live=<frames>` (each frame drawn, so the page's memory of the words runs as in play), 0 to 240 frames, from origin/main's build
(5186) and the branch's (5188), at 390 x 844 and 844 x 390: `shots/signs-main-*`, `shots/signs-branch-*`; side by side in
`shots/sheets/sign-langkaia-390x844.png`, `sign-holmenkollen-390x844.png` and the same at 844 x 390; `sheets/sign-langkaia-detail.png`
(origin/main at 90 frames, the branch at 90 and at 160: the words stay over the Opera's sign, then at the screen's edge once the sign has
scrolled off it, him in front of them).

## 2. The camera under Holmenkollen's jump, upright: done (the number; the dip it measures is the level's)

**Why.** Not ADR 0043's ease for the ground ahead (`roomy`'s early lift and strict hold change nothing there, `bin/camjump.ts`): it is the
level's `floor` (the lowest the view may show round him, which only the camera reads). Upright the page stands him two thirds down over a
floor near him and as high as the bar allows over one that is deep. Holmenkollen's floor follows the surface three tiles down, and in a
gap with no surface it is the map's foot: for the one-tile gap at x 1296 to 1311 (col 81, "the rail, and one tile of nothing", which the
route jumps at x 1292) it drops from 240 to 640 and comes back a tile on; past the gully the snow cannon throws him over (cols 120 to 128)
it rises from 640 to 288 at x 2064. Where the camera wants to be moves about 150 art px at once, and the kit's ease (`follow`, a time
constant of 130 ms) makes its largest move on the first frame: 19.5 art px, 26 CSS px at 390 x 844 (30 at 430 x 932), with either body.

**The mend.** `game/frame.ts`: the pad's camera eases up or down no more than `MOST` (24) CSS px in a sixtieth of a second (by the frame's
time), before the hold that keeps him and the ground ahead off a button. One line to undo (`MOST = Infinity`). Where the ease moves less,
nothing changes.

| At 390 x 844 (census, both bodies) | origin/main | branch |
|---|---|---|
| Holmenkollen, the most the camera moved in a frame, up or down / whole (CSS px), classic | 25.97 / 26.15 | 24.0 / 24.9 |
| the same, snappy | 25.29 / 26.15 | 24.0 / 24.9 |
| Steps where the camera differs, any level, at 390 x 844 or 844 x 390 | | Holmenkollen only: 822 to 1347 classic (124 steps), 660 to 1099 snappy (114) |
| His room to the screen's edges, every route, both sizes (the nearest he comes to each) | | the same to the hundredth |
| His room over the steps that changed (Holmenkollen, 390 x 844) | top 163.1, foot 239.5 art px | top 162.1, foot 239.6 |

The whole move's 24.9 is the flight across at 5 px a step (6.6 CSS px) beside the 24 up; the frame test measures the camera up or down.
At the frame test's 46 screens (`bin/framecheck.ts`, every camera place of origin/main's rule and the branch's dumped and compared):
the camera differs at Holmenkollen at 390 x 844 at a pixel ratio of 3 and 430 x 932 at all three (both bodies), and at Akershus on its
side with a notch on the right (844 x 390 at 2 and 3, the snappy body: one frame of 24.9 at step 1018 capped, steps 1018 to 1254), and
nowhere else; the most up or down in a frame anywhere 24.0 (30.1 before, Holmenkollen at 430 x 932).

Left, for Lars: the camera still dips about a hundred art px and comes back over thirty frames at the one-tile gap, and rises past the
gully, as before; only the first frames are slower (`shots/camera-holmenkollen-390x844.png`, origin/main's frames beside the branch's).
The dip is the level's floor; one line in Holmenkollen's `floor` (a gap a tile wide takes its sides' floor) would take it away, and
levels do not change in this order. The pictures of the moment: a stepped page snaps its camera, so the camera is in numbers and that
chart; `shots/cam-main/`, `cam-branch/` are the page after 12 and 14 live frames there (`&live`), but its help line, which lists the
camera's moves, stands under the bar at 390 x 844 when it is one line: the numbers are the census's.

**The frame test walks the snappy body** (`game/frame.test.ts`, `game/framewalk.ts`, `game/frame.worker.ts`): every level and the
encore with the snappy body on its own route (`SNAPPY_OWN`), the camera's checks at the 46 screens (never under a button, the lift under
half the screen, no jolt over 24, and since this order with either body no move up or down over 24 in a frame); the words, the bank trees
and the talk panel stay the classic walk's (they stand where they stand whichever body walks). 17 tests more. Alone: 9.3 s before, 14.0
s after. `MOST=Infinity bun test src/game/frame.test.ts` fails Holmenkollen with either body (26.0 to 30.1 px).

## 3. A landing's squash before the dip: done

`alive/him.ts`'s `motionFrame`: which landing shows is picked on its own step by his speed across then (`across`, set in feel's `react`
on the landing's step from what `moving` has just said: going the way he faces faster than 0.2 px a step). Landing at a run, the dip while
he runs on; landing standing, the squash until he walks, then his run. One line to undo (`if (s.across)` back to `if (walking)`).

| Landings of 16 px or more along every route | origin/main, classic / snappy | branch |
|---|---|---|
| Showing the squash and then the dip | 105 / 123 (from high: 20 / 57) | 0 / 0 |
| The squash alone, classic / snappy | 51 / 59 | 156 / 182 |
| The dip alone, classic / snappy | 224 / 204 | 224 / 203 |

(Of the 386 landings along the snappy routes one now shows neither: Gamlebyen, step 2411, a landing from 50 px in a turn, going against
the way he faces; the skid shows its three steps and then his run, where a step of the dip came after the skid before.) Strips
one step a frame from both builds, origin/main's row over the branch's: `shots/pairs/pair-land-*` (Langkaia, Akerselva, Rådhuset,
Stortinget with the snappy body, Langkaia and Akerselva with the classic one), `pairs/crop-land-akerselva-snappy.png` (the landing's
frames: the squash, then the dip a row lower before, the run after). `alive/him.test.ts`: a standing landing shows the squash and then
his run, never the dip; landing at a run the dip, never the squash; with both bodies (fails on origin/main's code).

## 4. The shield in the wall: done

`game/shield.ts`: `drawShieldOn` takes the map (`main.ts` hands it `p.map`); what of the shield lies beside him or over his head inside
solid ground (`inGround`: a solid tile, not a ledge he jumps up through, not a slope, as his cape's `outOfWalls` asks) is not drawn, on
his back and held up in front. The ground under his feet is not cut, so the raised shield's foot rests a pixel into it as it always has.
Where nothing reaches in, it is drawn by the same calls as before (`shieldPixels` lists its pixels for the cut and for tools). One line to
undo: the `p.map` in `main.ts`.

| Steps with a pixel of the shield in a wall beside him or over his head, along every route | origin/main | branch |
|---|---|---|
| Vigelandsparken, classic / snappy | 17 / 18 (26 px at most) | 0 / 0 |
| Bygdøy, snappy (the classic route meets none) | 28 (7 px) | 0 |
| Every other level and the encore | 0 | 0 |

Strips at four times, one step a frame, origin/main over the branch: `shots/pairs/pair-shield-vigelandsparken-snappy-s1331`,
`-classic-s1941`, `pair-shield-bygdoy-snappy-s3206`, and `pairs/crop-shield-vigelandsparken-snappy.png` (dropping down the shaft, the
disc in the stone before, stopping at its face after). `alive/him.test.ts`: dropping down by the made-up level's tower with it on his back,
nothing in the wall and nothing else lost, with either body; held up against a wall, none in it; on open ground the same pixels as without
the map (fails on origin/main's code).

## 5. Mark it: done

Order 74's lists (`o74/after.md`, "What only a person can judge, for Lars" and "Departures, doubts, found and not fixed"; `o74/walk.md`'s
"for Lars" and "left" marks), each line:

| Order 74's line | Now |
|---|---|
| For Lars: whether a sign's words, up only while he passes (under half a second at a run), can be read at all | mended here (item 1); still his: whether 1.5 to 4 s reads well, and the words standing at the screen's edge or behind him as he jumps |
| For Lars: whether the camera's first frame as Holmenkollen's floor drops reads as a jolt | mended here in its number (item 2: 24 at most); still his: the dip itself, the level's floor (one line in its file, not done: levels do not change) |
| For Lars: whether the standing landing's squash for a step or two before the dip reads as a pop | mended here (item 3: never both) |
| For Lars: whether his shadow cut at a ledge's edge and his cape stopping at a wall look right at speed | still his (and now the shield stopping at a wall too) |
| For Lars: the world's flights beside his own jump, slower than his jump | still his (ADR 0059 keeps them; `o72/retune.md`) |
| For Lars: a jump pressed as the helmet comes down, kept for his first step | still his |
| For Lars: everything order 73 left (his poses at speed) | still his |
| Walk: Akershus's fourth sign speaks 7 steps (the route passes it in the air) | mended here: its words stay 223 steps upright (64 on its side, till the bar) |
| Walk: Ekeberg's third sign speaks no step (the route passes over it) | left: the route never stands at it; a person who walks there hears it, and its words then stay |
| Left: a foot's pixel in the tile a slope runs into (Langkaia), inside his box | left: inside his box on a slope, nobody's |
| Left: the scripted players' facing turning step by step at their marks, with the snappy body | left: the scripted players' taps, not a person's |
| Left: Rådhuset's sparrows set off by his landing 68 px past them | left: they answer a landing within twice their reach, as order 54 made them |
| Left: the camera panning ahead as Korketrekkeren's sledge sets off | left, as designed (the sledge's look ahead); this order's census finds it the largest move in a frame anywhere on its side (31.6 CSS px with the snappy body, across), and no other place's camera was to change |
| Left / found: the shield on his back drawn into the wall he drops beside | mended here (item 4) |
| Left: his shadow a step 2 px above his feet on a rising lift, a step under a statue's top (Vigelandsparken) | left: a step each, the shadows see no statue |
| Left: `tools/hear/worst.json` not rewritten | left: no sound changed in this order (`--check` identical below); rewriting it is a round's own choice |
| Left: `outOfWalls` rounds his place (a cape's pixel at a wall's face between steps) | left; the shield's cut rounds the same way |
| Left: the frame test walks the classic body | mended here (item 2: it walks the snappy body too) |
| Left: the knit shown in Bun, not in place (no address gives the gold feather) | left |

`handbook/for-lars.md`: the line order 74 added about a sign's half second taken out (it is mended), none added, "last: 75"; 520 to 519
lines; `tools/links.ts --form`: 90 addresses, 0 faults.

## Docs

HANDOVER (order 75's section; "Checking", the two bodies: the frame test walks both); ADR 0059 amended (the frame test walks the snappy
body; a landing picked on its own step) and its row in the index; DESIGN ("Faces when they talk": a sign's words kept up; "Frames,
shadows and depth" item 6: the landing, the shield; "In the hand" item 6: the camera's 24); GRAIN.md (his frames: the shield at a wall,
the landing); the handbook: start-here's row and state, the roadmap's line 3, status and "In flight" ("Next" had no line this order
closes), lessons (two), resources (`o75/`, the frame test's and `say.ts`'s rows), for-lars (above), while-you-were-away (two lines kept
true in place, no line added); `o75/signs.md` and this file; the order. `history.md` is the planner's on merge.

## Measures

| Measure | Result |
|---|---|
| `bun test` | `packages/pixelkit` 166 pass, `packages/maze` 269 pass, `apps/landing` 18 pass (none of their tests touched), `apps/viking` 693 pass (39 files; 671 on origin/main: 22 new, `game/frame.test.ts` 17 (the snappy body's walks), `render/say.test.ts` 3, `alive/him.test.ts` 2); 0 fail anywhere (`handbook/scripts/review.sh o75` on the branch at 0c80128, `~/.cache/claude-scratch-larshansen/o75/review/o75-check.txt`). The new tests of items 3 and 4 fail on origin/main's code (tried); the frame test fails with `MOST=Infinity` |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each) |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,691 bytes by GNU gzip (56,619 on origin/main: 72 more, under the 200 allowed; raw 139,821 to 139,925, 104 more: `main.ts`'s one call for a sign's kept words with the sign's bubble beside it, and the map handed to the shield's drawing) |
| Files that grew | feel's file 166,823 to 167,588 bytes raw (the kept words, the landing's pick); the pad's 7,154 to 7,252 (the camera's limit); the shield's 3,759 to 4,444 (its cut); the first script 104 bytes raw; every other file the same raw, a byte or three by gzip for the hashed names |
| Front page | 28 of 28 byte-identical (`frontgate.sh` through `review.sh`, the references on disk); `apps/landing` and `packages/` untouched; every address in `for-lars.md`, 90 of 90 came up as named |
| Sloppy run files, classic body | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on an archive of the branch at 7d87e33 (the mends; nothing the players read changed after it): the seventeen md5 sums as order 71 listed them (`o71/levels.md`), 17 of 17 |
| Sloppy run files, snappy body (`FEEL=snappy`, order 71's reference) | The same archive: the seventeen md5 sums as order 71 listed them, 17 of 17 |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish (the maze untouched) |
| Sounds (`tools/hear.ts --check`) | on origin/main's archive and the branch: the same eighteen peaks, none over 1.0 (the loudest the encore's tune with its effects, 0.1132, -18.9 dB) |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), the page's own body, from origin/main's build and the branch's: 378 byte-identical, 2 differ, Gamlebyen's column 176 by day and under its sky, where the shield's cut shows: placed against the tower's wall, the shield on his back no longer reaches into it (a box of 4 x 8 screen px, 26 pixels; `walk/walkdiff.txt`, `shots/sheets/walk-gamlebyen-c176-day.png`). No stepped picture shows kept words (`render` draws once) or the camera's limit (it snaps) |
| LEVELS.html | its 23 pictures retaken (`tools/pictures.ts` against the branch's build): all 23 byte-identical, none committed; its words true as they stand (nothing in it says how long a sign speaks or how the camera eases) |
| The page of every figure | `tools/figures.ts` on both into `~/.cache/claude-scratch-larshansen/o75/figures/` and `figures-main/`: 219 files each, none changed, none new, none gone (the shield's cut and the landing's pick change no sheet) |
| Cost a frame | `tools/glance/perf.ts` at 390 x 844 on both builds, nine places (`work/perfplaces.tsv`, `perf-main.tsv`, `perf-branch.tsv`): the same rectangles at the sign, the gap, a run; where the shield is cut 26 (Vigelandsparken, snappy), 42 (classic) and 72 (Bygdøy) rectangles more and one copy fewer (it is drawn a pixel at a time there); the shield raised in the open the same; a landing walked on 4 more (his run's frame where the dip's was) |
| The viking suite's time | Alone, in turn, the same hour (`bin/suite.sh`): origin/main 241.75 and 244.84 s (671 tests), the branch 247.34 and 248.51 s (693 tests): 4.6 s more on the means, within the 10 s allowed (nearly all the frame test's walks with the snappy body, 9.3 to 14.0 s alone; the frame test's own run is in workers) |
| The classic body's proofs | not run: nothing of the kit's physics, `play.ts`, `reach.ts` or a level changed (the playbook's rule) |

## What only a person can judge, for Lars

- Whether a sign's words, now up 1.5 to 4 s as he runs on, read well and are not up too long; whether their standing at the screen's
  edge after their sign has scrolled off it, and his passing in front of them as he jumps, read right.
- The camera at Holmenkollen's one-tile gap upright: its dip and return (the level's floor), now a little slower on its first frames.
- A standing landing: the squash, then his run at once when he walks on (no dip): whether it reads as a landing at all at speed.
- The shield on his back stopping at a wall as he drops beside it.
- Everything order 74 left for him that is still his (the table above).

## Departures, doubts, found and not fixed

- **Item 1, beyond the order's list of what takes the words**: kept words also go where they would no longer stand clear where they were
  said (under the bar, over a control of the pad, past the screen's foot), because the order asks for no text under the bar or a button
  and the page's way of making room for a sign's words he stands at (`placed`: lowered, or put beside him) would take them off their
  sign. Along the snappy routes that ended 16 of 116 kept words early (the pad 10 and the bar 5 on its side, the screen's foot 1).
- **Item 1, what "follow the sign" came to**: the words stay where the sign said them; when the sign scrolls off the screen before their
  time is up (upright 42 of the 57 that speak), they stand at the screen's edge on its side, where the kit slides every bubble. Going with
  the sign would have cut 19 of them under 1.5 s upright. Over him they may stand: he is drawn in front of every bubble, and kept words
  stood behind him on about a fifth of their steps along the routes (he jumps up into them); order 60 held a sign's words he stands at off
  him, kept words cannot move without leaving their sign. Both for Lars.
- **Item 1, kept by the drawing**: the memory is in `render` (feel's `linger`), counted in the page's steps from the frame it first drew
  the sign speaking; a stepped picture (`?debug&steps=N`) draws once and never shows kept words. `&live=<frames>` and strips with
  `every=1` do (`lessons.md`).
- **Item 1, not in the suite's walk**: the census (`bin/census75.ts`) holds every route, both bodies, both sizes and languages; the suite
  holds the rule (`render/say.test.ts`, three tests), not every route's kept words (a walk of them at the frame test's word sizes would
  cost seconds the frame test's snappy walk already took).
- **Item 2, the cause is not the ease for the ground ahead**: it is the level's `floor`, and the mend limits the ease (the number the
  order names), not the floor's one-tile dip that makes the camera go down and come back (a level's file; levels do not change in this
  order: for Lars, with its one line). The limit is in the pad's camera (`roomy`), which every phone has; a window with a mouse has no pad
  and is as it was (upright with a mouse the first frame would still move 26 there).
- **Item 2, one other place**: at the frame test's 46 screens Akershus's camera differs too, on its side with a notch on the right (one
  frame of 24.9 CSS px with the snappy body, step 1018, now 24, and the frames after it as they ease); at the order's two sizes without a
  notch only Holmenkollen's differs. Scoping the limit to an upright screen would keep Akershus's as it was (one line), and leave its
  24.9 against the frame test's new check.
- **Item 2, across**: only up and down is limited. The largest whole move in a frame anywhere is Korketrekkeren's sledge setting off on
  its side (31.6 CSS px with the snappy body, nearly all across: its look ahead, as designed, order 74's "left"); Holmenkollen's whole
  move is 24.9 (the cannon's flight across beside the 24 up).
- **Item 3, one landing that changed otherwise**: Gamlebyen's snappy route lands from 50 px in a turn at step 2411 (going against his
  facing): its skid shows, then his run, where a step of the dip came after the skid before.
- **Item 4, its cost**: where the shield is cut it is drawn a pixel at a time (26 to 72 rectangles more in those frames, one copy fewer);
  everywhere else by the same calls as before.
- **Found, not fixed**: at a level's start the place's name and a sign's words stand together where they do not meet, as since order 60
  (the name waits where they would), and the census does not count the name as a text (a plate, not words said); where the first sign
  speaks within the first seconds (Gamlebyen's at step 11, Holmenkollen's and Akershus's at 19) they are up together as long as before,
  the name going first (`shots/sheets/start-*-390x844.png`, 20 to 160 frames from the start, origin/main's row over the branch's).
- **Not verified**: nothing at speed or on a phone, with a phone's own font (narrower than the census's widest), or by a person.

Branch `walk-left`, not pushed, on origin/main (e6b8b15): the order (8ffbb8f); the mends with their tests (7d87e33); the docs and `signs.md` (0c80128); this file, the roadmap's "In flight" and the first script's record (the commit after it).
Nothing of mine is left running: no preview server, no headless Firefox, no scratch loop.
