// How the page over the level is turned and left (order 153, ADR 0144): no page in it, so the tests can press every key. A press turns at once and Back
// turns back; after the last picture it is over; Escape is over at once. He comes to it at a run with his thumb on the button, so the first moment is deaf,
// and stays so for as long as he goes on hammering, but not for ever.

/** In milliseconds: deaf at the least; and on till there has been this long between two presses; and never longer than this. */
export const DEAF = { least: 900, pause: 450, most: 2200 } as const;

/** The first picture has stood this long, in held steps, four seconds: a small mark says that there is more. The talk's own mark (`WAITS` in `raven/talk.ts`) comes after three; this is a picture to be looked at. */
export const TELLS = 240;

export type Pressed = "deaf" | "turned" | "over";

export function createTurning(count: number) {
  let n = 0;
  let began = 0;
  let last = -Infinity;
  let ears = false;
  /** Held steps the first picture has stood; nothing more to tell once he has turned it. */
  let stood = 0;
  return {
    get at() {
      return n;
    },
    begin(now: number) {
      n = 0;
      began = now;
      last = -Infinity;
      ears = false;
      stood = 0;
    },
    /** One held step: true from when the mark is to be there, till he has turned the first picture. */
    tells() {
      return stood < TELLS ? ++stood === TELLS : stood === TELLS;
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
      stood = Infinity;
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
