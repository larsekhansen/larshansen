import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import type { Move } from "./game/bot";
import { enemyBox, windingUp } from "./game/enemies";
import type { Play, PlayIntent } from "./game/play";
import type { Progress } from "./game/progress";
import { ORDER } from "./levels/index";
import { carrierDrawn } from "@larshansen/pixelkit/carrier";
import { parseKeys } from "@larshansen/pixelkit/harness";
import { view } from "@larshansen/pixelkit/paint";
import { timedPhase } from "@larshansen/pixelkit/timed";
import { sx, sy } from "@larshansen/pixelkit/text";
import { momentOf } from "./alive/calendar";
import { pulseLog } from "./alive/pulse";
import { langNow } from "./game/settings";
import { readHarness as kitHarness, type Harness } from "@larshansen/pixelkit/harness";
import { placeBody } from "@larshansen/pixelkit/physics";
import { quality } from "./view";
import { ON } from "./game/locks";
import { HURT } from "./game/hurt";
import type { TileMap } from "@larshansen/pixelkit/tilemap";
export { pretendSafe } from "@larshansen/pixelkit/safe";

/**
 * The kit's harness (`?debug&steps=N`), which the page reads as it starts (order 42: out of the first script). Since order 60, with
 * `&x=` over water it first puts him on the nearest ground (`landNear`), before the steps.
 */
export function readHarness(params: URLSearchParams): Harness | null {
  // `?quality=0..4` (order 90, ADR 0072): the ladder's rung held from the first frame, so a stepped picture shows it (a running page
  // takes it from `render/light.ts`, which comes as the page starts).
  const q = params.get("quality");
  if (q && /^[0-4]$/.test(q)) quality.rung = Number(q);
  // `&thrown` (order 117) is a held moment: a stepped page, from no steps on if none are given.
  if (params.has("debug") && params.has("thrown") && !params.has("steps")) params.set("steps", "0");
  // `?debug&page=ekeberg|again` (order 147, ADR 0133): a page of the story over the game, which stands still behind it. Its pictures are files of
  // their own, fetched here and nowhere else; `&lang=nb|en`, `&turn=N` (its Nth picture), `&quiet=a|b|c` (how long the lane is quiet).
  const page = params.get("page");
  if (params.has("debug") && page) {
    if (!params.has("steps")) params.set("steps", "0");
    told = import("./page/show").then((m) => m.show(page, params) ?? undefined);
  }
  // Order 99 (ADR 0081): `&hurt=0`, his whole body hurts again, as before his hurt area.
  if (params.get("hurt") === "0") HURT.side = HURT.top = 0;
  // Order 92's rules on the page, off one by one (`&arrive=0`, `&flight=0`, `&door=0`, `&lead=0`).
  for (const r of Object.keys(ON) as (keyof typeof ON)[]) if (params.get(r) === "0") ON[r] = false;
  const h = kitHarness(params);
  if (!h) return h;
  const run = h.run;
  h.run = (input, step) => (landNear(params), run(input, () => (stepped++, step())));
  return h;
}
/** A page of the story, on its way to the screen (`?page=`). */
let told: Promise<void> | undefined;
/** The steps a stepped page has taken: its clock goes on by them (`askedDay`). */
let stepped = 0;
/**
 * `?debug&date=2026-12-31T23:58` (order 127): the moment the line map is shown at, as Oslo's clock shows it, so each of the days it keeps
 * (`alive/calendar.ts`) can be looked at on any day. It goes on from there: with the clock on a running page, by the steps on a stepped one.
 * The map's alone: a level keeps the sky and the hour it had.
 */
export function askedDay(params: URLSearchParams): (() => Date) | null {
  const at = params.has("date") ? momentOf(params.get("date")!) : null;
  if (!at) return null;
  const since = Date.now();
  return params.has("steps") ? () => new Date(at.getTime() + (stepped * 1000) / 60) : () => new Date(at.getTime() + Date.now() - since);
}

/**
 * Where to stand for `?x=` when the column at x has water over its ground (order 60): at Nordmarka `x=1000` and `x=1150` are pools of
 * the bog, where the map's `surfaceBelow` finds water first and says there is nothing to stand on, so the page left him at the start.
 * The nearest column either way, a pixel at a time and at most four tiles off, whose first thing from the top is ground; null if none.
 */
export function groundNear(map: Pick<TileMap, "surfaceBelow" | "width">, x: number, y = 0): { x: number; bottom: number } | null {
  for (let d = 0; d <= 64; d++)
    for (const at of d ? [x - d, x + d] : [x]) {
      if (at < 0 || at >= map.width) continue;
      const bottom = map.surfaceBelow(at, y);
      if (bottom !== null) return { x: at, bottom };
    }
  return null;
}

/**
 * Where to stand for `?x=` on a level's own carried ground (order 123, #418 item 5): Korketrekkeren's sledge run has no map tiles between
 * columns 33 and 249, only its grounds (`everywhere`, each piece as still ground), so `groundNear` found nothing and `x` was ignored. The
 * piece under x, or the nearest within four tiles either way; null if none.
 */
export function carriedNear(pieces: { x: number; y: number; w: number }[], x: number): { x: number; bottom: number } | null {
  let best: { x: number; bottom: number; d: number } | null = null;
  for (const p of pieces) {
    const at = Math.max(p.x, Math.min(p.x + p.w - 1, x));
    const d = Math.abs(at - x);
    if (d <= 64 && (!best || d < best.d)) best = { x: at, bottom: p.y, d };
  }
  return best && { x: best.x, bottom: best.bottom };
}

/**
 * `?debug&x=` where the page found nothing to stand on at x (water first, and no `y`): he is put on the nearest ground (`groundNear`),
 * as the page puts him (`place` in `main.ts`), and shown there. True if he was moved. Nothing without `?debug`: the page's own `x`
 * reading is as it was.
 */
export function landNear(params: URLSearchParams): boolean {
  const g = (window as unknown as { __game?: { play: Play; shown: { x: number; y: number } } }).__game;
  const x = Number(params.get("x"));
  if (!g || !params.has("x") || params.has("y") || !Number.isFinite(x) || g.play.def.id === "kart") return false;
  const map = g.play.map;
  if (map.surfaceBelow(x, 0) !== null) return false;
  const at = groundNear(map, x) ?? carriedNear(g.play.def.grounds?.everywhere() ?? [], x);
  if (!at) return false;
  placeBody(g.play.body, at.x, at.bottom);
  g.play.lastGround = { x: at.x, bottom: at.bottom };
  Object.assign(g.shown, g.play.body);
  return true;
}

// What only `?debug` needs, fetched when it is asked for: no visitor's first script carries it.

/** Under ?debug an error shows on the help line, so a headless screenshot says what went wrong. */
export function showErrors(help: HTMLElement) {
  for (const ev of ["error", "unhandledrejection"] as const)
    window.addEventListener(ev, (e) => {
      const reason = e instanceof ErrorEvent ? e.message : String((e as PromiseRejectionEvent).reason);
      help.textContent = `Error: ${reason}`;
      help.hidden = false;
    });
}

/**
 * What this file has staged, in order (`window.__staged`, order 59): `untold`, `natural`, `on:<events>` once they have come, `card`,
 * `say:<key>`, `note:<which>`. A checker reads it (`tools/links.ts`) to know a state an address names came up, where the picture
 * alone cannot say (his natural selves; a moment reached).
 */
const staged: string[] = [];

/** `?debug&cleared=langkaia,akershus&gold=langkaia` pretends progress, without storing it; `all` is every station, `before` those before the `level` of the address (order 153); `&seen` the encore seen (order 29: its best time). */
export function debugProgress(params: URLSearchParams): Progress | null {
  // `?debug&untold` (order 59): the story's way in as on the first arrival on the map, in a browser that has been told it before (Lars's
  // phone); since order 108 its beats in the game's own hand (`render/wayin.ts`; `&beat=N` a beat, read there). Showing it marks it told
  // again, as any first arrival does.
  if (params.has("untold"))
    try {
      localStorage.removeItem("viking.told");
      staged.push("untold");
    } catch {
      /* Nothing kept: the card shows anyway. */
    }
  // `?debug&told` (order 27): the story's opening card has been read, so the map is seen without it.
  if (params.has("told"))
    try {
      localStorage.setItem("viking.told", "1");
    } catch {
      /* Nothing kept: the card shows. */
    }
  // `?debug&new` (order 150): as to somebody who has never been here: nothing cleared, Loki on the quay (`alive/quay.ts`), the raven's story untold
  // (`raven/story.ts`; `&talk` that alone); pretended, so nothing of it is kept.
  if (!params.has("cleared") && !params.has("gold") && !params.has("clean") && !params.has("new") && !params.has("talk")) return null;
  const before = Math.max(0, ORDER.indexOf(params.get("level") ?? ""));
  const list = (k: string) => (params.get(k) === "all" ? [...ORDER] : params.get(k) === "before" ? ORDER.slice(0, before) : (params.get(k) ?? "").split(",").filter((id) => ORDER.includes(id)));
  // The same pretended times for both bodies (order 71: kept by body, the snappy one's as `snappy:<id>`, `timeKey` in
  // game/progress.ts, written out here so the first script need not hand it to this file), so a picture shows them whichever is on;
  // and with help (order 106, ADR 0088: "help:" before them), so a picture with `&help` shows them too, marked.
  // `&kept=snappy:` (order 123, #384 item 6): the pretended times under that one key alone (`classic`: the bare id), so a picture shows a
  // reader that asks the wrong key (#379's two bugs: the card's best, the map's encore stop) as a player whose times are of one body saw it.
  const kept = params.get("kept");
  const best: Record<string, number> = {};
  for (const prefix of kept === null ? ["", "snappy:", "help:", "help:snappy:"] : [kept === "classic" ? "" : kept]) {
    list("cleared").forEach((id, i) => (best[prefix + id] = 41300 + i * 23700));
    if (params.has("seen")) best[prefix + "encore"] = 31400;
  }
  return { cleared: list("cleared"), best, bracteates: list("gold"), skilling: {}, clean: list("clean") };
}

/**
 * The maze inside the page under the harness (order 36): stepped as asked by its own aids, its frame measured with `perf`,
 * and with `&out[&after=N]` out of the mound by its own way out (Esc) and N steps of what he comes back to, drawn once; the
 * page then says its picture is drawn. Gone in through a door, the way out is the browser's Back, which answers later; in a
 * page whose address changed while it loaded the history has no entry to go back to, and the way out goes to the line map itself
 * (order 37, `game/wayout.ts`).
 */
export async function mazeStepped(
  aids: typeof import("@larshansen/maze/debug"),
  maze: import("@larshansen/maze/scene").Maze,
  steer: import("@larshansen/maze/scene").Steer | undefined,
  params: URLSearchParams,
  page: { input: import("@larshansen/pixelkit/input").Input; stage: HTMLElement; help: HTMLElement; step(): void; still(): void; hud(): void; inMaze(): boolean }
) {
  aids.stepped(maze, params, page.input, { driver: steer, el: page.stage });
  page.hud();
  if (params.has("perf")) aids.perf(maze, page.help, params);
  if (params.has("out")) {
    window.dispatchEvent(new KeyboardEvent("keydown", { code: "Escape", key: "Escape" }));
    // Out by Back (its hashchange) or, where the way in made no entry or Back does not answer, by the page itself (order 37):
    // wait until he is out, however he got there.
    for (let waited = 0; page.inMaze() && waited < 3000; waited += 50) await new Promise((done) => setTimeout(done, 50));
    if (page.inMaze()) page.help.textContent = `out: still in the mound (history ${history.length}, ${location.hash})`;
    else await new Promise((done) => setTimeout(done, 0));
    for (let i = Number(params.get("after")) || 0; i > 0; i--) page.step();
    page.still();
  }
  aids.drawn();
}

/** `window.__game`, for driving a page by hand in a headless browser; and `window.__staged`. */
/** `?debug&fetch=hang` (or `fail`; any other value hangs too): a level's file held back for ever (or failed), to look at the board and the card (main.ts). */
export const heldBack = (mode: string | null) => (mode === "fail" ? Promise.reject(new Error("held back by ?debug&fetch=fail")) : new Promise<never>(() => undefined));

export function expose(game: { now: () => [{ play: Play; def: unknown; doors: unknown }, unknown, unknown] } & Record<string, unknown>) {
  // What the page gives as it is now (order 106: one function, for the first script's room), as the names the tools have always read.
  const now = () => game.now();
  for (const [name, get] of [
    ["body", () => now()[0].play.body],
    ["level", () => now()[0].def],
    ["play", () => now()[0].play],
    ["shown", () => now()[1]],
    ["doors", () => now()[0].doors],
    ["maze", () => now()[2]],
    // The pulses a pretended pad or phone felt (order 112, `&pad`, `&vibrate`): each step, blow, device, length and strength.
    ["pulses", () => pulseLog]
  ] as const)
    Object.defineProperty(game, name, { get, enumerable: true });
  Object.assign(window, { __game: game, __staged: staged });
}

/**
 * The scripted routes, each its own file, fetched only under `?debug&auto`; with the snappy body's own beside the classic one where a
 * level has one (order 72: Holmenkollen, Akerselva, Gamlebyen; every other level plays one route with both bodies).
 */
const AUTO: Record<string, () => Promise<[Move[], Move[]?]>> = {
  langkaia: () => import("./levels/routes/langkaia").then((m) => [m.LANGKAIA_ROUTE]),
  akershus: () => import("./levels/routes/akershus").then((m) => [m.AKERSHUS_ROUTE]),
  radhuset: () => import("./levels/routes/radhuset").then((m) => [m.RADHUSET_ROUTE]),
  slottet: () => import("./levels/routes/slottet").then((m) => [m.SLOTTET_ROUTE]),
  holmenkollen: () => import("./levels/routes/holmenkollen").then((m) => [m.HOLMENKOLLEN_ROUTE, m.HOLMENKOLLEN_SNAPPY_ROUTE]),
  akerselva: () => import("./levels/routes/akerselva").then((m) => [m.AKERSELVA_ROUTE, m.AKERSELVA_SNAPPY_ROUTE]),
  nordmarka: () => import("./levels/routes/nordmarka").then((m) => [m.NORDMARKA_ROUTE]),
  stortinget: () => import("./levels/routes/stortinget").then((m) => [m.STORTINGET_ROUTE, m.STORTINGET_SNAPPY_ROUTE]),
  ekeberg: () => import("./levels/routes/ekeberg").then((m) => [m.EKEBERG_ROUTE, m.EKEBERG_SNAPPY_ROUTE]),
  nabolaget: () => import("./levels/routes/nabolaget").then((m) => [m.NABOLAGET_ROUTE]),
  bygdoy: () => import("./levels/routes/bygdoy").then((m) => [m.BYGDOY_ROUTE]),
  vigelandsparken: () => import("./levels/routes/vigelandsparken").then((m) => [m.VIGELANDSPARKEN_ROUTE]),
  korketrekkeren: () => import("./levels/routes/korketrekkeren").then((m) => [m.KORKETREKKEREN_ROUTE]),
  ostensjovannet: () => import("./levels/routes/ostensjovannet").then((m) => [m.OSTENSJOVANNET_ROUTE]),
  bjorvika: () => import("./levels/routes/bjorvika").then((m) => [m.BJORVIKA_ROUTE]),
  gamlebyen: () => import("./levels/routes/gamlebyen").then((m) => [m.GAMLEBYEN_ROUTE, m.GAMLEBYEN_SNAPPY_ROUTE]),
  encore: () => import("./levels/routes/encore").then((m) => [m.ENCORE_ROUTE])
};

/**
 * `?debug&auto`: the level's scripted route as a step-by-step autopilot, or null for a level with none. The route is the one for the
 * body he plays, chosen at the first step (the snappy body's own where the level has one).
 */
export async function autoRoute(id: string): Promise<((p: Play) => PlayIntent | null) | null> {
  const [routes, bot] = await Promise.all([AUTO[id]?.(), import("./game/bot")]);
  if (!routes) return null;
  let pilot: ((p: Play) => PlayIntent | null) | null = null;
  // A strip may take the keys back from the route partway (`manual`): then the page's own keys count.
  return (p) => {
    pilot ??= bot.autopilot(p.body.feel?.name === "snappy" && routes[1] ? routes[1] : routes[0]);
    return manual ? null : pilot(p);
  };
}
/** The strip has taken the keys back from the scripted route. */
let manual = false;

/**
 * `?debug&perf`: draws the frame fifty times and writes on the help line how many rectangles and
 * images one frame takes and how long it took here, so a change to the drawing can be measured.
 */
export function perf(frame: (whole?: boolean) => void, help: HTMLElement) {
  const proto = CanvasRenderingContext2D.prototype;
  const count = { fillRect: 0, drawImage: 0, fillStyle: 0 };
  const { fillRect, drawImage } = proto;
  const style = Object.getOwnPropertyDescriptor(proto, "fillStyle")!;
  // Every fortieth rectangle says who drew it (the first function up the stack that is not the kit's
  // own rectangle helpers), so the line can name the busiest drawers.
  const who = new Map<string, number>();
  proto.fillRect = function (...a) {
    if (++count.fillRect % 40 === 0) {
      const names = (new Error().stack ?? "").split("\n").map((l) => l.split("@")[0].trim()).filter((n) => n && !/^(R|S|disc|wdisc|gable|perf|proto\.fillRect|fillRect)$/.test(n) && !n.includes("debug"));
      const name = names.slice(0, 2).join("<");
      who.set(name, (who.get(name) ?? 0) + 40);
    }
    return fillRect.apply(this, a);
  };
  proto.drawImage = function (this: CanvasRenderingContext2D, ...a: unknown[]) {
    count.drawImage++;
    return (drawImage as (...a: unknown[]) => void).apply(this, a);
  } as typeof drawImage;
  Object.defineProperty(proto, "fillStyle", {
    ...style,
    set(v) {
      count.fillStyle++;
      style.set!.call(this, v);
    }
  });
  const N = 50;
  const t0 = performance.now();
  for (let i = 0; i < N; i++) frame(true);
  const ms = (performance.now() - t0) / N;
  proto.fillRect = fillRect;
  proto.drawImage = drawImage;
  Object.defineProperty(proto, "fillStyle", style);
  help.textContent = `perf: ${Math.round(count.fillRect / N)} rects, ${Math.round(count.fillStyle / N)} colours, ${Math.round(count.drawImage / N)} images, ${ms.toFixed(1)} ms a frame. ` + [...who].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([n, c]) => `${n} ${Math.round(c / N)}`).join(", ");
  help.hidden = false;
}

/** `?debug&perf&post=<port>`: the perf line is also sent to `localhost:<port>` (`tools/glance/perf.ts`), so a table can be made of it. */
function sent(params: URLSearchParams, help: HTMLElement) {
  const port = params.get("post");
  if (!port) return;
  const name = params.get("name") ?? location.search;
  void fetch(`http://localhost:${port}/perf?name=${encodeURIComponent(name)}`, { method: "POST", mode: "no-cors", headers: { "content-type": "text/plain" }, body: help.textContent ?? "" });
}

/** What `?debug` does once the page has started and drawn its first frame: `perf`, `where`, `strip`. */
export function afterStart(params: URLSearchParams, frame: (whole?: boolean) => void, help: HTMLElement) {
  // A live page (no `steps`) with `x=` over water (order 60): on the nearest ground, drawn there with the camera on him; a stepped
  // one was put there before its steps (`readHarness`).
  if (!params.has("steps") && landNear(params)) frame();
  // In a frame (`tools/shots.ts --wait`, order 35), the page tells the frame round it once its picture is drawn, so the picture
  // is taken then, not after a guess of how long the level's files take to come (a guess too short gave blank pictures).
  // `?debug&natural` (order 38): every invader as its natural self, as the rune's ring of daylight leaves it, drawn again before the rest.
  // `?debug&rim=<name>` (order 84): his rim by day upright as named (`none`, as before order 84; `dark`; `warm`, the page's).
  const rim = params.get("rim");
  // `?debug&undressed` (order 129): the scenery as it was before Loki dressed it up: none of his things but those order 27 left, and no flag lifts them.
  const undressed = params.has("undressed") ? import("./alive/dressed").then((m) => ((m.DRESSED.on = false), staged.push("undressed"), frame())) : undefined;
  // `?debug&unseen` (order 132): no enemy shows that it has seen him, each drawn as before (`NOTICE` in `alive/notice.ts` reads it itself, before the steps).
  if (params.has("unseen")) staged.push("unseen");
  const natural =
    params.has("natural") || rim
      ? import("./render/feel").then((m) => {
          if (params.has("natural")) (m.LIFT_ALL.on = true), staged.push("natural");
          if (rim && rim in m.DAY_RIM) (m.HIM_RIM.day = rim), staged.push(`rim:${rim}`);
          frame();
        })
      : undefined;
  // `?debug&throw=event|promise|chunk` (order 90, #199): on a running page, after a second, an error where the loop's guard does not
  // reach, for the page's own guard to show the broken card: in a timer's callback, a promise nobody waits on, a file's own code as it ran.
  const thrown = params.get("throw");
  if (thrown && !params.has("steps"))
    setTimeout(() => {
      const err = new Error(`order 90: thrown in ${thrown}`);
      if (thrown === "promise") void Promise.reject(err);
      else if (thrown === "chunk") void import(/* @vite-ignore */ String(`data:text/javascript,throw new Error("order 90: a file broke as it ran")`));
      else throw err;
    }, 1000);
  // `?perf` on a stepped page (order 90, #214): its readout comes with the light file, which the page fetched as it started; it is in
  // before the frames `&live=N` give it.
  // `?quality=N` (order 90): the rung's soft light and canvases are the light file's to set, so the picture is drawn again once it is in.
  const lit =
    params.has("perf") || params.has("ran") || params.has("quality")
      ? import("./render/light")
          .then(() => new Promise((r) => setTimeout(r, 0)))
          .then(() => params.has("quality") && frame())
      : undefined;
  // A picture of the guard's card is taken half a second after the throw.
  const late = thrown && !params.has("steps") ? new Promise((r) => setTimeout(r, 1500)) : undefined;
  // `?debug&settings` (order 112): the settings card open, over the pause card (`&paused`) or the map; `=lang` its language's choices,
  // `=over` starting over's confirmation. `&pad` or `&vibrate` pretend a device that pulses, so its row is shown.
  // `&padfocus=N` (order 113): as a pad player sees it, the focus on its button `N` (the pause card's own: `alive/padpause.ts`).
  const set = params.get("settings");
  const padFocus = params.get("padfocus");
  const setting =
    set !== null
      ? import("./alive/setup")
          .then((m) => m.openCard(document.getElementById(params.has("paused") ? "finish-set" : "setup"), set === "lang" || set === "over" ? set : "main"))
          .then(() => {
            const rows = [...document.querySelectorAll<HTMLButtonElement>("#settings .panel:not([hidden]) :is(button, input)")].filter((b) => !b.hidden);
            if (padFocus !== null) return import("./alive/padpause").then((m) => m.padFocus(rows[Number(padFocus) || 0]));
          })
      : undefined;
  // `?debug&glamour` (order 128) on a stepped page: Langkaia's show as it stands after its steps, once its file is here.
  const shown = params.has("glamour") && params.has("steps") ? import("./render/feel").then((m) => m.quayReady()).then(() => (staged.push("glamour"), frame())) : undefined;
  void Promise.all([natural, undressed, lit, late, setting, shown, told])
    .then(() => begin(params, frame, help))
    .catch(() => undefined)
    .then(() => window.parent !== window && window.parent.postMessage("viking:drawn", "*"));
}

function begin(params: URLSearchParams, frame: (whole?: boolean) => void, help: HTMLElement): Promise<unknown> | void {
  // `?debug&walkin=<steps>` (order 36): once the page has loaded, he holds up for that many steps where he stands, as a player
  // at a door would, long after the page came: through Nordmarka's mound into the maze, whose own aids (`steps`, `out`,
  // `after`) say when the picture is drawn. (Gone through at load, the address's change replaces the page's entry in the
  // history, so the maze's way out, Back, has nowhere to go: no player is at a door then.)
  if (params.has("walkin"))
    return new Promise<never>(() => {
      const go = () => {
        const g = (window as unknown as { __game: Game }).__game;
        for (let i = Number(params.get("walkin")) || 0; i > 0; i--) {
          g.input.hold("up", true);
          g.step();
        }
        g.input.hold("up", false);
        g.input.endStep();
      };
      if (document.readyState === "complete") setTimeout(go, 0);
      else window.addEventListener("load", () => setTimeout(go, 0), { once: true });
    });
  if (params.has("strip")) return strip(params, help).catch((e) => (help.textContent = `strip: ${e}`));
  if (params.has("film")) return film(params, help).catch((e) => ((help.textContent = `film: ${e}`), (help.hidden = false)));
  // `?debug&gift=pole|shield|feather|gold` (order 109) on a running page: that gift's moment on its own, now, whatever was given before
  // (and not remembered as given). With `steps` and `film`, at the film's first step (`film`).
  if (params.has("gift") && !params.has("steps")) void askGift(params.get("gift")).then((k) => staged.push(`gift:${k}`));
  // `?debug&talk&level=encore&last&x=236` (order 157): two pieces of Loki are off already, and he stands at his mark at the back of the stage, as he does
  // when the viking has lost a life then: the next stomp is the last.
  if (params.has("last")) {
    const boss = (window as unknown as { __game: Game }).__game.play.boss?.state as { hits?: number } | undefined;
    if (boss?.hits === 0) (boss.hits = 2), staged.push("last");
  }
  if (params.has("layers")) return layers(params, help);
  // `?debug&live=<frames>` (order 37): after the stepped start, that many frames as the page draws them when it runs, a sixtieth
  // of a second each (the camera easing, as a stepped page's does not: it snaps), so what shows only from frame to frame can be
  // photographed: the camera's jump on a phone on its side with a notch (`&touch&safe=right`). The help line lists how far the
  // camera's top moved at each frame, in CSS pixels.
  if (params.has("live")) {
    const g = (window as unknown as { __game: Game }).__game;
    const unit = view.k / view.dpr;
    const moves: number[] = [];
    // The loop's clock starts at nought without a step, and goes on a sixtieth of a second a frame.
    g.frame(0);
    for (let k = 1, was = view.camYf; k <= (Number(params.get("live")) || 0); k++, was = view.camYf) {
      g.frame((k * 1000) / 60);
      moves.push(Math.round((view.camYf - was) * unit));
    }
    help.textContent = `live: the camera's top moved ${moves.join(" ")} px a frame (the most ${Math.max(0, ...moves.map(Math.abs))})`;
    help.hidden = false;
    // On a touch screen the pad places the help line (or hides it) each frame: here it stands under the bar.
    if (document.body.classList.contains("touch")) Object.assign(help.style, { visibility: "", top: "48px" });
  }
  // `?debug&steps=N&live=<frames>&ran` (order 90): after the live frames, the pause and its "How it ran" pressed, for a picture of the
  // card with a record in it (the frames' gaps a sixtieth of a second each, the draw's own time as it was).
  if (params.has("ran")) {
    (window as unknown as { __game: { pause(): void } }).__game.pause();
    document.getElementById("finish-ran")?.click();
    help.hidden = true;
  }
  // `?debug&box` (order 95): the boss's body outlined over the picture, as the camera frames it (`bossBody` in `alive/arena.ts`, here
  // as it is there), for pictures of a fight; on the page, nothing drawn into the picture. The help line (`&live`'s) is hidden: it lies
  // over the picture's top, where Frognerseteren's dragon heads stand.
  if (params.has("box")) {
    help.hidden = true;
    const p = (window as unknown as { __game: Game }).__game.play;
    const top = p.boss?.rules.top(p.boss.state);
    const floor = (p.boss?.state as { def?: { floor?: number } } | undefined)?.def?.floor;
    const b = p.troll && p.def.trollRules ? p.def.trollRules.box(p.troll) : top ? { x: top.x - (top.w ?? 32) / 2, y: top.y, w: top.w ?? 32, h: Math.max(8, (floor ?? top.y + 32) - top.y) } : null;
    const u = view.k / view.dpr;
    const outline = (r: { x: number; y: number; w: number; h: number }, c: string) => {
      const d = document.createElement("div");
      d.style.cssText = `position:fixed;z-index:9;pointer-events:none;outline:${u > 3 ? 2 : 1}px solid ${c};left:${(r.x - view.camXf) * u}px;top:${(r.y - view.camYf) * u}px;width:${r.w * u}px;height:${r.h * u}px`;
      document.body.append(d);
    };
    if (b) outline(b, "#f0f");
    // Order 99: his body (his stomp and his ground, cyan) and his hurt area inside it (yellow); and every enemy's box (white).
    const hb = p.body;
    outline({ x: hb.x, y: hb.y, w: PLAYER.w, h: PLAYER.h }, "#0ff");
    outline({ x: hb.x + HURT.side, y: hb.y + HURT.top, w: PLAYER.w - 2 * HURT.side, h: PLAYER.h - HURT.top }, "#ff0");
    for (const e of p.enemies) {
      const r = enemyBox(e, p.t);
      if (r) outline(r, "#fff");
    }
  }
  // `?debug&fall=<steps>[&gold]` (order 25): the maze's feather floating down onto him, that many steps into its fall (of
  // a hundred), for a picture of a moment that otherwise comes only on the way out of the maze.
  if (params.has("fall")) {
    const g = (window as unknown as { __game: Game & { state: { feather: unknown } } }).__game;
    g.state.feather = { since: g.state.steps - (Number(params.get("fall")) || 50), gold: params.has("gold") };
    frame();
  }
  // `?debug&perf&on=<event>[&skip=N]`: measured with what answers the event in the air (order 19).
  if (params.has("perf") && params.has("on"))
    return reach(params, (window as unknown as { __game: Game }).__game).then(
      () => (perf(frame, help), sent(params, help)),
      (e) => (help.textContent = `perf: ${e}`)
    );
  if (params.has("perf")) {
    perf(frame, help);
    sent(params, help);
  }
  // `?debug&level=<id>&thrown[=<look>]` (order 117, #409): a thrown stone or cone held in flight in view, for a picture of it at the
  // speed it is met: stepped until the thrower's next throw is at the top of its arc (a straight one a third of the way to him).
  if (params.has("thrown"))
    return inFlight(params, (window as unknown as { __game: Game }).__game).then(
      (look) => (staged.push(`thrown:${look}`), frame()),
      (e) => ((help.textContent = `thrown: ${e}`), (help.hidden = false))
    );
  // `?debug&steps=0&on=<event>[&skip=N]` alone (order 27): a picture of the moment, stepped to the event and N steps on.
  if (params.has("on") && !params.has("perf"))
    return reach(params, (window as unknown as { __game: Game }).__game).then(
      () => (staged.push(`on:${params.get("on")}`), frame()),
      (e) => (help.textContent = `on: ${e}`)
    );
  if (params.has("where")) where(params.get("where") ?? "");
  // The frame after it (order 85): the bar as over a card, unfolded, where without it the staged card stood under the bar in play.
  if (params.has("card")) (card(params), staged.push("card"), frame());
  if (params.has("press")) press(params.get("press") ?? "");
  // `?debug&note=pole|shield|sledge` and `?debug&say=<key>` (order 33): words that come only at a moment the harness cannot reach
  // (the pole is given under Holmenkollen's card; the encore's bite needs two hits first), shown as the page shows them.
  const noted = params.has("note") ? note(params.get("note") ?? "", help).then(() => (staged.push(`note:${params.get("note")}`), frame()), (e) => (help.textContent = `note: ${e}`)) : undefined;
  if (params.has("say") && say(params.get("say") ?? "", frame, Number(params.get("sayage") ?? 60))) staged.push(`say:${params.get("say")}`);
  // `?debug&music=band|drums,bass|riff|lead|intro|plain` (order 34): the level's music at once, whatever its boss does, with only
  // those parts, for listening to each layer (the encore's tune: `game/tune.ts`). Sound starts with the first key or touch.
  if (params.has("music")) {
    const music = (window as unknown as { __game: { play: Play } }).__game.play.def.music;
    if (music) music.audition = params.get("music") || "band";
  }
  // `?debug&grain=<way>` (order 22, part B): the grain study, a chunk of its own, drawn over the frame.
  if (params.has("grain"))
    return import("./grain/study").then((m) => m.study(params.get("grain") || "3", (window as unknown as { __game: Parameters<typeof m.study>[1] }).__game, params.has("count") ? help : undefined)).catch((e) => (help.textContent = `grain: ${e}`));
  return noted;
}

/**
 * `?debug&card` (order 30): the level's card at its end, as taking its rune (or, at the encore, his leaving) shows it, over the
 * level as it starts, with the progress pretended: the tenth rune's (both languages' lines, and the story's end of line 1) on a
 * level of line 1 when every rune of line 1 is held, line 2 opened on Vålerenga's, the story's end of line 2 on Gamlebyen's
 * with every rune of line 2. As `&told` and `&seen`, for a picture of a moment the screenshot's wait cannot reach. `&ms=60000` (order
 * 123, #384 item 6): that time, a new best only if it beats the best kept (with `&kept=`, the card's line shows which best it read).
 */
function card(params: URLSearchParams) {
  const g = (window as unknown as { __game: Game }).__game;
  const id = g.play.def.id;
  const progress = g.progress();
  const one = ORDER.slice(0, 10);
  const all = g.play.skilling.length;
  const ms = Number(params.get("ms")) || 0;
  const was = Math.min(...Object.entries(progress.best).filter(([k]) => k.split(":").pop() === id).map(([, v]) => v));
  g.card({ ms: ms || (progress.best[id] ?? 61230), newBest: !ms || ms < was, gold: progress.bracteates.includes(id), found: all, total: all, clean: true, pole: false, home: one.includes(id) && one.every((l) => progress.cleared.includes(l)), opened: id === "nabolaget" });
}

/**
 * `?debug&touch&note=pole|shield|sledge` (order 33): the help line's note on a touch screen of what just changed (the pole given, the
 * shield given, the sledge mounted), as the page says it when it changes (`keysLine` in `main.ts`): the pad's words, for five
 * seconds, placed by the pad where it covers neither him nor the ground ahead. For a picture at 360 wide in both languages.
 */
async function note(which: string, help: HTMLElement) {
  const { noteFor } = await import("./render/pad");
  const was = { pole: false, shield: false, riding: false };
  const now = { ...was, pole: which === "pole", shield: which === "shield", riding: which === "sledge" };
  const said = noteFor(langNow(), was, now);
  if (!said) throw new Error(`no note for ${which}`);
  const g = (window as unknown as { __game: Game & { state: { helpUntil: number } } }).__game;
  help.textContent = said;
  help.hidden = false;
  g.state.helpUntil = g.state.steps + 300;
}

/** `?debug&say=<key>` (order 33): the level's boss says that line of its words (a hint after a miss: `missBite`), in its bubble beside it. */
function say(key: string, frame: () => void, age: number): boolean {
  const g = (window as unknown as { __game: Game & { state: { steps: number; bossLine: { lines: string[]; until: number; key?: string; since?: number } | null } } }).__game;
  const words = g.play.def.bossWords?.[key];
  if (!words) return false;
  // As if it came up `age` steps ago (`&sayage`, order 47: a second by default, so a talk panel is all in; 0 for its first frame).
  g.state.bossLine = { lines: words[langNow()].split("\n"), until: g.state.steps + 300, key, since: g.state.steps - age };
  frame();
  return true;
}

/** The page as `window.__game` has it, for the strip. */
interface Game {
  play: Play;
  shown: { x: number; y: number };
  state: { steps: number; mode: string; lastEvents: (Record<string, unknown> & { step: { landed: number; jumped: boolean } }) | null };
  input: { hold(a: string, on: boolean): void; endStep(): void };
  step(): void;
  still(): void;
  /** The page's frame as it runs (`loop.frame`): steps by the time since the last and draws, the camera easing. */
  frame(now: number): void;
  /** The loop's own step (order 83): the game stepped as the running page steps it, a stop or a moment held as it holds them. */
  tick(): void;
  /** What the loop does as it draws, without the drawing (order 83): him between his steps, the camera easing `elapsed` ms. */
  aim(a: number, elapsed: number): number;
  /** The loop's drawing (order 83): `aim`, then the picture. */
  draw(a: number, elapsed: number): void;
  sfx?: { play(name: string, n?: number): void; voice?(v: unknown): void };
  feel?: { sounds?: string[] };
  progress(): Progress;
  card(r: { ms: number; newBest: boolean; gold: boolean; found: number; total: number; clean: boolean; pole: boolean; home: boolean; opened: boolean }): void;
}

/**
 * `?debug&steps=N&strip=<name>&on=<event>&post=<port>` (order 19): a frame strip of what he sees in the
 * half second after an event. After the harness's N steps it steps on (with the rest of `keys`) until
 * `on` happens, then draws a frame every `every` steps (3) for `count` frames (11), each cropped round him
 * (or round `at=<wx>,<wy>`), with the header's hearts, lives and skilling under it and the sounds played
 * since the frame before; the strip goes as a PNG to `localhost:<post>` (`tools/glance/strips.ts`). Since order 54
 * `cw` and `ch` set a frame's size in screen pixels (224 x 144), so a strip at `scale=4` (four screen pixels an art pixel)
 * can take in what answers him round a spot.
 */
async function strip(params: URLSearchParams, help: HTMLElement) {
  const g = (window as unknown as { __game: Game }).__game;
  const every = Number(params.get("every") ?? 3);
  const count = Number(params.get("count") ?? 11);
  const heard: string[] = [];
  const { step, was } = await reach(params, g, heard);
  const at = params.get("at") === "was" ? [was.x + 5, was.y + 7] : (params.get("at") ?? "").split(",").map(Number);
  const fixed = at.length === 2 && at.every(Number.isFinite) ? { x: at[0], y: at[1] } : null;
  const CW = Number(params.get("cw") ?? 224);
  const CH = Number(params.get("ch") ?? 144);
  const HH = 26;
  const LH = 16;
  const out = document.createElement("canvas");
  out.width = 4 + count * (CW + 4);
  out.height = 4 + CH + HH + LH + 4;
  const o = out.getContext("2d")!;
  o.fillStyle = "#202020";
  o.fillRect(0, 0, out.width, out.height);
  const stage = document.getElementById("stage")!;
  for (let f = 0; f < count; f++) {
    if (f > 0) for (let s = 0; s < every; s++) step();
    g.still();
    const x0 = 4 + f * (CW + 4);
    // The crop: CW x CH screen pixels at two per art pixel, round him (or the spot asked for).
    // Two screen pixels to an art pixel; with `scale=1`, one, so the crop takes in twice as much.
    const scale = Number(params.get("scale") ?? 2) / view.k;
    const wx = fixed ? fixed.x : g.shown.x + 5;
    const wy = fixed ? fixed.y : g.shown.y + 7;
    const cx = sx(wx) * view.dpr;
    const cy = sy(wy) * view.dpr;
    o.save();
    o.beginPath();
    o.rect(x0, 4, CW, CH);
    o.clip();
    o.imageSmoothingEnabled = false;
    for (const c of stage.querySelectorAll("canvas")) {
      const m = /translate3d\((-?[\d.]+)px, (-?[\d.]+)px/.exec(c.style.transform);
      const dx = m ? Number(m[1]) * view.dpr : 0;
      const dy = m ? Number(m[2]) * view.dpr : 0;
      const k = c.id === "ui" ? 1 : view.k;
      o.drawImage(c, x0 + CW / 2 + (dx - cx) * scale, 4 + CH / 2 + (dy - cy) * scale, c.width * k * scale, c.height * k * scale);
    }
    o.restore();
    // The header's hearts, lives and skilling, as the page shows them now.
    o.fillStyle = "#fffcf6";
    o.fillRect(x0, 4 + CH, CW, HH);
    // Each pixel where the page has it now (a heart swelling, the halves of a broken one falling apart), a
    // half again as large, from the left of the hearts; then the lives' number and the skilling's count.
    const life = document.getElementById("life")!.getBoundingClientRect();
    const Z = 1.5;
    const mid = 4 + CH + HH / 2;
    for (const svg of document.querySelectorAll<SVGSVGElement>("#hearts svg, #lives svg")) {
      if (getComputedStyle(svg).display === "none") continue;
      for (const r of svg.querySelectorAll("rect")) {
        const at = r.getBoundingClientRect();
        let a = 1;
        for (let el: Element | null = r; el && el !== document.body; el = el.parentElement) a *= Number(getComputedStyle(el).opacity);
        o.globalAlpha = a;
        o.fillStyle = r.getAttribute("fill") ?? "#000";
        o.fillRect(x0 + 4 + (at.left - life.left) * Z, mid + (at.top - (life.top + life.height / 2)) * Z, Math.max(1, at.width * Z), Math.max(1, at.height * Z));
      }
    }
    o.globalAlpha = 1;
    const hx = x0 + 4 + life.width * Z;
    o.fillStyle = "#1f1a17";
    o.font = "bold 13px system-ui, sans-serif";
    o.textBaseline = "middle";
    const lives = document.querySelector<HTMLElement>("#lives span");
    const coinsEl = document.getElementById("coins") as HTMLElement | null;
    const coins = coinsEl?.hidden ? "" : document.getElementById("coinn")?.textContent ?? "";
    // A count that has just changed is drawn as the page draws it: larger, in its colour.
    const size = (el: Element | null | undefined) => (el ? /scale\(([\d.]+)\)/.exec((el as HTMLElement).style.transform)?.[1] : null);
    o.fillStyle = (lives?.parentElement as HTMLElement | null)?.style.color || "#1f1a17";
    o.font = `bold ${Math.round(13 * Number(size(lives?.parentElement) ?? 1))}px system-ui, sans-serif`;
    o.fillText(lives?.textContent ?? "", hx - 12, mid);
    o.fillStyle = coinsEl?.style.color || "#1f1a17";
    o.font = `bold ${Math.round(13 * Number(size(coinsEl) ?? 1))}px system-ui, sans-serif`;
    if (coins) o.fillText(`¤${coins}`, hx + 14, mid);
    // Which frame, and what was heard since the last.
    o.fillStyle = "#e8e8e8";
    // 12 px, as the page's own smallest text since order 118 (#421 item 2): the label row is 16 px.
    o.font = "12px system-ui, sans-serif";
    o.fillText(`+${f * every}${heard.length ? `  ♪ ${heard.join(" ")}` : ""}`, x0 + 2, 4 + CH + HH + LH / 2);
    heard.length = 0;
  }
  const port = params.get("post");
  const name = params.get("strip") ?? "strip";
  if (!port) {
    // No one to send it to: shown over the page instead.
    out.style.cssText = "position:fixed;left:0;top:0;z-index:99;max-width:100%";
    document.body.appendChild(out);
    return;
  }
  await fetch(`http://localhost:${port}/strip?name=${encodeURIComponent(name)}`, { method: "POST", mode: "no-cors", headers: { "content-type": "text/plain" }, body: out.toDataURL("image/png") });
  help.textContent = `strip ${name} sent`;
}

/** The depth canvases' layers, in the order the page opens them (`openPage` in `main.ts`), by what the colour strip calls them. */
const LAYER_OF = ["far", "far", "far", "mid", "street", "band"];

/**
 * `?debug&layers&post=<port>&name=<name>` (order 82, the colour script): the colours each layer of the picture shows, as a player sees
 * them: at every art pixel under the bar, the nearest canvas that covers it (half see-through or more), the sky's where none does. Counted
 * by colour for the sky, the far layers (0.12, 0.2, 0.4), the mid-ground (0.6), the street (1), the near band (1.5) and the whole, and
 * sent to `localhost:<port>` (`tools/glance/colours.ts`), which `tools/glance/strip.py` makes the colour strip of. Him and the words are
 * on the text layer and are not counted.
 */
function layers(params: URLSearchParams, help: HTMLElement) {
  const stage = document.getElementById("stage")!;
  const sky = document.getElementById("px") as HTMLCanvasElement;
  const depths = [...stage.querySelectorAll<HTMLCanvasElement>("canvas.depth")];
  const read = (c: HTMLCanvasElement) => c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
  const back = read(sky);
  const near = depths.map(read).reverse();
  const names = [...LAYER_OF].reverse();
  const { width: w, height: h } = sky;
  const bar = document.querySelector("header.bar")!.getBoundingClientRect().bottom - stage.getBoundingClientRect().top;
  const top = Math.max(0, Math.ceil((bar * view.dpr) / view.k));
  const counts: Record<string, Record<string, number>> = { sky: {}, far: {}, mid: {}, street: {}, band: {}, whole: {} };
  const hex = (d: Uint8ClampedArray, i: number) => "#" + [d[i], d[i + 1], d[i + 2]].map((v) => v.toString(16).padStart(2, "0")).join("");
  for (let y = top; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = (y * w + x) * 4;
      let layer = "sky";
      let c = hex(back, i);
      for (let k = 0; k < near.length; k++)
        if (near[k][i + 3] >= 128) {
          layer = names[k];
          c = hex(near[k], i);
          break;
        }
      counts[layer][c] = (counts[layer][c] ?? 0) + 1;
      counts.whole[c] = (counts.whole[c] ?? 0) + 1;
    }
  const port = params.get("post");
  const name = params.get("name") ?? location.search;
  const body = JSON.stringify({ name, w, h: h - top, counts });
  help.textContent = `layers: ${w} x ${h - top} art pixels counted`;
  if (port) return fetch(`http://localhost:${port}/layers?name=${encodeURIComponent(name)}`, { method: "POST", mode: "no-cors", headers: { "content-type": "text/plain" }, body });
}

/**
 * Steps the page on from the harness's steps, with the rest of `keys`, until `on` happens (and `skip` steps
 * more): for a strip, and for `perf` with something in the air. `heard` collects the sounds of each step.
 */
/**
 * `?debug&steps=0&film=<frames>[&on=<event>][&skip=N][&press=<frame>,...][&keys=...]` (order 83): the page as it runs, a frame a
 * sixtieth of a second, where a stepped page steps the rules alone and snaps the camera. The game goes by the loop's own step (`tick`:
 * a stop after a hit, a lost life's beat and a boss's entrance held as the running page holds them) and the camera eases after him as
 * it does when the page runs; until the event nothing is drawn (the drawing is what costs), then the event's frame and `film` frames
 * more, each drawn; the picture is the last. `press=<f>` presses the jump in frame f of the film (a moment cut short, a press kept);
 * `keys` go on as ever, a list a step. A run of pictures is the same address with `film` 0, 2, 4...
 */
async function film(params: URLSearchParams, help: HTMLElement) {
  const g = (window as unknown as { __game: Game }).__game;
  // A gift's moment on its own (order 109): staged by the loop's first step.
  if (params.has("gift")) staged.push(`gift:${await askGift(params.get("gift"))}`);
  // The film steps without a pause, so what a gift's moment draws is fetched first, as a page at the prow has it.
  else if ((g.play as { gift?: unknown } | null)?.gift) await import("./alive/gifts").then((m) => m.ready("shield"));
  const keys = parseKeys(params.get("keys") ?? "");
  let k = Math.max(0, Number(params.get("steps")) || 0);
  const max = Number(params.get("max") ?? 6000);
  const presses = (params.get("press") ?? "").split(",").filter(Boolean).map(Number);
  const STEP = 1000 / 60;
  const hold = (jump = false) => {
    const held = keys[k++] ?? [];
    for (const a of ["left", "right", "jump", "up", "dash", "down"]) g.input.hold(a, held.includes(a as never) || (jump && a === "jump"));
  };
  const chain = (params.get("on") ?? "now").split(",").map((s) => trigger(s, g));
  let link = 0;
  const on = () => {
    while (link < chain.length && chain[link]()) link++;
    return link >= chain.length;
  };
  let n = 0;
  if (!on())
    for (; n < max; n++) {
      hold();
      g.tick();
      if (on()) break;
      g.aim(1, STEP);
    }
  if (n >= max) throw new Error(`no ${params.get("on")} in ${max} steps`);
  for (let s = Number(params.get("skip") ?? 0); s > 0; s--) {
    g.aim(1, STEP);
    hold();
    g.tick();
  }
  g.draw(1, STEP);
  const frames = Number(params.get("film")) || 0;
  for (let f = 1; f <= frames; f++) {
    hold(presses.includes(f));
    g.tick();
    g.draw(1, STEP);
  }
  staged.push(`film:${frames}`);
  void help;
}

/** A gift's moment asked for (order 109, `alive/gifts.ts`), once what its drawing needs is here: staged at the loop's next step. */
async function askGift(name: string | null) {
  const m = await import("./alive/gifts");
  const k = m.KINDS.find((x) => x === name) ?? "shield";
  await m.ready(k);
  m.asked.kind = k;
  return k;
}

async function reach(params: URLSearchParams, g: Game, heard: string[] = []) {
  // (parseKeys and view are imported at the top: a dynamic import of a module in the first script would make it keep the whole module as an object.)
  const keys = parseKeys(params.get("keys") ?? "");
  let k = Math.max(0, Number(params.get("steps")) || 0);
  const max = Number(params.get("max") ?? 6000);
  if (g.sfx) {
    const play = g.sfx.play.bind(g.sfx);
    g.sfx.play = (name: string, n?: number) => {
      heard.push(name);
      play(name, n);
    };
    // The page's own sounds (order 19's), by their names in `render/feel.ts`.
    const voice = g.sfx.voice?.bind(g.sfx);
    if (voice) {
      const { VOICES } = await import("./render/feel");
      g.sfx.voice = (parts: unknown) => {
        heard.push(Object.entries(VOICES).find(([, v]) => v === parts)?.[0] ?? "voice");
        voice(parts);
      };
    }
  }
  const step = () => {
    const held = keys[k++] ?? [];
    for (const a of ["left", "right", "jump", "up", "dash", "down"]) g.input.hold(a, held.includes(a as never));
    g.step();
  };
  // One event after another: `on=boss:hit,bounce` waits for a hit on the boss, then for a bounce.
  const chain = (params.get("on") ?? "now").split(",").map((s) => trigger(s, g));
  let link = 0;
  const on = () => {
    while (link < chain.length && chain[link]()) link++;
    return link >= chain.length;
  };
  let waited = 0;
  /** Where he was the step before the event (`at=was` crops round it: where he fell in, not where he is put back). */
  const was = { x: g.shown.x, y: g.shown.y };
  if (!on()) while (waited++ < max) {
    heard.length = 0;
    was.x = g.play.body.x;
    was.y = g.play.body.y;
    step();
    if (on()) break;
  }
  if (waited > max) throw new Error(`no ${params.get("on")} in ${max} steps`);
  // `skip=N`: the frames begin N steps after the event (the feather is a while falling).
  for (let k = Number(params.get("skip") ?? 0); k > 0; k--) step();
  return { step, was };
}

/**
 * `&thrown[=<look>]` (order 117): the level's first thrower of that look (`slinger`, `squirrel`; any thrower without one), alive. Without
 * `x` he is put on the ground four tiles from it on the side it faces (a squirrel, which faces him wherever he is, on its left), where it
 * sees him; then the page steps until what it throws next is at the top of its arc, or a straight throw has flown twelve steps, and
 * holds there. Says the look.
 */
async function inFlight(params: URLSearchParams, g: Game): Promise<string> {
  const want = params.get("thrown") ?? "";
  const i = g.play.enemies.findIndex((e) => e.def.kind === "thrower" && e.alive && (!want || e.def.look === want));
  if (i < 0) throw new Error(`no thrower${want ? ` "${want}"` : ""} in this level`);
  const e = g.play.enemies[i];
  if (!params.has("x")) {
    const at = groundNear(g.play.map, Math.round(e.x + (e.def.faces ?? -1) * 4 * TILE), Math.max(0, e.y - 5 * TILE));
    if (at) {
      placeBody(g.play.body, at.x, at.bottom);
      g.play.lastGround = { x: at.x, bottom: at.bottom };
      Object.assign(g.shown, g.play.body);
    }
  }
  for (let n = 0; n < 1500; n++) {
    for (const a of ["left", "right", "jump", "up", "dash", "down"]) g.input.hold(a, false);
    g.step();
    const p = g.play;
    const s = p.shots.find((s) => s.by === i && s.spent === undefined);
    if (s && (s.flat ? p.t - s.born >= 12 : s.vy >= 0)) return e.def.look;
  }
  throw new Error(`no throw in flight in 1500 steps`);
}

/** When the strip begins: an event of the rules, or a change of something drawn. */
function trigger(spec: string, g: Game): () => boolean {
  const [name, arg] = spec.split(":");
  const ev = () => g.state.lastEvents;
  const p = () => g.play;
  const flag = (k: string) => () => !!ev()?.[k];
  const num = (k: string) => () => ev()?.[k] !== null && ev()?.[k] !== undefined;
  const i = Number(arg ?? 0);
  let was: unknown = undefined;
  /** True on the step `now()` turns true. */
  const edge = (now: () => boolean) => () => {
    const v = now();
    const turned = v && was === false;
    was = v;
    return turned;
  };
  switch (name) {
    case "now":
      return () => true;
    case "manual":
      // From here on the strip's keys move him, not the scripted route.
      return () => (manual = true);
    case "feather":
      // The feather from the maze floats down onto him, as when he comes out of the mound with it.
      return () => {
        (g.state as unknown as { feather: unknown }).feather = { since: g.state.steps, gold: false };
        return true;
      };
    case "hurt":
      return () => !!ev()?.hurt && !ev()?.lifeLost;
    case "stomp":
    case "coin":
    case "flag":
    case "bench":
    case "drum":
    case "bell":
      return num(name);
    case "bracteate":
    case "gift":
    case "blocked":
    case "rune":
    case "splash":
    case "over":
    case "dash":
    case "zap":
      return flag(name);
    case "lifeLost":
      return () => !!ev()?.lifeLost && !ev()?.over;
    case "cheese":
      return () => !!ev()?.life && p().cheese?.at === p().t;
    case "thrown":
      return () => ((ev()?.thrown as number[] | undefined)?.length ?? 0) > 0;
    case "troll":
    case "boss":
      return () => ev()?.[name] === arg;
    case "fall": {
      // Landing after a fall of more than three tiles (from the top of his flight).
      let apex = Infinity;
      return () => {
        const b = p().body;
        if (!b.onGround) {
          apex = Math.min(apex, b.y);
          return false;
        }
        const fell = b.y - apex;
        apex = Infinity;
        return (ev()?.step.landed ?? 0) > 0 && fell > 3 * 16;
      };
    }
    case "bounce": {
      // Thrown up off something that is not an enemy, a sheep or a drum: a boss he cannot hurt now.
      let vy = 0;
      return () => {
        const b = p().body;
        const was = vy;
        vy = b.vy;
        const e = ev();
        return was > 1 && b.vy < -2 && !!e && e.stomp === null && !e.bleat && e.drum === null && !e.hurt && !e.step.jumped && !e.boss && !e.troll;
      };
    }
    case "warn":
    case "off":
      return edge(() => timedPhase(p().t, p().def.timed[i]) === name);
    case "sink":
      return () => {
        const s = p().grounds?.state as { pads?: { sinkAt: number | null }[] } | undefined;
        return !!s?.pads?.some((x) => x.sinkAt === p().t);
      };
    case "stop":
    case "go":
      return edge(() => {
        const d = p().def.carriers[i];
        const a = carrierDrawn(d, p().t, 1);
        const b = carrierDrawn(d, p().t - 1, 1);
        const still = a.x === b.x && a.y === b.y;
        return name === "stop" ? still : !still;
      });
    case "calm":
    case "wake":
      // `calm:statue` any statue; `calm:1` the enemy of that index.
      return edge(() => p().enemies.some((e, k) => (e.def.look === arg || String(k) === arg) && e.alive && (name === "calm" ? !!e.calm : !e.calm)));
    case "windup":
      return edge(() => p().enemies.some((e, k) => e.def.kind === "thrower" && (!arg || e.def.look === arg || String(k) === arg) && windingUp(e, p().t)));
    case "swan":
      return () => p().enemies.some((e) => e.def.look === "swan" && e.n === Number(arg ?? 180));
    case "door":
      return () => g.state.mode === "enter";
    case "at":
      return () => p().t >= i;
    case "x":
      // He has come as far as world x (order 54: a strip that begins before he arrives at what answers him).
      return () => p().body.x + 5 >= i;
  }
  throw new Error(`strip: no trigger "${spec}"`);
}

/**
 * `?debug&where=<wx>,<wy>`: where that world point is on the screen, written into the picture's two
 * bottom-left pixels (x as red and green, then y as red and green), so a script can crop a contact
 * sheet round it from a headless screenshot. They are two one-pixel elements over the page, so a redraw
 * of the canvases does not take them away; they are the only change to the picture.
 */
/**
 * `?debug&touch&press=jump|dash|slot|left|right|both|rest` (order 87), several with commas: the pad's controls shown as a thumb on them
 * shows them, for pictures of the pressed look (`slot` is whichever of the way in and the shield is shown; `rest`, a thumb in the move
 * pad's middle, is order 87's). The look only: nothing is held, and the page draws nothing more (`render/pad.test.ts` holds the logic).
 */
function press(which: string) {
  const pad = document.getElementById("pad");
  if (!pad) return;
  const shown = (el: HTMLElement) => !el.hidden && !el.classList.contains("aside");
  for (const w of which.split(",").filter(Boolean)) {
    const els = ["left", "right", "both", "rest"].includes(w) ? [pad.querySelector<HTMLElement>(".move")] : w === "slot" ? [...pad.querySelectorAll<HTMLElement>(".enter, .shield")] : [pad.querySelector<HTMLElement>(`.${w}`)];
    for (const el of els) if (el && shown(el)) el.dataset.pressed = el.classList.contains("move") ? w : "down";
  }
  staged.push(`press:${which}`);
}

function where(at: string) {
  // `where=him` (order 84): his middle as drawn, wherever the steps left him.
  const g = (window as unknown as { __game?: Game }).__game;
  const [wx, wy] = at === "him" && g ? [g.shown.x + 5, g.shown.y + 7] : at.split(",").map(Number);
  if (!Number.isFinite(wx) || !Number.isFinite(wy)) return;
  const x = Math.max(0, Math.round(sx(wx)));
  const y = Math.max(0, Math.round(sy(wy)));
  [x, y].forEach((v, i) => {
    const px = document.body.appendChild(document.createElement("i"));
    px.style.cssText = `position:fixed;z-index:99;left:${i}px;bottom:0;width:1px;height:1px;background:rgb(${v >> 8},${v & 255},0)`;
  });
}
