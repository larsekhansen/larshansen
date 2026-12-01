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
runs off the right of an upright phone at 390 wide (the kit's bubble does not wrap a sign's line; it is shared with the front page).

## 3. The scripts, run as the playbook says, from a fresh shell

Below.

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

(Filled in below as each was run.)

## What only a person can judge, as a list for Lars

- Holmenkollen's kid under the jump: mend it so it throws, or leave it as it plays (question 9).
- Whether each address opens what its question asks about on his phone, and whether the live ones (he can play on) or the still ones
  (a moment held) are the more useful.
- The encore: whether the crowd reads as Oslo standing still under a loud stage (and never as something to meet), whether the velvet and
  sequins read as the loud side at its loudest or as clutter behind the fight, and whether the stage's tells still read first at speed.
- Whether the park's trees, the ruin's wall and Bjørvika's towers read as Middelalderparken's and Bjørvika's.
- None of it has been seen at speed or on a real phone.

## Departures, doubts, found and not fixed

Below.
