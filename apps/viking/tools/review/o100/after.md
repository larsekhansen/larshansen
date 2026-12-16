# Order 100, after

The branch changes no game code: a review tool (`tools/review/rhythm.ts`), docs, ADR 0082. Every cut of a wait that was built was put
back (item 1), and the mirrored pad was not mended (item 2). So the standing shares and waits after are those of `before.md`, and the
run files must be order 99's byte for byte (the measures chain checks it).

## 1. The waits: cuts built, measured, put back

Each was built on `way`, met the 3 s rule on the routes, and was measured with the sloppy player on seeds 201 to 260 at k = 2 and 4
(three sets: the classic body, the snappy body on the classic routes, the snappy body on its own routes) against order 99's files
(`~/.cache/claude-scratch-larshansen/o99/sloppy/b99-*`). Columns: clears before and after, hearts a run at k = 2, at k = 4, both, runs
changed, gained, lost, hurts.

```
classic  stortinget        90-> 96   1.10->0.72   1.62->1.28   1.36->1.00 ( -26%)   120   21   15   163->120
snappy   stortinget        46-> 76   0.32->0.33   0.53->0.87   0.43->0.60 ( +41%)   120   47   17    51-> 72
snappyr  stortinget       113->113   0.32->0.33   0.53->0.87   0.43->0.60 ( +41%)   120    7    7    51-> 72
classic  slottet          120->120   0.03->0.30   0.27->0.48   0.15->0.39 (+160%)   120    0    0    18-> 47
snappy   slottet          120->120   0.68->1.18   0.87->1.48   0.78->1.33 ( +72%)   120    0    0    93->160
snappyr  slottet          120->120   0.68->1.18   0.87->1.48   0.78->1.33 ( +72%)   120    0    0    93->160
classic  ekeberg           77-> 69   1.38->0.70   1.42->1.67   1.40->1.19 ( -15%)   120   21   29   168->142
snappy   ekeberg           28-> 19   1.10->0.75   1.60->1.20   1.35->0.97 ( -28%)   120   13   22   162->117
snappyr  ekeberg          113->119   1.32->0.98   2.73->2.10   2.02->1.54 ( -24%)   120    7    1   243->185
```

| Level | What was built | Waits over 3 s after (classic / snappy) | Standing after (classic / snappy) | Bound | Kept |
|---|---|---|---|---|---|
| Stortinget | the local through the tunnel at 6 px a step (a leg of its own in the kit's path, `legs`), six locals, the express at 4.5 down its ramp and along the cavern, the local at 2.6 out of platform 2, boarding late at both platforms | none / none (tunnel 2.9 / 3.0 s) | 21 % / 22 % (36 / 42 before) | hearts -26 % / +41 % | no |
| Ekeberg | the tram from its street stop up the trestle at 4 px a step, boarding late; the hollow timed to the squirrel on the ring, the pond's and the quarry's calms taken later in the rest | none / one (the pond's gust, 3.4 s) | 21 % / 28 % (26 / 36) | clears 77 to 69, hearts -15 % / -24 %, clears 113 to 119 | no |
| Slottet | the pond's banner from column 51 and the school's from 111 march on at 1.2 and 1.6 px a step (he boards as before); a wait for the gull over the far bank | none / none | 28 % / 34 % (33 / 41) | hearts +160 % / +72 % | no |
| Bygdøy | not tried | | | | |

Why each moved: the hurts after a cut are at the timed things after it, met in another phase (Stortinget: the classic body's umbrella
hurts 60 to 31, bicycle 20 to 7; the snappy body's bicycle 12 to 22, umbrella 0 to 9. Slottet: the gull after the pond 6 to 15 and the
pigeon at 172 0 to 14 (classic); the gull at 175 14 to 71 (snappy)). A route wait that restored Stortinget's umbrella phase for the
perfect route took the classic body's umbrella hurts to nought (-38 %): it synchronises every sloppy run there. The patch is
`~/.cache/claude-scratch-larshansen/o100/work/item1-tried.patch` (Ekeberg, Slottet and the kit's `legs`; Stortinget's appended).

Standing share after: as before (`before.md`). No level was brought under 30 %.

## 2. The mirrored pad (#347): not mended

`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"` fails as on origin/main: at Slottet, Stortinget and Gamlebyen,
667 x 375 on its side (three notches), lifted 190.5 px (half: 187.5). The lift is at each level's first step, the camera at the map's left
edge, the mirrored jump (88 x 88) and the raised slot over it (70 x 66) behind him. Tried in `roomy` (`game/frame.ts`), put back
(`item2-tried.patch`): the raised slot made room for only ahead of him (jolts of 54 to 73 px on a turn, both layouts); behind him over
the ground only, not his height (still 190.5: the jump, 16 px taller than the move pad it stands in place of, is enough). The mirrored
walk is not part of the suite: it fails.

## 3. The shape of each level: done

`tools/review/rhythm.ts` and the table in DESIGN.md ("The shape of each level"); raw output in
`~/.cache/claude-scratch-larshansen/o100/work/rhythm-{classic,snappy}.txt`. S2.7-1 holds everywhere: the longest time between two
checkpoints on the perfect route is Gamlebyen's 52.5 s (snappy 51.1), on the sloppy player's median clear 53.1 s (Gamle Oslo's snappy
52.2 s, its plough); every other level is under 33 s on the route. No flag was added.

Seen and left for a later round (nothing changed for them):
- **A flag or bench inside a group** by the tool's reach (S2.2-1 as the tool reads it), classic: Korketrekkeren 7, Vigelandsparken 5,
  Akerselva, Nordmarka, Østensjøvannet and Bjørvika 4, Langkaia, Akershus, Bygdøy and Gamlebyen 3, Rådhuset, Slottet, Holmenkollen,
  Ekeberg and Gamle Oslo 2, Stortinget 1. No enemy is at a flag (ADR 0008, `levels.test.ts`); five tiles is the tool's reach, not the
  promise's. A finer measure (what can reach him in the second before he raises it) would say whether any is a real breach.
- **The longest groups** (the flattest stretches with no rest): Korketrekkeren 48 s (one group, by design), Gamle Oslo 31 s (columns 16
  to 104), Slottet 28 s (50 to 127: the pond, both digs), Bjørvika 28 s (96 to 203), Akerselva 21 s (42 to 114), Nordmarka 20 s (20 to
  118), Bygdøy 19 and 20 s.
- **The four-part brief** is not checked as parts: the tool marks groups and rests, not teach, practise and twist.
- **Rests are many at Rådhuset (60 % at rest) and Akershus (51 %)**; whether they are rests or flat is for a person.

## Difficulty

No game code changed: hearts a run and clears per level and body are order 99's, if the run files are byte-identical (below).

## Measures

Run by `~/.cache/claude-scratch-larshansen/o100/bin/measures100.sh` (order 99's chain adapted), one heavy job at a time, its log
`~/.cache/claude-scratch-larshansen/o100/work/measures.log`. Order 51's walk and frame time were not run: nothing drawn or played
changed. The chain finished at 01:41; the lead filled in what was still running at hand-back.

Finished:
- **tsc** inside each app and package: 0 lines everywhere (viking, landing, iron-maze, qr, portfolio, pixelkit, maze). From the root,
  `bunx tsc --noEmit` prints its help (144 lines: the root has no tsconfig.json), as on origin/main.
- **The root build**: exit 0; the first script 58,449 bytes gzipped (GNU gzip), as on origin/main.
- **The run files**: 51 of 51 byte-identical to order 99's (classic, snappy, snappy's own routes), so hearts a run and clears are
  order 99's; the maze's runs differ only in the path printed, its ghosts `07b7a1800948` both.
- **The front page**: 28 of 28 byte-identical. **`hear.ts --check`**: exit 0.
- **`links.ts`**, the whole list in one run: 225 of 225 addresses came up as named, exit 0 (1,956 s).
- **The suites** (`o100/timing/times.txt`): the branch 985 pass, 0 fail, 321.8 s; origin/main 985 pass, 0 fail, 323.3 s the same hour;
  the branch with `REACH=classic` 985 pass, 0 fail, 328.9 s.
- **The other packages**: pixelkit 226 (and with `REACH=classic`), maze 269, landing 18, qr 23: all pass.
- **The mirrored walk** (`MIRROR=1`): 28 pass, 6 fail, the same six as on origin/main (#347, not mended).

Not run: order 51's walk and frame time (nothing drawn or played changed); no pictures were taken (no carrier, beat or flag changed,
and the mirrored pad was not mended).

## For Lars

Nothing new to try: no ride or beat changed. Two questions are his (ADR 0082):
- Would a small change in a level's difficulty be acceptable in return for a shorter ride? Or should a later order first give what
  follows a ride its old phase (the lead's order 101 takes this way)?
- At 3 s, Stortinget's train through the tunnel goes 6 px a step. Is that too fast to feel like a train?

## Undo

Revert `dedfdbf`, `da8a056`, `46053c0`, `95f565c` and the lead's `a0098f8`: docs, ADR 0082 and one review tool, no game code.

## Departures, doubts, found and not fixed

- **Departure: items 1 and 2 were built and put back**, not kept (above); the patches are
  `~/.cache/claude-scratch-larshansen/o100/work/item1-tried.patch`, `stortinget-tried.patch` and `item2-tried.patch`.
- **Bygdøy's waits** (the boat 5.8 s, the quay 5.3 s) were never tried.
- **#347's cause** is found (the mirrored jump, 16 px taller than the move pad, behind him at a level's first step with the camera at
  the map's edge: 190.5 px against 187.5) and not mended.
- **A walker's patrol has no phase**: it is stepped from the level's start, so what follows a shortened ride cannot be put back in step.
- **Process slip:** the builder once killed its own background rhythm run with `pgrep -f` plus kill (its shell exited 144). Nothing
  else was hit.

## Branch and commits

The branch `way`: `58d1acd` (the order), `e71e61e` (its issues), `dedfdbf`, `da8a056`, `46053c0`, `95f565c` (the builder's), `a0098f8`
(the lead: the finished chain). Nothing of the builder's still runs.
