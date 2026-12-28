# Order 142: the statue in the harbour

Written 28 December 2026 by the lead session, after order 141. Fourteen levels of sixteen are dressed up in Loki's own things (orders 129, 131, 133, 136, 137, 139, 140, 141); two are left (#457). This round does Bjørvika, and gives its four riveters the moments the other enemies got in order 132 (#465).
It serves the second promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it is Oslo and you want it back. The aspects are **Q1**, **W2**, **S4** and **P5** for part 1, **P5** and **S5** for part 2, and **T1** for part 3.

**What a player will notice:** Loki is having himself raised in the harbour, as large as the Statue of Liberty. Its parts lie all over the building site: a boot as high as a house, a hand, a head on a crane. At every flag one of them turns out to be something the site was missing, and far out against the sun the statue gets one piece smaller.

## What I saw

The whole level upright, every ninetieth step, and on its side every 240th: `~/.cache/claude-scratch-larshansen/o142/look/bj-up1.png`, `bj-up2.png`, `bj-side.png`.

- **It has the finest sky in the game, and nothing stands in it.** A low sun in its rings, wine-red to peach, cloud streaks lit from below. Upright that is two hundred pixels of evening over his head, from the first step to the last, with a crane's jib across it now and then. It is a backdrop that waits for a silhouette.
- **It is the one level that climbs.** From the quay (row 26) by the hoist to the open floor (18), the upper slab (14), the roof (10) and up the crane to the rune.
- **The things are already hanging things:** jibs, cables, hooks, a hoist, a catwalk on two cables. A large object on a cable needs no explanation here.
- **Of Loki's there is almost nothing:** a sign, a poster and a ball on a cable.
- **The long traverse (columns 232 to 255)** is three hooks he waits on, over open water: eight seconds and more with the sun, and nothing else to look at.
- **What means something here:** a block striped yellow and black is a hook he may stand on, a yellow line is an edge, red high up is a riveter, sparks fall on a beat, dust along the floor is a gust on its way.

## What I want to see

### 1. Bjørvika, whole: the statue in the harbour

One idea ([ADR 0112](../../adr/0112-each-level-dressed-by-one-idea.md)): **the Statue of Liberty is being raised in Oslo's harbour, it is him, and it has come in parts.** There are photographs of the real one like that, and they are the pictures to have in mind: the head on the ground in a park in Paris in 1878, larger than the people round it; the arm with
the torch by itself in New York in 1876, with visitors on its balcony; the foot in a yard among planks. Look them up before you draw.

**Two places at once.** Far out on the fjord, before the sun, the statue itself stands in its scaffold. What is set right here at a flag is gone there too. At the quay it is all of him, arm raised. At the roof it is a pair of boots and a robe. At the end there is only the sun on the water. Nobody needs to see it the first time; whoever looks up sees the evening get
emptier, and better.

My suggestions, one a flag. **What it turns into has its shape:** he should think for half a second that it was that all the time. Find better ones where you can.

| Flag | Column | His part, on the site | What the site was missing |
|---|---|---|---|
| 1 | 20, the quay | **The foot:** a platform boot as high as a house, on a low loader; the crew's ladder against it | it tips its toe up and is a tipper lorry with a load of gravel |
| 2 | 40, the open floor | **The hand,** palm up, with painted nails | the fingers close, and it is a digger's grab. It takes a mouthful of rubble |
| 3 | 70 | **The robe,** in enormous folds over a scaffold, leopard inside | the folds let go one bay at a time, and are the scaffold's own netting with the wind in it |
| 4 | 93, the upper slab | **The tablet** under the arm is a mirror, of course, on two cables | it turns a little, and is a pane of glass on its way up. For a moment the whole evening is in it |
| 5 | 138, the third tower | **The shades,** on trestles | two cable drums. They roll a little way and stop |
| 6 | 170 | **The crown,** its spikes pointing every way | the spikes drop out one after the other and are a bundle of reinforcing bars, tied with wire |
| 7 | 213, the roof | **The wig:** the largest heap of hair in the north | it rolls itself out over the roof, and is a garden up there, with grass in the wind and two beehives (there are such roofs in this town) |
| 8 | 231, the girder's end | **The arm with the torch,** and the torch is a hair dryer | a floodlight mast. It comes on, flickers, and stays on |
| the traverse | 232 to 255 | **He is there himself.** On a pallet under a crane, far enough off, he stands model for it all: arm up, dryer in hand, chin raised. He has stood there since morning. The arm sinks. He looks whether anybody saw it, and up it goes | |
| 9 | 259, the top crane | **The head,** on the crane's hook, larger than the hut, looking very noble | the hook sets it down behind the roof with a small bump, and comes up again with what was round its brow: a wreath |
| rune | 265 | | **The topping-out wreath** (*kransen*) on the crane against the last of the sun. When the highest beam is up a wreath is hoisted and the crew gets a meal. Four of them sit on a beam with their legs over the edge and share a thermos. Out where the statue stood a ferry goes by with its lights on, and in the town behind the windows come on, a row at a time. No joke in it |

- **He himself on the pallet is the heart of it.** He is seen for the whole traverse, as he is on the balcony ([ADR 0110](../../adr/0110-he-may-be-nearly-caught.md)), at the railing and on the raft: small, far enough off, taking it very seriously. How does he leave? He notices who is standing on the hook. He keeps the pose, and is hoisted away in it, as stiff as a
  statue. Or something better.
- **The end must be the best picture in the level,** and it is quiet. The sun is there already. The crew, the wreath, the ferry, the windows.
- **It must read as the Statue of Liberty at once,** as a silhouette of forty pixels: crown, raised arm, robe. If the first sketch does not, that is the first thing to mend. And as him at the second look: hair, shades, platform boots.
- **The far statue** needs a share of the camera so small that it stays in the picture from the quay to the roof, both ways up (the level is 4,352 px long; at 0.12 it would be gone after a third). Before the sun or beside it, whichever is finer. Nothing far away is placed by `him.y` ([ADR 0117](../../adr/0117-what-is-far-away-stands-still.md)): it follows the ring and the camera, no more.
- **Large.** The joke is in the size. A part that is as high as he is is a prop; one that goes out of the picture is a statue. The sky has room for it upright, and there is less of it on its side: look at both before you decide where each stands.
- **Nothing of it is taken for something he can use, or must fear.** Nothing striped yellow and black. No block at the height of a hook, nothing flat with a lit edge at the height of a floor, no cable that ends where his own hooks go. No sparks, no dust along a floor, and nothing red high up.
- **A sign's words** (ADR 0114): three signs, at columns 7, 31 and 91. Upright their words stand under the bar, on its side at the foot.
- **He runs on.** At the flags the joke is told in 50 steps. Over the traverse he waits, and there a thing can take its time.
- **The site's own people** (`crewKit`, the welder, the forklifts): they go on working. If one of them has a look at the boot and shakes his head, so much the better.
- **Loki's poster, sign and ball** (`alive/invasion.ts`): keep them, or let them be the statue's own. No new words.

### 2. The riveters have seen him

The four of them (columns 193, 196, 226, 229) are the last on this level who are drawn as if nobody came (#465). Order 132's `seen` (DESIGN.md, "They have seen him"), as it is for the others who throw.

- They stand still and throw on a beat, one after the other, and he has a shield for the first time in earnest. **What a player needs is the beat.** Let one see which of the two is next: one weighs the bolt in his hand, the other digs in his bag.
- When a bolt goes past or is stopped by the shield, they have an opinion. When he is under them or past them, they look after him.
- **The raised arm stays the raised arm** (`windup`), and nothing before it looks like it. Their steps, their clock and their box are not touched. `render/tells.test.ts` and the census hold the tells. Every look at three sizes, glammed and natural.

### 3. The lake's last minute (#492)

Only when 1 and 2 are whole and very good. Order 141's end at Østensjøvannet is the finest moment in the game, and two things are in its way:

- **The morning's glow** at step 2,104 is made in one frame of 14 to 22 ms, right before it. No frame there over 12.
- **With reduced motion the sun is not in the upright picture at the rune.** Let it be.

**If it is too much:** part 1 whole and very good, and nothing of the others.

## The rules that cannot bend

**All of order 129's rules hold**, word for word (`129-he-has-dressed-the-city-up.md`, "The rules that cannot bend"), with the changes of orders 131, 133, 136, 137, 139, 140 and 141 to them, and these:

- **Contrast in the lane.** Nothing falls below 25 (CIE76) that is over it today; an enemy, a hazard, a hook or a sheet never, not for a moment. The coins here are bronze on a peach sky: measure them wherever something of his is behind them.
- **The rules know nothing of it.** The parts, the far statue and he on the pallet are drawing. What is gone at a flag follows from `since`, as everywhere; nothing is remembered.
- **Flashing** ([ADR 0098](../../adr/0098-fair-warning.md)): large things that change at once are what flashes. A tipping boot, a robe that falls and a floodlight that flickers are each measured at three sizes in `render/flash.test.ts`. The floodlight comes on at most three times in a second, and small.
- **With reduced motion** nothing tips, rolls or falls: his is there, then the site's own. He holds the pose. The wreath hangs still, and the windows are lit.
- **A frame** at most 1.0 ms more on average, measured within one page, once, at the end. The sky here is dear already; the far statue is made once for each of its stages and copied.
- **No first sight over 12 ms** (ADR 0103): large pictures are made in parts, ahead. **The first script** at most 100 bytes gzipped more than main's 53,410.
- **Sound:** the voices there are, small. No new tune.
- The rules, the run files, the difficulty and every word are as they are. The hour and the light are as they are.
- **It is a real place.** The Opera, the museum and the row of slim towers are left as they are, and nobody's name or trade mark is on anything.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0039, 0044, 0050, 0051, 0098, 0103, 0107, 0110, 0111, 0112, 0114, 0117, 0119 and 0120; DESIGN.md, "He has dressed the city up" and "They have seen him"; orders 129, 131, 132, 140 and 141 with their after.md.
- **Then the code:** `levels/bjorvika.ts` (`far`, `mid`, `near`, `crane`, `lattice`, `hookArt`, `crewKit`, `hut`, `cab`, `riveter`, `CRANES`, `FALLS`), `levels/ostensjovannetHis.ts` (`soon`, `marks`, `ahead`, himself on the raft: use what is there), `levels/korketrekkerenHis.ts`, `show/balcony.ts`, `show/railing.ts`, `alive/dressed.ts`,
  `alive/wardrobe.ts`, `alive/notice.ts`, `alive/upright.ts` (the sky). The level's own pieces go in a file of its own, `levels/bjorvikaHis.ts`.
- **Look before you draw:** the level at every flag, both ways up, with the live camera. Then **one sketch of the whole level in a row**, all nine flags and the end, laid on the game's own pictures, before any piece is finished. Is it the Statue of Liberty at once? Is it him? Does each part look like what it becomes? Is it large enough to be funny, and is the end quiet?
  If the statue is the wrong idea after all, say why with a picture, and find the right one.
- **Branch.** The lead has made `harbour-statue` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 137, 139, 140 and 141. Yours goes under `~/.cache/claude-scratch-larshansen/o142/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you trust it, and give each batch its own port and its own `TMPDIR` under `o142/`). Leave alone what stands in `/tmp`.
  - What moves is looked at as it moves: films by a camera that has followed him (`bin/film.sh`, or two side by side with `TD=<own folder> bin/film2.sh`; `bin/live.js`, `bin/strip.js`), not pictures of one step.
  - **Look at the pictures before the long run of checks.** The viking suite in three parts at once: `bin/suite.sh <name>` (about eight minutes; it says which files failed and counts that all were run). Run it once before the long measures. Measure once, at the end, on the last commit with code in it, the independent checks side by side; timings alone.
  - **When a check says something is wrong, find out what its numbers mean** before you pass them on. Order 141's hand-back said "twenty pixels of a colour"; they were a place and a size, and the fault was in the check.

## Pictures for the hand-back

- The whole level as one long strip, upright, a frame at each flag before and after and two of the traverse. The far statue at each of its stages in one row. The boot in six. The mirror that becomes a window in four. Himself on the pallet in eight, and how he leaves. The head and the wreath in six. The end, large. Three places on its side. One with reduced motion.
- The two riveters through one whole beat in six pictures.
- Name the four I should open first.

## Docs, in the same change

- ADR 0121: that one flag may set something right in two places at once, here and far off; what the far one may follow; how large things on cables are told from the ones he rides. Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md` (its section after order 141's, not at the foot of the file), start-here (its table too), roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o142/`: `before.md` (short), `after.md`, `aspects.md` (Q1, W2, S4, P5, S5, T1).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk 34 of 34 (`MIRROR=1`, playbook.md). It sees rectangles and straight-edged outlines; curves count as nothing there.
- With `&undressed`, the places identical to origin/main's but where parts 2 and 3 are: list them. The front page 28 of 28. The 51 run files and the ghosts byte-identical. Suite time at most 15 s over origin/main's.
- `tools/motion.ts` over Bjørvika, both ways up, on main's build and on yours (`--levels=`): of its four lists, nothing that is a fault is new.
- **The statue:** at each flag, along the proved route, both ways up: how long his part is seen (whole, or as much as fits) before the flag, when the joke is over, whether the far statue is in the picture then, and for how long he on the pallet is seen in all. The least of these over the level comes first in the table.
- **The lane:** coins, hooks, sheets, rebar, the riveters and their bolts against what is behind them, main and yours, at every step of the route: the least of each, and every one that falls.

## Hand back

As in order 129: each part, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
