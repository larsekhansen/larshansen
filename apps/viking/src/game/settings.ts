// The game's settings (order 112, ADR 0094): what the settings card changes, where each is kept, its default, and what starting over
// clears. A setting changes how the game is shown, heard or felt, never its rules: with nothing stored every one is today's game
// (the language as the browser says, the motion as the system says, the pulses on unless the motion is less). Kept in localStorage
// beside the progress, each under a key of its own, read forgivingly: a missing, old or broken value is the default. Storage refused,
// a choice lasts the visit (`mem`). In feel's chunk (`vite.config.ts`): the motion is put on as feel's file comes, before a first scene.
import { browserLang } from "@larshansen/pixelkit/i18n";
import { view } from "@larshansen/pixelkit/paint";

/** Where each is kept. Sound, the thumb, the body and help keep their own keys, as before (ADR 0012, 0079, 0059, 0088). */
export const SETTING_KEYS = { lang: "viking.lang", motion: "viking.motion", vibration: "viking.vibration" } as const;

export type LangChoice = "device" | "nb" | "en";
export type MotionChoice = "device" | "less" | "full";
export type VibrationChoice = "device" | "on" | "off";
export interface Settings {
  lang: LangChoice;
  motion: MotionChoice;
  vibration: VibrationChoice;
}
export const DEFAULTS: Settings = { lang: "device", motion: "device", vibration: "device" };

/** A store's read, or null: localStorage's, or a test's. */
export type Read = (key: string) => string | null;

/** What the browser keeps when storage is refused, for this visit. */
const mem = new Map<string, string>();
const local = (): Storage | null => {
  try {
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
};
export const read: Read = (key) => {
  try {
    return local()?.getItem(key) ?? mem.get(key) ?? null;
  } catch {
    return mem.get(key) ?? null;
  }
};
const write = (key: string, value: string | null) => {
  if (value === null) mem.delete(key);
  else mem.set(key, value);
  try {
    if (value === null) local()?.removeItem(key);
    else local()?.setItem(key, value);
  } catch {
    // refused: the choice lasts this visit (`mem`)
  }
};

/** Each setting as stored, or its default: only the values the card writes are read; anything else is the default. */
export function readSettings(get: Read = read): Settings {
  const at = (k: string) => {
    try {
      return get(k);
    } catch {
      return null;
    }
  };
  const lang = at(SETTING_KEYS.lang);
  const motion = at(SETTING_KEYS.motion);
  const vibration = at(SETTING_KEYS.vibration);
  return {
    lang: lang === "nb" || lang === "en" ? lang : "device",
    motion: motion === "less" || motion === "full" ? motion : "device",
    vibration: vibration === "1" ? "on" : vibration === "0" ? "off" : "device"
  };
}

/** A setting chosen: kept, or its key removed when it is the default again (so a default is never a stored value). */
export function keep<K extends keyof Settings>(k: K, v: Settings[K]) {
  const stored = v === "device" ? null : k === "vibration" ? (v === "on" ? "1" : "0") : v;
  write(SETTING_KEYS[k], stored);
}

/** The language: the one chosen, or the browser's. */
export const langOf = (choice: LangChoice, browser: "nb" | "en"): "nb" | "en" => (choice === "device" ? browser : choice);
/** The page's language now, as `main.ts` reads it at load: the one chosen, or the browser's. Every lazy file asks this, not the browser. */
export const langNow = () => langOf(readSettings().lang, browserLang());
/** Reduced motion: as the system asks (`system`), or the player's own choice over it. */
export const reducedOf = (choice: MotionChoice, system: boolean) => (choice === "device" ? system : choice === "less");
/** The pulses: on unless turned off, and by default off where the motion is less (they stand beside the shake, ADR 0076). */
export const pulsesOn = (choice: VibrationChoice, reduced: boolean) => (choice === "device" ? !reduced : choice === "on");

/** The system's own reduced motion, as the kit's `followReducedMotion` reads it (false where it cannot be asked). */
const systemQuery = () => (typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null);

/**
 * The motion put on: `view.reduced` as the choice says, over the system's (the kit's listener sets the system's on a change; this one,
 * added after it, sets the choice again). As the device, nothing is touched. A `?debug` page has its own: `&reduced` (less) or
 * `&motionset=less|full`, never what is stored.
 */
let following = false;
export function putMotion(choice?: MotionChoice) {
  const q = typeof location === "undefined" ? null : new URLSearchParams(location.search);
  // `?debug&reduced` is less (the first script sets it too, for a browser that cannot be asked); `&motionset=` over it.
  const asked = q?.get("motionset") ?? (q?.has("reduced") ? "less" : null);
  if (choice === undefined) {
    if (q?.has("debug")) {
      if (asked !== "less" && asked !== "full") return;
      choice = asked;
    } else choice = readSettings().motion;
  }
  const m = systemQuery();
  if (choice !== "device") view.reduced = choice === "less";
  else if (m && !q?.has("debug")) view.reduced = m.matches;
  current = choice;
  if (m && !following) {
    following = true;
    m.addEventListener?.("change", (e) => void (view.reduced = reducedOf(current, e.matches)));
  }
}
let current: MotionChoice = "device";
/** The motion in effect, as last put on (the card's row says it; a `?debug` page's own too). */
export const motionNow = () => current;

/**
 * Starting over (G82, ADR 0094, amending 0012): what it clears. The progress and the kept run, and everything that says what has been
 * seen or won: the way in's story, the gifts' moments, the endings heard, the gold helmet, the feather, and the mound's marks, the levels
 * reached in it and its ghosts. The settings stay: the sound, the thumb, the body, help, the language, the motion and the pulses.
 */
export const PROGRESS_KEYS = [
  "viking.progress",
  "viking.run",
  "viking.told",
  "viking.gifts",
  "viking.ended",
  "viking.crowned",
  "viking.feather",
  "viking.featherGold",
  "maze.records",
  "maze.reached"
] as const;
/** Keys cleared by their beginning: the mound's ghost of each of its levels. */
export const PROGRESS_PREFIXES = ["maze.ghost."] as const;

/** The keys a store holds that starting over clears. */
export const progressKeys = (keys: readonly string[]) =>
  keys.filter((k) => (PROGRESS_KEYS as readonly string[]).includes(k) || PROGRESS_PREFIXES.some((p) => k.startsWith(p)));

/** Clears what starting over clears from a store (localStorage, or a test's), and returns the keys it cleared. */
export function startOver(store: Pick<Storage, "length" | "key" | "removeItem"> | null = local()): string[] {
  if (!store) return [];
  const keys: string[] = [];
  try {
    for (let i = 0; i < store.length; i++) {
      const k = store.key(i);
      if (k !== null) keys.push(k);
    }
    const gone = progressKeys([...new Set([...keys, ...PROGRESS_KEYS])]);
    for (const k of gone) store.removeItem(k);
    return gone.filter((k) => keys.includes(k));
  } catch {
    return [];
  }
}
