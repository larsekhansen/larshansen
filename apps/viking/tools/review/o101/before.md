# Order 101: before

origin/main at d77724f (order 100 merged, PR #356). Every number here is origin/main's; order 100's `o100/before.md` has the waits of
every level.

## The four levels' waits over 3 s (perfect route, outside a boss's fight)

From `o100/before.md` (`tools/review/waits.ts`; the snappy body on its own routes).

| Level | Classic: standing still, waits over 3 s | Snappy: standing still, waits over 3 s |
|---|---|---|
| Stortinget | 22.6 s (36 %); the tunnel 8.2, the express coming 5.3, on the express 3.5, platform 2 3.2 | 25.1 s (42 %); the tunnel 8.3, the express coming 5.6, platform 2 4.5, on the express 3.6 |
| Ekeberg | 16.6 s (26 %); the trestle 7.9, the first gust 4.2 | 21.3 s (36 %); the trestle 8.0, the first gust 4.4, the pond's gust 3.4 |
| Slottet | 20.2 s (33 %); the pond 4.5, the second dig 4.1, the school's banner coming 3.7 | 23.2 s (41 %); the pond 4.5, the second dig 4.2, the school's banner coming 3.6 |
| Bygdøy | 27.5 s (36 %); the boat 5.8, the ferry at the quay 5.3, Fram's bow 3.2 | 23.9 s (37 %); the ferry at the quay 5.6 |

## The sloppy player (seeds 201 to 260 at ±2 and ±4, 120 runs; order 100's b100 sets, origin/main's byte for byte)

Hearts a run is the mean of k = 2 and k = 4.

| Level | Classic: clears, hearts a run | Snappy on the classic routes | Snappy on its own routes |
|---|---|---|---|
| Stortinget | 90, 1.36 | 46, 0.43 | 113, 0.43 |
| Ekeberg | 77, 1.40 | 28, 1.35 | 113, 2.02 |
| Slottet | 120, 0.15 | 120, 0.78 | 120, 0.78 |
| Bygdøy | 120, 0.47 | 120, 0.60 | 120, 0.60 |

The bound (order 101): per level and body, hearts a run within 15 % and clears within 5 of 120.

## Where he meets each thing (`tools/review/meet.ts`, order 101)

The perfect route's step he first comes within five tiles across and four up or down of each enemy, and its place, way and beat then;
the step he rides each carrier; each wait's first step. Kept per level and body in the scratch folder
(`~/.cache/claude-scratch-larshansen/o101/work/meet-<level>-<c|s>-main.txt`); `after.md` compares them with the branch's.
