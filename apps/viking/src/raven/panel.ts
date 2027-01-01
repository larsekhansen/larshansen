import type { Painted } from "./painter";
import type { Lang } from "../page/said";
import { drawMark } from "./mark";
import type { Set } from "./set";
import type { Panel, Press } from "./talk";

// What a talk is seen on (order 150, ADR 0137): two canvases over the street, one for the faces and one for the words, laid down only when something
// has changed. They take every touch that the pad, which lies over them, does not: so a touch turns the line and never sends him walking.

/** What the pad's large button says while it turns a line (order 156): what it does. Here and not among the game's words, for only a talk needs it. */
export const ON: Record<Lang, string> = { nb: "Videre", en: "Next" };
/** And while nobody is to hurry them: not yet. (It stood empty, and one newcomer of two took the silences for a picture that had stuck.) */
export const NOT_YET = "…";

export function createPanel(stage: HTMLElement, set: () => Set, down: () => number, calm: () => boolean, lang: () => Lang): Panel {
  let root: HTMLElement | null = null;
  let faces: HTMLCanvasElement;
  let words: HTMLCanvasElement;
  let was: { raven: Painted | null; viking: Painted | null; words: Painted | null; near?: Painted | null };
  let s: Set;
  let hit = false;
  /** How the fire burns, where they sit by one: lower (0) or higher (1) than it mostly does, or as it mostly does. */
  let fire: 0 | 1 | null = null;
  let top = 0;
  /** Enter turns a line too, as on the pages (the game itself has no use for it); a button that has the keyboard keeps it. */
  const key = (e: KeyboardEvent) => {
    if (e.key !== "Enter" || e.repeat || (e.target instanceof Element && e.target.closest("a, button"))) return;
    hit = true;
    e.preventDefault();
  };
  const canvas = () => {
    const c = document.createElement("canvas");
    c.width = s.w;
    c.height = s.h;
    const css = s.scale / (window.devicePixelRatio || 1);
    c.style.cssText = `position:absolute;left:0;top:${top * css}px;width:${s.w * css}px;height:${s.h * css}px;image-rendering:pixelated;pointer-events:none`;
    c.setAttribute("aria-hidden", "true");
    return c;
  };
  /** The pad's slot for up (a door's, a bench's), which the shield shares, has nothing to say while they talk, and lies over his chin: a touch there turns the line, as anywhere. */
  const slot = (shown: boolean) => {
    for (const b of document.querySelectorAll<HTMLElement>('.pad [data-action="enter"], .pad .shield')) b.style.visibility = shown ? "" : "hidden";
  };
  /** The large button: its own word, which the game has given it, and ours while there is one (the pad draws whatever it says, `render/pad.ts`). */
  let large: { word: string; aria: string; ours: string } | null = null;
  const button = (does: Press) => {
    const b = document.querySelector<HTMLElement>('.pad [data-action="jump"]');
    if (!b) return;
    const now = b.textContent!;
    if (does === "jumps") {
      if (large && now === large.ours) (b.textContent = large.word), b.setAttribute("aria-label", large.aria);
      large = null;
    } else {
      const ours = does === "turns" ? ON[lang()] : NOT_YET;
      // Given its word anew while they talk (the language changed): that is the one it gets back.
      if (!large || now !== large.ours) large = { word: now, aria: b.getAttribute("aria-label") ?? now, ours: now };
      if (ours !== now) b.textContent = large.ours = ours;
      b.setAttribute("aria-label", does === "turns" ? ours : large.aria);
    }
    b.classList.toggle("dim", does === "nothing");
  };
  const lay = (c: HTMLCanvasElement, p: Painted | null, x: number, y: number) => {
    if (!p || !("px" in p)) return;
    let { px } = p;
    const other = p.kind === "cel" && fire !== null ? p.burns?.[fire] : undefined;
    if (other) {
      const all = new Uint32Array((px = px.slice()).buffer);
      for (let i = 0; i < other.length; i += 2) all[other[i]] = other[i + 1];
    }
    c.getContext("2d")!.putImageData(new ImageData(px, p.w, p.h), x, y);
  };
  return {
    open(turned) {
      s = set();
      top = down();
      root?.remove();
      root = document.createElement("div");
      root.className = "ravens-talk";
      // Over the picture's canvases and under the pad.
      root.style.cssText = "position:absolute;inset:0;overflow:hidden;cursor:pointer;touch-action:none;-webkit-tap-highlight-color:transparent";
      [faces, words] = [canvas(), canvas()];
      if (turned) faces.style.transform = "scaleX(-1)";
      root.append(faces, words);
      root.addEventListener("pointerdown", (e) => {
        if (e.button) return;
        hit = true;
        e.preventDefault();
      });
      // Nothing of it reaches the street: he does not walk to where the words were.
      root.addEventListener("click", (e) => e.stopPropagation());
      was = { raven: null, viking: null, words: null };
      fire = null;
      stage.append(root);
      window.addEventListener("keydown", key);
      slot(false);
      if (!calm() && root.animate) root.animate([{ opacity: 0, transform: "translateY(5px)" }, { opacity: 1, transform: "none" }], { duration: 130, easing: "ease-out" });
    },
    show(raven, viking, said, near = null) {
      if (!root) return;
      // The one picture is laid where the two faces are, and they where it was.
      if (near !== (was.near ?? null)) (faces.getContext("2d")!.clearRect(0, 0, s.w, s.h), lay(faces, near, s.near.x, s.near.y), (was.raven = was.viking = null));
      if (raven !== was.raven) lay(faces, raven, s.raven.x, s.raven.y);
      if (viking !== was.viking) lay(faces, viking, s.viking.x, s.viking.y);
      if (said !== was.words) {
        words.getContext("2d")!.clearRect(0, 0, s.w, s.h);
        if (said?.kind === "words") lay(words, said, said.x, said.y);
      }
      was = { raven, viking, words: said, near };
    },
    burn(as) {
      if (!root || as === fire) return;
      fire = as;
      for (const who of ["raven", "viking"] as const) lay(faces, was[who], s[who].x, s[who].y);
    },
    more() {
      const p = was.words;
      if (root && p?.kind === "words") drawMark(words.getContext("2d")!, p.mark[0], p.mark[1], s.words.cell);
    },
    press(does) {
      if (root) button(does);
    },
    close(slowly) {
      const r = root;
      root = null;
      window.removeEventListener("keydown", key);
      if (!r) return;
      slot(true);
      button("jumps");
      // It takes no more touches from here on, and is gone before he has landed from the jump that closed it.
      r.style.pointerEvents = "none";
      if (calm() || !r.animate) r.remove();
      else r.animate([{ opacity: 1 }, { opacity: 0 }], { duration: slowly ? 700 : 110, fill: "forwards" }).onfinish = () => r.remove();
    },
    touched() {
      const h = hit;
      hit = false;
      return h;
    }
  };
}
