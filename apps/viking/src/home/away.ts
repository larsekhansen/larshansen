// The way back (order 110, ADR 0092; HANDOVER, "On the home screen"): should the service worker ever go wrong, `AWAY = true` here,
// pushed to main, takes it from every phone. The deploy's build then writes `sw.js` as a worker that deletes every build's cache and
// unregisters itself (`worker.ts`, `away`), and the page, at its next load (never kept at Cloudflare's edge), unregisters it and deletes
// the caches itself (`keep.ts`). Online a player sees nothing change; offline the game no longer opens, as before order 110.
// To try it without changing this line, build with `VITE_KEEP=away` (the tests and order 110's offline check do).

export const AWAY: boolean = false;

/** Whether this build is the way back: `AWAY`, or the build's environment says `VITE_KEEP=away`. */
export const away = (env: Record<string, unknown> = import.meta.env): boolean => AWAY || env.VITE_KEEP === "away";
