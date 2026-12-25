# Order 131: he waves from the balcony

Written 25 December 2026 by the lead session.

Order 129 dressed up Langkaia, Akershus and Rådhuset, and every flag in all sixteen levels got the ring of daylight. **In thirteen levels the ring still promises more than it gives** (#457,
item 9). This round does the next two on line 1, and it has the best joke left: 17 May, the palace balcony, and the wrong man waving from it. It serves the second promise
([ADR 0108](../../adr/0108-what-it-should-feel-like.md)): it is Oslo, and you want it back. **What a player will notice:** Loki's things on the theatre and the University, each flag taking
them off, and Loki himself caught on the balcony. The aspects are **Q1**, **W2**, **S4** and **P5**.

## What I saw

Slottet at its five flags and up to the palace, upright and on its side (`~/.cache/claude-scratch-larshansen/o131/look/sheet.png`, from before order 130: Slottet is a fifth larger now):

- **Flags 1 to 3 have a landmark each, well in view:** the domed theatre behind Spikersuppa, the University's front with its columns, the school and the roadworks. Flags 4 and 5 stand in
  Slottsparken, with trees, the crowd and the Guard, and nothing large.
- **The palace is not in view at the last flag.** Upright it first comes in at the right edge some twelve columns further on, and the balcony (columns 227 to 232, row 12, the rune over it)
  only from the terrace. So order 128's idea, Loki far off and the ring reaching him, cannot be seen from the flag. #454 says "far off"; the place says otherwise.

## What I want to see

### 1. Slottet, whole

- **Every flag takes something of his off**, as in order 129. The dome is a head and has been waiting for a wig; the columns are legs. But choose from the pictures, not from this page.
- **Loki on the balcony, once a visit, near the end.** The viking comes along the terrace; the balcony comes into view, and there he is, behind the balustrade with the curtain at his back,
  waving to the 17 May crowd as if it had come for him. He sees who it is. A held moment. He goes in backwards behind the curtain, the wig last. When the viking gets up there the balcony is
  empty, but for one small thing of his, and the rune.
- **It is a near miss and not a meeting.** ADR 0106 says he is met once, at Langkaia. He is gone well before the viking can reach him, and he never touches the lane, the rune or a ledge.
  He has no red outline, and nobody could take him for something to stomp. No words.
- He is seen from where a player really comes: the terrace, and the cornices on the way up, upright and on its side. A player who dashes sees at least the wave and the wig going in.

### 2. Then Holmenkollen, every flag

The jump is the city's largest landmark. One large piece on it, the best you can think of, and the kit for the rest.

### 3. What order 129 left that belongs here (#457)

- **The ordinary signs are alike** (a town clock, a path's sign). Give these two levels their own.
- **A sign's words may not lie over a piece** at the moment the flag is touched, as at Langkaia's tower.

If it is too much: Slottet whole and very good, and Holmenkollen not begun.

## The rules that cannot bend

**All of order 129's rules hold**, word for word (`129-he-has-dressed-the-city-up.md`, "The rules that cannot bend"), with these changes:

- **Contrast.** Nothing falls below 25 (CIE76) that is over it today. A single look may be lower than today for a moment as a piece passes behind; an enemy or a hazard may not. Say how many.
- **A frame** at most 1.0 ms more on average by day, 1.2 by night, measured within one page (`o129/bin/ab.sh`), once, at the end.
- **The view** upright is 181 to 196 art px wide in Slottet, which is one step closer since order 130 (ADR 0109), and 217 to 235 in Holmenkollen. Every piece is looked at in its own level's
  view, on a screen with the browser's bars up too (390 x 664), and on a phone on its side. `game/closer.test.ts` must stay green.
- **Reduced motion:** he stands and waves, and fades with the curtain already drawn; nothing slides.
- **Levels' rules unchanged:** the 51 run files and the maze's ghosts byte-identical. He is a picture; the rune is where it is.

## Before you start

- **Read first:** `CLAUDE.md`; `docs/games/handbook/start-here.md`, `playbook.md`, `lessons.md` (newest first); ADRs 0014, 0050, 0051, 0054, 0058, 0098, 0103, 0106, 0107, 0108, 0109; DESIGN.md's
  "He has dressed the city up"; order 129 and its after.md.
- **Then the code:** `alive/dressed.ts`, `alive/wardrobe.ts`, `alive/plain.ts`, `alive/wig.ts`, `alive/quay.ts`, `show/loki.ts`, and Slottet's own file.
- **Branch.** The lead has made `balcony` from origin/main with this order as its first commit. Commit as you go. Do not push.
- **How to work, hands off, and context:** as in order 129. Yours goes under `~/.cache/claude-scratch-larshansen/o131/`; `main-dist` and `runs-main` there are the live build and its run files,
  and `bin/` has serve, stop, shoot, live, contrast and ab. Three things from the last rounds:
  - **Run every browser batch with `TMPDIR=~/.cache/claude-scratch-larshansen/o131/tmp`** (it is made). `/tmp` is RAM, and what browsers leave behind there has filled it more than once. Leave alone what
    stands in `/tmp` already: Lars has been asked about it.
  - **A still picture (`&auto&steps=N`) is not what a player sees at a run:** the camera is put on him at once and stands too far ahead. Take the strips from a camera that has followed him (`bin/live.js`).
  - **Look at the pictures before the long run of checks**, not after it. If something must change afterwards, every check that it touches is run again.

## Pictures for the hand-back

- Both levels, every flag just before and just after, upright. The large pieces coming off as strips.
- **Loki on the balcony as a strip of ten frames**, upright and on its side, and once with reduced motion. Name the four I should open first.

## Docs, in the same change

- ADR 0110: he may be nearly caught (amends 0106). Its row in `docs/adr/README.md`.
- DESIGN.md, `HANDOVER.md`, start-here, roadmap, lessons, and `for-lars.md` with addresses and at most two questions.
- `apps/viking/tools/review/o131/`: `before.md` (short), `after.md`, `aspects.md`.

## Measures, and the hand-back

As in order 129, against the build that is live when you start.
