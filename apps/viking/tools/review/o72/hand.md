# Order 72, item 3: his hand, measured from the finger to the body

Counted in steps of the game's own physics (60 a second, a step 16.7 ms), from the event (a key, a finger, a press) to the first step in
which a number of his body changes (his speed across, his speed up, where he is). Each row is read off the code path in the viking page
and held by a test in `apps/viking/src/game/hand.test.ts` (order 71's three and order 72's nine), which drives the kit's real input
(`packages/pixelkit/src/input.ts`, a window lent to it), the real touch pad's fingers (`render/pad.ts`'s `createThumbs` on its real layout at
390 x 844) and the page's own intent (`game/hand.ts`) into the real rules. The page runs its steps as the screen draws (the kit's
`loop.ts`): between an event and the step that reads it there is at most one frame, under 17 ms on a 60 Hz screen, whatever the row.

## The path, once

A key: `input.ts`'s `keydown` writes what is held and marks the action pressed; a finger on the pad: `pad.ts`'s `pointerdown` (on the
control, its default prevented, the pointer captured), `pointermove` and `pointerup` tell the fingers, which tell `input.hold`, which marks a
press as a key does; a gamepad: read at the start of each step (`pollPad`). Each step `main.ts`'s `play` asks the hand (`handIntent`,
order 72, from feel's file: the kit's `intentFrom` and a direction pressed since the last step), steps the rules, and the presses are spent
at its end.

## The table

| From | What the page does | To the body's first changed number | Steps | Test |
|---|---|---|---|---|
| A direction key going down | held and pressed; read at the next step | his speed across | 1, either body | order 71's "a key, the move pad and the jump button" |
| A direction key tapped and let go between two steps (under 17 ms) | pressed, no longer held; since order 72 the page reads the press too (`handIntent`) | his speed across, by one step's worth (0.22 px a step, the snappy body's 1.4) | 1, either body; never before order 72 | "a direction tapped and let go between two steps" (fails without the mend: both bodies, both ways) |
| The jump key going down | pressed | his speed up: he leaves the ground | 1 | order 71's |
| The jump key tapped and let go before the step | pressed; the press is kept | he leaves the ground and the rise is cut at once: the short hop | 1 | order 71's |
| A finger down on the move pad's right half | `thumbs.down`, then `input.hold("right")` | his speed across | 1 | order 71's |
| A finger tapped on the move pad between two steps | down and up before the step: pressed, not held | his speed across, one step's worth | 1 (order 72) | "a direction tapped ..." |
| A finger sliding across the move pad from its left half to its right | `pointermove`: the left let go, the right held, at the middle line | his speed across turns: from a full run left, the very next step a step's worth towards the right (0.22 or 1.4) | 1 | "a slide across the move pad, a second finger on the jump, the jump let go" |
| A second finger on the jump while the first holds a direction | the jump held and pressed, the direction still held | he leaves the ground, running on | 1 | the same |
| The jump button let go while he rises (the short hop) | `pointerup`: the jump no longer held | his rise cut to 0.45 of it | 1 | the same |
| A gamepad's stick or button | read at the start of the step | as a key | 0 frames after the browser has it, then as a key | (order 71's reading; no test: no pad in Bun) |
| A press during the card after a rune | the page holds him while a card is up (`held` in `play`: `state.finished`); a key is the card's: in its first 24 steps (0.4 s) no answer to it, after that it takes him to the map; a tap anywhere does at once | nothing: the level is over | swallowed for as long as the card is up; it should be | "a press during the card after a rune" (`game/card.ts`) |
| A press during the rune's flight to its slot | held (`state.flight`), 50 steps (Slottet's flourish longer) | nothing | swallowed, 50 steps; it should be (the level is over) | (read: `play`'s `held`) |
| The map's door, or a level's (a station, the T-bane) | held while he walks in (`state.mode` "enter", 44 steps; none with reduced motion) and until the next scene opens ("away", the next scene's file fetched if it is not here) | with the classic body nothing; with the snappy body (order 72) a jump pressed on the wait's last step or the six before it is taken on his first step in the next scene (`createKeeper`), as the snappy body's buffer takes a jump pressed on the step he lands or the six before | swallowed for the wait; the snappy body's last seven steps of it kept | "the map's door, or a level's" |
| The arrival from the front page (the helmet and the cape) | held 70 steps (`frozen`) | nothing: a moment to watch, once, coming from the front page, not a door's wait; left as it was (a keeper there cost the first script 10 bytes more) | swallowed, 70 steps | (read: `play`'s `held`) |
| A respawn (into water or a pit; a life lost) | nothing held: the rules put him back within the step he falls in (`putBack`, which leaves the body's buffer as it was) and the next step is his | a jump pressed on that step or up to its buffer less two before it (6 steps with the snappy body, 4 with the classic) is taken on his first step back, as before a landing | 0 swallowed: so already, nothing mended | "a respawn holds nothing" (Langkaia's pier, both bodies) |
| A talk panel (the encore's, Loki's words and the hero's) | nothing held: `play`'s `held` has no panel or bubble in it | his speed across | 1 | "a talk panel holds nothing" |
| In a cannon, before it fires | held (`p.loaded`) | the cannon's | swallowed until it fires: the world's; left | (read) |
| A hit | the picture holds 4 steps; the rules step on, and his keys lean on the knock until he lands | his speed across (leaning on the knock) | 1 | order 71's `feel.md`: from a hit to control again, 22 steps |

So nothing between the hand and the body costs a step, but for the door and the arrival, which are waits by design (a walk in, a scene
opening, the helmet coming down); across a door's the snappy body now keeps a jump as its buffer would.

**How many steps the keeper keeps.** The order asks that a jump pressed in the last 8 steps of a wait be taken, "the body's own buffer
says 8". The buffer counts so (`stepBody`): set to 8 on the press's step, one fewer at the start of each step after it, and taken on a
step that begins with any left; so a jump pressed on the step he lands or on any of the six before it is taken on the step after the
landing, and one pressed seven before is not (its eighth step is the landing's). The keeper counts the same way, so a door's wait, a
respawn and a landing all take a press from the same seven steps with the snappy body. (The classic body's buffer of 6 takes one from
the landing's or the respawn's step and the four before; the classic body keeps nothing across a door, as before.) Read as "the press's
step and the seven after it", that is the order's eight.

## What the browser could make wait: looked for, nothing to mend

- **Clicks where a pointer down would do.** The pad's controls answer `pointerdown`. What answers a `click` in the viking page: the card's
  buttons (the card scrolls on a short screen, `touch-action: pan-y`: a pointer down would fire as a scroll that starts on a button
  begins), the map's body control (a setting, reached by the keyboard as well; a press that slides off it is no choice), the stage's tap
  to walk (a tap, not a drag) and the mound's level list and way out. Each is a button or a tap, not a move; each kept as a click. The card
  after a rune is taken away by a `pointerdown` already.
- **`touch-action`.** The page is `manipulation` (no double-tap zoom, no 300 ms wait for one), the pad's controls `none`, the stage `none`
  during a level, a card `pan-y`. Nothing missing.
- **Passive listeners.** The kit's sound unlock listens passively on `pointerdown` and `keydown` and prevents nothing, as it should; the
  pad's `pointerdown` prevents the default itself (no mouse events after it, no text selected). No `touchstart` or `wheel` listener anywhere.
- **Double-tap zoom on the pad or a button.** None: `manipulation` on the page, `none` on the controls, and `user-select` and the long
  press's callout off on them.

## Mended in order 72

- **A tap shorter than a step** (order 71's one thing not mended): `game/hand.ts`'s `handIntent`, in the viking page alone; the kit's
  `intentFrom`, the front page's, is as it was. With the classic body it moves him a step's worth of his first acceleration (0.22 px), with
  the snappy body 1.4 px. The run files are driven by intents, not keys, and do not see it.
- **A jump kept across a door's wait**, the snappy body only (`createKeeper` in `game/hand.ts`, one in feel's file, told by `main.ts`'s
  `stepOnce` each step the page holds him at a door and asked by `play` on his first step of his own; forgotten on leaving the mound).
  Both mends come with feel's file, which every first scene waits for (the first script's room, ADR 0035): `main.ts` asks
  `feelFile?.handIntent` and `feelFile?.keeper`, and without that file it is the classic body with the kit's own intent, as before. It is the page's, not the rules': the scripted and sloppy players step the rules
  directly and never meet a door's walk, so it changed no run file (the snappy body's run files of order 71 byte-identical on the branch:
  `levels.md`).
</content>
</invoke>
