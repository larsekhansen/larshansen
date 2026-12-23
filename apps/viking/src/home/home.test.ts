import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";
import { HIM } from "@larshansen/pixelkit/him";
import { keep } from "../keep";
import { keepLater } from "../render/light";
import { AWAY } from "./away";
import { CANDIDATES, CHOSEN, DARK, ICONS, TAB, figureOf, iconPixels, inCircle, placeIn, svgOf } from "./icon";
import { NAME, SHORT, forPlayers, iconFiles, manifest, workerFile } from "./plugin";
import { crc32, png } from "./png";
import { away, keeper, PREFIX, type Kept } from "./worker";

// Order 110 (ADR 0092): the game's own icon held to its figure's data and to the sizes a browser and a home screen need; the manifest and
// the head; the service worker's rules (the page from the network first, the hashed files kept first, nothing outside `/viking/`, old
// builds' caches gone, the way back) against a pretended browser; the page's half.

/** A PNG's size, colour type and pixels (RGBA, every row unfiltered, as `png.ts` writes them), each chunk's CRC checked. */
function readPng(bytes: Uint8Array) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  expect([...bytes.subarray(0, 8)]).toEqual([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]);
  let at = 8;
  let w = 0;
  let h = 0;
  let type = 0;
  const idat: Uint8Array[] = [];
  while (at < bytes.length) {
    const len = view.getUint32(at);
    const kind = new TextDecoder().decode(bytes.subarray(at + 4, at + 8));
    const data = bytes.subarray(at + 8, at + 8 + len);
    expect(view.getUint32(at + 8 + len)).toBe(crc32(bytes.subarray(at + 4, at + 8 + len)));
    if (kind === "IHDR") [w, h, type] = [view.getUint32(at + 8), view.getUint32(at + 12), data[9]];
    if (kind === "IDAT") idat.push(data);
    at += 12 + len;
  }
  const rows = inflateSync(Buffer.concat(idat));
  const rgba = new Uint8Array(w * h * 4);
  for (let y = 0; y < h; y++) {
    expect(rows[y * (1 + w * 4)]).toBe(0);
    rgba.set(rows.subarray(y * (1 + w * 4) + 1, (y + 1) * (1 + w * 4)), y * w * 4);
  }
  return { w, h, type, rgba };
}

const hex = (px: Uint8Array, i: number) => "#" + [px[i], px[i + 1], px[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");

describe("the icon (order 110)", () => {
  const fig = CANDIDATES[CHOSEN];

  test("is his head and shoulders: the top ten rows of the frame he stands in, pixel for pixel", () => {
    expect(CHOSEN).toBe("head");
    expect([fig.w, fig.h]).toEqual([HIM.stand.x1 - HIM.stand.x0, 10]);
    const own: (string | null)[] = new Array(fig.w * fig.h).fill(null);
    const r = HIM.stand.runs;
    for (let i = 0; i < r.length; i += 4) if (r[i + 1] < 10) for (let k = 0; k < r[i + 2]; k++) own[r[i + 1] * fig.w + r[i] + k] = HIM.stand.ink[r[i + 3]];
    expect(fig.px).toEqual(own);
    // The kit's rows (`him.ts`, TOP): the pompom's white over its shade, his eyes either side of his nose.
    expect([fig.px[4], fig.px[5]]).toEqual(["#ffffff", "#cdd3dd"]);
    expect([fig.px[4 * fig.w + 5], fig.px[4 * fig.w + 7]]).toEqual(["#1f1a17", "#1f1a17"]);
    expect(figureOf(HIM.stand, "x").h).toBe(14);
  });

  test("every PNG is the size it is listed at, opaque, the figure in whole pixels on the dark and nothing else", () => {
    const files = iconFiles();
    expect(ICONS.map((i) => [i.file, i.size])).toEqual([["icon-180.png", 180], ["icon-192.png", 192], ["icon-512.png", 512], ["icon-maskable-512.png", 512]]);
    for (const i of ICONS) {
      const { w, h, type, rgba } = readPng(files[i.file] as Uint8Array);
      expect([w, h, type]).toEqual([i.size, i.size, 6]);
      const safe = "safe" in i;
      const { scale, x, y } = placeIn(fig, i.size, safe);
      expect(scale).toBeGreaterThan(i.size / 20);
      for (let py = 0; py < h; py++)
        for (let px = 0; px < w; px++) {
          const fx = Math.floor((px - x) / scale);
          const fy = Math.floor((py - y) / scale);
          const inside = px >= x && py >= y && fx < fig.w && fy < fig.h;
          const want = (inside && fig.px[fy * fig.w + fx]) || DARK;
          const at = (py * w + px) * 4;
          if (hex(rgba, at) !== want || rgba[at + 3] !== 255) throw new Error(`${i.file} at ${px},${py}: ${hex(rgba, at)}, not ${want}`);
        }
      if (safe) expect(inCircle(fig, i.size, scale)).toBe(true);
      else expect(fig.h * scale).toBeLessThanOrEqual(i.size * 0.75);
    }
    // The maskable one as large as the safe circle allows: a step larger would leave it.
    const m = placeIn(fig, 512, true);
    expect(inCircle(fig, 512, m.scale + 1)).toBe(false);
  });

  test("the tab's SVG is 16 x 16, a rectangle a run of the figure at one pixel each, edges crisp", () => {
    const svg = svgOf(fig);
    expect(svg).toContain(`viewBox="0 0 ${TAB} ${TAB}"`);
    expect(svg).toContain('shape-rendering="crispEdges"');
    expect(svg).toContain(`<rect width="16" height="16" fill="${DARK}"/>`);
    const { x, y } = placeIn(fig, TAB);
    const drawn: (string | null)[] = new Array(fig.w * fig.h).fill(null);
    for (const m of svg.matchAll(/<rect x="(\d+)" y="(\d+)" width="(\d+)" height="1" fill="(#[0-9a-f]{6})"\/>/g))
      for (let k = 0; k < Number(m[3]); k++) drawn[(Number(m[2]) - y) * fig.w + Number(m[1]) - x + k] = m[4];
    expect(drawn).toEqual(fig.px);
    expect(iconFiles()["icon.svg"]).toBe(svg);
  });

  test("the other candidates are the kit's own figures too, and fit every size", () => {
    expect(Object.keys(CANDIDATES)).toEqual(["him", "head", "feather"]);
    for (const c of Object.values(CANDIDATES)) for (const s of [16, 32, 64, 180]) expect(iconPixels(c, s).length).toBe(s * s * 4);
  });

  test("png() writes what it is given", () => {
    const rgba = Uint8Array.from({ length: 3 * 2 * 4 }, (_, i) => (i * 37) % 256);
    expect(readPng(png(3, 2, rgba)).rgba).toEqual(rgba);
  });
});

describe("the manifest and the head (order 110)", () => {
  const m = JSON.parse(manifest("/viking/"));

  test("names the game, its address and its scope, the whole screen, the dark, and every icon", () => {
    expect([m.name, m.short_name, m.id, m.start_url, m.scope]).toEqual([NAME, SHORT, "/viking/", "/viking/", "/viking/"]);
    expect(SHORT.length).toBeLessThanOrEqual(11);
    expect([m.display, m.orientation, m.background_color, m.theme_color]).toEqual(["fullscreen", "any", DARK, DARK]);
    expect(m.icons).toEqual(ICONS.map((i) => ({ src: i.file, sizes: `${i.size}x${i.size}`, type: "image/png", ...("safe" in i ? { purpose: "maskable" } : {}) })));
    expect(JSON.stringify(m)).not.toMatch(/Lars|larshansen|Kv.rner|Kruttverket|H.yenhall/i);
  });

  test("the page links the icon, the touch icon and the manifest at /viking/, and its theme colour is the dark", () => {
    const html = readFileSync(new URL("../../index.html", import.meta.url), "utf8");
    expect(html).toContain('<link rel="icon" href="/viking/icon.svg" type="image/svg+xml" />');
    // Order 123 (#395 item 3): a PNG tab icon, before the SVG one, and one the build writes.
    const png = html.indexOf('<link rel="icon" href="/viking/icon-192.png" type="image/png" sizes="192x192" />');
    expect(png).toBeGreaterThan(-1);
    expect(png).toBeLessThan(html.indexOf('href="/viking/icon.svg"'));
    expect(Object.keys(iconFiles())).toContain("icon-192.png");
    expect(html).toContain('<link rel="apple-touch-icon" href="/viking/icon-180.png" />');
    expect(html).toContain('<link rel="manifest" href="/viking/manifest.json" />');
    expect(html).toContain(`<meta name="theme-color" content="${DARK}" />`);
    expect(html).toContain(`<meta name="apple-mobile-web-app-title" content="${SHORT}" />`);
    expect(html).not.toContain("favicon");
  });
});

// --- A pretended browser for the worker -----------------------------------------------------------------------------------------------

const ORIGIN = "https://larshansen.dev";
const FIRST = "assets/index-AAAA1111.js";
const KEPT: Kept = { build: "b2", scope: "/viking/", first: FIRST, files: ["", FIRST, "assets/feel-BBBB2222.js", "assets/index-CCCC3333.css", "icon-192.png", "manifest.json"] };

type Handler = (e: unknown) => void;
function browser(opts: { pageNames?: string; htmlFor?: string } = {}) {
  const on: Record<string, Handler> = {};
  const stores = new Map<string, Map<string, Response>>();
  const asked: { url: string; cache?: string }[] = [];
  const state = { online: true, unregistered: false, skipped: false };
  const body = (url: string) => {
    const path = new URL(url).pathname;
    if (path === "/viking/" || path === "/viking/index.html") return new Response(`<script src="/viking/${opts.pageNames ?? FIRST}"></script>`, { headers: { "content-type": "text/html" } });
    if (opts.htmlFor && path.endsWith(opts.htmlFor)) return new Response("<!doctype html>front page", { headers: { "content-type": "text/html" } });
    return new Response(`net:${path}`, { headers: { "content-type": path.endsWith(".js") ? "application/javascript" : "application/octet-stream" } });
  };
  const open = async (n: string) => {
    if (!stores.has(n)) stores.set(n, new Map());
    const s = stores.get(n)!;
    const key = (r: Request | string) => (typeof r === "string" ? r : r.url);
    return {
      put: async (r: Request | string, res: Response) => void s.set(key(r), res),
      match: async (r: Request | string, o?: { ignoreSearch?: boolean }) => {
        const u = new URL(key(r));
        if (o?.ignoreSearch) u.search = "";
        return s.get(u.href)?.clone();
      }
    };
  };
  const sw = {
    location: { href: `${ORIGIN}/viking/sw.js` },
    addEventListener: (type: string, f: Handler) => void (on[type] = f),
    fetch: async (input: Request | string, init?: { cache?: string }) => {
      const url = typeof input === "string" ? input : input.url;
      asked.push({ url, cache: init?.cache ?? (typeof input === "string" ? undefined : input.cache) });
      if (!state.online) throw new TypeError("NetworkError when attempting to fetch resource.");
      return body(url);
    },
    caches: { open, keys: async () => [...stores.keys()], delete: async (n: string) => stores.delete(n) },
    registration: { unregister: async () => void (state.unregistered = true) },
    skipWaiting: () => void (state.skipped = true)
  };
  /** Sends an event; resolves what it waited on, or what it answered (undefined: the browser fetches it as if there were no worker). */
  async function send(type: string, request?: Request) {
    let waited: Promise<unknown> | undefined;
    let answered: Promise<Response> | undefined;
    on[type]?.({ request, waitUntil: (p: Promise<unknown>) => void (waited = p), respondWith: (p: Promise<Response>) => void (answered = p) });
    if (waited) await waited;
    return answered ? await answered : undefined;
  }
  return { sw, on, stores, asked, state, send };
}

function navigation(url: string) {
  const r = new Request(url);
  Object.defineProperty(r, "mode", { value: "navigate" });
  return r;
}

describe("the service worker (order 110)", () => {
  test("installed, it keeps every file of its build, one at a time, in its own cache", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.send("install");
    expect([...b.stores.keys()]).toEqual([PREFIX + "b2"]);
    expect([...b.stores.get(PREFIX + "b2")!.keys()]).toEqual(KEPT.files.map((f) => new URL(f, `${ORIGIN}/viking/`).href));
    // The hashed files may come from the browser's own cache; the page, the icons and the manifest are asked again.
    expect(b.asked.map((a) => a.cache)).toEqual(["no-cache", "default", "default", "default", "no-cache", "no-cache"]);
  });

  test("it refuses another build's page, and the server's HTML in a file's place (nginx's answer to a missing file)", async () => {
    const other = browser({ pageNames: "assets/index-ZZZZ9999.js" });
    keeper(other.sw, KEPT);
    await expect(other.send("install")).rejects.toThrow("another build's page");
    const html = browser({ htmlFor: "feel-BBBB2222.js" });
    keeper(html.sw, KEPT);
    await expect(html.send("install")).rejects.toThrow("a page in place of the file");
    await html.send("install").catch(() => {});
    expect([...html.stores.keys()]).toEqual([]);
  });

  test("taking over, it deletes every other build's cache and nothing else of the site's", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.sw.caches.open(PREFIX + "b1");
    await b.sw.caches.open("someone-else");
    await b.send("install");
    await b.send("activate");
    expect([...b.stores.keys()].sort()).toEqual(["someone-else", PREFIX + "b2"]);
  });

  test("the page comes from the network, revalidated, whenever the network answers; the kept page only when it fails", async () => {
    const b = browser({ pageNames: FIRST });
    keeper(b.sw, KEPT);
    await b.send("install");
    b.asked.length = 0;
    const online = await b.send("fetch", navigation(`${ORIGIN}/viking/?from=oslo#kart`));
    expect(await online!.text()).toContain(FIRST);
    expect(b.asked).toEqual([{ url: `${ORIGIN}/viking/?from=oslo#kart`, cache: "no-cache" }]);
    b.state.online = false;
    for (const u of [`${ORIGIN}/viking/`, `${ORIGIN}/viking/?debug&steps=60#akershus`, `${ORIGIN}/viking/index.html`]) {
      const offline = await b.send("fetch", navigation(u));
      expect(await offline!.text()).toBe(`<script src="/viking/${FIRST}"></script>`);
    }
    // A page that was never kept fails as it would without a worker.
    const none = browser();
    keeper(none.sw, KEPT);
    none.state.online = false;
    await expect(none.send("fetch", navigation(`${ORIGIN}/viking/`))).rejects.toThrow("NetworkError");
  });

  test("a hashed file comes from the kept copy first, without asking the network; one not kept from the network", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.send("install");
    b.asked.length = 0;
    expect(await (await b.send("fetch", new Request(`${ORIGIN}/viking/${FIRST}`)))!.text()).toBe(`net:/viking/${FIRST}`);
    expect(b.asked).toEqual([]);
    expect(await (await b.send("fetch", new Request(`${ORIGIN}/viking/assets/akershus-DDDD4444.js`)))!.text()).toBe("net:/viking/assets/akershus-DDDD4444.js");
    expect(b.asked.length).toBe(1);
  });

  test("the icons and the manifest from the network first, the kept copy when it fails", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.send("install");
    b.asked.length = 0;
    await b.send("fetch", new Request(`${ORIGIN}/viking/manifest.json`));
    expect(b.asked.length).toBe(1);
    b.state.online = false;
    expect(await (await b.send("fetch", new Request(`${ORIGIN}/viking/icon-192.png`)))!.text()).toBe("net:/viking/icon-192.png");
  });

  test("nothing outside /viking/, nothing but GET and no other page is answered: the browser fetches them as without a worker", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.send("install");
    for (const r of [
      new Request(`${ORIGIN}/`),
      new Request(`${ORIGIN}/qr/assets/x.js`),
      new Request(`${ORIGIN}/vikingfoo/assets/x.js`),
      new Request("https://maze.larshansen.dev/assets/x.js"),
      new Request(`${ORIGIN}/viking/assets/x.js`, { method: "POST", body: "x" }),
      navigation(`${ORIGIN}/`),
      navigation(`${ORIGIN}/viking/LEVELS.html`)
    ])
      expect(await b.send("fetch", r)).toBeUndefined();
  });

  test("the way back: taken at once, it deletes every build's cache and nothing else, unregisters, and answers nothing", async () => {
    const b = browser();
    keeper(b.sw, KEPT);
    await b.send("install");
    await b.sw.caches.open(PREFIX + "b1");
    await b.sw.caches.open("someone-else");
    const a = browser();
    a.stores.clear();
    for (const [k, v] of b.stores) a.stores.set(k, v);
    away(a.sw);
    await a.send("install");
    expect(a.state.skipped).toBe(true);
    await a.send("activate");
    expect([...a.stores.keys()]).toEqual(["someone-else"]);
    expect(a.state.unregistered).toBe(true);
    expect(a.on.fetch).toBeUndefined();
  });

  test("sw.js as the build writes it runs: the keeper with the build's list, or the way back", async () => {
    for (const isAway of [false, true]) {
      const code = await workerFile(isAway, KEPT);
      expect(code).not.toMatch(/export|^\{/m);
      const b = browser();
      new Function("self", code)(b.sw);
      if (isAway) {
        await b.send("install");
        await b.send("activate");
        expect(b.state.unregistered).toBe(true);
      } else {
        await b.send("install");
        expect(b.stores.get(PREFIX + "b2")!.size).toBe(KEPT.files.length);
      }
    }
  });
});

describe("the page's half (order 110)", () => {
  // With the way back pushed (`AWAY` in `away.ts`) these two do not hold, and the deploy's tests must not stop it.
  test.skipIf(AWAY)("asks for /viking/sw.js scoped to /viking/, and gives up quietly where there is no worker", async () => {
    const calls: unknown[][] = [];
    const nav = { serviceWorker: { register: async (...a: unknown[]) => void calls.push(a) } } as unknown as Navigator;
    expect(await keep("/viking/", nav)).toBe("kept");
    expect(calls).toEqual([["/viking/sw.js", { scope: "/viking/" }]]);
    expect(await keep("/viking/", {} as Navigator)).toBe("none");
    const refused = { serviceWorker: { register: async () => Promise.reject(new Error("SecurityError")) } } as unknown as Navigator;
    expect(await keep("/viking/", refused)).toBe("none");
  });

  test("with the way back (VITE_KEEP=away) it unregisters the game's worker and deletes every build's cache, nothing else, on every page", async () => {
    process.env.VITE_KEEP = "away";
    try {
      const gone: string[] = [];
      const regs = [`${ORIGIN}/viking/`, `${ORIGIN}/other/`].map((scope) => ({ scope, unregister: async () => void gone.push(scope) }));
      const nav = { serviceWorker: { getRegistrations: async () => regs, register: async () => Promise.reject(new Error("asked")) } } as unknown as Navigator;
      const names = [PREFIX + "b1", PREFIX + "b2", "someone-else"];
      const store = { keys: async () => [...names], delete: async (n: string) => void names.splice(names.indexOf(n), 1) } as unknown as CacheStorage;
      expect(await keep("/viking/", nav, store)).toBe("gone");
      expect(gone).toEqual([`${ORIGIN}/viking/`]);
      expect(names).toEqual(["someone-else"]);
      let n = 0;
      keepLater(new URLSearchParams("?debug&steps=60"), () => void n++);
      expect(n).toBe(1);
    } finally {
      delete process.env.VITE_KEEP;
    }
  });

  test.skipIf(AWAY)("is not asked for on a ?debug page unless it says &sw", () => {
    for (const [q, asked] of [["", true], ["?from=oslo", true], ["?debug&steps=60", false], ["?debug&sw&steps=60", true], ["?listen", true]] as const) {
      let n = 0;
      keepLater(new URLSearchParams(q), () => void n++);
      expect([q, n]).toEqual([q, asked ? 1 : 0]);
    }
  });
});

describe("what the worker keeps (order 123, #395 item 2)", () => {
  test("every asset and every chunk the first script reaches, not what only `?debug` or `?listen` brings", () => {
    const chunk = (facade: string, imports: string[] = [], dynamicImports: string[] = [], isEntry = false) => ({ type: "chunk" as const, facadeModuleId: `/r/apps/viking/src/${facade}`, imports, dynamicImports, isEntry });
    const bundle = {
      "index.html": { type: "asset" as const },
      "icon.svg": { type: "asset" as const },
      "index.js": chunk("main.ts", ["i18n.js"], ["feel.js", "debug.js", "langkaia.js"], true),
      "i18n.js": chunk("i18n.ts"),
      "feel.js": chunk("render/feel.ts", ["i18n.js"], ["score.js"]),
      "score.js": chunk("game/score/index.ts", [], ["listen.js"]),
      "listen.js": chunk("listen.ts", ["shared.js"]),
      "langkaia.js": chunk("levels/langkaia.ts", ["shared.js"]),
      "shared.js": chunk("levels/shared.ts"),
      "debug.js": chunk("debug.ts", ["bot.js"], ["grain.js", "langkaia-route.js", "langkaia.js"]),
      "bot.js": chunk("game/bot.ts"),
      "grain.js": chunk("grain/study.ts"),
      "langkaia-route.js": chunk("levels/routes/langkaia.ts")
    };
    expect([...forPlayers(bundle)].sort()).toEqual(["feel.js", "i18n.js", "icon.svg", "index.html", "index.js", "langkaia.js", "score.js", "shared.js"]);
  });
});
