# 0065. The moments: a lost life seen, the bosses met, their arenas framed

Decided 2026-12-12 by the planner (the lead session) in order 83 (`docs/games/orders/83-the-moments.md`), from the aspect map's V6 (the
game's moments), P6, P4 and S4 (gaps G46, the lost life a jump cut, #259; G25, the camera his alone in a fight, #260; G57 and G101, the
bosses met like any enemy, #261 and #262); built by the order 83 implementer. Amends [0061](0061-heard-and-felt.md) (the hold in the
page's loop: a hold may now be a moment on its own clock, cut short by a press). Within [0040](0040-felt-at-a-glance.md)
(the answers are pictures and sounds only), [0058](0058-calm-oslo-loud-glamour.md) (calm Oslo, loud glamour) and
[0062](0062-the-score.md) (the score), which stand. Before and after: `apps/viking/tools/review/o83/`.

## Context

When his last heart went, the rules took the life and put him back at the flag in the same step. The page held four steps on the empty
place he was hit (the hit's hold), then the camera panned to the flag in a fifth of a second: the picture of him hit was the picture of
him already gone. The Game over card came up over that same empty place. Three of the four bosses woke out of view, their words in
bubbles over nothing, with no pause and no change in the sound but the headliner's chord; in the fights the camera followed him alone,
and upright the plough was wholly in view for 31 to 44 % of its fight (`o83/before.md`).

## Decision

Everything here is the page's. The rules, every box, timing and move, the put-back place, the run files and the maze are as they were.

**1. A moment is a hold of the page's loop with its own clock** (amends 0061). The loop gives the game no step while it lasts, as
for a stomp or a hit; presses wait in the input and reach the game on its first step after. Unlike a stop, a moment is drawn as it
goes, on its own count of the held steps (the game's clock does not move), and any key or touch cuts it short once its first few steps
are over (`least`). It is staged only where the loop holds the game: a stepped page (the tests, the pictures, the routes) sees none,
and while the encore's band plays the loop refuses the hold and a moment just begun is dropped (`unheld`): the lost life there is the
cut as it was, the Game over card at once. Code: `apps/viking/src/alive/moments.ts`, held by feel's file; the loop's lines in `main.ts`
(`tick`: `feel?.wait`, `feel?.unheld`; `aimed`: `feel?.held`).

**2. A lost life seen.** A beat of 30 steps (half a second), where he was hit: the blow held three steps in the hurt red, then he is
thrown up and back away from what hit him (short of a wall), bareheaded, his helmet flying higher and further and turning, and he lands
flat on his back with a puff of dust; the view darkens from step 16 to all dark at 22, the camera cuts to him at the flag under the
dark, and the view comes back with the ring closing on him that was always there. The boss that hit him is drawn as it was before the
blow until the cut (the rules have already sent it back). Two new frames in his sheet, `knocked` and `flat` (`DOWN` in
`alive/him.ts`, per-pixel as all his frames, his hair from the portrait's colours), and the helmet in four turns. The sounds as before
(the hurt, the lost life's three falling notes, the music's dip), now under the beat. Cut short from step 8. With reduced motion a
still beat of 18 steps: him held in the hurt frame, no flash, nothing thrown, the fade, the cut. The last life: the same beat, then the
Game over card over him lying there under a dim. A fall into water or a pit that costs his last heart has the beat's dark and cut and
nothing of him drawn; one that costs a heart only is left as it was (a splash or the pit's sound, and the ring): it comes often where there is water,
and a beat every time would be a delay.

**3. A boss met.** The first time each boss wakes in a visit to its level (`met`, cleared on arrival): the game held 60 steps (a
second); the music, the bed and the places' sounds fall away to nothing in about a tenth of a second (`hushed` in `game/score/heard.ts`,
asked each held step) and come back after as ever; the headliner's chord at step 18 (once; no new sound); its name on a plate from
step 6, coming in over 10 steps and going over 24 after the hold; the camera eases on to its arena, and where him and the boss do not
fit one view (the troll and the plough upright, the plough on a phone on its side: wherever its body is not all in the framed view)
it shows the boss for the first 36 steps of the held second, its far side 24 px in from the view's edge (`SHOWN`: a boss is drawn a
little wider than its body, and the camera is still easing in), the zone there at once and the camera's own ease alone, and comes
back to him in the rest (`revealX`). The boss's layer comes in on the piece's next bar after the quiet, as
before. Its wake words come after the plate (they are kept back while it shows; their own time starts when the game does): not folded
into it. After a lost life it wakes again with no plate and no hold. Cut short from step 12.

**4. The plates.** `LevelDef.plate`: a name, a line, the glamour colour of the line. A dark plate under the bar, across the middle of the
safe screen, the name large in white (2.2 of the words' size, set smaller until it fits), a thin rule drawn out from the middle, the
line in the boss's glamour (calm Oslo for the plate, loud glamour in its line, 0058). Sliding 8 pixels as it comes, but not with reduced
motion (a fade only). Words: "Trollet / Nordmarkas headliner" ("The troll / Nordmarka's headliner", magenta), "Brøytebilen / Gamle
Oslos siste hinder" ("The snow plough / Gamle Oslo's last hurdle", lime), "Sjøormen / Fjordens egen, med neonkam" ("The sea serpent /
The fjord's own, neon crest", hot pink). Held by a test at six phone sizes, with and without notches, in both languages: between the
notches, under the bar, off the pad, the name at least 1.6 of the words' size, the plate under a third of the view.

**5. An arena framed** (`LevelDef.arena`, `alive/arena.ts`). A boss's arena is data in its level's file: its span across (`x0`, `x1`)
and where it begins to count (`from`, where he wakes it). While he is in it and the boss is awake the camera frames it across: the whole
arena where it fits (the troll's on a phone on its side); else him and the boss's whole body, each with room; else toward the boss as far
as keeps him in view with his room. It eases in and out with a time constant of 150 ms on top of the camera's own (about 0.4 s all
told) and never jumps (but at a level's start, a door, a stepped picture, and the cut under a lost life's dark). Up and down the camera
is his as ever. For the troll, the plough, the serpent and Loki's stage. The frame test's walk frames the same way (`game/framewalk.ts`).
*Amended by [0077](0077-every-fight-in-view.md) (order 95):* what is framed is the boss's body with what it holds out ahead (the
troll's club, the plough's blade); on a phone on its side it is kept clear of the pad's columns first; him in his room where the camera
will be (its ease's trail made up); more room for him where the boss cannot be in view anyway; a jump of the boss followed over 120 ms;
the blend eased in and out, from where the threats left the view.

**6. Loki has no plate and no hold.** His entrance is his band's intro and his own line in the talk panel with his face; the band keeps
the level's clock, so nothing may be held against it. His stage is framed (5).

## Not chosen

- **A beat for every heart lost.** A fall into water costs a heart many times a level; the splash and the ring say it at once.
- **The rules holding the beat.** The rules step every step they are given (0040, 0061): the bots, the routes and the run files never
  see a moment.
- **A camera zone with its own lead, as a rectangle.** The arenas are framed across only; up and down his camera (its held height,
  the pad's room) already keeps each boss's top and floor in view (measured, `o83/after.md`), and one way of leading serves all four.
- **A new sound for the beat or the entrance.** The lost life's notes and the headliner's chord were there; timed to the moments they
  are enough.

## Consequences

- A moment is a second place where presses wait; a press during one is kept for the first step after it, as for any hold (tested:
  `alive/moments.test.ts`).
- Holding a direction through a hold moves him no further on the first step after than on any other (tested).
- The first script grew by 154 bytes (58,205 to 58,359, gzipped: the loop split into its step and its drawing, its hooks for the moments, the debug film mode's name); the moments, the plates, the arenas and the frames are in feel's file (+3,870 bytes gzipped).
- Undo: the beat, `if (ev.lifeLost) {` in `moments.react` to `if (false) {`; the entrances, a level's `plate:` line; an
  arena, its level's `arena:` line; every moment, `Math.max(stopFor, moments.hold())` in feel's `stop` back to `stopFor`; the boss
  shown at its entrance, `moments.revealing()` in feel's `framing` to `false`.

## Amended by 0091 (order 109)

A moment may also be a gift's: the ski pole, the shield and the raven's feather each hold the page 150 steps with the sound dipped, a
sting of the theme's notes and the thing drawn large with its name and how to use it, once per browser (`alive/gifts.ts`). Unlike a
beat's or an entrance's, the press that ends a gift's moment is swallowed (`input.endStep`): it does not also jump or dash. A gift's
moment also reads a game pad's buttons while it holds; an entrance does not yet (issue #391).

