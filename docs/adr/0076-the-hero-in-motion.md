# 0076. The hero in motion: the snappy body's run of eight, its frame by the ground he covers so a planted foot holds; a take-off, a turn on the spot, the idle after a moment standing; a shake that decays along the blow

Decided 2026-12-14 by the order 94 implementer, on the lead's order (`docs/games/orders/94-the-hero-in-motion.md`), from the aspect
map's V6 (V6.1, the hero's animation) and P5 (P5.2, his poses; P5.3, the camera's answer to a blow; gap G19, the fixed jolt). Amends
[0059](0059-two-bodies-snappy-by-default.md) (order 73's amendment: the snappy body's run) and [0040](0040-felt-at-a-glance.md) (the
shake). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (every frame drawn in code), [0039](0039-colour-says-what-a-thing-is.md) (his
colours), [0011](0011-levels-on-demand-60kb.md) (the first script's budget) and [0074](0074-nothing-in-the-way.md) (a pose never holds a
press), which stand. Before and after: `apps/viking/tools/review/o94/`.

## Context

Order 73 gave the snappy body a lean on the kit's four running frames, a frame every 3 px he walks. At his run of 2.0 px a step a frame
lasted a step and a half, so a planted foot went back 3 px over two steps while he went on 4: it slid. The census
(`o94/before.md`) measured each foot on the ground from one step to the next along his walk: on flat ground the worst slide was 2.0 px a
step and the mean 1.33, on Stortinget's belts 8.0 (a pose jumping through the braking step). Four frames at 2.0 px a step is also a
16 Hz flicker of the legs with no passing pose. He took off straight into the stretch, turned on the spot from one frame to the next,
breathed by the level's clock from the step he stopped, and every blow nudged the camera a fixed 1 to 3 art pixels for 6 steps, then let
it go (G19).

## Decision

Everything here is drawing. No box, speed, timing or rule changed; every run file and the maze are byte-identical, and the front page,
which draws its own hero from the kit, is untouched. All of it is in feel's file (`alive/him.ts`, `render/feel.ts`): the first script
did not change.

**1. A run of eight for the snappy body** (`MOTION.lean` in `alive/him.ts`, named "running 1 of 8" to "running 8 of 8"). For each foot:
contact (the foot lands ahead), down (the weight on it, the body a pixel lower), pass (the other knee comes through), up (the foot
pushes off behind, the body a pixel higher). Each boot on the ground four frames in turn, its middle at 7.5, 5.5, 3.5 and 1.5 px in his
box: 2 px back a frame (`LEAN_STRIDE`), a stride of 16 px, a footfall every 8. The body bobs 0, 1, 0, -1. The cape's tail and the
pompom follow a frame behind the body: tossed up as he drops (frames 1, 2, 5, 6), flopped low as he rises; the near arm swings against
the near leg. Order 73's lean, his head a pixel forward, and the role colours as they were. The landing at a run (`leanDip`, and
`leanDipDeep` from three tiles) is the same eight on the same feet, a pixel and two pixels lower.

**2. The frame goes by the ground he covers** (`leg` in feel's `moving`). It starts at frame 0 the step he sets off and goes on by the
ground he covers in each step, rounded to whole frames: one a step at his run (2.0 px), so a planted boot goes back exactly as far as he
goes on and holds; none in a step he lets go (0.6 px); one as he sets off (1.4 px). A planted foot slides 0 px at his run on flat
ground, either way, on ramps, along Stortinget's belts and landing at a run, and at most 0.6 px the single step he sets off or lets go
(the census, `o94/after.md`, and `alive/him.test.ts`). Braking, he holds the frame he was in (his feet stay; order 73 jumped to the
stride's first frame). Between two steps the page draws the frame of the step he is drawn nearest: past half a frame behind the newest
step, the one before; a lead after a press (order 92) past half a frame ahead, the next. The classic body keeps the kit's four at 3 px a
frame: its run of 1.6 px a step fits no whole number of pixels a frame, and the kit's frames are the front page's.

**3. Take-off, landings, a turn on the spot, the idle.**
- *The take-off* (`MOTION.takeoff`): the step his own jump takes him up, from the ground or in the coyote steps, already rising (no
  pose before the press is taken): the far leg pushing off behind, the near knee up, both arms up, the cape and pompom low behind. Then
  order 73's stretch, which keeps its three steps after it. Not with reduced motion (a stretch); not on a bounce, a throw or the
  feather's jump in the air.
- *Landings*: order 73's as they were. From more than three tiles the deep one already lasts a step longer (at a run 4 steps, the
  deeper pose the first 2; standing the squash 6 steps against 4); both read at phone size (`o94/shots/`).
- *A turn on the spot* (`MOTION.turn`): his facing turns on the ground while he stood (0.2 px a step or less): one step seen from the
  front, the cape on both sides, then the new way's stand or run. A turn at a run is order 73's skid, as before.
- *The idle*: the kit's breath (the head a pixel down every other half second) and blink now come only after 30 steps standing
  (`BREATH_AFTER`) and never while something that hurts is within 48 px (`threatNear`); until then he stands still. Both still go by
  the clock, the blink at the breath's turn, so with reduced motion his drawing never comes back to a picture it left.

**4. A shake that decays along the blow** (`SHAKES` and `shakeAt` in `render/feel.ts`). Each blow knocks the picture its way and lets
it swing back and settle: an offset of its amplitude falling straight to nothing over its steps, swinging once over 8 steps, rounded to
whole art pixels. A stomp and a landing from more than three tiles knock it down, a troll's club and a boss's slam down, a hit away
from what struck him (the way the hit knocks him). The picture moves; the camera goes against the blow. Step by step:

| Blow | Way | Art pixels from the blow's step |
|---|---|---|
| stomp | down | 2, 1, 0, -1, -1, -1, 0, 0 |
| landing from over three tiles | down | 1, 1, 0, 0, 0, 0 |
| hit | away from what struck him | 2, 1, 0, -1, -1, -1, 0, 0 |
| troll's club, boss's slam | down | 3, 2, 0, -1, -2, -1, 0, 1, 1, 0 |

The page's steps stand while the game is held after a blow, so the shake holds its first offset through the hold. A blow while one
shakes takes over only if its amplitude is at least what is left of the one shaking: two never add past the larger. The bar and the
pad are the page's, over the picture: no shake moves them. Off with reduced motion, as before.

**5. One switch.** `?debug&motion=0` (`MOTION94` in `alive/him.ts`) turns all of it off for comparing: order 73's run of four, no
take-off, no turn on the spot, the idle by the clock from the first step standing, and the old fixed offsets (stomp 2 down, a hit 2
against his facing, a slam 3, a long landing 1, for 6 steps).

## Why this drawing rule

A frame every 2 px at a run of 2.0 px a step is a frame a step: at 60 steps a second a cycle of eight (two footfalls) is 0.13 s, 7.5
cycles a second, where order 73's four of 12 px came round ten times a second; the longer stride reads less frantic. Six frames to a
16 px stride would need 2.67 px a frame and cannot keep a foot planted at a whole pixel. Counting the frame step by step, not from the sum of the ground he walked, keeps it off the braking
step's 0.6 px: a sum would cross a frame's edge there and the foot would jump 1.4 px.

## Consequences

- The snappy body's run, landing at a run, take-off and turn are new frames (26 in `MOTION`), drawn in code with his colours, each within
  the room the page keeps round his box and each in no more than 12 rectangles more than the frame it replaces (`alive/him.test.ts`).
- Feel's file is larger by the frames; the first script is unchanged (59,398 bytes gzipped).
- Order 51's walk differs only in his pose and the shake (`o94/after.md`).
- At 120 Hz the page draws between steps: the frame turns over half a step early or late, so a planted boot can show a pixel's jitter
  for one drawn frame. A person with a phone judges whether it is seen.

## Not chosen

- **The classic body on the eight**: its 1.6 px a step would need 1.6 px a frame; it keeps the kit's four, as the front page does.
- **A frame by the sum of the ground walked** (order 73's way): it jumps a frame on the braking step and slides 1.4 px there.
- **Pressing the take-off before the jump** (an anticipation crouch): it would delay the press (ADR 0074). The take-off is the step he
  already rises.
- **Shaking the bar and the pad with the picture**: they are what his thumbs and eyes rest on.
- **Adding two shakes**: a stomp on a stomp would shake 4 px; the larger stands.

## Undo

`?debug&motion=0` shows the old drawing. To undo for good: in `alive/him.ts` set `MOTION94.on` to `false` (or revert the order 94
commits); every rule and run file is the same either way.
