// The service worker (order 110, ADR 0092): Vikingfjorden still there with no network, after one visit. The build writes this file's two
// functions into `dist/sw.js` as they are, the build's own list of files beside them (`plugin.ts`), so a new build is a new worker; the
// tests run them against a pretended browser (`home.test.ts`). Neither may use anything from outside its own body but `sw`.
//
// What comes from where:
// - The page (`/viking/`, any query, any hash) from the network first, revalidated, never from the kept copy when the network answers:
//   a deploy reaches the player at the next load. The kept page only when the network fails.
// - The hashed files (`assets/*-<hash>.js` and `.css`, whose names change when their content does) from the kept copy first.
// - The rest in scope (the icons, the manifest) from the network first, the kept copy when it fails.
// - Nothing outside `/viking/`, and nothing but GET, is touched: the browser fetches it as if there were no worker.
//
// A build's files are kept in a cache of its own (`vikingfjorden-<build>`), filled one file at a time when the worker is installed (after
// the page's first frame, when it is idle: `keep.ts`), whole or not at all; the page kept must be this build's (it names this build's
// first script), and no file may be the server's HTML in its place (nginx answers a missing file with the front page). A new worker
// waits until no page of the old one is open, then takes over and deletes every other build's cache.

/** What the build tells the worker: its build, its scope (`/viking/`), its first script and every file it keeps ("" is the page). */
export interface Kept {
  build: string;
  scope: string;
  first: string;
  files: string[];
}

/** The caches of every build of the game start so, and no other cache of the site's does (written out again inside each function). */
export const PREFIX = "vikingfjorden-";

/** The two events the worker waits on, as much of them as it uses (the DOM's types have no worker's events). */
interface Waits {
  waitUntil(p: Promise<unknown>): void;
}
interface Asked {
  request: Request;
  respondWith(r: Promise<Response>): void;
}

/** The worker: `sw` is the worker's global scope (`self`). */
export function keeper(sw: any, kept: Kept) {
  const name = "vikingfjorden-" + kept.build;
  const base = new URL(kept.scope, sw.location.href);
  const page = base.href;
  const hashed = (path: string) => path.startsWith(base.pathname + "assets/");
  const open = () => sw.caches.open(name);

  async function fill() {
    const cache = await open();
    for (const file of kept.files) {
      const url = new URL(file, base).href;
      const res = await sw.fetch(url, { cache: hashed(new URL(url).pathname) ? "default" : "no-cache" });
      if (!res.ok) throw new Error(`${url}: ${res.status}`);
      if (url === page) {
        if (!(await res.clone().text()).includes(kept.first)) throw new Error(`${url}: another build's page`);
      } else if ((res.headers.get("content-type") || "").startsWith("text/html")) throw new Error(`${url}: a page in place of the file`);
      await cache.put(url, res);
    }
  }

  async function pageFirst(req: Request) {
    let fresh = req;
    try {
      fresh = new Request(req, { cache: "no-cache" });
    } catch {
      // A browser that cannot copy a navigation with another cache mode fetches it as asked.
    }
    try {
      return await sw.fetch(fresh);
    } catch (err) {
      const kept = await (await open()).match(page);
      if (kept) return kept;
      throw err;
    }
  }

  async function keptFirst(req: Request) {
    return (await (await open()).match(req)) || sw.fetch(req);
  }

  async function netFirst(req: Request) {
    try {
      return await sw.fetch(req);
    } catch (err) {
      const kept = await (await open()).match(req, { ignoreSearch: true });
      if (kept) return kept;
      throw err;
    }
  }

  // Whole or not at all: a fill that fails leaves no part of a build behind (the browser tries again at its next check).
  sw.addEventListener("install", (e: Waits) => e.waitUntil(fill().catch((err) => sw.caches.delete(name).then(() => Promise.reject(err)))));
  sw.addEventListener("activate", (e: Waits) =>
    e.waitUntil(sw.caches.keys().then((all: string[]) => Promise.all(all.filter((n) => n.startsWith("vikingfjorden-") && n !== name).map((n) => sw.caches.delete(n)))))
  );
  sw.addEventListener("fetch", (e: Asked) => {
    const req = e.request;
    if (req.method !== "GET") return;
    const url = new URL(req.url);
    if (url.origin !== base.origin || !url.pathname.startsWith(base.pathname)) return;
    if (req.mode === "navigate") {
      if (url.pathname === base.pathname || url.pathname === base.pathname + "index.html") e.respondWith(pageFirst(req));
      return;
    }
    e.respondWith(hashed(url.pathname) ? keptFirst(req) : netFirst(req));
  });
}

/**
 * The way back (ADR 0092): a worker that takes itself away. Built with `VITE_KEEP=away` it is `sw.js` in the keeper's place: the browser
 * finds it at its next check (on a visit, past Cloudflare's copy of `sw.js`), takes it at once, and it deletes every build's cache and
 * unregisters. It answers no request, so a page still open goes to the network as if there were no worker; the next visit has none.
 */
export function away(sw: any) {
  sw.addEventListener("install", () => sw.skipWaiting());
  sw.addEventListener("activate", (e: Waits) =>
    e.waitUntil(
      sw.caches
        .keys()
        .then((all: string[]) => Promise.all(all.filter((n) => n.startsWith("vikingfjorden-")).map((n) => sw.caches.delete(n))))
        .then(() => sw.registration.unregister())
    )
  );
}
