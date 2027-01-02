import { PLAYER } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import type { Voice } from "@larshansen/pixelkit/sfx";
import type { Play } from "../game/play";
import type { Sound } from "../page/homeward";
import type { Loki } from "../game/loki";
import { createFront } from "./front";
import type { Laid, OnceKit } from "./once";
import { CROAK } from "./raven";
import type { Talk } from "./talk";
import { ANSWER } from "./voices";

// The last show (order 157, ADR 0156), once: laid over the level as `once.ts` is over Ekeberg, and like that it changes nothing in it: no tile, no count, no
// clock, and not a step of the fight. When Loki has gone the page opens (`page/over.ts`, `HOMEWARD`), and when it goes the level's card is put down as ever.
// It is told when the last picture comes up. Whoever leaves before that has it to come, whole.

const louder = (v: readonly Voice[], high: number, loud: number, after = 0): readonly Voice[] =>
  v.map((p) => (p[0] === "t" ? ["t", p[1], p[2] * high, p[3] * high, p[4], p[5] * loud, (p[6] ?? 0) + after] : ["n", p[1] * high, p[2] * high, p[3], p[4] * loud, (p[5] ?? 0) + after]) as Voice);

/** What is heard on the page. He draws his breath, and there is the small dry sound of a bill that shuts on nothing. */
const SOUNDS: Readonly<Record<Sound, readonly Voice[]>> = {
  breath: [["n", 900, 2100, 0.34, 0.016], ["n", 1700, 2900, 0.26, 0.008, 0.08]],
  click: [["n", 2600, 1500, 0.02, 0.03], ["t", "square", 210, 150, 0.02, 0.008], ["n", 420, 300, 0.07, 0.01, 0.16]],
  // The viking: a man, out of practice. Up at the end, for it is a question.
  call: [
    ["t", "triangle", 165, 196, 0.2, 0.08], ["t", "sawtooth", 165, 196, 0.2, 0.018], ["n", 900, 1300, 0.08, 0.016],
    ["t", "triangle", 185, 262, 0.5, 0.085, 0.22], ["t", "sawtooth", 185, 262, 0.46, 0.018, 0.22], ["n", 1200, 700, 0.3, 0.008, 0.3]
  ],
  // His brother's own voice (`ANSWER`), a word longer than last time, and it thinks that it has to carry further than it does.
  answer: [
    ["n", 90, 260, 0.5, 0.05], ["t", "sine", 62, 120, 0.4, 0.05],
    // (The board it takes with it: loose, and down again.)
    ["t", "triangle", 210, 120, 0.05, 0.05, 0.1], ["n", 900, 400, 0.04, 0.03, 0.1], ["t", "triangle", 260, 180, 0.05, 0.06, 0.54], ["n", 1200, 500, 0.03, 0.03, 0.54], ["t", "triangle", 240, 190, 0.03, 0.03, 0.64],
    ...louder(ANSWER, 1.06, 1.7, 0.34),
    ["t", "triangle", 660, 880, 0.12, 0.085, 0.84], ["t", "sawtooth", 1320, 1760, 0.1, 0.018, 0.84],
    ...louder(ANSWER, 0.5, 0.35, 0.62)
  ],
  says: louder(CROAK, 0.8, 0.8),
  typisk: louder(CROAK, 0.72, 0.85),
  // The wind, which has been gone since Ekeberg: it is there before anything moves in it.
  wind: [["n", 240, 620, 1.1, 0.03], ["n", 520, 900, 0.9, 0.022, 0.35], ["n", 1300, 800, 0.8, 0.01, 0.5], ["n", 700, 300, 1.1, 0.024, 0.95]],
  quill: [["n", 2100, 3200, 0.06, 0.016], ["n", 1700, 2600, 0.05, 0.013, 0.11], ["n", 2300, 3400, 0.07, 0.015, 0.2]],
  ruffle: [["n", 1500, 900, 0.1, 0.018], ["n", 1100, 1700, 0.12, 0.016, 0.1], ["n", 1600, 800, 0.1, 0.012, 0.24]],
  worked: louder(ANSWER, 0.8, 0.75),
  forget: louder(ANSWER, 0.72, 0.7),
  bends: [["n", 900, 500, 0.12, 0.016], ["t", "triangle", 980, 700, 0.03, 0.02, 0.2], ["t", "triangle", 1240, 900, 0.025, 0.014, 0.27]],
  // Wood, and then what stood on it.
  sits: [["t", "triangle", 120, 62, 0.16, 0.11], ["n", 420, 160, 0.14, 0.06], ...[0.1, 0.17, 0.22, 0.31, 0.45, 0.52].flatMap((d, k): Voice[] => [["t", "triangle", 1900 - k * 170, 1300 - k * 90, 0.03, 0.03 - k * 0.003, d], ["n", 3200, 2200, 0.015, 0.014, d]])],
  asks: [["t", "triangle", 175, 165, 0.12, 0.06], ["t", "triangle", 165, 156, 0.1, 0.055, 0.16], ["t", "triangle", 175, 233, 0.26, 0.06, 0.29], ["t", "sawtooth", 175, 233, 0.24, 0.011, 0.29]],
  again: louder(ANSWER, 0.95, 0.8),
  cap: [["t", "triangle", 1560, 1180, 0.035, 0.05], ["n", 3000, 1800, 0.02, 0.026], ["t", "triangle", 1180, 980, 0.05, 0.02, 0.03]]
};

/** Up off the planks and down on a chair. */
const RUFFLE: readonly Voice[] = [["n", 1500, 900, 0.07, 0.02], ["n", 1200, 800, 0.07, 0.016, 0.1], ["t", "triangle", 190, 120, 0.04, 0.014, 0.28]];
/** So long he stands there plain, in the quiet after the last of the lights, before he says anything. */
const ASKS = 70;

type Phase = /** nothing of it yet */ "waits" | /** Loki has gone */ "gone" | "page" | "done" | "none";

export function createHome(o: OnceKit & { /** What Loki asks. */ question?: () => Pick<Talk, "ready" | "open" | "begin"> | undefined }): Laid & { atEnd(then: () => void): boolean; asks(): boolean } {
  const front = createFront({ ruffle: (x) => o.sound(RUFFLE, x) });
  /** He is going to ask it; he has. */
  let asks = false;
  let asked = false;
  let play: Play | null = null;
  let phase: Phase = "none";
  /** The last picture has come up on this visit: what comes after it says nothing more (order 159, ADR 0163). */
  let went = false;
  let then: (() => void) | null = null;
  let held = 0;
  /** Where the page was a step ago: what stands still is not heard again. */
  let was = "";
  /** How long the page is waited for, when Loki has gone before it is painted. */
  let waited = 0;
  /** The address straight at the page. */
  const straight = typeof location !== "undefined" && new URLSearchParams(location.search).has("debug") && new URLSearchParams(location.search).has("homeward");

  const middle = () => view.camX + view.w / 2;
  const begin = () => {
    phase = "page";
    held = 0;
    o.over.begin();
  };
  /** Nothing comes of it, or it is over: what was to come next does. */
  const ends = () => {
    phase = "done";
    const f = then;
    then = null;
    f?.();
  };

  return {
    visit(p) {
      if (o.over.open) o.over.leave();
      play = p;
      phase = p.def.last ? "waits" : "none";
      then = null;
      waited = 0;
      asks = asked = went = false;
      phase === "waits" ? front.visit(p) : front.leave();
    },
    leave() {
      front.leave();
      o.over.leave();
      play = null;
      phase = "none";
      then = null;
    },
    look: () => o.over.look(),
    step(p) {
      if (p !== play) return;
      if (phase === "waits") {
        front.step(p);
        const s = p.boss!.state as Loki;
        const q = o.question?.();
        if (asks && !asked && s.phase === "plain" && p.t - s.since >= ASKS && q) (asked = true), q.begin({ left: s.x < p.def.last!.chairs[1] });
      }
      if (phase === "waits" && straight && o.over.ready) begin();
      // Closed between two held steps (the phone's own back): that is an end too.
      if (phase === "page" && !o.over.open) ends();
      // He has gone. If there is no picture to show by now there will be none: the card, and this for another time.
      if (phase === "gone") {
        if (o.over.ready) begin();
        else if (++waited > 240) ends();
      }
    },
    atEnd(f) {
      if (phase !== "waits") return false;
      then = f;
      phase = "gone";
      return true;
    },
    /** The last of it has come off. Does he ask it? Then he says nothing else, and does nothing but stand there. (Where it is not painted by now he says and does what he always did.) */
    asks() {
      asks = phase === "waits" && !!o.question?.()?.ready;
      if (asks) front.quiet(true);
      return asks;
    },
    get open() {
      return o.over.open;
    },
    wait(input) {
      if (!o.over.open) return null;
      input.pollPad?.();
      if (input.pressed("jump") || input.pressed("up") || input.pressed("enter")) o.over.press();
      input.clear?.();
      const home = o.over.home!;
      // There is no music, no water and no town: there is nobody to hear it. And when the wind is back, so are they.
      if (!home.blows) o.hush(0.25);
      held++;
      if (!o.over.step()) return phase === "page" && ends(), 0;
      const at = `${home.id} ${home.t}`;
      const heard = at === was ? null : home.sound;
      was = at;
      if (heard) o.sound(SOUNDS[heard], middle());
      return 1;
    },
    turned(n) {
      if (o.over.home && n === o.over.home.last) (went = true), o.told(), front.leave();
    },
    closing() {},
    get still() {
      return went;
    },
    jumps: () => false,
    get looked() {
      return phase === "waits" ? front.looked : null;
    },
    get speaks() {
      return phase === "page" || phase === "gone";
    },
    onFlag: null,
    draw() {},
    get state() {
      const h = o.over.home;
      return { phase, asked, front: front.state, n: o.over.at, beat: h?.id, t: h?.t, word: h?.word, ready: o.over.ready, open: o.over.open, held, him: play ? play.body.x + PLAYER.w / 2 : 0 };
    }
  };
}
