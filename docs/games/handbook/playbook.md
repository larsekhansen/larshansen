# Playbook: one round, from order to live site

What the planning session does, in order. It took about two hours a round on 16 November, of
which ten minutes were the planner's.

## 1. Write the order

A file in `docs/games/orders/NN-name.md` (drafted in the scratchpad, committed by the
implementer as its first commit). The implementer knows nothing else, so the order carries
everything. The shape that worked, every time:

1. **Why**, with Lars's words quoted exactly, typos and all. Implementers follow a quote better
   than a paraphrase, and the ADR can quote it later.
2. **Before you start**: what to read (CLAUDE.md, HANDOVER, DESIGN, the ADRs by number, the
   last two orders, the files it will touch); the branch name, cut from `origin/main`; "commit
   as you go, do not push"; Bun only; the rules that stand (ADR 0003, ADR 0014); which sloppy
   run files must be byte-identical; the front page's 28 pictures; the first script's size now
   and its limit.
3. **Look first**: measure or picture the present state into `apps/viking/tools/review/oNN/`
   before changing anything. Orders without this produced claims that could not be checked.
4. **Numbered items**, each with what "done" means in a way a picture or a number can show.
5. **Docs**: which of DESIGN, HANDOVER, ADRs, LEVELS.html. The roadmap keeps only the round in flight
   and the list of what is open ("Next"); when a round is merged, its paragraphs (what it did, then
   what it left) go to the top of [`history.md`](history.md) and its suite's times into its table,
   and "Next" gains what it left and loses what it did (order 64).
6. **Measures that must hold**: tests, tsc, build, size, front page, run files, perf.
7. **Hand back**: per item done / partly / not done and why; pictures in `/tmp/shots-name/`;
   tables; "what only a person can judge, as a list for Lars"; departures, doubts, found and
   not fixed; branch and commits; "confirm no preview server or headless browser of yours is
   left running".

Say what is decided and what is the implementer's to choose "by looking". Say what must not be
stretched ("do not stretch this order to redraw every enemy; list what is left").

## 2. Launch

`Agent` with `subagent_type: general-purpose`, `model: opus`, running in the background. The
prompt names the checkout, the branch, the order file's path, and the practical notes below
(copy them; every one was learned the hard way):

- `post/` is Lars's own untracked file: do not add, commit or touch it.
- Privacy (ADR 0014). The reference games are GPL: technique and numbers only.
- Pictures: `bun tools/shots.ts [--size=390x844] [--wait=30000] <dir> <url>…` (since order 35 a waited picture is taken when the page says it has drawn; BLANK names an empty one) against a preview
  server; the debug addresses; preview ports 5184 to 5189, stopped by port; port 5180 is the
  front page gate's.
- `/tmp` is RAM. Kill hung headless Firefox after each batch; bulky working files under
  `~/.cache/claude-scratch-larshansen/oNN/`; only the hand-back pictures in `/tmp/shots-name/`.
- No `rm -rf` with shell variables (a safety check blocks it): literal paths or fresh names.
- The first script's size and the 60 kB limit.
- Run the whole viking suite only at milestones.
- Sign commits `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.
- Look at your own pictures before claiming something reads well, at 390 x 844 too.

**One implementer at a time** in the main checkout. Two at once is possible with
`isolation: "worktree"` for the second, but the Pi slows badly (load 15 to 30, the suite takes
twice as long, the deploy's tests timed out once). Do it only when the two orders touch
different files, and tell the second it will be asked to rebase.

**Adding to a running order**: `SendMessage` to the agent, first line a full sentence saying
what it is, Lars's words quoted, "add it as section 3x and do it in this branch". Four such
additions went into order 26. If the addition is large or touches what the next order will
redraw anyway, put it in the next order instead and tell Lars which.

## 3. Review the hand-back

The hand-back is a report by a model, not proof. Check it:

```bash
cd /home/lars/projects/larshansen && git status -sb && git log --oneline origin/main..HEAD
bash docs/games/handbook/scripts/review.sh oNN     # about fifteen minutes; prints as it goes
```

`review.sh` runs `tsc --noEmit` in every app and package and from the root, `bun test` in the four
packages, the root build, prints the first script's gzipped size, serves the front page on 5180,
takes the 28 pictures and compares them with the references on disk, serves the viking and maze
builds on 5184 and 5185 and opens every address in `for-lars.md` (order 59), and counts stale
browsers. It writes `~/.cache/claude-scratch-larshansen/review/oNN-check.txt` (a second argument or
`S` for another folder) and fails with a sentence if a port is in use or something is missing.
Wanted: exit 0 everywhere, 0 fail, under 60,000 bytes, "28 of 28 byte-identical", "N of N
addresses came up as named".

The mirrored pad's walk is not in the suite (about 50 s on the Pi; order 102, ADR 0084). Run it when the pad, the camera or a level's
start changes: `cd apps/viking && MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`. Known since order 102: one hole
under a far layer's foot at Korketrekkeren at 844 x 390 (`o102/after.md`); everything else passes.

Since order 71 (ADR 0059) the suite proves every level's reach and dead ends for the snappy body, the page's; **the classic body's
proofs are a check of their own**, run beside `review.sh` when a change touches the kit's physics, `play.ts`, `reach.ts` or a level
(about two minutes alone; 32 tests, all passing):

```bash
cd apps/viking && REACH=classic bun test src/levels/levels.test.ts -t "classic:"
```

The suite keeps the classic body's sloppy run files for three levels byte for byte (`src/game/runfiles.test.ts`); all seventeen are taken
as "The sloppy run files" below says.

**The sloppy run files** (seeds 201 to 260 at ±2 and ±4, every level and the encore), when an order says they must stay or be taken
again: in `apps/viking/tools/review`, for each level, `bun --no-install fresh.ts levels=<id> ks=2,4 seeds=60 first=201
out=<dir>/fs-<id>.jsonl`, then `md5sum <dir>/fs-*.jsonl` (order 59's `runs.sh` in `~/.cache/claude-scratch-larshansen/o71/bin/` does all
seventeen and the maze's runs on any checkout, about 20 minutes alone). Since order 71 (ADR 0059) there are two bodies: the tools play the
classic body unless told otherwise, and its files are order 70's, byte for byte (Langkaia `dd2406a1c3c0` ... the list in
`apps/viking/tools/review/o71/levels.md`); `FEEL=snappy` before the command plays the viking page's snappy body, whose seventeen files
are the new reference (their md5 sums in the same `levels.md`). Since order 72 the snappy body has routes of its own where the classic
ones do not fit it (`SNAPPY_OWN` in `levels/routes.ts`), and `FEEL=snappy ROUTES=snappy` before the command plays them: a third set of
seventeen files, the measure of the levels with the snappy body (`apps/viking/tools/review/o72/levels.md` has their md5 sums; the ten
levels and the encore that share a route are order 71's snappy files byte for byte). `FEEL=snappy` alone stays order 71's reference for
"the body did not change". `~/.cache/claude-scratch-larshansen/o72/bin/runs.sh <tag> <checkout> [classic|snappy] [snappy]` takes any of
the three. A change to the kit's physics, `play.ts`, `bot.ts`, a route or a level must say which of the three sets it changes. Since
order 89 (ADR 0071) the snappy body has four rules more, and both snappy sets have new md5 sums, the reference now:
`apps/viking/tools/review/o89/levels.md`. `OFF=all` before the command (or `OFF=corner,apex` for some) plays the snappy body without
them: with `FEEL=snappy OFF=all` the seventeen files are order 71's, byte for byte, which is the check that the body before them did not
change. The classic set is order 70's still. Order 89's `runs.sh` (`~/.cache/claude-scratch-larshansen/o89/bin/`) also counts where each
rule fires (`FIRE=1`, in a copy patched by `patch.py`).

Then **look at the pictures** (Read the PNGs): a frame sheet or two, one place per changed
thing at 390 x 844, anything the hand-back calls a doubt. Things found only by looking, on
16 November: a foreground mast that read as a tear in the picture; shield crops that were
empty; a boy that looked like a teddy (Lars found that one).

Read "departures, doubts, not fixed" twice. Anything that contradicts what Lars was told goes
to him in plain words (the edge forgiveness did).

## 4. Merge and deploy

```bash
git push -u origin <branch>
gh pr create --head <branch> --title "Order NN: …" --body "…"   # what, checked, not checked
gh pr merge <branch> --merge
git checkout main && git pull origin main && git branch -d <branch>
gh run watch <id> --exit-status        # about four minutes; ten when the Pi is busy
curl -s https://larshansen.dev/viking/ | grep -o 'index-[A-Za-z0-9_-]*\.js'   # must match dist
```

PR bodies end with the Claude Code line; say what was **not** checked (a real phone, motion at
speed, sound). If the deploy fails, read `gh run view <id> --log-failed`: so far the only
failure was a test hook timing out under load.

## 5. Tell Lars

Lead with what is live and its address. Then what changed, as he would see it, in plain words.
Then what did not go as said, what is not done, what he must judge. Then what is building.
No code names. He reads on a phone.

Republish the pages he looks at ([`resources.md`](resources.md)) when their pictures changed.

## 6. Housekeeping, every round

Lars, on the Pi's memory: "maybe jsut always assume from now on though so it can be cleaned if
old or stale". The Pi has 8 GB and `/tmp` is RAM.

```bash
ps -eo pid,etimes,rss,args | grep "firefox --headless" | grep -v grep   # any over a few minutes: kill
ss -ltnp | grep -E ":51[89][0-9]"                                        # preview servers left over
df -h /tmp; free -m
git worktree list; git branch --merged origin/main
```

- Every Firefox on this Pi is ours (Lars uses Falkon and foot). A screenshot takes seconds; one
  that is minutes old has hung. Kill it and remove its `/tmp/shots-*`, `/tmp/perf-*`,
  `/tmp/hand-*` profile folder.
- Move a finished round's pictures from `/tmp` to `~/.cache/claude-scratch-larshansen/`.
- Remove finished worktrees and merged local branches.
- Do not touch Falkon, foot, Home Assistant, dockerd or the actions runner.
- **Keep** `~/.cache/claude-scratch-larshansen/front-reference/` (the front page gate's references, read by `frontgate.sh`) and
  `/tmp/shots-before-jernhaugen/` and `/tmp/shots-urls.txt` until a reboot takes them.
