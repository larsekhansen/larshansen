# Order 112: before

origin/main 722f770 (order 111 merged), its own build (`~/.cache/claude-scratch-larshansen/o112/main-dist`, first script 58,451 bytes
by GNU gzip), served at `/viking/` on 5186 and pictured by `tools/shots.ts` (`o112/bin/before.sh`): upright as an iPhone (390 x 844,
ratio 3, touch), on its side (844 x 390, the same), and a desktop (1280 x 800, a mouse). Each picture is a fresh Firefox profile.

## Every setting the game has, and where it is

| Setting | Where it is changed | Stored | Default |
|---|---|---|---|
| Sound (all, effects only, off) | the pause card's "Sound: all" (three choices, order 93); the bar's sound button and M (on or off, the site's switch, shared with the front page and the maze); on a phone the bar's button is not there during a level (the pause has its place) | `larshansen.muted` (`"1"`), `viking.music` (`"0"`: effects only); `viking.muted` read once as the old key | all |
| Walk (which thumb walks) | the line map's "Walk: left thumb" and the pause card's, on a touch screen only (orders 97, 98) | `viking.walk` (`right` or `left`) | left thumb |
| Feel (the body) | the line map's "Feel: snappy" (order 71); `?feel=classic` | `viking.feel` | snappy |
| Help | the line map's "Help: off", and a Game over's offer (order 106) | `viking.help` (`"1"`) | off |
| Language | nowhere: the browser's languages (`browserLang`, `navigator.languages`) | nothing | the browser's |
| Motion | nowhere: the system's reduced motion (`followReducedMotion` in the kit); `?debug&reduced` | nothing | the system's |
| Vibration | none exists | | |
| Starting over | nowhere: only by clearing the site's data in the browser | | |
| The letters | `?type=system` only (order 91) | nothing | the game's own |

The header's links and the site's name are the site's, not the game's. "How it ran" on the pause card is a record of how the page ran
(order 90), not a setting.

## Every reader of reduced motion

One: the kit's `followReducedMotion()` (`packages/pixelkit/src/scene.ts`), called once by `main.ts`, reads
`matchMedia("(prefers-reduced-motion: reduce)")` into `view.reduced` and follows its changes live. Everything else reads `view.reduced`:
307 reads in 54 files of the viking page and the kit. No stylesheet reads the media query itself (`styles.css` has none); the card that
goes on by itself after a rune gets its moving line by a class the page sets from `view.reduced` (`auto`). `?debug&reduced` sets it for
a browser that cannot be asked.

What it changes (held by `render/reduced.test.ts`, which draws every path with the clock running): nothing blinks or flashes; the
shake, the hit-stop's picture, the drifting air, smoke and birds, the rune's flight, the card's moving line, the way in's motion and
the gifts' veil are still forms; a moving thing that must move to be played (a carrier, an enemy) still moves.

## How tall the pause card is

Read off the pictures (`o112/bin/cardh.py`, the board's blue down a column inside its edge, its hard shadow included):

| View | Buttons | Top | Bottom | Height (CSS px) |
|---|---|---|---|---|
| upright 390 x 844 (touch) | a column of six: Resume, Start again, To the map, Sound: all, Walk: left thumb, How it ran | 190 | 636 | 447 |
| on its side 844 x 390 (touch) | a row of the same six, across nearly the whole width | 90 | 216 | 127 |
| desktop 1280 x 800 | a row of five (no Walk without touch) and the keys' line | 180 | 311 | 132 |

## Which keys the page keeps

All in `localStorage`, nothing sent (ADR 0014):

| Key | What | Kind |
|---|---|---|
| `viking.progress` | levels cleared, best times, bracteates, skilling, clean marks (ADR 0012) | progress |
| `viking.run` | the run kept through a reload within the hour (ADR 0093) | progress |
| `viking.told` | the way in's story told (order 108) | progress |
| `viking.gifts` | the gifts' moments shown (order 109) | progress |
| `viking.ended` | the lines' endings heard (order 80) | progress |
| `viking.crowned` | the gold helmet, kept from the old game | progress |
| `viking.feather`, `viking.featherGold` | the raven's feather from the mound, and the gold one | progress |
| `maze.records`, `maze.reached`, `maze.ghost.<level>` | the mound's marks, the levels reached in it, its best-run ghosts (the maze's own keys, written in this origin by the mound) | progress |
| `larshansen.muted`, `viking.muted` (old) | the sound switch, shared by the site | setting |
| `viking.music` | effects only | setting |
| `viking.walk` | which thumb walks | setting |
| `viking.feel` | the body | setting |
| `viking.help` | help | setting |

`sessionStorage` keeps the door last gone through for Back (the kit's `rememberDoor`); it lasts the tab.

## Vibration in the browsers (from the documentation; the Pi has no phone)

From MDN's compatibility data (`browser-compat-data`, `api/Navigator.json` and `api/GamepadHapticActuator.json`, read 21 December 2026):

| Browser | `navigator.vibrate` | A pad's `vibrationActuator.playEffect("dual-rumble", ...)` |
|---|---|---|
| Chrome on Android (and Samsung Internet, which follows it) | yes, since 32; since 60 only after the person has touched the page (it returns `false` before); not in a cross-origin frame | yes, since 68 |
| Chrome and Edge on a computer | present, but a computer has no motor | yes (Chrome 68, Edge) |
| Firefox on a computer | removed in 129 | the actuator object exists (55), `playEffect` does not |
| Firefox on Android | present since 79 but switched off: it returns `true` and nothing moves | no `playEffect` |
| Safari on a Mac | no | yes, since 16.4 |
| Safari on an iPhone (every browser on an iPhone is Safari underneath) | no | no |

So a phone vibrates in Chrome on Android and the browsers built on it; a pad rumbles in Chrome, Edge and Safari on a Mac; an iPhone
does neither, and Firefox neither.

## Pictures

`~/.cache/claude-scratch-larshansen/o112/pics/before/`: `iphone/`, `iphone-side/` and `desk/`, each `pause-level.png`
(`?debug&steps=40&paused#langkaia`) and `map-controls.png` (`?debug&told&cleared=langkaia,akershus&steps=40#kart`);
`sheet-side-desk.png` the four on its side and on a desktop together.

- Upright the pause card is a column of six plates, Resume in the cream; the map's controls are a column of three at the top left
  (Feel, Walk, Help).
- On its side the pause card's six plates fill a row nearly 800 px wide; the map's Help stands at the left, Walk and Feel at the right.
- On a desktop the pause card's five are a row with the keys' line above them; the map's Feel and Help stand at the top left.
