# 0097. The mix in the player's hand: a music volume and an effects volume in ten steps, one truth with the three choices; a fade from where it is; the door, the gate and the thud with a body a phone plays; the step, the landings and the rattle in their family

Decided 2026-12-21 by the order 116 implementer, on the lead's order (`docs/games/orders/116-the-mix-in-hand.md`), from issues #219, #222,
#210 and #211 and the aspect map's G73 (A3.5) and A3.7. **Amends [0062](0062-the-score.md)** (the bus's fader), **[0075](0075-the-mix-heard-through.md)**
(the three choices now read with two volumes; the duck and the carve scale with the effects' volume) and **[0094](0094-felt-in-the-hand-and-a-place-for-settings.md)**
(two rows more on the settings card, and its layout). Within [0002](0002-code-drawn-pixels-no-asset-files.md) (every sound made in
code), [0014](0014-personal-details-discreetly.md) (nothing leaves the browser), [0061](0061-heard-and-felt.md) (the page's level and
limiter as they were) and [0080](0080-room-and-the-raft.md) (nothing new in the first script). Before and after:
`apps/viking/tools/review/o116/`. Nobody has heard any of it: the Pi plays nothing, and every number is `tools/hear.ts`'s.

Amended by [0099](0099-where-it-happens.md) (order 119): its "not done: panning" is done (the world's named sounds panned to the
thing's x, at most 0.55, made up by √2; a little quieter beyond the view's edge); a row more on the settings card (Mono, the ninth);
upright the access line comes under the title; four more sounds with a body a phone plays (the stone, the arrival, the boss's hit, the
glug). The order of loudness, the cap and the limits stand.

## Context

Silksong gives the player a music volume and a sound volume, each in ten steps, remembered. Vikingfjorden had one choice of three on
the pause card (all, effects only, off; order 93) and no volume (#219, G73). Its fader, the bus's and each layer's, made a move asked
while another was under way wait for the first to end: a card straight after a level starts went under 0.25 s late (#222). The door,
the gate and the thud had 94 to 97 % of their energy under 250 Hz, which a phone's speaker barely plays (#210); the step, both landings
and a ledge's rattle were 14 to 19 dB under the middle of their family (#211). The cap (#219's other half) was mended by order 93: at
most 24 sources at once. Item 0's measures: `o116/before.md`.

## Decision

**1. Two volumes** (the kit's `volumes` and `volume`, opt-in; `game/settings.ts`; `render/settings.ts`). The settings card has **Music**
and **Effects** after the sound's choice (Norwegian **Musikk**, **Effekter**), each a plate with its name and value in the game's
letters ("Music: 7", "Music: off") and a slider of ten cells. The music's volume sets the bus (the score, the beds, the places); the
effects' every other sound (the kit's, his voice, the talk blips, the buttons' clicks), by a gain of its own before the effects' low
cut. A step's gain is the square of its share of ten (10 is 1, the game as it was; 5 is 12 dB down; 1 is 40 dB down; 0 nothing). Each
is kept in the browser (`viking.musicVolume`, `viking.effectsVolume`, only when not 10) and starting over keeps them. A quieter effect
ducks and carves the music less (its depth in decibels times the effects' gain), and with the effects at 0 no effect is played, so the
music never dips under a sound that is not heard. `?debug&volumes=<music>,<effects>` sets them for the visit, not kept.

**2. One truth with the three choices.** The choice says which parts play; a volume says how loud a part plays. Each row shows what is
heard: with the choice "off" both rows read off and do not move (the sound row above them turns it on); with "effects only" the music's
row reads off (its slider at 0). Moving the music's row to 0 *is* "effects only": the pause card's button then says so, and the level
kept for when it plays again is 10. Moving it up from off is "all" again, at the step chosen. The pause card's "all" brings the music
back at its kept level. The effects at 0 silence every effect and leave the choice as it is; their row says "off". The rule is in two
pure functions (`shownVolume`, `movedVolume` in `game/settings.ts`), and the score's `musicTo` names the pause card's button again and
tells feel's file to move the synth's music (`musicHook`), whichever control moved.

**3. Every hand.** Keys: Tab or up and down to a volume, left and right a step, Home and End. A pad: the cross's or the stick's left and
right step the focused volume, up and down move (`onSettings`'s `step`); A on a volume presses nothing. A screen reader: each is the
browser's own slider (`input type=range`), named "Music" or "Effects", its value "7 of 10" ("7 av 10") or "off" ("av"). Touch and the
mouse: a tap or a drag across the plate sets the step under it; a drag that starts up or down is the card's scroll and sets nothing.
The browser's slider takes no pointer (iOS moves one only by its thumb).

**4. Heard as it changes.** A volume moves by a 50 ms ramp from where it is (`VOLUME_RAMP`): no click. On the line map the music and the
places go on under the card, so a change is heard at once. Under the pause card the game is held and the context suspended (ADR 0061):
a change is heard when the game goes on, at the new level, coming up with the music as ever. No sample is played under the pause: it
would mean running the held context, whose clock the score is scheduled on.

**5. A fade from where it is** (#222; the kit's `fader`). A move asked while another is under way starts at once from where the gain is
now (on the straight line it is on: cancelled from now, set there, ramped on), as the duck has done since order 80. A card asked 0.05 s
after a level starts turns 0 s late (0.25 before) and is at its level 0.30 s after (0.55 before); the bus held again 0.05 s after a
pause was let go, the same. The fader serves only the bus and its layers, which only the viking page has.

**6. A body a phone plays** (#210; the kit's `named` for the door and the gate, the page's `VOICES.thud`). Each gets its own boom's fourth
and sixth harmonics, sliding with it, quieter than it (the door 440 to 240 Hz at 0.075 and 660 to 360 at 0.05; the gate 360 to 200 at
0.05 and 540 to 300 at 0.03; the thud 440 to 180 at 0.07 and 660 to 270 at 0.05): the ear hears the boom from its harmonics where the
speaker cannot play it, as his voice is built (ADR 0089). The target is the cannon's share over 250 Hz (28.8 %), the kit's loudest low
sound after order 78's click: the door 30.1 % (3.3 before), the gate 29.9 % (6.4), the thud 30.0 % (5.0). Each is louder, nearer its
family's middle: the door 1.8 dB under it (8.5), the gate 2.8 (7.5), the thud 3.4 (7.6); as a phone's speaker plays them 9 to 10 dB
louder. The front page's and the maze's door are the kit's own.

**7. Each in its family** (#211; the kit's `named` for the step and his helmet's landing, `LOUDER` for the page's landing and the rattle).
Each about 11.5 dB under its family's middle (the table's LAF): the step 6 dB louder (17.2 under before), the landings 2.5 (14.0), the
rattle 7.7 (18.7). The step is heard three times a second, and at 11.5 dB under the middle it is still 9 dB under the jump: a texture
under what he does once, as it should be, but heard on a phone. The rattle is a ledge's warning, which a player should hear.

**8. Room** (ADR 0080): everything is in feel's file, the settings card's, the score's and the debug file; the kit's synth is in feel's
file. The first script is 58,461 bytes gzipped by the root build, as on origin/main (the limit 58,500).

**9. The card with eight rows.** On a short screen on its side (500 px tall or less) the card is one grid: the rows and Back three across,
Back the last cell, the access line under them all, so Back is in view at 667 x 375 and on an iPhone on its side. Upright the rows
scroll and Back stays at the card's foot over them (sticky); a row moved to by the keys or a pad is scrolled clear of it.

## Not done, with why

- **Panning** (A3.4, a "nice"): not done; the order put it last, after the four issues, and the round's room went to them.

## Undo

- Two volumes: `volumes` out of `SFX_OPTS` and the two rows out of the card (`slider`, `vols` in `render/settings.ts`; the block in
  `styles.css`); the kit's `volumes` unasked is the kit as it was.
- One truth: `musicTo` back into `choice` (heard.ts), `musicHook` out.
- The fade: the kit's `fader` back to waiting (`end = Math.max(now, end) + secs`, no cancel).
- The body: `named`'s `door` and `gate` out, `THUD_BODY` empty. `?debug&mix=115` plays all four of 6 and 7 as they were.
- The family: `LOUDER` all 0 and `named`'s `step` and `land` out.
- The layout: the "Eight rows with Back in view" block out of `styles.css`.
