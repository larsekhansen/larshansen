// Every word the game shows in play, put on the screen one after another and measured (order 60): each level's signs, every speech
// bubble (a sign's, a boss's lines, his own at the shield and the feather, a shut door's), the talk panel and the encore's shouted
// lines, the touch pad's notes on the help line, the place's name on its plate, the bar during a level, the pad's own labels, the
// line map's station boards, the mound's words on the map, and the maze inside the page (the raven's start lines, its help line).
//
//   bun tools/words.ts [--viking=http://localhost:5184] [--port=5197] [--sizes=360x640,390x844,430x932,667x375,844x390]
//                      [--langs=en,nb] [--safe=none,notch] [--only=langkaia,kart,maze] [--dpr=3] <outDir>
//
// For each size, language and safe area (none, or the pretended notch and home bar: `upright` standing, `sides` on its side) one
// headless Firefox, a phone's profile (`profile` in `tools/links.ts`: a pixel ratio of 3, a coarse pointer, the language asked
// for), opens a small page of this tool's with the game in a frame of the same origin, as `tools/links.ts` does, and drives the
// game through `window.__game` (`?debug`): every level (`&auto&steps=0`), the map with every station cleared and with none, and
// the maze's seven levels inside the page. In a level, first each sign with him standing at it four ways (at the left end of where
// it speaks, facing it; under it facing either way; at its right end, facing it), the place's name taken away; then the level's
// scripted route stepped by hand, a frame drawn whenever something starts to speak (a sign first in reach, a boss's line a sixth of a second, a
// second and two and a half seconds after it, the shield given, a note on the help line; at the encore every third of a second),
// and where a boss first speaks every other line of its words said there as `?debug&say` says it. Each frame is drawn by the page
// (`still`) with the words' canvas listened to: every line of words drawn (its glyphs' box from `measureText`) and every plate
// filled; and the page's own elements read (the bar, the pad's controls, the help line).
//
// Faults, for every line of words but the boards in the world (a sign's or a door's name, a station's: they scroll with the street):
// `off` (a glyph outside the screen), `notch` (inside the screen, outside its safe area), `bar` (under the bar), `pad` (under a
// shown control), `help` (under the help line), `covered` (under a plate drawn after it: another bubble, the place's name, the talk
// panel), `slid` (a bubble no longer over the one who speaks: no plate over his x); and of the page's elements: the help line off the
// screen, its safe area or under a control, a word broken over two lines in it or in a control, a control's label wider than it.
// Writes `<outDir>/<size>-<lang>-<safe>.jsonl` (a line a frame: what was asked, where he stood, every line of words and its faults)
// and prints a line a frame with a fault; ends with 1 if any.

import { appendFileSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { profile } from "./links";

/** The levels, the encore, and their order. */
const LEVELS = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"];
/** The pretended notch and home bar (the kit's `safe.ts`): the insets, top, right, bottom, left. */
const SAFE: Record<string, [number, number, number, number]> = { upright: [47, 0, 34, 0], sides: [0, 47, 21, 47] };

export interface Visit {
  /** What is opened, under `/viking/`. */
  url: string;
  kind: "level" | "map" | "maze";
  name: string;
  safe: [number, number, number, number];
  lang: string;
  /** Words a door says when it does not open, by its id: on the map a shut station's (which `?debug` opens), in a level a padlocked door's. */
  shut?: Record<string, string>;
}

/** Every address one size, language and safe area asks for. */
export async function visits(w: number, h: number, lang: "en" | "nb", notch: boolean, only?: string[]): Promise<Visit[]> {
  const { KART_WORDS } = await import("../src/levels/kartArt");
  const { LINE, loadLevel } = await import("../src/levels/index");
  const { strings } = await import("../src/game/i18n");
  const preset = h > w ? "upright" : "sides";
  const safe: [number, number, number, number] = notch ? SAFE[preset] : [0, 0, 0, 0];
  const s = notch ? `&safe=${preset}` : "";
  const out: Visit[] = [];
  const want = (n: string) => !only || only.includes(n) || (n.startsWith("maze") && only.includes("maze"));
  for (const id of LEVELS)
    if (want(id)) {
      const def = await loadLevel(id);
      // A padlocked door (the kiosk's): its level's words or the page's "coming soon", by the doors the page builds (`soon`).
      const shut = Object.fromEntries(def.doors.map((d) => [d.id, def.soon?.[lang] ?? strings(lang).locked]));
      out.push({ url: `/viking/?debug&told&touch&level=${id}&auto&steps=0${s}#${id}`, kind: "level", name: id, safe, lang, shut });
    }
  if (want("kart")) {
    // Every station but the first, shut: what up at it says (the map's own words, `closed`).
    const shut = Object.fromEntries(LINE.slice(1).map((st, i) => [st.id, KART_WORDS[lang].closed(LINE[i].name)]));
    out.push({ url: `/viking/?debug&told&touch&cleared=all&seen${s}#kart`, kind: "map", name: "kart-all", safe, lang });
    out.push({ url: `/viking/?debug&told&touch${s}#kart`, kind: "map", name: "kart-none", safe, lang, shut });
  }
  for (let n = 1; n <= 7; n++) if (want(`maze${n}`)) out.push({ url: `/viking/?debug&told&touch&level=${n}&steps=30${s}#jernhaugen`, kind: "maze", name: `maze${n}`, safe, lang });
  return out;
}

/**
 * Runs in the tool's page with the game's window: puts every word of this visit on the screen and measures it. Returns a frame's
 * record for each frame drawn. Plain JavaScript once it is a string (it is sent as `census.toString()`).
 */
async function census(w: any, visit: Visit): Promise<unknown[]> {
  const d: Document = w.document;
  const g = w.__game;
  const frames: unknown[] = [];
  if (!g) return [{ tag: "load", faults: ["no window.__game"] }];
  const ui = d.getElementById("ui") as HTMLCanvasElement;
  const u = ui.getContext("2d") as any;
  const W = w.innerWidth;
  const H = w.innerHeight;
  const [st, sr, sb, sl] = visit.safe;
  const SIGN = "#fff4dc";
  const pause = () => new Promise((done) => setTimeout(done, 0));
  const meets = (a: any, b: any) => a.x0 < b.x1 && b.x0 < a.x1 && a.y0 < b.y1 && b.y0 < a.y1;
  const boxOf = (el: Element) => {
    const r = el.getBoundingClientRect();
    return { x0: r.left, y0: r.top, x1: r.right, y1: r.bottom };
  };
  const shown = (el: Element | null) => {
    if (!el || (el as HTMLElement).hidden) return false;
    for (let e: Element | null = el; e; e = e.parentElement) {
      const cs = w.getComputedStyle(e);
      if (cs.display === "none" || cs.visibility === "hidden" || (e as HTMLElement).hidden) return false;
    }
    return el.getClientRects().length > 0;
  };
  /** Words in an element broken over two lines: each word's own rectangles, more than one on different rows. */
  const broken = (el: Element) => {
    const out: string[] = [];
    const walker = d.createTreeWalker(el, 4);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      const text = n.textContent ?? "";
      for (const m of text.matchAll(/\S+/g)) {
        const r = d.createRange();
        r.setStart(n, m.index!);
        r.setEnd(n, m.index! + m[0].length);
        const rows = new Set([...r.getClientRects()].filter((q) => q.width > 0).map((q) => Math.round(q.top)));
        if (rows.size > 1) out.push(m[0]);
      }
    }
    return out;
  };
  const pad = d.getElementById("pad");
  const controls = () =>
    pad && shown(pad) && !pad.classList.contains("off") ? [...pad.querySelectorAll<HTMLElement>(".move, [data-action]")].filter((c) => shown(c) && !c.classList.contains("aside")) : [];

  const unit = () => g.view.k / g.view.dpr;
  const sxOf = (wx: number) => (wx - g.view.camXf) * unit();
  const syOf = (wy: number) => (wy - g.view.camYf) * unit();
  /** A boss's head on the screen: the troll's box's top, the plough's or the serpent's or Loki's top (a tile deep), or null. */
  const headBox = () => {
    const p = g.play;
    let t: { x: number; y: number; w: number } | null = null;
    if (p?.troll && p.def.trollRules) {
      const b = p.def.trollRules.box(p.troll);
      t = { x: b.x + b.w / 2, y: b.y, w: b.w };
    } else if (p?.boss) {
      const top = p.boss.rules.top(p.boss.state);
      t = { x: top.x, y: top.y, w: top.w ?? 32 };
    }
    return t ? { x0: sxOf(t.x - t.w / 2), x1: sxOf(t.x + t.w / 2), y0: syOf(t.y), y1: syOf(t.y + 16) } : null;
  };

  /** One frame drawn with the words' canvas listened to, and measured. `anchor`: the screen x of who speaks, for `slid`. */
  function snap(tag: string, anchor?: () => number | null) {
    const rec: any[] = [];
    let last: any = null;
    const keep = { fillText: u.fillText, roundRect: u.roundRect, fill: u.fill };
    const r = ui.getBoundingClientRect();
    const k = ui.width / r.width;
    const X = (v: number) => r.left + v / k;
    const Y = (v: number) => r.top + v / k;
    u.fillText = function (this: any, t: string, x: number, y: number, ...rest: number[]) {
      const m = this.measureText(t);
      const f = this.getTransform();
      if (String(t).trim())
        rec.push({ k: "t", t: String(t), fill: String(this.fillStyle), x0: X(f.a * (x - m.actualBoundingBoxLeft) + f.e), x1: X(f.a * (x + m.actualBoundingBoxRight) + f.e), y0: Y(f.d * (y - m.actualBoundingBoxAscent) + f.f), y1: Y(f.d * (y + m.actualBoundingBoxDescent) + f.f), a: this.globalAlpha });
      return keep.fillText.call(this, t, x, y, ...rest);
    };
    u.roundRect = function (this: any, x: number, y: number, ww: number, hh: number, ...rest: unknown[]) {
      const f = this.getTransform();
      last = { k: "p", x0: X(f.a * x + f.e), y0: Y(f.d * y + f.f), x1: X(f.a * (x + ww) + f.e), y1: Y(f.d * (y + hh) + f.f), filled: false };
      rec.push(last);
      return keep.roundRect.call(this, x, y, ww, hh, ...rest);
    };
    u.fill = function (this: any, ...a: unknown[]) {
      if (last) (last.filled = true), (last.fill = String(this.fillStyle));
      last = null;
      return keep.fill.apply(this, a);
    };
    try {
      if (visit.kind === "maze") g.maze?.render(1, 16);
      else g.still();
    } finally {
      delete u.fillText;
      delete u.roundRect;
      delete u.fill;
    }
    const bar = d.querySelector(".bar");
    const barBox = bar && shown(bar) ? boxOf(bar) : null;
    const ctl = controls().map((c) => ({ c, box: boxOf(c) }));
    const help = d.getElementById("help");
    const helpBox = help && shown(help) && (help.textContent ?? "").trim() ? boxOf(help) : null;
    const faults: string[] = [];
    const words: any[] = [];
    rec.forEach((t, i) => {
      if (t.k !== "t" || t.fill === SIGN || t.a <= 0.05) return;
      words.push({ t: t.t, box: [t.x0, t.y0, t.x1, t.y1].map((v: number) => Math.round(v)) });
      const at = `"${t.t}"`;
      const over = Math.max(-t.x0, t.x1 - W, -t.y0, t.y1 - H);
      if (over > 0.5) faults.push(`off ${Math.round(over)}: ${at}`);
      else {
        const into = Math.max(sl - t.x0, t.x1 - (W - sr), st - t.y0, t.y1 - (H - sb));
        if (into > 0.5) faults.push(`notch ${Math.round(into)}: ${at}`);
      }
      if (barBox && meets(t, barBox)) faults.push(`bar ${Math.round(barBox.y1 - t.y0)}: ${at}`);
      for (const c of ctl) if (meets(t, c.box)) faults.push(`pad ${c.c.dataset.action ?? "move"}: ${at}`);
      if (helpBox && meets(t, helpBox)) faults.push(`help: ${at}`);
      for (let j = i + 1; j < rec.length; j++) if (rec[j].k === "p" && rec[j].filled && meets(t, rec[j])) faults.push(`covered: ${at}`);
    });
    // A bubble's plate (white): slid to the screen's edge, as the kit keeps it on the screen; then no longer over the one who
    // speaks (a sign: its words are centred over it); over him; over a boss's head.
    const plates = rec.filter((p) => p.k === "p" && p.filled && /255, 255, 255/.test(p.fill ?? ""));
    const edge = plates.some((p) => Math.abs(p.x0 - (6 + sl)) < 0.6 || Math.abs(p.x1 - (W - 6 - sr)) < 0.6);
    const notes: string[] = [];
    if (edge) notes.push(`edge: "${words[0]?.t ?? ""}"`);
    const ax = anchor?.() ?? null;
    if (ax !== null && plates.length && !plates.some((p) => p.x0 - 2 <= ax && ax <= p.x1 + 2)) {
      const gap = Math.min(...plates.map((p) => Math.max(p.x0 - ax, ax - p.x1)));
      faults.push(`slid ${Math.round(gap)}: "${words[0]?.t ?? ""}"`);
    }
    if (visit.kind !== "maze" && g.shown) {
      const s = g.shown;
      const him = { x0: (s.x - 2 - g.view.camXf) * unit(), y0: (s.y - 4 - g.view.camYf) * unit(), x1: (s.x + 12 - g.view.camXf) * unit(), y1: (s.y + 14 - g.view.camYf) * unit() };
      if (plates.some((p) => meets(p, him))) faults.push(`over him: "${words[0]?.t ?? ""}"`);
      const head = headBox();
      if (head && plates.some((p) => meets(p, head))) faults.push(`over the boss: "${words[0]?.t ?? ""}"`);
    }
    if (helpBox) {
      const over = Math.max(-helpBox.x0, helpBox.x1 - W, -helpBox.y0, helpBox.y1 - H);
      if (over > 0.5) faults.push(`help off ${Math.round(over)}`);
      else if (Math.max(sl - helpBox.x0, helpBox.x1 - (W - sr), st - helpBox.y0, helpBox.y1 - (H - sb)) > 0.5) faults.push("help in the notch");
      for (const c of ctl) if (meets(helpBox, c.box)) faults.push(`help under pad ${c.c.dataset.action ?? "move"}`);
      for (const b of broken(help!)) faults.push(`help breaks "${b}"`);
    }
    for (const c of ctl) {
      if (c.c.scrollWidth > c.c.clientWidth + 1) faults.push(`pad label wider: "${c.c.textContent?.trim()}"`);
      for (const b of broken(c.c)) faults.push(`pad label breaks "${b}"`);
    }
    if (barBox) {
      for (const el of bar!.querySelectorAll(".run > *, .apps a")) {
        if (!shown(el)) continue;
        const b = boxOf(el);
        if (b.x1 - b.x0 < 1) continue;
        if (b.x0 < sl - 0.5 || b.x1 > W - sr + 0.5) faults.push(`bar item off ${Math.round(Math.max(sl - b.x0, b.x1 - (W - sr)))}: ${el.id || el.className || el.textContent} (${Math.round(b.x0)} to ${Math.round(b.x1)} of ${W})`);
      }
    }
    const b = g.body;
    frames.push({ tag, steps: g.state?.steps, him: b ? [Math.round(b.x + 5), Math.round(b.y + 14), b.facing] : null, help: helpBox ? help!.textContent : null, words, faults, notes });
  }

  if (visit.kind === "maze") {
    snap("start");
    return frames;
  }
  g.layout();
  const body = () => ({ ...g.play.body });
  const put = (x: number, bottom: number, facing: number) => Object.assign(g.play.body, { x: x - 5, y: bottom - 14, vx: 0, vy: 0, onGround: true, facing });
  /** What a door says when it does not open, as `tryEnter` shows it: over the door, for three seconds. */
  const shutAt = (door: any, text: string, tag: string) => {
    put(door.x + door.w / 2, door.bottom, 1);
    g.state.bubble = { text, until: g.state.steps + 180, door };
    snap(tag, () => sxOf(door.x + door.w / 2));
    g.state.bubble = null;
  };

  if (visit.kind === "map") {
    snap("arrive");
    const was = body();
    const banner = g.state.banner;
    g.state.banner = null;
    for (const door of g.doors) {
      put(door.x + door.w / 2, door.bottom, 1);
      snap(`at ${door.id}`);
      // The mound's words while he has no feather: beside its door (at it, the door's own "Go in" speaks).
      if (door.id === "maze")
        for (const dx of [-30, 30]) {
          put(door.x + door.w / 2 + dx, door.bottom, dx < 0 ? 1 : -1);
          snap(`by the mound ${dx < 0 ? "left" : "right"}`, () => sxOf(door.x + door.w / 2));
        }
    }
    // A shut station (with none cleared, every station but the first; `?debug` opens them all, so its words are put up as
    // `tryEnter` puts them).
    for (const door of g.doors) if (visit.shut?.[door.id]) shutAt(door, visit.shut[door.id], `shut ${door.id}`);
    Object.assign(g.play.body, was);
    g.state.banner = banner;
    return frames;
  }

  // A level: the place's name at the start, then the signs four ways each, then the route.
  snap("start");
  const signs = g.play.map
    .find("i")
    .sort((a: any, b: any) => a.c - b.c || a.r - b.r)
    .map((t: any, i: number) => ({ x: t.c * 16 + 8, bottom: (t.r + 1) * 16, i }));
  const was = body();
  const banner = g.state.banner;
  g.state.banner = null;
  for (const s of signs)
    for (const [dx, facing, how] of [[-27, 1, "left"], [0, 1, "under, facing right"], [0, -1, "under, facing left"], [27, -1, "right"]] as const) {
      put(s.x + dx, s.bottom, facing);
      snap(`sign ${s.i} ${how}`, () => sxOf(s.x));
    }
  // A padlocked door (the kiosk's): what up at it says.
  for (const door of g.doors) if (door.soon && visit.shut?.[door.id]) shutAt(door, visit.shut[door.id], `shut ${door.id}`);
  Object.assign(g.play.body, was);
  g.state.banner = banner;
  g.state.nearSign = null;

  const near = (s: any) => Math.abs(g.body.x + 5 - s.x) < 28 && Math.abs(g.body.y + 14 - s.bottom) < 8;
  const met = new Set<number>();
  let line = g.state.bossLine;
  let lineAt = -1;
  let gift = !!g.state.gift;
  let help = g.state.helpUntil;
  let said = false;
  // To the rune (or, at the encore, his leaving): the card and the way out to the map are not play.
  for (let n = 0; n < 60 * 400 && g.play.runeAt === null && !g.state.finished && !g.state.card && g.level.id === visit.name; n++) {
    g.step();
    if (n % 400 === 0) await pause();
    for (const s of signs)
      if (!met.has(s.i) && near(s)) {
        met.add(s.i);
        snap(`route: sign ${s.i} first`, () => sxOf(s.x));
      }
    if (g.state.bossLine && g.state.bossLine !== line) {
      line = g.state.bossLine;
      lineAt = n;
      // Where a boss first speaks with no sign speaking over it: every other line of its words said there, as `?debug&say`
      // says it (a shouted line by its own way, with the music).
      if (!said && g.play.def.bossWords && !signs.some(near)) {
        said = true;
        for (const key of Object.keys(g.play.def.bossWords)) {
          if (/^shout/.test(key)) continue;
          g.state.bossLine = { lines: g.play.def.bossWords[key][visit.lang === "nb" ? "nb" : "en"].split("\n"), until: g.state.steps + 300, key, since: g.state.steps - 60 };
          snap(`say ${key}`);
        }
        g.state.bossLine = line;
      }
    } else if (line && g.state.bossLine === line && [10, 60, 150].includes(n - lineAt)) snap(`route: ${line.key ?? "line"} +${n - lineAt}`);
    if (!!g.state.gift && !gift) snap("route: the shield given");
    gift = !!g.state.gift;
    if (g.state.helpUntil !== help && g.state.helpUntil > g.state.steps) snap("route: a note");
    help = g.state.helpUntil;
    if (visit.name === "encore" && n % 20 === 0) snap(`route: encore ${n}`);
  }
  return frames;
}

function page(key: string): string {
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>words</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{position:fixed;left:0;top:0;width:100%;height:100%;border:0}img{position:fixed;left:0;top:0;width:1px;height:1px;opacity:0}</style>
</head><body><iframe></iframe><img src="/slow?key=${key}" alt="">
<script>
const census = ${census.toString()};
const f = document.querySelector("iframe");
let drawn = false;
addEventListener("message", (e) => { if (String(e.data).endsWith(":drawn")) drawn = true; });
const wait = (ms) => new Promise((done) => setTimeout(done, ms));
(async () => {
  const visits = await (await fetch("/visits?key=${key}")).json();
  for (const [i, v] of visits.entries()) {
    drawn = false;
    f.src = v.url;
    const t0 = Date.now();
    while (!drawn && Date.now() - t0 < 30000) await wait(100);
    await wait(300);
    let frames;
    try { frames = await census(f.contentWindow, v); } catch (e) { frames = [{ tag: "census", faults: ["error: " + e] }]; }
    await fetch("/result?key=${key}&i=" + i, { method: "POST", body: JSON.stringify({ visit: v, drawn, frames }) });
  }
  await fetch("/done?key=${key}");
})();
</script></body></html>`;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const opt = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const [outDir] = args.filter((a) => !a.startsWith("--"));
  if (!outDir) {
    console.error("usage: bun tools/words.ts [--viking=<base>] [--port=5197] [--sizes=360x640,...] [--langs=en,nb] [--safe=none,notch] [--only=langkaia,kart,maze] [--dpr=3] <outDir>");
    process.exit(2);
  }
  const viking = opt("viking") ?? "http://localhost:5184";
  const PORT = Number(opt("port") ?? 5197);
  const DPR = Number(opt("dpr") ?? 3);
  const sizes = (opt("sizes") ?? "360x640,390x844,430x932,667x375,844x390").split(",").map((s) => s.split("x").map(Number));
  const langs = (opt("langs") ?? "en,nb").split(",");
  const safes = (opt("safe") ?? "none,notch").split(",");
  const only = opt("only")?.split(",");
  try {
    await fetch(`${viking}/viking/`);
  } catch {
    console.error(`Nothing is served at ${viking}/viking/: build apps/viking and serve it there first (./node_modules/.bin/vite preview --port 5184).`);
    process.exit(2);
  }
  mkdirSync(outDir, { recursive: true });
  const plans = new Map<string, Visit[]>();
  const done = new Map<string, () => void>();
  const files = new Map<string, string>();
  let faulty = 0;
  const server = Bun.serve({
    port: PORT,
    hostname: "localhost",
    idleTimeout: 0,
    async fetch(req) {
      const u = new URL(req.url);
      const key = u.searchParams.get("key") ?? "";
      if (u.pathname === "/page") return new Response(page(key), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
      if (u.pathname === "/visits") return Response.json(plans.get(key) ?? []);
      if (u.pathname === "/result" && req.method === "POST") {
        const r = JSON.parse(await req.text());
        for (const fr of r.frames) {
          appendFileSync(files.get(key)!, JSON.stringify({ visit: r.visit.name, drawn: r.drawn, ...fr }) + "\n");
          if (fr.faults?.length) {
            faulty++;
            console.log(`${key}  ${r.visit.name}  ${fr.tag}${fr.him ? ` (x ${fr.him[0]})` : ""}: ${fr.faults.join("; ")}`);
          }
        }
        if (!r.drawn) console.log(`${key}  ${r.visit.name}: the page never said it had drawn`);
        return new Response("ok");
      }
      if (u.pathname === "/done") {
        done.get(key)?.();
        return new Response("ok");
      }
      if (u.pathname === "/slow") {
        await new Promise<void>((resolve) => done.set(key, () => setTimeout(resolve, 200)));
        return new Response(Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/gif", "cache-control": "no-store" } });
      }
      const r = await fetch(`${viking}${u.pathname}${u.search}`);
      return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") ?? "application/octet-stream", "cache-control": "no-store" } });
    }
  });
  for (const [W, H] of sizes)
    for (const lang of langs)
      for (const s of safes) {
        const key = `${W}x${H}-${lang}-${s}`;
        const list = await visits(W, H, lang === "nb" ? "nb" : "en", s === "notch", only);
        plans.set(key, list);
        const file = join(outDir, `${key}.jsonl`);
        rmSync(file, { force: true });
        writeFileSync(file, "");
        files.set(key, file);
        const prof = profile(DPR, lang === "nb" ? "nb-NO" : "en-GB");
        writeFileSync(join(prof, "user.js"), readFileSync(join(prof, "user.js"), "utf8") + 'user_pref("dom.max_script_run_time", 0);\nuser_pref("dom.max_chrome_script_run_time", 0);\n');
        const started = performance.now();
        try {
          const proc = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", prof, `--window-size=${W},${H}`, "--screenshot", join(outDir, `${key}.png`), `http://localhost:${PORT}/page?key=${key}`], { stdout: "ignore", stderr: "ignore" });
          const timer = setTimeout(() => proc.kill(), 30 * 60_000);
          await proc.exited;
          clearTimeout(timer);
        } finally {
          rmSync(prof, { recursive: true, force: true });
        }
        console.log(`== ${key}: ${list.length} places in ${((performance.now() - started) / 1000).toFixed(0)} s`);
      }
  server.stop(true);
  console.log(`${faulty} frames with a fault`);
  process.exit(faulty ? 1 : 0);
}
