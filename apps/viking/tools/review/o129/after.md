# Order 129, what was done

No change to `packages/pixelkit`. Decision record: `docs/adr/0107-he-has-dressed-the-city-up.md`. How it works and how to dress up a landmark in another level: DESIGN.md,
"He has dressed the city up". To see the levels without it: `?debug&undressed`.

| Part | | What still looks weakest in it |
|---|---|---|
| Langkaia, five flags | done | On an upright phone the wig drifts out of the picture to the right as it falls; the shades in the water and the "o" of the mouth are what is seen to the end |
| The pieces already standing, all sixteen levels | done | The plain signs are alike: a town clock or a path's sign |
| Akershus, five flags | done | The boa at the fourth flag is small and high up |
| Rådhuset, five flags | done | On a grey day the leopard on the ship is loud over a quiet picture. It is meant to be, but it is the loudest piece in the game |
| Slottet, Loki on the balcony (#454) | not begun | Left for want of room in the round, as the order allows |

## 1. The pieces

What each does as the ring reaches it. **Bold** is the level's large one.

| Flag | Langkaia | Akershus | Rådhuset |
|---|---|---|---|
| 1 | The boa unwinds from the foot up and swims off over the roofs | The tights climb down out of the wind and run off over the roofs by themselves; a pennant goes up | The boots take fright, run on the spot, jump in, and one comes up again like a small boat |
| 2 | **The mouth says "o". The wig slides off over one side, the block next door gets to try it on, and it goes in the fjord; the shades fall and bob there** | The lighthouse's lamp comes on under the shades, and up goes the hair | The tights again |
| 3 | The boots again; whoever sat there before them comes back | The boots again | **The leopard sails drop like trousers, one mast after another, and she shakes out her white ones; the figurehead goes with the first** |
| 4 | The crane's belt gives, its leopard trousers fall round its ankles, and it is a crane at work | The boa again, high on a lamp over the wall | The boa again, high on a lamp over the roof |
| 5 | A gust takes the bollard's hair; the shades find out a moment later | **His shades let go with one arm, swing from the clock tower by the other, and drop in the fjord** | The lighthouse again |

In all sixteen levels (`PLACES`): a LOKI poster turns into a poster of the place; a heart sign spins one and a half times into the town's clock or a path's sign; a flamingo becomes a heron, an
urn, a watering can, crossed skis, a chopping block or a kick-sled; the mirror ball a crane's hook; the billboard and the saunas go dark a tube at a time.

## 2. How the rules are held

- **Never fooled.** Nothing that draws an enemy, a hazard or a ledge asks a flag anything; a test holds the list of the files that do (`alive/dressed.test.ts`).
- **It stays off.** Worked out from the step the flag was raised, so a lost life and a kept run show it plain at once with no ring, and a new visit begins dressed up. Tested.
- **Order 128's show first.** Every piece asks `ring.calm`. Looked at with `&glamour`, both ways up: the quay is calm, his ring dresses it, nothing of this order shows before that.
- **Lanes.** The pieces on the lane's own layer stand three tiles or more from a jump. Thirteen of the fifteen stand on the near layer (0.4), out of the lane.
- **Colours.** No scenery wears a colour near the red that hurts, "now", the ledges' yellow or the doors' cyan. Tested over the whole of each coming off.
- **Reduced motion.** No ring, nothing falls, a fade of half a second. Tested.
- **In view**, at a walk, as he touches the flag and before (`dressed.test.ts` prints them all): upright every piece is in view for 1.1 s (Langkaia's bollard) to 4.3 s before, on its side 2.2 to 7.1 s.
- **Sound.** One voice a flag, the one his pieces already come off with in the encore, 24 steps after the flag's own. Not heard by anyone: this machine has no ears.

## 3. Departures from the order

- A dashing player's view leads him, so at some flags the scripted route has a smaller part of the piece in view than a walk has (Langkaia's tower half behind a sign's words).
- With reduced motion and a dash, Akershus's shades and Langkaia's tower are half out of an upright picture at the very touch.
- Langkaia's heart sign stands three columns further on when the city is dressed (column 184, not 181): the bollard has its place. With `&undressed` it is where it was.
- From the kit the lighthouse and the tights are used twice, the boots and the boa three times, never at neighbouring flags in a level.
- What stands past a level's last flag goes with the rune's ring.

## 4. The measures

All on the final source. The suites, the run files, the ghosts and `tsc` ran on `40cd097`, whose `apps` and `packages` are the same, file for file.

| | origin/main | This branch |
|---|---|---|
| First script, gzipped (limit +100) | 53,468 | 53,476 |
| A frame along the routes, by day, his things on and off in one page (limit +1.0 on average): upright Langkaia, Akershus, Rådhuset | - | 0.55, 0.73, 0.62 ms |
| the same on its side | - | 0.65, 0.82, 0.78 ms |
| the same on its side by night | - | 0.86, **1.13, 1.06** ms: a little over |
| First sights over 12 ms along the three routes, upright and on its side (`first.ts`, two passes) | see below | no piece of his more than once |
| The 85 places with `&undressed`, to the pixel, against main | - | 85 of 86 pictures upright, 85 of 86 on its side; the odd one, Ekeberg's start, is main's own second frame, byte for byte (the switch draws once more, and a tram window's light comes on the frame after) |
| The 51 run files (classic, snappy, snappy's own routes) and the maze's ghosts | - | 17, 17 and 17 of 17, and the ghosts, byte-identical |
| The frame walk; mirrored | -; 33 pass, 1 fail (Korketrekkeren) | 55 pass, 0 fail; 33 pass, 1 fail (Korketrekkeren) |
| The front page | - | 28 of 28, `apps/landing` untouched |
| Suites: the game, its time (limit +15 s) | 1,235 pass, 384.1 s | 1,247 pass, 391.8 s |
| with `REACH=classic`, with `TYPE=system` | - | 1,247 pass, 1,247 pass |
| `pixelkit`, `maze`, `landing` | - | 233, 269, 18 pass |
| `tsc` in every app and `-p tools`; the root build | - | clean; the same files as measured here |
| `links.test.ts`, with `&undressed` and the new addresses for Lars | - | 3 pass |

**Dressed, against main:** 16 of the 86 pictures differ upright and 16 on its side. Looked at one by one (upright): each difference is a piece, its ordinary self, or a ring passing (`~/.cache/claude-scratch-larshansen/o129/pics/places/dressed85.png`, main left).

**The frame's cost.** The order's clock (whole routes, main's page against the branch's) gave from +0.1 to +1.9 ms from one round to the next, with means up to +1.2, but main against itself, minutes apart, gave 16.6 and
17.9: a page load lands in a fast or a slow mode. So the numbers in the table are from within one page: every eighth step the same frame is drawn with his things and without, in turn, the quickest of four each. By night the near layer's pieces want a pass of their own with the night's tint and the lights, and on its side two routes are over the limit by about 0.1 ms. Drawing
them on a small sheet of their own was tried and saved 0.1 ms; it was taken out again as not worth its forty lines (`4953b58`, `5f05ad6`).

**First sights** wander from run to run, on both builds. On the branch one picture of his (a wig, made ahead) came 46 ms over in one run of three at Langkaia upright, and in no other. The seven other frames that were ever over (12 to 20 ms)
made nothing of his that could be named; the one that came back, Rådhuset at step 2406, makes the same eight things on main. On main the worst was 65 ms over, at Rådhuset at step 2412, in one run of two. On its side nothing of his was over.

**Contrast: not wholly met.** (CIE76, along the three routes, a look every 24 steps at each coin, ledge's edge and enemy in view, against `&undressed`. The order: at least 25, and nowhere more than 5 lower than today.)

| | Looks | Under 25 on main, and dressed | Newly under 25 | More than 5 lower |
|---|---|---|---|---|
| Upright, day | 1,717 | 420, 401 | 2 (25.2 → 22.5 and 25.1 → 24.9, coins) | 5 |
| Upright, night | 1,717 | 534, 524 | 0 | 2 |
| On its side, day | 3,203 | 758, 701 | 4 (ledge edges: 34.3 → 19.2, 33.8 → 20.5, 26.2 → 24.3 at Akershus, 26.2 → 20.8 at Rådhuset) | 14 |
| On its side, night | 3,203 | 1,084, 1,034 | 3 (27.2 → 24.1, 25.8 → 24.2, 25.0 → 24.96, coins) | 18 |

- In all, fewer looks are under 25 than on main, and each of these is a moment: a piece passing behind on the near layer, or the ring.
- **No enemy comes near 25:** the lowest look at one is 49.3 (a brazier at Akershus by night, 50.4 on main), by day 67.1, the same as on main.
- The weakest are ledge edges at Akershus on its side by night, which are already weak on main: 12.7 → 3.5, 12.7 → 2.8, 13.7 → 5.4 in one look each (columns 134, 140, 240).
- Upright the largest falls are a pigeon at Rådhuset, 98 → 88 (the ship behind it), and a coin at Akershus by night, 73 → 42 (his shades behind it).

## 5. Found, and mended here

- **The street went see-through after a stomp** (live since order 90, `alive/death.ts`, a commit of its own, `96d1dfa`). Where the far layers are kept from frame to frame (rung 2 and under: a slow
  phone) the whole street, its ledges and enemies too, was drawn half clear for about half a second after every stomp. The canvas's alpha was put back by dividing, which can come out a hair over 1,
  and a canvas ignores that. Before and after: `~/.cache/claude-scratch-larshansen/o129/pics/gm/all.png` and `pics/ghost/all.png`.
- The ring was first drawn over everything, as the rune's is, and veiled enemies and ledges as it passed (an edge at Akershus fell from 42 to 27.5). It now lies on the backdrop, with a faint share
  on the ground, under all that stands there.

## 6. To undo it

`DRESSED.on = false` in `alive/dressed.ts`. The mend of the see-through street is not part of that.
