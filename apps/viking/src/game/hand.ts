import type { Input } from "@larshansen/pixelkit/input";
import type { Intent } from "@larshansen/pixelkit/physics";
import { intentFrom } from "@larshansen/pixelkit/scene";

// What the hand asks of a step in the viking page (order 72). The page reads the keys, the gamepad and the touch pad once a step, at
// its start; a press is kept until a step has read it (the kit's `input.ts`). Two things more than the kit's `intentFrom`, which is
// the front page's too and is left as it is: a direction tapped and let go between two steps still counts for the next step, and a
// jump pressed while the page holds him (a door's walk in, the next scene opening, the arrival) is taken on the first step he has
// control, for the snappy body, as the body's own buffer would take it.

/**
 * The intent for a step: what is held, a jump pressed since the last step (up too, but at a door), and a direction pressed since the
 * last step even if it was let go before it, as a jump's press is. A tap under a step (under 17 ms) moves him a step's worth.
 */
export function handIntent(input: Input, atDoor: boolean): Intent {
  const i = intentFrom(input, atDoor);
  if (input.pressed("left")) i.left = true;
  if (input.pressed("right")) i.right = true;
  return i;
}

/**
 * A jump pressed while the page holds him, kept for the first step he has control, counted as the body's buffer counts a jump pressed
 * in the air before a landing (`stepBody`: `bufferSteps` set at the press, one fewer each step after it, taken while any is left). With
 * the snappy body's 8 a jump pressed on the wait's last step or up to six before it is taken on the first step after the wait, as one
 * pressed on the step he lands or up to six before it is. `steps` 0 (the classic body) keeps nothing.
 */
export function createKeeper() {
  let left = 0;
  return {
    /** A step in which the page held him: a jump pressed in it is kept from now. */
    held(pressed: boolean, steps: number) {
      left = pressed && steps > 0 ? steps : Math.max(0, left - 1);
    },
    /** A step in which he has control: whether a jump kept from the wait is taken in it. Forgotten either way. */
    take(): boolean {
      const k = left > 1;
      left = 0;
      return k;
    }
  };
}
