# 0136. The raven comes along

Decided 2026-12-31 by the order 150 implementer, on the lead's order (`docs/games/orders/150-the-raven-comes-along.md`), from the story Lars approved ([0132](0132-the-raven-looks-for-his-brother.md)).
How he speaks is [0137](0137-how-a-talk-is-turned-and-left.md).

## Context

The story is a raven who looks for his brother and has the viking with him. Until now he was only in two still scenes behind an address. A companion in a platform game is mostly something in the way: it is followed, waited for, stood on, or it says "this way". And
Vikingfjorden already has a crow that hurts.

## Decision

> The raven is always one place ahead. He sits there, sees the viking, and flies on. He reads the game and never writes to it.

- **Never in the way.** Nothing he does can be felt. He hurts nobody, nothing hurts him, and he cannot be stood on, taken or glammed up. He has the calm outline ([0044](0044-glammed-invaders.md)). The rules (`game/play.ts`) do not know that he is there: run
  files, ghosts and times are the same with him and without.
- **Told from the crow at a phone's size.** Half as large again, black with a blue-violet sheen and a pale outline, and he *sits*. The crow is plum and pink with a red outline, and is always on the wing.
- **Five to seven places in a level**, each a thing that stands there anyway: a bench's back, a flag's top, a mast. None where a player lands, and none that hides an edge, a skilling or an enemy. A test holds that (`raven/raven.test.ts`).
- **He is somebody.** Left alone he preens, looks at a skilling too long, hops to the side, and looks another way when he is looked at. He goes flat when the gull cries, and looks after the pigeon that flies up. Never the same twice running, and by the level's
  steps, never by lot. With reduced motion he changes pose and does not slide.
- **From the first flag of a level he calls.** «Vindr!», small, by his bill, and the music and the place's sounds step back. Then a second and a half in which nothing of his is heard. Nobody answers. He looks at the viking, and flies on. The game never says whose name it is.
- **Whoever has run on is not called back.** Then he calls behind him, and goes after.

## Consequences

- He is a file of his own (`raven/raven.ts`, 5 kB), fetched after the first picture by a level that has `ravens` in its definition. How the next level gets him: DESIGN, "The raven who comes along".
- `?debug&alone` is a level without him.
- To take him out: remove `ravens` from the level. To take out the call alone: remove `call` from it.

## Considered and not chosen

- **He flies beside the viking.** Then he moves all the time at the edge of the eye, and is in the picture at every jump.
- **He points the way.** The levels go to the right; nobody has got lost. He would be a guide with feathers.
- **Loki's boa waits on the first flag's lamp until the silence is over.** Then whoever runs on never sees the flag take it off. It goes quicker instead, and is out of the picture before the raven listens.
