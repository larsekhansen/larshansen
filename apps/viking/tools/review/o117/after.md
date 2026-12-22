# Order 117: every place finished, upright too, after

Built on `upright` from origin/main cfaaeb1, 21 December 2026. No ADR: nothing here changes a rule (drawing, and a `?debug` step).
Pictures (not committed) under `~/.cache/claude-scratch-larshansen/o117/`: before `shots/before-*` (item 0, `before.md`), the tries
`shots/try1-*` and `try2-iphone` (every level's middle upright), after `shots/after-*` (item 0's places from the final build, upright on
an iPhone and an Android, on its side, at desktop size, the thrown things), crops in `crops/`.

## The items

| Item | Done? | What |
|---|---|---|
| 0. Measure | done | `before.md`: #409's seven points and #167, each still held (Kampen and the night skies partly) |
| 1. The places upright | done | The moon and its halo in the tall sky at night, lifted with the far view (every night level); Korketrekkeren's snow under the run packed in crusts. Every level's ground under the lane upright looked at (`try2-iphone`): none is a plain band but the ones named below |
| 3. The penguin and the boards | done | The penguin 13 across, its box's width (held by `alive/frames.test.ts`); Gamle Oslo's wooden houses' boards with grain, one kept piece a house |
| 2. The churches and the far view | done | Sagene kirke reads (clock, pinnacles, less haze, ten pixels higher): at desktop size by the bridge and upright at the river's middle (`auto&steps=1804`), where the view is open; at x 1,500 to 2,080 upright the near terrain covers it, as it covers the far view there. Kampen kirke's belfry and clock lit and the moon on its spire, six pixels higher. Bygdøy's second gap, with the Opera and the Barcode |
| 4. Thrown things in flight | done | `?debug&level=<id>&thrown[=slinger\|squirrel]`: a stepped page held with the throw at the top of its arc; three addresses in `for-lars.md` |

## What each got

| Point | Before | After | Crops |
|---|---|---|---|
| The night skies upright | stars, thin clouds and curtains, no moon (behind the lifted far view) | the kit's crescent and order 96's halo lifted with the far view, 96 over the far ridge's foot, where the ridge hides the kit's whole disc (never two: where part shows, it stays) | `crops/b-night1.png`, `b-go.png` against `t1-night.png` |
| Korketrekkeren upright | a plain lilac band to the pit's dark | packed crusts lit pink over blue shade following the run, old sledge tracks, a ridge, ice lenses, grains, deeper toward the dusk's blue | `crops/t1-kk.png` (try 1: nothing drawn, see below), `kk-after.png` (try 3) |
| Sagene kirke | a pale spire behind a trunk, its tower behind the bank | brick tower with its clock, copper spire over four pinnacles, ten pixels higher | `crops/b-ae-desk.png`, `t1-desk.png`, `sagene-upright.png` |
| Bygdøy's far view | one gap | a second by the quay at Bygdøynes (world x 3,330 to 3,740), the Opera's white roof and the Barcode across the fjord | `crops/t1-by.png` |
| Kampen kirke | dark spire, one slit lit | both belfry openings and the clock lit (`pane` lights them), the moon on the spire's left edge and the ridge's snow, six pixels higher | `crops/b-kampen.png`, `after-kampen.png` |
| Gamle Oslo's boards | one fill and a line a board | three tones never side by side, a lit edge, grain lines, knots, butt joints, the eaves' and sills' shade | `crops/t1-houses.png` (8x) |
| The penguin | 11 across in a box of 13 | 13 across: the back and flipper a pixel fuller, the belly a pixel rounder, the head a pixel longer | `crops/penguin-before.png`, `penguin-after.png` (8x, its box in white) |
| Thrown things | no step; `on=thrown&skip=12` caught none | the stone and both cones in flight | `crops/b-thrown.png`, `t1-th.png` |

**Where a rule stopped me.** Nothing in the colour tests refused a colour. The kit (`packages/pixelkit`) was not touched: the moon is
the page's own drawing in the tall sky, so the front page and its sounds are untouched by construction. Sagene kirke upright at x 1,500 to
2,080: lifting it far enough to clear the near terrain there would float it over the river's bank on a wide screen; left.

**Korketrekkeren's first try drew nothing**: the run is ramps the level draws itself (`trackY`), not tiles or the map's ramps, so the
upright band's `things` never ran there. The packed crusts follow `trackY` (`packedRun`).

## The measures

From `~/.cache/claude-scratch-larshansen/o117/bin/measures117b.sh` on the final code (4c0c88b; later commits are docs), its log
`work/measures.log` from `START-B`. A first chain (`measures117.sh`, on 01e1254) ran every measure; its walk found two moons at
Østensjøvannet's twilight upright, the moon's rule was mended (dc8b8c8), and the chain ran again but for the run files (below).

- **tsc**: 0 lines in each app and package; the root's own check 144 lines, as at origin/main (orders 113 and 114 measured the same 144).
- **The first script**: 58,458 bytes gzipped by the root build (origin/main 58,461; at most 58,500). The root build exits 0.
- **The suites, in the same hour**: origin/main 1,119 pass 0 fail in 339.2 s; the branch 1,121 pass 0 fail in 337.3 s (-1.9 s; two tests
  more: the penguin's box, never two moons); the branch with `REACH=classic` 1,121 pass 0 fail in 342.7 s. The frame walk (every route on
  its side and upright, `frame.test.ts`) is in it. The first chain: 1,119 in 336.6 s against 1,120 in 336.1 s.
- **The viking suite after each item's commit**: after the first code commit 1,118 pass 2 fail (`links.ts` did not know `thrown`; a
  test reading `readHarness`'s text: the new line moved above it), mended; after the second 1,120 pass 0 fail (334 s); after the moon's
  fix `render/upright.test.ts` 7 pass 0 fail, then the whole suite above.
- **The classic body's proofs** (`REACH=classic ... -t "classic:"`): 32 pass, 0 fail.
- **The packages**: the front page 18 pass, the QR app 23, the maze 269, the kit 230 (and 230 with `REACH=classic`), 0 fail each.
- **The front page**: 28 of 28 byte-identical (`apps/landing` and `packages/pixelkit` untouched by the branch); `hear.ts --check` exits 0.
- **The run files and the maze** (first chain, 01e1254; since then only drawing changed, `alive/upright.ts` and a test's helper): all 51
  run files byte-identical to order 116's; the maze's runs the same (the diff is only the folder written to); its ghosts 07b7a1800948 on
  both.
- **repeat.ts**: 0 identical pairs on every level. **The loud views** (`behind.ts --plain`, the glance): 1 and 1, as they were.
- **The mirrored walk** (`MIRROR=1`, the pad does not hide the game): 33 pass, 1 fail (Korketrekkeren), as before.
- **The colour tests** (in the suite): `render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`, `craft.test.ts`,
  `props.test.ts`, the upright sky counts (`render/upright.test.ts`), `alive/speeds.test.ts` and `between.test.ts` pass unchanged; no
  bound was moved. New tests: `alive/frames.test.ts`, "what hits him is what he sees (#167)"; `render/upright.test.ts`, "upright after
  dark there is never more than one moon, and where the far view hid it (Gamlebyen) a whole one shows" (one crescent 57 lit pixels;
  every level 57 to 59 at most, Gamlebyen's own night 70, Encore 38; two moons came to about twice one).
- **Draws (ADR 0063)**, each level's heaviest frame upright, origin/main to the branch, two runs each: Korketrekkeren 1,774 to 1,873
  (+5.6 %, the packed crusts), Gamle Oslo 9,250 to 9,075 (-1.9 %, the boards in one kept piece a house), every other level +0.0 %. On its
  side (Gamle Oslo's plough and the heads, ten places): Gamle Oslo 7,009 to 6,831 (-2.5 %), the rest +0.0 %. Within the 10 %.
- **Frame time at the ten heaviest places** (headless Firefox, software; read the change, not the size): upright 49.6 to 50.1 ms mean
  (Nordmarka 72.9 to 73.8, 72.8 to 73.2, 58.9 to 59.7, 52.1 to 52.5, 43.2 to 43.9; Langkaia 42.3 to 42.2; Gamle Oslo's middle 38.8 to
  38.8; Østensjøvannet 38.5 to 39.7, 38.0 to 38.9, 38.0 to 38.5); on its side 18.7 to 17.9 ms. The first chain: 48.5 to 49.2 and 18.4 to
  18.4.
- **Order 51's walk** (every level every 22 columns, by day and under its own sky, upright on an iPhone, origin/main against the branch):
  300 of 380 frames identical, 80 changed: Korketrekkeren 20 (the packed crusts), Gamle Oslo 17 (the boards, Kampen kirke), Akerselva
  12 (Sagene kirke), Bygdøy 9 (the second gap, the Opera, the penguin), Gamlebyen 9, Akershus 7, Vigelandsparken 3, Rådhuset 2 and
  Østensjøvannet 1 (the moon lifted where the ridge hid it; at Akershus behind the level's title card at first, its halo round it).
  The first chain's walk: 103 changed, among them Østensjøvannet's 6 (a second moon over the kit's) and Nordmarka's 10 (a moon
  lifted where the forest, not the ridge, hid the kit's; under the rule now there is none there, as on origin/main).
- **links.ts**: 303 of 303 addresses came up as named, in one run (2,678 s). The first chain's run: 301 of 302, the one failing mine
  (Bygdøy's far view at x 3,550, where he stands at 3,463), moved to x 3,470, and Sagene's upright address added.
- **Binary files in the change**: none.
- **After pictures**: 111 of item 0's places and throws from the final build, and 21 at desktop size in Norsk (`shots/after-*`).

## Every level's ground under the lane, upright

Looked at in every level's middle upright (`shots/try2-iphone`, `crops/t2-under-a.png`, `t2-under-b.png`). Korketrekkeren's was the plain
band (now packed crusts). Still near-plain, named and not changed: **Østensjøvannet** (the lake under the boardwalk at twilight, a dark
band with a reed or two) and **Gamlebyen** (the harbour's water at night, deep blue with a mooring post). Both are water at their hour,
not a ground's material; the rest carry their material down (order 104).

## Found and not fixed

- `?debug&level=korketrekkeren&x=…` puts him at the run's top whatever x is (order 114's two Korketrekkeren places were the start).
- Upright, the kit's aurora band (high across the sky at desktop size) also stays behind the lifted far view; the curtains (order 82)
  are there low over the ridge. Not lifted: it waves every frame, and drawn upright it would cost about 300 rectangles a frame.
- Sagene kirke upright at x 1,500 to 2,080 (above).
- Nordmarka's night upright still has no moon: there the forest's far layer hides the kit's, not the ridge, and the rule reads only
  the ridge (so that it can never draw two).

## Undo

Revert the code commits (04dcfd6 and the Korketrekkeren follow-up): the moon upright, the packed snow, Sagene, Kampen, the Opera and
the second gap, the boards, the penguin and `?debug&thrown` go back together; nothing is stored, no setting or address changed but the
new `thrown` option. The docs commits stand or go with them.
