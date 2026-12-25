# Order 128, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0106-loki-is-seen-early.md`. To look at it: `?debug&glamour&level=langkaia` (with
`&steps=170` it stands still, with `&reduced` as reduced motion has it, with `&sky=night` by night).

| Part | | What still looks weakest in it |
|---|---|---|
| The view stands where it will stand (#451) | done | Seen in still pictures and a headless page, not on a phone |
| The show at Langkaia | done | For a runner on a phone on its side he is brought down close to the street by the cradle. (At hand-back the Opera sign's own words lay over him there; the lead mended it in review: the sign waits until he has gone) |
| The far glimpses, Slottet and Bjørvika | not begun | Left for want of room in the round, as the order allows |

## 1. The view stands where it will stand

`camera()` in `main.ts` now puts the bar and the pad in their places before it puts the view in its own when it is placed at once, and the pad says that
it keeps its room while a card is up. First commit, alone, with its test (`render/stands.test.ts`: every place's start on four phone shapes, a still picture
against thirty live frames). Checked in a real page at every place both ways up: the first frame is off by 0.0 CSS px, where main's still pictures were up to
70 off upright and 116 on its side. Holmenkollen and Akerselva upright were measured each on a page of its own (the batch with Slottet hung, see "Found").

How far each of the 85 places moved: section 5.

## 2. Loki at Langkaia

| Steps | | |
|---|---|---|
| before | The quay of any day: a dark board with three grey pigeons, the Opera's own poster, plain saunas, birds | until his first step, or a second and a half |
| 0-32 | The tubes come on one after another, L, O, K, I and the foot, and each pigeon hops as its letter lights | |
| 3-54 | Loki comes up behind the MUNCH tower, hair first, his back to us, and sways | |
| 54-64 | He spins round | |
| 64 | The pose, his one chord, and the Barcode's lights jump to it once and die away | |
| 68- | The ring runs out from his finger. What it passes changes: the edges light, the poster is his, the pigeons are neon and in shades | |
| 118 | He sees the viking, leans out over the edge, is beside himself | the pigeons fly off down the quay |
| 160 | He blows a kiss; the heart bursts before it is there | |
| 200 | A puff of glitter. His hair and his shades are left hanging | |
| 220-246 | A hand comes up, feels about for them, and takes them down | then the level's name |

- **Never held, never fooled.** `show/quay.test.ts` plays the level flat out from the first step with three bodies, the last with the pole's dash (28 dashes),
  and with the file at once, as late as it is waited for, and never; and the suite's own route. Nothing still itself comes within 235 px of him, though the
  ring's middle is taken a hundred pixels the wrong way. The first try failed that test for a returning player with the dash on a slow line (171 px), so the
  file is now waited for 20 steps, not 45, and the ring gathers speed sooner.
- **Once.** Looked at as a visitor, without `debug`: the first visit fetches `show-*.js` and remembers `viking.quay`; the second fetches nothing and is today's
  level. The encore's file is not fetched.
- **Reduced motion.** The board and Loki fade in together over a second, he stands on the board (without motion the tower is out of an upright phone's view),
  and fades. A runner passes in front of him there.
- **Colours.** The ring and the puff are pinks, lime and white, all more than 15 (CIEDE2000) from the warning red, the "now", the ledges and the doors. The
  glamour's magenta was 12.0 from the "now" and was taken out of them.
- **Sound.** The encore's chord (D, A, D) at the pose and its glitter (G, D, A) at the puff, both in Langkaia's D Dorian, each voice at 0.05 or under (0.11 for the
  whole chord) against the stomp's 0.25. Not heard by anyone: this machine has no ears.

## 3. Departures from the order

- He stands on the MUNCH tower, not on the billboard. Upright the board shows two letters at the start and a runner goes right in front of it.
- On its side he comes down with the view in a window cleaner's cradle, or a runner would lose him at the pose.
- The level's name waits until he has gone, as it does for a bubble's words. Its words are untouched.
- The sign at the roof's foot waits for the same (the lead, in review). Its words are untouched too.
- `quality.show` keeps the far layers from being kept from frame to frame on a weak phone while he is on.

## 4. The measures

| | origin/main | This branch |
|---|---|---|
| First script, gzipped (limit +150) | 53,458 | 53,464 |
| The show's own file, gzipped | - | 6,446 |
| Langkaia's first frame, cold, upright (`first.ts`, ways in, two runs) | 116, 120 ms | 110, 113 ms (before his pictures were made ahead, which happens after that frame) |
| Frames of the show over 12 ms above their neighbours | - | none, upright and on its side (the first try had one, a pose drawn as it was struck: 15.6; his pictures are now made ahead) |
| The 85 places, Langkaia in four hours at seven points, and the day walk (190), against the baseline after part 1, to the pixel | - | 304 of 304 upright, 304 of 304 on its side |
| The 85 places on a desktop, against origin/main, to the pixel | - | 86 of 86 |
| The 51 run files (classic, snappy, snappy's own routes) and the maze's ghosts | - | 17, 17 and 17 of 17, and the ghosts, byte-identical |
| The frame walk; mirrored | -; 33 pass, 1 fail (Korketrekkeren) | 55 pass, 0 fail; 33 pass, 1 fail (Korketrekkeren) |
| The front page | - | 28 of 28, `apps/landing` untouched |
| Suites: the game, its time | 1,217 pass, 384.6 s | 1,233 pass, 384.9 s |
| with `REACH=classic`, with `TYPE=system` | - | 1,233 pass, 1,233 pass |
| `pixelkit`, `maze`, `landing` | - | 233, 269, 18 pass |
| `tsc` in both apps and `-p tools`; the root build | - | clean; the same files as measured here |

The pictures were compared as the page's canvases put together, in one browser for both builds, not as screenshots; a picture with the show in it was used to see that a
difference is found.

## 5. How far each place moved in part 1

The seventeen starts, still pictures (`tools/shots.ts`) on origin/main and on this branch, CSS px, the picture moved up by:

| | Upright | On its side | | Upright | On its side |
|---|---|---|---|---|---|
| Langkaia | 45 | 0 | Nabolaget | 70 | 86 |
| Akershus | 68 | 22 | Bygdøy | 68 | 45 |
| Rådhuset | 68 | 54 | Vigelandsparken | 70 | 54 |
| Slottet | 68 | 102 | Korketrekkeren | 70 | 15 |
| Holmenkollen | 68 | 87 | Østensjøvannet | 70 | 54 |
| Akerselva | 70 | 54 | Bjørvika | 70 | 86 |
| Nordmarka | 70 | 54 | Gamlebyen | 70 | 116 |
| Stortinget | 70 | 102 | The encore | 70 | 54 |
| Ekeberg | 70 | 86 | | | |

The final build's pictures of them are byte for byte the ones taken right after part 1, 17 of 17 both ways up. The other 68 of the 85 places (middles and heavy
places) were not measured one by one.

## 6. Found, and not fixed

- A measuring script that gives the page frames a thousand seconds ahead freezes it at the next change of level (Slottet to Holmenkollen, upright), on origin/main as
  here: four times of four, and none of four without it. A visitor has no such clock.
- A page stepped by hand keeps a sign's words up longer than a live one does, so in the strips of a runner the Opera's words are still there at the kiss. Played
  live they had gone. (The strips were taken before the sign waited for him.)
- Pictures put together in one browser do not show #451, because the page's own frames run there and the view has slid into place. The still pictures do.
