# Order 110: on the home screen

Written 20 December 2026 by the lead session, after order 109 (the gifts). This order covers the aspect map's gaps G80 (T2.4: no
manifest or touch icon; the game cannot be installed or run standalone, always inside the browser's chrome) and G54 (T1.5: nothing
works offline, not even a revisit), and a thing the map missed: **the game's own icon is not the game's.** The tab, a bookmark and a
phone's home screen show `apps/viking/public/favicon.svg`, which is the Astro starter's logo left from the site's template, not
anything of Vikingfjorden's. The gap issue is #393.

A Silksong-level game on a phone is an app: its own face on the home screen, opening full screen without the browser round it,
starting at once, and still there on the T-bane between stations. Vikingfjorden is a web page and should stay one (no store), but a
web page can be all of that: a manifest, an icon drawn from the game's own pixels, and a service worker that keeps the game.

## Why

- **G80** (T2.4; impact 2): no manifest, no touch icon. "Add to Home Screen" gives a screenshot or a letter; it opens inside the
  browser's chrome, which takes a fifth of an upright phone's height from the game.
- **G54** (T1.5; impact 1): a revisit with no network shows the browser's error page.
- **The icon** (I1/V1, the map's miss): the first thing anyone sees of the game, in the tab, is another product's logo.

## Before you start

- **Read first:**
  - `CLAUDE.md`;
  - `docs/games/handbook/start-here.md`, `playbook.md` and `lessons.md` (newest first);
  - T1, T2 and T3 in `docs/games/aspects/model.md` and `state.md`;
  - ADRs 0002 (art is drawn in code; no asset files), 0043 (the phone's screen is the game's), 0080 (the first script's limit),
    0014 (privacy), and the ones on loading and chunks (grep `docs/adr/README.md` for "chunk", "load", "first script").
- **Then the code:**
  - `apps/viking/index.html` (the head: `theme-color`, `viewport-fit=cover`, the icon link) and `apps/viking/vite.config.ts` (the
    chunks, `base: "/viking/"`);
  - how the page loads its lazy files (feel's file, the levels' chunks, the maze) and what the build writes to `apps/viking/dist`;
  - the game's figures that are data (rows of palette letters or the like, e.g. the kit's `FEATHERS`, the frames in `alive/`), which a
    build step can turn into pixels without a canvas;
  - `debug.ts` and `apps/viking/tools/links.ts`, `tools/shots.ts` (how the tools load the page, and with which Firefox profile).
- **Branch.** The lead has made `home-screen` from origin/main with this order as its first commit. Commit as you go on it. Do not
  push, and do not delete any branch.
- **How to work:**
  - Bun only. Run one heavy job at a time (a build, the suite, a browser batch), with `pi-guard` watching.
  - Use preview ports 5184 to 5189.
  - Kill your own headless Firefox and preview servers by PID. Never `pkill -f`, or `pgrep -f` plus kill, with a pattern that matches
    your own shell's command line. Remove `/tmp/tmp-*.xpi`.
  - Keep everything under `~/.cache/claude-scratch-larshansen/o110/`.
- **Hands off:**
  - `post/`, `apps/landing`, `infra/`, `.github/`, `docs/games/aspects/`, `packages/maze`.
  - `packages/pixelkit`: only an opt-in that the viking page alone asks for, with the front page's 28 pictures and its sounds the
    same. Say why first in after.md.
  - The page's header and the site's links above the game are the site's, not this order's.
  - Nothing outside `/viking/` may be cached, claimed or changed: the front page, `/iron-maze/`, the QR workshop and the rest of the
    site are other apps. A service worker's scope is `/viking/` and no wider.
  - ADR 0014 stands: the manifest and the icon say nothing private.
- **Your context is limited.** The last builders handed back near 200,000 to 370,000 tokens.
  - Keep tool output short (`| tail`, `| head`, counts rather than lists).
  - **Run the viking suite after each item's commit**, not only at the end.
  - Copy order 109's measures chain (`~/.cache/claude-scratch-larshansen/o109/bin/measures109.sh`) and start it the moment the code is
    final. **Copy its inputs too, make each step check that its input exists, and check the paths of the tools it calls.**
  - Commit after.md with every measure that has finished. Name the ones that have not; the lead finishes them.

## The rules that cannot bend

- **Nothing the game does changes:** all 51 run files and the maze's ghosts byte-identical; order 51's walk 380 of 380 identical;
  difficulty, sound and words untouched (the mix needs no new measure unless you touch sound; if you do, `hear.ts --check` and every
  minute of play within 0.5 LU).
- **ADR 0002: no image files in the repo.** The icon is drawn in code, from pixels that are data, in the game's palette, and turned
  into the files a browser needs (an SVG, and the PNGs a phone's home screen needs) **by the build**, into `dist` only. Nothing binary
  is committed. Remove `apps/viking/public/favicon.svg` (the Astro logo). Write the new rule as an amendment of 0002 in ADR 0092.
- **A deploy must always reach the player.** The service worker may never keep a player on an old build when they are online: the
  page itself (`index.html`) goes to the network first and falls back to the kept copy only when the network fails; the hashed files
  (`assets/*-<hash>.js` and the like, whose names change when their content does) may come from the kept copy first. Old builds' kept
  files are removed when a new one takes over. The site is behind Cloudflare (`server: cloudflare`; the hashed assets are served with
  `cache-control: max-age=14400`; the page is not cached at the edge): say how long, at worst, a deploy takes to reach a phone that
  has the worker, and why.
- **A way back.** Write down, test and put in the HANDOVER how to take the worker away from every phone if it ever goes wrong (a
  worker that unregisters itself and clears its caches, deployed in its place), and what a player sees meanwhile.
- **The tools see the page as before.** `?debug` pages, `tools/shots.ts`, `links.ts`, the walk and review.sh must not be served
  from a kept copy of an earlier build. Either the worker is not registered on `?debug` pages (with an opt-in, e.g. `?debug&sw`, to
  test it), or show that it cannot matter. Say which.
- **The first script** stays at most 58,500 bytes gzipped. It is 58,455 now by the root build: 45 bytes of room. Register the worker
  from a lazy file (feel's or its own), after the game has started; never before the first frame. Never raise the limit.
- **The front page:** 28 of 28 identical, `apps/landing` untouched.

## 0. Measure what there is

- What a browser makes of the page now, as an app: the icon in the tab and as a touch icon (the Astro logo), whether it is
  installable, what "Add to Home Screen" would give on an iPhone and on Android (say from the head's tags and the specs; nobody here
  has a phone), what the browser's chrome takes from the game upright and on its side (from order 43's pictures if they say).
- What the built game is: the files in `dist`, their sizes (all, and gzipped), which load for the first frame, which come later (a
  level's chunk, feel's file, the maze), and what a first visit downloads before he can move.
- What a revisit with no network does now (in headless Firefox, if a revisit offline can be done there: load, stop the preview server,
  load again).

Write it in before.md.

## 1. The game's own face

- **An icon from the game's own pixels**, at the sizes a browser and a home screen need: the tab (SVG, crisp at 16 and 32), the
  iPhone's touch icon (180 x 180 PNG), Android's (192 and 512, and a maskable 512 whose figure stays inside the safe circle). Draw it
  from a figure the game already has as data (him, his helmet, a rune stone, the T-bane's T, a raven's feather: try three, picture
  them at 16, 32, 64 and 180 px, choose one and say why), whole pixels, on the game's dark (`#1d2030`, the page's `theme-color`) or a
  colour of the palette. It should read as Vikingfjorden at 16 px in a tab and among other apps on a home screen.
- **Written by the build** (a small Vite plugin in `apps/viking`, or a script the build runs), with a test that holds the pixels to
  the figure's data and the sizes to the list above.
- **The head:** the new icon links, `apple-touch-icon`, and the app's name and colours for a home screen; nothing else in the head
  changes.

## 2. Installable, full screen

- **A web app manifest**: the name ("Vikingfjorden"), a short name that fits under an icon, `start_url` and `scope` `/viking/`,
  `display` (choose between `fullscreen` and `standalone` for a game whose page has the site's header; say why), any orientation, the
  background and theme colours of the game's dark, the icons. The iPhone's own tags where it does not read the manifest.
- **Opened from the home screen** the game must still fit: the safe areas (ADR 0043's notches and home bar), the pad, the header,
  upright and on its side. Picture it as best the tools can (a viewport without the browser's chrome is the same as the page at the
  full screen's size: picture 390 x 844 and 844 x 390 with the safe areas the tools already fake, and say what cannot be pictured).
- Check what content type the live server will give the manifest's file name (the site's nginx is not this order's to change; the
  preview's is not proof). If the name you choose would be served wrong, choose another.

## 3. Still there offline (G54)

- **A service worker** at `/viking/sw.js`, scope `/viking/`, by the rules above: the page network-first, the hashed files kept-first,
  the build's own list of files written into it by the build (so a new build is a new worker), old caches removed when it takes over.
- **What is kept:** after one visit online, the whole game (every level's chunk, the maze, feel's file) if `dist` is small enough to
  keep whole (it was 1.4 MB unpacked on 20 December; say what it is gzipped), fetched when the page is idle after the game has started,
  never competing with the first frame. If not the whole game, say what and why.
- **Offline:** a revisit with no network opens the game, the line map, and any level; progress (kept in `localStorage`) is as it was.
  Show it in headless Firefox if it can be done (load online, stop the server, load again in the same profile), with pictures.
- **Nothing else in the way:** sound, the pad, the gifts, the way in, `?listen` and the debug addresses as before.

## 4. Seen by Lars

In `for-lars.md`, "On the home screen (110)": how to put it on an iPhone's home screen (Share, Add to Home Screen) and an Android's
(the browser's menu, Install or Add to Home screen), what to look at (the icon among his apps, opening full screen, the header and pad
in place, airplane mode on a second visit), and what to judge: the icon, full screen or not.

## Pictures

- The icon candidates at 16, 32, 64 and 180 px, side by side, and the chosen one on a dark and a light background.
- The tab with the new icon (a desktop picture shows the tab only if the tools draw the browser's chrome; if not, the icon alone).
- The game at 390 x 844 and 844 x 390 as it would open from the home screen, in both languages.
- Offline: the revisit with the server stopped (the map and a level), if it can be done.

Look at every picture before you call an item done.

## Docs, in the same change

- **ADR 0092** (on the home screen), amending 0002 (the build may write image files from pixels drawn in code; none are committed)
  and any other it touches. Its row in `docs/adr/README.md`.
- **HANDOVER:** a section for order 110: where the icon's pixels and the worker live, how a build makes them, how the worker decides
  what comes from where, **how to take it away** (the way back, tested), and how to test offline.
- **The handbook:**
  - start-here (the state line and a row in the table), roadmap ("In flight" while building) and lessons;
  - `for-lars.md`: on the home screen, what to judge.
- **`apps/viking/tools/review/o110/`:**
  - `before.md` (item 0) and `after.md`;
  - `aspects.md`, with your score for T1, T2 and T3 with evidence. The lead moves the scores.

## Measures that must hold

- **Tests and build:**
  - `bun test` green in all four packages and with `REACH=classic`;
  - tsc clean inside each app (review.sh's own root check is the one to read);
  - `bun run build` clean (the root's and the app's); the icon files and the worker in `dist`, nothing binary in git;
  - read the pass and fail counts.
- **Unchanged:**
  - all 51 run files and the maze's ghosts byte-identical;
  - order 51's walk: 380 of 380 byte-identical;
  - the front page (28 of 28 identical) and its sounds;
  - the mirrored walk no worse than order 109's (33 pass, 1 fail, Korketrekkeren's known gap).
- **links.ts** passes in one run (the whole list), and every for-lars address comes up as named.
- **The first script** at most 58,500 bytes gzipped by the root build and the app's own; say what moved, if anything.
- **Time:** suite time is no more than 15 s more than origin/main's in the same hour.

## If you cannot do all of it

In this order:
1. Item 0.
2. Item 1 (the icon: the Astro logo goes).
3. Item 2 (the manifest).
4. Item 4 for what is done.
5. Item 3 (the worker), only with its way back written and tested. A worker that might keep players on an old build is worse than
   none: if you are not sure of it, leave it out and say why.

Docs for what was done are never skipped. Write after.md as you go, and commit code and docs as each step is done. Start the measures
chain before your context runs low, not after.

## Hand back

1. **Each item:** done, partly or not, and why.
2. **The icon:** the candidates, the one chosen and why, at each size.
3. **Installed:** what the manifest and the head say, what a phone would do with them, what was pictured.
4. **Offline:** what is kept, when it is fetched, how big; how a deploy reaches a phone and how long at worst; the way back and its
   test; what the tools see.
5. **The measures:**
   - tests, tsc and sizes;
   - the front page, the run files and the maze;
   - the walk and the mirrored walk;
   - the links and suite time.

   Say which did not finish.
6. **Files** under `~/.cache/claude-scratch-larshansen/o110/`, with the three pictures to look at first.
7. **For Lars:** what only a person can judge.
8. **Undo:** every change in one line.
9. **Departures, doubts, and found and not fixed:** one line each, with where.
10. **The branch and commits.** Say what of yours is still running, if anything.
