# Order 100, before: the waits on origin/main

Measured on the branch's first commit (`e71e61e`, origin/main `dad3697`'s code) with `tools/review/waits.ts` and `standing.ts`, the
classic body on its routes and the snappy body on its own (`FEEL=snappy ROUTES=snappy`: both tools read the body from `common.ts`, so
no snappy switch had to be added). A wait is a stretch of a second or more standing still with no key held (the shield is not a key
there). Files: `~/.cache/claude-scratch-larshansen/o100/work/{waits,standing}-before-{classic,snappy}.txt`.

## Standing still, per level and body

| Level | Classic clear (s) | Classic still | Snappy clear (s) | Snappy still | Classic waits over 3 s outside a boss | Snappy's |
|---|---|---|---|---|---|---|
| langkaia | 61.5 | 18 % | 57.1 | 28 % | 0 | 2 |
| akershus | 57.4 | 4 % | 55.4 | 12 % | 0 | 1 |
| radhuset | 77.1 | 38 % | 72.8 | 47 % | 1 | 1 |
| slottet | 61.3 | 33 % | 57.3 | 41 % | 3 | 3 |
| holmenkollen | 44.1 | 20 % | 43.6 | 35 % | 1 | 1 |
| akerselva | 65.5 | 36 % | 58.1 | 42 % | 2 | 2 |
| nordmarka | 60.6 | 34 % | 57.0 | 45 % | 0 | 1 |
| stortinget | 63.0 | 36 % | 59.9 | 42 % | 4 | 4 |
| ekeberg | 63.4 | 26 % | 59.5 | 36 % | 2 | 3 |
| nabolaget | 83.2 | 13 % | 65.8 | 24 % | 0 | 1 |
| bygdoy | 76.3 | 36 % | 64.5 | 37 % | 3 | 1 |
| vigelandsparken | 56.2 | 16 % | 40.5 | 8 % | 1 | 0 |
| korketrekkeren | 48.4 | 2 % | 49.6 | 8 % | 0 | 0 |
| ostensjovannet | 49.9 | 3 % | 41.0 | 2 % | 0 | 0 |
| bjorvika | 67.0 | 28 % | 66.5 | 43 % | 1 | 1 |
| gamlebyen | 103.5 | 36 % | 93.4 | 43 % | 0 | 0 |
| encore | 22.9 | 68 % | 22.1 | 73 % | 0 | 0 |

The share is of the whole clear, boss fights included (Nordmarka's troll, Gamle Oslo's plough, Gamlebyen's serpent and the encore's
Loki are counted in the share but not in the waits' columns). Over 30 %: classic Rådhuset, Slottet, Akerselva, Nordmarka, Stortinget,
Bygdøy, Gamlebyen and the encore; snappy those and Holmenkollen, Ekeberg and Bjørvika too.

## Every wait over 3 s outside a boss's fight, and its kind

Kinds as the order names them: **ride** (a carrier he cannot leave without loss), **beat** (a timed rule he must wait out),
**choice** (a way without the wait exists). No wait was shown to be a choice by a route or the reach search in this order; the gusts
and the decks were not tried against.

| Level | Body | Wait | Where | Kind |
|---|---|---|---|---|
| Stortinget | both | 8.2 / 8.3 s through the tunnel on the local's roof, until the beam | col 90 | ride |
| Stortinget | both | 5.3 / 5.6 s on the local's roof until the express comes over | col 170 | ride |
| Stortinget | both | 3.5 / 3.6 s on the express to platform 3 | col 198 | ride |
| Stortinget | both | 3.2 / 4.5 s for a local at the end of platform 2 | col 167 | beat |
| Ekeberg | both | 7.9 / 8.0 s up the trestle on the tram's roof | col 14 | ride |
| Ekeberg | both | 4.2 / 4.4 s for the first gust to still | col 50 | beat |
| Ekeberg | snappy | 3.4 s for the pond's gust to still | col 88 | beat |
| Bygdøy | classic | 5.8 s on the yard boat's middle until its far end is level (the shield up as the slings go) | col 220 | beat |
| Bygdøy | both | 5.3 / 5.6 s for the ferry at the quay | col 11 | beat |
| Bygdøy | classic | 3.2 s on Fram's bow until it is up | col 88 | beat |
| Slottet | both | 4.5 s across the pond on a banner | col 49 | ride |
| Slottet | both | 4.1 / 4.2 s across the second dig on the school's banner | col 109 | ride |
| Slottet | both | 3.7 / 3.6 s for the school's banner to come | col 107 | beat |
| Akerselva | both | 3.5 / 3.6 s on a log to the big rock | col 207 | ride |
| Akerselva | both | 3.3 / 4.0 s for a bucket of the wheel | col 113 | beat |
| Rådhuset | classic | 3.5 s at the pool's bell | col 120 | beat |
| Rådhuset | snappy | 3.5 s for the carillon's first bell | col 182 | beat |
| Holmenkollen | both | 3.4 / 7.5 s across on the chair | col 140 | ride |
| Vigelandsparken | classic | 3.4 s at the step's foot, watching the statue | col 232 | beat |
| Bjørvika | both | 3.5 / 4.3 s for the traverse's first hook in a calm | col 231 | beat |
| Langkaia | snappy | 5.3 s for the drifting raft, 3.3 s for the first of two rafts | col 88, 121 | beat |
| Akershus | snappy | 3.3 s for the hoist down | col 141 | beat |
| Nordmarka | snappy | 3.4 s for the moose (before the troll's fight) | col 87 | beat |

Boss fights, not touched: Nordmarka's troll (6.2 and 3.5 s), Gamle Oslo's plough (4.4 s; snappy 5.0 and a tram at the terrace in its
arena 3.6 s), Gamlebyen's serpent (seven of 3.1 to 4.8 s) and its dawn (5.9 s), the encore's Loki (two of 4.1 s).
