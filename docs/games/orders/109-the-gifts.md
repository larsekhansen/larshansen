# Order 109: the gifts

Written 20 December 2026 by the lead session, after order 108 (the way in). This order covers the aspect map's gap G101 (#386: an
ability gained is a line of text; peaks are never staged with a name on screen). It scores under S4.7 (peaks) and counts for S5
(teaching: each ability shown when first needed) and V6/P4 (the moment as an event).

In Silksong, gaining an ability stops the world for a beat. The thing is shown large, its name stands on the screen, a few words say
how to use it, and the place right after lets you try it where failing costs nothing. Vikingfjorden has three gifts:
- **the ski pole** (the dash): a line on Holmenkollen's finish card (`render/finish.ts`, `finishPole`, `finishPoleTouch`);
- **the shield**: a pickup at Bygdøy's prow (`game/play.ts`, `p.gift`, `ev.gift`; `levels/bygdoy.ts`, mark `y`, `shieldLesson`);
- **the feather** (the double jump, gold for the bracteate): it falls to him as he comes out of the mound (`main.ts`,
  `featherPending`, `state.feather`, `FEATHER_FALL`, `FEATHER_SHOWN`), with a bubble.

None of them is staged as a moment. Order 83 (ADR 0065) staged the bosses' first wakings, and that is the machinery to reuse: a held
second, the music and bed falling to silence, the headliner's chord, a name on a plate in both languages, any press cutting it short.

## Why

- **G101** (S4.7; impact 2): the game's peaks are a boss waking (staged since order 83), a rune (its flight and card, orders 42 and
  92) and the encore. The three gifts, the moments a player's hands change, are the least staged of all.
- S5: each new control is shown when first needed (S5's "what is there"). This order makes that showing the gift's own moment, in the
  device's words, rather than a line among others.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - S4, S5 and V6 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0065 (the moments), 0024 (the shield), 0043 (the phone's screen is the game's), 0062 (the score), 0073 (the game's own
    letters), 0080 (the first script's limit), 0089 (voices), 0090 (the way in).
- **Then the code:**
  - the bosses' first wakings (order 83): where the page holds a moment, dips the music and bed, sounds the chord and shows the plate;
  - `render/finish.ts` (`finishPole`, `finishPoleTouch`) and where the finish card says it;
  - `game/play.ts` (the gift, `ev.gift`) and `levels/bygdoy.ts` (the prow, `shieldLesson`);
  - `main.ts` (`leaveMaze`, `featherPending`, `state.feather`, the feather's fall and bubble);
  - how the help line names a control on each device (keys, the touch pad's words, the game pad if the game names its buttons);
  - `render/lettering.ts` (plates in the game's letters), the drawings of the pole, the shield and the feather (`alive/`, `LOOKS`);
  - `debug.ts` and `apps/viking/tools/links.ts`'s list.
- **Branch.** The lead has made `gifts` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o109/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
  - ADR 0014 stands.
- **Your context is limited.** The last builders handed back near 200,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 108's measures chain (`~/.cache/claude-scratch-larshansen/o108/bin/measures108.sh`) and start it the moment the code is
    final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical; difficulty untouched. A moment is the
  page's (as the bosses' wakings are): the rules do not wait or move for it. Where his gift is taken mid-level, nothing that can hurt
  him moves while the moment holds; if that cannot be had without touching the rules, say so and hold the page only where nothing
  threatens (the prow, the finish, the mound's mouth).
- **Order 51's walk** may change only in frames where a gift's moment shows; name each such frame.
- **Words.** Reuse the game's own lines where they exist (`finishPole`, `finishPoleTouch`, the shield's and the feather's lines). A
  gift's name on its plate ("The ski pole" / "Skistaven", "The shield" / "Skjoldet", "The raven's feather" / "Ravnefjæra", "The golden
  feather" / "Gullfjæra", following `levels/kartArt.ts`'s `featherLine`) may be new, in both languages, in the voice of the game's other plates. The story's words (`STORY`) are not touched.
- **Anyone can pass it:** any key, a tap, a click or a game pad's button cuts the moment short (as order 83's), and a press that cuts it
  does not also jump or dash. A screen reader is told the gift's name and how to use it (the `say` region). Reduced motion: the same
  moment, nothing moving.
- **Sound:** a moment may dip the music and bed and sound a sting made from the theme's notes (as the headliner's chord is the
  boss's), at the rank and level the mix gives it. Nothing at -1 dBFS or over (`hear.ts --check`); every level's minute of play
  within 0.5 LU of before.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,492 now by the root build: 8 bytes of room. The moments go in
  feel's chunk or another; if anything must touch the first script, move something out first (ADR 0080) and say what. Never raise the
  limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.

## 0. Measure the gifts as they are

For each of the three (and the gold feather): where and when it is given, what is on screen and what sounds for the five seconds
after, the words shown and where, on a phone upright (390 x 844), on its side (844 x 390) and a desktop (1280 x 800). And for each,
the first place he needs it: how far (tiles and seconds of play) from the gift, and whether it can be tried there without risk. Write
it in before.md, with a picture a second.

## 1. A gift's moment (G101)

When a gift is taken, the page holds a moment of its own, built on order 83's:
- **The world stops for a beat**, the music and the bed dip to near silence, and a sting sounds: a short rising figure from the
  theme's notes, the same for every gift, so it is learned as "you got something".
- **The thing large**: the pole, the shield, the feather (gold where it is gold) drawn at a larger pixel scale over a darkened world,
  in its own light, turning or held as it suits. Draw it from the game's existing figure, scaled by whole pixels; draw new only where
  the existing one cannot be read large.
- **Its name on a plate** in the game's letters, and under it how to use it in the device's words: keys on a keyboard, the pad's
  button on touch (the button lit on the pad as it is named), the pad's button where the game already names a game pad's buttons.
- **It ends** on any press (that press does nothing else), or by itself after about two and a half seconds, and the world comes back
  with the music. With reduced motion: the same, nothing moving, no fades.
- **Once each per browser**, as the bosses' first wakings are once a visit (choose, and say why in the ADR): a second clear of
  Holmenkollen, a second shield, a second feather do not hold again.

Where each comes:
- **The ski pole:** at Holmenkollen's end, between the rune's flight and the finish card, so the card's line need not carry it (keep
  the line short, or drop it where the moment said it, and say which).
- **The shield:** at the prow, as he takes it.
- **The feather:** as it reaches him outside the mound (`FEATHER_FALL`), in place of or after the bubble, whichever reads better.

## 2. Try it where it costs nothing

After each gift, the first use should be safe and wanted:
- Say from item 0 where the first need is for each. Where it is not right after the gift, say whether a one-time hint at the first
  safe chance (the help line, as the pole's first-use note now) is enough, and add one where it is missing.
- **Change no level's layout, and add no enemy or hazard.** If a level needs a new safe place to try a gift, write it down for the
  lead instead (it would change the run files).

## 3. Seen by Lars

Add `?debug&gift=pole|shield|feather|gold` (or the like) that shows each gift's moment on its own, and the addresses to
`apps/viking/tools/links.ts` and to `for-lars.md`, with what to judge: whether each feels like an event, whether two and a half
seconds is right, whether the sting is right (it cannot be heard on the Pi).

## Pictures

- Each gift's moment, upright 390 x 844, on its side 844 x 390 and desktop 1280 x 800, in both languages; and at 360 x 640 upright.
- Each, a picture every half second from the take to play again, upright: one sheet each.
- Reduced motion: one gift.
- The sting on the listening page (`?listen`) and in `hear.ts`'s tour.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0091** (the gifts), amending 0065 (the moments) and any other it touches. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 109 (where a gift's moment lives, how to add one, how to picture one).
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the gifts, what to judge, with addresses.
- **`apps/viking/tools/review/o109/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your score for S4 (S4.7) and S5 with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk: byte-identical but for frames where a gift's moment shows, each named;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 108's (33 pass, 1 fail, Korketrekkeren's known gap).
- **The mix:** `hear.ts --check` passes; every level's minute of play within 0.5 LU of before.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0 (the gifts as they are).
2. Item 1 for the shield (taken mid-level: the hardest case), then the pole, then the feather.
3. Item 3 for what is done (Lars must be able to see it).
4. Item 2.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The gifts, before and after:** what shows and sounds for each, for how long, in what words, per screen.
3. **The first use:** for each gift, where its first need is and what teaches it.
4. **Access:** keys, touch, game pad, screen reader, reduced motion: what each gets.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk (which frames changed) and the mirrored walk;
   - the mix, the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o109/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge.
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
