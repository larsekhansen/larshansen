# Order 87, before: the pad under the thumb

Branch `pad`, from `origin/main` 286e770 (order 86 merged). The pad as it was, measured from its code (`render/pad.ts`) and seen in
pictures taken as each phone takes them (`tools/shots.ts --phone=`), before anything was changed. The pictures are of origin/main's
build with one debug aid added to its debug file only (`?debug&touch&press=`, which shows controls pressed; nothing else differs).

## The targets, in CSS px

`padLayout` places every control from the safe area's edges (`EDGE` 12, `GAP` 10); a control's target is its box. No notch and an
iPhone's notch (upright 47 over, 34 under; on its side 47 each side and 21 under). Order 87 keeps every one of these boxes.

| Phone | Move pad | Jump | Dash | Slot (Go in, Sit, Shield, Duck) |
|---|---|---|---|---|
| iPhone 390 x 844 | 156 x 72 at 12, 760 | 88 x 88 at 290, 744 | 66 x 66 at 214, 742 | 70 x 66 at 12, 684 |
| iPhone (notch) 390 x 844 | 156 x 72 at 12, 726 | 88 x 88 at 290, 710 | 66 x 66 at 214, 708 | 70 x 66 at 12, 650 |
| Android 360 x 800 | 156 x 72 at 12, 716 | 88 x 88 at 260, 700 | 66 x 66 at 184, 698 | 70 x 66 at 12, 640 |
| Android (notch) 360 x 800 | 156 x 72 at 12, 682 | 88 x 88 at 260, 666 | 66 x 66 at 184, 664 | 70 x 66 at 12, 606 |
| Pixel 412 x 915 | 156 x 72 at 12, 831 | 88 x 88 at 312, 815 | 66 x 66 at 236, 813 | 70 x 66 at 12, 755 |
| Pixel (notch) 412 x 915 | 156 x 72 at 12, 797 | 88 x 88 at 312, 781 | 66 x 66 at 236, 779 | 70 x 66 at 12, 721 |
| iPhone side 844 x 390 | 136 x 72 at 12, 306 | 88 x 88 at 744, 290 | 66 x 66 at 668, 288 | 70 x 66 at 753, 214 |
| iPhone side (notch) 844 x 390 | 136 x 72 at 59, 285 | 88 x 88 at 697, 269 | 66 x 66 at 621, 267 | 70 x 66 at 706, 193 |
| Android side 800 x 360 | 136 x 72 at 12, 276 | 88 x 88 at 700, 260 | 66 x 66 at 624, 258 | 70 x 66 at 709, 184 |
| Android side (notch) 800 x 360 | 136 x 72 at 59, 255 | 88 x 88 at 653, 239 | 66 x 66 at 577, 237 | 70 x 66 at 662, 163 |
| Pixel side 915 x 412 | 136 x 72 at 12, 328 | 88 x 88 at 815, 312 | 66 x 66 at 739, 310 | 70 x 66 at 824, 236 |
| Pixel side (notch) 915 x 412 | 136 x 72 at 59, 307 | 88 x 88 at 768, 291 | 66 x 66 at 692, 289 | 70 x 66 at 777, 215 |

The smallest is the dash, 66 x 66 (Apple's 44 pt is 44 CSS px). The jump's and the dash's and the slot's look was a disc inside the
box (a jump of 88 drew a disc of 88, so its corners answered without being drawn).

## The rules, in numbers

- **The move pad** (G14): left of its middle is left, right of it is right, from the first touch; no middle where he stands. A finger
  presses only while it is inside the pad's box: 0 px of slack, so a thumb 1 px off the 72 px height lets go and he stops; back on it,
  he walks again. A finger that lands outside the box by any distance is not the pad's: the touch goes to the stage, where a tap walks
  him carefully to where it landed (order 22's walking to a click), so a left thumb that misses the pad's top by 5 px sends him back to
  the bottom left of the screen.
- **The buttons** (G16): a finger presses only the control it went down on, while inside it (0 px of slack). Dash sits left of the jump
  and 24 px higher on the same (right) thumb; a finger that slides from Dash onto Jump presses nothing (`pad.test.ts`, "a finger sliding
  off one button onto another does not press the other"): dash, then jump needs the thumb lifted and put down again. A thumb that rolls
  off Jump while he rises cuts the jump to 0.45 of its speed (`JUMP.cut`), as a lift does.
- **Verbs used together on one thumb** (the aspect map's measure, 0 best): Dash and Jump on the right thumb (dash, then jump; jump, then
  dash in the air); upright the slot over the move pad on the left thumb (walk, then go in; walk, then raise the shield).
- **Every finger its own** (held): a second finger never cancels the first; `pointerup`, `pointercancel` and `lostpointercapture` on
  the pad, blur, `pagehide`, a hidden page and a turn of the screen let go (`pad.test.ts`). A lifting that lands off the pad was not
  heard except through the browser's capture.
- **The gamepad** (G17): a pad pulled out mid-hold leaves what it held held until the page loses focus (`input.ts`: `if (!pad) return;`
  before it lets go of anything).
- **The help's words** (G17): chosen once at load, the pad's on a touch screen (`(pointer: coarse)`), the keys' otherwise; never switched.
- **The mirror** (G15): none; nothing can be moved, resized or mirrored.

## The look (#284)

The pictures (`~/.cache/claude-scratch-larshansen/o87/shots/before/<phone>/`, each `start`, `press-lj`, `press-rd`, `press-slot`,
`door`, `bench`, `shield`, `sledge`, `snow`, `night`, and in Norwegian `nb-start`, `nb-press-slot`, `nb-door`, `nb-bench`, `nb-shield`,
`nb-sledge`): every control a see-through dark grey (`rgba(24, 24, 30, 0.36)`) with a 1.5 px white edge at 60 %, the move pad's corners
rounded 22 px and the jump, the dash and the slot discs; smooth stroked chevrons for left and right; the words in the system's font,
15 px bold (the jump 17), white with a soft dark halo. Pressed (order 41): darker, a 3 px white ring inside the edge; the move pad's held
half its own rounded ring. Dimmed (nothing to do): 55 % and a dashed edge. Beside the bar and the cards of order 85 (a night-blue board,
square plates lit from the top left, pixel icons) it is the only part of a phone's screen still in the web's smooth style: round,
blurred and anti-aliased over a world drawn in whole pixels.
