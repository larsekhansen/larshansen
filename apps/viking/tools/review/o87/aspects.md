# Order 87: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(P1 2.5, its P1.9 sub-score 2). Everything here is the pad's code (`apps/viking/src/render/pad.ts`), its tests with synthetic pointers
(`render/pad.test.ts`, the kit's `input.test.ts`) and pictures taken as each phone takes them (`tools/shots.ts --phone=`). No thumb has
used the new pad: whether it holds a thumb at speed, whether dash-then-jump flows and whether anything presses that was not meant are a
person's to judge.

## P1 Controls & input: 2.5, proposed 3 (target 4; confidence medium)

The red team took P1 to 2.5 for "a fixed 72 px move pad that lets go when the thumb drifts, dash and jump on one thumb, nothing moves or
resizes". The first two are answered in code and tests: the move pad keeps a thumb 128 px off it (stated and tested in px, on six phone
sizes, in every direction), and a thumb slides from Dash into Jump and back. A gamepad pulled out no longer leaves anything held. So the
3-anchor is met without its exceptions but one it names itself (the layout is fixed). The 5-anchor asks for a control that finds the
thumb (weighed and not chosen: ADR 0069, point 2), forgives drift (met), a layout that can be moved, resized and mirrored (not made),
keys rebound (not made), prompts that follow the device live (not made) and people making no mis-presses at speed (unknown). One of five,
so 3, not 3.5. Confidence stays medium: the robustness is code and synthetic tests, and no hand has held it.

### P1.1 Control scheme & mapping
- **P1.1-1 (every action reachable with a small consistent set): met**, unchanged.
- **P1.1-2 (a context button says what it does now, dimmed when idle): met**, now in pixel words: Go in, Sit, Shield, Duck and Gå inn,
  Sett deg, Skjold, Dukk each drawn on the slot (pictures `door`, `bench`, `shield`, `sledge` and their `nb-` twins on six phone ways),
  dimmed with a dashed edge when idle (`start`).
- **P1.1-3 (no two verbs used together share one thumb): partly, from unknown.** Dash and Jump still share the right thumb and the slot
  the left upright (two pairs, the measure's 0 not reached), but a thumb now slides from one of Dash and Jump into the other 16 px deep
  and both happen without a lift (`pad.test.ts`, "dash, then jump, on one thumb", at four sizes both ways); a graze along a slide's path
  presses nothing. The slot is never pressed by a slide (it stops him).

### P1.3 Touch controls: layout & reach
- **P1.3-1 (every target at least the platform's thumb size): met.** Unchanged boxes: the smallest is the dash, 66 x 66 CSS px, on
  every phone upright and on its side (`before.md`, table; `after.md`, part 2); the square plates now draw all of each target (the discs
  drew less).
- **P1.3-2 (fingers tracked independently): met**, tested again with the slack (two thumbs, each lifting alone).
- **P1.3-3 (see-through, the camera keeps him clear): met.** The plates are the board at 34 % (36 % before); the pad's rects are
  unchanged, so the frame walk holds as before (`after.md`, part 3).
- **P1.3-4 (pressed shows at once): met, more.** Pressed is set in the event that pressed it, before the capture is asked for (a refused
  capture no longer leaves a press unshown); darker, a cream ring, the lit line at the foot; the move pad's middle shows a resting thumb.
  Over 1550 grounds a pressed word stands 89.3 off what lies next to it (`palette.test.ts`).
- **P1.3-5 (the movement control tolerates drift): met, from partly.** Slack 128 px, tested at 40, 80 and 120 px up, out, down and
  diagonally on six phone sizes; a catch of 24 px for a thumb that lands near.

### P1.4 Gamepad support
- **P1.4-2 (connecting and disconnecting never leaves a stuck input): met, from absent.** `pollPad` lets go of what the pad held when it
  is gone or asleep (`pixelkit/src/input.test.ts`, which fails on the old code).
- **P1.4-3 (the pad's own glyphs): absent**, unchanged.

### P1.5 Customisation & remapping
- **P1.5-2 (moved, resized or mirrored): absent**, unchanged. The mirror (G15) was not made; ADR 0069 says what it needs.

### P1.8 Thumb anchoring & drift
- **P1.8-1 (placed where the thumb lands, at least as an option): absent, by decision.** A floating origin was weighed and not chosen
  (ADR 0069, point 2): its first touch would walk nowhere until the thumb slid (a press later than now), and the pad would not be where
  it is drawn. The catch (24 px) and the slack (128 px) give the forgiveness instead. If the lead holds the anchor to the letter, this
  stays absent; the order asked for it weighed.
- **P1.8-2 (the slack stated in px and tested): met, from absent.** `SLACK` 128, `CATCH` 24, `DEAD` 10, `HOLD` 32, `DEEP` 16, exported
  and tested.

### P1.9 Comfort over a session: sub-score 2, proposed 2.5 (confidence low)
The first strain point G100 names, "a fixed pad that needs a steady thumb", is eased: the left thumb may wander 128 px and rest in the
middle without walking him, and a right thumb rolling off Jump at the top of a jump no longer cuts it. The rest of G100 stands as it was
(a held shield, full-rate drawing on idle screens, a 6 Hz blink, 11 px text; the pause came with order 85). Nobody has held it for 20
minutes, so half a point at most, and low.

## Gaps

- **G14 (P1.8)**: closed in code and tests but for the floating origin, which was weighed and not chosen. Open for a thumb: does it hold?
- **G16 (P1.1)**: closed in code and tests. Open for a thumb: does dash-then-jump flow?
- **G17 (P1.4, P1.7)**: half closed: a pad pulled out lets go. The prompts following the device live are not made.
- **G15 (P1.5)**: open, unchanged.
- **#284**: closed (the pad in the game's own hand); whether it looks like the game's own is Lars's to say.
