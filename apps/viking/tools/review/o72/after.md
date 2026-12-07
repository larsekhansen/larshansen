# Order 72: snappy, the rest. What was done, and the measures

Branch `snappy-rest`, cut from origin/main at 209381a (order 71 merged). Lars's relayed words of 7 December: "tighten up controls and
movement to it feels more snappy ... super snappy and responsive and fast". Order 71 gave him the snappy body; this order did what was
still inside those words and needed no decision of his. No number of either body, none of ADR 0059's three rules for the world's flights,
no level, no rule of play and no word changed. Nobody can feel or hear anything on the Pi: every claim below is a count or a measure.

## First, a finding: one ask of the classic scripted route the snappy body is not held to

The levels test holds a classic scripted clear to at least forty seconds (Gamle Oslo eighty): the order's measure of a level as it was
built. With the snappy body Østensjøvannet clears in 38.4 s and Gamle Oslo in 60.4 s. No route was slowed to meet it and the levels were
left alone; the snappy test holds those two at 37 and 58 s (`SNAPPY_FLOOR` in `levels/levels.test.ts`) so a change shows. Every other ask
(clears, the rune, every flag in turn, no fall, no heart lost, the feather's way to the bracteate) is held for every level and the encore
with the snappy body; `SNAPPY_ROUTES` and `SNAPPY_GOLD` are empty. It is in `retune.md` for Lars.

## 1. The game's own players learn the snappy body: done

`levels.md`. Six levels have a snappy route of their own beside the classic one (Rådhuset, Holmenkollen, Akerselva and Gamlebyen, which
order 71 had named; Stortinget and Ekeberg, and more of Holmenkollen and Akerselva, where the sloppy player went off the classic plans two
to five times as often with the snappy body as with the classic one); the other ten and the encore share. The classic routes are as they
were (two were rewritten as functions of a number, Ekeberg's crossing on the sheep and Akerselva's last dash, with the classic numbers:
the classic run files byte for byte prove it). The sloppy players on each body's own routes, a level a row, with the places the difference
comes from: `levels.md`, section 2 (snappy 1,855 of 2,040 clear, 1.10 hearts a run; classic 1,808, 0.91). The three sets of run files and
how to take them: `levels.md` section 3 and the playbook.

## 2. What answers him keeps his pace: done

`answers.md`: every answer with its clock and whether it kept the snappy body's pace. Mended: footsteps by his stride with either body
(the classic body at a full run on the very steps it had them); with the snappy body a landing heard and its dust from the same drop as
the classic body's (10 px against 12; it was 7), the dash's streak (10-step marks) and rush (`quickDash`, 0.112 s) in its eight steps, and
a puff of three specks of dust at his heel on the step he turns at a run (none with reduced motion); the stripe of a lift or a train about
to leave asked of its timetable, as the ding-dong is (both bodies: drawing). The camera's worst case (a turn right after a dash, upright at
360 x 640): he never comes nearer than 6.4 tiles to the screen's edge ahead (the classic body 6.1), so nothing was mended there. The run's
frames, the landing's squash, the top of a jump, the turn's facing: each begins on the step of the key or the landing and none outlasts its
motion (`answers.md` has the steps). No word, level or rule changed.

## 3. His hand, measured: done

`hand.md`: every path from a key, a finger or a press to the body's first changed number, a row each, with a test each
(`game/hand.test.ts`). Mended in the viking page alone: a direction tapped and let go between two steps counts for the next step
(`handIntent`; the kit's `intentFrom`, the front page's, unchanged), with a test that fails without it; a jump pressed in the last steps of
a door's wait is taken on his first step in the next scene, the snappy body only, as its buffer would take it (the keeper; it changed no run
file: the players never meet a door's walk). A respawn holds nothing, so it needed nothing. Nothing in the page's listeners makes the
browser wait (no click where a pointer down would do, `touch-action` everywhere it should be, no passive listener that should prevent a
default, no double-tap zoom on the pad or a button).

## 4. For Lars, when he has played: done

`retune.md`, 62 lines: where it stands, and four ways (nothing; the world's flights by K; carriers, enemies and timed things by K for the
snappy body; only the places much easier), each with its cost in rounds and what it does to the classic body. No recommendation built.
`handbook/for-lars.md`: one line under its first item (518 lines, 517 before).

## Docs

ADR 0059 amended (and its row in the index); HANDOVER (order 72's section, the change guide's line on routes); the handbook (start-here's
row and state, the roadmap's status, "In flight" and line 3, the playbook's run files, lessons, resources); the review README; `o72/`.
"Next" in the roadmap had no line this order closes. LEVELS.html and the figures: "Measures".

## Measures

(filled below)
