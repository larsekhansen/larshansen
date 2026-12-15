# Order 96: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). The score before is `docs/games/aspects/state.md`'s:
V5 Depth, parallax & layering 3.5 of 5 (target 5, weight 3, confidence medium), with G42 ("the upright sky is empty") open. The
evidence is the code (`apps/viking/src/alive/upright.ts`, `alive/air.ts`, `alive/midground.ts`, `render/feel.ts`), its tests
(`render/upright.test.ts`, `alive/air.test.ts`, `alive/fore.test.ts`, `game/frame.test.ts` through `airFaults`), the counts in
`before.md` and `after.md`, and the pictures in `~/.cache/claude-scratch-larshansen/o96/shots/`. Nobody has seen any of it move.

## V5 Depth, parallax & layering: 3.5, proposed 3.5 (target 5; confidence medium, the same)

### V5.1 Layers & speeds (the upright sky)
- **V5.1-1 (many distinct scroll speeds between sky and lane): met as before, more in the tall sky.** Upright the tall sky adds high
  thin cloud at 0.02 and 0.016 of the camera's speed, low cloud along the ridge at 0.07, 0.078 and 0.086, the cover's bellies at 0.018
  and 0.012, each drifting on its own (0.001 to 0.035 px a step), on top of the stars' two sheets, the thin clouds (0.01 to 0.042), the
  near clouds (0.04 to 0.07), the ridge (0.06) and the far clouds (0.03): up to four more distinct speeds in a level's tall sky (Bygdøy
  0.02, 0.016, 0.078, 0.086).
- **V5.1-2 (some layers move on their own): met, more.** The cirrus, the low cloud, the bellies and the gulls drift or wheel with the
  camera held; the contrail crosses where it stood. With reduced motion all of it is still (`upright.test.ts` draws every level at
  four moments and finds the same calls).
- **G42 ("the upright sky is empty")**: closed for the sky, I think. The plain rows over his head are 25 % of the screen or under in
  every level under every sky by the test's count (36.7 % at Gamlebyen by day before), and the test holds 30 % by day, at its own hour
  and at night. By the eye's stricter count (order 81's rule) three nights stand at 30 % or just over (Slottet 30.0, Østensjøvannet
  30.4, the underground Stortinget 34.8), none of them a level's own hour.
- **What moves in a second** (counted in every level now; `after.md` part 4): the share of the upright picture that changes in a
  second with the camera held.

### V5.3 Foreground layers & focus (never hiding what must be read)
- **The kit's snow kept off what he reads**: the last thing in front of the lane that fell over the stretch he reads. Along the classic
  routes upright a flake met what he reads in every frame of Holmenkollen, Gamle Oslo and Langkaia under a winter sky (11 to 12.5 a
  frame); none now, held by the frame walk (`airFaults` with the kit's snow, a planted fault in `air.test.ts`).
- **Far things quiet**: nothing new is as bright, saturated or quick as a figure or a tell, none red; every new colour stands 10 or more
  from the role colours under every sky (`upright.test.ts`; the cirrus by day first came 8.1 from the calm outline and was moved).
- G41 (few foreground pieces) is not touched.

### V5.5 Parallax quality (pops, seams)
- **V5.5-1 (smooth, snapped, no seams)**: the mid-ground's pops where the street steps are gone (19 → 0 in the game, Akershus 11 → 0;
  `fore.test.ts` counts them). The new sky pieces are copied at whole art pixels (`put`), as the rest of the tall sky. Felt smoothness
  still needs a phone.
- G43 (vertical parallax on tall screens) is not touched.

### Why 3.5 and not 4
The upright sky is filled and quiet, the last thing in front that crossed what he reads is kept off, and the pops are gone; but the
model's other gaps in V5 stand (G41, few things in front; G43, no vertical parallax), and nobody has seen any of it move. Silksong's far
layers are judged in motion. I would move it to 4 when a person has looked at the five for-lars places upright and found the sky alive
and not busy.
