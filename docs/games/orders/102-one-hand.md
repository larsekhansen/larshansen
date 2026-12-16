# Order 102: one hand

Written 16 December 2026 by the lead session, after order 101 (a phase of its own). This order covers the aspect map's V1 (art
direction and visual identity: 3.5 of a target 5, weight 3, priority 4.5, the highest not waiting on a person). Its sub-aspect is V1.2,
coherence across assets: one hand in everything on screen, the interface included (G34, the same gap as I1.7's G74). It also mends
#347, the mirrored pad's lifted view.

Orders 85 (ADR 0067) and 91 (ADR 0073) drew the bar, the cards, the place's name, the boards, the bubbles and the pad's words in the
game's hand: the night-blue board with pixel edges, and one pixel typeface drawn in code. ADR 0073 point 8 left a list in the system
font, for reasons it gives:
- the cards' paragraphs;
- the loading board;
- the help line;
- the map's controls for the body and the pad ("Feel: snappy", "Walk: left thumb");
- the site's links in the bar;
- the maze's own page.

The model's 5 for V1 asks for "one hand in everything on screen, the interface included (or a contrast so deliberate it reads as part of
the style)". The map's two controls on a phone are the plainest case left: a system font on a dark plate, the first thing over the sky
on the line map (`~/.cache/claude-scratch-larshansen/o100/links/11-kart.png`).

## Why

- **#361** (G34 and G74's remainder; V1.2 and I1.7; impact 3): the interface and its words are a second, smoother hand beside the
  pixel world. V1 was held at 3.5 after order 82, and I1 at 3.5 after order 91, for this.
- **#347** (backlog since order 98): with the pad mirrored (`?walk=right`, order 97), on a phone on its side with a notch, the view at
  Slottet, Stortinget and Gamlebyen is lifted 190 to 203 px for the pad, over half the screen. A left-handed player sees those three
  levels pushed up. `MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"` fails 6 tests on origin/main.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - V1 and I1 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0002 (everything drawn in code), 0059 (two bodies), 0067 (the bar and the pause in the game's hand), **0073 (the game's own
    letters: read all of it, point 8 most closely)**, 0079 (under the thumbs) and 0082 point 3 (#347's cause);
  - issue #347 and its comment; order 100's tried `roomy` fixes, `~/.cache/claude-scratch-larshansen/o100/work/item2-tried.patch`.
- **Then the code:**
  - `apps/viking/index.html` and `src/styles.css` (the bar, `.feel`, `.walk`, `.help`, `.loading`, `.mazehud`, the cards);
  - the face and its hook (`src/render/letters.ts` and where the bar's numbers and cards are drawn in it);
  - `src/render/pad.ts`; `src/game/frame.ts` (`roomy`), `framewalk.ts`, `frame.test.ts`;
  - `src/mound.ts` (Jernhaugen inside the page) and its bar.
- **Branch.** The lead has made `hand` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` or `pgrep -f` plus kill with a pattern that matches your
    own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o102/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. The bar is the kit's (`packages/pixelkit`) and the front page's too: change the
    viking page's look in the viking page's CSS and code, never in the kit's shared rules.
- **Your context is limited.** The last five builders were made to hand back near 350,000 tokens, before their measures finished.
  - Keep tool output short.
  - **Run the viking suite after each item's commit**, not only at the end: order 101's real code broke four tests its proof never ran.
  - Copy order 101's measures chain (`~/.cache/claude-scratch-larshansen/o101/bin/measures101.sh` and what it calls) and start it the
    moment the code is final.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **The first script** stays at most 58,500 bytes gzipped. It is 58,493 now: there is no room. Everything new goes in feel's chunk or
  later, as the face does; before feel's file comes, the page may show what it shows now.
- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical.
- **Nothing delays a press,** and every control keeps a target of 44 x 44 CSS px or more.
- **Legibility:** every word drawn in the face is at a whole number of device pixels a glyph pixel, never smaller than the bar's
  numbers' capital, at a contrast of 4.5 to 1 or more against its plate (`contrast.test.ts` holds each new pair).
- **A reader keeps the words:** a control drawn in the face keeps its text in the element for a screen reader, as ADR 0073 point 7 does.
- **`?type=system`** keeps drawing every word as before, its pictures byte-identical to origin/main's.
- **The cards' paragraphs stay in the system font** (ADR 0073 point 8). Lars can say otherwise; this order does not.

## 1. Count what is not in the hand

1. Take five pictures at each of three sizes:
   - sizes: an iPhone upright (390 x 844), on its side (844 x 390), and a desktop (1280 x 800);
   - screens: the line map, a level while playing, a level's end card, the pause, and Jernhaugen inside the page.
2. List every piece in them that is not in the game's hand: system-font words, smooth or rounded shapes, gradients, stock icons. That is
   the model's measure for V1.2-1. Commit the list in `before.md` with the pictures' paths.

## 2. Into the hand

Draw in the face, on the bar's plates, every piece of the list that is a short label:
- the map's two controls (Feel, Walk);
- the site's name and its links in the bar;
- Jernhaugen's bar inside the page (its back button, its name, its level button, its clock);
- anything else the count finds that is a label, a button or an icon.

The help line and the loading board: decide each, with its reason, in the ADR. The loading board is up before feel's file and cannot
cost the first script a byte. Then take the same fifteen pictures again and count again. Every piece still outside the hand is named,
with its reason (a paragraph, a reader's own text, the first script).

## 3. The mirrored pad's view (#347)

Make the camera's room for the pad reckon with the mirrored pad as with the usual one, so `MIRROR=1` passes the frame walk at every
level on every size it walks. Start from order 100's `item2-tried.patch` and ADR 0082 point 3: it tried two fixes in `roomy` and put
both back; read why first. Keep the usual (unmirrored) walk's frames as they are; say how many changed if any did. Add the mirrored
walk to the suite if it costs under 30 s; otherwise name its cost and leave it as a command in the handbook.

## Pictures, and looking at them

- **The fifteen screens of item 1,** before and after, side by side.
- **The mirrored pad** at Slottet, Stortinget and Gamlebyen on a phone on its side with a notch (844 x 390), before and after.
- Look at each one yourself before you hand back. Say which five the lead should look at first.

## Docs, in the same change

- **ADR 0084** (one hand), amending 0073 point 8; and 0079 for the mirrored pad. Add its row in `docs/adr/README.md`.
- **DESIGN.md:** the words' rule as it now stands (what is in the face, what stays in the system font and why).
- **HANDOVER:** a section for order 102.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: the map's controls and the bar to look at on his phone; the mirrored pad to try with `?walk=right`.
- **`apps/viking/tools/review/o102/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your scores for V1 (V1.2) and I1 (I1.7), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`;
  - `?type=system`'s pictures, byte-identical to origin/main's.
- **Order 51's walk:** say how many frames changed and why.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places.

## If you cannot do all of it

In this order:
1. Item 1, the count before.
2. The map's two controls into the face.
3. #347.
4. The rest of item 2, and the count after.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The count:** pieces outside the hand on the fifteen pictures, before and after, and each one left with its reason.
3. **The words:** each new word in the face, its size in CSS px and device pixels a glyph pixel, and its contrast.
4. **#347:** the mirrored walk before and after, per level and size; the usual walk's frames changed, if any.
5. **The measures:** tests, tsc, sizes, the front page, run files, maze, `?type=system`, the walk, the links, suite time and frame time;
   which did not finish.
6. **Pictures** under `~/.cache/claude-scratch-larshansen/o102/shots/`, with the first five to look at.
7. **For Lars:** what only a person can judge. Does the page now look like one thing? Do the map's controls and the bar read at arm's
   length on a phone?
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
