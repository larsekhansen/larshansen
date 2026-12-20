# Order 110: before

origin/main 7ab8228 (order 109 merged), its own build (`~/.cache/claude-scratch-larshansen/o110/main-dist`, first script 58,455 bytes
by GNU gzip), served at `/viking/` on 5186 by a small logging server (`o110/bin/keepserve.ts`: the build's files with the types the live
nginx gives them, every request logged) and opened in headless Firefox through `tools/shots.ts`'s wrapper (`o110/bin/visit.ts`: a
profile that is kept, so a second visit is a revisit), as an iPhone (390 x 844, ratio 3, a coarse pointer).

## The page as an app

- **The head** (`apps/viking/index.html`): `viewport` with `viewport-fit=cover`, `theme-color` `#1d2030`, a title ("Vikingfjorden ·
  Lars Hansen"), Open Graph lines, and one icon: `<link rel="icon" href="/favicon.svg" type="image/svg+xml">`, which the build rewrites
  to `/viking/favicon.svg`. That file (`apps/viking/public/favicon.svg`, 749 bytes) is the Astro starter's logo, a dark rocket-like "A",
  left from the site's template: nothing of Vikingfjorden's. No `apple-touch-icon`, no PNG at any size, no manifest, no
  `apple-mobile-web-app-*` lines.
- **In a tab**: the Astro logo, at 16 and 32 px.
- **Installable: no.** Chrome on Android installs a page only with a manifest (a name, `start_url`, `display` standalone or fullscreen,
  icons of 192 and 512 px); there is none, so its menu offers only "Add to Home screen" as a shortcut: the favicon if it can use it, or a
  letter on a coloured disc, opening in a browser tab with the address bar. An iPhone's "Add to Home Screen" (Share) with no
  `apple-touch-icon` makes the icon from a picture of the page or a letter ("V"), named from the title ("Vikingfjorden · Lars Hansen",
  cut to its first dozen letters), and opens in Safari with its bars. Neither has been tried: nobody here has a phone (G79).
- **What the browser's chrome takes from the game** (not measured here, and order 43's pictures do not say: they are the page at the
  full 390 x 844 or 844 x 390, the chrome left out). From the published viewport sizes of Safari on a 390 x 844 iPhone: upright the
  page gets about 390 x 664 with Safari's bars shown (about 745 when they shrink as one scrolls, which the game never does): the status
  bar and Safari's bars take about 180 of 844 points, a fifth, as the order says. On its side about 50 of 390 (the address bar along
  the top), an eighth. Chrome on Android takes about 56 dp upright (its address bar) and the system's status and navigation bars.

## What the built game is

`dist` (`o110/work/sizes-main.tsv`, every file; gzipped by GNU gzip):

| What | Files | Bytes | Gzipped |
|---|---|---|---|
| The game's scripts (the first script, feel's file, the levels, the maze, the rest) | 34 | 1,111,187 | 473,901 |
| The tools' scripts (`debug`, the routes, `grain`, `listen`) | 22 | 96,252 | 43,550 |
| The stylesheet | 1 | 33,036 | 6,558 |
| The page | 1 | 7,686 | 2,735 |
| The Astro logo | 1 | 749 | 466 |
| **All** | **59** | **1,248,910** | **527,210** |

**What a first visit fetches before he can move** (the log, `o110/work/before-req.log`: a fresh profile, the plain address, on touch),
in the order asked, all within 160 ms of the page on this Pi:

| File | When | Bytes | Gzipped |
|---|---|---|---|
| the page (`/viking/`) | first | 7,686 | 2,735 |
| the first script (`index-*.js`) | with the page | 143,909 | 58,455 |
| the stylesheet | with the page | 33,036 | 6,558 |
| the score (`score-*`) | as the page starts | 24,808 | 10,319 |
| the line map's look (`kart-*`) | as the page starts | 21,800 | 10,086 |
| feel's file (`feel-*`; the first scene waits for it) | as the page starts | 294,862 | 119,954 |
| the pad (`pad-*`; a touch screen only) | with the first scene | 14,154 | 6,030 |
| light's file (`light-*`; never waited for) | as the page starts | 10,886 | 5,089 |
| the walk to a click (`careful-*`) | as the page settles | 1,689 | 904 |
| **nine requests** | | **552,830** | **220,130** |

The first frame waits for the page, the first script, the stylesheet and feel's file (and the pad on a touch screen): about 194 kB
gzipped. The first visit opens in Langkaia, which is in the first script. Later: a level's own file when it is first needed (Akershus
about 10 kB gzipped, with `looks`, 3.5, the first level that has one), prefetched from the map, the next levels at once and the rest
when idle; the maze (`scene`, `rules`, `i18n` and `mound`: 27.2 kB gzipped) as he walks into the mound; the shield's file when
he has it. Everything a whole game can fetch, the tools' files aside: 483,660 bytes gzipped, 1,152,658 unpacked.

## A revisit with no network

Loaded once online (`pics/before/first-visit_390x844.png`: the live page in headless Firefox draws its first background and no frame,
as headless Firefox fires no animation frames), the server stopped, the same address again in the same profile: Firefox never finishes
loading the page, so its screenshot is never taken (the wrapper's frame and the plain address alike; killed after 60 s, no file). There is
nothing to fall back on: no service worker, and the page's own HTTP headers (none from nginx; Cloudflare adds none to HTML) leave the
browser nothing it will show without the network. On a phone the browser's own "no connection" page.

## The live headers (curl, 20 December)

| Address | Type | Cache | Cloudflare |
|---|---|---|---|
| `/viking/` | `text/html` | none (a `last-modified`) | `DYNAMIC`: never kept at the edge |
| `/viking/assets/index-*.js` | `application/javascript` | `max-age=14400` (Cloudflare's "browser cache TTL": nginx sends none) | `MISS`, then kept at the edge |
| `/viking/favicon.svg` | `image/svg+xml` | `max-age=14400` | kept at the edge |
| `/viking/sw.js`, `/viking/x.webmanifest` (no such files) | `text/html`, 200 | the `.js` one `max-age=14400` | `.js` kept at the edge |

nginx (`/etc/nginx/sites-enabled/larshansen.conf`) has `try_files $uri $uri/ /index.html` and no caching lines: a missing file is the
front page's HTML with 200. Its `mime.types` (nginx 1.26.3) has `js` as `application/javascript` and `json` as `application/json`, and no
`webmanifest`. The deploy (`.github/workflows/deploy.yml`) rsyncs with `--delete` but protects `assets/**`, so a build's hashed files stay
on the server after the next deploy; it purges nothing at Cloudflare.
