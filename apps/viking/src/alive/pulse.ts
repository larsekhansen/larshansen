// Felt in the hand (order 112, G20, ADR 0094): a short pulse on the blows that already shake the picture or hold the game, ranked as the
// shake ranks them (ADR 0076: a landing from over three tiles 1 px, a stomp and a hit 2, a troll's club or a boss's slam 3), and a lost
// life and a boss beaten at the largest. A pad's rumble where the browser has it (`vibrationActuator.playEffect("dual-rumble")`), a
// phone's `navigator.vibrate` where it exists (Android's browsers); an iPhone has neither, and nothing is done there. Pulses follow the
// last device used: a pad rumbles only once a pad was played with, a phone only after a touch; a keyboard player feels nothing.
// One pulse a step at most, the largest of the step's; never while paused or on a card (the pause card is a card), never on a `?debug`
// page unless it asks (`&pad`, `&vibrate`: a pretended pad with rumble or phone, every pulse logged and none sent). Off by the settings
// card, and by default where the motion is less (`game/settings.ts`).
import { view } from "@larshansen/pixelkit/paint";
import type { Events } from "../game/play";
import { pulsesOn, readSettings, type Read } from "../game/settings";

export type PulseKind = "land" | "stomp" | "hit" | "slam" | "life" | "beaten";
/**
 * Each pulse: its rank (the shake's size it stands beside), on a pad its length in ms and its two motors' strengths (0 to 1), on a
 * phone its length alone (a phone's motor has one strength). The weak motor (light, quick) answers what he does: a landing, a stomp.
 * The strong one (low, heavy) what is done to him and the heavy blows: a hit, a slam, a life lost; a boss beaten has both. Each is
 * shorter than the shake beside it (6, 8 and 10 steps: 100, 133 and 167 ms), so it is never more than the blow it answers.
 */
export const PULSES: Record<PulseKind, { rank: 1 | 2 | 3; ms: number; strong: number; weak: number; phone: number }> = {
  land: { rank: 1, ms: 40, strong: 0, weak: 0.3, phone: 10 },
  stomp: { rank: 2, ms: 60, strong: 0.15, weak: 0.6, phone: 20 },
  hit: { rank: 2, ms: 60, strong: 0.6, weak: 0.15, phone: 20 },
  slam: { rank: 3, ms: 100, strong: 0.75, weak: 0.35, phone: 35 },
  life: { rank: 3, ms: 100, strong: 0.75, weak: 0.35, phone: 35 },
  beaten: { rank: 3, ms: 100, strong: 0.6, weak: 0.6, phone: 35 }
};

/**
 * The step's pulse, if any: the largest of its blows (`deep`: he landed from more than three tiles this step). A life lost takes the
 * hit that lost it; a fall into water or a pit, which does not shake, still loses the life. A stomp on a boss (the troll or the others)
 * is a stomp. The gifts' sting and the rune are not taken: they are moments of reward, seen and heard, and a pulse means a blow.
 */
export function pulseOf(ev: Pick<Events, "lifeLost" | "hurt" | "splash" | "stomp" | "troll" | "boss">, deep: boolean): PulseKind | null {
  if (ev.lifeLost) return "life";
  if (ev.boss === "beaten" || ev.troll === "stone") return "beaten";
  if (ev.troll === "slam" || ev.boss === "slam") return "slam";
  if (ev.hurt && !ev.splash) return "hit";
  if (ev.stomp !== null || ev.troll === "hit" || ev.boss === "hit") return "stomp";
  return deep ? "land" : null;
}

/** A pulse as logged for the tools (`?debug&pad` or `&vibrate`: `window.__game.pulses`). */
export interface Pulsed {
  step: number;
  kind: PulseKind;
  device: "pad" | "phone";
  ms: number;
  strong: number;
  weak: number;
}

type Actuator = { playEffect?: (type: string, params: Record<string, number>) => Promise<unknown> };
type PadLike = { connected: boolean; vibrationActuator?: Actuator | null } | null;
/** What a pulse needs of the page: its navigator, its address, whether a card is up, the store. A test gives its own. */
export interface PulseEnv {
  nav?: { vibrate?: (ms: number) => boolean; getGamepads?: () => readonly PadLike[] } | null;
  search?: string;
  card?: () => boolean;
  get?: Read;
  reduced?: () => boolean;
  /** A touch already seen (a test's; the page's own is watched for). */
  touched?: boolean;
}

/** Every pulse a pretending `?debug` page felt (`&pad`, `&vibrate`), for the tools: `window.__game.pulses`. The last 500. */
export const pulseLog: Pulsed[] = [];

export function createPulse(env: PulseEnv = {}) {
  const nav = env.nav !== undefined ? env.nav : typeof navigator === "undefined" ? null : (navigator as unknown as PulseEnv["nav"]);
  const q = new URLSearchParams(env.search ?? (typeof location === "undefined" ? "" : location.search));
  const debug = q.has("debug");
  /** Pretended under `?debug`: a pad with rumble (`&pad`), a phone's motor (`&vibrate`); nothing is sent, every pulse logged. */
  const pretend = debug ? (q.has("pad") ? "pad" : q.has("vibrate") ? "phone" : null) : null;
  const card =
    env.card ??
    (() => {
      const f = typeof document === "undefined" ? null : document.getElementById("finish");
      return !!f && !f.hidden;
    });
  const reduced = env.reduced ?? (() => view.reduced);
  /** A touch seen on the page: a phone vibrates only after one (Chrome also refuses before the page is touched). */
  let touched = pretend === "phone" || !!env.touched;
  if (!env.nav && typeof addEventListener === "function")
    addEventListener("pointerdown", (e) => void (touched ||= (e as PointerEvent).pointerType === "touch"), { capture: true, passive: true });
  const log = pulseLog;
  /** The step the last pulse began, and its rank: a smaller one inside it is not sent (two never add, as the shake). */
  let last = { step: -Infinity, rank: 0, steps: 0 };

  /** A pad with a motor, the first connected. */
  const padActuator = () => {
    try {
      return nav?.getGamepads?.().find((g) => g?.connected && g.vibrationActuator?.playEffect)?.vibrationActuator ?? null;
    } catch {
      return null;
    }
  };
  return {
    log,
    /** Whether this device has a way to pulse now: a pad with rumble, or a phone's motor (`navigator.vibrate` on a touch screen). */
    can(touch: boolean) {
      return !!pretend || !!padActuator() || (touch && typeof nav?.vibrate === "function");
    },
    /** The step's pulse (`pulseOf`), for the last device used (`device`, the page's), at the game's step `step`. */
    feel(kind: PulseKind | null, device: string | undefined, step: number) {
      // The cheapest questions first: most steps have no blow, and a keyboard has no motor.
      if (!kind) return;
      const to = pretend ?? (device === "pad" ? "pad" : device === "touch" && touched ? "phone" : null);
      if (!to || (debug && !pretend)) return;
      if (!pulsesOn(readSettings(env.get).vibration, reduced()) || card()) return;
      const p = PULSES[kind];
      if (step - last.step < last.steps && p.rank < last.rank) return;
      last = { step, rank: p.rank, steps: Math.ceil(p.ms / (1000 / 60)) };
      if (pretend) {
        log.push({ step, kind, device: to, ms: to === "pad" ? p.ms : p.phone, strong: to === "pad" ? p.strong : 1, weak: to === "pad" ? p.weak : 0 });
        if (log.length > 500) log.shift();
        return;
      }
      try {
        if (to === "pad") void padActuator()?.playEffect?.("dual-rumble", { startDelay: 0, duration: p.ms, strongMagnitude: p.strong, weakMagnitude: p.weak })?.catch?.(() => undefined);
        else nav?.vibrate?.(p.phone);
      } catch {
        // a browser that refuses: nothing felt, nothing else changes
      }
    }
  };
}
