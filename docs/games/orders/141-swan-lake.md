# Order 141: Swan Lake

Written 27 December 2026 by the lead session, after order 140. Thirteen levels of sixteen are dressed up in Loki's own things (orders 129, 131, 133, 136, 137, 139, 140); three are left (#457). This round does the next, Østensjøvannet, and gives its swans and gulls the moments the other enemies got in order 132 (#465).
It serves the second promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it is Oslo and you want it back. The aspects are **Q1**, **W2**, **S4** and **P5** for part 1, **P5** and **S5** for part 2, and **W2** for part 3.

**What a player will notice:** Loki has found a lake with swans in it and has put on Swan Lake, with himself in every part. The birds were here first, and they take it apart for their nests.

## What I saw

The whole level upright, every eightieth step, and six places on its side: `~/.cache/claude-scratch-larshansen/o141/look/lake-up.png`, `lake-up5.png`, `lake-side.png`.

- **It is calm and lovely, and it is the emptiest of the levels.** Blue dusk, still water, a row of round trees, the far shore with its blocks and Østmarka's dark line, mist, and a sun that comes up over the last stretch. Of Loki's there is a poster, a flamingo and a sign.
- **The long crossing (columns 141 to 196) has the best stage in the game.** The bank's trees stand back there (`OPEN`), the water runs right to the far shore, and for eight seconds he hops from pad to pad with nothing behind him.
- **The water is a mirror.** What stands on the near layer (0.4) stands on its head in the water under his feet (`mirror`, in the level's `falls`). Upright that is the largest calm place in the picture.
- **The lane is busy with meaning.** Swans that come at him, pads that sink, a heron he stands on, gulls that dive. A glint on the water is a warning here, and so is a ring in it. White with a long neck is a danger.
- **The first sign has said it since the level was made:** "Et naturreservat midt i byen. Fuglene var her først."

## What I want to see

### 1. Østensjøvannet, whole: Swan Lake

One idea ([ADR 0112](../../adr/0112-each-level-dressed-by-one-idea.md)): **a whole ballet with only him in it, from the seats to the scenery, and the birds who live here take it home piece by piece.** The ring wakes them; it is they who do it. One or two at the first flag, and more at each, until a whole flock lifts the last piece away.
They are not angry. They are building nests, and this is good stuff.

My suggestions, one a flag. Find better ones where you can, but keep the order of a theatre, so that he who runs goes from the seats up on to the stage and out behind the scenery:

| Flag | Column | His | What the birds do, and what is there after |
|---|---|---|---|
| 1 | 29 | **The audience**: a row of plush seats along the bank, and in every seat himself in cardboard, moved to tears | each wig gets a pair of wings and goes; two mallards settle in the seats as these turn to reeds |
| 2 | 57 | **The four little swans**: four of him in tutus, arm in arm, sliding to and fro on a rail | a greylag goose with four goslings walks straight through; they go down one after the other like cards, and the goslings are where they were, in step |
| 3 | 83 | **The swan boat**, in the mist: a pedal boat with his neck, his hair and his shades | it leans, very slowly, and lies down on its side; a coot has long since moved in, and goes on with its nest |
| 4 | 103 | **The dressing room**: a mirror with lamps round it, a rail of tutus from tiny to enormous | the tutus go up into the birches one by one, and in each one sits somebody |
| 5 | 138 | **The curtain**, between two trees at the edge of the open water | a flock flies through the middle of it and takes a half on each side. **The lake opens, and there he is** |
| 6 | 188 | **Himself**, the prima ballerina, on a raft with footlights, all the way over the long crossing | two geese have got hold of the end of his tutu. It unwinds, and he goes round and round until there is only a long ribbon over the lake and him in his long johns on one toe. He bows. He goes in. A pink water lily |
| 7 | 205 | **The applause**: white gloves on sticks, clapping | they clap once more, let go of the sticks, and are gulls |
| 8 | 235 | **The scenery**: a cloth on two poles with a painted sunrise, and the sun has his face | the whole flock takes the upper edge and lifts it off, and behind it the real sun is coming up |
| rune | 251 | | **the real ballet**: two great crested grebes on the gold water, breast to breast. They have danced here every spring, long before him |

- **Himself on the raft is the heart of it.** He is seen from the curtain to the stone, for the eight seconds of the long crossing, as he is on the balcony ([ADR 0110](../../adr/0110-he-may-be-nearly-caught.md)) and at the railing at Ekeberg: small, far enough off, taking it very seriously. A jump that is far too low. A bow to nobody. He looks to see
  whether somebody is looking. He dances to the level's own music.
- **The grebes are the end of the level and must be the best thing in it.** Look up how they do it: they shake their heads at one another, dive, come up with weed in their bills, and rise breast to breast out of the water, treading. In the road the sun lays on the lake, dark against gold. It has no joke in it.
- **The nests get finer.** From the third flag on, somewhere in each stretch, there is a nest with a little of his pink in it: a few pixels, for whoever looks. The island's three gulls have some too, if it does not touch how they are read.
- **It is a theatre in a nature reserve, not a second Slottet.** The show is not about him being seen. It is about the birds not caring.
- **Use the mirror.** What stands at 0.4 gives you its picture upside down for nothing. Look at it there each time: a tutu in the water, the ribbon, the flock going over, the cloth coming off the sun.
- **Birds that take things are never taken for birds that bite.** No outline, no neon, no red. On the near layer or farther, in its haze, small. Nobody flies through the lane, or comes toward him. **Nothing of this is white with a long neck:** his swans are pink, and the only white swans are the three that mean it.
- **The lake's own signs stay its own:** no glint and no ring on the water in the lane's plane or near it, nothing that trembles like a pad, and nothing that stands in the water like the heron.
- **A sign's words** (ADR 0114): three signs, at columns 7, 60 and 84. Upright their words stand under the bar, on its side at the foot.
- **He runs on.** At the flags on land the joke is told in 50 steps. Over the crossing he may see it for longer, and there a thing can take its time.
- **Loki's poster, flamingo and sign** (`alive/invasion.ts`): keep them, or let them be the ballet's own (a poster for the evening). No new words.

### 2. The swans and the gulls have seen him

The last look but one of #465: the three swans and the three gulls on their nests are drawn as if nobody came. Order 132's `seen` (DESIGN.md, "They have seen him") as it is for the coot.

- **The swan has an opinion before it has a warning.** For three seconds he may be in its water. Let one see that it counts: it turns its head after him, draws itself up, looks away, looks again, and is more and more offended. **The hiss stays the hiss**: neck low, wings half up, and nothing before it looks like it. Whoever
  has met one swan should know at the next about how long he has. Its steps, its clock and its box are not touched.
- **When he is out of its water** it is very pleased with itself: a shake of the tail, the neck in an S again.
- **The gulls** follow him with their heads from the nest, and settle again when he has gone by. The rise before the dive is as it is.
- `render/tells.test.ts` and the census hold the tells. Every look at three sizes, glammed and natural.

### 3. Two small ones

Only when 1 and 2 are whole and very good.

- **Korketrekkeren:** where the run begins and where it ends the snow has a straight upright seam, as if cut with a ruler. Let it be a hillside.
- **Slottet, columns 132 to 135:** the crowd stands before the edges of the gap he is to jump. Move the crowd, not the gap.

**If it is too much:** part 1 whole and very good, and nothing of the others.

## The rules that cannot bend

**All of order 129's rules hold**, word for word (`129-he-has-dressed-the-city-up.md`, "The rules that cannot bend"), with the changes of orders 131, 133, 136, 137, 139 and 140 to them, and these:

- **Contrast in the lane.** Nothing falls below 25 (CIE76) that is over it today; an enemy, a hazard, a pad or the heron never, not for a moment. Coins hang at rows 14 to 18 all the way, in front of whatever you put at 0.4: measure them.
- **The rules know nothing of it.** The birds, the raft and he on it are drawing. Where he is on the raft may follow from the viking's `x` and the step; nothing is remembered.
- **Flashing** ([ADR 0098](../../adr/0098-fair-warning.md)): a flock's wings, clapping gloves and somebody who spins are three things that flash. `render/flash.test.ts` measures each piece at three sizes. A flock is few birds with slow wings and not many with quick ones, and he spins by being unwound row by row.
- **With reduced motion** nobody flies, spins or claps: his is there, then the birds sit where it was. The grebes stand breast to breast, still.
- **A frame** at most 1.0 ms more on average, measured within one page, once, at the end. The near layer is drawn twice here, once in the water: count on that.
- **No first sight over 12 ms** (ADR 0103). **The first script** at most 100 bytes gzipped more than main's 53,408.
- **Sound:** the voices there are, small. No new tune, and not a bar of the ballet's.
- The rules, the run files, the difficulty and every word are as they are. The hour, the mist and the sunrise are as they are.
- Nothing far away is placed by `him.y` ([ADR 0117](../../adr/0117-what-is-far-away-stands-still.md)).
- **It is a real nature reserve.** The birds are ones that live there: mallard, coot, greylag goose, great crested grebe, black-headed gull, heron, mute swan. They look like themselves.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0039, 0044, 0050, 0051, 0098, 0103, 0107, 0110, 0111, 0112, 0114, 0117, 0118 and 0119; DESIGN.md, "He has dressed the city up" and "They have seen him"; orders 129, 132, 137, 139 and 140 with their after.md.
- **Then the code:** `levels/ostensjovannet.ts` (`swan`, `telling`, `swanArt`, `nesterArt`, `bankTrees`, `farShore`, `sunUp`, `FALLS`, `ANSWERS`, `mist`), `levels/korketrekkerenHis.ts` and `levels/vigelandsparkenHis.ts` (`ahead`, `written`, `flies`, `sculpted`: use what is there), `levels/akerselvaHis.ts` (`cloth`, `along`), `show/balcony.ts`,
  `show/railing.ts`, `alive/dressed.ts`, `alive/wardrobe.ts`, `alive/notice.ts`, `alive/answers.ts`, `alive/falling.ts` (`mirror`). The level's own pieces go in a file of its own, `levels/ostensjovannetHis.ts`.
- **Look before you draw:** the level at every flag, both ways up, with the live camera. Then **one sketch of the whole level in a row**, all eight and the end, laid on the game's own pictures, before any piece is finished. Is it a theatre at once? Does one see that the birds do it? Is it funny without a word, and is the end beautiful? If the ballet is the wrong idea after all, say why with a
  picture, and find the right one.
- **Branch.** The lead has made `swan-lake` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 137, 139 and 140. Yours goes under `~/.cache/claude-scratch-larshansen/o141/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you trust it, and give each batch its own port and its own `TMPDIR` under `o141/`). Leave alone what stands in `/tmp`.
  - What moves is looked at as it moves: films by a camera that has followed him (`bin/film.sh`, or two side by side with `TD=<own folder> bin/film2.sh`; `bin/live.js`, `bin/strip.js`), not pictures of one step.
  - **Look at the pictures before the long run of checks.** The viking suite in three parts at once: `bin/suite.sh <name>` (about seven minutes; it says which files failed and counts that all were run). Run it once before the long measures. Measure once, at the end, on the last commit with code in it, the independent checks side by side; timings alone.

## Pictures for the hand-back

- The whole level as one long strip, upright, a frame at each flag before and after and two of the crossing. The four little swans in six. The curtain and what is behind it in four. The tutu unwinding in ten. The cloth coming off the sun in six. The grebes in eight, large. Three places on its side. One with reduced motion.
- The swan's three seconds in six pictures, and its hiss beside them.
- Name the four I should open first.

## Docs, in the same change

- ADR 0120: that it may be the place's own creatures that take his things, woken by the ring; how they are told from what can hurt him; what a level's own warnings keep for themselves. Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md`, start-here (its table too), roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o141/`: `before.md` (short), `after.md`, `aspects.md` (Q1, W2, S4, P5, S5).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk 34 of 34.
- With `&undressed`, the places identical to origin/main's but where parts 2 and 3 are: list them. The front page 28 of 28. The 51 run files and the ghosts byte-identical. Suite time at most 15 s over origin/main's.
- `tools/motion.ts` over Østensjøvannet, both ways up, on main's build and on yours (`--levels=`): of its four lists, nothing that is a fault is new.
- **The ballet:** at each flag, along the proved route, both ways up: how long his thing is seen whole before the flag, when the joke is over, and whether he on the raft is seen for at least four seconds in all. The least of these over the level comes first in the table.
- **The lane:** coins, pads, swans, gulls and the heron against what is behind them, main and yours, at every step of the route: the least of each, and every one that falls.

## Hand back

As in order 129: each part, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
