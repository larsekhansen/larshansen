# Order 110: the aspects it touches

Scored by the implementer from the code, the tests, the build and the headless checks (`after.md`), before the lead's review. The map's
rows are `docs/games/aspects/model.md`; the scores before are `docs/games/aspects/state.md` (T1: 3 of 5, target 4, confidence low; T2: 3
of 5, target 4, confidence medium; T3: 3 of 5, target 4, confidence high). The aspect map itself is not changed here: the lead moves it.

## T1 Performance, frame pacing & loading: 3, held (G54 closed in code)

- **The anchor** (`model.md`, T1): a 3 has a sound loop, a size budget, prefetching, "but ... nothing works offline"; a 5 adds numbers
  from a phone, "offline after one visit", and more.
- **Before:** no service worker; a revisit with no network got nothing (`before.md`). T1.5-3 (nice) absent.
- **After:** T1.5-3 met in code and in headless Firefox: after one visit the whole build is kept (about 530 kB gzipped, every level,
  the maze, feel's file), fetched one file at a time after the first frame when idle, never before it; a revisit with the server
  stopped opens the line map, Akershus and Bygdøy (`after.md`, "Offline"). T1.5-1 (built files cached long, pages revalidated) is
  stronger: the worker revalidates the page on every load whatever the browser's heuristics, and keeps the hashed files. T1.4-1 holds
  (the first script 58,458 bytes, 42 under the order's 58,500, 1,542 under the build's 60 kB). T1.4-3 (requests before the first frame)
  unchanged; one more small file (`keep-*.js`, under 0.3 kB) and the worker's own fetches come after it.
- **Why not more:** T1's weight is the phone's frame time (T1.1-1, T1.7-3), still unmeasured on a phone (G51). A second visit on a
  phone should start from the kept copy at once (no network for the scripts); nobody has measured it.

## T2 Platform & device integration: 3 to 3.5 proposed (G80 closed in code; confidence low)

- **The anchor** (T2): a 3 is "... But never run on a real iPhone or Android phone, no install or fullscreen ..."; a 5 is "verified on a
  real iPhone, an Android phone ...; installable and standalone where the platform allows; ...".
- **Before:** no manifest, no touch icon, the Astro starter's logo in the tab; not installable; always inside the browser's chrome.
- **After:** T2.4-2 met in code: a manifest (`manifest.json`, served as `application/json` by the live nginx: `.webmanifest` would not
  be), name, short name, `/viking/` as start and scope, `display: fullscreen`, the dark as background and theme, icons of 192, 512 and a
  maskable 512; an iPhone's own lines (touch icon 180, capable, title, `black-translucent`). T2.4-1 (a fullscreen option) met where the
  platform offers one: Android's installed app hides its bars; an iPhone opens it standalone. T2.4-3 (the browser's colours match) met:
  theme and background the page's `#1d2030`. The game pictured at the full screen's size, upright and on its side, with the safe areas
  the tools pretend, in both languages (`after.md`, "Installed"): as before, since nothing in the page's layout changed.
- **Why only half a point, and low:** nothing has been installed on a phone (G79 stands): whether Chrome offers "Install", how the icon
  sits among other apps, whether the header and the pad sit right under an iPhone's status bar with `black-translucent`, are Lars's.

## T3 Save, session & continuity: 3, held

- **After:** progress lives in `localStorage` as before; the worker neither reads nor writes it, and a revisit offline finds it as it was
  (the browser's storage is the same with or without the network). T3.2-1 (a reload returns to the scene) holds offline too: the kept
  page answers any `/viking/` address, its query and hash kept. Nothing here touches G81 (mid-level state) or G82 (a reset).
- **One risk named:** a player who clears "website data" loses progress and the kept game together, as before for progress.
