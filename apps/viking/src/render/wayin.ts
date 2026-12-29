import { PLAYER } from "@larshansen/pixelkit/config";
import { R, ctx, mix, target as setTarget, view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { fontPx } from "@larshansen/pixelkit/text";
import type { StoryWords } from "../game/story";
import { paint as paintFrame, type Frame } from "../alive/frames";
import { HIM, dressed } from "../alive/him";
import { PIGEON, RAT } from "../alive/foes";
import { glamFrame } from "../alive/glamour";
import { FLAMINGO, POSTER, mirrorBall } from "../alive/invasion";
import { CREAM, DIM, cellOf, letterEl, lettered, lineStamp, titleCellOf } from "./lettering";
import { ROWS, width } from "./letters";
import { Shelf, letGo } from "../alive/shelf";

// The way in (order 108, ADR 0090): the story told in the game's own hand. Until order 108 the first time he came to the line map
// a web dialog of four paragraphs stood over it (order 27's `openingCard`); now the story's words come a beat at a time, in the
// game's letters, each over a picture arranged from what the game already draws, at its own pixel scale:
//
//   0  the title                over Oslo at night: the line map's skylines of its first places, its windows lit
//   1  the Peace Prize line     Rådhuset lit among them (the man who paid is never drawn, ADR 0050)
//   2  the line about Loki      his poster on its stand (`alive/invasion.ts`): before the encore he is seen no nearer (ADR 0052)
//   3  the line about the glamour  the same skylines in neon, the glamour falling on them, mirror balls, two Invaders in shades
//   4  the viking line          him on the quay with his T-bane card (the card is the one thing drawn new), and "To the line"
//
// A press goes on (a key, a tap, a click, a game pad's A); left alone each beat stands a few seconds and goes on by itself; Esc, the
// pad's B and the Skip button pass it at once. The last beat fades over the map with him in it, and the map's view starts on him close
// and eases to its own framing as he takes control (`ease`: the page's canvases scaled about him, the map's camera untouched). The map's
// plate and the line's first hint wait for it, as they waited for the card (`plated` in `main.ts`: while the element is connected).
// Its clock is the page's steps (`step`, from feel's `step`), so a stepped page pictures any moment of it (`?debug&untold&beat=N`).
// Every word is the story's own (`game/story.ts`): only the skip's label is new, in both languages (`SKIP`).

/** The skip's label, the one new word: as short as the game's other buttons. */
export const SKIP = { en: "Skip", nb: "Hopp over" } as const;

/** Steps a beat stands when left alone: a moment for the picture, then a reading pace of about four words a second. */
export const standFor = (words: number) => 100 + 12 * words;
/** Steps a beat takes to come up (its picture and its words fade in from the dark; with reduced motion they are there at once). */
export const FADE = 10;
/** Steps a press is not taken for once a beat has come (a double tap does not pass two beats). */
export const GRACE = 6;
/** Steps the last beat takes to fade over the map. */
export const OUT = 24;
/** Steps the view takes to ease from close on him to the map's own framing, his keys his own from the first. */
export const EASE = 60;
/** How tall he stands as the view starts on him, CSS pixels (clamped to between `CLOSE.least` and `CLOSE.most` times his size). */
export const CLOSE = { css: 64, least: 1.25, most: 3 };

/** The picture's band: its height in art pixels and the row of the quay (the skylines stand on it). */
export const BAND = { h: 72, ground: 66 };
/** The night the pictures stand in: the line map's own after dark, its sky's top and low, the quay and its edge, the stars. */
const NIGHT = { top: "#0a0e24", low: "#232c58", ground: "#10142a", edge: "#2e3760", star: "#aab4dc", shade: "#141a38" };
/** The windows lit: a calm evening's, Rådhuset's for the prize, and the glamour's. */
const LIT = { calm: "#f2c46a", prize: "#ffe3a0", neon: [ENEMY.hotPink, "#5ad8ff"] };
/** The T-bane card in his hand (new, order 108): the line's blue over a pale card, 3 x 2 pixels. */
const CARD = { blue: "#2f6fd6", pale: "#e8e6dc" };

type Mode = "calm" | "dim" | "prize" | "neon";
/** The line map's skylines (`levels/kartArt.ts`), fetched with it: the map is up whenever the way in is. */
type Kart = typeof import("../levels/kartArt");
let kart: Kart | null = null;

export interface WayIn {
  /** The element over the stage: the page holds the map's plate back while it is connected. */
  root: HTMLElement;
  step(): void;
  draw(): void;
  /** Where he is on the screen (CSS pixels, his middle), each frame. */
  him(x: number, y: number): void;
}

let now: WayIn | null = null;
/** The way in while it is up. */
export const wayIn = () => now;

/** A hash of two numbers to [0, 1): which windows are lit and where a star stands, the same every time. */
const hash = (a: number, b: number) => {
  const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

/** A skyline of the line map's in a light of the way in's, painted once a size (76 x 56) and copied. */
const skies = new Shelf<string, HTMLCanvasElement>(letGo);
function skyline(i: number, mode: Mode): HTMLCanvasElement | null {
  if (!kart) return null;
  const key = `${i}|${mode}`;
  const had = skies.get(key);
  if (had) return had;
  const { SKY_W: w, SKY_H: h } = kart;
  const { a, panes } = kart.skyPixels(i);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d")!;
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? null : a[y * w + x]);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const p = at(x, y);
      if (!p) continue;
      // In neon the glamour outlines each place: its top edge hot pink, its sides the Invaders' blue, its body a violet night.
      g.fillStyle =
        mode === "neon" ? (!at(x, y - 1) ? ENEMY.hotPink : !at(x - 1, y) || !at(x + 1, y) ? ENEMY.blue : "#24133e") : mix(p, NIGHT.shade, mode === "prize" ? 0.3 : mode === "calm" ? 0.5 : 0.72);
      g.fillRect(x, y, 1, 1);
    }
  // About half the windows lit, the same ones every night, as the map's are; all of them in Rådhuset for the prize.
  panes.forEach((p, n) => {
    const on = mode === "prize" || hash(i, n) < (mode === "dim" ? 0.25 : 0.5);
    if (!on) return;
    g.fillStyle = mode === "neon" ? LIT.neon[n % 2] : mode === "prize" ? LIT.prize : LIT.calm;
    g.fillRect(p.dx + w / 2, h - p.to, p.w, p.to - p.from + 1);
  });
  skies.set(key, c);
  return c;
}

/** Where each place's skyline stands from the band's middle (art pixels): Rådhuset in the middle, the Opera and the fortress either side. */
const PLACES: [number, number][] = [
  [2, 0],
  [1, -66],
  [0, 66],
  [4, -132],
  [3, 132]
];

/** Draws a frame of the game's at (x, y) in the band (art pixels), facing right. */
const put = (f: Frame | null, x: number, y: number) => f && paintFrame(f, Math.round(x), Math.round(y), 1, f.x1);

/** The picture of a beat: the band, `w` art pixels across, at step `t` of the beat. Drawn into the band's own canvas. */
function picture(beat: number, w: number, t: number) {
  const g = ctx();
  const gy = BAND.ground;
  // The sky: the map's night, from its top to its low over the quay, a row of art pixels at a time.
  for (let y = 0; y < gy; y++) R(0, y, w, 1, mix(NIGHT.top, NIGHT.low, y / gy));
  const still = view.reduced;
  for (let n = 0; n < Math.round(w / 7); n++) {
    const x = Math.floor(hash(n, 7) * w);
    const y = Math.floor(hash(n, 13) * (gy - 30));
    // A star now and then dims for a moment (not with reduced motion).
    if (!still && hash(n, Math.floor(t / 40)) < 0.08) continue;
    R(x, y, 1, 1, NIGHT.star);
  }
  const mid = Math.round(w / 2);
  const mode = (i: number): Mode => (beat === 0 ? "calm" : beat === 1 ? (i === 2 ? "prize" : "dim") : beat === 2 ? "dim" : "neon");
  for (const [i, dx] of PLACES) {
    const s = skyline(i, mode(i));
    const x = mid + dx - 38;
    if (s && x + 76 > 0 && x < w) g.drawImage(s, x, gy - 56);
  }
  R(0, gy, w, BAND.h - gy, NIGHT.ground);
  R(0, gy, w, 1, NIGHT.edge);
  if (beat === 2) {
    // Loki's poster, the Invaders' front man as the town has seen him: a magenta pool of light on the quay under it, and his pay
    // falling to him in gold, a coin at a time (still, with reduced motion).
    for (let k = 0; k < 3; k++) R(mid - 12 + k * 2, gy + 1 + k, 24 - k * 4, 1, mix(NIGHT.ground, ENEMY.magenta, 0.35 - k * 0.1));
    put(POSTER, mid - 8, gy - 21);
    for (let k = 0; k < 4; k++) {
      const y = still ? 6 + k * 9 : ((t * 0.6 + k * 11) % 40) + 2;
      R(mid + 14 + (k % 2) * 3, Math.round(y), 2, 2, "#f2c14e");
    }
  }
  if (beat === 3) {
    // The glamour falling on Oslo in neon: drops of the Invaders' two colours, mirror balls over the places, two of them in shades.
    for (let n = 0; n < Math.round(w / 5); n++) {
      const x = Math.floor(hash(n, 3) * w);
      const y = Math.floor((hash(n, 5) * gy + (still ? 0 : t * (0.8 + hash(n, 9)))) % gy);
      R(x, y, 1, 2, n % 2 ? ENEMY.hotPink : "#5ad8ff");
    }
    const far = Math.min(66, Math.round(w / 2) - 12);
    mirrorBall(mid - far, 9, t, 4);
    mirrorBall(mid + far, 13, t + 5, 8);
    put(FLAMINGO, mid - Math.min(48, far - 4), gy - 14);
    put(glamFrame(RAT.idle[0]), mid - 30, gy - RAT.h);
    put(glamFrame(PIGEON.idle[0]), mid + 22, gy - PIGEON.h);
  }
  if (beat === 4) {
    // The viking with his T-bane card, in a pool of the quay's lamp light, the glamour behind him.
    g.globalAlpha = 0.45;
    R(0, 0, w, gy, NIGHT.top);
    g.globalAlpha = 1;
    for (let k = 0; k < 3; k++) R(mid - 14 + k * 3, gy + 1 + k, 28 - k * 6, 1, mix(NIGHT.ground, "#ffe2a0", 0.3 - k * 0.08));
    const f = dressed(HIM.stand, "day", false);
    const x = mid - Math.round(f.x1 / 2);
    const y = gy - f.y1;
    put(f, x, y);
    R(x + 9, y + 8, 3, 1, CARD.blue);
    R(x + 9, y + 9, 3, 1, CARD.pale);
  }
}

/**
 * The way in, over the stage: the first time he comes to the line map (feel's `opening`). The element when shown. Marks the story
 * told, as the card did.
 */
export function openWayIn(s: StoryWords, stage: HTMLElement, lang: "nb" | "en"): HTMLElement {
  now?.root.remove();
  if (!kart) void import("../levels/kartArt").then((m) => ((kart = m), now?.draw()), () => undefined);
  const beats = [[s.title], ...s.opening.map((l) => [l])];
  const last = beats.length - 1;
  const root = document.createElement("div");
  root.className = "wayin story";
  root.setAttribute("role", "dialog");
  root.setAttribute("aria-modal", "true");
  root.setAttribute("aria-label", s.title);
  root.tabIndex = -1;
  const canvas = root.appendChild(document.createElement("canvas"));
  canvas.setAttribute("aria-hidden", "true");
  // Every word of the story, for a screen reader, at once: the dialog's own text.
  const told = root.appendChild(document.createElement("div"));
  told.className = "sr-only";
  told.id = "wayin-words";
  for (const line of s.opening) told.appendChild(document.createElement("p")).textContent = line;
  root.setAttribute("aria-describedby", told.id);
  const button = (label: string, cls: string) => {
    const b = root.appendChild(document.createElement("button"));
    b.type = "button";
    b.className = cls;
    b.textContent = label;
    if (lettered()) letterEl(b, "button");
    return b;
  };
  const skip = button(SKIP[lang], "skip");
  const on = button(s.onward, "on primary");
  on.hidden = true;

  // `?debug&untold&beat=N`: the way in at beat N, as it stands a second in (N one past the last: him at the moment of control).
  const q = new URLSearchParams(location.search);
  const asked = q.has("debug") && q.has("beat") ? Math.max(0, Math.min(last + 1, Math.floor(Number(q.get("beat")) || 0))) : null;

  let beat = asked !== null ? Math.min(asked, last) : 0;
  let t = asked !== null ? 60 : 0;
  let phase: "beats" | "out" | "ease" = asked === last + 1 ? "out" : "beats";
  let z = 1;
  let him: { x: number; y: number } | null = null;
  let pad = 0;
  let unlocked = false;

  /**
   * The first key starts the sound (a browser lets a page's sound start only in a person's press): the way in keeps its keys from the
   * game, so the synth's own listener (the kit's `unlock`, which leaves the sound off if it was turned off) is told of it by a key of no
   * name, in the same press. A tap or a click reaches it by itself.
   */
  const wake = (e: Event) => {
    if (unlocked || !e.isTrusted) return;
    unlocked = true;
    dispatchEvent(new KeyboardEvent("keydown", { key: "Unidentified" }));
  };
  const next = () => {
    if (phase !== "beats" || t < GRACE) return;
    if (beat < last) {
      beat++;
      t = 0;
    } else out();
  };
  const out = () => {
    if (phase !== "beats") return;
    phase = "out";
    t = 0;
    if (view.reduced) control();
  };
  /** He has his keys: the way in lets go of the keyboard and the pointer, the pad comes back, the view eases out. */
  const control = () => {
    phase = "ease";
    t = 0;
    removeEventListener("keydown", key, true);
    root.classList.remove("story");
    root.classList.add("going");
    skip.hidden = on.hidden = true;
    if (document.activeElement && root.contains(document.activeElement)) (document.activeElement as HTMLElement).blur();
    const tall = (PLAYER.h * view.k) / view.dpr;
    z = view.reduced ? 1 : Math.max(CLOSE.least, Math.min(CLOSE.most, CLOSE.css / tall));
    if (z === 1) done();
  };
  const done = () => {
    scale(1);
    root.remove();
    if (now === self) now = null;
  };
  /** The page's own canvases scaled about him (CSS `scale`, which the kit's per-layer `transform` does not touch); 1 lets go. */
  const scale = (k: number) => {
    for (const c of stage.querySelectorAll<HTMLCanvasElement>(":scope > canvas")) {
      if (k === 1 || !him) {
        c.style.scale = "";
        c.style.transformOrigin = "";
      } else {
        c.style.scale = k.toFixed(4);
        c.style.transformOrigin = `${(him.x - c.offsetLeft).toFixed(1)}px ${(him.y - c.offsetTop).toFixed(1)}px`;
      }
    }
  };
  const key = (e: KeyboardEvent) => {
    if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || !e.isTrusted) return;
    // Tab moves between the skip and "To the line", and Enter or Space on one of them presses it, as on any button.
    if (e.key === "Tab") return;
    const onButton = e.target instanceof HTMLButtonElement && root.contains(e.target as Node);
    wake(e);
    if (onButton && (e.key === "Enter" || e.key === " ")) return e.stopImmediatePropagation();
    e.preventDefault();
    e.stopImmediatePropagation();
    if (e.key === "Escape") out();
    else next();
  };
  addEventListener("keydown", key, true);
  root.addEventListener("click", (e) => {
    // Not on to the map: a click here would walk him there (the page's `wirePointer`).
    e.stopPropagation();
    const at = e.target as Node;
    if (skip.contains(at) || on.contains(at)) out();
    else next();
  });

  const self: WayIn = {
    root,
    step() {
      t++;
      if (phase === "beats") {
        // A game pad: A or Start goes on, B or Select passes it (edges only).
        const p = navigator.getGamepads?.().find((x) => x);
        const b = p ? (p.buttons[0]?.pressed || p.buttons[9]?.pressed ? 1 : 0) | (p.buttons[1]?.pressed || p.buttons[8]?.pressed ? 2 : 0) : 0;
        if (b & ~pad & 2) out();
        else if (b & ~pad & 1) next();
        pad = b;
        if (phase === "beats" && t >= standFor(beats[beat].join(" ").split(/\s+/).length)) beat < last ? ((beat += 1), (t = 0)) : out();
      } else if (phase === "out") {
        if (t >= OUT) control();
      } else if (t >= EASE) done();
    },
    him(x, y) {
      him = { x, y };
      // The view as it eases out, set as he is drawn (a stepped page draws once, after all its steps).
      if (phase === "ease") scale(1 + (z - 1) * (1 - t / EASE) ** 3);
    },
    draw() {
      const d = view.dpr;
      const cw = Math.round(root.clientWidth * d);
      const ch = Math.round(root.clientHeight * d);
      if (!cw || !ch) return;
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const g = canvas.getContext("2d")!;
      g.setTransform(1, 0, 0, 1, 0, 0);
      g.clearRect(0, 0, cw, ch);
      if (phase === "ease") {
        // Lit enough to be found by shape: the night drawn in round him, going as the view eases out.
        if (!him) return;
        const a = 0.6 * (1 - t / EASE);
        const r = PLAYER.h * view.k * z;
        const grad = g.createRadialGradient(him.x * d, him.y * d, r, him.x * d, him.y * d, r * 5);
        grad.addColorStop(0, "rgba(4, 6, 18, 0)");
        grad.addColorStop(1, `rgba(4, 6, 18, ${a.toFixed(3)})`);
        g.fillStyle = grad;
        g.fillRect(0, 0, cw, ch);
        return;
      }
      const fade = phase === "out" ? 1 - t / OUT : 1;
      g.globalAlpha = fade;
      g.fillStyle = NIGHT.top;
      g.fillRect(0, 0, cw, ch);
      const come = view.reduced || phase === "out" ? 1 : Math.min(1, t / FADE);
      g.globalAlpha = fade * come;
      lay(g, cw, ch);
      g.globalAlpha = 1;
    }
  };

  // The band's own canvas, in art pixels, drawn as the page draws: its target and camera lent to it for the moment.
  const band = document.createElement("canvas");
  const bg = band.getContext("2d")!;
  function lay(g: CanvasRenderingContext2D, cw: number, ch: number) {
    const d = view.dpr;
    const k = view.k;
    const cs = getComputedStyle(root);
    const px = (p: string) => (parseFloat(cs.getPropertyValue(p)) || 0) * d;
    const top = px("padding-top");
    const left = px("padding-left");
    const right = cw - px("padding-right");
    const bottom = ch - px("padding-bottom") - skip.offsetHeight * d - 8 * d;
    const side = cw > ch * 1.25;
    // The words at the size of a place's name on its plate (the world's titles), the title half as large again: a beat is read at once.
    const c = cellOf(fontPx(), d);
    const tc = titleCellOf(fontPx(), d);
    const words = beats[beat];
    const cell = beat === 0 ? Math.round(tc * 1.5) : tc;
    // The picture: across the whole screen upright; on its side, the left half.
    const bandW = side ? Math.floor((right - left) / 2) : cw;
    const textW = side ? right - left - bandW - 16 * d : right - left;
    const rows = wrap(words, cell, textW);
    const pitch = (ROWS + 4) * cell;
    const textH = rows.length * pitch;
    const dotsH = 4 * c;
    const onH = beat === last ? on.offsetHeight * d + 12 * d : 0;
    const blockH = textH + dotsH + onH;
    const room = bottom - top;
    // Close, where there is room (`close`): each of the picture's pixels two of the world's, as the view is close on him as it hands over.
    const zb = close(bandW, room, blockH, side, k);
    const kk = k * zb;
    const aw = Math.max(1, Math.floor(bandW / kk));
    const bh = BAND.h * kk;
    let bandX: number, bandY: number, textX: number, textY: number;
    if (side) {
      bandX = left;
      bandY = top + Math.max(0, Math.round((room - bh) / 2));
      textX = left + bandW + 16 * d;
      textY = top + Math.max(0, Math.round((room - blockH) / 2));
    } else {
      const gap = 18 * d;
      const all = bh + gap + blockH;
      const y0 = top + Math.max(0, Math.round((room - all) * 0.45));
      bandX = Math.round((cw - aw * kk) / 2);
      bandY = y0;
      textX = left;
      textY = y0 + bh + gap;
    }
    // The picture, at the game's own scale (an art pixel is `k` device pixels), drawn in its band's art pixels.
    if (band.width !== aw || band.height !== BAND.h) {
      band.width = aw;
      band.height = BAND.h;
    }
    const was = ctx();
    const cam = [view.camX, view.camY];
    setTarget(bg);
    view.camX = view.camY = 0;
    bg.clearRect(0, 0, aw, BAND.h);
    try {
      picture(beat, aw, t);
    } finally {
      [view.camX, view.camY] = cam;
      setTarget(was);
    }
    // Upright the sky's top runs on up to the bar and the quay down under the words, so the band has no edge.
    if (!side) {
      g.fillStyle = NIGHT.ground;
      g.fillRect(0, bandY + BAND.ground * kk, cw, ch - bandY - BAND.ground * kk);
    }
    g.imageSmoothingEnabled = false;
    g.drawImage(band, Math.round(bandX), Math.round(bandY), aw * kk, BAND.h * kk);
    // The words, a row at a time, in the game's letters, each row in the middle of the text's width.
    rows.forEach((row, n) => {
      const y = Math.round(textY + n * pitch);
      if (lettered()) {
        const st = lineStamp(row, cell, CREAM);
        g.drawImage(st, Math.round(textX + (textW - st.width) / 2), y);
      } else {
        g.font = `bold ${Math.round((cell * ROWS * 0.8) / 1)}px system-ui, sans-serif`;
        g.fillStyle = CREAM;
        g.textAlign = "center";
        g.textBaseline = "top";
        g.fillText(row, textX + textW / 2, y);
      }
    });
    // Where in the story: a square a beat, the one shown lit.
    const dot = 2 * c;
    const dx = Math.round(textX + textW / 2 - (beats.length * dot * 2 - dot) / 2);
    const dy = Math.round(textY + textH + dot / 2);
    const alpha = g.globalAlpha;
    beats.forEach((_, n) => {
      g.fillStyle = n === beat ? CREAM : DIM;
      g.globalAlpha = n === beat ? alpha : alpha * 0.5;
      g.fillRect(dx + n * dot * 2, dy, dot, dot);
    });
    g.globalAlpha = alpha;
    // "To the line" under the last beat's words.
    on.hidden = beat !== last || phase !== "beats";
    if (!on.hidden) {
      on.style.left = `${Math.round((textX + textW / 2) / d - on.offsetWidth / 2)}px`;
      on.style.top = `${Math.round((dy + dot) / d + 12)}px`;
    }
  }

  stage.appendChild(root);
  root.focus({ preventScroll: true });
  now = self;
  if (phase === "out") {
    // `beat` past the last: straight to the moment of control.
    control();
  }
  return root;
}

/**
 * How close the picture is: 2 (each of its pixels two of the world's) where the picture at that size and the words under it (beside
 * it, on its side) fit the room and it still shows at least `CLOSE_ART` art pixels across; else 1, the world's own. Device pixels.
 */
export const CLOSE_ART = 110;
export function close(bandW: number, room: number, block: number, side: boolean, k: number): 1 | 2 {
  const h = BAND.h * k * 2;
  const fits = side ? h <= room : h + 18 * view.dpr + block <= room;
  return fits && bandW / (k * 2) >= CLOSE_ART ? 2 : 1;
}

/** A beat's lines broken where the screen needs (never a word changed), each row no wider than `w` device pixels at a cell. */
export function wrap(lines: readonly string[], cell: number, w: number): string[] {
  const out: string[] = [];
  const wide = (s: string) => (lettered() ? width(s) * cell : s.length * cell * 6);
  for (const line of lines) {
    let row = "";
    for (const word of line.split(" ")) {
      const next = row ? `${row} ${word}` : word;
      if (row && wide(next) > w) {
        out.push(row);
        row = word;
      } else row = next;
    }
    if (row) out.push(row);
  }
  return out;
}
