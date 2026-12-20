# Order 108: after

Branch `way-in` from origin/main 5c8594b. The way in is `apps/viking/src/render/wayin.ts` (ADR 0090). Pictures by stepping the build
(`tools/shots.ts` at the repo's root, a fresh profile each: a first visit every time), under
`~/.cache/claude-scratch-larshansen/o108/shots/after/`; the scripts in `o108/bin/` (`beatpics.sh`, `before-pics.sh`, `measures108.sh`).

## 0. The way in, measured again

A first visit (`?from=oslo`, nothing stored) is unchanged: it opens in Langkaia (see `before.md`). Its eleven pictures, a second apart,
are byte-identical before and after (`shots/after/iphone/first-NN.png`). The story's way in is met the first time he comes to the map:

| | upright 390 x 844 (and 360 x 640) | on its side 844 x 390 | desktop 1280 x 800 |
|---|---|---|---|
| before: presses to control | 1 (the card) | 1 | 1 |
| after: presses to control | 0 (left alone: 1,256 steps, 20.9 s in English, 1,172, 19.5 s, in Norwegian); a press a beat (5); or Skip / Esc (1), then 24 steps of fade | the same | the same |
| presses to the first jump in Langkaia, after control | 3 (right 12 steps to the station's door, up, then the door walk's 24 steps, the jump), as before | 3 | 3 |
| his height at control, CSS px, before | 23.3 | 28.0 | 56.0 |
| after, as the view starts on him | 64 (x 2.74) | 64 (x 2.29) | 70 (x 1.25) |
| after, at the map's own framing (60 steps, 1 s, later) | 23.3 | 28.0 | 56.0 |

What is on screen in the first ten seconds left alone, upright (`shots/after-map-ten.png`; before: `shots/before-map-ten.png`, the card all
ten): 0 s the night (the first beat fades up over 10 steps; the picture tool calls that frame BLANK); 1 to 2 s the title over Oslo at
night; 3 to 6 s the Peace Prize line over Rådhuset lit; 7 to 10 s the Loki line over his poster, his pay falling to him.

What sounds: nothing until the first press (no page may start sound unasked). The first press of the way in starts the theme: a tap or a
click by itself (its `pointerdown` reaches the synth's listener), a key through a key of no name dispatched in the same press (the way in
keeps its keys from the game, as the card did, and before this no key of the card's ever started the sound). The theme then plays under
the story and on into the map without a seam (the same scene, the same piece). Sound off stays off (the kit's `unlock` leaves it off).
Esc does not start it (Chrome does not count Esc as a person's press) and nor does a pad. No beat has a sound of its own.

## 1. The beats

Each a second in, `?debug&untold&beat=N#kart`, upright, on its side, on a desktop and at 360 x 640, in both languages:
`shots/after/{iphone,iphone-side,desk,360x640}-{en,nb}/beat-N.png`. Left alone a beat stands `100 + 12 x words` steps.

| Beat | Picture (all the game's own drawing but his card) | Words (English) | Stands, en / nb |
|---|---|---|---|
| 0 | Oslo at night: the line map's skylines of Akershus, Rådhuset and the Opera with the Barcode (Holmenkollen, Slottet where wide), half their windows lit, stars | Oslo, glammed | 2.1 s / 2.1 s |
| 1 | the same, Rådhuset lit, every window, the rest dimmer | Reports say Donald Trump did not get the Peace Prize, and took it badly. | 4.5 / 4.1 |
| 2 | Loki's poster on its stand (`alive/invasion.ts`) in a magenta pool, gold coins falling to it | He paid Loki to make Oslo sorry. Loki took the money and did it his own way: | 5.1 / 5.3 |
| 3 | the skylines outlined in the Invaders' neon, drops of pink and blue falling, two mirror balls, the flamingo, a rat and a pigeon in shades (glammed) | his Neon Invaders have put an 80s glamour on the whole city. | 4.1 / 3.5 |
| 4 | him standing on the quay in a pool of lamp light, his T-bane card in his hand (3 x 2 pixels, the one thing drawn new), the neon dimmed behind; "To the line" under the words | A viking with a T-bane card is all that stands between Oslo and eternal hair spray. | 4.9 / 4.3 |
| 5 (`beat=5`) | the moment of control: the map, close on him, the night drawn in round him; `beat=5&steps=20` a third of the way out | | |

The words are the title and the four lines of `STORY.opening`, broken into rows where the screen needs and never changed
(`render/wayin.test.ts`). The words at the size of a place's name on its plate (upright at a ratio of 3, a capital 7 glyph pixels of 8 device pixels: about 19 CSS px), the
title half again; nothing is cut at 360 x 640, and every line is inside the safe area (the way in's padding is the bar, a notch and the
home bar). On a phone upright and on its side the picture is close (two of the world's pixels a pixel) where the room allows; at 360 x
640 (the site's links two rows tall over it) and on a desktop it is at the world's scale. The man who paid is never drawn. New words:
"Skip" / "Hopp over"; the last beat's button is the story's own "To the line" / "Til linja".

## 2. Sound from the first press

As above. Not heard: the Pi plays nothing. `hear.ts --check` is in the measures.

## 3. Him, in the frame

As he takes control the page's canvases are scaled about him (CSS `scale`, which the kit's per-layer `transform` leaves alone) and
ease to 1 over 60 steps (a cubic ease out), the night drawn in round him for the same second; the map's camera and framing in play are
not touched. With reduced motion: no easing view. While the way in is up the page does not rest (`render/light.ts`): its fades, drops
and the ease are drawn every frame, not at the idle map's 15 a second.

## 4. Seen by Lars

`for-lars.md`, "The way in (108)": the whole way in, beats 0, 2, 3 and 4, and the moment of control, and what to judge. The addresses are
`?debug&untold&beat=N#kart` (`links.ts` knows `beat`).

## Access

- Keys: Enter, Space and any other key go on; Esc passes it; Tab reaches Skip and "To the line", Enter or Space presses them. The game
  gets none of them.
- Touch and a mouse: a tap anywhere goes on; Skip passes it; the click never reaches the map (it would walk him there).
- A game pad: A or Start goes on, B or Select passes it. Its stick still moves him under the way in, as under the card.
- A screen reader: a dialog labelled with the title and described by every line of the story at once, focused as it opens; Skip and
  "To the line" are buttons in it.
- Reduced motion: the same beats and pictures with nothing moving (no drops, coins, twinkling or turning mirror balls, no fades, no
  easing view): `shots/after/*/reduced-3.png`.

## The measures

All from `o108/bin/measures108.sh` on c6c5ebe (the code as final; later commits are docs), 07:02 to 09:33 on 20 December, its log
`o108/work/measures.log`. Every measure finished.

- **Tests.** The viking suite: 1,025 pass, 0 fail (origin/main 1,020; the five new are `render/wayin.test.ts`), and 1,025 pass, 0
  fail with `REACH=classic`; the classic proofs 32 pass, 0 fail. `apps/landing` 18, `apps/qr` 23, `packages/maze` 269,
  `packages/pixelkit` 226 (and 226 with `REACH=classic`), all pass, none fail. After item 1's commit the suite was 1,025 pass, 0 fail.
- **tsc.** 0 lines in each of the seven apps and packages. At the root `bunx tsc --noEmit` prints its help (144 lines, no project
  there), the same at origin/main.
- **Build.** `bun run build` at the root: exit 0. The first script **58,492 bytes** gzipped by the root build (origin/main's 58,492)
  and **58,492** by the app's own build; at most 58,500. Nothing moved into or out of it: the way in is in feel's chunk (+3.4 kB
  gzipped, 112.5 to 115.8 kB), the line map's skylines come by `import()` from their own chunk.
- **`hear.ts --check`:** passes, none at -1 dBFS or over (the loudest, the encore's tune with its effects, -1.1 dB).
- **The front page:** 28 of 28 byte-identical; `apps/landing` and `packages/pixelkit` untouched.
- **The run files and the maze:** all 51 run files byte-identical with order 107's (17 classic, 17 snappy, 17 snappy on its own
  routes); the maze's ghosts identical (07b7a1800948); the maze's runs differ only in the line naming where the ghosts were written.
- **Order 51's walk:** 380 of 380 pictures byte-identical between origin/main's build and the branch's (it runs with `told`).
- **The mirrored walk:** 33 pass, 1 fail (Korketrekkeren's known gap), as order 107's.
- **links.ts:** the whole list in one run, 254 of 255 as named (38 min). The one that failed was the new moment-of-control address
  (`beat=5` without `steps`): a live page eases out in a second and the way in was gone when the checker looked. Its address now holds
  it (`&steps=0`), and that address alone, rerun against the same build, came up as named (`o108/links-163/`). The whole list was not
  rerun after that one change to the page.
- **Suite time:** origin/main 341.2 s, the branch 336.0 s (and 348.0 s with `REACH=classic`), in the same hour: no slower.

## Undo

- `render/feel.ts`: `opening` back to `openingCard` (git before order 108), the three `wayIn()` calls out; `render/wayin.ts` and its test
  out; `vite.config.ts` without `render\/wayin`.
- `styles.css`: the `.wayin` rules out; the `.card.story` rules back, and `:has(.story)` back to `:has(.card.story)`.
- `render/light.ts`: `telling` out. `alive/invasion.ts` and `levels/kartArt.ts`: the four `export`s off (nothing else changed there).
- The tests: the contrast test's and the bar model's opening-card rows back, `frame.test.ts`'s opening card back.
- `tools/links.ts`: `beat` and `.wayin` out. The docs: ADR 0090 and its row, the notes in 0050, 0073 and 0043, the sections in
  HANDOVER and for-lars, the lines in start-here, roadmap and lessons.

## Departures and doubts

- **A first visit opens in Langkaia** (not on the map, as the order supposed): the way in replaces the card where the card was, at the
  first arrival on the map. The first ten seconds of a first visit are unchanged. Whether the story should come first is asked of Lars.
- **Loki is his poster, not his glam figure**: before the encore he is seen no nearer (ADR 0052, `alive/invasion.ts`).
- **No beat has a sound of its own**; the order allowed one, none seemed needed.
- **A pad's stick moves him under the way in**, as under the card. Esc and a pad cannot start the sound (browsers).
- **Not seen by a person**: the pace, the fades, the ease and the sound are pictured and measured only. The ease and the vignette at a
  screen's real frame rate are judged by eye only on a phone.
- **The order's "press to begin"** label was not needed: the last beat shows the story's own "To the line".
