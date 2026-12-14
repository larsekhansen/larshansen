# Order 90: light on the phone, before

Looked at on `light` before any change (the code of origin/main `b813608`; the branch's first commit `cdd671e` is the order alone).
The numbers by origin/main's own build (`o90/before-dist`, served on port 5184, the machine quiet), the rest by reading the code, each
with its place. Scratch: `~/.cache/claude-scratch-larshansen/o90/`.

## What the page did

- **Its frames** (`packages/pixelkit/src/scene.ts`, `createLoop`): one drawing on every screen frame, whatever the screen: a level in
  play, the map with nothing moving, a level's end card, the pause, the broken card. On a 60 Hz phone, 60 a second on each, idle or not.
  The steps' clock clamps a frame's time to 100 ms, and the draw was given only that clamped time: a stall of 450 ms was seen as 100.
- **Its record**: none a player could see. `?debug` on a running page showed a frame time in a corner (order 78, `frameTimes` in
  `debug.ts`): the 95th percentile and the worst of the last ten seconds, clamped at 100 ms, and the steps a frame; not per place, not
  the draw's own time, gone when the page closed; a stepped page none.
- **The screen**: nothing asked it to stay awake. A phone dims after its own idle time without a touch; in a level that is a boss's
  lines, the band's encore or a long look at a place.
- **Quality**: one way to draw, full, everywhere.
- **The guard** (order 78, ADR 0061): a step's or a draw's error showed the broken card. An error in an event's handler, a timer, a
  promise nobody waited on or a lazily loaded file's code went to the console alone; the page went on or stood dead without a word
  (#199).
- **The first script**: 59,079 bytes gzipped (GNU gzip of `dist/assets/index-*.js`), under its budget of 60 kB. Largest parts
  (gzipped each, Node's zlib): `main.ts` 19,532, `levels/langkaia.ts` 6,120, `game/play.ts` 5,528, the kit's `scene.ts` 3,304,
  `render/tiles.ts` 2,668, the kit's `text.ts` 2,575 and `physics.ts` 2,502; Vite's `preload-helper` 922 and its
  `modulepreload-polyfill` 540 (the page has no `<link rel="modulepreload">` of its own for it to serve).

## Frame time on the Pi (ms a frame, the draw fifty times under `?debug&perf`; software renderer)

At the 85 places of order 86's list (`o90/work/places-*.tsv`), origin/main's build:

| View | Average | 95th percentile | Heaviest |
|---|---|---|---|
| 390 x 844 at a pixel ratio of 1 (order 80's and 81's measure) | 44.1 | 74.4 | Nordmarka's start 116.2, its x 122 103.2 |
| iPhone upright (390 x 844 at 3, the phone's own view) | 26.3 | 41.7 | Nordmarka x 122 71.1 |
| iPhone on its side (844 x 390 at 3) | 25.5 | 45.0 | Nordmarka x 79 78.6 |

Order 80 measured 39.0 upright at 390 x 844, order 81 43.4. Nordmarka by night holds the top five of every view: 2,200 to 6,400
rectangles and 390 to 760 copies of a canvas a frame (`o90/work/perf-main-*.tsv`).

## The idle screens

The loop asked for every screen frame on each (above): 60 frames a second on a 60 Hz screen, drawn whole each time, on the map at rest,
a card over a level, the pause and the broken card alike (`packages/pixelkit/src/loop.test.ts`'s fake screen: a loop with no rest
draws 60 in a second).

## Order 51's walk

At full quality, origin/main's build, every level every 22 columns by day and under its own sky at the iPhone's view
(`o90/walk/main/{day,own}`, 190 pictures each), the reference the branch's walk is compared with byte for byte.
