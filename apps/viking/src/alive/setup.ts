// The settings card's ways in (order 112, ADR 0094), in feel's file, which every first scene waits for: a button on the pause card after
// the sound (`#finish-set`, on that card alone) and one on the line map (`#setup`, in the place the thumb's control had, which moved into
// the card), a pad's Start on the line map (`alive/padpause.ts`, order 113) and Escape and P there, and the card opened again after a
// language was chosen (the page loads again in it). While the card is up on the map he stands (`held`: the hand gives no intent); in a
// level the pause already holds the game. The card itself is fetched the first time it is asked for (`render/settings.ts`, a chunk of
// its own). The motion chosen is put on as this file comes.
import { langNow, putMotion } from "../game/settings";

export const SETUP_WORDS = { en: { open: "Settings" }, nb: { open: "Innstillinger" } };

/** The card is up: on the map the hand gives no intent, so no key, stick or button moves him (`handIntent` in `render/feel.ts`). */
export const held = { on: false };

/** Where the card's file comes from, and whether this device can pulse; set by `wireSettings`. */
let can: (touch: boolean) => boolean = () => false;
let loading: Promise<typeof import("../render/settings")> | null = null;
const load = () =>
  (loading ??= import("../render/settings").catch((e) => {
    loading = null;
    throw e;
  }));

/** Opens the card (`panel`: "lang" or "over" for their choices), and returns once it is up. */
export function openCard(from: HTMLElement | null, panel?: "main" | "lang" | "over") {
  return load().then((m) => void m.openSettings({ from, panel, can: can(document.body.classList.contains("touch")), held }));
}

const finishUp = () => {
  const f = document.getElementById("finish");
  return !!f && !f.hidden;
};

/**
 * Whether a key opens the settings card as the map's pause (order 113): Escape or P, pressed (not held, not with a modifier), on the map
 * with no card up (`free`), and not on a focused button or link (`typing`), as a level's pause asks (the kit's `plainKey`).
 */
export const mapPauseKey = (e: Pick<KeyboardEvent, "code" | "repeat" | "metaKey" | "ctrlKey" | "altKey">, free: boolean, typing: boolean) =>
  (e.code === "Escape" || e.code === "KeyP") && !e.repeat && !e.metaKey && !e.ctrlKey && !e.altKey && free && !typing;

/** The buttons put on the page, once, as feel's file comes (`pulses`: whether a device can pulse, `alive/pulse.ts`). */
export function wireSettings(pulses: (touch: boolean) => boolean) {
  putMotion();
  can = pulses;
  if (typeof document === "undefined" || typeof document.getElementById !== "function") return;
  const words = SETUP_WORDS[langNow()];
  const map = document.getElementById("setup");
  if (map) {
    map.textContent = words.open;
    map.hidden = false;
    map.setAttribute("aria-haspopup", "dialog");
    map.addEventListener("click", (e) => {
      e.stopPropagation();
      map.blur();
      void openCard(map);
    });
  }
  // The map's pause (order 113, ADR 0095, #200): Escape and P open the card there, as a pad's Start does (`alive/padpause.ts`) and the
  // map's Settings does for a finger; on the map nothing runs a clock, so there is nothing else to hold. Not over another card, not with a
  // button or a link focused (as a level's pause, the kit's `plainKey`), not while the way in's story takes the keys (it stops them).
  if (typeof window !== "undefined")
    window.addEventListener("keydown", (e) => {
      const typing = e.target instanceof Element && !!e.target.closest("a, button, input, textarea, select");
      if (mapPauseKey(e, document.body.classList.contains("on-map") && !finishUp() && !held.on, typing)) (e.preventDefault(), void openCard(map));
    });
  const sound = document.getElementById("finish-sound");
  if (sound && !document.getElementById("finish-set")) {
    const b = document.createElement("button");
    b.type = "button";
    b.id = "finish-set";
    b.textContent = words.open;
    b.setAttribute("aria-haspopup", "dialog");
    // Not a press on the card (that resumes).
    b.addEventListener("click", (e) => (e.stopPropagation(), void openCard(b)));
    sound.after(b);
  }
  // A language was chosen: the page came again in it; the card opens again on the language's choices once the scene is up (the map,
  // or the pause card a level comes back under).
  let again: string | null = null;
  try {
    again = sessionStorage.getItem("viking.settingsAgain");
    sessionStorage.removeItem("viking.settingsAgain");
  } catch {
    // nothing to open again
  }
  if (again) {
    let tries = 0;
    const look = () => {
      const paused = finishUp() && document.getElementById("finish")!.classList.contains("paused");
      if (paused || (document.body.classList.contains("on-map") && !finishUp())) void openCard(document.getElementById(paused ? "finish-set" : "setup"), "lang");
      else if (++tries < 100) setTimeout(look, 100);
    };
    setTimeout(look, 100);
  }
}

