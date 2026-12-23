# Order 123: the next sweep

Written 23 December 2026 by the lead session, after order 122 (lighter frames). Order 121 checked every item of the open `backlog`
issues in the code (`apps/viking/tools/review/o121/before.md`) and did nine small ones. It named about 25 more as small and safe enough
for a round like it, and left them in GitHub issue #430 as "the next sweep's list". This order does that list.

The aspect map's own gaps that a builder can close are done: every open issue labelled `aspects` waits for a person with a phone. Until
Lars has played, the most useful work is the many small things earlier rounds found and left: the ones a player meets first.

The aspects are those of the items you take: for each, the aspect its issue names, if any. T4 (robustness, bugs and QA) for the round.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/HANDOVER.md`'s sections for orders 121 and 122;
  - `apps/viking/tools/review/o121/before.md`: "In short", "The picks for item 2" and "Fit but not picked", then each picked item's
    row in its table;
  - `apps/viking/tools/review/o121/after.md`: what order 121 did and how;
  - for each item, the ADRs its issue names.
- **The issues.** Read with `gh` only: `gh issue view 430 --json body -q .body`, then each item's issue (`gh issue view N --json
  body,comments -q '.body, (.comments[]|.body)'`). Never comment on, edit, label or close an issue: the lead does that from your
  after.md. Keep each read short.
- **Branch.** The lead has made `sweep` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers **by PID**. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern: order
    122's builder killed its own shell that way (`lessons.md`). Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o123/`.
  - **Nobody on this Pi can hear.** Measure sound by rendering it offline (`tools/hear.ts`), if an item touches sound.
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - Every issue labelled `waits-for-lars`, and every item in a backlog issue that asks for Lars's ear, eye, hand or decision.
  - GitHub: read only (see above).
- **Your context is limited.** The last builders handed back at between 98,000 and 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each commit that changes code**, not only at the end.
  - Copy order 122's measures chain (`~/.cache/claude-scratch-larshansen/o122/bin/`, its `measures*.sh` and what it calls, with the
    places lists and the picture sets). **Copy its inputs too, make each step check that its input exists, and check the paths of the
    tools it calls.** Keep the run files, the front page, the walk, the 85 places' pictures, the frame time, the links, and the mix if
    an item touches sound. Start it the moment the code is final.
  - **Stop taking new items when about half your context is used.** Then finish the docs and the measures. A round that does eight
    items well and hands back cleanly is worth more than fifteen half-checked.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures and run files are deterministic.** A frame that differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:**
  - all 51 run files and the maze's ghosts stay byte-identical;
  - no timing, speed, hitbox, position or level layout changes;
  - order 78's day walk and the 85 places' pictures (order 122's sets, upright and on its side): every frame byte-identical, except
    frames an item means to change. Name each changed frame and the item.
- **Difficulty:** untouched (Lars's rule). An item that would change it is not for this order: mark it so.
- **The story's words are Lars's.** No line of the story, a sign or a boss is rewritten; a label or a page's own words may be fixed if
  an issue asks for it (both languages).
- **Every sound has a sign** (ADR 0040), and the mix's rules (ADR 0097, 0099, 0100) hold if an item touches sound.
- **The first script** does not grow by more than 300 bytes gzipped by the root build (it is 53,171; the limit is 58,500). Name any
  other chunk that grows by more than 1 kB.
- **Cost:** ADR 0063's rule, and order 122's frames (ADR 0101): the ten heaviest places upright no heavier than 35.8 ms on the Pi
  beyond the noise. Name the frame time at the ten heaviest places, before and after.
- **No privacy slips** (ADR 0014): the repo is public. No street address, nothing personal.

## 1. Check the list again

Orders 121 and 122 have landed since the triage. For each item below, check its state in the code now (a line in `before.md` each:
still open, or done since, with the file and line) before you start on it.

## 2. The items, in this order

Do them one commit each (or a few small ones of one kind together), each with a test where a test can hold it, and the viking suite
run after each. For each, in after.md: what changed, the numbers before and after if any, and whether the issue item is now fully done.

1. **Picked by order 121 and not reached:**
   - #406 item 1: a pad on the card a broken step shows (small to medium);
   - #144 item 1: a card's bar upright under 390 px. First settle the doubt order 121 left: the triage read the bar's model at 183 px
     where order 85 measured 204.3. Measure it in a picture, then mend it if it is still wrong;
   - #352 item 2: the plough's hit cough (one colour). It wants a stepped picture of the stagger at night: make one, before and after.
2. **Fit and not picked** (order 121's "Fit but not picked"; each small unless said): #363.2 (the f and j kerned, every desktop
   screen's bar; this is the round's one item that changes what a player sees on every screen), #384.6, #384.7 (the empty hearts over
   Game over on its side: if whether they are wrong is an eye's call, picture it and leave it to the lead), #395.2 to #395.5, #367.5,
   #357.1, #357.5, #338.2, #309.6, #276.2, #318.5, #318.7, #318.9, #314.3, #412.2, #412.3, #418.5, #323.2 (the arrival's glint: a new
   flourish in the first script, so last and only with room), #424.4 (unsure: say why if you leave it).
   Order them: the ones a player sees or feels first, then tools and docs; within that, the oldest first. Say the order you chose.
3. **The tools** (#430 items 2 and 3, #433 item 7):
   - `apps/viking/tools/review/` outside the tools' tsc: include it, or say in `tools/tsconfig.json` why not (38 old orders' scripts,
     never run again; excluding them with a reason is a fine answer);
   - `tools/shots.ts --dpr=2` with `--size` gives pictures at one device pixel a CSS pixel: make the flag work with `--size`, or make
     the tool say it is ignored;
   - the per-drawer timing order 122 used as a scratch patch (`~/.cache/claude-scratch-larshansen/o122/bin/lapon.py`): into
     `apps/viking/tools/` as a tool a later order can run, never in the first script or in play.

Anything larger than small goes in after.md as a proposal for a later order, with its size.

## Pictures

For each item a player sees: before and after, at the size the issue names, side by side. Look at every picture before you call an
item done.

## Docs, in the same change

- **An ADR** only where an item makes or reverses a decision. If one is needed, it is 0102.
- **The handbook:** start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  `HANDOVER.md`: a short section for order 123, as order 122's; `for-lars.md`: a short section only if there is something new to see,
  with addresses.
- **`apps/viking/tools/review/o123/`:**
  - `before.md` (item 1's check) and `after.md`;
  - `aspects.md`, with your scores for the aspects your items touch, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app and `-p tools` (review.sh's root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - order 78's day walk and the 85 places' pictures, byte-identical but for the frames named.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright, and in the system font. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 122's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** grows by at most 300 bytes.
- **Time:** suite time no more than 15 s more than origin/main's in the same hour. Draws within ADR 0063's rule; frame time named.

## If you cannot do all of it

In this order:
1. Item 1.
2. Item 2's group 1, then group 2 in the order you chose.
3. Item 2's group 3.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 1's check**, in short: how many of the list were done since, how many done now, how many left (and why).
3. **For the lead to do on GitHub:** each issue now fully done (to close), and each issue with items done (to comment on), with the
   items' numbers.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the 85 places (and the frames that changed, by item), the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o123/`, with the pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
