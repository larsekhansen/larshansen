# Order 145: as light as before, before

Measured on the Pi (headless Firefox, alone on the machine) in the night of 28 to 29 December 2026. Three builds: **before** is `432151b`, the last before the dressing; **main** is `3c90a5e3`, order 144 merged, without its trial. Every number is in ms a frame unless it says something else. A phone draws faster, and shares it out otherwise: a wipe or a tint of a whole canvas costs its graphics chip little.

The tool is `tools/first.ts`: `--runs --laps` for the time of each frame and of each drawer in it, `--evening` for what one page holds. A frame counts at the quicker of two passes upright (the builds turn about, there and back), one pass on its side.

**Four things in short.**

1. **The dressing did not make the game much heavier in all.** Upright the mean over the seventeen is 30.0 before and 29.7 now, and the slowest twentieth 42.2 and 42.0; on its side 29.3 and 30.4, and 45.9 and 46.7. The rounds after 128 took away about what they laid on. Upright nine levels are over the aim on the mean, Nordmarka and Holmenkollen the most; on its side twelve.
2. **What costs is what every frame does everywhere,** and the greater part of it is pixels nobody sees change: a canvas wiped where nothing was drawn, a haze laid where there is nothing to haze, a sky blended anew that is the same as the last. It was there before the dressing too.
3. **The largest stretches of slow frames are none I was told of.** A gift's moment (the held 2.5 seconds with a veil over the view) takes 28 ms a frame more, at Holmenkollen and at Bygdøy, and makes those two the levels with the slowest twentieth. Slottet draws its whole children's parade in every frame, the part off the screen too: 8 ms, along the whole level.
4. **What a page holds only grows,** on main to 8,895 canvases and 50.3 megapixels after the encore.

## 1. The frames

### Upright

| | mean: before / main | slowest twentieth: before / main | after flags, mean: before / main | after flags, slowest: before / main |
|---|---:|---:|---:|---:|
| Nordmarka | 33.8 / 37.4 | 44.2 / 52.5 | 34.8 / 40.1 | 44.5 / 55.0 |
| Holmenkollen | 31.8 / 33.9 | 54.9 / 55.1 | 30.1 / 32.5 | 40.9 / 40.2 |
| Korketrekkeren | 31.2 / 33.2 | 41.4 / 42.0 | 29.8 / 32.8 | 39.5 / 40.9 |
| Bygdøy | 27.4 / 29.2 | 49.0 / 50.9 | 29.6 / 32.7 | 51.0 / 52.8 |
| Gamle Oslo | 33.8 / 35.3 | 48.6 / 51.7 | 33.9 / 37.1 | 47.5 / 53.1 |
| Bjørvika | 32.3 / 33.7 | 42.3 / 44.8 | 33.2 / 34.9 | 44.7 / 47.5 |
| Akershus | 27.2 / 28.5 | 36.8 / 37.4 | 27.2 / 29.5 | 35.7 / 37.7 |
| Gamlebyen | 28.2 / 29.3 | 39.4 / 41.9 | 30.3 / 33.5 | 40.3 / 46.3 |
| The encore | 28.6 / 29.3 | 41.7 / 39.8 | 28.3 / 31.1 | 43.5 / 47.2 |
| Vigelandsparken | 26.6 / 25.3 | 36.1 / 35.9 | 26.7 / 26.3 | 38.6 / 38.6 |
| Ekeberg | 32.6 / 31.0 | 44.2 / 42.2 | 33.0 / 31.1 | 48.9 / 43.6 |
| Slottet | 33.5 / 31.8 | 44.7 / 41.6 | 33.7 / 32.2 | 44.4 / 41.7 |
| Langkaia | 25.7 / 23.7 | 34.6 / 33.9 | 24.7 / 23.4 | 32.8 / 31.9 |
| Østensjøvannet | 32.3 / 30.2 | 41.5 / 39.2 | 33.0 / 30.6 | 41.8 / 37.9 |
| Åkerselva | 33.3 / 30.4 | 44.2 / 41.7 | 32.9 / 29.9 | 40.9 / 38.1 |
| Rådhuset | 25.1 / 21.8 | 35.0 / 30.9 | 25.9 / 23.6 | 35.7 / 30.5 |
| Stortinget | 26.0 / 21.6 | 38.8 / 32.3 | 26.6 / 23.4 | 39.6 / 33.8 |
| **All, the mean** | 30.0 / 29.7 | 42.2 / 42.0 | 30.2 / 30.9 | 41.8 / 42.2 |

### On its side

| | mean: before / main | slowest twentieth: before / main | after flags, mean: before / main | after flags, slowest: before / main |
|---|---:|---:|---:|---:|
| Åkerselva | 32.5 / 35.3 | 48.9 / 50.6 | 31.5 / 35.7 | 51.1 / 53.3 |
| Ekeberg | 33.7 / 36.1 | 49.2 / 52.5 | 34.0 / 37.1 | 51.6 / 57.7 |
| Akershus | 27.1 / 28.9 | 41.6 / 44.3 | 27.3 / 28.9 | 40.9 / 39.2 |
| Rådhuset | 24.7 / 26.4 | 38.9 / 40.3 | 25.7 / 28.7 | 39.4 / 46.8 |
| Holmenkollen | 29.5 / 31.2 | 51.3 / 53.4 | 28.5 / 30.5 | 44.2 / 46.3 |
| Nordmarka | 31.0 / 32.4 | 45.7 / 49.0 | 31.7 / 34.0 | 46.5 / 48.6 |
| Gamlebyen | 26.9 / 28.2 | 41.7 / 42.9 | 28.9 / 30.6 | 45.7 / 41.3 |
| Bjørvika | 30.0 / 31.1 | 46.3 / 48.8 | 29.4 / 32.2 | 42.4 / 51.2 |
| Stortinget | 24.0 / 25.0 | 36.8 / 37.9 | 25.3 / 26.2 | 38.5 / 37.8 |
| Gamle Oslo | 29.9 / 30.8 | 44.2 / 48.7 | 29.9 / 33.2 | 45.5 / 49.9 |
| The encore | 28.4 / 29.2 | 50.2 / 50.4 | 26.3 / 28.8 | 45.0 / 50.6 |
| Korketrekkeren | 30.0 / 30.7 | 45.5 / 44.2 | 30.1 / 29.9 | 48.9 / 39.3 |
| Vigelandsparken | 28.8 / 29.3 | 43.2 / 42.1 | 29.0 / 29.1 | 43.9 / 38.8 |
| Slottet | 32.4 / 32.9 | 50.0 / 48.8 | 32.7 / 33.4 | 48.4 / 46.0 |
| Bygdøy | 28.0 / 28.6 | 47.0 / 48.5 | 28.5 / 30.4 | 46.6 / 51.2 |
| Østensjøvannet | 32.8 / 32.5 | 51.8 / 48.2 | 34.3 / 33.6 | 52.8 / 49.1 |
| Langkaia | 28.1 / 27.6 | 47.3 / 43.8 | 26.0 / 28.0 | 39.2 / 50.1 |
| **All, the mean** | 29.3 / 30.4 | 45.9 / 46.7 | 29.4 / 31.2 | 45.3 / 46.9 |

### Main against itself

Two passes each, upright, turn about. The mean moves by up to 0.7 ms and the slowest twentieth by up to 2.2 (Langkaia, Nordmarka and Gamlebyen; I ran tests beside a part of Nordmarka's, so it is a little worse than it need be). A difference under that in one level says nothing; the same way in fifteen of seventeen does.

### What was made in a frame: over 12 ms

Upright 54 before and 69 on main; over 16 ms 23 and 19, over 20 ms 11 and 6. So there are more of them and they are shorter. By level on main: Nordmarka 17, Slottet 9, Gamle Oslo 8, Bygdøy, Stortinget and Åkerselva 5 each, the others 3 or fewer. The twelve longest:

| Where | ms over those round it | the dearest thing made in it, and its ms |
|---|---:|---|
| Åkerselva, x 242 (step 88) | 47.4 | `far between lamp 7x27 21  #3c4a44 31.4` |
| Korketrekkeren, x 196 (step 94) | 45.1 | `pin's hair 90 78.3` |
| Åkerselva, x 246 (step 90) | 23.7 | `a piece's canvas 7x37 15.4` |
| Bygdøy, x 1066 (step 840) | 23.7 | `fram  30.0` |
| The encore, x 254 (step 98) | 23.6 | `loki-delighted-0 56x56 43.6` |
| Bygdøy, x 2562 (step 2266) | 21.9 | `oseberg ship  15.2` |
| Bygdøy, x 1246 (step 1084) | 19.3 | `bygdoy day far by-wood 28 12.4` |
| Stortinget, x 822 (step 520) | 19.0 | `washed first 192x118 7.2` |
| Slottet, x 3223 (step 2666) | 18.7 | `palace 160x170 24.0` |
| Gamlebyen, x 379 (step 184) | 17.9 | `gb-stone 0 7 0 0 0 23.1` |
| Gamle Oslo, x 1148 (step 838) | 17.8 | `nb-street 1 0 2 0 0 29.7` |
| Gamle Oslo, x 1124 (step 758) | 17.7 | `street lane 640x96 33.8` |

On its side I have one pass only, and there the browser's own clearing up (12 to 60 ms, wherever it likes) counts with them: 153 and 159, of which I cannot say which are made of what.

The game's own code run for the first time counts as well, and does so in the first level of a cold page the most: `pin's hair`, 78 ms, is one picture of 14 by 16.

## 2. Where it goes

The ten dearest stretches of 200 steps upright, at most two a level:

| where (steps, x) | before | main | what of main (ms) |
|---|---:|---:|---|
| Gamle Oslo, 1000 to 1200, x 1408 | 42.8 | 48.5 | night 7.2, lane 4.9, l.tint 4.0, back 3.8, sky 3.2, overlay 3.0, things 2.8, fall 2.7, l.haze 2.4 |
| Gamle Oslo, 800 to 1000, x 1122 | 43.1 | 46.0 | night 5.3, l.tint 4.2, back 3.8, sky 3.3, overlay 3.3, lane 3.1, fall 3.0, l.haze 2.5, things 2.2 |
| Nordmarka, 1200 to 1400, x 1644 | 37.4 | 44.8 | night 7.5, lane 5.4, overlay 3.0, sky 3.0, l.tint 2.6, l.haze 2.6, fall 2.5, things 2.5, back 2.1 |
| Nordmarka, 1000 to 1200, x 1434 | 37.3 | 44.4 | night 7.3, lane 4.7, overlay 3.2, sky 2.9, l.tint 2.8, l.haze 2.7, things 2.6, fall 2.4, tallsky 2.0 |
| Bygdøy, 2800 to 3000, x 2960 | 38.1 | 40.2 | fore 13.8, lane 3.2, fall 2.9, things 2.7, l.haze 2.2, overlay 2.1, sky 1.9, back 1.6, far12 1.5 |
| Bjørvika, 1000 to 1200, x 1248 | 38.4 | 39.8 | lane 3.9, sky 3.2, back 3.2, l.tint 3.1, overlay 2.8, fall 2.6, l.haze 2.4, things 2.3, far12 1.9 |
| Bjørvika, 800 to 1000, x 1082 | 38.7 | 39.6 | lane 4.0, back 3.3, sky 3.1, l.tint 3.1, overlay 2.8, fall 2.5, l.haze 2.4, things 2.4, far12 1.8 |
| Gamlebyen, 1200 to 1400, x 1868 | 35.5 | 38.1 | lane 6.0, sky 3.4, l.tint 2.9, tallsky 2.8, fall 2.6, overlay 2.6, l.haze 2.5, things 1.8, farworn 1.7 |
| Ekeberg, 800 to 1000, x 841 | 38.9 | 38.1 | far12 4.5, lane 3.7, far20 3.6, things 2.7, overlay 2.6, sky 2.3, l.tint 2.1, l.haze 1.7, dusk 1.7 |
| Holmenkollen, 2600 to 2800, x 3800 | 37.6 | 37.9 | fore 8.6, lane 3.7, fall 3.2, back 2.7, far20 2.7, l.haze 2.3, overlay 2.2, sky 2.0, far12 1.9 |

In every level the same names stand at the top, and none of them is a level's own:

| What | ms a frame | Why so much |
|---|---:|---|
| `overlay`: the canvas with him, the words and the snow | 2.1 to 2.6 | it has 3 megapixels on a phone and is wiped whole every frame; what stands on it is mostly he, and a line or two |
| `sky` | 1.9 to 3.0 | the colours of the sky are blended over the view pixel by pixel, the same as the frame before |
| `l.haze` | 1.5 to 2.4 | seven layers, each hazed over the whole view; most cover a part of it |
| `l.tint`, `c.tint`, after dark | 2.7 to 4.8 | the same with the hour's colour |
| `c.copy`, `c.haze` | 0.4 to 1.2 | the kit's `pass`: drawn aside, hazed, tinted and copied, all of the view each time. The dressing uses it on the near layer (`farworn`): that is what Holmenkollen, Akershus, Åkerselva and the two lakes got dearer by |
| `ring` | 0.2 to 0.4, and 1 to 2 while it goes | eight wide strokes, also where they are past the view |

What the operations themselves cost here, on canvases of the same sizes:

| | ms |
|---|---:|
| 3 megapixels wiped | 2.16 |
| 3 megapixels under a see-through colour (a veil, a fade) | 24.22 |
| the same with a blend only where something stands, and laid as it is round it | 3.96 |
| the sky's colours blended over the view | 1.04 |
| the view copied | 0.18 |
| one colour laid atop the view | 0.38 |
| the same on a third of it | 0.16 |
| a ring's stroke 50 wide | 0.32 |
| a thousand small pieces copied | 3.02 |
| a thousand that fall outside it | 0.92 |

## 3. What a page holds

One evening on one page: every level by its proved way, out to the line's map between them, from Langkaia to the encore, then Langkaia once more. Every canvas made counts for as long as something points to it, also those not in the document; the browser clears up before each count.

Upright:

| after | before: canvases | MP | the tab, MB | main: canvases | MP | the tab, MB |
|---|---:|---:|---:|---:|---:|---:|
| langkaia | 660 | 8.7 | 317 | 808 | 8.8 | 261 |
| akershus | 951 | 12.1 | 452 | 1,303 | 13.4 | 464 |
| radhuset | 1,216 | 10.7 | 486 | 1,734 | 12.3 | 473 |
| slottet | 1,634 | 12.2 | 658 | 2,361 | 14.7 | 690 |
| holmenkollen | 2,002 | 13.9 | 674 | 2,722 | 17.3 | 599 |
| akerselva | 2,310 | 14.9 | 529 | 2,986 | 19.3 | 563 |
| nordmarka | 2,058 | 19.8 | 714 | 4,523 | 26.1 | 777 |
| stortinget | 2,329 | 20.7 | 718 | 4,722 | 27.0 | 776 |
| ekeberg | 2,883 | 21.1 | 745 | 5,682 | 28.2 | 856 |
| nabolaget | 4,430 | 30.3 | 802 | 5,869 | 36.4 | 985 |
| bygdoy | 4,979 | 34.8 | 888 | 5,828 | 40.2 | 992 |
| vigelandsparken | 3,203 | 26.6 | 826 | 5,711 | 37.2 | 919 |
| korketrekkeren | 3,722 | 27.6 | 875 | 6,213 | 37.0 | 1001 |
| ostensjovannet | 4,111 | 29.6 | 889 | 6,933 | 39.2 | 818 |
| bjorvika | 4,504 | 30.5 | 761 | 7,597 | 41.3 | 904 |
| gamlebyen | 5,295 | 32.8 | 948 | 8,462 | 48.0 | 1115 |
| encore | 5,756 | 36.5 | 934 | 8,895 | 50.3 | 1096 |
| langkaia again | 5,746 | 35.2 | 923 | 8,302 | 48.1 | 1025 |

On its side it is 9 % less: 5,169 canvases and 34.2 MP before, 8,372 and 46.1 on main after the encore.

It never goes down but once, by three megapixels, after Bygdøy. **By whom on main at the end, upright:** large pieces made in strips 6.7 MP, the signs' plates 6.2, lines of letters 5.7, his pictures made ahead 4.9 (1,480 of them), Gamlebyen's own 3.6, the kit's sheets of small pieces 3.4, the page itself 3.1, the sheets of light 3.0, water 1.4, the banners 1.3, and thirty more under one.

**The limit, looked up.** WebKit's own source had one: 384 MB for all canvases of a page on iOS from version 12, after which nothing is drawn and nothing says so (bug 195325). It was taken away in June 2023 (commit `6bd11f3792f0`; Safari 17's release notes: "Fixed Canvas context allocation failures due to exceeding the maximum canvas memory limit"). From iOS 17 a canvas counts as the page's own memory, and a page that takes too much of that is closed and loaded again. I read the release notes; the commit only as a search result, since the list's archive refused me. And a size change does drop a canvas's pixels there and then (`m_buffer = nullptr`), where one that is only let go waits for the next clearing up: so the one pixel is worth it.

**So:** an evening ends at 201 MB, about half the old limit. Not a fault today on any phone I know of, and not "far under" either: a tablet's view is larger, and each round adds. Part 1 is worth doing, and is not what a player feels most.

## 4. The plan

In order of what is saved where it is dearest, for the least risk. The first four help every level.

| | Cut | Where | Expected, ms a frame | What could go wrong |
|---|---|---|---:|---|
| 1 | **A canvas knows where it is drawn on.** A wipe, a haze, a tint and a copy go no further than that, and a veil over the whole is laid without blending where there is nothing under it | `alive/drawnon.ts` (new), `render/light.ts`, `alive/falling.ts` | 3 to 6; 25 under a veil | a way of drawing that is not counted: a piece would be cut off, or stay from the frame before. All ways are listed, and a path or a word counts as the whole canvas |
| 2 | **The sky's colours are laid out once** and copied while the horizon stands still | `alive/heavens.ts`, a hook in the kit | about 1 | a rounding that differs between a blend drawn and a blend copied: the pictures say |
| 3 | **What is off the screen is not drawn:** Slottet's parade, and what else a count of the calls finds | `levels/slottet.ts`, … | 8 at Slottet | a thing that reaches further than its box |
| 4 | **The ring's strokes past the view** are left out | `alive/dressed.ts` | 1 to 2 of the ring's | the same |
| 5 | **One shelf for everything painted,** and one place that lets go (part 1) | `alive/shelf.ts` (new) | none; memory | a hole, or a stall on the way back: the evening is played, the pictures compared after it |
| 6 | **The near layer's marked box** (`marks`, `marked`) taken out again: cut 1 does it for every layer without being told | `alive/dressed.ts`, two levels | none; simpler | pixels at its edge |
| 7 | The stalls at first sight that are left, from the top | levels | none on the mean | one more thing made ahead is one more frame that makes |

**Not in it, and why.** Nordmarka's night (6 ms on the mean, 7.5 at its middle) is, as I read it, half a dozen layings of a see-through page over the whole view, which have no box to be held to; a cheaper one would round otherwise. The lakes drawn twice cost 0.7 (`farworn` at Østensjøvannet and Bjørvika), and cut 1 takes most of it. Keeping whole layers from frame to frame (#248) was tried in order 122 and is only free when he stands still.

**A departure:** the clock took five hours, and while it ran I wrote drafts of 1 to 6 in the working tree. The shelf was built once, to see that it builds. No picture and no time of any of them had been taken when this page was written, and nothing but the tool was committed.
