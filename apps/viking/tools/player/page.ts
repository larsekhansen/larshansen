// The game in a headless Firefox, held still between looks (docs in README.md beside this). Driven over WebDriver BiDi, Firefox's own
// remote control: real key presses, and pictures of the whole page as a phone shows it (bar, pad and cards with it, not only the canvas).
// The page is opened with `?debug&steps=0`, so nothing moves until `run` steps it.
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { phoneOf, phonePrefs } from "../../../../tools/shots";

/** The pad's words for the keys. The shield, the duck on the sledge and down are one key, as on the page. */
export const KEYS = { left: "\uE012", right: "\uE014", up: "\uE013", down: "\uE015", jump: " ", dash: "\uE008", enter: "\uE007" } as const;
export type Key = keyof typeof KEYS;

/** What the page knows, for the log only: the player is never told. */
export interface Facts {
  step: number;
  level: string;
  x: number;
  y: number;
  ground: boolean;
  hearts: number;
  lives: number;
  coins: number;
  finished: boolean;
}

export interface Page {
  /** Holds exactly these keys, then plays `steps` steps (60 a second), every one drawn. */
  run(keys: Key[], steps: number): Promise<void>;
  /** The screen in base64, at the phone's own pixels: PNG, or for a film JPEG, which is much quicker to make and to read. */
  shot(jpeg?: boolean): Promise<string>;
  facts(): Promise<Facts>;
  close(): Promise<void>;
}

export async function openPage(dist: string, query: string, phoneName: string, port: number): Promise<Page> {
  const phone = phoneOf(phoneName);
  if (!phone) throw new Error(`no phone called ${phoneName}`);
  const server = Bun.serve({
    port,
    hostname: "127.0.0.1",
    async fetch(req) {
      const file = new URL(req.url).pathname.replace(/^\/viking\//, "") || "index.html";
      const f = Bun.file(join(dist, file));
      return file.includes("..") || !(await f.exists()) ? new Response("no", { status: 404 }) : new Response(f);
    }
  });
  const profile = mkdtempSync(join(tmpdir(), "player-"));
  writeFileSync(join(profile, "user.js"), [...phonePrefs(phone.dpr, true), `user_pref("remote.active-protocols", 1);`, `user_pref("dom.serviceWorkers.enabled", false);`].join("\n"));
  const firefox = Bun.spawn(["nice", "-n", "10", "firefox", "--headless", "--no-remote", "--profile", profile, `--remote-debugging-port=${port + 1}`, `--window-size=${phone.w},${phone.h + 200}`, "about:blank"], { stdout: "ignore", stderr: "ignore" });

  const ws = await connect(`ws://127.0.0.1:${port + 1}/session`);
  let id = 0;
  const waiting = new Map<number, { ok: (v: any) => void; no: (e: Error) => void }>();
  ws.onmessage = (m) => {
    const d = JSON.parse(String(m.data));
    const w = waiting.get(d.id);
    if (!w) return;
    waiting.delete(d.id);
    d.type === "error" ? w.no(new Error(`${d.error}: ${d.message}`)) : w.ok(d.result);
  };
  const send = (method: string, params: object) =>
    new Promise<any>((ok, no) => {
      waiting.set(++id, { ok, no });
      ws.send(JSON.stringify({ id, method, params }));
    });
  await send("session.new", { capabilities: {} });
  const context = (await send("browsingContext.getTree", {})).contexts[0].context as string;
  const js = async (body: string) => {
    const r = await send("script.evaluate", { expression: `(async () => { ${body} })()`, target: { context }, awaitPromise: true });
    if (r.type === "exception") throw new Error(r.exceptionDetails.text);
    return r.result.value === undefined ? undefined : JSON.parse(r.result.value);
  };
  await send("browsingContext.setViewport", { context, viewport: { width: phone.w, height: phone.h } });
  await send("browsingContext.navigate", { context, url: `http://127.0.0.1:${port}/viking/${query}`, wait: "complete" });
  await js(`for (let i = 0; i < 600; i++) { try { if (window.__game?.play?.body) return; } catch {} await new Promise((r) => setTimeout(r, 50)); } throw new Error("the game did not start");`);
  await Bun.sleep(1500);

  let down: Key[] = [];
  const hold = async (keys: Key[]) => {
    const actions = [
      ...down.filter((k) => !keys.includes(k)).map((k) => ({ type: "keyUp", value: KEYS[k] })),
      ...keys.filter((k) => !down.includes(k)).map((k) => ({ type: "keyDown", value: KEYS[k] }))
    ];
    if (actions.length) await send("input.performActions", { context, actions: [{ type: "key", id: "hands", actions }] });
    down = [...keys];
  };
  return {
    async run(keys, steps) {
      await hold(keys);
      await js(`const g = window.__game; for (let i = 0; i < ${steps}; i++) { g.tick(); g.draw(1, 1000 / 60); if (i % 10 === 9) await new Promise((r) => setTimeout(r, 0)); }`);
    },
    shot: async (jpeg) => (await send("browsingContext.captureScreenshot", { context, origin: "viewport", ...(jpeg ? { format: { type: "image/jpeg", quality: 0.92 } } : {}) })).data,
    facts: () =>
      js(`const g = window.__game, p = g.play, b = p.body; return JSON.stringify({ step: g.state.steps, level: g.level.id, x: Math.round(b.x), y: Math.round(b.y), ground: !!b.onGround,
        hearts: p.hearts, lives: p.lives, coins: p.skilling.filter((s) => s.at !== null).length, finished: !!g.state.finished });`),
    async close() {
      ws.close();
      firefox.kill();
      await firefox.exited;
      server.stop(true);
      rmSync(profile, { recursive: true, force: true });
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
