# Order 58: the upright leftovers: what was looked at first

Order 46's table (`o46/after.md`, and order 45's before it) marked again as the game stood on `origin/main` at `9f49e9b` (after order 57),
on a phone held upright. Lars has not played; this is a look, not a judgement of play.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o58/`: `shots/before/390/` and `shots/before/360/`
(every address below at 390 x 844 and 360 x 640), `work/` (the address lists, the places, the measures, the composites as PPMs and sheets), `bin/`
(the scripts), `main/` (an archive of origin/main with its node modules: its build, its runs, its suite).

## How it was looked at

- **Where**: every level and the encore at five places, by how far along the level the scripted route has come (`bin/places58.ts`: the start, a
  quarter, the middle, three quarters, the end; at a boss the end is its fight, 150 steps after it wakes), by day and under the level's own sky,
  and Langkaia also in winter (its sky follows the clock, and from December snow falls there); the encore's route stands on the stage for its
  whole fight, so its four later places are one, and its fight was taken at four moments too (330, 760, 1030 and 1300 steps); the line map in
  three states (line 1 only, both lines, all of it) by day, at night and in winter. 161 addresses (`work/all.tsv`, `bin/addresses58.py`), at
  390 x 844 and 360 x 640, as a phone shows them: a pixel ratio of 3 with the pad up, the page laid out again before the picture (order 45's
  `bin/upright.ts`).
- **The measure**: the upright test's own (`render/upright.test.ts`): a row is plain where under 1 % of its pixels stand more than 24 off their
  right or lower neighbour, drawn as the test draws a frame (the sky and what the level adds, the far layers shifted, washed and tinted, the
  street and what lies under it; what moves and he are not drawn), at the same five places, both sizes and both skies (`bin/flats58.ts`, a
  copy of `render/uprightframe.ts`, `bin/mkuf.sh`). The test measures the **longest** plain run; it is under a fifth of the screen everywhere,
  and it misses a plain sky broken by one streak or a small cloud, which is how most of these skies are plain. So this look also counts
  **every** plain row over his head and under his feet, wherever it lies, as a share of the screen under the bar (`work/flats-main.tsv`).
- **And the eye**: each level's five places side by side (`work/sheets-main/`, from the composites; and the phone pictures).

## The table again

Marks upright, 1 the screen used, 3 most of it plain or a band that reads as the wrong thing. Order 46's mark, the mark now (before this
order's drawing), the longest plain run over his head and under his feet (the most of the five places, both sizes, both skies), and all plain
rows over and under (the most, and the mean over the places).

| Level | Order 46 | Now | Longest over / under | All plain over (most, mean) | All plain under (most, mean) | What is plain, and whether its idea holds |
|---|---|---|---|---|---|---|
| Langkaia | 2 | 2 | 0.09 / 0.06 | 0.39, 0.21 | 0.30, 0.10 | By day the upper sky between the streaks and the kit's small clouds is plain blue at the quay (the sky is 43 % of the screen there). After dusk stars and curtains. The water and the marble go down in their tones (order 46) |
| Akershus | 1 | 1 | 0.10 / 0.00 | 0.31, 0.19 | 0.00, 0.00 | The far view at his eye from the walls; the sky the same day sky as every other day level. The hoist's beam hangs in the air over the moat with nothing under it, which upright shows from the beam to the water (item 3) |
| Rådhuset | 1 | 1 | 0.08 / 0.05 | 0.30, 0.16 | 0.15, 0.05 | Filled by order 46; the towers fill most places |
| Slottet | 2 | 2 | 0.13 / 0.08 | 0.40, 0.24 | 0.21, 0.08 | 17 May's sky plain blue between the streaks and the small clouds, as order 46 left it |
| Holmenkollen | 1 | 2 | 0.12 / 0.03 | 0.39, 0.33 | 0.14, 0.08 | The grey cover's wash is smooth (the plainest sky by its mean); the falling snow over it is the kit's, as sparse upright as on a wide screen (110 flakes over a view two and a half times as tall as wide) |
| Akerselva | 2 | 2 | 0.13 / 0.05 | 0.34, 0.24 | 0.16, 0.05 | The upper sky plain between two streaks; Grefsenkollen behind the T-bane's hall at the start, as order 45 left it (a landmark behind the level's own nearer building) |
| Nordmarka | 2 | 2 | 0.11 / 0.01 | 0.29, 0.20 | 0.01, 0.00 | In play the forest's dark covers everything but the headlamp's circle: its idea, and it holds. Over the trees the dark is one flat dark: no star, though a summer night's sky has a few |
| Stortinget | 1 | 1 | 0.01 / 0.04 | 0.01, 0.00 | 0.05, 0.01 | Under the ground: holds |
| Ekeberg | 1 | 2 | 0.14 / 0.08 | 0.32, 0.23 | 0.23, 0.16 | The Scream's banded sky is its idea; the hillside under it dark wet earth (order 46). The fjord far below the viewpoint (order 46's flat place): its islands, ferry and far shore hold (0.03 longest under at the end) |
| Gamle Oslo | 1 | 2 | 0.19 / 0.08 | 0.46, 0.26 | 0.31, 0.11 | A winter night: stars thinning, the curtains, the moon (plain by the measure, as stars are fewer than one a hundred pixels of a row; not plain to the eye). The snow falling over it as sparse as Holmenkollen's |
| Bygdøy | 1 | 1 | 0.10 / 0.08 | 0.30, 0.15 | 0.23, 0.11 | Filled by order 46 |
| Vigelandsparken | 1 | 2 | 0.14 / 0.08 | 0.36, 0.23 | 0.21, 0.15 | The upper sky plain blue over the park (the same day sky) |
| Korketrekkeren | 1 | 2 | 0.14 / 0.11 | 0.31, 0.24 | 0.32, 0.25 | The upper evening sky; under him on the run the slope's own snow with its small spruces and stakes (the level's scenery, not a band: left). No snow falls here (its sky is a clear evening's) |
| Østensjøvannet | 1 | **3** | 0.13 / 0.03 | 0.38, 0.25 | 0.27, 0.15 | **Under the lake**, past the map's foot, the bed's one tile goes on repeating to the screen's foot: a dim blue the height of a third of the screen beside the island's layered mud, which reads as deep water under a shallow lake (it is not order 46's water: the lake is two tiles deep, its bed three, and the rest is the kit's `drawBelow` repeating the bed) |
| Bjørvika | 1 | 1 | 0.12 / 0.01 | 0.30, 0.12 | 0.03, 0.00 | The façades fill below him (order 45) |
| Gamlebyen | 1 | **3** | 0.15 / 0.10 | 0.45, 0.23 | **0.45**, 0.25 | Under the old town at night one dark earth with faint lines across the screen, the plainest ground of all; over it the night sky (its idea). The harbour at the prow (order 46's flat place): depth strips and the mooring hold |
| The encore | 1 | 1 | 0.08 / 0.07 | 0.25, 0.17 | 0.28, 0.21 | Its sky, the park's earth, the water mirror (order 46) hold; the stage's dark is its idea |
| The maps | 1 | 1 | | | | The bar is tall upright; in winter the snow falls as sparse as in the levels |
| Falling snow | (order 45's note) | 2 | | | | Wherever it falls (Holmenkollen, Gamle Oslo; Langkaia and the map from December to February): the kit's 110 flakes over the view, so upright a third as many to a square of screen as on a desktop. Korketrekkeren has none (no level but those three skies snows) |

## The plain places, worst first

1. **Østensjøvannet, under the lake** (3): the bed's one tile repeated past the map's foot, a dim blue that reads as deep water under a shallow
   lake, beside the island's own layered mud.
2. **Gamlebyen, under the old town** (3): one dark earth across the screen at night, 0.45 of it plain.
3. **Slottet's 17 May sky** (2): 0.40 plain, blue between the streaks and the small clouds.
4. **Langkaia's sky by day at the quay** (2): 0.39; the first script's level, so anything added must come from feel's file.
5. **Holmenkollen's sky and its snow** (2): the smooth grey wash (the plainest mean, 0.33) under a sparse fall.
6. **Vigelandsparken's sky** (2): 0.36.
7. **Akerselva's sky** (2): 0.34; Grefsenkollen behind the hall at the start.
8. **The falling snow** wherever it falls (2): a third as thick upright as on a desktop.
9. **Korketrekkeren's evening sky** (2): 0.31 (its run's snow below is its own scenery).
10. **Nordmarka's sky in the dark** (2, its idea): one flat dark, no star.
11. **Akershus, Rådhuset, Bygdøy, Bjørvika's skies** (1): 0.30 or 0.31, the same day or evening sky as the rest; and Akershus's hoist's beam in
    the air (item 3).
12. Left by their ideas: Ekeberg's Scream sky, Gamle Oslo's and Gamlebyen's night skies, the encore's stage, Nordmarka's dark, Stortinget.

The three flat places order 45 named (Ekeberg's fjord far below the viewpoint, Gamlebyen's harbour at the prow, the encore's water mirror) were
given what is there by order 46 and the test names none of them since; looked at again here, each holds (the table's rows).
