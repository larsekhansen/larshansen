# Order 56: loose ends, and one page for Lars

Built on branch `loose-ends` on 30 November 2026 (`docs/games/orders/56-loose-ends.md`), from `origin/main` at `c698691` (order 55
merged). Lars has not played: no route, box, frame count, speed, timing, heart, coin, door or enemy placement and no word changed (no line
of `game/story.ts`; nobody real drawn or named; the limits of ADRs 0050 and 0052 untouched; the plans of 28 November not touched).
Pictures and scratch scripts in `~/.cache/claude-scratch-larshansen/o56/` (not committed): `shots/` (the hand-back's sheets, a folder an
item), `pairs/` (item 1's, 2's and 4's places from origin/main's build and the branch's, at four times in `item1-4x/` and in place at
390 x 844 in `item1-up/`), `look/` (the trials), `walk/`, `figures/` and `figures-before/`, `timing/` (every suite run's JUnit report),
`probe/` (item 3's experiments), `bin/`.

## 1. No answer beside a thing to take or to fear: done

**The test** (`alive/answers.test.ts`, "where it rests ..."): every bird of a flock (perched or pecking), every water bird afloat and
every flag a crowd can lift (its box read from the drawing, both waves) stands `CLEAR` = 16 pixels or more (the gap between the two
boxes) from every coin, the cheese, the bracteate, the rune, the shield's gift, every door's and bench's mark of the use cyan (as
`render/feel.ts` draws them) and every enemy where it starts (`createEnemies`, the play's own placing), in every level. It shares the walk
the file already makes (`every()`: each level loaded and its play made once) and draws nothing but the crowd's flags.

**Why a tile** (measured with `bin/near.ts`, every resting place against everything round it, on origin/main and on order 55's tree before
its own moves): every bird order 55 moved for standing beside something stood 0 to 10 pixels from it (a coin at 0, 7 and 8; a guard at 0;
a rat's patrol at 10), and every place it judged clear stood 20 or more from the nearest (its jackdaws 31 and 32, its pigeons 20 and 22,
its blackbird 40). A tile is the grid's own unit; upright on a phone (293 art pixels across) two small things nearer than twice a bird's
width (7) read as one thing or a pair: a bird pecking at a coin, a bird with the guard.

**Shown to fail**: on origin/main's placements it named ten birds (eleven findings) and thirty crowd flags (below); after the moves, a gull planted on
Langkaia's bollard at 22 ("8.0 from coin 74"); each put back.

**What it found, and the moves** (the answer moves, never the coin, the door or the enemy; before and after of each in
`shots/item1/*-4x.png` from `pairs/item1-4x/`, in place at 390 x 844 in `pairs/item1-up/`):

| Level | What | Found (origin/main) | Now |
|---|---|---|---|
| Akershus | jackdaws on the wall by the gate, birds 2 and 3 | 14 and 9 from the guard where he starts | on the wall's first three merlons, before the guards' stretch (24 and more from them, and off their patrols) |
| Akershus | jackdaws on the inner wall, birds 2 and 3 | 10 and 10 from coins over the wall | on the inner wall's first stretch (columns 98 to 104); its last stretch's clear merlons are behind the cannon at its end, which hid them (seen in the first strip) |
| Akershus | jackdaws on the wall before the keep (order 55's own), bird 3 | 1 from a coin | where he lands, short of the checkpoint's pole (the first move put one at its foot: seen in the strip) |
| Rådhuset | sparrows pecking by the terminal, birds 1 and 3 | 12 from the bench's mark, 13 from a coin | two left of the bollard before the bench (the first move overlapped the bollard: seen), one between the bench and the coin |
| Vigelandsparken | sparrows on the courtyard's hedge, bird 3 | 12 from the statue where it starts, 15.6 from a coin | ten pixels left on the hedge |
| Akerselva | pigeons on Hjula's sills, bird 2 | 9.5 from the bench's mark under its window | on the last lower window's sill |
| Langkaia | the gull on the bollard at 49 (order 55's own) | 8 from the glammed pigeon who starts beside it and walks over it | on the bollard at 40 (by the sign "The quay", 48 from the nearest coin) |
| Slottet | the crowd lifting its flags: 30 places | 0 to 15 from coins, the bench's and the T-bane's marks, and the pigeons' and the hot-dog cart's starts | no flag is lifted there: 98 of the 125 people with flags lift theirs; `clearOf` (props kit) asks the map's letters and the enemies |

Not in the rule, and looked at by eye: a sign's board on its post (its mark is as wide as its words, which the test cannot measure without
a page), a checkpoint's flag, a cannon. Enemies' patrols are not in it either (the order names where they start): the hedge's sparrows at
Vigelandsparken stand 8 to 10 over the creeping statue's stretch, as they did, a row of hedge above its feet.

## 2. Holmenkollen's footprints: done, kept

Looked at upright (390 x 844) and on its side (844 x 390) as a phone shows them (`tools/glance/hand.ts`, a pixel ratio of 3, touch), with
him walking (steps 110 and 1030) and after he had gone (200, 290, 1110, 1300), from origin/main's build and two trials
(`look/prints/`, the bands side by side in `shots/item2/`; eight times in `shots/item2/prints-8x-*.png`):
- **As it stood** (order 55): a dent three pixels long in the top two rows: at a phone's size a row of ticks along the snow's edge, read
  as the crust's texture.
- **First trial**: five pixels long, a lip of the snow's white over the shadow, the far foot on the crust's top rows and the near foot two
  rows lower, fading: the lip vanished on the white top rows and the near foot's row hardly showed.
- **Chosen**: the same two rows lower in the crust (the far foot's dent on its third and fourth rows, the near foot's on its fifth and
  sixth), the shadow darker (`mix(ICY.steelShade, INK, 0.3)`), a print every eight pixels (`STRIDE`), fresh four seconds, then fading in
  two steps and gone at five (`PRINT_FRESH`, `PRINT_GONE`; the last sixty-four kept); with reduced motion they stay as they came. Walking,
  a staggered double line of dents runs behind him and is gone a few seconds after; it reads as a trail. **The lip of light hardly shows**
  (white over the crust's white and pale): said, not hidden.

## 3. The suite's seconds: done (cause found and mended; the rest named)

**Where the time went.** One file's time in the suite against alone, from JUnit reports (`timing/`): `render/reduced.test.ts` 46.8 s
alone and 56.6 s in the suite on origin/main (every part of it, most in its scenery walk and in what feel draws). Run after one group of
files at a time (`bun test <files> src/render/reduced.test.ts`, `bin/pairs.sh`): after `levels.test.ts` 43.8 s, after the `alive/` files
45.7, after the `render/` files 54.1; after each of those alone: `palette.test.ts` 49.8, `feel.test.ts` 45.0, `lights.test.ts` 56.6,
`warning.test.ts` 49.3. So the light census (`lights.test.ts`) was most of it.

**What it was** (`probe/`, a copy of the reduced test with its imports made absolute, run with a preload): the census first, 57.4 s (the
copy alone 46.2); the census with every piece, sheet, stamp, stone square, ground piece and outlined shape it made forgotten after it,
56.9 (so not anything it kept: not the kept canvases); the census's recorder without its own properties, 56.0; in the files themselves,
`lights.push` given back as it was, 55.9, and only the kit's kept sheets forgotten, 54.0; only setting and deleting `document` sixty times, 45.4; every level painted first without a document (`levelPaint`),
45.6; **the census in a worker first, 42.4**. What slowed the files after it was what the kit's drawing had been through on the suite's
own thread (every scene drawn as a browser draws it through the census's stand-in canvases), as order 45 found for the upright test; in a
worker of its own it leaves nothing behind.

**The mend, at the root**: the census runs in workers of its own (`render/lights.worker.ts`, four scenes side by side), so nothing of it
reaches another file; `lights.test.ts` itself 12.9 to 10.4 s in the suite. Shown to fail when a worker returns a scene's lights short (all
of Akershus's rows "light nothing"). The answers test draws its route every fourth step again (order 55 had halved it for the suite's time),
into an area recorder from `render/fields.ts` instead of a string of every rectangle.

**The suite's time** (`bin/suite.sh`: the branch and origin/main in turn, alone, nothing else running, three rounds, 19:35 to 20:00):
the branch **247.8, 249.2 and 249.2 s** against origin/main's **265.2, 257.4 and 261.9 s**; the means 248.7 against 261.5, **12.8 s
faster**; 563 tests on the branch (the new one), 562 on origin/main. Each file's mean of the three (JUnit, `timing/suite-*.xml`):
`render/reduced.test.ts` 56.0 to 47.9 s, `render/lights.test.ts` 13.2 to 10.2, `render/warning.test.ts` 12.2 to 10.8,
`alive/answers.test.ts` 3.5 to 4.4 (the new test and its route drawn every fourth step again), every other file within half a second.

Left: `render/reduced.test.ts` is still about a second slower in the suite than alone (47.9 against 46.8; after `palette.test.ts` alone
it was 3 s slower, after `warning.test.ts` 2.5: both draw every level through stand-in canvases on the thread, as the census did);
`game/frame.test.ts` takes 15.6 s in the suite and 8.3 alone (not after the census: 7.7), its cause not looked for. Named for a later order.

## 4. Stortinget's and Bjørvika's answer: Bjørvika done, Stortinget tried and left out

- **Bjørvika**: a gull on the site fence's top rail past the gate (at the fence's end, clear of the sign's board), which lifts off as he
  comes through and is back once he has long gone: the props kit's flock and gull, as at Langkaia one station along the quay. On the quay,
  away from the floors' gusts, sparks and hooks; a tile and more from the coins by the gate and the rat under the fence's other end. Order
  55's objection ("the one natural bird on a site whose birds are glammed") was weighed: Bjørvika's glammed birds are crows and pigeons
  (two drawn as forklifts), none a gull, so it is not a likeness under a glammed one. The first place (just past the gate) sat at the
  sign's board's corner and was moved along (`shots/item4/bjorvika-gull-first-place-4x.png`, `bjorvika-gull-4x.png`).
- **Stortinget**: a newspaper's page on platform 2 was built as a kind of its own (`page`: lying six pixels long, newsprint's warm grey
  with its columns and a dark edge; tumbling in three turns along an arc the way he went; a run past it a hop of eight pixels, a dash over it
  eighteen, never further than its range from where it first lay; still with reduced motion; every test passing) and looked at in place
  (`shots/item4/stortinget-page-trial-*.png`): lying flat in a side view it is a sliver two pixels high on the platform's dark skirting,
  tumbling a speck behind him; at a phone's size it does not read as a page. **Left out**, the kind with it (no unused kind kept).

## 5. One page for Lars: done

`docs/games/handbook/for-lars.md`: what changed while he was away in five lines in his words; the eight questions only he can answer, copied
as they stand from `conversations.md` with what stands if he says nothing; a walk through the game in play order, a short block a place
(what to look at, one or two yes or no questions, each with its order); what to check once anywhere (a real phone, sound, reduced motion);
how to answer and undo. Gathered from the hand-backs and `after.md` files of orders 21 to 56 (21 to 29 through the roadmap's list), asked
once where two orders asked the same thing, left out where a later order settled it (the spires, the rune's flight, the lane's dark, the
Pi and the cranes, the edge, Again). Linked from the handbook's README, start-here and the roadmap's "Questions waiting for Lars".

## Measures

As run on the Pi on 30 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o56/bin/`; origin/main as an archive of `c698691`
in `o56/main` with the checkout's `node_modules` copied in, built into `o56/dist-main` and served on 5184; the branch's final build in
`o56/dist-wip` on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`).
- **The maze**: `packages/maze/tools/runs.ts` on both: all 18 runs' fingerprints identical, the ghosts written byte-identical, origin/main's
  seven ghosts replayed on the branch each ending in the finish.
- **Front page**: **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against `/tmp/shots-before-jernhaugen`, the front
  page built from the branch and served on 5180; the kit and the front page untouched).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Tests**: `bun test` green in all four: `packages/pixelkit` 157, `packages/maze` 264, `apps/landing` 18, `apps/viking` 563 pass, 0 fail
  (562 on origin/main: the resting test is new; the light census's test is the same four, in workers).
- **Sizes**: the first script **56,011 to 56,013 bytes** by GNU gzip (raw 138,474 on both: only the chunks' hashed names it carries
  changed; nothing of order 56 is in it). Grown (GNU gzip of each file, origin/main to the branch): `feel`'s file 59,695 to 60,056 (+361:
  `clearOf` and the prints' trail and fading), Bjørvika's 7,553 to 7,646 (+93: its gull), Slottet's 17,573 to 17,637 (+64: the crowd asks
  `clearOf`), Holmenkollen's 8,736 to 8,740 (+4); every other file within 6 bytes (its imports' hashed names).
- **Cost a frame**: `tools/glance/perf.ts` at 390 x 844 on both builds, 106 places: every walk place of the eight levels whose drawing
  changed and every moved or new answer in place (resting and lifting). **No place draws a rectangle more or fewer**; copies at most +3
  (the inner wall's jackdaws on their new merlons), Holmenkollen's prints 4 fewer where he has walked (a print every eight pixels where it
  was seven). The order's limit is +40 rectangles.
- **Pictures of every level**: the walk (every level every 22 columns at 390 x 844 by day, `bin/walkdiff.py`) from both builds, 190
  pictures each: **173 byte-identical**; the 17 that differ, each where a thing of this order stands: Akershus columns 66 to 198 (the
  jackdaws on the gate wall, the inner wall and the long wall), Akerselva 110 (the pigeon on Hjula's last sill), Bjørvika 22 and 44 (the
  gull on the fence), Holmenkollen 0 and 154 (his prints where he stands), Langkaia 44 (the gull at 40, not 49), Rådhuset 44 and 66 (the
  sparrows by the terminal), Slottet 66 and 154 (a flag beside a coin no longer held up by him), Vigelandsparken 132 and 154 (the hedge's
  third sparrow). (By day only: nothing of this order draws differently under another sky.)
- **LEVELS.html's pictures** (`tools/pictures.ts` from the branch's build): three changed and are committed, their words kept true:
  `03-radhuset` (two sparrows by a bollard), `05-holmenkollen` (his prints), `15-bjorvika` (the gull on the fence); the other twenty
  byte-identical. The FACTS block is unchanged (`tools/facts.ts`).
- **The page of every figure** (`bun tools/figures.ts` into `~/.cache/claude-scratch-larshansen/o56/figures/`, origin/main's in
  `figures-before/`): 181 sheets on both, **none new, none changed**; `figures.json` lists Bjørvika among the gull's levels.
- **Reduced motion**: nothing new moves (`render/reduced.test.ts` part 8; the prints stay as they came, the gull is a flock).

## For Lars to judge

- Do his prints at Holmenkollen read as a trail of footprints behind him, and is five seconds the right time for them to stay?
- Does the gull on Bjørvika's site fence read as the harbour's gull, and not as something of the site's glamour to stomp?
- At Slottet, near coins and the bench some of the crowd no longer lift their flags as he passes: is the cheering still felt?
- None of it has been seen at speed or on a real phone; the motion only in stepped strips.

## Departures, doubts, found and not fixed

- **The rule is a tile from where an enemy starts, as the order says, not from its patrol**: Vigelandsparken's hedge sparrows stand 8 to
  10 over the creeping statue's stretch (a row of hedge over its feet), as order 54 placed them.
- **Signs' boards, checkpoints' flags and cannons are not in the test** (looked at by eye: Akershus's inner wall's jackdaws and Langkaia's
  and Bjørvika's gulls were placed by looking at them beside such things).
- **The prints' lip of light hardly shows** on the crust's white (item 2).
- **Stortinget's page is out** (item 4); the order allowed it.
- **The suite's remaining company cost** (item 3: about a second on the reduced-motion test from the palette and warning walks, and the
  frame test's 7 s) is named, not mended.
- **No new figure sheet**: the moved birds and the gull at Bjørvika are on the sheets as they were (`figures.json` lists Bjørvika among
  the gull's levels); prints are not a figure.
