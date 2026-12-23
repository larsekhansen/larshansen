# Order 124: light that falls

Written 23 December 2026 by the lead session, after order 123 (the next sweep). Lars, on what he loves in Silksong: "its art is soooo
fucking good, its paralaxing is also godlike", and on this game: "it really doesnt feel polished" (11 December). Two rounds in a row
have changed nothing he can see. This one is to be seen in the first second, in every place it touches.

I looked at the opening and the middle of every level, upright and on its side, next to what Silksong does. The drawing is good. **The
light is flat.** Vigelandsparken has a sun in the sky and nothing under it knows. The lodge at Korketrekkeren has a row of lit windows
and the snow below them is the same lilac as everywhere else. Akershus has a gold morning behind it and a grey wall in front, lit from
nowhere. Silksong's pictures are made of light: shafts through a canopy, a warm pool in a cold room, a lit edge against the dark, shade
that frames the place where you stand. We have a sun, lamps and windows as **things**, and no light that **falls** from them on anything.

The aspect is **V3, colour, light and atmosphere** (3 of 5, target 4), the lowest of the visual aspects; its open faults in
`docs/games/aspects/state.md` are these: "no cast shadows from buildings or props", "no light falls on figures from lamps beyond a glow
ring". It also serves V1 (art direction), V5 (depth) and W2 (sense of place).

## What I want to see

**Make this beautiful. Do not stop at correct.** This order asks for more richness and more finish than any before it, and a plain first
version is not the delivery: it is where the work starts. A radial glow and a dark strip at the bottom is what everybody does first.
Every place should end as a picture somebody would stop and look at, with light that belongs to that place and no other.

Three rough mock-ups are in `~/.cache/claude-scratch-larshansen/o124/mock/` (`mock-vigelandsparken.png`, `mock-korketrekkeren.png`,
`mock-akershus.png`: today above, the idea below), with sheets of today's levels beside them (`m1.png` to `m4.png` upright, `side.png`).
**They show the direction, not the target. You must beat them.** They were laid over finished screenshots in ten minutes, and their
faults are yours to avoid: the light lies over the words and the bar, the lodge's light stops at the wall's foot instead of lying out on
the snow, the park's shade has no shape of anything that casts it, the dither is coarse, and the gold on Akershus's wall top would read
as the yellow paint.

What finished light has, in every place:

1. **A direction.** One key light, from where that place's sun, moon or lamp really is (`LevelDef.looks`: `sun.x`, `sun.up`, its
   colour). Everything in the place agrees on it: which side of a wall, a roof, a trunk and a statue is lit, and which way shade lies.
2. **Warm and cool.** Light is the source's colour, shade turns toward the cool (ADR 0070's ramps do this for materials; this is the same
   rule for a whole place). Never grey over everything.
3. **Shapes.** Shade has the shape of what casts it: the gate's bars, the crenellations' teeth, a row of trunks, a gable. Light through a
   window has the window's shape, laid down along the ground, with its bars.
4. **Air.** Where there is mist, dust, spray or snow in the air, light is seen in it: shafts with soft edges, uneven in width and
   strength, some stopped by a crown or a roof, brighter near what lets them in, gone before the ground. Never a regular row of stripes.
5. **Something that lives.** Dapple that shifts as the crowns move, glitter that runs on water, dust that turns bright as it crosses a
   shaft, a caustic net on a quay wall. Slow and small: it is noticed on the second look.
6. **Quiet elsewhere.** Light needs shade beside it. Let part of each view go down in value so the lit part sings, with the lane always
   the clearest thing in the picture.
7. **The grain.** It stands on the game's own pixel grid, in a few clean steps with drawn edges, as the best pixel artists do glow. No
   smooth airbrush, no coarse checkerboard over the drawing. If you dither, do it only along an edge, and look at it at a phone's size.

## Before you start

- **Read first:**
  - `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/COLOUR.md`, the whole of it: each place's hour and mood is decided there, and this order serves it;
  - `docs/games/HANDOVER.md`'s sections for orders 81, 82, 86, 88, 96, 103, 105, 117 and 122;
  - ADRs 0036 and 0041 (drawn once and copied, off the screen not drawn), 0044 (what each colour means), 0046 (shadows), 0054 (lights
    after dark), 0063 and 0085 (the layers), 0064 (the colour script), 0068 (the air that moves), 0070 (the craft of the pixels), 0072
    (the quality ladder), 0098 (flash limits) and 0101 (what a pass may assume);
  - `docs/games/aspects/state.md`, V3, and V3 in `model.md`.
- **Then the code:**
  - `apps/viking/src/main.ts`: `pass`, `farPass` and `render` (how a frame is put together);
  - `apps/viking/src/alive/`: `heavens.ts`, `shadows.ts`, `air.ts`, `between.ts`, `midground.ts`, `water.ts`, `crown.ts`, `ramp.ts`,
    `props.ts`; `src/render/`: `light.ts`, `haze.ts`, `dusk.ts`, `night.ts`, `fields.ts`, `palette.test.ts`, `lights.test.ts`;
  - `src/levels/types.ts` (`Art`, `SkyLook`) and the levels named below.
- **Branch.** The lead has made `rays` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and do
  not delete any branch. End each commit message with the `Co-Authored-By:` line Claude Code gives you, with your own model's name.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching. Split a slow check into the part
    you need now, and leave the whole of it for the milestone.
  - Preview ports 5184 to 5189. Kill your own headless Firefox and preview servers by PID, never `pkill -f`, or `pgrep -f` plus kill, with
    a pattern that matches your own shell. Remove `/tmp/tmp-*.xpi`. Scratch scripts run with `bun --no-install` and absolute paths.
  - Everything of yours goes under `~/.cache/claude-scratch-larshansen/o124/`.
  - **Never request a file of the live site that does not exist yet** (Cloudflare keeps the wrong answer for hours).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`;
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, and say why first in after.md;
  - every issue labelled `waits-for-lars`. GitHub is read only for you.
- **Your context is limited.** Earlier builders handed back at 125,000 to 370,000 tokens. Keep tool output short. Pictures are the one
  thing to spend on: this order is judged by eye, so look often, at crops and at contact sheets.

## 0. Look first

Into `apps/viking/tools/review/o124/before.md`:
- for each place below: where its light comes from (code and picture), what it falls on today (mostly nothing), and **two or three
  sentences on what its light should be**, starting from my notes. Change my notes where the place or the code says better, and say so;
- what moves under an art pixel today and what would (ADR 0070's rule 4 stands);
- the frame time and draws at the 85 places upright and on their side, from origin/main's build, two passes, so the noise is known
  (order 123's chain, `~/.cache/claude-scratch-larshansen/o123/bin/`; `apps/viking/tools/laps.ts` for where a frame's time goes).

## 1. The light itself

One system, in a file of its own (`alive/` or `render/`; you choose), that every place uses with data of its own, so a later level gets
light by naming it. It comes with `feel`'s file or as a chunk of its own, never in the first script. What it can do is yours to design;
I expect about these:
- **the key light**: side, height, colour, and the shade's colour, taken from the place's look and hour;
- **a wash** in the air on the light's side, going to shade away from it;
- **shafts**, standing between the mid-ground and the lane, at a speed of their own, so they slide against the trees as he runs;
- **cast shade** on the ground and on walls, in the shape of what casts it;
- **a lit edge** on what faces the light: roofs, wall tops, crowns, statues, crates;
- **light through an opening** (windows, a gate, a doorway) laid on ground, snow or water;
- **dapple, a glitter path, a caustic net, lit dust, lit spray**;
- **shade that frames**: the foot of the ground, a dark bough or an arch at the view's edge, where the place has one to give.

Paint each piece once and copy it (ADR 0036). Additive or multiplying blends are allowed if they are measured. **An off switch**
(`falling.on = false`, and `?debug&nolight`) must give back today's pictures to the pixel: it is how the rest is proved unchanged.

## 2. The places

**Upright first.** Lars plays on a phone held upright, where more than half the screen is sky and the ground under the pad is dark:
judge each place at 390 x 844 as an iPhone draws it before you look at it on its side. The tall sky is room for light to come down
through.

Take them in this order. Finish one before the next: finished means it has its own light, you have looked at its opening, its middle and
two more places along it, both ways up, and you have gone back at least once to make it better after looking.

1. **Langkaia**, the first level, in **every hour it can have**. It follows Oslo's real hour, and in December that is night from about
   four in the afternoon, so night is what he will most likely see. By night: the Opera's glass is lit from inside, so let it lay long
   warm panes down the white marble and out over the black water; the moon has a path on the fjord; the shed's window and door light the
   planks in front of them; the LOKI sign's own pink creeps a little way over the marble under it (the glamour's light, ADR 0050, kept off
   the roles' colours). By day: harbour light, glitter, the marble almost too bright, blue shade under its edge. Evening: the sun low over
   the fjord, the ramp's long shade, the glass on fire. Twilight: the last cool light and the first warm panes.
2. **Vigelandsparken**, a warm afternoon: shafts through the lime crowns, dapple that moves on the gravel, the gate's bars laid long over
   the path, the granite figures lit on one side and warm at the edge.
3. **Korketrekkeren**, the pink winter evening: the lodge's windows laid out on the snow with their bars, one after another as he runs
   past; blue shade behind everything; the last pink on the snow's crests; the run's lamps with real pools, the snow glinting in them.
4. **Akershus**, the clear gold morning, the sun low in the east: light raking along the wall, the crenellations' teeth thrown long over
   the walk, a path of light on the fjord, mist lit gold in the moat. Pale and cool enough at the edges never to be taken for the paint.
5. **Holmenkollen**, still white winter: a low sun with a faint ring of ice round it, the spruces' long blue shade across the snow, warm
   white where the sun reaches, single glints in the snow that come and go.
6. **Akerselva**, a green-gold afternoon: shafts down between the mills, the light coming up off the river and rippling on the brick and
   under the bridge, a faint bow in the falls' spray.
7. **Ekeberg**, the burning evening: roofs and chimneys edged in orange, windows that throw the sky back, violet shade across the grass,
   the tram's lit windows running along the ground beside it.
8. **Bjørvika**, the last warm light: the sun's long road on the water, the towers' edges lit and their glass holding the sun, the
   cranes' shade across the concrete.
9. **Bygdøy**, a salt noon: the caustic net on the quay's stone and the hulls, glitter, hard small shade; inside the museum, high windows
   and dust in their light over the old ship.
10. **Slottet**, a holiday noon: short crisp shade under cornices, awnings and trees, light through the flags' cloth, the palace almost
    white.
11. **Rådhuset**, grey rain: no sun. One slow break in the cloud far out, a pale curtain of light on the fjord; the wet quay holding the
    lamps, the towers and him upside down, broken by the drops.

**Not in this order:** Nordmarka, Stortinget, Østensjøvannet, Gamle Oslo, Gamlebyen, the encore, the line map and the mound. Their light
is night, tunnel and stage, and gets an order of its own next. With the light on they stay byte-identical. Build the system so they can
use it.

## 3. Light that touches him

When he runs through a shaft or past a lit window, it reaches him: the lit side of his body takes the light's colour for as long as he is
in it, and in deep shade he goes down a little and keeps his edge. The same for what walks beside him, if it stays cheap. Subtle, a step
or two of tone, never a flicker as he crosses a row of trunks. He stays the clearest figure on the screen in every one of these.

## 4. Go back with fresh eyes

When the places are in, make one contact sheet of all of them upright and one on their side, before and after. Look at it as Lars would,
small and at once. Write in after.md, for each place, one honest line: does it look better, is it its own, what is the weakest thing in
it. **Then mend the three weakest** and make the sheets again. Do this once more if you have room.

## 5. One small thing, first or last

#436 item 3: `render/light.test.ts` fails when the suite reaches it near a whole minute of the wall clock, and the deploy runs the suite.
Give the test a clock of its own.

## The rules that cannot bend

- **He must read everything at speed.** What hurts, the yellow paint, what he takes, what he uses, a boss's tell and he himself keep
  their contrast, in light and in shade:
  - the palette test gains the lit and the shaded ground, as it has the shadowed (`SHADOW_MOST`): every ground, wall and backdrop colour
    under the most light and the most shade this system can lay stands 10 or more (CIEDE2000) off every role it is held to now. Never
    loosen a number to make it pass: change the light;
  - light never makes a bright level line that could be a ledge, and shade never hides a pit, a spike or an edge;
  - what hurts, the paint and what he takes are drawn over the light on the ground, not under it;
  - nothing of it lies over the words, the boards, the bar, the pad or a card.
- **Nothing the game does changes.** All 51 run files and the maze's ghosts byte-identical; no timing, hitbox, position or layout.
- **No flashing** (ADR 0098, `render/flash.test.ts`). Every movement is slow or small. **With reduced motion it all stands still**, and
  still looks finished.
- **Warm light is never the paint, neon stays the glamour's** (ADR 0044, 0050, 0054): `lights.test.ts` gets the rows it needs.
- **Cost.** Lars's one report from his phone is lag, and order 122 has just won frames back. On the Pi, alternated in the same hour:
  - the ten heaviest places upright at most 1.5 ms over origin/main's on average; the mean of the 85 at most 1.0 ms over; no single place
    more than 3 ms over;
  - new canvases together under 4 megapixels at an iPhone's ratio of 3, each named with its size and when it is made again;
  - on the quality ladder (ADR 0072): the place's key light and cast shade stay at rung 1; what moves and what touches figures goes first.
    Name what each rung drops, and picture two places at rungs 3, 2, 1 and 0.
  If a beautiful thing costs too much, find a cheaper way to paint the same thing before you cut it.
- **The first script** grows by at most 300 bytes gzipped by the root build (it is 53,175; the limit is 58,500). Name any other chunk that
  grows by more than 1 kB.
- **No image files** (ADR 0002). **No privacy slips** (ADR 0014): the repo is public.

## Pictures for the hand-back

- Each place: opening, middle and its best view, before and after side by side, upright and on its side.
- Langkaia: day, evening, twilight and night, summer and winter where they differ.
- Four frames a second apart at three places, so what moves can be judged, and one of him in and out of a shaft.
- Everything on two contact sheets, `sheet-upright.png` and `sheet-side.png`. Name the five pictures I should open first.

## Docs, in the same change

- **ADR 0102**: light that falls: what it is, the rules for a level author, what it may never do, what each rung drops, what was tried and
  not chosen. Amend 0046 and 0054 with a note at the head where this changes them.
- `docs/games/COLOUR.md`: a column or a line per place for its light. `apps/viking/docs/DESIGN.md`: how a level names its light.
- The handbook: start-here (state line and table row), roadmap ("In flight"), lessons; `HANDOVER.md`: a short section; `for-lars.md`: a
  section with addresses for the five places that changed most, Langkaia by night first, each with one question.
- `apps/viking/tools/review/o124/`: `before.md`, `after.md`, and `aspects.md` with your scores for V3, V1, V5 and W2, with evidence. The
  lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build.
- **With the light off:** the 85 places both ways up (170 of 170) and order 78's day walk (380 of 380) byte-identical to origin/main.
- **With the light on:** the levels not in this order byte-identical; the front page 28 of 28, `apps/landing` untouched.
- The 51 run files and the maze's ghosts byte-identical. The frame walk passes; the mirrored walk no worse (33 pass, 1 fail,
  Korketrekkeren). `links.ts` whole in one run.
- Frame time and draws at the 85 places, before and after, alternated, two passes each. Suite time at most 20 s over origin/main's.

## If you cannot do all of it

**Fewer places, finished, beats all of them thin.** Item 0; item 1 as far as the first places need it; the places in order; item 4 for the
places you did; item 3; item 5. Six finished places is a good round, and the rest is then named for the next one. Start no new place when
about half your context is used: finish, write the docs, run the measures. Write after.md as you go and commit each step.

## Hand back

1. **Each item and each place:** done, partly or not, and why.
2. **The five pictures to open first**, then where the rest are.
3. **What you are proudest of and what still looks weakest**, one line a place.
4. **The measures**, with what did not finish. The canvases, and what each rung drops.
5. **For Lars:** what only a person can judge.
6. **Undo** in one line (the switch), and per place.
7. **Departures, doubts, and found and not fixed**, one line each, with where.
8. **The branch and commits**, and what of yours is still running, if anything.
