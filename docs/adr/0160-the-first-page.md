# 0160. The story's first page comes to whoever has nothing, and nobody waits for it

Decided 2027-01-02 by the order 158 implementer, on the lead's order (`docs/games/orders/158-keep-up.md`). It amends [0090](0090-the-way-in.md) for a first visit: it used to begin in Langkaia, and still does for whoever passes the page.

## Context

The story had an end and no beginning. Three places in the game look back at a picture nobody had been given: two ravens over Oslo on the night the lights come. Most who come through Lars's door come for the first time, on a phone, and give it a few seconds. Until now they could walk after two and a half. An opening one waits for is worse than none.

## Decision

> Four pictures over the first visit, up before the level's first picture would have been, or not at all; and the level takes no step till they are gone.

- **Who gets it:** a browser with no progress, no story, no kept run and nothing seen on the quay, at the plain address. Nobody else meets it by themselves, and no address in use does. Where nothing can be kept it does not come: it would come every time.
- **Nobody waits.** It is fetched beside the game, in two small files with nothing of the game's in them, and painted in a worker; its first picture is the cheapest. Where the level has been ready for half a second and the page is not, the game begins without it, and nothing is said. Whoever missed it so has not been told, and has by then a game begun: it does not come later.
- **Under it nothing has begun.** The level is made ready beneath it and takes its first step as the page goes. So no run is moved by it, and no clock.
- **It is turned by a press,** each picture, but for the one where he goes: it goes over into the morning by itself. A press while the lights still come, or while he goes, is kept, and makes what is left of it go by five times as fast.
- **It can be passed at once:** «Hopp over» beside the button that goes on, Esc, B. Passed is told. Closed, or gone back from, is not: then it comes again from its first picture, for nothing else has been done here.
- **It is the same morning.** Whoever has read it to the morning begins Langkaia by day, whatever the clock says, that once. Whoever passes it has the sky of the hour, as before.
- **The opening text** about the prize stands where it stood, at the first arrival on the map, to the letter.

## Consequences

- A first visit fetches about 29 kB more before he can walk.
- `viking.story` has one more name in it, `opening`, which the page writes itself.
- The page is drawn once more by hand from the same birds, board and colours as the way home: what is changed in the two of them there is changed here.

## Considered and not chosen

- **Over the level while it runs**, as the pages later on are (`page/over.ts`). It would have waited for the game's own files, and a step taken under it moves the run.
- **The press cuts the lights short.** What is lost is the one picture that says who will go.
- **The press does nothing till the lights are done.** It is four seconds, and the second press comes after one.
- **A place in the browser's history for each picture.** Back leaves the game, as it has always done from the first picture.
