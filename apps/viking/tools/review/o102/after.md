# Order 102: after

The branch `hand` from origin/main d8f0229 (order 101 merged). Before: `before.md`. ADR 0084. Proposed scores: `aspects.md`.

## 1. Each item

1. **The count before: done.** 58 pieces outside the hand on fifteen pictures (`before.md`).
2. **Into the hand: done.** The map's Feel and Walk, the site's name and its four links, the mound's bar (way out, level, name, clock,
   best time, curses) are drawn in the face from feel's file (`letterPage` in `render/lettering.ts`). The help line and the loading board
   are decided in ADR 0084 point 5 (both stay, each with its reason). Counted again on the same fifteen screens: 12 left, each named below.
3. **#347: done, but for one new finding.** With the pad mirrored on a phone on its side the slot (Go in, the shield) stands over the
   move pad, as upright, not over the jump at the left where every level starts. The mirrored walk's lifts (190 to 203 px) and jolts
   (25 to 57 px) at Slottet, Stortinget and Gamlebyen are gone. The mirrored walk now stops at one check it had not reached before: a
   39 x 22 hole under a far layer at Korketrekkeren at 844 x 390 (below). Not in the suite: 49 s on the Pi, over the order's 30 s; a
   command in the playbook.

## 2. The count (V1.2-1), before and after

Pictures: `~/.cache/claude-scratch-larshansen/o102/shots/before-{iphone,iphone-side,desk}/` and `after-*/` (the measures chain's, from
the final build; `b2-*/` is the same lettering from the build before #347's commit, which changes neither these screens nor the
unmirrored pad).

| Screen | iPhone upright | iPhone on its side | Desktop |
|---|---|---|---|
| The line map | 2 to **0** | 2 to **0** | 7 to **1**: the help line |
| A level, playing | 0 to **0** | 0 to **0** | 5 to **0** |
| The end card | 6 to **1**: the card's paragraphs | 1 to **1**: the paragraphs | 7 to **2**: the paragraphs, the help line |
| The pause | 0 to **0** | 0 to **0** | 6 to **1**: the pause's line |
| Jernhaugen inside the page | 7 to **2**: the raven's talk, the help line | 7 to **2**: the same | 8 to **2**: the same |
| **All** | 15 to **3** | 10 to **3** | 33 to **6** |

**58 to 12.** All 46 short labels are in the hand. Each piece left, with its reason (ADR 0084 point 5):

- **The cards' paragraphs** (3) and **the pause's line** on the desktop (1): running text the browser wraps to the card and a reader's
  size, selected and copied (ADR 0073 point 8, kept by the order's rule).
- **The help line** (5: the desktop's map and card, the mound at each size): a sentence the browser wraps to the screen (two lines in the
  mound upright) and that changes with the last thing played with: a paragraph's case.
- **The raven's talk in the mound** (3): drawn by `packages/maze` (`talk.ts`), hands off in this order.
- Not on these screens: the loading board (up before feel's file, which brings the face: the first script has no room), the mound's
  best time (lettered, shown once there is one), the maze's own page.

## 3. The words drawn in the face

A glyph pixel in device pixels, and in CSS px, at a ratio of 3 (iPhone), 2.625 (Pixel), 2 and 1 (desktop); the capital is 7 glyph
pixels. "Button" size: 5 / 5 / 4 / 2 device pixels, capitals 11.67 / 13.33 / 14 / 14 CSS px. "Numbers" size: 6 / 5 / 4 / 2, capitals
14 / 13.33 / 14 / 14. Contrast against its plate, worst over the world's white and black (`render/contrast.test.ts`):

| Words | Size | Plate | Contrast |
|---|---|---|---|
| The map's Feel ("Feel: snappy", "Feel: classic", Norwegian too) and Walk ("Walk: left thumb", "Walk: right thumb") | button | the controls' board | 15.8 |
| The site's name, "Lars Hansen" | numbers | the bar | 15.8 |
| The links: Gamle Oslo, QR-verkstedet, Jernhaugen, GitHub | button | their plates | 13.1 |
| The mound's way out, "Vikingfjorden" | button | its plate | 13.1 |
| The mound's level's name ("Inngangen" ...) | button | the bar | 15.8 |
| The mound's clock | numbers | the bar | 15.8 |
| The mound's level ("1 / 7"), best time, curses ("× 0") | button (level), numbers | the bar, in the dim | 8.4 (11.4 under a finger or the keys) |

Upright on a touch screen the four links are 308 CSS px of words; lettered, each target keeps 3 px either side of its words and 44 px at
the least (56 before), 8 px apart, and its plate is drawn 2 px wider each side: one row at 390 px, as before (`b2-iphone/card.png`).
The mound's lettered lines keep the system font's 16.67 px. The page's bar is as tall as before on every picture but the upright card
(139 px against 140) and the upright mound (49 against 50).

## 4. #347, the mirrored walk

`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"` (`o102/bin/mirrorsum.py` on `work/mirror-before.keep.log` and
`work/mirror-a.log`):

| Level | Before (origin/main) | After |
|---|---|---|
| Slottet | lifted 190.5 at 667 x 375 notched (left, right, both) | passes |
| Stortinget | lifted 190.5 at 667 x 375 notched; jolts 40 to 57 px at 667 x 375 and 844 x 390 at 2, 2.625, 3 | passes |
| Gamlebyen | lifted 202.5 at 667 x 375 notched, 203.0 to 203.4 at 844 x 390 notched; jolts 25 to 34 px at 844 x 390 at 2.625, 932 x 430 | passes |
| Korketrekkeren | passes | **one hole**: at 844 x 390 at 3 the camera's furthest from rest (2585, 242, a rise of 30, step 1910) opens a 39 x 22 hole under a far layer's foot (the depth check, order 81) |
| Every other level | passes | passes |

The same for the snappy body (it has no depth check). 28 pass and 6 fail before; 33 pass and 1 fail after. The Korketrekkeren hole is
not the pad's: the usual walk also rises 30 at 844 x 390 there (at another place, where no hole opens), and the depth check looks only
at the camera's highest, lowest and furthest-from-rest moments. Before, the mirrored walk's furthest rise was at a level's start; now it
is at step 1910, where an old hole lies. Not mended (a drawing change at Korketrekkeren is another order's).

The usual (unmirrored) walk: its pad is the same rects (`padLayout` changed only with `mirrored`), and the camera's code is unchanged:
no frame of it changes; the suite's frame test passes.

## 5. The measures

Finished:
- **Viking suite** after item 2's commit: 988 pass, 0 fail (323 s); after #347's commit: 988 pass, 0 fail (323 s).
- **tsc**: 0 lines in each app and package; from the root 144 lines, the same as origin/main's (the measures chain, `work/tsc.txt`).
- **The first script**: 58,434 bytes gzipped (58,493 on origin/main): the page's lettering moved into feel's file. Feel's file 105,293
  (105,184).
- **The pictures**: the fifteen before (`before-*`) and with the letters (`b2-*`), looked at; Korketrekkeren's step 1910 mirrored and not
  (`shots/kork/`).

Running in the measures chain (`~/.cache/claude-scratch-larshansen/o102/bin/measures102.sh`, log `work/measures.log`), PENDING below
until it finishes: the root build, the fifteen after, `?type=system`'s pictures, the mirrored pad's pictures, order 51's walk, frame
time, the mirrored walk on the final code, the suites (origin/main's and the branch's, the classic proofs), the other packages, the
front page, `hear.ts --check`, links.ts, the 51 run files and the maze.

PENDING

## 6. Pictures

`~/.cache/claude-scratch-larshansen/o102/shots/`. The first five to look at:
1. `before-iphone/card.png` against `after-iphone/card.png` (or `b2-iphone/card.png`): the site's name and links upright, the tight plates.
2. `before-iphone-side/map.png` against `after-iphone-side/map.png`: Feel and Walk on its side.
3. `before-iphone/mound.png` against `after-iphone/mound.png`: the mound's bar.
4. `mirror-before/slottet.png` against `mirror-after/slottet.png`: the mirrored pad on its side with a notch.
5. `before-desk/map.png` against `after-desk/map.png`: the name, the links and Feel on a desktop.

## 7. For Lars

- Does the page now look like one thing? The map's two controls and the bar: do they read at arm's length on the phone, upright and on
  its side? The letters are a step thinner than the bold system font they replace.
- Upright the links sit tight in their plates to keep one row: too tight?
- Left-handed on its side: is Go in and the shield over the walking pad (right thumb) comfortable, or would he rather have them by Jump?
- The help line, the loading board and the cards' paragraphs stay smooth: right?

## 8. Undo

- The labels: in `render/lettering.ts`'s `letterPage`, take `.me`, `#mz-clock`, `#mz-best`, `#mz-deaths` out of the first list and
  `.apps a`, `#feel`, `#walk`, `#mz-back`, `#mz-name`, `#mz-level` out of the second (or call `letterPage` from `main.ts` as before).
- Their styles: take the order 102 section out of the end of `styles.css`.
- The models: `LETTERS` in `render/barmodel.ts` and `wordsW` in `levels/kart.test.ts` back to the system font; the new lines in
  `render/letters.test.ts` and `render/contrast.test.ts` out.
- #347: `h > w || mirrored` back to `h > w` in `padLayout` (`render/pad.ts`), and the slot's lines in `render/pad.test.ts` out.

## 9. Departures, doubts, found and not fixed

- Departure, #347 (`render/pad.ts`): mended by where the mirrored slot stands, not in the camera's room (`roomy` unchanged). ADR 0082
  point 3 left it to "the pad's layout on its side or the start's framing"; the camera then reckons with the mirrored pad as with the
  usual one. It moves Go in and the shield to the other thumb for a left-handed player on its side: Lars's call.
- Found, not fixed (`levels/korketrekkeren`, the depth check): a 39 x 22 hole under a far layer at 844 x 390 at 3, camera (2585, 242),
  rise 30; the mirrored walk fails on it alone.
- Departure (`docs/games/handbook/playbook.md`): the mirrored walk is a command, not in the suite (49 s, over 30 s).
- Doubt (`styles.css`, order 102 section): the links upright fit one row at 390 px at a ratio of 3 with 1.7 px to spare; at the Pixel's
  412 px and 2.625 they need about 400 px of 380 and should wrap to two rows (computed, not photographed; the bar model is at 3).
- Doubt (`render/lettering.ts`): the site's name is at the numbers' size (capitals 14 px on an iPhone) rather than the buttons', for its
  weight beside the bold 16 px it replaces.
- Found, not fixed (`render/letters.ts`, `KERN`): "Vikingfjorden" in the face shows a gap between f and j (no pair for them); a pair would
  change every board and bubble with "fj".
- Found, not fixed (the pictures): two pictures of the same address (`before-iphone/play.png`, `b1-iphone/play.png`) differ in the
  clouds; the sky's drift is not the same from run to run, so a byte check of a level's picture can fail with nothing changed.
- Departure (`main.ts`): order 91's lines that lettered the bar's numbers moved into `letterPage` with the new ones (59 bytes out of the
  first script); the same elements, lettered at the same moment.

## 10. The branch and commits

`hand`, not pushed: e42426c (the order, the lead's), aa1f14e (the count before), fea9510 (the labels in the letters), 7b6bb02 (#347),
0a2e281 (ADR 0084 and the docs), and this file's commit. Still running: the measures chain (PENDING above).
