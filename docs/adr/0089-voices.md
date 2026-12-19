# 0089. Voices: his own (a breath of effort, a grunt, a lower grunt from a great height, a sigh), talk blips for a line said in a speaker's own voice, and the interface's click and tick; made of the synth's tones, few, ranked under his events, under the music's duck

Decided 2026-12-20 by the order 107 implementer, on the lead's order (`docs/games/orders/107-voices.md`), from the aspect map's A2
(A2.5 voice and vocalisation, A2.6 interface sounds; G50, issue #381). Amends [0040](0040-felt-at-a-glance.md) (every event a sound:
his voice and the interface are events too), [0057](0057-faces-when-they-talk.md) (a line in the talk panel comes with its speaker's
blips) and [0075](0075-the-mix-heard-through.md) (the cap's ranks of the new voices; none ducks the music). Within
[0002](0002-code-drawn-pixels-no-asset-files.md) (no audio files: every sound made in code), [0058](0058-calm-oslo-loud-glamour.md) (the
calm hero, loud Loki), [0061](0061-heard-and-felt.md) (a repeated sound varies) and [0011](0011-levels-on-demand-60kb.md) (the first
script's budget), which stand. Before and after: `apps/viking/tools/review/o107/`. Nobody has heard any of it: the Pi plays nothing, and
every number is `tools/hear.ts`'s.

## Context

A2's 3-anchor named five faults; two were this order's: the hero had no voice, and spoken words had no talk sound (G50); the buttons,
the map's switches, the cards and the pause answered with no sound (A2.6-1). Silksong's Hornet is known by her voice as much as her
shape: short, few, always in character. Here the hero is a calm Nordic viking and Loki is loud glam (ADR 0058).

## Decision: his throat

One voice for him in every sound he makes (`THROAT`, `vowel` in `render/feel.ts`): a calm, low, closed vowel between "ø" and "u", its
formants near 500 and 1,000 Hz. The synth has no band-pass on a tone, and none was added to the kit: the vowel is built as a voice's
formants are heard, from the harmonics of a low fundamental (95 to 165 Hz) that fall in each formant, each a sine sliding with the
fundamental so they stay its harmonics (the nearest at the formant's weight, the next at half). The fundamental itself is not played:
a phone plays nothing under 250 Hz, and the ear hears it from its harmonics' spacing, as on a telephone. So every one of his sounds has
0 % of its energy under 250 Hz by `hear.ts`'s table, and the kit is untouched.

- **Effort** (`effort1` to `effort3`): a puff of breath (noise from 2.6 kHz down) and a short "hø" rising a little. On a dash, or on a
  jump still held and rising ten steps after it left the ground (a plain hop has been let go, and cut, by then); at most once in five
  seconds (`EFFORT`). Never on every jump.
- **Grunt** (`grunt1` to `grunt3`): a catch of breath and an "uh" falling, with the hurt's own sound, when a heart is lost and the life
  is not.
- **Oof** (`oof1` to `oof3`): a lower grunt with the thud, landing from more than five tiles (`FALL_VOICED`; the thud's own is three).
- **Sigh** (`sigh1`, `sigh2`): a long breath out and a falling vowel, quiet, under the lost life's three notes, on every life lost.

Each comes in two or three takes, different in pitch and length, played in turn (`TAKES`), and the synth varies each a little more
(`VARIED`): a repeated sound is never the same twice. The classic body has the same voice: nothing of it depends on the body. Each is
3 dB or more under the hurt's own sound by its loudest (`LAF`), the sigh 3 dB or more under the lost life's notes (`tools/hear.test.ts`).

## Decision: talk blips

While a line said in a speaker's own voice comes, a blip every six or eight steps, one for every nine letters, three to five a line
(`BLIPS`), two takes a speaker chosen by whether the line's letter there is a vowel (`blipTake`). A level names which of its
`bossWords` are said in someone's own voice (`LevelDef.spoken`); the rest are the narrator's (a hint, what a boss is doing) and have
none. The voices: the hero low and soft (his throat, higher, short); the raven dry and clicking (a tick of noise and a square); Loki
bright and glam (a square and a saw a fifth apart); the troll from its growl, the plough from its rev, the serpent from its hiss, each
lifted over 250 Hz.

In play only Loki speaks in his own voice: his five lines at the encore (its wake, the three pieces knocked off, his leaving). His
shouts are not given blips: they come in time with his band's tune, which is his voice there. Every boss line in Nordmarka, Nabolaget
and Gamlebyen is the narrator's ("The boulder stands up. It is a troll."); the hero has no line of his own (his bubbles at the feather
and the shield tell him what he has); the raven speaks in the mound, which is `packages/maze`'s and was not this order's to touch. Their
blips are made and on the listening page, ready for when they speak.

The words come whole, as before: no line appears letter by letter here, so the blips stop when they are said (well before the line goes)
or when another line comes, and there is no press that shows a line sooner. A paused game stops them with its steps.

## Decision: the interface

A soft click (`press`: a breath of noise and a short triangle near 1.3 kHz) when one of the page's buttons is pressed: a card's, the
map's Feel, Walk and Help, the pause, the sound switch (with the sound off, the switch turning it on is the first heard; turning it off
is silent). The pause coming and going however it was asked (its button, P or Esc, the gamepad) clicks too: the card's `paused` showing
or going. A lighter tick (`move`) when keys or the gamepad move the focus between a card's buttons. The touch pad is not buttons: its
presses stay silent, as the jump and the dash they make sound already. The listening page's buttons (`data-quiet`) make none over what
is listened to. Two within 80 ms are one. All of it is feel's file's (`interfaceSounds`), listening on the page: the first script is
not touched.

## Decision: the mix

- **Ranks** (the cap, ADR 0075): his voice the world's (`HIS_VOICE`: below his own events and a boss's, so it never takes a hit's or a
  stomp's place); the blips and the interface the music's (`UNDER`: below the world's too, so a blip never takes a warning's place).
- **No duck**: none of them is in `DUCKED` or `DUCK_DEPTH`; they sit under the music's duck.
- **Phone**: every new voice has 0 to 13 % of its energy under 250 Hz (the troll's blip 13 %, his own 0 %).
- **Muted**: every one is a voice of the synth, so the bar's sound switch and the pause card's "nothing" silence them; "effects only"
  keeps them, as it keeps every effect.

What a minute of play, the margins and `--check` did with them: `apps/viking/tools/review/o107/after.md`.

## The first script

The card's sound (`clear`) moved from `main.ts` into feel's card (it is a no-op without feel's file, as every sound is); in the room,
the first script's Game over line with help on and without feel's file is the map's file's (`KART_WORDS.overHelp`). The first script is
58,498 bytes gzipped (58,491 before), under the order's 58,500.

## Consequences

- Adding a voice: a list in `VOICES` (built of `vowel` if it is his), its takes in `TAKES`, its rank (`HIS_VOICE` or `UNDER`), a row in
  `tools/hear.ts`'s `VOICE_ROWS` and the tour, an item on the listening page (`src/listen.ts`, `VOICE_ITEMS`).
- A speaker's lines: name them in the level's `spoken` (`{ who, keys }`); `render/feel.ts`'s `react` starts the blips.
- `tools/hear.ts` has a sixth family, "voices", with a sheet and a middle of its own.

## Undo

His voice: the `take("effort")`, `take("grunt")`, `take("oof")` and `take("sigh")` lines out of `react`. The blips: `spoken` out of
`levels/encore.ts`. The interface: the `interfaceSounds(host.sfx)` line out of `createFeel`. The voices themselves: their lists out of
`VOICES` (and `TAKES`, `HIS_VOICE`, `UNDER`), their rows out of `tools/hear.ts` and their items out of `src/listen.ts`.
