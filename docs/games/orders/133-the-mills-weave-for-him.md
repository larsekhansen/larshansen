# Order 133: the mills weave for him

Written 25 December 2026 by the lead session, after order 132 (PR #464). Five levels of sixteen are dressed up in Loki's own things (orders 129 and 131). In eleven the ring still promises more than it
gives (#457, item 9). This round does two more on line 1, Akerselva and Stortinget, and **each gets one idea of its own that runs through the whole level**, not another set of hats. It serves the second
promise ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it is Oslo, and you want it back. The aspects are **Q1**, **W2**, **S4** and **P5**.

**What a player will notice:** down the river a ribbon of leopard cloth gets longer at every mill, until it is a gown as large as a factory; and under Stortinget every sign and every train says LOKI.

## What I saw

Every flag of both levels, upright (`~/.cache/claude-scratch-larshansen/o133/look/akerselva.png`, `stortinget.png`; `ekeberg.png` for a later round):

- **Akerselva has large things to hang something on, and they are all different:** a red brick mill at the picture's edge and trees (1), the fall (2), the long timber trestle on its two pairs of legs (3), a
  green bank with little on it (4), Aamodt bru's stone tower and its cables (5), a whole row of mills with chimneys behind the lane (6). Of his there is a flamingo, and one heart on a pole.
- **Stortinget's four flags look alike:** white tiles, the blue band with the station's name, the T, a framed poster with a map, lamps in a row, a green train. Of his there is nothing at all.
- The view upright is 181 to 196 art px wide in both (one step closer, ADR 0109). On its side there is more to the sides and less above.

## What I want to see

### 1. Akerselva, whole: the mills weave for him

The river was Norway's first row of factories, and what they made was cloth: spinning at Nydalen, weaving at Hjula, sailcloth further down. **Loki has put them back to work, on one thing only.** It
grows from flag to flag, down the river as he walks:

- It begins small: thread, a spool or two, a yarn that has got away. Then a ribbon. Then a cloth, leopard and pink, over the trestle, along the rail, through the bridge's cables. And by the row of mills at the end,
  the finished thing: **a gown for somebody as large as a factory**, or whatever you find that is funnier, hung on the chimneys.
- **At each flag that stretch comes undone, each in its own way:** a thread is pulled and a whole edge runs out, a loom's shuttle goes backwards, the cloth is let go and sails off. The last one is the best.
- What comes back is plain and kind: washing on a line, a sail, a cat with a ball of yarn (his yarn; the one thing of his that may stay).
- **It can be read without knowing any of this.** It is funny as a cloth that gets longer. Who knows the river's story gets a second joke.
- The river itself, the falls, the logs and the wheel are what he reads to live. No cloth in the water, in front of a fall, or on anything he stands on.

### 2. Stortinget: every train goes to Loki

- **The station has been renamed.** The band that says STORTINGET says LOKI; so does the board. The map in its frame has every line in the city bent into his profile, wig and all. The T has become a heart, or a
  pair of lips. The lamps in a row may be a dressing room's.
- **At each flag one of them turns back**, as such things do: letters flip over on a board, the map's lines spring back into the net, the T swings round on its bolt. Four flags, four different ones.
- The board that says when a train comes is something he needs (ADR 0044): its times and its warning are not touched, and never harder to read.
- The trains are carriers. If one wears something, it is nowhere near its roof, its doors or its lamps.
- **LOKI is the only word.** The signs of the story are not touched.

### 3. What orders 129 and 131 left that belongs here

- **Plain signs of their own** for both levels, not the town clock and the path's sign again.
- **No sign's words over a piece** at the moment the flag is touched (Stortinget's second flag has a sign beside it).
- `tools/links.ts` calls an address ok when he stands somewhere else than the text says (#457): your own addresses, looked at by you.

**If it is too much:** Akerselva whole and very good, and Stortinget not begun. If there is room when both are very good: nothing more. Ekeberg gets a round of its own.

## The rules that cannot bend

**All of order 129's rules hold**, word for word (`129-he-has-dressed-the-city-up.md`, "The rules that cannot bend"), with order 131's changes to them, and these:

- **At most one large piece and two small ones on an upright screen.** A cloth that runs from piece to piece counts as one, if it is one.
- **Contrast.** Nothing falls below 25 (CIE76) that is over it today. A single look may be lower for a moment as a piece passes behind; an enemy or a hazard may not. Say how many.
- **Flashing:** `src/render/flash.test.ts` takes every piece (limit 1,376 art px at 1280 x 800, and its two phone sizes). A large cloth coming off is what it is there for: write its fall so that it passes, before you polish it.
- **A frame** at most 1.0 ms more on average by day, 1.2 after dark, measured within one page, once, at the end. A cloth that moves: a few poses made ahead, not drawn row by row.
- **No first sight over 12 ms** (ADR 0103). **The first script** at most 100 bytes gzipped more.
- **The enemies see him now** (order 132, ADR 0111): nothing of his may look at the viking. It is they who do.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0044, 0050, 0051, 0054, 0058, 0098, 0103, 0106 to 0111; DESIGN.md's "He has dressed the
  city up"; orders 129 and 131 with their after.md.
- **Then the code:** `alive/dressed.ts`, `alive/wardrobe.ts`, `alive/plain.ts`, `levels/slottetHis.ts` and `levels/holmenkollenHis.ts` (a level's own pieces in a file of its own: do the same), `render/flash.test.ts`,
  `alive/dressed.test.ts`, and the two levels' own files.
- **Look before you draw:** both levels at every flag, both ways up, and what is in view there. Put the list of pieces in `before.md`, and look at a rough sketch of the whole river in one picture before you finish any part of it:
  the joke is that it grows.
- **Branch.** The lead has made `woven` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in orders 129, 131 and 132. Yours goes under `~/.cache/claude-scratch-larshansen/o133/`; `main-dist` and `runs-main` there are the live build and its run files, `bin/` the tools (look at
  each before you trust it). Every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o133/tmp`. Leave alone what stands in `/tmp`: Lars has been asked about it.
  - A still picture (`&steps=N`) is not what a player sees at a run; take strips from a camera that has followed him (`bin/live.js`).
  - **Look at the pictures before the long run of checks.** Measure once, at the end, on the last commit with code in it, the independent checks side by side; timings alone.

## Pictures for the hand-back

- Both levels, every flag just before and just after, upright, a sheet each. **The river as one long strip**, so that the cloth is seen growing.
- The last piece of Akerselva and the best of Stortinget coming off, as strips of eight frames, upright; one on its side; one with reduced motion. Name the four I should open first.

## Docs, in the same change

- ADR 0112: each level's dressing is one idea of its own (amends 0107). Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o133/`: `before.md` (short), `after.md`, `aspects.md` (Q1, W2, S4, P5).

## Measures

- `bun test` green in all four packages, with `REACH=classic` and `TYPE=system`; tsc clean inside each app and `-p tools`; the root build. The frame walk; the mirrored walk no worse (33 pass, 1 fail).
- With `&undressed`, the 85 places byte-identical to origin/main's, both ways up. The front page 28 of 28. The 51 run files and the ghosts byte-identical. Suite time at most 15 s over origin/main's.

## Hand back

As in order 129: each level, done, partly or not; the four pictures; proudest and weakest; the measures with what is not met; for Lars; undo in one line; departures and found; the branch and commits.
