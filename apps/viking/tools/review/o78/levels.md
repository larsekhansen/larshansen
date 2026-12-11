# Order 78: the run files with presses kept

Item 4 keeps two presses that were lost (`KEEP` in `game/play.ts`, ADR 0061): a dash pressed while it cannot happen, kept as long as
the body keeps a jump, and a jump pressed in a dash, made as it ends (or, in its last three steps on the ground or with a jump in the
air, ending it). That is the only change to play in the hand: the hold is in the page's loop and never reaches the rules, the bots, the
routes or the run files. So the sloppy run files were taken again for all three sets, as the playbook says (in `tools/review`:
`fresh.ts levels=<id> ks=2,4 seeds=60 first=201`), from a snapshot of the branch at `b8a69ca` (the kept presses; nothing in the rules
changed after it).

## What changed: nothing

All 51 files are byte for byte what they were:

- **The classic body** (no `FEEL`): all seventeen identical with origin/main's (order 77's, `~/.cache/claude-scratch-larshansen/o77/sloppy/b77-classic`;
  order 71's list, `o71/levels.md`), and so with the references `src/game/runfiles.test.ts` holds.
- **The snappy body on the classic routes** (`FEEL=snappy`): all seventeen identical with origin/main's (order 77's `b77-snappy`; order 71's
  list).
- **The snappy body on its own routes** (`FEEL=snappy ROUTES=snappy`): all seventeen identical with order 72's references (`o72/levels.md`,
  akerselva `48cf2d3e3b3b` ... vigelandsparken `fff9f3fd7b00`), which origin/main still makes (its rules unchanged since).

Why nothing changed: the sloppy player shifts each of the route's presses by up to ±k steps (`tools/review/sloppy.ts`, its dash an
event moved as the jump's edges are), and a dash is pressed in the routes only where one can happen: a dash moved two or four steps
still falls where it can happen, and no shifted jump falls inside a dash, or the files would almost surely differ (each run's line has its length to the step and
where every resync happened). That is what the identical bytes say; I did not count the presses one by one. The kept presses change what a person's early or eager press does, which no bot does. Their
effect is held instead by `rules.test.ts` ("presses kept", both bodies): a dash pressed three steps before its rest ends is made the
first step it can and once, pressed further back than the body keeps a jump it is gone; a jump pressed early in a dash along the
ground is made the step after the dash, from the ground; pressed in its last three steps it ends the dash at once at a run's speed; in
the air with no jump left it is not kept into a landing long after; with the raven's feather it ends the dash with the jump in the air.

No level is harder: hearts lost a run, clears and overs are the same numbers in every level of every set (the logs beside the files).

## The reach search

The reach search (`src/game/reach.ts`) moves the kit's body by `stepBody` and `dashStep` directly with its own moves (a dash at chosen
air steps), not through `play.ts`, so the kept presses do not reach it. It is green for both bodies: the whole viking suite passes with the snappy body (the default, 723 pass) and with
`REACH=classic` (723 pass).

Could a kept press reach what the search does not? A cancel needs ground under his feet or a jump in the air left, and a kept jump at a
dash's end needs the same: a jump from the ground he dashed along, or the feather's jump, both of which the search already tries from
every spot it reaches (a jump from the ground anywhere, a dash at air steps 1, 10, 18 and 26). A cancel jumps at a run's speed, not
the dash's, so it leaves shorter than finishing the dash and jumping. The one shape the search does not try is a jump taken a step
earlier than the body allowed after a ground dash (the dash leaves him without footing for one step); that is a step's run, under two
pixels. Named as a doubt in the hand-back, not proved.

## New references

None needed: the references of orders 71 and 72 stand, byte for byte.
