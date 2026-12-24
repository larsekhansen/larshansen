// What a frame costs the first time a piece of the world is drawn (order 125, ADR 0103). `glance/perf.ts` draws one still place fifty times
// and takes the mean, which hides the first drawing; this plays each level by its own scripted route, at the speed it is run, from a cold
// page, draws the frames he would see and names every frame that took much longer than its neighbours, with what was made in it.
//
//   bun tools/first.ts <dist> [--phone=iphone] [--levels=akershus,bygdoy] [--every=2] [--over=12] [--passes=2] [--port=5185] [--out=<file.jsonl>] [--runs | --ways] [--query=nolight]
//
// <dist> is a built game (`apps/viking/dist`), served from here with one script put into its page. For each level:
//   the run (`--runs`, one browser): the page's first frame, then the whole route, a frame every `--every` steps (2: the frames a second of a
//     slow phone and of this Pi; 1: a fast one's), each timed; a frame is over when it took `--over` ms more than the median of the twenty
//     round it AND something was made in it (a canvas, or a piece kept by its key); "slow, nothing made" is the machine's own. The browser
//     clears up when it likes, 12 to 60 ms in some frame or other; the game plays the same steps each time, so with `--passes=2` (what it
//     does if not told) each frame counts at the quicker of two passes: what is made is in both, the clearing up hardly ever.
//   the ways in (`--ways`, one browser): from the line's map as through a T-bane door, cold; drawn again; out to the map and in again; after a
//     lost life: the first frame of each against the same frame drawn again.
// Printed: a line a level, then its frames over the limit. `--out` keeps everything measured, a line a pass. Alone on the machine: it is a clock.
import { appendFileSync, existsSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { phoneOf, phonePrefs } from "../../../tools/shots";

const LEVELS = "langkaia akershus radhuset slottet holmenkollen akerselva nordmarka stortinget ekeberg nabolaget bygdoy vigelandsparken korketrekkeren ostensjovannet bjorvika gamlebyen encore".split(" ");
const args = process.argv.slice(2);
const opt = (name: string, or: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3) ?? or;
const dist = args.find((a) => !a.startsWith("--"));
const phone = phoneOf(opt("phone", "iphone"));
if (!dist || !existsSync(join(dist, "index.html")) || !phone) {
  console.error("usage: bun tools/first.ts <dist> [--phone=iphone] [--levels=a,b] [--every=2] [--over=12] [--passes=2] [--port=5185] [--out=<file.jsonl>] [--runs | --ways] [--query=nolight]");
  process.exit(2);
}
const PORT = Number(opt("port", "5185"));
const OVER = Number(opt("over", "12"));
const EVERY = Math.max(1, Number(opt("every", "2")));
const PASSES = Math.max(1, Number(opt("passes", "2")));
const OUT = opt("out", "");
const QUERY = opt("query", "");
const levels = opt("levels", LEVELS.join()).split(",");
const passes = args.includes("--runs") ? ["run"] : args.includes("--ways") ? ["ways"] : ["run", "ways"];
const PASS_MS = 300_000;

/** What is measured, in the page. */
interface Frame {
  step: number;
  x: number;
  ms: number;
  /** What was made in it: a kept piece's key or a canvas's size, and the ms since the one before (its own making, and what was drawn between). */
  made?: string[];
}
interface Pass {
  level: string;
  pass: string;
  /** Which opening of a browser this answers: one that was slow to die once answered for the next. */
  ask?: string;
  error?: string;
  /** Frames whose drawing threw. */
  threw?: string[];
  /** The page's first frame, and the same drawn again. */
  first?: [number, number];
  frames?: Frame[];
  /** Megapixels of canvas made by the end, how many canvases. */
  mp?: number;
  canvases?: number;
  /** The page's size and its picture's, in art pixels. */
  size?: string;
  ended?: string;
  ways?: Record<string, [number, number, string[]]>;
}

/** Put into the page before its own code: notes what is made, and drives the game by its `?debug` hooks. */
const inPage = (every: number) => {
  let made: string[] | null = null;
  let last = 0;
  let n = 0;
  const note = (what: string) => {
    if (!made) return;
    const at = performance.now();
    made.push(`${what} ${(at - last).toFixed(1)}`);
    last = at;
  };
  const make = document.createElement.bind(document);
  const canvases: HTMLCanvasElement[] = [];
  document.createElement = ((tag: string, o?: ElementCreationOptions) => {
    const e = make(tag, o);
    if (tag === "canvas") canvases.push(e as HTMLCanvasElement);
    return e;
  }) as typeof document.createElement;
  // A piece is kept by its key in a Map: what goes in, when its value is a canvas or holds one or its runs, is a piece made just now.
  const set = Map.prototype.set;
  Map.prototype.set = function (k: unknown, v: unknown) {
    if (made && v && typeof v === "object") {
      const o = v as Record<string, unknown> & { width?: number; h?: number; canvas?: HTMLCanvasElement; whole?: HTMLCanvasElement };
      const c = v instanceof HTMLCanvasElement ? v : o.canvas instanceof HTMLCanvasElement ? o.canvas : o.whole instanceof HTMLCanvasElement ? o.whole : null;
      if (c || o.runs) note(`${typeof k === "string" ? (k.length > 60 ? `${k.slice(0, 57)}...` : k) : o.runs ? "piece" : "a piece's canvas"}${v instanceof HTMLCanvasElement ? ` ${v.width}x${v.height}` : ""}`);
    }
    return set.call(this, k, v);
  };
  const pause = (ms: number) => new Promise((r) => setTimeout(r, ms));
  const send = (o: object) => fetch("/done", { method: "POST", body: JSON.stringify({ ...o, ask: new URLSearchParams(location.search).get("ask") }) });
  const threw: string[] = [];
  // The page's first drawing of a scene: from its first mark on a canvas to the end of that task, where the drawing is all it does.
  const P = CanvasRenderingContext2D.prototype;
  let burst = 0;
  let longest = 0;
  const clear = P.clearRect;
  P.clearRect = function (...a) {
    if (!burst) {
      const from = (burst = performance.now());
      void Promise.resolve().then(() => ((longest = Math.max(longest, performance.now() - from)), (burst = 0)));
    }
    return clear.apply(this, a);
  };
  // biome-ignore lint: the page's own debug object
  const game = () => (window as any).__game;
  const ready = async (level: string) => {
    for (let i = 0; i < 1200; i++) {
      try {
        // Read, not only there: a level's own code comes after the page's (and asked for too early it throws).
        if (game()?.play?.body && game().level.id === level) return true;
      } catch {}
      await pause(50);
    }
    return false;
  };
  /** One frame as the loop draws it, timed. */
  const frame = (elapsed: number): [number, string[]] => {
    made = [];
    n = canvases.length;
    const from = (last = performance.now());
    try {
      game().draw(1, elapsed, elapsed);
    } catch (e) {
      threw.push(`${e} ${(e as Error).stack?.split("\n").slice(0, 5).join(" < ") ?? ""}`);
    }
    const ms = performance.now() - from;
    const what = made;
    made = null;
    for (; n < canvases.length; n++) what.push(`canvas ${canvases[n].width}x${canvases[n].height}`);
    return [+ms.toFixed(1), what];
  };
  const size = () => `${innerWidth}x${innerHeight}@${devicePixelRatio}, ${game().view.w}x${game().view.h}`;
  const total = () => canvases.reduce((s, c) => s + c.width * c.height, 0) / 1e6;
  const go = async () => {
    const q = new URLSearchParams(location.search);
    const level = q.get("level") ?? q.get("way")!;
    if (q.has("way")) {
      const ways: Record<string, [number, number, string[]]> = {};
      if (!(await ready("kart"))) return send({ level, pass: "ways", error: "the map did not come" });
      await pause(2500);
      frame(16);
      const enter = async (name: string) => {
        location.hash = `#${level}`;
        if (!(await ready(level))) throw new Error(`${level} did not come`);
        await pause(300);
        const [ms, what] = frame(16);
        const again = Math.min(...[0, 1, 2, 3, 4].map(() => frame(0)[0]));
        ways[name] = [ms, again, what];
      };
      const leave = async () => {
        location.hash = "#kart";
        await ready("kart");
        await pause(300);
        frame(16);
      };
      await enter("cold");
      await leave();
      await enter("again");
      // A lost life where he stands: the rules send him back to the start (or his flag).
      const p = game().play;
      for (let i = 0; i < 20; i++) game().tick();
      frame(16);
      p.hearts = 0;
      for (let i = 0; i < 90; i++) game().tick();
      const [ms, what] = frame(16);
      ways["a life lost"] = [ms, Math.min(...[0, 1, 2].map(() => frame(0)[0])), what];
      return send({ level, pass: "ways", ways, threw, mp: +total().toFixed(1), canvases: canvases.length });
    }
    if (!(await ready(level))) return send({ level, pass: "run", error: "the level did not come" });
    const opening = longest;
    await pause(2500);
    const again = Math.min(...[0, 1, 2, 3, 4].map(() => frame(0)[0]));
    const frames: object[] = [];
    let steps = 0;
    let ended = "15000 steps";
    const g = game();
    while (steps < Number(q.get("most") ?? 15000)) {
      for (let i = 0; i < every; i++) g.tick();
      steps += every;
      if (g.state.finished || g.state.card || g.level.id !== level) {
        ended = g.state.card ? `the ${g.state.card} card` : "the end";
        break;
      }
      const [ms, what] = frame((every * 1000) / 60);
      frames.push({ step: steps, x: Math.round(g.play.body.x), ms, ...(what.length ? { made: what } : {}) });
      // The page breathes, as between two frames: files it asked for arrive, and the browser clears up after the frame, not in one.
      await pause(0);
    }
    return send({ level, pass: "run", first: [+opening.toFixed(1), again], frames, threw, mp: +total().toFixed(1), canvases: canvases.length, size: size(), ended });
  };
  go().catch((e) => send({ level: location.search, pass: "?", error: `${e} ${e?.stack ?? ""}` }));
};

let asked = 0;
let came: (p: Pass) => void = () => undefined;
const headers = { "Cross-Origin-Opener-Policy": "same-origin", "Cross-Origin-Embedder-Policy": "require-corp" };
const server = Bun.serve({
  port: PORT,
  async fetch(req) {
    const { pathname } = new URL(req.url);
    if (pathname === "/done") {
      const p = (await req.json()) as Pass;
      if (p.ask === String(asked)) came(p);
      return new Response("ok", { headers });
    }
    // The game in a frame of the phone's own size: a headless window without `--screenshot` is never as narrow as a phone.
    if (pathname === "/phone") {
      const game = new URL(req.url).searchParams.get("at")!;
      return new Response(`<!doctype html><body style="margin:0"><iframe src="${game.replaceAll("&", "&amp;")}" style="border:0;width:${phone.w}px;height:${phone.h}px"></iframe>`, { headers: { ...headers, "content-type": "text/html" } });
    }
    const file = pathname.replace(/^\/viking\//, "") || "index.html";
    const path = join(dist!, file);
    if (file.includes("..") || !existsSync(path)) return new Response("no", { status: 404, headers });
    if (file !== "index.html") return new Response(Bun.file(path), { headers });
    const html = await Bun.file(path).text();
    return new Response(html.replace("<head>", () => `<head><script>(${inPage.toString()})(${EVERY})</script>`), { headers: { ...headers, "content-type": "text/html" } });
  }
});

/** One address in a browser of its own (a cold page), until it has sent what it measured. */
async function open(query: string, level: string, pass: string): Promise<Pass> {
  const profile = mkdtempSync(join(tmpdir(), "first-"));
  writeFileSync(join(profile, "user.js"), phonePrefs(phone!.dpr, true).join("\n"));
  const got = new Promise<Pass>((done) => (came = done));
  const at = `/viking/?debug&told&quality=4&steps=0&ask=${++asked}${QUERY ? `&${QUERY}` : ""}${query}`;
  const url = `http://localhost:${PORT}/phone?at=${encodeURIComponent(at)}`;
  const browser = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", profile, "--window-size=1400,1400", url], { stdout: "ignore", stderr: "ignore" });
  const timer = new Promise<Pass>((done) => setTimeout(() => done({ level, pass, error: "no answer in five minutes" }), PASS_MS));
  const r = await Promise.race([got, timer]);
  browser.kill();
  await browser.exited;
  rmSync(profile, { recursive: true, force: true });
  return r;
}

const median = (a: number[]) => [...a].sort((x, y) => x - y)[a.length >> 1];
/** Each frame's ms over the median of the twenty round it. */
export const overs = (f: { ms: number }[]) => f.map((o, i) => o.ms - median(f.slice(Math.max(0, i - 10), i + 11).map((e) => e.ms)));

/** The passes as one: the quicker of each frame. */
function quickest(all: Pass[]): Pass {
  const [a, ...rest] = all;
  for (const b of rest) {
    if (b.error || a.error) return a.error ? a : b;
    if (a.first && b.first) a.first = [Math.min(a.first[0], b.first[0]), Math.min(a.first[1], b.first[1])];
    a.frames?.forEach((f, i) => (f.ms = Math.min(f.ms, b.frames?.[i]?.step === f.step ? b.frames[i].ms : f.ms)));
    for (const [k, w] of Object.entries(a.ways ?? {})) (w[0] = Math.min(w[0], b.ways![k][0])), (w[1] = Math.min(w[1], b.ways![k][1]));
  }
  return a;
}

console.log(`${dist}, ${opt("phone", "iphone")}, a frame every ${EVERY} steps, over ${OVER} ms, the quicker of ${PASSES} passes`);
for (const level of levels) {
  for (const pass of passes) {
    const all: Pass[] = [];
    for (let i = 0; i < PASSES; i++) {
      all.push(await open(pass === "run" ? `&auto&level=${level}` : `&way=${level}#kart`, level, pass));
      if (OUT) appendFileSync(OUT, `${JSON.stringify({ phone: opt("phone", "iphone"), dist, ...all[i] })}\n`);
    }
    const r = quickest(all);
    if (r.threw?.length) console.log(`${level} ${pass}: ${r.threw.length} frames threw: ${r.threw[0]}`);
    if (r.error) {
      console.log(`${level} ${pass}: ${r.error}`);
      continue;
    }
    if (r.ways) {
      console.log(`${level} ways in: ${Object.entries(r.ways).map(([k, [a, b]]) => `${k} ${a} (again ${b})`).join(", ")}`);
      continue;
    }
    const f = r.frames!;
    const d = overs(f);
    const over = f.map((o, i) => ({ ...o, by: d[i] })).filter((o) => o.by > OVER);
    const bad = over.filter((o) => o.made);
    const most = Math.max(...f.map((o, i) => (o.made ? d[i] : 0)));
    console.log(
      `${level} run: ${f.length} frames to ${r.ended}, median ${median(f.map((o) => o.ms))} ms; ${bad.length} over by something made, the most ${most.toFixed(1)}; ${over.length - bad.length} slow with nothing made; first frame ${r.first![0]} (again ${r.first![1]}); ${r.mp} MP in ${r.canvases} canvases; ${r.size}`
    );
    for (const o of bad.sort((a, b) => b.by - a.by).slice(0, 12)) {
      const what = [...o.made!].sort((a, b) => Number(b.split(" ").at(-1)) - Number(a.split(" ").at(-1)) || 0);
      console.log(`  step ${o.step} x ${o.x}: ${o.ms} ms, ${o.by.toFixed(1)} over; ${o.made!.length} made: ${what.slice(0, 3).join("; ")}`);
    }
  }
}
server.stop(true);
process.exit(0);
