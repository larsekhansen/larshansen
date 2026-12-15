# Order 96: a sky never empty

Written 15 December 2026 by the lead session, after order 95 (every fight in view). This order covers the aspect map's V5 (depth,
parallax and layering: 3.5 of a target 5, weight 3, priority 4.5, the highest the lead can move without a person's ears).

Lars plays on an iPhone held upright. Upright, the view is tall and narrow, and the top half of it is sky: in the troll's fight,
everything above the trees is one flat blue. Silksong never leaves a part of the screen with nothing in it; its far layers are quiet but
alive. Order 82 put stars, thin clouds and a lit ridge into the upright sky after dark, and order 86 put moving air into every level.
Still, Gamlebyen's upright night sky is 58 % plain and Østensjøvannet's 39 %. By day the clear looks made Bygdøy, Holmenkollen and the
encore plainer still (#256). The kit's falling snow crosses the stretch he reads in Holmenkollen and Gamle Oslo (#289). Order 86 left
small depth faults too (#290).

## Why

- **#256:** the upright sky is still more than half plain in places.
- **#289:** the kit's snow falls over the stretch he reads in Holmenkollen and Gamle Oslo.
- **#290:** depth's loose ends after order 86: Akershus's mid-ground pops, unhashed seeded streams, a band piece at Østensjøvannet,
  and what moves in a second counted in only three levels.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/aspects/README.md`, and V5 and V1 in `model.md` and `state.md`;
  - `docs/games/COLOUR.md` (each level's hour, weather and mood);
  - ADRs 0063, 0064, 0066, 0068 and 0077, and the records of orders 81, 82 and 86;
  - the three issues above.
- **Then the code:**
  - the viking game's `alive/upright.ts`, `alive/heavens.ts`, `alive/air.ts`, `alive/midground.ts`, `alive/band.ts`;
  - `render/backdrop.ts`;
  - `game/framewalk.ts` (`airFaults`);
  - the kit's `sky.ts` (`snowfall`), which is shared with the front page;
  - `upright.test.ts` (the sky counts).
- **Branch.** The lead has made `sky` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time, with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f` with a pattern that matches your own shell's command
    line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o96/`.
  - `links.ts` has outgrown its 20-minute limit. Run it in two parts, or raise its limit in the tool.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`.
  - ADR 0014 stands.
  - The front page's 28 pictures stay byte-identical. Anything in the kit is opt-in for the viking page.
- **Keep it lean.** No tool rebuilds, and no measuring runs beyond what the measures below need. Run the full measures once, at the
  end.

## The rules that cannot bend

- **Nothing of play changes.** Every run file (classic, snappy, snappy's own routes) and the maze stay byte-identical. Leave the
  sheep's seeds (#290, item 3) alone.
- **The sky never pulls the eye from him.**
  - Nothing new in the sky is as bright, saturated or quick as a figure or a tell.
  - Everything stays off the stretch he reads, as order 86's `airFaults` checks.
  - It stays within the level's hour, weather and mood in `COLOUR.md`.
- **Quiet:** far things move slowly or not at all. Reduced motion stills whatever moves. Nothing flickers faster than 3 times a second.
- **The first script** stays under 59,700 bytes gzipped (59,398 now). Sky art loads with the depth files, not the first script.
- **Frame time:** within 2 % at the heaviest places, upright on the Pi.

## 1. Something in the upright sky at every hour (#256)

Upright, in every level and the encore, by day and after dark, the share of plain sky (the measure `upright.test.ts` already counts)
is at most 30 % in every level. Say each level's share before and after. Use what fits the place and the hour:
- **Day:** high thin cloud in bands, a far flock now and then, a plane's contrail on a clear day, gulls by the sea.
- **Dusk and night:** the moon with a soft halo where the level's light allows it, a plane's blinking light crossing slowly, thin cloud
  lit from below by the city, aurora only where `COLOUR.md` gives the north a show.
- **Weather:** under a grey cover, the cover's own shape (darker bellies, a lighter seam) rather than empty grey.

Draw it in the game's pixel hand and its ramps. A gradient alone is not something in the sky.

## 2. The kit's snow keeps to the rule (#289)

On the viking page the kit's snowfall keeps off the stretch he reads, as order 86's own air does. Do it by thinning flakes there, or by
drawing them behind the lane there, opt-in so the front page stays byte-identical. `airFaults` should count the kit's snow too, and
show none.

## 3. Depth's loose ends (#290)

1. Akershus's mid-ground pops where the street steps: none, or say why one must stay.
2. `starSheet`, `flakeSheet` (in `alive/upright.ts`) and `seeded(53)` (in `render/backdrop.ts`): check whether they bunch, and hash them
   if they do.
3. Østensjøvannet upright: the band piece on the near bank. Look, and move it if it draws the eye.
4. What moves in a second: count it in all sixteen levels and the encore, not three.

## Pictures, and looking at them

- **Every level upright** (390 x 844), by its own hour, before and after: one sheet.
- **Gamlebyen and Østensjøvannet at night,** and Bygdøy, Holmenkollen and the encore by day: before and after, larger.
- **Holmenkollen and Gamle Oslo:** the snow over the read zone, before and after.
- **Akershus:** the mid-ground where the street steps.

Look at every one. Does the sky have something in it? Does anything in it compete with him?

## Docs, in the same change

- **ADR 0078** (a sky never empty). Add its row in `docs/adr/README.md`, and amend 0068 and 0064 where they change.
- **DESIGN.md** and **COLOUR.md:** what each level's sky holds.
- **HANDOVER:** a section for order 96.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building), lessons and resources;
  - `for-lars.md`: a few levels upright to look at, with a switch to compare (`?debug&sky=0` or similar).
- **`apps/viking/tools/review/o96/`:**
  - `before.md` and `after.md`;
  - `aspects.md`, with your score for V5 (V5.1, V5.3, V5.5), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and from the root;
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - every run file (classic, snappy, snappy's own routes) and the maze, byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched);
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames changed and why. Only the sky and the snow may differ.
- **`airFaults`:** none, with the kit's snow counted.
- **links.ts** passes, and every for-lars address comes up as named.
- **Time:** suite time no more than 15 s more than `origin/main` the same hour. Frame time within 2 % at the heaviest places, upright
  and on its side.

## If you cannot do all of it

In this order:
1. Item 1, the upright sky: the plainest five first (Gamlebyen and Østensjøvannet at night; Bygdøy, Holmenkollen and the encore by day).
2. Item 2, the snow.
3. The rest of item 1.
4. Item 3, depth's loose ends.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each item is done.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The sky:** each level's plain share upright, before and after, and what its sky now holds.
3. **The snow:** `airFaults` before and after.
4. **The measures:** tests, tsc, sizes per chunk, the front page, run files, maze, the walk, suite time and frame time.
5. **Pictures** under `~/.cache/claude-scratch-larshansen/o96/shots/`, with the first five to look at.
6. **For Lars:** what only a person can judge. Is the sky alive but quiet?
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Confirm nothing of yours is left running.
