// Every address in Lars's page (`docs/games/handbook/for-lars.md`, order 59) opened against a local build, as his phone would
// open it, and held to what it names: the level (or the map, or the maze's level, on its own page or, since order 62, inside this one,
// `#jernhaugen`), the place (`x`), the sky, and the state it stages (a card, a line said, a moment reached, reduced motion, his
// natural selves). A picture of each at a phone's size.
//
//   bun tools/links.ts [--doc=<page>] [--viking=http://localhost:5184] [--maze=http://localhost:5185] [--port=5196]
//                      [--size=390x844] [--dpr=3] [--lang=nb-NO] [--only=3,7] <outDir>
//   bun tools/links.ts --form [--doc=<page>]
//
// `--form` reads the page alone, with no browser (`links.test.ts` runs it): every line under 100 columns and plain text, every
// address on a line of its own and a full link to https://larshansen.dev/viking/ or https://maze.larshansen.dev/, and every name
// in it one the page reads (a level, a sky, a debug option). Without it, the viking page's build must be served at `--viking` (from
// `apps/viking`: `bun run build`, then `./node_modules/.bin/vite preview --port 5184`) and the maze's own at `--maze` (from
// `apps/iron-maze` the same, on 5185). The live hosts are never called: each address's host is put back to the local build.
//
// How an address is opened: this tool serves a small page at `--port` with the address in a frame of the same origin (it passes
// `/viking/...` on to the viking build and the rest to the maze's), so it can read the game through `window.__game` (`?debug`).
// Firefox gets a fresh profile told it has a coarse pointer and a pixel ratio of 3 (a phone's). The page says when it has drawn;
// then an address with no `steps` (a live page, as on the phone) is run by hand for 200 frames, a sixtieth of a second each (the
// time it takes the place's name to fade), since a headless Firefox fires no frames of its own; a stepped one (`steps`) is
// photographed as it stands. Writes `<outDir>/NN-<level>.png` and `<outDir>/links.jsonl`, and a line for each address: ok, or
// what did not come up. Ends with 1 when any did not.
//
// The tool has no time limit of its own; each address takes 5 to 8 seconds on the Pi, so the page's 200 or so take 20 to 30 minutes.
// Order 96's round ran it under a 20-minute `timeout` and had to split it with `--only`: give a whole run an hour (order 97).

import { appendFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { isBlank } from "../../../tools/shots";
import { momentOf } from "../src/alive/calendar";
import { RIDE } from "../src/levels/korketrekkeren";

const HERE = import.meta.dir;
export const DOC = join(HERE, "../../../docs/games/handbook/for-lars.md");
export const VIKING = "https://larshansen.dev/viking/";
export const MAZE = "https://maze.larshansen.dev/";

/** The levels the viking page opens by `level=` or by its hash, and the map's and the mound's hashes. */
export const LEVELS = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen", "encore"];
/** The skies `?sky=` names (the kit's `OVERRIDES` in `packages/pixelkit/src/oslo.ts`, and the ski jump's winter day). */
export const SKIES = ["day", "evening", "twilight", "night", "winter", "winterday", "17mai"];
/** What an address to Lars may ask of the viking page under `?debug` (`src/main.ts`, `src/debug.ts`, the kit's harness; `listen`: `game/score/heard.ts`; `rim`, his rim by day upright, order 84; `corner`, `ledge`, `apex` and `clock` at 0, order 89's rules off, `snappyFor` in `render/feel.ts`; `leave` and `swing` at 0, order 92's stance, and `arrive`, `flight`, `door` and `lead` at 0, its page rules, `debug.ts`; `tap` and `deck` at
 * 0, order 97's rules, `thumb` at 0 and `trail`, its pad, `render/pad.ts`, and `walk`, the pad mirrored, `main.ts`; `blow` at 0, the bosses as order 98 drew them,
 * `alive/parts.ts`, `hurt` at 0, his whole body hurt, and `box`, his boxes and the enemies' drawn, `debug.ts`, order 99; `help`, help
 * on for one page, `main.ts`, order 106; `beat`, a beat of the way in, `render/wayin.ts`, order 108; `back`, a kept run pretended at a
 * flag or the last bench, with `time` on its clock, `hits` on its boss, and `go`, as after Resume, `alive/back.ts`, order 111; `padfocus`,
 * the pause card or the settings card as a pad player sees it, the focus on its button N, `alive/padpause.ts`, order 113; `volumes`, the
 * music's and the effects' volumes for the visit, `render/feel.ts`, order 116; `page`, a page of the story over the game, with `turn`, `lang` and
 * `quiet`, `src/page/show.ts`, order 147). */
export const VIKING_OPTIONS = ["page", "turn", "lang", "quiet", "volumes", "thrown", "debug", "told", "untold", "beat", "level", "x", "y", "steps", "keys", "sky", "auto", "on", "skip", "max", "card", "natural", "reduced", "say", "sayage", "music", "hearts", "lives", "cleared", "gold", "seen", "pole", "shield", "feather", "from", "feel", "help", "listen", "rim", "corner", "ledge", "apex", "clock", "leave", "swing", "tap", "deck", "thumb", "trail", "walk", "arrive", "flight", "door", "lead", "perf", "quality", "type", "sound", "mix", "motion", "fight", "tall", "blow", "hurt", "box", "gift", "back", "time", "hits", "go", "settings", "pad", "vibrate", "padfocus", "motionset", "paused", "nolight", "date", "glamour", "undressed", "unseen", "unplayed", "wide", "new", "talk", "still", "alone", "quill", "last", "homeward", "first", "again"];
/** The pages of the story (`page=`), and the silences the talk in the lane may open with (`quiet=`; how long each is, `src/page/show.ts` says). */
export const STORY = ["ekeberg", "again"];
export const SILENCES = ["a", "b", "c"];
/** And of the maze's own page (`apps/iron-maze/src/main.ts`, `packages/maze/src/debug.ts`; `levels`, with `steps`, opens its level list). */
export const MAZE_OPTIONS = ["debug", "level", "steps", "walk", "at", "bot", "portals", "reduced", "records", "levels"];
/** The events `on=` can wait for (`trigger` in `src/debug.ts`), by the name before any `:` (`manual`: from there his keys, order 77). */
export const EVENTS = ["now", "manual", "hurt", "stomp", "coin", "flag", "bench", "drum", "bell", "bracteate", "gift", "blocked", "rune", "splash", "over", "dash", "zap", "lifeLost", "cheese", "thrown", "troll", "boss", "fall", "bounce", "warn", "off", "sink", "stop", "go", "calm", "wake", "windup", "swan", "door", "at", "x"];

export interface Link {
  /** The line of the page it is on, from 1. */
  line: number;
  url: string;
}

/** What an address names, read from it alone. */
export interface Expect {
  page: "viking" | "maze";
  /** A level's id, `kart` for the line map, the maze's level as a number, or `any` for the game's own address. */
  level: string | number;
  x?: number;
  sky?: string;
  steps?: number;
  /** The states it stages, each checked once the page has drawn. */
  states: string[];
  /** He is moved before the picture (`on`, `keys`, `auto`, or more than 20 steps): his place is where that leaves him, not `x`. */
  moves: boolean;
  /** It opens on the sledge run, and he rides on from there. */
  rides?: boolean;
  /** A page of the story, which lies over the game and hides it (order 147). */
  story?: string;
  /** The mound inside the viking page (`#jernhaugen`, order 62): `level` is the maze's level, held as the maze's own page's is. */
  mound?: boolean;
}

/** Every address to the live sites in the page, with the line it is on. */
export function linksOf(text: string): Link[] {
  const out: Link[] = [];
  text.split("\n").forEach((l, i) => {
    for (const m of l.matchAll(/https?:\/\/[^\s)>\]]+/g)) out.push({ line: i + 1, url: m[0] });
  });
  return out;
}

/** What is wrong with the page's form, a line each: too long, not plain text, an address not on its own line or not a full link. */
export function formFaults(text: string): string[] {
  const faults: string[] = [];
  text.split("\n").forEach((l, i) => {
    const at = `line ${i + 1}`;
    if ([...l].length >= 100) faults.push(`${at}: ${[...l].length} columns (under 100)`);
    if (/[\u0000-\u0008\u000b-\u001f\u007f]/.test(l)) faults.push(`${at}: a control character`);
    // An address without its scheme is not a link on GitHub and cannot be checked.
    if (/(^|[^/.\w])(maze\.)?larshansen\.dev\/\S/.test(l.replace(/https:\/\/\S*/g, ""))) faults.push(`${at}: an address without https://`);
  });
  for (const k of linksOf(text)) {
    const l = text.split("\n")[k.line - 1];
    if (l.trim() !== k.url) faults.push(`line ${k.line}: the address is not on a line of its own`);
    if (!k.url.startsWith(VIKING) && !k.url.startsWith(MAZE)) faults.push(`line ${k.line}: not an address of ${VIKING} or ${MAZE}`);
  }
  return faults;
}

/** What an address names, and what in it the page would not read (empty when every name is one it reads). */
export function expectOf(url: string): { want: Expect; faults: string[] } {
  const u = new URL(url);
  const p = u.searchParams;
  const faults: string[] = [];
  const page = url.startsWith(MAZE) ? "maze" : "viking";
  // The game's own address, with nothing asked of it: it opens where a visit opens (checked by its picture alone).
  if (!u.search && !u.hash) return { want: { page, level: "any", states: [], moves: false }, faults: [] };
  const known = page === "maze" ? MAZE_OPTIONS : VIKING_OPTIONS;
  for (const k of p.keys()) if (!known.includes(k)) faults.push(`the ${page} page does not read "${k}"`);
  if (!p.has("debug")) faults.push("no ?debug: nothing in it is read");
  if (page === "viking" && p.has("page")) {
    const story = p.get("page")!;
    if (!STORY.includes(story)) faults.push(`no page "${story}"`);
    if (p.has("quiet") && !SILENCES.includes(p.get("quiet")!)) faults.push(`no silence "${p.get("quiet")}" for quiet=`);
    if (p.has("lang") && !["nb", "en"].includes(p.get("lang")!)) faults.push(`no language "${p.get("lang")}" for lang=`);
    if (p.has("turn") && !(Number(p.get("turn")) >= 1)) faults.push("turn is not a number from 1");
    return { want: { page, level: "any", story, states: [], moves: false }, faults };
  }
  const states: string[] = [];
  let level: string | number;
  if (page === "maze") {
    level = Math.max(1, Number(p.get("level") ?? 1));
    if (!(level >= 1 && level <= 7)) faults.push(`no maze level ${p.get("level")}`);
  } else if (u.hash === "#jernhaugen") {
    // The mound inside this page (order 62): `level` is the maze's (1 to 7), as `?debug&told&level=3&steps=30#jernhaugen` opens it.
    level = Math.max(1, Number(p.get("level") ?? 1));
    if (!(level >= 1 && level <= 7)) faults.push(`no maze level ${p.get("level")}`);
    if (!p.has("told") && !p.has("untold")) faults.push("the mound without told or untold: the opening card may cover it");
    const steps = p.has("steps") ? Number(p.get("steps")) : undefined;
    return { want: { page, level, steps, states, moves: false, mound: true }, faults };
  } else {
    const hash = u.hash.slice(1);
    level = p.get("level") ?? (p.get("from") === "maze" ? "kart" : hash || "kart");
    if (level !== "kart" && !LEVELS.includes(level)) faults.push(`no level "${level}"`);
    if (p.get("level") && hash && hash !== p.get("level")) faults.push(`the hash #${hash} is not the level ${p.get("level")}`);
    if (!p.has("told") && !p.has("untold") && level === "kart") faults.push("the map without told or untold: the opening card may cover it");
    if (level === "kart" && !u.hash && p.get("from") !== "maze") faults.push("the map without #kart: a browser with no progress opens the first level");
    for (const s of ["card", "natural", "reduced", "untold"]) if (p.has(s)) states.push(s);
    // The settings card (order 112): open (`settings`), and the motion chosen over the system's (`motionset=less|full`).
    if (p.has("settings")) states.push("settings");
    if (p.has("paused")) states.push("card");
    // The pause as a pad player sees it (order 113): the line naming the pad's buttons, the focus on a button of the card on top.
    if (p.has("padfocus")) states.push(`padfocus:${p.has("settings") ? "settings" : "finish"}`);
    if (p.has("motionset")) {
      if (!["less", "full"].includes(p.get("motionset")!)) faults.push(`no motion "${p.get("motionset")}" for motionset=`);
      states.push(p.get("motionset") === "less" ? "reduced" : "full");
    }
    if (p.has("say")) states.push(`say:${p.get("say")}`);
    if (p.has("music")) states.push(`music:${p.get("music")}`);
    if (p.has("hearts")) states.push(`hearts:${p.get("hearts")}`);
    // The body he plays (order 71): `feel=classic` or `feel=snappy`, which the page also remembers.
    if (p.has("feel")) {
      if (!["classic", "snappy"].includes(p.get("feel")!)) faults.push(`no body "${p.get("feel")}" for feel=`);
      states.push(`feel:${p.get("feel")}`);
    }
    if (p.has("on")) {
      for (const e of (p.get("on") ?? "").split(",")) if (!EVENTS.includes(e.split(":")[0])) faults.push(`no event "${e}" for on=`);
      states.push(`on:${p.get("on")}`);
    }
    // A gift's moment on its own (order 109): `pole`, `shield`, `feather` or `gold`.
    if (p.has("gift")) {
      if (!["pole", "shield", "feather", "gold"].includes(p.get("gift")!)) faults.push(`no gift "${p.get("gift")}" for gift=`);
      states.push(`gift:${p.get("gift")}`);
    }
  }
  const sky = p.get("sky") ?? undefined;
  if (sky !== undefined && !SKIES.includes(sky)) faults.push(`no sky "${sky}"`);
  // The moment the map is shown at (order 127), which it alone takes.
  if (p.has("date") && !momentOf(p.get("date")!)) faults.push(`no moment "${p.get("date")}"`);
  if (p.has("date") && level !== "kart") faults.push("a date where only the map keeps one");
  const x = p.has("x") ? Number(p.get("x")) : undefined;
  const steps = p.has("steps") ? Number(p.get("steps")) : undefined;
  if (x !== undefined && !Number.isFinite(x)) faults.push(`x is not a number`);
  // A stepped address of more than a few steps moves him too where the level carries him (a sledge, a raft).
  const moves = p.has("on") || p.has("keys") || p.has("auto") || (steps !== undefined && steps > 20);
  // On the sledge run he rides from the first step (order 140), so there he is by his place or past it.
  const rides = level === "korketrekkeren" && x !== undefined && x > RIDE.from && x < RIDE.to;
  return { want: { page, level, x, sky, steps, states, moves, rides }, faults };
}

/** Runs in the frame's parent, with the game's window: what came up, for `judge`. */
function measure(w: any, page: string) {
  const d: Document = w.document;
  const g = w.__game;
  const shown = (el: Element | null) => !!el && !(el as HTMLElement).hidden && w.getComputedStyle(el).display !== "none" && el.getClientRects().length > 0;
  const help = d.getElementById("help");
  const story = d.querySelector("section button canvas") ? new URLSearchParams(w.location.search).get("page") : null;
  const base = { story, help: help && shown(help) ? (help.textContent ?? "").slice(0, 160) : "", cards: [...d.querySelectorAll(".card, .wayin")].filter(shown).map((c) => c.id || c.className) };
  if (!g) return { ...base, error: "no window.__game" };
  if (page === "maze") return { ...base, level: g.state.level, phase: g.state.phase, x: Math.round(g.state.x), y: Math.round(g.state.y) };
  // The mound inside this page (order 62): the maze's level and where he is in it.
  if (page === "mound") return g.maze?.state ? { ...base, level: g.maze.state.level, phase: g.maze.state.phase } : { ...base, error: "no mound in the page" };
  const v = g.view;
  const unit = v.k / v.dpr;
  const s = g.shown;
  const sx = (s.x + 5 - v.camXf) * unit;
  const sy = (s.y + 7 - v.camYf) * unit;
  return {
    ...base,
    level: g.level?.id,
    hx: Math.round(g.body.x + 5),
    feet: Math.round(g.body.y + 14),
    steps: g.state.steps,
    mode: g.state.mode,
    hearts: g.play.hearts,
    feel: g.body.feel?.name ?? "classic",
    reduced: !!v.reduced,
    said: g.state.bossLine?.key ?? null,
    music: g.play.def.music?.audition ?? null,
    staged: w.__staged ?? [],
    onScreen: sx >= 0 && sx <= w.innerWidth && sy >= 0 && sy <= w.innerHeight,
    him: [Math.round(sx), Math.round(sy)],
    finish: shown(d.getElementById("finish")),
    // As a pad player sees the pause (order 113, `padfocus`): the card's line, and which card's button has the focus.
    line: d.getElementById("finish-line")?.textContent ?? "",
    focus: d.activeElement?.closest?.("#finish, #settings") ? `${d.activeElement.closest("#finish, #settings")?.id} ${(d.activeElement.textContent ?? "").trim()}` : ""
  };
}

/** Whether what came up is what the address names: a list of what is not. */
export function judge(want: Expect, got: any): string[] {
  const bad: string[] = [];
  if (want.story) return got?.story === want.story ? [] : [`no page "${want.story}" over the game`];
  if (want.level === "any") return [];
  if (!got) return ["nothing came back from the page"];
  if (got.error) return [got.error];
  if (/^(Error|on:|say:|note:|strip:|grain:)/.test(got.help ?? "")) bad.push(`the help line says "${got.help}"`);
  if (got.level !== want.level) bad.push(`level ${got.level}, not ${want.level}`);
  if (want.page === "maze" || want.mound) return bad;
  if (want.x !== undefined && !want.moves && Math.abs(got.hx - want.x) > 32 && !(want.rides && got.hx > want.x)) bad.push(`he is at x ${got.hx}, not by ${want.x}`);
  if (!got.onScreen) bad.push(`he is off the screen (${got.him})`);
  for (const s of want.states) {
    const [k, v] = [s.split(":")[0], s.slice(s.indexOf(":") + 1)];
    if (k === "card" && !got.finish) bad.push("no card");
    if (k === "reduced" && !got.reduced) bad.push("motion not reduced");
    if (k === "full" && got.reduced) bad.push("motion reduced, not full");
    if (k === "settings" && !got.cards.includes("settings")) bad.push(`no settings card (cards: ${got.cards.join(", ") || "none"})`);
    if (k === "padfocus" && !/^(Start or B|Start eller B)/.test(got.line ?? "")) bad.push(`the card's line is not the pad's ("${got.line}")`);
    if (k === "padfocus" && !(got.focus ?? "").startsWith(v + " ")) bad.push(`no focus on the ${v} card's buttons ("${got.focus}")`);
    if (k === "say" && got.said !== v) bad.push(`said ${got.said}, not ${v}`);
    if (k === "music" && got.music !== v) bad.push(`music ${got.music}, not ${v}`);
    if (k === "hearts" && got.hearts !== Number(v)) bad.push(`${got.hearts} hearts, not ${v}`);
    if (k === "feel" && got.feel !== v) bad.push(`he plays the ${got.feel} body, not the ${v} one`);
    if (k === "untold" && !got.cards.some((c: string) => /story|opening|wayin/.test(c))) bad.push(`no opening card (cards: ${got.cards.join(", ") || "none"})`);
    if ((k === "natural" || k === "on") && !got.staged.some((x: string) => x.startsWith(k))) bad.push(`${k} not staged (${got.staged.join(", ") || "nothing"})`);
    if (k === "gift" && !got.staged.includes(s)) bad.push(`${s} not staged (${got.staged.join(", ") || "nothing"})`);
    if (k === "thrown" && !got.staged.some((x: string) => x.startsWith("thrown:"))) bad.push(`no throw held in flight (${got.staged.join(", ") || "nothing"})`);
  }
  return bad;
}

function wrapper(url: string, key: string, page: string, live: boolean): string {
  return `<!doctype html>
<html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>links</title>
<style>html,body{margin:0;height:100%;overflow:hidden;background:#000}iframe{position:fixed;left:0;top:0;width:100%;height:100%;border:0}img{position:fixed;left:0;top:0;width:1px;height:1px;opacity:0}</style>
</head><body><iframe src="${url.replace(/&/g, "&amp;").replace(/"/g, "&quot;")}"></iframe><img src="/slow?key=${encodeURIComponent(key)}" alt="">
<script>
const measure = ${measure.toString()};
const f = document.querySelector("iframe");
let drawn = false;
addEventListener("message", (e) => { if (e.data === "viking:drawn") drawn = true; });
const t0 = Date.now();
// The mound inside the viking page comes in a file of its own after the page has drawn (order 62): wait for it too.
const ready = () => drawn && (${page === "mound"} ? !!(f.contentWindow.__game && f.contentWindow.__game.maze && f.contentWindow.__game.maze.state) : true);
(function poll() {
  if (!ready() && Date.now() - t0 < 30000) return setTimeout(poll, 150);
  setTimeout(() => {
    const w = f.contentWindow;
    let err = null;
    try {
      // A live page, as on the phone: 200 frames by hand, a sixtieth of a second each, since nothing here fires a frame.
      if (${live} && w.__game) { const t = w.performance.now(); for (let k = 1; k <= 200; k++) w.__game.frame(t + (k * 1000) / 60); }
      // A stepped one framed its camera before the touch pad was up, and a phone lays it out again as the pad comes (its resize
      // observation, which this browser never delivers): so here too, and the camera makes room for the pad (order 60).
      else if (w.__game && w.__game.layout && w.document.body.classList.contains("touch")) w.__game.layout();
      // Laid out again, the mound inside the page waits for its next frame to draw (order 62): drawn here, as the census draws it.
      if (${page === "mound"} && w.__game && w.__game.maze) w.__game.maze.render(1, 16);
    } catch (e) { err = String(e); }
    let m;
    try { m = measure(w, "${page}"); } catch (e) { m = { error: String(e) }; }
    if (err) m.error = err;
    fetch("/measure?key=${encodeURIComponent(key)}", { method: "POST", body: JSON.stringify(m) });
  }, 400);
})();
</script></body></html>`;
}

/**
 * A fresh Firefox profile as a phone: a pixel ratio of `dpr` and a coarse pointer, asking first for `lang` when given (`nb-NO`: the
 * viking game speaks Norwegian). `tools/words.ts` (order 60) opens its pages in one too.
 */
export function profile(dpr: number, lang?: string): string {
  const dir = mkdtempSync(join(tmpdir(), "links-"));
  const prefs = [`user_pref("layout.css.devPixelsPerPx", "${dpr}");`, `user_pref("ui.primaryPointerCapabilities", 1);`, `user_pref("ui.allPointerCapabilities", 1);`];
  if (lang) prefs.push(`user_pref("intl.accept_languages", "${lang}");`, `user_pref("intl.locale.requested", "${lang}");`);
  writeFileSync(join(dir, "user.js"), prefs.join("\n") + "\n");
  return dir;
}

if (import.meta.main) {
  const args = process.argv.slice(2);
  const opt = (name: string) => args.find((a) => a.startsWith(`--${name}=`))?.slice(name.length + 3);
  const doc = opt("doc") ?? DOC;
  const text = readFileSync(doc, "utf8");
  const links = linksOf(text);
  const form = formFaults(text);
  const named = links.flatMap((k) => expectOf(k.url).faults.map((f) => `line ${k.line}: ${f}`));
  if (args.includes("--form")) {
    for (const f of [...form, ...named]) console.log(f);
    console.log(`${links.length} addresses; ${form.length + named.length} faults`);
    process.exit(form.length + named.length ? 1 : 0);
  }
  const [outDir] = args.filter((a) => !a.startsWith("--"));
  if (!outDir) {
    console.error("usage: bun tools/links.ts [--doc=<page>] [--viking=<base>] [--maze=<base>] [--port=5196] [--size=390x844] [--dpr=3] [--only=3,7] <outDir>");
    process.exit(2);
  }
  const vikingBase = opt("viking") ?? "http://localhost:5184";
  const mazeBase = opt("maze") ?? "http://localhost:5185";
  const PORT = Number(opt("port") ?? 5196);
  const [W, H] = (opt("size") ?? "390x844").split("x").map(Number);
  const DPR = Number(opt("dpr") ?? 3);
  // `--lang=nb-NO` (order 60): the pages in Norwegian, as a phone that asks for it opens them.
  const LANG = opt("lang");
  const only = opt("only")?.split(",").map(Number);
  for (const [base, what] of [[vikingBase, "/viking/"], [mazeBase, "/"]] as const)
    if (links.some((k) => (what === "/" ? k.url.startsWith(MAZE) : k.url.startsWith(VIKING))))
      try {
        await fetch(`${base}${what}`);
      } catch {
        console.error(`Nothing is served at ${base}${what}: build the app and serve it there first (see the top of this file).`);
        process.exit(2);
      }
  mkdirSync(outDir, { recursive: true });
  const results = new Map<string, string>();
  const came = new Map<string, () => void>();
  const server = Bun.serve({
    port: PORT,
    hostname: "localhost",
    idleTimeout: 120,
    async fetch(req) {
      const u = new URL(req.url);
      const key = u.searchParams.get("key") ?? "";
      if (u.pathname === "/measure" && req.method === "POST") {
        results.set(key, await req.text());
        came.get(key)?.();
        return new Response("ok");
      }
      if (u.pathname === "/slow") {
        await new Promise<void>((done) => {
          const timer = setTimeout(done, 60_000);
          came.set(key, () => (clearTimeout(timer), setTimeout(done, 300)));
        });
        return new Response(Uint8Array.from(atob("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7"), (c) => c.charCodeAt(0)), { headers: { "content-type": "image/gif", "cache-control": "no-store" } });
      }
      if (u.pathname === "/links") {
        const target = u.searchParams.get("u") ?? "";
        return new Response(wrapper(target, key, u.searchParams.get("page") ?? "viking", u.searchParams.get("live") === "1"), { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
      }
      // Everything else is a game's: the viking page's under /viking/, the maze's own page's otherwise.
      const base = u.pathname.startsWith("/viking/") ? vikingBase : mazeBase;
      const r = await fetch(`${base}${u.pathname}${u.search}`);
      return new Response(r.body, { status: r.status, headers: { "content-type": r.headers.get("content-type") ?? "application/octet-stream", "cache-control": "no-store" } });
    }
  });
  const out = join(outDir, "links.jsonl");
  rmSync(out, { force: true });
  let failed = 0;
  let n = 0;
  for (const [i, k] of links.entries()) {
    const num = String(i + 1).padStart(2, "0");
    if (only && !only.includes(i + 1)) continue;
    n++;
    const { want, faults } = expectOf(k.url);
    const key = `${num}-${want.page === "maze" ? `maze${want.level}` : want.mound ? `mound${want.level}` : want.level}`;
    const file = join(outDir, `${key}.png`);
    rmSync(file, { force: true });
    const local = k.url.replace(VIKING, "/viking/").replace(MAZE, "/");
    const live = want.steps === undefined;
    const prof = profile(DPR, LANG);
    const started = performance.now();
    try {
      const opened = `http://localhost:${PORT}/links?key=${encodeURIComponent(key)}&page=${want.mound ? "mound" : want.page}&live=${live ? 1 : 0}&u=${encodeURIComponent(local)}`;
      const proc = Bun.spawn(["firefox", "--headless", "--no-remote", "--profile", prof, `--window-size=${W},${H}`, "--screenshot", file, opened], { stdout: "ignore", stderr: "ignore" });
      const timer = setTimeout(() => proc.kill(), 100_000);
      await proc.exited;
      clearTimeout(timer);
    } finally {
      rmSync(prof, { recursive: true, force: true });
      came.delete(key);
    }
    const raw = results.get(key);
    const got = raw ? JSON.parse(raw) : null;
    const bad = [...faults, ...judge(want, got)];
    if (!existsSync(file) || statSync(file).size === 0) bad.push("no picture");
    // The game's own address (no `?debug`) is a live page nothing can step here: headless Firefox fires no frames, so its picture is the
    // bar over the page's background. Until order 61 the map's tall bar reached into the middle the blank test reads, and it passed.
    else if ((want.level !== "any" || want.story) && isBlank(file)) bad.push("the picture is blank: nothing drawn in its middle");
    if (bad.length) failed++;
    appendFileSync(out, JSON.stringify({ n: i + 1, line: k.line, url: k.url, want, got, bad }) + "\n");
    console.log(`${bad.length ? "FAILED" : "ok    "} ${((performance.now() - started) / 1000).toFixed(1).padStart(5)} s  ${key}  line ${k.line}${bad.length ? `: ${bad.join("; ")}` : ""}`);
  }
  server.stop(true);
  for (const f of form) console.log(`FORM   ${f}`);
  console.log(`${n - failed} of ${n} addresses came up as named${form.length ? `; ${form.length} faults of form` : ""}`);
  if (failed || form.length) process.exit(1);
}
