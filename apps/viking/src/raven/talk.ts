import type { Action } from "@larshansen/pixelkit/input";
import type { Lang } from "../page/said";
import { celAt, type Acted } from "./acts";
import type { Job, Painted } from "./painter";
import type { Set } from "./set";
import { WHO, type Line } from "./words";

// A talk in a level (order 150, ADR 0137): two faces and the words between them, over the street they stand in, while the game holds its breath. The
// clock, the enemies and the rides stand; nothing of it is in the run.
//
// The grammar: a jump, up, enter, or a touch anywhere that is not the pad's left or right, turns the line. Left, right or a dash is somebody who wants
// on, and he goes in that very step. Nothing turns by itself. The first steps after it has come up belong to whoever was about to jump: a jump then is a
// jump, and it is as if the raven had not begun.

/** So long after it has come up a jump is still a jump. */
export const GRACE = 15;

/** A line that has stood this long, three seconds, says with a small mark that there is more: somebody who has never met a talk may wait for it. */
export const WAITS = 180;

/** What a talk is shown on (`panel.ts`; the tests have one of their own). */
export interface Panel {
  open(turned: boolean): void;
  /** Lay down what has changed: the two cels and the line's words. */
  show(raven: Painted | null, viking: Painted | null, words: Painted | null): void;
  /** A small mark at the foot of the balloon: there is more. */
  more(): void;
  close(): void;
  /** A touch on it since the last asking. */
  touched(): boolean;
}
export interface Hand {
  held: { left: boolean; right: boolean };
  pressed(a: Action): boolean;
  endStep?(): void;
  pollPad?(): void;
}
/** What a held step comes to: the talk stands; it is said, or left, and the game goes on; left with a move or a jump, which is taken in this very step. */
export type Goes = "holds" | "over" | "moves";

export function createTalk(o: {
  lines: readonly Line[];
  acts: readonly Acted[];
  /** The line that is wanted first: the second where the first is his call. Until its faces are painted he does not begin. */
  first?: number;
  lang: () => Lang;
  calm: () => boolean;
  panel: Panel;
  /** For one who hears the page read out. */
  say(text: string): void;
  /** Said to its end. */
  told(): void;
}) {
  const cels = new Map<string, Painted>();
  const words = new Map<string, Painted>();
  const begun = new globalThis.Set<number>();
  let open = false;
  let turned = false;
  let done = false;
  let n = 0;
  let t = 0;
  let age = 0;
  let atEnd: (() => void) | undefined;
  /** He heard some of it and went. */
  let left = false;
  const last: Record<"raven" | "viking" | "words", Painted | null> = { raven: null, viking: null, words: null };

  /** What is painted of what is wanted: the cel itself, or while it is not there the face it goes to, or the last one. */
  const cel = (who: "raven" | "viking") => {
    const name = celAt(o.acts[n], who, t, o.calm());
    const got = cels.get(`${who}/${name}`) ?? cels.get(`${who}/${name.replace(/~$/, "").replace(/^.*>(.*):\d$/, "$1")}`);
    return got ?? last[who];
  };
  const lay = () => {
    const now = { raven: cel("raven"), viking: cel("viking"), words: words.get(`${n}/${turned}`) ?? null };
    if (now.raven === last.raven && now.viking === last.viking && now.words === last.words) return;
    Object.assign(last, now);
    o.panel.show(now.raven, now.viking, now.words);
  };
  const line = () => {
    const { who, said } = o.lines[n];
    o.say(`${WHO[who][o.lang()]}: ${said[o.lang()]}`);
    lay();
  };
  const shut = () => {
    open = false;
    last.raven = last.viking = last.words = null;
    o.panel.close();
    const run = atEnd;
    atEnd = undefined;
    run?.();
  };

  return {
    /** Something has been painted. */
    take(p: Painted) {
      if (p.kind === "cel") cels.set(`${p.who}/${p.cel}`, p);
      else if (p.kind === "words") words.set(`${p.n}/${p.turned}`, p);
      else begun.add(p.n);
      if (open) lay();
    },
    /** All to be painted again (the screen turned, the language changed, dusk): what is there is no longer right. */
    anew() {
      cels.clear();
      words.clear();
      begun.clear();
    },
    get due() {
      return !done;
    },
    get ready() {
      return begun.has(0) && begun.has(o.first ?? 0);
    },
    get open() {
      return open;
    },
    /** The last time he heard some of it and went on, which is an answer: not here again. (In the first steps he had only not seen that it began.) */
    get left() {
      return left;
    },
    /** `left`: the viking stands to the left of the raven, as he mostly does: then so does his face. `from`: the line it begins with. */
    begin(at: { left: boolean; from?: number; atEnd?: () => void }) {
      if (open || done) return;
      open = true;
      turned = at.left;
      atEnd = at.atEnd;
      n = at.from ?? 0;
      t = age = 0;
      left = false;
      o.panel.open(turned);
      o.panel.touched();
      line();
    },
    /** One held step. */
    step(hand: Hand): Goes {
      if (!open) return "over";
      hand.pollPad?.();
      age++;
      t++;
      const touched = o.panel.touched();
      if (hand.held.left || hand.held.right || hand.pressed("left") || hand.pressed("right") || hand.pressed("dash") || ((hand.pressed("jump") || hand.pressed("up")) && age <= GRACE)) return (left = age > GRACE), shut(), "moves";
      const turns = touched || hand.pressed("jump") || hand.pressed("up") || hand.pressed("enter");
      // What turned a line does nothing else.
      hand.endStep?.();
      if (turns && age > GRACE) {
        if (n === o.lines.length - 1) {
          done = true;
          o.told();
          shut();
          return "over";
        }
        n++;
        t = 0;
        line();
      } else {
        lay();
        if (t === WAITS) o.panel.more();
      }
      return "holds";
    },
    /** Out of the picture at once, unsaid (another level, a restart). */
    drop() {
      if (open) (atEnd = undefined), shut();
    },
    get at() {
      return { n, t, age };
    }
  };
}
export type Talk = ReturnType<typeof createTalk>;

/** The job for the painter. */
export const jobOf = (lines: readonly Line[], acts: readonly Acted[], lang: Lang, set: Set, night: boolean, calm: boolean, place?: Job["place"]): Job => ({ set, acts, night, calm, place, lines: lines.map(({ who, said }) => ({ who, text: said[lang] })) });
