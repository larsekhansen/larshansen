# Order 126: light in the dark

Written 23 December 2026 by the lead session and brought up to date on the 24th, when order 125 (no stall at first sight, ADR 0103, PR #442)
went live. Order 124 (light that falls, ADR 0102) gave eleven places a light of their own, and it is the biggest step this game's pictures have
taken. **Seven are left**, and next to the eleven they now look
unfinished: Nordmarka, Stortinget, Østensjøvannet, Gamle Oslo, Gamlebyen, the encore and the line map. They are night, tunnel and stage:
the places where light matters most, because the dark is what it is drawn on.

The aspect is **V3, colour, light and atmosphere**, with V1 (art direction), V5 (depth), W2 (sense of place) and, for the endings, S4
(moments). Silksong's best pictures are of this kind: one warm thing in a great cold dark, and the dark is full of shapes.

## What I saw

I looked at the opening, the middle and the heaviest views of each, upright and on its side (order 124's pictures, `on85b/`):

- **Nordmarka** is the forest at night with a headlamp, and the weakest of all. Where the dark begins it comes in as **upright stripes from
  the top of the sky to the ground**, as if a curtain hung there. The headlamp lies on the pit's far wall as a grey quarter disc and on
  nothing else: not on a trunk, not on the grass he stands on. And the best moment the level has, "The troll is stone. The sun is up.",
  is played in a picture where it is still night.
- **Stortinget** has rows of lamps under its ceiling and lit trams, and no light on the platform, the tiles or the walls. Upright, half the
  view is one bare face of grey concrete.
- **Østensjøvannet** ends with a big orange sun over the lake, and neither the water, the bird tower nor he knows it.
- **Gamle Oslo** has the warmest building in the game, Kruttverket, twelve tall lit windows, and the snow under them is as blue-grey as
  everywhere else.
- **Gamlebyen** has a moon and lamps by the water with a ladder of a few level lines under them for a reflection. Its end, the sky
  opening after the serpent, is a beautiful sky with an unlit world in front.
- **The encore** has a stage with three beams that end in the air, over a crowd nobody lights, and it is Loki's last concert.
- **The line map** is where every visit comes back to: night over the bridge, and flat.

## What I want to see

**Make this beautiful. Do not stop at correct.** Everything order 124 says under "What I want to see" stands: read it. A plain first
version is where the work starts. For the dark, more:

1. **The dark is a colour, and it has shapes in it.** Never black, never one even veil. Behind the lit thing something is always just
   seen: a trunk's edge, a ridge, a roof's line against the sky.
2. **Few lights, each with its own reach.** One key in each view (the moon, the lamp row, Kruttverket's windows, the stage), one or two
   small ones to answer it. If everything glows, nothing does.
3. **A light is seen by what it touches**: the snow under a window, the near side of a trunk, the wet rail, a face. The glow in the air is
   the least of it.
4. **Warm against cold**, and the glamour's neon apart from both (ADR 0050).
5. **The endings are arcs.** Three of these levels end in light: the troll turned to stone by the sun, the sun over the lake, the sky after
   the serpent. The light of the whole place should change there, slowly enough to be seen changing, and stay changed.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); **ADR 0102 and order 124's
  `after.md` and `before.md`** (`apps/viking/tools/review/o124/`): what was built, what it costs, what was tried and dropped;
  `docs/games/COLOUR.md`; ADRs 0036, 0041, 0044, 0046, 0050, 0052 (the encore), 0054, 0063, 0064, 0070, 0072, 0085, 0098, 0101;
  ADR 0103; HANDOVER's sections for orders 117, 122, 124 and 125; `docs/games/aspects/state.md`, V3.
- **Then the code:** `apps/viking/src/alive/falling.ts` (the tools: use them before you write a new one), `alive/falls.ts` (Langkaia's
  night, the nearest model), `levels/korketrekkeren.ts` (panes on snow), `levels/bygdoy.ts` (light indoors),
  `packages/pixelkit/src/dark.ts` (how the dark is drawn), `src/render/night.ts`, `dusk.ts`, `light.ts`, and the levels named below.
- **Branch.** The lead has made `nights` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch. End each commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part you
    need now, and leave the whole of it for the milestone.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with
    a pattern that matches your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install` and absolute paths.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o126/`; order 124's tools are in `o124/bin/`, order 125's in `o125/bin/`.
    `o126/main-dist` is origin/main's build (the one that is live) and `o126/runs-main/` its 51 run files: compare with those. Older saved
    runs of Bjørvika and Østensjøvannet in the snappy body are from before the lead's mend of a shot that was nowhere, and differ.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`; `packages/pixelkit` but for an
  opt-in the viking page alone asks for, with why, first in after.md; every issue labelled `waits-for-lars`. GitHub is read only for you.
- **Your context is limited.** Keep tool output short. Pictures are the one thing to spend on: look often, at crops and at sheets.

## 0. Look first

Into `apps/viking/tools/review/o126/before.md`: for each place, where its light comes from (code and picture), and **two or three sentences
on what its light should be**, starting from my notes; change them where the place or the code says better, and say so. For Nordmarka,
Østensjøvannet and Gamlebyen also the ending, step by step: what changes when, from the last blow to the card. The frame time at the 85
places from origin/main's build, two passes.

## 1. The places

**Upright first**, at 390 x 844 as an iPhone draws it, then on its side. Finish one before the next: finished means it has its own light,
you have looked at its opening, its middle, its ending and two more places, both ways up, and have gone back at least once.

1. **Nordmarka**, the forest at night.
   - The dark closes in as a forest does: under the crowns first, with an edge in the shape of spruces, the sky left lighter over the tree
     tops. No upright bands anywhere, at any place along the level, both ways up.
   - The headlamp is his: a cone ahead of him, soft at its rim, that lies on what is there (the near side of trunks, the grass, a pit's far
     wall and its edge, an owl's eyes) with the ground lit under it as well as the wall; mist and moths show in it.
   - Small lights a long way off: the hut's window laid on the grass, fireflies over the marsh with their dots in the water, the blue marks.
   - **The dawn, at the end.** The shafts that beat the troll belong to the place's own system in look, and keep their place, width, times
     and brightness as a tell exactly (ADR 0044's "now", order 18). When it turns to stone the sun comes up: the sky warms from the ridge,
     the dark lifts from the top down, long light comes in between the trunks and lies on the stone troll's side. The picture that goes with
     "The sun is up." must have a sun-lit clearing in it.
2. **Gamle Oslo**, the snowy winter night. Kruttverket's tall windows laid out on the snow with their bars and the people in them as
   shapes; the lamps' pools with snow falling bright through them; the moon on the roofs' snow and on the ridge; the plough's own headlamps
   throwing light ahead of it, so it is seen coming by its light on the snow (its warning's times and its reach unchanged). ADR 0014 holds:
   nothing here says whose home anything is.
3. **Stortinget**, under the city. Each lamp a clean cone on the tiled wall and a pool on the platform; the light lying along the wet rails;
   the trams' windows running along the wall and the platform's edge beside them; the deep dark between the pillars with a red signal in it.
   Upright, that bare concrete face over the hall is half his screen: give it light from under, its slabs' edges and seams in relief and shade
   gathering toward the top, so it reads as weight. The sparks and the live rail stay the clearest things.
4. **Gamlebyen**, night over the ruins. The moon's real road on the water in place of the ladder of lines; the lamps' pools on old stone and
   their broken columns in the water; the ruins lit on the moon's side; mist low between the walls, lit where it passes a lamp. **The end:**
   after the serpent the sky opens; let the light come with it, over the water toward him, onto the pier, the trees and the longship's head.
5. **Østensjøvannet**, the blue hour. Mist over the lake lit from the last band of the sky, birches with a pale edge, the houses' windows in
   the still water, reeds dark against it. **The end:** the sun over the lake throws a gold road across the water, lights the bird tower's
   boards and posts from the side and lays their shade over the bank.
6. **The encore**, Loki's last song. Beams with haze in them that sweep slowly and **land**: ovals on the stage floor, a rim on the heads of
   the first rows, coloured light on the water between; the curtain's folds modelled by the footlights; the low sun behind it all on the
   towers' edges. This is the glamour's own light, so it may be neon, but his, Loki's and every tell's contrast hold (`lights.test.ts`,
   ADR 0098: no strobe, no fast sweep).
7. **The line map.** The stations' lights and the city's windows down in the water between the piers, the moon where it stands, a lamp's
   pool at each station; quiet, since what he reads there is names and doors. It follows Oslo's hour as Langkaia does: every hour it has.

**Not in this order:** the mound's maze (`packages/maze`), the eleven places of order 124 (byte-identical), any new prop, any new sound.

## 2. Light that touches him

As order 124 made it (`Fall.him`), in all seven: the headlamp's back-light on his own edge in the forest, a window's warmth as he passes
Kruttverket, the lamps' rhythm along the platform, the stage's colour on him while he sings back. He stays the clearest figure on the screen,
and in the dark most of all: his rim after dark (ADR 0054) is not weakened anywhere.

## 3. Go back with fresh eyes

One contact sheet upright and one on its side, before and after, all seven; then the same with order 124's eleven beside them: **the
eighteen must look like one game.** One honest line a place in after.md: better, its own, weakest. Mend the three weakest, make the sheets
again, and once more if you have room.

## 4. One small thing, first or last

At the quality ladder's rungs 1 and 0 the gold medallion (`bracteate`) goes dark brown after dusk (`o124/rungs.png`, Langkaia by night: gold at
4, 3 and 2). It is lit by a `soft` light, which those rungs drop, and it is a thing he takes: its colour is a role's. Light it so that every
rung keeps it, find whatever else he takes, uses or is hurt by that depends on a `soft` or `pool` light, and hold it with a test. Rungs 4 to
2 stay byte-identical.

## The rules that cannot bend

All of order 124's, word for word where they apply. In short:

- **He must read everything at speed.** The palette test's row for light and shade gains the seven; 10 or more (CIEDE2000) off every role;
  change the light, never the number. Nothing hides a pit, a spike, an edge or an enemy that was seen before: **in Nordmarka and Stortinget
  prove it**, with the contrast of every hazard, enemy and edge against what is behind it, before and after, at the lead's 85 places and at
  each hazard once; no lower than today at any of them.
- **Nothing the game does changes**: the 51 run files and the maze's ghosts byte-identical; no timing, hitbox, position, layout or tell.
- **No flashing** (ADR 0098). Every movement slow or small; the endings' change of light at least two seconds long. With reduced motion it
  stands still, and the endings go to their last picture at once.
- **Warm light is never the paint, neon stays the glamour's.** Nothing of it lies over words, boards, the bar, the pad or a card.
- **Cost**, alternated with origin/main in the same hour, upright **and** on its side this time: the ten heaviest at most 1.5 ms over on
  average, the mean of the 85 at most 0.5 ms over (most of them are not touched), no single place more than 3 ms over. Nordmarka's middle
  was 72 ms before order 122 and is 40: give none of that back. New canvases under 4 megapixels in any place.
- **No stall at first sight** (ADR 0103): every sheet of light you add is made in strips as the view reaches it, or is small. `game/making.test.ts`
  holds it without a clock and must cover the seven; and with `tools/first.ts` over the seven's whole routes, both ways up, no more frames over
  12 ms than origin/main has at any of them, and none over 25. The way into a level costs no more than today.
- **The quality ladder** (ADR 0072): the key light, the dark's shape and the headlamp stay at rung 1; name what each rung drops.
- **The first script** (53,398 bytes gzipped by the root build today) grows by at most 200. No image files (ADR 0002). No privacy slips (ADR 0014).
- `falling.on = false` and `?debug&nolight` still give the pictures from before order 124, to the pixel, in every place. If mending
  Nordmarka's dark changes what is drawn with the light off, keep the old way behind the switch.

## Pictures for the hand-back

- Each place: opening, middle, ending and its best view, before and after, upright and on its side.
- The three endings as strips: eight frames from the last blow to the card, before over after.
- Four frames a second apart at Nordmarka, Stortinget and the encore.
- `sheet-upright.png`, `sheet-side.png` and `eighteen-upright.png`. Name the five I should open first.

## Docs, in the same change

- ADR 0104 only if something is decided that 0102 does not say (the dark's shape may be one); otherwise amend 0102.
- `docs/games/COLOUR.md`: the seven rows; `apps/viking/docs/DESIGN.md`: the dark, if its rule changed.
- The handbook: start-here, roadmap ("In flight"), lessons; `HANDOVER.md`: a short section; `for-lars.md`: a section with addresses for the
  three endings and Kruttverket, each with one question.
- `apps/viking/tools/review/o126/`: `before.md`, `after.md`, `aspects.md` (V3, V1, V5, W2, S4, with evidence; the lead moves the scores).

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- With the light off: the 85 places both ways up (170 of 170) and order 78's day walk (380 of 380) byte-identical to origin/main's light off.
- With the light on: order 124's eleven places byte-identical; the front page 28 of 28, `apps/landing` untouched.
- The 51 run files and the maze's ghosts byte-identical. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail,
  Korketrekkeren). `links.ts` whole in one run. Suite time at most 15 s over origin/main's.

## If you cannot do all of it

**Fewer places, finished, beats all of them thin**, in the order above. Nordmarka with its dawn, Gamle Oslo and Stortinget are a good round.
Start no new place when about half your context is used: finish, write the docs, run the measures. Write after.md as you go and commit each
step.

## Hand back

1. **Each place:** done, partly or not, and why.
2. **The five pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest**, one line a place.
4. **The measures**, with what did not finish. The canvases, and what each rung drops.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line, and per place.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
