# Order 49: the tame glamours

Built on branch `tame-glamours` on 28 and 29 November 2026 (`docs/games/orders/49-the-tame-glamours.md`). Lars has not played: no route,
box, frame count, speed, timing, heart or enemy placement changed, and no word (no line of `game/story.ts` or of the maze's `i18n.ts`;
nobody real drawn or quoted). The plans of 28 November were not touched. Pictures in `~/.cache/claude-scratch-larshansen/o49/shots/`
(not committed); scratch scripts in `~/.cache/claude-scratch-larshansen/o49/bin/`.

## 1. The four exceptions

Order 48's test named four looks whose glammed and natural selves differed in less than half their pixels. Measured first on
origin/main, in every level each is met (the census by level, `census(true)`, as the figures' page draws it; a pixel differs when it is
gone or 15 or more off, CIEDE2000):

| Look | Levels (lean) | Before | Why it was tame | After | What it has now |
|---|---|---|---|---|---|
| Fox | Holmenkollen, Nordmarka, Gamle Oslo, Korketrekkeren | 24.7 % in each | its orange body is the glamour's orange (12.2 off its natural rust): only the sheen and the shades differed | 52.3 % in each | **Loki's wig**: teased magenta in three spikes over its crown with his lime streak swept back, the far ear under it, the near ear out, a pink mullet down the nape; **the white tip of its tail dyed pink**; **lime leg warmers** over its black stockings; the shades |
| Cat | Gamle Oslo | 15.4 % | ginger is the glamour's orange (10.5 and 14.2 off its natural ginger) | 57.7 % | **a leopard in Loki's own print** (his jacket's amber with black spots over its back, flanks and legs, a ringed tail); its head and white paws its own; the neon collar and the shades as they were |
| Wasp | Akerselva (kept box), Ekeberg | 32.7 %, 40.3 % | amber and black by Lars's word (order 26), so its body cannot be the glamour's | 53.2 %, 56.8 % | its amber and black kept; **its wings lit as a stage light lights them**, lime with the light white along their leading edge (every frame of the beat, the pressed-down wing too); **deely boppers**, a magenta ball on each stalk; **a neon tip to its sting**; **lime leg warmers**; the shades |
| Ring-throwers | Vigelandsparken | 13.9 % | **its pedestal**: the stone it stands on is drawn with it, plain (no outline round it on the page), the park's granite in both selves, 604 of its 705 pixels; its figure differed 97.0 % | 97.1 % (its own pixels) | **a feather boa**, lime with magenta feathers, round its neck and over its shoulders, one end down its back and one down its front; **flung up along its throwing arm as it winds up** |

Every one of Loki's pieces is in his own two accents, the magenta and the lime of his wig, his streak and his star, or his jacket's
leopard print (`render/loki.ts`), so the glamour of the four reads as his and not as more of the animal's own colour. Their natural selves
are as they were (the red fox, the ginger cat, the amber and black wasp with clear wings, the granite figure).

**The test** (`alive/natural.test.ts`): the share is now measured on a look's own pixels, as the silhouettes' test in `frames.test.ts`
already counts them (what a look draws plain, the ring-throwers' pedestal, the nesting gull's twigs, a jumper's ripple, is not its
self), and in every level it is met, not only the first. `TAME` is empty: no look is named. The least share of each look, after: the fox
51 %, the wasp 53 %, the squirrel 53 %, the salmon 56 %, the cat 58 %, the brazier 58 %; the nesting gull 55 % to 93 % with the plain
pixels left out; the ring-throwers 97 %. Shown to fail on two planted faults: the fox's wig taken off ("fox@holmenkollen: 39.8 %" in all
four levels) and the pedestal counted again ("ringer@vigelandsparken: 14.5 %").

**Its tell, in the warning red, as well as before** (ADR 0044): the fox, the cat and the wasp are told by their red outline, which goes
round the marks as round the rest (the wig, the boppers and the sting widen it a little); every new colour is a body colour of the enemy
palette, 20 or more off the red (`render/palette.test.ts`). The ring-throwers' tell is their wind-up, measured as `render/feel.test.ts`
measures it (pixels of outline changed, 18 the least): 40 and 60 before, 46 and 60 after, with reduced motion too. A first boa left
the throwing arm's shoulder covered in both poses and took it to 37 and 55; it was kept off the arm's shoulder and its front end flung up
along the arm in the wind-up, which gives the pose more to change.

**Nothing of the glamour near the warning red, the paint or a role**: the palette tests pass; the near-role neons (magenta, purple,
electric blue) at most 19.6 % of a figure as drawn in play (the fox 17.8 to 19.6 %, the wasp 6.8 and 11.9 %, the ring-throwers 7.9 %, the
cat 0 %; the limit is 25 %). The wig is 19 of the fox's 111 pixels in magenta, and Holmenkollen's sheen is electric blue, so the mullet and the
tail tip are the plum's light (a pink) and the warmers lime, not more magenta or the level's neons (a plum wig was tried and was muddy on
the orange: `drafts/final3.png`).

**Boxes, frames, timing**: each look's box, frame count and timing as they were (the frames test, the run files below). The fox's spikes
stand no higher than its ears: it is drawn 12 high on a box 10 high, so the ears are already the two pixels over the box's top that
stomping allows, and a first wig two rows higher was four over (the palette test's stomp check found it). After dark the wasp
glows lime, its commonest neon now (it glowed orange), in every frame of its beat: its wings' leading edge was magenta and its
warmers the level's neon at first, and then the raised frame glowed lime and the other three magenta (or the level's neon), a glow that
changed colour with the beat after dark, with reduced motion too (found by `bin/glowhue.ts`, which works out each frame's glow as
`hueOf` does); the edge is white now and the warmers lime. The fox, the cat and the ring-throwers glow as before.

**Pictures** (`~/.cache/claude-scratch-larshansen/o49/shots/`): `figures/<look>-before-after.png` (the figures tool's sheets at four times,
before on the left); `inplace/<look>-<level>-<column>.png` (390 x 844, before on the left and after on the right, each a square of four:
by day and under the level's sky, glammed above and natural below); the first of each look in every level it is met. Drafts on the way
(`drafts/*.png`, at eight and two times): a wig behind the head (a pink saddle at phone size), one rising two rows over the ears (four
over the box), plum (muddy on orange), tiger stripes for the cat (noise), sequins on the wasp's thorax (noise), the ring-throwers in Loki's
wig (pink on pink), with white shoulder pads (merged with the lime sheen), with amber sequins (noise).

## 2. Langkaia

LOKI was a poster at the foot of the Opera's roof and a heart sign on the stone quay; nothing of the glamour on the Opera's roof or on
the saunas. Now, by drawing in `alive/invasion.ts`, which is in feel's file:

- **The Opera's roof**: LOKI in hot pink neon tubes on a dark board in a steel frame, a lime tube along its foot, on stilts on the
  sloping marble behind his walk down it (world 200 to 242, the board's foot just over the roof's surface at its left leg). Lit after dark,
  the glamour's own. Held three tiles from anything he must read, as the invaders' pieces are (`alive/invasion.test.ts`; shown to fail
  with the board moved six columns on, its right edge 6 px from the sign at column 21).
- **The saunas**: every raft's tarred cabin and the club's hut in neon, a hot pink tube round its window and down its two corners,
  drawn with the cabin (it moves with the raft), one piece copied while it is on the screen, its tubes lit after dark.
- **The quay**: its poster and its sign as they were. Every column of the quay but 8 to 18 (under the roof, where the poster stands) and
  181 to 184 (the sign) is within three tiles of something he must read, so no third piece fits there.

Tried and taken out: party bulbs strung along the roof's edge under the marble, in pink, white and lime (two and three pixels across):
at phone size a row of specks, and at night two lights a bulb.

**The first script**: none of it is there. Feel's file is fetched with the first scene, and a scene waits for it before it opens
(`needed` in `main.ts`), so the first frame has the billboard where the view reaches it (on a wide screen and upright the view from the
doors reaches the billboard): `shots/langkaia/first-*.png` (`?debug&told&steps=0`, both builds, both sizes). If feel's file never comes
the billboard and the neon are not drawn, as the poster and the sign are not (ADR 0053's plain shapes are for what he stands on and the
props). The first script: see the measures.

**Pictures**: `shots/langkaia/` (before over after, nine places along the level, by day, in the evening and at night, at 390 x 844 and
844 x 390), `shots/langkaia/phone-*.png` (a pixel ratio of 3 with the pad, `tools/glance/hand.ts`).

## 3. A second look at order 48's pictures

Looked at on a phone's screen (`tools/glance/hand.ts`, a pixel ratio of 3, touch, 390 x 844 and 844 x 390, by day and under each level's
sky): Holmenkollen's station (the enamel board, the skis against the post), Frognerseteren at Korketrekkeren's start (the dragon heads,
the barge board, the skis by the door), Stortinget at columns 60 and 240, Slottet's two balloon carts, the encore at its park, at its
stage's foot and on the stage. Pictures: `shots/second-look/` (each place at both sizes, and three crops at twice: `zoom-*.png`).

**All holds; nothing mended.** What was seen:

- The enamel board reads as a blue station sign with HOLMENKOLLEN in white; the skis against the post as two pale boards leaning.
- The barge board reads as a carved band under the eaves. The dragon heads read as carved necks and heads at the ridge's ends; they are
  thin (a pixel or two) and could be taken for a bird's head on a pole. On a phone on its side in front of the house they stand under
  the bar (the camera's, not the drawing's).
- Stortinget reads as a quiet station; the LOKI poster is the loud thing on the wall.
- Slottet's carts read as two balloons over a cart inside the red outline, small in the 17 May crowd (the crowd is the level's idea).
- The encore's sequins read as glitter on the black cloth, sparse; the marquee as a row of bulbs under the neon (on its side partly under
  the bar).

## Measures

As run on the Pi on 28 and 29 November (scratch scripts in `~/.cache/claude-scratch-larshansen/o49/bin/`; origin/main as an archive of
`1aad89c` in `o49/main`, built and served on 5184, the branch on 5186).

- **Run files**: the sloppy player on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on origin/main and on the branch
  (`runs-main.sh`, `runs-branch.sh`): **17 of 17 byte-identical** (`sloppy/*/md5.txt`).
- **The maze**: `packages/maze/tools/runs.ts` on both: every run's fingerprint identical, the ghosts written byte-identical, origin/main's
  ghosts replayed on the branch each ending in the finish.
- **Tests**: `bun test` green in all four: `apps/viking` 554 pass, 0 fail (554 on origin/main too: the changed tests are changed in
  place); `packages/maze` 264, `packages/pixelkit` 157, `apps/landing` 18. Changed tests: `alive/natural.test.ts` (glammed against
  natural on a look's own pixels, in every level, `TAME` empty; shown to fail with the fox's wig taken off and with the pedestal counted
  again); `alive/invasion.test.ts` (Langkaia's billboard held three tiles from what he must read; shown to fail with it moved six columns on,
  its right edge 6 px from the sign at 21); `render/lights.test.ts` (Langkaia's two new lights named, the glamour's own).
- **tsc**: clean inside `apps/viking`, `apps/landing`, `apps/iron-maze`, `packages/maze` and `packages/pixelkit`, and from the repository's
  root with the workspace's TypeScript 5.9.3 on each (`-p`).
- **Build**: `bun run build` at the root clean (every app).
- **Sizes** (GNU gzip of the built files, origin/main to the branch): the first script **55,981 to 55,985 bytes** (only the chunks'
  hashed names it carries; nothing of this order is in it; "56.05 kB" as vite measures it before and after). Grown: `feel`'s file 51,211
  to 51,858 (+647: the billboard, the saunas' neon), the shared looks 3,179 to 3,415 (+236: the fox and the wasp), Gamle Oslo's 15,428 to
  15,544 (+116: the cat), Vigelandsparken's 8,459 to 8,571 (+112: the boa). Every other file within 6 bytes (its imports' hashed names).
- **Front page**: the 28 pictures **28 of 28 byte-identical** (`docs/games/handbook/scripts/frontgate.sh` against
  `/tmp/shots-before-jernhaugen`, the front page built from the branch; the kit is untouched).
- **Pictures of every level** (`cmp.sh`, `diffsum.py`): every place of order 48's look-first table from both builds, 324 pictures (200 on
  its side by day, under its sky and natural; 124 upright by day and under its sky). **301 byte-identical**; the 23 that differ, each
  difference where a changed figure or Langkaia's glamour stands: Langkaia 15 (the billboard at the start, column 0; the saunas' neon at
  columns 60 and 120; the natural pictures too, since the glamour's scenery is not an invader's), Holmenkollen 4 (the fox, 220 px at
  most), Nordmarka 2 (a fox at the picture's edge), Akerselva 1 (a wasp, 148 px), Vigelandsparken 1 (a ring-thrower at the edge, 76 px).
  Akershus, Rådhuset, Slottet, Stortinget, Ekeberg, Gamle Oslo, Bygdøy, Korketrekkeren, Østensjøvannet, Bjørvika, Gamlebyen and the
  encore: every picture byte-identical (at those places no fox, cat, wasp or ring-thrower is in view).
- **LEVELS.html's pictures** (`tools/pictures.ts`): origin/main's build reproduces all 23 committed ones byte for byte; from the branch's
  four changed and were committed: `01-langkaia` (the billboard), `05-holmenkollen` (the fox in its wig), `06-akerselva` and `09-ekeberg`
  (the wasps' lit wings, glowing lime in Ekeberg's evening). Their words and alt texts say so; the Langkaia picture's alt text described a
  place the picture does not show (the shed and a pigeon) and now describes the start it shows. The FACTS block, rerun, is unchanged.
- **The page of every figure** (`bun tools/figures.ts`, into `~/.cache/claude-scratch-larshansen/o49/figures/`; origin/main's in
  `figures-before/`): 129 sheets, as before. **Changed**: `enemy-fox`, `enemy-cat`, `enemy-wasp`, `enemy-ringer`, and `carrier-langkaia`
  (the rafts' cabins with their neon). Every other sheet and `figures.json` byte-identical.
- **Cost a frame** (`tools/glance/perf.ts`, `?debug&perf`, 390 x 844, both builds; the order's limit +40 rectangles a place): every place of
  the four looks (by day and under each level's sky) +0 rectangles and +0 copies (their sprites are made once and copied, as before; measured before the wasp's last change, its
  wings' edge white and its warmers lime, which the same machinery draws).
  Langkaia's nine places, by day +0 rectangles and +1 or +2 copies (the billboard, the cabins on the screen), at night +19 at the roof's three
  places (the billboard's tubes as lights) and +12 at the saunas (two cabins' tubes), +0 elsewhere. A first draw of the saunas' tubes as
  rectangles cost +36 by day and +72 at night at every place of the level (every raft is drawn, on the screen or not); they are one piece
  copied, only on the screen, now.
- **Reduced motion**: nothing new moves. The marks are pieces of the figures' frames (as still as they were); the billboard and the neon
  are still (the neon rides with the rafts as their cabins did); the ring-throwers' fling is their wind-up pose, a frame.
- **The suite's time** (`suite.sh`: the branch and origin/main in turn, alone, the preview servers stopped), three times each: the branch 280.9, 305.0
  and 282.7 s, origin/main 291.4, 290.0 and 287.0 s the same hour (a third pair was run because the branch's second was high): a mean of
  289.5 s for each; 554 tests on both. The natural test's walk of every level is the census the figures' test already makes (`census(true)`,
  under a second).

## For Lars to judge

- **The fox in Loki's wig**: does a magenta-haired fox with a pink tail tip and lime leg warmers still read as a fox, and as the glamour's?
- **The cat as a leopard**: does the spotted cat read as a ginger cat glammed into Loki's leopard print, or as another animal?
- **The wasp's lit wings and deely boppers**: still amber and black as you asked, with the glamour in its wings; or too much?
- **The ring-throwers' boa**, and its fling as they wind up: does it read as a boa, and does the wind-up read better?
- **Langkaia**: LOKI on a billboard on the Opera's roof, and the saunas in neon: louder as it should be, or too loud for the first level?
- **The dragon heads at Frognerseteren**: carved dragons, or birds on poles, on your phone?
- None of it has been seen on a real phone or at speed.

## Departures, doubts, found and not fixed

- **The test's measure changed** (item 1): "take each name off the exception list where it now passes" assumed the share as order 48
  measured it. Measured so, the ring-throwers cannot reach half (14.4 % with the boa: the pedestal is 604 of 709 pixels), because the share
  counted the stone they stand on, drawn plain. The test now counts a look's own pixels (what the page outlines), as the silhouettes' test
  does, and every level a look is met in; every look's pass or fail is otherwise as it was (the nesting gull 55 % to 93 %, its nest's
  twigs left out). If the planner prefers the old measure, the ring-throwers go back on the list at 14 % with "its pedestal" as the why,
  and everything else holds.
- **The ring-throwers' wind-up changed shape** (a pose, not a timing): the boa's end is flung up along the throwing arm. Its tell is larger
  (46 and 60 pixels of outline against 40 and 60), the rules and the run files untouched.
- **Langkaia's quay** has no new piece: no column of it but under the roof and by the sign is three tiles from what he must read; its
  poster and sign are as they were. The order named the quay; what was made louder there is what stands over it (the billboard is on the
  roof above the quay's start, the saunas off its end).
- **The wasp's natural self has no antennae** (as before): the boppers' stalks are the glamour's. A real wasp has antennae; giving its
  natural self some would have made the stalks no longer differ.
- **Found and not fixed**: on origin/main the gulls', the crows', the salmon's, the squirrel's at Nordmarka, the sledgers', the nesting
  gull's, Bjørvika's crow's and Akershus's brazier's glows after dark change colour between frames of their beat or flicker (`hueOf` takes
  each frame's commonest neon: a gull's wings in its level's neons on some frames, plum on others), with reduced motion too; listed by
  `bin/glowhue.ts`. The wasp was made one colour; the rest are not this order's. `render/night.test.ts` fails its three tests when run in
  one process after `warning`, `palette`, `upright` and `props`' tests (on origin/main too); alone and in the full suite it passes.
- **Not checked**: anything at speed, on a real phone, or heard. The phone pictures are headless Firefox at a pixel ratio of 3.

