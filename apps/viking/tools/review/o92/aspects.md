# Order 92: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). The score before is `docs/games/aspects/state.md`'s
(P2 3.5 of 5, target 5, confidence medium). The evidence is the code, its tests (`game/locks.test.ts`, `game/rules.test.ts`'s shield,
`game/newest.test.ts`, `game/card.test.ts`, `render/light.test.ts`, the kit's `doors.test.ts`), the measures in `after.md` and the
pictures in `~/.cache/claude-scratch-larshansen/o92/shots/`. Nothing was played on a phone or a 120 Hz screen: whether control feels
instant, whether a skipped moment reads as abrupt, whether the drawing is noticed, are a person's to say (`for-lars.md`, "Nothing in
the way (92)").

## P2 Responsiveness & latency: 3.5, proposed 4 (target 5; confidence medium, the same)

### P2.1 Input to action
- **P2.1-1 (a press changes the body within one step): met, as before.** Now also at the two moments that swallowed it: the arrival
  (stepped: a tap at its step 1, 20, 40 or 65 moves him in the next step; before, never until step 71) and the shield held (snappy: a
  jump or a dash pressed with down held is made in that step; before, never).
- **P2.1-2 (the first drawn frame shows the response at once): met, from partly (G04).** In the simulation of the kit's stepper, the
  step that took a walk's start, a jump or a dash is drawn whole in the first frame after it in 100 % of 200 presses at 60, 90 and 120 Hz
  (before: 65 / 92 / 92 % at 60, 29 / 83 / 83 % at 120 for the snappy body), with no step back, no frame held still in a steady run
  and nothing drawn in a wall; held by `newest.test.ts` at 60, 90 and 120 Hz, both bodies. In headless Firefox, stepped by hand: see
  `after.md`, section 3.
- **P2.1-3 (end-to-end latency measured on a real phone): not met, but now one copy away.** How it ran gives press to the frame that
  draws it, by kind of input, from any phone that plays (half under and 95 % under). It counts up to the frame's start, not the screen's
  scan-out nor a touch screen's delay before the event (it says so); a 240 fps camera is still the only whole measure. G03 in part.

### P2.3 Priority and cancels
- **P2.3-1 (animation never blocks control unless designed to; each designed lock short): met, from partly.** The locks the state named:
  the door walk 24 steps on the viking page (from 44; press to control 606 to 621 ms at a station and the T-bane, from 932 to 945); the
  arrival cut from its first step (from 70); the rune's flight cut after 12 (from 50, or 150 on Langkaia); the shield's raise no longer
  freezes the snappy body (a jump or a dash leaves it, a turn in 3). What still holds and why, every one in the table: a cannon's 20
  (the throw is the world's), a life lost's 8 and a boss's 12 (then cut by any press), the card's 24 (against a stray press), the
  pause's resume 20, a hit's 4 and a stomp's 3.
- **P2.3-2 (it is clear which actions interrupt which): met, from absent (G02).** The cancel table (`docs/DESIGN.md`, "Nothing in the
  way"), 23 rows, held to the code by `locks.test.ts`.

### Why 4 and not more
The anchor's 5 asks for latency measured on the device and judged instant by a player; neither exists. The classic body (the front
page's) keeps its stance and its doors by design. What is left of the gaps: G03 (a phone's number, which How it ran can now give), and
whether the cuts read well (a person's).
