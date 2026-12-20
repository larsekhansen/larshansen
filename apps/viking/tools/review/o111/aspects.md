# Order 111: the aspects it touches

The builder's reading, for the lead, who moves the scores (`docs/games/aspects/` is not this order's to change).

## T3 Save, session & continuity: 3 now; 4 proposed

**What changed.** G81 (T3.2: a killed tab or a closed page mid-level loses the level so far) is closed for every level and the encore
(ADR 0093; `o111/after.md`):

- **T3.2-1** (must; met before: the address names the level): now also from the game's own address, which an app on the home screen
  opens: with a kept run it goes on to that level (`real.ts` case 2: `/viking/` opened Akerselva at its third flag). Before, the line
  map (`before.md`).
- **T3.2-2** (should; was not met): **met.** A reload within the hour brings back the last flag or bench, the hearts, lives, the clock
  to the step, the skilling and enemies taken and beaten, the bracteate, the shield, help, and a boss as a lost life leaves it
  (`game/back.test.ts`; `real.ts` case 1: Akerselva's second flag, 2 of 3 hearts, 2 lives, 0:45.0, under the pause card).
- **T3.3-2** (should: stopping at any moment costs a small, stated amount): now the way back from the last flag or bench, and nothing
  else; the pause card states where he is, the end card that the time away is not counted.
- **T3.1-1** (must; met): the run is written at the moment it changes (a flag, a bench, a heart, a skilling, a boss's turn) and as the
  page goes, not only on exit.
- **T3.1-2** (must; met): refused storage, a broken or old run, a run from a level since changed: today's start, never an error
  (`back.test.ts`, "forgiving"; `real.ts` cases 3 to 7).
- **T3.1-4** (nice): the kept run is 400 to 500 bytes (Akerselva at its second flag, `real.ts`'s written run), beside the progress's.
- **T3.5-1, T3.5-2** (must, should): the run carries its own version mark (`v: 1`), the progress's is untouched (version 2, read as
  before, tested again in `back.test.ts`).

**Still missing.** G82 (T3.4-2, nice): no way to reset progress on purpose. A kept run is not seen on the map (it is the newest thing
he did, and the game's own address goes straight to it). Nothing is checked on a real phone (the home screen's kill and relaunch are
Lars's to try: `for-lars.md`, "Where you were").

**Proposed: 4 of 5** (the target), confidence medium until a phone has tried it: the one real flaw the state names is gone, every must
and should of T3.1, T3.2, T3.3 and T3.5 is met, and the save stays forgiving and small.

## S3 Failure and its cost: unchanged

A reload's cost does touch failure, and the order's rule is that it never undoes one: a lost heart and a lost life stay lost, a fall in
the air costs what landing would, a Game over keeps nothing (`back.test.ts`, "a reload is never better than playing on"). Nothing about
failing in play changed, so S3's score has no new evidence either way. One loophole stays as it was before this order: a reload outside
a level (on the map), or of another level's address, starts a new visit with three lives (ADR 0012, ADR 0093's consequences).
