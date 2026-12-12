# Order 84: him on an upright phone

Written 13 December 2026 by the lead session, after order 83 (the moments). This is the next item on the aspect map's README list,
"After these, in priority order": readability of the hero on an upright phone (V4), with the camera gaps that come with it.

## Why

Most people will open the game on a phone held upright. There the hero is about 19 CSS px tall in a tall screen. He is found by where
he stands, not by his shape (`state.md` V4.1 and P6.6). The map gives two gaps the highest impact it has (3 of 3):

- **G38:** on an upright phone the hero is a 19 CSS px speck, found by position, not shape (#268);
- **G23:** on an upright phone the hero is small and play is a thin band in a tall screen of sky (#269).

Silksong's Hornet is large on screen and always found at a glance. Ours is not, and nobody has measured what a phone really shows:

- **Our pictures are wrong.** Order 83 found that every upright picture the tools take is at pixel ratio 1 (#264). A 390-wide view
  then shows 391 art pixels across. A real 390-wide phone at ratio 3 shows 294 (`viewFor` in `packages/pixelkit/src/stage.ts`: whole
  device pixels per art pixel, `k`, and the viking page's `minWidth: 240`). Every upright picture since order 12 shows about a third
  more of the level than a player sees.
- **The lever no one pulled.** ADR 0019 holds the upright view at least 240 art pixels wide so that he sees far enough ahead.
  `conversations.md` calls it "a lever not pulled": a narrower view makes everything larger and shows the throwers later. Since `k` is a
  whole number, the view a phone gets jumps: a 390-wide phone at ratio 3 has 1170 device pixels, so `k` 4 gives 294 art pixels, `k` 5
  gives 234 and `k` 6 gives 195.

Smaller gaps in the same picture:
- **G40:** boss and enemy sizes at phone scale are unmeasured (#270);
- **G24:** at full run the camera's lag cancels its lead, and a turn whips the view 44 px (#271);
- **G39:** the encore's glitter and cones bury him and the stage's threats (#272);
- **#265:** on its side, the plough stands under the Jump and Dash buttons for a third of its fight.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: V4 (V4.1, V4.3, V4.4) and P6 (P6.1, P6.6);
  - ADRs 0008 (an enemy is seen for a second before it can reach him), 0019 (the upright view's 240 pixels), 0021 (he stands two
    thirds down upright), 0039 (colour says what a thing is) and 0044 (paint says where to go), 0065 (arenas), and `GRAIN.md`'s "way 1";
  - `conversations.md`, "A lever not pulled";
  - order 83's hand-back (`apps/viking/tools/review/o83/after.md`) and its `before.md` note on the pixel ratio;
  - then the code: `viewFor` and `createStage` in the kit's `stage.ts`, `openPage(..., { minWidth: 240 })` in `main.ts`, the kit's
    `camera.ts` (`LOOK_AHEAD`, `EASE_MS`, `follow`), `alive/arena.ts`, and the picture tools (`apps/viking/tools/pictures.ts`,
    `tools/links.ts`, order 51's walk, the repo's `tools/shots`).
- **Branch.** `git fetch origin`; `git checkout --no-track -b upright origin/main`. The first commit is this order, as
  `docs/games/orders/84-him-on-an-upright-phone.md`. Commit as you go. Do not push, do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern
    that matches your own shell's command line. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o84/`.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page** shares the kit's stage: its 28 pictures stay byte-identical. Anything new in `viewFor` or the camera is opt-in for
  the viking page.

## The rules that cannot bend

- **The rules do not change.** The view, the camera and what is drawn are the page's. Every run file and the maze stay byte-identical.
- **Seeing what comes stays fair.** ADR 0008: an enemy is seen for a second before it can reach him, and nothing is thrown at him from
  off screen. A larger scale shows less ahead, so measure it. For every enemy and thrower, at every view width you consider: how far
  ahead of him the view reaches (half the view plus the camera's look ahead), against the throwers' reach (112 px) and a walker's
  second. If a scale breaks the promise anywhere, the camera must make up for it upright (a longer look ahead in the way he faces, or
  ahead in the way he moves), or the scale does not ship.
- **The pad and the bar cover nothing he needs.** Upright, the pad sits under the street. Check that the larger view still keeps him,
  his targets and the bosses' tells clear of it.

## 1. Pictures as a phone shows them (#264)

Before anything else, make the tools take upright pictures at a phone's own art view: ratio 3 (or the equivalent view at ratio 1), for
the walk and for every round's pictures. Say in `resources.md` which phones the tools stand for, and how to take a picture at each.
Then write `apps/viking/tools/review/o84/before.md` from pictures at the true view:

- **Phones.** At least three: 390 x 844 at ratio 3 (most iPhones), 360 x 800 at ratio 3 (a common Android), 412 x 915 at ratio 2.625 (a
  Pixel). For each, its `k` and its view in art pixels, upright and on its side.
- **Sizes (G40).** In CSS px on each phone: him, each enemy, each boss, each thrown thing, each tell. List everything under 16 CSS px.
- **Finding him.** Each level's start and middle, upright, on the 390 phone: how far is he from the nearest thing of his colours, and is
  he found by shape or only by where he stands? Order 51's walk's census may help.

## 2. The upright scale (G23, G38)

Try a larger scale upright and decide it on numbers:

- **The choice.** Keep 240, or let the view go down toward 200 art pixels, or a rule that picks the largest `k` that still keeps the
  promise above. Remember `k` is whole: on the 390 phone the steps are 294, 234 and 195; other phones step elsewhere. Show the result
  on each of the three phones.
- **What it costs.** The promise above, per enemy and thrower. The share of the upright view that is sky over the street, before and
  after (order 81's and 82's sky counts). The pad's overlap with the lane. The bosses' arenas: is each boss still wholly in view
  as much of its fight as after order 83?
- **What it buys.** His height in CSS px, and the smallest tell's, on each phone.
- **Write it down:** ADR 0066 amending 0019, with the numbers, the phones and the undo in one line.

## 3. Him found by shape (G38)

At the scale chosen, make him found by his shape at a glance:
- try a one-pixel pale rim by day on phones (G38's first step), or the darker outline he has after dusk all day upright, or whatever
  reads best in the pictures;
- keep it apart from every enemy's and pickup's colour by the colour test (`palette.test.ts` holds him since order 82);
- judge on the 390 phone's pictures, side by side with before.

## 4. The camera, in motion (G24)

- At full run the camera's lag cancels its lead: make the look ahead grow with his speed.
- A turn whips the view 44 px: ease the facing flip over 15 to 20 steps.
- Check that nothing in order 83's arenas or the stepped camera tests gets worse.

## 5. Smaller things, as time allows

1. **The encore's glitter (G39):** halve its density, and keep it off a band around him and the stage's threats. Compare pictures.
2. **The plough under the pad (#265):** on its side, let the arena's framing keep the boss's tells out from under the pad as well as him.

## Pictures, and looking at them

- **Before and after,** at each of the three phones' true views, upright and on its side: each level's start and middle; each boss's
  fight; the encore.
- **Look at every pair yourself.** Is he found at a glance? Is anything thrown from off screen? Is the street a thin band, or does play
  fill the view?
- **For the lead:** a contact sheet of every level upright on the 390 phone, before and after, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0066, amending 0019 (and 0021 if where he stands changes). Its row in `docs/adr/README.md`.
- HANDOVER: a section for order 84. DESIGN.md: the upright view.
- The handbook: start-here, roadmap ("In flight" while building), lessons, resources (the phones the pictures stand for), and
  `for-lars.md`.
- `conversations.md`: the lever, now pulled or kept, and why.
- `apps/viking/tools/review/o84/`: `before.md`, `after.md`, and `aspects.md` with your scores for V4 (V4.1, V4.3, V4.4) and P6 (P6.1,
  P6.6), with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script** under 58,700 bytes (58,359 now). Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **Order 51's walk** will change if the view does: say how many frames and why. Nothing it held about reading (what lies over a
  target) gets worse; the census holds.
- **The promise:** a test that every enemy and thrower is in view for its second before it can reach him, upright at the chosen scale,
  on each of the three phones.
- **The heaviest frame** of each level within 5 % of order 83's, upright and on its side. A larger scale draws fewer art pixels, so it
  may well be faster: say.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. Pictures as a phone shows them, and the sizes measured.
2. The upright scale decided, with the promise tested.
3. Him found by shape.
4. The camera in motion.
5. The encore's glitter; the plough and the pad.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. Per phone: `k` and the view before and after, upright and on its side; his height and the smallest tell's in CSS px; the least
   margin of the promise and where.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time, frame time.
4. The contact sheets and pictures under `~/.cache/claude-scratch-larshansen/o84/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: is he found at a glance; does the view feel cramped or close; does anything
   come at him too soon.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
