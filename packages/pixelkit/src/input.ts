// Keyboard and touch buttons feed the same actions, so the game never asks where input came from.

export type Action = "left" | "right" | "jump" | "up" | "down" | "enter" | "dash";

const KEYS: Record<string, Action> = {
  ArrowLeft: "left",
  KeyA: "left",
  ArrowRight: "right",
  KeyD: "right",
  Space: "jump",
  KeyZ: "jump",
  KeyK: "jump",
  ArrowUp: "up",
  KeyW: "up",
  ArrowDown: "down",
  KeyS: "down",
  // The viking game's ski pole; the other scenes have no use for it.
  ShiftLeft: "dash",
  ShiftRight: "dash",
  KeyX: "dash"
};

export interface Input {
  held: Record<Action, boolean>;
  /** True if the action started since the last physics step. */
  pressed(action: Action): boolean;
  press(action: Action): void;
  hold(action: Action, down: boolean): void;
  endStep(): void;
  clear(): void;
  /**
   * Reads a connected gamepad. Call once per physics step. The stick's up and down only count past
   * `stickY` (0.6 unless the scene says otherwise), so a nudge of the stick does not jump or open a door.
   */
  pollPad(stickY?: number): void;
}

/**
 * `forgetPad` (order 98, #343; the viking page's, opt-in, so the front page is as it was): leaving the window (a blur, the page hidden,
 * or shown again from the history) forgets what the gamepad held too, not only what is held. A pad button still held when the window
 * comes back is then held again at the next poll, not pressed (a key held through it gives no press either). Without it the pad's
 * record says it is held already, and it stays let go until it is let go and pressed again.
 */
export function createInput(opts: { forgetPad?: boolean } = {}): Input {
  const held: Record<Action, boolean> = { left: false, right: false, jump: false, up: false, down: false, enter: false, dash: false };
  const started = new Set<Action>();
  // What the gamepad held last step, kept apart so it never lets go of a key the keyboard holds.
  const padHeld: Partial<Record<Action, boolean>> = {};
  /** The window was left since the last poll (`forgetPad`): what the pad holds now is held again, not pressed. */
  let forgot = false;

  const input: Input = {
    held,
    pressed: (a) => started.has(a),
    press: (a) => void started.add(a),
    hold: (a, down) => {
      if (down && !held[a]) started.add(a);
      held[a] = down;
    },
    endStep: () => started.clear(),
    clear: () => {
      (Object.keys(held) as Action[]).forEach((a) => (held[a] = false));
      started.clear();
    },
    pollPad: (stickY = 0.6) => {
      const pad = navigator.getGamepads?.().find((p) => p?.connected);
      const back = forgot;
      forgot = false;
      if (!pad) {
        // A pad pulled out (or gone to sleep) lets go of what it held (order 87, G17): a walk or a ski pole held as it went would go
        // on by itself. Nothing happens on a page that never had one.
        for (const a of Object.keys(padHeld) as Action[]) if (padHeld[a]) (input.hold(a, false), (padHeld[a] = false));
        return;
      }
      const axis = pad.axes[0] ?? 0;
      const axisY = pad.axes[1] ?? 0;
      const now: Partial<Record<Action, boolean>> = {
        left: axis < -0.35 || !!pad.buttons[14]?.pressed,
        right: axis > 0.35 || !!pad.buttons[15]?.pressed,
        jump: !!pad.buttons[0]?.pressed,
        up: !!pad.buttons[12]?.pressed || !!pad.buttons[2]?.pressed || axisY < -stickY,
        down: !!pad.buttons[13]?.pressed || axisY > stickY,
        dash: !!pad.buttons[1]?.pressed || !!pad.buttons[5]?.pressed
      };
      for (const a of Object.keys(now) as Action[]) {
        if (!!padHeld[a] !== now[a]) back && now[a] ? (held[a] = true) : input.hold(a, !!now[a]);
        padHeld[a] = now[a];
      }
    }
  };

  window.addEventListener("keydown", (e) => {
    const a = KEYS[e.code];
    if (!a || e.metaKey || e.ctrlKey || e.altKey) return;
    // A focused link or button keeps Space for itself.
    const t = e.target instanceof Element ? e.target.closest("a, button, input, textarea, select") : null;
    if (e.code === "Space" && t) return;
    e.preventDefault(); // no page scrolling while playing
    if (!e.repeat) started.add(a);
    held[a] = true;
  });
  window.addEventListener("keyup", (e) => {
    const a = KEYS[e.code];
    if (a) held[a] = false;
  });
  // Keys let go on another page or in another window would otherwise stay held. With `forgetPad`, the pad's record goes too.
  const away = opts.forgetPad
    ? () => {
        input.clear();
        for (const a of Object.keys(padHeld) as Action[]) padHeld[a] = false;
        forgot = true;
      }
    : input.clear;
  window.addEventListener("blur", away);
  window.addEventListener("pageshow", away);
  document.addEventListener("visibilitychange", () => document.hidden && away());

  return input;
}
