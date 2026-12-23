import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { transformWithEsbuild, type Plugin } from "vite";
import { away as awayBuild } from "./away";
import { CANDIDATES, CHOSEN, DARK, ICONS, iconPixels, svgOf } from "./icon";
import { png } from "./png";

// On the home screen (order 110, ADR 0092): what the build writes into `dist` beside the game, none of it committed (ADR 0002):
// - `icon.svg`, the tab's icon, and `icon-180.png`, `icon-192.png`, `icon-512.png` and `icon-maskable-512.png`, from the game's own
//   pixels (`icon.ts`);
// - `manifest.json`, the web app manifest (named `.json`: the site's nginx has no type for `.webmanifest`, and would send it as a file to
//   download; Cloudflare keeps no copy of a `.json`);
// - `sw.js`, the service worker (`worker.ts`) with this build's own list of files written into it, so a new build is a new worker. With the way
//   back (`away.ts`), the worker that takes itself away instead.
// `index.html` links them (`/viking/icon.svg`, `apple-touch-icon`, `manifest`); the page asks for the worker from `keep.ts`.

/** The game's name, and the short one under its icon (an iPhone shows about eleven letters there, Android's launchers about as many). */
export const NAME = "Vikingfjorden";
export const SHORT = "Viking";

/** The web app manifest, for `base` (`/viking/`): its address is `<base>manifest.json`, so the icons' addresses are its neighbours. */
export function manifest(base: string): string {
  return (
    JSON.stringify(
      {
        id: base,
        name: NAME,
        short_name: SHORT,
        description: "A viking takes the T-bane through Oslo and lifts a neon glamour off the city, rune by rune.",
        lang: "en",
        start_url: base,
        scope: base,
        // A game: the whole screen, the phone's own bars hidden where the browser can (Android); an iPhone opens it standalone.
        display: "fullscreen",
        orientation: "any",
        background_color: DARK,
        theme_color: DARK,
        icons: ICONS.map((i) => ({ src: i.file, sizes: `${i.size}x${i.size}`, type: "image/png", ...("safe" in i ? { purpose: "maskable" } : {}) }))
      },
      null,
      2
    ) + "\n"
  );
}

/** The icon's files: the SVG for the tab and every PNG in `ICONS`, from the chosen figure. */
export function iconFiles(): Record<string, string | Uint8Array> {
  const fig = CANDIDATES[CHOSEN];
  const files: Record<string, string | Uint8Array> = { "icon.svg": svgOf(fig) };
  for (const i of ICONS) files[i.file] = png(i.size, i.size, iconPixels(fig, i.size, "safe" in i));
  return files;
}

/** A file of the build as `forPlayers` reads it (Rollup's chunk or asset). */
export interface Out {
  type: "chunk" | "asset";
  isEntry?: boolean;
  facadeModuleId?: string | null;
  imports?: string[];
  dynamicImports?: string[];
}

/** The tools' own pages (`?debug` and `?listen`): what only they load is fetched when one is opened, never kept for every player. */
const TOOLS = /\/src\/(debug|listen)\.ts$/;

/**
 * The files the worker keeps (order 123, #395 item 2): every asset, and every chunk the first script reaches by its imports, static or
 * lazy, without passing through a tool's page (`TOOLS`). So `?debug`'s chunk and what it alone brings (the grain study, the scripted
 * routes), and the listening page's, about 44 kB gzipped, are not fetched by every installed worker; asked for, they come from the network.
 */
export function forPlayers(bundle: Record<string, Out>): Set<string> {
  const kept = new Set(Object.keys(bundle).filter((f) => bundle[f].type === "asset"));
  const go = (f: string) => {
    const c = bundle[f];
    if (!c || kept.has(f) || (c.facadeModuleId && TOOLS.test(c.facadeModuleId))) return;
    kept.add(f);
    for (const n of [...(c.imports ?? []), ...(c.dynamicImports ?? [])]) go(n);
  };
  for (const f of Object.keys(bundle)) if (bundle[f].isEntry) go(f);
  return kept;
}

/** `worker.ts` as plain JavaScript: its types gone, its `export`s with them, ready to be called in `sw.js`. */
export async function workerCode(): Promise<string> {
  const file = fileURLToPath(new URL("./worker.ts", import.meta.url));
  const { code } = await transformWithEsbuild(readFileSync(file, "utf8"), file, { loader: "ts", format: "esm", target: "es2019" });
  // esbuild gathers the exports in a closing `export { ... };`, which goes whole; an `export` left before a declaration goes too.
  return code.replace(/^export \{[^}]*\};?\n?/gm, "").replace(/^export /gm, "");
}

/** `sw.js`: the worker for a build whose files are `files` (the page as ""), or the way back. */
export async function workerFile(away: boolean, kept: { build: string; scope: string; first: string; files: string[] }): Promise<string> {
  const head = `// Vikingfjorden's service worker (order 110, ADR 0092), written by the build from apps/viking/src/home/worker.ts${away ? ": the way back" : ""}.\n"use strict";\n`;
  return head + (await workerCode()) + (away ? "away(self);\n" : `keeper(self, ${JSON.stringify(kept)});\n`);
}

export function homeScreen(away = awayBuild(process.env)): Plugin {
  let base = "/viking/";
  return {
    name: "home-screen",
    apply: "build",
    configResolved: (config) => void (base = config.base),
    // After Vite's own plugins have written the page and the chunks, so the worker's list is every file the build writes.
    enforce: "post",
    async generateBundle(_options, bundle) {
      for (const [fileName, source] of Object.entries(iconFiles())) this.emitFile({ type: "asset", fileName, source });
      this.emitFile({ type: "asset", fileName: "manifest.json", source: manifest(base) });
      const first = Object.values(bundle).find((f) => f.type === "chunk" && f.isEntry);
      if (!first) return this.error("home-screen: the build has no first script");
      const names = Object.keys(bundle).filter((f) => f !== "sw.js" && !f.endsWith(".map")).sort();
      if (!names.includes("index.html")) return this.error("home-screen: the build has no index.html");
      const hash = createHash("sha256");
      for (const f of names) {
        const out = bundle[f];
        hash.update(f).update(out.type === "chunk" ? out.code : typeof out.source === "string" ? out.source : Buffer.from(out.source));
      }
      const played = forPlayers(bundle as unknown as Record<string, Out>);
      const files = ["", ...names.filter((f) => f !== "index.html" && played.has(f))];
      const kept = { build: hash.digest("hex").slice(0, 12), scope: base, first: first.fileName, files };
      this.emitFile({ type: "asset", fileName: "sw.js", source: await workerFile(away, kept) });
    }
  };
}
