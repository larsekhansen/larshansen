// Idle screens rest (order 90, ADR 0072, G53): where nothing in the picture moves, or only slow things, the page draws less often, and
// any change wakes it at once (`render/light.ts` listens for every input, a resize, the page shown or hidden, the sound, the language, a
// file arriving; the kit's loop takes `wake`). Which screen asks what, as a pure function the tests hold:
//
// - a level being played, the mound, a scene on its way: every frame, as before;
// - the line map with him standing, nothing held, the camera still and nothing of the page's own moving (a walk to a click, a fade,
//   the place's name fading, the helmet or the feather coming, a word bubble): after `SETTLE` frames at `LOW` (15 a second); the
//   map's own slow life (the fjord, the boat, the air, the music's next notes) goes on at that rate;
// - a card over a level (its end, Game over, a file that did not come): the world goes on stepping behind it, drawn at `LOW` once the
//   card has stood `SETTLE` frames;
// - the pause and the broken card: the game takes no step, so once the picture has stood still `SETTLE` frames, nothing is drawn until
//   something changes (any input, the page shown, a resize: `render/light.ts` wakes it) or the next whole minute (order 119, ADR 0099):
//   the one thing on a clock of its own is Rådhuset's tower clock, whose hand moves with the minute (`osloClock`'s hour and minute).
//   It drew one frame a second (`BEAT`) from order 90 to order 118.

export type Screen = "play" | "map" | "card" | "halt" | "maze" | "away";

/** The idle map's and a card's rate, and the pause's beat (ms between frames). */
// The wait is a little under a fifteenth of a second, so the screen frame after it is the fourth at 60 Hz: a full fifteenth lands on the
// fifth (12 a second), whose five steps a frame are the most the loop takes, and a frame's rounding over it lost game time.
export const LOW = 1000 / 15 - 1000 / 120;
export const BEAT = 1000;
/** A minute, ms: the pause rests until the next whole one (order 119), when the tower clock's hand may have moved. */
export const MINUTE = 60000;
/** How long until the next whole minute from `now` (ms since 1970; Oslo's minutes are UTC's). */
export const untilMinute = (now: number) => MINUTE - (now % MINUTE);
/** Frames a picture stands before it rests. */
export const SETTLE = 30;

export interface Seen {
  screen: Screen;
  /** Something of the page's own moves (the map's checks above), or a key or a thumb is held. */
  moving: boolean;
  /** Where the camera's top left and he are drawn (art px), to tell a picture that stands. */
  camX: number;
  camY: number;
  x: number;
  y: number;
}

export function createRest(clock: () => number = Date.now) {
  let still = 0;
  let was: Screen | null = null;
  const last = { camX: NaN, camY: NaN, x: NaN, y: NaN };
  return (s: Seen): number => {
    const moved = s.camX !== last.camX || s.camY !== last.camY || s.x !== last.x || s.y !== last.y;
    last.camX = s.camX;
    last.camY = s.camY;
    last.x = s.x;
    last.y = s.y;
    if (s.screen !== was) still = 0;
    was = s.screen;
    if (s.screen === "map" ? s.moving || moved : s.screen === "halt" ? moved : s.screen !== "card") return (still = 0);
    return ++still >= SETTLE ? (s.screen === "halt" ? untilMinute(clock()) : LOW) : 0;
  };
}
