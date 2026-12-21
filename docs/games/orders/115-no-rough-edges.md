# Order 115: no rough edges

Written 21 December 2026 by the lead session, after order 114 (every place finished). This order takes the small rough edges that
earlier rounds found in their own work and left in the backlog. Each is small, and each is the kind of thing a player notices without
being able to name it:
- **#266, the moments' rough edges** (order 83):
  1. a lost life's beat cut short by a press is a hard cut to the flag, with no dark between;
  2. the red "!" over a boss stands frozen through its held entrance;
  3. on its side, through the troll's plate, its boulder sits right at the view's edge;
  4. upright, after the plough is shown at its entrance, the camera has not quite settled back on him when the hold ends.
- **#286, the bar's small rough edges** (order 85):
  1. a count's tick swells the skilling or the gold over the lives' digit;
  2. over a card upright, the site's links answer a press on only 84 to 85 % of their targets;
  3. the empty rune's faint glyph is 2.1 to 1 on its well;
  4. on a phone's map a screen reader no longer finds the site's links in the folded bar.
- **#168:** the track rat's tell, its warning before it moves, is small and hard to see (order 76).
- **#164:** the diving salmon's outline shows up to 2 px under the water line (order 77).
- **#145:** upright during a level, the run's row break leaves two 6 px gaps (order 62).

Silksong has no rough edges a player can catch. Vikingfjorden's big pieces are done: the pause, the settings, the moments, the bar and
the art. What is left between them is what this order is for. The aspects are P5 (feedback and juice), I1 (HUD, text and legibility),
P6 (camera and framing), P4 (enemies, the tell) and V6 (animation and effects).

Read each issue in full before you start on it: what it says is the measure of done. Some may already have been mended by a later round;
**item 0 finds out first**, and nothing is changed that is already right.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - P4, P5, P6, I1 and V6 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0039 (the role code), 0061 (the hold), 0065 (the moments), 0067 (the bar and the pause), 0077 (the arenas framed), 0080 (the
    first script's limit), 0014 (privacy);
  - the after.md of the orders each issue names (`apps/viking/tools/review/o62/`, `o76/`, `o77/`, `o83/`, `o85/`);
  - issues #266, #286, #168, #164 and #145.
- **Then the code:**
  - `alive/moments.ts`, `alive/arena.ts`, `render/feel.ts` (the "!" over a boss, `ticked`), `styles.css` (the bar);
  - `render/tells.ts` and `render/tells.test.ts` (the tells), the track rat's level and look;
  - the salmon's drawing and the water's top;
  - `tools/words.ts` (the census of words and targets), `tools/shots.ts`.
- **Branch.** The lead has made `edges` from origin/main with this order as its first commit. Commit as you go on it. Do not push,
  and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o115/`.
  - Take pictures as a phone shows them (`tools/shots.ts --phone=iphone|android|pixel`, each with `-side`), and at desktop size
    (1280 x 800). Use 4x crops for anything small (a tell, the salmon's edge, a digit in the bar).
  - **Never request a file of the live site that does not exist yet.** Cloudflare then keeps the site's HTML under that name for about
    two hours (order 110's lesson).
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's. You may change how the game's bar folds them and how a
    screen reader reaches them (#286 item 4), not what they are or where they lead.
- **Your context is limited.** The last builders handed back near 100,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 114's measures chain (`~/.cache/claude-scratch-larshansen/o114/bin/measures114.sh`) and start it the moment the code
    is final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it calls** (order
    114 forgot `cmpfront.py`).
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.
- **Pictures are deterministic.** Order 51's walk of the same code is byte-identical from one session to the next. A frame that
  differs, differs because of the code.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts stay byte-identical. No timing, hitbox, speed or tell's
  length changes. A tell may become easier to see; it may not start sooner or last longer. Difficulty is untouched (Lars's rule).
- **The camera is not a rule.** If a change to the camera (#266 items 3 and 4) moves what the game does in any way (an enemy that wakes
  when in view, a check that reads the camera), stop, say so, and leave it.
- **The role code holds** (ADR 0039). A tell stays in its role's colour. The colour tests may not be loosened.
- **Reduced motion is honoured.** Anything new that moves or flashes is still, or not drawn, with reduced motion.
- **Keys, touch, a pad and a screen reader** keep everything they have today. #286 item 4 is a gain for the screen reader only.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,458 now by the root build: 42 bytes of room. Put new code in
  feel's chunk or later. If the bar's styles or the bar's own code are in the first script and must change, move something out first
  (ADR 0080) and say what.
- **The front page:** 28 of 28 identical, `apps/landing` untouched, its sounds the same.

## 0. Measure what is still rough

For each issue and each item in it, reproduce it in today's build and picture it (4x where small). Say whether it still holds, partly
holds, or is already mended. Put it in `before.md` as a table: one row per item, its picture, your verdict. The lead closes what is
mended.

## 1. The moments (#266)

- **A lost life cut short:** a press that cuts the beat short goes to the flag through a short dark, as the full beat does, not by a
  hard cut. Its length is the beat's own dark, or less; the press still cuts the wait.
- **The "!" over a boss** moves or stands as the rest of the held entrance does. Choose what reads best (held with the world, or a
  slow pulse), and say why. Still with reduced motion.
- **The troll's boulder on its side:** its drawing inside the view through the troll's plate.
- **The plough upright:** the camera settled back on him when the hold ends, without the hold growing longer.

## 2. The bar (#286)

- **A count's tick** never reaches over the lives' digit at its largest.
- **The site's links over a card upright** answer a press on all of their targets, or say why not.
- **The empty rune's glyph** at least 3 to 1 on its well (WCAG's rule for a part of the interface), still plainly empty beside a
  rune that is taken.
- **On a phone's map,** a screen reader finds the site's links: a skip link, or the folded bar named and reachable. Test it with the
  accessibility tree in headless Firefox, as earlier orders did.

## 3. The track rat's tell (#168)

Make its warning before it moves as plain as the other tells (`render/tells.test.ts` measures them): size, contrast or a shape, at
phone size, in its role's colour. Its timing does not change. Picture it beside two other tells at 4x, before and after.

## 4. The salmon and the row break (#164, #145)

- Nothing of the diving salmon is drawn under the water's top, its outline included.
- Upright during a level, the run's row break leaves no gaps, or say why a gap is right.

## Pictures

- before.md: item 0's pictures.
- after.md: each item before and after side by side, at the size where it showed, 4x where small; both languages wherever a word
  shows.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0097** (no rough edges), only if a rule changes: what it amends (0065, 0067 or 0077). If nothing is a rule, no ADR: say so in
  after.md.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: a short section with an address for each thing to look at.
- **`apps/viking/tools/review/o115/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your scores for the aspects touched, with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - a test for each item where a test can hold it (the tick's reach, the rune's contrast, the tell's size or contrast, the salmon's
    lowest row, the cut's dark);
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - the front page (28 of 28 identical, `apps/landing` untouched) and its sounds;
  - `hear.ts --check`.
- **Order 51's walk:** say how many frames change, and look at the ones that changed most.
- **The frame walk** (`frame.test.ts`) passes on every route, on its side and upright. The mirrored walk
  (`MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`) is no worse than order 114's (33 pass, 1 fail, Korketrekkeren).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1.
3. Item 3.
4. Item 2.
5. Item 4.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **Item 0's table**, with each issue item's verdict: still held, partly, or already mended.
3. **What each got,** with the paths of the before and after crops. Say where a rule stopped you.
4. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk, the frame walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
5. **Files** under `~/.cache/claude-scratch-larshansen/o115/`, with the three pictures to look at first.
6. **For Lars:** what only a person can judge.
7. **Undo:** every change in one line.
8. **Departures, doubts, and found and not fixed:** one line each, with where.
9. **The branch and commits.** Say what of yours is still running, if anything.
