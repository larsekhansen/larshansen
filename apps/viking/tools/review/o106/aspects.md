# Order 106: the aspects it touches

Scored by the implementer from code, tests and the sloppy players, before the lead's review. No person has played with help yet, so
every judgement of feel is open (`docs/games/handbook/for-lars.md`, "A hand when wanted (106)"). The map's rows are
`docs/games/aspects/model.md`; the scores before are `docs/games/aspects/state.md` (S3: 3 of 5, target 4, confidence low; X1: 3 of 5,
target 3, confidence high). The aspect map itself is not changed here: the lead moves it.

## S3.3 Cost of failure and retry

- **S3.3-1 (must)** After a death the player is back in play within a few seconds, near the cause. **Met, unchanged**: a lost life puts
  him at the last flag the step after (`game/play.ts`, `loseLife`); help changes nothing of it.
- **S3.3-2 (should)** The cost of a Game over is bounded and told in advance. **Partly, was not met.** With help a Game over away from a
  boss costs a walk back from the last flag or bench, as at a boss (ADR 0017): the clock runs on, the coins, runes and treasure he found
  stay (`game/rules.test.ts`, "help (order 106)": four tests). The card says so in words ("You go on from the last flag or bench, with
  three lives. What you have found, you keep."); the pause card says help is on and what it does. Without help the cost is still the
  whole level (45 to 100 s, G31), but the card that says so now offers the way out ("Go on with help", `game/card.test.ts`). "In advance"
  is only partly met: nothing before the first Game over says what one costs.
- G31 (a Game over outside a boss replays the whole level): **answered for a player who chooses help**, and offered to every player at
  the moment it bites; not changed for anyone else, as Lars's rule (ADR 0008) asks.

## S3.4 Difficulty options and assists

- **S3.4-1 (must)** There are assist options that change the rules (speed, hearts, invincibility). **Partly, was not met.** One switch,
  two rules: five hearts instead of three, and a Game over that goes on from the flag. No slower speed, no invincibility, no skip.
- **S3.4-2 (should)** Options are offered without judgement or a mark. **Met for the offer, partly for the times.** The words are plain
  and carry no shame ("Help: on", "Go on with help"); a level cleared with help is cleared, opens the next and counts toward the endings
  (`game/progress.test.ts`, "times with help kept apart"). Its best times are kept apart and marked " (help)" on the map's boards, which
  is a mark, chosen so that no time without help is beaten by one with it (the order's item 5). Celeste does the same on its file.
- **X1.6-3 (nice)** Game speed can be changed. **Not met, unchanged.**
- G29 (no assists): **partly answered**: two of the four assists it names (extra hearts, and the Game over's cost; the second is not in
  its list but is the cost it is about). A slower game speed is the next step if a person asks for more.

What the sloppy players say: `after.md`, item 6 (help off and on, the snappy body on its own routes, the same seeds). They resynchronise
after every fall, so they reach a Game over rarely (11 in 2,040 runs with help off); the hearts are what help changes for them.

## X1 Accessibility and options

- **X1.7-1 (must)** A settings place exists and can be found in two taps. **Partly, unchanged in kind**: help is one tap on the line map,
  as Feel is; there is still no settings place (G95).
- **X1.7-2 (must)** Choices are remembered. **Met**: help is kept on the phone (`viking.help` in localStorage, beside `viking.feel`), and
  nothing is sent (ADR 0014).
- **X1.7-3 (nice)** Options are explained in the game. **Partly, was not met**: the pause card and the Game over card say what help does
  when it is on; the map's control says only "Help: off" or "Help: on".
- **X1.1-1 (must)** Every control target at least 24 CSS px. **Met**: the Help control is a map button as Feel's, 44 px and more tall
  (`levels/kart.test.ts`: it meets no board, no name and no button at any size); the card's offer is a card button as "Try again".
- A gamepad now reaches a card's buttons (the cross moves, A presses: `cardPad`, feel's file); before, none did. A small gain for X1.1.

## Proposed scores

- **S3: 3 to 3.5** (target 4, confidence low). S3.3-2 and S3.4-1 move from not met to partly; G31 is answered for those who want it and
  offered to all. It does not reach 4: the measured curve is still flat (G28), nothing before a Game over says its cost, and no person
  has played with help.
- **X1: 3, unchanged** (target 3). X1.7-2 holds for help as for Feel; X1.7-3 gains a little; G95 stands.
