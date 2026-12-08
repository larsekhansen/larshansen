# Order 74: the snappy game, walked. What was done, and the measures

Branch `snappy-walked`, cut from origin/main at 988901c (order 73 merged). Since 7 December the viking game plays the snappy body; nobody
had looked at the whole game as it now plays. No number of either body, none of ADR 0059's rules, no box, no level, no rule of play and no
word in the game changed; the kit, the front page, the maze and `game/story.ts` are as they were. Nobody can watch anything move on the
Pi: every claim below is a count, a strip stepped by hand or a picture.

## 1. Walk it, snappy: done

`walk.md`: every level of both lines, the encore, the map and the mound's entrance walked with the snappy body on its own routes, at 390 x
844 and 844 x 390; a row a level, each fault with its picture, marked mended, for Lars, or left with why; every route counted step by
step with both bodies (origin/main against the branch), the camera at the frame test's 46 screens, the signs' words, what answers him and
the sounds. The pictures: `~/.cache/claude-scratch-larshansen/o74/shots/` (`strips390/`, `strips844/`, `walk-main/`, `walk-extra/`,
`mends/`); how they were made: `walk.md`, "How it was walked".

| Looked at | How many |
|---|---|
| Strips one step a frame (or every 2 to 6 steps through a long flight, a sign, the rune), cropped round him at three times | 384 at 390 x 844 by day, the same 384 at 844 x 390 under each level's own sky: 368 moments of the routes, 16 staged (hits, falls into water, doors, the map) |
| The walk as a phone opens it (`tools/links.ts --doc`), the snappy body on its own routes | 326 at 390 x 844 and 223 at 844 x 390, every one "came up as named"; the map, the cards, the endings and the mound, 27 at each size |
| Every step of every route counted with each body (`bin/walk74.ts`) | 17 routes x 2 bodies, 120,505 steps |
| The frame test's camera checks with the snappy body (`bin/framesnappy.ts`) | 46 screens x 17 routes |
| The sounds with the snappy body on its own routes (`tools/hear.ts --runs`) | 340 runs |

Found (the table in `walk.md`): his shadow on the ground below at a ledge's edge (everywhere, both bodies); order 73's streaming cape
drawn into a wall dropping by one (Stortinget, Vigelandsparken); the sledge's lean flickering (Korketrekkeren); Bjørvika's ding-dong
twice on one step; mended. For Lars: a sign's words up under a second at a run with either body; the camera's first eased frame at
Holmenkollen's jump upright; the standing landing's squash a step or two before the dip. Left, with why: the shield on his back drawn
into the same wall (its own drawing, since order 14); a foot on a slope; the scripted players' facing at their marks; two single steps of
a shadow. No pose the wrong way round, no dust off his feet, the camera never within a tile and a half of the edge, no answer passed
unset, no sound asked on a step where nothing happened.

## 2. Mend the small things: done

Each mend is drawing, the timing of a drawing or a sound's count, read from the play and never writing it; none moves a run file (below).
Before and after: `shots/mends/` (strips from origin/main's build on 5186 and the branch's on 5188, the same addresses, frame for frame:
`pair-<name>.png` has origin/main's row over the branch's).

| Mend | Where | Before | After | Shown |
|---|---|---|---|---|
| The knit keeps its white with the gold feather | `alive/him.ts`: `dressed` (the viking page's own, used in place of the kit's, which only this page used) recolours the pompom's ink alone (`pompomInk`: of the frame's two white inks, the one drawn highest) and leaves the knit's; without the feather the kit's own `dressed`, as before. The kit's `dressed` and the front page untouched | the kit's `dressed` recolours by colour, and the pompom's `W` and the knit's `P` are one white: both turned gold | the pompom gold, the knit white, in every frame of both tables at every phase (`alive/him.test.ts`) | `knit-gold-feather.png`: nine frames, the kit's look (origin/main) over the page's (the branch), by day and at night, eight times |
| The sledge's lean held | `render/feel.ts`: `step` keeps `his.lean` (back down a slope, forward up one, upright between), changed only after the slope has asked for another `LEAST_STEPS` (3) steps running; `pose` hands it to `motionFrame` as the slope | flickered pose to pose: 23 / 22 flickers (a pose and back within three steps) and 30 / 30 poses under three steps along Korketrekkeren's route, classic / snappy | 0 / 0 and 0 / 0 (`render/feel.test.ts`: every lean while he rides lasts three steps or more, with either body; it fails with the mend taken out) | `pair-13-korketrekkeren-sledge-s606.png` (frames 4 to 13), `s712`, `s818` |
| A jump kept on arriving from the front page | `main.ts`'s `stepOnce`: the keeper (`game/hand.ts`) is told on every step the page holds him as the helmet comes down (`frozen()`), as at a door; his first step of his own takes a jump pressed in the arrival's last seven steps (the snappy body; the classic body keeps nothing, as at a door) | swallowed for the arrival's 70 steps (order 72 left it to save 10 bytes) | kept, as at a door (`game/hand.test.ts`, "the arrival from the front page": the page's wiring read from its source, the keeper's count) | the first script 56,618 to 56,619 bytes (below) |
| His shadow at a ledge's edge | `alive/shadows.ts`: `shadowOn`: on the ground with his middle past a ledge's or a carrier's edge, his box still on it, his shadow lies on what he stands on, as much of it as is under his box, cut at the edge (`cast` copies that part of the ellipse) | fell on the ground below, a tile to six down: 453 / 548 steps along the routes, 205 at Slottet standing at a carrier's edge | 3 / 3 (a step on a rising lift 2 px above his feet, a step landing on a statue's top, which no shadow sees; Vigelandsparken) (`alive/him.test.ts`: running off a step's edge, with either body) | `pair-01-langkaia-shadow-s303.png`, `pair-04-slottet-shadow-s566.png`, `pair-09-ekeberg-shadow-s1356.png` |
| His cape kept out of walls | `alive/him.ts`: `outOfWalls`, applied by `render/feel.ts`'s `him` (and so to his rim after dusk): what of his frame lies outside his box and inside a solid tile (not a one-way ledge, not a slope) is not drawn; his box is the rules' and never is | order 73's fall streams the cape and an arm out of his box: dropping by a wall they were drawn in it, 4 / 12 steps along the routes (Stortinget 2 / 2, Vigelandsparken 0 / 7) | 2 / 1: a foot on Langkaia's slope, inside his box, left (`alive/him.test.ts`: dropping down by the made-up level's tower, with either body, nothing in the wall and nothing else lost) | `pair-12-vigelandsparken-cape-s1328.png`, `pair-08-stortinget-cape-s1827.png` |
| One ding-dong for two hooks | `render/feel.ts`'s `step`: a hook's clunk and ding-dong at its landings set `clunk` and `dingDong`, asked once a step after the carriers, as order 71 made a lift's and a raft's | two of Bjørvika's hooks turning in step asked the ding-dong twice on one step: 2 / 4 times along the routes; in `tools/hear.ts --runs` (340 sloppy runs each) 95 times with the classic body, 74 with the snappy body on its own routes | none twice along the routes or in the runs (the ding-dong asked 2,171 times in all the runs to 2,076 with the classic body, 2,019 to 1,945 with the snappy body; every other sound of every run on the same step as on origin/main, the runs the same) (`render/feel.test.ts`: Bjørvika's route with each body; it fails with the mend taken out) | `15-bjorvika-fault-twice-s3431` (its sounds under each frame) |

The arrival: order 72 measured 10 bytes more for a keeper there; this one cost the first script 1 byte by GNU gzip (25 raw: the keeper
was told in the door's branch only; now on every step the page holds him, `frozen()` among them).

## 3. The two documents he reads first: done

- `handbook/while-you-were-away.md`: to 8 December; "Everywhere" with orders 72 to 74 as he would see and hear them (footsteps with his
  feet, none on the sledge or the inrun; a quick tap never lost, a jump in a door or on arriving kept; his poses; the walk's mends); 121 to
  126 lines (five more, the most allowed).
- `handbook/for-lars.md`: the first item as it was (its four addresses), and under it two lines: his poses (73), and a sign's words under
  half a second at a run (74); "kept true since by each order (last: 74, 8 December)"; 518 to 520 lines. `tools/links.ts --form`: 90
  addresses, 0 faults; against the branch's build by `review.sh`: 90 of 90 came up as named.
- `handbook/from-a-phone.md`: "The two bodies": the map's control and `?feel=`, `?debug&auto`'s route, the tools' `FEEL` and `ROUTES`, the
  suite's `REACH=classic`. HANDOVER, "Checking": the same, and that the frame test walks the classic body; "If you are asked to change
  something": the two bodies.

## Docs

HANDOVER (order 74's section; "Checking", the two bodies; "If you are asked to change something", the two bodies); ADR 0059 amended (the
arrival keeps a jump too; the frame test's walk with the snappy body) and its row in the index; DESIGN ("Frames, shadows and depth", items
3 and 6); GRAIN.md (his frames in motion); the handbook: start-here's row, state and first script's record, the roadmap's line 3, status,
"In flight" ("Next" had no line this order closes: the knit, the sledge and the arrival were never lines there), lessons (two), resources
(`o74/`); the review README; `o74/walk.md` and this file; the order. `history.md` is the planner's on merge.

## Measures

| Measure | Result |
|---|---|
| `review.sh` | `handbook/scripts/review.sh o74` on the branch at 9028cd7: every tsc exit 0, the four suites 0 fail, the root build clean, the first script 56,619 bytes, the front page 28 of 28, 90 of 90 addresses as named, no headless Firefox left (`~/.cache/claude-scratch-larshansen/o74/review/o74-check.txt`) |
| `bun test` | `packages/pixelkit` 166 pass, `packages/maze` 269 pass, `apps/landing` 18 pass (none of their tests touched), `apps/viking` 671 pass (39 files; 665 on origin/main: 6 new, `alive/him.test.ts` 3, `render/feel.test.ts` 2, `game/hand.test.ts` 1); 0 fail anywhere. The two feel tests fail with their mends taken out (tried) |
| tsc | clean inside each of `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`, `apps/viking`, and from the root (`-p` each), by `review.sh` |
| `bun run build` | clean: every app built from the root (`review.sh`) |
| First script | 56,619 bytes by GNU gzip (56,618 on origin/main: 1 more; raw 139,796 to 139,821, 25 more: the arrival's keeper in `main.ts`) |
| Files that grew | feel's file 164,950 to 166,823 bytes, 66,667 to 67,354 by GNU gzip (the shadow at an edge, `outOfWalls`, `dressed`, the lean held, the hooks); the first script 25 bytes raw; every other file the same but for a byte or so of a hashed name |
| Front page | 28 of 28 byte-identical (`frontgate.sh` through `review.sh`, the references on disk); `apps/landing` and `packages/` untouched |
| Sloppy run files, classic body | Seeds 201 to 260 at +-2 and +-4, all sixteen levels and the encore, on an archive of the branch at 801f9f3 (nothing the players read changed after it, nor before it: `game/`, `levels/` and the kit are origin/main's): the seventeen md5 sums as order 71 listed them (`o71/levels.md`) |
| Sloppy run files, snappy body (`FEEL=snappy`, order 71's reference) | The seventeen md5 sums as order 71 listed them |
| The maze's runs | `packages/maze/tools/runs.ts` on origin/main's archive and the branch's: 18 runs, each fingerprint the same; the ghosts byte-identical; origin/main's seven ghosts replayed on the branch, each ends in its finish |
| Sounds (`tools/hear.ts`) | `--check` on origin/main's archive and the branch's: the same eighteen peaks, none over 1.0 (`tools/hear/worst.json` left as it is: re-taken on the branch every level's loudest moment has the same peak, Bjørvika's window one ding-dong fewer at its step 71, 0.0685 as stored, its hurt and splash; the stored windows of six other levels have moved by a step or a footstep since order 71 with orders 72 and 73's footsteps, not this order's to rewrite). `--runs`, the classic body and the snappy body on its own routes: the runs the same, every sound on the same step but Bjørvika's doubled ding-dong (above) |
| Order 51's walk | Every level every 22 columns at 390 x 844, by day and under its own sky (order 51's list, 190 places, 380 pictures), the page's own body, from origin/main's build and the branch's: 378 byte-identical, 2 differ, Stortinget's column 110 by day and under its sky, where the mend shows: placed under a passage's ceiling, he is a step into a fall, and his raised hands and pompom no longer reach into the ceiling (boxes of 8 x 8 and 10 x 10 px; `walk/walkdiff.txt`) |
| LEVELS.html | Its 23 pictures retaken (`tools/pictures.ts` against the branch's build): all 23 byte-identical, none committed; the words true as they stand |
| The page of every figure | `tools/figures.ts` on both into `~/.cache/claude-scratch-larshansen/o74/figures/` and `figures-main/`: 219 files each, none changed, none new, none gone |
| Cost a frame | `tools/glance/perf.ts` at 390 x 844 on both builds, order 73's fourteen moments with each body and six places of the mends (Slottet's and Ekeberg's edges, Vigelandsparken's shaft, Stortinget's ceiling, the sledge, the hooks): the same rectangles and copies at 32 of 34, 14 fewer at Stortinget's ceiling and 5 fewer at Vigelandsparken's shaft (what reached into the wall, and its rim); the shadow cut at an edge is still one copy (`work/perf-main.tsv`, `perf-branch.tsv`) |
| The viking suite's time | Alone, in turn, the same hour (`bin/suite.sh`): origin/main 250.3 and 249.5 s (665 tests), the branch 255.3 and 250.8 s (671 tests): 3.2 s more on the means, within the 10 s allowed (the two feel tests walk Korketrekkeren's and Bjørvika's routes with both bodies, about two seconds) |
| The classic body's proofs | Not run: nothing of the kit's physics, `play.ts`, `reach.ts` or a level changed (the playbook's rule) |

## What only a person can judge, for Lars

- Whether a sign's words, up only while he passes (28 steps at the snappy body's full run, under half a second; 35 with the classic body),
  can be read at all at a run, or want to linger once he has passed (a change to the page's rule, not to a level: his to ask for).
- Whether the camera's first frame as Holmenkollen's floor drops under the jump, upright (26 CSS px in a frame, easing after), reads as a
  jolt.
- Whether the standing landing's squash for a step or two before the dip, when he runs on at once, reads as a pop (more often with the
  snappy body, which runs on sooner).
- Whether his shadow cut at a ledge's edge, and his cape stopping at a wall, look right at speed (both are a pixel or a few).
- The world's flights beside his own jump (a cannon, a drum, a sheep, a stomp's bounce): slower than his jump, as ADR 0059 keeps them;
  `o72/retune.md` if they feel floaty.
- A jump pressed as the helmet comes down, kept for his first step: whether that is wanted or surprising.
- Everything order 73 left for him (his poses at speed) still stands: the walk looked at them in place, not at speed.

## Departures, doubts, found and not fixed

- **Two mends beyond the order's three**: his shadow at a ledge's edge and his cape kept out of walls are drawing item 1 found (as the
  order asks of item 2), both bodies; and Bjørvika's doubled ding-dong is a sound's count. Each is the viking page's (feel's file, `alive/`);
  the kit and the front page are untouched.
- **The knit, shown in Bun, not in place**: the gold feather comes from the page's storage, which a fresh headless profile has none of,
  and no debug address gives it; `knit-gold-feather.png` draws his frames through both `dressed`s as the page does, and the test holds
  every frame.
- **`worst.json` not rewritten** (above): `--check` identical; the file keeps Bjørvika's doubled ding-dong, a louder case than the page
  now asks, and six windows order 72 and 73's footsteps moved. Rewriting it is a round's own choice.
- **Strips at 844 x 390 under each level's own sky, at 390 x 844 by day**: two lights for the same moments, rather than each size twice.
  The stepped page snaps its camera, so what the camera does from frame to frame is in numbers only (the census and `framesnappy.ts`).
- **Found, not fixed**: the shield on his back (line 2) is drawn into a wall he drops beside, four pixels out of his box, with either
  body (`drawShieldOn` in `game/shield.ts`, since order 14): the same cut as the cape's would mend it. A step of his shadow 2 px above
  his feet on a rising lift, and a step of it under a statue's top he lands on (the shadows know no statue), at Vigelandsparken.
- **Found, for Lars, not mended** (levels and the page's rules do not change in this order): a sign speaks only while he stands within
  28 px of it; at a full run that is 0.58 s with the classic body, 0.47 s with the snappy one, and along the routes 7 to 194 steps; the
  camera's first eased frame when Holmenkollen's floor drops under the jump, upright.
- **The scripted players' marks**: with the snappy body their keys at a mark or an aim flip his facing a step at a time (380 steps along
  the routes, none with the classic body), which turns the camera with each; a person does not steer so. Not mended: it is theirs.
- **`outOfWalls` rounds his place**: it asks the tiles at his whole-pixel place, so between two steps, blended, a pixel of a cape may
  show at a wall's face or stop a pixel short of it.
- **The frame test walks the classic body**: the snappy body's numbers at its 46 screens are measured (`walk.md`), not added to the
  suite (a second walk of every route at 46 screens would cost the suite several seconds; the order allows 10 for the whole of it).
- **"Next" had no line this order closes**: the knit, the sledge and the arrival were order 73's "found, not mended" and never lines of
  the roadmap's "Next".

Branch `snappy-walked`, not pushed, on origin/main (988901c): the order (5951ee5); the mends with their tests (801f9f3); the two
documents and from-a-phone (204810a); the docs (9028cd7); `walk.md`, this file and the last of the docs (the commits after it).
Nothing of mine is left running: no preview server, no headless Firefox, no scratch loop.
