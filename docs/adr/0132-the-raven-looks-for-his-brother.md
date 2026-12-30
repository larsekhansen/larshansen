# 0132. The raven looks for his brother: a story to follow

Decided 2026-12-30 by Lars, in conversation with one of his sessions; the lead session read each version against the levels. The story itself is in
[`docs/games/STORY.md`](../games/STORY.md). **Nothing of it is built yet.** Lars approved the first version and asked for an analysis and a rewrite,
read some of it, and then asked for natural language, worn devices out, and a critique to be used on it. What stands there now is the third version, the same day, and he has not seen it yet. The first round is still pictures only.

Amends, from the round that builds each part: [0050](0050-the-glamour.md) and [0052](0052-the-encore.md) ("nobody dies"; Loki met once; the encore as an extra),
[0106](0106-loki-is-seen-early.md) and [0110](0110-he-may-be-nearly-caught.md) (Loki seen before he is met), [0055](0055-what-lars-said.md) and [0057](0057-faces-when-they-talk.md)
(the encore's last words, and who has a face). Within [0014](0014-personal-details-discreetly.md) and [0108](0108-what-it-should-feel-like.md) (a press is always answered).

## Context

Lars, 29 December: the game feels "a little empty", with "something reminiscent of open-world fatigue. A lot of game, but missing... intent i think." He wants a good story, a
motivating goal, and characters whose faces one can read. The raven comes along through Oslo (#503).

## Decision

1. **The whole game is helping the raven find his brother.** He is found on Ekeberg, Loki kills him there, and line 2 is the way to bring him back.
2. **The humour comes after the heavy moment, never inside it.** A minute after the scream the raven is mostly annoyed: he has to bring his brother back *again*.
3. **The brother is brilliant and reckless, and whether he meant to die is never settled.** Four answers, each with one strong clue that pulls against the others: a stupidity, a whim, for his
   brother's sake, or he never saw it. (The first version wanted every line to hold for all of them. That made fog, not a question.)
4. **One death, once.** No blood: a bird who lies still, and two empty chairs. The feather is found afterwards, on the deck, and stirs for nothing until he wakes. Everyone else still only loses the glamour and leaves.
5. **The encore becomes the real ending.** Its fight, music and outfit stay; Loki's last lines and how he walks off do not.
6. **The man who paid stays a joke, and moves from the opening card to a poster at Rådhuset, if Lars says yes;** if not, the card stays as it is. From Ekeberg on neither he, the money nor the invoice is mentioned, on the map's sign either: Loki does this himself, in temper.
7. **The names Huginn, Muninn and Odin are never said.** Those who know will know.
8. **The player's own hand carries what it can:** the call at the first flag, the run to the chair, the rune that does not help, the call at the end
   when the raven cannot get it out, and the last press, which is Sit.
9. **Talk comes where everyone stands still, but for one time:** the raven's "Again" in Gamle Oslo stops him in mid-step, because the interruption is the joke. His thumb is on Jump
   there, so a press turns one line, and walking on closes it.

10. **The brother dies of a joke.** Ours says that he only came for the wig; he takes the wig; the hand that has fetched it once before comes for it. His last words are said with his beak full.
11. **The readings are part of the story's upkeep.** A change of a line is made in `docs/games/story/script.json` and read by the eight (`readers.py`) before it goes in. Models judge what is understood, never whether the Norwegian is
    right: they passed a line Lars threw out.

## Not chosen

- **The brother as the only one who ever stayed to watch, and no death** (the first version): kind, but nothing was at stake.
- **The raven forgetting his brother as the price of bringing him back** (the second and third): it cannot be both forgotten and "again", and it was the expected ending.
- **The death in Gamle Oslo, after the plough:** Ekeberg has the wind, The Scream's sky and Loki at a railing already, no boss, and Gamle Oslo's last street is left alone (0014).
- **"Again" at once, on Ekeberg:** it would make the scream look like a trick.
- **The hand meant for ours, and the brother quicker:** it settles the question. The picture must leave it open whom the hand was for.
- **A brother who steps in the way of the hand** (the second version): six of eight readers then took it for a plain sacrifice.
- **A feather that stirs a little more for each rune** (the second): a progress bar for a resurrection.
- **Loki looking at his own hand:** every killer in a series does. He stays down in the bow.
- **Loki telling his plan:** it is what villains do. He offers a chair, and his tour poster says the rest.
- **The viking sitting on the board as the last word:** it laughed the question away. The raven answers him, and the brother asks for another game.

## Consequences

- A death that can be undone may come to cost nothing. That is the story's weak point, and every later line is to be judged against it.
  Measured on 30 December: about half the readers say that "Again" makes the scream a little false, whatever the words. Only time and silence are left to try, in the still pictures and in the game.
- The crows that are enemies in seven levels, the raven who already sits in the mound, saves from before the story, and replays each need an answer in the orders.
- The game's own letters have no ð.
- The Old Norse is to be confirmed by somebody who knows it before it is drawn.
