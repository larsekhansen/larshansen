# Order 88: before

Vikingfjorden on the branch `craft` at its first commit (8ac4c51: origin/main 3180b8f, order 87 merged, and the order), before any
change. The order: `docs/games/orders/88-the-craft-of-the-pixels.md` (the aspect map's V2: G35, G36, G37).

Pictures (each level's start and middle under its own sky, the places of order 86; at 1280 x 800, where an art pixel is four screen
pixels, and on the iPhone upright as it shows them): `~/.cache/claude-scratch-larshansen/o88/shots/before/desktop/` and `.../iphone/`.

## The materials' ramps (G35)

`tools/glance/ramps.ts --md`: each material as the game draws it, darkest first; each tone's lightness (CIE L*); the hue (CIELAB) it
turns a step where both tones have colour enough to have one (chroma 4 or more; "grey" where one has not), "+" where the lighter tone
is the warmer and "-" where it is the cooler; and its range, L* and CIEDE2000, darkest to lightest.

| Family | Material | Tones | L* darkest to lightest | Hue a step (degrees; + warmer toward the light) | Range: L*, CIEDE2000 |
|---|---|---|---|---|---|
| stone | quay granite | #4b4741 #6c665e #7d776e #8c857a | 30 44 50 56 | 3, 3, 1 | 25, 23.5 |
| stone | fortress | #5c5750 #6c665e #7d776e #8c857a | 37 44 50 56 | 1, 3, 1 | 19, 18.1 |
| stone | marble | #c9c8c0 #d6d5cd #e4e3dc #f3f2ee | 80 85 90 95 | 0, grey, grey | 15, 9.8 |
| stone | rock | #3f3b38 #5f5c58 #736e66 #7d776e #918b84 | 25 39 47 50 58 | grey, grey, 1, 6 | 33, 29.8 |
| earth | earth (langkaia) | #4e3826 #503823 #6b4a2f | 26 26 34 | +1, -2 | 9, 8.0 |
| earth | its top (langkaia) | #b9a36d #c9b47f #d8c590 #dfcfa4 | 68 74 80 83 | 1, -2, 0 | 16, 12.0 |
| earth | earth (akerselva) | #4e3826 #503823 #6b4a2f | 26 26 34 | +1, -2 | 9, 8.0 |
| earth | its top (akerselva) | #3f7d35 #4d8f40 #5aa04a #78b16b | 47 54 60 67 | +0, +0, -1 | 20, 18.4 |
| earth | earth (vigelandsparken) | #68625b #706b63 #958e84 | 42 45 59 | 7, 2 | 17, 17.5 |
| earth | its top (vigelandsparken) | #958e84 #b0aaa0 #cbc5bb #d4cfc7 | 59 70 80 83 | -4, 0, 1 | 24, 18.3 |
| earth | the bed under water | #1b475b #195672 #355868 | 28 34 35 | -4, +8 | 7, 6.1 |
| foliage | mid-ground tree | #4a5f48 #5b7354 #71876a | 38 46 54 | +4, 0 | 16, 15.3 |
| foliage | mid-ground spruce | #33473d #40574b #536a5d | 28 35 43 | +1, +2 | 14, 12.0 |
| foliage | park lime | #46703a #5f8f46 #79a85a | 43 55 64 | +4, +2 | 21, 20.7 |
| brick | brick | #63342a #86402f #9b4a3a | 28 36 41 | +2, -2 | 14, 13.1 |
| brick | mill brick | #70382a #8a3e2c #a14a35 #b06755 | 30 36 42 51 | 0, 0, -1 | 21, 18.7 |
| wood | jetty planks | #5a3d24 #7d5630 #9a6a3a #b38f6b | 28 40 49 62 | +3, 0, +3 | 33, 31.9 |
| wood | deck | #5a3d24 #7d5630 #9a6a3a #b38f6b | 28 40 49 62 | +3, 0, +3 | 33, 31.9 |
| wood | crate | #3d2612 #6e4824 #7d5530 #9a6a3a | 18 34 40 49 | +2, 0, +2 | 31, 26.4 |
| wood | wood (props) | #5a3d24 #6d4b2b #9a6a3a #b38f6b | 28 35 49 62 | +2, 1, +3 | 33, 31.9 |
| water | lane water | #2a6384 #2b6a8e #34759e #3d7fae #99c2db #d6eef9 | 40 42 47 51 76 93 | 0, 3, 3, +14, +11 | 53, 43.9 |
| cloud | the kit's day cloud | #ffffff | 100 |  | 0, 0.0 |
| cloud | a place's cumulus | #d0deeb #d7e0eb #e7edf3 #f5f8fa #ffffff | 88 89 93 97 100 | 7, grey, grey, grey | 12, 10.3 |

What it says: no material turns more than 4 degrees of hue a step but the water's foam (where its lightest tones are the foam's white
mixed in); stone is grey to grey (3, 3, 1); the earth under every lane is three tones of which two are the same lightness (26 and 26:
`mix(fill, INK, 0.38)` and `mix(fill, black, 0.25)`), 9 of L* from its darkest to its lightest; the trees are three tones of one green;
the kit's cloud by day is one white. Every ramp here is made by mixing a colour toward the game's near-black (a warm brown-black,
`INK`, so the shadows go brown) or toward white (so the lights go chalky): the lights are never warmer and the shades never cooler.

## What stands right behind the lane (G36)

`tools/glance/behind.ts --md`: for every level and the encore, the view (320 x 200 art px, the camera where it rests on the street)
every 160 px along the level, by day: the street's own backdrop (`art.back`, with the street's haze toward the level's air as the page
draws it) and the mid-ground (with its haze), as saturation and value (HSV) weighted by the area each colour covers.

The figures' middle saturation 0.71, their middle value 0.90; loud: the loudest tenth (s90) 0.61 or more where it covers 10 % of the view or more.

| Level | Backdrop behind the lane: s50 / s90, v50 (whole level) | Its loudest view: s90 at x (share) | Mid-ground: s50 / s90, v50 | Loud views |
|---|---|---|---|---|
| langkaia | 0.41 / 0.62, 0.70 | 0.63 at 160 (17 %) | 0.09 / 0.09, 0.61 | 5: 160, 320, 3040, 3200, 3360 |
| akershus | 0.07 / 0.10, 0.36 | 0.10 at 3360 (43 %) | 0.19 / 0.19, 0.57 | none |
| radhuset | 0.21 / 0.43, 0.66 | 0.22 at 320 (19 %) | 0.01 / 0.01, 0.62 | none |
| slottet | 0.20 / 0.38, 0.77 | 0.46 at 800 (49 %) | 0.02 / 0.02, 0.64 | none |
| holmenkollen | 0.10 / 0.33, 0.80 | 0.14 at 3520 (11 %) | 0.03 / 0.03, 0.68 | none |
| akerselva | 0.27 / 0.61, 0.65 | 0.66 at 3840 (11 %) | 0.22 / 0.22, 0.56 | 2: 3680, 3840 |
| nordmarka | 0.48 / 0.48, 0.34 | 0.60 at 0 (23 %) | 0.15 / 0.15, 0.51 | none |
| stortinget | 0.08 / 0.21, 0.85 | 0.45 at 960 (69 %) | 0.04 / 0.04, 0.45 | none |
| ekeberg | 0.14 / 0.32, 0.57 | 0.63 at 0 (20 %) | 0.20 / 0.20, 0.49 | 1: 0 |
| nabolaget | 0.09 / 0.54, 0.66 | 0.72 at 3360 (25 %) | 0.03 / 0.03, 0.68 | 8: 160, 320, 640, 800, 2560, 2720, 3200, 3360 |
| bygdoy | 0.08 / 0.39, 0.87 | 0.63 at 640 (12 %) | 0.10 / 0.10, 0.62 | 2: 640, 800 |
| vigelandsparken | 0.57 / 0.60, 0.61 | 0.60 at 320 (18 %) | 0.10 / 0.10, 0.64 | none |
| korketrekkeren | 0.07 / 0.16, 0.94 | 0.38 at 0 (20 %) | 0.03 / 0.03, 0.68 | none |
| ostensjovannet | 0.30 / 0.40, 0.57 | 0.31 at 3840 (12 %) | 0.15 / 0.15, 0.55 | none |
| bjorvika | 0.06 / 0.07, 0.41 | 0.07 at 2080 (12 %) | 0.05 / 0.05, 0.58 | none |
| gamlebyen | 0.09 / 0.45, 0.35 | 0.45 at 2880 (29 %) | 0.15 / 0.15, 0.52 | none |
| encore | 0.18 / 0.21, 0.21 | 0.21 at 0 (21 %) | 0.10 / 0.10, 0.57 | none |

The loud views and what makes them loud (`.scratch` script, the colours of saturation over 0.5 that cover most of each loud view):
- **Langkaia** 160 and 320: the red and ochre painted wood of Oslo's houses (`PAINT.red` #a8432f, 0.72; `PAINT.ochre` #d6a347, 0.67);
  3040 to 3360: the saunas' red (#b04a35, 0.70) and their wood (#9a6a3a, 0.62).
- **Akerselva** 3680 and 3840: the mills' red brick and its painted red (#a8432f, 0.72; #6d2a24, #7b2d26).
- **Ekeberg** 0: the painted red of the wooden houses at its start (#a8432f).
- **Gamle Oslo** (eight views): its painted red and ochre houses, Kruttverket's brick (#a2533f, 0.61), a blue enamel sign (#1f62b3,
  0.83). By day: its own hour is a winter night, whose tint quietens all of it.
- **Bygdøy** 640 and 800: the boathouses' painted red.
- Near it: Vigelandsparken 320 and Nordmarka 0 (0.60: the pond's and the lake's water, #3d7fae, drawn in the street's backdrop).

The mid-ground is quiet everywhere (its middle and its ninetieth percentile are its bank's colour: the bank covers most of what it
paints); its pieces are hazed by `midHaze` (0.18 by default).

Repetition: the textured set lays every tile of a material from four variants by a hash of its place (ADR 0049), so a wall of quay
granite or fortress stone, or a field of earth, is four pieces repeated; on a wall 20 tiles wide (Akershus's quay, the picture above)
each piece shows five times, and the crack (one variant) shows a quarter of the tiles' faces.

## The sub-pixel motion (G37)

- The camera's place (`camXf`, `camYf`, in art pixels) is floored to whole art pixels for drawing (`aim` in the kit's `camera.ts`).
- Each depth's canvas is drawn at whole art pixels of its own and moved by what is left (`nudge` in the kit's `stage.ts`): the rest in
  art pixels times `k`, rounded to device pixels, as a CSS transform. So every layer glides by device pixels.
- What is drawn on the street's canvas (the lane, him, the enemies) moves with it, by device pixels as a whole; within it, a thing is
  placed at whole art pixels.
- Nothing in DESIGN.md says so.
