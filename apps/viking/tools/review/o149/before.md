# Order 149, what was there before

Main at 6db68d92 (order 147, live, build `index-B6wHxIlh.js`). First script 54,041 bytes gzipped. Everything below was taken on that commit with the same tools as `after.md`.

## Who read where he was

`walk` and `fly` in `src/game/enemies.ts` never did; only throwers do. Since order 132 every one of them turns its head to him (`alive/notice.ts`, drawing only), and its feet go on.

| Level | What goes to and fro there |
|---|---|
| Langkaia | pigeons at columns 48, 107, 206 and 224; gulls at 131 (over the rafts), 153 and 182; a rat at 150 |
| Akershus | guards at 23 (the quay), 77 and 82 (the gate wall), 110, 198 (the long wall), 223 and 229 (the keep); rats at 103 and 128; two crows; four braziers |

## The two fights

- **The troll**, Nordmarka: walks at him, club up for a second, slams, stuck for three seconds, reels, backs off. Three times, a little faster each. On the proved way he stands still for 19 of 57 seconds in front of it.
- **The plough**, Vålerenga: drive, rev for a second, charge. Round one it sticks in the bank by the clothesline, round two by the house, round three it turns in the middle of the street and he takes the tram's roof.

## The proved ways, seconds (classic / snappy), nobody loses a heart

| Langkaia | Akershus | Nordmarka | Vålerenga |
|---|---|---|---|
| 61.5 / 56.6 | 57.4 / 55.4 | 60.6 / 57.0 | 83.5 / 65.8 |

## The careless player: hearts a run (runs through of 60), seeds 201 to 260, then 301 to 360

"Snappy" is the body the page gives, on its own routes.

| Level | Body | ±2 | ±4 |
|---|---|---|---|
| Langkaia | classic | 0.17 (59), 0.08 (60) | 0.78 (55), 1.20 (58) |
| | snappy | 0.35 (60), 0.30 (60) | 1.20 (59), 1.17 (59) |
| Akershus | classic | 0.28 (45), 0.28 (49) | 0.87 (17), 1.07 (20) |
| | snappy | 0.45 (58), 0.42 (59) | 1.92 (45), 1.80 (40) |
| Nordmarka | classic | 2.03 (57), 1.67 (56) | 2.55 (57), 2.33 (57) |
| | snappy | 1.12 (59), 1.22 (60) | 2.40 (52), 2.25 (54) |
| Vålerenga | classic | 0.92 (39), 1.03 (45) | 1.52 (31), 1.75 (21) |
| | snappy | 0.68 (46), 0.67 (33) | 1.47 (32), 1.62 (33) |

## Bjørvika

Two riveters stand on a level beam at columns 191 to 197 and two on a level catwalk at 224 to 230. He falls through both (#508).

## An iPhone

`playback()` in `packages/pixelkit/src/sfx.ts` says "playback" wherever sound is on, "effects only" too: the player's own music stops (#204).
