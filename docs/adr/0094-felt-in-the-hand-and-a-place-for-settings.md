# 0094. Felt in the hand, and a place for settings: a short pulse on a blow for a pad or a phone; one settings card for the sound, the language, the motion, the pulses and the thumb; starting over behind a confirmation

Decided 2026-12-21 by the order 112 implementer, on the lead's order (`docs/games/orders/112-settings.md`), from the aspect map's G20
(P5.6: no vibration on any device), G95 (X1.7: no settings place, no in-game motion switch, nothing says what access features exist),
G98 (X2.1: no language switch) and G82 (T3.4: no way to reset progress on purpose); issue #401. **Amends
[0012](0012-saved-progress.md)** (what is saved: three keys of settings beside the progress, and a reset that clears the progress and
keeps them), **[0076](0076-the-hero-in-motion.md)** (the shake's four sizes: a pulse beside each, ranked the same), and
**[0067](0067-the-bar-and-the-pause-in-the-games-hand.md)** with its amendment by order 98 (the pause card: the thumb's button gives its
place to Settings) and [0079](0079-under-the-thumbs.md) (the map's thumb control moves into the card). Within
[0014](0014-personal-details-discreetly.md) (nothing leaves the browser), [0040](0040-felt-at-a-glance.md) (every informative sound has
a visual form: a pulse is never the only answer to anything), [0044](0044-paint-says-where-to-go.md) (colour never alone),
[0080](0080-room-and-the-raft.md) (the first script's limit), [0088](0088-a-hand-when-wanted.md) (help stays on the map: it changes the
rules) and [0093](0093-where-you-were.md) (the kept run), which stand. Before and after: `apps/viking/tools/review/o112/`.

## Context

Silksong is felt as much as seen and heard (a hit, a landing, a parry each arrive through the controller), and it has one place where
the player sets the game up. Vikingfjorden had neither: nothing reached the hand on any device; the sound and the thumb were on the pause
card, the body and help on the line map; the language, the motion and the progress could only be changed from outside the game (the
browser, the system, clearing the site's data). `o112/before.md` measured what was there.

## Decision

**1. A rule above the rest.** A setting changes how the game is shown, heard or felt, never its rules. With nothing stored every one is
today's game: the language as the browser says, the motion as the system says, the sound as stored, the pulses on unless the motion is
less. The body (`viking.feel`) and help (`viking.help`) change the rules, so they stay on the line map, where they were (ADR 0059, 0088).

**2. The pulses** (`alive/pulse.ts`, in feel's file). One short pulse a step at most, for the step's largest blow, ranked as the shake
ranks them (ADR 0076's four sizes) and each shorter than the shake beside it (6, 8 and 10 steps: 100, 133 and 167 ms):

| Blow | Rank (the shake's px) | Pad: ms, strong, weak | Phone: ms |
|---|---|---|---|
| landing from over three tiles | 1 | 40, 0, 0.3 | 10 |
| a stomp (an enemy, the troll, a boss) | 2 | 60, 0.15, 0.6 | 20 |
| a hit on him | 2 | 60, 0.6, 0.15 | 20 |
| a troll's club, a boss's slam | 3 | 100, 0.75, 0.35 | 35 |
| a life lost (it takes the hit that lost it; a fall into water or a pit, which does not shake, too) | 3 | 100, 0.75, 0.35 | 35 |
| a boss beaten (the troll to stone, a boss's end) | 3 | 100, 0.6, 0.6 | 35 |

- *Two motors*: the weak (light, quick) for what he does, a landing and a stomp; the strong (low, heavy) for what is done to him and the
  heavy blows; a boss beaten has both. A smaller blow inside a larger one's pulse is not sent (two never add, as the shake).
- *Left out*: a gift's sting and the rune at a level's end. They are moments of reward, seen and heard (the gift's held moment, the
  card); a pulse means a blow, and keeping it so keeps it readable. A boss's windup and waking, a coin, a bench: not blows.
- *Two kinds of device*: a pad's `vibrationActuator.playEffect("dual-rumble", ...)` (Chrome and Edge, Safari 16.4 on a Mac); a phone's
  `navigator.vibrate(ms)` (Chrome on Android and the browsers on it; a phone's motor has one strength, so only the length ranks). An
  iPhone has neither (Safari has no `vibrate` and no pad actuator; every iPhone browser is Safari underneath): nothing is done there.
  Firefox has neither that works (`vibrate` gone from the desktop in 129, switched off on Android).
- *The last device used*: a pad rumbles only once a pad was played with; a phone vibrates only after a touch on the page (Chrome refuses
  before one anyway). A keyboard player feels nothing.
- *Never* while paused or on any card (the pause card is one: the page takes no step under it, and a card up stops a pulse), never on a
  `?debug` page unless it asks: `&pad` or `&vibrate` pretend a pad with rumble or a phone, log every pulse (`window.__game.pulses`: step,
  blow, device, length, strengths) and send nothing.
- *Default*: on where the device has a way, **off where the motion is less** (the system's reduced motion, or Motion: less). The pulse
  stands beside the shake, which reduced motion has turned off since order 19; a player who asked for less motion asked for a calmer game.
  The card's row turns it on (or off) by choice, over the motion.

**3. One settings card** (`render/settings.ts`, a chunk of its own, fetched when first asked for). A modal dialog in the game's own hand:
the pause card's board, letters and plates, placed where the game's cards stand, scrolling when a short screen cannot hold it; upright a
column of rows, on its side and on a desktop three to a row (two where three would clip a row's words, as on a 667-wide phone on its side; past the screen's foot it scrolls). Reached from the pause card (Settings, after the sound, where the thumb's
button stood) and from the line map (Settings, where the thumb's control stood: under the body's upright and on a desktop, beside it on a
phone on its side); a pad's Start opens it on the map. Its rows, each a button that changes it (or opens its choices), its new value said
in the live region:

| Row | Choices | Default | Kept in | Takes hold |
|---|---|---|---|---|
| Sound / Lyd | all, effects only, off (order 93's three, mirrored: it presses the pause card's own button) | as stored | `larshansen.muted`, `viking.music` (as before) | at once |
| Language / Språk | as the device (its language named), Norsk, English | as the device | `viking.lang` (`nb`, `en`; none: the device's) | the page loads again in it, and the card opens again on the language's choices; on the map where he stands, in a level as any reload brings a run back (ADR 0093: at the last flag or bench, under the pause card) |
| Motion / Bevegelse | as the device, less, full | as the device | `viking.motion` (`less`, `full`) | at once |
| Vibration / Vibrasjon | on, off; shown only where the device has a way (a pad with rumble, or `navigator.vibrate` on a touch screen) | on unless the motion is less | `viking.vibration` (`1`, `0`; none: the default) | at once |
| Walk (the thumb) | left thumb, right thumb; on a touch screen only | left thumb | `viking.walk` (as before) | at once |
| Start over / Begynn på nytt | opens its confirmation | | | |

- *The language*: every word of the page follows it, since the page reads it before it words anything (`main.ts`, the one place in the
  first script: 7 to 9 bytes) and every lazy file asks the page's language (`langNow` in `game/settings.ts`), not the browser's: the bar,
  the cards, the help line, the signs, the story's beats, the live region, the mound inside the page. At once would mean every word put
  on the page at load set again, a cost the first script has no room for; loading again is what a language change means in most games.
  The kit is unchanged (`browserLang` stays the browser's; the front page asks nothing else).
- *The motion*: less is everything the system's reduced motion does (one switch, `view.reduced`, read in 307 places; `?debug&reduced`
  is the same); full ignores the system's, by the player's own choice; as the device follows the system live, as before.
- *The access line*, one plain line under the rows: the system's reduced motion is followed or chosen here; every sound has a sign on
  the screen (ADR 0040); colour is never alone (ADR 0044); keys, touch and a game pad all play; a screen reader hears what happens.
- *What moved*: the thumb's control, from the pause card and from the line map, into the card. The pause card keeps its height (six
  plates upright, Settings where Walk was) and the sound stays on it, one press away; the map keeps three controls (Feel, Settings, Help).
  The thumb is one press further away than it was, and nothing else is.
- *Every row by every hand*: keys (Tab, or the arrows; Enter or Space; Escape goes back from choices to the rows and from the rows out),
  touch, a pad (the cross or the stick moves, A presses, B or Start goes back) and a screen reader (a modal dialog named by its title;
  the language's choices marked pressed and each named in its own language). Targets as the pause card's: 56 px tall on touch. Nothing
  pressed in the card reaches the game: on the map he stands while it is up (the hand gives no intent); in a level the pause holds it.
- *No text-size row*, as a choice: the game is drawn in whole pixels at its own scale (its letters a whole number of device pixels a
  glyph pixel, ADR 0073); a size between would blur them, and the browser's own zoom already makes the page's words larger.

**4. Starting over** (G82). Two presses, apart: Start over on the card opens a confirmation, which says in the game's words what is lost
and puts "No, keep it all" first, in the cream, focused; "Yes, start over" is the second plate, not where the row that opened it was.
Confirmed, it clears the progress and the kept run and everything that says what was seen or won (`PROGRESS_KEYS` in
`game/settings.ts`: `viking.progress`, `viking.run`, `viking.told`, `viking.gifts`, `viking.ended`, `viking.crowned`, `viking.feather`,
`viking.featherGold`, `maze.records`, `maze.reached`, every `maze.ghost.<level>`), clears them again as the page goes (the kept run is
written then), and opens the game's own address as a first visit does (Langkaia, the way in's story waiting on the map). It keeps the
settings: the sound, the thumb, the body, help, the language, the motion, the pulses. It is never one press from anything a player presses
often: it is inside the settings card, which is itself a press from the pause card or the map.

| | English | Norsk |
|---|---|---|
| title | Start over? | Begynne på nytt? |
| line | Every rune and best time, the bracteates and skilling you found, the raven's feather and the mound's marks are lost, and the game begins at Langkaia as on a first visit. Your settings stay. | Alle runer og beste tider, brakteatene og skillingene du har funnet, ravnefjæra og haugens merker blir borte, og spillet begynner på Langkaia som første gang. Innstillingene dine blir. |
| buttons | No, keep it all / Yes, start over | Nei, behold alt / Ja, begynn på nytt |

**5. Seen by Lars.** `?debug&settings` opens the card (over the pause card with `&paused`, on the map otherwise); `=lang` its language's
choices, `=over` the confirmation. `&pad` and `&vibrate` pretend a device that pulses (its row shown, every pulse logged, none sent).
`&motionset=less|full` sets the motion for that page, over `&reduced` (a `?debug` page never reads the stored motion; the card's Motion row says the motion in effect). In `tools/links.ts`.

## Held

- `alive/pulse.test.ts`: each blow its pulse and the largest of a step's; ranked as the shake's sizes, each shorter than its shake; a pad
  after a pad, a phone after a touch, nothing after the keys; none on a card, on a `?debug` page unasked, with the pulses off, or by
  default with less motion; a smaller blow inside a larger one not sent.
- `game/settings.test.ts`: each setting kept and read, a broken or old store read as the defaults, a default kept as no key; starting
  over clearing what it says and keeping every setting; the page reading the language before it words anything and no lazy file asking
  the browser's; a stepped page's motion untouched with nothing stored.
- `game/words.test.ts` and `render/letters.test.ts`: the card's words in both languages, in the game's letters.
- `levels/kart.test.ts`: the map's Settings control clear of the boards on its side, where the thumb's was.
- With the settings at their defaults: the 51 run files, the maze's ghosts and order 51's walk byte-identical (`o112/after.md`).

## Consequences

- A pulse has not been felt by anyone: the Pi has no phone or pad. Its sizes are a reasoned first guess, for Lars to judge.
- A language change in a level costs what any reload costs: back at the last flag or bench (ADR 0093).
- The first script carries the language's read (4 to 11 bytes gzipped as the chunks' names change: 58,451 at origin/main, 58,455 to 58,462 here, the limit 58,500); everything else is in feel's file and the card's own.

## Not chosen

- *A language switch at once*: every word set at load set again; no room in the first script.
- *The body and help in the card*: they change the rules; they stay on the map.
- *Pulses on the gift's sting or the rune*: rewards, not blows.
- *The pulses on under reduced motion by default*: they stand beside the shake, which reduced motion turns off.
- *A text-size row*: see 3.
- *A pad's Start pausing a level*: not asked; a pad reaches the card on the map.

## Undo

The card: `render/settings.ts`, `alive/setup.ts`, its rule in `vite.config.ts`, the `#settings` block in `styles.css`, `#setup` in
`index.html`, and the thumb's controls back (`.walk` in `styles.css`, `#finish-walk` in `index.html`). The pulses: `alive/pulse.ts` and
its two lines in `render/feel.ts`. The language: its two lines in `main.ts` (`browserLang()` again) and `langNow` back to `browserLang`
in `alive/back.ts`, `debug.ts`, `listen.ts`. The stored keys are read forgivingly, so an old page ignores them.
