import { langNow } from "../game/settings";
import { view } from "@larshansen/pixelkit/paint";
import { lane, line, onStone, sits, open as snowed, type Stone } from "./again";
import { EKEBERG_HEARD, LANE_HEARD, TALK_HEARD, TITLES, TURN } from "./heard";
import { Plate, rnd } from "./ink";
import { EKEBERG } from "./page";
import { TALK, type Lang, type Words } from "./said";

// A page of the story on the screen (order 147, ADR 0133), behind an address: `?debug&page=ekeberg` and `?debug&page=again` (`debug.ts` fetches this
// file; no visitor's does). It lies over the game, which stands still behind it and hears nothing. A tap, or a key that jumps, turns it; Back turns it
// back; after the last picture the first is there again. It keeps nothing. Each picture is painted once for the screen it is on and copied from then on
// (ADR 0036), and the next ones are painted while he looks at this one.

/** The keys he jumps with (`packages/pixelkit/src/input.ts`). */
const JUMPS = ["Space", "KeyZ", "KeyK", "ArrowUp", "KeyW"];

/**
 * How long nobody speaks in the lane before the voice, in milliseconds: the one number this scene has. `&quiet=a`, `b` or `c` tries another; which is
 * which stands in `tools/review/o147/after.md` and nowhere Lars is sent, for he is to go by the feel of it.
 */
export const QUIET = 2000;
export const QUIETS: Readonly<Record<string, number>> = { a: 2000, b: 4000, c: 1000 };
/** How long the first line stands at the least. A press before that is remembered, and turns it then. */
export const STANDS = 1000;

/** What is shown: a painter for each picture, and what a screen reader is given with it. */
interface Scene {
  title: Words;
  turns: readonly { over?: true; paint(p: Plate, lang: Lang): void; heard: Words }[];
  /** The picture before anybody speaks, where the scene opens on one. */
  before?: { paint(p: Plate, lang: Lang): void; heard: Words };
  /** Where it snows on a picture (-1 the one before). */
  snow?(p: Plate, n: number): { x: number; y: number; w: number; h: number };
}

function scene(which: string): Scene | null {
  if (which === "ekeberg") return { title: TITLES.ekeberg, turns: EKEBERG.map((t) => ({ ...t, heard: EKEBERG_HEARD[t.id] })) };
  if (which !== "again") return null;
  // The lane is one picture, painted once, and each line lies over a copy of it.
  let there: Plate | null = null;
  let stone: Stone;
  const ground = (p: Plate, n: number) => {
    if (!there || there.w !== p.w || there.h !== p.h) stone = lane((there = new Plate(p.w, p.h)), { x: 0, y: 0, w: p.w, h: p.h });
    p.px.set(there.px);
    if (onStone(n)) sits(p, stone);
  };
  return {
    title: TITLES.again,
    before: { paint: (p) => ground(p, -1), heard: LANE_HEARD },
    turns: TALK.map((_, n) => ({ paint: (p, lang) => (ground(p, n), line(p, n, lang)), heard: TALK_HEARD[n] })),
    snow: (p, n) => snowed(p, n)
  };
}

/** Puts the page over the game. Resolves when its first picture is on the screen; null for a page there is none of. */
export function show(which: string, params: URLSearchParams): Promise<void> | null {
  const s = scene(which);
  if (!s) return null;
  const asked = params.get("lang");
  const lang: Lang = asked === "nb" || asked === "en" ? asked : langNow();
  const still = view.reduced || params.has("reduced") || matchMedia("(prefers-reduced-motion: reduce)").matches;

  const root = document.createElement("section");
  root.setAttribute("aria-label", s.title[lang]);
  root.lang = lang;
  root.style.cssText = "position:fixed;inset:0;z-index:60;background:#0c0a10;overflow:hidden;touch-action:manipulation;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  const button = root.appendChild(document.createElement("button"));
  button.type = "button";
  button.setAttribute("aria-label", TURN[lang]);
  button.style.cssText = "display:block;position:relative;width:100%;height:100%;margin:0;padding:0;border:0;background:none;overflow:hidden;outline:none;cursor:default;-webkit-tap-highlight-color:transparent;user-select:none";
  const layer = () => {
    const c = button.appendChild(document.createElement("canvas"));
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;left:0;top:0;image-rendering:pixelated";
    return c;
  };
  const picture = layer();
  const flakes = s.snow ? layer() : null;
  // Before the button, so it is read first and the button after it.
  const heard = root.insertBefore(document.createElement("p"), button);
  heard.setAttribute("role", "status");
  heard.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";

  // The painted pictures, for the screen as it is now.
  const kept = new Map<number, ImageData>();
  let size = { w: 0, h: 0 };
  const measure = () => {
    const [cw, ch, dpr] = [Math.max(1, button.clientWidth), Math.max(1, button.clientHeight), window.devicePixelRatio || 1];
    // A pixel of the picture is a whole number of the screen's own, about three to a phone's.
    const k = Math.max(1, Math.round((Math.min(cw, ch) * dpr) / 360));
    const next = { w: Math.ceil((cw * dpr) / k), h: Math.ceil((ch * dpr) / k) };
    if (next.w === size.w && next.h === size.h) return false;
    size = next;
    kept.clear();
    for (const c of [picture, flakes]) if (c) Object.assign(c, { width: size.w, height: size.h }), (c.style.width = `${(size.w * k) / dpr}px`), (c.style.height = `${(size.h * k) / dpr}px`);
    return true;
  };
  const painted = (n: number): ImageData => {
    const had = kept.get(n);
    if (had) return had;
    const p = new Plate(size.w, size.h, 0xff100a0c);
    if (n > 0 && s.turns[n].over) p.px.set(new Uint32Array(painted(n - 1).data.buffer));
    (n < 0 ? s.before! : s.turns[n]).paint(p, lang);
    const made = new ImageData(new Uint8ClampedArray(p.px.buffer as ArrayBuffer), size.w, size.h);
    kept.set(n, made);
    return made;
  };

  /** How many turns he has made; the picture is what is left when whole rounds are taken off. -1 is the one before the first. */
  const count = s.turns.length;
  let turned = 0;
  let quiet = false;
  let standing = false;
  let pressed = false;
  let timer = 0;
  let ahead = 0;
  const at = () => (quiet ? -1 : ((turned % count) + count) % count);

  const draw = () => {
    const n = at();
    picture.getContext("2d")!.putImageData(painted(n), 0, 0);
    const text = (n < 0 ? s.before! : s.turns[n]).heard[lang];
    if (heard.textContent !== text) heard.textContent = text;
    snow(true);
    clearTimeout(ahead);
    ahead = window.setTimeout(next, 30);
  };
  /** Paints one that is not painted yet, the nearest first, and then waits a little before another: a press is never behind more than one. */
  const next = () => {
    const n = Math.max(0, at());
    for (let k = 0; k < count; k++) {
      const m = (n + k) % count;
      if (kept.has(m)) continue;
      painted(m);
      ahead = window.setTimeout(next, 30);
      return;
    }
  };

  // The snow in front: a few flakes, falling slowly, twelve pictures a second at the most. With reduced motion they hang where they are.
  const fall = flakes?.getContext("2d") ?? null;
  let since = 0;
  const snow = (now: boolean) => {
    if (!fall || !s.snow) return;
    const t = still ? 0 : (performance.now() - born) / 1000;
    if (!now && t - since < 1 / 12) return;
    since = t;
    const where = s.snow({ w: size.w, h: size.h } as Plate, at());
    fall.clearRect(0, 0, size.w, size.h);
    fall.save();
    fall.beginPath();
    fall.rect(where.x, where.y, where.w, where.h);
    fall.clip();
    const many = Math.round((size.w * size.h) / 4200);
    for (let k = 0; k < many; k++) {
      const near = rnd(k, 201);
      const speed = 9 + near * 20;
      const y = (rnd(k, 202) * (size.h + 20) + t * speed) % (size.h + 20);
      const x = (rnd(k, 203) * size.w + Math.sin(t * (0.3 + near * 0.4) + k) * (3 + near * 6) - t * 2 + size.w * 40) % size.w;
      const big = near > 0.82 ? 3 : near > 0.4 ? 2 : 1;
      fall.fillStyle = near > 0.7 ? "#dfe6f6" : near > 0.4 ? "#a9b8d8" : "#6c7aa4";
      fall.fillRect(Math.round(x), Math.round(y) - 10, big, big);
    }
    fall.restore();
  };
  const born = performance.now();

  const opens = () => {
    clearTimeout(timer);
    pressed = false;
    if (!s.before || at() !== 0) {
      quiet = standing = false;
      return;
    }
    quiet = standing = true;
    timer = window.setTimeout(() => {
      quiet = false;
      draw();
      timer = window.setTimeout(() => {
        standing = false;
        if (pressed) on();
      }, STANDS);
    }, QUIETS[params.get("quiet") ?? ""] ?? QUIET);
  };
  const on = () => {
    if (standing) {
      pressed = true;
      return;
    }
    // Each turn is an entry of its own, so Back turns back.
    history.replaceState({ ...history.state, turned }, "");
    turned++;
    history.pushState({ turned }, "");
    opens();
    draw();
  };
  window.addEventListener("popstate", (e) => {
    clearTimeout(timer);
    quiet = standing = pressed = false;
    turned = Number((e.state as { turned?: number } | null)?.turned) || 0;
    draw();
  });

  button.addEventListener("click", on);
  // The game under it hears none of it: no key, no finger, and so no sound wakes.
  for (const type of ["pointerdown", "pointerup", "pointermove", "touchstart", "touchend", "mousedown", "mouseup", "click", "contextmenu"]) root.addEventListener(type, (e) => e.stopPropagation());
  root.addEventListener("contextmenu", (e) => e.preventDefault());
  for (const type of ["keydown", "keyup"] as const)
    window.addEventListener(
      type,
      (e) => {
        // Before anything else is asked of it: any key at all wakes the game's sound.
        e.stopImmediatePropagation();
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (!JUMPS.includes(e.code)) return;
        e.preventDefault();
        if (type === "keydown" && !e.repeat) on();
      },
      true
    );

  const beneath = [...document.body.children].filter((e): e is HTMLElement => e instanceof HTMLElement);
  document.body.appendChild(root);
  for (const e of beneath) e.inert = true;
  button.focus({ preventScroll: true });
  measure();
  // `&turn=N` opens it at its Nth picture, for looking at one of them; without it the scene begins at its beginning.
  const from = Number(params.get("turn"));
  if (from >= 1) turned = Math.min(count, Math.floor(from)) - 1;
  else opens();
  draw();
  if (fall && !still) {
    const loop = () => {
      snow(false);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
  }
  let settle = 0;
  window.addEventListener("resize", () => {
    clearTimeout(settle);
    settle = window.setTimeout(() => measure() && draw(), 60);
  });
  (window as unknown as { __page?: unknown }).__page = { at, painted: () => kept.size, size: () => size, time: (n: number) => (kept.delete(n), ((t) => (painted(n), performance.now() - t))(performance.now())) };
  return Promise.resolve();
}
