// The colours each layer of a picture shows (order 82, the colour script): each place is opened with `?debug&layers`, the page counts
// the colours its sky, far layers, mid-ground, street, near band and whole picture show as a player sees them (`layers` in
// `src/debug.ts`) and sends them here; they go into a file a line a place, which `strip.py` makes the colour strip of.
//
//   bun tools/glance/colours.ts [--size=844x390] [--port=5187] <out.jsonl> <base> <places.tsv>
//
// <base> is where the built game is served, as http://localhost:5184. Each line of the places file is a name, a tab, and the address's
// path and query (as `perf.ts` takes them). Every place is measured in one browser, as `perf.ts` does: headless Firefox opens a small page
// served here, which opens each place in turn in a frame filling the window and waits for its line before it opens the next; the game is
// served through this tool, so the small page empties the game's storage before each place, as a fresh browser had it.

import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const args = process.argv.slice(2);
const opt = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const [out, base, list] = args.filter((a) => !a.startsWith("--"));
if (!out || !base || !list) {
  console.error("usage: bun tools/glance/colours.ts [--size=844x390] [--port=5187] <out.jsonl> <base> <places.tsv>");
  process.exit(2);
}
const [w, h] = (opt("size") ?? "844x390").split("x").map(Number);
const PORT = Number(opt("port") ?? 5187);
/** How long a place may take to send its line. */
const PLACE_MS = 40_000;
const GIF = Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"), (c) => c.charCodeAt(0));

const places: { name: string; url: string }[] = [];
for (const line of readFileSync(list, "utf8").split("\n")) {
  if (!line.trim() || line.startsWith("#")) continue;
  const [name, path] = line.split("\t");
  const [front, hash] = path.split("#");
  places.push({ name, url: `${front}&layers&post=${PORT}&name=${encodeURIComponent(name)}${hash ? `#${hash}` : ""}` });
}

const lines = new Map<string, string>();
const came = new Map<string, () => void>();
const lineOf = (name: string, ms: number) =>
  lines.has(name)
    ? Promise.resolve()
    : new Promise<void>((done) => {
        const timer = setTimeout(done, ms);
        came.set(name, () => {
          clearTimeout(timer);
          done();
        });
      });
let finished: () => void = () => undefined;
const allDone = new Promise<void>((done) => (finished = done));

const driver = () => `<!doctype html>
<html><head><meta charset="utf-8"><title>colours</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{position:fixed;left:0;top:0;width:100%;height:100%;border:0}img{position:fixed;left:0;top:0;width:1px;height:1px;opacity:0}</style>
</head><body><iframe src="about:blank"></iframe><img src="/slow" alt="">
<script>
const places = ${JSON.stringify(places)};
const frame = document.querySelector("iframe");
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
(async () => {
  for (const p of places) {
    frame.src = "about:blank";
    await pause(30);
    try { localStorage.clear(); sessionStorage.clear(); } catch {}
    frame.src = p.url;
    await fetch("/wait?name=" + encodeURIComponent(p.name)).then((r) => r.text()).catch(() => "");
  }
  frame.src = "about:blank";
  await fetch("/done");
})();
</script></body></html>`;

const server = Bun.serve({
  port: PORT,
  hostname: "localhost",
  idleTimeout: 0,
  async fetch(req) {
    const u = new URL(req.url);
    const name = u.searchParams.get("name") ?? "";
    if (u.pathname === "/layers" && req.method === "POST") {
      lines.set(name, await req.text());
      came.get(name)?.();
      return new Response("ok", { headers: { "access-control-allow-origin": "*" } });
    }
    if (u.pathname === "/wait") {
      await lineOf(name, PLACE_MS);
      return new Response(lines.has(name) ? "ok" : "timeout", { headers: { "cache-control": "no-store" } });
    }
    if (u.pathname === "/done") {
      finished();
      return new Response("ok");
    }
    if (u.pathname === "/slow") {
      await allDone;
      return new Response(GIF, { headers: { "content-type": "image/gif", "cache-control": "no-store" } });
    }
    if (u.pathname === "/drive") return new Response(driver(), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
    // The game, from where it is served, so it shares this page's origin.
    const got = await fetch(`${base}${u.pathname}${u.search}`);
    const headers = new Headers(got.headers);
    headers.delete("content-encoding");
    headers.delete("content-length");
    return new Response(await got.arrayBuffer(), { status: got.status, headers });
  }
});

const started = performance.now();
const profile = mkdtempSync(join(tmpdir(), "colours-"));
try {
  const proc = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", profile, `--window-size=${w},${h}`, "--screenshot", join(profile, "shot.png"), `http://localhost:${PORT}/drive`], { stdout: "ignore", stderr: "ignore" });
  const timer = setTimeout(() => proc.kill(), 60_000 + places.length * (PLACE_MS + 5_000));
  await proc.exited;
  clearTimeout(timer);
} finally {
  rmSync(profile, { recursive: true, force: true });
}
server.stop(true);
writeFileSync(out, places.filter((p) => lines.has(p.name)).map((p) => lines.get(p.name)!).join("\n") + "\n");
const missing = places.filter((p) => !lines.has(p.name)).map((p) => p.name);
console.log(`${places.length - missing.length} of ${places.length} places in ${((performance.now() - started) / 1000).toFixed(0)} s${missing.length ? `; missing: ${missing.join(", ")}` : ""}`);
if (missing.length) process.exit(1);
