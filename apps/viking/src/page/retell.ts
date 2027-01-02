import type { Voice } from "@larshansen/pixelkit/sfx";
import { keyed, shownButtons, type CardLike } from "../alive/padpause";
import { seen } from "../alive/quay";
import { loadLevel, loadedLevel } from "../levels/index";
import { retell } from "../raven/story";
import type { Lang } from "./said";

// «Igjen» (order 158, ADR 0161): the brother's last word, and then it is a button. On the card after the last show, every time that card comes while they are both home:
// whoever presses it has the story from the beginning, its first page and then Langkaia the same morning. What has been won is not touched (`retell` in `raven/story.ts`), and
// until the page is turned or passed nothing is: whoever closes the browser in the middle of it has not begun.

export const AGAIN = { nb: "Igjen", en: "Again" } as const;
const FIRST = "langkaia";
/** How long the page is waited for after the press, in ms. Then it begins without it. */
const PATIENCE = 4000;

export interface Offer {
  leave(): void;
  /** The page is up: nothing goes on under it. */
  readonly open: boolean;
}

/** To Langkaia, and it is the morning that the page ended in, whatever the clock says; the next time it is the clock's. */
function dawns(morning = true) {
  const def = loadedLevel(FIRST);
  if (def && morning) {
    const sky = def.sky;
    def.sky = "day";
    addEventListener("hashchange", () => void (def.sky = sky), { once: true });
  }
  location.hash = `#${FIRST}`;
}
/**
 * Whoever had runes here before there was a story has had its first page over the map, and turned it to the morning (order 159, ADR 0167): then it begins where it
 * begins for everybody. Nothing is taken from him, and nothing is told again: none of it has been told.
 */
export const joins = () => loadLevel(FIRST).then(() => dawns(), () => undefined);

/** One button more on the card that has just come. With a choice on it the card does not go by itself, nor by a tap beside it: it waits, as the other cards with two ways on. */
export function offer(o: { lang: Lang; calm: boolean; sound(v: readonly Voice[]): void }): Offer {
  const card = document.getElementById("finish")!;
  const on = document.getElementById("finish-on")!;
  const b = document.createElement("button");
  b.type = "button";
  b.id = "finish-tell";
  b.textContent = AGAIN[o.lang];
  on.after(b);
  card.classList.remove("auto");
  const since = performance.now();
  let asked = false;
  let open = false;
  let left = false;

  const keys = (e: KeyboardEvent) => {
    // (The page tells the synth of each press by a key of no name, `wake` in `first.ts`. The synth has been awake long, and to the card under it that key is an answer.)
    if (open && e.key === "Unidentified") return e.stopImmediatePropagation();
    // He has chosen, and the page is on its way: the next press is for that.
    if (asked && !open && !left && !card.hidden && e.key !== "Tab") return e.preventDefault(), e.stopImmediatePropagation();
    if (card.hidden || open || !(e.target instanceof Element) || (!card.contains(e.target) && e.target.closest("a, button, input, select, textarea"))) return;
    const did = keyed(e, shownButtons(card as unknown as CardLike), document.activeElement, performance.now() - since < 400);
    if (!did) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  };
  const taps = (e: Event) => void (!card.hidden && !open && e.target instanceof Element && !card.contains(e.target) && e.target.closest("#stage, #pad") && e.stopImmediatePropagation());
  addEventListener("keydown", keys, true);
  addEventListener("pointerdown", taps, true);
  const leave = () => {
    left = true;
    b.remove();
    removeEventListener("keydown", keys, true);
    removeEventListener("pointerdown", taps, true);
  };

  const begins = (morning: boolean) => {
    retell();
    seen.it = false;
    dawns(morning);
  };
  b.onclick = async () => {
    if (asked) return;
    asked = true;
    let late = false;
    loadLevel(FIRST).catch(() => undefined);
    const page = await Promise.race([
      import("./first").then((m) => m.tells({ ...o, late: () => late || left, shows: true })).catch(() => null),
      new Promise<null>((r) => setTimeout(r, PATIENCE, null))
    ]);
    late = true;
    if (left) return;
    open = !!page;
    const morning = page ? await page.gone : false;
    open = false;
    if (morning !== null) begins(morning);
  };
  return {
    leave,
    get open() {
      return open;
    }
  };
}
