# Order 112: after

Felt in the hand, and a place for settings (G20, G95, G98, G82; #401; ADR 0094). The branch `settings` from origin/main 722f770.
The scratch work is in `~/.cache/claude-scratch-larshansen/o112/` (`o112/` below): its tools in `bin/` and `tools/`, its pictures in
`pics/`, its logs in `work/`.

## What was built

- **Item 0** (`before.md`): every setting and where it was, every reader of reduced motion, the pause card's height at three sizes,
  the page's keys (progress against settings), vibration in the browsers, and the pictures of the pause card and the map's controls.
- **Item 1, felt in the hand** (`alive/pulse.ts`, in feel's file): one short pulse a step at most, for the step's largest blow, ranked
  as the shake ranks them; a pad's dual rumble after a pad, `navigator.vibrate` after a touch, nothing after the keys. Never on a card
  or the pause, never on `?debug` unless it pretends (`&pad`, `&vibrate`: logged, nothing sent), never stronger or longer than the shake
  it goes with. The settings' store (`game/settings.ts`): the three new keys, the motion put on before any first scene, the progress's
  keys and starting over.
- **Item 2, a place for settings** (`render/settings.ts`, a chunk of its own, 3,266 bytes gzipped): one card, a modal dialog in the
  pause card's hand, from the pause card (Settings, where the thumb's Walk was) and the map (Settings, under Feel); a pad's Start on the
  map. Rows: Sound (the pause card's own button, mirrored), Language, Motion, Vibration (where the device can), Walk (on touch), Start
  over; a line on access; Back. The language takes hold by loading the page again, and the card opens again on its choices.
- **Item 3, seen by Lars**: `?debug&settings` (`=lang`, `=over`), over the pause card with `&paused`; `&pad` and `&vibrate` pretend
  the device; `&motionset=less|full`; `__game.pulses`, the pulse log. In `tools/links.ts`, with `&paused` read as the card it stages.
  `for-lars.md`, "Felt in the hand, and settings (112)", four addresses.

## The settings

| Row | Choices | Kept in | With nothing kept | Takes hold |
|---|---|---|---|---|
| Sound | all, effects only, off (order 93's) | `larshansen.muted`, `viking.music` (as before) | as before | at once (the pause card's button pressed) |
| Language | as the device, Norsk, English | `viking.lang` (`nb`, `en`; nothing for the device) | the browser's, English when neither | the page loads again; the card opens again on its choices |
| Motion | as the device, less, full | `viking.motion` (`less`, `full`) | the system's reduced motion, followed live | at once (`view.reduced`) |
| Vibration | on, off (shown only where a pad or a phone can) | `viking.vibration` (`1`, `0`; nothing for the default) | on, unless the motion is less | at once |
| Walk | left thumb, right thumb (touch only; moved here) | `viking.walk` (as before) | as before | at once |
| Start over | two presses, a question between | clears the progress's keys | | the game opens as on a first visit |

With nothing kept the game is today's: no key is written until a row is pressed, and a row set back to its default removes its key.
A `?debug` page never reads the stored motion (`&reduced` and `&motionset=` only), so every stepped picture is as it was.

## The pulses

| Kind | When | Rank (the shake's) | Pad: ms, strong, weak | Phone: ms |
|---|---|---|---|---|
| land | a landing from over three tiles | 1 (land) | 40, 0, 0.3 | 10 |
| stomp | a stomp, a stomp on a troll or a boss | 2 (stomp) | 60, 0.15, 0.6 | 20 |
| hit | a hurt, not a splash | 2 (hurt) | 60, 0.6, 0.15 | 20 |
| slam | a troll's club, a boss's slam | 3 (slam) | 100, 0.75, 0.35 | 35 |
| life | a life lost | 3 | 100, 0.75, 0.35 | 35 |
| beaten | a boss beaten, a troll to stone | 3 | 100, 0.6, 0.6 | 35 |

Each is shorter than its shake (8 to 10 steps of 1/60 s, 133 to 167 ms). A smaller pulse inside the last one's span is skipped. The
gift's sting, the rune, a heart and a bracteate give none (they are rewards, heard and seen; ADR 0094, "Not chosen").

**One stepped run of a level with a boss** (`?debug&cleared=all&auto&pad&steps=9000#nordmarka`, the troll; `o112/tools/real112.ts`,
the log `__game.pulses`):

| Step | Kind | Device | ms | strong | weak |
|---|---|---|---|---|---|
| 1145 | land | pad | 40 | 0 | 0.3 |
| 1760 | stomp | pad | 60 | 0.15 | 0.6 |
| 1795 | land | pad | 40 | 0 | 0.3 |
| 2455 | slam | pad | 100 | 0.75 | 0.35 |
| 2484 | stomp | pad | 60 | 0.15 | 0.6 |
| 2962 | slam | pad | 100 | 0.75 | 0.35 |
| 2991 | stomp | pad | 60 | 0.15 | 0.6 |
| 3293 | slam | pad | 100 | 0.75 | 0.35 |
| 3322 | stomp | pad | 60 | 0.15 | 0.6 |
| 3402 | beaten | pad | 100 | 0.6 | 0.6 |

Ten pulses in 3,402 steps (57 s), never two closer than 29 steps (the troll's club and the stomp that answers it). The same run
without `&pad`: **0** (a `?debug` page sends and logs nothing unasked).

## Starting over, in a real tab

`real112.ts` stored everything a player can have (the progress, a run, the gifts, the end, the crown, the feather, the mound's records,
reached level and a ghost, and every setting), opened the map, pressed Settings, Start over, then Yes:

- **Before:** 18 keys. The question said "Every rune and best time, the bracteates and skilling you found, the raven's feather and the
  mound's marks are lost, and the game begins at Langkaia as on a first visit. Your settings stay." with "No, keep it all" first,
  in the cream, focused.
- **After:** 8 keys, every one a setting or a choice: `larshansen.muted`, `viking.feel`, `viking.help`, `viking.lang`,
  `viking.motion`, `viking.music`, `viking.vibration`, `viking.walk`. The page opened at `#langkaia` with the train coming, as a first
  visit does.

## The language, in a real tab

An English browser, `viking.lang` = `nb` (`real112.ts`): the page's `lang` was `nb`; the pause card (Pause, Fortsett, Start på nytt,
Til kartet), the bar, the map's controls (Følelse: kvikk, Innstillinger, Hjelp: av), the help line, Langkaia's first sign ("Operaen,
sett bakfra. Samme tak som på forsida. Gå ned.") and the card ("Språk: Norsk") all in Norsk.

Switched by the card itself (nothing stored, the map, Settings, Language, Norsk): the page loaded again in Norsk, the card open on the
language's choices with the focus on Norsk, and "Språk" said in the live region.

In a level under the pause card: Motion pressed (as the device to less; `view.reduced` true at once, `viking.motion` = `less`), then
Back: the card gone, the pause card there, the focus on its Settings.

## Motion: full under a system that asks for less

The profile's `ui.prefersReducedMotion` set (`REDUCED=1 real112.ts`, `work/real-reduced.log`):

| Page | The media query | `view.reduced` |
|---|---|---|
| `?debug&told&cleared=langkaia,akershus&steps=40#kart` | reduce | true |
| the same with `&motionset=full` | reduce | **false** |
| the same with `&motionset=full&settings` | reduce | false; the card's row "Motion: full" |
| `/viking/#kart` with `viking.motion` = `full` kept, the card opened | reduce | the card's row "Motion: full" |

## The pictures

Look at these three first:

1. `o112/pics/final/sheet-upright.png`: an upright iPhone (390 x 844): the pause card with Settings where Walk was; the card over the
   pause card; the card on the map; Start over's question; the language's choices; the map's controls (Feel, Settings, Help).
2. `o112/pics/final-nb/sheet-upright.png`: the same in a Norwegian browser.
3. `o112/pics/final/sheet-side-desk.png`: on its side (844 x 390) and a desktop (1280 x 800): the card three to a row.

And: `o112/pics/final/{iphone,iphone-side,desk}/` and `final-nb/` (each picture); `o112/pics/final-fit/` (the card on its side at
844 x 390, 667 x 375, 568 x 320 and 500 x 171: three to a row, then two, scrolling to its Back below about 375 tall);
`o112/pics/real-phone/sheet-lang.png` (the real tab at 500 x 844, the narrowest a Firefox window goes: the game in Norsk under an
English browser, the pause card, a sign, the map, the card; the language switched by the card; after starting over);
`o112/pics/real-final-reduced/` (Motion: full under a system that asks for less); `o112/pics/before/` (item 0).

**The pause card is no taller:** its board 190 to 636 (447 px) upright, 90 to 216 (127) on its side, 180 to 311 (132) on a desktop,
before and after, in both languages (`o112/bin/cardh.py`). The settings card fits without scrolling upright (99 to 740 of 844) and on
an iPhone on its side (53 to 370 of 390), in both languages.

## Access

- **Keys:** Settings is a button in the tab order; the card takes the focus on its first row; up and down move between rows (Tab too);
  Enter or Space presses; Escape goes back from a choice and then closes. Every key is stopped in the card, so none reaches the game.
- **Touch:** each row a plate at least 56 px tall and wide on touch, by the pause card's own rule (`body.touch .card .actions button`).
- **A pad:** the card polls the pad while open: up and down, A to press, B or Start to go back; Start on the map opens it.
- **A screen reader:** a modal `<dialog>` named by its title; each row a button whose text is its value; each change said in the live
  region ("Motion: less", "Språk").
- **Contrast:** the card's plates and words are the pause card's, by the same rules (`#finish .actions button, #settings .actions
  button`), which `contrast.test.ts` measures for the pause card; the access line is the board's cream on its blue, as the
  pause card's title, at 13 px.

## The measures

`o112/bin/measures112.sh` on c30615e (the code final; the commits after it are docs), log `o112/work/measures.log`, one heavy job at a
time. origin/main is 722f770, its archive `o112/main`, its build `o112/main-dist`.

| Measure | Result |
|---|---|
| tsc inside each app and package | 0 lines each (viking, landing, iron-maze, qr, portfolio, pixelkit, maze) |
| tsc from the root (review.sh's own check) | 144 lines, and 144 at origin/main: none new |
| `bun run build` (root, then the app) | exit 0, exit 0 |
| The first script, GNU gzip | **58,455** by the root build and by the app's (origin/main 58,451; the limit 58,500): +4, the chosen language's read. Nothing moved out (see Departures) |
| Feel's file, gzipped | 122,725 to 125,020 (+2,295: the pulses, the settings' store, the card's opener) |
| The card's own file, gzipped | 3,266 (new; fetched when the card is first opened) |
| Order 51's walk (380 pictures, origin/main's build against the branch's) | **380 of 380 byte-identical** |
| The mirrored pad's walk | 33 pass, 1 fail: Korketrekkeren, the known gap (order 102); as order 111 |
| The viking suite | **1089 pass, 0 fail, 329.2 s**; origin/main 1071 pass, 0 fail, 328.4 s in the same hour (+0.8 s; the order allows 15); `REACH=classic` 1089 pass, 0 fail, 336.8 s. The new tests: `game/settings.test.ts` (9), `alive/pulse.test.ts` (9); `levels/kart.test.ts`'s map controls now Feel, Settings, Help |
| The classic body's proofs (`REACH=classic`, "classic:") | 32 pass, 0 fail |
| The other packages | landing 18, qr 23, maze 269, pixelkit 226 (and 226 with `REACH=classic`): 0 fail each |
| The front page (28 pictures against the references) | **28 of 28 byte-identical**; `apps/landing` and `packages/pixelkit` untouched |
| `tools/links.ts`, the whole list in one run | **269 of 269 addresses came up as named** (order 111: 265; the four of "Felt in the hand, and settings" added: the card over the pause card, on the map with a pad pretended, Start over's question, the language's choices), exit 0, 2,383 s |
| The run files (17 levels and the encore, three bodies' sets) and the maze's runs and ghosts, against order 111's | **51 of 51 the same**, 0 differ; the maze's runs the same but for the line naming the folder they were written to; the ghosts byte-identical (07b7a1800948) |
| Binary files in the change | none; the build's seven home-screen files in `dist` as order 110 |
| The real tab on the final build (`real112.ts`; `work/real-final.log`, `work/real-phone.log`, `work/real-final-reduced.log`) | exit 0 each: the language kept and switched, starting over and the motion as above, the same on the final build as on the first try; the pulses step for step the same (10 with `&pad`, 0 without) |
| The after pictures on the final build | 18 of 18 in English, 18 of 18 in Norsk (upright, on its side, a desktop), 8 of 8 on small screens on their side |

## Files

- New: `src/game/settings.ts`, `src/game/settings.test.ts`, `src/alive/pulse.ts`, `src/alive/pulse.test.ts`, `src/alive/setup.ts`,
  `src/render/settings.ts`; `docs/adr/0094-felt-in-the-hand-and-a-place-for-settings.md`; `tools/review/o112/` (this, `before.md`,
  `aspects.md`).
- Changed: `src/main.ts` (the chosen language read first), `src/render/feel.ts` (the pulse asked for; the card's hold on the hand; a
  pad's Start), `src/debug.ts`, `src/alive/back.ts`, `src/listen.ts` (the page's language, not the browser's), `src/render/lettering.ts`,
  `src/render/pad.ts` (a comment), `src/levels/kart.test.ts`, `src/styles.css`, `index.html`, `vite.config.ts`, `tools/links.ts`;
  `docs/adr/README.md`, `docs/games/HANDOVER.md`, the handbook's `start-here.md`, `roadmap.md`, `lessons.md`, `for-lars.md`.

## Undo, one line a change

- The pulses: remove the `pulses.feel(...)` line in `render/feel.ts`'s `react` (and `createPulse`); nothing else asks for one.
- The card: `wireSettings` out of `createFeel`; `#setup` and `#finish-set` go with it; put back `#finish-walk` and the map's `.walk`
  from origin/main (`index.html`, `styles.css`, `levels/kart.test.ts`).
- The chosen language: main.ts's two lines back to `browserLang()`; `langNow` back to `browserLang` in four files.
- The chosen motion: `putMotion()` out of `wireSettings`.
- Starting over: the over panel's Yes; nothing else clears.
- A stored setting with the code gone is read by nothing.

## Departures, doubts, found and not fixed

**Departures**

- **The first script grew 4 bytes and nothing was moved out first** (58,451 to 58,455; the limit 58,500; the order: move something out
  first). The language's read has to be in it: every word the first script sets is set before anything lazy comes. I tried moving
  `?debug&reduced` to feel's file: the first script came out 14 bytes larger, not smaller (58,475), so it stayed. The count moves
  between 58,455 and 58,462 with the chunks' hashed names alone.
- **The language takes hold by loading the page again**, not at once (the order did not say which): in a level that brings him back at
  the last flag or bench (order 111's kept run), so a switch mid-level costs the way from there. Setting every word again live was more
  than the first script has room for (ADR 0094, "Not chosen").
- **Walk (the thumb) moved into the card** from the pause card and the map, one press further, so the pause card keeps its six plates
  and its height, and the map keeps three controls.

**Doubts**

- The pulses' sizes are a reasoned guess: nothing here has a motor. A stomp might want to be stronger, the troll's club weaker.
- Vibration is on by default where the device has it (the order's rule). Some players find any buzz unwelcome; it is one row to turn off.
- Start over keeps Feel and Help (they are choices, on the map, not on the card): the question says "Your settings stay", and a player
  may not count those two as settings.
- A pad reaches the card only through Start on the map: a level has no pad pause (it never had). Keys, touch and a screen reader reach it
  from the pause card too.

**Found and not fixed**

- Firefox on Android has `navigator.vibrate` but does nothing with it (since version 79): the Vibration row shows and nothing buzzes.
  The game cannot tell.
- On a phone on its side under about 375 CSS px tall (an iPhone SE's 667 x 375 and smaller), the card scrolls to its Back. Its thin
  scrollbar shows it; the keys and a pad scroll with the focus.
- The modal's dimmed backdrop does not show in headless Firefox's pictures; it could not be judged here.
- `render/pad.ts` still filters a `finish-walk` that no longer exists (harmless; left for the next change there).
