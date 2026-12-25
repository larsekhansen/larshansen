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

MEASURES

## 5. Found, and mended here

- **The street went see-through after a stomp** (live since order 90, `alive/death.ts`, a commit of its own, `96d1dfa`). Where the far layers are kept from frame to frame (rung 2 and under: a slow
  phone) the whole street, its ledges and enemies too, was drawn half clear for about half a second after every stomp. The canvas's alpha was put back by dividing, which can come out a hair over 1,
  and a canvas ignores that. Before and after: `~/.cache/claude-scratch-larshansen/o129/pics/gm/all.png` and `pics/ghost/all.png`.
- The ring was first drawn over everything, as the rune's is, and veiled enemies and ledges as it passed (an edge at Akershus fell from 42 to 27.5). It now lies on the backdrop, with a faint share
  on the ground, under all that stands there.

## 6. To undo it

`DRESSED.on = false` in `alive/dressed.ts`. The mend of the see-through street is not part of that.
