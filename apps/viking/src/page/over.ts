import { drawMark } from "../raven/mark";
import { TURN } from "./heard";
import type { Pages } from "./pages";
import type { Job, Painted } from "./painter";
import type { Homeward, Went } from "./homeward";
import type { Lang } from "./said";
import { snowfall } from "./snow";
import { createTurning } from "./turning";

// The page over the level (order 153, ADR 0144): the same pictures as `?debug&page=ekeberg` (`show.ts`), come to at a run and left by the last of them. Its
// pictures are painted in a worker while he plays, for the screen as it is, and laid down whole. While it is up nothing under it hears a key or a finger. Each
// turn is an entry in the history, made while his finger is down, so Back turns back; when the page goes, so do they, and his own Back is what it was.
// Which pictures is the scene's (`pages.ts`): Ekeberg's, or since order 154 the talk in the lane, which begins with nobody speaking and can be walked away from.

/** The keys that turn it: those he jumps with, and those that press a button (`packages/pixelkit/src/input.ts`). */
const TURNS = ["Space", "KeyZ", "KeyK", "ArrowUp", "KeyW", "Enter", "NumpadEnter"];
const SWALLOWS = ["pointerdown", "pointerup", "pointermove", "touchstart", "touchend", "mousedown", "mouseup", "click", "contextmenu"];
/** Steps the page has gone before the level is his again: a press too many was meant for the page. It is seen through the page for as long again (`FADES`, in milliseconds). */
const LEAVES = 16;
const FADES = 420;
/** One that is played comes up as slowly as that, out of a level where nothing happens any more. */
const COMES = 700;
const WAYS: Record<string, "left" | "right"> = { ArrowLeft: "left", KeyA: "left", ArrowRight: "right", KeyD: "right" };

export interface Over {
  /** Its first picture is painted, for the screen as it is. */
  readonly ready: boolean;
  readonly open: boolean;
  /** The picture that is up, by its number; -1 before anybody speaks. */
  readonly at: number;
  /** Asked now and then before it opens: painted, and painted again when the screen or the language is another. */
  look(): void;
  begin(): void;
  /** A game pad's button. */
  press(): void;
  /** One held step; false when the level is his again. */
  step(): boolean;
  /** Which way he is held when it is: by a key he has pressed since the page went, or by a game pad. (What he held before that he has to let go of first; a thumb on the glass tells of itself.) */
  held(): { left: boolean; right: boolean };
  /** The one that is played (order 157): what it is at; null for one that is only turned. */
  readonly home?: Homeward | null;
  /** Away, for another level: at once, and nothing more is painted. */
  leave(): void;
}

export function createOver(o: { lang(): Lang; calm(): boolean; of: Pages; /** Another picture has come up. */ turned(n: number): void; closing(): void; /** The page is out of sight (true), or back. */ hidden(on: boolean): void }): Over {
  const root = document.createElement("section");
  root.style.cssText = "position:fixed;inset:0;z-index:60;background:#0c0a10;overflow:hidden;touch-action:manipulation;box-sizing:border-box;padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)";
  const button = root.appendChild(document.createElement("button"));
  button.type = "button";
  button.style.cssText = "display:block;position:relative;width:100%;height:100%;margin:0;padding:0;border:0;background:none;overflow:hidden;outline:none;cursor:default;-webkit-tap-highlight-color:transparent;user-select:none";
  const picture = button.appendChild(document.createElement("canvas"));
  picture.setAttribute("aria-hidden", "true");
  picture.style.cssText = "position:absolute;left:0;top:0;image-rendering:pixelated";
  // The snow in front of it, where there is any.
  const flakes = o.of.snow ? button.appendChild(picture.cloneNode() as HTMLCanvasElement) : null;
  // Before the button, so it is read first and the button after it.
  const heard = root.insertBefore(document.createElement("p"), button);
  heard.setAttribute("role", "status");
  heard.style.cssText = "position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap";

  const turning = createTurning(o.of.ids.length, o.of.opens);
  /** Since order 157 a page may be played: then the pictures, their order and the button are `playing.ts`'s. */
  const played = o.of.plays?.({ root, picture, lang: o.lang, calm: o.calm, press: () => on() }) ?? null;
  const at = () => played?.home.at ?? turning.at;
  const kept = new Map<number, ImageData>();
  let key = "";
  let size = { w: 0, h: 0, k: 1, dpr: 1 };
  let worker: Worker | null = null;
  let by = 0;
  let open = false;
  /** Held steps left of its going. */
  let goes = -1;
  /** Its entries in the history now. */
  let deep = 0;
  let beneath: HTMLElement[] = [];
  /** The small mark is on the first picture: a press turns it. */
  let marked = false;

  /** The screen as the page will have it: measured in its own box, out of sight. */
  const measured = () => {
    const there = root.isConnected;
    if (!there) (root.style.visibility = "hidden"), (root.style.pointerEvents = "none"), document.body.appendChild(root);
    const [cw, ch, dpr] = [Math.max(1, button.clientWidth), Math.max(1, button.clientHeight), window.devicePixelRatio || 1];
    if (!there) root.remove(), (root.style.visibility = root.style.pointerEvents = "");
    // A pixel of the picture is a whole number of the screen's own, about three to a phone's.
    const k = Math.max(1, Math.round((Math.min(cw, ch) * dpr) / 360));
    return { w: Math.ceil((cw * dpr) / k), h: Math.ceil((ch * dpr) / k), k, dpr };
  };
  const stop = () => {
    worker?.terminate();
    worker = null;
    by++;
  };
  const whole = () => played?.whole ?? kept.size === o.of.ids.length + (o.of.opens ? 1 : 0);
  const take = (p: Painted) => {
    if (played) return played.take(p), open && played.draw(), void (whole() && stop());
    kept.set(p.n, new ImageData(p.px, size.w, size.h));
    if (open && p.n === turning.at) draw();
    if (whole()) stop();
  };
  const alone = (job: Job, mine: number) =>
    void o.of.alone().then(({ paintPage }) => {
      const pieces = paintPage(job);
      const one = () => {
        if (mine !== by) return;
        const p = pieces.next();
        if (p.done) return;
        take(p.value);
        setTimeout(one, 400);
      };
      one();
    }, () => undefined);
  const paint = () => {
    stop();
    kept.clear();
    played?.empty(size);
    const mine = by;
    const job: Job = { w: size.w, h: size.h, lang: o.lang() };
    try {
      worker = o.of.worker();
      worker.onmessage = (e: MessageEvent<Painted>) => mine === by && take(e.data);
      worker.onerror = () => mine === by && (stop(), alone(job, by));
      worker.postMessage(job);
    } catch {
      alone(job, by);
    }
  };
  const look = () => {
    const next = measured();
    const k = `${next.w} ${next.h} ${next.k} ${o.lang()}`;
    if (k === key) return;
    key = k;
    size = next;
    paint();
  };

  const draw = () => {
    const n = at();
    const lang = o.lang();
    const image = kept.get(n);
    played?.draw();
    if (image) {
      for (const c of flakes ? [picture, flakes] : [picture]) {
        if (c.width !== size.w || c.height !== size.h) (c.width = size.w), (c.height = size.h);
        c.style.width = `${(size.w * size.k) / size.dpr}px`;
        c.style.height = `${(size.h * size.k) / size.dpr}px`;
      }
      const g = picture.getContext("2d")!;
      g.putImageData(image, 0, 0);
      if (marked) mark(g);
      snows();
    }
    const text = o.of.heard(n)[lang];
    if (heard.textContent !== text) heard.textContent = text;
  };
  /** The talk's own mark, down in the picture's corner, where the boards are dark. */
  const mark = (g: CanvasRenderingContext2D) => {
    const u = Math.max(1, Math.round(Math.min(size.w, size.h) / 150));
    drawMark(g, size.w - 10 * u, size.h - 9 * u, u);
  };
  /** Held steps it has been up: the snow goes by them, twelve pictures a second. */
  let held = 0;
  const snows = () => flakes && snowfall(flakes.getContext("2d")!, size, o.of.snow!(size, turning.at), o.calm() ? 0 : held / 60);
  const on = () => {
    if (open && goes < 0) played ? went(played.home.press()) : did(turning.press(performance.now()));
  };
  /** The one that is played has gone on: by a press, and then it is one more to go back over; or by itself, and then it is the same one. */
  const went = (how: Went) => {
    if (how === "over") return close();
    if (how !== "turned" && how !== "itself") return;
    if (how === "turned") deep++, history.pushState({ picture: at(), deep }, "");
    else history.replaceState({ picture: at(), deep }, "");
    draw();
    o.turned(at());
  };
  const did = (what: ReturnType<typeof turning.step>) => {
    if (what === "over") return close();
    if (what === "speaks") return draw(), o.turned(turning.at);
    if (what !== "turned") return;
    history.pushState({ picture: turning.at }, "");
    deep++;
    marked = false;
    draw();
    o.turned(turning.at);
  };
  /** Whether the pad's stick has been let go since it came up: a way held as he came is not one pressed anew. */
  let free = false;
  const walked = () => {
    if (!o.of.walks) return;
    const way = ways();
    if (!(way.left || way.right)) free = true;
    else if (free && turning.may) close();
    else free = false;
  };
  const back = (e: PopStateEvent) => {
    if (played) {
      const was = e.state as { picture?: number; deep?: number } | null;
      deep = was?.deep ?? 0;
      // What he has called he has called: behind that, and behind the first picture, there is nothing to go back to, and the page stays as it is.
      if (played.home.back(was?.picture ?? 0) !== was?.picture) history.pushState({ picture: at(), deep: ++deep }, "");
      draw();
      return o.turned(at());
    }
    const to = (e.state as { picture?: number } | null)?.picture;
    turning.back(to ?? null);
    deep = (to ?? -1) + 1;
    // Behind the first picture there is the level: the page is still up, and stays till it is turned or left.
    if (!deep) history.pushState({ picture: 0 }, ""), (deep = 1);
    draw();
    o.turned(turning.at);
  };

  // --- What is under it hears nothing ---
  /** Keys that are down: one still held when the page goes is not heard until it is let go. */
  const down = new Set<string>();
  /** And those he has pressed since it began to go: he sees the level, and is on his way. */
  const fresh = new Set<string>();
  const keys = (e: KeyboardEvent) => {
    if (!open) {
      // The page is gone; a key held through it goes on repeating.
      if (e.type === "keyup") down.delete(e.code), fresh.delete(e.code);
      else if (down.has(e.code) && !fresh.has(e.code) && e.repeat) e.preventDefault(), e.stopImmediatePropagation();
      if (!down.size) listen(false, "keys");
      return;
    }
    if (e.type === "keydown") down.add(e.code), goes >= 0 && !e.repeat && fresh.add(e.code);
    else down.delete(e.code), fresh.delete(e.code);
    // Before anything else is asked of it.
    e.stopImmediatePropagation();
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.code === "Escape") return e.preventDefault(), void (e.type === "keydown" && !e.repeat && goes < 0 && close());
    // Somebody who wants on: he goes, in that step.
    if (o.of.walks && WAYS[e.code] && goes < 0) {
      e.preventDefault();
      if (e.type === "keydown" && !e.repeat && turning.may) fresh.add(e.code), close();
      return;
    }
    if (!TURNS.includes(e.code)) return;
    e.preventDefault();
    if (e.type === "keydown" && !e.repeat) on();
  };
  /** Out of sight and back: the game's own pause would wait for him under the page. */
  const sight = (e: Event) => {
    e.stopImmediatePropagation();
    if (e.type === "visibilitychange") o.hidden(document.hidden);
  };
  let settle = 0;
  const resized = () => {
    clearTimeout(settle);
    settle = window.setTimeout(() => open && look(), 60);
  };
  /** A tap too many, while the page goes, was for the page: what is under it has only his buttons till it is his again. (He walked to where it fell.) */
  let many = false;
  const extra = (e: Event) => {
    if (e.type === "pointerdown") many = goes >= 0 && !(e.target as Element | null)?.closest?.("#pad, button");
    if (many) e.stopImmediatePropagation(), e.cancelable && e.preventDefault();
  };
  const listen = (yes: boolean, what: "keys" | "rest") => {
    const f = yes ? window.addEventListener : window.removeEventListener;
    if (what === "keys") for (const t of ["keydown", "keyup"] as const) f.call(window, t, keys as EventListener, true);
    else {
      for (const t of ["blur", "visibilitychange"]) f.call(window, t, sight, true);
      f.call(window, "popstate", back as EventListener);
      f.call(window, "resize", resized);
      if (yes) many = false;
      for (const t of ["pointerdown", "pointerup", "touchstart", "touchend", "mousedown", "mouseup", "click"]) f.call(window, t, extra, { capture: true, passive: false });
    }
  };
  button.addEventListener("click", on);
  for (const type of SWALLOWS) root.addEventListener(type, (e) => e.stopPropagation());
  root.addEventListener("contextmenu", (e) => e.preventDefault());

  const close = () => {
    goes = LEAVES;
    // His Back is what it was: the page's own entries are gone back over. (What is ahead of him then is only the page's, and leads nowhere.)
    window.removeEventListener("popstate", back);
    if (deep) history.go(-deep);
    deep = 0;
    root.style.transition = o.calm() ? "" : `opacity ${FADES}ms linear`;
    root.style.opacity = "0";
    // What is under it is touched again from now on; and is not heard before the page has gone (`wait` in `raven/once.ts`).
    root.style.pointerEvents = "none";
    under(true);
    (document.activeElement as HTMLElement | null)?.blur?.();
    o.closing();
  };
  /** Everything under the page: there again, or neither read, reached nor touched. */
  const under = (there: boolean) => {
    if (!there) beneath = [...document.body.children].filter((e): e is HTMLElement => e instanceof HTMLElement && e !== root && !e.inert);
    for (const e of beneath) e.inert = !there;
    if (there) beneath = [];
  };
  let fades = 0;
  const away = () => {
    clearTimeout(fades);
    root.remove();
    root.style.opacity = root.style.transition = root.style.pointerEvents = "";
  };
  const gone = () => {
    open = false;
    goes = -1;
    // He is running again: what he did not stay for is not painted.
    if (!whole()) stop(), (key = "");
    listen(false, "rest");
    if (!down.size) listen(false, "keys");
    clearTimeout(settle);
    under(true);
    fades = window.setTimeout(away, FADES);
  };
  /** Which way he holds: a key pressed since the page began to go, or a game pad. */
  const ways = () => {
    const pad = navigator.getGamepads?.().find((p) => p?.connected);
    const by = (way: "left" | "right", axis: number, n: number) => [...fresh].some((c) => WAYS[c] === way) || axis > 0.35 || !!pad?.buttons[n]?.pressed;
    return { left: by("left", -(pad?.axes[0] ?? 0), 14), right: by("right", pad?.axes[0] ?? 0, 15) };
  };
  return {
    get ready() {
      return played?.ready ?? kept.has(o.of.opens ? -1 : 0);
    },
    get open() {
      return open;
    },
    get at() {
      return at();
    },
    get home() {
      return played?.home ?? null;
    },
    look: () => void (!open && look()),
    begin() {
      if (open) return;
      away();
      open = true;
      goes = -1;
      marked = free = false;
      held = 0;
      const lang = o.lang();
      root.setAttribute("aria-label", o.of.title[lang]);
      root.lang = lang;
      button.setAttribute("aria-label", TURN[lang]);
      document.body.appendChild(root);
      under(false);
      button.focus({ preventScroll: true });
      down.clear();
      fresh.clear();
      listen(true, "keys");
      listen(true, "rest");
      history.pushState({ picture: 0, deep: 1 }, "");
      deep = 1;
      turning.begin(performance.now());
      played?.begin();
      if (played && !o.calm()) root.animate?.([{ opacity: 0 }, { opacity: 1 }], { duration: COMES, easing: "linear" });
      look();
      draw();
      o.turned(at());
    },
    press: on,
    step() {
      if (played && open && goes < 0) went(played.home.step(played.there)), played.step();
      if (!played && open && goes < 0) did(turning.step()), walked();
      if (!played && open && goes < 0 && turning.tells() !== marked) (marked = !marked), draw();
      if (open && ++held % 5 === 0 && !o.calm()) snows();
      if (open && goes >= 0 && --goes < 0) gone();
      return open;
    },
    held: ways,
    leave() {
      if (open) gone();
      away();
      stop();
      kept.clear();
      played?.clear();
      key = "";
    }
  };
}
