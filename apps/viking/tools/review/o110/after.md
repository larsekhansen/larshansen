# Order 110: after

Branch `home-screen` from origin/main 7ab8228 (order 109 merged). Before: `before.md`. Pictures and logs under
`~/.cache/claude-scratch-larshansen/o110/` (`pics/`, `work/`); the scripts in its `bin/` (`sheet.ts` the icon's sheets, `keepserve.ts` a
logging server for a build, `visit.ts` a picture in a kept profile, `offline.sh` the worker's checks, `swstate.py` a profile's
registrations and caches, `measures110.sh` the measures).

## The items

1. **Item 0, measured** (`before.md`): the Astro logo in the tab, nothing to install, 59 files of 1,248,910 bytes (527,210 gzipped), a
   first visit of nine requests (220,130 bytes gzipped; the first frame waits for about 194 kB of them), a revisit offline gets nothing.
2. **Item 1, the game's own face: done.**
3. **Item 2, installable, full screen: done** (in code and pictured at the full screen's size; not on a phone).
4. **Item 3, still there offline: done**, with its way back written and tested.
5. **Item 4, seen by Lars: done** (`for-lars.md`, "On the home screen (110)").

## The icon (item 1)

Three figures the game already has as data, each taken from a frame's own runs (`src/home/icon.ts`, `CANDIDATES`), on the page's dark
`#1d2030`, at the largest whole scale that leaves a quarter of the side round it (`placeIn`):

| Candidate | Pixels | 16 | 32 | 64 | 180 | 192 | 512 | maskable 512 |
|---|---|---|---|---|---|---|---|---|
| him standing (`HIM.stand`) | 9 x 14 | 1 | 1 | 3 | 9 | 10 | 27 | 26 |
| **his head and shoulders** (`HIM.stand`, rows 0 to 9) | 9 x 10 | 1 | 2 | 4 | 13 | 14 | 38 | 30 |
| the raven's feather, gold (`FEATHERS.gold`) | 5 x 9 | 1 | 2 | 5 | 15 | 16 | 42 | 39 |

(device pixels an art pixel). Pictured side by side at 16, 32, 64 and 180, and 16 and 32 four times larger:
`~/.cache/claude-scratch-larshansen/o110/pics/icon-candidates.png`; the chosen one at 180 (cut to an iPhone's rounded square), 64, 32
and 16 on the dark and on a light ground: `pics/icon-chosen.png`; the built SVG in a pretended tab strip, dark and light, at 16, 32, 48 and
64: `pics/tab-icon.png` (headless Firefox draws no browser chrome, so the strip is a page of its own).

**Chosen: his head and shoulders.** At 16 px the whole man is a 9 x 14 sliver with his legs dark on the dark, and the feather a gold
stroke that could be any app's; the head is the pompom, the iron helmet with its rivets, his face with both eyes and the knit's band, and
reads as a person at 16 and as him from 32 up. It fills a square, as an icon among others must. The T-bane's T was not tried: it is the
operator's sign, not the game's. The rune stone was not tried either: the game's runes are lines of one pixel, which at 16 px on a dark
ground are four grey strokes.

**Written by the build** (`src/home/plugin.ts`, `homeScreen`, after Vite's own plugins): `icon.svg` (16 x 16, a rectangle a run,
`crispEdges`, 3,143 bytes), `icon-180.png` (804), `icon-192.png` (867), `icon-512.png` (4,274), `icon-maskable-512.png` (3,554, the
figure inside Android's safe circle of 40 % of the side, the largest scale that stays in it). PNGs by `src/home/png.ts` (zlib, no canvas).
Held by `src/home/home.test.ts`: the figure pixel for pixel against the frame's runs and two of the kit's own letters (the pompom, the
eyes); every PNG's size, colour type and every pixel (the figure's colour in each whole-pixel block, the dark elsewhere, opaque); the SVG's
rectangles against the figure; the maskable one inside the circle and one scale larger outside it. `apps/viking/public/favicon.svg` (the
Astro logo) is deleted, and with it `public/`. Nothing binary is committed (`git diff --name-only origin/main..HEAD`: the one image name
is the Astro logo's deletion).

## Installed (item 2)

- **The manifest** (`dist/manifest.json`, written by `manifest()` in `plugin.ts`): `id`, `start_url` and `scope` `/viking/`, name
  "Vikingfjorden", short name "Viking", a one-line description with nothing private in it, `display: fullscreen`, `orientation: any`,
  background and theme `#1d2030`, the four PNGs (the maskable one `purpose: maskable`).
- **Why `fullscreen`:** a game wants the whole screen. On Android an installed app opens without the address bar and with the phone's
  status and navigation bars hidden (a swipe shows them for a moment); an iPhone has no full screen for web apps and opens it standalone,
  the page under its status bar. The page's header (the site's name and links, and the run's bar) is the page's own either way: it stays,
  and it already pads itself by `safe-area-inset-top` (ADR 0043), so nothing of it is under a clock or a notch. `standalone` would keep
  Android's status bar over the game for nothing the game needs. Lars may judge otherwise (`for-lars.md`).
- **The head** (`index.html`): `<link rel="icon" href="/viking/icon.svg">`, `apple-touch-icon` `/viking/icon-180.png`, `manifest`
  `/viking/manifest.json`, `mobile-web-app-capable` and `apple-mobile-web-app-capable` (older iPhones open standalone only with it),
  `apple-mobile-web-app-title` "Viking" and `apple-mobile-web-app-status-bar-style` `black-translucent`. Nothing else in the head
  changed; `theme-color` was already the dark.
- **What a phone would do with them** (from the specs and the head; not tried, nobody here has a phone): Chrome on Android finds a
  manifest with a name, `start_url`, `display` and 192 and 512 icons, served over HTTPS with a service worker, and offers "Install app";
  the icon is the maskable one in the launcher's shape, the splash screen the dark with the 512 icon and the name. An iPhone's "Add to
  Home Screen" takes the 180 touch icon and offers "Viking", and opens the game standalone.
- **The content type.** The live nginx (`/etc/nginx/mime.types`, nginx 1.26.3) has no `webmanifest` and `default_type
  application/octet-stream`: a `.webmanifest` would be served as a file to download. `.json` is `application/json`, which every browser
  takes for a manifest; Cloudflare keeps no copy of a `.json` at its edge. `sw.js` is `application/javascript`, as a worker must be,
  the SVG `image/svg+xml`, the PNGs `image/png`. Asked of the live site today (`curl -sI`), all three names get the site's page,
  `text/html` with 200, as no such file is there yet (see the doubts on Cloudflare's copies).
- **Pictured** at the full screen's size, as it opens from a home screen (no browser chrome), with the safe areas the tools pretend
  (`?debug&safe=upright`: 47 top, 34 bottom; `?debug&safe=sides`: 47 either side, 21 bottom), the map (`&told`) and Langkaia, English and
  Norwegian, 390 x 844 and 844 x 390 at ratio 3 on touch (`tools/shots.ts --phone=iphone[-side]`, `o110/bin/homepics.sh`):
  `pics/home/` (eight pictures). The header's words begin under the 47 px of the status bar upright, the runes past the notch on its
  side, the pad clear of the home bar, as before: nothing in the page's layout changed. **Not pictured:** the real status bar over the
  page with `black-translucent` (its colour and its words over the header), Android's bars hiding, the splash screen, the icon on a home
  screen, the install dialogue.

## Offline (item 3)

- **The worker** (`src/home/worker.ts`, written into `dist/sw.js` by the build with this build's own list): scope `/viking/`, nothing
  outside it and nothing but GET answered; the page (`/viking/`, `/viking/index.html`, any query) from the network first, revalidated
  (`cache: no-cache`), the kept page only when the fetch fails; `assets/*` (hashed) from the kept copy first, the network when not kept;
  the icons and the manifest from the network first. Held by `home.test.ts` against a pretended browser (install, a refused page or file,
  taking over, each kind of request online and offline, what is not answered, the way back, and `sw.js` as the build writes it).
- **What is kept:** the whole build but `sw.js`: 65 files, 1,263,268 bytes, 531,158 gzipped (`o110/work/sizes-keep.tsv`): the page,
  the first script, feel's file, every level, the maze, the score, the tools' own files (43,590 gzipped of it; kept too, since a `?debug`
  address must open offline like any other, and leaving them out saves a player 8 %). In a cache of its own, `vikingfjorden-<build>`.
- **When:** the page asks for the worker from `keep.ts` (its own chunk, 496 bytes), which light's file fetches after a frame drawn by the
  loop, when the page is idle (within 5 s); never before the first frame, never on a `?debug` page without `&sw`. The worker then fetches
  its list one file at a time. In the check (`pics/offline/requests.log`, step 1): the page at 5.41 s of the server's clock, `keep.js`
  at 6.61 (after light's file and the frames), `sw.js` at 6.62, the 65 files from 6.67 to 8.12, one at a time, the seven that are not
  hashed asked with `no-cache`.
- **The check, in headless Firefox over Marionette** (`o110/bin/mn.ts`; `pics/offline/report.txt`), one session, iPhone's prefs, the
  window 500 x 844 (Firefox's least width):
  1. online, `?debug&sw&quality=4&steps=60&live=2#kart`: within 5 s the worker active and `vikingfjorden-353b59eabeb5` holding 65
     entries; the first visit not controlled (`pics/offline/1-online-map.png`);
  2. **a deploy**: origin/main's build served in place, the page loaded again: it ran origin/main's first script (`index-m6NsWAgY.js`),
     fetched from the server with the page, while the worker kept its own build's cache: an online player gets the new build at once;
     `sw.js` answered 404 there, and the worker stayed (`2-deploy-map.png`);
  3. **offline**: the branch's build loaded once more, the server stopped (a fetch from the page: `NetworkError`), then the map, Akershus
     and Bygdøy loaded and drawn from the kept build, controlled (`3-offline-map.png`, `3-offline-akershus.png`, `3-offline-bygdoy.png`:
     the map with its boards, Akershus's gate, Bygdøy's quay with its plate);
  4. **the way back**: the build with `VITE_KEEP=away` served, a page with live frames: within a second no registration and no cache
     (`sw.js` asked once);
  5. offline again: Firefox's "Unable to connect" (`5-offline-after-away.png`), as before order 110.
- **Progress** lives in `localStorage` (`viking.progress`), which the worker neither reads nor writes; a revisit offline has it as it was.
  (The check's fresh profile had none to show.)
- **Not with `tools/shots.ts`**: Firefox's `--screenshot` hangs on any page a worker controls, with this worker, with a two-line
  pass-through worker and with one whose fetch listener answers nothing (each tried, each killed after 60 s with no request at the
  server), and without e10s. That is why the check is a Marionette session (`lessons.md`).
- **How a deploy reaches a phone, and how long at worst.** The game a player plays online: at the next load after the deploy. The page is
  never kept at Cloudflare's edge (`DYNAMIC`), the worker revalidates it every time (so even the browser's own heuristic caching of a page
  with only a `last-modified`, which applies without a worker, does not), and a new build's hashed files have new names, which no kept copy
  can answer. A page already open runs its build until it is reloaded, as before. The kept copy (what offline plays): `sw.js` is a `.js`
  file, so Cloudflare keeps it at its edge; nginx sends no cache lines, and Cloudflare's default for that is two hours (its zone could set
  another: nobody here can see the dashboard). A phone gets the new `sw.js` at its first visit after the edge's copy is new (each visit
  checks; the browser's own cache is passed by for the worker's script), installs the new build's files, and the new worker takes over
  when no page of the old one is open (on an iPhone, when the home screen app is closed). At worst: two hours, then the next visit, then
  the old pages closed. Meanwhile offline plays the previous build, whole and consistent (the old files stay on the server too: the
  deploy keeps `assets/**`).
- **The way back** (`src/home/away.ts`, `AWAY = true`, pushed): the page's half runs at the next online load (not delayed by the edge);
  the worker's half when the browser sees the new `sw.js` (up to the edge's two hours). Tested: `home.test.ts` (and its tests with
  `AWAY = true`: 17 pass, 2 skipped, so the deploy's tests never stop it) and step 4 above. What a player sees meanwhile: online, nothing
  changes; offline, the browser's error page, as before.
- **What the tools see.** No worker on a `?debug` page without `&sw` (`keepLater`), and none on a stepped page even with it (a stepped
  page draws by `still()`). `tools/shots.ts`, `links.ts` and the walk give every page a fresh profile, and a live page in headless Firefox
  draws no frame: none of them ever has a worker. Were one there, it could not show an earlier build online, the page being the network's.
- **Nothing else in the way:** the worker answers nothing outside `/viking/`; the page's own code is unchanged but for light's file, which
  asks for the worker once and does nothing else new. Sound, the pad, the gifts, the way in, `?listen` and the debug addresses are as
  before (the suite, the walk, links: "The measures").

## The first script

58,455 bytes gzipped (GNU gzip) on origin/main; 58,462 on the branch's final build (the app's build; the root build in "The measures").
`main.ts` is untouched; the first script is 143,909 to 143,922 bytes raw. Token by token, the one change beyond file names is how it takes
light's file: `import("./light-*.js").then(t=>t.l)`, as light's chunk now also gives `home/away` to `keep`'s file and so exports light's
module as a namespace; the rest is 26 new hashes in file names (the levels and the files that import light's). The worker's page half is in `keep-*.js` (496 bytes), its trigger and the way back's switch in light's
file (10,886 to 11,508 bytes raw, 5,089 to 5,440 gzipped), fetched as the page starts and never waited for.

## The measures

`~/.cache/claude-scratch-larshansen/o110/bin/measures110.sh` ran on the final code (6ec5db2; 583fdf5 since then changes only comments and
docs), with its log in `work/measures.log`. Finished when this was written:

- tsc: 0 lines in every app and package. Run from the root as `review.sh` does (`-p apps/viking`, `-p packages/pixelkit`): exit 0.
- Builds: the root build exit 0, its first script 58,462 (origin/main's 58,455); the app's own build exit 0, 58,462.
- Order 51's walk: 380 of 380 byte-identical between origin/main's build and the branch's.
- The home tests: 19 pass, and with `AWAY = true` 17 pass and 2 skipped. The viking suite after the items' commit: 1,053 pass, 0 fail,
  337 s.

**Still running in the chain when this was written** (results in `work/`): the mirrored walk (`mirror-final.log`; order 109 had 33
pass and 1 fail), the suites on both builds with timing (`timing/times.txt`), the classic proofs, the packages (`packages.txt`), the
front page (`front.txt`, 28 of 28 to hold), links (`links.log`, 262 addresses with the new for-lars link), the run files and the maze's
ghosts (`runfiles.txt`, `maze-runs.diff`; 51 same to hold), and the binary check (`binary.txt`).

## Files

Under `~/.cache/claude-scratch-larshansen/o110/`. The three pictures to look at first: `pics/icon-chosen.png` (the icon at 180, 64, 32
and 16 on dark and light), `pics/offline/3-offline-bygdoy.png` (a line-2 level drawn with the server stopped) and
`pics/home/viking_debug_told_safe-upright_steps-60_kart_390x844_r3_touch_nb-NO.png` (the map at the full screen's size upright, the
header under the status bar's 47 px). Then `pics/icon-candidates.png`, `pics/tab-icon.png`, `pics/offline/` (with `report.txt` and
`requests.log`), `pics/home/`, `pics/before/first-visit_390x844.png`. Logs in `work/`; the builds `main-dist` (origin/main),
`keep-dist` (the branch), `away-dist` (the way back), `final-dist` (the measures' root build).

## For Lars (what only a person can judge)

- The icon among his apps, and in a tab: does it read as the game? Him, or another figure?
- Full screen on Android (the phone's bars hidden) or standalone (the status bar kept).
- "Viking" under the icon, or "Vikingfjorden" cut short.
- The iPhone's status bar over the page (`black-translucent`): its clock legible over the header's dark, nothing of the header under it.
- Offline on a real phone (airplane mode, a second visit): the map, a level not played since, progress as it was.
- Whether "Install app" is offered on Android, and how the maskable icon sits in the launcher's shape.

## Undo

- The icon, the manifest and the worker at once: revert the branch's code commits (`git revert` of f7e5e61, fe0f42d and 4e018a2), or
  take `homeScreen()` out of `plugins` in `vite.config.ts` and the head's seven new lines out of `index.html`; but **once the worker has
  been live, first deploy the way back** (`AWAY = true` in `src/home/away.ts`) and leave it for weeks: a phone that has the worker keeps
  it until it is told to go.
- The icon alone: `CHOSEN` in `src/home/icon.ts` (another of `CANDIDATES`, or a new figure from the game's data).
- Full screen: `display` in `manifest()` (`plugin.ts`) to `standalone`; the iPhone's status bar: the `apple-mobile-web-app-status-bar-style`
  line to `default`.
- The name under the icon: `SHORT` in `plugin.ts` and `apple-mobile-web-app-title` in `index.html` (a test holds them equal).
- Keeping the tools' files out of the kept copy: filter `names` in `homeScreen` (`plugin.ts`).
- The worker's trigger: `keepLater` in `render/light.ts` (`keepAsked ||= ...` in `drew`); the `keep` and `home/away` rules in
  `vite.config.ts`.
- The docs: ADR 0092 and its row, the "Amended by 0092" paragraph of 0002, the HANDOVER's section, the handbook's lines (start-here,
  roadmap, lessons, for-lars), `o110/`.

## Departures, doubts, and found and not fixed

- **Departure: items 1 to 3 in one code commit** (f7e5e61), then two more (fe0f42d the way back's switch, 4e018a2 `sw.js` without
  esbuild's export list): the build's plugin writes all three kinds of file, and splitting it by item would have been churn. The suite was
  run after the first (1,053 pass, 0 fail, 337 s).
- **Departure: the offline check is a Marionette session, not `tools/shots.ts`** (which hangs on any page a worker controls), and its
  window is 500 x 844 (Firefox's least width), not 390.
- **Departure: the tools' files are kept too** (43,590 bytes gzipped of the 531,158): so `?debug` addresses open offline; a filter in
  `plugin.ts` would leave them out.
- **Departure: the kit imported by path in `src/home/icon.ts`** (`../../../../packages/pixelkit/src/him`): Vite's config cannot import a
  workspace package's TypeScript. Nothing in `packages/pixelkit` changed.
- **Doubt: Cloudflare's edge and `sw.js`.** Two hours is Cloudflare's default for a file the origin gives no cache lines; the zone's own
  settings are not visible here. Found and not fixed (not this order's: `infra/`, `.github/`): purging `/viking/sw.js` at Cloudflare in the
  deploy, or `location = /viking/sw.js { add_header Cache-Control no-cache; }` in nginx, would make a new worker (and the way back's
  worker half) reach phones at their next visit.
- **Doubt, and a check of mine on the live site: Cloudflare already keeps the front page's HTML under `/viking/sw.js` and
  `/viking/icon.svg`.** A missing file there is answered with the site's page (nginx's `try_files`), and Cloudflare keeps `.js` and
  `.svg` answers at its edge: item 0 asked for `/viking/sw.js` (at 16:27; at 17:26 it was still a `HIT`, `age: 3534`, `text/html`), and
  checking the content types at 17:26 put `/viking/icon.svg` there too (`/viking/manifest.json`: `DYNAMIC`, never kept). Should the deploy
  come while those copies live (at most Cloudflare's edge time, two hours by default), the worker's registration fails quietly
  (`keep` returns "none", the wrong content type) and is tried again at the next visit, and the tab shows no icon: no harm, a delay. A
  purge of `/viking/*` at the deploy would end it at once (infra's).
- **Doubt: `black-translucent` on an iPhone.** The header pads itself by the top inset and its board is the dark, so the white status bar
  words should sit on the dark; not seen on a device.
- **Doubt: `new Request(navigation, { cache: "no-cache" })`.** The spec allows it (the mode becomes `same-origin`, the redirect mode stays
  `manual`, so a redirect comes back as one); Firefox does it (the check); Safari not seen. If a browser threw, the worker fetches the
  navigation as asked, never the kept page while online.
- **Found and not fixed:** no iOS start-up images (an iPhone shows the dark while the page loads); no PNG twin of the tab's SVG for Safari
  on a Mac (it may show a letter); the dev server writes none of the files (the icons and the worker exist only in a build); the page is
  served with no cache lines by nginx and so heuristically cacheable by a browser without the worker (the worker revalidates it).
- **Found and not fixed:** Bun's servers on this Pi share a port without complaint (`lessons.md`); `keepserve.ts` and `mn.ts` now say
  `reusePort: false`; the order 109 scripts copied here (`serve.sh` uses Vite's preview, which refuses a used port) are not affected.
