# Order 121: loose ends, and a lost life heard

Written 22 December 2026 by the lead session, after order 120 (each place its own song). Since order 65, the last round given to loose
ends, every round has left a GitHub issue of what it found and did not fix: 37 issues labelled `backlog` are open, from #143 to #427.
Many items in them are small, some are done by later rounds without anyone ticking them, and a few are things a player meets. Lars
asked for issues to be filed "that can later be picked up". This order picks them up.

It also does the one item of the aspect map's top buildable gap (A1, music, 3.5 of 5, priority 4.5) that order 120 left: **a lost life
heard as music** (A1.4-3, #427 item 1).

The aspects are those of the items you take. A1 and A3 for item 1; for each backlog item, the aspect its issue names, if any.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - `docs/games/HANDOVER.md`'s sections for orders 115 to 120;
  - ADRs 0062 (the score), 0097 (the mix in the player's hand), 0099 (where it happens) and 0100 (each place its own song) for item 1;
    for each backlog item, the ADRs its issue names.
- **The issues.** Read with `gh` only: `gh issue list --label backlog --state open --limit 100`, `gh issue view N`. Never comment on,
  edit, label or close an issue: the lead does that from your after.md. Keep each read short (`gh issue view N --json body -q .body`),
  and write your triage into `before.md` as you go, so a long read does not have to be repeated.
- **Then the code** each item needs, and for item 1: `apps/viking/src/game/score/heard.ts` (the dip on a lost life, the layers, the
  boss's layer that falls when it is beaten, `nextOf`), `stings.ts`, `score.test.ts`, `apps/viking/tools/hear.ts`.
- **Branch.** The lead has made `ends` from origin/main with this order as its first commit. Commit as you go on it. Do not push, and
  do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o121/`.
  - **Nobody on this Pi can hear.** Measure sound by rendering it offline (`tools/hear.ts`).
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - Every issue labelled `waits-for-lars`, and every item in a backlog issue that asks for Lars's ear, eye, hand or decision.
  - GitHub: read only (see above).
- **Your context is limited.** The last builders handed back at between 125,000 and 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each commit that changes code**, not only at the end.
  - Copy order 120's measures chain (`~/.cache/claude-scratch-larshansen/o120/bin/`, `measures120.sh` and what it calls), with its
    places lists. Start it the moment the code is final. **Copy its inputs too, make each step check that its input exists, and
    check the paths of the tools it calls.** Drop the steps this order cannot change (say which and why), and keep the run files, the
    front page, the walk, the mix and the links. Add a step for whatever your items change that the chain does not yet measure.
  - **Stop taking new backlog items when about half your context is used.** Then finish the docs and the measures. A round that does
    eight items well and hands back cleanly is worth more than fifteen half-checked.
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures and run files are deterministic.** A frame that differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:**
  - all 51 run files and the maze's ghosts stay byte-identical;
  - no timing, speed, hitbox, position or level layout changes;
  - order 78's day walk: every frame byte-identical, except frames an item means to change. Name each changed frame and the item.
- **Difficulty:** untouched (Lars's rule). An item that would change it is not for this order: mark it so.
- **The story's words are Lars's.** No line of the story, a sign or a boss is rewritten; a label or a page's own words may be fixed if
  an issue asks for it (both languages).
- **Every sound has a sign** (ADR 0040). The mix's rules (ADR 0097, 0099, 0100) hold: `hear.ts --check` passes with no new worst case
  at -1 dBFS or over; the true peak stays at -1.2 dBFS or under; a minute of play (`--minute`, order 120's runs and levels) stays within
  1 LU of order 120's numbers.
- **The first script** does not grow by more than 300 bytes gzipped by the root build (it is 53,123; the limit is 58,500). Name any
  other chunk that grows by more than 1 kB.
- **Cost:** ADR 0063's rule. A level's heaviest frame may have at most 10 % more draws than before (`?debug&perf`). Name the frame time
  at the ten heaviest places, before and after.
- **No privacy slips** (ADR 0014): the repo is public. No street address, nothing personal.

## 0. Triage the backlog

Put a table in `before.md`: every open issue labelled `backlog`, and every numbered item in it, one row each:
- **the item** in a few words, and its issue and item number;
- **its state now**, checked in the code, not taken from the issue: done since (by which order, with the file and line that shows it),
  obsolete (and why), still open;
- **if open:** its size (small: under an hour with its test; medium; large), what a player would notice (sees, hears, feels, nothing:
  tools or docs only), and whether it is for this order (yes, or why not: touches difficulty, the story's words, needs Lars, too large,
  hands off).

Then pick the items for item 2: small and safe ones first, those a player notices before tools and docs, and within that the oldest
first. Say the order you chose and why. The lead reads this table to close and comment on issues: make each row's verdict plain.

## 1. A lost life heard as music (A1.4-3, #427 item 1)

A lost life now dips the music for 1.6 s. Let it be heard as music:
- the dip lands on the piece's next beat with a short fall made from the motif or the piece's own notes, in the key of what is playing,
  as a beaten boss's layer falls;
- it never comes later than the screen's own sign of the lost life (order 115's short dark): if the next beat is too late, fall at
  once, and say how often each happens in a minute of play;
- it is quieter than the lost life's own sound and never replaces it; it obeys the duck, the voice cap and the music's volume;
- `hear.ts --check` covers it laid over the loudest moment; a test holds its place on the beat and its key;
- on `?listen`, with its words in both languages.

Read order 120's after.md first: its stems and stingers are what this joins. If item 0 or the code shows a reason not to do it, say so
and leave it.

## 2. The backlog's small items

Do the items item 0 picked, one commit each (or a few small ones of one kind together), each with a test where a test can hold it, and
the viking suite run after each. For each, in after.md: what changed, the numbers before and after if any, and whether the issue item is
now fully done.

Some to look at first, if item 0 finds them still open and small (you decide):
- the small-screen bars: #143 (the map's bar on a 360 x 640 screen), #144 (a card's bar upright under 390 px), #285 (line 2's bar on an
  800 x 360 phone on its side takes two rows);
- #205 (losing focus on a desktop pauses the game) and #200 (the line map and the mound do not pause): read ADR 0095 first;
- #237 (line 2's mood follows the level, not the sky);
- #424's items 1 to 5 and #421's, #418's and #412's open items;
- #427's items 2 to 5, where small (the river levels' sources over the voice cap; `tools/` outside the app's tsc).

Never more than one item that changes what a player sees on every screen. Anything larger than small goes in after.md as a proposal
for a later order, with its size.

## Pictures

- For item 1: the listening page with its new line, at desktop size and upright on an iPhone.
- For each item a player sees: before and after, at the size the issue names, side by side.

Look at every picture before you call an item done.

## Docs, in the same change

- **An ADR** only where an item makes or reverses a decision. Item 1 amends ADR 0100 with a note at its head (no new ADR unless the
  fall changes a rule of 0062). If an item needs a new ADR, it is 0101.
- **The handbook:** start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  `HANDOVER.md`: a short section for order 121, as order 120's; `for-lars.md`: a short section only if there is something new to see or
  hear, with addresses.
- **`apps/viking/tools/review/o121/`:**
  - `before.md` (item 0's triage) and `after.md`;
  - `aspects.md`, with your scores for the aspects your items touch, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - order 78's day walk, byte-identical but for the frames named.
- **The mix:** `hear.ts --check` passes; `--minute` within 1 LU of order 120's.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 120's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** grows by at most 300 bytes.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour. Draws stay within ADR 0063's rule, and frame time
  is named.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 2's items, in the order item 0 chose.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, in short: how many items in all, how many found done since, obsolete, done now, left open (and why).
3. **For the lead to do on GitHub:** each issue that is now fully done (to close), and each issue with items done (to comment on),
   with the items' numbers.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the mix (`--check`, `--minute`);
   - the walk (and the frames that changed, by item), the frame walk and the mirrored walk;
   - draws and frame time;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o121/`, with the pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
