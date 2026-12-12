# Order 81: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(11 December). The model has no V5.4 of its own (ambient motion is scored in V6.7); V5.6 is given instead. Everything here was seen in
still pictures from headless Firefox and checked by tests: nobody has scrolled it on a phone.

## V5 Depth, parallax and layering: 2.5, proposed 4 (target 5; confidence medium-low)

Against the anchors: the 3-anchor's faults ("few distinct speeds, foreground in under two thirds of the levels, little vertical parallax
on upright screens") are gone; the 5-anchor's measurable half is mostly there (many speeds, foreground in every level framing without
hiding, near and far softened, vertical parallax), its person half is not ("a person on a phone calls the scrolling smooth and deep").
Half a point short of 4.5 for that, and for what is below.

- **Speeds.** Six depth canvases every level (0.12, 0.2, 0.4, 0.6, 1, 1.5: `main.ts`'s `openPage`), with the speeds a level adds inside
  them: 6 to 9 distinct scroll speeds by level (were 3 to 7), and upright four more in the sky (0.03, 0.04, 0.05, 0.06). Per level in
  `after.md`. The palette test holds six depths painted in every level (`render/palette.test.ts`, "six depths in every level").
- **Foreground.** A near band in all sixteen levels and the encore (were nine with anything in front), framing the foot of the view, held
  under the lane: the frame walk finds nothing he must read under it at any of its screens (`game/framewalk.ts`, `band`); sparse and low
  by test (`alive/fore.test.ts`). Order 23's fifteen things in front stay.
- **Vertical parallax.** Each layer moves up and down by its own share as the view rises over the street, eased toward 32 pixels; the
  band sinks faster than the ground. No gap at any level's highest, lowest or furthest-from-rest camera, upright and on its side
  (`render/depthcheck.ts` in the frame walk), a test shown to fail when the share is uncapped (Vigelandsparken, a hole 109 by 83).
- **The upright sky.** Three bands of cloudlets at their own speeds and a far ridge under the far row (`alive/upright.ts`). Rows of
  nothing but the sky's colour fall by 0 to 11 points and the tallest plain stretch halves in most levels (`after.md`, by `skyfair.py`),
  but not at night or at twilight: Gamlebyen's sky is still about two thirds plain. Partly done.

What keeps it from 5: the felt smoothness and depth are unjudged; the night skies are as plain as they were; the vertical share is
capped (past 32 pixels of rise the far layers go with the ground, as before); the band is below the lane, never between him and the
screen as Silksong's foreground is; Open Surge reaches 15 speeds, the game 6 to 9 (10 to 13 upright, counting the sky's).

### V5.1 Layers and speeds: proposed 4 (was about 2.5)
V5.1-1 (many distinct speeds; 5 a floor): met, 6 to 9 every level, 6 at the least (Gamlebyen, the encore). V5.1-2 (layers moving on
their own): the sky's three cloud bands drift as well as scroll; the rest as before. V5.1-3 (speeds counted per level): met, `before.md`
and `after.md`.

### V5.2 Atmospheric perspective: proposed 4 (holds, a little more)
V5.2-1 met as before; the mid-ground takes 60 % of the near layer's haze toward the air (`midHaze`), so the fade runs far to near in
five steps (0.5, 0.4, 0.3, 0.18, none); the far ridge is the palest thing over the far row. V5.2-2 (detail falls off): the mid-ground's
pieces are plainer than the street's and the far pieces plainer again (judge on `after.md`'s pictures).

### V5.3 Foreground layers and focus: proposed 4 (was about 2)
V5.3-1 (things in front often enough to be felt): met, a band piece on the screen most of the time in every level (a gap of about 130
art pixels between pieces at 1.5 times the camera), plus order 23's things in front. Darkened toward near-black in the level's air so it
does not compete; held off everything he must read. What a person must say: whether it frames or distracts.

### V5.5 Parallax quality: proposed 3.5 (was about 3)
V5.5-2 (vertical parallax on tall levels and upright screens): met, eased. Seams: none at the camera's extremes by the gap test; the
skirt copies a moved layer's own foot under it. Each canvas still glides at device-pixel precision. V5.5-1 (smooth, felt on a phone):
unknown.

### V5.6 Other depth cues: holds
The receding planes, occlusion by the mid-ground's row (it stands in front of the near layer's foot), shadows: as before.

## V1 Art direction and visual identity: 3, proposed 3 (holds)
The band and the mid-ground are drawn in the game's own hand (pieces painted once in three or four tones, `custom`), each level's kinds
chosen for the place (rocks and kelp at the quays, boughs and stumps in the woods, reeds at the lake, the festival's barriers at the
encore), the mid-ground's colours held quiet by the palette test. That makes the screens fuller and more of one piece with Silksong's
framing, but the gap V1 names (the web chrome beside the pixel world) is untouched. Holds.

## V4 Readability and visual hierarchy: 2.5, proposed 2.5 (holds)
What could get worse did not by the tests: nothing of the band lies over him, an enemy, a pickup, the rune, the bracteate, the cheese or a
shot at any screen the walk takes (it sinks out of the way and comes back a pixel a frame); the mid-ground's colours stay off the
roles' and the warning red (the palette test, with the band and the mid-ground as fields); the upright sky's additions are held off the
same colours. What a person must judge: whether a busier frame (the mid-ground behind the lane, the band at the foot) makes him slower to
find on an upright phone (G38), the gap that holds this at 2.5.
