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
The mound's lettered lines keep the system font's 16.67 px. The page's bar is as tall as before on every one of the fifteen pictures
but the upright card, where it is 3 px taller (143 px against 140): the site's name at the numbers' size is 22 px from accent row to
descender row, where the bold 16 px line was about 19 (see "Doubts").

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
- **The root build** (`bun run build`): exit 0; the first script 58,435 bytes gzipped.
- **The pictures**: the fifteen before and after (`before-*`, `after-*`), looked at; the count above is from them.
- **`?type=system`**: the fifteen screens at the three sizes from origin/main's build and the branch's: 15 of 15 byte-identical
  (`work/system.txt`; origin/main's taken twice).
- **The mirrored pad's pictures** (`mirror-before/`, `mirror-after/`, Slottet, Stortinget, Gamlebyen at 844 x 390 at 3, a pretended
  notch, `?walk=right`, 30 steps in): before, Go in (Slottet, Stortinget) or the shield (Gamlebyen) stands over him and the T-bane door at
  the left; after, it stands over the move pad at the right and the start is clear. The stepped page's view is not lifted in either (the
  walk's 190 px lift is the eased camera's, which a stepped picture of the start does not show); the walk above is the measure.
- Korketrekkeren's step 1910, mirrored and not (`shots/kork/`).

- **Order 51's walk**: see the lead's part below.

Finished by the lead (the measures chain, `~/.cache/claude-scratch-larshansen/o102/bin/measures102.sh` on 0a2e281, each result in
`o102/work/`):
- **Frame time** at the heaviest places, twice: −1.3 % on average, −1.7 % at the ten heaviest (noise); the same rectangles, colours and
  copies at 19 of 19 (`perf-sum.txt`).
- **The mirrored walk** on the final code: 33 pass, 1 fail (Korketrekkeren, below) (`mirror-final.log`).
- **The suites** the same hour: origin/main's 988 pass, 0 fail (319.5 s); the branch's 988 pass, 0 fail (320.1 s); with
  `REACH=classic` 988 pass, 0 fail (335.5 s). The classic proofs 32 pass; pixelkit, maze, landing and qr pass (`packages.txt`).
- **The front page**: 28 of 28 identical (`front.txt`); `hear.ts --check` exit 0.
- **links.ts**: 235 of 235 came up as named.
- **The run files**: 51 of 51 byte-identical with order 101's final sets; the maze's runs and ghosts the same (`runfiles.txt`).

The lead's part (after the chain; `~/.cache/claude-scratch-larshansen/o102/lead/`):
- **Order 51's walk was changed by the branch, not by the clouds.** origin/main's walk taken this morning was byte-identical, 72 of 72,
  to order 101's final walk taken hours before (`walk-day.tsv`, `walk-own.tsv`: Akershus, Akerselva and Slottet, 36 each): the walk
  does not drift between sessions. origin/main's against the branch's, taken back to back: 72 of 72 differ, the sky band in every frame
  and Akershus `c242` and `c264` the scene 3 px lower. The cause: the site's name in its letters' own box made the bar over the opening
  card 3 px taller (143 against 140), and a level is framed from the bar it opens under. With `margin: -1.5px` (the builder's mend) the
  sky came back but the level's plate stood a pixel off (the name's line 19 px against 19.33); the bar measured in the page: 139.633
  against 140.333 with the margin tuned to 18.62. The mend kept: the name keeps the bold 16 px name's own box, its words unseen, and its
  letters are drawn over it (`.me[data-lt]`, `.me svg.lt` in the order 102 section): the bar is 140.333 px as on origin/main, by the
  font's own line at any ratio. The walk after it: 72 of 72 byte-identical with origin/main's (`walk-final4.txt`).
- **The links on a phone at a ratio under 3** (the builder's doubt, photographed: `n-main-412x915@2.625/card.png` against
  `n-final3-412x915@2.625/card.png`, the same at 414 x 896 at 2): GitHub took a row of its own and the bar a row more. Now where the
  lettered links would not keep one row they are shown in the system font as before order 102 (`fitLinks` in `render/lettering.ts`,
  `.apps.plain` in `styles.css`; the bar's model does the same, `render/barmodel.ts`). At 390 x 844 at 3 they stay in the letters in one
  row; at 412 and 414 the system font, one row, the bar as on origin/main; at 360 x 800 at 3 two by two in the letters, as meant
  (pictures `n-main-*`, `n-final4-*`). On a desktop the bar is 50 px, as on origin/main.
- After both (review.sh on fbe2276): the viking suite 988 pass, 0 fail; pixelkit, maze and the others pass; the first script 58,440
  bytes gzipped; the front page 28 of 28; exit 0 ten times; links.ts 235 of 235 as named; no headless Firefox left.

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
  412 px and 2.625 they need about 400 px of 380 and should wrap to two rows (computed, not photographed; the bar model is at 3). The
  lead: photographed, they did; mended by `fitLinks` (section 5, the lead's part): there they are in the system font.
- Doubt (`render/lettering.ts`, `render/barmodel.ts`): the site's name is at the numbers' size (capitals 14 px on an iPhone) rather than
  the buttons', for its weight beside the bold 16 px it replaces; upright over a card the bar is 3 px taller for it (143 px against 140),
  and the bar's model still counts that row at the system font's line, 3 px short there. Mend, if wanted: `.me svg.lt { margin: -1.5px 0 }`
  in the order 102 section (found after the measures had started; not done, so the measures are of the code as committed).
  The lead: it moved every level's view in order 51's walk; mended by the name keeping its own box (section 5, the lead's part).
- Found, not fixed (`render/letters.ts`, `KERN`): "Vikingfjorden" in the face shows a gap between f and j (no pair for them); a pair would
  change every board and bubble with "fj".
- Found, not fixed (the pictures): two pictures of the same address (`before-iphone/play.png`, `b1-iphone/play.png`) differ in the
  clouds; the sky's drift is not the same from run to run, so a byte check of a level's picture can fail with nothing changed.
  The lead: order 51's walk does not drift (origin/main's this morning byte-identical to order 101's), so these two differ for another
  reason, not found.
- Doubt (order 51's walk, `o102/work/walk-final.txt`): 4 Akershus frames (`c242`, `c264`) a few pixels lower than order 101's walk of
  the same code; most likely the session, as the clouds are, but only origin/main's walk in the same hour can say (command in 5).
  The lead: not the session; the branch's taller bar (section 5, the lead's part).
- Departure (`main.ts`): order 91's lines that lettered the bar's numbers moved into `letterPage` with the new ones (59 bytes out of the
  first script); the same elements, lettered at the same moment.
- Departure (the lead, `styles.css`, `render/lettering.ts`, `render/barmodel.ts`): the site's name keeps the system font's box under its
  letters, and on a phone where the lettered links would take two rows they are the system font's. So on a Pixel or an iPhone 11 the
  page is not one hand in its links (found, not fixed: a smaller cell would be under the least size).

## 10. The branch and commits

`hand`: e42426c (the order, the lead's), aa1f14e (the count before), fea9510 (the labels in the letters), 7b6bb02 (#347), 0a2e281
(ADR 0084 and the docs), 59daa9f, 25aa1e7 and d1a917f (this file and `aspects.md`); the lead's: fbe2276 (the name's box, the links
under a ratio of 3) and this file's last commit.
