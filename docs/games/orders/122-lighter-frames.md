# Order 122: lighter frames

Written 23 December 2026 by the lead session, after order 121 (loose ends, and a lost life heard). The only thing Lars has ever
reported from his phone is lag (ADR 0036). Since order 80 the upright frame has grown heavier with every layer of depth: on the Pi,
39 ms then, 42.4 after order 90's work, and the ten heaviest places now average 48.5 ms (order 121's measures: Nordmarka's middle
71.8, its heavy frames 72.2, 56.8 and 51.6). Every recent round has held its own cost, so none has won any back. This one does.

The aspect is **T1, performance, frame pacing and loading** (3 of 5, priority 3, confidence low). Nobody can time a phone here, so
this order works on what the Pi can prove: the same pictures, drawn with less work.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/HANDOVER.md`'s sections for orders 81, 86, 90, 98, 119 and 121;
  - ADRs 0035, 0036 (drawn once and copied), 0063 (the cost rule), 0072 (light on the phone: `?perf`, the quality ladder, the
    resting screens) and 0080;
  - GitHub issues #248 (upright frames slower since order 81, with order 86's and order 90's ideas) and #314 (order 90's loose ends).
    Read them with `gh issue view N --json body,comments -q '.body, (.comments[]|.body)'`. GitHub is read only for you.
- **Then the code:**
  - `apps/viking/src/main.ts` (`openPage`, `farPass`, the frame);
  - `apps/viking/src/render/` (`night.ts`, `light.ts`, the depth layers);
  - the heaviest levels' own drawers: `levels/nordmarka.ts` first;
  - `packages/pixelkit/src/dark.ts` and `backdrop.ts` (read only; see Hands off);
  - `apps/viking/src/debug.ts` (`perf`);
  - `apps/viking/tools/glance/perf.ts`.
- **Branch.** The lead has made `light` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - **Frame times on the Pi are noisy.** Measure the same build twice to see the noise, take before and after in the same hour, and
    alternate them (before, after, before, after). Nothing else heavy may run while you time.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o122/`.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md. A faster copy of a kit function inside `apps/viking` is the simpler way, if it is small.
  - Every issue labelled `waits-for-lars`.
- **Your context is limited.** The last builders handed back at between 125,000 and 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each commit that changes code.**
  - Copy order 121's measures chain (`~/.cache/claude-scratch-larshansen/o121/bin/`, `measures121.sh` and what it calls, with
    `perf.sh`, `perfmax.py`, `perfsum.py` and its places lists in `o121/work/places-*.tsv`). **Copy its inputs too, make each step
    check that its input exists, and check the paths of the tools it calls.** Drop the steps this order cannot change (say which and
    why: the mix and the minute of music, for instance). Start it the moment the code is final.
  - **Stop starting new cuts when about half your context is used.** Then finish the docs and the measures. Three cuts proved
    identical are worth more than eight half-checked.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures and run files are deterministic.** A frame that differs, differs because of the code.

## The rules that cannot bend

- **Every picture stays the same.** This order changes how a frame is drawn, never what is drawn (but item 4, which is named):
  - a picture of every place of the 85 (order 121's lists), upright as an iPhone takes it and on its side, before and after:
    **byte-identical**, at the quality the page picks by itself (rung 0) and with the page's motion on;
  - order 78's day walk: 380 of 380 frames byte-identical, none named;
  - the frame walk (`frame.test.ts`) passes on every route, and `TYPE=system`;
  - the front page 28 of 28 byte-identical, `apps/landing` untouched.

  A cut that changes one pixel anywhere is not kept, however much it saves. Say which cuts you tried and dropped, and why.
- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical; no timing, speed, hitbox, position or
  level layout changes. Difficulty is untouched (Lars's rule).
- **No new kind of work on the phone that a phone pays more for than the Pi:** a cut that trades many small rectangles for a copy of
  a cached canvas is welcome; a cut that holds many large canvases is not. **Name every canvas you add, its size in device pixels at
  an iPhone's ratio of 3, and the total.** The extra canvases together stay under 4 megapixels upright and on its side, and each is
  made again only when what it shows changes (the view's size, the hour, the level), never every frame.
- **The first script** does not grow by more than 300 bytes gzipped by the root build (it is 53,212; the limit is 58,500). Name any
  other chunk that grows by more than 1 kB.
- **The sound** is not touched. Say so, and drop the mix's steps from the chain.
- **No privacy slips** (ADR 0014): the repo is public. No street address, nothing personal.

## 0. Where the time goes

Before any cut, measure, and write it into `before.md`:
- the frame time and the draws (rectangles, colours, images) at all 85 places upright and on its side, two passes of origin/main's
  build, so the noise is known;
- for the ten heaviest places upright and the five heaviest on its side: **where the milliseconds go, by drawer.** `?debug&perf`
  counts rectangles by caller but times only the whole frame; time each drawer (the far layers, the depth canvases, the skirt, the near
  bank, the lane, the night, the light, the air, the figures, the bar), in a build with readable names if that helps. Say how you timed
  it, and check that the parts add up to about the whole;
- which of the ideas in #248 and #314 item 4 still apply to the code as it is now, with the file and line;
- the cuts you plan, in order of milliseconds saved at the heaviest places for the least risk.

## 1. Nordmarka

Nordmarka is the heaviest level by far (72 ms at its middle upright, where most places are under 35). Make its four heaviest frames
lighter, byte-identical. Order 90 named its night (`drawDark`, in `render/night.ts` and the kit's `dark.ts`) and `mix()` called inside
column loops as the cost; item 0 says whether that is still so. **The aim: its middle under 50 ms upright on the Pi.**

## 2. The far layers and the depth canvases (#248, #314 item 4)

Then the cost every level pays upright, in the order item 0 chose. Order 86's and order 90's ideas, each only if item 0 shows it
still costs and if it stays byte-identical:
- `mix()` or any colour work inside per-column or per-row loops: work out once a frame, or once a view, what does not change in the loop;
- the far canvases: keep last frame's when what they show has not changed by a device pixel;
- the skirt painted into its layer's sheet once, the near bank once per view size;
- a smoke plume drawn as one piece a frame;
- whatever else item 0 finds.

**The aim: the ten heaviest places upright average under 40 ms on the Pi** (from 48.5), none of the 85 places heavier than before
beyond the noise you measured, and the side no worse than 18.1 ms.

## 3. The heaviest at rest

The line map, the cards and the pause already rest (order 90). Check that nothing draws at full rate where nothing moves: the station
card, the ending, the maze's own screens, the listening page. Fix it only where a screen draws every frame for nothing, with its test.

## 4. The quality ladder keeps each level's key light (#314 item 1)

Rung 1 (soft light) drops Gamle Oslo's moon, its warm sky and its reflection by night: 53 % of the picture, the level's whole mood. A
weak phone should lose the small lamp pools and glows, never the key light: the moon, the sky's gradient, the light a level is about
(`docs/games/COLOUR.md`'s plan). Make rung 1 drop only the small lights, and **picture every level by night at rung 1, before and
after,** side by side. This is the only item that changes pictures, and only at rung 1 and lower: name every frame it changes. Rung 0
stays byte-identical. Measure that rung 1 still saves time against rung 0 at the five heaviest night places.

## 5. Small, if room is left

- #314 item 3: under `?debug&steps&perf` the measuring banner and the readout overlap (`debug.ts`).
- Add the per-drawer timing from item 0 to `?debug&perf` (or to `tools/glance/perf.ts`) if it is small, so later orders can see where
  their milliseconds went. It must not run in play.

## Pictures

- Item 1 and 2: none are needed beyond the byte-identical sets, but keep one contact sheet of the ten heaviest places upright, after,
  so the lead can see what was timed.
- Item 4: every level by night at rung 1, before and after, side by side, upright and on its side.

Look at every picture you make before you call an item done.

## Docs, in the same change

- **An ADR** where a cut makes a rule later work must keep (for instance, a canvas cached per view that a later drawer must not paint
  into each frame, or how far layers decide they have not changed). It is ADR 0101. Amend ADR 0072 for item 4, with a note at its head.
- **The handbook:** start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  `HANDOVER.md`: a short section for order 122, as order 121's. `for-lars.md`: a short section only if there is something new for him
  to try on his phone, with addresses (`?perf` and the pause's "How it ran" card, at Nordmarka, are the obvious ones).
- **`apps/viking/docs/DESIGN.md`, or wherever the frame's drawers are described:** the new caches and what invalidates them.
- **`apps/viking/tools/review/o122/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your score for T1 (and any other aspect you touch), with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and `-p tools` in `apps/viking` (review.sh's root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - every place of the 85, upright and on its side, byte-identical at rung 0;
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - order 78's day walk, 380 of 380, none named.
- **The frame walk** passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 121's (33 pass, 1 fail, Korketrekkeren).
- **Frame time and draws** at all 85 places upright and on its side, before and after, alternated, two passes each: the ten heaviest
  named, the average of all 85 named, and every place that got heavier beyond the noise named with why.
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** grows by at most 300 bytes.
- **Time:** suite time no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2, its cuts in the order item 0 chose.
4. Item 4.
5. Item 3, then item 5.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, in short: where the milliseconds went at the heaviest places, before and after.
3. **Each cut:** what it does, the milliseconds it saved where, the canvases it added (size, total), what invalidates them, and the
   proof that it is byte-identical. The cuts you tried and dropped.
4. **The measures:**
   - tests, tsc and sizes;
   - the 85 places' pictures, the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - frame time and draws, before and after, with the noise;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o122/`, with the pictures to look at first.
6. **For Lars:** what only a person can judge (a phone at Nordmarka with `?perf`, and the "How it ran" card).
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
