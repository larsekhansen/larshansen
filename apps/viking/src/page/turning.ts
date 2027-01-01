// How the page over the level is turned and left (order 153, ADR 0144): no page in it, so the tests can press every key. A press turns at once and Back
// turns back; after the last picture it is over; Escape is over at once. He comes to it at a run with his thumb on the button, so the first moment is deaf,
// and stays so for as long as he goes on hammering, but not for ever.

/** In milliseconds: deaf at the least; and on till there has been this long between two presses; and never longer than this. */
export const DEAF = { least: 900, pause: 450, most: 2200 } as const;

/** The first picture has stood this long, in held steps, four seconds: a small mark says that there is more. The talk's own mark (`READ` in `raven/talk.ts`) comes as soon as its line can have been read; this is a picture to be looked at. */
export const TELLS = 240;

/**
 * Where somebody begins to speak (order 154): held steps of nobody speaking before the first of the pictures, and how long that one then stands at the least. A
 * press in the one or the other is remembered, and turns it then.
 */
export interface Opens {
  quiet: number;
  stands: number;
}

export type Pressed = "deaf" | "kept" | "turned" | "over";

export function createTurning(count: number, opens?: Opens) {
  let n = 0;
  let began = 0;
  let last = -Infinity;
  let ears = false;
  /** Held steps the first picture has stood; nothing more to tell once he has turned it. */
  let stood = 0;
  /** Held steps left of the quiet, and of the first line's own time; and whether he has pressed in them. */
  let quiet = 0;
  let stands = 0;
  let pressed = false;
  const on = (): Pressed => {
    if (n >= count - 1) return "over";
    n++;
    stood = Infinity;
    return "turned";
  };
  return {
    /** Which picture; -1 while nobody has spoken. */
    get at() {
      return quiet ? -1 : n;
    },
    /** He may go: it is not quiet, and the first line has stood. */
    get may() {
      return !quiet && !stands;
    },
    begin(now: number) {
      n = 0;
      began = now;
      last = -Infinity;
      ears = false;
      stood = 0;
      pressed = false;
      quiet = opens?.quiet ?? 0;
      stands = opens?.stands ?? 0;
    },
    /** One held step: true from when the mark is to be there, till he has turned the first picture. */
    tells() {
      return !quiet && (stood < TELLS ? ++stood === TELLS : stood === TELLS);
    },
    /** One held step of its beginning: "speaks" as the first line comes, "turned" as it is turned by a press that was remembered. */
    step(): "speaks" | Pressed | null {
      if (quiet) return --quiet ? null : "speaks";
      if (stands && !--stands && pressed) return on();
      return null;
    },
    press(now: number): Pressed {
      const age = now - began;
      if (!ears) {
        ears = age >= DEAF.most || (age >= DEAF.least && now - last >= DEAF.pause);
        last = now;
        if (!ears) return "deaf";
      }
      if (quiet || stands) return (pressed = true), "kept";
      return on();
    },
    /** Back, to the picture the history names; null: he is where he was before the page, and the first picture stays. */
    back(to: number | null) {
      n = to === null ? 0 : Math.max(0, Math.min(count - 1, to));
      // Whoever turns back is not hammering. (It is not quiet again either.)
      ears = true;
      pressed = false;
    }
  };
}
