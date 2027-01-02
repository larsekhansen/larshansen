// The game's settings (order 112, ADR 0094): what the settings card changes, where each is kept, its default, and what starting over
// clears. A setting changes how the game is shown, heard or felt, never its rules: with nothing stored every one is today's game
// (the language as the browser says, the motion as the system says, the pulses on unless the motion is less). Kept in localStorage
// beside the progress, each under a key of its own, read forgivingly: a missing, old or broken value is the default. Storage refused,
// a choice lasts the visit (`mem`). In feel's chunk (`vite.config.ts`): the motion is put on as feel's file comes, before a first scene.
import { browserLang } from "@larshansen/pixelkit/i18n";
import { view } from "@larshansen/pixelkit/paint";

/** Where each is kept. Sound, the thumb, the body and help keep their own keys, as before (ADR 0012, 0079, 0059, 0088). */
export const SETTING_KEYS = { lang: "viking.lang", motion: "viking.motion", vibration: "viking.vibration", mono: "viking.mono" } as const;

export type LangChoice = "device" | "nb" | "en";
export type MotionChoice = "device" | "less" | "full";
export type VibrationChoice = "device" | "on" | "off";
/** Every sound in the middle (order 119, ADR 0099, X1): for one ear or one earbud. Off unless chosen. */
export type MonoChoice = "off" | "on";
export interface Settings {
  lang: LangChoice;
  motion: MotionChoice;
  vibration: VibrationChoice;
  mono: MonoChoice;
}
export const DEFAULTS: Settings = { lang: "device", motion: "device", vibration: "device", mono: "off" };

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
  const mono = at(SETTING_KEYS.mono);
  return {
    lang: lang === "nb" || lang === "en" ? lang : "device",
    motion: motion === "less" || motion === "full" ? motion : "device",
    vibration: vibration === "1" ? "on" : vibration === "0" ? "off" : "device",
    mono: mono === "1" ? "on" : "off"
  };
}

/** A setting chosen: kept, or its key removed when it is the default again (so a default is never a stored value). */
export function keep<K extends keyof Settings>(k: K, v: Settings[K]) {
  const stored = v === "device" || (k === "mono" && v === "off") ? null : k === "vibration" || k === "mono" ? (v === "on" ? "1" : "0") : v;
  write(SETTING_KEYS[k], stored);
}

/**
 * The two volumes (order 116, G73, ADR 0097): the music's and the effects', in steps from 0 to 10, each kept under its own key and
 * only when not 10 (the default, the game as it was). The music's is how loud it is when it plays: whether it plays is the sound's
 * choice (`viking.music`, the score's `musicOff`), and the card shows the music at 0 while the choice is "effects only" (`render/settings.ts`).
 */
export const VOLUME_KEYS = { music: "viking.musicVolume", effects: "viking.effectsVolume" } as const;
export type Part = keyof typeof VOLUME_KEYS;
export const VOLUME_STEPS = 10;
/** A part's step as kept: a whole number from 0 to 10 (the music's from 1: its 0 is the choice), anything else 10. */
export function readVolume(part: Part, get: Read = read): number {
  let v: string | null = null;
  try {
    v = get(VOLUME_KEYS[part]);
  } catch {
    // as the default
  }
  const n = v === null || !/^\d+$/.test(v) ? VOLUME_STEPS : Number(v);
  return n >= (part === "music" ? 1 : 0) && n <= VOLUME_STEPS ? n : VOLUME_STEPS;
}
/** A part's step kept (10 as no key). */
export const keepVolume = (part: Part, step: number) => write(VOLUME_KEYS[part], step === VOLUME_STEPS ? null : String(step));
/**
 * A step's gain: the square of its share of the ten (10 is 1, the game as it was; 5 is 0.25, 12 dB down; 1 is 0.01, 40 dB down; 0
 * nothing), so each step is heard as a like change, as a fader's taper is.
 */
export const gainOf = (step: number) => (Math.max(0, Math.min(VOLUME_STEPS, step)) / VOLUME_STEPS) ** 2;

/**
 * One truth for the sound (order 116, ADR 0097): what a volume's row shows, by the choice (0 everything, 1 effects only, 2 nothing,
 * the score's `choiceOf`): 0, read "off", where the choice silences its part (both at nothing, the music at effects only); else its step.
 */
export const shownVolume = (part: Part, step: number, choice: number) => (choice === 2 || (part === "music" && choice === 1) ? 0 : step);
/**
 * A volume's row moved to `to` (order 116): the step to keep, and the choice after it. The music at 0 is "effects only" (its step kept
 * as 10, for when it plays again: the pause card's "all" then brings it back as the game was); moved up from there it is "all" again.
 * The effects' 0 silences every effect and leaves the choice as it is. With the switch off the rows do not move (`render/settings.ts`).
 */
export function movedVolume(part: Part, to: number, choice: number): { step: number; choice: number } {
  const step = Math.max(0, Math.min(VOLUME_STEPS, Math.round(to)));
  if (part === "effects" || choice === 2) return { step, choice };
  return step ? { step, choice: 0 } : { step: VOLUME_STEPS, choice: 1 };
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
 * seen or won: the way in's story, Loki on the quay, what the raven has told and that it has been over once, the gifts' moments, the endings heard, the gold helmet, the feather, and the mound's marks, the levels
 * reached in it and its ghosts. The settings stay: the sound, the thumb, the body, help, the language, the motion and the pulses,
 * and since order 116 the two volumes.
 */
export const PROGRESS_KEYS = [
  "viking.progress",
  "viking.run",
  "viking.told",
  "viking.quay",
  "viking.gifts",
  "viking.ended",
  "viking.crowned",
  "viking.feather",
  "viking.story",
  "viking.again",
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
