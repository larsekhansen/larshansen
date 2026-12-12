# Order 83: the aspects it touches, scores proposed

The implementer's proposal, with the evidence; the lead moves the scores (ADR 0060). Scores before are `docs/games/aspects/state.md`'s
(V6 2.5, P6 3, P4 2.5, S4 3). Everything here was seen in pictures taken frame by frame from headless Firefox (`?debug&film`), measured
by `o83/bin/fight.ts` and held by tests: nobody has seen a moment at speed or on a phone, and none of it has been heard.

## V6 Animation & effects: 2.5, proposed 3 (target 4; confidence low)

The red team's reason for 2.5 was three faults of the hero: a 4-frame run, one pose to take off and land, and no death ("he reappears
at the flag in the same step... players notice the missing death"). The third is gone; the first two stand (G44). Half a point.

### V6.1 Hero animation set: G46 closed
- **V6.1-1 (every state the hero can be in has its own pose): met, and now the lost life too.** A lost life is a state of its own for
  the page: the blow held in the hurt red (3 steps), thrown up and back bareheaded (`DOWN.knocked`, eyes shut, arms up), flat on his
  back where he lands (`DOWN.flat`, 13 by 9, a quarter turn of a bare standing frame), dust on landing, his helmet flying higher and
  further in four quarter turns and bouncing once (`alive/him.ts`, `alive/moments.ts` `poseOf`). Per-pixel frames in his sheet, his
  colours and his hair's from the portrait (held: `alive/moments.test.ts`, "his frames lying down"). Pictures: `shots/after/sheets/
  lost-enemy-*.png`, `lost-troll-*`, `lost-serpent-*`, `over-*`.
- **V6.1-2 (run, idle and landing have enough frames): as before** (the run is still 4 frames: G44).
- Why not more: G44 (the run's frames, no anticipation before a jump) is untouched; whether the beat reads as a blow and a fall at
  speed, or as a stutter, needs a person.

## P6 Camera & framing: 3, proposed 3.5 (target 4; confidence medium)

G25 ("no framing for boss arenas or set pieces") is closed for the four arenas. G23 (upright, the hero small in a tall screen) and G24
(the lag cancelling the lead) stand. Half a point.

### P6.4 Zones, cues & locks: from absent to met for the bosses
- **P6.4-1 (boss arenas have framing cues or locks): met, 4 of 4** (the troll, the plough, the serpent, Loki's stage). An arena is data
  in its level's file (`arena`: its span and where it begins); while he is in it and the boss is awake the camera frames the arena
  across: the whole of it where it fits, else him and the boss's whole body. Measured on each body's own route at both sizes, the share
  of the fight's steps with the boss wholly in view (`o83/after.md`): the troll 63 to 83 % upright and 76 to 98 % on its side; the plough
  44 to 72 % and 61 to 88 %; the serpent 68 to 100 % and 92 to 100 %; Loki 87 to 98 % and 99 to 100 % (snappy; the classic body's
  alike). On its side the troll's whole arena is in view 97 % of its fight (1 % before).
- **P6.4-2 (transitions between camera modes are blended): met.** The zone eases in and out (a time constant of 150 ms on top of the
  camera's own 130), never a jump but at the cut under a lost life's dark; held by a test ("it eases in and out").
- Set pieces other than bosses (the sledge run, the lifts) have no zones: P6.4 is met for arenas only.
- Why not 4: the plough upright is still out of view in more than a quarter of its fight (its street is wider than an upright view),
  and on its side it stands under the touch pad's buttons in a fifth of it (clear of the pad 68 %); G23 and G24 stand.

## P4 Combat, enemies & bosses: 2.5, proposed 3 (target 4; confidence low)

G57 ("boss fights have no framing, no music and little spectacle; they look and sound like the level") is closed in its three parts:
music since order 80, framing and an entrance now. The rest of what holds P4 at 2.5 (one attack, uniform tells, no table of timings)
stands. Half a point, with low confidence: spectacle is a person's word.

### P4.6 Boss design
- **P4.6-4 (the arena, camera and sound give spectacle): partly met, needs a person.** Each boss's first waking in a visit is a held
  second: the music, bed and places fall to silence, the headliner's chord, its name on a plate in large type with a line in its
  glamour colour, the camera easing on to its arena and, where he and it do not fit one view, showing the boss first; then its
  layer of the music on the next bar (order 80). Pictures: `shots/after/sheets/wake-*.png`, `shots/final/sheets/wake-*.png`.
- **P4.6-3 (retry is quick): kept.** After a lost life the boss wakes again with no plate and no hold; a lost life's beat is half a
  second, cut short by a tap after the first eighth of a second.
- P4.6-1 and P4.6-2: as before.

## S4 Pacing, novelty & volume: 3, proposed 3 (target 4; confidence low)

### S4.7 Staging of key moments: 3, proposed 4
- The rubric's 3: "stages some (a name, a sting, a held camera) but not the rest"; its 5: "directs every peak with camera, timing,
  silence and sound". A boss's entrance now has all four: the camera (it eases on to the arena while the game is held), timing (a
  held second, the plate from the sixth step, the chord at the eighteenth), silence (the music, bed and places gone for that second)
  and a sting and a name on screen. The level's end was staged before (the rune's flight, the bells, the look up). A lost life is now
  a peak with its own beat and dark.
- Not staged: a new line's first sight, an ability gained (a line of text), Loki's entrance beyond his band's intro and his panel (by
  design: nothing may be held against the band). So 4, not 5.
- S4 as a whole is pacing across the game (tempo, volume, novelty); one sub-aspect does not move it: 3.
