# Order 122: before (item 0, where the time goes)

Measured 23 December 2026 on the Pi, origin/main `4734511` (order 121 merged), its own build (`o122/main-dist`, first script 53,212
bytes gzipped), nothing else heavy running (the deploy of order 121 had finished). Scratch: `~/.cache/claude-scratch-larshansen/o122/`.

## How it was measured

- **Frame time and draws**: `tools/glance/perf.ts` (`?debug&perf`: the frame drawn fifty times, rectangles, colours and copies counted)
  at order 121's 85 places (`work/places-390x844.tsv`), as an iPhone takes them upright (`--phone=iphone`) and the same 85 on its side
  (`--phone=iphone-side`), two passes of the same build (`perf-before1-*`, `perf-before2-*`), so the noise is known. Order 121's own
  side list was ten other places (the plough's fight and the heads, `work/places-side10.tsv`), so its "18.1 ms on its side" is that
  list's, not the 85's.
- **By drawer**: a scratch patch (`o122/bin/lapon.py` for `main.ts` and `debug.ts`, `bin/kitlap.patch` for the kit's `pass`; never
  committed) puts a lap at each drawer of `render` in `main.ts`; `?debug&perf` then adds each drawer's milliseconds a frame to its line.
  A lap runs from its name to the next, so the laps tile the frame and their sum is the whole (checked: within 0.1 ms at every place).
  The kit's `pass` is split into its own steps after a layer is drawn: the haze, the night's tint, the lights, the copy onto the
  layer's canvas. Built unminified (readable names for the perf line's busiest drawers), the first script's budget lifted for that build
  only. Run once at the ten heaviest places upright and the five heaviest on its side (`perf-lapdev0-*`), and once minified at all 85
  (`perf-lap0-*`).
- What it does not see: the browser's compositing of the nine canvases (not in the page's frame), and play's own motion (the perf
  frame is the same frame fifty times, so nothing that changes from frame to frame is tested by it; every cut below is one that is the
  same work whether the frame changed or not).

## The noise

Two passes of origin/main's build, the 85 places: upright the mean 27.58 and 27.59 ms, a place's change median 1.7 %, at most 6.2 %; on
its side 24.74 and 26.36 ms (the second pass slower all through), median 6.6 %, at most 14.6 %. The ten heaviest upright 49.3 ms (order
121 had 48.5), on its side (the 85) 47.5 ms. A place that is first in a list is slower than it is (`langkaia-start-01`, first of the
85: 41.4 and 42.2 ms there, 31.8 ms sixth in a list of ten): its number is not the level's.

## Where the milliseconds go

**Upright** (ms a frame; the readable build with laps, one pass):

| drawer | nm-middle | nm-heavy3 | nm-heavy1 | nm-heavy2 | nm-start | øst-heavy3 | nab-middle | øst-heavy1 | øst-heavy2 | lk-start | mean |
|---|---|---|---|---|---|---|---|---|---|---|---|
| the night (`art.night`) | 51.8 | 50.4 | 27.1 | 26.4 | 19.9 | 0.0 | 0.3 | 0.0 | 0.0 | 0.0 | 17.6 |
| far 0.12 | 2.4 | 1.9 | 6.1 | 2.4 | 2.1 | 3.4 | 1.3 | 3.1 | 3.0 | 1.2 | 2.7 |
| far 0.2 | 0.8 | 0.8 | 0.7 | 0.8 | 0.4 | 0.7 | 0.8 | 0.4 | 0.4 | 0.9 | 0.7 |
| far 0.4 | 0.4 | 0.2 | 0.5 | 0.3 | 0.2 | 0.1 | 0.2 | 0.1 | 0.1 | 1.2 | 0.3 |
| mid-ground 0.6, 0.8 | 0.7 | 0.3 | 0.5 | 0.6 | 0.5 | 0.9 | 0.6 | 0.5 | 0.4 | 0.6 | 0.6 |
| near band | 0.7 | 0.6 | 0.5 | 0.6 | 0.6 | 0.6 | 0.3 | 0.5 | 0.4 | 0.4 | 0.5 |
| skirt | 0.0 | 0.1 | 0.9 | 0.6 | 0.0 | 1.0 | 0.9 | 0.8 | 0.9 | 1.0 | 0.6 |
| street backdrop (`art.back`) | 2.4 | 2.0 | 2.1 | 1.9 | 2.5 | 5.8 | 10.5 | 4.9 | 4.9 | 6.5 | 4.4 |
| lane (boards, water, tiles, under) | 2.3 | 2.0 | 2.5 | 2.4 | 2.6 | 2.5 | 3.1 | 2.2 | 2.2 | 2.8 | 2.5 |
| things | 2.0 | 2.0 | 2.0 | 2.0 | 2.3 | 3.5 | 1.8 | 2.8 | 2.9 | 2.4 | 2.4 |
| sky and clears (`beginLayers`) | 1.7 | 1.6 | 1.4 | 1.8 | 1.6 | 1.6 | 2.7 | 1.6 | 1.5 | 2.3 | 1.8 |
| tall sky | 1.6 | 1.1 | 1.2 | 1.3 | 1.2 | 1.9 | 1.1 | 1.5 | 1.5 | 1.2 | 1.4 |
| after dusk | 1.0 | 1.0 | 0.8 | 0.7 | 0.8 | 0.8 | 0.4 | 0.7 | 0.7 | 0.7 | 0.8 |
| words, overlay, him, fore | 2.3 | 2.1 | 2.5 | 2.5 | 2.7 | 2.5 | 2.4 | 2.0 | 2.0 | 3.3 | 2.4 |
| bar, flight, sparks, rest | 0.5 | 0.3 | 0.4 | 0.5 | 0.4 | 0.3 | 0.3 | 0.4 | 0.3 | 0.3 | 0.4 |
| pass: haze | 2.5 | 2.2 | 1.9 | 2.3 | 2.4 | 2.2 | 1.8 | 2.1 | 2.2 | 1.9 | 2.1 |
| pass: tint | 2.4 | 2.8 | 2.9 | 2.7 | 2.6 | 2.9 | 2.9 | 2.7 | 3.0 | 3.0 | 2.8 |
| pass: lights | 0.1 | 0.1 | 0.1 | 0.2 | 0.1 | 9.4 | 4.0 | 9.2 | 9.3 | 0.5 | 3.3 |
| pass: copy | 1.6 | 1.2 | 1.4 | 1.2 | 1.2 | 1.6 | 1.5 | 1.6 | 1.2 | 1.4 | 1.4 |
| **sum of laps** | 77.0 | 72.5 | 55.6 | 51.1 | 44.1 | 41.7 | 36.9 | 36.9 | 36.9 | 31.8 | 48.4 |
| **whole frame** | 77.0 | 72.5 | 55.6 | 51.1 | 44.1 | 41.7 | 36.9 | 36.9 | 36.9 | 31.8 | 48.5 |

**On its side** (ms a frame; the readable build with laps, one pass):

| drawer | nm-start | nm-heavy3 | nm-middle | nm-heavy1 | nm-heavy2 | mean |
|---|---|---|---|---|---|---|
| the night (`art.night`) | 40.7 | 39.6 | 39.2 | 22.7 | 21.9 | 32.8 |
| far 0.12 | 3.7 | 3.4 | 3.3 | 10.7 | 3.4 | 4.9 |
| far 0.2 | 1.0 | 1.2 | 1.3 | 1.3 | 1.3 | 1.2 |
| far 0.4 | 0.5 | 0.5 | 0.5 | 0.5 | 0.4 | 0.5 |
| mid-ground 0.6, 0.8 | 1.0 | 0.6 | 0.5 | 0.8 | 1.0 | 0.8 |
| near band | 0.5 | 0.3 | 0.2 | 0.4 | 0.3 | 0.4 |
| skirt | 0.0 | 0.0 | 0.0 | 1.2 | 1.2 | 0.5 |
| street backdrop (`art.back`) | 2.7 | 2.5 | 2.6 | 1.8 | 2.0 | 2.3 |
| lane (boards, water, tiles, under) | 3.0 | 2.0 | 2.0 | 2.5 | 2.5 | 2.4 |
| things | 2.2 | 1.5 | 1.6 | 1.9 | 1.9 | 1.8 |
| sky and clears (`beginLayers`) | 1.4 | 1.3 | 1.2 | 1.2 | 1.3 | 1.3 |
| tall sky | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 | 0.0 |
| after dusk | 1.0 | 0.9 | 0.9 | 0.8 | 0.7 | 0.8 |
| words, overlay, him, fore | 3.0 | 2.0 | 2.1 | 2.4 | 2.5 | 2.4 |
| bar, flight, sparks, rest | 0.6 | 0.3 | 0.4 | 0.4 | 0.4 | 0.4 |
| pass: haze | 1.6 | 1.4 | 1.7 | 1.5 | 1.2 | 1.5 |
| pass: tint | 1.9 | 1.9 | 1.9 | 2.0 | 1.9 | 1.9 |
| pass: lights | 0.2 | 0.2 | 0.1 | 0.2 | 0.1 | 0.2 |
| pass: copy | 1.0 | 0.7 | 0.7 | 0.6 | 1.0 | 0.8 |
| **sum of laps** | 65.9 | 60.2 | 60.0 | 53.1 | 45.0 | 56.8 |
| **whole frame** | 65.9 | 60.2 | 60.0 | 53.1 | 45.0 | 56.8 |

Over all 85 places upright (the minified build, `perf-lap0-iphone`), a frame of 27.6 ms on average: the kit's pass after each layer
(haze, tint, lights, copy) 5.6, the street's backdrop 3.1, the lane 3.0, the things 2.3, far 0.12 2.3, the night 2.1 (Nordmarka's alone),
the sky and the clears 1.8, the words and him 1.6, far 0.2 1.2, the tall sky 1.0; nothing else over 0.5.

Each drawer's heaviest place (upright): the night 50.2 ms (Nordmarka's middle), the pass 15.8 (Østensjøvannet, its lights: 9.3 of it),
the street's backdrop 11.9 (Gamle Oslo's middle: `brick` 1,490 and `archWindow` 1,140 rectangles), far 0.12 6.9 (Nordmarka's dawn:
`column` 1,646), the things 5.8 (Akershus's start), the lane 5.4 (Stortinget), far 0.2 4.1 (Ekeberg's start), the sky 3.9 (Rådhuset).

**What the night costs** (`render/night.ts` `drawNight`, the kit's `dark.ts`): Nordmarka's `lights` (`levels/nordmarka.ts:247`) gives
every light of the level each frame, 80 to 140 of them (every bog tile's top, every blue mark on a trunk, fourteen fireflies, the flags,
the boards), and `drawDark` asks each of them in every row of the screen (`darkRow`: a cut set and a sort a row, `darknessAt` a piece,
`Math.hypot` a ring), and `lampOnlyLightsTheStreet` asks them again in the lamp's rows. Almost none of them is on the screen.

## Which of #248's and #314's ideas still apply

| Idea | Where (origin/main) | Still costs? | Verdict |
|---|---|---|---|
| #314.4 Nordmarka's night (`drawDark`) | `render/night.ts:30` `drawNight`, `levels/nordmarka.ts:247` `lights` | yes: 20 to 52 ms, the largest single cost anywhere | cut 1: only the lights on the screen |
| #314.4 / #248 `mix()` in column loops | 105 loops in the levels (`grep 'for (let .*mix('`), e.g. `levels/nordmarka.ts:311,319` | far 0.12 at 2.3 ms on average; Nordmarka's ridges 6.1 at its dawn (two `mix` a column, a string a fill) | cut 3 at Nordmarka; the rest left (each loop small, its share unmeasured) |
| #314.4 the kit backdrop's `column` | `packages/pixelkit/src/backdrop.ts:14` | a colour set a column; 500 to 1,650 a frame | Nordmarka's ridges drawn without it (cut 3); the kit not touched |
| #248 far canvases kept when unchanged | rung 2 does it (`render/light.ts` `layers`) | at rung 4 the far layers' own time moves (clouds, water, smoke); the perf frame repeats one still frame, so a keep would look free and is not | not done |
| #248 the skirt once into its layer | `alive/rise.ts:175` | 0 to 1.4 ms, only where the view stands raised | not done (small, and a copy of a see-through foot) |
| #248 the near bank once per view size | `alive/band.ts` `drawBand` | 0.3 to 0.8 ms | not done |
| #248 a smoke plume as one piece | the kit's `smoke` (`props.ts`) | not among any heavy place's drawers | not done |
| new: each pass's clear and copy | the kit's `pass` (`stage.ts:82`): clears its scratch, draws, copies onto the layer | the copy 1.2 to 1.6 ms a frame, the clears beside it; six of the eight passes go onto a canvas still clear this frame | cut 2: those drawn straight onto their canvas |
| new: lights one column wide | Østensjøvannet's sun (`levels/ostensjovannet.ts:305-321`): eight bands a column, about 1,850 lights | 9.3 ms of drawLights | cut 4: a band's columns of one colour and height as one light |

## The cuts planned, in order of milliseconds for the risk

1. **Nordmarka's night: only the lights that reach the screen.** 20 to 50 ms at its five places; no risk to a pixel (a light off the
   screen cuts its rows at the screen's edge, where a cut already is, and lightens nothing on it), held by a test pixel for pixel.
2. **Each clear canvas drawn straight onto** (the far layers, the mid-ground and the street's backdrop): a clear and a copy of the
   view fewer a pass, at every place, about 1 to 1.5 ms; the same pixels (source-over onto a clear canvas is a copy).
3. **Nordmarka's ridges**: the dawn's five bands one rectangle each (a column each before), the ridge and its spruce tops a colour set
   once each, `mix` out of the loop: up to 5 ms at its dawn.
4. **Østensjøvannet's sun**: a band's columns of one colour as one light, the disc's pieces of one colour as one: about 1,500 lights fewer
   at its three heavy places.
5. If room: the street's backdrop at Gamle Oslo (`brick`, `archWindow`), Langkaia's opera drawn whole each frame (`levels/langkaia.ts:226`,
   off the screen too); `mix` kept once a value as a viking-only opt-in in the kit, measured first.
