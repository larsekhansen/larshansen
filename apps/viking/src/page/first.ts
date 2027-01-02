import type { Voice } from "@larshansen/pixelkit/sfx";
import { CELS, ON, SKIP, createOpening, first, wants, type BeatId, type Cel, type Ground, type Sound } from "./opening";
import type { Job, Painted } from "./openpainter";
import type { Lang, Words } from "./said";

// The story's first page over everything (order 158, ADR 0160): for whoever comes here for the first time, and for whoever asks for it again. It is small and brings
// nothing of the game's with it, for it is fetched beside the game and is up while the game is still on its way. Its pictures are painted in a worker. Under it
// nothing has begun: the level takes its first step when the page goes. So nothing of it is in the level's rules, and the level does not know that it was here.

const KEYS = ["Space", "KeyZ", "KeyK", "ArrowUp", "KeyW", "Enter", "NumpadEnter", "ArrowRight", "KeyD"];
const FADES = 420;
const STORY = "viking.story";

/** What somebody is told who does not see it: what there is to see, and not what it means. */
export const HEARD: Readonly<Record<BeatId, Words>> = {
  board: { nb: "Natt over Oslo, høyt oppe. To ravner sitter på hver sin side av et brettspill med flaskekorker og småstein.", en: "Night over Oslo, from high up. Two ravens sit on either side of a board game with bottle caps and small stones." },
  lights: { nb: "Under dem slås det på neonlys, gate for gate. Den ene ser på lysene, og flytter kongen helt ut på kanten av brettet.", en: "Below them neon lights come on, street by street. One of them looks at the lights, and moves the king right out to the edge of the board." },
  says: { nb: "Den ene legger hodet på skakke mot lysene: «Følg med.»", en: "One of them tips its head at the lights: “Keep up.”" },
  dive: { nb: "Den stuper.", en: "It dives." },
  morning: { nb: "Morgen. Den andre sitter alene ved brettet.", en: "Morning. The other one sits alone by the board." }
};
/** What is heard: tubes that come on one after the other, brass on wood, a bird who is glad, and wings. (He speaks as he does later: `ANSWER` and `WINGS` in `raven/voices.ts`, which are the raven's file's.) */
export const SOUNDS: Readonly<Record<Sound, readonly Voice[]>> = {
  jump: [["n", 3200, 2600, 0.03, 0.016], ["t", "square", 100, 100, 0.05, 0.006], ["n", 3000, 2600, 0.05, 0.014, 0.09], ["t", "square", 100, 100, 0.3, 0.005, 0.1]],
  street: [["n", 2600, 2000, 0.03, 0.02], ["n", 2900, 2500, 0.05, 0.02, 0.07], ["t", "square", 100, 100, 0.5, 0.007, 0.08], ["t", "sawtooth", 200, 200, 0.4, 0.004, 0.08]],
  near: [["n", 2400, 1800, 0.04, 0.032], ["n", 2800, 2300, 0.06, 0.03, 0.06], ["t", "square", 100, 100, 0.8, 0.01, 0.08], ["t", "sawtooth", 200, 202, 0.7, 0.006, 0.08]],
  king: [["t", "triangle", 1560, 1180, 0.035, 0.05], ["n", 3000, 1800, 0.02, 0.026], ["t", "triangle", 1180, 980, 0.05, 0.02, 0.03]],
  says: [
    ["t", "triangle", 392, 523, 0.09, 0.05], ["t", "sawtooth", 784, 1046, 0.08, 0.012], ["n", 2200, 2600, 0.1, 0.02],
    ["t", "triangle", 587, 494, 0.1, 0.055, 0.13], ["t", "sawtooth", 1175, 988, 0.09, 0.012, 0.13],
    ["t", "triangle", 523, 330, 0.34, 0.05, 0.25], ["t", "sawtooth", 1046, 660, 0.26, 0.011, 0.25], ["n", 2400, 1200, 0.42, 0.026, 0.2]
  ],
  wings: [["n", 700, 260, 0.09, 0.05], ["n", 1500, 500, 0.05, 0.018, 0.015], ["n", 640, 240, 0.09, 0.036, 0.16], ["n", 560, 220, 0.09, 0.022, 0.31], ["n", 480, 200, 0.08, 0.012, 0.46]],
  day: [["n", 240, 620, 1.1, 0.02], ["n", 700, 300, 1.1, 0.014, 0.8]]
};

export interface Telling {
  lang: Lang;
  calm: boolean;
  /** The game did not wait for it. */
  late(): boolean;
  sound(v: readonly Voice[]): void;
  /** Nothing is kept of it: an address to look at it by. */
  shows?: boolean;
}
export interface Page {
  /** It has begun to go: what is under it may begin. True, if it is morning; null, if he has gone somewhere else from it (Back), and has not been told. */
  readonly gone: Promise<boolean | null>;
}

/** The page, as soon as its first picture is up; null where it is not to be. */
export function tells(o: Telling): Promise<Page | null> {
  const { lang, calm } = o;
  // Where nothing can be kept it would come every time, and he has been here before.
  if (!o.shows)
    try {
      localStorage.setItem("viking.probe", "1");
      localStorage.removeItem("viking.probe");
    } catch {
      return Promise.resolve(null);
    }

  const root = document.createElement("section");
  // (The way in's buttons and their places: `.wayin` in `styles.css`, which is there before any of this.)
  root.className = "wayin";
  root.style.cssText = "position:fixed;inset:0;z-index:60;padding:0;background:#070b1c;overflow:hidden;touch-action:manipulation;user-select:none;-webkit-user-select:none";
  root.lang = lang;
  root.tabIndex = -1;
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", "Vikingfjorden");
  const heard = root.appendChild(document.createElement("p"));
  heard.className = "sr-only";
  heard.setAttribute("role", "status");
  const [under, over] = [0, 1].map(() => {
    const c = root.appendChild(document.createElement("canvas"));
    c.setAttribute("aria-hidden", "true");
    c.style.cssText = "position:absolute;left:0;top:0;right:auto;bottom:auto;image-rendering:pixelated";
    return c;
  });
  const button = (cls: string, text: string) => {
    const b = root.appendChild(document.createElement("button"));
    b.type = "button";
    b.className = cls;
    b.ariaLabel = text;
    b.textContent = text;
    return b;
  };
  const on = button("on", ON[lang]);
  const skip = button("skip", SKIP[lang]);
  on.style.bottom = "max(14px,env(safe-area-inset-bottom))";
  // The one that goes on is the card's main one, and the one that passes it all its other.
  skip.style.cssText = "background:var(--plate);color:var(--cream);box-shadow:inset 1px 1px 0 var(--board-lit),inset -1px -1px 0 var(--board-shade)";
  const buttons = { on, skip };

  const play = createOpening(calm);
  let size = { w: 0, h: 0, k: 1, dpr: 1 };
  const grounds = new Map<Ground, Extract<Painted, { is: "ground" }>>();
  const cels = new Map<Cel, { as: HTMLCanvasElement; x: number; y: number }>();
  let worker: Worker | null = null;
  let by = 0;
  let open = false;
  let going = false;
  let done: (morning: boolean | null) => void = () => undefined;
  const gone = new Promise<boolean | null>((r) => (done = r));
  let up: (p: Page | null) => void = () => undefined;
  const shown = new Promise<Page | null>((r) => (up = r));

  // --- Painting ---
  const measured = () => {
    const [cw, ch, dpr] = [Math.max(1, root.clientWidth || innerWidth), Math.max(1, root.clientHeight || innerHeight), devicePixelRatio || 1];
    const k = Math.max(1, Math.round((Math.min(cw, ch) * dpr) / 360));
    return { w: Math.ceil((cw * dpr) / k), h: Math.ceil((ch * dpr) / k), k, dpr };
  };
  const there = (b: BeatId) => {
    const g = b === "board" ? "night" : b === "says" ? "near" : b === "morning" ? "morning" : "lights";
    return grounds.has(g) && (b === "board" ? first(b) : wants(b)).every((c) => cels.has(c));
  };
  const word = (p: Extract<Painted, { is: "word" }>) => {
    const c = document.createElement("canvas");
    (c.width = p.w), (c.height = p.h);
    c.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(p.px.buffer), p.w, p.h), 0, 0);
    const cell = Math.max(1, Math.round(2 * size.dpr)) / size.dpr;
    c.style.cssText = `display:block;margin:auto;width:${p.w * cell}px;height:${p.h * cell}px;image-rendering:pixelated`;
    buttons[p.n].replaceChildren(c);
    place();
  };
  const take = (p: Painted) => {
    if (p.is === "ground") grounds.set(p.of, p), laid.of === p.of && (laid.of = null);
    else if (p.is === "word") word(p);
    else {
      const as = document.createElement("canvas");
      (as.width = p.w), (as.height = p.h);
      as.getContext("2d")!.putImageData(new ImageData(new Uint8ClampedArray(p.px.buffer), p.w, p.h), 0, 0);
      cels.set(p.cel, { as, x: p.x, y: p.y });
      if (p.cel === CELS[CELS.length - 1]) stop();
    }
    if (!open && there("board")) begin();
  };
  const stop = () => {
    worker?.terminate();
    worker = null;
    by++;
  };
  /** No workers: a piece at a time, with room between for the game to get on. */
  const alone = (job: Job) => {
    const mine = ++by;
    void import("./openpainter").then(({ paintPage }) => {
      const pieces = paintPage(job);
      const one = () => {
        if (mine !== by) return;
        const p = pieces.next();
        if (p.done) return;
        take(p.value);
        setTimeout(one, open ? 30 : 0);
      };
      one();
    }, leave);
  };
  const paint = () => {
    stop();
    grounds.clear();
    letGo();
    laid = { of: null, n: 0 };
    size = measured();
    const mine = by;
    const job: Job = { w: size.w, h: size.h, lang };
    try {
      worker = new Worker(new URL("./openpainter.ts", import.meta.url), { type: "module" });
      worker.onmessage = (e: MessageEvent<Painted>) => mine === by && take(e.data);
      worker.onerror = () => mine === by && (stop(), alone(job));
      worker.postMessage(job);
    } catch {
      alone(job);
    }
  };
  /** A phone is slow to take canvases back by itself: made small first. */
  const letGo = () => {
    for (const { as } of cels.values()) as.width = as.height = 1;
    cels.clear();
  };

  // --- What is laid down ---
  /** The picture that lies there, and how far its pixels have come. */
  let laid: { of: Ground | null; n: number } = { of: null, n: 0 };
  let sheet: ImageData | null = null;
  let over0 = "";
  const draw = () => {
    const at = play.ground;
    if (!there(play.id)) return;
    const { w, h } = size;
    for (const c of [under, over]) {
      if (c.width !== w || c.height !== h) (c.width = w), (c.height = h), (over0 = ""), (laid.of = null);
      c.style.width = `${(w * size.k) / size.dpr}px`;
      c.style.height = `${(h * size.k) / size.dpr}px`;
    }
    const g = under.getContext("2d", { alpha: false })!;
    const own = grounds.get(at)!;
    const want = at === "lights" ? play.lit : at === "morning" ? play.dawn : 0;
    if (!sheet || sheet.width !== w || sheet.height !== h) (sheet = new ImageData(w, h)), (laid.of = null);
    const px = new Uint32Array(sheet.data.buffer);
    let [top, end] = [h, 0];
    if (laid.of !== at || laid.n > want) {
      // What was there before any of it came.
      px.set((own.order ? grounds.get(at === "lights" ? "night" : "lights")! : own).px);
      laid = { of: at, n: 0 };
      (top = 0), (end = h);
    }
    if (own.order && laid.n < want) {
      for (let i = laid.n ? own.upto![laid.n] : 0; i < own.upto![want]; i++) {
        const k = own.order[i];
        px[k] = own.px[k];
        const y = (k / w) | 0;
        if (y < top) top = y;
        if (y >= end) end = y + 1;
      }
      laid.n = want;
    }
    if (end > top) g.putImageData(sheet, 0, 0, 0, top, w, end - top);
    const now = play.cels.join();
    if (now === over0) return;
    over0 = now;
    const f = over.getContext("2d")!;
    f.clearRect(0, 0, w, h);
    for (const c of play.cels) {
      const p = cels.get(c);
      if (p) f.drawImage(p.as, p.x, p.y);
    }
  };
  /** The two of them side by side, down by the thumb: in the middle the board would be under it. */
  const place = () => void (on.style.right = `calc(max(16px,env(safe-area-inset-right)) + ${skip.offsetWidth + 10}px)`);
  const says = () => {
    const text = HEARD[play.id][lang];
    if (heard.textContent !== text) heard.textContent = text;
  };

  // --- Its clock ---
  let was = 0;
  let owed = 0;
  let pad = -1;
  const step = () => {
    const p = navigator.getGamepads?.().find((x) => x);
    const now = p ? (p.buttons[0]?.pressed || p.buttons[9]?.pressed ? 1 : 0) | (p.buttons[1]?.pressed || p.buttons[8]?.pressed ? 2 : 0) : 0;
    // (What he held as it came up he has to let go of first.)
    const fresh = pad < 0 ? 0 : now & ~pad;
    pad = now;
    if (fresh & 2) return leave();
    if (fresh & 1) press();
    if (going) return;
    turned(play.step(there));
    for (const s of play.sounds) o.sound(SOUNDS[s]);
  };
  const turned = (went: ReturnType<typeof play.press>) => {
    if (went === "over") return leave();
    if (went) says();
  };
  const press = () => void (!going && turned(play.press()));
  const frame = (t: number) => {
    if (going) return;
    // (A tab that was away comes back to where it was.)
    owed = Math.min(4, owed + (was ? ((t - was) * 60) / 1000 : 1));
    was = t;
    for (; owed >= 1 && !going; owed--) step();
    if (!going) draw();
    requestAnimationFrame(frame);
  };

  // --- What is under it hears nothing ---
  const down = new Set<string>();
  /** The sound begins in a press of his: the synth's own listener is told of it by a key of no name, as in the way in. */
  const wake = (e: Event) => e.isTrusted && dispatchEvent(new KeyboardEvent("keydown", { key: "Unidentified" }));
  const keys = (e: KeyboardEvent) => {
    if (e.key === "Unidentified") return;
    const was = down.has(e.code);
    if (e.type === "keydown") down.add(e.code);
    else down.delete(e.code);
    // It has gone: a key that is still down is not heard under it before it is let go.
    if (going) {
      if (was) e.stopImmediatePropagation(), e.type === "keydown" && e.preventDefault();
      if (!down.size) for (const t of ["keydown", "keyup"] as const) removeEventListener(t, keys, true);
      return;
    }
    e.stopImmediatePropagation();
    if (e.ctrlKey || e.metaKey || e.altKey || e.key === "Tab") return;
    if ((e.code === "Enter" || e.code === "Space") && e.target instanceof HTMLButtonElement && root.contains(e.target)) return;
    if (e.code !== "Escape" && !KEYS.includes(e.code)) return;
    e.preventDefault();
    if (e.type !== "keydown" || e.repeat) return;
    wake(e);
    if (e.code === "Escape") leave();
    else press();
  };
  root.addEventListener("click", (e) => {
    e.stopPropagation();
    wake(e);
    if (skip.contains(e.target as Node)) leave();
    else press();
  });
  for (const t of ["pointerdown", "pointerup", "pointermove", "touchstart", "touchend", "mousedown", "mouseup", "contextmenu"]) root.addEventListener(t, (e) => (e.stopPropagation(), t === "contextmenu" && e.preventDefault()), { passive: t !== "contextmenu" });
  let settle = 0;
  const resized = () => {
    clearTimeout(settle);
    settle = window.setTimeout(() => {
      const next = measured();
      if (!going && (next.w !== size.w || next.h !== size.h || next.k !== size.k)) paint();
    }, 80);
  };
  let beneath: HTMLElement[] = [];

  const begin = () => {
    if (o.late()) return stop(), up(null);
    open = true;
    document.body.appendChild(root);
    beneath = [...document.body.children].filter((e): e is HTMLElement => e instanceof HTMLElement && e !== root && !e.inert);
    for (const e of beneath) e.inert = true;
    for (const t of ["keydown", "keyup"] as const) addEventListener(t, keys, true);
    addEventListener("resize", resized);
    addEventListener("hashchange", away);
    root.focus({ preventScroll: true });
    place();
    says();
    draw();
    requestAnimationFrame(frame);
    up({ gone });
  };
  const away = () => leave(false);
  /** Turned past the last of them, or passed: told, either way. */
  const leave = (told = true) => {
    if (going) return;
    going = true;
    stop();
    if (!open) return up(null);
    if (told && !o.shows)
      try {
        const kept: unknown = JSON.parse(localStorage.getItem(STORY) ?? "[]");
        localStorage.setItem(STORY, JSON.stringify([...new Set([...(Array.isArray(kept) ? kept : []), "opening"])]));
      } catch {
        // for this visit only
      }
    removeEventListener("resize", resized);
    removeEventListener("hashchange", away);
    if (!down.size) for (const t of ["keydown", "keyup"] as const) removeEventListener(t, keys, true);
    for (const e of beneath) e.inert = false;
    root.style.pointerEvents = "none";
    root.style.transition = calm ? "" : `opacity ${FADES}ms linear`;
    root.style.opacity = "0";
    (document.activeElement as HTMLElement | null)?.blur?.();
    setTimeout(() => (root.remove(), letGo(), grounds.clear(), (under.width = over.width = 1)), calm ? 0 : FADES);
    done(told ? play.id === "morning" : null);
  };
  // For the tools, which step it themselves.
  Object.assign(root, { first: { play, there, step, draw, press, leave, open: () => open } });
  paint();
  return shown;
}
