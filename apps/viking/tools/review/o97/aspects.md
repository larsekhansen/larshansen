# Order 97: P1, the implementer's score

The aspect map's P1 (controls and input) stood at 3 of 5 after order 87 (`docs/games/aspects/state.md`, the lead's, 13 December).
This is the implementer's reading after order 97, sub-aspect by sub-aspect, with evidence; the lead moves the scores. Nothing here has
been tried by a thumb: every number is a synthetic thumb in Bun (`render/pad.test.ts`) or a stepped run (`game/rules.test.ts`), and
the pictures are headless Firefox stills (`after.md`).

| Sub-aspect | Before (my reading of state.md) | After (proposed) | Why |
|---|---|---|---|
| P1.1 Control scheme and mapping | 3 | 3.5 | Go in on one line; the shield tapped in the air kept as the dash is; a jump through a dash the same on any ground |
| P1.4 Gamepad support | 2.5 | 3 | Release on unplug (order 87) and prompts that follow the device in use; no pad glyphs |
| P1.5 Customisation and remapping | 1 | 2 | A mirrored pad, remembered; no move, resize or key rebinding |
| P1.8 Thumb anchoring and drift | 3 | 4 | The middle follows the thumb: a short slide turns him from any drift; slack stated and tested |

P1 as a whole: 3 to **3.5** proposed (target 4). The weight of P1's gap was G14 (impact 3) and the turn after a drift; both now have
a rule, a number and a test, but only a thumb can say whether 35 px is the right slide.

## P1.1 Control scheme and mapping

- **P1.1-1 (must) met**, as before: one small set per device; the gamepad's mapping now named in its own words (`game/gamepad.ts`).
- **P1.1-2 (should) met**: the slot says Go in, Sit, Shield or Duck, dimmed when idle (order 87). Since order 97 "Go in" and "Gå inn"
  stand on one line at 2 px a cell in the same 70 x 66 slot (`pad.test.ts`, "Go in and Gå inn on one line", every phone and pixel
  ratio); before, a stack of two lines at 3 px, 63 px tall (`o97/before.md` §2).
- **P1.1-3 (must) unknown, as before** (dash and jump share the right thumb; order 87's slide answers it in code).
- New consistency: a shield pressed in the air is kept for the jump's keep as a dash is (order 78's window), on the snappy body
  (`rules.test.ts`, "order 97": comes up for 12 steps on landing for a tap 2 to 8 steps before; nothing for 10; any walk, jump or dash
  drops it in that step). A jump pressed in a dash is made the step after it ends on a raft going across and a bobbing one as on the
  quay (1 step on all three; before 1, 2 and never). Evidence: `o97/after.md` §3 and §4, the cancel table's new rows.

## P1.4 Gamepad support

- **P1.4-1 (should) met**, as before (standard mapping polled each step).
- **P1.4-2 (should) met** since order 87 (`pollPad` lets go of what the pad held when no pad is found; `pixelkit/src/input.test.ts`).
  Not mended here: a window blur clears `held` but not the kit's record of what the pad held, so a pad button held through a blur
  is not held again until it is let go and pressed (`input.ts`, `clear`; the kit's changes must be opt-in; found, not fixed).
- **P1.4-3 (nice) absent**: words, not glyphs ("A", "B or RB", the stick or the cross).
- **P1.7-2 (should; the prompts) met for the help line**: its words follow the kind of the press a step took (`stepped` in
  `render/light.ts`), keys, the pad or a gamepad, switched live and shown for five seconds (`game/gamepad.test.ts`). Not for the
  other words a touch screen gets (the shield's given card, a door's hint, a sign's `touch` lines): those follow the screen.

## P1.5 Customisation and remapping

- **P1.5-2 (should) partly met**: mirrored (the map's "Walk: left thumb / right thumb", remembered, `?walk=right`), upright and on its
  side, each control turned over the safe width's middle with its size and edge distance kept (`pad.test.ts`, "the pad mirrored",
  every screen, a notch either side on its side; the thumb's rules the same mirrored). Not moved, not resized.
- **P1.5-1 (should) absent**: no key rebinding.
- **P1.5-3 (nice) met** since order 71 (the map's Feel: snappy or classic).

## P1.8 Thumb anchoring and drift

- **P1.8-1 (should) met in a form of its own**: not a floating origin (the first touch reads the drawn middle, so a press is taken in
  its step), but the middle follows the thumb from there, at most 24 px behind. From any drift (0, 30, 60, 127 px past the pad's end)
  a slide back of 14 px stands him and 35 turns him, upright and on its side, on six phones (`pad.test.ts`); before, 68 to 195 to
  stand and 88 to 215 to turn upright (148 from 60 px past, #297's number). A resting thumb shaken by up to the band for 400 moves, 40
  times on each phone, never turns him both ways; 200 random paths never turn him within 20 px of the last turn.
- **P1.8-2 (should) met**: the slack (128 px), the catch (24), the band (10 either side) and now the trail (24) are stated in
  `DESIGN.md` rule 15 and tested.
- **Unknown without a person**: whether 35 px is a short slide to a real thumb at speed, or too short for one that rolls; `for-lars.md`
  asks it, with `&trail=40` and `&trail=16` beside the new one and `&thumb=0` for the old.
