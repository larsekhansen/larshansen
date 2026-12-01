# Order 59: ready for Lars: what was done

Built on branch `ready-for-lars` from `origin/main` at `b47b2cd` (after order 58, PR #106). Lars has not played; nothing was retuned: no
route, box, speed, timing, heart, coin, door, enemy placement, enemy behaviour or word. Drawing, two debug aids, tests, tools and docs.

Pictures and working files outside the repository, in `~/.cache/claude-scratch-larshansen/o59/`: `links/final/` (every address in
`for-lars.md` from the branch's build, at 390 x 844 as a phone shows them, with `links.jsonl`), `links/main/` (the same from origin/main's
build), `links/draft1/`, `links/draft2/` (the first tries); `shots/encore-main-up/`, `-side/` (the encore's moments from origin/main's
build at 390 x 844 and 844 x 390), `shots/encore-wip2-up/`, `-side/` (the same from the branch's), `shots/handback/` (each thing before
and after in place and at four times); `figures/` and `figures-main/` (the figures tool on both); `sloppy/`, `runs/` (the run files and
the maze's runs: main, branch, and the scratch copy with the kid's mend, `mend`); `bisect/` (the repository at seven merges, for item 1);
`work/` (lists, logs, measures); `bin/` (the scratch scripts, named in `handbook/resources.md`); `review/` (`review.sh`'s output).

## Item by item

| Item | Done? |
|---|---|
| 1. The kids who never throw | Done: `kids.md`. Only the routes, for the two named (and four other throwers); for a player every kid throws; Holmenkollen's kid under the jump is a fault since order 10 (its throws never leave its hand), kept, with a test (`game/faults.test.ts`) and its one-line mend beside it, asked in `for-lars.md` (9) and `conversations.md` (14) |
| 2. A link for every question | Done: 64 addresses in `for-lars.md` (below); `?debug&untold` added (`src/debug.ts`, with `debug.test.ts`); `tools/links.ts` checks each against a build, `tools/links.test.ts` the page's form; pictures looked at |
| 3. The tools' debts | Done: `frontgate.sh` (`REF`, `URLS`, the disk copy first), `review.sh` (its folder an argument or `S`, sentences when something is missing; serves and stops the builds; runs the addresses), `front-urls.txt`, `look.py`, `handbook/from-a-phone.md`, `resources.md` ("The front page's reference pictures"); both scripts run from a fresh shell (below) |
| 4. The encore, by order 51's method | Done: `before.md` (the table) and below; from the top, every 3 and 2 redrawn |
| Docs | HANDOVER, the handbook (start-here, roadmap, lessons, resources, playbook, README, conversations, for-lars, from-a-phone), DESIGN ("Calm Oslo, loud glamour", "Checking"), ADR 0052 amended (and its line in the index), `kids.md`, `before.md`, this file; LEVELS.html's encore picture retaken (below) |

## 2. The addresses

Every question about something seen in a level, the mound, the map or a card has an address on a line of its own under it (64 in all,
with three under the eight blocking questions for the opening card, the sign and Loki mid-song, and the plain address of the game at the
top moved onto its own line). An address opens the place live where it can (`level`, `x`, `y`, `sky`: Lars can play on from there) and
holds a moment only where the question needs one (`steps`, `on=windup`, `say`, `auto&steps`: a still picture). What they read, checked
against the build first: `level`, `x`, `y`, `sky`, `steps`, `on`, `skip`, `card`, `natural`, `reduced`, `say`, `music`, `from=maze`,
`told`, and the new `untold` (the opening card on a phone that has read it). The maze's on `https://maze.larshansen.dev/?debug&level=N`.

How each was checked (`apps/viking/tools/links.ts`): the address's host put back to a local build (the viking page's on 5184, the maze's
on 5185; never the live site), opened in a frame of the same origin in headless Firefox with a pixel ratio of 3 and a coarse pointer at
390 x 844; a live page run 200 frames by hand (`__game.frame`), a stepped one photographed as it stands; then held to the level, his place
(within two tiles of `x`, unless a moment or the level moved him), the sky's name, and the state it stages (a card up, a line said, a moment
reached, reduced motion, his natural selves, through `window.__staged`); and the picture not blank. Of the first 64 guesses 8 did not come
up and were moved (lessons.md); then every picture was looked at, and three more moved (the moose had walked off the screen; him inside the
ground at Gamlebyen; the lit trail behind the place's name). **The final run: 64 of 64 came up as named** (`links/final/`, below).

Found by looking and not mended: Gamle Oslo's first sign's first line ("The roofs are slippery. The washing lines are not for hanging on.")
runs off the right of an upright phone at 390 wide (the kit's bubble does not wrap a sign's line; it is shared with the front page). Mended in order 60 (`o60/after.md`).

## 3. The scripts, run as the playbook says, from a fresh shell

`frontgate.sh` and `review.sh` read no session's scratch path: their folder is an argument or `S` (default
`~/.cache/claude-scratch-larshansen/review/`), the references `REF` (the disk copy, else `/tmp`'s), the addresses `front-urls.txt` beside
them. Each fails with a sentence when something it needs is missing (shown below: no server on 5180). Their output from a fresh shell
(`env -i HOME=$HOME PATH=$PATH bash --noprofile --norc`) is at the end of this file, "The scripts' output".

## 4. The encore: what was redrawn, from the top

Each a piece kept and copied (ADR 0036), in the encore's own file; nothing of it in the first script; Langkaia untouched. The fight, its
tells, boxes, timing and ADR 0044's colours are as they were (the run file byte-identical; the palette, warning, glow, lights, reduced
and encore tests pass).

1. **The crowd** (3, to 1): Oslo on the bank in front of the water mirror, seen from behind under the stage's front edge: heads and
   shoulders, woolly hats with their bobbles and bands, hoods, bare heads in five hair colours, a child on her father's shoulders in a pale
   hat with her mittens on his brim; anoraks and wool in the calm side's colours, lit on the left. Four rows of nine, 128 pixels each,
   copied along under the stage and the gangway. Nobody dances: nothing of it moves, with motion or without. It never stands above the
   deck's line (its tallest head a pixel under it), so nothing of the play is behind it; no outline, no role's colour. Upright it fills
   the top of the water under the stage; on its side, the screen's foot.
2. **The roof's front** (3, to 1): a valance of the curtain's cloth in short pleats over the truss, a chrome rail along its top and its
   foot; while glammed, sequins in swags along it.
3. **The park's trees and the ruin's wall** (3, to 1): limes and maples, each a crown of seven leaf clumps lit from the top left with a
   ragged edge and the evening showing through, a trunk forking into it; the ruin's low wall of the front page's ruined stone laid in its
   mortar, moss on the top course, and now and then a pier standing higher with an arch's spring. Where they stood.
4. **Bjørvika's towers** (3, to 1): the Barcode's row, each its own (glass in floor bands with mullions and a sheen, white panels with a
   bar code of slots, dark stone with deep-set windows), a parapet and a plant room on top; about half their panes lit after dusk (the
   light census's new `lit backdrop` row for the encore). Where they stood, as tall.
5. **The backdrop** (2, to 1): velvet hung in folds ten pixels apart, lit along each crest, dark in the troughs, the hem darker; while
   glammed, sequins thick on the crests (one in nine) and sparse in the troughs, and swags of them under the bulbs (they were one in
   thirty-one, evenly). Still dark: he, Loki, the violet stars and the tells read on it as before (`shots/handback/`).
6. **The speaker stacks** (2, to 1): road cabinets: black tolex with its grain, aluminium edges lit on the left and the top, ball corners,
   a recessed handle, the cone's rim through a perforated grille with a sheen, the horn's flare. Their tops, the map's, unchanged.
7. **The cans** (2, to 1): par cans on yokes from the truss's foot, lit on the left, a chrome ring round the lens; the lens and its light
   as before.
8. **The wing** (2, to 1): the backdrop's velvet. **The gangway's rail** (2, to 1): the props kit's rope railing on its posts.

**The table again** (`before.md`'s, marked after): no 3 and no 2 remain. Left at 1 as they were: the lights, neon, bulbs and ball, the
truss, the deck and planks, the park's furniture, the far view, the upright bands, Loki and everything he does.

## Measures

- **The run files**: the sloppy player (`tools/review/fresh.ts`) on seeds 201 to 260 at ±2 and ±4, all sixteen levels and the encore, on
  the branch and on origin/main's archive (`o59/main`, the repository at `b47b2cd` with its packages): **17 of 17 byte-identical**
  (`sloppy/branch/md5.txt`, `sloppy/main/md5.txt`). On the scratch copy with the kid's mend (`sloppy/mend/`) also 17 of 17: the mend would
  change no run file.
- **The maze's rules**: `packages/maze/tools/runs.ts` on the branch and on origin/main's archive: the 18 runs identical, the ghosts
  byte-identical, origin/main's ghosts replayed on the branch to the finish on all seven (`runs/`).
- **Rectangles and copies a frame** (`tools/glance/perf.ts` at 390 x 844 at a pixel ratio of 1, as every order measured; the encore at its
  18 moments and three after dark, origin/main's build and the branch's, `work/perf-main.tsv`, `perf-wip.tsv`): **357 to 365 rectangles
  fewer at every moment** (2,162 to 1,798 at the start, 2,541 to 2,181 at the first hit, 3,061 to 2,698 after dark), **28 to 30 copies
  more** (the velvet, the sequins, the valance, the cans, the crowd's four pieces, the trees, the wall, the towers). The order allows +60
  rectangles.
- **The first script**: **56,004 bytes by GNU gzip** (origin/main 55,998; raw 138,462 both: the chunks' hashed names). The order allows
  +200. **Each file that grew** (GNU gzip): the encore's 18,845 to 21,021 (+2,176: the crowd, the velvet and sequins, the valance, the
  cans, the cabinets, the trees, the wall, the towers); the page's debug file 6,967 to 7,055 (+88: `untold`, `window.__staged`); every
  other file the same but for its hashed name.
- **Pictures**: LEVELS.html's 23 addresses (`tools/pictures.tsv`, 1280 x 800) from origin/main's build and the branch's: **22 of 23
  byte-identical**, the one that differs the encore's (`levels-main/`, `levels-wip/`); it was retaken (`docs/games/shots/17-encore.png`)
  and its words kept true. The 64 addresses of `for-lars.md` from both builds (`links/main/`, `links/final/`): **50 of 64 byte-identical**;
  of the 14 that differ, four are the encore's (redrawn) and ten are live pages, run by hand from the page's own clock, which come up a step
  apart from run to run (203 against 204 steps: what moves has moved a step); every stepped address of a level but the encore's is
  identical. The encore at its 22 moments at both sizes from both builds: `shots/encore-main-*`, `shots/encore-wip2-*`, and before beside
  after for each thing in `shots/handback/` (in place, and four times a crop).
- **The page of every figure** (`bun tools/figures.ts`, into `o59/figures/`, and origin/main's into `figures-main/`): 182 sheets against
  181, **180 byte-identical**; one changed, `prop-speaker stack` (the road cabinets); one new, `prop-rail rope` (the gangway's rope
  railing, the props kit's, which no level had drawn before). The crowd, the velvet, the cans, the trees, the wall and the towers are a
  stage's and a park's bands, not figures.
- **Reduced motion**: nothing new moves. The crowd, the cloth, the sequins, the valance, the cans, the cabinets, the trees, the wall and the
  towers are still pieces; the sequins and the bulbs go with the glamour as before. `render/reduced.test.ts` passes (12 of 12).
- **`bun test`, the viking suite**: **570 pass, 0 fail** (origin/main 564: `faults.test.ts` 1, `debug.test.ts` 2, `links.test.ts` 3 are
  new), alone on a quiet Pi, the branch and origin/main's archive in turn the same hour, two rounds each (`timing/times.txt`, JUnit reports
  beside it): the branch **256.7 and 252.4 s**, origin/main **249.8 and 254.4 s**: on the means **+2.4 s** (the order allows 5). By file, the
  reduced-motion test about 1.5 s more (it draws the encore's new pieces where there is no page); the rest within the rounds' noise.
  `packages/pixelkit` 157 pass, `packages/maze` 268 pass, `apps/landing` 18 pass, none fail.
- **tsc and the build** (from `review.sh`, below): tsc clean inside `packages/pixelkit`, `packages/maze`, `apps/landing`, `apps/iron-maze`
  and `apps/viking` and from the root with `-p` on each (the workspace's TypeScript 5.9.3); `bun run build` at the root clean, every app.
- **The front page**: **28 of 28** byte-identical with the references on disk, from the root build (`review.sh`). Nothing of the kit
  changed.
- **The tests touched or added**: `game/faults.test.ts` (1, shown to fail with the mend), `src/debug.test.ts` (2), `tools/links.test.ts`
  (3, with planted faults), `render/lights.test.ts` (the encore's `lit backdrop` row); and run alone while drawing: `levels/encore.test.ts`
  20, `alive/props.test.ts` 7, `alive/figures.test.ts` 5, `render/lights.test.ts` 4, `render/warning.test.ts` 6, `render/upright.test.ts`
  4, `render/palette.test.ts` 30, `render/reduced.test.ts` 12, `alive/natural.test.ts` 8, `render/night.test.ts` 3: all pass.

## What only a person can judge, as a list for Lars

- Holmenkollen's kid under the jump: mend it so it throws, or leave it as it plays (question 9).
- Whether each address opens what its question asks about on his phone, and whether the live ones (he can play on) or the still ones
  (a moment held) are the more useful.
- The encore: whether the crowd reads as Oslo standing still under a loud stage (and never as something to meet), whether the velvet and
  sequins read as the loud side at its loudest or as clutter behind the fight, and whether the stage's tells still read first at speed.
- Whether the park's trees, the ruin's wall and Bjørvika's towers read as Middelalderparken's and Bjørvika's.
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

- **Departures**: in `for-lars.md` two lines under the opening say what the addresses are, and the game's own address there moved onto a
  line of its own (the order said only links are added); the eight blocking questions are word for word as they were, with question 9
  (the kid) after them and three addresses after it for questions 1, 2 and 4 (the opening card, the sign, Loki mid-song), not inside them;
  the "check once" items got addresses where they name a thing that can be shown (the fox, the cat, the wasp, the "!", after dusk, the
  reduced-motion items, a flock). `src/debug.ts` gained `window.__staged` (a record for the checker) beside the option the order allowed.
  `review.sh` now also runs tsc in `apps/iron-maze` and the addresses' check, so it takes about fifteen minutes. The encore's crowd is a new
  thing, not a redraw (the order's table named "the crowd or hall"; ADR 0052 amended for it).
- **Doubts**: whether the denser sequins on the velvet stay behind the fight at speed (in stills the violet stars, the club, the ring and
  the jaws read as before); whether the crowd, standing on the near bank in front of the water mirror, reads as on the bank or in the water;
  the live addresses are run 200 frames by hand here, while on the phone they run from the moment the page opens (the place's name for two
  and a half seconds, what moves at its own time); `?debug&untold` clears the phone's note that the opening card was read (it is set again
  when he reads it).
- **Found and not fixed**: Holmenkollen's kid under the jump (asked, item 1); Gamle Oslo's first sign's first line runs off the right of an
  upright phone at 390 wide (the kit's bubble; shared with the front page); at Nordmarka `?debug&x=1000` and `x=1150` leave him at the start
  (a place over the bog, not looked into; the addresses use other places); along their routes Rådhuset's gulls and Nordmarka's and
  Ekeberg's squirrels never throw either (only the routes, as the kids).

## The scripts' output

`frontgate.sh` and `review.sh` with something missing, from a fresh shell:

    frontgate: nothing is served on port 5180: serve the front page's build there first
    front page: not checked (nothing is served on port 5180: serve the front page's build there first)
    exit 2
    review: give it a name for this check: review.sh <name> [<folder for its output>]
    exit 2

`review.sh o59 ~/.cache/claude-scratch-larshansen/o59/review` from a fresh shell, on `6d8fe8b`, 13:28 to 13:44 (`review/o59-check.txt`):

    == review o59: ready-for-lars at 6d8fe8b, 2026-12-01 13:28
    == tsc (Version 5.9.3)
       inside packages/pixelkit: exit 0 / from the root, -p packages/pixelkit: exit 0
       inside packages/maze: exit 0 / from the root, -p packages/maze: exit 0
       inside apps/landing: exit 0 / from the root, -p apps/landing: exit 0
       inside apps/iron-maze: exit 0 / from the root, -p apps/iron-maze: exit 0
       inside apps/viking: exit 0 / from the root, -p apps/viking: exit 0
    == bun test packages/pixelkit: 157 pass, 0 fail (0 s)
    == bun test packages/maze: 268 pass, 0 fail (6 s)
    == bun test apps/landing: 18 pass, 0 fail (0 s)
    == bun test apps/viking: 570 pass, 0 fail (248 s)
    == build: @larshansen/viking build: dist/assets/index-JQmauEGe.js 138.46 kB | gzip: 56.07 kB (every app built)
    first script bytes (GNU gzip): 56004 (the limit is 60,000)
    front page: 28 of 28 byte-identical
    for-lars.md's addresses: 64 of 64 addresses came up as named (518 s)
    headless firefox still running: 0
    FINISHED

(Its previews, stopped by port, printed "Killed" notices; `review.sh` now starts them fully detached, `setsid -f`, and was run again on
`7f7b6ba`, 13:44 to 13:59 (`review/o59b-check.txt`): every tsc exit 0; 157, 268, 18 and 570 pass, none fail (the viking suite 251 s);
the first script 56,004 bytes; the front page 28 of 28 byte-identical; 64 of 64 addresses came up as named (521 s); no headless Firefox
left; no notices. The header's time then said "about fifteen minutes", as measured.)

