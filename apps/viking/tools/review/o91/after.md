# Order 91: after

The branch `letters` from origin/main at 51c91d9. The face and its test in 5171fc2, every word set in it in c888bf5, the docs and this
review after. Pictures, scripts and logs: `~/.cache/claude-scratch-larshansen/o91/` (`shots/`, `bin/`, `work/`). Before: `before.md`.

## 1. What was done

- **The typeface (priority 1): done.** `src/render/letters.ts`, 115 glyphs as bits (two base-64 digits a column; 1,164 characters
  for all of it; 8.5 kB of source with its comments). Upper and lower case, Æ Ø Å æ ø å, the digits one width, the punctuation, arrows,
  ¤ and the accented letters the game writes. Capitals seven pixels, x-height five, descenders two, accents two over a capital: an
  eleven-row box. One-pixel stroke, proportional, a pixel between letters, three for a space, 29 kerned pairs. The outline variant
  (a glyph pixel round every letter: `paint`'s `edge`, `edgePath`) is in the face and its test, and unused: every word in the world
  stands on a plate, and the pad draws the ink line round its words from the same rows itself. The test (`src/render/letters.test.ts`,
  9 cases) holds the baselines, the box, no twin glyphs, the
  letters a reader could confuse apart by three pixels or more and by a named mark, the digits' one width, the kerned pairs never
  touching, and every character the game can draw having a glyph (87 different characters in every string of both languages, every
  level, the map, the page's own; the face has 115). The specimen: `bun tools/letters.ts <dir>`.
- **The world's words (priority 2 and 3): done.** The place's name and its line, signs' boards, the map's boards and banner, speech
  bubbles and fights' shouts, the hint's frame, a boss's plate (`alive/moments.ts`), the encore's talk. All on plates in the bar's hand.
- **The bar's numbers and the pad's words (priority 4): done.** The clock, the best time, lives, skilling and gold; the pad's four
  words as written ("Jump", "Dash", "Go in", "Shield", in both languages), not in capitals.
- **The cards (priority 5): done for titles and buttons.** The first card, a level's card, the pause and its five buttons, "How it ran"
  (title, Copy, Back), broken, clear. Their paragraphs stay in the system font, decided after measuring (part 3).
- **`?type=system` (priority 6): done.** The five screens are byte-identical to origin/main's build (part 5).
- **Not done:** the loading board (up before the letters exist), the help line under the game on a desktop, the map's "Feel" button,
  the site's header: still system font, named in ADR 0073.

## 2. The face and its sizes

A glyph pixel is a whole number of device pixels (painted as whole rectangles, copied at rounded device pixels; never smoothed). The
rule: the least whole number whose capital is at least the bar's numbers' (11.66 CSS px) and the kit's bubble size. Against the art's
pixel k:

| Screen | Art pixel k (device px) | Words: glyph px, capital, x-height (CSS px) | Names: glyph px, capital | Bubble plate tall | Bar's numbers | Cards' titles | Buttons |
|---|---|---|---|---|---|---|---|
| iPhone 390 x 844 at 3 | 5 | 5 (= k), 11.67, 8.33 | 8, 18.67 | 23.33 | 6, 14 | 7, 16.33 | 5, 11.67 |
| iPhone on its side 844 x 390 at 3 | 6 | 5 (0.83 k), 11.67, 8.33 | 8, 18.67 | 23.33 | 6, 14 | 7, 16.33 | 5, 11.67 |
| Android 360 x 800 at 3, and on its side | 5 | 5 (= k), 11.67, 8.33 | 8, 18.67 | 23.33 | 6, 14 | 7, 16.33 | 5, 11.67 |
| Pixel 412 x 915 at 2.625, and on its side | 5 | 5 (= k), 13.33, 9.52 | 8, 21.33 | 26.67 | 5, 13.33 | 7, 18.67 | 5, 13.33 |
| Small phone on its side 667 x 375 at 2 | 3 | 4 (1.33 k), 14, 10 | 6, 21 | 28 | 4, 14 | 6, 21 | 4, 14 |
| Desktop 1280 x 800 at 1 | 4 | 2 (0.5 k), 14, 10 | 3, 21 (a boss's 4, 28) | 28 | 2, 14 | 3, 21 | 2, 14 |
| Desktop 1920 x 1080 at 1 | 5 | 3 (0.6 k), 21, 15 | 5, 35 | 42 | 2, 14 | 3, 21 | 2, 14 |

On every phone at 3 and at 2.625 the words' glyph pixel is the art pixel or (on the iPhone's side, where the art is 6) a little under
it. On the small phone at 2 it is larger than the art (readable first), and its boards are 13 art pixels tall, not 10. On a desktop
it is half the art pixel or a little more: the art there is larger than a phone's, the words the same size in CSS px.

The specimen: `~/.cache/claude-scratch-larshansen/o91/shots/letters-specimen.png` (every glyph at four device pixels on the box's
guides, all at one and two, the confusable letters side by side, both pangrams on a bubble's and a name's plates at one, two and four).

## 3. Readability, each kind of word, before and after (iPhone upright)

| Kind | Before: capital, x-height (CSS px), stroke | After: capital, x-height, stroke | Contrast before, after (worst) |
|---|---|---|---|
| A bubble's line, a shout, the talk | 8.75, 6.6, about 1.3 smoothed | 11.67, 8.33, 5 device px (1.67) | 15.8, 17.2 |
| A board's words | 8.0, 6.0, about 1.2 | 11.67, 8.33, 5 device px | 5.3, 5.3 (on the lit top) |
| The place's name | 13.9, 10.4, about 2.2 | 18.67, 13.33, 8 device px (2.67) | 7.7, 17.6 |
| The line under it | 8.75, 6.6, about 1.0 | 11.67, 8.33, 5 device px | 6.4, 9.3 |
| A boss's name | 17.5, 13.1, about 2.8 | 18.67, 13.33, 8 device px | 9.6, 13.1 (over the plate's lit row) |
| A boss's line, in its glamour | 9.5, 7.1, about 1.4 | 11.67, 8.33, 5 device px | **2.8**, 5.2 |
| The bar's numbers | 11.66, 8.75, about 2.3 (bold) | 14, 10, 6 device px (2) | order 85's 6.1 or more, the same colours |
| A card's title | 13.1, 9.8, about 2.5 | 16.33, 11.67, 7 device px | the same colours |
| A card's button | 10.2, 7.7, about 1.5 | 11.67, 8.33, 5 device px | the same colours |
| The pad's words | 15 or 10 (order 87's capitals) | 21 or 14 (capitals; lower case 15 or 10) | 14.9, 14.9 |

No word in the world is under the bar's numbers' capital, on any screen in part 2. The contrasts after are held by
`render/contrast.test.ts` ("every word in the game's own letters reads on its plate"); the plates are opaque now.

**The cards' paragraphs: kept in the system font.** Measured: a paragraph at 14 px (capitals 10.2) sets about 42 characters in a
300 px line (DejaVu Sans, the Pi's; the story card's own text); the letters at the phone's cell (capitals 11.67) about 43. So neither
size nor length decides. What does: a paragraph is the browser's text, wrapped to the card and to a reader's own text size, selected,
copied and searched, with the clear card's small icons in its lines; in the letters each would be a picture broken into lines by code.
And a one-pixel face reads well in a label and less well in running text, a judgement I did not measure. ADR 0073, part 8.

## 4. Measures

(Filled in as each finished; the logs are in `~/.cache/claude-scratch-larshansen/o91/work/`.)

- **The viking suite:** 905 pass, 0 fail, 290.5 s; with `REACH=classic` 905 pass, 0 fail, 301.6 s. origin/main's in the same
  quarter hour, the same machine, in turn: 892 pass, 0 fail, 289.0 s. So +1.5 s (allowed +15). The 13 new tests: the face's 9, the
  lettered boss plate (`moments.test.ts`), the pad's words in the face (2, `pad.test.ts`), the letters' contrast (`contrast.test.ts`).
  (`work/suite-3.txt` and `timing/times.txt`.)
- **tsc** from the root on each of apps/viking, apps/landing, apps/iron-maze, packages/pixelkit, packages/maze: no output, clean.
- **Run files, byte for byte** against order 90's (origin/main's play code is order 90's): classic 17 of 17, snappy 17 of 17,
  snappy's own routes 17 of 17 the same md5. The maze's runs the same but the line naming the ghosts' file; the ghosts the same
  (07b7a1800948), and origin/main's replayed on the branch end in the finish (`work/runfiles.txt`, `runs/`).
- **The front page:** 28 of 28 pictures byte-identical to the references (`work/front.txt`).
- **`hear.ts --check`:** exit 0, none at -1 dBFS or over.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, the iPhone upright; origin/main's build and the
  final one, `walk/main`, `walk/branch`): all 380 pictures differ, all for words. Every one in the bar (its numbers) and the pad (its
  words); 368 in the band of the place's name plate (the arrival's plate is up at step 1); 136 elsewhere, from 6 to 21,351 pixels,
  each a board or a bubble: their words and their widths (a board as wide as its words; one now reaches into a picture's edge at
  Ekeberg, one's corner mark moves at Slottet). Looked at: the twelve smallest, the four largest and six drawn at random
  (`work/walkparts.txt`, `bin/walkparts.py`, `work/walksmall.png`, `work/walksample.png`). The census of what lies over a target
  is the suite's (`game/frame.test.ts`, with the walk's model measuring the letters): green, no new exception there.
- **The root build** (`bun run build`): exit 0. **The other packages' tests:** landing 18 pass, qr 23, the maze 269, the kit 218;
  0 fail in each.
- **for-lars's new addresses** (`tools/links.ts`, 54 to 59): 6 of 6 came up as named; the page's form 152 addresses, 0 faults.
- **The kit's tests:** 218 pass, 0 fail. tsc clean in the kit.
- **The first script** (`index-*.js` of the final build, GNU gzip, default level): 59,015 bytes, from 58,585 (+430; budget 59,300). What it gained: the
  kit's hook (`hand` and its branches in `text.ts`), `Board.h`, `typed` and `letterPage` in `main.ts`, the bar's numbers' hiding rule.
  The face and its hand are not in it.
- **The other chunks** (GNU gzip): feel 94,090 to 97,997 (+3,907: the face, 115 glyphs and its painter, and the hand: sizes, plates,
  stamps, the page's words); the encore's 22,241 to 22,405 (+164: the talk panel's plate and lines); the pad's 5,257 to 5,470 (+213: it
  imports the face to draw its words); the stylesheet 6,152 to 6,223 (+71); the map's 9,771 to 9,785 (+14: boards' height); every other
  chunk within 6 bytes (their hashes changed).
- **Frame time on the Pi** (`?debug&perf`, the frame drawn fifty times, headless Firefox's software renderer, order 86's 85 places on
  the iPhone upright; origin/main's build and the final one in turn twice, 09:14 to 09:25, nothing else running): the average over
  the 85, before 25.99 and 26.36 ms, after 26.16 and 24.99; the two runs' mean 26.17 before, 25.57 after (-2.3 %), the median of the
  85 differences -0.5 ms. The ten heaviest places (Nordmarka's five, Langkaia's start, Gamle Oslo's two, Østensjøvannet's two) 47.34
  before, 46.03 after (-2.8 %). Within the Pi's spread between runs, and not slower: the same rectangles a frame, 4 to 9 more copies of
  a canvas (each line on the screen is one copy of its stamp, where the system font drew it as text). `work/perf-*-iphone.tsv`.
- **Where the letters load, and no flash:** in feel's file, which the first scene already waits for (ADR 0053). `typed` in `main.ts`
  puts them on as it arrives, before `woken()`, so no scene is drawn in the system font first. The bar's numbers are in the first
  script's HTML, so they are hidden (`html:not(.typed)`) until the letters are on or known to be off. The cards are set when feel's
  file comes; the opening card is not shown before then.

## 5. Pictures

Under `~/.cache/claude-scratch-larshansen/o91/shots/`, taken with `tools/shots.ts`'s phones (`--phone=`) from origin/main's build
(port 5184) and the branch's (5185), stepped by the debug harness:
- `before-iphone/`, `after-iphone/`: the first card, Langkaia's start with its plate, a sign (`langkaia-sign`), Akerselva's bubbles, a
  fight's shout and the troll's plate, the pause card, the map, the encore, "How it ran", the broken card, a level's clear card.
- `before-desktop/`, `after-desktop/` (1280 x 800), `before-pixel-side/`, `after-pixel-side/`, `before-android-side/`,
  `after-android-side/`: the same eight.
- `starts-before/`, `starts-after/`: every level's start upright, 16 and the encore.
- `system-before/`, `system-after/`: the five screens with `?type=system` on the branch and without on origin/main: all five
  byte-identical (md5).
- `sheets/`: before over after. `iphone-1.png` (first card, Langkaia, Akerselva, the map, the encore), `iphone-2.png` ("How it ran",
  broken, clear, a shout), `iphone-3.png` (the troll's plate, broken, a sign, bubbles, pause), `plate.png`, `starts-1.png`,
  `starts-2.png`, `pixel-side.png`, `android-side.png`, `desktop-langkaia-sign.png`, `desktop-fight-plate.png`.

The first five to look at: `sheets/iphone-3.png`, `sheets/iphone-1.png`, `sheets/starts-2.png`, `sheets/pixel-side.png`,
`letters-specimen.png`.

What I saw, pair by pair: every word reads at the phone's size in the pictures (which are CSS pixels, a device pixel a third of a
picture's: they show size, not crispness). The bubbles are about a third wider than before and no line wraps worse; Akerselva's long
line sets on one line on the Pixel's side where it was one before too. The broken card's two buttons now sit side by side (the letters
are narrower than the bold system font). The names' plates are opaque and larger; at night (Gamlebyen, Gamle Oslo, Nordmarka) they now
stand clear of the sky where the old 0.74 plate was lost in it. Lighter than before: the bar's numbers (a one-pixel stroke at 2 CSS
px against a bold font's 2.3, smoothed), and on a desktop every word (a two-device-pixel stroke).

## 6. Undo, a line each

- Every word back to the system font: in `main.ts`'s `typed`, drop `m?.letter(SYSTEM_TYPE)` and `letterPage(m)` (the kit's hook is then
  never set; `Board.h` stays 10). `?type=system` does the same for one visit.
- The pad's words: `FACE` false in `render/pad.ts` (order 87's capitals).
- The bar's numbers' hiding: the `html:not(.typed)` rule at the end of `styles.css`.
- The face: `render/letters.ts` and its test; the hand: `render/lettering.ts`; both leave feel's chunk with the regex in
  `vite.config.ts`.
- The kit: the `hand` hook in `packages/pixelkit/src/text.ts` and `h` in `props.ts`'s `signBoard` (opt-in; nothing else uses them).
- The tests that measure the letters: `framewalk.ts`'s `LETTERS` (`TYPE=system`), and the order 91 cases in `contrast.test.ts`,
  `moments.test.ts`, `pad.test.ts`, `answers.test.ts` (`NAMED_UNDER`, `LARGER`).

## 7. Departures, doubts, found and not fixed

- Bubbles keep the speech role's white (#fff), not order 85's cream, and the names' plates the role's dark (#141622): ADR 0039's role
  code holds (`render/lettering.ts`, `COLOURS`).
- On a small phone on its side at 2 the letters are larger than the art (4 against 3): boards there are 13 art pixels tall and three
  birds rest under a board's edge (`alive/answers.test.ts`, `NAMED_UNDER`: Ekeberg, Akerselva, Bjørvika).
- A bubble is 14 glyph pixels tall: an accented capital's mark (Å, Ø's slash, É) stands right under the plate's top edge, no pixel
  between (`PLATE` in `render/lettering.ts`); 15 put Gamlebyen's wake under a button on that small phone.
- On a desktop every word, the bar's numbers too, is lighter than the bold system font it replaces (a two-device-pixel stroke at half
  the art pixel), though as tall or taller (`cellOf`, `pageCellOf`).
- The broken card, if the page breaks before feel's file has come, shows its title and buttons in the system font and changes when
  the file comes (`letterPage` in `main.ts`). Every other card comes after feel's file.
- The page's words are inline SVG placed by the browser's layout: a word's left edge may fall on a fraction of a device pixel, where
  `crispEdges` rounds each glyph pixel by itself (`letterEl` in `render/lettering.ts`). Not seen in the pictures, which are CSS
  pixels.
- The broken card's two buttons now stand side by side where they were stacked (the letters are narrower than the bold font).
- The hint's frame (a glyph pixel of cyan round a bubble's plate, `hintFrame`) is not in any picture: no touch screen shows the hint,
  and the desktop pictures did not stand him at a door.
- Still in the system font: the loading board, the help line on a desktop, the map's "Feel" button, the site's header, the cards'
  paragraphs (ADR 0073, 8).
- Nobody has read the letters on a phone. The pictures show size at arm's length, not crispness.
- Found, not fixed: the scratch shooter (`o91/bin/shoot.ts`, outside the repo) twice crashed Bun after writing its picture on a
  batch's first run; run again, it was fine.
- Found, not fixed: the scratch measure batch (`o91/bin/measures.sh`, copied from order 90's) kills its previews by the `$!` of a
  `setsid` subshell, which leaves the `vite preview` itself running; I stopped them (5186, 5187) by their own PIDs.
