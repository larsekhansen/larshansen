// The built game in a headless Firefox at its plain address, stepped (docs in README.md beside this). Nothing of `?debug` is asked for: time is the page's own
// pictures, and those are given out here one at a time, a sixtieth of a second each. So a whole sitting is the same game a visitor has, and a save of its own.
//
// Two things are done to the files as they are handed out, and nothing else: where a level begins it is kept hold of (`__sat`), and the raven tells where he is,
// as he does under `?debug`. Without them the player would be blind. Nothing in the game reads either. If a build no longer has the places, it says so and stops.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { phoneOf, phonePrefs } from "../../../../tools/shots";

export interface Page {
  js<T>(body: string): Promise<T>;
  /** The screen, at the phone's own pixels. */
  shot(): Promise<Uint8Array>;
  close(): Promise<void>;
}

/** What is put into the build on its way out: where, and how often it has to be found in all the files together. */
const EARS: [RegExp, string][] = [
  // `newPlay` in `game/play.ts`: a level, or the map, as it begins.
  [/return(\{def:\w+,map:\w+,body:)/g, "return globalThis.__sat=$1"],
  // `state` in `alive/company.ts`: the raven's, given to the stage under `?debug` alone.
  [/\w+\.has\("debug"\)&&typeof document<"u"&&(Object\.assign\([^;]{0,90}\{company:)/g, "$1"]
];

export async function openPage(dist: string, o: { phone: string; port: number; lang: "nb" | "en"; hands: string; save?: Record<string, string> }): Promise<Page> {
  const phone = phoneOf(o.phone);
  if (!phone) throw new Error(`no phone called ${o.phone}`);
  const files = new Map<string, string>();
  const found = EARS.map(() => 0);
  for (const f of new Bun.Glob("assets/*.js").scanSync(dist)) {
    const was = await Bun.file(join(dist, f)).text();
    let is = was;
    EARS.forEach(([at, to], i) => (is = is.replace(at, (...m) => (found[i]++, to.replace("$1", m[1])))));
    if (is !== was) files.set(f, is);
  }
  if (found.some((n) => n !== 1)) throw new Error(`${dist}: the places where the player listens were found ${found.join(" and ")} times, and not once each (EARS in tools/sitting/page.ts)`);
  const server = Bun.serve({
    port: o.port,
    hostname: "127.0.0.1",
    async fetch(req) {
      const file = new URL(req.url).pathname.replace(/^\/viking\//, "") || "index.html";
      const js = { headers: { "content-type": "text/javascript" } };
      if (file === "__hands.js") return new Response(o.hands, js);
      if (files.has(file)) return new Response(files.get(file)!, js);
      const f = Bun.file(join(dist, file));
      return file.includes("..") || !(await f.exists()) ? new Response("no", { status: 404 }) : new Response(f);
    }
  });
  const profile = mkdtempSync(join(tmpdir(), "sitting-"));
  const prefs = [...phonePrefs(phone.dpr, true), `user_pref("remote.active-protocols", 1);`, `user_pref("dom.serviceWorkers.enabled", false);`, `user_pref("intl.accept_languages", "${o.lang === "nb" ? "nb-NO, nb" : "en-GB, en"}");`];
  writeFileSync(join(profile, "user.js"), prefs.join("\n"));
  const firefox = Bun.spawn(["nice", "-n", "5", "firefox", "--headless", "--no-remote", "--profile", profile, `--remote-debugging-port=${o.port + 1}`, `--window-size=${phone.w},${phone.h + 200}`, "about:blank"], { stdout: "ignore", stderr: "ignore" });
  // (`firefox` is a script here, and what it starts outlives it: that is stopped first, by who started it.)
  const end = () => (Bun.spawnSync(["pkill", "-9", "-P", String(firefox.pid)]), firefox.kill(9), rmSync(profile, { recursive: true, force: true }));
  for (const e of ["SIGTERM", "SIGINT", "uncaughtException", "unhandledRejection"]) process.on(e, (x: unknown) => (console.error(x), end(), process.exit(1)));
  const ws = await connect(`ws://127.0.0.1:${o.port + 1}/session`);
  let id = 0;
  const waiting = new Map<number, { ok: (v: any) => void; no: (e: Error) => void }>();
  ws.onmessage = (m) => {
    const d = JSON.parse(String(m.data));
    const w = waiting.get(d.id);
    if (!w) return;
    waiting.delete(d.id);
    d.type === "error" ? w.no(new Error(`${d.error}: ${d.message}`)) : w.ok(d.result);
  };
  const send = (method: string, params: object) => new Promise<any>((ok, no) => (waiting.set(++id, { ok, no }), ws.send(JSON.stringify({ id, method, params }))));
  await send("session.new", { capabilities: {} });
  const context = (await send("browsingContext.getTree", {})).contexts[0].context as string;
  const js = async (body: string) => {
    const r = await send("script.evaluate", { expression: `(async () => { ${body} })()`, target: { context }, awaitPromise: true });
    if (r.type === "exception") throw new Error(r.exceptionDetails.text);
    return r.result.value === undefined ? undefined : JSON.parse(r.result.value);
  };
  await send("browsingContext.setViewport", { context, viewport: { width: phone.w, height: phone.h } });
  // Pictures are given when they are asked for (`__pump`), a sixtieth of a second apart and a hair more (so that each is one step and never none or two), to whoever in the page has asked for one. What breaks is written down.
  const pump = `(() => { let q = new Map(), id = 0, t = 0; window.requestAnimationFrame = (f) => (q.set(++id, f), id); window.cancelAnimationFrame = (i) => void q.delete(i);
    window.__pump = () => { t += 1000 / 60 + 0.0005; const now = q; q = new Map(); for (const f of now.values()) f(t); return now.size; };
    window.__broke = []; addEventListener("error", (e) => window.__broke.push(String(e.message))); addEventListener("unhandledrejection", (e) => window.__broke.push(String(e.reason)));
    ${o.save ? `if (!sessionStorage.getItem("sat")) { sessionStorage.setItem("sat", "1"); for (const [k, v] of Object.entries(${JSON.stringify(o.save)})) localStorage.setItem(k, v); }` : ""} })()`;
  await send("script.addPreloadScript", { functionDeclaration: `() => { ${pump} }` });
  await send("browsingContext.navigate", { context, url: `http://127.0.0.1:${o.port}/viking/`, wait: "complete" });
  await js(`await import("/viking/__hands.js");`);
  return {
    js,
    shot: async () => Buffer.from((await send("browsingContext.captureScreenshot", { context, origin: "viewport" })).data, "base64"),
    async close() {
      await Promise.race([send("browser.close", {}).catch(() => undefined), Bun.sleep(3000)]);
      await Promise.race([firefox.exited, Bun.sleep(5000)]);
      end();
      server.stop(true);
    }
  };
}

async function connect(url: string): Promise<WebSocket> {
  for (let i = 0; i < 120; i++) {
    const ws = new WebSocket(url);
    const ok = await new Promise<boolean>((r) => ((ws.onopen = () => r(true)), (ws.onerror = () => r(false))));
    if (ok) return ws;
    await Bun.sleep(250);
  }
  throw new Error("Firefox did not answer");
}
