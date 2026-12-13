# Order 84: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(V4 2.5, P6 3.5). Everything here was seen in pictures taken as each phone takes them (`tools/shots.ts --phone=`), measured along every
level's route with the page's own camera (`promiseWalk`, `o84/bin/fight.ts`) and held by tests. Nobody has seen any of it move on a
phone: whether he is found at a glance, and how the camera feels, are a person's to judge.

## V4 Readability & visual hierarchy: 2.5, proposed 3 (target 4; confidence low)

The red team's 2.5 rested on two things: upright, the hero is a speck found by position (G38), and the encore's glitter buries him
(G39). Both are smaller now; neither is judged by a person. Half a point.

### V4.1 Figure-ground separation: G38 narrowed
- **V4.1-1 (the hero is found at once on every background, at phone size): unknown, likely better.** He is a quarter larger on the
  three phones (12 x 19 to 15 x 23 CSS px on the iPhone and the Android, 14 x 21 to 17 x 27 on the Pixel; ADR 0066), and by day upright
  he has the warm pale rim he had only after dusk (`DAY_RIM` in `render/feel.ts`). Side by side on the iPhone at 12 places
  (`o84/shots/sheets/rim-iphone.png`: before, after without the rim, after): with the rim his outline reads on Slottet's crowd, the
  encore's dark stage, Ekeberg's and Nordmarka's greens, Bjørvika's quay; on pale ground (Holmenkollen's snow, Vigelandsparken's sand,
  Bygdøy's white wall) the rim melts and his dark tunic and helmet do the work (36.9 or more off every such field). His colours stand
  alone: on 25 of 34 pictures no pixel of his tunic's or skin's colours lies anywhere else (the same before); the crowd at Slottet is
  the one near case (3 to 6 CSS px), as before.
- **Found by position no longer holds alone**: the camera now leans toward what can reach him, so his place on the screen moves (his
  middle within 16 art px of the view's side at 5 to 9 % of the steps along the routes, 0.1 % before). Being found by shape matters
  more than it did, which is why the rim came with the scale.
- **V4.1-2 (every threat found at once): met, as before**; every enemy is a quarter larger.
- Why not more: no person has looked for him on a phone in under a second (V4.1-1's measure); the rim is a choice of taste (warm, dark
  and none can be compared with `?debug&rim=`).

### V4.3 Silhouettes at screen size: G40 closed (measured)
- **V4.3-2 (bosses and small enemies legible at phone size): sizes stated.** Every figure, thrown thing and tell in CSS px on the three
  phones (`o84/before.md`, and the quarter more after: `after.md`). Under 16 CSS px on the smallest phone: 24 things before, 18 after;
  the "!" over a thrower 6.7 to 8.3 wide, the edge arrow 8.0 to 10.0, him 12 to 15 wide. Still under 16: every thrown thing (the rivet
  6.7 high), the skilling (8.3), the track rat and the salmon waiting (8.3), the flyers' height (13.3 to 15).
- Why not more: the thrown things and the tells are still small; the "!" at 8 x 15 CSS px is a person's to judge at speed.

### V4.4 Noise in the play space: G39 closed for the encore
- **V4.4-1 (nothing in front hides what must be read): met, as before.**
- **V4.4-2 (effects and decoration do not compete with the lane): met at the encore.** The sequins are half as dense and none lie within
  four tiles over the stage floor, where he and Loki's throws are (`CLEAR` in `levels/encore.ts`); the swags under the bulbs stay.
  Before and after at the stage's left on the iPhone (`o84/work/encore-pair.png`; `shots/*/iphone/encore-start.png`): before he is one
  speck among the sequins, after he stands on plain dark cloth. The light cones are as they were.
- Why not more: whether the stage still reads as glamour with half its glitter is Lars's to say; the cones were not touched.

## P6 Camera & framing: 3.5, proposed 4 (target 4; confidence medium)

G23 (upright, the hero small in a tall screen), G24 (the lag cancelling the lead, the 44 px whip) and the long-standing doubt "whether
a long-reach thrower's shot is seen in time upright" are answered with numbers; #265 in part. Half a point. Not more than the target:
the troll's and the plough's fights upright show the boss whole a tenth less of the time, and the lean toward threats is unjudged.

### P6.1 Follow model: G24 closed
- **P6.1-1 (the camera leads in the way he faces): met, more.** 22 px standing (as before), 46 px at a full run (was 6: the kit's ease
  lagged 16 px behind its 22 px lead). `alive/lead.ts`; held by `lead.test.ts` ("at a steady full run the view leads him by 22 + 12 steps of his speed").
- **P6.1-2 (easing by time, suited to his speed): met.** The kit's 130 ms ease is unchanged; the lead adds his speed times that lag and
  12 steps more, smoothed over 250 ms.
- **P6.1-3 (turning does not whip the camera): met.** The aim turns over 18 steps (0.3 s): the camera's largest change of speed on a
  turn at a full run 1.15 px a step, the kit's 5.46 (`lead.test.ts`).
- **What can reach him is kept in view** (new, for ADR 0008): along every level's route on the three phones upright, faults (something
  within a tile of him less than a second after it came into view, or a throw not told of) 43 before at 240, 2 now at 216 (one place,
  Akershus's brazier after the cannon, 58 steps of 60). The least margins otherwise 60 steps (what came near) and 61 (a throw).

### P6.6 Field of view & on-screen scale: G23 narrowed
- **P6.6-1 (the hero large enough on the smallest target screen to read pose and tell): partly, larger.** 23.3 CSS px tall at 390 x 844
  (18.7 before), 2.8 % of the screen's height; 26.7 on the Pixel.
- **P6.6-2 (the visible world wide enough in every orientation): met.** 217 to 235 art px across upright on the three phones, wide
  enough for the longest throw (12 tiles) with him (`MIN_WIDTH`, held by `lead.test.ts`); on its side unchanged.
- **P6.6-3 (the hero's and the smallest threat's size stated in CSS px and checked against the smallest tell): met.** `o84/before.md`
  and `after.md`; the phones the pictures stand for in `handbook/resources.md`.
- The tall screen: rows of one flat colour under the bar upright, 20 % before, 17 % after on the iPhone's 34 pictures; the street's band
  is a quarter taller in CSS px. Still a tall sky over a street (the order did not move where he stands, ADR 0021).

### P6.4 Zones (order 83's arenas): a cost
- Upright the troll's fight shows it whole 83, 79, 79 % → 74, 71, 71 % of the time (the iPhone, the Android, the Pixel), the plough's
  72, 67, 67 → 62, 59, 59 %, the classic body a point or two lower; the serpent and Loki lose 1 or 2 points (the narrow room, `NARROW`).
  On its side unchanged, and the plough clear of the pad 68 → 72 % of its fight on the iPhone (#265, where the view has room spare).

## What only a person can judge

V4.1-1 (time to find him on a phone), whether the rim reads as an edge or a sticker, whether the camera's lean toward threats reads as
care or as fidgeting, whether the encore with half its glitter is still loud glamour.
