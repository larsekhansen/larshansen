# Order 85: the bar and the pause, in the game's own hand

Written 13 December 2026 by the lead session, after order 84 (him on an upright phone). This is the next item on the aspect map's
README list, "After these, in priority order": the screens between (I2), taken with the bar and cards they live in (I1).

## Why

Everything between play and play still looks like a website:
- **The bar** over every picture is a personal site's smooth web style: a cream strip with web text, rounded web buttons and SVG icons
  beside a pixel world (G74, I1.7, impact 3).
- **The cards** are the same style: the finish card, the loading card, the pause card and the broken card.
- **No pause on a phone (G77, #181, impact 3).** Order 78 made a pause (Escape, P, and when the page is hidden or loses focus; a card
  with Resume and To the map). It left out a pause button on touch because the bar had no room (ADR 0061). So a phone pauses only by
  leaving the page.
- **Restart is unguarded** (state.md I2): the restart button in the bar starts the level again in one tap, mid-run.
- **The hearts** are a few pixels in the bar; whether they read at a glance is unjudged (G76).

Silksong's screens between, from its HUD to its pause menu, are drawn in the same hand as its world. They are quiet and quick, and
nothing in them looks borrowed. Ours should be drawn the same way: the bar, the cards and the pause in the pixel world's own hand.

The map's numbers, from `docs/games/aspects/data/scores.tsv`:
- I2 Menus, screens & flow: 3 of 4;
- I1 HUD, text & legibility: 2.5 of 4.

The gaps:
- **G74** (I1.7, impact 3, effort L): the bar, header, cards and buttons are a website's smooth style beside a pixel world (#279).
- **G77** (I2.4, impact 3): no pause on touch (#181).
- **G76** (I1.1, impact 2): the hearts' glance is unjudged; they are a few pixels (#280).
- **G75** (I1.5, impact 1): text contrast on its plates is never measured; some text is 11 CSS px (#281).
- **G78** (I2.2, impact 1): the map's station targets are unmeasured, and the bar takes 27 % of a 360 x 640 screen on the map (#282).

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md`: I1 and I2;
  - ADRs 0037 (a cleared level's card), 0039 (colour says what a thing is), 0061 (heard and felt: the pause, and why touch has
    none), 0066 (the upright view), and the ADRs on the touch pad and the doors (`docs/adr/README.md` names them);
  - order 78's part of `HANDOVER.md` (the pause: `pause`, `resume`, `halt` in `main.ts`) and order 84's hand-back
    (`apps/viking/tools/review/o84/after.md`); issue #277 (order 84's tool rough edges) if you touch those tools;
  - then the code: `apps/viking/index.html` (the `header.bar`, `#run`, the cards, `#pad`), `src/styles.css`, `game/card.ts`,
    `render/pad.ts`, `render/barmodel.ts`, the kit's `text.ts` (`FONT`, `fontPx`), and how the maze's HUD (`#mazehud`) sits in the
    same bar.
- **Branch.** `git fetch origin`; `git checkout --no-track -b bar origin/main`. The first commit is this order, as
  `docs/games/orders/85-the-bar-and-the-pause.md`. Commit as you go. Do not push, do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern
    that matches your own shell's command line. Remove your runs' `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o85/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`; order 84).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page** shares the kit, its text and its font: its 28 pictures stay byte-identical. Anything new in the kit is opt-in for
  the viking page.

## The rules that cannot bend

- **The rules do not change.** Every run file and the maze's runs and ghosts stay byte-identical.
- **The doors still work.** The game reads the header's list of links as its doors (`data-door`), and the front page's secret door
  leads here. Whatever happens to how the header looks, the list stays in the page, the doors work, and the links work without
  JavaScript.
- **Nothing he needs is covered.** The bar and the pad cover nothing he needs (DESIGN.md "In the hand", rule 6; `frame.test.ts`). If
  the bar changes height, the framing tests must still pass on the three phones.
- **Words in both languages, held by the test.** Every new word is in `game/i18n.ts` in Norwegian and English.
- **Everything still reachable without a pointer.** Every button keeps a name for a screen reader, and keys still reach every card.

## 1. A pause under the thumb (G77, #181)

- **A pause button in the bar** in play, where the restart button is now. Give it a target of at least 44 x 44 CSS px on touch.
- **Starting again moves into the pause card**, so it is no longer one stray tap away. R still restarts at once on a keyboard.
- **The pause card holds:** Resume (first, and where the thumb is), Start again, To the map, and sound on or off.
- **Coming back.** Resume on a press, never at once when the page comes back. When play resumes, give a short beat to read the world
  before it moves (about a third of a second, the world shown still), unless that feels wrong in play; say what you chose.
- **A call banner or a shade** that covers the page but does not hide it: check whether `blur` already pauses on a phone. If not, say
  what would.
- Test it the way order 78's pause is tested, and add touch: a press on the pause button holds the steps, and Resume lets them go.

## 2. The bar in the game's own hand (G74, G76)

Redraw the in-game bar so it belongs to the pixel world:
- a pixel frame or plate, pixel hearts, pixel icons for pause and sound, and numbers that sit with the art;
- drawn at whole device pixels per art pixel, as the play is, so nothing is blurred;
- the hearts large enough to read at a glance on the smallest phone (say their size in CSS px before and after); a lost heart seen
  going (a flash or a crack) is welcome;
- the runes row, the clock, the coins and the gold count kept, in the same hand;
- the maze's HUD in the same bar still works and is no worse (it may keep its own look if redrawing it is too much: say so).

You choose how: canvas-drawn, CSS with pixel images, or both. Weigh the first script's size, the doors, a screen reader, and how
Firefox headless takes pictures of it. **Write the choice down in ADR 0067.**

**The site's header** ("Lars Hansen" and the links) while in play and on the map: today it folds in play. Decide how it shows inside
the game. The links must stay in the page as the game's doors (see the rules).

## 3. The cards in the same hand

Draw the finish card, the loading card, the pause card and the broken card in the same pixel frame and hand as the bar:
- one frame, one set of buttons, one primary action standing out;
- text at least 13 CSS px (G75: some is 11 now), and every text and plate pair at least 4.5 to 1 in contrast, **held by a test**;
- the name plates of order 83 and the level's title plate may stay as they are, or join the hand if it is cheap: say which.

## 4. The map on a small phone (G78)

- Measure every station's tap target in CSS px at 360 x 640 and 390 x 844. Each should be at least 44 x 44; say which are not.
- The bar takes 27 % of a 360 x 640 screen on the map: fold it there as in play, or make it smaller.

## Pictures, and looking at them

- **Before and after,** on the three phones (upright and on its side) and on a desktop at 1280 x 800:
  - a level's start and middle;
  - the pause card;
  - the finish card;
  - the map;
  - the maze's bar.
- **Look at every pair yourself.** Does the bar look like part of the game, not the site? Can you read the hearts and the clock at a
  glance? Is the pause button where the thumb finds it, and far enough from the move pad that a run does not hit it?
- **For the lead:** a contact sheet of the bar and the cards, before and after, and the first five pictures to show Lars.

## Docs, in the same change

- ADR 0067: how the bar and the cards are drawn, where the pause button lives, and the restart moved into the pause card. A note in
  ADR 0061 that the pause button on touch is now there. Its row in `docs/adr/README.md`.
- HANDOVER: a section for order 85. DESIGN.md: the bar, the cards, the pause.
- The handbook: start-here, roadmap ("In flight" while building), lessons, resources, and `for-lars.md` (addresses for the pause card and
  the finish card).
- `apps/viking/tools/review/o85/`: `before.md`, `after.md`, and `aspects.md` with your scores for I1 (I1.1, I1.5, I1.7) and I2 (I2.2,
  I2.4), with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script** under 59,000 bytes gzipped (58,463 now). Give each chunk's growth. Pixel art for the bar is drawn by code or
  kept tiny.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **The frame tests** (what the bar and the pad cover) pass on the three phones.
- **Order 51's walk:** say how many frames changed and why (the bar's height may move the view).
- **The heaviest frame** of each level within 5 % of order 84's, with the bar drawn.
- **links.ts** passes, and every for-lars address comes up as named.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. The pause on touch, with restart moved into it.
2. The bar in the game's hand, with the hearts.
3. The cards in the same hand, with the contrast test.
4. The map on a small phone.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. The bar before and after: its height in CSS px on each phone, the hearts' and the clock's sizes, the pause button's target, and how
   far it is from the move pad.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time, frame time.
4. The contact sheets and pictures under `~/.cache/claude-scratch-larshansen/o85/shots/`, with the first five to look at.
5. What only a person can judge, for Lars on his phone: does the bar look like the game's own; is the pause where the thumb finds it;
   is the beat on resuming right.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
