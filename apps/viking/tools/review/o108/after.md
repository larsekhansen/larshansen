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

