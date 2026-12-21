# Order 112: the aspects it touches

The builder's reading, for the lead, who moves the scores (`docs/games/aspects/` is not this order's to change). Evidence in
`o112/after.md` and ADR 0094.

## P5 Feedback & juice: 3.5 now; 3.5 proposed (4 once a person has felt it)

**What changed.** G20 (P5.6: no vibration on any device) is closed in code:

- **P5.6-1** (should: phones that can vibrate do so on hits, stomps and hard landings): **met where the API is.** A pulse for the step's
  largest blow (a landing from over three tiles, a stomp, a stomp on a boss, a hit, a troll's club or a boss's slam, a life lost, a boss
  beaten), ranked as the shake ranks them, each shorter than its shake (`alive/pulse.ts`; `alive/pulse.test.ts`); `navigator.vibrate`
  on a phone after a touch (Chrome on Android and the browsers on it), a pad's dual rumble after a pad (Chrome, Edge, Safari on a Mac).
  A stepped run of Nordmarka with a pretended pad logged the pulses in `after.md`'s table.
- **P5.6-2** (should: a switch): **met.** Vibration on the settings card, on or off, remembered (`viking.vibration`), off by default
  where the motion is less.
- **P5.6-3** (nice: the gap on iPhone acknowledged and covered by sight and sound): **met.** Every blow that pulses already shakes,
  holds, flashes and sounds (ADR 0040, 0061, 0076); ADR 0094 and `for-lars.md` say an iPhone has no way.

**Still missing.** Nothing has been felt: the Pi has no phone or pad, and the sizes are a reasoned guess. G21 (no squash and stretch on
take-off and landing) is untouched. P5's confidence is low because no person has judged weight at speed.

**Proposed: 3.5** until Lars has felt a stomp and the troll's club on his phone; then 4 (the target), since "no touch where the device
allows" is what the state names as keeping P5 from 4.

## X1 Accessibility & options: 3 now; 3.5 proposed

**What changed.** G95 (X1.7: no settings place, no in-game motion switch, nothing says what access features exist):

- **X1.7-1** (must: a settings place, found in two taps): **met.** Settings on the pause card (pause, Settings: two taps in a level) and
  on the line map (one tap); a pad's Start on the map.
- **X1.7-2** (must: choices remembered): **met** (`game/settings.ts`, `game/settings.test.ts`: each kept, a broken store read as today's).
- **X1.7-3** (nice: options explained in the game): partly: each row says its value in words ("Motion: as the device"), the language's
  choices say what happens ("The game opens again in the language chosen, where you were"), Start over's question says what is lost.
- **X1.7-4** (should: the game says which access features it has and how to report a barrier): **half met.** The access line names
  reduced motion (followed, or chosen here), a sign for every sound, colour never alone, keys, touch and a pad, and a screen reader. How
  to report a barrier is not said (the site's GitHub link is in the bar; no address of anyone's is written anywhere, ADR 0014).
- **An in-game motion switch:** Motion: as the device, less, full; full sets the system's reduced motion aside by the player's choice.
- **Every row by every hand:** keys, touch, a pad and a screen reader (a modal dialog named by its title; each change said in the live
  region); targets 56 px tall on touch, as the pause card's.

**Still missing.** No remapping, no hold-to-toggle for the shield, no one-hand layout, no separate volumes, no text size (by choice: the
game is drawn in whole pixels, ADR 0094), no flash analysis (G96).

**Proposed: 3.5** (target 3, weight 1): above the target, by the settings place and the stated access features. Confidence high in
code; no player who needs these options has tried them.

## X2 Localisation & culturalisation: 3 now; 3.5 proposed

**What changed.** G98 (X2.1: no language switch; the browser decides):

- **X2.1-2** (should: a player can switch language by hand): **met.** Language: as the device, Norsk, English, kept in `viking.lang`;
  the page reads it before it words anything, every lazy file asks the page's language (`langNow`), held by `game/settings.test.ts`.
  A real tab with an English browser and Norsk chosen showed the pause card, a sign, the map and the card in Norsk (`after.md`).
- **X2.1-3** (should: a sensible default): met as before: the browser's, English when it is neither.

**Still missing.** G97 (a real politician named on the first card; no list of real references, no outside review) is untouched. No
native review of the Norwegian.

**Proposed: 3.5** (target 3, weight 1).

## T3 Save, session & continuity: 3.5 now; 4 proposed

**What changed.** G82 (T3.4-2, nice: the player can reset progress on purpose): **met.** Start over on the settings card, two presses
apart, the second on a question that says in the game's words what is lost, the safe answer first and focused; it clears the progress,
the kept run and everything seen or won (eleven keys and the mound's ghosts), keeps every setting, and opens the game as a first visit
does (`game/settings.test.ts`; a real tab in `after.md`: the keys before and after, Langkaia with the way in waiting).

**Still missing.** Nothing named by the state after order 111 but the person's check of a kill and relaunch on a phone (order 111).

**Proposed: 4 of 5** (the target): with G81 closed by order 111 and G82 by this order, T3's gaps are closed.
