# Order 80: the score, completed

Written 11 December 2026 by the lead session, after order 79 (a theme, and the sound of places). This is the second half of the
aspect map's round B, the score (`docs/games/aspects/README.md`; ADR 0060). It builds the parts ADR 0062 left to order 80. It
also adds the duck that lets the mix reach a phone's loudness, and a sound of place in every level.

## Why

Lars, 11 December: "i like silksong for its score". Order 79 gave the game music: a theme on the line map, line 1's piece in every
level, a bed of sound for every place, and fades instead of cuts. A1 (music) went from 1 to 2.5, the lead's score while nobody has
heard it. What keeps it there:
- the bosses have no music of their own;
- line 2 borrows line 1's piece;
- the ending has none.

The mix (A3, 2 of 5, the next highest priority) is held back by one choice order 79 measured: the music sits 4 dB under, so a stomp
stands over it, and a minute of play stays at -23 to -24 LUFS on a phone, short of the handheld -18 to -16. A duck lets both be true.

Gaps: G10, what remains of it (#182); G12, the bosses' layer (#186); G67, a sound of place (#185). Order 79's issues this order closes: the duck (#220), the
noise buffer (#216), the phone's bass (#217), the silent scheduling under Game over (#221), the piece after the mound (#223).

## Before you start

- **Read first:**
  - `CLAUDE.md`, `docs/games/handbook/start-here.md` and `playbook.md`;
  - `docs/games/aspects/README.md`, and in `model.md` and `state.md` the sections A1, A2 and A3;
  - ADRs 0007, 0050 and 0052 (no real song or melody), 0055, 0061 and **0062 (the score)**;
  - order 79's hand-back: `apps/viking/tools/review/o79/after.md`, `sounds.md` and `aspects.md`;
  - `lessons.md`, the newest first;
  - then the score as built: `apps/viking/src/game/score/` (`notes.ts`, `voices.ts`, `theme.ts`, `line1.ts`, `beds.ts`), `src/heard.ts`, the kit's bus in `packages/pixelkit/src/sfx.ts`, `src/listen.ts`, and how the bosses wake and are beaten (`game/troll.ts`, `game/plough.ts`, `game/serpent.ts`, the boss slot in `game/play.ts`).
- **Branch:** `git fetch origin`; `git checkout --no-track -b the-score origin/main`. The first commit is this order, as
  `docs/games/orders/80-the-score-completed.md`. Commit as you go. Do not push, do not delete any branch.
- Everything order 79's order said under "Before you start" holds here too:
  - Bun only;
  - one heavy job at a time, with `pi-guard` watching;
  - ports 5184 to 5189;
  - your own Firefox killed by PID;
  - working files under `~/.cache/claude-scratch-larshansen/o80/`;
  - hands off `post/`, `apps/landing`, `infra/`, `.github/` and `docs/games/aspects/`;
  - ADR 0014;
  - no word of the story changes; new words in both languages.
- **What may change:** how the game sounds, and only that. Unchanged and identical:
  - levels, boxes, rules, timings, body numbers and pictures;
  - every run file;
  - the maze;
  - order 51's walk;
  - the front page's 28 pictures.
  
  Every addition is undone in one line.
- **The music is original** (ADR 0050, 0052, 0062): no real song, folk tune, hymn, film or game theme, nothing of Grieg, Hollow
  Knight or Silksong. Write music that is safe without hearing, as order 79's order set out. Render it (`hear.ts --wav`) and look at it.

## 1. Line 2's piece

Line 2 is the Viking line: Bygdøy, Vigelandsparken, Korketrekkeren, Østensjøvannet, Bjørvika and Gamlebyen, where the old city lies
under the new. Its piece is made from the same theme, so the motif returns, but it is older, stronger and further north:
- a lower drone;
- a frame drum;
- the motif in a new metre or mode (a lilt in three, or the motif turned into a call). Choose, and say why.

It must also sit at night (Gamlebyen, with the serpent) and on a sledge run (Korketrekkeren): order 79 found line 1's piece too calm
for both. One piece may carry two moods by layers that come and go, as the encore's tune drops layers. Choose, by reading the levels:
- a loop of 60 to 100 s, with no seam, by test;
- in its own chunk or the score's, never the first script.

## 2. The bosses' layer (G12)

When a boss wakes, a layer comes in over its line's piece; when it is beaten, the layer drops and the piece carries on. Use one
mechanism with three characters, each written as data:
- **the troll in Nordmarka:** heavy, slow, low drums and a stamping bass;
- **the snowplough in Gamle Oslo:** mechanical, a ticking ostinato, the engine's pulse;
- **the serpent in Gamlebyen:** deep and rolling, swells like the sea.

Each layer is drums plus an ostinato in the piece's key and tempo, starting on the next bar (not mid-bar). The motif may come back
in the layer, changed. When the boss is beaten, the layer goes on the next beat with a short fall or cymbal, and the beaten stings
(order 75, 77) still sound over it.

The bosses' own sounds (growl, rev, hiss) must stay heard over the layer: say by how much.

## 3. The ending

The theme once, resolved:
- **When:** where the game says the line is complete. With all ten runes the card says so once (`viking.crowned`); the same for line 2's VIKING at Gamlebyen's card.
- **What:** the theme's eight bars on the line map's voices, slower, ending on a full D major chord (a Picardy third), then the
  piece goes on or silence follows. Choose which by reading.
- **How often:** once, never again on later visits.

Hear it on `?listen` as well.

## 4. A duck, so the mix reaches a phone (A3)

The music and the bed dip under a loud effect and come back:
- **how:** a gain on the bus driven by the effects, a few dB, attack about 10 ms, release 150 to 300 ms; not a compressor on the
  master;
- **then:** raise the music toward its written level, so a minute of play comes near -18 to -16 LUFS on a phone (order 79's
  "Two aims, one number");
- **safe:** no peak over -1 dBFS (`hear.ts --check` with the duck in it);
- **measures:** a stomp's and a coin's margin over the music, before and after;
- **in the tool:** `hear.ts` models the duck as it models the limiter.

If the target cannot be met without the duck pumping audibly by its numbers, stop short and say where.

## 5. A sound of place in every level (G67)

One or two sounds in each level, tied to something the player can see, louder as he comes near and panned to its side:
- gulls at Langkaia;
- the T-bane in its tunnel at Stortinget;
- the river's fall at Akerselva;
- the crowd at Holmenkollen;
- a tram at Gamle Oslo;
- the ship museum's creak at Bygdøy.

Choose the rest by reading each level. Rules:
- **Sparse:** a call now and then, not a loop.
- **Bounded:** a cap on how many sound at once.
- **Stated:** their placement in each level's definition as data.
- **No meaning:** never a sound that means something the rules do: no sound that sounds like an enemy or a pickup.

## 6. Fixes order 79 found

- The kit's noise buffer: a noise part longer than 0.5 s goes silent at 0.5 s (Loki's crash is cut). Loop it or lengthen it: `hiss`
  in `sfx.ts`. Say what it changes in `--check` and the encore's tune.
- Line 1's bass below a phone's speaker: give it a harmonic a phone plays (`voices.ts`), so the bass line carries.
- Under Game over the silent music keeps scheduling: stop scheduling while the layer is at zero.
- After the mound the level's piece restarts: carry on where it was.

## Docs, in the same change

- **ADR 0062 amended:** what this order built; the duck; places' sounds. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 80.
- **`DESIGN.md`:** the sound.
- **The handbook:**
  - `for-lars.md`: the new music on `?listen`, and what to listen for at a boss and at the ending;
  - `start-here.md`'s table;
  - `roadmap.md`: "In flight" while building;
  - `lessons.md`;
  - `resources.md`.
- **`apps/viking/tools/review/o80/`:** `before.md`, `after.md`, `sounds.md`, and `aspects.md` with your scores for A1, A1.1 to A1.6, A2,
  A2.4, A3 and W2.5 against `model.md`'s rubric, with evidence. The lead moves the scores.

## Measures that must hold

- `bun test` green in all four packages, and with `REACH=classic`; tsc clean inside each app and from the root; `bun run build` clean.
- **The first script:** under 58,500 bytes (57,925 now). The music, layers and places' sounds ride in other chunks; give each chunk's growth.
- **Unchanged:**
  - the front page, 28 of 28 byte-identical, `apps/landing` untouched;
  - every run file;
  - the maze's runs and ghosts;
  - order 51's walk;
  - LEVELS.html.
- **`hear.ts --check`:** green, with new references; every change named.
- **Tests that hold the music:** order 79's, for the new pieces and layers. In addition:
  - a layer starts on a bar and stops when the boss is beaten;
  - the ending sounds once;
  - places' sounds never pass their cap;
  - the duck returns to unity.
- **Voices at once** at the busiest moment (a boss fight with its layer, a place's sound and effects): say the number, and cap it if
  it passes 24.
- **The viking suite's time:** against `origin/main` the same hour, no more than 15 s added.

## If you cannot do all of it

Order: the duck, the bosses' layer, line 2's piece, the fixes, places' sounds, the ending. Docs for what was done are never skipped.

## Hand back

As order 79's:
1. Each item: done, partly, not, and why.
2. The new music in a musician's words.
3. Measures:
   - tests, tsc, sizes per chunk;
   - the front page, run files, maze and walk;
   - loudness before and after;
   - margins;
   - voices at once;
   - suite time.
4. WAVs under `~/.cache/claude-scratch-larshansen/o80/wav/`:
   - line 2's piece;
   - each boss's layer over its piece, with the boss beaten in it;
   - the ending;
   - a minute of Langkaia, Nordmarka's fight and Gamlebyen.
5. For Lars, a short list.
6. Every undo in one line.
7. Departures, doubts, found and not fixed (one line each, with where).
8. Branch and commits; nothing of yours left running.
