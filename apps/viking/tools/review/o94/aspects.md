# Order 94: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). The scores before are
`docs/games/aspects/state.md`'s: V6 3 of 5 (target 4, confidence low) and P5 3 of 5 (target 4, confidence low). The evidence is the
code (`apps/viking/src/alive/him.ts`, `apps/viking/src/render/feel.ts`), its tests (`alive/him.test.ts`, `render/feel.test.ts`,
`render/reduced.test.ts`), the foot census and the strips in `before.md` and `after.md`. Nobody has seen any of it move: the Pi draws
no live frames, and every picture is a stepped one. Both anchors leave the felt timing to a person.

## V6 Animation & effects: 3, proposed 3.5 (target 4; confidence low, the same)

### V6.1 Hero animation set
- **V6.1-1 (every state has its own pose): met, wider.** Two states had none and now do: the step he takes off on his own jump (the
  take-off, `MOTION.takeoff`) and a turn on the spot from a stand (`MOTION.turn`, one step seen from the front). Before, he went
  straight into the stretch and flipped from one facing to the other between two steps.
- **V6.1-2 (run, idle and landing have enough frames): met for the snappy body, from partly.** The run 8 frames (the reference 5 to
  8): contact, down, pass and up for each foot; the landing at a run on the same 8, a pixel and two pixels lower; standing, the kit's
  squash (1 frame, 4 and 6 steps). The idle 2 frames and a blink (4 pictures), now after 30 steps standing and held near a threat.
  The classic body keeps the kit's 4-frame run (its 1.6 px a step fits no whole pixel a frame, and the front page draws the same man).
- **Measurables.** Frames per state, the snappy body: run 8 (before 4), landing at a run 8 and 8 (before 4 and 4), take-off 1 (before
  0), turn on the spot 1 (before 0), idle 4 pictures (the same). States without a pose: 0 (before 2). Known pops: none found in the
  strips (`o94/strips/after/`); unjudged in motion.

### V6.2 Animation principles (touched)
- **Follow-through:** the cape's tail and the pompom a frame behind the body's bob in the run (tossed up as he drops, flopped as he
  rises); the near arm swings against the near leg.
- **Anticipation that costs no control:** the take-off is the step he already rises (no frame before the press is taken; ADR 0074
  stands). There is still no anticipation before a jump; there cannot be without delaying it.
- **Spacing:** a planted foot holds at his run (0 px a step, from 2.0 at the worst and 1.33 on average): the census in `after.md`.

### V6.5 Secondary motion (touched)
- The cape and pompom lag the body in the run; both trail low in the take-off.

**Why 3.5 and not 4.** The anchor's 5 asks for cycles long enough to read as weight, anticipation and follow-through where they cost
no control, no pops and standing turns: the hero now has each of those in his snappy body. But nobody has watched him run at speed;
the bosses are unchanged by this order; and the classic body keeps its 4 frames. Until a person has seen the run on a phone, 3.5.

## P5 Feedback & juice: 3, proposed 3.5 (target 4; confidence low, the same)

### P5.2 Impact
- **P5.2-2 (hits, stomps and deaths shake the view briefly with fast decay): met, from partly.** Before: a fixed offset of 1 to 3 art
  pixels for 6 steps, no decay, a hit's against his facing whichever side the blow came from (G19, gap 32). Now (`SHAKES`, `shakeAt`):

| Blow | Way | Art pixels from the blow's step | Steps |
|---|---|---|---|
| stomp | down | 2, 1, 0, -1, -1, -1, 0, 0 | 8 |
| landing from over three tiles | down | 1, 1, 0, 0, 0, 0 | 6 |
| hit (and a lost life's blow) | away from what struck him | 2, 1, 0, -1, -1, -1, 0, 0 | 8 |
| troll's club, boss's slam | down | 3, 2, 0, -1, -2, -1, 0, 1, 1, 0 | 10 |

  Held at its first offset through the hold after the blow (the page's steps stand); two blows never add past the larger; the bar
  and the pad never move; none with reduced motion. Held by `render/feel.test.ts` ("the shake").
- **P5.2-1 (true hit-stop), P5.2-3 (flash and particles):** as order 78 and order 19 left them.
- **P5.2-4 (layered impact sounds):** untouched.

### P5.3 Movement feedback
- **P5.3-3 (the body changes shape on landing and jump): met, wider.** Order 73's stretch and dips stay; the take-off adds the push
  (the far leg extended behind, the near knee up, the arms up) on the step he leaves the ground.
- **P5.3-1 (dust, steps, landing cues):** untouched (footsteps every 22.4 px he walks himself, as order 73 left them).

**Why 3.5 and not 4.** The 3 anchor names "shakes are small fixed offsets" and "the hero's body does not squash" among its lacks; the
first is gone and the second was met by order 73. The 5 also asks for touch where the device allows (none), a ranked list of event
sizes (only the shake's four, in the table above) and a person with sound on calling the hits heavy (not asked yet). 3.5 until then.
