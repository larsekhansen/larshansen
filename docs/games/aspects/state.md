# The state of the game, aspect by aspect

Scores 0 to 5 (0 absent, 1 rudimentary, 2 functional, 3 solid, 4 excellent, 5 the reference). Priority = weight x (target - final score).

## Summary

| # | Aspect | Weight | Target | Score | Confidence | Priority |
|---|---|---|---|---|---|---|
| 1 | W3 Tone, humour & writing | 3 | 5 | 3 | medium | 6 |
| 2 | Q3 Playtesting & iteration (meta) | 2 | 4 | 1.5 | high | 5 |
| 3 | A1 Music & score | 3 | 5 | 3.5 | low | 4.5 |
| 4 | W1 Narrative & characters | 3 | 5 | 3.5 | medium | 4.5 |
| 5 | P2 Responsiveness & latency | 3 | 5 | 4 | medium | 3 |
| 6 | P3 Movement & physics feel | 3 | 4 | 3 | low | 3 |
| 7 | S2 Level design & spaces | 3 | 4 | 3 | low | 3 |
| 8 | V1 Art direction & visual identity | 3 | 5 | 4 | medium | 3 |
| 9 | V5 Depth, parallax & layering | 3 | 5 | 4 | medium | 3 |
| 10 | P4 Combat, enemies & bosses | 2 | 4 | 3 | medium | 2 |
| 11 | S4 Pacing, novelty & volume across the game | 2 | 4 | 3 | low | 2 |
| 12 | A2 Sound effects, ambience & voice | 3 | 4 | 3.5 | low | 1.5 |
| 13 | A3 Mix & audio implementation | 3 | 4 | 3.5 | medium | 1.5 |
| 14 | P1 Controls & input | 3 | 4 | 3.5 | medium | 1.5 |
| 15 | P5 Feedback & juice | 3 | 4 | 3.5 | low | 1.5 |
| 16 | P6 Camera & framing | 3 | 4 | 3.5 | medium | 1.5 |
| 17 | S3 Challenge, difficulty & failure | 3 | 4 | 3.5 | low | 1.5 |
| 18 | T1 Performance, frame pacing & loading | 3 | 4 | 3.5 | low | 1.5 |
| 19 | V4 Readability & visual hierarchy | 3 | 4 | 3.5 | medium | 1.5 |
| 20 | V6 Animation & effects | 3 | 4 | 3.5 | low | 1.5 |
| 21 | Q2 Player experience | 1 | 4 | 2.5 | low | 1.5 |
| 22 | I1 HUD, text & legibility | 2 | 4 | 3.5 | medium | 1 |
| 23 | Q1 Vision, coherence & identity | 2 | 4 | 3.5 | medium | 1 |
| 24 | S1 Core mechanics & systems | 2 | 4 | 3.5 | low | 1 |
| 25 | S5 Onboarding & teaching | 2 | 4 | 3.5 | low | 1 |
| 26 | T2 Platform & device integration | 2 | 4 | 3.5 | medium | 1 |
| 27 | T4 Robustness, bugs & QA | 2 | 4 | 3.5 | medium | 1 |
| 28 | V3 Colour, light & atmosphere | 2 | 4 | 3.5 | medium | 1 |
| 29 | W2 World, setting & sense of place | 2 | 4 | 3.5 | medium | 1 |
| 30 | S7 Social & shared play | 1 | 2 | 1 | high | 1 |
| 31 | V2 Pixel art & rendering craft | 3 | 4 | 4 | medium | 0 |
| 32 | I2 Menus, screens & flow | 2 | 4 | 4 | medium | 0 |
| 33 | S6 Progression, reward & replay | 2 | 3 | 3 | medium | 0 |
| 34 | T3 Save, session & continuity | 2 | 4 | 4 | high | 0 |
| 35 | X1 Accessibility & options | 1 | 3 | 3.5 | high | 0 |
| 36 | X2 Localisation & culturalisation | 1 | 3 | 3.5 | medium | 0 |

## P1 Controls & input: 3.5 of 5 (target 4, weight 3, confidence medium)

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.5.** The arrows, Enter and Space work on every card with a choice (`apps/viking/tools/review/o156/after.md`). Nothing in the hand is new, and the keys were pressed in a headless browser only.

**Held after order 118 (the lead, 22 December 2026): 3.5; P1.9's sub-score 2 to 2.5.** Since order 118 (ADR 0098): no idle screen draws at the display's rate (order 90's rest: cards and the map 15 a second, the pause and its settings 1; measured), no page text under 12 CSS px, nothing flashes over WCAG 2.3.1's limit, and the hurt blink (6 a second) passes by its area. Not 3: nobody has held the game for half an hour on a phone; the fixed pad, the held shield and the heat are untested by a hand. P1 stays 3.5 (G14 to G17 carry its weight).

**Held after order 98 (the lead, 15 December 2026): 3.5.** Since order 98: the choice of thumb on the pause card as well as the map; the kit's record of a gamepad cleared on a window's blur (viking page only); the shield's words, the hints and the signs' touch lines follow the device last used; on a phone on its side Walk beside Feel on the map, kept off the boards by a test. Held: loose ends of order 97 closed, nothing a thumb has tried; the mirrored pad's walk fails at three levels on its side, as on origin/main (filed).

**Moved after order 97 (the lead, 15 December 2026): 3 to 3.5.** Since order 97 (ADR 0079, amending 0069 and 0074): the move pad's middle trails the thumb by at most 24 px, so from any drift (0 to 127 px past the pad's end) he stands after a 14 px slide back and turns after 35, where it was 68 to 195 and 88 to 215; a trembling thumb never turns him both ways (held by `render/pad.test.ts`); "Go in" and "Gå inn" on one line in the same slot; a shield tapped in the air kept and raised on landing for its least time, and a jump pressed in a dash fired on moving ground in the step the dash ends (both snappy only, rows in the cancel table); the help line's words follow the last device a step was pressed with (keys, touch or a gamepad), live; a mirrored layout on the map (pad right, buttons left), remembered; on a phone on its side the bar keeps the clock, hearts and skilling over a level's card. Not 4: nobody has felt any of it with a thumb (TRAIL 24 and the shield's 12 steps are chosen on paper), the mirrored layout is not on the pause card, there is no resize or key rebinding, and a dash that ends a pixel inside a bobbing raft still falls through it.

**Moved after order 87 (the lead, 13 December 2026): 2.5 to 3.** Since order 87 (ADR 0069): the move pad keeps a thumb that drifts up to 128 px off it and takes one that lands within 24 px of it, with a 20 px middle where he stands, so a thumb that drifts at speed no longer lets go; a button keeps its thumb within 32 px; Dash and Jump slide into each other on one thumb (16 px in), and nothing else slides, so a graze presses nothing; a gamepad pulled out lets go of what it held. 44 pad tests hold the slack, the dead zone, the catch, the slide, two thumbs and every release path. The pad is drawn in the game's own hand. Not more: no thumb has used it at speed, there is no mirror for the left-handed, and help's words do not follow the device.

Red team: lower (3 to 2.5). Positive half met (56 px targets, clean multi-touch release). But the move pad is fixed, 72 px tall, and lets go when a thumb drifts; dash and jump share one thumb; nothing moves or resizes. Touch platformers people praise float or move their controls. Players notice drop-outs at speed.
Decision: 2.5. RED: a fixed 72 px move pad that lets go when the thumb drifts, dash and jump on one thumb, nothing moves or resizes (pad.ts:39,157-190); the 3-anchor's "few flaws noticed" is not shown. Taken.

**Score 3 (target 4), confidence medium** (the robustness half is code and synthetic tests; no thumb has used the pad at speed).

**What is there.** One small, consistent set of actions on every device: keys (arrows or WASD; Space, Z or K to jump; Shift or X to dash), a standard-mapping gamepad polled each step, and a touch pad of four controls (`packages/pixelkit/src/input.ts:27-45`; `apps/viking/src/render/pad.ts:38-62`). Every touch target is at least 56 CSS px (move pad 156 x 72, jump 88 x 88, dash 66 x 66: `pad.ts:38`), above Apple's 44 pt. Each finger is tracked by its pointer id, so a second finger never cancels the first (`pad.ts:86-100`). The pad answers `pointerdown` with `preventDefault` and pointer capture; `pointerup`, `pointercancel` and `lostpointercapture` release; blur, `orientationchange`, `pagehide`, a hidden page and a rotation clear every finger (`pad.ts:156-189`). `touch-action: none` on the pad and the stage (`apps/viking/src/styles.css:788,983`). The context slot (Go in / Sit / Shield / Duck) is dimmed, never removed. On touch the help line speaks the pad's words, never key names. This half is careful work.

**What is missing.** Adaptability. The pad is fixed: `padLayout` places every control from the safe-area edges by a formula with no player input (`pad.ts:50-62`); no floating or recentring move control; no move, resize or mirror for the left-handed; no key rebinding. A thumb that drifts off the 72 px tall move pad lets go, because a finger presses only while it is inside the control it went down on (`pad.ts:93-94`, `presses()`), with no slack. The dash sits left of and above the jump on the same thumb (`pad.ts:57`), so dash-then-jump makes the right thumb leave jump, and releasing jump while rising cuts the jump to 0.45. A gamepad pulled mid-hold leaves its held actions stuck until blur (`input.ts:58-59`: `if (!pad) return;` before releasing). No gamepad glyphs; the touch or key prompt set is chosen once at load by `(pointer: coarse)` and not switched live.

**Unknown without a person.** How often a thumb slides off the move pad at speed; whether dash-then-jump on one thumb hurts; comfort over twenty minutes on a small and a large phone.

**Checklist (must items).** P1.1-1 met. P1.1-3 unknown (the layout is confirmed: dash and jump on the right thumb). P1.2-2 met (repeat ignored, Space left to focused buttons: `input.ts:77-85`). P1.3-1 met (verified `SIZE`). P1.3-2 met. P1.3-3 met. P1.3-4 met. P1.3-5 partly (fixed; no slack; confirmed). P1.6-1 met (verified). P1.6-2 met (verified). P1.7-1 met. P1.8-1 absent; P1.8-2 absent (no slack exists to state).

**Gaps.**
- **G14** (P1.8; impact 3, effort M): The move pad is fixed and a thumb that drifts off its 72 px height lets go; no floating or recentring origin, no slack.
- **G15** (P1.5; impact 1, effort M): No mirror, move or resize of the touch controls and no key rebinding.
- **G16** (P1.1; impact 2, effort S): Dash and jump share the right thumb, so dash-then-jump lifts the thumb off jump.
- **G17** (P1.4; impact 1, effort S): A gamepad pulled mid-hold leaves held actions stuck; no pad prompts; prompt set not switched live.

**P1.9 Comfort over a session (added after the red team). Sub-score 2, confidence low.** Nobody has held the game for 10 to 30 minutes, so this is what the code implies. There: large targets (56 CSS px and up); a see-through pad; the game draws nothing that flashes over a large area under reduced motion. Strain points: the move pad is fixed and lets go when the thumb drifts off its 72 px height (`apps/viking/src/render/pad.ts:38,93-94`), so the left thumb must hold still for a whole level. Both thumbs are held in the bottom corners. The shield is a held stance. There is no pause to rest (I2.4). Idle screens (cards, the map) draw at the full display rate (`packages/pixelkit/src/scene.ts:423-432`), which costs battery and heat. The hurt blink is about 6 Hz. Some page text is 11 CSS px (`apps/viking/src/styles.css:168,1054`). **Parent:** P1 stays 3; its anchors do not name comfort, and the added line asks for low confidence without a person.
- **G100** (P1.9; impact 2, effort S): Comfort over a session is unknown, and the code has strain points: a fixed pad that needs a steady thumb, a held shield, no pause, full-rate drawing on idle screens, a 6 Hz blink, 11 px text.

## P2 Responsiveness & latency: 4 of 5 (target 5, weight 3, confidence medium)

**Held after order 125 (the lead, 24 December 2026): 4.** A press made in a frame that held was answered up to a quarter of a second late on the Pi; along the routes that is 25 ms at most now, but for the browser's own clearing up. No phone measured.

**Moved after order 92 (the lead, 14 December 2026): 3.5 to 4.** Since order 92 (ADR 0074, amending 0024): a written cancel table of every state that holds him or a press, 23 rows in DESIGN.md, held to the code both ways by `game/locks.test.ts`; the snappy shield a stance he can leave (a jump or a dash drops it in the step pressed, a turn while up in 3 steps, not 6); a press ends the arrival from the front page at once and a key or a tap the rune's flight after a 12-step beat; the viking page's door walk 24 steps, not 44, the next place fetched at the press (station to level, press to control, 932 to 606 ms); the step that took a press drawn whole in the next frame, a lead easing back to the blend over 6 steps, clamped (a walk start, jump or dash in the first frame 100 % at 60, 90 and 120 Hz, from 29 to 92 %); press to draw on "How it ran". With order 78's buffers, all of the 3-anchor's four lacks but one are answered. Not 5: touch-to-light latency has not been measured on a phone with a camera (G03), and nobody has felt it.

**Moved after order 78 (the lead, 11 December 2026): 3 to 3.5.** A dash pressed early is kept as long as a jump is (6 steps classic, 8 snappy), a jump pressed in a dash fires when the dash ends and in its last 3 steps cancels it; both bodies, held by `rules.test.ts` (order 78). Nothing measured on a phone.

Red team: uphold (3 to 3). Fixed step, latched input and a jump buffer are verified in code; dash and shield unbuffered is a flaw few notice. Confidence should be low, not medium: no touch-to-light number exists, and target 5 makes it rank 3 on structure alone. The work is measuring (G03), not building.

**Score 3 (target 5), confidence medium.**

**What is there.** The loop is the textbook one. Physics runs at a fixed 60 steps a second from an accumulator; a frame's elapsed time is clamped to 100 ms and at most 5 steps run per frame, after which the carry is dropped, so a long frame slows the game rather than spiralling (`packages/pixelkit/src/loop.ts:10-24`; the frame glue is `createLoop` in `packages/pixelkit/src/scene.ts:423-432`, not `loop.ts:131-147` as phase 1 cited). Presses are latched: a keydown adds the action to a `started` set that a step reads and clears, so a tap released between two steps still counts (`packages/pixelkit/src/input.ts:46-52,77-85`). Keys held when the page loses focus are cleared on blur, pageshow and hide (`input.ts:92-94`). The jump is buffered (8 steps in the snappy body, 6 in the classic: `packages/pixelkit/src/snappy.ts:18`, `config.ts:25`). The touch pad acts on pointerdown (verified under P1).

**What is missing.** Only the jump is buffered: the dash is taken only if pressed on a step where every condition holds (`apps/viking/src/game/play.ts:636`: `intent.dash && !p.dash && !p.dashSpent && ... p.t - p.dashEnded >= DASH_REST`), so a dash pressed a step early in its rest is lost. During a dash `stepBody` is not run at all (`play.ts:644-653`), so a jump pressed in the dash's 8 steps is neither taken nor buffered, and a jump cannot cancel a dash. There is no written cancel table (grep for "cancel" in `play.ts`: none). The hero is drawn blended between the last two steps (`apps/viking/src/main.ts:1745`: `blend(shown, p.body, before, a)`), so what is shown trails the newest state by up to one step (0 to 16.7 ms, computed). Touch-to-light latency has never been measured on any phone.

**Unknown without a person.** Whether control feels instant; end-to-end latency on a phone (needs a 240 fps camera); arcs on a 90 or 120 Hz screen (the code implies they are identical: the step clock is independent of refresh).

**Checklist (must items).**
- P2.1-1 met: one step from latched press to changed body (verified the latch and the step order; the o72 hand table is the measurement).
- P2.2-1 met: each step polls the pad, then reads keys and touch, then steps the rules (`main.ts:1730-1736`).
- P2.2-2 met: fixed step with accumulator; drawing gets alpha (`loop.ts:10-24`; `scene.ts:423-432`). Citation corrected.
- P2.2-3 met: `started` set (`input.ts:84`), cleared at step end.
- P2.3-1 partly: designed locks exist and are listed in o72/hand.md (door walk 44, arrival 70, rune flight 50 steps); a 50 to 70 step lock is long by a platformer's standard (Celeste's door and respawn locks are shorter), and the shield raise freezes him for 6 steps.
- P2.4-1 met: buffer 8 / 6 steps.
- P2.5-1 unknown: code implies identical arcs at any refresh; never run on a high-refresh screen.
- P2.6-1 met (see P1). P2.6-2 met (see P1).
- Changed: P2.6-3 stays partly, but sharper: the synth unlocks only on `keydown` and `pointerdown` (`packages/pixelkit/src/sfx.ts:83`). On a phone a touch's pointerdown is not a user-activation event in the HTML standard (pointerup and touchend are), so the context is likely created suspended and resumes only on a later press: the first press's sound is probably lost on every touch device. Unverified on a device.

**Gaps.**
- **G01** (P2.4; impact 2, effort S): Only the jump is buffered; a dash or shield pressed a step early, and a jump pressed during a dash, are dropped.
- **G02** (P2.3; impact 2, effort M): No cancel table: a jump cannot cancel a dash, the shield raise freezes him, and door/arrival locks run 44 to 70 steps.
- **G03** (P2.1; impact 2, effort S): Touch-to-light latency has never been measured on a phone, nor arcs on a 120 Hz screen.
- **G04** (P2.1; impact 1, effort S): The hero is drawn blended between the last two steps, so a press shows up to one step late.

## P3 Movement & physics feel: 3 of 5 (target 4, weight 3, confidence low)

**Held on 30 December 2026 (the lead, after order 148, PR #510): 3.** The fault this was held down by is gone: a jump keeps the speed of what it left, in every level, both bodies. Straight up off everything that goes sideways he used to come down beside it 250 times of 425, and now never (`apps/viking/tools/review/o148/after.md`). 3.5 as soon as a thumb says that it feels like his own. Lars said yes to it, but not whether he had played it, and forward off a ferry he now goes up to half as far again.

**Held on 29 December 2026 (the lead, after order 144, PR #500): 3.** A jump that keeps the speed of what it left exists now, but only behind an address (ADR 0123): straight up from the ferry he comes back to where he stood 564 times of 564, against 196 (`apps/viking/tools/review/o144/after.md`). The live game is as it was. The builder proposes 3.5 after a yes, if a thumb agrees, and the lead does too.

**Held after order 98 (the lead, 15 December 2026): 3.** Since order 98: a dash that ends with his feet a pixel or two inside a bobbing raft settles him onto it, both bodies (before, a fifth to two fifths of the bob's phases let him fall through Langkaia's rafts); held by `rules.test.ts` at every phase. Held: a fall that was the game's fault is gone, but the gaps P3 is scored on (the jump's top, two gravities, tuning by a person) are untouched.

**Moved after order 89 (the lead, 14 December 2026): 2.5 to 3.** Since order 89 (ADR 0071), in the snappy body: a head bump within 4 px of a ceiling's corner slides round it, a level dash goes over or under a corner of 4 px or less, and a fall within 3 px under a ledge he moves toward stands him on it, bounded by his own peak and by hazards (tested both ways); half gravity near the top of a held jump (27 to 32 steps in the air); every flight the world throws him into on his clock, the same arcs in space within 0.56 px. The red team's three faults (no corner correction, no apex ease, two gravities) are mended; G08 was done by order 78 (a jump pressed in a dash is kept, `KEEP` in `play.ts`). Not more: nobody has tuned either body by hand (G09), and a running jump is 10 px longer, which a hand may overshoot.

Red team: lower (3 to 2.5). No corner correction (a jump that clips a ceiling corner by one pixel stops), no apex ease, two gravities, never tuned by a person, default body swapped without side-by-side play. The owner says it does not feel polished. Few-flaws-noticed is not shown.
Decision: 2.5. RED: no corner correction, no apex ease, never tuned by a person, the default body changed without side-by-side play (snappy.ts). Taken.

**Score 3 (target 4), confidence low.**

**What is there.** The snappy body (the default, ADR 0059) is the classic body with time run 1.25 times faster and the keys answered sharply: a full run (2.0 px a step, 120 px/s) in 2 steps, a stop in 2, a turn in 3, a turn in the air in 6 (`packages/pixelkit/src/snappy.ts:7-20`). Releasing jump while rising keeps 0.45 of the speed, so the hop is variable (`config.ts:21`; `physics.ts:171-173`). Fall gravity is 1.6 times rise and capped at 6.9 px a step (`config.ts:19-22` times K squared and K). Air steering is half of ground (Celeste's is 0.65). Coyote time is 10 steps (0.167 s, longer than Celeste's 0.1 s: `config.ts:24`); the buffer 8 steps. Collision is per axis against 16 px tiles with no step above 6.9 px, so no tunnelling (`physics.ts:288-370`). Ramps, one-way ledges, carriers, ice, belts and zones are handled. A hit gives 90 steps of safety and a fall while blinking costs no second heart (ADR 0018). In proportion to the hero, the run is about 12 body widths a second, near Celeste's 11.

**What is missing.** No apex ease: gravity is one rule, `b.vy + (b.vy < 0 ? gravityUp : gravityDown)` (`physics.ts:196`), with no change near the top; the game's own research note recorded that Celeste hangs and this game does not, and kept it (ADR 0003). No corner correction or ledge help: a head bump zeroes the rise (`physics.ts:320-346`); grep for corner, nudge or ledge snap in `physics.ts` finds nothing. The dash cannot chain into or be cancelled by a jump (`play.ts:644-653`). Two gravities govern his flights: his own jump uses the snappy numbers, every thrown flight (cannon, sheep, stomp bounce, knockback) the slower classic ones (`physics.ts:194-196`: `fly.jump`; o74/walk.md:171). Ground speed is on or off (no grading), normal for the genre. No wall moves; the skill ceiling is variable jump, dash, shield and a gifted double jump.

**Unknown without a person.** Whether either body feels good; whether the snappy body's turn in 3 steps feels twitchy on a touch pad; whether the classic-gravity bounce after a stomp feels like a different character. The default was switched to snappy on 7 December without anyone playing both side by side.

**Checklist (must items).** P3.1-1 met (verified `snappy.ts:13-20`). P3.2-1 met. P3.2-2 met (gravity 0.406 up, 0.656 down, ratio 1.6; cap 6.875). P3.3-1 met (air 0.7 against ground 1.4). P3.5-1 met (10 steps both bodies: snappy spreads `JUMP` and keeps `coyoteSteps`). P3.5-2 met. P3.5-5 met (cited lines not re-opened; consistent with ADR 0018). P3.6-1 met. Others changed: none; P3.8-1 (lift onto a ledge a pixel or two short) is **absent** (no such code in `physics.ts`); P3.8-2 (pickup and goal areas larger than drawn) not checked.

**Gaps.**
- **G05** (P3.8; impact 2, effort S): No corner correction on head bumps or dashes and no ledge help; a jump that clips a corner by one pixel just stops.
- **G06** (P3.2; impact 2, effort S): No apex ease: the arc has no hang to aim a landing, which the game's own research named and kept.
- **G07** (P3.3; impact 2, effort M): Two gravities: his jumps are snappy, every thrown flight (stomp bounce, cannon, knockback) classic and slower.
- **G08** (P3.4; impact 1, effort S): The dash cannot chain into a jump and swallows a jump pressed during it. **Done by order 78** (a jump pressed in a dash is kept and made when it ends, or cancels its last 3 steps: `KEEP`, `DASH_CANCEL` in `play.ts`; #178 closed); marked by the lead after order 89.
- **G09** (P3; impact 3, effort S): Neither body has been tuned by a person; the default changed without a side-by-side play.

## P4 Combat, enemies & bosses: 3 of 5 (target 4, weight 2, confidence medium)

**Held on 31 December 2026 (the lead, after order 149, PR #514): 3.** Four kinds of enemy do something because of him, in two levels of seventeen, and the troll and the plough each do a new thing in their last round (`apps/viking/tools/review/o149/after.md`). The two halves of what brought this down on 25 December are begun. Fifteen levels are as they were and nobody has played it, so the score stands; 3.5 if it makes Lars smile.

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.** All the game's enemies have seen him now, and the archers show who shoots next and where no arrow comes. No rule is touched: what they show is new and what they do is not (#448).

**Held on 25 December 2026 (the lead, after order 132, PR #464): 3.** 128 of 182 enemies look at him, start, flinch and are pleased (ADR 0111) (`apps/viking/tools/review/o132/after.md`), so half of what brought it down on 25 December, enemies that never notice him, is answered to the eye. The other half stands: what one does in a fight is what it was. That needs Lars's word (#448).

**Moved on 25 December 2026 (the lead, from the independent look of 24 December): 3.5 to 3.** An independent look ([`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): orders 80 to 99 made the fights look, sound and hurt fairer, and what one does in them is what it was. Checked by the lead in the code: `walk` and `fly` (`src/game/enemies.ts`) never read where he is, every ordinary wind-up is the same 60 steps, the stomp is the only attack, and the troll (`troll.ts`) and the plough (`plough.ts`) repeat one attack a little faster each round. What would raise it needs Lars's word (#448).

**Moved after order 99 (the lead, 15 December 2026): 3 to 3.5.** Since order 99 (ADR 0081): his hurt area is his body less 1 px each side and 2 at the top (8 x 12 inside 10 x 14), so P4.2-1 is met; his stomp, his ground and the shield's answer to an enemy are still his body, and Vigelandsparken's statues his whole body. Counted over 6,120 scripted runs against order 98's: about a tenth fewer hits a run with each body, clears held; only Holmenkollen, the level that hurt least, falls by more than a third. The order's 6 x 11 was measured too and was too kind (more than a third fewer hits at seven levels and bodies). Each boss now answers a blow (struck, a flash in its own colours, a shake, a stagger) and has an end of its own. Not 4: the stomp is still the only verb, the tells are uniform, a boss's touch meets the shield 1 px later than an enemy's, and nobody has judged the fights fair on a phone.

**Moved after order 83 (the lead, 13 December 2026): 2.5 to 3.** Since order 83, with order 80's boss layers, G57's three parts are closed: each boss's first waking in a visit is a held second (the sound falls to silence, the headliner's chord, its name on a plate, the camera on its arena), then its music. Kept quick to retry: after a lost life no plate and no hold. Confidence stays low: spectacle is a person's word, and one attack and uniform tells still hold the rest of P4 down.

Red team: lower (3 to 2.5). Five roles and tested tells are good design. But the hero's hurt area is his whole body (an edge pixel hurts), the stomp is the only verb, and bosses have no framing, no music and no name; at the snapshot they move on enemy machinery (order 77 not merged). Silksong's strongest ground.
Decision: 2.5. RED: the hurt area is his whole body, the stomp is the only verb, bosses have no framing, music or name. Taken; order 77 (built, not merged at the snapshot) gives the bosses their own motion but none of these.

**Score 3 (target 4), confidence medium.** Order 77 (pending) adds boss turn drawings and the serpent's sinking; if merged it adds a little spectacle (P4.6-4) and does not change the score.

**What is there.** Five enemy roles (walker, spiky, flyer, thrower, jumper) plus place-specific ones (statues that move when his back is turned, swans that turn and hiss, a heron, a track rat), several of which react to him (throwers aim and lead). Every attack that hurts has a wind-up held by tests (thrower, troll club and plough rev 60 steps; serpent 90, 75, 60) with a sound and a still form under reduced motion, and a long recovery window (troll stuck 180 steps, plough 170, serpent dazed 240). One box per enemy serves both stomp and hurt (`apps/viking/src/game/enemies.ts:214-218`); on eight levels it grew with the picture, on the other eight the picture was widened while the box was kept, so there the hurt area is narrower than the drawing (ADR 0039). The stomp is generous (feet over the top a step ago, plus 4 px: `play.ts:439-440`); a held jump bounces higher. Each boss tests taught skills (headlamp aim, the shield, the reflect), escalates over three hits, and has a flag and bench right before it; a Game over at a boss resumes from that bench (ADR 0017).

**What is missing.** The stomp is the only attack; there is no attack button and no way to hit a spiky thing. Tells are long and uniform (a second for most, safe but slow), and only the serpent's shorten per hit; no table of startup, active and recovery exists. The hero's hurt area is his full 10 x 14 body, never smaller than the drawing (`packages/pixelkit/src/config.ts:10`). Health comes back only at benches. Fights have no camera framing (P6.4) and no music (A1.3): a boss fight looks and sounds like the level around it.

**Unknown without a person.** Whether fights feel fair and exciting; whether the long tells feel sluggish.

**Checklist (must items).** P4.1-1 partly. P4.2-1 partly (corrected detail: the 1.25 growth is neutral on eight levels and kind on the other eight; the unkind part is the player's full-body hurt area). P4.2-2 met. P4.3-1 met. P4.3-3 partly. P4.5-1 met. P4.5-4 met. P4.6-1 met. P4.6-3 met. P4.5-5 (should) absent.

**Gaps.**
- **G57** (P4.6; impact 2, effort M): Boss fights have no framing, no music and little spectacle; they look and sound like the level.
- **G58** (P4.2; impact 2, effort S): The hero's hurt area is his full body; contact with an edge pixel hurts.
- **G59** (P4.5; impact 1, effort S): Tells are long and uniform (about 1 s) and do not tighten across the game.

## P5 Feedback & juice: 3.5 of 5 (target 4, weight 3, confidence low)

**Held on 31 December 2026 (the lead, after order 149, PR #514): 3.5.** The pigeon at Langkaia is among the first things he meets, and it answers him (`apps/viking/tools/review/o149/after.md`). On the proved way there are three such answers in 57 seconds. If the gull's cry is felt as a nuisance and not as a warning, this goes down.

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.5.** Each flag answers with a whole ride and a seventh of the sky. Some rides are out in a quarter of a second, and one who runs on may miss it.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.5.** Each flag answers twice, on the site and out on the fjord, and four more enemies answer to him. Four of the answers take longer than they should.

**Held on 28 December 2026 (the lead, after order 141, PR #491): 3.5.** At each flag somebody comes and does something, and it is something else each time. If one who has learnt that the birds here hurt begins to watch the ones that do not, this goes down: tests hold their colours and their layer, and nobody has played it.

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.5.** What a flag does goes on for the whole of the next stretch. It is one level. If a player ducks or jumps because of the ball, this goes down: a test holds how far it keeps from all he must read, and nobody has played it.

**Held on 27 December 2026 (the lead, after order 139, PR #485): 3.5.** For the first time something that is only scenery answers which way he faces, at once. It is one level. If a player takes one of the band for a statue that walks, this goes down: a test holds them apart by where they stand and what they wear, and nobody has played it.

**Held on 26 December 2026 (the lead, after order 134, PR #469): 3.5.** These answer what he does, not that he passes: harder by his own feet, again if he steps back, and the place plays it back. The builder proposed half a step. No thumb has felt it.

**Held on 26 December 2026 (the lead, after order 133, PR #467): 3.5.** The answer a flag gives is the one orders 129 and 131 gave, at ten more flags. Nobody has felt it on a phone.

**Held on 25 December 2026 (the lead, after order 132, PR #464): 3.5.** Coming near, jumping over, stomping and being hit are now answered by the one they were done to, or its neighbour. A flinch needs a neighbour, and the scripted routes meet eleven in the whole game. Nobody has felt it on a phone.

**Held on 25 December 2026 (the lead, after order 131, PR #462): 3.5.** Twelve more flags answer. Nobody has felt one on a phone with the sound on.

**Held on 25 December 2026 (the lead, after order 129, PR #456): 3.5.** A flag used to say "saved". Now the street behind it answers for a second or two and stays changed. A fault that was live is gone: on a slow phone the whole street was drawn half clear for half a second after every stomp (`apps/viking/tools/review/o129/after.md`). The builder proposed half a step; it waits for a person, as before: nobody has felt a stomp or a flag on a phone with the sound on.

**Moved after order 94 (the lead, 15 December 2026): 3 to 3.5.** Since order 94 (ADR 0076): the shake decays and has a way: a stomp 2 px down over 8 steps, a landing from over three tiles 1 px over 6, a hit 2 px the way the blow knocks him over 8, a troll's club or a boss's slam 3 px over 10; held through the hold after a blow; two blows never add past the larger; the bar and the pad never move; none under reduced motion (held by `render/feel.test.ts`). The 3-anchor's "shakes are small fixed offsets" is gone, and the take-off adds a push to order 73's stretch and dips. Not 4: no touch where the device allows (G20), no ranked list of event sizes beyond the shake's four, no true pause of the rules on a stomp (G18), and nobody with sound on has called the hits heavy.

**Moved after order 78 (the lead, 11 December 2026): 2.5 to 3.** A real hit-stop: the page's loop does not step the game for 3 steps on a stomp and 4 on a hit, presses kept for the step after (order 78, ADR 0061; before, the picture held and the rules ran on, and stomps had none). Not yet felt by a person.

Red team: lower (3 to 2). The only attack gets no hold (hold is picture-only and never on a stomp); shake is a fixed 2 px for 6 steps; no body squash; no vibration. Every event is answered, so not 1.
Decision: 2.5. ASSESS 3 (every event answered) and RED 2 (no hold on the stomp, the only attack; a fixed 2 px shake; no squash, no vibration; feel.ts:79-80,541-546,787) both evidenced, a point apart: midpoint, low confidence.

**Score 3 (target 4), confidence low.**

**What is there.** A rule that every event is answered within two frames, at the thing, with a synth sound and a role colour (DESIGN.md "What just happened"), and the code follows it: hurt, stomp, dud, block, boss hit, pickups, flags and benches each have a sound, a burst or ring and often a bar answer (`apps/viking/src/render/feel.ts:784-812`). A dud stomp gets its own hard white spark and dry ticks. Particles are capped at 40 (`feel.ts:83`). Dust on turns and landings, footsteps by stride, a dash streak. Reduced motion swaps motion for still rings.

**What is missing.** Weight. The "hold" is 4 steps of picture only; the rules keep running (`feel.ts:80-81`, comment "drawing only: the rules go on"); it fires on a hurt and a boss hit (`feel.ts:805,902,916`) and never on an ordinary stomp, which is the hero's only attack. The jolt is a fixed offset of 1 to 3 art px for 6 steps with no decay curve (`feel.ts:541-546`; stomp `jolt(0, 2)` at `feel.ts:787`). The hero's body does not squash or stretch on take-off or landing (dip and lean poses only). No haptics: grep for `vibrate` in `apps/viking/src` and `packages/pixelkit/src` finds nothing, so Android phones that could buzz do not, and nothing records that iPhone Safari cannot. The pad's presses are silent (visual pressed state only). No ranked table of event sizes.

**Unknown without a person.** Whether hits feel heavy with sound on; whether effects tire over an hour; whether the impact sounds are distinct through a phone speaker.

**Checklist (must items).** P5.1-1 met (rule and code agree). P5.1-2 partly (sight only). P5.2-1 partly, confirmed: picture-only, not on stomps. P5.4-1 met. Changed: none.

**Gaps.**
- **G18** (P5.2; impact 3, effort S): Stomps, the only attack, get no hold; the hold that exists is picture-only and the rules run on.
- **G19** (P5.2; impact 2, effort S): Shake is a fixed 1 to 3 px offset with no decay.
- **G20** (P5.6; impact 2, effort S): No vibration on any device.
- **G21** (P5.3; impact 2, effort M): The hero's body does not squash or stretch on take-off and landing.

## P6 Camera & framing: 3.5 of 5 (target 4, weight 3, confidence medium)

**Held on 30 December 2026 (the lead, after order 146, PR #507): 3.5.** A plain jump no longer moves the view on a phone on its side (9 pixels with every jump, 36 at one place in Akerselva; now none), as it has not upright since order 138; a test holds both. That was a fault, and it is gone (G22); nothing new.

**Held on 27 December 2026 (the lead, after order 138, PR #482): 3.5.** The way it follows is as it was; what it is told to follow no longer jumps. The largest jerk went from 60 px a frame to 10, and what can reach him is seen as early as before but for one step in Korketrekkeren. The builder proposed a little up. Whether the softer way to a threat feels slow is for a hand to say, and it could pull this down.

**Held on 26 December 2026 (the lead, after order 135, PR #473): 3.5.** The camera is as it was.

**Held on 25 December 2026 (the lead, after order 130, PR #459): 3.5.** As far ahead at a full run as before in a view a sixth narrower, and turning on plain ground is no faster. Against it: he runs 26 to 32 px from the edge behind him, and a quarter of a second after a turn he sees up to 39 px less the new way in five levels. Whether the view follows or swings is for a hand to say.

**Held on 25 December 2026 (the lead, after order 128, PR #453): 3.5.** A real fault is gone (#451): on a phone the view slid into place at the start of a level whose file was still on its way, by up to 70 CSS px upright and 116 on its side. Every place's first frame is right now, held by `src/render/stands.test.ts` (`apps/viking/tools/review/o128/after.md`). What keeps it from 4 is unchanged.

**Moved after order 83 (the lead, 13 December 2026): 3 to 3.5.** Since order 83: each boss's arena is data in its level file and the camera frames it through the fight, easing in and out. The share of the fight with the boss wholly in view rose for all four: the troll 63 to 83 % upright and 76 to 98 % on its side, the plough 44 to 72 % and 61 to 88 %, the serpent 68 and 92 to 100 %, Loki 87 to 98 %. Not more: the plough upright is still out of view in more than a quarter of its fight, on its side it stands under the pad's buttons in a third of it, and G23 and G24 stand.

**Moved after order 78 (the lead, 11 December 2026): 2.5 to 3.** A vertical window on the viking page: a plain jump on flat ground no longer moves the view (39 px before, 0 upright); Langkaia's first minute from about 1,120 to 450 px of vertical travel (order 78, `o78/before.md`, `o78/after.md`).

Red team: lower (3 to 2.5). View follows his y every frame, so the world bobs on each jump; upright, the hero is a speck in a thin band. Lead, fall look-ahead and pad clearance are real and tested.
Decision: 2.5. RED: the view follows his y every frame so the world bobs on each jump (camera.ts:46-49); upright the hero is a speck in a thin band. Taken; lead, fall look-ahead and pad clearance are real.

**Score 3 (target 4), confidence medium.**

**What is there.** A time-based ease (130 ms, `packages/pixelkit/src/camera.ts:9,49`) toward a target 22 art px ahead in the way he faces (`camera.ts:7,44`), floored to whole art pixels (`camera.ts:57-58`). A fall looks ahead downward by the fall speed times the ease, so the landing is on screen first (`apps/viking/src/game/frame.ts:121-125`). The framing keeps the hero, two tiles under him and six ahead out from under the touch controls, tested along every route at five phone sizes, three pixel ratios and with notches (DESIGN.md "In the hand" rule 6; `frame.test.ts`). Camera motion is capped at 24 CSS px a frame. Shake is removed before easing and added after, so the ease does not chase it.

**What is missing.** The vertical target is the hero's y every frame (`camera.ts:48`), so the view moves on every jump: no vertical window, no platform snapping. At full run the steady-state lag (about 16 px, computed) cancels most of the 22 px lead, so the view ahead is nearly the view behind. A turn flips the target by 44 px at once, with no hysteresis. No boss arena framing, no set-piece zone, no player look up or down (only a scripted `lookUp` after the rune). And on an upright phone the hero is about 13 x 19 CSS px (2 % of an 844 px screen height); the contact sheet `o69/work/sheets/own390/01-langkaia-0.png` shows the play as a thin band across the middle of a tall screen, the upper half mostly sky and the lower third under the pad.

**Unknown without a person.** Judder at 60 and 120 Hz on a phone; whether the jump bob tires the eye; whether a long-reach thrower's shot is seen in time upright.

**Checklist (must items).** P6.1-1 met (verified). P6.1-2 partly. P6.2-1 partly. P6.2-2 partly. P6.3-1 absent (verified `camera.ts:48`). P6.3-2 met. P6.5-1 unknown. P6.6-1 partly (the size is confirmed by the picture; it is small). P6.6-2 met. P6.7-1 met. P6.6-3 absent: no document states the smallest threat's or tell's size in CSS px against the hero's.

**Gaps.**
- **G22** (P6.3; impact 3, effort S): The camera rises and falls with every jump; no vertical window or platform snapping.
- **G23** (P6.6; impact 3, effort M): On an upright phone the hero is about 19 CSS px tall and play is a thin band in a tall screen of sky.
- **G24** (P6.1; impact 2, effort S): At full run the lag cancels the lead; turns whip the target 44 px.
- **G25** (P6.4; impact 2, effort M): No framing for boss arenas or set pieces.

## S1 Core mechanics & systems: 3 of 5 (target 4, weight 2, confidence low)

**Held on 29 December 2026 (the lead, after order 144, PR #500): 3.** The gold is on the map as well as in the header. The coins still only buy lives, and the waiting in the live game is as it was.

**Moved on 28 December 2026 (the lead, from the independent look the same day, [`reassessed-2026-12-28.md`](reassessed-2026-12-28.md)): 3.5 to 3.** The loop is clear and the set pieces are good, but the coins only buy lives, enemies can be ignored, and in nine levels the test player stands still 30 % of the time or more. The 3 of the rubric still describes the game.

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 3.5.** A clear new rule in every level; the skilling still changes no decision.

**Moved after order 118 (the lead, 22 December 2026): 3 to 3.5.** Since order 118 (ADR 0098) every timed or moving rule shows its state at least half a second before it bites (S1.3-3 met, G61 closed), one of the 5-anchor's clauses: every rule of every level, every enemy's tell and each boss phase into the next was found from the code and its lead read from the rules' own clocks, and `render/fair.test.ts` holds each at 30 steps or more (ledges, hazards, gusts, 704 settings off of carriers, every tell, what sinks under him). Two did not meet it and now do, a boss's opening closing: Loki's pose and reel and the plough stuck or resting show their end for 36 steps (the outline blinks the warning red, the stars go out, the engine coughs), at the step they always bit. Rules set off by his own touch (a cannon he walks into, a drum, the sheep, a statue) cannot warn before it. The implementer proposed 3.5 and the lead agrees: warnings are read from the rules, not judged by eye. Not 4: the economy is thin by decision (G60), interplay is mostly scripted, and nobody has said the loop is fun; whether a 0.6 s red blink is seen at speed is for Lars (the waits-for-lars issue).

Red team: uphold (3 to 3). A rule per level that returns as a twist is real design; the thin economy is a flaw few notice in a level game.

**Score 3 (target 4), confidence low.**

**What is there.** A clear loop: run, jump, stomp, dodge, later dash and shield; a level ends on a card with one action back to the map (ADR 0037). Each verb has more than one use (the stomp attacks and bounces to reach ledges; the shield blocks and sends the serpent's ball back). One new rule per level in line 1 (carriers, cannons, timed ledges, ice, current, belts, wind) and one per level in line 2 (sledge, statues, sinking pads, hooks, gusts), returning later as a twist (ADR 0009). Rules are deterministic: timed ledges keyed to the step count, no randomness in the rules. Many timed rules warn before they bite (sledge barrier lights 1 s, pads tremble 0.5 s).

**What is missing.** The economy is thin by decision: skilling (coins) only buys a life at 100, no shop (ADR 0010), bracteates and cheese change no decision. Interplay is mostly scripted (a bounce into a flyer, a thrown ball sent back) and not catalogued. Not every timed rule's warning has been audited. Nobody has said the loop is fun.

**Checklist (must items).** S1.1-1 unknown. S1.3-1 met. S1.3-3 partly.

**Gaps.**
- **G60** (S1.4; impact 1, effort M): Coins only buy a life at 100; bracteates and cheese change no decision.
- **G61** (S1.3; impact 2, effort S): Not every timed or moving rule has been audited for a warning of 0.5 s or more.

## S2 Level design & spaces: 3 of 5 (target 4, weight 3, confidence low)

**Held on 30 December 2026 (the lead, after order 148, PR #510): 3.** One level of the nine that stand still for 30 % or more does not any more: Rådhuset, 42 to 18 % for a careless player at two steps' slip. Its gold can be chosen after the rune has been seen. Eight still stand still, and Slottet's gold still hangs over its rune.

**Held on 29 December 2026 (the lead, after order 144, PR #500): 3.** In the trial Rådhuset stands still for 19 % of the way instead of 47. In the live game nothing has changed, and eight other levels stand still for 30 % or more.

**Held on 26 December 2026 (the lead, after order 134, PR #469): 3.** Nothing of a level's shape or difficulty is changed. The longest waits still wait for Lars's word (#448).

**Moved on 25 December 2026 (the lead, from the independent look of 24 December): 3.5 to 3.** An independent look ([`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): the levels did not get worse; the measure got better. With the body the game plays by default, the scripted player two steps off stands still 30 % of the time or more in nine of sixteen levels (Rådhuset, Akerselva and Nordmarka 42 %, Bjørvika 41, Gamlebyen 40, Bygdøy 38, Slottet 36, Stortinget 32, Holmenkollen 31), 5.3 of about 18 minutes in all; the lead worked the figures out again from the run records and they hold. The old 3.5 leaned on the classic body's. What would raise it needs Lars's word (#448).

**Moved after order 101 (the lead, 16 December 2026): 3 to 3.5.** Since orders 100 and 101 (ADRs 0082, 0083): each level's groups, rests and checkpoints are measured and written in DESIGN.md (S2.2-3 met); no level has more than a minute between two checkpoints, measured (S2.7-1 met: Gamlebyen 52.5 s the longest); every enemy has a phase, so a ride is cut as a pure shift and the level after it is what it was, and four were cut within Lars's bound (Stortinget's tunnel 8.2 to 5.4 s, Ekeberg's trestle 7.9 to 2.9, Slottet's pond and dig 4.5 and 4.1 to 2.9 and 2.6, Bygdøy's quay 5.3 to 1.9; the sloppy player within 3 %). The carrier share order 13 named is measured again and falling. Not 4: Stortinget's express, Bygdøy's boat and the waits at Rådhuset, Akerselva, Holmenkollen, Vigelandsparken and Bjørvika are not cut; the four-part brief is not checked as parts; and nobody has crossed a level for pleasure on a phone.

**Held after order 100 (the lead, 16 December 2026): 3.** Since order 100 (ADR 0082): each level's groups, rests and checkpoints are measured (`tools/review/rhythm.ts`) and written in DESIGN.md, so S2.2-3 is met, and S2.7-1 is measured, not computed: no level has more than a minute between two checkpoints (Gamlebyen 52.5 s on the route, 53.1 s on the sloppy median). The waits over 3 s are measured per level and body, and the rule (a ride or a beat at most 3 s outside a boss) is written; but no ride was cut: each built cut moved the sloppy player's difficulty past Lars's bound, because what follows a ride is met in another phase. Held: the standing share is what it was (eight levels at a quarter or more, both bodies), the four-part brief is not checked as parts, and nobody has crossed a level for pleasure on a phone.

Red team: uphold (3 to 3). One clear path, safe first meetings, frequent flags. The carrier share (over a third of three routes) was measured at order 13 and should be re-measured; rhythm unmeasured. Low confidence stands.

**Score 3 (target 4), confidence low** (the structure is in documents and tests; whether a level is a pleasure to cross needs a person).

**What is there.** Sixteen levels, each one scrolling map of 224 to 280 columns ending at a rune (ADR 0009), scripted clears of 44 to 104 s. A reach search keeps a graph of every reachable spot and tests find no dead end ("very likely", ADR 0005). First meetings are kept cheap by tested rules: no patrol within three tiles of a take-off or landing over water or a pit, nothing spiky beside ice, no thrower in reach of a flag, bench or sign (ADR 0008; `levels.test.ts`). Four to nine flags and one or two benches a level, benches before bosses. Two or three secrets a level. Each level has its own rules and spaces (a sledge run, an underground station, a lake of pads, a ski jump). Yellow paint marks what he stands on and nothing else (ADR 0044).

**What is missing.** Rhythm is not designed or measured: no level has its groups and rests written down, and the four-part brief (teach, practise, twist, set piece) is held by a test only through numbers (columns, flags, enemies), not the parts. In three levels over a third of the route is standing still, nearly all of it riding carriers (Rådhuset 38 %, Akerselva 36 %, Stortinget 36 %; HANDOVER "Known weak spots" item 4, measured at order 13 and not re-measured since). Secrets are proven reachable by search only. The upright contact sheet of Langkaia (`o69/work/sheets/own390/01-langkaia-0.png`) shows a mostly level run of quay and low platforms over water: little verticality in the first level a player meets.

**Unknown without a person.** Whether a player knows where to go, finds a secret unaided, or enjoys crossing a level.

**Checklist (must items).** S2.1-1 met. S2.1-2 met (by search, not proof). S2.2-1 partly. S2.3-1 partly. S2.3-2 met. S2.4-1 partly. S2.7-1 partly (4 to 9 flags over 44 to 104 s implies about 10 to 25 s between them, computed, not measured). S2.7-2 met. S2.2-3 absent (no written groups and rests).

**Gaps.**
- **G26** (S2.2; impact 2, effort M): Rhythm groups and rests are neither designed nor measured; the four-part brief is not checked as parts.
- **G27** (S2.6; impact 2, effort S): Over a third of three levels' routes is spent standing on carriers (measured at order 13, not since).
- **G28** (S2.5; impact 1, effort S): Secrets are proven reachable only by a search; no cue is checked against a person.

## S3 Challenge, difficulty & failure: 3.5 of 5 (target 4, weight 3, confidence low)

**Held on 31 December 2026 (the lead, after order 152, PR #520): 3.5.** Every level is asked whether one gets out of every hole in it (ADR 0142), and the well at Akershus was mended (`apps/viking/tools/review/o152/after.md`). How hard the levels are has not changed.

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 3.5.** Help and close checkpoints; no intended curve is written down, and line 2 costs the scripted player fewer hearts than line 1 (0.36 against 0.62 a run two steps off), against Lars's wish (#448).

**Moved after order 106 (the lead, 20 December 2026): 3 to 3.5.** Since order 106 (ADR 0088, amending 0008 and 0017 by an option only): help a player chooses on the line map ("Help: off / on", off unless pressed, kept on the phone), and offered on the Game over card the moment a level would start over: five hearts, and a Game over away from a boss goes on from the last flag or bench with three lives, the clock and what he found kept, as ADR 0017 does at a boss. Helped times are kept apart and marked. With help off nothing changes (51 run files and the maze's ghosts byte-identical; the sloppy players' clears the same). The sloppy players with help: Nordmarka 109 to 119 clears of 120 (its 11 Game overs ended runs; with help 5 went on), lives lost a run 0.08 to 0.01, hearts lost and clean clears unchanged: no level made trivial. S3.4-1 (assists) and S3.3-2 (a Game over's cost bounded) move from absent to partly. Not 4: the measured curve still does not rise and none is intended (G30), only two kinds of help (no slower game, no skip), and no person has played with it or set a difficulty number (G32).

Red team: uphold (3 to 3). Instant respawn at flags is the competent standard. A flat measured curve and whole-level replay on Game over are flaws, but softer ones. No person has judged any of it.

**Score 3 (target 4), confidence low** (every difficulty number is a scripted player's).

**What is there.** Difficulty is measured per level and per body by scripted sloppy players: 120 runs a level, 1,855 of 2,040 clears with the snappy body (o72/levels.md). Spikes are listed with causes, partly with decisions (HANDOVER "Known weak spots" item 2; o72). A lost life puts him back at the last flag or bench in the same step, hearts refilled, with 90 steps of safety (`apps/viking/src/game/play.ts:380-398`); at a boss a lost life never puts him further back than the bench before it (`play.ts:392-394`). Boss knowledge is taught by hints that come only when true. Kinds of challenge are mixed (timing, precision, reaction, knowledge).

**What is missing.** An intended curve: none is stated, and the measured one does not rise (hearts per run: Korketrekkeren 0.07, Slottet 0.78, Nordmarka 2.31; HANDOVER says line 2 is not a rising line). No assists of any kind: no slower game speed, extra hearts, invincibility or skip (ADR 0008 keeps three hearts; grep of `progress.ts` finds only the body switch). A Game over away from a boss replays the whole level (45 to 100 s). Death has almost no beat: the rules teleport him back in one step, so the felt moment of failure rests on a sound, a flash and the help line. Nobody has tuned difficulty with people.

**Unknown without a person.** Whether deaths feel like the player's own; whether a first-time phone player gives up on Rådhuset's carillon or the troll.

**Checklist (must items).** S3.1-1 partly. S3.2-1 partly. S3.2-2 partly (listed; decisions for some only), corrected from met. S3.3-1 met: control is back the step after the lost life (`play.ts:394-395`), corrected from partly; "near the cause" depends on flag spacing. S3.4-1 absent.

**Gaps.**
- **G29** (S3.4; impact 2, effort M): No assists: no slower speed, extra hearts, invincibility or level skip.
- **G30** (S3.1; impact 2, effort S): No intended difficulty curve; the measured one does not rise across the game.
- **G31** (S3.3; impact 2, effort S): A Game over outside a boss replays the whole level (45 to 100 s).
- **G32** (S3; impact 3, effort S): No difficulty number comes from a person.

## S4 Pacing, novelty & volume across the game: 3 of 5 (target 4, weight 2, confidence low)

**Held on 2 January 2027 (the lead, after order 160, PR #536): 3.** The longest with nothing of the story is 83 seconds for whoever reads (104 before) and 113 for whoever runs (123 before). Nothing new to do, only to see.

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.** The clock of one save is known: 16 and a half minutes of faultless play and six of reading. The longest with nothing of the story is 104 seconds for whoever reads and 123 for whoever runs (`apps/viking/tools/review/o159/before.md`). Nothing has been moved yet.

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.** The game has an end that is one, and a page that is played (`apps/viking/tools/review/o157/after.md`). All eleven readers of stills found the seven seconds after *Call* too long, and both newcomers wrote that it was long. Whether one holds one's breath or puts the phone down only a person can say.

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.** Four short stops and two silences more (`apps/viking/tools/review/o156/after.md`). Whether they breathe or halt only a person can say.

**Held on 1 January 2027 (the lead, after order 155, PR #526): 3.** Three short stops in three levels and one silence (`apps/viking/tools/review/o155/after.md`). Whether it breathes or halts is what Lars is asked.

**Held on 1 January 2027 (the lead, after order 154, PR #524): 3.** A quiet level after the loudest thing in the game, and its music back through somebody (`apps/viking/tools/review/o154/after.md`). Neither newcomer noticed the quiet, and neither can hear.

**Held on 1 January 2027 (the lead, after order 153, PR #522): 3.** A level that is stopped, told in, and given back in a silence is new here (`apps/viking/tools/review/o153/after.md`). Whether the silence is quiet or broken only somebody who hears it can say.

**Held on 31 December 2026 (the lead, after order 149, PR #514): 3.** The troll's walk back was dead time and is now the best half minute of its fight. Down in the street the plough's last round has a second thing to do (`apps/viking/tools/review/o149/after.md`). There is still no curve for the whole game.

**Held on 30 December 2026 (the lead, after order 148, PR #510): 3.** Rådhuset has a course in the live game now: a run, a ride with a view, a run, and a tower of ten bells with one rest in it. It is one level; there is still no curve for the whole game.

**Held on 29 December 2026 (the lead, after order 144, PR #500): 3.** The trial gives Rådhuset a course: a run, a ride with a view, a run. It is not in the live game, and the tower may have become too even.

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.** The level has a course, from lit to dark to dawn, and the crossing, its slowest stretch, has somebody to look at for seven seconds. Nothing new to do, and no curve for the whole game.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.** The long crossing on three hooks, thirteen and a half seconds, has somebody to look at for nine of them or more. Nothing new to do, and no curve for the whole game.

**Held on 28 December 2026 (the lead, after order 141, PR #491): 3.** The long crossing, nine seconds of the same leaves, has something to look at all the way over. Nothing new to do, and no curve for the whole game.

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.** For the first time something comes along with him that he need do nothing about. Nothing new to do, and no curve for the whole game.

**Held on 27 December 2026 (the lead, after order 139, PR #485): 3.** One level more with an idea of its own, and nine moments in it. Nothing new to do, and no curve for the whole game.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.** Three moments to tell about: the hut full of lamps, the camp with nobody in it, and the bust that is chocolate. Still nothing new to do, and no curve for the whole game.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.** Two moments to tell about, at the church tower and at Ekeberg's last flag. Whether a runner sees the second is not known. Nothing new to do, and there is still no curve for the whole game.

**Held on 26 December 2026 (the lead, after order 134, PR #469): 3.** The first thing in the game that is there to be played with: on the long rides of four levels he can play the theme with his feet (`apps/viking/tools/review/o134/after.md`). Something is within reach for 76 % of the standing still at Holmenkollen, 43 at Stortinget, 36 at Akerselva and 15 at Rådhuset. The builder proposed half a step. The waits are as long as they were, five more levels stand still as much, there is still no curve for the whole game, and nobody has said whether a ride feels shorter.

**Held on 26 December 2026 (the lead, after order 133, PR #467): 3.** At the river the jokes build for the first time, from a ball of yarn to a gown as large as a factory. Something new to see at ten flags, nothing new to do.

**Held on 25 December 2026 (the lead, after order 131, PR #462): 3.** One more moment that is not like the others, at the end of the fourth level. Nothing new to do in it.

**Held on 25 December 2026 (the lead, after order 129, PR #456): 3.** Fifteen small moments, and nothing new to do in them. A player who dashes past a flag sees the start of the joke and not its end.

**Held on 25 December 2026 (the lead, after order 128, PR #453): 3.** The first half minute has an event now, seen once. Nothing new to do.

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 3.** A new idea in every level; uneven tempo, and the first boss is level 7.

Red team: uphold (3 to 3). A new idea every level offsets the slow world (enemies at an eighth to a quarter of his speed) and the missing whole-game curve. Keep it low confidence; tempo is now in the bar.

**Score 3 (target 4), confidence low.**

**What is there.** A written shape: line 1 of ten levels with the troll at 7 and the plough at 10, line 2 of six with the serpent at 16, an optional maze, and an encore after all sixteen (ADR 0006, 0052). A new rule in every level (LEVELS.html), each with its own cast (pigeons, rats, hedgehogs, salmon, guards, statues, swans; ADR 0055). Forced waits were cut: none much over 5 s (Stortinget's locals 5.1 s worst; ADR 0020). Volume: 16 levels, 3 bosses plus Loki, a maze; the scripted median clears sum to about 19 minutes (o72), a first-time player perhaps 40 to 60 (phase 1's estimate, unmeasured).

**Tempo (the red team's note: the fourth part of Davies's pacing model, which the rubric dropped).** How fast the action comes, moment to moment, from the code and the bots: the hero is snappy (120 px/s, full speed in 2 steps), the world is slow around him. Enemies move at 0.25 to 0.5 px a step, an eighth to a quarter of his run (`apps/viking/src/game/enemies.ts:70-77`); most tells last about a second and boss recovery windows 3 to 4 s (P4); forced waits reach 5 s. A level of 224 to 280 columns is 30 to 37 s of pure running at his top speed; the scripted clears take 44 to 104 s, so the bots spend 1.5 to 2.8 times the running time; 8 to 16 enemies a level means one every 4 to 10 s. Computed, not felt. A calm tempo may suit calm Oslo, but nothing records it as a choice, and the mismatch between a twitchy body and a slow world is a risk only a person can judge. It does not move the score (no anchor names it); it is a gap (G99).

**What is missing.** In three or four levels a third of the route is standing still, mostly riding carriers (HANDOVER item 4, from order 13; not re-measured with the snappy body). No whole-game intensity curve has been drawn or compared with an intended one. The trip through the line map between levels (a card, then the map, then the next station) has never been judged by a person.

**Checklist (must items).** S4.3-1 met. S4.5-1 met. S4.2-3 (should) absent.

**Gaps.**
- **G62** (S4.2; impact 1, effort S): No whole-game intensity curve, drawn or intended.
- **G63** (S4.5; impact 2, effort S): A third of some routes is standing on carriers (shared with G27). (Same gap as G27: not repeated in the gaps block.)
- **G99** (S4; impact 2, effort M): Tempo is neither designed nor judged: a snappy hero in a slow world (enemies at an eighth to a quarter of his speed, one-second tells, waits up to 5 s).

**S4.7 moved after order 109 (the lead, 20 December 2026): sub-score 3 to 4.** Since order 109 (ADR 0091) each gift is a peak of its own with a boss's waking's grammar (order 83, ADR 0065): the ski pole at Holmenkollen's end, the shield at Bygdøy's prow and the raven's feather (gold or not) outside the mound each hold the game 150 steps (2.5 s), dip the music and the bed, sound one sting of the theme's notes (D, A, B, a high D over the open fifth), veil the world and draw the thing large from its own figure in its light, with its name and how to use it in the device's words on a plate in the game's letters (the pad's button lit on touch); any press from half a second passes it and does nothing else; once per browser (`apps/viking/tools/review/o109/`). So every peak that meets a boss or changes his hands is directed with timing, silence, sound and a name on screen. Not 5: no moment takes the camera, line 2's opening is told on a card, and nobody has seen one in motion or heard the sting. **Parent:** S4 stays 3 (its whole-game curve, G62, and tempo, G99, are untouched); S5 stays 3.5 (its controls were already taught where first needed; now unmissably).

**S4.7 Staging of key moments (added after the red team). Sub-score 3, confidence medium** (code and pictures; never seen in motion by a person). The red team found no entrance state in the boss files; there is one, but it is short. The troll, the plough and Loki each have a `"waking"` phase: the troll's lasts 90 steps, the plough's 60, Loki's 90 (`apps/viking/src/game/troll.ts:33,60,140-148`; `plough.ts:40,67,123-128`; `loki.ts:41,81`). The serpent sleeps under the water until he steps onto its quay and rises for about 1.5 s (`serpent.ts:10-12`). Each wake gets a "!" over the boss and a "headliner" sting (`apps/viking/src/render/feel.ts:889-893,131`), and each boss has a line as it wakes. Loki's is "Good evening, Oslo!" (`game/story.ts:150`), shown in the portrait panel over the music's one-bar intro (`game/tune.ts` header). A level's end is staged: the rune flies to its slot for 50 steps (`apps/viking/src/main.ts:268,1200,1274`), a "hurra" or a peal of bells plays, and some levels lift the camera to look up after the rune (`main.ts:1186,1240,1328`), before the clear card. Each level opens on its name and subtitle on a plate (`docs/games/shots/12-vigelandsparken.png`). An ability gained gets a note over him (the shield at Bygdøy). Line 2's opening is told on the card and answered on the map (`main.ts:1111,1199`). Missing: no boss entrance takes the camera, holds the player, changes or silences the sound (except the encore's intro bar), or puts the boss's name on screen. A boss starts inside the level's frame and music (P6.4, A1.3); an ability is a line of text. This matches the rubric's 3 ("stages some ... but not the rest"). **Parent:** S4 stays 3; S4.7 at 3 agrees with it.
- **G101** (S4.7; impact 2, effort M): Peaks are staged with a sting and a "!" but never with the camera, music, silence or a name on screen; an ability gained is a line of text.

## S5 Onboarding & teaching: 3 of 5 (target 4, weight 2, confidence low)

**Held on 2 January 2027 (the lead, after order 158, PR #532): 3.** The first thing anybody sees is a picture worth seeing, before the level would have been there, and one press takes it away (`apps/viking/tools/review/o158/after.md`). But it is four presses between somebody and the game, and the game teaches by text as before. Whether one leans forward or looks for the way past it only a person can say.

**Held on 31 December 2026 (the lead, after order 150, PR #516): 3.** What brought it down on 28 December was that the game teaches by text. In the first level it does so less now, and the goal comes in the first half minute, from somebody who wants it (`apps/viking/tools/review/o150/after.md`). No person has been watched learning.

**Moved on 28 December 2026 (the lead, from the independent look the same day, [`reassessed-2026-12-28.md`](reassessed-2026-12-28.md)): 3.5 to 3.** The words stand clear of the lane and are read to the end, but it teaches by text: a plate is up in about a third of all the pictures along the routes, and nobody has been watched learning.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.5.** Of two who throw by turns one sees now who is next, in the level where the shield is first needed. It is four enemies in one level, and whether anybody reads it is asked.

**Held on 28 December 2026 (the lead, after order 141, PR #491): 3.5.** The swan's three seconds were a rule nobody was told. Its neck tells them now, anew each time he comes back. It is three birds in one level.

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.5.** An edge one sees is a jump one learns from. It is seventeen edges.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.5.** Nine signs of 58 warn, and go before one that only tells. At Langkaia, by the roofs and in English, the raft's words come 10 steps after its sign (74 before). No newcomer has been watched.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.5.** At Langkaia the raft's words now come before the raft for somebody who runs along the quay. By the roofs, in English, they come at about the jump. No newcomer has been watched.

**Held on 26 December 2026 (the lead, after order 135, PR #473): 3.5.** What the signs teach can now be read by somebody who does not stop: 223 of 232 to the end, 92 of 228 before. At Langkaia "Hop from raft to raft" still comes after the first hop. No newcomer has been watched.

**Held on 25 December 2026 (the lead, after order 128, PR #453): 3.5.** Why he runs is seen in the first seconds, and it holds nobody up. Whether a newcomer understands it is not known: none has been watched.

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 3.5.** Control in about a second; it teaches how to move and not why.

**Moved after order 108 (the lead, 20 December 2026): 3 to 3.5.** Since order 108 (ADR 0090) the story is told in five beats in the game's own letters over pictures of the game's, paced by the player (a press a beat, or about four seconds left alone; Skip or Esc at once), the first press starts the theme under it, and the map's view starts close on him (64 CSS px) and eases out over a second. And a correction to the first minute below, measured by that order (`apps/viking/tools/review/o108/before.md`): a first visit does not open on the line map. With nothing stored, by the front page's door or by the address, it opens in Langkaia, out of the Opera's door (`start()` in `main.ts`), as it did when this study was made: 0 presses to control (the arrival ends itself in 70 steps, about 1.2 s), 1 press to the first jump, him 23 CSS px tall upright, silent until the first press. The story has always waited for the first arrival on the map. So no text stands before play, first control comes within seconds (a 5-anchor clause), and one of the 3-anchor's three "but" clauses is gone (the time to first control is measured). Not 4: teaching still leans on signs in words (G65), no order of lessons is written as a chain, and nobody has watched a first-time player (G64). Whether the story should come before Langkaia is asked of Lars.

Red team: uphold (3 to 3). Safe first level; controls taught in the device's words. Teaching by signs and a text card first are flaws; no newcomer watched keeps confidence low.

**Score 3 (target 4), confidence low.**

**What is there.** A safe first level: Langkaia has the fewest enemies (8), 5 flags and 2 benches, and its water costs a heart, not a life. Each new control is shown when first needed (the shield over him at Bygdøy, the help line back for 5 s on the sledge to say down ducks, a note at the pole's first use). On touch the help line uses the pad's words and goes at the first move. Boss hints come only when true. Signs sit where no thrower reaches. The first failures are gentle: three hearts, 1.5 s of safety after a hit, a fall while blinking is free.

**What is missing.** Teaching leans on words: 2 to 4 signs a level ("hop from raft to raft", `apps/viking/src/levels/langkaia.ts:482`), and the first thing a new phone player meets is a five-paragraph text card before any play (`o69/shots/walk-mainA/extra390/01-kart.png`). The lesson-before-test rule is held by placement rules, not by a test that the lesson comes first. No order of lessons is written as a chain. Nobody has watched a first-time player.

**The first minute (S5.1), scored here once for the whole study** (the red team's note: S5.1, Q1.4, I2.1 and I2.5 all count it; the others refer here). A first visit opens on the line map with the opening card over it (`apps/viking/src/main.ts:385`; `game/story.ts:13`): about 60 words in five short paragraphs, naming a real politician (X2.7), in a cream web dialog. One tap ("To the line") and the hero stands on the walkable line map; he walks to Langkaia's door and goes in (one more press), then a door walk of 44 steps and an arrival of 70 hold control for about 2 s (o72/hand.md). No sound plays before the first touch (by necessity on the web; and on touch the first press's sound is likely lost, A3.6). Then a hero 19 CSS px tall in a mostly empty upright frame. So: two actions and roughly 10 to 20 s to the first jump in a level (computed, not timed), a modest text load, and a first impression without sound or scale. Time to the first satisfying moment (S5.1-3) is unmeasured. S5.1: partly; it does not move S5's score beyond the 3-anchor, whose "but" names the unmeasured time to first control.

**Checklist (must items).** S5.1-2 met. S5.2-1 partly. S5.2-2 met. S5.3-1 partly. S5.6-2 met. S5.7-1 (should) absent.

**Gaps.**
- **G64** (S5.2; impact 3, effort S): No first-time phone player has been watched; whether the move pad is understood unaided is unknown.
- **G65** (S5.3; impact 2, effort M): Teaching leans on signs in words; the first screen is a text card.

## S6 Progression, reward & replay: 3 of 5 (target 3, weight 2, confidence medium)

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.** Whoever had played before there was a story is no longer shut out of it, and loses nothing (ADR 0167). All four readers were against how it is offered, by a little. At the target.

**Held on 2 January 2027 (the lead, after order 158, PR #532): 3.** The story can be told again and nothing that has been won is lost by it, and there is one thing in it that was not there the first time (`apps/viking/tools/review/o158/after.md`). Both who played that would have stopped if the next two levels had been as they were. At the target.

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.** There is something at the end now that is not a rune (`apps/viking/tools/review/o157/after.md`), and that is the target. What there is to come back for when it is over nobody has decided.

**Held on 29 December 2026 (the lead, after order 144, PR #500): 3.** The line's map says which cleared stations still hide their gold, and what he brings back falls into its place while he looks (ADR 0124). That is a reason to go back and says where to. What the gold is for is as little as before, and nobody has been asked whether the empty rings are understood.

Red team: lower (3.5 to 3). Its own 3-anchor says collectibles change little and no reward changes the play; ASSESS confirms both (skilling buys a life at 100; bracteates only recorded). The feather reopening old levels is ability progression, not reward. On phones the rune goal is folded out of sight during play.
Decision: 3. RED: the model's own 3-anchor says collectibles change little and no reward changes the play, and ASSESS confirms both (progress.ts:2,22-32). Taken.

**Score 3.5 (target 3), confidence medium.** Above its target: the one aspect where the game already does what it set out to.

**What is there.** Goals at every scale and always visible: the rune of each level, the ten tiles of line 1's word then the six of VIKING in the header, the encore after all sixteen. Abilities given at marked moments and gated by a tested rule (the pole from Holmenkollen, needed from level 6; the shield from Bygdøy; the feather from the maze). The feather's double jump reopens every earlier level for its gold bracteate: an ability that changes how old places are played. An ending turns the helmet and the header gold; clean runs, bracteates, skilling and best times per level and per body are kept (`apps/viking/src/game/progress.ts`).

**What is missing.** Collectibles change little: skilling only buys a life at 100, the bracteate is only recorded. On a phone the rune header is folded to the run during play (ADR 0043), so the long goal is out of sight while playing. No modes, no new game plus, no board.

**Checklist (must items).** S6.1-1 met. S6.2-1 partly (answers exist; unheard). S6.3-1 met. S6.3-2 met.

**Gaps.**
- **G66** (S6.2; impact 1, effort M): Bracteates and skilling change little once collected. (Same gap as G60: not repeated in the gaps block.)

## S7 Social & shared play: 1 of 5 (target 2, weight 1, confidence high)


**Score 1 (target 2), confidence high.**

**What is there.** Nothing social. The address names the scene, so a level's link can be passed on by the browser's own share; the header carries the site's links and the owner's profile link (a site link, not a channel). A second player on the same phone would share the first one's save (one set of keys in `progress.ts`).

**What is missing.** No share of a result or picture, no board, no ghost, no way to pass the phone to a second player with their own save, no way to reach the maker, and no decision record about any of it (`docs/adr/README.md` has none on sharing, boards or accounts). The site's rule of no accounts and no tracking explains the absence of boards; it does not explain the absence of a share card.

**Checklist (must items).** None are must. S6.7-1 absent; S6.7-2 absent; S7.1-1 absent; S7.3-1 absent.

**Gaps.**
- **G94** (S7.2; impact 1, effort S): No way to share a result; no decision about social play.

## W1 Narrative & characters: 3.5 of 5 (target 5, weight 3, confidence medium)

**Held on 2 January 2027 (the lead, after order 160, PR #536): 3.5.** What the critics missed between the talks is there now, without a word (`apps/viking/tools/review/o160/after.md`): the viking is seen to take the feather, Loki is seen with the brother on line 2, and the brother has left something in Holmenkollen and Akerselva. Readers see it on still pictures, when asked. Held, as the lead has held it since order 157, until a person has played it; and the opening text about the prize, which waits for Lars, holds it down as before.

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.5.** The whole of it has been read as one work, by five critics who had nothing else (`docs/games/story/whole.md`). The ravens, line 2 and the end hold, for all of them. So does this: there are two stories, and the weaker is told second; the plough comes straight after the churchyard; Loki is gone from Ekeberg to the last show; four levels on line 1 have nobody in them. What pulls it down is known by name now. Nothing of it was mended in the round but what could be without a new scene.

**Held on 2 January 2027 (the lead, after order 158, PR #532): 3.5.** The story has its beginning, and with that it is whole. All four newcomers wanted the brother back; the two who had met him on the first page put him first, the two who had not put the next level first (`apps/viking/tools/review/o158/after.md`). The builder proposed a step up. They are machines, and no person has met any of it: the score is the first to be looked at when Lars has played it.

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.5.** The story is whole, from the first flag to the bottle cap. Both newcomers told the end back, and neither was sure whether the brother meant to die, which is how it is meant (`apps/viking/tools/review/o157/after.md`). "It paid off everything since the first level." The builder proposed a step up. They are machines, both began before the last stomp, and no person has met any of it: the score is the first to be looked at when Lars has played it.

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.5.** The raven is on all of line 2, and says what he blames himself for. Both newcomers took the talk in the cranes for the best of the three levels, and neither knew what he blames himself for, for they had not been at Ekeberg (`apps/viking/tools/review/o156/after.md`). The story has no end yet, and no person has met any of it.

**Held on 1 January 2027 (the lead, after order 155, PR #526): 3.5.** Line 2 has somebody in it who wants something, and the answer at Ekeberg is somebody's: six of six readers of stills say so, where it was none of six (`apps/viking/tools/review/o155/after.md`). In play two of three newcomers heard a voice. They are machines, and no person has met any of it.

**Held on 1 January 2027 (the lead, after order 154, PR #524): 3.5.** The first half of the story is whole in the game: a brother is missing, he dies, and the two go to fetch him. Both newcomers said whose errand it is (`apps/viking/tools/review/o154/after.md`). They are machines, and Lars has not met any of it: the score is the first to be looked at when he has.

**Held on 1 January 2027 (the lead, after order 153, PR #522): 3.5.** The story has its hinge, in the game and not behind an address. Both newcomers told it back rightly and called it the best thing they had met (`apps/viking/tools/review/o153/after.md`). They are machines, neither understood that the word in the sky was an answer, and Lars has not met any of it: so the score stands, and is the first to be looked at when he has.

**Held on 31 December 2026 (the lead, after order 152, PR #520): 3.5.** He is in the first eight levels now, and the brother has become somebody. Both newcomers told the two of them back rightly, and both stopped at «Jeg bar ham.» (`apps/viking/tools/review/o152/after.md`). They are machines that read a screen, nine levels have nothing yet, and Lars has not met him: so the score stands, and is the first to be looked at when he has.

**Held on 31 December 2026 (the lead, after order 151, PR #518): 3.5.** The story goes on for three levels more, found and not told: he wants something, tries, and does not get it. Both newcomers could say what has become of the brother; neither saw that anything on the way had to do with him (`apps/viking/tools/review/o151/after.md`). Four levels of seventeen, and Lars has not met him: so the score stands.

**Held on 31 December 2026 (the lead, after order 150, PR #516): 3.5.** There is somebody to follow, and something to do for him. Two of two newcomers with the raven said what the game is about, and none of two without him (`apps/viking/tools/review/o150/after.md`). It is one level of seventeen and six lines, the brother is only spoken of, and Lars has not met him: so the score stands, and 4 is near once line 1 is told.

**Target 3 to 5 and weight 1 to 3 on 30 December 2026 (the lead).** Lars, 29 and 30 December 2026: the game is "missing... intent i think", he misses "a good story, and a motivating goal", and the story is to be "at the level of a great literary work" (#503, ADR 0132). What stands below was written when it was one of the lightest aspects there are.

**Held on 30 December 2026 (the lead, after order 147, PR #512): 3.5.** The first scene of the story can be seen, by its address (`apps/viking/tools/review/o147/after.md`): the raven has a brother, and loses him. Of fifteen blind readers of the page as it is told now fourteen knew at its end that he had died, though several were not sure at the picture itself. Nothing of it is in the game yet, so the score stands.

**Held on 25 December 2026 (the lead, after order 131, PR #462): 3.5.** Between the first minute and the encore he was a name on signs. Now he is seen once more on the way, and he has seen the viking. It is above its target already.

**Moved on 25 December 2026 (the lead, after order 128): 3 to 3.5.** The independent look's reason for 3 was that the villain is a poster until the encore. Since order 128 (ADR 0106, PR #453) the first visit to Langkaia begins at a calm quay, and he turns it to neon in five seconds without a word: back turned, one pose, a ring from his finger, a kiss, his wig left hanging (`apps/viking/tools/review/o128/after.md`). The cards' premise is seen, and he is somebody. Not higher: between that and the encore he is still a name on signs, the hero is mute, and nobody outside the work has seen it.

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 3.** The villain is a poster until the encore. Order 128 is about that.

Red team: uphold (3 to 3). Premise paid off at the end, told by several routes; mute hero and late villain are weight-1 flaws.

**Score 3 (target 3), confidence medium.**

**What is there.** A premise in four lines on the opening card (`apps/viking/src/game/story.ts:34`); a beginning, middle and end whose endings return to the opening's jokes; story by several routes (cards, about 60 signs, bubbles, a talk panel with faces at the encore, a sign at Langkaia that retells it). Each boss has a line as it wakes; Loki about a dozen. The rules express the story: a stomp breaks the glamour, a rune lifts it, the encore's pieces come off with hits. Enemies are the place's own creatures, glammed.

**What is missing.** The hero has no lines and shows his expressions only in the encore's panel. Loki is named at the start and met only at the very end, by decision (ADR 0058). The stakes are a joke line, told, not felt.

**Checklist (must items).** W1.1-1 met. W1.2-1 met.

**Gaps.**
- **G91** (W1.5; impact 1, effort M): Loki is met only at the very end; nothing builds him up across sixteen levels.
- **G92** (W1.4; impact 1, effort S): The hero has no reactions outside the encore's talk panel.

## W2 World, setting & sense of place: 3.5 of 5 (target 4, weight 2, confidence medium)

**Held on 2 January 2027 (the lead, after order 160, PR #536): 3.5.** Three places hold something more of who has been there. The box in the mill wheel is not read as a nesting box by anybody.

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.5.** Gamlebyen was ruins with blocks behind them. Now one meets a stave church, St. Clement's, a horse mill, a treadwheel crane and a wall with shields, and at the end the old town whole in the morning. Lars has not been asked again whether it feels like Oslo.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.5.** Bjørvika is the part of Oslo that is always being built, and all his parts turn into belongs to a building site there; the end is a custom of the trade, the wreath when the highest beam is up. Lars has not been asked again whether it feels like Oslo.

**Held on 28 December 2026 (the lead, after order 141, PR #491): 3.5.** The lake is a nature reserve in spring, and now one sees what is done there in spring: everybody builds. Mallards, geese with goslings, a coot, thrushes and two grebes are birds of that lake. Lars has not been asked again whether it feels like Oslo.

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.5.** What the ball leaves behind is an evening on that hill: a hare, a cabin with its lamp on, stacked wood, lanterns of snow, somebody pulling a sleeper home. The hole behind the forest is gone. Lars has not been asked again whether it feels like Oslo.

**Held on 27 December 2026 (the lead, after order 139, PR #485): 3.5.** The park is about people who hold one another, and that is what each flag gives back. Lars has not been asked again whether it feels like Oslo.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.5.** At each flag in the forest something is taken away and something quieter comes, and it stays. At Bygdøy what comes back is what the museums keep. Lars has not been asked again whether it feels like Oslo.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.5.** Each flag at Gamle Oslo changes the largest thing on the screen for good, and what comes back is a clear winter night as the town has them. Lars has not been asked again whether it feels like Oslo.

**Held on 26 December 2026 (the lead, after order 133, PR #467): 3.5.** Akerselva now shows that cloth was made there to somebody who reads no sign, and what each flag gives back is what the thing was for: a bunad, a bale of sailcloth, the day's washing, the map of the lines. Lars has not been asked again whether it feels like Oslo.

**Held on 25 December 2026 (the lead, after order 131, PR #462): 3.5.** Karl Johan on 17 May with the wrong man on the balcony, and the ski jump in a knitted hat, are jokes only this town can have. Lars has not been asked again whether it feels like Oslo.

**Held on 25 December 2026 (the lead, after order 129, PR #456): 3.5.** Fourteen posters of places, a town clock or a path's sign and a heron, an urn or a kick-sled are new, and a flag now gives the place back. But they are landmarks still, in a row, and Lars's word that it "doesn't feel like Oslo" is older than all of it and has not been asked again.

**Moved on 25 December 2026 (the lead, from the independent look of 24 December): 3 to 3.5.** An independent look ([`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): the world is no longer silent, its sound follows the hour and the weather (ADR 0099, 0100), small things answer him (`src/alive/answers.ts`), and the signs carry true local facts. Not higher: the places are landmarks in a row, there is little to find beyond the signs, and Lars's one recorded verdict (28 November) was that it does not feel like Oslo.

**Held after order 126 (the lead, 24 December 2026): 3.** Four more places are told by their light: the forest at night, Kruttverket's windows on the snow, a station under the city, a lake in mist. The implementer proposed 3.5. Held on the same condition as after order 124: 3.5 if Lars knows a place by its light alone.

**Held after order 124 (the lead, 23 December 2026): 3.** Four places are now told by their light: the Opera lit from inside, the ship hall's high windows, the lodge's windows on the snow, the break in the rain at Rådhuset. 3.5 if Lars knows a place by its light alone (order 124's issue for him).

**Held after order 117 (the lead, 22 December 2026): 3.** Since order 117 (#409): Sagene kirke reads as a church, with its clock, four corner pinnacles and copper spire, at desktop size and upright at the river's middle (between x 1,500 and 2,080 upright the near terrain hides it, #418); Bygdøy looks across the fjord twice, the second time to the Opera and the Barcode, small. The world is still silent (A2.4). 3.5 if Lars recognises Sagene and the Opera (#419).

Red team: uphold (3 to 3). Sixteen real, recognisable Oslo places (Opera, Akershus, Vigeland) are strong; the silent world is counted in A2.4.

**Score 3 (target 4), confidence medium.**

**What is there.** Sixteen real Oslo places, each its own level and name, joined by the T-bane line map (ADR 0006): the game's identity, and done with commitment (the Opera, the Akerselva mill, Vigeland's statues on the bridge in `06-akerselva.png` and `12-vigelandsparken.png`). The world's rules are written: natural colour and quiet belong to Oslo, neon and noise to the glamour (ADR 0058), and the picture follows them. About 60 signs and per-place props carry evidence of what a place is (ADR 0051). Crowds, trains, ferries and birds give life in the picture.

**What is missing.** The world is silent: no sound of place, crowd, water, wind or weather (A2.4), so the "quiet is Oslo" rule is kept by absence rather than by a calm soundscape. Time of day and weather change the sky and the tint, not the sound. Optional lore is thin and uncounted: the signs are on the path.

**Checklist (must items).** W2.1-1 met. Others unchanged.

**Gaps.**
- **G67** (W2.5; impact 2, effort M): The world is silent: no sound of place, crowd, water or weather.

## W3 Tone, humour & writing: 3 of 5 (target 5, weight 3, confidence medium)

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.** One critic listened to nothing but the Norwegian (`docs/games/story/whole.md`). The raven's, the brother's and Loki's own voice are told from each other without names. The opening text and some of the signs are heard as translated. The lines two or more stumbled over are in a table for Lars, each with two proposals.

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.** The story's words are all in the game. "Did what work?" and "Forget it." amused both newcomers (`apps/viking/tools/review/o157/after.md`). The score moves when a person has laughed.

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.** "It worked once." made both newcomers smile (`apps/viking/tools/review/o156/after.md`). The score moves when a person has laughed.

**Held on 1 January 2027 (the lead, after order 155, PR #526): 3.** "Idiot." and "His hearing goes when he's dead." are what the newcomers wrote down and came back to (`apps/viking/tools/review/o155/after.md`). The score moves when a person has laughed.

**Held on 1 January 2027 (the lead, after order 154, PR #524): 3.** One of two newcomers laughed out loud at the third line, and there, and not before (`apps/viking/tools/review/o154/after.md`). No line was written for it. The score moves when a person has laughed.

**Held on 1 January 2027 (the lead, after order 153, PR #522): 3.** No new line was written. «Keeph uph» made both newcomers laugh a moment before the hand (`apps/viking/tools/review/o153/after.md`). The score moves when Lars or a player has said so.

**Held on 31 December 2026 (the lead, after order 152, PR #520): 3.** Both newcomers called the lines by the fire the best writing in the game, and laughed on the way to the last one (`apps/viking/tools/review/o152/after.md`). The score moves when Lars or a player has said so.

**Held on 31 December 2026 (the lead, after order 151, PR #518): 3.** «Samme vind. Finere ord.», and a poster that says who has paid: both newcomers laughed at both (`apps/viking/tools/review/o151/after.md`). They are machines; the score moves when Lars or a player has said so.

**Held on 31 December 2026 (the lead, after order 150, PR #516): 3.** «Det hender.» is funny without a joke, and now there is a face that says it (`apps/viking/tools/review/o150/after.md`). The newcomers liked his dry way best of all, unasked. They are machines; the score moves when Lars or a player has said so.

**Held on 31 December 2026 (the lead, after order 149, PR #514): 3.** Two jokes without a word: the troll under its parasol, and the plough that ploughs him in (`apps/viking/tools/review/o149/after.md`). Nobody has laughed yet, so the score stands.

**Target 3 to 5 and weight 1 to 3 on 30 December 2026 (the lead).** Lars, 29 and 30 December 2026: the game is "missing... intent i think", he misses "a good story, and a motivating goal", and the story is to be "at the level of a great literary work" (#503, ADR 0132). What stands below was written when it was one of the lightest aspects there are.

**Held on 30 December 2026 (the lead, after order 147, PR #512): 3.** The words of the two scenes are Lars's. Of seventeen blind readers two felt something comic after the hand (at the brother who lies there, and at NEI), and all six who were shown it found the talk afterwards funny (`apps/viking/tools/review/o147/after.md`). They are machines, and Lars has not read it, so the score stands.

Red team: uphold (3 to 3). Short, dry, parallel in two languages. Nobody is on record as having laughed: confidence should be low.

**Score 3 (target 3), confidence medium.**

**What is there.** A written voice rule: dry, short, a fact left to be funny (ADR 0016), held across the story file. Humour rooted in the place and its manners (the sauna queue, a beer's price, ungritted stairs). Two lines a sign, every sign measured on five phone sizes in both languages (`apps/viking/tools/words.ts`). A test keeps both languages complete and in step. One word for one thing (glamour; in Norwegian synkverving).

**What is missing.** The encore's shouts break the no-exclamation rule (a showman's lines, but the rule says otherwise). No native reader has reviewed either language. The words carry wit and warmth; tension and wonder are left to pictures. Nobody is on record as having laughed. Whether the opening joke about a real politician lands is unknown (its risk is scored under X2.7, not here).

**Checklist (must items).** W3.1-1 met. W3.2-1 unknown. W3.3-1 met. W3.4-1 met. W3.4-2 unknown.

**Gaps.**
- **G93** (W3.4; impact 1, effort S): No native review of either language; nobody is on record as having laughed.

## V1 Art direction & visual identity: 4 of 5 (target 5, weight 3, confidence medium)

**Held on 26 December 2026 (the lead, after order 136, PR #476): 4.** Half of Gamle Oslo upright was an empty sky, and that half is now the picture (`apps/viking/tools/review/o136/after.md`). The builder proposed half a step there. The 5-anchor asks for an outside eye, and none has looked.

**Held on 25 December 2026 (the lead, after order 130, PR #459): 4.** The houses, the flags and what Loki has hung on them are seen a fifth larger upright. Nothing is drawn anew.

**Held after order 126 (the lead, 24 December 2026): 4.** The seven dark places have the same stepped light, edges and roads on water as order 124's eleven, so the game looks like one piece by night as well. The large flat faces upright (the ground, Stortinget's rock) are still flat, and no outside eye has looked.

**Held after order 124 (the lead, 23 December 2026): 4.** The same light, with the same grain, now ties each of eleven places together (ADR 0102). Held: the large flat faces it lies on (the ground upright, Bjørvika's far blocks) are still flat, five night places are without it, and no outside eye has looked.

**Moved after order 102 (the lead, 16 December 2026): 3.5 to 4.** Since order 102 (ADR 0084, amending 0073 point 8): every short label of the viking page is in the game's own letters on the game's plates: the map's Feel and Walk, the site's name and its links, Jernhaugen's bar inside the page, beside the bar's numbers, the cards' titles and buttons, the boards, the bubbles and the pad's words (orders 85 and 91). On fifteen pictures (five screens, an iPhone upright and on its side, a desktop) the pieces outside the hand went from 58 to 12; the twelve are running text kept in the system font by a written, stated contrast (the cards' paragraphs, the pause's line, the help line) and the raven's talk in the mound (`packages/maze`). With order 82's colour script and fourteen sky families, three of the 3-anchor's four faults are gone. Not more: shape language is still left to colour and rim (V1.4-2), the raven's talk is a second hand inside the mound, and whether a screenshot names the game is a person's call.

**Moved after order 82 (the lead, 12 December 2026): 3 to 3.5.** Since order 82 (ADR 0064): a written colour script, `docs/games/COLOUR.md`, gives each level its hour, weather, sky and mood, and each line a planned arc of light with its reasons; a colour strip tool shows it, and the plan was changed where the game differed. Ten levels that shared a sky with a neighbour now have their own; sky families across the game went from 4 to 14. Both faults the 3-anchor named for this (no colour script, several levels under one sky) are gone. Held at 3.5, not more: the interface's second, smoother hand (G34, G74) stands, and whether one screenshot names the game is a person's call that nobody has made.

Red team: uphold (3 to 3). One strong idea (calm Oslo, loud glam) and recognisable landmarks; the web chrome beside the pixel world is plain in both pictures (header of site links, smooth plates). 3 holds; 5 is far.

**Score 3 (target 5), confidence medium.**

**What is there.** A written style bible (PLAN.md section 3; ADR 0002: everything drawn in code) amended by later records (0039 colour says what a thing is, 0045, 0050, 0058 calm Oslo against loud glam), and held by tests (enemy colour distance from every ground, frame coverage, silhouette spacing, far-piece colours: `palette.test.ts`, `frames.test.ts`, `warning.test.ts`). One distinctive idea runs through the whole game: calm Nordic Oslo overlaid by 1980s neon glamour, from the line map's mirror balls to the encore stage. Landmarks (the Opera, the mill on the Akerselva, the Vigeland statues) and the pink, red-rimmed glam enemies make several screens recognisable (`docs/games/shots/06-akerselva.png`, `12-vigelandsparken.png`, `17-encore.png`).

**What is missing.** One hand on screen. The world and figures share a flat, simple pixel hand, but every word, the bar, the title card and the cards are smooth system-font HTML in a rounded cream or dark style: the first thing a phone player sees is a cream web card with a red pill button (`o69/shots/walk-mainA/extra390/01-kart.png`). The encore's two portraits are drawn at a much finer grain than anything else (`17-encore.png`). No colour script: levels differ by time of day, but no plan of colour across the sixteen exists (searched the handbook and DESIGN.md), and the earlier study found five day levels under one sky. Shape language is left to colour and rim (friend and foe told mainly by colour). The plain screens (a skyline, a brick wall, lollipop trees as flat discs in `06-akerselva.png`) could be any hobby pixel game.

**Unknown without a person.** Blind recognition of a screenshot; whether the whole feels like one thing.

**Checklist (must items).** V1.1-1 met. V1.2-1 partly (confirmed on three pictures). V1.3-1 partly. V1.4-1 met. Changed: none.

**Gaps.**
- **G33** (V1.3; impact 2, effort M): No colour script: sixteen levels coloured one by one, several under one sky, no planned arc.
- **G34** (V1.2; impact 3, effort L): The interface and words are a second, smooth web hand beside the pixel world (scored in I1.7). (Same gap as G74: not repeated in the gaps block.)

## V2 Pixel art & rendering craft: 4 of 5 (target 4, weight 3, confidence medium)

**Moved after order 105 (the lead, 19 December 2026): 3.5 to 4.** Since order 105 (ADR 0087, amending 0070 and 0086): where a material's hue cannot turn within the ratchet it has value steps and texture by its own logic, each new tone held no nearer any role than the material's own nearest (`held`, `alive/ramp.ts`; the colour tests unchanged): brick in courses with a lit top over a dark mortar line and now and then a lighter brick, marble in bevelled slabs with a soft vein, the quay's granite catching the light at its lit corner, a darker band under the water's lit top, sand ripples lit on top. Ekeberg's hillside oaks and its quarry birch are lit clumps drawn once and copied (the woods read as woods, not beads), and Korketrekkeren's snow goes down into the dusk's blue with drifts, a buried stone and a ski track from one cached strip (54 to 14 % plain; every level now under 40 % by both of order 104's bars). Draws fell at Ekeberg (-8 %) and Korketrekkeren (-15 %), the rest as they were. With orders 88 and 104, four of the 3-anchor's five buts are answered (ramps that turn or step, backdrops quietened, ground without a plain fill or a repeat, one rule for less than a pixel); the target is reached. Not 5: the props' wood and the levels' own stone have no lit tone, marble's and water's shades cannot turn, a second pixel size exists by design, and nobody has judged the hero's appeal or the materials at phone size in the hand.

**Moved after order 104 (the lead, 19 December 2026): 3 to 3.5.** Since order 104 (ADR 0086): the ground under the lane carries its material down in every level but Korketrekkeren: the textured set's earth darkens in clods from the second tile down, by lightness and the ramp's cooler shade, with roots, seams, stones and pebbles (sand: ripples and a shell) placed by each piece's key, and a level's own earth and concrete know their depth. Plain at a glance (one colour on 56 of 64 pixels of a cell), all levels 34 to 24 %: Ekeberg 65 to 12, Gamlebyen 59 to 18, Nordmarka 60 to 31. Blocks and deep earth come in eight variants with a water stain on two and a crack on two, so no wall in any level shows the same face twice side by side (2,571 pairs to 0, held by `tools/glance/repeat.ts`). The far layers are cut under Gamlebyen's jetty. No draw added, the run files and the ratchet as they were. Two of the three reasons for the hold after order 88 stand: brick, marble, the props' wood, sand, the water's shade and stone's light still keep one-hue ramps (#303 item 1), and nobody has looked in the hand; Korketrekkeren's snow is still 54 % plain and Ekeberg's trees are ellipses.

**Moved after order 88 (the lead, 13 December 2026): 2.5 to 3.** Since order 88 (ADR 0070): every material's ramp turns warmer toward its light and cooler into shade, about 16 degrees a step, within the role colours' ratchet; stone blocks have lit and shaded edges, earth lies in strata with stones, crowns are lit clumps drawn once and copied rather than flat discs, the lane's water is lit on top, the day's clouds are cumulus; what stands right behind the lane is quietened below the figures (23 loud views to 1); one rule for less than a pixel is written. The 4x crops read as stone, earth and leaves. Not more: brick, marble, wood and sand could not turn within the ratchet, stone walls still repeat four variants, and nobody has looked in the hand.

Red team: uphold (2.5 to 2.5). Integer grid and clean sheets; large flat two-tone fills (Akershus walls), disc trees, blocky clouds. Not raised.

**Score 2.5 (target 4), confidence medium.**

**What is there.** One grid at a whole-number scale: `viewFor` picks k whole device pixels per art pixel (`packages/pixelkit/src/stage.ts:25-32`), canvases drawn pixelated, depth canvases drawn at whole art pixels and nudged by the device-pixel remainder (`stage.ts:107-110`). One outline policy (red rim hurts, pale blue moves, near-black inside sheets; ADR 0039). One light direction (top left). Ramps of 3 to 5 tones per material. Every enemy has its own frames by rule and test. Ground is textured (ADR 0049).

**What is missing.** Craft beyond correctness. In the desktop shots the art is clean but plain: trees are flat discs in two tones, clouds flat white blocks, the bridge and quay large flat fills with speckle (`docs/games/shots/12-vigelandsparken.png`, `06-akerselva.png`); ramps stay within one hue (at most 40 degrees across the whole ramp, where the teaching sources shift about 20 a step), so materials read flat. A second pixel size exists by design (foreground at 1.5 times; soft glows; the system-font words). Detail is not placed where the eye should go: the Akerselva mill stands right behind the lane at full saturation and detail, as busy as the enemies in front of it. Ground tiles repeat visibly across wide walls. No stated rule for sub-pixel motion: the camera floors to art pixels (`camera.ts:57-58`) while depth canvases glide at device precision, two rules, never seen on a phone. On an upright phone the 10 x 14 hero is about 19 CSS px (k = 4 at 390 x 844, computed from `stage.ts:28-31` with `minWidth: 240`), so his face is a few device pixels.

**Unknown without a person.** The hero's appeal at phone size; whether slow layers step or shimmer.

**Checklist (must items).** V2.1-1 met (verified). V2.1-2 partly. V2.2-1 partly. V2.3-1 met. V2.4-1 partly (confirmed on `06-akerselva.png`). V2.4-2 partly. V2.5-1 unknown. V2.5-2 met. V2.7-1 (should) absent: no single written rule; two behaviours in code.

**Gaps.**
- **G35** (V2.2; impact 2, effort L): Ramps barely shift hue and large areas are flat two-tone fills; materials read flat.
- **G36** (V2.4; impact 2, effort M): Backdrops right behind the lane compete in detail and saturation with the enemies.
- **G37** (V2.7; impact 1, effort S): No single rule for sub-pixel motion (camera floors to art px, layers glide at device px).

## V3 Colour, light & atmosphere: 3.5 of 5 (target 4, weight 2, confidence medium)

**Held on 2 January 2027 (the lead, after order 158, PR #532): 3.5.** Oslo from above, by night, with its lights coming on, and in the morning: the one place where the glamour is seen to come (`apps/viking/tools/review/o158/after.md`). Nothing in the levels is drawn anew.

**Held on 30 December 2026 (the lead, after order 146, PR #507): 3.5.** Every level keeps its colours and its hour; the ground has a lit edge in the level's own light, and Ekeberg's wood lies a step further into the dusk than its lane.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.5.** A night that is dark and not empty: stars, shining night clouds, glow-worms, fireflies, and a test that none of it shows him anything he did not see before. The builder proposed half a step at Nordmarka. It still waits for somebody who looks at the dark places on a phone, and the best of it comes when a runner is already leaving.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.5.** The sky after Gamle Oslo's last flag is the largest and calmest the game has, and his light lies on snow, glass and copper until it goes. The builder proposed half a step. It still waits for what order 126 named: somebody who looks at the dark places on a phone.

**Held after order 126 (the lead, 24 December 2026): 3.5.** Since order 126 (ADR 0104) the seven dark places have a light that falls too, so every place but the mound's inside has one: a dark made of what stands there, lamps that reach the ground, warm against cold, and three sunrises that come up over seconds and lie on the ground. What he takes keeps its colour at every quality step. Of the three things that kept it from 4 after order 124 the first is done. Two stand: nothing beside him takes the light, and nobody has looked on a phone, where dark places are hardest. The implementer proposed 4. It moves to 4 if Lars finds the dark places right on his phone (order 126's issue for him) (`apps/viking/tools/review/o126/after.md`).

**Moved after order 124 (the lead, 23 December 2026): 3 to 3.5.** Since order 124 (ADR 0102) the light falls on what stands in it, in eleven places of sixteen and the encore: a lit side and a shaded one on every kept piece, the backdrop's own shapes cast on the ground, shafts, roads and nets of light on water, windows and lamps laid out on snow, stone and marble, and on him. What the assessment named as missing (no light on figures from lamps, no cast shade from buildings or props) is there for him and for every building in those places, and each has one thing no other has: the Opera as a lantern, the ship hall's falls of light, the lodge's windows on the snow, the break in Rådhuset's rain, the ring round Holmenkollen's sun. The palette test holds every colour of a place, under its most light and its most shade, 10 or more (CIEDE2000) off every role; with the light off every picture is as before to the pixel. The implementer proposed 3.5 and the lead agrees, from both contact sheets, before over after. Not 4: Nordmarka, Gamle Oslo, Stortinget, Gamlebyen, Østensjøvannet and the encore have none of it yet, nothing beside him takes it, and nobody has looked on a phone (`apps/viking/tools/review/o124/after.md`).

**Held after order 122 (the lead, 23 December 2026): 3.** Order 122 (ADR 0072 amended) kept each level's key light at the quality ladder's rung 1, where a weak phone had lost Gamlebyen's moon, its sky and its reflection (51.5 % of that picture, now 0.0 % against rung 2), and Østensjøvannet's sun and the encore's beams; the look at the page's own quality is byte-identical. A step for the look on the phones that need the ladder, not for the look itself; unseen on a phone by a person.

**Held after order 117 (the lead, 22 December 2026): 3.** Since order 117 (#409): upright, the night has its moon and halo where the wide view has them, lifted with the far view where the far ridge hides the kit's moon and never two (`render/upright.test.ts`); Kampen kirke reads against the night by its lit belfry and clock and the moon on its spire, nothing else lit. The aurora's broad band stays the wide view's alone upright, Nordmarka's night upright has no moon (#418), and nobody has looked at it on a phone. 3.5 if Lars finds the upright nights whole (#419).

**Moved after order 82 (the lead, 12 December 2026): 2.5 to 3.** Since order 82: him separated from every ground and sky by a colour test (10 or more CIEDE2000 in every hour each level can show; least 10.2 by day); neighbours' skies 11.5 to 40.6 apart where six pairs stood 0.3 to 1.3; the far layers fade toward each place's own horizon; Rådhuset's rain as weather. The implementer proposed 3 and the lead agrees. Not more while nobody has named a mood from a picture, the far views of five neighbour pairs stay under 10 apart, and lamps still light no figures.

Red team: uphold (2.5 to 2.5). Shared skies and day backdrops close in value to the lane are visible in the landscape sheet.

**Score 2.5 (target 4), confidence medium.**

**What is there.** One shared mechanism for day, evening, twilight and night tints; lamps, windows and pools come on after dark (`render/night.ts`; ADR 0054); night levels show moon, stars, an aurora band and lit windows (`own390/01-langkaia-0.png`). A test holds every enemy body colour a set CIEDE2000 distance from every ground, wall, sky, water and far colour in every level and tint (`apps/viking/src/render/palette.test.ts:232-245`). Haze per layer. Rain at Rådhuset, snow and mist in the snow levels, light cones at the encore.

**What is missing.** The hero is not in that colour test: the test iterates the enemy palette only (`BODY`), so his separation from grounds is unchecked, which matters because on a phone he is a speck of blue and white. Day backdrops are bright (measured brightness 0.67 to 0.70, before later haze work, not re-measured), close to the lane. Five day levels share one blue sky and cloud set (Langkaia, Rådhuset, Slottet, Holmenkollen, Vigelandsparken). No light falls on figures from lamps beyond a glow ring; no cast shadows from buildings or props. Clouds and trees are flat fills (`12-vigelandsparken.png`). No one has checked whether a mood can be named from a screenshot.

**Checklist (must items).** V3.1-1 partly. V3.1-2 partly, corrected from met: the test covers enemies, not the hero, so the item as written (the hero separated) is not held. V3.3-1 met. V3.5-1 partly.

**Gaps.**
- **G68** (V3.5; impact 2, effort M): Five day levels share one sky and cloud set; places differ mainly in props.
- **G69** (V3.1; impact 2, effort S): The hero's separation from grounds is not tested, and day backdrops sit close to the lane in value.

## V4 Readability & visual hierarchy: 3.5 of 5 (target 4, weight 3, confidence medium)

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.5.** By the Kon-Tiki what sinks no longer looks like what holds: three of three readers say where the raft ends, where it was none of three for certain (`apps/viking/tools/review/o156/after.md`). One crossing of many.

**Moved on 30 December 2026 (the lead, after order 146, PR #507): 3 to 3.5.** Along the proved ways 1,161 of 1,849 places he can stand on stood out by less than a glance needs; now 10 of 1,767 do, by one sign drawn in one place and held by a test in every level (`apps/viking/tools/review/o146/after.md`). Strangers with twelve pictures and 51 tops, two before and two after: 6 and 7 missed, then 2 and 1; 4 and 4 pointed at that are none, then none. The lead looked at 34 places drawn by lot, live beside new. Not more, because the line was moved after the drawing was made (by the first way of counting it is 1,261 and 297), five things still look like a floor and are none, and nobody has looked for the ground at a run on a phone (G38).

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.** Seventeen of the 47 worst edges are drawn so that they are seen from the air. By the count only Ekeberg's are much better, and the coins are not begun. The ball, the largest thing that moves in any level, takes nothing from what he must read, but for one look at a barrier on its way down.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.** Looks at a coin under 25 (CIE76) went from 3,991 to 1,356 of 13,734 by day, and from 3,624 to 493 after dark. That is what helps him; he himself waits, as since order 130, for somebody to look for him at speed on a phone.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.** The scarves no longer cross the first jump or the bells, and the white frame is only round a bell he can get to. With his things on and off, 23 of 5,649 looks fell under the line, nearly all of them coins, and no enemy. It waits, as since order 130, for somebody to look for him at speed on a phone.

**Held on 26 December 2026 (the lead, after order 135, PR #473): 3.** He is behind words nowhere along a proved route any more; it was 26 % of the time they were up, upright, and 17 % on its side (`apps/viking/tools/review/o135/after.md`). No enemy, ledge or near coin is behind them either, and a test holds it. The builder proposed half a step. It waits, as since order 130, for somebody to look for him at speed on a phone.

**Held on 25 December 2026 (the lead, after order 130, PR #459): 3.** Since order 130 (ADR 0109) he is 28 CSS px tall on an upright iPhone and a 360-wide Android, and 32 on a Pixel (23 and 27 before), in eight of the seventeen places, and every enemy, coin and sign there is a fifth larger; the least warning is still a second (`apps/viking/tools/review/o130/after.md`). The builder proposed half a step. It waits for the half of the 3-anchor that has been missing all along: nobody has looked for him at speed on a phone. And nine places are as they were, the second level and every boss among them.

**Held after order 95 (the lead, 15 December 2026): 3.** Since order 95 (ADR 0077): a fight's framing eases toward the boss (the serpent's jump eased, its swing 6.74 to 1.12); on a phone on its side the boss kept from under the thumbs (the plough clear of the pad 59 to 82 % to 77 to 88 %, the troll 93 to 99 % to 94 to 99 %), Frognerseteren's dragon heads clear of the bar on the Androids on their side; the lean toward threats counts what moves toward him, not his full run toward what he only faces (him within 16 px of the side 5.7 to 9.8 % of steps upright to 2.3 to 4.0 %), with no promise fault added; the troll's club turns to stone with it, the serpent's gold bursts at its head, its spit held where it struck. Held: upright the troll is wholly in view in 75 % of its fight and the plough in 51 %, because him and the boss fit one upright view only that often (a narrower arena, which changes the levels, is its own decision); the 3-anchor's missing half, the hero read at speed by a person, is untouched.

**Moved after order 84 (the lead, 13 December 2026): 2.5 to 3.** Since order 84 (ADR 0066, amending 0019): the upright view is at least 216 art px wide (240 before), so on the three phones measured everything is drawn a quarter larger: him 15 x 23 CSS px on an iPhone (12 x 19 before), the smallest tell 8 x 15. Upright by day he carries a warm rim, held 16.6 or more off every other colour role by the colour test. The encore's glitter is halved and kept off the stage floor's band, so the half point the encore cost is given back. Sizes are now measured in CSS px on three phones (G40). Not more: he is still small against a tall screen of sky, the camera now puts him near the view's side in 5 to 9 % of steps, and nobody has looked for him at speed on a phone.

Red team: uphold (2.5 to 2.5). Landscape reads at 3 (pink enemies pop); upright is a 2 (the hero a speck). The average holds if the owner plays both ways; if he plays upright, lower.

**Score 2.5 (target 4), confidence medium.** The positive half of the 3-anchor holds; the half point comes off for a flaw the 3-anchor does not name and the 1-anchor does ("effects and decoration hide the play"): the encore's glitter, in the finale.

**What is there.** A role code held across all levels and barred from scenery by test: red rim hurts, pale blue rim moves but is harmless, yellow paint says stand here, cyan corner brackets mark a door (ADR 0039; `warning.test.ts`). Threats stand out strongly by hot colour, rim and ground shadow in every shot looked at (`06-akerselva.png`, `12-vigelandsparken.png`); after dusk what moves is redrawn over the tint with rims and glows. A test keeps foreground pieces off anything he must read in the six tiles ahead (`apps/viking/src/alive/fore.ts:5-12`).

**What is missing.** On the main device the hero is found by position, not shape: on the upright contact sheet he is a speck of blue and white in a thin band (`o69/work/sheets/own390/01-langkaia-0.png`). Boss and enemy sizes at phone scale are unmeasured (HANDOVER lists the moose and the troll as small). The encore, the finale, buries the hero in hundreds of glitter pixels and light cones (`17-encore.png`, desktop: he is hard to find even there). Reading at speed is untested.

**Unknown without a person.** Time to find the hero on a phone; reading at speed and during effects.

**Checklist (must items).** V4.1-1 unknown (the picture suggests slow). V4.1-2 met. V4.2-1 met. V4.4-1 met. V4.5-1 met. Changed: V4.4-2 (should) stays partly, and the encore is worse than "the hero keeps a bright rim": at desktop scale he is lost in the glitter.

**Gaps.**
- **G38** (V4.1; impact 3, effort M): On an upright phone the hero is a 19 CSS px speck found by position, not shape.
- **G39** (V4.4; impact 2, effort S): The encore's glitter and cones bury the hero and the stage's threats.
- **G40** (V4.3; impact 1, effort S): Boss and enemy sizes at phone scale are unmeasured; two are listed as small.

## V5 Depth, parallax & layering: 3.5 of 5 (target 5, weight 3, confidence medium)

**Moved on 28 December 2026 (the lead, from the independent look the same day, [`reassessed-2026-12-28.md`](reassessed-2026-12-28.md)): 4 to 3.5.** The layers are rich, but on an upright phone the depth is a thin band between sky and dark ground. Judged from stills; confidence low.

**Held on 27 December 2026 (the lead, after order 138, PR #482): 4.** The 4 was given while nobody knew that upright the far layers jumped with him in eleven levels of sixteen, by up to 40 art px; it would have been lower had it been known. That is gone, every level is held to it by `render/still.test.ts`, and a far layer goes its share between two pixels too (`apps/viking/tools/review/o138/after.md`). So the 4 is earned now and not moved. The builder proposed half a step. For more, somebody must have scrolled it on a phone.

**Held after order 126 (the lead, 24 December 2026): 4.** Nordmarka's dark gives three more rows of depth, and mist lies between the rows in Gamlebyen and at Østensjøvannet. No layer and no speed is new.

**Held after order 124 (the lead, 23 December 2026): 4.** The farther rows go down in value so that the light between them stands out, and cast shade joins the street's backdrop to the ground in eleven places. No layer and no speed is new.

**Moved after order 103 (the lead, 16 December 2026): 3.5 to 4.** Since order 103 (ADR 0085, amending 0063): between the mid-ground at 0.6 and the lane, where there had been only motes, a seventh depth canvas at 0.8 carries each place's own things (lamps lit after dusk, trunks, birches, spruces, railings, fences, masts, bollards, columns, the churchyard wall, reeds, flags, light towers), sparse, softened into the level's air, a few nearer at 0.9, with its own share of the vertical, in every level and the encore; a farther mid-ground row at 0.5 at four levels. The distinct speeds a level carries are counted and held by `alive/speeds.test.ts` (V5.1-3 met): on its side across most of the route 9 to 11 in 15 of 17 levels (6 to 9 before), 10 to 13 anywhere; upright 11 or more but Stortinget's 9. The lowest figure contrast against the new layer 7.7 (colours, not crossings). The lead's hold after order 96, no new speed or layer, is answered. Not more: Akershus and Stortinget stay at 7 on its side, the upright night is still 29.6 to 34.8 % plain at Slottet, Østensjøvannet and Stortinget, and nobody has scrolled it on a phone (the 5 asks a person to call it smooth and deep).

**Held after order 96 (the lead, 15 December 2026): 3.5.** Since order 96 (ADR 0078, amending 0068 and 0064): upright, the tall sky of every level and the encore holds something at every hour (high thin cloud, low cloud along the far ridge's foot lit by the town after dark, the moon's halo, gulls by the sea and the river, a plane's light crossing slowly, the grey cover's underside), plain sky at most 25 % in every level by `upright.test.ts`'s count (Gamlebyen 36.7 to 21.1), held under 30 % by the test; the kit's snow kept off the stretch he reads on the viking page (Holmenkollen, Gamle Oslo and Langkaia's winter sky from every frame to none, counted by `airFaults`); the mid-ground's pops where the street steps 19 to 0. Held: the far layers are quieter and fuller but not deeper (no new speed or layer), by the eye's stricter count the night stays at 30 % or more at Slottet, Østensjøvannet and Stortinget, and nobody has seen the sky move on a phone.

**Moved after order 86 (the lead, 13 December 2026): 3 to 3.5.** Since order 86 (ADR 0068, amending 0063): the air moves on its own in every level, chosen for its place, hour and mood, at up to four depths (far mist, smoke and flocks at 0.3; chimneys and funnels smoking and birds wheeling in the mid-ground at 0.6; motes just behind the lane at 0.85; two to four motes in front at 1.5), sparse and slow, still under reduced motion, and held off the stretch he reads by the frame walk on every route. Layers moving on their own rose from 2 to 5 a level to 4 to 9 (V5.1-2 met). Upright the band rests on a near bank 60 to 68 art px under his feet (about 155 before); five far views take their own light, every pair of neighbours now 11 or more apart; mid-ground pieces sink at water instead of popping (489 pops to 19). Not more: nobody has scrolled it on a phone, Gamlebyen's night sky is as plain as before, and the kit's snow still falls over the read zone.

**Moved after order 81 (the lead, 12 December 2026): 2.5 to 3.** Since order 81 (ADR 0063): six depth canvases every level (0.12, 0.2, 0.4, a hazed mid-ground at 0.6, the street, a near band at 1.5), 6 to 9 scroll speeds by level (were 3 to 7) and four more in the upright sky; a near band of dark shapes fitting each place along the foot of the view in all sixteen levels and the encore, held under the lane by the frame walk; each layer its own share of the vertical, eased toward 32 px, with a gap test at every level's camera extremes; three cloudlet bands and a far ridge in the upright day sky. The implementer proposed 4; the lead gives 3 while nobody has scrolled it on a phone: the band sits far below the lane upright and frames little there, the night and twilight skies are still about as plain as before, and a few band pieces read as dark blocks cut by the view's foot.

Red team: uphold (2.5 to 2.5). Four layers with aerial fade are visible (Vigeland's three tree bands); no foreground in seven levels; Akershus is walls, not layers. Competent but thin, at target 5.

**Score 2.5 (target 5), confidence medium.**

**What is there.** Four depth canvases scrolling at 0.12, 0.2, 0.4 and 1 of the camera (`apps/viking/src/main.ts:86`), plus per-piece speeds in some level files and receding water or snow planes (`alive/depth.ts`). Aerial fade toward the air by layer (0.5, 0.4, 0.3; `render/haze.ts:13`), visible as three tree bands from pale to calm in `12-vigelandsparken.png`. Each depth canvas glides at device-pixel precision, so parallax is smooth by design. A shadow grounds every figure. Gulls, water, flames, flags and smoke move on their own clocks.

**What is missing.** Layers and things in front. Four canvases against the model's floor of 5 distinct speeds and Open Surge's up to 15. Fifteen foreground pieces in the whole game (`apps/viking/src/alive/fore.ts:29-38`): one post or mast in five levels, two or three in four, none in seven (Stortinget, Vålerenga, Bygdøy, Vigelandsparken, Korketrekkeren, Bjørvika, Gamlebyen), and none under reduced motion. In a 60 to 100 s level one mast passing once is barely seen. No vertical parallax of its own on upright screens (a fixed lift only), which matters because the upright phone shows mostly sky above the lane (`own390/01-langkaia-0.png`). Nothing is softened for focus. This is the owner's named love, at target 5, and it is one of the thinnest parts of the picture.

**Unknown without a person.** Whether the scrolling feels smooth and deep on a phone.

**Checklist (must items).** V5.1-1 partly (4 canvases verified). V5.2-1 met. V5.3-1 partly (15 pieces verified, by level). V5.5-1 unknown. V5.1-3 (should) absent: speeds are not counted per level anywhere.

**Gaps.**
- **G41** (V5.3; impact 3, effort M): Fifteen foreground pieces in the whole game, none in seven levels; nothing frames the lane.
- **G42** (V5.1; impact 3, effort L): Four scroll speeds; no layered mid-ground; the upright sky is empty.
- **G43** (V5.5; impact 2, effort S): No vertical parallax on tall screens and climbing levels.

## V6 Animation & effects: 3.5 of 5 (target 4, weight 3, confidence low)

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.5.** The raven has ten looks more from near, and a board comes up out of the floor (`apps/viking/tools/review/o157/after.md`). The builder proposed a little more. Nobody has watched any of it on a phone.

**Held on 27 December 2026 (the lead, after order 138, PR #482): 3.5.** The moon and a cloud come by degrees, and lamps far off no longer hop. Nobody has watched it on a phone.

**Held on 25 December 2026 (the lead, after order 132, PR #464): 3.5.** 23 looks have poses with a thought in them, where each had a cycle of four (`apps/viking/tools/review/o132/after.md`). The builder proposed half a step. It waits for what it has waited for since order 94: nobody has watched any of it at speed on a phone, and 21 enemies, most of them those who throw, are not drawn yet.

**Held after order 99 (the lead, 15 December 2026): 3.5.** Since order 99 (ADR 0081): G45 is closed. Each boss has a hit reaction of 4 stages (the troll 12 different drawings a hit, the plough 20, the serpent 12, Loki 56; before 1 or 2, or 8 with the plough's beacons) and an end of 6 to 11 frames (the troll to stone limb by limb, the plough's blade and lights, the serpent's hiss and sinking, Loki's thermos and nod); everything outside them is byte-identical to before. Held: of the three reasons for not 4 after order 94, one is gone; nobody has watched any of it at speed on a phone, and the classic body still runs on the kit's 4 frames with sliding feet.

**Moved after order 94 (the lead, 15 December 2026): 3 to 3.5.** Since order 94 (ADR 0076): the snappy body runs on 8 frames of its own (contact, down, pass and up for each foot), advanced by the ground he covers, 2 px a frame on a 16 px stride, so a planted boot slides 0 px a step at his run (from 2.0 at the worst and 1.33 on average; held by `alive/him.test.ts`); the cape's tail and the pompom a frame behind the body's bob; a take-off pose on the step he already rises (nothing delays a press); a turn on the spot seen from the front for one step; the breath and the blink only after 30 steps standing and never with a threat within 48 px. Not 4: nobody has watched him run at speed on a phone; the bosses are unchanged (G45); the classic body keeps the kit's 4 frames and its feet still slide (1.45 px a step on average).

**Moved after order 83 (the lead, 13 December 2026): 2.5 to 3.** Since order 83 (ADR 0065): a lost life is seen. A half-second beat where he was hit: the blow held in the hurt red, thrown up and back bareheaded while his helmet tumbles away (new per-pixel frames in his sheet), flat on his back with dust, the dark, then the flag; a still beat with reduced motion; Game over shown over him lying there. One of the three faults behind 2.5 is gone; the 4-frame run and the take-off without anticipation (G44) stand.

Red team: lower (3 to 2.5). Enemies are well animated (crab 8/6/12 frames). The hero runs on 4 frames, takes off and lands in one pose (stomp strip), has no death animation (he reappears at the flag in the same step), and bosses use enemy machinery at the snapshot. Players notice the missing death.
Decision: 2.5. RED: the hero runs on 4 frames, takes off and lands in one pose, has no death animation (him.ts:71-85; o73 stomp strip). Taken at the snapshot; order 77 would move the bosses' part, not the hero's.

**Score 3 (target 4), confidence low.** Scored at the snapshot. Order 77 (pending) would add turn drawings for the troll and the plough, the serpent's tail drawn where it strikes and the serpent sinking: if merged, V6.4-2 moves toward met and V6 toward 3.5.

**What is there.** Every hero state has a pose: a breathing idle with a blink, a 4-frame lean run, skid and turn, stretch, fall, feather, landing dips, dash, crouch, shield, sledge, raft (`apps/viking/src/alive/him.ts:71-85`). Every enemy has idle, move, turn, stomp and hit by rule and test; the crab strip shows 8 move, 6 idle and 12 turn frames. The cape streams and the pompom sweeps back. Dust, a dash streak and the feather's trail are in style. Ferries, lifts, trains, a Ferris wheel, bells, crowds, water and flames move.

**What is missing.** The run is 4 frames (`MOTION.lean`, `him.ts:73`), lean against the 6 to 8 the 5-anchor asks. No wind-up before a jump or a dash; the hop strip (`o73/shots/strips-after/hop.png`) shows a handful of discrete poses (stand, rise, tuck, fall, land) with no squash or stretch of the body. No standing turn. Bosses share the enemies' machinery at the snapshot. A lost life has no death animation for the hero: the rules put him back at the flag in the same step.

**Unknown without a person.** Whether motion reads as weight at speed; loop seams; whether the answering props read in play.

**Checklist (must items).** V6.1-1 met (verified). V6.3-1 partly. V6.4-1 met. V6.4-2 partly at the snapshot (confirmed: the order 77 commits are in the checkout's `bosses-in-motion` branch, not in 3bc0ec5).

**Gaps.**
- **G44** (V6.1; impact 2, effort M): The run is 4 frames and the jump has no anticipation or body squash.
- **G45** (V6.4; impact 2, effort M): Bosses are animated with the enemies' machinery (order 77 pending addresses turns and the serpent).
- **G46** (V6.1; impact 2, effort S): The hero has no death or lost-life animation; he reappears at the flag in a step.

## A1 Music & score: 3.5 of 5 (target 5, weight 3, confidence low: nobody has heard it)

**Held on 26 December 2026 (the lead, after order 134, PR #469): 3.5.** Five instruments of the places' own on the theme's notes, in tune with whatever plays, measured under the coin. Nobody has heard one.

**Held after order 121 (the lead, 23 December 2026): 3.5.** Since order 121 (ADR 0100's head note) a lost life is heard as music (A1.4-3): the dip lands on the piece's next beat with a fall of the motif's notes, A G F E D and the open fifth plucked low, in the key of either line, 9 dB under the lost life's own sound; never after the screen's own dark, so most falls (60 % with the beat's own dark, 80 % with a press) come at the dark rather than on the beat. One of the two reasons order 120 named for not 4 is met by design; the other, that nobody has heard a note of it, stands.

**Moved after order 120 (the lead, 22 December 2026): 3 to 3.5.** Since order 120 (ADR 0100) the score has the structure of the 5-anchor that a synth can hold, short of being heard. Places have their own palette (A1.3, A1.2-2): line 1's piece plays in four moods by place, as line 2's in three: the harbour as order 79 wrote it, the city's fiddle and court over a march, the snow's ringing glass over the drone alone (room for the troll's and the plough's beat), the river's flute over running eighths; all D Dorian with the motif where it was, by test, and each told from every other by two voices or more. A loop long enough for the time spent with it (A1.5-3): walking line 1 the longest stretch of one loop is the harbour's three levels, 216 s of good runs, 2.8 times round, where it was ten levels, 684 s, 8.9 times. Stems that thin and swell with play (A1.4-1): a level's piece is a floor and a top, the top down over a bar after 4 s standing still and back as he moves on or a boss wakes, 0 to 4 turns a minute on the runs. Stingers at events (A1.4-2): a bench first sat on, the cheese and the bracteate each have a phrase of the motif on the next beat, quieter than the event's own sound. The implementer proposed 3.5 and the lead agrees, as A3 was moved after order 119 on its measurable half. Not 4: nobody has heard a note of it (the waits-for-lars issue); a lost life is still only a dip (A1.4-3); whether anyone hums it is unknown.

**Moved after order 80 (the lead, 12 December 2026): 2.5 to 3.** Since order 80 the score covers the game (ADR 0062): line 2's own piece in three moods (D Aeolian, the motif augmented on a horn), a layer for each boss that comes in on a bar and falls when it is beaten, the theme once at a line's end with a Picardy third, a sound of place in every level. The implementer proposed 3.5; the lead gives 3 while nobody has heard a note.

**Moved after order 79 (the lead, 11 December 2026): 1 to 2.5.** Since order 79 (ADR 0062) every level and the line map have music and the maze a written silence: an original theme in D Dorian on the map, line 1's piece made from it in all sixteen levels (line 2 borrows it until order 80), its two-bar motif returning, every loop without a seam by test, fades instead of cuts. The implementer proposed 3; the lead gives 2.5 until a person has heard it, and while the bosses have no layer, the ending no music and line 2 no piece of its own.

Red team: uphold (1 to 1). One adaptive piece at the encore; none in sixteen levels, the bosses or the map. The 1-anchor fits exactly.

**Score 1 (target 5), confidence high** for coverage (absence is plain in code); the quality of the one piece is unheard.

**What is there.** One original glam-rock piece for the encore, written as data for the kit's synth (`apps/viking/src/game/tune.ts`, 286 lines): a one-bar intro as Loki wakes, a 16-bar loop (1,792 steps, about 30 s), four layers (drums, bass, riff, lead) of which one drops with each piece of glamour knocked off (`tune.ts:34`, `PLAYS_BY_HITS`), and a few plain notes once when the stage lights go plain. It carries no real song or riff by rule (ADR 0050, 0052). That is adaptive music done properly, in one place.

**What is missing.** Music everywhere else. The page asks for music only from a level's `music` field (`apps/viking/src/main.ts:1492`); only `apps/viking/src/levels/encore.ts` sets one (grep `music:` in `levels/`). So 16 levels, three boss fights, the line map, the cards and the ending play with no music. The only recorded decision of silence is the maze's (ADR 0007; `docs/adr/README.md` has no other decision on music). No theme for the hero or for Oslo; nothing for the calm half of the game's own theme (ADR 0058), so the "calm Oslo against loud glam" contrast is not heard. No fades: the tune stops when the page stops scheduling it.

**Unknown without a person.** Whether the encore tune is good, whether its loop has a seam, whether it tires in a long encore.

**Checklist (must items).** A1.1-1 absent (1 scene of 17 levels; map, cards and ending none). A1.2-1 absent (one piece, no returning motif). A1.2-3 met. A1.3-1 absent. A1.5-1 unknown. A1.6-1 partly (fits the glam side; the calm side has nothing to fit).

**Gaps.**
- **G10** (A1.1; impact 3, effort XL): Sixteen levels, three bosses, the line map and the ending have no music and no decision of silence.
- **G11** (A1.2; impact 3, effort L): No theme for the hero, Oslo or the calm side of the game's theme; no motif can return.
- **G12** (A1.3; impact 2, effort L): The three boss fights have no music.
- **G13** (A1.5; impact 1, effort S): Music stops by a hard cut on cards, deaths and page hide.

## A2 Sound effects, ambience & voice: 3.5 of 5 (target 4, weight 3, confidence low)

**Held on 1 January 2027 (the lead, after order 153, PR #522): 3.5.** Half of the round is sound, most of it sound that stops, and nobody has heard it (`apps/viking/tools/review/o153/after.md`).

**Held after order 119 (the lead, 22 December 2026): 3.5.** Since order 119 (ADR 0099, #218): every bed changes with the hour and the weather, as data per kind (at night quieter, darker and sparser, its day birds gone, an owl in the park; dusk and a light summer night between; small birds in the forest by day; the river's water all night; muffled in snow; a far rain's hiss in Rådhuset's day), follows the real sky and the T key over four seconds with no cut, and every variant is on the listening page; eight levels now play their own hour by default. The stone, the arrival, the boss's hit and the glug have about 30 % of their energy over 250 Hz (from 8.5 to 16.1 %), as the door, the gate and the thud since order 116 (#415 item 2). A2.4 is no longer a bed by kind alone. Held: nobody has heard any of it (the waits-for-lars issue).

**Moved after order 107 (the lead, 20 December 2026): 3 to 3.5.** Since order 107 (ADR 0089): the hero has a voice, built of the synth's sines at the harmonics of a low fundamental (a closed vowel, its formants near 500 and 1,000 Hz, nothing under 250 Hz): a breath of effort on a held high jump or a dash (at most once in five seconds), a grunt when hurt, a lower grunt landing from a great height, a sigh under a lost life's notes; 11 takes, played in turn and varied. Talk blips for six speakers, sounding in play for Loki's five spoken lines (the others have no line in their own voice yet). The interface clicks when a button is pressed and the pause comes or goes, and ticks when keys or the gamepad move between a card's buttons. All on the listening page. The mix held: every level's minute of play within 0.1 LU of before, true peak at most -1.2, the 28 margins identical, `--check` passing. With order 78's variation and order 79's beds, three of the 3-anchor's five "but" clauses are gone (identical repeats, no beds, no voice: G48, G47, G50); the touch pad stays silent by choice (the jump and dash it makes sound already). Not 4: nobody has heard a sound on any device (G49), and blips sound for one speaker only.

**Moved after order 79 (the lead, 11 December 2026): 2.5 to 3.** A bed of sound for every place since order 79 (eight kinds: harbour, street, tunnel, snow, forest, river, park, lake), so the 3-anchor's "no ambient beds" no longer holds, and order 78's variation. No voice for him, a silent pad, nobody has listened.

Red team: lower (3 to 2). The 3 rests on coverage (A2.1 4); ASSESS's own sub-scores are variation 0.5, ambience 0, voice 1, quality unknown. Nobody has heard a sound. On touch the first tap cannot start audio; iPhone's silent switch may mute everything.
Decision: 2.5. ASSESS 3 (full event coverage) and RED 2 (variation 0.5, ambience 0, voice 1, never heard; sfx.ts:63-83) both evidenced, a point apart: midpoint, low confidence.

**Score 3 (target 4), confidence low** (nobody has heard a single sound; the host's browser plays none). Every flaw below is one the 3-anchor's "but" clause names (identical repeats, no beds, no hero voice, a silent pad, nobody listening), so by the rule in Calibration it sits at 3; the phone-speaker problem is scored once, under A3.

**What is there.** Every event has a sound (ADR 0040): 39 page voices and 26 kit sounds, all from one small Web Audio synth (oscillators and filtered noise), in one stated family (square and triangle blips for him, noise for water and wind, a pentatonic set for pickups; `packages/pixelkit/src/sfx.ts` header). Creatures have synthesised voices (troll growl, plough rev, serpent rear and hiss, goat bleat). Coins climb a ten-note scale, so a chain of pickups rises. A test separates hit, stomp, block and dud by register and noise.

**What is missing.** Variation: the only `Math.random` in the synth fills the noise buffer once (`sfx.ts:81`); no voice varies its pitch or timing, so every footstep is the same 0.04 s burst from the start of the same buffer (`sfx.ts:130`; o70/sounds.md). No ambient bed anywhere: sound is events only, so with no music in the levels (A1) a level is silence broken by blips. The hero has no voice (no effort, no hurt cry); speech has no talk blips (`render/talk.ts`); the touch pad is silent. Whether neighbouring sounds differ by ear is unknown; 25 sounds carry most of their energy under 250 Hz, where a phone speaker gives almost nothing (o70/sounds.md:143-148; scored in A3.7).

**Sub-aspects scored apart (red team's note).** Full event coverage must not hide the rest. **A2.1 event coverage: 4** (every event has its own sound, by rule and test). **A2.4 ambience and soundscapes: 0** (absent: no bed, no place sound, no weather or crowd in the synth or the page; grep of `sfx.ts` and `feel.ts` finds only event voices). A2.3 variation: 0.5 (only the coin scale rises). A2.5 voice: 1 (creatures only). The aspect score of 3 is the 3-anchor's reading, whose "but" clause itself names "no ambient beds"; the ambience gap is ranked on its own (G47, impact 3).

**Unknown without a person.** Everything about how it sounds; whether the set grates after an hour; whether the game can be read by ear.

**Checklist (must items).** A2.1-1 met. A2.2-2 unknown (nobody has listened). A2.3-1 absent (verified). **Since order 78, A2.3-1 met** (every repeated sound varies in pitch and noise; A2 itself stays 2.5 after order 78 (the lead, 11 December 2026): no bed, no voice, nobody has listened). A2.7-1 (should) unknown: no listening test exists.

**Gaps.**
- **G47** (A2.4; impact 3, effort M): No ambient bed in any place: levels are silence between event blips.
- **G48** (A2.3; impact 2, effort S): No sound varies: every step, jump and stomp is identical every time.
- **G49** (A2.2; impact 3, effort S): Nobody has heard any sound, on any device.
- **G50** (A2.5; impact 1, effort S): The hero has no voice and speech has no talk blips.

## A3 Mix & audio implementation: 3.5 of 5 (target 4, weight 3, confidence medium)

**Held after order 120 (the lead, 22 December 2026): 3.5.** Order 120 (ADR 0100) put two stems and three stingers on the music's bus and the mix held: `hear.ts --check` passes with the stingers laid over each level's loudest moment (21 cases, none at -1 dBFS or over, the worst unchanged at the encore's -1.1 dB); a minute of play within 1 LU of before in every level measured (Holmenkollen -0.99, the snow's mood the quietest); the true peak at -1.22 dBFS or under; each mood alone within 1.1 LU of the harbour's; a thinned top schedules nothing, and the stingers follow the music's volume. Akerselva's most sources at once rose from 26 to 29 (the river's running eighths) over the kit's cap of 24, which decides what sounds (the backlog issue). Nothing new for A3's own anchors.

**Moved after order 119 (the lead, 22 December 2026): 3 to 3.5.** Since order 119 (ADR 0099) the world is heard where it is (A3.4-1 and A3.4-2 met): every named sound of the world and of a boss (a cannon, a gate, a bell, the sheep, a drum, a thrown stone, a splash, a boss's tells and its hit) is panned to the thing's x over the view's half width, at most 0.55 to a side, made up so that in the middle it is the sound unpanned and the two sides added stay within 0.84 dB of it on a phone's one speaker (`sfx.test.ts`); a thing half a view past the edge is 4 dB quieter, never silent, its sign drawn as ever; his own sounds, the interface and the music stay in the middle, and a place's own sounds now pan no further (they went to 0.8, 1.8 dB lost in the sum). Mono on the settings card puts everything in the middle. With order 116's volumes, limiter, cap and duck, the 5-anchor's measurable half is met; the mix held (`hear.ts --check`, a minute of play within 1 LU). The implementer proposed 3.5 and the lead agrees. Not 4: nobody has heard any of it, on a phone's speaker or in headphones (the waits-for-lars issue).

**Moved after order 116 (the lead, 21 December 2026): 2.5 to 3.** Since order 116 (ADR 0097, amending 0062, 0075 and 0094) the player sets the music and the effects apart (A3.5, G73 closed): Music and Effects on the settings card in ten steps each, a gain the square of the share, remembered and kept by starting over, set by keys, touch, a pad and a screen reader, and one truth with the bar's switch, M and the pause card (music at 0 is "effects only"); a quieter effect ducks and carves the music less. A fade asked in a fade starts from where the gain is (#222: a card straight after a level starts goes under at once, 0.25 s late before). The door, the gate and the thud carry about 30 % of their energy over 250 Hz (3 to 6 % before), 6 to 9 dB louder on a phone's speaker (A3.7 in part: the stone, the arrival, the boss's hit and the glug are still mostly under 250 Hz), and the step, both landings and a ledge's rattle sit within 12 dB of their families. A minute of play at the defaults stays in order 93's window (-17.0 and -17.7 LUFS, true peak -1.6 and -1.5 dBFS). The implementer proposed 3.5; the lead gives 3: nobody has heard any of it on a phone, there is no panning (A3.4), and the first tap and the silent switch are still unknown on a real iPhone. 3.5 once heard on a phone.

**Held after order 93 (the lead, 14 December 2026): 2.5.** Since order 93 (ADR 0075, amending 0062 and 0061): a minute of play -16.8 to -18.0 LUFS as a phone plays it (from -20.4 to -21.6), the true peak at most -1.2 dBFS; the viking page 4 dB louder with the effects' booms cut under 150 Hz and the limiter's threshold at -6.5; the effects over the music by a 9 dB carve in their own band (never under 250 Hz) and a duck's depth by rank (6, 4, 1 dB), the coin brightened (line 1's coin 4.5 to 4.9 LU over the music at the lowest tenth, from under 1; line 2's 1.3 to 1.8 broadband, 7.3 to 7.6 as a speaker plays it), the swan's hiss 3.5 over the serpent's fight; the music's swing unchanged; the cap steals by rank instead of refusing, panners pooled; places by height and called on the way; the mound and a beaten boss in time; music and effects apart on the pause card (G73). Held: the limiter now works 0.3 to 1.1 % of a minute (2.6 % in the encore), the bosses' voices are thinner broadband, and nobody has heard any of it; 3 once heard on an iPhone, as before.

**Moved after order 80 (the lead, 12 December 2026): 2 to 2.5.** A duck since order 80 (the bus -6 dB under the key sounds, -2 under a coin, back over 250 ms), the music at its written level, a cap of 24 voices: a minute of play -21 to -22 LUFS as a phone plays it (from about -50 before order 78), no peak over -1.8 dBFS. Short of -18 by about 3 LU, the duck pumps by its own numbers in the fights, a coin is only about 2 LU over the music, and nobody has heard it: 2.5, and 3 once heard on an iPhone.

**Moved after order 78 (the lead, 11 December 2026): 1.5 to 2.** The first tap and the silent switch are handled, a limiter is on every page and the viking page is 24 dB louder (order 78, `o78/sounds.md`), but nobody has heard it on a phone and a minute of play is still 8 to 12 LU under the handheld range (the silence between events: round B's beds). The implementer proposed 2.5; the lead gives 2 until it is heard on an iPhone.

Red team: lower (2 to 1.5). Every step of phone delivery is doubtful: unlock on pointerdown only; no audioSession, so the silent switch may mute it; peaks at -19.6 dBFS through a fixed 0.14 gain; much energy under 250 Hz, which a phone speaker cannot play. On the owner's device the sound may be faint or absent.
Decision: 1.5. RED: every step of delivery to a phone is in doubt (unlock on pointerdown only, no audio session, peaks at -19.6 dBFS through a fixed 0.14 gain, energy under 250 Hz; sfx.ts:63-83, o70/sounds.md). Concrete. Taken.

**Score 2 (target 4), confidence medium** (the loudness is modelled offline from code; the device behaviour is inferred).

**What is there.** A mute in the bar on every device and the M key, remembered in localStorage (`packages/pixelkit/src/mute.ts:7`). Nothing clips in the modelled mix. Each sound starts on the step of its event. The encore's band is written to sit under the effects; shouted lines land on the bar's downbeat.

**What is missing.** Level: the master gain is 0.14 (`packages/pixelkit/src/sfx.ts:76`, about -17 dB) and the loudest moment of any scripted run peaks at -19.6 dBFS (o70/sounds.md), so a session's loudness is far below a handheld target of about -16 LUFS; and 25 sounds put most of their energy under 250 Hz, where a phone speaker gives almost nothing (o70/sounds.md:143-148; the door and gate 99 %). On a phone speaker much of the game may be close to inaudible. No limiter, no voice cap, no ducking, no separate music and effect volumes, no panning. Platform: the synth unlocks only on `keydown` and `pointerdown` (`sfx.ts:83`); a touch's pointerdown is not an activation event in the HTML standard. On Android Chrome, sticky activation from the first tap should let a later tap's `resume()` succeed, so the first sound is lost. On iPhone Safari, whether a resume from pointerdown ever succeeds is uncertain, so the game may stay silent. The iPhone's silent switch mutes Web Audio and nothing handles or tells it. The phase 1 fact is confirmed: later taps call `resume()` (`sfx.ts:64-65`).

**Unknown without a person.** Whether sound starts on an iPhone at all; how loud and clear it is on a phone speaker.

**Checklist (must items).** A3.1-1 met. A3.2-1 partly (far under). A3.2-2 met (modelled). A3.3-1 met. A3.5-1 met. A3.5-3 met. A3.6-1 unknown, with a real risk on iPhone. A3.7-1 (should) absent: no check of the mix against a speaker's range.

**Gaps.**
- **G70** (A3.6; impact 3, effort S): Audio unlocks only on pointerdown/keydown; on touch devices the first sound is lost and on iPhone the game may stay silent.
- **G71** (A3.2; impact 3, effort S): The mix peaks at -19.6 dBFS (master gain 0.14), far under a handheld level, with much energy under 250 Hz.
- **G72** (A3.6; impact 1, effort S): The iPhone silent switch mutes the game with no message.
- **G73** (A3.5; impact 1, effort S): One switch for everything; no separate music and effect volumes.

## I1 HUD, text & legibility: 3.5 of 5 (target 4, weight 2, confidence medium)

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.5.** The tenth rune's card has three things on it where it had up to nine, and the last card none (ADR 0163, 0164). Upright no button lies over what the map says any more. The raven's word at the edge is small.

**Held on 1 January 2027 (the lead, after order 157, PR #530): 3.5.** Twice the button does something other than turn a line. Three readers of three said beforehand what each press would do (`apps/viking/tools/review/o157/after.md`). One of two newcomers pressed *Call* before it had read the word.

**Held on 1 January 2027 (the lead, after order 156, PR #528): 3.5.** The large button says what it does, and both newcomers pressed «Next» in every talk (`apps/viking/tools/review/o156/after.md`). One of the two still took the silences for a picture that had stuck. The three dots are the lead's answer to that, and no newcomer has met them.

**Held on 1 January 2027 (the lead, after order 155, PR #526): 3.5.** Words are up in 20, 14 and 26 % of the steps on three levels, where it was 42, 37 and 28 (`apps/viking/tools/review/o155/after.md`). Three levels of line 2 are as they were, and nothing in a talk says for three seconds that it wants a press.

**Held on 1 January 2027 (the lead, after order 154, PR #524): 3.5.** Words are up in 22 % of the steps in Gamle Oslo, where it was 38 (`apps/viking/tools/review/o154/after.md`). Seven levels are as they were.

**Held on 1 January 2027 (the lead, after order 153, PR #522): 3.5.** Words are up about a quarter of the way on Ekeberg, where it was two fifths (`apps/viking/tools/review/o153/after.md`). Eight levels are as they were.

**Held on 31 December 2026 (the lead, after order 152, PR #520): 3.5.** Words are up between a fifth and a half less in the four levels (`apps/viking/tools/review/o152/after.md`), and a count no longer fills the screen at the start of a level. Nine levels are as they were.

**Held on 31 December 2026 (the lead, after order 151, PR #518): 3.5.** About half the words are gone from Akershus and Rådhuset and a quarter from Slottet, the talk counted in (`apps/viking/tools/review/o151/after.md`). Thirteen levels are as they were.

**Held on 31 December 2026 (the lead, after order 150, PR #516): 3.5.** At Langkaia words are up 26 % of the way the first time and 19 % after, where it was 38 %, and three signs wait to be asked (ADR 0138) (`apps/viking/tools/review/o150/after.md`). Sixteen levels are as they were.

**Held on 26 December 2026 (the lead, after order 135, PR #473): 3.5.** One voice at a time, by a table, and a sign's words have one place, which upright is the same as the place's name. On its side they step aside at least once for 101 of 232 signs, and nobody has read them with a phone in the hand. The builder proposed half a step.

**Held after order 102 (the lead, 16 December 2026): 3.5.** Since order 102 (ADR 0084): the site's links in the bar, the map's Feel and Walk and Jernhaugen's bar are in the game's letters, capitals 11.67 to 14 CSS px, at 8.4 to 15.8 to 1, every target 44 px or more; what stays in the system font is listed with its reason (ADR 0084 point 5, DESIGN.md). The links' 11 px, named at order 91, is gone. Held: nobody has read the letters on a phone at arm's length (they are thinner than the bold font they replace), whether health reads at a glance is unjudged, and on a 412 px phone the links' row is near full.

**Moved after order 91 (the lead, 14 December 2026): 3 to 3.5.** Since order 91 (ADR 0073): one pixel typeface of 115 glyphs drawn in code for the game, and every word in the world in it (the bubbles, the boards, the place's name and its line, a boss's plate, the encore's talk), with the bar's numbers, every card's title and buttons and the pad's words, at a whole number of device pixels a glyph pixel, on opaque plates with pixel edges; no word in the world under the bar's numbers' capital (11.66 CSS px; the bubbles were 8.75, the boards 8.0); every lettered word's contrast held at 4.5 or more by test (a boss's line 2.8 to 5.2). The cards' paragraphs stay in the system font by a written choice. Not more: nobody has read the letters on a phone at arm's length, the site's links are still 11 px, and whether health reads at a glance is unjudged. V1 held at 3.5: the site's header, the paragraphs and the map's Feel button are still another hand, and whether one screenshot names the game is a person's call.

**Moved after order 85 (the lead, 13 December 2026): 2.5 to 3.** Since order 85 (ADR 0067): the bar over the game and every card of the viking page are drawn in the art's hand, a night-blue board with pixel edges, pixel hearts, runes and icons, at whole device pixels; on a phone the site's header stays folded on the map too and shows only over a card. The hearts are 21 x 21 CSS px (14 x 12 before). Every text and plate pair in the bar and the cards is 4.5 to 1 or more (the lowest 6.1), held by a test; every word there is 13 px or more but the site's links on a phone (11, named in the test). Not more: the touch pad, the title plate and the maze's cards are still in the web's smooth style, and nobody has judged it on a phone.

Red team: uphold (2.5 to 2.5). Web-style header, plates and help line beside pixel art are plain in every desktop shot; HUD folds to the run on phones.

**Score 2.5 (target 4), confidence medium.**

**What is there.** In play on a phone the bar folds to the run alone (runes, clock, hearts, lives, skilling, sound; ADR 0043), and the rule gives the picture at least 62 % of the height upright. Information is carried in the world: painted wooden signs, speech bubbles with tails on white plates, portrait panels at the encore, a "go in" pill at doors, cyan brackets on what can be used (`12-vigelandsparken.png`, `17-encore.png`). No bare text over scenery; bubble text is at least 12 CSS px. The header's links double as doors in the game (`apps/viking/index.html:22`), a neat touch.

**What is missing.** The interface reads as another product: a personal website's header (the owner's name, pill links to the site's other pages and a profile link) sits over every screen on desktop and over the map and cards on a phone; the first card is a cream web dialog with a maroon pill button in system sans (`o69/shots/walk-mainA/extra390/01-kart.png`). The type is the system sans by decision (PLAN.md), but nothing else on screen is smooth, so the decision reads as a second hand, not a style. Header icons (hearts, mute, restart) are smooth vectors while the map's icons are pixels. Some page text is 11 CSS px (`apps/viking/src/styles.css:168,1054`). Text contrast on its plate has never been measured (no test found). Whether the hearts read in a glance at phone size is unjudged; in the upright sheet they are a few pixels in the bar.

**Checklist (must items).** I1.1-1 met. I1.1-2 unknown. I1.2-1 partly. I1.2-2 partly. I1.4-2 partly (11 px confirmed). I1.5-1 absent. I1.7-1 partly: the system font is a written choice, but the header's web chrome and vector icons are not part of any stated choice.

**Gaps.**
- **G74** (I1.7; impact 3, effort L): The bar, header, cards and buttons are a personal website's smooth web style beside a pixel world.
- **G75** (I1.5; impact 1, effort S): Text contrast on its plates is never measured; some text is 11 CSS px.
- **G76** (I1.1; impact 2, effort S): Whether hearts read in a glance on a phone is unjudged; they are a few pixels in the bar.

## I2 Menus, screens & flow: 4 of 5 (target 4, weight 2, confidence medium)

**Moved after order 113 (the lead, 21 December 2026): 3.5 to 4.** Since order 113 (ADR 0095, amending 0067, 0094 and 0088) the pause is reachable in play by one input on every hand (I2.4-1): keys Escape or P, touch the bar's button, and now a pad's Start, which pauses a level, a boss's arena and the encore through the page's own pause (the clock, the rules and the sound held as for Escape), Start or B resuming; the pause card and the settings card over it are driven by the cross or the stick, A and B, the focus drawn, nothing a pad held carried through (`apps/viking/src/alive/padpause.ts`, `padpause.test.ts`). A pad reaches every card in level play: a level's end by A (before, not under reduced motion), a Game over up and down too and only buttons shown. The line map's pause is the settings card, by Escape, P, Start and its Settings. The settings card fits a phone on its side at 667 x 375 and 640 x 360 with Back in view. G77's gap (no pause by any input, then none by a pad) is closed: the target. What stands: the mound has no pause but leaving (#200, ADR 0095 point 6), a covered-but-visible page is unknown on a real phone, and no pad has been held to it.

**Moved after order 85 (the lead, 13 December 2026): 3 to 3.5.** Since order 85: a pause on touch, a 56 x 56 button where the restart was, so every device pauses by one input; Start again moved into the pause card, so a stray tap no longer restarts a run (R still does at once); play resumes only on a press, after a third of a second with the world held still. The map's bar is folded on a phone (183 to 85 px on a 360 x 640 screen, 28.6 to 13.3 %), and every station's target is 80 x 96.7 CSS px. Not more: whether a banner or the shade pauses on a real phone is unknown, and the beat is unjudged.

**Moved after order 78 (the lead, 11 December 2026): 2.5 to 3.** A pause: Esc or P, and automatically when the page is hidden or loses focus; a card in both languages with Resume and To the map; sound held (order 78). No pause button on touch (no room in the bar), so a phone pauses only by leaving.

Red team: lower (3 to 2.5). No pause by any input, and none when a banner covers the page; restart unguarded. The way in and Back are good.
Decision: 2.5. RED: no pause by any input and none when a banner covers the page; restart unguarded (main.ts has no pause). Taken.

**Score 3 (target 4), confidence medium.**

**What is there.** A first visit is one card over the map with one action, no title or loading wall (the first minute is judged once, under S5.1). The address names the scene, so Back and Forward move between scenes (`game/wayout.ts`, tested). A cleared level shows a card with one next action ("To the map"); any key, a tap or six seconds go on (not under reduced motion). A Game over restarts in one tap and keeps everything cleared; at a boss it returns to the bench. A returning player is on the map at the furthest open station, about two actions from play. A failed level fetch gets a card with "Try again" and "To the map". A loading card names the place while a level is fetched (rarely seen: levels are prefetched).

**What is missing.** No pause at all: grep for "pause" in `apps/viking/src/main.ts` finds nothing; R or the restart button is the only stop. Nothing pauses when the page is covered but still visible (a call banner, a shade); when hidden, frames stop and the 100 ms clamp hides the gap, so play resumes mid-jump with no "ready" moment. Restart has no guard. A gamepad cannot drive the cards. Offline or an unsupported browser gets no message. The map's own station targets are unmeasured, and the bar takes 27 % of a 360 x 640 screen on the map (issue cited in phase 1).

**Checklist (must items).** I2.1-1 met. I2.2-1 met. I2.3-1 met. I2.3-2 met. I2.4-1 absent (verified). I2.4-2 partly. I2.5-2 met. I2.7-1 met.

**Gaps.**
- **G77** (I2.4; impact 3, effort M): No pause: no button, no key, no automatic pause on hide or cover.
- **G78** (I2.2; impact 1, effort S): Map station targets unmeasured; the bar takes 27 % of a small phone on the map.

## T1 Performance, frame pacing & loading: 3.5 of 5 (target 4, weight 3, confidence low)

**Held on 30 December 2026 (the lead, after order 148, PR #510): 3.5.** Rådhuset costs about 2 ms more a frame on the mean, partly because the cheap frames where he stood are gone; the four other levels timed are as before. Not timed on a phone (G51).

**Held on 30 December 2026 (the lead, after order 146, PR #507): 3.5.** A frame is 0.2 to 0.3 ms dearer than after order 145, about one per cent, and the edge is most of it. Still lighter than before the dressing upright, not timed on a phone (G51).

**Held on 29 December 2026 (the lead, after order 145, PR #504): 3.5.** The whole dressing measured for the first time, and then a frame lighter than before it upright (26.3 ms on the mean; live 29.1, before the dressing 29.3) and as light on its side (26.7; 28.2, 26.9), with every picture the same. A page no longer grows: 20.4 megapixels of canvas after all levels, not 50.3 (ADR 0125, 0126) (`apps/viking/tools/review/o145/after.md`). Held, because as many frames as before hold when something is made in them, the slowest twentieth is over the aim in thirteen of thirty-four, and no phone has been timed (G51).

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.5.** The fair costs 0.95 ms a frame upright and next to nothing on its side, but the slowest twentieth of the frames cost 3.4 ms more, and about 21 MB more pictures are kept. Measured on this Pi; no phone has been measured.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.5.** The slowest frame before the lake's finest moment is gone. Bjørvika costs about 1.1 ms more a frame than it did, a tenth over the limit, measured on this Pi; no phone has been measured.

**Held on 27 December 2026 (the lead, after order 138, PR #482): 3.5.** A frame costs what it did. On the lower rungs of quality a jump costs what standing does (Ekeberg 20 to 22 ms before, 12 to 14 now). Motion is measured over the whole game by `tools/motion.ts`. Still no number from a phone (G51).

**Held after order 125 (the lead, 24 December 2026): 3.5.** Since order 125 (ADR 0103) large pieces are made in strips as the view reaches them and with less work. On the Pi, over all seventeen routes both ways up, the frames that held by more than 12 ms because something was made went from 143 to 58, the worst from 242 ms to 25; the mean frame at the 85 places 25.5 to 24.6 ms upright and 24.2 to 22.3 on its side; canvases kept on its side 248 megapixels to 91; every picture byte-identical. `tools/first.ts` times every frame of a route from a cold page and `game/making.test.ts` holds the rule without a clock (T1.3-2 partly, T1.7-2). The implementer proposed 4. Held, because what 4 asks for is still missing: no frame time from a phone (G51, #180), a level's first frame still two thirds of its extra cost upright and three quarters on its side, and the browser's own clearing up, 12 to 60 ms in some frame of every route, untouched (`apps/viking/tools/review/o125/after.md`). A phone that keeps up at Akershus moves it to 4.

**Moved after order 122 (the lead, 23 December 2026): 3 to 3.5.** Since order 122 (ADR 0101) the heaviest frames are a quarter to a half lighter with every picture byte-identical at all 85 places both ways up: each drawer timed at the heaviest places (`tools/review/o122/before.md`), then Nordmarka's night asking only the lights that reach the screen (its night 51.8 to 20.3 ms at its middle), a canvas still clear this frame drawn straight onto instead of through the kit's scratch and a copy, and fewer fills at Nordmarka's ridges and Østensjøvannet's sun. On the Pi, upright: the ten heaviest places 48.6 to 35.8 ms, Nordmarka's middle 72.1 to 39.7, the mean of the 85 places 27.05 to 25.08; on its side the ten heaviest 47.1 to 34.6; no canvas added, the first script 41 bytes smaller, no place heavier beyond the noise (two passes each, alternated). T1.8 too: the quality ladder's rung 1 now keeps each level's key light where it took Gamlebyen's moon, sky and reflection. With G52 and G53 done by order 90 and the way in light by orders 98 and 119, what the Pi can measure is done; the implementer proposed holding at 3 for want of a phone, and the lead moves it half a step on the largest cut in frame time any round has made, as A3 was moved after order 119 on its measurable half. Not 4: no frame time from a phone (G51, #180); Nordmarka's night still about 20 ms, Gamle Oslo's backdrop about 11.5, Østensjøvannet's sun about 10 (order 122's backlog issue).

**Held after order 119 (the lead, 22 December 2026): 3.** Since order 119 (ADR 0099): the first script 58,457 to 53,112 bytes gzipped (Langkaia, its longship and the kit's landmarks in Langkaia's own file), so later work has room again; a first visit to Langkaia fetches 680 bytes more before its first frame (two files where one was), the map 5.2 kB less, over a modelled phone link within the run-to-run spread. The pause at rest draws once a minute or on a change (0.983 to 0.017 frames a second). Held: draws and frame time at the heaviest places unchanged, and still no frame time measured on a phone (G51).

**Held after order 98 (the lead, 15 December 2026): 3.** Since order 98 (ADR 0080, amending 0035): the first script 59,689 to 58,341 bytes gzipped (Vite's preload helper replaced by plain imports, the maze's glue in a chunk of its own, the bosses' words and sounds into feel's file), what a page fetches before its first frame about 0.8 kB less, the requests before it the same, frame time within 1.1 % at the heaviest places. Held: room, not speed; still no number from a phone (G51).

**Moved after order 90 (the lead, 14 December 2026): 2.5 to 3.** Since order 90 (ADR 0072): the game records its own frames per place, unclamped, and a phone's numbers are one tap away (the pause's "How it ran" card, copied as text; nothing sent); idle screens rest (the map and cards at 15 frames a second, the pause at 1) and wake on every change, tested; the screen is kept awake in play; a quality ladder of five rungs with hysteresis steps down on a slow phone, each rung measured; the first script is 494 bytes smaller; upright frames on the Pi 44.1 to 42.4 ms with every picture identical; the page's guard covers events, promises and late files. Not more: still no number from a real phone (G51 waits for Lars), Nordmarka by night is the heaviest, nothing works offline.

Red team: lower (3 to 2.5). The only phone report is lag; the only frame times anywhere are 3 to 5 times over budget (Pi software renderer); 5,000 to 15,000 rectangles a frame, colour set each time; idle screens at full rate; no scaling down. The tiny bundle and art-resolution canvases are real strengths.
Decision: 2.5. RED: the only phone report is lag; the only frame times measured are 3 to 5 times over budget on the Pi's software renderer; idle screens draw at full rate; no scaling down (ADR 0036, stage.ts:70-71). Taken, low confidence: no phone measured either way.

**Score 3 (target 4), confidence low** (no number from a phone exists).

**What is there.** A sound loop (fixed step, interpolated hero and carriers, capped catch-up; see P2). A first-script budget that fails the build over 60 kB gzipped (`apps/viking/vite.config.ts:23-38`; 56.7 kB after order 75). Each level is its own file, prefetched from the map (next levels now, the rest when idle). Heavy views were cut on the host's software renderer (Akershus 400 to about 50 ms; ADR 0036 "drawn once and copied"). Hashed assets cached a year, pages revalidated (nginx config). A `?debug&perf` tool counts rectangles and ms per drawer.

**What is missing.** Any number from a phone. The only frame times are the Pi's software renderer (a night lane 43 to 45 ms at 390 x 844), which say nothing about a phone GPU; the owner once reported lag on a phone (ADR 0036, 15 November). Idle screens (cards, the map) draw at the full display rate. No service worker, so nothing works offline, not even a revisit; no Screen Wake Lock; and nothing lowers its cost on a weak phone (grep for `serviceWorker`, `wakeLock` and any quality setting finds none; only `stage.ts` reads the pixel ratio, to size the canvas). No frame-time check in tests.

**Unknown without a person.** Frame time at the 95th percentile in the heaviest level on a mid-range phone; heat after ten minutes; seconds to first input on mobile data.

**Checklist (must items).** T1.1-1 unknown. T1.2-2 partly. T1.3-3 met. T1.4-1 met (verified). T1.4-2 unknown. T1.5-1 met (config only). T1.7-3 absent. T1.8-1 (should) absent.

**Gaps.**
- **G51** (T1.1; impact 3, effort S): No frame time has ever been measured on a phone; the owner once saw lag.
- **G52** (T1.8; impact 2, effort M): Nothing lowers its cost on a weak phone.
- **G53** (T1.6; impact 1, effort S): Idle screens draw at full rate; no wake lock while a card is read.
- **G54** (T1.5; impact 1, effort M): Nothing works offline, not even a revisit.

## T2 Platform & device integration: 3.5 of 5 (target 4, weight 2, confidence medium)

**Moved after order 110 (the lead, 20 December 2026): 3 to 3.5.** Since order 110 (ADR 0092) the game can be installed: a manifest (`/viking/manifest.json`, served as JSON) with the name, a short name, `/viking/` as start and scope, `display: fullscreen` (Android hides its bars; an iPhone opens it standalone), the page's dark as theme and background, and icons of 180, 192, 512 and a maskable 512 drawn from his own pixels by the build (the Astro starter's logo in the tab is gone); an iPhone's own tags (touch icon, capable, title, black-translucent status bar). A service worker scoped to `/viking/` keeps the whole game after one visit (about 530 kB gzipped), the page always from the network first, with a tested way back (`apps/viking/src/home/away.ts`). T2.4-1 to T2.4-3 met in code and pictured at the full screen's size. Only half a point and confidence low: nothing has been installed on a real phone (G79 stands), and whether the header and pad sit right under an iPhone's translucent status bar is Lars's to see. T1 is held at 3 (offline after one visit is met, G54, but frame time on a phone is unmeasured, G51); T3 is held at 3 (progress offline is as it was; G81 and G82 untouched).

Red team: uphold (3 to 3). Both orientations, safe areas, lifecycle releases are in code. Correct one fact: it has run on a phone (the owner reported lag, ADR 0036), just never been checked there.

**Score 3 (target 4), confidence medium.**

**What is there.** Both orientations with their own pad and view rules; a turn releases held thumbs (`apps/viking/src/render/pad.ts:179-186`). Safe-area insets read throughout with `viewport-fit=cover`, the pad and cards included (ADR 0043). Keys and thumbs cleared on blur, pagehide, orientationchange and a hidden page; a ResizeObserver re-lays out and the canvases follow the pixel ratio. No orientation lock. No analytics, cookies, accounts or third-party calls; localStorage only (ADR 0012). `requestIdleCallback` and `webkitAudioContext` have fallbacks.

**What is missing.** No record of a run on a real iPhone, Android phone or desktop Chrome; no budget phone tried; no release is run on a device. No fullscreen, no manifest or touch icon, so it cannot be installed and always plays inside the browser's chrome. A covered but visible page (call banner, notification shade) plays on (see I2.4). The address bar's show and hide and the system back-swipe edge are untested; the layout uses fixed positioning and 100 %, no `dvh` or `visualViewport`.

**Checklist (must items).** T2.1-1 absent. T2.2-1 met. T2.3-1 met. T2.5-1 met (verified in P1). T2.5-2 partly. T2.6-2 met. T2.7-1 met. T2.1-4 absent.

**Gaps.**
- **G79** (T2.1; impact 3, effort S): Never run on a real iPhone or Android phone; no device check per release.
- **G80** (T2.4; impact 2, effort S): No manifest or touch icon: cannot be installed or run standalone, always inside the browser's chrome.

## T3 Save, session & continuity: 4 of 5 (target 4, weight 2, confidence high)

**Held on 2 January 2027 (the lead, after order 158, PR #532): 4.** What is told and what is won are two things in the save, and a test fills every key there is and wants the won ones back to the letter (`apps/viking/tools/review/o158/after.md`). At the target.

**Moved after order 112 (the lead, 21 December 2026): 3.5 to 4.** Since order 112 (ADR 0094, amending 0012) the player can start over on purpose (G82): Start over on the settings card, two presses apart, the second on a question that says in the game's words what is lost, the safe answer first and focused; it clears the progress, the kept run and everything seen or won (the way in's story, the gifts, the endings, the gold helmet, the feather, the mound's marks and ghosts), keeps every setting, and opens the game as a first visit does (`apps/viking/src/game/settings.test.ts`; a real tab in `apps/viking/tools/review/o112/after.md`). With G81 closed by order 111, T3's named gaps are closed: the target. What stands is a person's check on a phone (a kill and a relaunch).

**Moved after order 111 (the lead, 21 December 2026): 3 to 3.5.** Since order 111 (ADR 0093, amending 0012) a level in play is kept through a killed tab or a closed page: `localStorage["viking.run"]`, a key of its own with its own version mark beside the progress (whose key, version and reading are untouched), written at each change and as the page goes (`visibilitychange` to hidden, `pagehide`), and brought back on the next load within the hour, from the level's address or the game's own (the home screen's), at the last flag or bench under the pause card, which says where he is. Hearts, lives, the clock to the step and what he took are kept; a fall in the air costs what landing would; a boss comes back as a lost life leaves it; best times count, the time away not. Forgiving as the rest: a missing, broken, old or refused run, or one from a level since changed, is today's start (`apps/viking/src/game/back.test.ts`). G81 met. Half a point, not a whole one: G82 stands (no way to reset progress on purpose), and nothing of it has been tried on a real phone, where the kill it answers happens.

Red team: uphold (3 to 3). Versioned, tested, fault-tolerant saves; a killed tab losing a 1 to 2 minute level is a small flaw.

**Score 3 (target 4), confidence high.**

**What is there.** Progress (cleared levels, best times per body, bracteates, skilling, clean marks) is written on every clear, carries a version mark (2), is tested against old formats, and falls back to fresh on broken or refused storage without harming other keys (`apps/viking/src/game/progress.ts`; `progress.test.ts`). Settings (sound, body) are stored. The address names the scene, so a reload returns to it. The save is well under a kilobyte.

**What is missing.** Mid-level state is not saved by decision ("they last a visit", ADR 0012): a phone that kills the tab mid-level, or a player who closes it, loses the level so far, its flags and hearts. No reset control.

**Checklist (must items).** T3.1-1 met. T3.1-2 met. T3.2-1 met. T3.5-1 met. T3.5-3 met.

**Gaps.**
- **G81** (T3.2; impact 2, effort S): A killed tab or a closed page mid-level loses the level so far; flags and hearts last a visit only.
- **G82** (T3.4; impact 1, effort S): No way to reset progress on purpose.

## T4 Robustness, bugs & QA: 3.5 of 5 (target 4, weight 2, confidence medium)

**Held on 2 January 2027 (the lead, after order 159, PR #534): 3.5.** One command plays the whole game in one save, in five ways, and says what was told (`apps/viking/tools/sitting/`). It found a fault no test had: no raven after *Again* for whoever came straight to the last show. Not up: it takes forty minutes and is run by hand, and a phone is still tried by nobody.

**Held on 29 December 2026 (the lead, after order 145, PR #504): 3.5.** Every number in the play is asked to be a number along every level's route, and a test names a file that keeps canvases nobody lets go of. The music Lars lost on his phone (#502) has a likely cause found and mended, not yet heard by him. Neither test has caught a fault in the game as it stands.

**Held after order 125 (the lead, 24 December 2026): 3.5.** The score was too kind before it: since the snappy body became the page's own, a shot aimed ahead of him could be nowhere at his full run and stop the game, on 81 of 120 random runs at Bjørvika and 60 of 120 at Østensjøvannet, and no test saw it, because none draws what the random player does. Mended and held by `game/shots.test.ts`. Not up: that kind of fault (a number in the play that is not one) is still looked for by no test (order 125's backlog issue).

**Held after order 123 (the lead, 23 December 2026): 3.5.** A sweep of #430's small items: fourteen of twenty-five done (a pad reaches the broken step's card, the last card it could not; `?debug&x=` on Korketrekkeren's run; the ledge's float bound held by a test; the installed worker keeps no tool's files), the rest each with its reason (`apps/viking/tools/review/o123/after.md`). None was a fault a player met; the rare paths closed. Not 4: the frame walk's one known hole (#363), a phone's numbers (#180), and the plough's blows in the page's run against Bun's (order 123's backlog issue).

**Held after order 121 (the lead, 23 December 2026): 3.5.** Order 121 checked every item of the 44 open `backlog` issues in the code, with the file and line that shows its state (`apps/viking/tools/review/o121/before.md`: 188 items, 18 done since, 12 obsolete), closed five issues and commented on every issue with an item settled, and mended nine small ones; the app's tools are now under tsc, run by review.sh. The debt is listed and its state known, a step toward 4; 157 items stay open, most medium or Lars's.

**Moved after order 78 (the lead, 11 December 2026): 3 to 3.5.** An error in a step or a draw no longer freezes the game silently: the kit's loop catches it, reports it once, and the viking page shows a card to restart the level (order 78, G83; held by `loop.test.ts`).

Red team: uphold (3 to 3). About 590 tests that gate every deploy; one uncaught error freezes the loop silently, a real but rare flaw.

**Score 3 (target 4), confidence medium.**

**What is there.** About 590 tests in 76 files, run on every change (roadmap; suite about 215 s). Scripted players clear every level on the real rules; a reach search checks dead ends and proves bracteates need the feather (ADR 0005). Restart works from any state (tested). Draw order, flicker and framing are checked at six sizes and three pixel ratios; words in both languages are checked for fit and parity; a script counts doubled sounds across 340 runs. At least 30 open issues in one labelled list.

**What is missing.** No guard round the frame loop: `createLoop`'s `frame` steps, draws and only then asks for the next frame, with no try/catch (`packages/pixelkit/src/scene.ts:423-432`), so one thrown error in any level's rules or drawing freezes the game with no message, and the error listener exists only under `?debug`. Drawing is checked only on a software renderer at pixel ratio 1; sound never on a device; no human playtest in the release routine. No way for a player to report a problem (the header's GitHub link is the owner's profile, not a tracker), and no field errors reach the maker. One known fault is kept (Holmenkollen's kid).

**Checklist (must items).** T4.1-1 partly. T4.1-2 absent (verified). T4.1-3 met. T4.6-1 met. T4.6-3 absent. T4.8-1 (should) absent.

**Gaps.**
- **G83** (T4.8; impact 2, effort S): One runtime error in a step or a draw freezes the game silently; no guard, no recovery.
- **G84** (T4.6; impact 3, effort S): No device pass in the release routine: drawing only on a software renderer, sound never heard. (Same gap as G79: not repeated in the gaps block.)

**T4.9 Release discipline & regressions (added after the red team). Sub-score 3, confidence medium.** There: every change is planned, built by one agent and reviewed before merge (ADR 0013). The deploy runs all four test suites, and a red test stops it before anything is published (`.github/workflows/deploy.yml:36-41`). A smoke test through nginx follows (`deploy.yml:65`). Old hashed assets are kept for 30 days while the page is revalidated, so a tab left open on an old build can still load its level files (`deploy.yml:51-55`). Saves carry a version mark and are tested against old formats (T3.5). Feel is held "step for step" by tests that replay the rules with their answers. Drawing changes must keep pictures byte-identical unless the change is to the drawing (ADR 0036). Missing: nobody checks feel, look or sound against the last good build on a device before players get it. Pushing to main deploys live, with no preview stage between. No roll-back is written down (grep of the handover, the ADRs, `infra/README.md` and `deploy.yml` for "roll back" or "rollback": nothing), though a revert on main would redeploy. **Parent:** T4 stays 3; T4.9 at 3 agrees with its 3-anchor ("many automated tests on every change").
- **G102** (T4.9; impact 2, effort S): No person checks feel, look or sound against the last good build before players get it; no roll-back is written down; no preview stage.

## X1 Accessibility & options: 3.5 of 5 (target 3, weight 1, confidence high)

**Held after order 119 (the lead, 22 December 2026): 3.5.** Since order 119 (ADR 0099): Mono on the settings card (mono audio for one ear or one earbud), reached by keys, touch, a pad and a screen reader, remembered and kept by starting over; the access line in view upright on the three phones (#415 item 4). Above the target already.

**Held after order 118 (the lead, 22 December 2026): 3.5.** Since order 118 (ADR 0098): X1.5-1 measured. WCAG 2.3.1's general and red flash limits, over a quarter of a ten-degree field at three sizes (an iPhone upright and on its side, 1280 x 800), are held by `render/flash.test.ts` on what the game draws; nothing fails (the nearest, the plough's windup shake at desktop size, 753 of 1,376 art pixels), and new blinks keep to three a second. With reduced motion nothing blinks (X1.5-2 still met). G96 closed. The page's text is 12 px or more. Measured on the drawing, not with an analyser on a phone's screen, so confidence stays where it is; above the target already.

**Moved after order 112 (the lead, 21 December 2026): 3 to 3.5.** Since order 112 (ADR 0094) a settings place (G95): Settings on the pause card and on the line map (and a pad's Start on the map), with Sound, Language, Motion (as the device, less, or full, which sets the system's reduced motion aside by the player's choice), Vibration where the device has it, Walk, Start over, and a short line naming what the game does for access (reduced motion, a sign for every sound, colour never alone, keys, touch and a pad, a screen reader). Every row by keys, touch, a pad and a screen reader (a modal dialog; each change said in the live region), targets 56 px. X1.7-1 and X1.7-2 met. Above the target; still no remapping, no one-hand layout, no separate volumes, no text size (by choice: whole pixels), no flash analysis (G96).

Red team: uphold (3 to 3). Large targets, colour checked for colour blindness and reduced motion honoured throughout are genuinely above many indies; no settings at all is the cost. Weight 1, target 3: no effect on ranking.

**Score 3 (target 3), confidence high** (tests and code; no player who needs these options has tried them).

**What is there.** Large targets (pad, card buttons and header tools at least 56 CSS px on touch). Colour is never alone: roles are tested under deutan and protan simulation and a colour-blind table names the shapes that keep roles apart (`palette.test.ts:161-170`; ADR 0044). The system's reduced motion is honoured live everywhere and every event and tell has a still form, held by a test that draws every level (`render/reduced.test.ts`). Every informative sound has a visual form (ADR 0040). Choices (sound, body) are remembered. No speech, so no captions needed. Reading load is low.

**What is missing.** No remapping, no hold-to-toggle for the shield stance, no one-hand layout (move and jump need two thumbs), no in-game motion switch (only the system setting), no text size control (some text 11 px), no separate volumes, no flash analysis (the hurt blink is about 6 Hz over a small figure; the plough's beacons, Loki's shouts and the encore's neon are unmeasured), no settings place (sound and restart in the header, the body switch on the map), and nothing says what access features exist or how to report a barrier. No pause (I2.4) also hurts players who need to stop.

**Checklist (must items).** P5.7-2 met. X1.1-1 met. X1.2-1 partly. X1.2-2 met. X1.3-1 met. X1.5-1 unknown. X1.5-2 met. X1.7-1 partly. X1.7-2 met.

**Gaps.**
- **G95** (X1.7; impact 1, effort M): No settings place: no in-game motion switch, text size, toggle or one-hand option, and nothing says what access features exist.
- **G96** (X1.5; impact 1, effort S): No flash analysis of the encore, the plough's beacons or the hurt blink.

**X1.8 Hearing safety: moved after order 78 (the lead, 11 December 2026), 1 to 3:** a limiter on every page, no peak over -1 dBFS in the worst cases found (`tools/hear.ts --check`; order 78); no master volume but the mute, nothing checked in earbuds. **Before:** **X1.8 Hearing safety (added after the red team). Sub-score 1, confidence medium.** The added rubric line is explicit: "one master gain and no limiter is a 1". That is the game: one fixed master gain of 0.14 (`packages/pixelkit/src/sfx.ts:76`), no compressor or limiter node (grep for `DynamicsCompressor` in `sfx.ts`: none), and no master volume, only mute. It is safe today by accident: the modelled mix peaks at -19.6 dBFS and nothing sudden stands out (o70/sounds.md). Raising the loudness to a handheld level (G71) without a limiter would remove that margin. **Parent:** X1 stays 3; X1's own anchors do not name hearing safety (only separate volumes, already in its "but"), and the added line sets only this sub-score.
- **G103** (X1.8; impact 1, effort S): One fixed master gain with no limiter and no master volume; safe only because the mix is very quiet, which G71 would change.

## X2 Localisation & culturalisation: 3.5 of 5 (target 3, weight 1, confidence medium)

**Moved after order 112 (the lead, 21 December 2026): 3 to 3.5.** Since order 112 (ADR 0094) a language switch (G98): Language as the device, Norsk or English on the settings card, kept in `viking.lang` and read before any word is set, every lazy file asking the page's language (`langNow`); a real tab with an English browser and Norsk chosen showed the pause card, a sign, the map and the card in Norsk. X2.1-2 met. Above the target; G97 (a real politician named on the first card, no outside review) and a native review stand.

Red team: uphold (3 to 3). Two complete languages in step; a real politician named on the first card is a risk, not a polish flaw.

**Score 3 (target 3), confidence medium.**

**What is there.** Norwegian (bokmål, read for nb, nn and no) and English, the fallback (`packages/pixelkit/src/i18n.ts`). A test keeps both complete and in step; a census fits every sign, bubble, bar and card in both at five phone sizes with notches; æ, ø and å render (system font). Place names stay Norwegian in both. Real-person content is kept within written limits: the person who paid Loki is named, never drawn, never quoted, not a character, and the satire is of public behaviour (ADR 0050:52-53; ADR 0058:29,43).

**What is missing.** No language switch: the browser's languages decide, with no setting or address parameter. No native review. Some local references are left to the player (the T-bane, kroner, skilling, 17 May). On real-person content: no list of every real person, band or brand named or evoked with its reason; no reader outside the team has reviewed it for risk, tone or ageing; and it sits on the way in, the first card every new player reads (`o69/shots/walk-mainA/extra390/01-kart.png`), where a joke that ages badly or offends costs the most. Loki's look is "kept from one real band's look" under an open review (issue 135, per phase 1).

**Checklist (must items).** X2.1-1 met. X2.3-1 met. X2.4-1 met. X2.7-1 absent: no list exists.

**Gaps.**
- **G97** (X2.7; impact 2, effort S): A real politician is named on the first card every newcomer reads; no list of real references, no outside review.
- **G98** (X2.1; impact 1, effort S): No language switch; the browser decides.

## Q1 Vision, coherence & identity: 3.5 of 5 (target 4, weight 2, confidence medium)

**Held on 28 December 2026 (the lead, after order 143, PR #497): 3.5.** All sixteen levels are dressed, each by one idea of its own, and the last one turns the joke round: under each of his rides is what the town really had, and the last thing is not his at all (`apps/viking/tools/review/o143/after.md`). The builder proposed 4 if the lead saw it too. The lead sees it in the pictures, but the map's 4 is about what a player comes away with, nobody has played the dressed game from one end to the other, and an independent look at the whole game comes next. The step waits for that.

**Held on 28 December 2026 (the lead, after order 142, PR #494): 3.5.** The clearest single picture yet of what the game is about: he has put himself up in the harbour in the place of a statue everybody knows, and the viking takes him down by walking past (`apps/viking/tools/review/o142/after.md`). Fifteen levels of sixteen are dressed up. The builder proposed no step. If the far statue is never noticed at a run it is nine large odd things and not one idea, and nobody has been asked or has played it.

**Held on 28 December 2026 (the lead, after order 141, PR #491): 3.5.** A whole ballet in the order of a theatre, from the seats to the scenery, with one dancer, and it is not the ring that takes his things but those who live there (`apps/viking/tools/review/o141/after.md`). Fourteen levels of sixteen are dressed up. The builder proposed no step. Nobody outside the work has seen it, and nobody has played it.

**Held on 27 December 2026 (the lead, after order 140, PR #488): 3.5.** One joke with a beginning, seven turns and an end, made for the one level where he cannot stop (`apps/viking/tools/review/o140/after.md`). Thirteen levels of sixteen are dressed up. The builder proposed no step. Nobody outside the work has seen it, and nobody has played it.

**Held on 27 December 2026 (the lead, after order 139, PR #485): 3.5.** A joke made of the level's own rule, new at each of nine stretches and seen by one who only runs: measured, somebody plays for more than a second and somebody is caught at every one (`apps/viking/tools/review/o139/after.md`). Twelve levels of sixteen are dressed up. The builder proposed no step. Nobody outside the work has said what the game is about.

**Held on 26 December 2026 (the lead, after order 137, PR #479): 3.5.** A trickster who is afraid of the dark, in the level whose whole idea is the dark (`apps/viking/tools/review/o137/after.md`). Eleven levels of sixteen are dressed up, all of line 1 among them. The builder proposed half a step at Nordmarka. Nobody outside the work has said what the game is about.

**Held on 26 December 2026 (the lead, after order 136, PR #476): 3.5.** Nine levels of sixteen are dressed up, and a sky that is a head could stand in no other game. On line 1 Nordmarka is left, and all of line 2. The builder proposed half a step. Nobody outside the work has said what the game is about.

**Held on 26 December 2026 (the lead, after order 133, PR #467): 3.5.** Seven levels of sixteen are dressed up, and the last two by one idea each that no other level could have had (ADR 0112) (`apps/viking/tools/review/o133/after.md`). The builder proposed half a step. Nine levels still have only the few pieces that stood there, among them the three darkest, and nobody outside the work has said what the game is about.

**Held on 25 December 2026 (the lead, after order 131, PR #462): 3.5.** Five levels of sixteen have Loki's own things on them now, a flag taking each off, and he himself is nearly caught in the fourth (`apps/viking/tools/review/o131/after.md`). The other eleven still have only the few pieces that stood there, and nobody outside the work has said what the game is about.

**Moved on 25 December 2026 (the lead, after order 129): 3 to 3.5.** Both things that kept it at 3 are answered. **The loud half was almost absent from play** (strong pink on 0 to 0.2 % of the picture in all sixteen levels): since order 129 (ADR 0107, PR #456) Loki has put his own things on Oslo's landmarks, and at each of the fifteen flags of the first three levels a ring of daylight takes them off, each with its own small joke, and leaves the plain town behind (`apps/viking/tools/review/o129/after.md`); order 128 shows him doing it in the first seconds. **And there was no written goal that could refuse work:** ADR 0108 has three promises, in an order of precedence, which every order from 130 must answer to. Not 4: in thirteen levels only the few pieces that stood there already follow the rule, Lars has not read the goal, and nobody outside the work has said what the game is about.

**Held on 25 December 2026 (the lead, after order 128, PR #453): 3.** One of the two reasons it was not higher is answered: the first minute now shows the premise, a plain Oslo turned to neon. The other stands: no written goal for how the game should feel that could refuse work. The builder proposed half a step; it waits for that, or for a first-time player who says what the game is about.

**Moved on 25 December 2026 (the lead, from the independent look of 24 December): 2.5 to 3.** An independent look ([`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): the finish is even now, no part lags far behind, and every level has its own light, sky and joke. Not higher: no written goal for how the game should feel that could refuse work, and the first minute shows a pretty quay, not the premise.

Red team: uphold (2.5 to 2.5). Very uneven finish (drawing near its best; music, pause, sound delivery far behind) is the owner's own complaint.

**Score 2.5 (target 4), confidence medium.**

**What is there.** A strong theme, written and applied: calm Nordic-romantic Oslo against the loud late-1980s glam that Loki's spell lays over it (ADR 0050, 0058), carried from the line map's mirror balls to the encore. A style bible (PLAN.md section 3) and "the rules as built" (DESIGN.md). The device is stated: on a phone the screen is the game's (ADR 0043). A recognisable face in many screenshots: real Oslo landmarks, neon glam enemies, a viking on the T-bane. The premise sells in a sentence (a viking rides the metro through Oslo to undo a god's glam-rock spell).

**What is missing.** A written experience goal: no statement of what the player should feel, specific enough to refuse work (grep of PLAN.md for pillar, experience goal, audience: nothing; its sections are the decision, the style bible, the maze, code layout, phases, checking, risks). Finish is very uneven: 77 rounds went almost all into drawing, while the levels have no music, no ambient sound and no pause; across this assessment the scores run from 1 (A1) to 3.5 (S6), and the owner's named loves score 1 (the score) and 2.5 (depth). The way in shows only part of the identity (the first minute is scored once, under S5.1; it is named in Q1's 3-anchor and does not move Q1 again). Decisions rarely cite the audience and session (ADR 0043 is the exception).

**Checklist (must items).** Q1.1-1 partly (theme and style written; no experience goal). Q1.2-1 partly (look, words and rules share the tone; sound expresses only the loud side). Q1.4-2 partly: see S5.1. Q1.5-1 absent (parts below the common level: level music, ambience, pause, interface hand, foreground depth). Q1.2-2 (should) absent: spread 2.5 points.

**Gaps.**
- **G85** (Q1.5; impact 3, effort M): Finish is very uneven: drawing near its best while sound, music, pause and interface lag far behind.
- **G86** (Q1.1; impact 1, effort S): No written experience goal or pillars that can refuse work.
- **G87** (S5.1; impact 2, effort M): The first ten seconds are a web text card and silence, then a tiny hero in an empty frame.

## Q2 Player experience: 2.5 of 5 (target 4, weight 1, confidence low)

**Held on 25 December 2026 (the lead, from the independent look of 24 December, [`reassessed-2026-12-24.md`](reassessed-2026-12-24.md)): 2.5.** No first-time player has been watched, which caps it at 3.

Red team: uphold (2.5 to 2.5). The number is a guess restated from other scores; no player has been observed. Keep the number but give Q2 weight 0 (see changes).

**Score 2.5 (target 4), confidence low.** Capped at 3 by the rubric: no player has been observed.

**What is there.** Ingredients reasoned in design and code. Competence: a precise body with generous forgiveness (P2, P3), best times per level and body. Curiosity: sixteen real Oslo places, each with its own sky, rules and cast; two or three secrets a level; a story told as a joke. Tension and release: three bosses, hearts, benches before bosses. Delight: many small touches of care, such as a 1,042-line file of things that answer him (reeds part, birds leave; `apps/viking/src/alive/answers.ts`), dry jokes on signs and cards.

**What is missing.** Two ingredients are thin. Absorption: no music in sixteen levels and no ambient bed (A1, A2), a hero 19 CSS px tall in a mostly empty upright frame (P6). Autonomy: one path per level, no tools or builds, choices limited to secrets, the body switch and an optional maze. And no session has been watched: no form, no faces, no quits counted.

**Unknown without a person.** Every felt quality.

**Checklist (must items).** Q2.1-1 unknown. Q2.2-1 partly (choices listed above; few). Q2.3-1 unknown. Q2.3-2 unknown (no session observed). Q2.5-1 unknown. S4.6-1 met.

**Gaps.**
- **G55** (Q2; impact 3, effort S): No player has ever been observed; every felt quality is unknown.
- **G56** (Q2.3; impact 3, effort L): Absorption is thin: silent levels, a tiny hero in a mostly empty upright frame. (Same gap as G10, G23 and G47: not repeated in the gaps block.)

## Q3 Playtesting & iteration (meta): 1.5 of 5 (target 4, weight 2, confidence high)

**Held on 2 January 2027 (the lead, after order 160, PR #536): 1.5.** More than twenty readers, all language models, shown strips of stills. Still no person.

**Held on 2 January 2027 (the lead, after order 159, PR #534): 1.5.** Played by a script and read by language models. Still no person.

Red team: uphold (1.5 to 1.5). Bots and the design record are exceptional; no observed human play and no feedback channel.

**Score 1.5 (target 4), confidence high.**

**What is there.** A thorough stand-in for players: scripted sloppy players with step errors of 2 and 4 and a hesitating variant, 120 runs a level on fresh seeds, used to retune levels (ADR 0034; o72/levels.md); scripted first-time walks of the whole game (o63, o69, o74). Planned passes over look, feel and sound, each with a reviewed hand-back. Tools: any place opens directly (`?debug&level=...&x=...`), routes play themselves, the body switches live. And an exceptional design record: 59 decision records with status lines, a 170 KB "rules as built" and a handover; two rules spot-checked against code both match (forty particles: `DESIGN.md:751` and `render/feel.ts:83`; the 60 kB first-script budget: `DESIGN.md:989` and `vite.config.ts:27`).

**What is missing.** People. No observed session on a phone with sound; nobody other than the owner has played, and he only briefly, unobserved, on 15 November; "the owner has not played" stands in 32 round entries of the handover; no pass has ended with a person's judgement, and later rounds build on unjudged ones. No channel for a player to tell the maker anything: the lead settled the phase 1 contradiction, the header's GitHub link (`apps/viking/index.html:28`) is the owner's profile page, a site link, not a tracker or a form. No telemetry (by site policy, never recorded as a decision). Numbers need a build and a deploy to try. This is the 1-anchor's description almost word for word ("checks are scripted only, however thorough"); the design record and the tools earn the half point.

**Checklist (must items).** Q3.1-1 absent. Q3.1-2 absent. Q3.4-2 absent. Changed: Q3.3-1 stays absent (settled: the header link is a profile, not a feedback channel). Q3.6-1 (should) met by spot-check.

**Gaps.**
- **G88** (Q3.1; impact 3, effort S): Nobody has played at speed on a phone with sound; no one but the owner has played at all.
- **G89** (Q3.3; impact 1, effort S): Players have no way to tell the maker anything.
- **G90** (Q3.4; impact 3, effort S): No pass ends with a person's judgement; later rounds build on unjudged ones.
