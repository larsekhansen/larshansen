# Playbook: one round, from order to live site

What the planning session does, in order. It took about two hours a round on 16 November, of
which ten minutes were the planner's.

## 1. Write the order

A file in `docs/games/orders/NN-name.md` (drafted in the scratchpad, committed by the
implementer as its first commit). The implementer knows nothing else, so the order carries
everything. The shape that worked, every time:

1. **Which promise it serves** ([ADR 0108](../../adr/0108-what-it-should-feel-like.md)) and what a player will notice; then **why**, with Lars's words quoted exactly, typos and all. Implementers follow a quote better
   than a paraphrase, and the ADR can quote it later.
2. **Before you start**: what to read (CLAUDE.md, HANDOVER, DESIGN, the ADRs by number, the
   last two orders, the files it will touch); the branch name, cut from `origin/main`; "commit
   as you go, do not push"; Bun only; the rules that stand (ADR 0003, ADR 0014); which levels
   may get a little harder or easier (at most about half a heart a run, and nobody shut out: ADR 0131) and which sloppy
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
- Sign each commit with the `Co-Authored-By:` line Claude Code gives the session that makes it: the name of the model that did the
  work, never one copied from an older order.
- Look at your own pictures before claiming something reads well, at 390 x 844 too.

**One implementer at a time** in the main checkout. Two at once is possible with
`isolation: "worktree"` for the second, but the Pi slows badly (load 15 to 30, the suite takes
twice as long, the deploy's tests timed out once). Do it only when the two orders touch
different files, and tell the second it will be asked to rebase.

**Launch the next implementer when the deploy is done**, not when the pull request is merged. The deploy runs every suite on this same Pi, and a test has
bun's five seconds if it asks for no more. On 26 December a builder began while order 135's deploy was testing, a test that takes two seconds took more than five, and the
deploy stopped. (The live site was not touched: it is changed only when every suite has passed.)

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
The viking suite may be split into groups to save time while a round is built, but before a merge it runs once whole, in one process,
as the deploy runs it: a file can fail on what another left behind (order 145).
Wanted: exit 0 everywhere, 0 fail, under 60,000 bytes, "28 of 28 byte-identical", "N of N
addresses came up as named".

**Measure what moves** (order 138, ADR 0117). A still picture never shows a hill that jumps. Every round that touches a layer, the sky or the camera runs this on main's build and on its own, one after the other and alone (eleven minutes each,
two browsers), and compares the lists:

```bash
cd apps/viking && bun tools/motion.ts <dist> --out=<file.jsonl>      # --levels=ekeberg --phone=iphone for one of them
```

It plays every level by its proved route, upright and on its side, and gives four lists, the worst first: a layer that moves otherwise than its share, what shivers, what pops, where the camera jerks. Look at the worst of each as strips
before you mend anything: sails, coins and trains are on them too. The number that must stay near nought ends each level's line: how far each far
layer goes up and down with him in the air and the camera at rest.

The mirrored pad's walk is not in the suite (about 50 s on the Pi; order 102, ADR 0084). Run it when the pad, the camera or a level's
start changes: `cd apps/viking && MIRROR=1 bun test src/game/frame.test.ts -t "pad does not hide"`. All 34 pass since order 141. (What it
says of a gap is `x, y, width x height` in the picture. Its canvas knows rectangles and straight-edged paths; a layer painted with curves would count as nothing there.)

Since order 71 (ADR 0059) the suite proves every level's reach and dead ends for the snappy body, the page's; **the classic body's
proofs are a check of their own**, run beside `review.sh` when a change touches the kit's physics, `play.ts`, `reach.ts` or a level
(about two minutes alone; 32 tests, all passing):

```bash
cd apps/viking && REACH=classic bun test src/levels/levels.test.ts -t "classic:"
```

The suite keeps the classic body's sloppy run files for three levels byte for byte (`src/game/runfiles.test.ts`); all seventeen are taken
as "The sloppy run files" below says.

**The sloppy run files** (seeds 201 to 260 at ±2 and ±4, every level and the encore), when an order says they must stay or be taken
again (a level whose way or rides an order changes is held to ADR 0131's half a heart instead, on 201 to 260 and on 301 to 360, main's
build and the round's with the same tools): in `apps/viking/tools/review`, for each level, `bun --no-install fresh.ts levels=<id> ks=2,4 seeds=60 first=201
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

**A newcomer, when the question is what somebody would understand** (since order 145): `bun apps/viking/tools/player/run.ts <dist> <out> --q='<query>&steps=0'` lets a Claude that has never seen the game play a level from the screen alone (its README says how to read it). For a round that changes what is said, taught or shown: two or three on the old build and as many on the new, and check what they say against `looks.jsonl`. Not beside anything that takes time by the clock.

## 4. Merge and deploy

```bash
git push -u origin <branch>
gh pr create --head <branch> --title "Order NN: …" --body "…"   # what, checked, not checked
gh pr merge <branch> --merge
git checkout main && git pull origin main && git branch -d <branch>
gh run watch <id> --exit-status        # about four minutes; ten when the Pi is busy
curl -s https://larshansen.dev/viking/ | grep -o 'index-[A-Za-z0-9_-]*\.js'   # must match dist
```

A wait in the background must end with the command's own exit code: `gh run watch <id> --exit-status`, with nothing after it. With an `echo` after it, a deploy that failed is
reported as done. A deploy that failed under load is run again with `gh run rerun <id> --failed`.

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

## 7. The team lead's loop (since 11 December)

Since 11 December Lars has the lead session run rounds one after another until he says stop ([`conversations.md`](conversations.md),
standing instructions). It runs as Claude Code's `/loop` with no interval, so the session paces itself with `ScheduleWakeup`: a
fallback wake-up about once an hour, and sooner when a hand-back, a review or a deploy finishes. Every wake-up passes the same prompt,
word for word (Opus 5.5 ran it from 11 to 23 December, Opus 5.6 since):

```text
/loop Act as the Vikingfjorden team lead (see memory team-lead-standing-role and docs/games/handbook/playbook.md). Each wake: (1) read ~/.claude/cache/statusline-last.json; if seven_day used_percentage is 70 or more, start no new round and sleep until resets_at. (2) If an implementer round or the aspects research is running, do not poll it; wait for its notification. (3) When a round has handed back: review it (review.sh, look at pictures, read departures twice), file its "found and not fixed" items as GitHub issues (labels viking + backlog or waits-for-lars), push, open the PR, merge, watch the deploy, check the live build, update roadmap/history, tell Lars in plain words. (4) If nothing is in flight and the allowance allows: pick the next most valuable thing toward a great, polished game (Lars's own requests first, then the aspect map's ranked gaps (memory silksong-the-bar-polish-by-aspects), open backlog issues and the roadmap), write the next order, commit it on a fresh branch from origin/main, and launch one Opus implementer in the background. Keep the Pi tidy (no stale Firefox or preview servers). ~/.local/bin/pi-guard must be running (it starts at boot; its log is ~/.local/state/pi-guard/blackbox.log).
```

**To restart it** (a new session, a new model, a crash):

1. Open Claude Code in `/home/lars/projects/larshansen` and run the `git fetch` check in `CLAUDE.md`.
2. Read this page, [`start-here.md`](start-here.md), and the roadmap's Status and In flight. Then read the end of
   `~/.cache/claude-scratch-larshansen/aspects/lead-state.md`, the lead's own log with a line per step.
3. Finish anything in flight. A branch with an order and no PR is a round still to review; a merged PR with no live check still
   needs its deploy watched.
4. Type the prompt above as one line. Its first run does a wake's four steps at once.

To stop it, Lars says so, or the session calls `ScheduleWakeup` with `stop: true`.

What a round under the loop has settled into, beside sections 1 to 6:

- **The order.** It is drafted at `~/.cache/claude-scratch-larshansen/aspects/repo/NNN-name.md`. The lead commits it to a fresh branch
  from `origin/main`, then launches the implementer (Opus, in the background).
- **Files the round must not touch.** On a hand-back,
  `git diff --name-only origin/main...<branch> | grep -E '^(post/|apps/landing/|infra/|\.github/|docs/games/aspects/|packages/)'`
  prints nothing the order did not allow. Implementers do not move the aspect map's scores; the lead does.
- **No binary files.** `git diff --numstat` shows no `-`.
- **`review.sh` runs in the background with a log**, about 50 to 60 minutes now:
  `(bash docs/games/handbook/scripts/review.sh oNNN; echo "REVIEW EXIT $?") > ~/.cache/claude-scratch-larshansen/review/oNNN-run.log 2>&1`.
  Wait for a process by its id. Never use `pgrep -f` or `pkill -f`: they match the shell that runs them.
- **Four small scripts, written while it runs**, in the session's scratchpad:
  - the PR body;
  - the issues: what the round found and did not fix, with `viking` plus `backlog` or `waits-for-lars`. **`waits-for-lars` is only for a decision that is his and holds something up,** best as a thing he can play
    (since 28 December 2026: 93 lay open under it, and none was answered). What he might try, look at or listen to goes in `for-lars.md`; the 81 older ones of that kind have the label `feel`, and no new ones are made;
  - the docs: start-here, roadmap, history, HANDOVER;
  - the scores: the aspect map.

  Try them first on `git archive <branch> docs | tar -x -C <dir>`.
- **No accidental closing.** A PR body says "closes #N" (or fixes, resolves) only for an issue that should close on merge. Check with
  `grep -niE '(close[sd]?|fix(e[sd])?|resolve[sd]?) #[0-9]'`.
- **After the merge:**
  - each issue the round finished is closed with a comment naming the PR, and each one it did partly gets a comment;
  - the deploy is watched;
  - the live script name matches review.sh's build:
    `curl -s "https://larshansen.dev/viking/?nocache=$RANDOM" | grep -o 'assets/index-[A-Za-z0-9_-]*\.js'`;
  - `?listen` answers 200;
  - a line goes in `lead-state.md`, and a few plain words go to Lars.
- **The memory guard.** `~/.local/bin/pi-guard` watches the Pi's memory. It starts at boot and logs to
  `~/.local/state/pi-guard/blackbox.log`. Check it with `pgrep -x pi-guard`.

## 8. The rule for whoever draws a backdrop

Since order 146 ([ADR 0128](../../adr/0128-easy-to-see.md)), because Lars said it twice: "platforms still arent easy enough to see." Sixteen levels had been dressed by then, each more
beautiful than before, and the ground had been lost in them bit by bit. Nobody saw it, for each round looked at what it had drawn. So whoever draws behind the lane, before and after:

1. **Run `bun test src/render/easy.test.ts`** in `apps/viking` (five seconds). It says for every level how far what he can stand on stands out, the least and the middle. The number should not go down.
2. **If it fails, the backdrop gives way, not the edge.** Quieten the band from his feet to a body's height over them and a tile and a half under: no pale level line, no row of sills, windows,
   fences, heads or flags at one height. Put it higher, break it, or lay it further into the haze (`haze` in the level). The level keeps its colours and its hour.
3. **Nothing that looks like a floor and is none.** A level bar at his height, a pale line in the water, a pit with a lit bottom: two of two strangers would have stood on them.
4. **Look at it at the phone's true size, for one second.** 360 x 780 at pixel ratio 3, not enlarged. What takes longer to find is not found in play.
5. **Then ask a stranger.** A fresh helper that has read nothing, a picture with him in it, and only this question: "Where can the little man stand? Point." Do not say what you hope for.

In an order that dresses a level, put point 1 among the limits, with the number it has today.
