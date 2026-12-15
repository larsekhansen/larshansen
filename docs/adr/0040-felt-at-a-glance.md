# 0040. Every event answers at once, and the hold after a hit is the picture's only

Decided 2026-11-15 by the planner (order 19), after Lars said of order 18's direction "do more design
polishing like that". Carried out by the order 19 implementer. Builds on [0039](0039-colour-says-what-a-thing-is.md):
order 18 made things readable while they stand still; this makes what just happened readable.

## Context
Before order 19 many events were silent or invisible, or answered somewhere else: a block sounded like a
stomp, a dud stomp on a reeling boss made no sound and showed nothing, a splash's foam appeared at the flag
he was put back at rather than where he went in, a pit splashed like water, nothing throws a sound, a lost
heart only went faint in the header, his blink was a dark ghost on a dark night, and a pad or a bundle went
under with no tell. The page also stopped the rules for two steps after every stomp and hit (a "freeze"),
so the page and the tests did not quite run the same game.

## Decision
- **The rules.** Every event answers within two frames, where it happened, in its role's colour (ADR 0039):
  a hit in the hurt red, a pickup in copper and gold, a boss in the "now" violet, a thing done with the tick,
  a thing to use in the use cyan; with a sound from the kit's synth, each its own, the near ones told apart
  with eyes shut (a hit falls, a stomp thumps and squeaks up, a block clangs high, a dud stomp ticks twice with
  no noise); and under reduced motion with a still answer (a ring that stands, a tick, a held pose). The
  rules, the list of events and their answers are in DESIGN's "What just happened".
- **Pictures only.** No box, speed, timing or route changed. The answers live in `render/feel.ts`, which reads
  the play and its events and draws and sounds; it never writes to the rules. A test runs a staged hit, and
  every level's scripted route, with and without the answers and holds the two plays identical step for
  step; the sloppy player's runs on four levels (seeds 201 to 260) are byte-identical before and after.
- **The hold after a hit is drawing only.** For four steps after a hit (and a boss hit) the picture holds
  the frame of the hit: the page draws nothing new, while the rules step on as always. The old freeze of
  the rules in the page is gone, so the page now plays exactly the game the tests play. With reduced motion
  there is no hold and no shake.
- **What is about to happen is seen first, in its outline.** Whatever gives way trembles first (a pixel to
  and fro: ledges on a beat through their warning, a pad, a bundle or the sinking stone in its last half
  second, the heron about to fly; with reduced motion its standing top's dashes join instead). Every
  thrower's wind-up (a second) changes its outline by 18 pixels or more; a woken statue, a woken guard and a
  swan turning on him change outline too (tested). A lift or a train about to set off flashes its moving
  stripe for two thirds of a second and rings a ding-dong. Nothing had to be retimed: every tell fits the
  lead time already there.
- **Things done stay done**: a raised flag's tick pops in with a ring and a sound; a bench he has sat on
  keeps a tick; a cleared station's stone arrives with a flourish the first time only, and the station it
  opened answers.
- **Cheap.** Forty particles at most, plain rectangles, from pools made once; six rings of twelve points;
  nothing the answers do in a frame makes anything new (the one exception: the kit's carrier positions,
  asked for carriers near him). At 390 x 844 with effects in the air Akershus, Stortinget and Bygdøy draw
  at most 68 rectangles a frame more than order 18's code at the same moment (300 allowed).
- **First script.** `render/feel.ts` is a chunk of its own, fetched with the first scene (a scene opens
  without it if it does not come). It pays for itself: the page's old sparks, the beaten enemies' puff and
  the freeze moved into it, and the first script went from 59.72 to 59.43 kB (`feel.ts` is 8.0 kB gzipped on its own).
- **Things to use** (left from order 18): doors, benches and signs are one family, marked at their four
  corners in one cyan (`ROLES.use`), and the bubble that names the key is framed in it; held off every field
  and every role by the palette test. **His blue after dusk** (left from order 18): the evening's water comes
  within 5 to 7 of his tunic; what tells him apart there is a warm rim drawn round him under every sky but
  the day's, tested 14.2 or more off every tinted field.

## Consequences
- A new event, or a new level's own, gets its answer in `render/feel.ts` and its sound in `VOICES` and
  `SOUND_OF`; the test holds every sound different and the near ones apart.
- The kit's synth has an opt-in `voice()`, a sound given as its parts; the front page's sounds are as they
  were. The kit's warning shimmer on a ledge holds still under reduced motion (the viking game alone uses it).
- `Events.dud`: a bounce off a boss that cannot be hurt just now. It reports; it changes nothing.

## Not chosen
- A hit-stop of the rules (a real freeze): it would make the page a different game from the tests, and every
  number the review keeps would stop meaning what it says.
- Answers drawn by each level: the same event would look different from level to level.
- Flash on every event: under reduced motion every flash is a still mark instead, and nothing blinks three
  times a second.

## Amended by order 39 (23 November 2026): a tell that only moves is a still mark with reduced motion
"With a still answer under reduced motion" was held for what just happened, not for what is about to. Order 38 found that the two
jumpers' tells were movements drawn only with motion (since order 23): the salmon's water breaking before it leaps and the track rat's
ballast stirring between the rails. With reduced motion the drawing held them still at nothing, so the players who asked for less motion
saw no tell at all before a thing that hurts. The planner decided, on Lars's behalf, as a fairness mend that is easy to undo: every tell
has a still form. With reduced motion the salmon's water is held broken at its fullest and the track rat's stones held kicked up (as at
one step of their stir), for every step of the tell and at no other, never blinking; without reduced motion nothing changed (the pictures
are byte-identical). The timing as the rules see it did not change (the sloppy player's run files are identical). Every other tell was
checked the same way (`apps/viking/tools/review/o39/after.md` has the table: each tell, what is seen with motion and without): each
already had a still form (a pose held, a warning lit and steady, the dashes of the paint joined, a still crack, a ring that stands).
Held by `render/reduced.test.ts` (every jumper's tell is one still mark at every step of it and at no other; shown to fail on the drawing
before and on a planted blink) and `render/feel.test.ts` (the throwers' wind-ups, the statues', guards' and swans' turns and the sledgers'
lean change their outline by 18 pixels or more with reduced motion too). The track rat's tell, three dark stones on the third rail's red
cover, is small with motion or without; making it larger would change the picture with motion, which this mend does not, and is left for
a later round.

## Amended by 0076 (14 December 2026, order 94): the shake decays along the blow

The camera's answer to a blow was a fixed offset held 6 steps. Since order 94 it is a shake that starts at the blow's amplitude (a stomp
2 art pixels, a hit 2, a landing from over three tiles 1, a troll's club or a boss's slam 3) and decays to nothing over 6 to 10 steps,
swinging back once, along the blow: the picture knocked down by a stomp, a long landing or a slam, away from what struck him by a hit.
Two at once never add past the larger; the bar and the pad never move; none with reduced motion, as before. See
[0076](0076-the-hero-in-motion.md).
