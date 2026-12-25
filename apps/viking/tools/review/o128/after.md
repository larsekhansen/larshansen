# Order 128, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0106-loki-is-seen-early.md`. To look at it: `?debug&glamour&level=langkaia` (with
`&steps=170` it stands still, with `&reduced` as reduced motion has it, with `&sky=night` by night).

| Part | | What still looks weakest in it |
|---|---|---|
| The view stands where it will stand (#451) | done | - |
| The show at Langkaia | done | For a runner on a phone on its side the Opera sign's own words lie over Loki while he sees the viking and rejoices |
| The far glimpses, Slottet and Bjørvika | not begun | Left for want of room in the round, as the order allows |

## 1. The view stands where it will stand

`camera()` in `main.ts` now puts the bar and the pad in their places before it puts the view in its own when it is placed at once, and the pad says that
it keeps its room while a card is up. First commit, alone, with its test (`render/stands.test.ts`: every place's start on four phone shapes, a still picture
against thirty live frames). Checked in a real page at every place both ways up: the first frame is off by 0.0 CSS px, where main was up to 63 off upright
and 96 on its side. Holmenkollen and Akerselva upright were measured each on a page of its own (the batch with Slottet hung, see "Found").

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
- `quality.show` keeps the far layers from being kept from frame to frame on a weak phone while he is on.

