# Order 95: every fight in view (after)

The hand-back of the order 95 implementer, on the branch `fights` from origin/main 5f35aa6. Before: `before.md` (how everything was
counted, and what there was). The aspects and the score proposed: `aspects.md`. The decision: ADR 0077. The tools and their outputs:
`~/.cache/claude-scratch-larshansen/o95/` (`bin/`, `work/`), the pictures in `shots/`. Every share here is counted from the rules' own
state along each level's scripted route, stepped in bun on the page's own camera (`bin/fight95.ts`, `bin/promise95.ts`); nobody has
seen any of it move.

## 1. Each item

1. **The bosses in view upright (#275): partly.** The framing is better where it can be (the boss with its club or blade, him in his
   room where the camera will be, more room for him where the boss cannot be in view anyway) and the troll is in view a little more
   (74.4 → 74.7 % on the iPhone); but the 90 % asked for the troll and the plough is not reachable by the camera. Before anything was
   changed, a count of the steps where him and the boss fit one view with him in his room said 75.5 % for the troll and 52 % for the
   plough on the iPhone, and no step had the boss out of view up or down (so pulling the view down cannot help). The third way, a
   narrower arena, changes the level and its run files, which this order's rules forbid without stopping: not done, and said here.
   The serpent and Loki: Loki a little better (97.5 → 97.7); the serpent 0.2 to 0.3 points lower (99.0 → 98.8 on the iPhone, 98.0 →
   97.7 on the 360 x 800), and that is the price of the jump eased (ease, never jump): when it comes up at another place the camera now
   glides there over 0.12 s instead of moving 56 px in one step, and its ring is out of view for those few steps. The serpent's share
   with the jump taken at once is 99.0, its swing 6.74; at 60 ms 98.9 and 2.50; at 120 ms 98.8 and 1.12 (kept). What is thrown: every
   throw (the troll's 3 slams, the serpent's 5 spits, Loki's slam) with the boss wholly in view as it throws and in view a second
   before, on every view, before and after.
2. **On its side (#265, #149): partly.** Clear of the pad: the plough 59.1, 82.4, 85.1 → 76.5, 87.1, 88.4 %; the troll 93.6, 93.2, 98.9
   → 94.3, 98.1, 99.0; the serpent and Loki as before (100, 99.8 to 100). The 95 % is not reachable for the plough: it is wholly in view
   in at most 90.1 to 92.9 % of its steps on its side (its street is wider than the view). Frognerseteren's dragon heads
   (`bin/heads95.ts`): on the 800 x 360 and 915 x 412 phones on their side, wholly clear of the bar at x 72 and 312 (36 and 53 % of a
   head before) and in 857 and 858 of the 975 steps of the walk past them with a head in view (none before). On the iPhone on its
   side, 72 and 83 % of each head clear at x 72 and 312 (3 and 2 % before), but never a whole head: there the pad's room for the
   ground under him (order 21) stops the camera looking higher. So #149 is done on two of the three, partly on the iPhone.
3. **The bosses' loose ends (#162, #161, #163): done.** The troll's club turns to stone with it at the last of the dawn and stays in its
   hand; the beaten serpent's gold bursts from its head where it lay (a `Boss.end` hook); its spit is drawn where it struck for the
   strike's step and the two after, as order 76 draws everything thrown (noted on its step by Gamlebyen's rules' `after`, drawing only:
   a first try noted it while drawing, which a frame of two steps, or a stepped page, missed). Each has a test (`alive/motion.test.ts`).
4. **Him at the side (#274): partly.** `dangerOf` now counts, for a mover, its own speed toward him and his motion toward it in the last
   step (his place this step less the last, what carries him included: a belt, a cart, a carrier; a step of more than 6 px is a put-back
   and his speed is used), and no longer his full run because he faces it. The lean keeps 16 px of room while a threat is only easing in
   (`EASY`), the lead's 8 once it must be all there. His middle under 16 px from the view's side, of all steps along every route: the
   iPhone 5.7 → 2.3 %, the 360 x 800 9.8 → 4.0, the 412 x 915 9.6 → 3.9, at 240 1.4 → 0.3, on its side 0 to 0.3 → 0. Outside the
   fights: 2.8 → 0.6, 7.1 → 2.3, 6.9 → 2.2, 1.5 → 0.3. So the 98 % holds over all steps at 240 and on its side, and outside the fights
   on the iPhone too; not on the two Androids (97.7 and 97.8 % outside the fights), nor over all steps on the three phones upright
   (97.7, 96.0, 96.1 %), where the fights (item 1) hold him at his room. What is left
   outside the fights on the 360 x 800 is nearly all the lean where a threat must be wholly in view and fits only with him nearer the
   side (1,157 of 1,180 steps, `bin/edge95.ts`): ADR 0008's promise asks for it, and the longest reach fits the narrowest view only with
   his 8 px. No promise fault added: the same faults before and after on every view.
5. **The belt (#332 item 1): done.** `Math.abs(b.vx) <= 0.2` is gone from `his.stood`: standing still on a belt he stands, so he
   breathes and blinks there (the belt test in `render/feel.test.ts` now asks for the breath). Order 94's foot rule and its tests hold
   (the suite).

## 2. The shares and the promise faults

(The full table, both bodies: `work/fight-before.tsv` and `work/fight-after.tsv`.) The classic body, upright on the iPhone: the troll
73.3 → 73.8, the plough 52.8 → 52.4, the serpent 99.0 → 98.7, Loki 97.3 → 97.5; clear of the pad on its side, the troll 92.0, 93.4,
98.9 → 93.8, 98.1, 99.0, the plough 62.3, 84.8, 85.6 → 74.2, 84.8, 85.6.

| Boss, snappy body | Wholly in view upright: iPhone, 360x800, 412x915, at 240 | With its tells | Clear of the pad on its side: iPhone, 800x360, 915x412 | Swing upright / on its side |
|---|---|---|---|---|
| The troll | 74.4, 70.8, 71.1, 73.3 → 74.7, 71.4, 71.6, 73.7 | 72.0 → 72.9 (iPhone) | 93.6, 93.2, 98.9 → 94.3, 98.1, 99.0 | 0.57-0.71 → 0.42-0.80 / 1.72-2.09 → 1.48-1.58 |
| The plough | 51.3, 48.8, 48.9, 50.4 → 51.2, 48.6, 48.8, 50.3 | 48.9 → 49.7 | 59.1, 82.4, 85.1 → 76.5, 87.1, 88.4 | 0.57-0.71 → 1.48 / 1.73-2.10 → 1.39-1.67 |
| The serpent | 99.0, 98.0, 98.1, 99.0 → 98.8, 97.7, 97.8, 98.7 | the same | 100 → 100 | 6.74 → 1.12 / 6.74 → 1.12 |
| Loki | 97.5, 96.6, 96.7, 97.5 → 97.7, 96.9, 96.9, 97.6 | the same | 100, 99.8, 100 → the same | 0.76 → 0.80 / 1.55 → 0.70-0.84 |

- **Him in view in a fight**: the least of his middle from the view's side 6.0 to 7.0 upright on the narrow views, 20 at 240 and on its
  side (the plough's fight had him 6.9 px out of the view before).
- **The plough's swing upright, 0.7 → 1.48**: a stand-to-run toward the view's side with him at his room (Nabolaget, step 3,371): the
  camera's trail is made up from the step he sets off, so the aim moves 13 px in a step. Without that he left the view. The lead's own
  turn on plain ground is 1.15.
- **The promise faults** (`work/promise-before.err`, `promise-after.err`), the same before and after: upright on each phone and at 240,
  1 (Akershus's brazier after the cannon, order 84's `SHORT`); on its side 3 on the iPhone, 2 and 2 (also Akerselva's rat at column
  98 and Bygdøy's slinger, which throws from off screen: both before too).

## 3. Rules that read the camera

None. `play.ts`, `enemies.ts`, `troll.ts`, `plough.ts`, `serpent.ts`, `loki.ts`, `sheep.ts`, `bot.ts` and every level's `RULES` take
the keys and the play; the levels import `view` for drawing alone; `stepPlay(p, intent)` takes no camera. The run files and the maze
are byte-identical (section 4).

## 4. The measures

All in `~/.cache/claude-scratch-larshansen/o95/work/` (`bin/measures95.sh`, then `bin/tail95.sh`), one at a time, on the final code.

- **Tests**: the viking suite 952 of 952 (944 on origin/main), and 952 of 952 with `REACH=classic`; the kit 223 of 223 (and with
  `REACH=classic`), the maze 269 of 269, the front page 18 of 18, qr 23 of 23. Read from each run's own counts.
- **Suite time**, the same hour, one after the other: origin/main 303.5 s, the branch 306.6 s (+3.1 s; the limit is 15).
- **tsc** `--noEmit -p` in each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze): 0 lines each. (The root
  has no project of its own: `tsc` there prints its help, 144 lines, as on origin/main.)
- **`bun run build`** from the root: exit 0. The viking page's first script 59,398 bytes gzipped, as on origin/main (59,700 allowed).
- **Run files**: all 51 the same, byte for byte, as order 94's (classic, snappy, snappy's own routes; 17 each). The maze's runs the
  same (the only line that differs names the file the ghosts were written to) and its ghosts the same (`07b7a1800948`).
- **The front page**: 28 of 28 pictures byte-identical; `apps/landing` untouched.
- **`hear.ts --check`**: passes (exit 0; nothing at -1 dBFS or over). No sound changed.
- **links.ts**: 190 of 190 addresses in `for-lars.md` came up as named (`--form`: 190 addresses, 0 faults; in the browser against the
  final build on 5185 and the maze's on 5187, iPhone upright: the first 130 in the measures' run, which stopped at its 20 minutes, the
  last 60 in a second run, `work/links.log` and `work/links2.log`). The twelve new ones (lines 536 to 556, each place with and without
  `&fight=0`) among them.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, the iPhone upright, the final build): 288 of 380
  pictures byte-identical to order 94's (`o94/walk/branch`, origin/main's code). The 92 that differ are 46 places, each by day and
  under its own sky; the same 46 taken from the final build with `&fight=0` are byte-identical to origin/main's, so every change is the
  order's switch. In each the view sits further left (he faces right at the walk's places, standing: `steps=1`), measured by the best
  match of the two pictures' lower part (`bin/walkshift.py`, `work/walkshift.txt`): by 1 to 6 art px at 20 places (by its size, the lean's
  room for him, 16 px where it was 8, while a threat eases in), 10 to 24 at 9, and 26 to 49 at 17 (the lean no longer made toward something he
  only faces: standing, his run counted toward it before). At one (Akerselva, column 88, on the waterfall's lip) the view is also 20 art
  px or more lower, showing the drop under him; at one (Nabolaget, column 176, in the plough's street) no plain shift (its framing).
- **Frame time** at order 86's 85 places, the iPhone upright, origin/main's build and the final one in turn, twice, nothing else running:
  26.14 and 26.30 ms before, 25.42 and 25.47 after (-3.0 %; the ten heaviest 47.30 → 45.83, -3.1 %). Not slower; the 3 % faster is
  more than the change's few sums can explain, and I take it for the Pi's own spread. The same rectangles, colours and copies at 78 of
  85 places; at the other 7 (Akerselva, Bjørvika, Nabolaget's street, Slottet) the view stands elsewhere and draws within 5 % of before.
- **Promise faults**: the same on every view before and after (section 2), Korketrekkeren's look up included.
- **Fight shares and him at the side**: `fight-after.tsv` and `side-after.txt` (section 2 and item 4) from the final code; they match
  what is written above.

## 5. Pictures

Under `~/.cache/claude-scratch-larshansen/o95/shots/`: `before/` (origin/main's build, 5f35aa6, with `&box` patched into its debug
switch) and `after/` (the branch), each a picture a moment at the phone's own size, taken with `?debug&auto&touch&told&box&steps=N&live=30`
(the route stepped to its step N, then 30 frames as the page runs them); the boss's body outlined in magenta. `sheets/` puts them side by
side, before above, after below. The places: `work/places-*.tsv`.

- `sheets/troll-upright-iphone.png`, `plough-upright-iphone.png`, `serpent-upright-iphone.png`, `loki-upright-iphone.png`: each fight
  upright at 390 x 844, 8 moments from its first step to its end.
- `sheets/plough-side-iphone.png`: the plough's 8 moments on its side at 844 x 390 with the touch controls.
- `sheets/heads-iphone-side.png`, `heads-android-side.png`, `heads-pixel-side.png`: Frognerseteren at x 72 and 312 on each phone on
  its side.
- `sheets/stortinget-still.png`: Stortinget's middle place (x 540) upright, standing still.
- `sheets/dawn-steps.png` (the troll's last 6 steps, zoomed 3x), `end-steps.png` (the serpent's end, 2.5x), `spit-steps.png` (a spit
  striking at x 3,960, 3x).

**The first five to look at** (copies in `shots/first5/`):

1. `1-troll-upright-iphone.png`: the troll's fight, before and after; nearly the same, as the shares say (the camera cannot hold both).
2. `2-plough-side-iphone.png`: on its side the plough keeps off the Jump and Dash buttons more often (moments 3 to 7).
3. `3-heads-iphone-side.png`: the dragon heads on Frognerseteren's roof, under the bar before, in view after (at x 312; at x 72 the
   carving just shows).
4. `4-serpent-end-steps.png`: the gold burst at the head after, 66 px up in the sky before. It is drawn over the green head and reads
   less there than on the sky.
5. `5-troll-dawn-steps.png`: the club stone-grey with the troll from the dawn's last step (before: brown wood, then gone).

The spit (`spit-steps.png`, after from `shots/after/spit2/`, the final build): the green ball of brine bursts on him at step 233; after,
it stays where it struck at 234 and 235 and is gone at 236; before, gone at 234.

## 6. For Lars: what only a person can judge

- **Whether the fights read as fights upright.** The troll is out of view a quarter of its fight and the plough half of its, as before:
  that is the phone's width with him in his room. Does it read as a chase off screen, or is it fine because the boss comes back? If
  not fine, the only cure is a narrower arena (a change to the fights and their run files): say so and it is an order of its own.
- **Whether the camera feels calmer.** The serpent's jump is now a glide; the fights' starts and ends ease in and out; on its side the
  camera keeps the boss off the buttons. Compare with `&fight=0` (for-lars.md, "Every fight in view").
- **Whether the plough's start toward the edge jolts**: the largest swing upright is now there (1.48 px a step², the lead's turn 1.15).
- **The dragon heads on an iPhone on its side**: 72 to 83 % clear (the jaws, the eye; the crest's tip under the bar). Enough?
- **The stone club, the gold from the serpent's head, the spit held three steps**: seen only in stepped pictures. The gold now
  bursts over the green head, where it reads less than it did on the sky: enough?
- **Standing, the view no longer leans toward what he only faces** (item 4): at 17 of the walk's 46 changed places it stands 26 to 49
  px further back than before. Does standing still feel calmer, or does he now see too little of what is ahead?
- **Him breathing on Stortinget's belts**: right, or odd while the belt carries him?

## 7. Undo, one line per change

- The fights' framing and the lean: `FIGHT95.on = false` in `apps/viking/src/alive/lead.ts` (or `?debug&fight=0` to look).
- The look up at Frognerseteren: delete `above` from `KORKETREKKEREN` in `apps/viking/src/levels/korketrekkeren.ts`.
- What is held out ahead: delete `ahead` from the arenas in `levels/nordmarka.ts` and `levels/nabolaget.ts`.
- The jump eased: `LEAP = Infinity` in `alive/arena.ts`.
- His room grown where the boss cannot fit: `room` back to `r0` in `framedX` (`alive/arena.ts`); `EASY = 8` in `lead.ts` undoes both it and the lean's, but for 2 px below 240.
- The lean's motion: `Math.sign(d) * moved` back to `Math.sign(d) === b.facing ? run : 0` in `dangerOf`.
- The troll's club: in `trollBody` (`levels/nordmarka.ts`), `const stone = false` and the club's lines back inside `if (t.phase !== "stone")`.
- The serpent's burst: delete `end` from `serpentBoss` (`game/serpent.ts`).
- The spit held: delete `spat`, `RULES.after` and the `spat` read in `ballArt` (`levels/gamlebyen.ts`).
- The belt: put back `&& Math.abs(b.vx) <= 0.2` in `his.stood` (`render/feel.ts`).
- `?debug&box`: delete its block in `debug.ts`.

## 8. Departures, doubts, found and not fixed

- **Departure**: the troll and the plough are not in view 90 % upright, nor the plough clear of the pad 95 % on its side; not
  reachable by the camera (section 1, items 1 and 2). No narrower arena (the order's third way changes run files).
- **Departure**: the serpent's share upright 0.2 to 0.3 points lower, for the jump eased (item 1). `LEAP_MS` in `alive/arena.ts`.
- **Departure**: the side share 98 % holds at 240 and on its side, and outside the fights on the iPhone; not on the two Androids
  (97.7, 97.8 outside the fights) nor over all steps on the three phones upright (97.7, 96.0, 96.1; item 4).
- **Departure**: `NARROW.him` stays 6 (the lead's 8 there cost the serpent's fight a third of its steps on the 217 view).
- **Doubt**: the pictures are taken with `&auto&steps=N&live=30` (stepped, then 30 frames as the page runs them): the camera's last
  half second is the page's, its history before that is a snap. Near enough for the framing; not the swing.
- **Doubt**: the plough's upright swing 1.48 (section 2).
- **Found, fixed late**: the live help line (`&live`) covers the top of the fight pictures; harmless for the framing. `&box` now hides
  it (the heads' and the spit's pictures were taken again without it; the fights' were not).
- **Found, not fixed**: on the iPhone on its side, the pad's room for the ground under him and the dragon heads cannot both be had.
- **Found, not fixed**: `SHORT` (Akershus's brazier after the cannon), Akerselva's rat and Bygdøy's slinger on its side: as before.
- **Found, not fixed**: `links.ts` in the measures stops at its 20 minutes (130 of 190 addresses); the rest ran in a second pass. The
  list has outgrown the limit; order 94 met the same.
- **Doubt**: the frame time 3 % lower after, more than the change can explain (section 4).
- **Departure**: the spit's hold is noted in Gamlebyen's rules (`RULES.after`), a rules file, though nothing in the rules reads it;
  the drawing has no per-step hook of its own for a level. Gamlebyen's run files byte-identical with it.
- **Departure**: `?debug&box` (an outline of the boss's body, for the pictures) was added to `debug.ts`, and the same lines were patched
  into my copy of origin/main for its before pictures; nothing else in that copy changed. The box hides `&live`'s help line.
- **Doubt**: with the classic body the plough's clear share on the two Androids on their side does not move (84.8 and 85.6 %), where
  the snappy body's rises 5 and 3 points (section 2).

## 9. The branch and commits

The branch `fights`, from origin/main 5f35aa6, not pushed:

- `31fb243` Order 95: every fight in view (the order, the lead's).
- `e0dda59` Order 95: every fight in view; the lean; the bosses' loose ends; the belt (the code and its tests).
- `90b8ec3` Order 95: ADR 0077, DESIGN's camera rules, the handover and the handbook; before.md and aspects.md.
- `acf2cdb` Order 95: ?debug&box outlines the boss's body; links.ts knows &fight.
- `762057c` Order 95: the serpent's spit noted on its step, not when drawn (after the measures: the suite again, 952 of 952;
  Gamlebyen's three run files again, byte-identical; the root build again, exit 0, the first script 59,398 bytes; the walk and the
  frame time not taken again: no walk place has a spit in flight, and the hook is a test and a copy on the step it bursts).
- The last: this file, and ADR 0077's final numbers.

Nothing of mine is left running: no preview on 5184 to 5189, no headless Firefox, no `/tmp/tmp-*.xpi`. `post/` untouched and not
committed.
