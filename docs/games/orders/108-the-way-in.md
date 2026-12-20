# Order 108: the way in

Written 20 December 2026 by the lead session, after order 107 (voices). This order covers the aspect map's gap G87 (#382: the
first ten seconds are a web text card and silence, then a tiny hero in an empty frame). It scores under S5.1 (the first minute) and
counts for Q1.4 and I2.1. It also takes the first-screen part of G65: teaching leans on words, and the first screen is a text card.

Silksong's first minute is all its own: music from the first frame, a picture before any words, and the first words in its own hand.
Ours opens on a cream-on-dark web dialog of four paragraphs over a dark map, with a web button and no sound. Everything after it is
the game's own: the pixel letters (order 91), the theme (order 79), the map's sky. The first thing a new player sees is the one thing
that is not. Lars's front page sends people here through a secret door, so most visitors are first visits.

## Why

- **G87** (Q1; S5.1): the way in is a web text card (`render/feel.ts`, `openingCard`; `game/story.ts`, `STORY.opening`) and no sound
  plays before the first press. Then the hero stands small on the map, two presses and a door walk from the first jump.
- **G65, its first-screen part** (S5.3): the first screen is a text card. The signs in the levels are not this order.
- The picture of it today: `?debug&untold#kart` upright at 390 x 844 (the link walk's
  `~/.cache/claude-scratch-larshansen/o107/links/159-kart.png`).

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - S5, Q1 and I2 in `docs/games/aspects/model.md` and `state.md` (S5's "The first minute" paragraph is the measure to move);
  - ADRs 0043 (the phone's screen is the game's), 0050 (the story of the glamour), 0058 (calm Oslo, loud glamour), 0062 (the score),
    0073 (the game's own letters, order 91), 0080 (the first script's limit), 0089 (voices).
- **Then the code:**
  - `render/feel.ts` (`opening`, `openingCard`, `storyTold`) and `game/story.ts` (every word of the story; its header's rules);
  - `main.ts`: where the opening card is asked for (`story = feel?.opening(...)`), how the map's plate waits for it (`plated`), and
    what holds control at a door and an arrival;
  - `render/lettering.ts` (`letterCard`, the game's own letters on a card), `render/talk.ts` (the talk panel: a line in the game's
    letters beside a face);
  - the theme on the line map (order 79) and how sound starts at the first press (A3.6, order 78);
  - `debug.ts` (`untold`, `told`) and `apps/viking/tools/links.ts`'s list.
- **Branch.** The lead has made `way-in` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o108/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
  - ADR 0014 stands.
- **Your context is limited.** The last builders handed back near 200,000 to 360,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 107's measures chain (`~/.cache/claude-scratch-larshansen/o107/bin/`) and start it the moment the code is final. Drop its
    sound-only steps except `hear.ts --check`. **Copy its inputs too, make each step check that its input exists, and check the paths
    of the tools it calls** (order 107's `?listen` picture step named the wrong path for `tools/shots.ts`).
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **The words are Lars's.** The story's words (`STORY`, both languages) stay as they are, every one: you may show them in a new way,
  a line at a time, and break them where the screen needs, but not reword, cut or add to them. A new label (a skip, "press to begin")
  is the only new text, in both languages, in the voice of the game's other buttons. The story's own rules in `game/story.ts`'s header
  hold: the man who paid is never drawn.
- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical; order 51's walk byte-identical (it runs
  with `told`); difficulty untouched.
- **`?told` and `?debug&untold` keep their meaning:** `told` passes the way in at once, as now; `untold` shows it as on a first visit.
  A visit after the first passes it, as now, and the map's sign still tells the story again (`signLabel`, `sign`).
- **Sound may not start before a press** (a browser will not let it, and a page that plays unasked is rude). The first press may start
  it. Nothing at -1 dBFS or over (`hear.ts --check`).
- **Anyone can pass it:** keys (Enter, Space, Esc to skip), a touch, a click, the gamepad. A screen reader is told every word of the
  story (the `say` region, or a dialog's text), and reaches the skip. Reduced motion shows the same beats without movement.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,492 now by the root build: 8 bytes of room. The way in goes in
  feel's chunk or its own. If anything must touch the first script, move something out first (ADR 0080) and say what. Never raise
  the limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.

## 0. Measure the way in as it is

From a first visit (fresh storage, no `told`), on a phone upright (390 x 844), on its side (844 x 390) and a desktop (1280 x 800),
count by stepping the game:
- presses and steps from the page's load to the hero's first control on the map;
- presses and steps to the first jump inside Langkaia, going straight there;
- what is on screen in each of the first ten seconds (a picture a second), and what sounds.

Write it in before.md. Do the same after, in after.md.

## 1. The story told in the game's own hand (G87, G65)

Replace the web dialog with an opening drawn by the game, in its own letters, over its own art:
- **In beats.** The title and then the story's lines a few at a time, each beat with a picture made of what the game already draws:
  Oslo's skyline in the line map's sky, the glamour falling on it in neon, Loki in his glam, the Neon Invaders, the viking with his
  T-bane card. Arrange and light what exists; draw new only what a beat cannot do without, at the game's pixel scale.
- **Paced by the player.** A press goes on to the next beat; holding back lets each beat stand a few seconds and go on by itself. A
  skip is always there and always works. The last beat hands over to the map with the hero in it, without a hard cut.
- **Big enough to read.** On a 360 x 640 phone upright, every line is readable without zoom, inside the safe area, and nothing is cut.
  On its side, the beats fit the height.
- **The way it ends:** the map's plate ("Linje 1, ti stopp" / its title) and the line's first hint come after, as now (`plated`).

## 2. Sound from the first press

The first press of the way in (any of them) starts the sound, and the theme plays under the story as it plays on the map (order 79),
then carries on to the map without a seam. Sound off stays off. If a beat wants its own sound (the glamour's fall, Loki's sting), take
one the game already has, at the rank and level the mix gives it.

## 3. Him, in the frame

The tiny hero in an empty frame is the last part of G87. Where the way in hands over to the map, the camera starts on him close and
lit enough to be found by shape, and eases to the map's framing as he takes control, on every screen. Say the hero's height in CSS
pixels on each screen, before and after, at the moment of control. The map's own framing in play does not change.

## 4. Seen by Lars

Add `?debug&untold&beat=N` (or the like) so each beat can be pictured and linked; add the addresses to `apps/viking/tools/links.ts` and to
`for-lars.md`, with what to judge: whether the way in feels like the game, whether its pace is right, and whether the skip is easy to
find.

## Pictures

- Every beat, upright 390 x 844, on its side 844 x 390 and desktop 1280 x 800, in both languages; and at 360 x 640 upright.
- The hand-over to the map at the moment of control, the same screens.
- The first ten seconds before and after, a picture a second, upright: one sheet each.
- Reduced motion: one beat.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0090** (the way in), amending 0050 (where the story is told) and any other it touches. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 108 (where the way in lives, how to change a beat, how to picture one).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the way in, what to judge, with addresses.
- **`apps/viking/tools/review/o108/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your score for S5 (S5.1) and Q1 (Q1.4) with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 107's (33 pass, 1 fail, Korketrekkeren's known gap).
- **`hear.ts --check`** passes.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0 (the measure as it is).
2. Item 1 (the story in the game's hand), with its skip and its access.
3. Item 4 for what is done (Lars must be able to see it).
4. Item 2 (sound from the first press).
5. Item 3 (him, in the frame).

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The way in, before and after:** presses and seconds to control and to the first jump, per screen; the hero's height at control;
   what plays when.
3. **The beats:** each, what it shows, its words, how long it stands; their pictures' paths.
4. **Access:** keys, touch, gamepad, screen reader, reduced motion: what each gets.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o108/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge. Does it feel like the game? Is its pace right? Is the skip easy to find?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
