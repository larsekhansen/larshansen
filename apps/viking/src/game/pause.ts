// The page's own stop over the game (order 78, ADR 0061; a button of its own since order 85, ADR 0067): "broken" when a step or a draw
// threw, "paused" by the visitor (the bar's pause button, Escape, P) or the page going out of sight. While it stands the loop gives the
// game no step. Going on is always a press (the card's Resume, a tap on the card, the bar's button again, Escape, P), never the page
// coming back; then the world is shown still for a beat (`RESUME_BEAT`) before it moves, as a hold is, but not while the encore's band
// plays (its notes are scheduled ahead by the level's clock, as for every hold). Pure, so the tests can hold it; `main.ts` gives it the page.

/** The steps the world is shown still after a resume, before it moves: a third of a second. */
export const RESUME_BEAT = 20;

export type Halt = "broken" | "paused" | null;

/** What the page does for the pause: whether one may begin now, the card up or away, and whether the encore's band plays. */
export interface HaltPage {
  may(look: boolean): boolean;
  up(): void;
  down(): void;
  band(): boolean;
}

export function createHalt(page: HaltPage) {
  let halt: Halt = null;
  let beat = 0;
  return {
    get halt() {
      return halt;
    },
    /** Held still: halted, or in the beat after a resume (the picture is the last step's, whole). */
    get held() {
      return !!halt || beat > 0;
    },
    /** A pause, if one may begin (`look`: the harness's picture of it). True if it did. */
    pause(look = false) {
      if (halt || !page.may(look)) return false;
      halt = "paused";
      page.up();
      return true;
    },
    /** On again from the pause, after the beat. */
    resume() {
      if (halt !== "paused") return;
      halt = null;
      beat = page.band() ? 0 : RESUME_BEAT;
      page.down();
    },
    /** A step or a draw threw: true the first time. */
    broke() {
      return halt !== "broken" && !!(halt = "broken");
    },
    /** A level opened anew: the stop, and any beat, lifted with the card. True if one stood. */
    lift() {
      const was = !!halt;
      halt = null;
      beat = 0;
      return was;
    },
    /** The loop's question each step: does the game step now? Never while halted; the beat counts down first. */
    go() {
      if (halt) return false;
      if (beat > 0) return beat--, false;
      return true;
    }
  };
}

export type Halting = ReturnType<typeof createHalt>;

/**
 * The page's own guard (order 90, #199, ADR 0072): what thrown where the loop's guard does not reach (an event's handler, a timer, a
 * promise nobody waited on, a file's own code as it ran) shows the broken card. An `Error` the page threw, that is; not a refusal of the
 * browser's (a `DOMException`: the sound not yet allowed, the screen's wake lock, a copy), not a file that did not come (a level's has
 * its own card, "failed"; the others are done without, as before), and not what an extension put in the page threw.
 */
export function broken(reason: unknown, file = ""): boolean {
  return (
    reason instanceof Error &&
    !(typeof DOMException == "function" && reason instanceof DOMException) &&
    !/^[a-z-]*extension:/.test(file) &&
    !/dynamically imported module|Importing a module script failed|Failed to fetch|Load failed|NetworkError|Unable to preload/.test(reason.message)
  );
}

/**
 * The bar's pause button: a press pauses, or, paused, goes on (order 85). Its name follows what a press does. Returns the relabelling, for
 * the page to call when the pause comes or goes some other way.
 */
export function wirePause(button: EventTarget & { setAttribute(k: string, v: string): void }, h: Halting, words: { pause: string; resume: string }) {
  const label = () => button.setAttribute("aria-label", h.halt === "paused" ? words.resume : words.pause);
  button.addEventListener("click", () => {
    if (h.halt === "paused") h.resume();
    else h.pause();
    label();
  });
  label();
  return label;
}
