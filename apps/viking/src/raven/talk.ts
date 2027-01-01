import type { Action } from "@larshansen/pixelkit/input";
import type { Lang } from "../page/said";
import { AWAY, HUSH, celAt, hushAt, nearAt, type Acted } from "./acts";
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

/** Into the feather (order 155): a press that came before this step was on its way before anybody had seen the picture, and is not heard; unless it is held for `long`. */
export const UNSEEN = { till: 24, long: 45 } as const;

/** As soon as a line can have been read (order 156) a small mark says that it waits: so many steps and so many a letter, and never later than `most`, three seconds. */
export const READ = { least: 30, letter: 2.5, most: 180 } as const;
export const readBy = (said: string) => Math.round(Math.min(READ.most, READ.least + READ.letter * said.length));

/** What the pad's large button does just now (order 156), and so says: what it always does, in the first steps; turns the line; or nothing, where nobody is to hurry them. */
export type Press = "jumps" | "turns" | "nothing";

/** What a talk is shown on (`panel.ts`; the tests have one of their own). */
export interface Panel {
  open(turned: boolean): void;
  /** Lay down what has changed: the two cels and the line's words; or one picture of them both in place of the cels. */
  show(raven: Painted | null, viking: Painted | null, words: Painted | null, near?: Painted | null): void;
  /** A small mark at the foot of the balloon: there is more. */
  more(): void;
  /** What a press comes to, whenever it changes. */
  press?(does: Press): void;
  /** Where they sit by a fire: it burns lower (0), higher (1), or as it mostly does. */
  burn?(as: 0 | 1 | null): void;
  close(slowly?: boolean): void;
  /** A touch on it since the last asking. */
  touched(): boolean;
}
/** How a talk ends that is let be quiet after its last line (order 152): the steps that line has at the least, also for whoever turns it sooner; and then the steps with nothing said. */
export interface Rests {
  least: number;
  quiet: number;
}
/** A small fire's light: mostly as it is, now and then lower or higher for a moment, never in a beat. */
export const burning = (t: number): 0 | 1 | null => {
  const v = Math.sin(t * 0.13) + 0.8 * Math.sin(t * 0.29 + 1.3) + 0.6 * Math.sin(t * 0.067 + 0.5);
  return v > 1 ? 1 : v < -1 ? 0 : null;
};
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
  /** It is let be quiet after its last line. */
  rests?: Rests;
  /** They sit by a fire. */
  fire?: boolean;
  /** It comes straight after a fight, and each time he gets there (order 157): what was pressed before it was there is not for it, however long it is held; and it is never done with. */
  every?: boolean;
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
  /** The step a press to the side began at that is not heard, or 0. */
  let early = 0;
  /** The step of a silence somebody pressed in, and he looked at them; or -1. */
  let asked = -1;
  let atEnd: (() => void) | undefined;
  /** The step of the last line at which its words go; -1 while nobody has turned it. */
  let goes = -1;
  let heard: ((n: number) => void) | undefined;
  let does: Press | null = null;
  /** He heard some of it and went. */
  let left = false;
  const last: Record<"raven" | "viking" | "words" | "near", Painted | null> = { raven: null, viking: null, words: null, near: null };

  /** What is painted of what is wanted: the cel itself, or while it is not there the face it goes to, or the last one. */
  const cel = (who: "raven" | "viking") => {
    const { hushes } = o.acts[n];
    const now = celAt(o.acts[n], who, t, o.calm());
    const name = who === "raven" && hushes && asked >= 0 && t - asked < HUSH.looks ? hushAt(hushes, now, t - asked, o.calm()) : now;
    const got = cels.get(`${who}/${name}`) ?? cels.get(`${who}/${name.replace(/~$/, "").replace(/^.*>(.*):\d$/, "$1")}`);
    return got ?? last[who];
  };
  /** The button says what it does: nothing while nobody is to hurry them, also where a press would end the quiet after the last line, for it asks for none. */
  const press = () => {
    const { goes: by, late = 0 } = o.acts[n];
    const now: Press = by !== undefined || goes >= 0 || (age <= UNSEEN.till && (o.every || !!o.acts[0].near)) ? "nothing" : age < GRACE ? "jumps" : t < late ? "nothing" : "turns";
    if (now !== does) o.panel.press?.((does = now));
  };
  const lay = () => {
    press();
    const { near, hushes, late = 0, gone = Infinity } = o.acts[n];
    const look = near && (hushes && asked >= 0 && t - asked < HUSH.looks ? hushes : nearAt(near, t));
    const silent = (goes >= 0 && t >= goes) || t < late || t >= gone;
    const now = { raven: near ? null : cel("raven"), viking: near ? null : cel("viking"), words: silent ? null : words.get(`${n}/${turned}`) ?? null, near: near ? cels.get(`near/${look}`) ?? last.near : null };
    if (now.raven === last.raven && now.viking === last.viking && now.words === last.words && now.near === last.near) return;
    Object.assign(last, now);
    o.panel.show(now.raven, now.viking, now.words, now.near);
  };
  const aloud = () => {
    const { who, said } = o.lines[n];
    o.say(`${WHO[who][o.lang()]}: ${said[o.lang()]}`);
  };
  const line = () => {
    if (!o.acts[n].late) aloud();
    lay();
  };
  const next = () => {
    n++;
    t = 0;
    asked = -1;
    line();
    heard?.(n);
  };
  const shut = (slowly = false) => {
    open = false;
    last.raven = last.viking = last.words = last.near = null;
    o.panel.close(slowly);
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
    begin(at: { left: boolean; from?: number; atEnd?: () => void; /** A line has been turned to the next, the `n`th. */ turns?: (n: number) => void }) {
      if (open || done) return;
      open = true;
      turned = at.left;
      atEnd = at.atEnd;
      heard = at.turns;
      n = at.from ?? 0;
      t = age = early = 0;
      asked = -1;
      left = false;
      goes = -1;
      does = null;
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
      if (o.fire && !o.calm()) o.panel.burn?.(burning(age));
      const touched = o.panel.touched();
      const on = hand.held.left || hand.held.right || hand.pressed("left") || hand.pressed("right") || hand.pressed("dash");
      const unseen = (o.every || !!o.acts[0].near) && age <= UNSEEN.till;
      if (!on) early = 0;
      else if (unseen) early ||= age;
      if ((on && (!early || (age - early >= UNSEEN.long && !o.every))) || ((hand.pressed("jump") || hand.pressed("up")) && age <= GRACE && !unseen)) return (left = age > GRACE), shut(), "moves";
      const turns = touched || hand.pressed("jump") || hand.pressed("up") || hand.pressed("enter");
      // What turned a line does nothing else.
      hand.endStep?.();
      const { goes: by, gone = 0, late = 0, hushes } = o.acts[n];
      // Nobody hurries a silence; whoever does not want it can go. But whoever presses is looked at: it has not stuck, he listens, or thinks.
      if (turns && hushes && (by !== undefined ? t >= gone : t < late - HUSH.looks) && (asked < 0 || t - asked >= HUSH.looks + HUSH.again)) asked = t;
      if (by !== undefined) {
        if (t >= by && begun.has(n + 1)) next();
        else lay();
        return "holds";
      }
      if (t === late && late) aloud();
      if (turns && age > (o.every ? UNSEEN.till : GRACE) && t >= late) {
        if (n === o.lines.length - 1) {
          // It is let be quiet; and whoever does not want that has only to press once more, or to go.
          const waits = !!o.rests && goes < 0;
          if (!done && goes < 0) (done = !o.every), o.told();
          if (waits) return (goes = Math.max(t, o.rests!.least)), lay(), "holds";
          shut();
          return "over";
        }
        next();
      } else {
        if (goes >= 0 && t >= goes + o.rests!.quiet) return shut(true), "over";
        lay();
        if (t === readBy(o.lines[n].said[o.lang()]) + late && goes < 0) o.panel.more();
      }
      return "holds";
    },
    /** The last line stands, or has stood, and it is to be quiet round it. */
    get rests() {
      return open && !!o.rests && n === o.lines.length - 1;
    },
    /** He has his back to whoever he says it to (order 156). */
    get away() {
      return open && AWAY.has(celAt(o.acts[n], "raven", t, true).replace(/~$/, ""));
    },
    /** The music and the place's own sounds are away. */
    get hushed() {
      return open && t < (o.acts[n].hush ?? 0);
    },
    /** They are by the lake, and it is heard just now (order 156); and in this step something has been up for air. */
    get laps() {
      return open && t < (o.acts[n].laps ?? 0);
    },
    get plips() {
      return open && t === o.acts[n].plip;
    },
    /** They sit by a fire: it is heard. */
    fire: !!o.fire,
    /** It begins with the one picture of them both: he calls into the feather. */
    into: !!o.acts[0].near,
    /** Everything it begins its lines with is there. */
    get painted() {
      return begun.size === o.lines.length;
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
export const jobOf = (lines: readonly Line[], acts: readonly Acted[], lang: Lang, set: Set, night: boolean, calm: boolean, place?: Job["place"]): Job => ({ set, acts, night, calm, place, lines: lines.map(({ who, said }) => ({ who: who === "loki" ? "viking" : who, text: said[lang] })) });
