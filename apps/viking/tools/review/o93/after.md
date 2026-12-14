# Order 93, after: the mix, heard through

Measured on the branch's code (8b83cbd: e54b4b0's game with the swan's hiss at 0.15), 14 December 2026, by the same tool and the
same way as `before.md`: an archive of the commit (`~/.cache/claude-scratch-larshansen/o93/after/`), its logs and json lines in
`o93/hear/after/`. The minutes before and after are both measured again with the tool as it is now (below, "The tool"): it plays a
run's sounds and the score frame by frame, as the page does; before.md's minute table was the tool's first, which played the score
first and the sounds after it (its loudness the same to 0.01 LU, its most sources at once not: see "Most sources"). The runs are made
again on the branch (`o93/runs/r93y`: the same seeds, the same 340 runs, step for step and sound for sound as before's, now with his
height in their record, which the places need). Nobody has heard any of it: the Pi plays nothing, and every number is
`tools/hear.ts`'s. The last commit of code (2d508a6) changes only how the tool counts a taken source's fade.

## What was done

1. **`before.md`** (committed first, 045f543): every measure of the mix on order 92's game.
2. **The voices (A3.1, #234, #235)**, in the kit's `sfx.ts`:
   - Past the cap (24 at once, 18 on the bus) a new source takes a sounding one instead of being refused: of the lowest rank no
     higher than its own (`RANK`: the bed 0, a note's ornaments 1, the music 2, the world's sounds 3, his own and a boss's 4), the
     quietest there, then the oldest; it fades over `STEAL` (10 ms) from where its gain is and stops. A source that finds nothing it
     may take is refused (counted by rank in `bus.cap`). An effect was never refused nor took anything before (what came over the cap
     stayed); now one past the whole cap takes a sounding source, the bus's first (their ranks are lowest).
   - The count without a walk: the live sources are a heap by their end; the exact count at a time is taken only when the heap's
     count is at the cap (before, every part of every bus note walked every source the bus had made).
   - A layer's panners are pooled (one per call sounding at once; before, one a call, never let go), and an ended layer's gain is
     disconnected once it is silent, when the next layer is made.
   - The page's side (`render/feel.ts`): `rank` (the page's voices of the world, `WORLDLY`); `heard.ts` ranks the beds and places
     `BED_RANK`, the score's pieces the music.
3. **The mix (A3.2, #233, #232, #231, #230)**: the viking page's synth options, each the kit's and opt-in, in `SFX_OPTS`:
   - 4 dB louder (`level` at 28 dB over the kit's 0.14, from 24);
   - a high-pass at 150 Hz on the effects alone (`fxCut`, `MIX_CUT`), the music's bass untouched;
   - the limiter's threshold -6.5 dB (`limit`, `MIX_LIMIT`; the kit's -6 stays the front page's and the maze's);
   - a carve: under a sound that ducks the music, a peaking cut of 9 dB, Q 1.4, at the sound's own pitch, never under 250 Hz
     (`carve`, `MIX_CARVE`; the kit's `CARVE_FLOOR`), in over the duck's attack, back over 0.15 s;
   - the duck's depth by rank (`depth`, `DUCK_DEPTH`): his own and a boss's the kit's 6 dB, the world's 4, a coin 1;
   - the coin with a sine an octave over it (`coin`, `MIX_COIN`: the triangle at its 0.18, the sine at 0.14, 50 ms);
   - the swan's hiss 0.15 (from 0.1; at 0.14 it stood 2.9 LU over the serpent's fight at the lowest tenth).
   - `?debug&mix=0`: order 92's mix (`MIX92`), the ranks and stealing kept.
4. **The places and the mound (A3.3, A3.4; #236, #229, #228)**:
   - A place's distance takes his height (each level's `places` has `y`; `hearPlaces` by `Math.hypot`). A place he comes within
     `COME` (0.6) of its reach, out of its reach since its last call, calls `SOON` (0.4 to 1.6 s), never sooner than its least wait
     after its last; its later calls wait as before.
   - The mound: `start(..., at)` plays `resumed` parts for what was sounding at `at` (a held note or a swell from its place in it; a
     struck note is not struck again), and the bed keeps its own place (`bedLeft`), not its first event.
   - A beaten boss (`beatFight` in `heard.ts`): its bars go under over a sixteenth at the blow, its drum (`sting` in `fights.ts`: the
     troll's stamp, the plough's clank, the serpent's tom) struck on the blow, the fall on the piece's next beat. If the next beat is
     within a sixteenth of the blow the sting is left out and the fall is the answer. Why: the blow is the player's moment and must
     sound at once (a fall up to a beat later, 0.6 s at line 2's 96, read as late); the fall is the music's and belongs on its beat; a
     sting a sixteenth before a fall would flam.
5. **Music and effects apart (A3.5, G73)**: the pause card's sound button cycles `Sound: all`, `Sound: effects only`, `Sound: off`
   (`Lyd: alt`, `Lyd: bare effekter`, `Lyd: av`), in the card's letters (order 91's). Off is the site's own mute (the bar's button
   and M, as before); effects only is `viking.music` "0" in storage and silences the bus: the music, the encore's tune, the beds and
   the places (a place's sound is the world's ambience, the bed's kin, not an answer to anything he does).
   `?debug&sound=all|effects|none` for the visit only. `choice` in `heard.ts`; the first script only hands it the button.
6. **The tool**: `--margins` (a sound over a scene's music, every level's coin and the boss cases), the phone's speaker and the band
   readings, the limiter's own gain and the music's swing in `--minute`, the runs record his height; `hear/audio.ts` finds the bus
   past the carve and renders a compressor anywhere in the graph. Found and mended while measuring (e6466b3, 8b83cbd):
   - a filter's inputs summed over their own spans (the effects' low cut gathers a minute's effects; each was rendered over the whole
     minute): the same json and WAV, byte for byte, a minute three times faster;
   - `--minute` played the score over the whole minute and then the run's sounds, so the kit's cap found none of the music live when an
     effect came (its sources had ended on the first pass's clock): it could not count or take them, and a busy moment read 28. Now
     frame by frame, the step's sounds and then the score, as the page's loop (`playedWith`);
   - the duck found past the carve (its dips read 0 with it);
   - the most at once also counted without a source's last 10 ms, where a taken source fades beside the one that took it.

## A minute of play, every level, before and after

| Level | as a phone plays it, LUFS | its speaker | true peak dBFS | limiter most dB | limiter 1 dB or more, % (most run) | swing as heard (most) | dips of 3 dB a minute | most sources (with a taken one's fade) |
|---|---|---|---|---|---|---|---|---|
| langkaia | -20.9 → -17.1 | -21.9 → -18.0 | -2.1 → -1.7 | 1.5 → 4.6 | 0.04 → 0.81 | 6.5 (6.7) → 6.6 (6.8) | 5 → 5 | 19 (19) → 19 (19) |
| akershus | -20.5 → -17.3 | -22.3 → -18.4 | -1.9 → -1.9 | 5.1 → 4.2 | 0.65 → 1.59 | 6.1 (6.6) → 6.1 (6.6) | 14 → 14 | 19 (20) → 19 (20) |
| radhuset | -20.5 → -16.8 | -21.6 → -17.8 | -1.8 → -1.4 | 4.0 → 5.6 | 0.11 → 2.01 | 6.4 (6.5) → 6.4 (6.6) | 13 → 13 | 19 (20) → 20 (20) |
| slottet | -21.0 → -17.3 | -22.1 → -18.2 | -1.8 → -1.3 | 4.2 → 7.0 | 0.14 → 0.70 | 6.3 (6.5) → 6.3 (6.5) | 3 → 3 | 19 (20) → 20 (20) |
| holmenkollen | -20.4 → -16.8 | -21.6 → -17.6 | -2.0 → -1.8 | 2.1 → 4.2 | 0.07 → 1.08 | 6.5 (6.9) → 6.5 (7.0) | 5 → 5 | 19 (19) → 20 (20) |
| akerselva | -20.4 → -16.8 | -21.6 → -17.7 | -1.8 → -1.5 | 3.6 → 5.5 | 0.17 → 1.11 | 6.1 (6.2) → 6.0 (6.2) | 2 → 2 | 21 (21) → 21 (21) |
| nordmarka | -21.0 → -17.3 | -22.4 → -18.4 | -1.9 → -1.5 | 2.8 → 6.2 | 0.14 → 1.13 | 6.6 (7.3) → 5.9 (6.3) | 8 → 8 | 20 (20) → 22 (22) |
| stortinget | -21.3 → -17.4 | -22.3 → -18.4 | -2.3 → -1.8 | 1.0 → 4.3 | 0.00 → 0.89 | 6.6 (6.9) → 6.6 (6.9) | 6 → 6 | 19 (20) → 21 (21) |
| ekeberg | -21.1 → -17.4 | -22.3 → -18.3 | -2.3 → -1.8 | 1.2 → 4.1 | 0.02 → 0.95 | 6.8 (7.0) → 6.8 (7.1) | 6 → 6 | 19 (19) → 20 (20) |
| nabolaget | -21.2 → -17.5 | -22.3 → -18.4 | -2.0 → -1.8 | 2.5 → 5.4 | 0.10 → 1.14 | 6.5 (6.9) → 6.4 (7.0) | 5 → 5 | 21 (21) → 21 (22) |
| bygdoy | -21.1 → -17.2 | -23.6 → -19.6 | -2.2 → -1.8 | 0.9 → 3.7 | 0.00 → 0.74 | 4.0 (4.2) → 4.0 (4.2) | 4 → 4 | 19 (19) → 20 (20) |
| vigelandsparken | -21.6 → -17.7 | -24.1 → -20.1 | -2.3 → -1.7 | 1.2 → 4.0 | 0.01 → 0.80 | 4.3 (4.8) → 4.2 (4.8) | 17 → 18 | 27 (28) → 24 (27) |
| korketrekkeren | -21.5 → -17.6 | -23.7 → -19.7 | -2.0 → -1.8 | 0.7 → 4.2 | 0.00 → 0.92 | 3.9 (4.0) → 3.8 (3.9) | 6 → 6 | 21 (21) → 21 (21) |
| ostensjovannet | -21.4 → -17.5 | -23.8 → -19.8 | -2.2 → -1.5 | 0.7 → 4.3 | 0.00 → 1.36 | 4.0 (4.5) → 3.9 (4.5) | 7 → 7 | 18 (18) → 19 (19) |
| bjorvika | -21.1 → -17.2 | -23.6 → -19.7 | -2.4 → -2.0 | 0.7 → 4.0 | 0.00 → 0.51 | 4.1 (4.3) → 4.1 (4.3) | 2 → 2 | 21 (21) → 20 (20) |
| gamlebyen | -21.6 → -17.8 | -24.0 → -20.1 | -2.3 → -1.5 | 1.0 → 6.0 | 0.00 → 0.70 | 3.9 (4.3) → 3.9 (4.2) | 14 → 14 | 18 (18) → 18 (18) |
| encore | -21.0 → -18.0 | -25.1 → -21.4 | -2.0 → -1.7 | 4.1 → 5.7 | 0.29 → 3.03 | 3.8 (7.3) → 3.8 (7.3) | 0 → 0 | 19 (20) → 20 (21) |
| kart | -20.8 → -16.8 | -21.2 → -17.2 | -10.7 → -6.7 | 0.0 → 0.0 | 0.00 → 0.00 | 3.0 (3.0) → 3.0 (3.0) | 0 → 0 | 13 (13) → 13 (13) |
| nordmarka (its fight) | -20.5 → -17.1 | -22.8 → -19.0 | -1.8 → -1.2 | 3.9 → 6.0 | 0.39 → 1.97 | 5.0 (7.5) → 5.1 (7.4) | 22 → 22 | 24 (24) → 24 (24) |
| nabolaget (its fight) | -20.5 → -17.1 | -21.9 → -18.1 | -2.1 → -1.5 | 2.2 → 5.8 | 0.24 → 1.12 | 7.4 (8.1) → 7.5 (8.4) | 19 → 19 | 22 (22) → 24 (25)* |
| gamlebyen (its fight) | -20.6 → -16.8 | -24.0 → -20.1 | -2.0 → -2.0 | 2.0 → 3.6 | 0.06 → 0.47 | 3.9 (5.0) → 4.0 (5.2) | 16 → 16 | 21 (21) → 24 (25) |

Both measured frame by frame (the tool as it is now; before's own table in `before.md` played the score first: the same to 0.01 LU,
the most at once differing in the fights). "Most sources": not counting a source's last 10 ms (in brackets, counting them). *The
plough's fight measured again on 2d508a6, whose count allows the frames' rounding of the 10 ms: 24 (25); 25 (25) on 8b83cbd; every
other number of its row the same.

- **Loudness**: as a phone plays it -16.8 to -17.8 LUFS in the levels (from -20.4 to -21.6), -18.0 in the encore (from -21.0), -16.8
  on the map (from -20.8), -16.8 to -17.1 in the fights: within the handheld -18 to -16 everywhere, the encore at its edge. What a
  phone's speaker plays (over 250 Hz) -17.6 to -20.1 in the levels (from -21.6 to -24.1), the map -17.2, the encore -21.4; line 2's
  six levels the lowest, their pieces' weight under 250 Hz (the frame drum, the drone).
- **True peak** at most -1.2 dBFS (the troll's fight; before -1.8); every worst case under `--check` at -1.1 or under.
- **The limiter** takes 1 dB or more 0.29 to 1.11 % of a minute (median) in the levels, at most 2.01 % in any run (Rådhuset); the
  encore 2.55 % (at most 3.03); the troll's fight at most 1.97 %. 3 dB or more at most 0.27 % in a level, 0.42 % in the encore. Before:
  at most 0.65 % (Akershus), under 0.2 % elsewhere. The most it takes 3.6 to 7.0 dB (Slottet), from 0.7 to 5.1 (which sounds
  each time is not traced).
- **The music's swing** as heard is as it was, to 0.1 LU, in every level but Nordmarka (6.6 to 5.9, and its music as written moved
  the same, 6.9 to 5.7: its places, on the bus, now heard by height and on the way): the limiter's work does not move the music's
  level by this measure. The swing as heard over the music's own as written: at most 0.6 LU in a level (0.7 before), 1.9 in a fight
  (1.6).
- **The duck**: the dips under 1 dB, 2 to 22 a minute in the levels (from 17 to 57), the music down 1 to 17 % of the time (from 6 to
  28 %); the fights 16 to 20 a minute (from 24 to 31). Dips of 3 dB or more are as they were (his own and a boss's sounds keep the
  full duck): over order 80's 12 a minute in Akershus 14, Rådhuset 13, Vigelandsparken 18 (17) and Gamlebyen 14, and the fights 16 to
  22, as before. The coin's duck of 1 dB is what fell away (`minute.log`: "the duck under -1 dB").
- **Most sources** at once: at most 24 in any level or fight but in a taken source's last 10 ms (27 in Vigelandsparken counting
  those; the plough's fight read 25 on 8b83cbd, a taken source's fade meeting the new one's start by a frame's rounding, mended in the
  tool since: 24). Before: 27 in Vigelandsparken (28 counting a note's last 10 ms), 24 in the troll's fight: an effect was never
  refused and came over the cap.

## The effects over the music, before and after

| Sound | over | LU, median | LU, lowest tenth | speaker, median | speaker, lowest tenth | own band, median | own band, lowest tenth | ducked, LU |
|---|---|---|---|---|---|---|---|---|
| kit coin 0 | langkaia | 2.3 → 7.4 | 0.7 → 4.5 | 2.7 → 8.5 | 1.0 → 4.9 | 17.1 → 25.2 | 8.0 → 15.3 | 1.9 → 3.1 |
| kit coin 0 | akershus | 2.3 → 7.4 | 0.7 → 4.5 | 2.7 → 8.5 | 1.0 → 4.9 | 17.1 → 25.2 | 8.0 → 15.3 | 1.9 → 3.1 |
| kit coin 0 | radhuset | 2.3 → 7.4 | 0.7 → 4.5 | 2.7 → 8.5 | 1.0 → 4.9 | 17.1 → 25.2 | 8.0 → 15.3 | 1.9 → 3.1 |
| kit coin 0 | slottet | 2.5 → 7.5 | 0.7 → 4.6 | 2.9 → 8.5 | 0.9 → 5.1 | 19.0 → 25.6 | 8.1 → 15.5 | 1.9 → 3.1 |
| kit coin 0 | holmenkollen | 2.5 → 7.1 | 0.6 → 4.7 | 2.8 → 8.3 | 0.9 → 5.0 | 19.5 → 25.9 | 8.5 → 15.5 | 1.9 → 3.1 |
| kit coin 0 | akerselva | 2.3 → 7.3 | 0.6 → 4.7 | 2.6 → 8.1 | 0.9 → 4.9 | 18.7 → 25.3 | 8.8 → 15.5 | 1.9 → 3.0 |
| kit coin 0 | nordmarka | 2.5 → 7.8 | 0.9 → 4.9 | 2.8 → 8.9 | 1.1 → 5.1 | 19.1 → 26.4 | 8.6 → 15.3 | 1.9 → 3.1 |
| kit coin 0 | nordmarka, its boss's layer in | 2.3 → 6.8 | -0.1 → 3.9 | 2.8 → 8.6 | 1.0 → 5.1 | 17.4 → 24.8 | 9.1 → 15.6 | 1.9 → 2.9 |
| kit coin 0 | stortinget | 2.5 → 7.7 | 0.8 → 4.7 | 2.9 → 8.9 | 1.1 → 5.0 | 19.3 → 26.6 | 8.8 → 15.4 | 1.9 → 3.1 |
| kit coin 0 | ekeberg | 2.6 → 7.7 | 0.8 → 4.8 | 3.0 → 8.9 | 1.1 → 5.1 | 19.6 → 26.3 | 8.7 → 15.3 | 1.9 → 3.1 |
| kit coin 0 | nabolaget | 2.5 → 7.1 | 0.6 → 4.7 | 2.8 → 8.3 | 0.9 → 5.0 | 19.5 → 25.9 | 8.5 → 15.5 | 1.9 → 3.1 |
| kit coin 0 | nabolaget, its boss's layer in | 2.4 → 7.0 | 0.4 → 4.5 | 2.8 → 8.4 | 0.8 → 5.0 | 18.9 → 25.9 | 8.5 → 15.5 | 1.9 → 3.1 |
| kit coin 0 | bygdoy | 3.8 → 7.1 | -1.3 → 1.6 | 6.0 → 10.3 | 2.5 → 7.5 | 17.8 → 28.1 | 12.9 → 22.4 | 1.9 → 2.5 |
| kit coin 0 | vigelandsparken | 3.9 → 7.6 | -1.3 → 1.8 | 7.0 → 11.4 | 2.9 → 7.6 | 18.9 → 28.4 | 15.9 → 25.7 | 1.9 → 2.4 |
| kit coin 0 | korketrekkeren | 3.8 → 7.8 | -1.0 → 1.3 | 6.2 → 10.7 | 2.8 → 7.5 | 19.3 → 26.9 | 16.1 → 23.9 | 1.9 → 2.4 |
| kit coin 0 | ostensjovannet | 3.9 → 7.7 | -1.3 → 1.8 | 7.1 → 11.3 | 2.9 → 7.6 | 18.9 → 28.4 | 14.6 → 25.7 | 1.9 → 2.4 |
| kit coin 0 | bjorvika | 3.8 → 7.1 | -1.3 → 1.6 | 6.0 → 10.3 | 2.5 → 7.5 | 17.8 → 28.1 | 12.9 → 22.4 | 1.9 → 2.5 |
| kit coin 0 | gamlebyen | 4.0 → 7.6 | -0.9 → 1.7 | 6.5 → 10.6 | 2.5 → 7.3 | 18.1 → 26.5 | 15.3 → 23.1 | 1.9 → 2.4 |
| kit coin 0 | gamlebyen, its boss's layer in | 1.5 → 4.7 | -3.4 → -0.9 | 5.2 → 9.2 | 2.0 → 6.5 | 16.4 → 26.1 | 13.3 → 21.1 | 1.9 → 2.2 |
| kit coin 0 | encore | 20.7 → 24.5 | 16.7 → 21.2 | 22.5 → 27.2 | 17.9 → 23.1 | 28.4 → 35.8 | 24.2 → 31.8 | 1.9 → 3.1 |
| kit coin 0 | kart | 2.2 → 6.0 | 0.1 → 3.3 | 2.5 → 6.5 | 0.3 → 3.4 | 18.8 → 28.1 | 6.6 → 16.3 | 1.9 → 2.8 |
| page growl | nordmarka, the troll's fight | 8.2 → 6.0 | 6.2 → 3.8 | 3.7 → 4.6 | 2.2 → 2.9 | 12.1 → 17.4 | 9.1 → 14.6 | 6.0 → 7.5 |
| page rev | nabolaget, the plough's fight | 6.9 → 5.0 | 4.7 → 3.1 | 3.0 → 3.4 | 0.8 → 1.5 | 22.2 → 20.9 | 17.5 → 15.0 | 5.2 → 6.3 |
| page rear | gamlebyen, the serpent's fight | 10.1 → 8.4 | 4.8 → 3.1 | 7.8 → 7.2 | 4.9 → 4.7 | 18.0 → 19.3 | 11.2 → 13.0 | 6.0 → 6.1 |
| page hiss | gamlebyen, the serpent's fight (order 80's case) | 4.4 → 7.9 | 0.2 → 3.5 | 8.2 → 11.7 | 5.3 → 9.1 | 30.2 → 40.8 | 26.3 → 36.2 | 5.0 → 5.1 |
| page hiss | ostensjovannet, where the swans hiss | 6.9 → 10.5 | 2.0 → 5.4 | 10.2 → 13.5 | 6.4 → 10.0 | 43.4 → 53.1 | 34.8 → 43.2 | 5.0 → 5.1 |
| page stomp | langkaia | 4.4 → 5.4 | 2.9 → 4.0 | 3.2 → 4.4 | 1.7 → 2.9 | 15.0 → 18.8 | 13.4 → 17.4 | 5.0 → 6.5 |
| page stomp | bygdoy | 5.6 → 6.5 | 1.0 → 2.1 | 6.5 → 8.4 | 3.4 → 4.6 | 14.9 → 18.8 | 9.4 → 14.1 | 5.0 → 6.5 |

`--margins`, 60 s each, the sound every second (before's and after's alike).

- **The coin** over line 1's levels 7.1 to 7.8 LU at the median and 4.5 to 4.9 at the lowest tenth (from 2.3 to 2.6 and 0.6 to 0.9);
  with the troll's layer 3.9 (from -0.1), the plough's 4.5 (0.4). Over line 2's levels 1.3 to 1.8 at the lowest tenth by the order's
  broadband reading (from -1.3 to -0.9), and with the serpent's layer -0.9 (-3.4); as a phone's speaker plays both, 7.3 to 7.6 and
  6.5 (from 2.0 to 2.9). There the music's loudest 50 ms are its frame drum's hits under 250 Hz, which no phone's speaker plays and
  under which the coin is 21 to 26 dB over the music in its own third-octave at the lowest tenth. The map 3.3 (3.4 as the speaker
  plays it), but no coin is on the map (no skilling in its definition): order 80's row, kept to compare. The music goes down 2.2 to 3.1
  LU under the coin (1.9 before): the carve and its 1 dB duck.
- **The swan's hiss** over the serpent's fight 7.9 / 3.5 (from 4.4 / 0.2), over Østensjøvannet, where the swans are, 10.5 / 5.4 (6.9 /
  2.0). At 0.14 it was 2.9 at the lowest tenth over the serpent's fight (the first after run, `o93/hear/after-v1/`): 0.15.
- **The bosses' voices** stand less over their fights by the broadband reading: the troll's growl 6.0 / 3.8 (8.2 / 6.2), the plough's
  rev 5.0 / 3.1 (6.9 / 4.7), the serpent's rear 8.4 / 3.1 (10.1 / 4.8): the effects' low cut takes their lowest notes, which a phone
  does not play. As a phone's speaker plays both, the growl 4.6 / 2.9 (3.7 / 2.2) and the rev 3.4 / 1.5 (3.0 / 0.8) stand more, the
  rear 7.2 / 4.7 (7.8 / 4.9) about as before. In their own band 13 to 15 dB over at the lowest tenth.
- **The stomp** over Langkaia 5.4 / 4.0 (4.4 / 2.9), over Bygdøy 6.5 / 2.1 (5.6 / 1.0).

## The worst cases (`--check`)

None at -1 dBFS or over (the test holds it, and `hear.ts --check` on the commit): the loudest the encore's tune with its loudest effects
over it, 0.8804 (-1.1 dBFS; before 0.8332, -1.6), then Østensjøvannet's and Bjørvika's 0.8767 and 0.8764 (-1.1) and Akerselva's
0.8568 (-1.3); the rest -1.8 to -2.3 (before -1.7 to -2.3). The kit's own threshold (-6) let the encore's through at 0.9004 (-0.9) at
this level: the page's limiter at -6.5 (ADR 0075).

## Ways tried, and their numbers

Each on a copy of the branch (`o93/exp/<tag>`, made by `bin/exptree.sh` and `bin/mix.py`), the same tool and runs as before.md. The
minutes: Langkaia's and Akershus's first three runs (r93), as a phone plays it / the limiter's most and the time it took 1 dB or
more / the music's swing as heard. The margins: `bin/mprobe.ts`, 30 s each with the sound every second, LU at the median / the lowest
tenth (30 s is shorter than `--margins`' 60: its lowest tenth is three placements; the coin over Langkaia read 2.1 / -0.1 there and
2.3 / 0.7 over 60 s, the same music).

**Loudness (#233).** Before: Langkaia -20.9, 1.5 dB, 0.04 %, 6.5 LU; Akershus -20.5, 5.1 dB, 0.65 %, 6.1 LU.

| Tag | What | Langkaia | Akershus | Kept? |
|---|---|---|---|---|
| L1 | the master 4 dB up | -17.0, 3.9 dB, 0.33 % | -17.0, 8.7 dB, 2.22 % (3 dB or more 0.99 %) | no: the cannons into the limiter |
| L2 | +4, a high-pass at 100 Hz on the master | -17.2, 2.0, 0.05 % | -17.2, 5.7, 1.27 % | no |
| L3 | +3.5, the master's high-pass at 120 Hz | -17.8, 1.8, 0.02 % | -17.8, 4.2, 0.72 % | no |
| L4 | +3.5, the master's at 150 Hz | -17.9, 2.0, 0.04 % | -18.0, 2.6, 0.18 % | no |
| L5 | +4, the master's at 150 Hz | -17.4, 2.4, 0.12 % | -17.6, 3.1, 0.32 % | no: takes line 2's drone (D2 73 Hz, A2 110 Hz) and line 1's bass from headphones too |
| F2 | +4, a high-pass at 100 Hz on the effects alone | -17.0, 1.6, 0.03 % | -17.0, 5.6, 1.32 % | no: the cannon's sine starts at 120 Hz |
| F1 | +4, the effects' high-pass at 150 Hz | -17.1, 2.2, 0.16 % | -17.3, 3.2, 0.56 % | the way chosen |
| G1 | +4, a slow compressor on the music bus (-32 dB, knee 10, 2:1, 50 ms / 500 ms) | -10.1, 4.9, 8.2 % | -10.5, 5.2, 8.1 % | no: the browser's own makeup is +9.6 dB |
| G2 | G1 level-matched (-9.6 dB after it), the effects' cut at 120 | -19.5, 1.4, 0.01 %, swing 5.0 | -19.3, 4.8, 0.90 %, swing 4.5 | no: the score's own rise and fall 1.6 LU flatter, and 2 LU quieter at the same lift (+6 into the limiter to make it up) |

The swing as heard was the same in every row but G1 and G2 (6.5 to 6.6 at Langkaia, 6.0 to 6.1 at Akershus).

**The limiter's threshold.** At 4 dB louder every level's worst moment stays under -1 dBFS but one: the encore's tune with a jump, a hit
and a cannon at once (`--check`), which comes through at 0.9004 (-0.9 dBFS) at +4, 0.8974 at +3.7, 0.8922 at +3.4 and at +3, 0.8653 at
+1.5 (0.8332 before): it is past the limiter's ceiling, which no lift under 3 dB keeps it from. The kit's threshold is the front page's
and the maze's too; the page's own (`limit`, opt-in): -7 dB holds it at -1.3 dBFS and the limiter takes 1 dB or more 0.69 % of
Langkaia's minute, 1.37 % of Akershus's, 0.77 % of Gamlebyen's and 0.97 % of Vigelandsparken's; -6.5 holds it at -1.1 and takes 1 dB
or more 0.45 % of Langkaia's, 1.00 % of Akershus's and 0.70 % of Vigelandsparken's (chosen; every level's in the minute's table).

**The coin (#232).** Over Langkaia's music, 30 s:

| Tag | What | LU | the music's dip | Kept? |
|---|---|---|---|---|
| p0 | as order 80 (its duck 2 dB) | 2.1 / -0.1 | 1.9 | |
| M7 | an octave over it at 0.12, no duck | 2.2 / -0.1 | 0.0 | no: as loud as the duck gave |
| C4 | the coin at 0.25 and the octave at 0.14, no duck, no carve | 4.4 / 2.1 | 0.0 | no |
| M6 | a carve of 9 dB a third of an octave wide (Q 2), the octave at 0.10, no duck | 4.0 / 1.4 | 1.5 | no |
| M5 | a carve of 12 dB an octave wide (Q 1.4), the octave at 0.10, no duck | 5.8 / 3.0 | 3.1 | no |
| C1 | a carve of 9 dB, Q 1.4, the octave at 0.14, no duck | 5.9 / 3.3 | 2.3 | no |
| C2 | the same and the kit's duck of 2 | 7.7 / 5.2 | 4.2 | no: dips more |
| C3 | the coin at 0.25, the octave at 0.14, a carve of 9, no duck | 7.6 / 5.0 | 2.3 | no: the limiter (at 0.22, D3: 3.5 dB and 0.92 % at Langkaia, 4.8 and 2.16 % at Akershus) |
| **F** | **a carve of 9, Q 1.4, the octave at 0.14, a duck of 1** | **6.8 / 4.2** (a phone's speaker: 7.9 / 4.7) | **3.3** | **chosen** |

**Lighter ducks for the rest** (B1, D3, D4, E1: 3 or 4 dB for all but the bosses' voices and the hiss): the page's stomp 3.4 to 4.3 at
the median and 0.9 to 2.0 at the lowest tenth over Langkaia (4.4 / 2.9 before), the effects' low cut taking its thump too: dropped.
Kept lighter (4 dB) only the world's ducking sounds; his own and a boss's keep 6, with the carve: the stomp 5.4 / 3.4.

**The hiss (#231).** The swan's `hiss` at 0.14 (0.1): over the serpent's fight 7.9 / 3.2 (4.4 / 0.2 before; 5.1 / 0.4 at 30 s), over
Østensjøvannet 10.7 / 5.5.

**The carve's floor.** A low sound's carve at its own pitch (the growl's 95 Hz) cut the music's bass, which no phone plays: no lower
than 250 Hz, the troll's growl over its fight 5.0 / 2.8 to 5.6 / 3.5 (as a phone's speaker plays both 3.4 / 1.2 to 4.4 / 1.9).

## The voices, the places, the mound and a beaten boss (from the tests)

- **The cap**: in the kit's tests, 24 bus sources asked of a bus that holds 18: the music's last six take six of the bed's; six more
  take the rest of the bed and then the oldest ornaments, never a music note; a bed note with nothing of its rank or lower sounding is
  refused; eight effects past the whole cap take ornaments and none is refused; nothing sounds past 24. A taken source fades over 10
  ms from its own curve.
- **The most at once in a minute**: at most 24 not counting a taken source's fade (above; before, 27 in Vigelandsparken).
- **Panners and layers**: twenty minutes at Akerselva's four falls, into the mound and out each minute (`hear.test.ts`): the places'
  406 calls through 40 panners (before, a panner a call); of 60 layers made, 3 still connected to the bus at the end (before, all 60).
- **Places**: a place over him is farther than one beside him and out of reach from high enough (`score.test.ts`); crossing a place
  fast it calls once, soon after he comes near, whatever its wait.
- **The mound**: the bed goes on at its own place, a held note of the piece from its place in it (`score.test.ts`).
- **A beaten boss**: for the three bosses at blows across the bar, the layer's own notes are the sting at the blow (where the next
  beat is more than a sixteenth away) and the fall on the next beat, nothing else (`score.test.ts`).

## The front page and the maze

- **Their sounds**: `hear.ts --front` renders the synth as the front page and the maze make it (no page options): 81 WAVs, 79 with
  the md5 they had before (every one of the kit's 29 sounds, the auditions, the tune). The two that differ are the page's own `hiss`
  and the tour that plays it: the swan's warning is the viking page's voice, rendered there through the kit's synth for completeness;
  the front page and the maze never play it. Every kit change is opt-in, and neither page asks for any.
- **Their pictures**: the front page's 28 byte-identical (from the root build, served on 5186). `apps/landing` untouched.
- **The maze's runs and ghosts**: the same (`packages/maze/tools/runs.ts` on the branch; the ghosts' md5 07b7a1800948, order 92's;
  the runs' list differs only by its own file's path).

## Measures that must hold

- **Tests**: the viking suite 935 of 935 (928 on origin/main), and 935 of 935 with `REACH=classic`; the kit 223 of 223 (and with
  `REACH=classic`), the maze 269 of 269, the front page 18 of 18, qr 23 of 23. Read from each run's own counts.
- **tsc** `--noEmit -p` in each app and package (viking, landing, iron-maze, qr, portfolio, pixelkit, maze): 0 lines each. (The root
  has no project of its own: `tsc` there prints its help, 144 lines, as on origin/main.)
- **`bun run build`** from the root: exit 0.
- **`hear.ts --check`**: passes (above). **`--front`**: the kit's sounds the same (above).
- **Run files**: all 51 the same, byte for byte, as order 92's (classic, snappy, snappy's own routes; 17 each). The maze's runs and
  ghosts the same. Nothing here touches play: sound never steers a rule.
- **The front page**: 28 of 28 pictures byte-identical.
- **Order 51's walk**: 380 of 380 pictures byte-identical to order 92's (`o92/walk/branch`, origin/main's play).
- **links.ts**: 171 of 171 addresses in `for-lars.md` came up as named (`--form`: 171 addresses, 0 faults; in
  the browser against the final build on 5185 and the maze's on 5187, iPhone upright: the first 133 in the measures' run, which
  stopped at its 20 minutes, the last 38 in a second run, `work/links.log` and `work/links-rest.log`).
- **Suite time**, the same hour, in turn: the branch 302.5 s, origin/main 291.6 s (+10.9 s; the order allows 15). With
  `REACH=classic` 311.6 s.
- **Frame time** on the Pi (`?debug&perf`, order 86's 85 places on the iPhone upright, origin/main's build and the final one in turn
  twice, 22:03 to 22:12, nothing else running): the average over the 85, before 26.19 and 26.53 ms, after 26.32 and 26.28; the two
  runs' mean 26.36 before, 26.30 after (-0.2 %; the order allows 2 %), the median of the 85 differences 0.00 ms. The ten heaviest
  (Nordmarka's five, Langkaia's start, Nabolaget's middle, Østensjøvannet's three) 47.78 before, 47.67 after (-0.2 %). The same
  rectangles, colours and copies a frame at all 85. (The page is silent in the headless browser: this is the drawing's time, and the
  sound's bookkeeping only where a sound is asked; `work/perf-*-iphone.tsv`, `bin/perfsum.py`.)
- **The audio thread**: nothing moved onto the main thread but bookkeeping that was there: the cap's count (now a heap kept as sources
  come and go, and an exact count only at the cap, where it walked every source for every part of every bus note), the carve's and
  the duck's automation (a few `setValueAtTime` and ramps per ducking sound, as the duck's were), the places' distance with height (a
  `Math.hypot` a place a frame). The filters (the carve, the effects' low cut) run on the audio thread, as every node does.
- **Sizes** (GNU gzip, the root build's): the first script 59,398 bytes (59,376 on origin/main: +22; the order's line 59,600). Per
  chunk, the changes: feel's 100,390 (+2,161: the kit's synth with the cap's heap, the ranks, the pool, the carve and its options),
  the score's 10,321 (+797: the three-way switch, the mound's resume, the beaten boss), each level's +3 to +18 (the places' heights),
  the encore's +9, debug's +4, listen's +4; the rest within 2 bytes. Every chunk in `~/.cache/claude-scratch-larshansen/o93/work/
  sizes.txt`.

## Pictures

The pause card, the iPhone upright (390 by 844 at 3x), Langkaia paused, from the final build: English and Norwegian, each of the three
choices (`?debug&told&level=langkaia&steps=600&paused`, with `&sound=effects` and `&sound=none`). Under
`~/.cache/claude-scratch-larshansen/o93/shots/pause/en/` and `nb/`: `pause-all.png`, `pause-effects.png`, `pause-off.png`. Looked at,
all six: the fourth button reads "Sound: all", "Sound: effects only", "Sound: off" and "Lyd: alt", "Lyd: bare effekter", "Lyd: av", in
order 91's letters, each inside its button (the longest, "Sound: effects only", with room either side); the card's other four buttons
as they were.

## WAVs to listen to

All under `~/.cache/claude-scratch-larshansen/o93/wav/` (on the Pi; never committed, ADR 0002), rendered by the tool, none heard:
- `before/` and `after/`: a minute of every level, the encore, the map and the three fights (`minute-<level>.wav`, the median run by
  loudness, as the page plays it frame by frame), order 92's game and this one.
- `tour/before/` and `tour/after/`: the pairs (`bin/tour.ts`, seeds fixed, so each pair differs only by the code): `1-coin-over-
  langkaia` (a run of coins climbing every 0.8 s over Langkaia's piece and bed), `2-hiss-over-ostensjovannet` (the swan's hiss every
  2.5 s), `3-serpent-beaten` and `4-troll-beaten` (each boss's layer in, then the blow), `5-back-from-the-mound` (Østensjøvannet's
  piece and bed, 3 s away, then back).
- `listen/`: the five to hear first, before and after side by side, with a note (`README.txt`):
  1. Langkaia, a minute as played: louder; anything that pumps, cracks or squashes?
  2. The coin over the music: does it ring over the tune without a hole in the melody?
  3. The swan's hiss over Østensjøvannet: a warning you would hear?
  4. The troll beaten: its drum on the blow, the fall on the next beat.
  5. Back from the mound: the piece and the bed where they were, a long note from its middle.
  Then, if there is time, `after/minute-encore.wav`: where the limiter works most (2.6 % of a minute at 1 dB or more).
- `after-v1/` and `tour/after-v1/`: the first after run (the hiss at 0.14, the tool playing the score first), kept to compare.

## Undo, each in one line

- **The mix** (`render/feel.ts`): `?debug&mix=0` to hear it; in code, `MIX92` true, or each of `fxCut`, `carve`, `depth`, `coin`,
  `limit` out of `SFX_OPTS` and `28` back to `24`. The hiss: its 0.15 back to 0.1. The carve's floor: `CARVE_FLOOR` 20 in the kit
  (a low sound carved at its own pitch, as first tried).
- **The cap's stealing**: `admit` returning `false` past the cap (the kit's `sfx.ts`), as order 80 refused; the ranks: `rank` out of
  `SFX_OPTS` (every voice his own) and `BED_RANK` the music's.
- **The panners' pool**: `pans` never reused (the kit's `layer`: a panner a call); letting ended layers go: `ended` never drained.
- **Places by height**: `y` out of the levels' `places`; the first call when he comes near: `COME` 0.
- **The mound**: `resumed` returning null (a note waits for its next attack); the bed from its start: `bedLeft` never set.
- **A beaten boss**: `beatFight`'s sting out (`heard.ts`: the fall alone on the next beat; the bars still go under at the blow); its
  bars running on to the fall as order 80's: `own` never made.
- **Music and effects apart**: `choice` not called in `main.ts` (the card's button mutes everything, as before; `viking.music` is then
  never read).
- **The tool's additions**: `--margins`, the phone, speaker, limiter and swing readings, the runs' height and the filters' spans are
  the tool's only; nothing of them is in any page.

## Departures, doubts, found and not fixed

Departures:
- **The coin's 4 LU on line 2** is met as a phone's speaker plays both (7.3 to 7.6 at the lowest tenth; 6.5 in the serpent's fight),
  not by the order's broadband reading (1.3 to 1.8; -0.9): the music's loudest 50 ms there are its frame drum under 250 Hz. Lifting
  the coin to meet the broadband reading rang the limiter (C3, D3 above). With the troll's layer, 3.9 broadband (5.1 as the speaker
  plays it). Where: the margins table.
- **"The serpent's hiss"** (#231) is order 80's case: the swan's `hiss` laid over the serpent's fight, where it never sounds; the
  serpent's own tell is its `rear`. Both measured, the hiss made louder for both: 3.5 over the fight, 5.4 over Østensjøvannet.
- **Items 2 to 5 in one commit of code** (e54b4b0), not one an item: the voices and the mix share the kit's file and its tests. The
  hiss and the tool's mends came after the first measures (e6466b3, 8b83cbd, 2d508a6).

Doubts:
- **The limiter works more**: 1 dB or more 0.3 to 1.1 % of a minute in a level (2.0 % in Rådhuset's worst run), 2.6 % in the encore,
  where it was under 0.2 % (Akershus 0.65). The swing says the music is not pumped by it; only an ear can say whether the attacks
  sound squashed. The encore first (`wav/after/minute-encore.wav`).
- **The bosses' voices** stand 1.6 to 2.4 LU less over their fights at the lowest tenth by the broadband reading (the low cut takes
  their lowest notes); as a phone's speaker plays both, the growl and the rev stand more, the rear 0.2 less. On headphones a boss
  may sound thinner.
- **The duck's 3 dB dips** are as before: more than order 80's 12 a minute in four levels and the fights, since his own and a boss's
  sounds keep the full 6 dB (lighter ducks for them took the stomp under its margin, above). The coin's never counted there (2 dB
  before, 1 now); under 1 dB the dips fell from 17 to 57 a minute to 2 to 22.
- **The carve's flutter**: under a run of coins the melody's own octave is cut 9 dB for each; the tool says the music dips 3 LU under
  a coin. Whether that is heard as a hole is an ear's (`for-lars.md`, item 2).
- **Effects past the whole cap take the music's ornaments**: at a busy moment a doubling or a partial of the score can go for an
  effect. By design; how often is not counted here (the kit counts it, `bus.cap`); not heard.
- **`?debug&sound=none`** presses the site's own mute, which is kept (as the button's); `all` and `effects` are for the visit only.

Found and not fixed:
- **The tool's two passes elsewhere**: `--margins` and `--check` still lay the score first and the sounds after it; neither has a
  cap at stake (a sound every second, or one moment), but a margin over a dense moment would not see an effect take a note. Where:
  `tools/hear.ts`, `margins()` and `check`.
- **`--table` needs a git checkout** (it names the commit): from an archive it stops at the end, after all its rendering. Where:
  `tools/hear.ts`, `table()`.
- **`--table`'s "The loudest moments" says the synth has no limit of voices and nothing cuts a sound short**: so since order 80 only
  for the effects alone, which is what it plays there (no music, so no cap reached). Where: `tools/hear.ts`, `table()`; `sounds.md`.
- **before.md said every run clears**: 307 of 340 do (corrected there; the same runs after).
- **`sounds.md`** (this folder) is `--table` on 8b83cbd: 68 sounds, 12 states of the tune; four more than 12 dB from their family's
  middle (the kit's step and land, the page's land and rattle: the same four as order 78's).
