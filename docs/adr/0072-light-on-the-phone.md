# 0072. Light on the phone: the game measures its own frames, rests when nothing moves, keeps the screen awake in play, and steps down a ladder of quality where a phone cannot keep up

Decided 2026-12-14 by the order 90 implementer, on the lead's order (`docs/games/orders/90-light-on-the-phone.md`), from the aspect
map's T1 (technical performance: T1.1, T1.6, T1.8) and P2 (the feel of a frame), gaps G51 (#206, #214), G52, G53, and issues #248 and
#199. Amends [0061](0061-heard-and-felt.md) (the loop's guard now reaches past a step and a draw). Within
[0014](0014-personal-details-discreetly.md) (the copied text holds nothing personal; that nothing measured leaves the page no record
said before, and this one does), [0001](0001-front-page-is-the-cloth.md) and
[0005](0005-checking-without-a-player.md) (the front page untouched: everything new in the kit is opt-in), which stand. Before and
after: `apps/viking/tools/review/o90/`.

Amended by [0099](0099-where-it-happens.md) (order 119): the pause card at rest draws nothing until something changes or the next whole
minute (about 0.017 frames a second, from 1).

Amended by order 122 (`docs/games/orders/122-lighter-frames.md`, #314 item 1; see [0101](0101-lighter-frames.md) for the same order's
cheaper frames): rung 1 keeps each level's key light (the moon or low sun, the sky's glow, their reflection, the encore's beams); it
drops only the kit's soft lights (lamp pools, glows, soft panes). "The key light" below.

## Context

Every frame time this repo had was the Pi's software renderer, or a page drawn fifty times under `?debug&perf`. Nobody knew how the
game ran on a phone, nor could Lars find out without tools. The loop drew sixty frames a second on every screen, the map at rest and a
card standing over a level included, and a phone that could not keep up had no way down but dropped frames.

## Decision

1. **The record** (`game/record.ts`, `render/light.ts`). Each frame's time since the last, unclamped (the kit's loop now hands the draw
   its raw gap as well, `rawMs`; the steps still catch up at most 100 ms), and the time the draw took, are counted per place in buckets
   (a quarter ms to 100 ms, 10 ms to 2 s): the 50th, 95th and 99th percentiles, the worst, the share over 20 ms and over 33 ms, the
   draw's own 50th and 95th, steps a frame. Frames after a rest or after the page was hidden are not frames and are not counted. Nearly
   free: a counter in an array a frame, no allocation.
2. **`?perf`** (no `?debug` needed; also a running page under `?debug`) shows the place's record in the top right corner, twice a
   second. A stepped page gives it the frames `&live=N` draws.
3. **"How it ran"**: a fifth button on the pause's card, in its hand and both languages. Pressed, the card shows the record of every
   place played this visit as plain text (the build, the screen in CSS pixels and its pixel ratio, upright or on its side, the picture
   in art pixels, the rung and whether the ladder or the address set it, whether the screen was kept awake, the browser's own line, a
   line a place, the ladder's moves; the time in UTC), in a selectable well, with **Copy** (the Clipboard API; where it is refused or
   absent, the text selected and the browser's copy tried, the button then saying "Selected: copy it") and **Back**. Nothing is sent
   anywhere and nothing is stored: the text leaves the page only if the player pastes it.
4. **Rest** (`game/rest.ts`, the kit loop's opt-in `rest` and `wake`). After each frame the page says how long it may go without the
   next. The map, once he and the camera have stood 30 frames with nothing of the page's own moving: 15 frames a second. A card over a
   level (the level's end, Game over, a file that did not come): 15 a second after 30 frames (the world behind it still steps). The
   pause and the broken card: one a second once the picture stands (the steps are held there; the beat keeps the town hall's clock
   right). A level being played, the mound, a scene on its way: every frame. A frame the wait brings takes the steps that fell due
   meanwhile (four at 15 a second, under the five the loop takes at most, so the game's time is kept); a frame a wake brings does not
   step the time rested (at most a fifteenth of a second, unseen), so a press acts from its own step on, as at the full rate.
   **Wake** on every input (keys, pointer, touch, wheel, click), focus, a resize or a turn, the page shown or hidden, the language, a
   gamepad, and each lazily loaded file arriving (`woken` in each loader in `main.ts`) and each layout.
5. **The screen kept awake** in a level being played (the Screen Wake Lock API): asked while the page is played and shown, let go on
   the pause, a card, the map, the mound and when hidden; a refusal is silent and asked again at the next press; nothing where the
   browser has none.
6. **The quality ladder** (`game/ladder.ts`): in a level being played, after its first second, the 95th percentile of the last 120
   frames' times, read every 30 frames. Over 20 ms: down one rung. On time (under 18 ms) for 10 s: up one. Never a move within 3 s of
   the last; a rung up that has to come back down within 13 s doubles the calm needed before the next try (to 160 s at most). Rungs,
   each dropping what the one above kept: **4** everything; **3** the air (order 86); **2** the far layers' own motion (their time
   stands still, and a far layer whose picture would be the same is kept as it was drawn, not cleared and drawn again, for 15 frames at
   most); **1** soft light (the lamps' pools on the ground, the glow under a lamp, soft lights; the kit's `soft.on`); **0** the fewest
   depth canvases (the mid-ground and the near band not drawn, their canvases hidden). Never anything the role code needs, him, an
   enemy, a hazard, a word or a sound. `?quality=0..4` holds a rung (from the first frame on a stepped page). Until the light file has
   come, and with `?quality=4`, every picture is as before.
7. **The page's own guard** (#199): an `Error` thrown in an event's handler, a timer, a promise nobody waited on, or a lazily loaded
   file's own code, shows the broken card a step's error shows. Not a `DOMException` (the browser's refusals: the sound, the wake lock,
   a copy), not a file that did not come (a level's has its own card; the others are done without, as before), not what an extension
   put in the page threw (`broken` in `render/light.ts`; what comes before that file is judged when it
   comes). `?debug&throw=event|promise|chunk` throws one on a running page.
8. **Bytes back**: the first script no longer carries Vite's preloading: its polyfill for `<link rel="modulepreload">` (the page has
   none of its own) and the lists of each lazily loaded file's own imports, which its helper fetched beside the file
   (`modulePreload: false`). A file fetched later now asks for its imports when it arrives: a level's shared pieces one round trip
   later; the first scene's `feel` imports the score, which the page asks for as it starts, so the first scene waits no longer. The
   kit's walk to a click (`walkTo`, and `followGoal` as `follow`) moved into the `careful` file, fetched as the page settles (a click
   before it has come walks once it comes). The guard's judgement (`broken`) and the rungs' drawing logic (`layers`) live in the new
   `light` file, fetched as the page starts and never waited for.

## Consequences

- Lars can learn how the game runs on his phone in two minutes: play three places, pause, "How it ran", Copy, paste.
- The numbers in `o90/after.md` (frame time at 85 places, the idle screens' frames a second, each rung's saving). The first script
  59,079 to 58,585 bytes gzipped. On the Pi the frame is 0.6 to 1.7 ms cheaper on average upright, order 80's 39 ms not reached:
  Nordmarka by night's dark is the heaviest drawing left, and no rung touches it.
- A level opened straight from an address fetches its shared pieces a round trip later than before (no preloading); from the map,
  where the levels are fetched ahead, nothing changes.
- Undo: each part is one line or one file. The record and the card: drop the `light` import in `main.ts`. Rest: `createLoop`'s fourth
  argument. Wake lock: `awake.want` in `render/light.ts`. The ladder: `quality.rung` held at 4 (`?quality=4`). The guard: the two
  `window.addEventListener` lines in `main.ts`. The preloading: `modulePreload` in `vite.config.ts`. The walk: `walkTo` and `follow`
  back to the kit's in `main.ts`.

## The key light (order 122)

Rung 1 took Gamlebyen's low moon, its warm sky and its reflection by night (51.5 % of the picture at its serpent's end; order 90 and #314 called it Gamle Oslo's, 53 %), because they
were registered as the kit's soft lights, the same kind as a lamp's pool. A weak phone should lose the small lights and keep the light
a place is about (`docs/games/COLOUR.md`). A level now registers its key light as `KEY` (`alive/props.ts`): a light of its own colour,
drawn as a soft light of that colour is (the same pixels at rungs 4, 3 and 2), of the kit's kind rung 1 keeps. Marked so: Gamlebyen's
dawn sky (its rows of glow, the sun or moon and its halo, the hills' shade and rim), its moon's or sun's reflection and glow on the water
and the warm wash over the view; Østensjøvannet's sun (its eight bands of glow, its disc, its path on the lake); the encore's beams.
What rung 1 still drops: lamps' pools, the glow line under a lamp, soft panes and small glows. Rungs 4 to 2 are byte-identical to
before; rungs 1 and 0 change only where a key light is (`apps/viking/tools/review/o122/after.md` names every frame). A new level's
moon, sun or sky glow drawn as a light is `KEY`; a new small glow is `"soft"`.

