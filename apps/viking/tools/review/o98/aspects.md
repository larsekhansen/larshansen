# Order 98: T1, P3 and P1, the implementer's reading

The aspect map's scores are the lead's (`docs/games/aspects/state.md`). This is the implementer's reading after order 98, with evidence;
the lead moves the scores. Nothing here has been tried by a person or measured on a phone.

| Aspect | Before (state.md) | After (proposed) | Why |
|---|---|---|---|
| T1 Performance, frame pacing & loading | 3 | 3 (no move) | The first script 1,348 bytes smaller and 833 fewer bytes before a mouse's first frame; no number from a phone, which is T1's gap (G51) |
| P3 Movement & physics feel | 3 | 3 (no move) | A fall that was the game's fault is gone (a dash onto a bobbing raft); the gaps P3 is scored on (apex ease, two gravities, never tuned by a person) are untouched |
| P1 Controls and input | 3.5 (order 97, proposed) | 3.5 (no move) | Three loose ends of order 97 closed; nothing a thumb has tried |

## T1 Performance, frame pacing & loading

- **T1.4 (loading)**: the first script 59,689 to 58,341 bytes by GNU gzip (`after.md` §2); what a page with a mouse fetches before its
  first frame (the first script, the map's look, feel's file, the stylesheet) 179,878 to 179,045 bytes; on a touch screen with the pad's
  file 185,767 to 185,071. The same requests before the first frame (`after.md` §4). The maze's glue is fetched with the maze (1,112
  bytes), as he walks in, alongside files the mound already waited for.
- **Frame time** at the heaviest places, origin/main's build and the branch's in turn, twice, upright and on its side: `after.md` §4
  (within the order's 2 %, or not, is said there). The Pi's software renderer, not a phone.
- Not moved: G51 (no phone measured), G52 (nothing lowers its cost on a weak phone) stand. A smaller first script is worth little on
  a phone's mobile data next to 104 kB of feel's file, which every first scene waits for.

## P3 Movement & physics feel

- **A dash onto moving ground** (#341): before, a fifth to two fifths of the dashes onto Langkaia's bobbing and drifting rafts ended
  in the water, both bodies, where his feet ended a pixel or two inside the raft's top (`before.md` §2); now none, at every phase,
  standing within 1 to 3 steps (`rules.test.ts`, "order 98"; `o98/work/raft-after.txt`). It is the dash's end only: a dash flies level
  and rides nothing (ADR 0074), so a raft that rises 3 px or more into him is still the raft's side, not its top.
- The classic body's jump kept through a dash on a bobbing raft now comes the step after (before: never); order 97 had given the snappy
  body this alone.
- Not moved: G05 to G09 as the lead last wrote them. Whether settling 2 px reads as a snap up onto the raft is for a person
  (`for-lars.md`, order 98, 1).

## P1 Controls and input

- **P1.4 Gamepad support**: a button held through a blur is held again when the window comes back (the kit's opt-in `forgetPad`;
  `input.test.ts`), not lost until pressed again. Small: a blur with a pad held is rare.
- **P1.5 Customisation**: the mirrored pad can be turned from the pause, mid-level, not only on the map (`#finish-walk`).
- **P1.1 Consistency of prompts**: every word naming a control follows the last thing played with, not the screen (the shield's, the
  hints, a sign's touch lines, the pole's line), as the help line has since order 97.
- On its side the map's two controls are held clear of the boards by a test, and the walk's moved beside the body's where the camera's
  lift had put the stations' boards under it (`kart.test.ts`, "order 98").
