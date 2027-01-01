// A pad's hand over the pause (order 113, ADR 0095; #403 item 1, #200). Silksong pauses on Start everywhere and its pause menu is driven
// by the pad alone; until this order a pad could rumble here but not stop the game it played. Now:
// - in a level, a boss's arena and the encore, Start (button 9) pauses as Escape, P and the bar's button do: the page's own `pause`,
//   handed to feel's `back` as each level opens, so the clock, every rule and the sound stop as they do for Escape;
// - on the line map Start opens the settings card, which is the map's pause (Escape and P open it there too, `alive/setup.ts`);
// - on the pause card the cross or the stick moves the focus among the buttons shown, A presses the one chosen, B or Start resume (in
//   "How it ran" B is its Back); on the settings card over it B is Back and Start goes on (`render/settings.ts`); on every other card of
//   the game's (a Game over, a level's end, a level's file that did not come) the cross or the stick and A, as order 106's `cardPad` did,
//   and on the broken step's card (order 123, #406 item 1) the same, read by frames, since a broken game takes no step.
// The card's line names the pad's buttons when the pad paused or was the last thing played with (order 97's rule for the help line).
// Read while the game steps (feel's `step` and `wait`), and by an animation frame of its own while the pause holds the steps, and only
// while a pad is there: a page with none asks nothing more than whether one is. Whatever a pad held as the pause came or went is let go
// (order 87's rule for a pulled pad): it must be let go and pressed again to count, so the press that resumes is never a press in the
// game, and a Start pressed in the step of a jump comes after that step's rules, so the jump is kept.
import { CARD_GRACE } from "../game/card";
import { langNow } from "../game/settings";
import { OVER_WORDS } from "../render/finish";
import type { Play } from "../game/play";
import type { Device } from "./gifts";
import { held, openCard } from "./setup";

/** The pause card's line for a pad, as the keys' ("Esc or P to resume, R to start again."). */
export const PAD_PAUSE_WORDS = {
  nb: { line: "Start eller B fortsetter, korset og A velger." },
  en: { line: "Start or B to resume, the cross and A to choose." }
};

/** A pad as the page reads it (`navigator.getGamepads()`), the standard layout. */
export interface PadLike {
  readonly connected: boolean;
  readonly axes: readonly number[];
  readonly buttons: readonly ({ readonly pressed: boolean } | null | undefined)[];
}

/** What a pad holds: the cross (or the stick past half way), A (0), B (1) and Start (9). */
export interface Hand {
  up: boolean;
  down: boolean;
  left: boolean;
  right: boolean;
  a: boolean;
  b: boolean;
  start: boolean;
}
const PARTS = ["up", "down", "left", "right", "a", "b", "start"] as const;

export function handOf(g: PadLike): Hand {
  const x = g.axes[0] ?? 0;
  const y = g.axes[1] ?? 0;
  const on = (i: number) => !!g.buttons[i]?.pressed;
  return { up: y < -0.5 || on(12), down: y > 0.5 || on(13), left: x < -0.5 || on(14), right: x > 0.5 || on(15), a: on(0), b: on(1), start: on(9) };
}

/** The first pad connected, or none (a page or a test without one asks nothing more). */
export const padNow = (): PadLike | null => globalThis.navigator?.getGamepads?.().find((g) => g?.connected) ?? null;

/**
 * Presses from what a pad holds: each part newly down since the last read. `hold()`: whatever is down at the next read counts as held,
 * so it must be let go and pressed again (as a card comes, the pause goes, or another reader had the pad).
 */
export function createEdges() {
  let was: Hand | null = null;
  return {
    read(now: Hand): Hand {
      const e = {} as Hand;
      for (const k of PARTS) e[k] = now[k] && !!was && !was[k];
      was = now;
      return e;
    },
    hold() {
      was = null;
    }
  };
}

/** A card's button as this file uses it. */
export interface ButtonLike {
  hidden: boolean;
  focus(o?: FocusOptions): void;
  click(): void;
  getClientRects?(): { length: number };
}
/** The game's card (`#finish`) as this file uses it. */
export interface CardLike {
  hidden: boolean;
  classList: { contains(c: string): boolean };
  querySelectorAll(selector: string): ArrayLike<ButtonLike>;
}

/**
 * The buttons a pad moves among on a card, in order: those shown (a button the stylesheet hides, as Settings and "How it ran" on every
 * card but the pause's, has no box), or "How it ran"'s own while its text is up.
 */
export const shownButtons = (card: CardLike): ButtonLike[] =>
  Array.from(card.querySelectorAll(card.classList.contains("ran") ? "#ran .actions button" : ".actions button")).filter((b) => !b.hidden && (b.getClientRects?.().length ?? 1) > 0);

/**
 * One read of a pad on a card: the cross or the stick moves the focus (up or left back, down or right on, as the arrows on the settings
 * card; it stops at the ends), A presses the button with the focus (the first if none has it), B backs out (`back`, if the card has a way).
 */
export function drive(e: Hand, buttons: ButtonLike[], active: unknown, back?: () => void) {
  if (!buttons.length) return;
  const at = buttons.indexOf(active as ButtonLike);
  const by = (e.down || e.right ? 1 : 0) - (e.up || e.left ? 1 : 0);
  if (by) buttons[Math.max(0, Math.min(buttons.length - 1, at < 0 ? 0 : at + by))].focus({ preventScroll: true });
  else if (e.a) (buttons[at] ?? buttons[0]).click();
  else if (e.b) back?.();
}

/** The keys that move on a card, as the pad's cross does (order 156): the arrows, and the letters he walks with. */
const KEY_MOVES: Record<string, "up" | "down" | "left" | "right"> = { ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right", KeyW: "up", KeyS: "down", KeyA: "left", KeyD: "right" };
const CHOOSES = new Set(["Enter", "NumpadEnter", "Space"]);
const NO_HAND: Hand = { up: false, down: false, left: false, right: false, a: false, b: false, start: false };

/** A key as `keyed` uses it. */
export interface KeyLike {
  code: string;
  repeat?: boolean;
  metaKey?: boolean;
  ctrlKey?: boolean;
  altKey?: boolean;
}

/**
 * A key on a card (order 156): the arrows move between its buttons, Enter and Space choose the one with the focus, as a pad's cross and A. Until now the
 * browser alone had the keys there: Enter and Space pressed a button that had its focus, no arrow moved it, and a click beside the buttons took the
 * focus away and the keys with it. `early`: the card has only just come, so a jump pressed as he lost his last life chooses nothing; a key held
 * down never does. "taken" is for the card alone, "moved" goes on to the page as before, null is not the card's.
 */
export function keyed(e: KeyLike, buttons: ButtonLike[], active: unknown, early: boolean): "taken" | "moved" | null {
  if (e.metaKey || e.ctrlKey || e.altKey || !buttons.length) return null;
  const way = KEY_MOVES[e.code];
  if (way) return drive({ ...NO_HAND, [way]: true }, buttons, active), "moved";
  if (!CHOOSES.has(e.code)) return null;
  if (!early && !e.repeat) drive({ ...NO_HAND, a: true }, buttons, active);
  return "taken";
}

/**
 * One read of a pad on the settings card (`render/settings.ts`, order 112): the cross or the stick moves (up or left back, down or right
 * on), A presses, B goes back a step (from a row's choices to the rows, from the rows out), Start goes on (order 113: the card closed
 * from any panel, and over the pause card the game resumed, as one press of Start paused it).
 */
export function onSettings(e: Hand, card: { move(by: number): void; press(): void; back(): void; goOn(): void; step?(by: number): boolean }) {
  // On a volume (order 116) left and right step it; elsewhere they move as down and up do.
  const across = (e.right ? 1 : 0) - (e.left ? 1 : 0);
  const stepped = !!across && !!card.step?.(across);
  const by = stepped ? (e.down ? 1 : 0) - (e.up ? 1 : 0) : (e.down || e.right ? 1 : 0) - (e.up || e.left ? 1 : 0);
  if (by) card.move(by);
  if (e.a) card.press();
  if (e.start) card.goOn();
  else if (e.b) card.back();
}

/** What the page gives: the pad, the card, the focus, the settings card, a frame. The DOM's in `wirePadPause`; the tests' their own. */
export interface PadPage {
  pad(): PadLike | null;
  card(): CardLike | null;
  active(): unknown;
  /** The settings card is up (it reads the pad itself, `render/settings.ts`). */
  setting(): boolean;
  /** The map's pause: the settings card opened. */
  settings(): void;
  /** The pause card's line set. */
  line(text: string): void;
  /** The next animation frame. */
  frame(f: () => void): void;
  lang(): "nb" | "en";
  /** What the pad holds read into the page's input and let go of (feel's `letGo`), so it must be pressed again to count. */
  letGo(): void;
  /** The pad is the hand on a card: its focus shown as the keys' is (`body.gamepad-hand`, until a finger, a mouse or a key). */
  shown(): void;
}

/** Whether a read pressed anything. */
const any = (e: Hand) => PARTS.some((k) => e[k]);

export function createPadPause(page: PadPage) {
  /** Start as the game steps (a level, the map); the cards' presses (any card, the pause's too). */
  const play = createEdges();
  const card = createEdges();
  /** A card other than the pause's: steps it has been up, as `cardPad` counted (`CARD_GRACE`); -1 none. */
  let since = -1;
  let polling = false;
  let byPad = false;
  const self = {
    /** The page's pause, handed to feel's `back` as a level opens; true if one began. */
    pause: null as ((look?: boolean) => boolean) | null,
    /** The last thing he played with, as feel's `react` hears it. */
    device: undefined as Device | undefined,
    /** Whether help is on in the level paused: its words after the pad's on the line. */
    help: false,
    /** The pause card is up. */
    up() {
      const c = page.card();
      return !!c && !c.hidden && c.classList.contains("paused");
    },
    /** The card a broken step shows is up (`broken`, `main.ts`'s `cardUp`): the game takes no step under it, so it is read by frames. */
    stuck() {
      const c = page.card();
      return !!c && !c.hidden && c.classList.contains("broken");
    },
    /**
     * A step the game takes (feel's `step` and `wait`), after its rules: Start in a level pauses (the page's `pause`, which may refuse,
     * as for Escape: a level's end, a door, his arrival); on the map it opens the settings card. Not while the way in's story is up (its
     * own Start goes on), nor the settings card, nor any card. The other cards, driven.
     */
    step(p: Play, story: boolean) {
      self.help = !!p.help;
      const g = page.pad();
      if (!g) return void ((since = -1), card.hold());
      const now = handOf(g);
      const c = page.card();
      const other = !!c && !c.hidden && !c.classList.contains("paused");
      // Another card (not the pause's): after it has been up as long as a key waits, the cross or the stick and A (`cardPad`, order 106).
      if (other) {
        since = since < 0 ? (card.hold(), 0) : since + 1;
        const e = card.read(now);
        if (since >= CARD_GRACE && any(e)) page.shown(), drive(e, shownButtons(c), page.active());
      } else since = -1;
      if (story || page.setting() || other) return void play.hold();
      if (!play.read(now).start) return;
      if (p.def.id === "kart") return page.settings();
      byPad = true;
      if (!self.pause?.()) byPad = false;
    },
    /** The pause card came (by any hand): what the pad holds is held; its line names the pad's buttons where the pad is the hand. */
    came() {
      card.hold();
      if (byPad || self.device === "pad") page.shown(), page.line(PAD_PAUSE_WORDS[page.lang()].line + (self.help ? " " + OVER_WORDS[page.lang()].on : ""));
      byPad = false;
      self.poll();
    },
    /** The broken step's card came: what the pad holds is held, and its frames begin. */
    broke() {
      card.hold();
      self.poll();
    },
    /** The pause card went (resumed, Start again, To the map): nothing held carries into the game; Start must be let go first. */
    went() {
      play.hold();
      card.hold();
      page.letGo();
    },
    /**
     * A frame while the pause card is up and a pad is there: Start or B resume, the cross or the stick and A on its buttons. Under the
     * broken step's card (#406 item 1) the cross or the stick and A, as on every other card; what was held as it came must be pressed again.
     */
    poll() {
      if (polling) return;
      const g = self.up() || self.stuck() ? page.pad() : null;
      if (!g) return;
      polling = true;
      page.frame(() => ((polling = false), self.read()));
    },
    /** One read on the pause card (`poll`'s frame; the tests call it). */
    read() {
      const c = page.card();
      const g = page.pad();
      if (!c || !g || !(self.up() || self.stuck())) return;
      if (self.stuck()) {
        const e = card.read(handOf(g));
        if (any(e)) page.shown(), drive(e, shownButtons(c), page.active());
      } else if (page.setting()) card.hold();
      else {
        const e = card.read(handOf(g));
        if (any(e)) page.shown();
        const ran = c.classList.contains("ran");
        const buttons = shownButtons(c);
        const resume = () => (c.querySelectorAll("#finish-on")[0] as ButtonLike | undefined)?.click();
        if (e.start) resume();
        else drive(e, buttons, page.active(), ran ? () => buttons[buttons.length - 1]?.click() : resume);
      }
      self.poll();
    }
  };
  return self;
}

export type PadPause = ReturnType<typeof createPadPause>;

/**
 * The page's side, once, as feel's file comes: the card watched (its `paused` coming and going, by any hand), a pad's arrival while it is
 * up, and `?debug&paused&padfocus=N` (the card as a pad player sees it: the line naming the pad's buttons, the focus on its button `N`).
 */
export function wirePadPause(letGo: () => void): PadPause | null {
  if (typeof document === "undefined" || typeof document.getElementById !== "function" || typeof MutationObserver !== "function") return null;
  const finish = document.getElementById("finish");
  const q = new URLSearchParams(globalThis.location?.search ?? "");
  const focus = q.has("debug") ? q.get("padfocus") : null;
  const pads = createPadPause({
    pad: padNow,
    card: () => finish as unknown as CardLike | null,
    active: () => document.activeElement,
    setting: () => held.on,
    settings: () => void openCard(document.getElementById("setup")),
    line: (text) => void (document.getElementById("finish-line")!.textContent = text),
    frame: (f) => void requestAnimationFrame(f),
    lang: langNow,
    letGo,
    shown: padShown
  });
  if (!finish) return pads;
  let was = false;
  new MutationObserver(() => {
    // The broken step's card: it never goes (its buttons load the page again), and no step reads the pad under it.
    if (pads.stuck()) return pads.broke();
    const up = pads.up();
    if (up === was) return;
    was = up;
    if (!up) return pads.went();
    if (focus !== null) pads.device = "pad";
    pads.came();
    if (focus !== null) padFocus(shownButtons(finish as unknown as CardLike)[Number(focus) || 0] as unknown as HTMLElement | undefined);
  }).observe(finish, { attributes: true, attributeFilter: ["hidden", "class"] });
  addEventListener("gamepadconnected", () => pads.poll());
  // The keys on a card (order 156): not the one after a rune, which any key takes away (`cardKey`), nor under the settings card, which has its own.
  let came = finish.hidden ? -Infinity : performance.now();
  new MutationObserver(() => void (came = finish.hidden ? -Infinity : performance.now())).observe(finish, { attributes: true, attributeFilter: ["hidden"] });
  const ours = (e: KeyboardEvent) => {
    const on = e.target instanceof Element ? e.target : null;
    // A text he copies from, and a link or a button that is not the card's, keep their keys.
    return !finish.hidden && !document.body.classList.contains("cleared") && !held.on && !on?.closest("textarea, input, select") && (finish.contains(on) || !on?.closest("a, button"));
  };
  addEventListener(
    "keydown",
    (ev) => {
      const e = ev as KeyboardEvent;
      if (!ours(e)) return;
      const early = !finish.classList.contains("paused") && performance.now() - came < (CARD_GRACE * 1000) / 60;
      const did = keyed(e, shownButtons(finish as unknown as CardLike), document.activeElement, early);
      if (did) e.preventDefault();
      if (did === "taken") e.stopPropagation();
    },
    true
  );
  // Space is a button's own as it is let go: it has been answered already.
  addEventListener("keyup", (e) => (e as KeyboardEvent).code === "Space" && ours(e as KeyboardEvent) && e.preventDefault(), true);
  // A finger, a mouse or a key takes the hand back: the browser's own rule for the focus's ring again.
  for (const k of ["pointerdown", "keydown"]) addEventListener(k, () => document.body.classList.remove("gamepad-hand"), true);
  return pads;
}

/**
 * The pad is the hand on a card (order 113): the focus it moves is drawn as the keys' is (`body.gamepad-hand` in `styles.css`), since a browser
 * draws its ring for a focus moved by a script only when the keys moved the last one, and a pad's player may have tapped or clicked last.
 */
export const padShown = () => document.body.classList.add("gamepad-hand");

/** `?debug&padfocus=N`: the focus on a card's button as a pad leaves it, and marked so a picture shows its ring (`styles.css`). */
export function padFocus(b: HTMLElement | undefined) {
  if (!b) return;
  padShown();
  for (const was of document.querySelectorAll("[data-padfocus]")) was.removeAttribute("data-padfocus");
  // A volume's slider (order 116): its plate is what shows the ring.
  (b.closest(".vol") ?? b).setAttribute("data-padfocus", "");
  b.focus({ preventScroll: true });
}
