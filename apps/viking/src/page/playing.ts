import { inkOf, inkRows, width } from "../render/letters";
import { HOME_HEARD, TITLES } from "./heard";
import { BEATS, CELS, createHomeward } from "./homeward";
import { SPRITES, live } from "./live";
import type { Pages } from "./pages";
import type { Painted } from "./painter";
import { DO, HOME, NOT_YET, ON, type Lang } from "./said";
import { cut } from "./where";

// A page that is played and not only turned (order 157, ADR 0156): its pictures laid down piece by piece, what moves over them on a canvas of its own, and the
// button, in the place the pad's large one has, which says what it does. `over.ts` has the page itself: when it opens and goes, and what is under it.

interface Size {
  w: number;
  h: number;
  k: number;
  dpr: number;
}
/** The pad's large button (`SIZE.jump` and `EDGE` in `render/pad.ts`), where there is no pad to measure it on. */
const PLATE = 88;
const EDGE = 12;

const of = { cels: CELS as readonly string[], pieces: CELS.length + SPRITES.length };
export interface Room {
  root: HTMLElement;
  picture: HTMLCanvasElement;
  lang(): Lang;
  calm(): boolean;
  press(): void;
}
export function createPlaying(o: Room) {
  const home = createHomeward();
  const over = o.picture.parentElement!.appendChild(o.picture.cloneNode() as HTMLCanvasElement);
  const kept = new Map<number, { image: ImageData; x: number; y: number; as?: HTMLCanvasElement }>();
  let size: Size = { w: 0, h: 0, k: 1, dpr: 1 };
  /** The cel that is laid, and whether anything is drawn over it. */
  let laid = "";
  let moved = false;

  // --- The button ---
  const plate = document.createElement("div");
  plate.className = "pad own";
  plate.style.cssText = "z-index:1;display:block";
  const button = plate.appendChild(document.createElement("button"));
  button.type = "button";
  const face = button.appendChild(document.createElement("canvas"));
  face.setAttribute("aria-hidden", "true");
  face.style.cssText = "position:absolute;image-rendering:pixelated;pointer-events:none";
  let says = "";
  const place = () => {
    const pad = [...document.querySelectorAll<HTMLElement>('.pad [data-action="jump"]')].find((b) => !plate.contains(b))?.getBoundingClientRect();
    button.style.cssText = pad?.width
      ? `left:${pad.left}px;top:${pad.top}px;width:${pad.width}px;height:${pad.height}px`
      : `right:calc(${EDGE}px + env(safe-area-inset-right));bottom:calc(${EDGE}px + env(safe-area-inset-bottom));width:${PLATE}px;height:${PLATE}px`;
  };
  /** Its word in the game's letters, as on the pad; and where there is no pad, the key that presses it, over the word. */
  const write = (text: string, key: boolean) => {
    const dpr = window.devicePixelRatio || 1;
    // (As large as the pad's own, where that has room on the plate: «Videre» has not.)
    const cell = Math.max(1, Math.round(((width(text) + 4) * 3 > (button.clientWidth || PLATE) ? 2 : 3) * dpr));
    const [top, end] = inkRows(text);
    const up = key ? 11 : 0;
    const w = Math.max(width(text), key ? 17 : 0) + 2;
    const h = end - top + up + 2;
    face.width = w * cell;
    face.height = h * cell;
    Object.assign(face.style, { width: `${(w * cell) / dpr}px`, height: `${(h * cell) / dpr}px`, left: `calc(50% - ${(w * cell) / dpr / 2}px)`, top: `calc(50% - ${(h * cell) / dpr / 2}px)` });
    const g = face.getContext("2d")!;
    const on: [number, number][] = [];
    const x0 = 1 + Math.floor((w - 2 - width(text)) / 2);
    inkOf(text, (x, y) => on.push([x0 + x, 1 + up + y - top]));
    // The space bar.
    if (key) {
      const k = Math.floor((w - 17) / 2);
      for (let x = 1; x < 16; x++) on.push([k + x, 1], [k + x, 8]);
      for (let y = 2; y < 8; y++) on.push([k, y], [k + 16, y]);
      for (let x = 5; x < 12; x++) on.push([k + x, 5]);
      on.push([k + 5, 4], [k + 11, 4]);
    }
    g.fillStyle = "rgba(12,13,20,0.9)";
    for (const [x, y] of on) g.fillRect((x - 1) * cell, (y - 1) * cell, 3 * cell, 3 * cell);
    g.fillStyle = "#fffcf6";
    for (const [x, y] of on) g.fillRect(x * cell, y * cell, cell, cell);
  };
  const dress = () => {
    const lang = o.lang();
    const does = home.word;
    const turns = home.turns;
    const text = does ? DO[does][lang] : turns ? ON[lang] : NOT_YET;
    const now = `${text} ${home.hushed} ${does}`;
    if (now === says) return;
    const was = says.split(" ")[0];
    says = now;
    if (was !== text) {
      write(text, !!does && !document.body.classList.contains("touch"));
      if (does) (button.ariaLabel = text), (button.ariaDisabled = null);
      else if (turns) (button.ariaLabel = text), (button.ariaDisabled = null);
      else (button.ariaLabel = NOT_YET), (button.ariaDisabled = "true");
    }
    // A word nobody has had on a button before has a ring of light round it; a silence is dim, and answers a press with its ring and nothing else.
    button.className = does ? "named" : turns ? "" : "dim";
    if (home.hushed) button.dataset.pressed = "down";
    else delete button.dataset.pressed;
  };
  button.addEventListener("click", (e) => (e.stopPropagation(), o.press()));

  const there = (cel: string) => kept.has(of.cels.indexOf(cel)) && kept.has(first(cel));
  const first = (cel: string) => {
    const scene = cel.slice(0, cel.indexOf(".") + 1);
    return of.cels.findIndex((c) => c.startsWith(scene));
  };
  const piece = (i: number) => {
    const p = kept.get(of.cels.length + i);
    if (!p) return undefined;
    if (!p.as) {
      p.as = document.createElement("canvas");
      p.as.width = p.image.width;
      p.as.height = p.image.height;
      p.as.getContext("2d")!.putImageData(p.image, 0, 0);
    }
    return p.as;
  };
  const fit = () => {
    for (const c of [o.picture, over]) {
      if (c.width !== size.w || c.height !== size.h) (c.width = size.w), (c.height = size.h), (laid = "");
      c.style.width = `${(size.w * size.k) / size.dpr}px`;
      c.style.height = `${(size.h * size.k) / size.dpr}px`;
    }
  };
  /** The balloon in this picture. */
  const said = () => {
    const line = home.id in HOME && HOME[home.id as keyof typeof HOME];
    return line ? cut({ x: 0, y: 0, w: size.w, h: size.h }, home.id, width(line[o.lang()])) : null;
  };
  const moves = () => {
    const g = over.getContext("2d")!;
    if (moved) g.clearRect(0, 0, size.w, size.h);
    moved = live(g, size, home, piece, o.calm(), said());
  };
  /** The pieces that fly are canvases, and a phone is slow to take those back by itself: made small first. */
  const letGo = () => {
    for (const p of kept.values()) if (p.as) p.as.width = p.as.height = 1;
    kept.clear();
  };
  return {
    home,
    get ready() {
      return there(of.cels[0]);
    },
    get whole() {
      return kept.size === of.pieces;
    },
    /** Painted anew, for a screen of this size. */
    empty(s: Size) {
      letGo();
      size = s;
      laid = "";
    },
    take(p: Painted) {
      kept.set(p.n, { image: new ImageData(p.px, p.w ?? size.w, p.h ?? size.h), x: p.x ?? 0, y: p.y ?? 0 });
    },
    begin() {
      home.begin();
      o.root.appendChild(plate);
      says = "";
      place();
      dress();
    },
    there,
    /** Lays down what there is for this step, and only what is another than it was. */
    draw() {
      place();
      dress();
      const cels = home.cels;
      if (!cels.every(there)) return;
      fit();
      const cel = cels.join();
      if (cel !== laid) {
        const g = o.picture.getContext("2d")!;
        for (const n of new Set([first(cels[0]), ...cels.map((c) => of.cels.indexOf(c))])) {
          const p = kept.get(n)!;
          g.putImageData(p.image, p.x, p.y);
        }
        laid = cel;
        // (Turned while nothing moves over it, the canvas over it is the last picture's.)
        moved = true;
      }
      moves();
    },
    step() {
      dress();
      if (home.cels.join() !== laid) this.draw();
      else if (home.t % 2 === 0) moves();
    },
    clear() {
      letGo();
      plate.remove();
    }
  };
}
export type Playing = ReturnType<typeof createPlaying>;
export type Plays = (o: Room) => Playing;

/** The way home, as `over.ts` turns it. */
export const HOMEWARD: Pages = {
  title: TITLES.home,
  ids: BEATS,
  heard: (n) => HOME_HEARD[BEATS[n]],
  plays: createPlaying,
  worker: () => new Worker(new URL("./homepainter.ts", import.meta.url), { type: "module" }),
  alone: () => import("./homepainter")
};
