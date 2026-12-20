# 0092. On the home screen: the game's own icon, installable, still there offline

Decided 2026-12-20 by the order 110 implementer, on the lead's order (`docs/games/orders/110-home-screen.md`), from the aspect map's G80
(T2.4: no manifest or touch icon), G54 (T1.5: nothing works offline) and a thing the map missed, the game's icon (issue #393). **Amends
[0002](0002-code-drawn-pixels-no-asset-files.md)** (the build may write image files from pixels drawn in code; none are committed). Within
[0011](0011-levels-on-demand-60kb.md), [0035](0035-the-budget-enforced.md) and [0080](0080-room-and-the-raft.md) (the first script's
limit: the worker is asked for from a file of its own), [0043](0043-the-game-in-the-hand.md) (the phone's screen is the game's; the safe
areas as they were), [0072](0072-light-on-the-phone.md) (light's file, which now also asks for the worker) and
[0014](0014-personal-details-discreetly.md) (the manifest and the icon say nothing private), which stand. Before and after:
`apps/viking/tools/review/o110/`.

## Context

The tab, a bookmark and a phone's home screen showed `apps/viking/public/favicon.svg`, the Astro starter's logo left from the site's
template. There was no manifest and no touch icon, so the game could not be installed and always opened inside the browser's chrome,
which takes about a fifth of an upright iPhone's height. A revisit with no network got the browser's error page (`o110/before.md`).

## Decision

**1. The icon is his head and shoulders**, the top ten rows of the frame he stands in (`HIM.stand` in the kit's `him.ts`: the pompom,
the iron helmet with its rivets, his face, the knit's band), in its own colours on the page's dark (`#1d2030`), in whole pixels. Of the
three tried (him standing, his head, the raven's gold feather; `o110/after.md` has them at 16, 32, 64 and 180 px) it is the one that reads
as a person, and as him, at 16 px, and fills a square. The T-bane's T was not tried: it is the operator's sign. `src/home/icon.ts` takes
the pixels from the frame's own runs; a test holds every icon to them.

**2. The build writes the files; none is committed (amending 0002).** A Vite plugin (`src/home/plugin.ts`) writes into `dist`:
`icon.svg` (the tab's: 16 x 16, one pixel an art pixel, crisp at 16 and 32), `icon-180.png` (an iPhone's `apple-touch-icon`),
`icon-192.png`, `icon-512.png` and `icon-maskable-512.png` (the figure inside Android's safe circle), with its own PNG writer
(`src/home/png.ts`, zlib, no canvas), `manifest.json` and `sw.js`. **0002 now reads:** all art is drawn in code from data; no image, font
or audio file is committed; the build may turn pixels drawn in code into the image files a browser needs (an icon), into `dist` only.

**3. Installable.** `manifest.json` (not `.webmanifest`: the site's nginx has no type for it): name "Vikingfjorden", short name "Viking"
(a home screen shows about eleven letters), `id`, `start_url` and `scope` `/viking/`, **`display: fullscreen`** (a game wants the whole
screen; Android hides its bars, an iPhone opens it standalone, as it does any web app), any orientation, the dark as background and theme,
the four PNGs. The head links the icon, the touch icon and the manifest, and says what an iPhone reads instead of the manifest
(`apple-mobile-web-app-capable`, its title "Viking", the status bar `black-translucent`: the page under the clock, the bar's own top
padding, `safe-area-inset-top`, as since ADR 0043, keeping its words clear).

**4. A service worker, `/viking/sw.js`, scope `/viking/`, and no wider** (`src/home/worker.ts`; the build writes its own list of files
into it, so a new build is a new worker):
- the page (`/viking/`, any query) from the **network first**, revalidated (`cache: no-cache`); the kept page only when the network
  fails. A deploy reaches an online player at the next load, as without a worker;
- the hashed files (`assets/*-<hash>`) from the kept copy first, the network when not kept;
- the icons and the manifest from the network first;
- nothing outside `/viking/`, and nothing but GET, is answered at all;
- a build's files kept in a cache of its own (`vikingfjorden-<build>`), **the whole build** (about 530 kB gzipped, 1.25 MB unpacked),
  fetched one file at a time when the worker installs; the page kept must be this build's, and no file may be the server's HTML in its
  place, or nothing is kept; a new worker waits until no page of the old one is open, then deletes every other build's cache.

**5. Asked for after the game has started.** The page asks for the worker from a file of its own (`src/keep.ts`), fetched by light's
file after the first frame is drawn, when the page is idle (within five seconds; three where there is no idle callback). The first script
is unchanged but for how it takes light's file (`.then(t=>t.l)`: light's chunk now also gives `home/away` to `keep`'s file) and the
new names of the files that import light's (58,455 to 58,462 bytes gzipped, 143,909 to 143,922 raw; the order allows 58,500).

**6. The tools see the page as before.** No worker is asked for on a `?debug` page unless it says `&sw`, and then only when the loop
draws (a stepped page draws by `still()`: `?debug&sw&quality=4&steps=60&live=2` tries it; in headless Firefox only over Marionette, as
`--screenshot` hangs on any page a worker controls). The tools' other pages
(`tools/shots.ts`, `links.ts`, the walk) each run in a fresh Firefox profile, and headless Firefox draws no frame on a live page, so
none of them ever has a worker. Were one ever there, it could not show an earlier build online: the page is the network's.

**7. A way back.** `AWAY = true` in `src/home/away.ts`, pushed to main: the build writes `sw.js` as a worker that is taken at once,
deletes every build's cache, unregisters itself and answers nothing, and the page, at its next load, unregisters the worker and deletes
the caches itself. Tried with `VITE_KEEP=away` (the tests; order 110's check in headless Firefox over Marionette: registrations and caches gone within a
second, then offline the browser's own error page). A player online sees nothing
change; offline the game no longer opens, as before.

## Consequences

- A deploy reaches an online player at the next load. A new `sw.js` (the kept copy for offline) reaches a phone later: Cloudflare keeps
  `.js` files at its edge (nginx sends no cache lines; Cloudflare's default for that is two hours), then the browser's next check (each
  visit), then the old worker's pages closing. Until then offline plays the previous build, whole. The page's half of the way back is not
  delayed by the edge; the worker's half is.
- Purging `/viking/sw.js` at Cloudflare on deploy, or `Cache-Control: no-cache` for it in nginx, would take the edge's delay away; both are
  `infra/` and the deploy's, not this order's.
- Nothing is pictured on a real phone: the home screen, full screen and offline on a device are Lars's to judge (`for-lars.md`).

## Not chosen

- **`display: standalone`**: the phone's status bar stays over the game; nothing on the page needs it. Lars may judge otherwise.
- **Keeping only what was played** (a cache filled as files are fetched): offline would open only the places visited online. The whole
  build is small.
- **A worker that also keeps the page first** (stale-while-revalidate): a deploy would reach a player one load late.
- **`skipWaiting` for the keeper**: a page of the old build still open would lose its kept files to the new worker.
