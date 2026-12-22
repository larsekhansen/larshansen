# Order 121: loose ends, before (item 0: the backlog triaged)

Checked on branch `ends` at `b5e678c` (origin/main `d8bcc68`, order 120 merged, and the order), 22 December 2026. Every open issue
labelled `backlog`: **44 issues** (the order counted 37; seven more were open on the day: `gh issue list --label backlog --state open`),
#143 to #427, and **188 numbered items** in them (an issue of one item is item 1; #157's four bullets are four). GitHub was read only
(`gh issue view N --json body -q .body`). Each item's state was checked in the code, not taken from its issue: by four read-only helpers,
one per group of issues below, each giving the file and line that shows it; and every item picked for item 2 was read again in the code
as it was built. Paths are under `apps/viking/` unless they start otherwise.

## In short

| | Items |
|---|---|
| All | 188 |
| Done since (by a later order: the row names it, with the file and line) | 18 |
| Obsolete (a decision kept, a measure overtaken, a note of a choice) | 12 |
| Being done by this order's item 1 (#427.1) | 1 |
| Still open | 157 |
| of which fit for this order (small, safe, nothing of play, no story words, not Lars's) | about 30 |

**To close outright** (every item done since or obsolete, before this order's work): #143 (the map's bar folded, order 85), #148 (order
114), #285 (the bar over a level's card on its side stays as in play, order 97). **#237** is decided rather than mended: ADR 0100 chose
"the music follows the place, the beds follow the hour" (its row below).

**The order's named candidates:** #143 and #285 are done (above). #144 is open, its reason gone: picked (8). #205 is not for this order:
a blur pausing the game is ADR 0061's rule, kept by ADR 0095, and unpaused he would stand while enemies come (the kit lets every key go on
a blur); a change is Lars's decision. #200: the map's part is done (order 113: its pause is the settings card); the mound's needs
`packages/maze`, hands off. #237: obsolete (decided). #424: 6 done (order 120); 1 to 3 medium, 5 for Lars's ear, 4 unsure (no failing
order found). #421: 2 and 4 picked. #418: 5 is a debug address (fit, not picked); the rest medium or Lars's eye. #412: 1 picked; 2 a
census run (fit, not picked); 3 fit, low value. #427: 2 and 5 are Lars's ear; 3 a measure (the cap's own rule answers half: an effect of
his or the world's rank is never taken); 4 picked.

## The picks for item 2, in the order chosen

Small and safe first; what a player notices (hears, sees, feels) before tools and docs; within that the oldest first. Never more than
one that changes what a player sees on every screen: none of these does (#363.2, the f and j kerned, would: on every desktop screen's
bar, and it is left as a proposal).

| # | Item | What a player notices | Why here |
|---|---|---|---|
| 1 | #238.1 the ending heard once though storage is refused | hears (a phone in private mode no longer hears the ending at every line's end in a visit) | oldest player item that is small; the score's file only |
| 2 | #352.2 the plough's hit cough seen | sees (a cough of the frost white order 118 chose, where the dark one never showed at night) | small, drawing only |
| 3 | #388.4 a pad's stick does not move him under the way in | feels (pad, first visit) | small |
| 4 | #391.1 a pad's button cuts a boss's entrance short (and a lost life's beat) | feels (pad) | one line, as the gifts have it |
| 5 | #391.2 no third telling of the shield's words on touch | sees | small |
| 6 | #406.1 a pad reaches the card a broken step shows | feels (pad, on a rare card) | small to medium: last of the player items that may fit |
| 7 | #412.1 the site's links over a level's card on its side, for a screen reader | hears (a screen reader) | small, the map's pattern |
| 8 | #144.1 a card's bar upright under 390 px, the sound beside the name | sees (a level's cards on a small phone, about 21 px more of the card) | small in CSS, wants pictures: last |
| 9 | #427.4 and #421.4 `tools/` under tsc, and review.sh's system-font run | nothing (tools) | the lesson of order 120 |
| 10 | #384.5 and #327.7 (part) `hear.ts --table` outside a git checkout; its words on the cap | nothing (tools) | small |
| 11 | #421.2 `?debug`'s strip labels at 12 px | nothing (debug) | small |
| 12 | #327.6 `?debug&sound=none` leaves the stored mute alone | nothing (debug) | small |

If context runs short the list is cut from the bottom; what is not done is in after.md as left.

**Fit but not picked, as proposals for a later order** (each small unless said): #363.2 (the f and j kerned: every desktop screen's bar,
and the walk's frames), #323.2 (the arrival's glint: a new flourish in the first script), #384.7 (the empty hearts over Game over on its
side: whether they are wrong is an eye's call), #395.2 (the debug-only chunks not kept by the worker), #395.3 (a PNG tab icon), #395.4,
#395.5, #367.5, #357.1, #357.5, #338.2, #309.6, #276.2, #318.5, #318.7, #318.9, #314.3, #412.2, #412.3, #418.5, #384.6, #424.4 (unsure).

## The table

One row an item. **State now**: done since (by which order, the file and line), obsolete (why), or open. **If open**: its size (small:
under an hour with its test), what a player notices, and whether it is for this order (yes, or why not).

### #427 (items 2 to 5), #424, #421, #418, #412, #406, #399

| Item | What | State now | Size | Noticed | For 121? |
|---|---|---|---|---|---|
| #424.1 | A volume changed over the pause card heard only on resume | Open. `src/render/settings.ts:213-216` says it is heard "under the pause card, when it goes on"; the pause suspends the context (`packages/pixelkit/src/sfx.ts:1135`). | medium | hears | No: medium, and it wakes a suspended context under the pause (the risk order 119 named); a new sample sound wants an ear. |
| #424.2 | Cards and line map draw 15 a second at rest | Open. `src/game/rest.ts:51-54` still returns `LOW` (15/s) for the map and a card; only the pause/broken card rest to the minute. Same as #421.1. | medium | sees (moving parts on the map and every card would step less often) | No: medium, and it changes how the map and every card move. |
| #424.3 | Langkaia's first visit waits on two files | Open. No `modulepreload` anywhere (`vite.config.ts:66-70`, `modulePreload: false` since order 90); Langkaia's own file since order 119 (`vite.config.ts:21`). | small to medium | nothing (about 40 ms on a modelled phone's first visit) | No: a trade-off (every fresh visitor fetches Langkaia's file) that needs a browser measure on a modelled link to settle. |
| #424.4 | `score.test.ts` fails in one combined file order | Unsure. Not re-run (no suites here), and o119's after.md and scratch logs do not name the failing order. Its own global swaps restore (`src/game/score/score.test.ts:584-624`, `:836-879`). | small if the order is found, else unknown | nothing (tests only) | Yes, if the order can be found cheaply; finding it costs suite runs. |
| #424.5 | A floor for the quietest night beds | Open. `src/game/score/beds.ts:195` (`AT_HOUR`) and `:221` (`SNOWED`) unchanged; no floor. The issue makes it conditional on Lars hearing them gone. | small | hears | No: waits for Lars's ear (#425), and it changes the mix. |
| #424.6 | Listening page names a bed at another hour oddly | Done since order 120: each bed has a name with no hour (`src/listen.ts:55-68`, `NAME`), used at `src/listen.ts:110`. | - | - | - |
| #421.1 | A still card draws 15 times a second | Open (same as #424.2): `src/game/rest.ts:54`. The first-script byte limit it cited is gone: the rest now lives in `src/render/light.ts:220`, and the first script has about 5.4 kB of room since order 119. | medium | sees (map and every card) | No: medium; changes what moves on the map and on every card. |
| #421.2 | `?debug`'s strip labels at 11 px | Open: `src/debug.ts:610` `o.font = "11px system-ui, sans-serif"`; the label row is 16 px (`src/debug.ts:541`), so 12 px fits. | small | nothing (debug view only) | Yes. |
| #421.3 | Flash limits measured on drawn pixels, not a real screen | Open: `src/render/flash.test.ts` measures art pixels; needs an analyser on a real phone's screen. | medium | nothing | No: needs a real device and an analyser (Lars's hand). |
| #421.4 | review.sh does not run the bar in the system font | Open: `docs/games/handbook/scripts/review.sh:54-59` runs plain `bun test` only; no `TYPE=system` run. (It also still prints "the limit is 60,000" at :62; the limit is 58,500.) | small | nothing (tools only) | Yes. |
| #421.5 | Self-triggered rules cannot warn first | Obsolete as work: a kept decision, `docs/adr/0098-fair-warning.md:32-33` and `:66`; a warning would change when they bite. | - | - | - |
| #418.1 | Sagene kirke upright hidden at x 1,500 to 2,080 | Open: no commit to `src/levels/akerselva.ts` or `src/alive/upright.ts` since order 117. | medium | sees (Akerselva upright) | No: a lower bank changes the layout; its own tall drawing is medium. |
| #418.2 | Nordmarka's night upright has no moon | Open: `src/alive/upright.ts:485-489` (`hidden`) reads only the ridge's crest, called at `:621`; the forest's far layer is not read. | medium | sees (Nordmarka at night, upright) | No: medium (needs the forest layer's edge as a function, and a check it can never draw two moons). |
| #418.3 | Aurora's wide band behind lifted far view upright | Open: `packages/pixelkit/src/sky.ts` unchanged since before order 117. | medium | sees | No: about 300 rectangles a frame against ADR 0063's cost rule, and it is the kit's sky. |
| #418.4 | Akershus's lifted moon behind the title card at first | Open: `src/alive/upright.ts:621-624` draws the halo and lifted moon with no regard to the card. | small to medium | sees (first seconds of Akershus at night, upright) | No: a choice of look (move the moon, or let it wait for the card) that wants an eye on the picture. |
| #418.5 | `?debug&level=korketrekkeren&x=` ignores x | Open. Likely cause: the run between columns 33 and 249 has no map tiles, only carried grounds (`src/levels/korketrekkeren.ts:120-125`, `:164-167`), so `surfaceBelow` is null (`src/main.ts:2086`) and `groundNear` searches only 64 px (`src/debug.ts:49-57`). | small | nothing (debug only) | Yes. |
| #418.6 | Østensjøvannet and Gamlebyen plain under the lane upright | Open by choice: order 117 named and left them (water at their hour); nothing drawn since. | medium | sees | No: new art is a look for Lars's eye. |
| #412.1 | Site's links folded over a level's card on its side | Open: `src/styles.css:1028` (`body.touch.playing .apps { display: none }`) still folds them over a card on its side; order 115's visually-hidden pattern is only on the map (`src/styles.css:1609-1630`). | small | hears (a screen reader); sighted players see nothing new except a focus strip | Yes. |
| #412.2 | Run the bar's targets census once | Open: o115 after.md:160 says it was not run; no later after.md mentions `--what=targets`. | small (one browser batch, no code) | nothing (tools only) | Yes, as a measure (the implementer's one heavy job). |
| #412.3 | A boss waking as a life is lost: its "!" drawn full | Open: `src/render/feel.ts:1455-1456` passes `staged` (true for a fall's hold too) as held; `heldAlertAge` at `:700-702`. | small | sees (almost never) | Yes, low value. |
| #406.1 | A pad cannot reach the broken-step card | Open: `src/alive/padpause.ts:164-167` (`up()` reads only the pause card) and `:206-211` (`poll`); the broken card stops steps, so `step` never drives it. | small | feels (pad players, on a rare error card) | Yes. |
| #406.2 | The mound has no pause by any hand | Open, kept under #200 (still open); needs `packages/maze`. | large | feels | No: `packages/maze` is hands off. |
| #406.3 | First script had 40 bytes of room | Done since order 119: Langkaia and its art moved out (`vite.config.ts:19-21`); the first script is now 53,123 of 58,500 bytes. | - | - | - |
| #406.4 | The pad's own button glyphs | Open: `src/alive/padpause.ts:23-24` names "Start or B ... A" on every pad; the help lines also name buttons. | medium | sees (pad players on a PlayStation pad) | No: medium (pad detection by id, every line that names a button, both languages). |
| #406.5 | Start pauses during a hold | Obsolete as work: kept by choice, as Escape does (`src/game/pause.ts:33`, the page's `may`). | - | - | - |
| #406.6 | The pad's focus ring seen only through debug | Open: the ring is the `body.gamepad-hand` class (`src/styles.css:1709-1711`, `src/alive/padpause.ts:270-275`); headless cannot draw focus. | small | sees | No: needs a person with a pad and a normal browser. |
| #399.1 | A reload outside a level refills the lives | Open by choice: `docs/adr/0093-where-you-were.md:93` keeps it ("as before"). | medium | feels | No: changes lives, which is difficulty. |
| #399.2 | `fallsOut` steps his body alone | Open: `src/game/back.ts:90-102` steps only a copy of his body; enemies and shots are not stepped. | medium | feels (rarely, a heart charged on a reload mid-jump) | No: changes what a reload costs (difficulty and rules). |
| #399.3 | Two tabs share one kept run | Open, accepted: `docs/adr/0093-where-you-were.md:95`; no `storage` listener or tab id in `src/alive/back.ts`. | medium | feels (rare) | No: medium, and which tab wins is a decision. |
| #399.4 | A rules-only deploy keeps the kept run | Open: `src/game/back.ts:68-79` (`shapeOf`) hashes the map and enemies only. | small | nothing (a kept run over such a deploy is dropped) | Unsure: small, but any hash of "the rules" is partial (shared rules live outside a level's file) and the value is low. |
| #399.5 | The way-in story stays over a level opened under it | Open, avoided not mended: `src/alive/back.ts:138-140` does not go on while the story is untold; `src/render/wayin.ts` unchanged since order 108. | medium | sees (rare: a first visitor changing the address under the story) | No: medium, and closing the story or holding the level is a choice. |
| #399.6 | The brief look at the line map seen only in stills | Open: headless Firefox fires no animation frames, so it needs a normal browser. | small | sees | No: needs Lars's eye in a real browser. |
| #427.1 | A lost life heard as music | Being done in order 121 item 1. | - | - | - |
| #427.2 | Stems thin only on standing still | Open: `src/game/score/heard.ts:348` (`STILL`) is the only trigger; no level marks quiet stretches as data. | medium | hears | No: a judgement of what is quiet in each level (Lars's ear). |
| #427.3 | River's mood goes over the kit's 24-voice cap | Open as a measure. The kit's rule answers part: effects of world or his rank are never taken, and a bus note keeps 6 free; a river note can take only beds' events, places' calls, ornaments or older music (`packages/pixelkit/src/sfx.ts:200-216`). Which notes are taken is unmeasured. | small to medium (measure only) | nothing for the measure; hears for a sparser stream | The measure only (`tools/hear.ts`), yes. A sparser stream, no: it changes the piece and wants an ear. |
| #427.4 | `tools/` outside the app's tsc | Open: `apps/viking/tsconfig.json:20` includes only `src` and `vite.config.ts`. 49 tool files (9,070 lines; 90 with `review/`) have never been type-checked, so the error count is unknown. | small to medium (unsure) | nothing (tools only) | Yes, if a `tools/` tsconfig passes with few fixes (and `review.sh` runs it); otherwise too large. |
| #427.5 | Holmenkollen's minute is 0.99 LU quieter | Open: waits on #425 (Lars to listen); the issue makes it conditional on the snow sounding too thin. | small | hears | No: waits for Lars's ear, and it changes the mix. |

### #395, #391, #388, #384, #374, #371, #367

| Item | What | State now | Size | Noticed | For 121? |
|---|---|---|---|---|---|
| #395.1 | Cloudflare keeps sw.js and icons two hours | Open. The repo's `infra/nginx/larshansen.conf:23-26` already sends `no-cache` outside `assets/`, but the Pi's live `/etc/nginx/sites-enabled/larshansen.conf` has no Cache-Control line at all; no purge in `.github/workflows/deploy.yml`. | small | nothing (a deploy reaches phones sooner) | No: infra/ and .github/ are hands off; installing the conf is Lars's hand (root on the Pi). |
| #395.2 | Debug-only chunks precached for every player | Open. `apps/viking/src/home/plugin.ts:82` keeps every file but `sw.js` and maps, so `debug`, `grain`, `routes` (and `listen`) chunks are fetched by every installed worker. | small | nothing (less background download) | Yes |
| #395.3 | No iOS start-up images, no PNG tab icon | Open. `apps/viking/index.html:18` links only `icon.svg` as the tab icon; `src/home/icon.ts:48-53` writes 180/192/512 PNGs, none linked as `rel=icon`; no `apple-touch-startup-image`. | small (PNG tab icon); medium (start-up images) | sees (tab icon where SVG is not taken; dark launch on iPhone) | PNG tab icon: yes. Start-up images: no (medium, needs a phone). |
| #395.4 | `bun run dev` writes no icon, manifest, worker | Open. `apps/viking/src/home/plugin.ts:73` `apply: "build"`; no dev-server middleware. | small | nothing (dev only) | Yes (low worth) |
| #395.5 | Offline progress never checked | Open. Order 110's Marionette driver (`~/.cache/claude-scratch-larshansen/o110/bin/mn.ts`, scratch, not the repo) has the progress write, never run; no later order ran it. | small | nothing (a check) | Yes, as a check only, if a browser slot is free (one headless Firefox run). |
| #391.1 | Boss entrance not cut short by a pad button | Open. `apps/viking/src/alive/moments.ts:373-379`: `input.pollPad?.()` is called only for `m.kind === "gift"`; the game loop does not poll the pad while held. Unchanged since order 115. | small | feels (pad players) | Yes |
| #391.2 | Touch help note repeats the shield's plate | Open. `apps/viking/src/main.ts:1261` calls `keysLine` on `ev.gift`; on touch `keysLine` (main.ts:715-737) shows `padMod.noteFor`'s note for 300 steps after the moment, with no check of `moments.told` (moments.ts:469). | small | sees (touch) | Yes |
| #391.3 | Feather bubble repeats plate, wraps three lines | Open. `apps/viking/src/main.ts:1707` shows `featherLine` (levels/kartArt.ts:1111) after the moment, wrapped to `cssW - 24`. | small | sees | No: the line is the story's; dropping or rewrapping it after the moment is a call on Lars's words. |
| #391.4 | Gift drawn small on a 1280 x 800 desktop | Open, unsure: `alive/gifts.ts` unchanged since order 109; by the code the figure is at least twice the world's scale, about a quarter of the screen tall (`gifts.ts:189-191`), not "the world's own" as the issue says. Needs a picture first. | small | sees (desktop, gift moments) | No: unverified, a look call (#392 asks Lars to look at the gifts). |
| #391.5 | Ski pole thin on its side (844 x 390) | Open. `giftLayout` unchanged (`alive/gifts.ts:189-191`, least scale `n = 2`). | small | sees | No: #392 item 4 asks Lars whether the pole reads. |
| #391.6 | Pad words never seen on a real pad | Open. Words in `alive/gifts.ts:44-56`, tested as strings only; #407 (pad, waits for Lars) still open. | - | - | No: needs a person with a pad. |
| #388.1 | First visit opens in Langkaia, not the map | Open. `apps/viking/src/main.ts:2029` `first = started ? "kart" : BUILT[0].id`. #389 item 4 asks Lars. | small | sees | No: waits for Lars (#389). |
| #388.2 | Way-in picture small on desktop and 360 x 640 | Open. `render/wayin.ts:484-487` `close` gives 2 only if `bandW / (2k) >= CLOSE_ART` (110); at 1280 x 800 the side band is 640 px, k 4, so 1. Unchanged since order 108. | medium | sees (first visit, desktop) | No: a composition call (fewer art pixels than `CLOSE_ART`, or a new wide layout). |
| #388.3 | No sound of its own per beat | Open. `render/wayin.ts` plays nothing per beat (no sting or `sfx` call). | medium | hears | No: medium, a new sound nobody here can hear (#389 item 5 asks Lars). |
| #388.4 | Pad stick moves him under the way in | Open. `apps/viking/src/main.ts:1354` `input.pollPad()` every step with no check of the way in; `wayin.ts:314-319` reads the pad's buttons itself. | small | feels (pad, first visit) | Yes |
| #388.5 | Esc and pad cannot start the sound | Open, not fixable in code: browsers do not count Esc or a pad as a person's press (the activation rule); `wayin.ts:236-240`. | - | hears | No: the browser's rule; a hint for pad players would be new words and needs a pad. |
| #388.6 | First script has 8 bytes of room | Done since order 119 (72b8d5a, Langkaia a file of its own: `apps/viking/vite.config.ts:11`); now 53,123 of 58,500 bytes (o120/after.md). | - | - | - |
| #384.1 | Talk blips heard for Loki alone | Open. Only `levels/encore.ts` sets `spoken` (`levels/types.ts:384`); boss lines are still the narrator's. | medium | hears | No: needs a line in a character's own voice, Lars's words. |
| #384.2 | First script has 8 bytes of room | Done since order 119 (72b8d5a: `apps/viking/vite.config.ts:11`), 53,123 of 58,500 now. | - | - | - |
| #384.3 | Clear sound and help-on Game over line without feel | Half obsolete: without feel's file there is no synth at all (`main.ts:163-166`), so no `clear` could sound. Half open: `main.ts:1022` falls back to `t.overLine` ("starts over") if `kartWords` is missing too (`kartArt.ts:1103`); reachable only if both chunks fail (`loadKart` at start, main.ts:378). | small | sees (only when two chunks fail) | Yes, but of little worth. |
| #384.4 | The sigh's breath outlasts the 0.5 s noise | Open. `render/feel.ts:333-334` still 0.6 and 0.7 s; the kit's noise is 0.5 s (`packages/pixelkit/src/sfx.ts:481`). | small | hears | No: the issue says shorten only if a listener hears it end. |
| #384.5 | `hear.ts --table` fails outside a git checkout | Open. `apps/viking/tools/hear.ts:898` `execSync("git log ...")` with no fallback. | small | nothing (tools) | Yes |
| #384.6 | No debug address pictures #379's two bugs | Open. `apps/viking/src/debug.ts:468` always `newBest: true`; `debug.ts:122-125` writes the encore's time under every key prefix. | small | nothing (tools) | Yes |
| #384.7 | Game over card on its side shows empty hearts | Open. `apps/viking/src/styles.css:1236-1247` keeps the run's row (hearts too) over every card on its side; `cardUp` (main.ts:976-980) marks only `cleared`, nothing for Game over. | small | sees (touch, on its side, Game over) | Yes |
| #384.8 | Pad drives any card; `?debug&fetch=` hangs | Obsolete: the pad on cards is the design since order 113 (`alive/padpause.ts:180`); `fetch` with another value hanging is documented (`debug.ts:160`), debug only. | - | - | - |
| #384.9 | S3: no difficulty curve, two helps, no person's number | Open. No later order added a curve, a third kind of help or a measured difficulty. | large | feels | No: difficulty (Lars's rule), needs players. |
| #374.1 | Props' wood: no grain along planks, no lit end | Open. `apps/viking/src/alive/props.ts` unchanged since order 67; each prop paints its own planks. | medium | sees | No: medium, many props and screens. |
| #374.2 | Levels' own stone has no lighter tone | Open. `alive/ramp.ts` (`held`) and `alive/ground.ts` unchanged since order 105. | medium | sees (five levels) | No: medium, changes most frames of five levels. |
| #374.3 | Marble's and water's shade cannot turn cool | Open. `alive/ramp.ts` unchanged since order 105 (value only). | medium | sees | No: would bend the colour-role rule; a look call. |
| #374.4 | Ekeberg's far oaks may read grey | Open. `levels/ekeberg.ts:497` `OAK_BACK` mixed 0.42 to the ridge, unchanged since order 105. | small | sees | No: an eye call ("may read"). |
| #374.5 | Other levels painting sky in a far layer | Obsolete in effect: `game/frame.test.ts:312` fails on any shut-in hole at every level's walked cameras, and passes; only Ekeberg names `farSky` (`levels/ekeberg.ts:1210`). No level was read for sky-coloured far paint. | - | - | - |
| #374.6 | Material crops at desktop miss their material | Open. No tool finds a material's place by its tiles (`tools/glance/` has none; o105's `swatch.ts` only swatches). | medium | nothing (tools) | No: medium. |
| #374.7 | Does Gamle Oslo's ridden tram count as backdrop? | Open. `levels/nabolaget.ts:1686,1721` `tram` still in the backdrop's pass. | - | sees | No: Lars's decision. |
| #371.1 | Korketrekkeren's snow under the run plain | Done since order 105 (61fc3c6): a cached body a ledge, `levels/korketrekkeren.ts:552` (`kt-body`). | - | - | - |
| #371.2 | Deep earth's clods are square | Open. `alive/ground.ts:372-373` 4 x 4 cells broken by 2 x 2, unchanged since order 104. | small | sees (nearly every screen with deep earth) | No: a look tuning for a phone; changes most frames of every level. |
| #371.3 | Nordmarka's deep earth maybe too dark | Open. Ramp unchanged since order 105. | small | sees | No: an eye call ("maybe too dark"). |
| #371.4 | Loud-view measure counts dark night as loud | Done since order 105 (794c522): `apps/viking/tools/glance/behind.ts:42` `FLOOR = 0.25`, both figures printed (`:62`, `:134`). | - | - | - |
| #371.5 | Bygdøy's slab floor, concrete: no marks in depth | Open. `levels/bygdoy.ts`, `stortinget.ts`, `bjorvika.ts` untouched for this since order 104; `alive/ground.ts` unchanged since 105. | medium | sees | No: medium, three materials. |
| #371.6 | Akershus crop shows only sea | Obsolete as a repo item: the crop tool is order 104's scratch (`~/.cache/claude-scratch-larshansen/o104/bin/crops.py`), not in the repo; the lasting need is #374.6. | - | - | - |
| #367.1 | Akershus, Stortinget short of asked speeds | Open. `alive/speeds.test.ts:18,24` hold `mostSide: 7` for both, Stortinget `mostUpright: 9`. | medium | sees | No: medium, new layers change many frames. |
| #367.2 | Upright night still about 30 % plain | Open. `render/upright.test.ts:45` `NIGHT_HELD` 0.3 / 0.305 / 0.35, unchanged since order 103 (order 117's moon did not tighten it). | medium | sees | No: medium, a look change at night. |
| #367.3 | Jetty's layer shows through the deck's gap | Done since order 104 (697acda, 38a6aa6): `alive/between.ts:324` `deckCut`, `:351`. | - | - | - |
| #367.4 | Upright composer omits mid-ground and between | Open. `render/uprightframe.ts` imports neither (header, lines 1-19). | medium | nothing (tests) | No: medium, and would move held test figures. |
| #367.5 | Speed count: a sliver counts as a row | Open. `alive/speedcount.ts:35` `SEEN = 16` px, unchanged since order 103. | small | nothing (a measure) | Yes (a weighted figure printed beside; low worth) |
| #367.6 | Contrast table compares colours, not places | Open. `tools/review/o103/contrast.ts` compares colours only. | medium | nothing (tools) | No: medium. |
| #367.7 | Østensjøvannet's town glow kept | Obsolete: a note of a choice, not work; the glow stands at `levels/ostensjovannet.ts:997` (`glow: "#5a4868"`). | - | - | - |

### #363, #359, #357, #352, #346, #338, #335, #332, #327, #323

| Item | What | State now | Size | Noticed | For 121? |
|---|---|---|---|---|---|
| #363.1 | Korketrekkeren: depth hole on the mirrored walk | Open. The mirrored walk is still 33 pass, 1 fail (Korketrekkeren) in every order since: `tools/review/o120/after.md:106`; the check is in `src/game/frame.test.ts:295` | medium (cause not found) | sees (a 39 x 22 px hole, one place, pad mirrored, on its side) | no: medium; a far layer's art at one place, cause unknown |
| #363.2 | No f-j kerning pair in the letters | Open. `src/render/letters.ts:37` `KERN` has no "fj". Kerned, j's hook sits under f's arm with 1 px clear (checked with `inkOf`) | small | sees (every "fj" in the letters: the bar's "Vikingfjorden" link, nb boards with fjord/fjell) | yes; name the changed walk frames |
| #363.3 | Lettered links fall back to system font under ratio 3 | Open. `src/render/lettering.ts:372-383` (`fitLinks`, `.apps.plain`) unchanged since order 106 | medium | sees (system-font links on most Android phones) | no: needs a choice of shorter words or another row (a design decision) |
| #363.4 | Raven's talk still system font, rounded bubble | Open. Drawn by `packages/maze`, last touched by order 65 | medium | sees | no: `packages/maze` is hands-off |
| #363.5 | Two play pictures an hour apart differ in clouds | Open, unsure: no later order explains it; the stepped page freezes the date (`packages/pixelkit/src/harness.ts:46`, `src/main.ts:151`) | unknown (an investigation) | nothing (pictures only) | no: cause unknown, size unknown |
| #363.6 | Mirrored walk not in the suite | Open. Still a playbook command (`docs/games/handbook/playbook.md:82`) | small | nothing (tools) | no: it fails at Korketrekkeren until #363.1 is mended; 50 s more suite is the lead's call |
| #359.1 | Stortinget's rides over 3 s | Open. Stortinget's rides last changed by order 101 (`933a5ec`); run files byte-identical since | medium | feels (waits) | no: timing; changes run files; two tries moved the sloppy player past the bound |
| #359.2 | Bygdøy's boat 5.8 s | Open. No change to the boat's timing since order 101 | medium | feels | no: timing, run files |
| #359.3 | Slottet's banner, Ekeberg's gusts over 3 s | Open. No timing change in `src/levels/slottet.ts`, `ekeberg.ts` since order 101 (only art) | medium | feels | no: timing, run files |
| #359.4 | Five levels' waits not tried | Open. Not tried by any later order | medium | feels | no: timing, run files |
| #359.5 | Slottet gull's phase between the bodies' | Open. `src/levels/slottet.ts:206` `overDig: 129` | small | feels (3.5 to 4 px off where met) | no: changes an enemy's position and the run files |
| #359.6 | Sloppy run riding an unplanned local goes on | Open. Noted as still so in `tools/review/o101/after.md:151`; Stortinget unchanged in this | medium | nothing much (the bot) | no: would change Stortinget or the run files |
| #357.1 | Finer flag-safety measure (the second after a flag) | Open. Only the three-tile rule holds it (`src/levels/levels.test.ts:448`); `tools/review/standflag.ts` covers three flags; `rhythm.ts` unchanged since order 100 | small | nothing (a measure) | yes, as a measure; any breach found is not for this order to mend (layout) |
| #357.2 | Long groups with no rest | Open. Levels' layouts unchanged; `tools/review/rhythm.ts` unchanged since order 100 | large | feels | no: level layout and difficulty |
| #357.3 | Four-part brief not checked as parts | Open. No such check in `rhythm.ts` or the tests | medium | nothing (tools) | no: medium; each part's bounds are a judgement per level |
| #357.4 | Rådhuset 60 %, Akershus 51 % at rest | Open. The issue says it is for a person | - | nothing until judged | no: asks for a person's eye |
| #357.5 | Some shapes run backwards in columns | Open. `tools/review/rhythm.ts:175` prints `col c0-c1` as found | small | nothing (tools, DESIGN.md's table) | yes |
| #352.1 | Boss and enemy touch: one rule | Open. Bosses meet the shield at their hurt area (`src/game/play.ts:557`, `580`); enemies at his body's edge (`play.ts:541`, `src/game/hurt.ts:12`) | medium | feels (1 px) | no: hitbox and timing; changes the run files |
| #352.2 | Plough's hit cough, dark rgba, never seen | Open. Still `rgba(40, 38, 36, ...)` at `src/levels/nabolaget.ts:1443`; order 118 found the same dark smoke did not show on the night and made only the catching exhaust white (`nabolaget.ts:1427-1433`) | small | sees (the plough's hit and end show a cough) | yes, after a stepped picture of the stagger confirms it is unseen |
| #352.3 | Loki's struck frames 35 % toward white | Open. `src/render/loki.ts:281` (`lit`, `mix(c, WHITE, 0.35)`) | - | sees | no: the issue asks for an eye |
| #352.4 | Holmenkollen a third fewer hits | Open. Hurt area 8 x 12 stands (`src/game/hurt.ts:4,9`); the lead kept it | - | feels | no: difficulty |
| #352.5 | Frame times only on the 6 x 11 build | Obsolete: every later order took the frame time on the 8 x 12 build (`tools/review/o120/after.md:108-109`) | - | - | - |
| #346.1 | Map boards reach Feel/Settings in Jernhaugen's dip | Open. Printed, not held: `src/levels/kart.test.ts:268-270` (the `dip` set) | medium | sees (667 x 375 on its side) | no: needs the boards or the camera moved |
| #346.2 | "T-banen" plate meets the map's control on its side | Open. `plated` (`src/main.ts:1780-1812`) keeps off him, things (`covers`, `main.ts:1827`) and bubbles only, not DOM controls; since order 112 Settings stands where Walk stood | medium (main.ts has no unit test) | sees (about 3 s on arrival) | no: medium; whether the plate moves or goes is a choice |
| #346.3 | Stepped page frames camera before the pad shows | Open, unsure: `still()` unchanged since order 78 (`src/main.ts:1997-2003`) | medium | nothing (pictures) | no: would change stepped touch pictures (the walks) |
| #346.4 | `wayout.ts` in the first script | Obsolete: still imported there (`src/main.ts:49`), but the squeeze is gone: the first script is 53,123 of 58,500 since order 119 (`tools/review/o120/after.md:63`) | - | - | - |
| #338.1 | Night skies 30 % or more plain | Open. Order 103 tried and did not reach it; held where they are (`src/render/upright.test.ts:138-145`; `tools/review/o103/after.md:23`) | medium | sees | no: medium; tried; a look for an eye (#339) |
| #338.2 | Night not measured under his feet | Open. `flats` skips the night for under (`src/render/uprightframe.ts:417-418`, `if (s === night) continue` at 442) | small (measure and hold) | nothing (a test); mending the look would be medium | yes, as print-and-hold only |
| #338.3 | Gulls by day lighter than he is | Open. `src/alive/upright.ts:724` body `#f4f4ef` by day; order 96 logged it as a doubt | small | sees (five pixels a gull) | no: a doubt for an eye, not a measured breach |
| #338.4 | Snow keep-off drops flakes, may read as a hole | Open. `src/alive/air.ts:358` (`snowOff`, dithered); the kit draws flakes in one colour | medium | sees | no: a doubt for an eye; a fade needs the kit |
| #338.5 | Gamlebyen low cloud cuts aurora's foot | Open. `src/levels/gamlebyen.ts:2032` still `low: 2` | small | sees | no: a doubt of taste; dropping it may move the held night counts |
| #338.6 | Seeded streams' first draw biased | Open. `src/alive/upright.ts:293` `starSheet` still `seeded(seed)` unhashed | small | nothing visible (none bunches) | no: would move every night's stars for no seen gain |
| #338.7 | Pops fix not behind `TALL96` | Obsolete: fix still ungated (`src/alive/midground.ts:423`), but orders 103 on rebuilt the mid-ground (`40f73ad`, `ca9b4ac`), so `tall=0` cannot show order 86's look anyway | - | - | - |
| #338.8 | `links.ts` over its 20-minute limit | Done since order 97 (`f642454`): no limit of its own, give it an hour (`tools/links.ts:24-25`) | - | - | - |
| #335.1 | Plough not 95 % clear of the pad on its side | Open. Camera rules as order 95 left them (`src/alive/arena.ts:32`); order 115 eased its entrance only; no later measure | medium | sees | no: camera framing trade-offs, medium |
| #335.2 | Frognerseteren heads not wholly clear of the bar | Open. No later change to that framing | medium | sees | no: camera, medium |
| #335.3 | Him within 16 px of the side: 98 % not met | Open. ADR 0008's lean still wanted | medium | sees | no: camera lean, a design matter |
| #335.4 | Plough's upright swing 1.48 px/frame; serpent share | Open. `NARROW.him` 6 (`src/alive/arena.ts:32`); no later measure | medium | sees | no: camera |
| #335.5 | The promise's exceptions stand | Open. `SHORT` at `src/game/frame.test.ts:343`; the side exceptions unchanged | medium | sees | no: camera or level layout |
| #335.6 | `links.ts` outgrew 20 minutes | Done since order 97 (`tools/links.ts:24-25`) | - | - | - |
| #335.7 | Spit's hold kept in rules, read only by drawing | Open. `src/levels/gamlebyen.ts:226-236` (`RULES.after` writes `spat`) | medium (a per-step hook in the level contract) | nothing | no: nothing for a player; medium |
| #332.1 | Standing on a belt never counts as standing | Done since order 95 (`e0dda59`): `his.stood` uses his speed over the ground (`src/render/feel.ts:1081-1083`) | - | - | - |
| #332.2 | Classic body's 4-frame run slides 1.45 px | Open. `src/alive/him.ts` unchanged since order 94 (`motionFrame`, him.ts:332) | medium | sees (the hero, every screen) | no: the hero's look, needs an eye; medium |
| #332.3 | Possible 1 px boot jitter at 120 Hz | Open, unproven. `legDrawn` (`src/render/feel.ts:1134`) | - | sees, maybe | no: needs a 120 Hz screen and an eye |
| #332.4 | Turn frame also on setting off from a stand | Open. `src/render/feel.ts:1057-1059` sets `turnAt` whenever facing flips from a stand | small | sees (one step) | no: whether it is wrong is an eye's call (it is a turn) |
| #332.5 | Cape's lifted tip a lone corner pixel | Open. `src/alive/him.ts:74` `CAPE_LIFTED` | small | sees (the hero running, every screen) | no: the hero's art; needs an eye |
| #332.6 | Phone strips averaged, not real renders | Obsolete: a note on order 94's own pictures; later orders take phone strips from the stepped page (`tools/review/o118/after.md:19-24`) | - | - | - |
| #332.7 | Measures script leaks preview servers | Done since order 95's chain: previews stopped by PID (`~/.cache/claude-scratch-larshansen/o120/bin/stop.sh`, called at `measures120.sh:32,70,74`) | - | - | - |
| #327.1 | Line 2's coin only 4 LU over music on a speaker | Open. No later order took it up | medium | hears | no: the mix; a louder coin rang the limiter |
| #327.2 | Limiter works; encore's music maybe lower | Open, unsure of today's share: no later order names it; the encore's tune stays the worst case (`tools/review/o120/after.md:74`) | small | hears | no: "consider" is an ear's decision |
| #327.3 | Bosses' voices thinned by the effects' cut | Open. `fxCut` applies to every effect, no boss spared (`packages/pixelkit/src/sfx.ts:457-463`) | medium | hears | no: the mix (kit), an ear's decision |
| #327.4 | Duck dips over 12 a minute | Open. Vigelandsparken 18.0 a minute (`tools/review/o120/after.md:80`) | medium | hears | no: the mix, an ear's decision |
| #327.5 | Counting fades, 27 sound at once | Open. Up to 29 heard (Akerselva, `tools/review/o120/after.md:84`) | small | hears, barely | no: changes what the cap lets play (the mix) |
| #327.6 | `?debug&sound=none` sets the stored mute | Open. `choice` clicks the bar's mute (`src/game/score/heard.ts:451,457-458`), which saves `larshansen.muted` (`packages/pixelkit/src/mute.ts:23`) | small | nothing (debug addresses) | yes |
| #327.7 | Hear tool loose ends (four) | Partly open: score first, effects after still (`tools/hear.ts:1058-1065`); `--table`'s `git log` unguarded (`hear.ts:898`); "no limit of voices" text (`hear.ts:993`). `feel.ts:448`'s "-17 LUFS as a phone plays it" matches o120 (-16.4 to -18.0): fine | small for 898 and 993; medium for the order | nothing (tools) | yes for `hear.ts:898` and `993`; no for the order (moves the mix's own measures) |
| #323.1 | Up at the Hjem door during arrival bounces back | Open. `cut` takes `up` from the first step (`src/main.ts:1401`, `PRESSES` in `src/game/locks.ts:16`) | small | feels | no: changes how a press is taken (ADR 0074's rule); "consider" is a decision |
| #323.2 | Arrival's glint dropped for bytes | Open. The cut flourish is sound and dust only (`src/main.ts:1397-1400`); the first script now has room (53,123 of 58,500) | small | sees (a glint when a press cuts the arrival) | yes; keep the first script's growth under 300 bytes |
| #323.3 | First script 24 bytes under its line | Done since order 119: 58,457 to 53,106 (Langkaia its own file; `tools/review/o119/after.md:27`) | - | - | - |
| #323.4 | Press-to-draw stops at frame start, not light | Open. `src/render/light.ts:19`, `214-215`, `370`; a page cannot see light on the screen | - | nothing | no: a browser's limit; nothing to do but say so |
| #323.5 | Stepped page shows sky after a T-bane door | Open, unsure: no later commit names it; `launch` steps on (`src/main.ts:2095`) while the map's look is fetched (`needed`, `main.ts:479-490`) | medium | nothing (pictures) | no: medium, harness rework |
| #323.6 | Lead draws up to 0.83 step ahead | Open, unseen. `src/game/newest.ts` unchanged since order 92 (`fd084e3`) | - | sees, maybe | no: needs a 120 Hz screen and an eye |
| #323.7 | T-bane door's win is the fetch at the press | Open. No fetch before the press found in `src/main.ts` | medium | feels (slow links) | no: medium; changes what the page fetches |

### #318, #314, #309, #285, #276, #275, #248, #238, #237, #209, #207, #205, #201, #200, #157, #155, #153, #148, #144, #143

| Item | What | State now | Size | Noticed | For 121? |
|---|---|---|---|---|---|
| #318.1 | System font left: loading board, help line, Feel, header | Done since order 102 (ADR 0084). The site's name, its links, Feel and Walk are in the letters (`render/lettering.ts:357-358`, `styles.css:1873-1890`). The help line and the loading board stay in the system font by decision (`docs/adr/0084-one-hand.md:44-50`). | - | - | - |
| #318.2 | Pad's "Go in" on two lines | Done since order 97 (#318): one line wherever it fits at 3 or 2 CSS px a cell (`render/pad.ts:419-421`), held by `render/pad.test.ts:803`. | - | - | - |
| #318.3 | Bubble plate 14 rows, accent touches its top edge | Open. `PLATE.rows` is still 14 and the line starts at row 1, under the edge (`render/lettering.ts:33`, `bubbleStamp` :95-101). The issue's own 15-row try put Gamlebyen's wake under a button at 667x375, ratio 2. | Medium | Sees (every bubble) | No: every bubble's plate grows, there is a known collision to solve, and it needs pictures and an eye |
| #318.4 | Bold weight for titles and the bar's numbers | Open. The letters have one weight; the bar's numbers are a step larger instead (`PAGE_CAPS`, `render/lettering.ts:297`). | Medium | Sees (every screen) | No: a new glyph weight on every screen, which needs an eye |
| #318.5 | Broken card shows in the system font before feel's file | Open. The card is lettered only when feel's file installs the letters (`typed`, `main.ts:794-799`). Only the bar's numbers wait hidden until then (`styles.css:1854-1858`). | Small | Sees (only on a break before feel's file) | Yes, low value. Risk: the card stays blank while feel's file is slow |
| #318.6 | Inline SVG words start on part of a device pixel | Open. `letterEl` sizes the SVG in whole cells but never snaps where it starts (`render/lettering.ts:308-339`). | Medium | Sees (slightly soft words, every screen) | No: depends on layout, shows on every screen, and no unit test can hold it |
| #318.7 | Desktop hint frame is in no picture | Open. No later after.md names a picture of it (`hintFrame`, `render/lettering.ts:168`; drawn at `render/feel.ts:2153`). | Small | Nothing (a picture) | Yes: one desktop picture at a door, no code |
| #318.8 | Three birds under a board's edge at 667x375, ratio 2 | Open. They are still named exceptions (`NAMED_UNDER`, `alive/answers.test.ts:197`). | Small | Sees (one phone) | No: moves where three birds rest, in three levels (a position change) |
| #318.9 | Outline variant drawn and tested but unused | Open. `edgePath` (`render/letters.ts:171`) is used only by its test (`render/letters.test.ts:108`). Its docstring calls it "the pad's line", but `render/pad.ts` draws its own outline. | Small | Nothing (docs) | Yes: say in the docstring that it waits for words over the picture, or remove it and its test |
| #314.1 | Rung 1 drops Gamle Oslo's moon and warm sky | Open. Rungs 0 and 1 still drop every "soft" and "pool" light (`render/light.ts:396`; the kit's `paint.ts:115`), unchanged since order 90. | Medium | Sees (phones that fall to rung 1) | No: a new light kind in the kit's paint, and a picture of every level by night at rung 1 |
| #314.2 | Level opened from its address fetches shared pieces late | Partly. Vite's preloading is still off (`vite.config.ts:70`). Order 119 measured the first frame over a 150 ms link for the map and Langkaia (`o119/after.md:34-43`). No level whose own file pulls in shared chunks was measured. | Small | Nothing (a measure) | Yes, measure only, with o119's `bin/firstframe.sh` in the scratch folder. A preload by hand would be a separate change |
| #314.3 | `?debug&steps&perf`: old banner and new readout overlap | Open. Both are still made: the perf line in the help line (`debug.ts:419-421`) and the readout (`render/light.ts:239`), both unchanged since order 90. Not checked here where they overlap. | Small | Nothing (tools) | Yes. A picture can hold it, not a unit test |
| #314.4 | `mix()` inside per-column loops | Open. `mix` still parses hex on every call (the kit's `paint.ts:146-151`). Nordmarka's dawn bands mix once per column (`levels/nordmarka.ts:311`). | Medium | Feels (frame time) | No as a whole: needs Pi timing and touches the kit's `column`. Moving mix out of the loops in viking's own levels is small and gives the same pixels |
| #314.5 | Upright frames on the Pi 42.4 ms, not 39 | Open, the same as #248. Order 90 took 0.6 to 1.7 ms off (`o90/after.md:16`); 39 ms has never been reached. | Large | Feels | No: a performance project that needs Pi and phone timing |
| #314.6 | Prove the 0.7 ms rise on its side is spread | Obsolete. It asks about order 90's own diff. Every order since measures draws and frame time per place against its base (`o120/after.md:108-112`: on its side 18.1 to 17.9 ms). | - | - | - |
| #309.1 | Bot's stomp holds jump 30 steps, not until it lands | Open: `k < 30` in `stomp` (`game/bot.ts:150`). | Small | Nothing (the bot) | No: changes the scripted routes and their results; the issue also asks for the snappy sets to be taken again |
| #309.2 | Explain incidental stomps falling from 65 to 54 | Open. No later after.md answers it (it is found only at `o89/after.md:304`); it compares order 88's routes with 89's. | Medium | Nothing | No: an analysis of old builds, of little value, and #309.1 would change it again |
| #309.3 | Bot's walk hop holds jump through the hang | Open: `walk` always holds jump (`game/bot.ts:62`). | Small | Nothing | No: changes the scripted routes |
| #309.4 | Akershus brazier in view 50 steps ahead, ADR 0008 asks 60 | Open. `SHORT` still lets it through at 50 (`game/frame.test.ts:336-343`). | Medium | Sees (a hazard comes into view late) | No: moves the brazier or changes the camera or the cannon's flight |
| #309.5 | Lifts know hazards, not enemies | Open: `levelMap` adds only `hazards` (`game/play.ts`, `levelMap`). | Medium | Feels (rarely) | No: changes what the assist does, and may change the runs |
| #309.6 | 1e-6 bound in `round` untested at the float's edge | Open. The tests use peaks of exactly 304 and 304.5 (`packages/pixelkit/src/arc.test.ts:119-122, 150-153`); the bound is at `assist.ts:32`. | Small | Nothing (a test) | Yes: a test file only; the front page is untouched |
| #309.7 | First script 21 bytes under its budget | Done since order 119. Langkaia moved out of it: 59,327 to 53,835 bytes (`o119/after.md:41`), and 53,123 at order 120 (`o120/after.md:63`). | - | - | - |
| #285.1 | 800x360, line 2: bar over a level's card takes two rows | Done since order 97 (ADR 0079 point 7, #212). Over a level's card on its side the bar stays as in play (`render/pad.ts:683-686`, `styles.css:1236-1246`). The bar model gives one row of 39 px at 800x360 with sixteen runes. 800x360 is not in the test's `SCREENS` (`game/framewalk.ts:42`). | - | - | - |
| #276.1 | Akershus brazier in view less than a second ahead | Open, as #309.4: `SHORT` in `game/frame.test.ts:336-343`. | Medium | Sees | No: a change of position or speed |
| #276.2 | Foreground rule: a tenth of the view, or 24 px | Open, nothing decided. The comment says the mast has been a ninth since order 84 (`alive/fore.ts:45-47`). The test holds 24 px but its name says a tenth (`alive/fore.test.ts:16-20`). | Small | Nothing (if 24 px stays) | Yes: keep 24 px and say so in the comments and the test's name. A 21 px mast would be a drawing change |
| #275.1 | Troll and plough in view less of their fights upright | Partly, by order 95 (ADR 0077): the camera frames the boss first (`alive/arena.ts`, `framedX`). Order 95 found 90 % "not reachable by the camera" (`o95/after.md:10-15`). The narrower arena is left. | Large | Sees | No: a narrower arena changes the level and its run files |
| #248.1 | Upright frames 11 % slower after order 81 | Partly. Order 90 made them cheaper with the same pixels (`HANDOVER.md:2489`, `o90/after.md:16`). No phone has been timed. | Large | Feels | No: needs Pi and phone timing |
| #238.1 | Ending remembered per phone; storage refused replays it | Partly. Starting over has cleared `viking.ended` since order 112 (`game/settings.ts:177`). With storage refused, `store` keeps nothing, so clearing line 2's last level again plays the ending again (`game/score/heard.ts:300-315`, `main.ts:1011`). | Small | Hears | Yes: remember it in memory too |
| #237.1 | Line 2's mood follows the level, not the sky | Obsolete, decided: ADR 0100 (order 120), "Not chosen: moods by the hour: the beds follow the hour (ADR 0099); the music follows the place". `MOOD_OF` (`game/score/line2.ts:145`) gives Bjørvika's evening and Østensjøvannet's twilight the day's voices by that decision; their beds follow the hour. A change would reverse 0100 and wants Lars's ear (#428). | - | - | - |
| #209.1 | Front page and maze ship sound code they never use | Open. One `packages/pixelkit/src/sfx.ts` (1,176 lines) still serves all three. | Medium | Nothing (bytes) | No: changes the front page's and the maze's scripts |
| #207.1 | Front page keeps running after an error | Open. `apps/landing/src/main.ts` is untouched since 2026-11-13. | Medium | Sees (only after an error) | No: apps/landing is hands-off |
| #205.1 | Losing focus on a desktop pauses the game | Open. A blur still pauses (`main.ts:1078`), and ADR 0095 kept ADR 0061's blur rule (`docs/adr/0095-the-pause-by-every-hand.md:8`). | Small | Feels (desktop) | No, not without a decision. The kit lets go of every key on blur (`packages/pixelkit/src/input.ts:114`), so unpaused he would stand still while enemies come. Reversing it needs ADR 0101 |
| #201.1 | No hold on a stomp or a hit while the encore's band plays | Open. The loop refuses the hold while the band plays (`main.ts:1891`, `feel.unheld()`; `alive/moments.ts:25-26`, `unheld` at `:402`): the tune is scheduled on the level's clock (`game/tune.ts`). | Medium | Feels (the encore's stomps) | No: medium (the tune on the audio clock, ADR 0055's band), and it changes the encore's feel and timing |
| #200.1 | Line map and mound do not pause | Partly. Since order 113 the map's pause is the settings card (ADR 0095 point 5; `mapPauseKey`, `alive/setup.ts:37`). The mound was kept as it was (point 6). | Medium | Feels (in the mound) | No: a pause in the mound needs packages/maze and bytes in the first script |
| #157.1 | No answer at the encore | Kept by decision and still true: `alive/answers.ts` has no answer at the encore (`o55/after.md:62`, "the show answers him"). | Medium | Sees | No: revisits a decision and needs new drawing |
| #157.2 | Quiet stretches in Vigelandsparken, Rådhuset, Nordmarka, Bjørvika, Stortinget | Kept by decision (`o66/after.md:20`). The tests still hold the same lengths: 18, 14, 12, 12, 12 (`alive/answers.test.ts:513-535`). | Medium | Sees | No: new answers drawn in five levels, which needs an eye |
| #157.3 | Langkaia's own drawing and Gamle Oslo's houses left plain | Partly overtaken. Order 114 redrew Gamle Oslo's block (ADR 0096 point 4). Langkaia's reason (the first script) has been gone since order 119 (`o119/after.md:21-23`), but its drawing was not looked at again. The wooden houses and the yellow house are still plain (ADR 0014). | Medium | Sees | No: Lars's decision (ADR 0014) and new drawing |
| #157.4 | Bosses' words a narrator's, no talk panel; raven has no listener | Kept by decision. The talk panel exists only for the encore's Loki and the hero (`render/talk.ts:7-11`). | Large | Sees | No: touches the story's words and the bosses' scenes |
| #155.1 | Every-figure page and LEVELS.html not republished | Open. LEVELS.html was last committed at order 71 and its shots at order 82. Both pages are listed for updating (`docs/games/handbook/resources.md:19-21`). | Medium | Nothing (Lars's pages) | No: retaking the pictures in a browser and publishing to Lars's account is more than small |
| #153.1 | Glamour leans per level, not per kind of figure | Open. It is still `LEANS` by level (`alive/glamour.ts:36`, `leanFor` :56). | Medium | Sees (every level) | No: a decision about the look of every level, which needs an eye |
| #148.1 | Slinger's stone and squirrel's cone at the limit of their size | Done since order 114 (ADR 0096 point 3). Both are redrawn inside the same boxes (`levels/bygdoy.ts:1759-1762`; the cone in `render/looks.ts`). Drawing them larger would still change their boxes. | - | - | - |
| #144.1 | Upright under 390 px: a card's bar has no room beside the name | Open, but its reason is gone. Since order 85 a card's bar hides the clock, the hearts and the skilling (`styles.css:1632-1638`). The arrangement beside the name still applies only under the way in's story (`styles.css:1257-1295`), so over a level's card the bar is 204.3 px at 360 (`o85/after.md:102`). The bar model already counts 183 (`render/barmodel.ts:439-443`). | Small | Sees (a level's cards upright under 390 px) | Yes |
| #143.1 | Map's bar takes 27 % of a 360x640 screen | Done since order 85: the map's bar is folded as in a level (`styles.css:1601-1608`). By the bar model it is 79 px of 640 (12 %), 126 with a notch (20 %). The full bar (183 px, 29 %) is left only under the way in's story. | - | - | - |
