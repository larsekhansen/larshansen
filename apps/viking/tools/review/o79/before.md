# Order 79, before: how the game sounded

Measured on the branch's start (origin/main 3c18940, order 78 merged), 11 December 2026, before any change. Nobody has heard the game:
the Pi plays nothing. The numbers come from `tools/hear.ts` (the real code in a pretended Web Audio, ADR 0061's limiter modelled).

## Where music played

| Scene | Music | A decision of silence |
|---|---|---|
| The line map | none | none |
| Line 1's ten levels | none | none |
| Line 2's six levels | none | none |
| The three bosses (Nordmarka's troll, Gamle Oslo's plough, Gamlebyen's serpent) | none | none |
| The encore (Middelalderparken) | the glam tune (`game/tune.ts`, ADR 0055), from Loki's waking to his last piece | - |
| The maze | none | ADR 0007: the maze is silent |
| The cards (a rune, Game over, the pause, a broken step) | none: the card's own notes | none |
| The ending | none | none |

One scene of seventeen had music (G10). The only recorded decision of silence was the maze's. There was no theme and no motif (G11),
and nothing that sounded like a place: between the game's events, silence (A2.4 scored 0; G47).

**How the encore's tune stopped** (G13): `main.ts` gives it no sound on a card, when the page is hidden or when he is back at his
mark; it then schedules nothing more and what it had already scheduled (up to 16 steps ahead) plays out and stops dead, mid-note.
The pause (order 78) held the whole context at once.

## How loud a minute of play was

`bun tools/hear.ts --minute <o78 runs> levels=langkaia,nordmarka,nabolaget,encore` over the order 78 sloppy runs (20 a level, the first
60 s of each, BS.1770 on one channel; a phone's two speakers read 3 LU higher):

| Level | Integrated (median, range) | Momentary at most | Peak at most |
|---|---|---|---|
| Langkaia | -28.5 LUFS (-31.2 to -28.2) | -21.3 | -2.2 dBFS |
| Nordmarka | -28.1 (-29.3 to -27.6) | -18.7 | -1.9 |
| Gamle Oslo (`nabolaget`) | -29.2 (-29.9 to -27.9) | -19.9 | -2.0 |
| The encore (with its tune) | -24.0 (-24.2 to -23.8) | -18.4 | -2.0 |
| The line map | (silent between his steps) | | |

As a phone plays it, -25 to -26 LUFS in the levels: 7 to 10 LU under the handheld -18 (ADR 0061 explains why no gain could fix it:
the silence between sounds).

**The worst cases** (`bun tools/hear.ts --check`, seeds 1 to 4): the loudest, the encore's tune with its loudest effects over it at
0.8338 (-1.6 dBFS); the levels' loudest moments from 0.7106 (Bygdøy, -3.0) to 0.8222 (Akerselva, -1.7). None at -1 dBFS.

## Sizes

The first script: 57,835 bytes gzipped (budget 58,500 for this order).

## The aspect map (`docs/games/aspects/state.md`, before)

A1 Music and score 1 of 5 (A1.1-1, A1.2-1, A1.3-1 absent; A1.5-1 unknown). A2 Sound effects, ambience and voice 2.5 (A2.4 ambience 0).
A3 Mix and audio implementation 2.
