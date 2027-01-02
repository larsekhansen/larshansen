import { PLAYER } from "@larshansen/pixelkit/config";
import { POLE } from "@larshansen/pixelkit/checkpoint";
import type { Frame } from "@larshansen/pixelkit/frames";
import { paint } from "@larshansen/pixelkit/frames";
import type { Input } from "@larshansen/pixelkit/input";
import { R, mix, view } from "@larshansen/pixelkit/paint";
import { ENEMY as E, INK, ROLES } from "@larshansen/pixelkit/palette";
import * as HILL from "@larshansen/pixelkit/swatches/hill";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { CHAIR, SEAT, drawChair } from "../alive/chair";
import type { Play } from "../game/play";
import type { Once } from "../levels/types";
import type { Over } from "../page/over";
import { OVER_LEVEL } from "../page/turns";
import { outlined } from "../render/sprite";
import { BROTHER, BROTHER_MID } from "./brother";
import { AIR_MID, CROUCH, FEET, FLY, LAND, MID, SIT, WIDE as TURNS } from "./frames";
import { ANSWER, WINGS } from "./voices";
import { OVER, drawAnswer, drawFallen, drawLeaves, TALL } from "./wind";
import { createTakes } from "./takes";
import { TIRED, WORD } from "./word";

// What happens on Ekeberg the first time (order 153, ADR 0143): at the last flag he calls, and the right word comes back. He is gone before it is over, and this
// time he does not stop. At the end of the deck stands a chair with somebody in it; there the page opens (`page/over.ts`); and when the level is the viking's
// again the wind has stopped, a feather lies on the boards, and the rune he takes does not help.
//
// It is laid over the level and changes nothing in it: no tile, no count, no clock. It writes to the play in three places: what he could take and meet out there
// is moved out of the way (`bare`) and put back if nothing comes of it; he is put where the last picture leaves him; and the level is told that its wind has
// stopped (`Once.stop`). It is told when the rune is taken, and whoever goes before that has it to come, whole.

/** The call, in steps from its beginning: his bill open and shut; the word is heard; he is off, which is before it is over. */
export const CALLS = { open: 6, shut: 40, hears: 56, off: 64 } as const;
/** The quiet after Loki has gone: before one who has stood and looked; before one who has run on; and how long the raven has sat, before he calls. */
const QUIET = { stands: 26, runs: 8, sat: 8 } as const;
/** Whoever is this far past the flag has run on, and the raven after him, in good time to sit ahead of him when Loki has gone; how far ahead that is. */
const RUNS = 70;
const LEAVES_FLAG = 74;
const AHEAD = 134;
/** One who dashes (faster than a run, in the mean since the flag) is at the chair before Loki has gone. So the raven is after him at once, and quicker, and calls as soon as the scream is over. */
const DASHES = { over: 2.2, flies: 6.6, calls: 94 } as const;
/** Steps after the word that it is heard once more, further off, by one who has not come far; and how much of it is left. */
const AGAIN = { after: 210, much: 0.5 } as const;
/** Steps after the page before the leaves come that come before the wind. */
export const FALLS = 150;

/** His call, for the last time: lower than ever, and let fall. */
const CRY: readonly Voice[] = [
  ["t", "sawtooth", 233, 262, 0.14, 0.05], ["t", "square", 117, 131, 0.14, 0.026], ["n", 1300, 900, 0.14, 0.045],
  ["t", "sawtooth", 262, 156, 0.42, 0.055, 0.16], ["t", "square", 131, 78, 0.42, 0.03, 0.16], ["n", 1300, 500, 0.4, 0.045, 0.16]
];
const softer = (v: readonly Voice[], k: number): readonly Voice[] => v.map((p) => (p[0] === "t" ? ["t", p[1], p[2], p[3], p[4], p[5] * k, p[6]] : ["n", p[1], p[2], p[3], p[4] * k, p[5]]) as Voice);
const FAINTER = softer(ANSWER, 0.45);
/** The wind out there: short lengths of it, one over the other, so that it can stop in the middle of a gust. */
const WIND = [0, 1, 2, 3].map((k): readonly Voice[] => [["n", 420 + k * 90, 560 + ((k * 170) % 340), 0.55, 0.02 + k * 0.004], ["n", 900 + k * 60, 760, 0.5, 0.007]]);
const GUST: readonly Voice[] = [["n", 620, 900, 0.5, 0.034], ["n", 1500, 1100, 0.45, 0.01]];
/** A poster on a bar, under the first pictures. */
const FLAPS: readonly Voice[] = [["n", 340, 180, 0.05, 0.03], ["n", 900, 500, 0.03, 0.01, 0.045]];
const PAGE_WIND = WIND.map((v) => softer(v, 0.6));

const LEAF = [HILL.leaf, HILL.leafRed, HILL.leaf, mix(HILL.leaf, HILL.leafRed, 0.5)];
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** What it says to one who hears the game and does not see it. */
const HEARD = {
  call: { nb: "Ravnen: Vindr.", en: "The raven: Vindr." },
  answer: { nb: "Langt utenfra, i vinden, svarer noen: Váfuðr.", en: "From far out, in the wind, somebody answers: Váfuðr." },
  after: { nb: "Vinden har stoppet. To tomme stoler. På plankene ligger en svart fjær.", en: "The wind has stopped. Two empty chairs. On the boards lies a black feather." }
} as const;

type Phase = /** the level is as ever, but for what is out there */ "waits" | /** Loki; and then he calls */ "flag" | "calls" | /** the word, and after him */ "out" | "page" | "after" | /** nothing came of it: as today */ "none";

/** What is laid over a level, one time: this, or the talk in the lane (order 154, `again.ts`); as the page asks it (`alive/company.ts`). */
export interface Laid {
  visit(p: Play): void;
  leave(): void;
  look(): void;
  step(p: Play, give: () => { x: number; y: number } | null): void;
  readonly open: boolean;
  wait(input: Pick<Input, "pressed"> & Partial<Input>): number | null;
  turned(n: number): void;
  closing(): void;
  readonly still: boolean;
  jumps(): boolean;
  readonly looked: number | null;
  readonly speaks: boolean;
  readonly onFlag: number | null | undefined;
  draw(p: Play, alpha: number): void;
  /** The card is to go, and `then` is the map: true while he has something to do first (order 160). */
  stays?(then: () => void): boolean;
  /** Him, while it is this that moves him; null while it is the rules. */
  readonly pose?: Frame | null;
  /** The middle of the picture meanwhile. */
  readonly middle?: number | null;
  readonly state: unknown;
}
export interface OnceKit {
  sound(parts: readonly Voice[], x: number): void;
  /** The music, the bed and the places down for this many seconds. */
  hush(secs: number): void;
  /** Every effect to nothing at once, and back. */
  mute(on: boolean): void;
  say(text: string): void;
  lang(): "nb" | "en";
  over: Over;
  /** The rune is taken: it has been told. */
  told(): void;
  /** How far down the page's bar hangs, in CSS pixels. */
  bar?(): number;
  /** From where the page has just closed (`?debug&still`). */
  still?: boolean;
}

export function createOnce(o: OnceKit): Laid & { readonly state: { phase: Phase; [k: string]: any } } {
  let def: Once | null = null;
  let play: Play | null = null;
  let phase: Phase = "waits";
  let t = 0;
  let lives = 0;
  /** What was out there, and where. */
  let away: (() => void)[] = [];
  /** The step the flag was touched, or he came back to it; the step of the call; of the word; of its second time. */
  let from = 0;
  /** Where the viking was as it began, and when: how fast he goes, dashes and all, is read off it. */
  const met = { x: 0, t: 0 };
  let calls = -1;
  let word = -1;
  let again = -1;
  /** The step the page closed. */
  let since = 0;
  let snaps = false;
  let muted = 0;
  let runeAt: number | null = null;
  /** How high the word stands: in the sky under the page's bar, which over the deck is near him and by the flag is not. */
  let foot = 0;
  /** Steps the page has held the game; and whether the wind is heard under its picture. */
  let held = 0;
  let blowing = false;
  /** He takes the feather, when the card is gone. */
  let takes = createTakes(o);
  const him = { x: 0, y: 0, v: 0 };
  const b = { x: 0, y: 0, px: 0, py: 0, dir: 1 as 1 | -1, how: "sit" as "sit" | "fly" | "off" | "down" | "gone", since: 0, n: 1, x0: 0, y0: 0, x1: 0, y1: 0, v: 0, frame: SIT.level as Frame };
  const rim = {};
  const brotherRim = {};

  const flagTop = (p: Play) => ({ x: p.flags[def!.flag].x + 1, y: p.flags[def!.flag].bottom - POLE.h });
  /** Out there there is nothing to take and nobody to meet: out of reach, uncounted, and as they were if it comes to nothing. */
  const bare = (p: Play) => {
    for (const s of p.skilling) if (s.at === null && s.box.x >= def!.bare) (s.box.y += 1e5), away.push(() => void (s.box.y -= 1e5));
    for (const e of p.enemies) if (e.alive && e.home >= def!.bare) (e.x -= 1e5), (e.home -= 1e5), away.push(() => ((e.x += 1e5), (e.home += 1e5)));
  };
  const asEver = () => {
    away.forEach((f) => f());
    away = [];
    phase = "none";
  };
  const sit = (x: number, y: number) => Object.assign(b, { how: "sit", x, y, px: x, py: y, since: t });
  /** Over to (x, y) in `n` steps, in a bow over what is between. */
  const fly = (x: number, y: number, n: number) => Object.assign(b, { how: "fly", x0: b.x, y0: b.y, x1: x, y1: y, n: Math.max(1, Math.round(n)), since: t, dir: x < b.x ? -1 : 1 });
  /** By the flag again, as he is after a lost life or on a run kept: Loki has been there, and he has it to come. */
  const begins = (p: Play, at: { x: number; y: number }) => {
    phase = "flag";
    calls = word = again = -1;
    sit(at.x, at.y);
    b.dir = 1;
    from = p.t;
    Object.assign(met, { x: him.x, t: p.t });
  };

  const seen = (x: number, by = 6) => !view.w || (x > view.camX + by && x < view.camX + view.w - by);
  /** What he does till he calls, and from where: from the flag for one who stands there, and for whoever has run on from ahead of him, on the railing. */
  const waits = () => {
    const k = t - from;
    const runs = him.x > flagTop(play!).x + RUNS;
    if (b.how === "fly") return;
    const goes = Math.max(0, (him.x - met.x) / Math.max(1, t - met.t));
    const fast = runs && goes > DASHES.over;
    const due = fast ? DASHES.calls : def!.after;
    b.dir = b.how === "sit" && him.x < b.x - 8 && k > due ? 1 : b.dir;
    const passed = him.x > b.x + (runs ? 24 : 1e9);
    if ((runs && b.x < him.x) || passed) {
      if (k < LEAVES_FLAG && !fast) return;
      // So far ahead that he sits there when Loki has gone and the viking comes.
      const v = Math.max(fast ? goes : 0, Math.min(him.v, 2.1));
      const pace = fast ? DASHES.flies : 5.2;
      const least = Math.max(20, due - k);
      const n = Math.max(least, (him.x + AHEAD - b.x) / Math.max(1.6, pace - v));
      const x = Math.max(def!.rail.x0, Math.min(def!.rail.x1, him.x + v * n + AHEAD));
      if (x > b.x + 30) return void fly(x, def!.rail.y, Math.min(n, 150));
    }
    const quiet = k - due >= (runs ? QUIET.runs : QUIET.stands) && t - b.since >= QUIET.sat;
    if (!quiet || !o.over.ready) return;
    if (!seen(b.x) && him.x <= def!.rail.x1) {
      // Out of the picture ahead of one who ran and has stopped: he comes back to where he is seen.
      if (runs && Math.abs(him.v) < 0.4 && t - b.since > 30) {
        const x = Math.max(def!.rail.x0, Math.min(def!.rail.x1, him.x + AHEAD - 24));
        if (Math.abs(x - b.x) > 24) fly(x, def!.rail.y, 40);
      }
      return;
    }
    phase = "calls";
    calls = t;
    b.dir = 1;
  };
  const calling = () => {
    const k = t - calls;
    if (k === CALLS.open) o.sound(CRY, b.x), o.say(HEARD.call[o.lang()]);
    if (k === CALLS.hears) {
      word = t;
      // On a phone on its side the bar hangs so low that the word's head would be behind it.
      foot = Math.max(def!.floor - (him.x > def!.rail.x0 - 40 ? 68 : 84), view.camY + Math.ceil(((o.bar?.() ?? 0) * view.dpr) / view.k) + TALL);
      o.sound(ANSWER, him.x + 400);
      o.say(HEARD.answer[o.lang()]);
    }
    if (k >= CALLS.off) {
      phase = "out";
      Object.assign(b, { how: "off", since: t, v: 0.6, dir: 1 });
    }
  };
  /** Past the viking and out of the picture, up toward where it came from; and the next that is seen of him is that he comes down to the chair. */
  const flying = () => {
    const k = t - b.since;
    if (b.how === "fly") {
      const q = Math.min(1, k / b.n);
      const u = smooth(q) * 0.5 + q * 0.5;
      b.x = b.x0 + (b.x1 - b.x0) * u;
      b.y = b.y0 + (b.y1 - b.y0) * u - Math.sin(q * Math.PI) * Math.min(46, Math.abs(b.x1 - b.x0) * 0.16);
      if (k % 21 === 9 && seen(b.x)) o.sound(WINGS, b.x);
      if (q >= 1) sit(b.x1, b.y1);
      return;
    }
    const seat = { x: def!.chair - 5, y: def!.floor - SEAT.y };
    const nears = seat.x - (view.w || 216) * 0.66;
    if (b.how === "off") {
      b.v = Math.min(5.4, b.v + 0.32);
      if (k > 3) {
        b.x += b.v;
        b.y -= k < 34 ? 1.1 : 0.25;
        if (k % 6 === 4 && seen(b.x, -20)) o.sound(WINGS, b.x);
      }
      if (b.x > Math.min(view.camX + (view.w || 216) + 40, seat.x - 40)) b.how = "gone";
      // The chair is in the picture before he is out of it: he goes on down to it from where he is.
      else if (k > 20 && him.x > nears) Object.assign(b, { how: "down", since: t, x0: b.x, y0: b.y, n: Math.max(44, Math.abs(seat.x - b.x) / 2.3) });
      return;
    }
    // The chair is just coming into the picture: he is there already, on his way down.
    if (b.how === "gone" && him.x > nears) Object.assign(b, { how: "down", since: t, x0: seat.x - 30, y0: seat.y - 70, n: 56, dir: 1 });
    if (b.how === "down") {
      const q = Math.min(1, (t - b.since) / b.n);
      b.x = b.x0 + (seat.x - b.x0) * (1 - (1 - q) ** 1.6);
      b.y = b.y0 + (seat.y - b.y0) * smooth(q);
      if (q >= 1) sit(seat.x, seat.y);
    }
  };

  /** The wind on the way out, and the leaves; stronger where the deck's own gust blows. */
  const blows = (p: Play) => {
    const k = t - calls;
    if (k % 24 === 0) o.sound(WIND[Math.floor(k / 24) % 4], him.x + 120);
    const gust = p.def.zones?.find((z) => z.beat && z.x < him.x && z.x + z.w > him.x);
    if (gust && k % 24 === 12) o.sound(GUST, him.x + 60);
  };

  const opens = (p: Play) => {
    const d = def!;
    const past = him.x >= d.opens + 72;
    if (him.x < d.opens || !o.over.ready || (!past && (!p.body.onGround || !!p.dash || !!p.sitting))) return;
    phase = "page";
    o.over.begin();
    stand(p);
  };
  /** Where the last picture leaves him: on his feet before the chairs, looking the way he came to go. */
  const stand = (p: Play) => {
    const d = def!;
    const x = d.stands - PLAYER.w / 2;
    p.dash = null;
    p.dashSpent = false;
    p.sitting = null;
    Object.assign(p.body, { x, y: d.floor - PLAYER.h, vx: 0, vy: 0, facing: 1, onGround: true });
    p.lastGround = { x: d.stands, bottom: d.floor };
    him.x = d.stands;
    him.y = d.floor;
    snaps = true;
  };
  const after = (p: Play) => {
    phase = "after";
    // The way here is behind him, and Loki long gone from his roof: also for one who jumped clean over the flag and never sent him off.
    p.raisedAt.forEach((up, k) => up === null && k <= def!.flag && (p.raisedAt[k] = p.t - 1000));
    since = p.t;
    b.how = "gone";
    word = again = -1;
    def!.stop(p.t);
  };

  return {
    /** The level begins, or begins again. */
    visit(p: Play) {
      const d = p.def.ravens?.once ?? null;
      if (o.over.open) o.over.leave();
      def = d;
      play = p;
      away = [];
      calls = word = again = -1;
      runeAt = null;
      takes = createTakes(o);
      phase = "waits";
      if (muted) o.mute(false), (muted = 0);
      if (!d) return;
      t = p.t;
      lives = p.lives;
      him.x = p.body.x + PLAYER.w / 2;
      him.y = p.body.y + PLAYER.h;
      him.v = 0;
      bare(p);
      if (o.still) {
        stand(p);
        after(p);
      }
    },
    /** For another level: nothing more of it. */
    leave() {
      o.over.leave();
      def?.stop(null);
      if (muted) o.mute(false), (muted = 0);
      def = play = null;
    },
    look: () => o.over.look(),
    step(p: Play, give: () => { x: number; y: number } | null) {
      if (!def || p !== play) return;
      const [x, y] = [p.body.x + PLAYER.w / 2, p.body.y + PLAYER.h];
      const back = phase !== "after" && (p.t < t || p.lives < lives || Math.abs(x - him.x) > 90);
      him.v = back ? 0 : him.v * 0.8 + (x - him.x) * 0.2;
      him.x = x;
      him.y = y;
      t = p.t;
      lives = p.lives;
      b.px = b.x;
      b.py = b.y;
      if (muted && --muted === 0) o.mute(false);
      if (phase === "none") return;
      if (phase === "waits") {
        const up = p.raisedAt[def.flag] ?? (him.x > def.rail.x0 ? -1 : null);
        if (up === null) return;
        // (A run kept through a reload stands at the flag, or on the bench out there, with the flag up long since.)
        const at = give();
        const top = flagTop(p);
        begins(p, him.x > def.rail.x0 ? { x: Math.min(def.rail.x1, him.x + 90), y: def.rail.y } : at && Math.abs(at.x - top.x) < 6 ? at : top);
        from = up < 0 || t - up > 60 ? t - def.after : up;
      } else if (back && phase !== "page") begins(p, him.x > def.rail.x0 ? { x: Math.min(def.rail.x1, him.x + 90), y: def.rail.y } : flagTop(p)), (from = t - def.after);
      // The pictures did not come: the level as it always is, and this for another time.
      if ((phase === "flag" || phase === "waits") && !o.over.ready && him.x > def.rail.x1 - 16) return asEver();
      if (phase === "flag") waits();
      if (phase === "calls") calling();
      if (b.how !== "sit") flying();
      if (phase === "calls" || phase === "out") {
        if (t - calls >= CALLS.open) o.hush(0.25), blows(p);
        if (phase === "out" && again < 0 && t - word > AGAIN.after && him.x < def.chair - 190) (again = t), o.sound(FAINTER, him.x + 400);
        opens(p);
      }
      // Whoever came so fast that he has not been called: the page all the same.
      else if (phase === "flag" && him.x >= def.opens) opens(p);
      if (phase === "after") {
        o.hush(0.25);
        if (p.runeAt !== null && runeAt === null) (runeAt = p.runeAt), o.told();
        takes.step(p);
      }
    },
    /** The page is up, and holds the game. */
    get open() {
      return o.over.open;
    },
    /** One held step: null when it is not this that holds it, 1 while it is, 0 when the level is his again. */
    wait(input: Pick<Input, "pressed"> & Partial<Input>): number | null {
      if (!o.over.open) return null;
      input.pollPad?.();
      if (input.pressed("jump") || input.pressed("up") || input.pressed("enter")) o.over.press();
      // What he held as he came, and what is pressed while the page is up, is not the viking's.
      input.clear?.();
      o.hush(0.25);
      const k = held++;
      if (phase === "page" && blowing) {
        if (k % 26 === 0) o.sound(PAGE_WIND[Math.floor(k / 26) % 4], him.x);
        if (k % 53 === 20 || k % 131 === 44 || k % 131 === 52) o.sound(FLAPS, him.x + 30);
      }
      if (o.over.step()) return 1;
      if (input.held) Object.assign(input.held, o.over.held());
      return 0;
    },
    /** A picture has come up: what is heard under it. At the hand everything stops, in the middle of a gust. */
    turned(n: number) {
      const was = blowing;
      blowing = n < OVER_LEVEL.indexOf("hand");
      if (was && !blowing) o.mute(true), (muted = 1);
      if (!was && blowing && muted) o.mute(false), (muted = 0);
    },
    /** The last picture is turned, or he has left it: the level under it is as it will be from now on. */
    closing() {
      if (phase !== "page" || !play) return;
      stand(play);
      after(play);
      blowing = false;
      held = 0;
      // What was in the air as the hand came has long died away.
      if (muted) muted = 2;
      o.say(HEARD.after[o.lang()]);
    },
    /** The wind has stopped: no cheer, nothing that shines, and a card that says where he was. */
    get still() {
      return phase === "after";
    },
    stays: (then) => phase === "after" && runeAt !== null && takes.begins(def!.feather, then),
    get pose() {
      return takes.pose;
    },
    get middle() {
      return takes.middle;
    },
    /** The camera is to be where he is, at once. */
    jumps() {
      const was = snaps;
      snaps = false;
      return was;
    },
    /** Where he sits, for a viking who has stopped where he is just out of the picture (by the view's sign he is): the view looks that way for as long as he calls. */
    get looked() {
      return def && b.how === "sit" && Math.abs(him.v) < 0.4 && (phase === "calls" || (phase === "flag" && t - from > def.after - 10)) ? b.x : null;
    },
    /** From the flag till he has called and been answered: nobody else has the words. (Both of order 154's newcomers stood by the view's sign, which showed its dots and said nothing.) */
    get speaks() {
      return !!def && (phase === "flag" || phase === "calls" || (phase === "out" && t - word < OVER));
    },
    get onFlag() {
      return def && (phase === "flag" || phase === "calls") && b.how === "sit" && Math.abs(b.x - flagTop(play!).x) < 2 ? def.flag : null;
    },
    draw(p: Play, alpha: number) {
      if (!def || p !== play || phase === "none") return;
      const d = def;
      const on = (x: number, r = 24) => !view.w || (x > view.camX - r && x < view.camX + view.w + r);
      const last = phase === "after";
      if (phase === "waits") return on(d.chair) ? seated(d) : undefined;
      if (last) {
        // (Under the card too, where no step comes: nothing takes up again before he is on the map.)
        o.hush(0.25);
        if (on(d.poster)) poster(d.poster, d.floor);
        if (on(d.second)) chair(d.second, d.floor, 1);
        if (on(d.chair)) chair(d.chair, d.floor, -1);
        if (takes.lies) feather(d.feather, d.floor);
        takes.draw();
        drawFallen(p.t - since - FALLS, d.opens - 60, d.feather + 66, d.floor, LEAF);
        return;
      }
      if (on(d.chair)) seated(d);
      if (phase === "calls" || phase === "out") drawLeaves(t, Math.min(1, (t - calls) / 90), d.floor, LEAF);
      if (word >= 0) drawAnswer(t - word, view.camX + view.w, foot);
      if (again >= 0) drawAnswer(t - again, view.camX + view.w, def!.floor - 74, AGAIN.much);
      if (b.how === "gone") return;
      const f = view.reduced ? 1 : alpha;
      const [x, y] = [Math.round(b.px + (b.x - b.px) * f), Math.round(b.py + (b.y - b.py) * f)];
      if (!on(x, 40)) return;
      if (b.how === "sit") {
        outlined(() => paint((b.frame = posed()), x - MID, y - FEET, b.dir, TURNS), rim, ROLES.calm);
        if (phase === "calls") said(x, y);
        return;
      }
      const k = t - b.since;
      if ((b.how === "off" || b.how === "fly") && k < 4) return void outlined(() => paint(CROUCH, x - MID, y - FEET, b.dir, TURNS), rim, ROLES.calm);
      if (b.how === "fly" && k > b.n - 9) return void outlined(() => paint(LAND, x - MID, y - FEET, b.dir, TURNS), rim, ROLES.calm);
      const landing = b.how === "down" && k > b.n - 11;
      const beat = b.how === "down" ? (Math.floor(k / 6) % 5 < 2 ? 1 : Math.floor(k / 5) % 4) : Math.floor(k / (b.how === "off" ? 3 : 4)) % 4;
      outlined(() => (landing ? paint(LAND, x - MID, y - FEET, b.dir, TURNS) : paint(FLY[view.reduced ? 1 : beat], x - AIR_MID[0], y - 6 - AIR_MID[1], b.dir, 2 * AIR_MID[0] + 1)), rim, ROLES.calm);
    },
    /** For the tests, and `?debug`. */
    get state() {
      return { phase, bird: { x: b.x, y: b.y, how: b.how }, calls, word, again, since, ready: o.over.ready, open: o.over.open, id: OVER_LEVEL[o.over.at], takes: takes.state };
    }
  };

  function posed(): Frame {
    const blink = t % 127 < 4;
    if (phase !== "calls") return blink ? SIT.shut : phase === "flag" && t - from > def!.after - 70 ? SIT.dry : SIT.level;
    const k = t - calls;
    return k < CALLS.open ? SIT.tall : k < CALLS.shut ? SIT.call : k < CALLS.hears ? SIT.backdry : k < CALLS.hears + 3 ? SIT.tall : SIT.hopes;
  }
  /** «Vindr.», small, by his bill. */
  function said(x: number, y: number) {
    const a = t - calls;
    if (a < CALLS.open || a >= CALLS.hears) return;
    const [wx, wy] = [x + 12, y - 30];
    const gone = a > CALLS.shut + 4 ? Math.floor(((a - CALLS.shut - 4) / (CALLS.hears - CALLS.shut - 4)) * WORD.w) : 0;
    const left = TIRED.filter(([cx, , n]) => cx + n > gone).map(([cx, cy, n]) => [wx + Math.max(cx, gone), wy + cy, n - Math.max(0, gone - cx)] as const);
    for (const [cx, cy, n] of left) R(cx - 1, cy, n + 2, 1, WORD.dark), R(cx, cy - 1, n, 3, WORD.dark);
    for (const [cx, cy, n] of left) R(cx, cy, n, 1, WORD.ink);
  }
  /** The one chair, and somebody small in it who looks toward whoever comes. */
  function seated(d: Once) {
    chair(d.chair, d.floor, -1);
    const k = t % 190;
    const near = b.how === "down" || (b.how === "sit" && phase === "out");
    const f = near ? BROTHER.up : k > 120 && k < 160 ? BROTHER.tips : BROTHER.sits;
    outlined(() => paint(f, d.chair + 3 - BROTHER_MID, d.floor - SEAT.y - FEET, -1, 2 * BROTHER_MID + 1), brotherRim, ROLES.calm);
  }
}

/** The chair as it is everywhere (`alive/chair.ts`), and the evening's light along the top of its back and the edge of its seat, as on the page: it stands against a dark hill. */
function chair(x: number, floor: number, faces: 1 | -1) {
  drawChair(x, floor, faces, false);
  const l = x - CHAIR.w / 2;
  const back = faces < 0 ? l + 14 : l + 1;
  R(back, floor - CHAIR.h, 5, 1, LIT);
  R(faces < 0 ? back : back + 4, floor - CHAIR.h, 1, 13, LIT);
  R(faces < 0 ? l : l + 6, floor - SEAT.y, 14, 1, LIT);
}
const LIT = "#d99a78";

/** One black feather on the boards: thin, a hand long, its bare quill out. (As long as he is, and with the light round it that he has, a newcomer took it for the dead bird himself.) */
function feather(x: number, floor: number) {
  FEATHER.forEach((row, dy) => {
    for (let k = 0; k < row.length; k++) if (row[k] !== ".") R(x - 5 + k, floor - FEATHER.length + dy, 1, 1, QUILL[row[k]]);
  });
}
const FEATHER = [
  ".........S.",
  "......SSkk.",
  "...SSkkkk..",
  "..Skkk.k...",
  "qq........."
];
const QUILL: Record<string, string> = { k: INK, S: "#8f97c4", q: "#e6e0ee" };

/** Loki's tour poster on the stand he brought: it hangs straight down. */
function poster(x: number, floor: number) {
  const [top, w, h] = [floor - 50, 20, 30];
  const l = x - w / 2;
  R(x + 11, top - 3, 1, 53, mix(INK, "#8a86a0", 0.35));
  R(x + 7, floor - 1, 9, 1, mix(INK, "#8a86a0", 0.35));
  R(l - 1, top - 3, 23, 1, mix(INK, "#8a86a0", 0.55));
  R(l, top - 2, w, h, E.plumDark);
  R(l + 1, top - 2, w - 2, h - 1, E.plum);
  // His sun, in its shades; Oslo struck out; and everywhere else.
  for (const [dx, dy, n] of [[8, 2, 4], [7, 3, 6], [6, 4, 8], [6, 5, 8]] as const) R(l + dx, top + dy, n, 1, E.magenta);
  for (const dx of [5, 9, 14]) R(l + dx, top, 1, 2, E.magenta);
  R(l + 6, top + 6, 8, 1, INK);
  R(l + 4, top + 11, 12, 2, E.plumLight);
  R(l + 3, top + 11, 14, 1, E.lime);
  for (const [dx, dy, n] of [[3, 16, 14], [5, 20, 10], [3, 24, 14]] as const) R(l + dx, top + dy, n, 2, mix(E.plumLight, "#ffffff", 0.35));
}
