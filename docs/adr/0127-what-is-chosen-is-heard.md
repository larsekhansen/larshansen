# 0127. What is chosen for the sound is heard, also under the pause card

Decided 2026-12-29 by the lead, from Lars's own report (#502): the music was gone after a reload on his phone, and he could not get it back.
Amends [0075](0075-the-mix-heard-through.md) (the choice of three) and [0097](0097-the-mix-in-the-players-hand.md) (the volumes). Within
[0061](0061-heard-and-felt.md) (a pause holds every sound) and [0093](0093-where-you-were.md) (a reload comes back under the pause card).

## Context

Not reproduced: the Pi plays nothing, and nothing in how the sound starts was found wrong on reading. What was found is a way to lose the music
without knowing it, and it begins with a reload:

1. A reload within the hour comes back under the pause card (0093), and a pause holds every sound (0061). So it is silent.
2. The card has a button that says "Sound: all". Pressed, it says "effects only", and is kept in the browser. It is still silent, and so it is
   whatever is pressed: nothing chosen there could be heard until the game went on.
3. From then on the music is off on every visit. On the map and at a desk the bar's button shows a loudspeaker with its waves, and
   turning it off and on changes only the site's own switch. The music never came back that way.

The same silence met whoever moved the two volumes under the pause card.

## Decision

- **Under the pause card a change of the choice or of a volume is heard at once** (`taste` in `game/score/heard.ts`): the sound is let go for three
  seconds (`TASTE`) from the last change, with the score as chosen, and is then held again, down as a pause takes it. The page rests while it is
  paused, so the taste asks the score itself, ten times a second. Going on meanwhile, the page has the sound as ever; the page hidden, it is held.
- **Where the effects are what is left, or what was moved, a coin sounds,** in play and on the map too: they are otherwise not there to be heard.
- **The bar's switch, or M, turned on brings everything back,** the music with it. Whoever wants effects only chooses it on the card, and chooses it
  again after having had all sound off by the bar.
- Not over the encore: its tune is laid out ahead by the level's own clock, which stands still under the card.

## Consequences

- A pause is no longer silent without exception. It is silent until the sound itself is touched.
- Someone who plays with effects only and turns all sound off and on by the bar has the music back, and must choose again.
- It is in the score's file and the settings card's, which come later: the first script is the same.

## Considered and not chosen

- **The bar's button as a choice of three, as the card's.** Then silence, which is asked for in a hurry, is two presses away.
- **A word on the bar while the music is off.** One more thing to read, for something the ear can answer.
- **Making the audio context anew if it does not wake.** It would help if the whole sound is dead after a reload, effects too. Nothing says it
  is; Lars has been asked. If it is so, that is the next thing to do, and it belongs in the kit (`unlock` in `sfx.ts`).

To undo it: `git revert` of the commit "The sound's choice is heard under the pause card".
