# 0060. Polish by aspects, with Silksong as the bar

Decided 2026-12-11 by Lars, in the lead session; the map it rests on was built the same day by a study of nine agents
(`docs/games/aspects/`). Within every earlier record: it decides what to work on next and how to tell what is good, not
any rule of the game.

## Context

Lars, 11 December, after 77 rounds that went almost all into drawing:

> i want you to model the game dev after silksong. Can you make just a general overview of sort of "aspects of a game",
> like graphics, visual style direction, music, and so on?i think having a model that covers all aspects of a game can
> help understand where w havent put in enough effort. the using that we can fill in stuff. i like silksong for its
> score, its reponsiveness in controls (its really godlike here), its art is soooo fucking good, its paralaxing is also
> godlike, and likely its good in most directions of a game (hence the need for a mapping of this tbh). while our game is
> coming into itself more and more and a sort of fun idea, it really doesnt feel polished. I would like to focus on
> getting it polished. but just saying polish it, likely wont get us far.

The same day he made the lead session the game's team lead, to run rounds without stopping until he says otherwise.

## Decision

- **The game is judged against a map of 36 aspects in nine families** (feel, play, world and words, look, sound, screens,
  technical, access and languages, the whole), 229 sub-aspects, each with what excellent looks like, a rubric of 1, 3 and
  5, a checklist and a weight: [`docs/games/aspects/model.md`](../games/aspects/model.md). It was built from 146
  frameworks, holistic and narrow, compared in a crosswalk that shows their holes
  ([`frameworks.md`](../games/aspects/frameworks.md)).
- **Hollow Knight: Silksong is the bar** where it is the best reference: the score, the responsiveness of the controls,
  the art and its depth. Where it is not (touch controls on a phone, pixel art at this size, a synth score, a web page),
  the map names the better reference (Oddmar, Celeste, Shovel Knight and others) and that is the bar.
- **Work is chosen from the ranked gaps** ([`gaps.md`](../games/aspects/gaps.md)): the priority is weight x (target -
  score), and within it impact over effort, so the day-sized fixes that change the feel soonest come first. Lars's own
  requests still come before the map.
- **A person's judgement is part of the work.** No observed player is a gap of its own (Q3, Q2), and fifteen scores are
  low-confidence until one exists. Each round's hand-back ends with a short list for Lars to check on his phone, and the
  map's scores move only on evidence: a file and line, a measure, or a person's judgement.
- **The scores are kept** in [`state.md`](../games/aspects/state.md) and its summary in the folder's README. A round that
  changes an aspect says so; the lead moves the score with the evidence and re-ranks. The model (aspects, weights,
  rubrics) changes only by a record that amends this one.

## Consequences

- The first rounds after this record are sound and feel, not drawing: sound that reaches a phone, a hold on the stomp, a
  camera that does not bob, a buffered dash; then the score (music for the levels and the map); then depth.
- Drawing rounds go on, but against the map's look aspects (depth, colour script, readability of the hero on an upright
  phone, animation) rather than "the plainest thing next".
- The map is a model by agents, not a verdict by players. Half the holistic frameworks' item lists rest on memory; the
  citation audit found five wrong details in 24 sources and none invented ([`frameworks.md`](../games/aspects/frameworks.md)).

## Not chosen

- **"Polish" as one more round of everything.** Lars ruled it out himself ("just saying polish it, likely wont get us far").
- **Copying Silksong's numbers.** None could be verified (frame data, layer counts); the rubric's anchors do not use them.
- **Scoring by one agent.** The model, the scores and the challenge were kept apart (gatherers do not score, the model's
  anchors were written before any score, a red team challenged every score of 3 or more) so the scores would not be kind.
