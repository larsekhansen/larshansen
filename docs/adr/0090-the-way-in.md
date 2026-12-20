# 0090. The way in: the story told in beats in the game's own hand, the sound from the first press, the view close on him as he takes control

Decided 2026-12-20 by the order 108 implementer, on the lead's order (`docs/games/orders/108-the-way-in.md`), from the aspect map's G87
(S5.1, the first minute; issue #382) and the first-screen part of G65. Amends [0050](0050-the-glamour.md) (where and how the story is
told: no longer a web dialog, the opening card), [0073](0073-the-games-own-letters.md) (the story's lines, in the system font on the
card, are now in the game's letters) and [0043](0043-the-game-in-the-hand.md) (the opening card's fitting on a phone, orders 42, 50
and 51, has nothing left to fit). Within [0011](0011-levels-on-demand-60kb.md) and [0080](0080-room-and-the-raft.md) (the first
script's limit: nothing moved into it), [0052](0052-the-encore.md) (Loki met once, at the encore) and [0062](0062-the-score.md) (the
theme on the map), which stand. Before and after: `apps/viking/tools/review/o108/`.

## Context
The first time he came to the line map a cream web dialog of a title and four paragraphs stood over it until a press, in silence: the
card took every key before the synth heard it. Everything after it was the game's own. The order asked for the story in the game's own
hand, the sound from the first press, and him found at once on the map.

A first visit does not open on the map, as the order and the aspect map supposed: with nothing stored, by the front page's door or by
the address, he starts in Langkaia (`start()` in `main.ts`), out of the Opera's door, and the story waits for his first arrival on the
map (after Langkaia's rune, or through the T-banen door at the start). That is kept: the way in replaces the card where the card was.
Whether the story should come before Langkaia on a first visit is a question for Lars (`for-lars.md`, "The way in").

## Decision
- **In beats, in the game's letters** (`render/wayin.ts`, in feel's chunk). The title, then each of the story's four lines, a beat each,
  every word as `STORY` has it (broken into rows where the screen needs, never changed; `wayin.test.ts`). The words at the size of a
  place's name on its plate, the title half as large again, cream on the map's night.
- **Each over a picture of what the game draws**, at its pixel scale, arranged and lit: the line map's skylines of Rådhuset, Akershus and
  Langkaia (and Holmenkollen and Slottet where the screen is wide) at night, their windows lit; Rådhuset lit for the prize; Loki's poster
  (`alive/invasion.ts`; before the encore he is seen no nearer, 0052); the same skylines outlined in the Invaders' neon, drops of the
  glamour falling, two mirror balls, the flamingo, a rat and a pigeon in shades (`alive/foes.ts`, glammed); him (`HIM.stand`) in a pool
  of light. New: only his T-bane card, 3 x 2 pixels in his hand. The man who paid is never drawn. Where the room allows (upright on most
  phones, on its side) the picture is close: two of the world's pixels a pixel (`close`).
- **Paced by the player.** A key, a tap, a click or a pad's A goes on (not within 6 steps of a beat coming); left alone a beat stands
  `100 + 12 x words` steps (about 2 to 5 s; all five about 20 s). Esc, a pad's B or Select, and the Skip button (bottom right, under the
  thumb) pass it at once. The last beat shows "To the line" (the story's own button) and fades over the map in 24 steps.
- **Him, in the frame.** As he takes control the page's canvases are scaled about him (CSS `scale`, which the kit's per-layer
  `transform` does not touch) so he stands 64 CSS px tall (between 1.25 and 3 times; 23 to 64 upright, 28 to 64 on its side, 56 to 70
  on a desktop), the night drawn in round him, and ease out to the map's own framing over 60 steps, his keys his own from the first.
  The map's camera is not touched. The map's plate and the first hint wait until it is over, as they waited for the card.
- **Sound from the first press.** The way in keeps its keys from the game; on the first one it tells the synth's own listener in the
  same press (a key of no name, which nothing else reads), so the theme starts under the story and carries on into the map, the same
  scene. A tap or a click reaches it by itself. Sound turned off stays off. A pad's buttons cannot start sound (no browser counts them
  as a person's press), nor can Esc (Chrome does not).
- **Access.** A dialog (`role="dialog"`, `aria-modal`) labelled with the title and described by every line of the story at once (a
  hidden paragraph each), focused as it opens; Tab reaches Skip and "To the line", and Enter or Space on them presses them. With reduced
  motion: the same beats and pictures, nothing moving (no drops, no coins, the mirror balls still, no fades), and no easing view.
- `?told` passes it, `?debug&untold` shows it, a visit after the first passes it, and Langkaia's sign tells the story again, as
  before. `?debug&untold&beat=N#kart` pictures beat N a second in; `beat=5&steps=0`, the moment of control, held (without `steps` it eases out once, live).

## The first script
Nothing moved into it: the way in is in feel's chunk (+3.4 kB gzipped there), the line map's skylines come from its own chunk, fetched
already. 58,492 bytes by the root build before, see `o108/after.md` for after.

## Consequences
- The opening card's CSS (orders 42, 50, 51: its fitting under the bar, its button kept in reach) is gone, and with it the bar model's
  card of that kind and the contrast test's two rows for it; the contrast test reads the way in's buttons instead.
- The header still unfolds over the story on a touch map (`:has(.story)`), as it did over the card.
- A game pad's stick still moves him under the way in, as it did under the card.

## Undo
`feel.ts`'s `opening` back to `openingCard` (in git before order 108), `render/wayin.ts` and its test out, the CSS back. The words were
never touched.
