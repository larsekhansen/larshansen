// How the page over the level is turned and left (order 153, ADR 0144): no page in it, so the tests can press every key. A press turns at once and Back
// turns back; after the last picture it is over; Escape is over at once. He comes to it at a run with his thumb on the button, so the first moment is deaf,
// and stays so for as long as he goes on hammering, but not for ever.

/** In milliseconds: deaf at the least; and on till there has been this long between two presses; and never longer than this. */
export const DEAF = { least: 900, pause: 450, most: 2200 } as const;

export type Pressed = "deaf" | "turned" | "over";

export function createTurning(count: number) {
  let n = 0;
  let began = 0;
  let last = -Infinity;
  let ears = false;
  return {
    get at() {
      return n;
    },
    begin(now: number) {
      n = 0;
      began = now;
      last = -Infinity;
      ears = false;
    },
    press(now: number): Pressed {
      const age = now - began;
      if (!ears) {
        ears = age >= DEAF.most || (age >= DEAF.least && now - last >= DEAF.pause);
        last = now;
        if (!ears) return "deaf";
      }
      if (n >= count - 1) return "over";
      n++;
      return "turned";
    },
    /** Back, to the picture the history names; null: he is where he was before the page, and the first picture stays. */
    back(to: number | null) {
      n = to === null ? 0 : Math.max(0, Math.min(count - 1, to));
      // Whoever turns back is not hammering.
      ears = true;
    }
  };
}
