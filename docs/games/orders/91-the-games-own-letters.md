# Order 91: the game's own letters

Written 14 December 2026 by the lead session, after order 90 (light on the phone). This order covers the aspect map's V1 (art direction
and visual identity, 3.5 of a target 5, weight 3, priority 4.5) and I1 (the interface's hand, 3). Their largest shared gap is that the
words are written in a second hand.

Lars on Silksong: "its art is soooo fucking good". Every screen of Silksong is in one hand, its letters included. Ours is not. The
world, the figures, the bar (order 85) and the pad (order 87) are pixels. Every word in the world is in the phone's system sans, smooth
and anti-aliased, in rounded white pills:
- the place's name plate;
- a sign;
- a speech bubble;
- the shouts in a fight;
- the cards' titles.

The aspect map's red team called it the thing that makes the game "read as another product".

## Why

- **G34**, the rest of **G74** (V1.2 and I1.7; impact 3, effort L; #316; G74 itself, #279, was the plates, done by order 85): the interface and the words are a second, smooth web hand beside the
  pixel world. Order 85 put the bar and the cards on pixel plates, and order 87 did the same for the pad (with 3x5 pixel capitals for its
  four words). The words themselves are still the system font. PLAN.md decided "System font, drawn on the sharp text canvas" when the
  three games were merged; this order revisits that line for the viking game only.
- **G75** (I1.5; done by order 85, #281): text contrast on its plates is measured by `render/contrast.test.ts`; the new letters
  must keep it, and no word may stay at 11 CSS px.
- ADR 0002 holds: art is drawn in code, with no image, font or audio files. A typeface drawn in code as rectangles, from glyph data in
  a source file, is within it. A font file is not.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and V1, V2, V4, I1 and X1 in `model.md` and `state.md`;
  - `docs/games/PLAN.md` (the type line and why);
  - ADRs 0002, 0036, 0039, 0067 (the bar's hand) and 0069 (the pad's letters).
- **Then the code:**
  - the kit's `text.ts` (`FONT`, `fontPx`, `unit`, boards, bubbles, `wrapLines`): shared with the front page;
  - the viking game's `render/talk.ts`, `render/feel.ts`, `alive/moments.ts`, `main.ts`'s text drawing and `render/pad.ts`'s `drawWord`
    (the 3x5 capitals);
  - the cards' HTML and `styles.css`;
  - `game/framewalk.ts` (which measures words).
- **Branch.** The lead has made `letters` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o91/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, with `-side`) and at 1280 x 800.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page uses the kit's `text.ts`. Its 28 pictures stay byte-identical, so the new letters are the viking page's own, or opt-in
    in the kit.

## The rules that cannot bend

- **Readable first.** No word may become harder to read on the iPhone upright than it is now. Measure each class of text before and
  after:
  - its cap height and x-height in CSS px;
  - its stroke in device px;
  - its contrast against its plate.

  Nothing in the world's words goes under the size the order-85 bar's numbers read at. If a pixel size cannot be both readable and in
  the grid, say so and pick readable.
- **One grid where it can be.** The letters are drawn on whole device pixels, never smoothed. Draw them at a whole number of device
  pixels per glyph pixel. Say how that relates to the art's pixel (k) on each of the three phones and at desktop, and why.
- **Every word has its letters.**
  - Both languages, every string the game can show: English and Norwegian (æ ø å Æ Ø Å), digits, the punctuation in use, and any
    accented letter in a name.
  - A test reads every string the game draws and fails on a character with no glyph. Use no fallback to the system font in play.
- **Nothing about play changes.** Every run file (classic, snappy, snappy's own routes) and the maze stay byte-identical. Words that
  are measured for layout (`framewalk.ts`, the bubbles' placing) must still fit where the frame tests say. Any fit that changes is
  named and checked.
- **Draw once, copy.** A word, a line or a plate is drawn once into a canvas and copied (ADR 0036), never redrawn glyph by glyph each
  frame. Frame time does not rise by more than 2 %.
- **The role code holds** (ADR 0039). Words keep their colours' meanings (a hurt shout is still red, a use is still cyan).

## 1. A typeface, drawn

Draw one original pixel typeface for the game, in the order-87 pad's spirit, carrying its 3x5 capitals forward or replacing them with
the new ones everywhere.
- **Glyphs:** upper and lower case (a lower case makes sentences read; capitals alone shout), at about 5 to 7 glyph pixels high for
  the capitals, with a 1-pixel stroke. Take the width each letter needs (proportional, as a hand-drawn sign would be).
- **Spacing:** a hand-set space and a few kerning pairs where a pair gapes (for example "Ty", "Vo", "LT").
- **Outline:** a 1-pixel outline variant, for words over the picture.
- **Character:** it should look like Vikingfjorden, a little carved, a little Nordic, plain enough to read at speed. Not a copy of any
  existing typeface; draw it.
- **Show it whole:** a specimen sheet of every glyph, at 1x and 4x, with a pangram in each language.

## 2. The words in the world, in it

Set the new letters, viking page only:
- the place's name plate and its line under it;
- signs (the board) and banners;
- speech bubbles and the shouts in fights;
- the moments' words (`alive/moments.ts`);
- the bar's numbers;
- the pad's four words.

The plates and bubbles go into the bar's hand too: a pixel edge, square or cut corners, the night-blue or cream plates of order 85.
No rounded web pill is left in the world.

## 3. The cards, their titles at least

- The cards (the first card, a level's card, the pause and its five buttons, "How it ran", broken, clear) set their titles and buttons
  in the new letters.
- **Body text:** paragraphs may stay in the system font if the pixel letters are harder to read in a paragraph at phone size. Measure
  it (line length in characters, the size each needs) and decide. Say what you decided and why.
- "How it ran"'s copied text stays plain text; only its look changes.

## 4. A switch to compare

`?type=system` draws everything as today, for Lars to compare and for an undo. Show the same five screens both ways.

## Pictures, and looking at them

- **On the iPhone upright, before and after:**
  - the first card;
  - Langkaia's start with its plate;
  - a sign;
  - a speech bubble at Akerselva;
  - a fight's shout;
  - the pause card;
  - the map;
  - the encore.
- **The same at 1280 x 800, and on the Android and Pixel sides.**
- **A specimen sheet,** and a contact sheet of every level's start, before over after.
- **Look at every pair yourself.** Is every word readable at arm's length? Does any line wrap worse? Does the screen now read as one
  hand?

## Docs, in the same change

- **ADR 0073** (the game's own letters):
  - the typeface, its sizes on each phone, and the grid rule;
  - what stays in the system font and why;
  - that it supersedes PLAN.md's type line for the viking page.

  Add its row in `docs/adr/README.md`, and a note in PLAN.md.
- **DESIGN.md:** the letters' rules.
- **HANDOVER:** a section for order 91.
- **The handbook:**
  - start-here, roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: where to look, and `?type=system` to compare.
- **`apps/viking/tools/review/o91/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your scores for V1 (V1.2) and I1 (I1.5, I1.7), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **The first script** stays under 59,300 bytes gzipped (58,585 now). The glyph data is compact (bits, not objects). Say each chunk's
  growth, and say where the letters load so that no word ever shows in the system font first and then changes.
- **Unchanged:**
  - every run file and the maze;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why. The census of what lies over a target is no worse.
- **Contrast:** every word on its plate at 4.5:1 or more, held by a test (extend order 85's `render/contrast.test.ts`).
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places, two
  builds in turn on a quiet machine.

## If you cannot do all of it

In this order:
1. The typeface with its glyph test.
2. The plates and the speech bubbles.
3. Signs, banners, the moments and the shouts.
4. The bar's numbers and the pad's words.
5. The cards' titles and buttons.
6. `?type=system`.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The typeface:** its glyph count, its sizes on each phone and at desktop (device px per glyph pixel, cap and x-height in CSS px),
   and the specimen.
3. **Readability, per class of text:** before and after (size, stroke, contrast), and the body-text decision with its reasons.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o91/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Does it read at speed? Is it the game's own? Is anything too small?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
