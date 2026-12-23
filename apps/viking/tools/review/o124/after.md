# Order 124: light that falls, after

The implementer's hand-back for `orders/124-light-that-falls.md`, on `rays` (from origin/main `b130731`). Before: `before.md`; scores:
`aspects.md`; the decision: ADR 0102. Scratch and every picture: `~/.cache/claude-scratch-larshansen/o124/`.

**The kit was touched**: `packages/pixelkit/src/kept.ts` has one opt-in, `FINISH` (`done`, called once on a piece as it is first kept, and a tag
in its key). Why: a lit edge has to be painted into a piece when it is made. Cut live from each layer's canvas it cost 1.1 ms a layer a
frame. Only the viking page sets it, and only while it draws a place that has a light; unset, the kit is as before (the front page 28 of 28).

## 1. Each item

| Item | State | What |
|---|---|---|
| 0 look first | Done | `before.md`; four places a level, both ways up, Langkaia in five hours and seasons |
| 1 the light system | Done | `alive/falling.ts` (in feel's file), a `Fall` a level (`levels/types.ts`), three calls in `render`; off with `falling.on = false` or `?debug&nolight` |
| 2 the places | Done, all eleven | the table under "Place by place" |
| 3 light that touches him | Done for him; not for what walks beside him | `onHim`: his edge on the light's side takes its colour, more in a shaft or by a window, eased over a third of a second; in the keep, the cave, the open shafts and the ship hall he goes down a step and keeps his outline. At Rådhuset he stands upside down in the wet quay (`inWet`). Enemies and passers-by are as they were: their outline is what they say, and a light on it says less |
| 4 the sheets | Done | `sheet-upright.png`, `sheet-side.png`, `pairs/` |
| 5 #436 item 3 | Done | `render/light.test.ts` has a clock of its own, twenty seconds past a minute |

## 2. Place by place

Better: is it better than before. Own: could it be any other place. Weakest: what I would mend next.

| Place | Its light | Better, own | Weakest |
|---|---|---|---|
| Langkaia, night | the Opera's glass lit from inside, its bars out on the marble; LOKI's pink on the roof's edge; the moon's road; the city upside down in the water | Yes; the most its own of all | On the open quay (the second view) there is little but the moon's road and one lamp |
| Langkaia, winter night | the same over snow | Yes | Next to no difference from the other nights |
| Langkaia, day | white marble with blue shade, the sun in the glass, the road on the harbour | Yes, the gentlest change of the four | The quay's wall is a flat face |
| Langkaia, evening | the sun low, violet shade toward him, the foyer holding the sunset | Yes | The sauna's and the tower's shade is hard to see in the water |
| Langkaia, twilight | a lilac edge from the sky, the first warm panes | Yes | The quietest hour; near to night at a glance |
| Vigelandsparken | shafts let in by the limes' crowns and down between the trunks, spots on the lawn, long shade under the statues | Yes, after going back three times | The granite plateau is one large face, only shaded |
| Korketrekkeren | the spruces' blue shade over the run, the lodge's panes on the snow, pools under the lamps | Yes, clearly | The shade's stripes repeat after 480 px |
| Akershus | the sun along the wall, the merlons' teeth on the walk, beams through the slits | Yes | The far fjord is a little pale beside the wall |
| Holmenkollen | the ring round the sun, the spruces' long shade on white snow | Yes, clearly | From the tower (the third view) the snow is too far down to show it |
| Akerselva | shafts in the river, streaks of sun on the bank's crowns, the net on the piers, the bow in the spray | Yes, after going back twice more | Without shafts in the air it is quieter; the banks' brown earth upright |
| Ekeberg | the burning sky on roofs and benches, violet hillside, the tram's windows on the grass | Yes | The tram's windows on the ground are small |
| Bjørvika | the sun's road, the towers' glass row by row, the shafts lit to a slanting line | Yes | The far towers in the fjord (the fourth view) are flat blocks |
| Bygdøy | hard noon shade and sparks; the ship hall cool with four falls of light | The hall: the best single picture. Outside: a little | Outside it is a plain blue noon |
| Slottet | aslant shade over the street's fronts, the University and the palace almost white with crisp shade under what stands out | Yes, after going back three times | The crowd takes no light |
| Rådhuset | the break in the cloud, its curtain and its bright water; the quay as a mirror | Yes, and the only one with no sun | Up among the bells the curtain is behind the houses |

**Gone back to after the first sheets**, the three weakest: Ekeberg's terrace (an olive wall filled a third of the view; the hillside now goes down in violet
steps), Akerselva (the far bank deeper, so the shafts show), Slottet (a whole front could lie in shade; each has an edge across it now). **Then once more:**
Vigelandsparken (the crowns had gone pale: less haze, a deeper green behind). Rådhuset's cloud and Bjørvika's reflection were mended before the sheets. **And a last time, on the reviewer's word:** shafts lay over open
sky at Vigelandsparken and Akerselva and read as reflections on a window pane, most of all with the phone on its side; now they begin in the crowns and are laid
only on the trees (and at Akerselva the far mills), and whole between the trunks. The University at Slottet, the white front in the middle of the level, stood in blue-grey
shade; it takes the noon now, its shade only under the cornice, in the windows' reveals and between the columns.

## Pictures

In `~/.cache/claude-scratch-larshansen/o124/`, all taken from a build of the final code. Open first:

1. `pairs/langkaia-night-upright.png`: the Opera as a lantern, the moon's road
2. `pairs/korketrekkeren-upright.png`: the spruces' shade, the lodge on the snow
3. `pairs/bygdoy-upright.png`: the ship hall (the fourth view), and how little changed outside
4. `pairs/ekeberg-upright.png`: the hillside under the terrace (the fourth view)
5. `sheet-upright.png`: every place at once, before over after

Then `sheet-side.png`; `pairs/<place>-{upright,side}.png` (opening, middle and two more, before over after; Langkaia in five); `rungs.png`;
`seconds.png` (four frames a second apart at three places); `him.png` and `him-hall.png` (him in and out of a shaft); `pics/wd/` (Langkaia on a winter's day).

## 3. What each rung drops

Table in ADR 0102. In short: rung 3 stops what moves and takes the light off him; edges, cast shade, the lit ground, the sun and the shafts stay
to rung 1; at 0 the two nearer layers are hidden, as before. Pictures: `rungs.png` (Langkaia by night and Korketrekkeren at 4, 3, 2, 1, 0).

## 4. Canvases

All in art pixels, made for the place shown and dropped at the next; made again when the view's size or the hour changes.

| Place | Kept sheets, together | The largest of them (art px, `xN`: pictures shown in turn) | Lit copies of pieces |
|---|---|---|---|
| Langkaia, day | 0.54 MP | road 166x41 x10 and 166x45 x10 and 96x128 x10, glass by day 224x112, marble day 112x176, ripples 192x79, glow sun 117x117 | 0.02 MP |
| Langkaia, evening | 0.52 MP | road 146x41 x10 and 146x45 x10 and 96x128 x10, glow sun 169x169, glass at evening 224x112, marble at evening 112x176, ripples 192x79 | 0.02 MP |
| Langkaia, twilight | 0.71 MP | road 248x41 x10 and 248x45 x10 and 96x128 x10, ripples 192x79 x2, foyer 224x112, marble at twilight 112x176, quay by night 96x74 | 0.02 MP |
| Langkaia, night | 0.41 MP | road 96x39 x10 and 96x45 x10 and 96x128 x10, ripples 192x79 x2, foyer 224x112, marble night 112x176, quay by night 96x74 | 0.41 MP |
| Akershus, day | 2.34 MP | road 184x448 x10 and 112x42 x10 and 184x384 x10, flat shade 235x256, the keep 224x240, foot walls 160x280, glow sun 209x209 | 0.12 MP |
| Rådhuset, day | 0.15 MP | road 124x44 x10, foot quay 160x280, curtain 190x176, net 78x12 x7, ripples 192x26 | 0.20 MP |
| Slottet, day | 0.37 MP | fields street 520x288, foot street 160x280, university 272x104, wash street 235x150, road 248x13 x10, glow sun 169x169 | 0.39 MP |
| Holmenkollen, day | 0.23 MP | trees snow 480x132, flat shade 235x256, wash frost 235x170, glow sun 157x157, halo frost 153x153 | 0.61 MP |
| Akerselva, day | 0.34 MP | shafts river 440x176, flat shade 235x256, wash river 235x200, foot banks 160x280, glow sun 193x193 | 0.20 MP |
| Ekeberg, evening | 0.23 MP | bank ekeberg 192x320, foot hill 160x280, glow heat 265x165, wash dusk 235x130, quarry 256x96 | 0.14 MP |
| Bygdøy, day | 0.90 MP | road 302x128 x10 and 328x13 x10 and 302x39 x10, flat shade 235x256, foot shore 160x280, glow sun 169x169, ship hall 96x288 | 0.89 MP |
| Vigelandsparken, day | 0.37 MP | road 112x128 x10 and 96x42 x10, shafts park 420x84, foot park 160x280, wash park 235x190, glow sun 185x185 | 0.13 MP |
| Korketrekkeren, evening | 0.29 MP | trees snow 480x200, flat shade 235x256, shafts run 400x128, glow sun 193x193, wash run 235x150 | 0.15 MP |
| Bjørvika, evening | 0.46 MP | road 130x128 x10 and 124x43 x10, flat shade 235x256, glow sun 225x225, foot site 160x280, wash site 235x140 | 0.11 MP |

Upright, twelve places along each route, everything a route ever asks for together. The most in any place at either size is 2.32 to 2.34 MP
(Akershus: its road of light on the fjord is tall there). `falling.test.ts` holds the sheets under 4 MP. The lit copies (`DRESS`, a prop with its lit edge)
are counted in a browser over the 106 lit views of the hand-back, so a whole run may keep a few more; the shapes the kit stamps are finished in
their own cell of the kit's sheets and are no new canvas. Beside them two spare canvases the size of the view (`scratch`, `cast`), 235 x 507 each.
Worst case together: about 2.7 MP. An art pixel is one canvas pixel here: the phone's ratio of 3 does not multiply them.

## 5. Measures

**Frame time and draws.** Milliseconds a frame on the Pi in headless Firefox (software canvas), 85 places, two passes of origin/main's build and two of
the branch's (`f85591f`, before the last two fixes), alternated in the same hour. The six levels that are not in the order run the same code in both, so what
they show is drift.

| | Limit | Upright | On its side |
|---|---|---|---|
| Mean of the 85 | +1.0 | **+0.8** (25.1 to 25.9) | +1.8 (23.4 to 25.2); the untouched places +0.7, so about +1.0 |
| The ten heaviest | +1.5 | **-0.2** | +2.3 |
| Most at one place | +3 | +4.6 at one, see below; the next under 3 | 18 places over 3 as read |
| Copies a frame, mean | | 387 to 400 | 331 to 347 |
| Draws, most growth at a level | | +6.6 % (Korketrekkeren) | +5.9 % |

The +4.6 (`radhuset-heavy3-45`) was the measure's own: 50 frames after one load, and there the browser cleared up after the pages before. Each place
loaded twice in a row, the list in reverse, the lower counting: **upright no place over +2 ms**, that one +0.5, the places with light +0.4 and the untouched -1.0
(so the light itself about +1.4 where it falls). On its side the mean came to +0.1, but that is flattered:
`main` read far too high at a few places (Akershus -7, which no light can explain). The levels say more: Ekeberg and Akerselva +2.7, Vigelandsparken
+2.6, Korketrekkeren +2.3, the rest +1.3 or less; three single places over 3 (Ekeberg +3.6 and +3.3, Akerselva +3.2).

**The three places changed last, timed again** (`main`, the branch before the two fixes and after them, three rounds, the builds' order and ports turned each round,
untouched places among them; the median, main to final):

| | Upright | On its side, less what the untouched places drifted |
|---|---|---|
| Akerselva | +2.4 to +2.7 | +1.5 to **+3.5** (two of five over 3: 3.1 and 3.5) |
| Vigelandsparken | +2.0 to +2.6 | -0.3 to +2.9 |
| Slottet | +0.1 to +2.0 | +0.6 to +1.9 |

The fixes themselves: upright 0.6 ms less at Akerselva and 0.9 less at Slottet, nothing at Vigelandsparken; on its side +0.5, -0.3 and +0.3. Their first form
cost 1.4 to 1.9 more at Akerselva (a sheet of light over the whole view, mostly on nothing) and was put right before it was kept.
**So upright holds every limit; on its side the average holds, near enough, and a few single places at Akerselva and Ekeberg are up to 0.6 ms over 3.** No one drawer
stands out there; it is the sum of ten small ones over a view twice as wide as it is high.


**Pictures, byte for byte.**

| What | Against | Same |
|---|---|---|
| Light off, the 85 places both ways up | origin/main | 170 of 170 |
| Light on, the levels not in the order | origin/main | 60 of 60 |
| Light on, all but the three places changed last (85 places and the hand-back's views, both ways up) | the branch before those fixes | 236 of 236: they touched a shared drawer (`stand`) and nothing else moved |
| Light off, order 78's day walk | origin/main | 380 of 380 |
| The front page | its reference pictures | 28 of 28 |

**The build.** `tsc` clean in every app and package and in viking's tools; the root build passes. First script 53,227 bytes gz against 53,175 (+52, limit +300). Chunks that grew by
more than 1 kB gz: `feel.js` +13.3 kB (142.0; the engine, `alive/falling.ts`, with every level's drawers on it), and the levels' own files, 1.0 to 1.4 kB each
(akerselva +1.44, bygdoy +1.44, bjorvika +1.43, akershus +1.41, radhuset +1.36, vigelandsparken +1.26, korketrekkeren +1.21, ekeberg +1.17, slottet +1.14, holmenkollen +1.00).
No image, sound or font file.

**Tests.** Run on the final code, one at a time.

| What | Result |
|---|---|
| viking's suite | 1184 pass, 0 fail in 371.7 s; origin/main in the same hour 1178 in 359.6 s (+12 s, limit +20) |
| the same with `REACH=classic` | 1184 pass, 0 fail |
| the classic proofs | 32 pass |
| the frame walk with `TYPE=system` | 55 pass |
| the mirrored walk | 33 pass, 1 fail (Korketrekkeren), as origin/main |
| landing, qr, maze, pixelkit (also with `REACH=classic`) | 18, 23, 269, 233 pass, 0 fail |

**The run files.** All 51 (17 levels in classic, in snappy, and in snappy by its own routes) byte-identical to the last order's; the maze's runs and its ghosts too.

**The links.** `tools/links.ts` whole in one run: 332 of 332 addresses came up as named.

**Contrast.** `palette.test.ts` holds each place's most light and most shade 10 or more off every role. A check of the real pictures' pixels as well: what comes within 10 of a role
is backdrop only (at Bjørvika a band of the sky round the sun and windows that were lit before, under 0.5 % of the view; Bygdøy's tree crowns under 0.5 %;
Akerselva under 0.2 %; at Slottet and Bygdøy the glow round the sun, up to 2 % of the view, comes near the pale
blue of the calm outline, which nothing up there wears).

**Item 5.** `light.test.ts` started at 57, 58.8 and 59.4 seconds past the minute, so that it ran across it: 12 pass each time.

## 6. Found on the way

- **Rådhuset's far view stands higher the higher he climbs** (`up()` in its file) and is moved again by `farPass`; light on it has to reckon with both. It does so in its
  own `air`. No other lit place has it.
- `docs/adr/README.md` had no row for 0101; added with 0102's.
- `render/palette.test.ts` held no light but the soft shadow's; it holds each place's most light and most shade now, and the bands on the pieces' sides.
