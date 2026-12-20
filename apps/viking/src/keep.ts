// Kept for a visit with no network (order 110, ADR 0092): the page's half of the service worker. A file of its own, fetched by light's
// file after the page's first frame when the page is idle (`render/light.ts`), never on a `?debug` page without `&sw`; it costs the first
// script nothing. It asks the browser for the worker the build wrote (`dist/sw.js`, from `home/worker.ts`), scoped to the game's own
// address and no wider.
//
// The way back: built with `VITE_KEEP=away` (ADR 0092, HANDOVER "On the home screen"), it unregisters the game's worker and deletes every
// build's cache instead, and `sw.js` is the worker that takes itself away.

/** The caches of every build start so (`home/worker.ts`'s `PREFIX`). */
const PREFIX = "vikingfjorden-";

/** Asks for the worker, or with the way back takes it away. `base` is the game's address (`/viking/`). Never throws. */
export async function keep(base: string = import.meta.env.BASE_URL, nav: Navigator = navigator, store: CacheStorage | undefined = globalThis.caches): Promise<"kept" | "gone" | "none"> {
  const sw = nav.serviceWorker;
  if (!sw) return "none";
  try {
    if (import.meta.env.VITE_KEEP === "away") {
      for (const r of await sw.getRegistrations()) if (new URL(r.scope).pathname === base) await r.unregister();
      for (const n of (await store?.keys()) ?? []) if (n.startsWith(PREFIX)) await store!.delete(n);
      return "gone";
    }
    await sw.register(`${base}sw.js`, { scope: base });
    return "kept";
  } catch {
    // No worker (a private window, storage refused, a file that would not come): the game plays on as it did before order 110.
    return "none";
  }
}
