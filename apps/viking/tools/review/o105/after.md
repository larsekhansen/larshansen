# Order 105: after

The branch `turned` (code final at `61fc3c6`; docs after it). Scratch: `~/.cache/claude-scratch-larshansen/o105/` (`O` below). The
measures chain is `O/bin/measures105.sh` (order 104's, each step checking its input first), its log `O/work/measures.log`; the
materials' pictures follow it (`O/bin/matshots.sh`, waiting for the chain's `MEASURESDONE`).

## 1. The items

1. **The materials that could not turn (#303 item 1, #369): partly.** Brick, marble, stone's light, the water's shade and the sand band
   have value steps by their own logic (ADR 0087, `held`); the props' wood was not reached (its planks are drawn by each prop's own
   painter in `alive/props.ts`, not by one piece; it is the least seen of the six). The levels' own stone with no lighter tone of its own
   has no room for a catch of light. Table in section 2.
2. **Ekeberg's trees (#303 item 3): done.** Its one regression at hand-back, a new hole in the mirrored walk at Ekeberg, was a false
   hole in the depth check, which the lead mended (section 5, "Finished by the lead"). The evening oaks at depth 0.2 are crowns of lit clumps in a softened five-tone ramp with a
   hazier farther row between them (dropped below the quality ladder's top rung); the quarry's birch is a crown. Drawn once and copied.
   Desktop, before and after: the hillside reads as a wood, not a row of blobs (`O/shots/before-desk/ekeberg.png`, `after-desk/`).
3. **Korketrekkeren's snow (#371 item 1): done.** One cached strip a ledge of the run (96 along it): layers, clods into the dusk's blue,
   a stone's hump, a drift's edge, an old ski track, a spruce twig. 54 % to 14 % plain, 60 % to 23 % at a glance (section 3).
4. **The loud-view measure (#371 item 4): done.** `behind.ts` counts a colour under a value of 0.25 as unsaturated and prints both.
5. **Rounder clods (#371 item 2): looked, left.** In the pictures on their side at 390 px tall (Ekeberg, Gamlebyen, Nordmarka;
   `O/shots/before-side/`) the deep earth reads as soil with a fine grain; no clod reads as a block, and Nordmarka's is under its night.

## 2. The materials

What each got (`bun tools/glance/ramps.ts --md`, before and after in `O/work/ramps-{before,after}.md`; walls of tiles before | after at
4x, the same pieces the page copies, `apps/viking/tools/review/o105/swatch.ts`: `O/crops/swatch-*.png`, all in `swatch-all.png`):

| Material | Seen | What it got | Where the ratchet stopped it |
|---|---|---|---|
| Stone's light | dressed blocks in 9 levels | a fifth tone #989289 over the light #8c857a (5 L*, chroma x0.8, held whole) where a block's lit top meets its lit side; one block in eight whose face is its light gets a lit top in it | Held within the material's own tones: only the quay's granite (its kerb is lighter) has room; Slottet's, Gamlebyen's, Bjørvika's, Vigelandsparken's and Ekeberg's own stone have no lighter tone and keep four. Its hue still cannot turn (a coin's copper, his skin) |
| Brick | Rådhuset's walls | a lit tone #a25f50 (6 L* over the face #9b4a3a, chroma x0.8, held whole): each brick's top lit, its right end in shade over the mortar's dark line; one brick in twenty lighter | Its hue cannot turn (an enemy's red, a coin's copper); the lit tone is no nearer any role than the wall's kerb |
| The water's shade | every level's lane water | a darker band under the lit top, broken by flecks | Its shade cannot turn (his blue): value only, existing tones |
| The sand band | Bygdøy's beach | ripples every eight pixels, lit along their tops, shaded under | Existing tones only |
| Marble | Langkaia's Opera | slabs bevelled (lit top and left, shaded foot and right), the vein soft | Its shade cannot turn cool (an enemy's mint); existing tones only |
| The props' wood | props in 5 levels | not reached | |

The colour tests (`render/palette.test.ts`, `warning.test.ts`, `alive/ground.test.ts`, `alive/craft.test.ts`) pass as they are: 39
and 5 of 5 on the item's commit, and the whole suite (below).

## 3. The plainness under the lane

`bun tools/glance/plain.ts --md --places=middle.tsv` on the final code (before: `before.md`, the same table as order 104's after):

| Level | Cells under the lane | Plain (62 of 64) | Share | Plain at a glance (56 of 64) | Share | Drawn as |
|---|---|---|---|---|---|---|
| langkaia | 0 | 0 | none | 0 | none |  |
| akershus | 72 | 0 | 0 % | 0 | 0 % | fortress 72 |
| radhuset | 148 | 0 | 0 % | 0 | 0 % | earth 74, rh-quay 74 |
| slottet | 0 | 0 | none | 0 | none |  |
| holmenkollen | 0 | 0 | none | 0 | none |  |
| akerselva | 130 | 0 | 0 % | 1 | 1 % | ak-rock 130 |
| nordmarka | 410 | 15 | 4 % | 128 | 31 % | nm-floor 410 |
| stortinget | 320 | 0 | 0 % | 11 | 3 % | st-concrete 266, st-floor 54 |
| ekeberg | 326 | 10 | 3 % | 38 | 12 % | ek-grass 281, ek-quarry 45 |
| nabolaget | 288 | 50 | 17 % | 92 | 32 % | nb-street 196, the level's own 92 |
| bygdoy | 250 | 42 | 17 % | 81 | 32 % | by-hall under 171, bed 36, the level's own 24 |
| vigelandsparken | 458 | 2 | 0 % | 25 | 5 % | vg-path 104, vg-soil 1 104, vg-soil 2 104 |
| korketrekkeren | 553 | 77 | 14 % | 129 | 23 % | the level's own 553 |
| ostensjovannet | 520 | 29 | 6 % | 145 | 28 % | the level's own 468, ov-bank 52 |
| bjorvika | 320 | 0 | 0 % | 54 | 17 % | bj-glass 224, bj-concrete 96 |
| gamlebyen | 180 | 14 | 8 % | 33 | 18 % | earth 180 |
| encore | 6 | 0 | 0 % | 0 | 0 % | earth 6 |
| all | 3981 | 239 | 6 % | 737 | 19 % | |

Korketrekkeren 54 % to 14 % (62 of 64) and 60 % to 23 % (56 of 64); every other level as it was (none of their ground under the lane
at the middle is brick, marble, quay or sand: the stone's catch, the brick and the sand's ripples are in walls and beaches elsewhere).
All levels: 12 % to 6 %, 24 % to 19 %. Every level is under 40 % by both bars.

## 4. The loud views behind the lane

`bun tools/glance/behind.ts --md` (with the night) and `--plain`, each with order 105's floor and without it (`O/work/behind-now.md`,
`behind-plain-now.md`; before: `before.md`):

| | With the floor, before | With the floor, after | Without it, before | Without it, after |
|---|---|---|---|---|
| With the night | 1 (Nabolaget 3360) | 1 (Nabolaget 3360) | 19 (Nordmarka 17, Nabolaget 2) | 19 (the same) |
| `--plain` | 1 (Nabolaget 3360) | 1 | 1 | 1 |

The only backdrop that moved: Korketrekkeren's (its snow under the run is drawn with its backdrop), s90 0.19 to 0.20 with the night,
far under the loud bar (0.61). Nothing behind the lane became louder.

## 5. Measures

- **Tests:** the viking suite after each item's commit: 993 pass, 0 fail (item 1: 362 s; items 2 and 3: 338 s).
- **tsc:** 0 lines in every app and package; the root check 144 lines, the same as origin/main's (`O/work/tsc.txt`).
- **Build:** `bun run build` exit 0; the first script 58,446 bytes gzipped (origin/main 58,449; the bound 58,500).
- **Order 51's walk** (380 frames, every level every 22 columns, by day and under its own sky, iPhone upright): origin/main's taken
  today is byte-identical to order 104's final walk (380 of 380: the base is deterministic). The branch's: 188 identical, 192 differ,
  by level (frames, changed pixels): Korketrekkeren 20, 911,384 (the snow under the run); Rådhuset 20, 178,563 (the brick, the water);
  Ekeberg 20, 169,373 (the woods); Langkaia 20, 43,077 (the marble, the water); Akershus 10, 14,943 (the quay's catch of light); Bygdøy
  22, 8,788 (sand, water); then the water's band in Vigelandsparken, Gamlebyen, Bjørvika, Østensjøvannet, Akerselva, the encore (under
  4,000 each) and Slottet 2 (116). The most changed, `korketrekkeren-c176-own.png` and `radhuset-c176-day.png`, looked at: the snow's
  layers and marks quieter than the run's edge and the figures; the brick tower's lit tops (`O/work/walk-final.txt`).
- **Draws** (ADR 0063: each level's heaviest frame over order 86's 85 places, rectangles and copies, `?debug&perf`;
  `O/work/perf-max.txt`): upright, every level +0.0 % but Ekeberg 4,951 to 4,551 (-8.1 %) and Korketrekkeren 2,074 to 1,774
  (-14.5 %); on its side (its 10 places) +0.0 % at most. Nothing grew.
- **Frame time**, the ten heaviest places (mean of two runs each side): upright 49.1 to 48.3 ms (Nordmarka's four heaviest at 72.7 to
  72.1 ms, 72.3 to 71.8, 57.8 to 55.8, 52.8 to 51.5); on its side 18.2 to 18.7 ms. Within the runs' noise.
- **The walls:** `tools/glance/repeat.ts`: 0 identical faces side by side (`O/work/repeat-after.md`).
- **The ramps** (`O/work/ramps-after.md`): brick #63342a #86402f #9b4a3a #a25f50 (L* 28 36 41 48; was 28 36 41 41), the quay's
  granite five tones #424a3f #67685d #7d776e #8c857a #989289 (L* to 61), marble and the water's ramps as they were (their steps are
  in where the tones are laid, not in new tones).
- **The mirrored walk** (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`): **32 pass, 2 fail: worse than order 104's
  (33 pass, 1 fail, Korketrekkeren).** The new failure is Ekeberg: "844x390@3, the camera at its lowest (6, 225, rise -10): 287, 51,
  44 x 7", a hole in the far layers (`O/work/mirror-final.log`). Not fixed (found at hand-back, the chain running on the code). Likely
  cause: the oaks' crowns (`midOaks`) are ragged at their edges and open between their clumps where the ellipses were solid, so a band
  between the far ridge and the hillside's fill that the ellipses covered shows through at that camera. A fix that keeps the coverage
  exactly: under each front-row crown, one more copy of the old ellipse as a silhouette in the hillside's fill colour
  (`mix(HILL.oakDark, HILL.ridge, 0.35)`, already painted), stamped once; Ekeberg's draws would still be under origin/main's.
- **Finished by the lead** (the lead's own words, after the hand-back). The mirrored walk's Ekeberg hole was not a hole. The far layer
  at depth 0.12 is the Scream's sky, its bands painted in that layer; the depth check (`render/depthcheck.ts`) counted the bands as a
  layer standing in the sky, so the sky between the lowest band and the far ridge under it, covered at rest by the farther row of oaks
  (drawn only on the quality ladder's top rung) and open at the camera's lowest, looked like a fresh, enclosed hole. A player sees sky
  there, as on origin/main above the ridge. Tried first and not enough: a solid ellipse under each crown, a higher wood fill. The
  mend (`74b8abe`): `Art.farSky` (`levels/types.ts`), the colours a level paints as sky in its far layer; the depth check leaves them
  open; Ekeberg names `HILL.bands`. No level's picture changed (it is the check's, not the game's). The full mirrored walk after the
  mend: 33 pass, 1 fail, as order 104's: only Korketrekkeren's known gap ("844x390@3, the camera at its furthest from rest (2585, 242, rise 30): 44, 44, 39 x 22"), Ekeberg passing (`O/work/mirror-lead.log`). The chain on the code (`61fc3c6`), `O/work/measures.log`: the three suites 993 pass 0 fail each (main 346.9 s,
  branch 330.8 s, REACH=classic 343.8 s); the classic proofs 32 pass 0 fail; the packages' tests pass; the front page 28 of 28
  byte-identical; `hear.ts --check` exit 0; links 244 of 244; the run files 51 of 51 the same, the maze's runs differing only in 4 path
  lines; the ghosts `07b7a1800948` before and after. The materials' places (`O/crops/mat-*.png`) came out mostly beside the material
  (brick's shows Ekeberg's hill, not Rådhuset's wall): the swatches are the evidence; the crops' places stay with the backlog.
- **Still running at hand-back** (`O/work/measures.log`): the three suites with timing, the classic proofs, the packages' tests, the
  front page, `hear.ts --check`, links, the run files and the maze; then the materials' pictures.
  The chain is process group 2015267 (`O/bin/measures105.sh`), the materials' pictures' waiter group 2043098 (`O/bin/matshots.sh`). To
  stop them: `kill -- -2015267; kill -- -2043098`, then `bash O/bin/stop.sh 5185 5186 5187 5188` and remove `/tmp/tmp-*.xpi` of ours.

## 6. Pictures

- Every level's middle after, on its side, upright and at desktop size: `O/shots/after-{side,upright,desk}/` (before: `before-*`).
- The materials, swatches: `O/crops/swatch-*.png`. The materials' places at desktop, before | after: `O/crops/mat-*.png` (after the
  chain).
- The first five to look at: `O/crops/swatch-brick.png`, `O/crops/swatch-marble.png`, `O/shots/after-desk/ekeberg.png` (the hillside
  above the path, against `before-desk/`), `O/shots/after-side/korketrekkeren.png` (against `before-side/`), `O/crops/mat-brick.png`.

## 7. For Lars (what only a person can judge)

Does Rådhuset's brick read as brick on a phone, or as a pattern; is any brick too pale? Do the Opera's slabs read as marble? Do
Ekeberg's woods read as woods, and are they too grey? Does Korketrekkeren's snow read as deep snow? (`docs/games/handbook/for-lars.md`.)

## 8. Undo, each in one line

- Brick: `BRICKS` back to `[..., BRICK.red, BRICK.red]`, `flat: true`, and the `g.brick` branch out (`alive/ground.ts`).
- Marble: `flat: true` on `MARBLE`; the vein's `hash(v, x, cy, 17)` out.
- Stone: `toned`'s `catches` step and the `t = 4` line in `blocks` out.
- Water: row 1 of `top()` back to `FACE` with its flecks (`alive/water.ts`).
- Sand: the two ripple lines out of `earth`'s `"sand"` case.
- Ekeberg: `midOaks` and `quarry`'s birch back to `d26390c`'s.
- Korketrekkeren: `theRun` back to `d26390c`'s two rectangles a ledge and the lines every two pixels; `bodyAt` and its tables out.
- The tool: `FLOOR` and the second column out of `behind.ts`.

## 9. Departures, doubts, found and not fixed

- `held` (a new rule beside `kept`): a value step may come as near a role as the material's own nearest tone, not only as near as the
  tone it replaces or `FAR`. It is how anything got room; the colour tests pass. The lead should judge whether that reading of "the
  ratchet is not loosened" stands (ADR 0087, point 1).
- The props' wood not reached (item 1's last).
- The first materials' shots by `?x=` came out as sky and sea (the level not under him); the places are now the route's steps
  (`O/work/mat.tsv`), taken after the chain.
- Ekeberg's woods may read a little grey at the top rows of the farther row; Lars's eye decides.

- The mirrored walk's new hole at Ekeberg (section 5): a false hole in the depth check (the Scream's bands counted as a layer); the
  lead mended the check with `Art.farSky` (`74b8abe`). Other levels that paint sky in a far layer have not been looked at for the same.

## 10. The branch

`turned`, from origin/main with the order (`d26390c`): `794c522` (item 4), `a49ea48` (item 1), `8ab8fa9` (item 2), `61fc3c6` (item 3),
docs after. Not pushed.
