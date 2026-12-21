# Order 115, item 0: what is still rough

Measured on origin/main 89e8ee9 (order 114 merged), its viking build served on 5186 (`~/.cache/claude-scratch-larshansen/o115/main-dist`,
first script 58,458 bytes gzipped). Pictures by `tools/shots.ts` (`bin/item0.sh`, the places in `work/item0.tsv`): the iPhone upright
(`--phone=iphone`, 390 x 844 at 3), on its side (`--phone=iphone-side`) and a desktop (1280 x 800), under
`~/.cache/claude-scratch-larshansen/o115/shots/before-{iphone,iphone-side,desk}/`; the crops and rows under `look/` (4x to 5x where small).
The bar's numbers by `bin/probe.ts` with `bin/measure.js` (the page in a phone's headless Firefox, as `tools/links.ts` opens it; each
place of `work/probe.tsv` measured in the page: the tick at its largest, each link's target by `elementFromPoint` at every CSS pixel,
what of the site's links is in the accessibility tree, the run's rows): `work/probe-before.jsonl` (390 x 844) and
`work/probe-before-side.jsonl` (844 x 390). The tells' sizes by `render/tells.test.ts` (each tell's least change in pixels).

| Issue, item | What was seen | Picture | Verdict |
|---|---|---|---|
| #266.1 a beat cut short | Pressed at step 8 (`press=8`, `lost-cut-07` to `-12`): frame 7 him lying on the quay, frame 8 the flag in full light. The full beat (`lost-full-21`, `-22`, `-26`) darkens, cuts under the dark and lifts | `look/b-lost.png` | **Still holds** |
| #266.2 the "!" over a boss | Through the troll's held second the "!" is its first frame for 60 steps: a red stub 3 px wide, 1 to 2 tall (`wake-troll-003`, `-012`, `-030`); it springs only after the hold | `look/b-bang.png` (4x) | **Still holds** |
| #266.3 the troll's boulder on its side | Through the plate (`wake-troll-030`, `-059`, iPhone on its side) the boulder's drawing stands at the view's right edge; its body 4 art px in, its drawing 2 (the framing's numbers at 423 px across: him 20 px in, strictly his room); in play (`-070`) the view moves and it is inside | `look/b-trollside.png`, `look/b-trollside2.png` (4x) | **Still holds** (body 4 px in, not 8 as #266 says: the order 95 framing keeps him first) |
| #266.4 the plough upright | Shown at frames 0 to 35, the camera eases back; at frame 59 and 60 he is about 5 CSS px from the left edge and still moving; by 75 he is 40 px in | `look/b-plough.png` | **Still holds** |
| #286.1 a count's tick | At its largest (1.35, `coin-0`) the skilling's left edge stands 1.6 CSS px over the lives' box (390 x 844; on its side 0.4 short of it); the coin covers the right of the "3" in the picture. The gold on the map: 0.1 px over | `look/b-coin.png` (5x); `probe-before*.jsonl` | **Still holds** |
| #286.2 the site's links over a card upright | Over a level's card and the opening card at 390 x 844 the links answer 81.7, 82.3, 81.8 and 89.9 % of their targets (Gamle Oslo, QR-verkstedet, Jernhaugen, GitHub); the rest is answered by the rune slots (`li`) and their runes (`svg`) under the targets' bottom. On its side 99 to 100 % | `probe-before.jsonl` (`card-level`, `card-story`) | **Still holds** (a little worse than order 85's 84 to 85 %: the census counts the target as `--what=targets` does, this probe every pixel of the box) |
| #286.3 the empty rune's glyph | `#454a66` on the well `#151723`: 2.06 to 1 | `look/b-coin.png` (top row, the runes) | **Still holds** |
| #286.4 the phone's map and a screen reader | On the map at 390 x 844 and 844 x 390 the four links are `display: none` (folded with `.apps`): none in the accessibility tree, no skip link, the nav "Destinations" out of the tree; over the opening card they are in | `probe-before*.jsonl` (`map-first`, `map-gold`) | **Still holds** |
| #168 the track rat's tell | `tells.test.ts`: its least change 11 pixels with motion (its stones blink off every other fifth of a second and its snout sniffs down to three rows), 18 with reduced motion; the salmon's water 16, the Angry Boy 18, the others 12 to 98 | `shots/before-tells-*/rat-*` | **Still holds** |
| #164 the diving salmon | Stomped from the log (`salmon-dive-10`, `-14`): its natural self goes under nose first, cut at the water's top, but its outline's rim (the calm pale and the dark line) shows a row or two on the water | `look/b-salmon2.png` (6x) | **Partly holds** (the rim only, as #164 says) |
| #145 the run's row break upright | In a level upright the run's rows (the runes; the clock, hearts, lives, skilling and pause) stand 8 CSS px apart by their boxes, the break between them an empty flex line with a row gap each side (`.run::before`, `gap: 6px 8px` under 480 px) | `probe-before.jsonl` (`level-mid`: `run`) | **Still holds** |

Nothing was already mended by a later round.
