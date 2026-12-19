# 0088. A hand when wanted: help chosen on the line map (five hearts, and a Game over that goes on from the flag), offered on the Game over card, its times kept apart

Decided 2026-12-19 by the order 106 implementer, on the lead's order (`docs/games/orders/106-a-hand-when-wanted.md`), from the aspect
map's S3 (S3.3, S3.4) and X1, issues #376 (G29: no assists) and #377 (G31: a Game over outside a boss replays the whole level). Amends
[0008](0008-hearts-lives-enemies-pits.md) (three hearts, and a Game over that starts the level again: both stay the rule, and help is a
choice beside them) and [0017](0017-game-over-at-a-boss.md) (its path, `againAtBoss`, now also takes help's Game over). Within
[0014](0014-personal-details-discreetly.md) (help is kept on the phone, nothing sent), [0016](0016-two-languages-dry-voice.md) (both
languages), [0059](0059-two-bodies-snappy-by-default.md) (times kept by body; now by help too), [0035](0035-the-budget-enforced.md) and
[0080](0080-room-and-the-raft.md) (the first script's room made by moving code out, the limit not raised), which stand. Before and after:
`apps/viking/tools/review/o106/`.

**ADR 0008 is Lars's.** This record adds to his rule and changes nothing of it for anyone who does not press the switch. Lars may veto
help, rename it, or change what it does (the number of hearts, whether a Game over goes on, whether the card offers it); undoing it is the
"Undo" below.

## Context

The game is played on phones by visitors to Lars's site, most of whom do not play platformers. A Game over away from a boss sent them back
to the level's start, 45 to 100 s of play again, and nothing offered a hand. Celeste's assist mode is the model: help the player chooses,
that changes nothing for anyone who does not, offered without shame. Changing the Game over for everyone would change every level's
difficulty, which Lars's rule (0008) forbids, so it is part of the help.

## Decision

1. **A switch on the line map**, beside the body's (`#assist`, `feelControl` in `levels/kartArt.ts`, in the game's own letters as Feel
   and Walk since order 102): "Hjelp: av" / "Hjelp: på", "Help: off" / "Help: on". Off by default, never on without a press, remembered on
   the phone (`viking.help` in localStorage, beside `viking.feel`). Upright under the walk's control (under the body's where there is no
   pad); on a phone on its side at the left of their row, 120 px in, where neither the place's name nor any board along the line reaches
   it (`levels/kart.test.ts`). `?debug&help` turns it on for one page, not remembered. A level plays help as it was when it began; the
   map's boards change at once.
2. **Five hearts with help** (`HELP_HEARTS`, `fullHearts` in `game/play.ts`): a level starts with five, a lost life and a bench fill them
   to five, the bar draws five waffle hearts (`.more` marks the two shown with help alone). Where five at their size would wrap the run's
   row (upright under 412 px, on its side under 844), they are at two CSS pixels an art pixel (14 x 14), as on a small phone on its side,
   and close together where even that would not fit; a heart with a count was the other way, and was not chosen (it would lose the hearts
   breaking and filling one by one, and its digit would not be in the game's letters). The one screen where five do not fit is 667 x 375
   with a notch on both sides and all sixteen runes, which no phone is (`game/frame.test.ts` prints it). The lost life's beat (0065) and
   the hearts breaking and filling (`render/feel.ts`) count to five.
3. **A Game over goes on with help** (`goesOnFrom`, `againAtBoss`): away from a boss, from the last flag or bench he reached (or the
   level's start), with three lives and five hearts; the clock runs on, what he found stays, a boss not in its fight is left as it is. In a
   boss's fight it is 0017's, from the bench before it. The card says where he goes on ("Du fortsetter fra det siste flagget eller
   benken, med tre liv." / "You go on from the last flag or bench, with three lives."), and "Try again", R and Enter go on. Without help
   nothing changed: a Game over away from a boss starts the level again.
4. **Offered on the Game over card**: where the level would start again (help off, away from a boss), a button of the card's own kind
   beside "Try again": "Fortsett med hjelp" / "Go on with help" (`overSaid` in `render/finish.ts`). Pressed, it turns help on as the map's
   control does (which then says so) and goes on from the flag. Keys reach it as the card's other buttons (Tab, Enter, Space); a gamepad's
   cross moves between a card's buttons and A presses one (`cardPad`, feel's file): before, no gamepad reached a card's buttons at all.
   The pause card says when help is on.
5. **Times kept apart**: a run with help keeps its best time under "help:" before the body's key ("help:snappy:langkaia",
   "help:langkaia"; `timeKey` in `game/progress.ts`), so it never beats a run without. The map's boards show the times of help as it is
   set, a helped one marked " (hjelp)" / " (help)", as they show the times of the body chosen. A level cleared with help is cleared, opens
   the next, and the ending reached with it is reached (the endings read the levels cleared).
6. **Room in the first script** (58,446 bytes gzipped on origin/main, the order's limit 58,500): the rules and the page's part of help
   cost about 360 bytes; room was made by moving code out, nothing a player sees changed:

   | What | Where it went |
   |---|---|
   | The world's sounds of a step (a door, a cannon, a flag, a bell, a sheep, a drum, a coin, a life, a bench, the shield given): the synth comes with feel's file, so without it none was ever heard | feel's file (`heard`), called where they were played, in their order |
   | The line on a Game over in a boss's fight (only levels that bring feel's file have a boss) | feel's file (`OVER_WORDS`, with help's words) |
   | The encore's end: its best time and its card | feel's file (`gone`): the encore's file brings it |
   | `?debug`'s handle on the page (six getters) and `?debug&fetch=hang|fail` | one function, `now`, made into the same names in `debug.ts`; `heldBack` in `debug.ts` |

7. **The sloppy players play with help** when asked (`HELP=1`, `tools/review/common.ts`): five hearts, and a Game over's card answered at
   once ("Try again"), counted in `overs`. Without it every run file is as it was.

## Consequences

- With help off nothing of the game changes: three hearts, every level's difficulty, flags, benches, the 51 run files and the maze's
  ghosts byte for byte (`o106/after.md`).
- A player who presses help is never told off for it: no mark but the times' own, kept apart so that nobody's time without help is beaten
  by one with it.
- Without feel's file (Langkaia alone can be played so, 0053) a Game over with help goes on from the flag but its card says the plain line
  ("the level starts over"); the offer is not made. The synth and the sounds were never there without that file.

## Not chosen

- **Help on by default, or turned on by the game** after some Game overs: help is never made for him (the order; Lars's rule).
- **A Game over that goes on from the flag for everyone**: it would change every level's difficulty (0008, 0017's "Not chosen").
- **More lives, a slower game, invincibility, a skip**: five hearts and the flag are the smallest hand that answers G29 and G31; the rest
  wait for a person's verdict on these (S3.4's other assists, X1.6-3).
- **A heart with a count where five do not fit** (point 2).
- **The words in the map's look alone**: the card's and the pause's words are feel's file's, which a Game over and a pause always have
  with them; the map's look has the control's and the boards' mark.

## Undo

Take out the switch (`#assist` in `index.html`, its half of `feelControl`, `.assist` in `styles.css`), `help` in `newPlay`'s options and
`Play` (with it off every rule is as before), the offer (`#finish-help`, `finishHelp` in `main.ts`), the `help` argument of `timeKey`, and
the five hearts' CSS. The room's moves can stay: they change nothing a player sees.
