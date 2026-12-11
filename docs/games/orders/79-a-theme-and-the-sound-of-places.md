# Order 79: a theme, and the sound of places

Written 11 December 2026 by the lead session, after order 78 (heard and felt, PR #198). This is the first half of the aspect
map's round B, the score (`docs/games/aspects/README.md`; ADR 0060). The second half (line 2's piece, the bosses' layers, a
place sound per level, the ending) is order 80, written after this one is reviewed.

## Why

Lars, 11 December: "i like silksong for its score". The aspect map's lowest score is music: A1 Music and score, 1 of 5, weight
3, the top of the ranking. There is music in one scene of seventeen, the encore's glam tune (`game/tune.ts`, ADR 0055). Sixteen
levels, three boss fights, the line map, the cards and the ending play in silence, and nothing records a decision that they
should. The next weakest is the mix (A3, 2 of 5). A minute of play is still 8 to 12 LU under a handheld level, and order 78
measured why: the silence between sounds, which only a bed of sound fills (G47).

Gaps (in `docs/games/aspects/gaps.md`; GitHub issues with the label `aspects`):
- G10, which scenes get music, decided in an ADR (#182);
- G11, a theme (#183);
- G47, a bed of sound per place (#184);
- G13, fades instead of hard cuts (#187).

## Before you start

- **Read these first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md` and `playbook.md`;
  - `docs/games/aspects/README.md`; in `model.md` and `state.md`, the sections A1, A2 and A3;
  - ADRs 0007 (the maze is silent), 0040, 0050 and 0052 (no real song, riff or melody), 0055 (the encore's tune) and 0061 (heard and felt);
  - order 78's hand-back, `apps/viking/tools/review/o78/after.md`, `sounds.md` and `levels.md`;
  - `lessons.md`, the newest first;
  - then `game/tune.ts` and how the page plays it (`main.ts`, a level's `music`); the kit's synth `packages/pixelkit/src/sfx.ts`; `tools/hear.ts` (`--wav`, `--minute`, `--check`); `vite.config.ts` (`OWN`: which file rides in which level's chunk).
- **Branch.** `git fetch origin`, then `git checkout --no-track -b a-theme origin/main`. The first commit is this order, as `docs/games/orders/79-a-theme-and-the-sound-of-places.md`. Commit as you go. Do not push, and do not delete any branch.
- **Bun only.** Run scratch scripts with `bun --no-install`, importing by path.
- **One heavy job at a time.** A build, the suite, a browser batch or a long render runs alone, never two at once, never with a stray `&`. `~/.local/bin/pi-guard` kills the largest bun, vite or headless Firefox when the Pi has under 900 MB free, and logs it in `~/.local/state/pi-guard/blackbox.log`. Rendering music to WAV keeps only what it writes.
- **Preview ports and files.** Use ports 5184 to 5189, stopped by port. Kill your own headless Firefox by PID, and remove the `/tmp/tmp-*.xpi` files it leaves. Put working files under `~/.cache/claude-scratch-larshansen/o79/`.
- **Hands off.** Do not touch `post/`, `apps/landing`, `infra/`, `.github/` or `docs/games/aspects/`. ADR 0014 stands. No word of the story changes. New words go in both languages.
- **What may change.** How the game sounds, and only that. No level, box, rule, timing, body number or picture changes: every run file, the maze, order 51's walk and the front page's 28 pictures stay identical. Every addition is undone in one line, named in the hand-back.

## The music is original, and written for this game

- **Nothing borrowed.** No real song, hymn, folk tune, film or game theme, riff or nameable melody (ADR 0050, 0052). In particular, nothing of Grieg (the trolls make it tempting), nothing of Hollow Knight or Silksong, and nothing of a Norwegian folk tune anyone could name.
- **What it borrows is a manner.** Silksong's is a small chamber ensemble: a plucked continuo, bowed lines, a melody that returns changed. Norway's folk fiddle gives open-fifth drones, a mode that leans on a raised fourth now and then, and ornaments on long notes.
- **How it is written.** As data, the way `tune.ts` is: bars of notes in strings. It is played by the kit's own synth (oscillators and filtered noise), so it is in keeping with every other sound in the game.
- **Nobody can hear it on this Pi.** Write music that is safe without hearing:
  - stepwise melody with few leaps, in one mode;
  - consonant harmony, open fifths and thirds;
  - no two voices in the same register at once;
  - phrases of two and four bars that end where the ear expects;
  - loops that end on a chord leading back to the start;
  - nothing sounding at the loop's seam.
- **Your own listening.** Render everything to WAV (`hear.ts --wav`) and look at it: waveform, spectrogram, levels, the seam. Say in the hand-back what you checked and what only a person can hear.

## 1. Where music plays, and where silence is meant (G10): ADR 0062

Write the decision first. ADR 0062, "The score", records this plan; this order builds the parts marked **(79)**:

- **The line map** plays the theme (79).
- **Line 1's ten levels** play line 1's piece, made from the theme (79).
- **Line 2's six levels** get their own piece (order 80). Until then they play line 1's piece; say whether that sits well at Bygdøy and Vigeland, by your own reading.
- **The three bosses** get a layer over their line's piece that drops when the boss is beaten (order 80). Until then the piece plays as in any level.
- **The encore** keeps its glam tune, unchanged.
- **The maze** stays silent (ADR 0007).
- **Every level** has a bed of sound for its place (79), under the music.
- **Cards** (a level's opening card, its end card, the pause, a death): the music fades under rather than stopping (79). Choose, by reading, whether a card silences it or lowers it.
- **The ending** gets the theme once, resolved (order 80).

The ADR also records:
- the decisions of silence;
- where the theme returns;
- how loud music sits under the effects;
- that the music keeps time by the audio clock (item 4).

## 2. The theme (G11)

- **The theme.** An original theme of eight bars: a four-bar question and a four-bar answer that ends home. It should be calm, a little wistful and a little proud: a man walking his city, which is old and Norse underneath. A first motif of two bars should be recognisable alone, so it can return in the level pieces, a boss's layer and the ending. Choose the mode and key, and say why.
- **The arrangement for the line map.** Slow, about 66 to 80 beats a minute. A drone on open fifths, the melody on a soft voice, a plucked line under it. The second time round it changes: an octave higher, a counter-line, or the drone opening up.
- **The loop.** About 40 to 70 seconds, with no seam.
- **The file.** It lives in its own file (`game/score.ts` or a folder `game/score/`), as data. It rides in the line map's chunk (`levels/kartArt`) or one of its own, never in the first script.

## 3. Line 1's piece

- **The material.** The theme made into music to walk Oslo to. It is a little quicker, about 92 to 108 beats a minute, with a light pulse: a soft bass on the root and a quiet tick of noise.
- **The form.** An A section built on the motif; a B section that answers it in a new phrase; and bars where only the drone and the pulse play, so it can loop for minutes without tiring.
- **The loop.** About 60 to 100 seconds, with no seam.
- **Its level.** It sits under the effects; see item 5.
- **Where it rides.** In a chunk the ten levels load, never the first script.

## 4. The music bus, fades and time (G13)

- **A bus of its own.** Music and beds play through a gain of their own in the kit. It is opt-in, and only the viking page turns it on. The front page and the maze stay as they are.
- **No hard cuts.** Starting, stopping and changing piece ramp over about 0.3 s: a level starting, a card, a death, leaving for the map, the page hidden. The encore's tune goes through the same bus. Its schedule and layers are unchanged, and its hard stops become fades.
- **The audio clock.** The new pieces keep time by the audio clock, scheduled a little ahead, not by the game's steps. So order 78's hold (3 or 4 steps on a stomp or a hit) does not put them out of time, and its hold stays on while they play. The encore keeps its own clock; its hold rule stays as order 78 left it.
- **The pause** (order 78) holds the music where it is. On resume it carries on from there.
- **The sound button** mutes music and beds with everything else. No new switch in this order; a separate music volume is noted for later.

## 5. A bed of sound for every place (G47)

- **The bed.** A quiet bed for every level, made from filtered noise and, where it fits, a sparse tone. It loops with no seam, and fades in with the level and out with it.
- **Kinds of bed.** A handful, each level naming its own in its definition, as data:
  - the sea and wind on the quays and the fjord (Langkaia, Akershus, Rådhuset, Bygdøy, Bjørvika);
  - the hum of a city street (Stortinget, Gamle Oslo, Gamlebyen);
  - wind in trees and snow (Holmenkollen, Nordmarka, Korketrekkeren);
  - water running (Akerselva);
  - a park or a lake with an occasional bird (Slottet, Vigelandsparken, Ekeberg, Østensjøvannet).
  
  Change these by your own reading of the levels.
- **Its loudness.** A bed sits well under the music, and the music well under the effects. The order of loudness is effects, then music, then bed.
- **Its cost.** Every bed is a few nodes. Measure the voices sounding at once at the busiest moment, and keep that number small.

## 6. Loud enough, and still safe

With music and bed, a minute of play should come near the handheld range:
- about -18 to -16 LUFS as a phone plays it, on two speakers; order 78 measured -28 without either;
- no peak over -1 dBFS (`hear.ts --check`, with music and bed in its worst cases);
- an effect's peak still clearly over the music under it: say by how much, at a stomp and a coin.

Measure with `hear.ts --minute` in Langkaia, Nordmarka and Gamle Oslo, and on the line map. Write it up in `o79/sounds.md`.

## 7. A page to listen on

Lars will judge this on his phone. Add `?listen` to the viking page (loaded only then, never in the first script). It is a plain list with a play and stop button for:
- the theme;
- line 1's piece;
- each bed;
- the encore's tune;
- each piece with its bed under it.

Words in both languages. Its address goes in `docs/games/handbook/for-lars.md`, with what to listen for.

## Docs, in the same change

- ADR 0062 and its row in `docs/adr/README.md`.
- HANDOVER: a section for order 79.
- `DESIGN.md`: the sound.
- The handbook:
  - `for-lars.md`: the listening page and the questions;
  - `start-here.md`'s table;
  - `roadmap.md`: "In flight" while building;
  - `lessons.md`;
  - `resources.md`, for any new tool.
- `apps/viking/tools/review/o79/`: `before.md`, `after.md` and `sounds.md`, plus `aspects.md` with the score you would give A1, A1.1, A1.2, A1.5, A2, A2.4 and A3 against `model.md`'s rubric, with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages, and with `REACH=classic`. tsc clean inside each app and from the root. `bun run build` clean.
- **The first script** stays under 58,500 bytes (57,835 now). The music, the beds and the listening page ride in other chunks. Give each chunk's growth.
- **Unchanged:** the front page 28 of 28 byte-identical, `apps/landing` untouched; every run file; the maze's runs and ghosts; order 51's walk; LEVELS.html.
- **Sound:** `hear.ts --check` green, with new references, every change named.
- **Tests that hold the music:**
  - every note is in its piece's mode;
  - every loop is the length it says, with nothing sounding across its seam;
  - the motif is in the theme, line 1's piece and the ADR's list;
  - the bus fades rather than cuts;
  - muted, nothing is scheduled.
- **The viking suite's time** against `origin/main` the same hour: add no more than 15 s.

## If you cannot do all of it

Do it in this order: the ADR, the bus and fades, the beds, the theme on the line map, line 1's piece, the listening page. The beds alone already close half the loudness gap. Docs for what was done are never skipped.

## Hand back

1. Each item: done, partly or not, and why.
2. The theme and line 1's piece described in words a musician would use: mode, key, tempo, form, voices, register, and what the motif is. Every bed in a line.
3. The measures:
   - tests, tsc and sizes, each chunk that grew;
   - the front page, run files, maze and walk;
   - loudness before and after;
   - voices at once;
   - suite time.
4. WAVs of the theme, line 1's piece, each bed and a minute of Langkaia with everything, under `~/.cache/claude-scratch-larshansen/o79/wav/`.
5. For Lars, a short list for the listening page and a level, on a phone with sound on.
6. Every undo in one line.
7. Departures, doubts, and found and not fixed: everything you noticed anywhere, one line each, with where. The lead files them as issues.
8. The branch and commits. Confirm nothing of yours is left running.
