# Order 137: he is afraid of the dark

Written 26 December 2026 by the lead session, after order 136. Nine levels of sixteen are dressed up in Loki's own things (orders 129, 131, 133, 136). On line 1 one is left, Nordmarka, the darkest. This round does it, and then the first
level of line 2, Bygdøy, **each by one idea of its own that runs through the whole level** ([ADR 0112](../../adr/0112-each-level-dressed-by-one-idea.md)). It serves the second promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)):
it is Oslo, and you want it back. The aspects are **Q1**, **W2**, **V3** and **S4**. Before that, a small first part: two things that make it easier to see what helps him (**V4**, **S5**), and time to look at what he won at Gamle Oslo (**S4**).

**What a player will notice:** in the darkest forest in the game somebody has put up night-lights, all of them shaped like himself. The great Loki is afraid of the dark. Flag by flag they go out, and it turns out that the dark was full
of light all along. And at Bygdøy the museums have a new exhibition.

## What I saw

Every flag of both levels upright and four of each on its side, on the build that is live: `~/.cache/claude-scratch-larshansen/o137/look/nordmarka-now.png`, `bygdoy-now.png`, `side-now.png`.

- **Nordmarka is beautiful already,** and very quiet: spruces in blue rank behind rank, a blue mark on a trunk, his own cone of light. Nothing in it says that Loki has been here but a poster nobody can read in the dark. It is the one level where something that shines will be seen at once,
  and the one where it is easiest to ruin what is there.
- **Upright, the upper half is tree tops against a pale sky,** with room between them. On its side there are only trunks and the lowest boughs, and the place's own bar covers the top.
- **An enemy in the dark has a glow of its own,** red, orange or magenta, and is found by it. So is a coin by its copper, faintly, and a mark by its blue. A lamp in pink or orange at the height of an enemy would be taken for one. His are warm white, pale lime and soft violet, or hang where no enemy walks or flies.
- **Bygdøy is big plain walls:** Fram's hall in pale boards from the ground to the sky, the longship's hall in grey with the light falling in, a white museum across the water. Large empty surfaces, by day. No level has better walls to hang something on.
- **By the longship there are already ropes on posts,** as in a museum. That is where the idea comes from.

## What I want to see

### 0. First, and small

Three things, a commit each. If one of them grows, leave it and say so.

- **A coin is a coin all the way round.** A skilling turns in four pictures of ten steps each, and for a quarter of its turn it is a line one pixel wide in dark copper (`SKILLING`, `alive/things.ts`). Order 136 measured it down to 7 (CIE76)
  against what is behind it, in both its levels, with Loki's things and without. He should see every coin on his way at every moment. A thicker edge with a light in it, a shorter time on edge, a rim: try three on the darkest, the
  brownest and the brightest ground, and choose. It is still copper, still five pixels, and its box, its place and its clock's beginning are as they are. Measure every level by day and after dark before and after: how many looks are under 25, and the lowest.
- **A warning goes before a sign that only tells.** At Langkaia, by the roofs and in English, "Hop from raft to raft. The water is cold: it costs a heart" waits for "Runesnia and Verkstedet moved down to the quay" until he has jumped. Mark the signs that warn, as data in the
  level (read all 58 and list them in after.md; when in doubt it only tells). A sign that warns, and waits, may cut short one that only tells, once that one has been up as long as the table's shortest time. No word is changed. `render/read.test.ts` holds it, and DESIGN.md's "Who has the words" gets its row.
  How many signs of 232 are read to the end, before and after, with those cut short counted by themselves.
- **He gets to see the sky he won.** At Gamle Oslo the last of Loki leaves the northern lights about two seconds after the rune is taken, and half a second to a second later the result card lies over the best sky in the game (`flourish: 150`, `levels/nabolaget.ts`; pictures of the end
  step by step: `~/.cache/claude-scratch-larshansen/o136/live/end.png`). Let the whole sky stand alone for some three seconds before the card comes. Nobody is held up: a press brings the card at once, as today (`FLIGHT_BEAT`). Something small may happen in it (he looks up). The clock has stopped when he takes the rune, so no time and no
  best time changes. If the card can stand lower there, so that the sky is seen over it, better still. Say whether any other level's end is covered in the same way.

### 1. Nordmarka, whole: he is afraid of the dark

- **All the way through the forest hang night-lights,** and every one has his wig and his shades: he has not been able to walk through here without. It begins with a few, and gets worse the darker it gets. Tender as well as silly: this is the one place where he is small.
- A flag each. My suggestions; find better ones where you can, but keep the order from one small lamp to a whole camp:
  1. at the forest's edge, a string of small lamps between two spruces;
  2. a toadstool on a stump, the kind children have by the bed;
  3. at the marsh, something that floats and glows, with its likeness in the still water;
  4. at Ullevålseter every lamp he could find, stood on the porch and in every window;
  5. at Jernhaugen, a lamp that turns and throws his own shape on the mound and the trunks, waving to itself;
  6. at the clearing, his camp: a sleeping bag, an eye mask, a soft toy with shades on, all the lamps lit, and nobody there. He has gone in a hurry. He himself is not seen ([ADR 0110](../../adr/0110-he-may-be-nearly-caught.md): not a habit).
- **At each flag the lamps go out, each in its own way** (one flickers on a little, one is shy, one has to be blown out). A moment when it is quite dark. **And then the dark's own light comes up, a little more at each flag:** a glow-worm in the moss, fireflies over the bog, the pale
  north sky between the trunks, stars in the still water, eyes high up in a spruce that blink and are an owl. By the last flag the forest is the most beautiful dark in the game. That is the joke turned round: there was never anything to be afraid of.
- **What comes back may be better than what was there** (ADR 0115), but it is always the forest's own.
- **The headlamp's rule stands, and it is the level's whole idea:** under the spruces he sees what his lamp shows and nothing else. Loki's lamps light themselves, the bark they hang on and a little mist. They light no enemy, no edge, no hole, no coin and no part of the path, before the flag or after. Nor does what comes
  back. Every enemy and every edge is seen exactly as well as today, at every step of the route, both ways up. Say how you made sure.
- **The blue marks show the way,** and are this level's flags. No lamp of his is blue, and none of them stands where it could be taken for a mark, an enemy's eyes, or the hut's own window.
- **The troll's clearing is a fight.** From when it wakes nothing of this changes, and the dawn is as it is.

### 2. Bygdøy, whole: he is the exhibition

Only when part 1 is whole and very good.

- **Three museums, and all of them have the same new exhibition:** him. Everything has a rope of velvet before it and a small plate beside it. No new word: a plate has his face, or a line that is not letters.
- A flag each, seven of them, by what stands there:
  1. on the pier, a red carpet and a rope, for one who comes by boat;
  2. on the end of Fram's hall, a banner of him as high as the hall;
  3. on Fram's deck, a wax figure of him in polar furs, one hand over his shades, looking for land; what comes back is a sledge and a pair of skis;
  4. on the balsa raft's sail, his face; what comes back is the old plain sail with its red mark, as it hangs there today;
  5. inside the longship's hall, a gold bust of him behind the rope; what comes back is a wooden bucket from the grave, in its case, and it is finer than the bust;
  6. on the wall behind the prow, his portrait in a gold frame as large as a window, lit by the light that falls in;
  7. by the museum's gable, the way out through the shop: a cart with small ones of him, all alike, that nod.
- **What comes back is what the place keeps:** the real thing in its case, plain and old and better. One who knows nothing about these ships should see at the flag that something true was under the glitter.
- **The Oseberg ship is a grave.** Nothing of his is on the ship itself. The joke stands beside it, and it is he who looks small.
- What he stands on (the decks, the rafts, the oars, the gable) is as it is.

**If it is too much:** part 0 and Nordmarka, whole and very good, and Bygdøy not begun.

## The rules that cannot bend

**All of order 129's rules hold**, word for word (`129-he-has-dressed-the-city-up.md`, "The rules that cannot bend"), with the changes of orders 131, 133 and 136 to them, and these:

- **Contrast in the lane.** Nothing falls below 25 (CIE76) that is over it today; an enemy or a hazard never, not for a moment. Nordmarka in the dark is measured in the dark, with his lamp on it and beside it.
- **Flashing:** no lamp blinks quicker than three times a second, and none as a tell does. A lamp that turns does it slowly. `render/flash.test.ts` takes every piece.
- **A frame** at most 1.0 ms more on average by day, 1.2 in the forest, measured within one page, once, at the end. The forest is already the dearest place the game has: say what it costs today first.
- **No first sight over 12 ms** (ADR 0103). **The first script** at most 100 bytes gzipped more.
- The bosses, the rules, the run files, the difficulty and every word are as they are. The maze's door at Jernhaugen and the shield at the prow are seen as well as today.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0044, 0050, 0051, 0054, 0058, 0076, 0098, 0103, 0104, 0106 to 0115; DESIGN.md's "He has dressed the city up", "Light in the dark" and "Who has the words"; orders 129, 131, 133 and 136 with their after.md.
- **Then the code:** `alive/dressed.ts`, `alive/wardrobe.ts`, `alive/wig.ts`, `alive/plain.ts`; `levels/nabolagetHis.ts` and `levels/ekebergHis.ts` (a level's own pieces in a file of its own: do the same); `alive/dark.ts`, `render/night.ts` and Nordmarka's own `forestNight`, `overDark` and `lights` (what is drawn after the dark is what glows in it); `alive/things.ts`; `render/read.ts`; `render/flash.test.ts`, `alive/dressed.test.ts`.
- **Look before you draw:** both levels at every flag, both ways up, and what is in view there. Then a rough sketch of the forest at the first, the fourth and the last flag, before and after it, before you finish any part of it: is it him at once, is it kind, and is the dark that comes back beautiful? Try three and choose.
- **Branch.** The lead has made `night-lights` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 131, 133, 135 and 136. Yours goes under `~/.cache/claude-scratch-larshansen/o137/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at each before you trust it: two batches at once have shown the wrong build, so give each its own port). Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o137/tmp`. Leave alone what stands in `/tmp`.
  - A still picture (`&steps=N`) is not what a player sees at a run; take strips from a camera that has followed him (`bin/live.js`).
  - **Look at the pictures before the long run of checks.** Measure once, at the end, on the last commit with code in it, the independent checks side by side; timings alone.

## Pictures for the hand-back

- Part 0: a coin's whole turn on five grounds, before and after, large. Gamle Oslo's end, from the last flag to the card, as a strip. Langkaia's first fourteen seconds by the roofs, in English, as a strip.
- Nordmarka at every flag just before and just after, upright, on one sheet. The last flag as a strip of eight. The forest after the last flag, by itself, large.
- Bygdøy the same way. One of each level on its side; one with reduced motion. Name the four I should open first.

## Docs, in the same change

- ADR 0116: what is drawn in the dark for its own sake lights nothing he needs (adds to 0104 and 0115), and which signs may cut another short (amends 0114). Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o137/`: `before.md` (short), `after.md`, `aspects.md` (Q1, W2, V3, S4; V4 and S5 for part 0).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail).
- With `&undressed`, the 85 places identical to origin/main's but for the coins, both ways up (hide the coins, or compare with part 0's own build). The front page 28 of 28. The 51 run files and the ghosts byte-identical. Suite time at most 15 s over origin/main's.

## Hand back

As in order 129: part 0 and each level, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
