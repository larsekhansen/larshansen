# Order 83, after: the moments

Branch `moments`, from `origin/main` 38014aa. What was built, measured and looked at, in the order's eight parts. Before:
`before.md`; the aspects and the scores proposed: `aspects.md`; ADR 0065. Everything here was seen in pictures taken a frame at a time
from headless Firefox (`?debug&film`, the page stepped by its own loop) and held by tests. Nobody has seen it at speed or heard it.

## 1. Each item

1. **A lost life seen (G46): done.** A beat of 30 steps (half a second) held by the page's loop, from the blow to the put-back, drawn
   where he was the step before. The blow held 3 steps in the hurt red (the kit's "thrown back" frame, helmet on); then he is thrown up
   and back (12 px back, 10 up, away from what hit him, short of a wall) bareheaded in a new `knocked` frame, his helmet flying higher
   and further (22 px) in four quarter turns, and from step 15 he lies flat on his back (`flat`, a new frame) with a puff of dust where
   he landed. The view darkens from step 16; all dark at 22, when the camera cuts to him at the flag; the view comes back by step 30
   with the ring closing on him that was always there. The boss that hit him is drawn as it was before the blow until the cut. Sound:
   the hurt and the lost life's three falling notes at the blow and the music's dip, as before (they fit the beat; nothing new). Cut
   short by any key or touch from step 8; the press is kept for his first step. **The last life**: the same beat, then the Game over
   card over him lying there under a dim (0.45). **With reduced motion**: a still beat of 18 steps (him held in the hurt frame, no
   flash, nothing thrown), the fade, the cut at 12. **A fall** into water or a pit that costs a heart only: left as it was (a splash or
   the pit's sound, the ring); it comes often where there is water, and a beat each time would be a delay. A fall that costs the
   last heart: the beat's dark and cut, nothing of him drawn.
2. **The troll's entrance, with its arena: done.** 3. **The plough's and the serpent's: done.** The first waking in a visit: a held
   second (60 steps); the music, the bed and the places' sounds fall away in about a tenth of a second and stay away through it; the
   headliner's chord at step 18 (it sounded at the wake before; now in the quiet); the plate from step 6, in over 10 steps, gone over
   24 after; the camera easing on to the arena while held, and where he and the boss do not fit one view (the troll upright, the
   plough on its side) showing the boss for the first 36 steps, its far side 24 px in from the edge, and coming back to him in the rest (added after
   the first after pictures: upright the troll's boulder stayed past the view's edge through its plate; then at the edge, cut, until
   the room was 24 px; `shots/final/`). The boss's own words come after the plate, not folded into it (two or three
   lines in bubbles over the plate would be too much on a phone; the plate has the name, the bubbles the story). After a lost life:
   no plate, no hold. Cut short by any key or touch from step 12.
4. **Camera zones through each whole fight: done** for the troll, the plough, the serpent and Loki's stage. An arena is data in its
   level's file (`arena`: `x0`, `x1`, and `from`, where it begins to count); framed across while he is in it and its boss is awake;
   easing in and out, never jumping.
5. **Loki: his stage framed; no plate and no hold, on purpose.** His entrance is already his: the band's one-bar intro and "Good
   evening, Oslo!" in the talk panel with his face. The band is scheduled by the level's clock, so nothing can be held against it, and
   a plate over the panel's first line would take its place. The camera now has him on his stage (upright 87 % to 98 % of his fight).

## 2. Each boss

The share of the fight's steps with the boss's whole body in view, on the snappy body's own route (the classic route's in brackets),
before and after; the entrance; its plate.

| Boss | 390 x 844 (294 across) before → after | 844 x 390 (423 across) before → after | Entrance | Plate (nb / en) |
|---|---|---|---|---|
| The troll | 63 → 83 % (62 → 83) | 76 → 98 % (75 → 98) | 60 steps held, 1.0 s | Trollet / Nordmarkas headliner; The troll / Nordmarka's headliner (magenta) |
| The plough | 44 → 72 % (31 → 65) | 61 → 88 % (49 → 88) | 60 steps held, 1.0 s | Brøytebilen / Gamle Oslos siste hinder; The snow plough / Gamle Oslo's last hurdle (lime) |
| The serpent | 68 → 100 % (69 → 100) | 92 → 100 % (92 → 100) | 60 steps held, 1.0 s | Sjøormen / Fjordens egen, med neonkam; The sea serpent / The fjord's own, neon crest (hot pink) |
| Loki | 87 → 98 % (81 → 98) | 99 → 100 % (99 → 100) | none held (his band's intro) | none |

Clear of the touch pad: the same upright; on its side the troll 98 % (96), the plough 68 % (61; 39 and 25 before), the serpent and Loki
100 %. On its side the troll's whole arena is across the view in 97 % of its fight (1 % before); the other arenas are wider than a
view. The measure counts the fight's steps only, from the wake to the boss beaten, with the zone easing from the wake: in the page the
entrance's held second eases it most of the way in before the first step, so the page does a little better than these.

## 3. The measures

Taken on 12 December from 22:01 to 23:34, one at a time (`o83/bin/measures.sh`), on the branch at 656e48e and c926096; the last
change (the boss shown with room, `alive/arena.ts` and its test) came after, and the suite, tsc in viking, the build and the
entrances' pictures were taken again for it. It moves nothing the run files, the maze, the walk or the heaviest frames see (none of
them stages an entrance).
- **Tests**: pixelkit 185, maze 269, landing 18, qr 23 pass, none fail. Viking 774 pass, none fail (759 on `origin/main`; the new
  ones: `alive/moments.test.ts`, 14, and the score's hush, 1). With `REACH=classic` 773 pass and one failed, the links test: the page
  reads `lives` (for-lars's addresses use it) and the links tool did not know (fixed in c926096). Run again on the final code at
  23:57: 774 pass, none fail, and with `REACH=classic` 774 pass, none fail (270.9 s and 277.9 s).
- **tsc**: clean inside each of the seven apps and packages and from the root.
- **Build**: the root `bun run build` clean (exit 0, no warnings).
- **First script**: 58,205 → 58,359 bytes gzipped (+154; the limit 58,700), the final build. Each chunk's growth, gzipped: feel
  +3,870 (the moments, the plates' drawing, the arenas, his new frames), debug +261 (film mode), index +154, gamlebyen +101, score
  +100 (the hush), nabolaget +78, nordmarka +72 (arenas and plates); the other 40 chunks -1 to +20 each (the hashed names of what they
  import). All together +5,078.
- **Front page**: 28 of 28 byte-identical.
- **Run files**: the sloppy player on every level of both lines and the encore, 17 files a set, three sets (the classic body, the
  snappy body, the snappy body on its own routes): every file's md5 the same as order 82's (`origin/main`'s rules).
- **Maze**: its runs and ghosts byte-identical; `origin/main`'s ghosts replayed on the branch clear every level.
- **hear.ts --check**: exit 0; nothing at -1 dBFS or over (the loudest -1.6 dB, the encore's tune with its effects).
- **Order 51's walk**: 380 frames (190 by day, 190 under each level's sky), 372 byte-identical, 8 changed: Nordmarka at column 198,
  Gamle Oslo at 176 and 198, the encore at 37, by day and under its sky. Each puts him in an arena where its boss wakes in the first
  step (its words show), so the camera frames the arena: the same things in view, moved across toward the boss. No other frame moved.
- **Heaviest frames**: no level's heaviest frame draws more, either size (Gamle Oslo -0.3 %, the encore -0.8 %, the rest the same);
  images in the heaviest frame the same except Gamle Oslo upright, 613 → 640 (+4.4 %, a frame one step on). Within 5 %. The walk and
  these were taken from the build before 656e48e (the entrance's timing only; neither the walk nor these frames see an entrance).
- **The viking suite's time**: `origin/main` 271.0 s and 270.1 s, the branch 275.2 s and 269.1 s, in turn between 22:02 and 22:25:
  +1.6 s on the means (the limit +15 s). With `REACH=classic` 283.0 s.
- **Press kept and cut**: held by `alive/moments.test.ts`: "a press is never lost" (a press before step 8 waits for it, after it cuts
  the beat short at once, and the next step of the game has it: he jumps), "holding a direction through a beat" (no further on the
  first step after it than on any other), and the entrance's test (a press waits for step 12, cuts it short there, and is kept).

## 4. The pictures

All under `~/.cache/claude-scratch-larshansen/o83/shots/`, a contact sheet of each sequence in `<set>/sheets/`, the frames beside
them by size. Taken with `?debug&film=N&on=<event>` (frame N after the event, the page stepped by its own loop at 1/60 s) on a touch
screen at a pixel ratio of 1: 390 x 844 shows 391 art pixels across, more than a phone (see 7); `phone/` and `final/phone294/` are a
phone's own art view, 294 x 634.
- `before/`: `origin/main`'s build with only the film mode: a life lost to an enemy, to the troll, to the serpent; the Game over;
  each boss's wake. Both sizes.
- `after/`: the same from the branch (before the entrance's timing was fixed), and `lost-still` (reduced motion), `lost-cut` (a press
  at step 8), `wake-troll-still`, `wake-troll-cut` (a press at step 12).
- `final/`: the troll's and the plough's entrances from the final build, both sizes and the phone's view.

The first five to look at:
1. `after/sheets/lost-enemy-390x844.png`, with `before/sheets/lost-enemy-390x844.png`: the beat (the blow, thrown, flat, the dark,
   the cut to the flag) against the old cut.
2. `after/sheets/over-390x844.png`: the Game over card coming after the beat, over him lying there.
3. `final/sheets/wake-troll-phone294.png`: the troll met on a phone upright: the quiet, the plate, the boss shown, back to him.
4. `final/sheets/wake-plough-844x390.png`: the plough met on its side, shown during its plate.
5. `after/sheets/lost-still-390x844.png`: the still beat with reduced motion.

## 5. What only a person can judge

On a phone, with sound (`docs/games/handbook/for-lars.md`, "A lost life, and the bosses (83)", has the addresses):
- **A lost life: a beat or a delay?** Half a second where he was hit, then the dark and the flag. Does it read as a blow and a fall
  at speed, or as a stutter? Is he found at once at the flag? Is a tap to skip it found without being told (from step 8)?
- **The Game over** over him lying there: right, or too much for a game this light?
- **Each boss an event?** The held second, the quiet, the chord, the plate: does each feel like a headliner coming on? Is the name read
  before the fight starts? Are the words right (the serpent's English line, "The fjord's own, neon crest", is the weakest)?
- **The quiet.** The music, bed and places drop out for a second and come back: a moment, or a fault in the sound?
- **The framing.** In each fight, upright and on its side: does the camera ever lose him, or swing when he does not expect it? Upright,
  at the troll's and the plough's entrances the camera shows the boss and leaves him for about 0.6 s while the game is held:
  does that read as the boss being shown, or as the camera losing him?

## 6. Every undo, one line each

- The beat: `if (ev.lifeLost) {` in `moments.react` (`alive/moments.ts`) to `if (false) {` (the Game over card then comes at once).
- Every moment (the beat and the entrances): `Math.max(stopFor, moments.hold())` in feel's `stop` to `stopFor`.
- A boss's entrance and plate: its level's `plate:` line (`nordmarka.ts`, `nabolaget.ts`, `gamlebyen.ts`).
- A boss's arena framed: its level's `arena:` line (the three and `encore.ts`); every arena, the `frameArena(...)` line in feel's
  `framing`.
- The quiet under an entrance: the two `hushed(...)` calls in `alive/moments.ts`.
- The boss drawn as before the blow in a beat: `feel?.was(...) ??` in `drawThings` (main.ts), two lines.
- The Game over waiting for the beat: `feel?.after(showOver) ?? showOver()` in `react` (main.ts) to `showOver()`.
- `?debug&film`: the `film` line in `begin()` (`debug.ts`).
- The boss shown at its entrance (the camera then only eases on to the arena): `moments.revealing()` in feel's `framing` to `false`.

## 7. Departures, doubts, found and not fixed

Departures from the order, one a line:
- An arena is a span across with where it begins (`x0`, `x1`, `from`), not a rectangle with its own lead: up and down the camera is his
  as ever, and one way of leading serves all four arenas (ADR 0065, "Not chosen").
- At an entrance the camera does more than settle on the arena: where him and the boss do not fit one view it shows the boss for the
  first 36 held steps, then comes back to him (`revealX`, `SHOWN`, `ENTRANCE.reveal`). Added after the first after pictures.
- Loki has no plate and no hold (the band keeps the level's clock; his intro and his panel line are his entrance); his stage is framed.
- A fall that costs a heart only is left as it was; one that costs the last heart has the beat's dark and cut, nothing of him drawn.
- The boss's wake words come after the plate, not folded into it.
- `before.md` was written after the first code (uncommitted then), from pictures and measures of `origin/main`'s build and files with
  only the film mode added; it was committed first, before the code.
- The plough's lost life is not pictured: no key list in reach of the bot loses a life to it (`before.md`).

Doubts:
- Half a second may be long for a player who dies often; it is cut short from step 8 by any key or touch, the press kept.
- A beat cut short is a hard cut from where he was hit to the flag (no dark): quick, but a jump of the view.
- The plates' English lines are mine; "The fjord's own, neon crest" reads stiff.
- The sting is the old "headliner" chord, moved from the wake to the eighteenth held step; no new sound, as the order asked.
- At the entrances the "!" over the boss is drawn at its first frame for the whole hold (feel's clock does not move in a hold).
- On its side the troll's boulder stands right at the view's edge through its plate (its body 8 px inside, its drawing 2 px wider
  each side); the reveal is not used there, as it would put him at the edge instead.
- Upright, after the plough is shown, the camera eases back to the plough's framing (him 20 px in from the left edge) and is not
  quite there when the hold ends: at frame 60 he is a few pixels from the edge, and the camera finishes easing in play.

Found and not fixed:
- Upright pictures at 390 x 844 taken at a pixel ratio of 1 show 391 art pixels across, a phone at 3 shows 294 and at 2 shows 261
  (`viewFor` in `packages/pixelkit/src/stage.ts`; every picture tool here, `tools/shots.ts` and the scratch `shoot.ts`, takes them at
  1). Order 51's walk and every upright contact sheet since show a third more of a level than a phone. The phone's own view can be
  pictured at 294 x 634 (`shots/phone/`), with the bar and pad laid out for that width.
- On its side the plough stands under the Jump and Dash buttons in about a third of its fight (clear of the pad 68 %, 61 % with the
  classic body): the framing keeps him clear of the pad (`game/frame.ts`) but not the boss (`alive/arena.ts`, `framedX`).
- The stepped harness (`?debug&steps`, strips, the walk) never sees a moment: pictures of the beat and the entrances need `?debug&film`.

## 8. The branch

`moments`, from `origin/main` 38014aa; not pushed. Commits, oldest first: the order (3f63f80); `before.md` and `?debug&film`; the
moments, plates and arenas; the boss shown at its entrance; its timing; the docs; the boss shown with room, and this page. (`git log --oneline origin/main..moments`.)
