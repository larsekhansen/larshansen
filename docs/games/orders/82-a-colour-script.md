# Order 82: a colour script, and a sky for each place

Written 12 December 2026 by the lead session, after order 81 (depth). This is the second half of the aspect map's round C
(`docs/games/aspects/README.md`; ADR 0060), with what order 81 left in the sky.

## Why

Lars, 11 December: "its art is soooo fucking good". After order 81 three aspects share the top of the ranking at priority 6:
- A1, the music: waits for an ear;
- V5, depth: 3 since order 81;
- V1, art direction: 3 of 5 against a target of 5.

V1's gap that a round can close is the colour script. Read `state.md`'s V1 and V3 sections; the short version:

- **No plan of colour.** The sixteen levels were coloured one by one. Nothing written says what each level's palette, light and mood
  are, or how colour moves across a line toward its end. Silksong plans each area's colour against its neighbours. Animated film calls
  that plan a colour script.
- **One sky for many places.** Six levels share one blue day sky and its clouds (`sky: "day"`: Akershus, Rådhuset, Akerselva,
  Stortinget, Bygdøy and Vigelandsparken), and four share the evening sky (Ekeberg, under its Scream bands, Korketrekkeren, Bjørvika
  and the encore). The places differ mainly in their props.
- **Plain skies after dark.** Order 81 filled the upright day sky; at night and at twilight it is about as plain as before (#243).

The gaps are in `gaps.md`, and as GitHub issues with the label `aspects`:
- G33, no colour script (#191);
- G68, five day levels under one sky (#192).

Order 81's loose ends in the same picture come with them:
- #243, the night and twilight upright sky;
- #246, the mid-ground by Østensjøvannet's ledge marker;
- #244, band pieces that read as dark blocks;
- #247, Holmenkollen's stripe under the ridge.

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (the newest first);
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md` V1 (V1.3), V3 (V3.1, V3.5), V4 and V5;
  - ADRs 0039 and 0044 (colour says what a thing is), 0054 (the hours: night's lights), 0058 (calm Oslo, loud glamour), 0059 and
    0063 (depth), and the drawing ADRs that `PLAN.md` §3 names (the style bible);
  - order 81's hand-back (`apps/viking/tools/review/o81/after.md`);
  - then the kit's skies (`packages/pixelkit/src/oslo.ts`: `SkyName`, `SKY_NAMES`), `render/night.ts`, `render/dusk.ts`,
    `render/haze.ts`, `alive/upright.ts` and how each level names its sky (`sky:` and `upright.sky` in `levels/*.ts`).
- **Branch.** `git fetch origin`; `git checkout --no-track -b colour-script origin/main`. The first commit is this order, as
  `docs/games/orders/82-a-colour-script.md`. Commit as you go. Do not push, do not delete any branch.
- **How to work:**
  - Bun only. One heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189. Kill your own headless Firefox by PID and remove its `/tmp/tmp-*.xpi` files.
  - Keep pictures and working files under `~/.cache/claude-scratch-larshansen/o82/`.
- **Hands off:** `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`. ADR 0014 stands.
- **The front page.** It shares the kit's skies: its 28 pictures stay byte-identical. Anything new in the kit's skies is opt-in for the
  viking page.
- **What may change, and what may not.** This order changes colour and light: skies, tints, haze, far colours, and the band's and
  mid-ground's tones. No level, box, rule, timing, body number, word or sound changes. Every run file and the maze stay identical.
  Every addition is undone in one line, named in the hand-back.

## The rule that cannot bend: colour still says what a thing is

The game's colours carry meaning (ADRs 0039 and 0044): a role's colour, the warning red, a pickup's gold. A new sky must not cost a read:

- `palette.test.ts` holds for every level under its new sky, and in every hour it can show. That covers enemy bodies against every
  ground, wall, sky, water and far colour.
- **Put him in the test.** The colour test checks enemies only, so nobody checks him against the grounds and skies he stands on
  (`state.md` V3, V3.1-2). On a phone he is a small blue and white figure. Add him to the test before changing any sky, then keep him
  apart from every new sky and ground by the same rule.
- **What stands still:**
  - the dark line after dusk;
  - night's lights (ADR 0054);
  - the encore's loud glamour against calm Oslo (ADR 0058).

## Look first

Write `apps/viking/tools/review/o82/before.md` before changing anything:

- **A colour strip of the game as it is.** For each level in line order, both lines and the encore, take the dominant colours from a
  picture of its start and its middle (sky, far, ground, light). Write a small tool for it, under `apps/viking/tools/`, named in
  resources. Make one picture of all the strips.
- **Shared skies.** Which levels share a sky, a cloud set or a far palette.
- **Plain sky after dark.** How much of the upright view is plain sky at night and at twilight, by order 81's count.

## 1. A colour script, written (G33)

A page, `docs/games/COLOUR.md`, that plans colour across the game, the way a film's colour script does:

- **Each level:**
  - its hour and weather (keep what the level already is: Ekeberg's Scream sky, Slottet's 17 May, the night levels);
  - its key colours: sky, far, ground, light;
  - its mood in one plain phrase.
- **The arc.** How colour and light move along each line, from the first level to the last, toward its end and the encore. Give each
  line a shape: a day that turns to evening and night, a cold line warming toward a glam close. Choose one, with a reason.
- **Neighbours.** No two neighbouring levels on a line share a sky family. Say how each differs from the ones beside it.
- **The colour strip.** The strip of the game as it will be, beside the strip as it was.

Write the plan first, then build it. Where the plan and the game later differ, change the plan, not the game in secret.

## 2. A sky for each place (G68)

Give each level that shares the plain day sky a sky of its own that fits its place and its spot in the arc. Then the evening four, as
far as the plan asks: no two neighbours on a line under the same sky.

- **What can differ:** hue, the light's direction and warmth, cloud shapes and how many, haze, and where the far colours sit.
- **Ideas, not orders:**
  - Akershus: a crisp morning over the fortress;
  - Rådhuset: the rain it already has, a grey sky to match;
  - Bygdøy: a bright sea noon;
  - Akerselva: green light by the falls;
  - Vigelandsparken: a soft summer afternoon.
  - Stortinget is mostly underground: its sky matters only where it shows.
- **How it is built.** A sky is data. A day sky with its own tints is a variant of `day`, not a new hour. Night's lights and the
  dusk's dark line follow from its hour as now. The new variants live in the viking page or are opt-in in the kit.
- **Langkaia.** It follows Oslo's real sky (`sky: null`). Leave it so, and say in the colour script what the real sky does to the arc.
- **The upright sky.** Order 81's cloud bands and far ridge take each place's colours.

## 3. The upright sky after dark (#243)

At night and at twilight, give the upright sky the same kind of calm life order 81 gave the day sky:
- stars at their own speed;
- a far ridge or skyline against the sky's glow, lit windows where it fits;
- thin clouds lit by the moon or the city;
- the aurora where a level already has one.

It belongs to the place and its hour and never pulls the eye from him. Count the plain sky again, by order 81's measure. Gamlebyen and
Østensjøvannet first.

## 4. Order 81's loose ends

In this order, as far as time allows:
1. **#246.** The mid-ground keeps clear of edge markers and other yellow signs, and never stands over water. Hold it by a test.
2. **#244.** Band pieces read as near things, not dark slabs: softer, plainer, larger shapes where a piece is cut by the view's foot.
3. **#247.** Holmenkollen's flat stripe under the lifted ridge is gone.

## Pictures, and looking at them

- **Before and after:** the same places, both sizes (390 x 844 and 844 x 390), by day and after dark where a level shows both.
- **Look at every pair yourself:** he and his targets read at a glance, neighbours differ, and the arc can be seen in the strip.
- **For the lead:**
  - the two strips side by side;
  - a contact sheet of all sixteen levels and the encore after;
  - the first five pictures to show Lars.

## Docs, in the same change

- ADR 0064, "A colour script": the plan and where it lives; a sky for each place; the hero in the colour test; how a new level gets its
  colours. Its row in `docs/adr/README.md`.
- `docs/games/COLOUR.md`, with the strips.
- HANDOVER: a section for order 82.
- DESIGN.md: the look.
- The handbook: start-here, roadmap ("In flight" while building), lessons, and resources for the strip tool.
- `LEVELS.html`: its pictures taken again.
- `apps/viking/tools/review/o82/`: `before.md`, `after.md`, and `aspects.md` with your scores for V1 (V1.3), V3 (V3.1, V3.5), V5
  and V4, with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script** under 58,500 bytes (58,157 now). Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts;
  `hear.ts --check`.
- **Order 51's walk** changes, since it draws: say how many frames and why. Nothing it held about reading (what lies over a target)
  gets worse; the census holds.
- **`palette.test.ts`** green with him in it, and `lights.test.ts` green.
- **The heaviest frame** of each level within 5 % of order 81's.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

In this order:
1. Him in the colour test.
2. The colour script written, with the strip as it was.
3. A sky of its own for each shared-sky level.
4. The upright sky after dark.
5. Order 81's loose ends.

Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. Per level, a line each:
   - its sky before and after;
   - its mood phrase;
   - its plain upright sky before and after;
   - the frame cost before and after.
3. The measures: tests, tsc, sizes, the front page, run files, maze, walk frames changed, suite time.
4. The two strips, the contact sheet, and the pictures under `~/.cache/claude-scratch-larshansen/o82/shots/`, with the first five to
   look at.
5. What only a person can judge, for Lars on his phone: can he name each place's mood, does the arc feel planned, does anything pull
   the eye from him.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed (one line each, with where).
8. The branch and commits. Confirm nothing of yours is left running.
