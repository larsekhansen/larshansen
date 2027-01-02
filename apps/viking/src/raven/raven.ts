import { PLAYER } from "@larshansen/pixelkit/config";
import { carrierAt } from "@larshansen/pixelkit/carrier";
import { POLE, HOIST_STEPS } from "@larshansen/pixelkit/checkpoint";
import { frame, paint, type Frame } from "@larshansen/pixelkit/frames";
import { R, light, view } from "@larshansen/pixelkit/paint";
import { ROLES } from "@larshansen/pixelkit/palette";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { CHAIR, SEAT, drawChair, drawStage } from "../alive/chair";
import { HIM_INK, MOTION } from "../alive/him";
import type { Play } from "../game/play";
import type { Ravens } from "../levels/types";
import { outlined } from "../render/sprite";
import { AIR_MID, CROUCH, FEET, FLY, LAND, MID, SIT, WIDE, type Sit } from "./frames";
import { createSock } from "./sock";
import { SHOUTS, WINGS } from "./voices";
import { BELOW, CALLED, MUTTER, WORD, beside, calledAt, muttered } from "./word";

// The raven who comes along (order 150, ADR 0136). He is there before the viking, sees him and flies on ahead. He reads the play and never writes to
// it: nothing he does can be felt, he hurts nobody, and nobody can stand on him or take him. Everything he does goes by the level's own steps, never
// by lot, so the same run has the same raven.
//
// Where he sits is the level's (`Ravens` in `levels/types.ts`); what he does there is here, the same in every level.

/** The steps of his call at the first flag, from when the flag is up: his bill open, shut, and what he listens for, and that he looks at the viking. */
export const CALL = { open: 8, shut: 46, hears: 62, gives: 152, end: 196, /** Where his call is the first line of a talk (order 151), a second's silence, and then the rest of it. */ goes: 128 } as const;
/** Where something else answers him (order 151): when, in the call's own steps; till when he hopes; and then he has seen what it was. */
export const ANSWERS = [92, 116, 142] as const;
export const HOPES = { from: 96, till: 186, gives: 236, end: 284 } as const;
/**
 * Where the wrong word answers him (order 152), in the call's own steps: when it is heard, and when he is off, which is before it is over; when it is over, and
 * he stops, in the middle of the air; how long he hangs there; and how long his head is down when he is back (`sunk`). `far`: a viking who is so far past by then is flown after, and not come back to.
 */
export const FOOLED = { hears: 92, off: 99, stops: 131, hangs: 54, v: 2.3, far: 130, sunk: 50 } as const;
/**
 * Somebody he called for answers (order 158), and it is not what he is looking for: he has come home, but that was the last time it was told. When it is heard, in the
 * call's own steps, when he looks where it came from, till when; and how long it stands there. Then he goes on as he always does.
 */
export const KIN = { says: 88, looks: 97, till: 158, stands: 84, breath: 24 } as const;
/** How near the viking may come, in pixels, before he goes on ahead; and how far past him he lets him get while he has something to say. */
export const NEAR = 46;
export const PAST = 34;
/** Where he stays till the viking has gone (order 152): how far past him that is; and how far behind the viking such a place may be when he begins again. */
export const GONE = 66;
const BACK_BY = 40;
/** Steps the viking has stood still by him before he speaks: a breath before a jump is shorter. */
export const STANDS = 40;
/** To the viking's belt (order 155): how long he has stood still first, a hop's steps, how far he comes in each of them, and how near. */
export const HOPS = { after: 6, steps: 6, v: 2.6, to: 15 } as const;
/** Not where moving ground comes for him sooner than this, in steps: a short talk is over by then. */
export const PEACE = 240;
/** How near, across and up or down, is by him. */
export const BY = { x: 46, y: 44 } as const;
/** How fast he flies, pixels a step; and when he has the viking to overtake. */
const PACE = 3.2;
const HASTE = 4.6;
/** And when he has been made a fool of. */
const SLOW = 1.7;
/**
 * Loki on the balcony (order 151): he stands stiff till Loki's clock says `off`, and then he flies as fast as he can, `v` a step at the most; before the
 * curtain he has nowhere to go for `stops` steps; in the chair he sits `sits`.
 */
export const CHASE = { off: 14, more: 0.42, v: 7.2, stops: 16, sits: 150 } as const;

/** His voice: low and dry, two knocks of it. And the call, which is meant to carry. */
export const CROAK: readonly Voice[] = [
  ["t", "sawtooth", 138, 104, 0.1, 0.05], ["n", 760, 420, 0.1, 0.05], ["t", "square", 69, 58, 0.09, 0.03],
  ["t", "sawtooth", 122, 92, 0.15, 0.045, 0.15], ["n", 640, 340, 0.14, 0.045, 0.15], ["t", "square", 61, 50, 0.13, 0.03, 0.15]
];
export const CRY: readonly Voice[] = [
  ["t", "sawtooth", 262, 330, 0.13, 0.055], ["t", "square", 131, 165, 0.13, 0.03], ["n", 1500, 1000, 0.13, 0.05],
  ["t", "sawtooth", 370, 233, 0.36, 0.065, 0.15], ["t", "square", 185, 116, 0.36, 0.035, 0.15], ["n", 1700, 700, 0.34, 0.06, 0.15]
];
/** The same call, into something as near as the end of his bill (order 155): nobody else is to hear it. */
export const LOW: readonly Voice[] = [
  ["t", "sawtooth", 196, 233, 0.12, 0.022], ["n", 1100, 800, 0.12, 0.024],
  ["t", "sawtooth", 247, 175, 0.3, 0.026, 0.14], ["n", 1200, 560, 0.3, 0.028, 0.14]
];

/** Loki's show on the balcony (`show/balcony.ts`): its clock, how long he has been in the picture, how soon somebody is there; and when he is gone. */
export interface Loki {
  state: { a: number; vis: number; soon: number };
  gone: number;
}

/** What says the talk (`talk.ts`), as the raven sees it. */
export interface Says {
  /** It has something to say here that has not been said. */
  readonly due: boolean;
  /** Its first faces are painted. */
  readonly ready: boolean;
  readonly open: boolean;
  /** The last time he heard some of it and went. */
  readonly left: boolean;
  /** Its first line is his call. */
  readonly calls: boolean;
  /** Its last line stands, where it is let be quiet after it: he looks at nobody. */
  readonly rests?: boolean;
  /** Its first line is said into the feather in the viking's belt (order 155): then his bill is there. */
  readonly into?: boolean;
  /** Just now he says it, or thinks it, with his back to whoever hears it (order 156). */
  readonly away?: boolean;
  /** Another talk of this level's than its own, by its name (order 155). */
  of?(name: string): Says;
  begin(at: { left: boolean; from?: number; atEnd?: () => void; turns?: (n: number) => void }): void;
}

type Mode = "away" | "sit" | "fly" | "gone" | "chase" | "chair" | "fooled" | "given";
type Act = "still" | "tilt" | "preen" | "hop" | "down" | "front" | "coin" | "back" | "flat" | "after" | "huff" | "shake" | "stare" | "off" | "crow" | "gaze" | "bath" | "caught";
const LONG: Record<Act, number> = { still: 84, tilt: 58, preen: 96, hop: 14, down: 54, front: 46, coin: 118, back: 52, flat: 44, after: 64, huff: 90, shake: 30, stare: 1e9, off: 70, crow: 108, gaze: 1e9, bath: 1e9, caught: 1e9 };
/** His bath (order 152): a round of it, till when in it his face is in the water, he splashes, he shakes himself, and then he sits up and can be seen to be who he is; how near the viking is when he is seen at it, how long he is wet and caught, and how long he then has never been in the water. */
export const BATH = { round: 114, dips: 18, splashes: 54, shakes: 64, near: 46, caught: 34, never: 96 } as const;
/** Water off him: small, and not at every splash. */
const SPLASH: readonly Voice[] = [["n", 2600, 1400, 0.05, 0.012], ["n", 3400, 2200, 0.04, 0.008, 0.06]];
const ROUND: readonly Act[] = ["tilt", "preen", "hop", "down", "front", "back"];

/** Two steps each. */
const NO: readonly Sit[] = ["no2", "backdry", "backdry", "backdry", "backdry", "no2", "no", "dry", "dry", "dry", "dry"];

const hash = (n: number, k: number) => {
  const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

/** Out of it (order 160): a round of what he does up there, and where in it he begins: his back; over his shoulder; enough of that. */
const ASIDE = { round: 300, first: 120, back: 190, turns: 232, huffs: 268 } as const;
const MAST = { dark: "#171c3a", lit: "#39427a", snow: "#a9b8dc" } as const;
/** And at the door, by the steps since the rune: whoever took it turns to the door; he looks up, and is looked down at. */
export const AT_THE_DOOR = { turns: 165, looks: 228 } as const;
/** His head back: up there. */
const LOOKS_UP = frame("he looks up", HIM_INK, [["..Ww......", "..jiII....", ".rIrRRIr..", "..zsSeSe..", "..zsSSiS..", "..zssSSS..", ".cxPbPBP..", "cCxbPbPBb.", "cCxbbbBbB.", ".cxyynyy..", "..dDDDDd..", "..qd..dD..", "..qd..dD..", "..kk..KL.."], 0, 0]);

export function createRaven(o: { sound(parts: readonly Voice[], x: number): void; hush(secs: number): void; /** Somebody else has the words. */ taken?(): boolean; says?: Says | null; loki?(): Loki | null; /** Whether he is in this level at all: not while what comes before it is untold; and "given", where what happens once has him from the first (order 154). */ about?(level: string): boolean | "given"; /** What he is in the middle of saying as the level begins (order 156): in this language, or null where it has been said; and it has been heard. */ mutters?(): "nb" | "en" | null; muttered?(): void; /** Somebody answers him here (order 158). */ kin?(): boolean; /** He has called for the last time (order 155): from no first flag any more, but where a talk begins with it. */ spent?(): boolean }) {
  let def: Ravens | null = null;
  const him = { x: 0, y: 0, still: 0, was: 0, goes: 0 };
  /** Whoever is down there (order 158): when he says it, and where he comes up, which is under the one who walks by. It is his own affair from then on: he who called may have flown. */
  const deep = { at: -1, x: 0 };
  const b = { mode: "away" as Mode, i: 0, x: 0, y: 0, px: 0, py: 0, dir: -1 as 1 | -1, since: 0, act: "still" as Act, actAt: 0, n: 0, last: "still" as Act, v: 0, stop: -1, slow: false, sunk: -1, from: { x: 0, y: 0 }, pose: SIT.level as Frame };
  /** The step the call began, or -1; how often he has been run past with it unsaid. */
  let called = -1;
  let snubs = 0;
  /** The place he called from: whoever is spoken to there has heard it. */
  let heard = -1;
  /** Once a level each: what is in the wall; a crow that was landed on; Loki. */
  const once = { stared: false, crow: false, chased: false, fooled: false };
  /** The place where he was left talking: he does not begin again there while the viking is about. */
  let spoken = -1;
  let spoke = false;
  /** He has his bill down at the feather (order 155), till somebody would have answered. */
  let bent = false;
  /** What he looks on at is up. */
  let rose = false;
  let t = 0;
  let lives = 0;
  const sock = createSock();
  /** The step he began to say what he is in the middle of, and its letters; how long it stands. */
  const mut = { at: -1, till: 0, heard: false, x: 0, y: 0, of: null as ReturnType<typeof muttered> | null };
  const mutters = () => mut.at >= 0 && t < mut.till;
  /** To nobody's hindrance: he begins as soon as there is a picture with him in it, goes on while he flies beside whoever runs, and stays at it for whoever stands. */
  const muttering = () => {
    if (mut.at < 0) {
      const lang = b.i === 0 && b.mode === "sit" && t - b.since > 6 && seen(b.x) && o.mutters?.();
      if (!lang) return;
      Object.assign(mut, { at: t, till: t + MUTTER.stays, heard: false, x: -1e9, of: muttered(lang) });
      o.sound(CROAK, b.x);
    }
    if (b.mode === "sit" && b.i === 0 && him.still > 0) mut.till = Math.min(mut.at + MUTTER.most, Math.max(mut.till, t + 70));
    if (!mut.heard && t - mut.at >= MUTTER.heard) (mut.heard = true), o.muttered?.();
  };

  /** What there is to say where he sits: the place's own talk, where it has one (order 155), or the level's. */
  const says = () => {
    const name = def!.perches[b.i].talk;
    return (typeof name === "string" ? o.says?.of?.(name) : o.says) ?? null;
  };
  /** The place he calls from, if he still does. */
  const call = () => (o.spent?.() && !(o.says?.calls && o.says.due) ? undefined : def!.call);

  const perch = (p: Play, i: number) => {
    const q = def!.perches[i];
    if (q.flag === undefined) {
      const { x, y } = (view.h <= view.w && q.low) || q;
      return { x: q.aside ? x + (view.camX + view.w / 2 - x) * (1 - q.aside.at) : x, y };
    }
    const f = p.flags[q.flag];
    return { x: f.x + 1, y: f.bottom - POLE.h };
  };
  /** The first place that is still ahead of him. */
  const ahead = (p: Play, from = 0) => {
    const n = def!.perches.length;
    for (let i = from; i < n; i++) if (perch(p, i).x > him.x - (def!.perches[i].stays ? BACK_BY : 12)) return i;
    return n - 1;
  };
  const sit = (p: Play, i: number) => {
    const at = perch(p, i);
    Object.assign(b, { mode: "sit", i, x: at.x, y: at.y, px: at.x, py: at.y, since: t, act: "still", actAt: t, dir: him.x < at.x ? -1 : 1 });
    settle();
  };
  /** What there is to look at where he has come. */
  const settle = () => {
    if (def!.perches[b.i].stays) return begin("gaze");
    const s = def!.perches[b.i].stares;
    if (!s || once.stared) return;
    once.stared = true;
    begin("stare");
    b.dir = s;
  };
  /** Begun, or begun again after a lost life: he is where the viking has yet to come. */
  const place = (p: Play) => {
    called = mut.at = deep.at = -1;
    Object.assign(b, { sunk: -1, slow: false });
    const i = ahead(p);
    sit(p, i);
    if (def!.perches[i].lands && him.x < b.x - 130) b.mode = "away";
  };
  /** It is to be said here, and what it is about has been heard: at the station, the wrong word. */
  const has = (what = says()) => !!what?.due && (!def!.wrong || once.fooled);
  /** What answers him wrongly says it; `held`: while the game stands and they talk. */
  const hears = (held = false) => {
    const { parts, x } = def!.wrong!.hears(t, him.x, held);
    o.sound(parts, x);
  };
  /** And it is to be said at the rune, wherever he sits by then: he waits for its flight to be over (`atEnd`). */
  const unsaid = () => !def!.here && has(o.says);
  const fly = (p: Play, i: number) => {
    Object.assign(b, { mode: "fly", i, since: t, v: 0, slow: false, from: { x: b.x, y: b.y } });
    b.dir = perch(p, i).x < b.x ? -1 : 1;
  };
  const begin = (act: Act) => {
    if (b.act !== "still") b.last = b.act;
    b.act = act;
    b.actAt = t;
  };
  /** In the picture: what he does once a level is not spent where nobody sees it. */
  const seen = (x: number) => !view.w || (x > view.camX + 8 && x < view.camX + view.w - 8);
  /** The untaken skilling he can see from here. */
  const coin = (p: Play) => p.skilling.find((s) => s.at === null && Math.abs(s.box.x - b.x) < 64 && s.box.y > b.y - 30 && s.box.y < b.y + 60);
  const next = (p: Play) => {
    if (b.act === "off") b.dir = b.dir > 0 ? -1 : 1;
    // In the rain he shakes himself also where somebody stands and looks.
    if (def!.wet && b.act === "back" && b.n++ % 3 === 0) return begin("shake");
    if (b.act !== "still") return begin("still");
    b.n++;
    if (def!.wet && b.n % 3 === 2) return begin("shake");
    const list = ROUND.filter((a) => a !== b.last && (a !== "hop" || def!.perches[b.i].room));
    if (b.last !== "coin" && b.n % 3 === 1 && coin(p)) return begin("coin");
    begin(snubs && b.n % 2 ? "huff" : list[Math.floor(hash(b.n, b.i + 3) * list.length)]);
  };

  /** Whether something comes to carry him off from where he stands before a short talk is over: at Slottet's first flag, the parade's banners. */
  let asked = -1;
  let comes = false;
  const fetched = (p: Play) => {
    if (asked >= 0 && t >= asked && t - asked < 8) return comes;
    asked = t;
    comes = p.def.carriers.some((d) => {
      for (let k = 0; k < PEACE; k += 6) {
        const c = carrierAt(d, p.t + k);
        if (him.x + 5 > c.x && him.x - 5 < c.x + d.w && c.y <= him.y + 1 && c.y > him.y - 20) return true;
      }
      return false;
    });
    return comes;
  };
  /** Whether the viking stands by him, on ground that does not move, with nothing on its way at him. */
  const by = (p: Play, stands: number = def!.perches[b.i].soon ?? STANDS) => {
    if (o.taken?.() || spoken === b.i || him.still < stands || Math.abs(him.x - b.x) > (def!.perches[b.i].reach ?? def!.perches[b.i].far ?? BY.x) || Math.abs(him.y - b.y) > BY.y + 20 || him.y < b.y - BY.y) return false;
    // Where he may be somewhat past him, he may also hang over the edge he came up by (what moves under him is asked for below).
    const firm = (Math.abs(p.lastGround.x - him.x) <= 1 && Math.abs(p.lastGround.bottom - him.y) <= 1) || (def!.perches[b.i].far && p.body.onGround);
    if (!firm || p.t < p.safeUntil || p.hearts <= 0 || p.runeAt !== null) return false;
    for (const e of p.enemies) {
      if (!e.alive || e.calm || e.shy) continue;
      const [dx, dy] = [Math.abs(e.x - him.x), Math.abs(e.y - him.y)];
      const comes = e.act && (e.act.as === "dive" || e.act.as === "cross" || e.act.as === "bolt" || e.act.as === "climb");
      if (dx < (comes ? 150 : 52) && dy < (comes ? 150 : 52)) return false;
    }
    return !p.shots.some((s) => s.spent === undefined && Math.abs(s.x - him.x) < 130) && !fetched(p);
  };

  /** The call: only the raven, the word, and then nothing. */
  /** Is there somebody down there who knows that he is called for? */
  const kin = () => !!def?.below && !!o.kin?.();
  const calling = () => {
    const a = t - called;
    const { gives, end } = def!.answers ? HOPES : CALL;
    const k = def!.answers ? ANSWERS.indexOf(a as 92) : -1;
    if (k >= 0) {
      const { parts, x } = def!.answers!(k, t);
      o.sound(parts, x);
    }
    if (a === KIN.says - KIN.breath && kin()) (deep.at = t + KIN.breath), (deep.x = Math.max(def!.below!.x, Math.min(def!.below!.to, him.x + him.goes * 30)));
    if (t === deep.at) o.sound(SHOUTS, deep.x);
    if (def!.wrong && a === FOOLED.hears) {
      hears();
      once.fooled = true;
    }
    if (def!.wrong && a >= FOOLED.off) {
      called = -1;
      return void Object.assign(b, { mode: "fooled", since: t, v: 0, dir: def!.wrong.x < b.x ? -1 : 1, from: { x: b.x, y: b.y } });
    }
    if (a === CALL.open) o.sound(CRY, b.x);
    // The music and the place's own sounds go down with the call, and stay down while he listens.
    if (a >= CALL.open && a < gives) o.hush(0.25);
    if (a >= end) {
      called = -1;
      begin("still");
    }
  };

  /** Off, before he has heard it out; and then he has. He stops where he is, in the air, and then he goes back to where he sat. */
  const fooled = (p: Play) => {
    const k = t - b.since;
    const stops = FOOLED.stops - FOOLED.off;
    if (k < stops + FOOLED.hangs) o.hush(0.25);
    if (k < 3) return;
    if (k < stops + 6) {
      const to = def!.wrong!;
      const [dx, dy] = [to.x - b.x, to.y - b.y];
      const d = Math.hypot(dx, dy) || 1;
      b.v = k < stops ? Math.min(FOOLED.v, b.v + 0.6) : b.v * 0.55;
      if (k < stops && k % 6 === 4) o.sound(WINGS, b.x);
      b.x += (dx / d) * b.v;
      b.y += (dy / d) * b.v;
    } else if (k < stops + FOOLED.hangs) {
      b.y += 0.05;
      // He has turned round before he goes, so that it is seen that he goes back.
      if (k === stops + FOOLED.hangs - 16 && him.x - b.from.x <= FOOLED.far) b.dir = b.from.x < b.x ? -1 : 1;
    } else {
      const on = him.x - b.from.x > FOOLED.far && b.i < def!.perches.length - 1;
      fly(p, on ? ahead(p, b.i + 1) : b.i);
      b.since -= 8;
      b.slow = !on;
    }
  };
  const landed = (p: Play) => {
    const at = perch(p, b.i);
    // Back from what was not his brother: his head is down for a moment, before he says so.
    Object.assign(b, { mode: "sit", x: at.x, y: at.y, since: t, dir: him.x < at.x ? -1 : 1, sunk: b.slow ? t + FOOLED.sunk : -1, slow: false });
    begin("still");
    settle();
  };

  /** Loki, and he is in the picture: straight at him, from wherever he is. */
  const chase = () => {
    once.chased = true;
    called = -1;
    // From out of the picture he comes in at its edge.
    const x = Math.max(b.x, him.x - Math.max(view.w, 200) * 0.6);
    Object.assign(b, { mode: "chase", since: t, v: 0, x, px: x, dir: 1, stop: -1, from: { x, y: b.y } });
  };
  const chasing = (loki: Loki | null) => {
    const [at, chair] = [def!.loki!, def!.chair!];
    const k = t - b.since;
    if (k % 6 === 4) o.sound(WINGS, b.x);
    o.hush(0.25);
    if (k < 4) return;
    if (b.stop < 0) {
      // As the crow flies, but that he is no crow.
      const to = { x: at.x - 8, y: at.y - 22 };
      const [dx, dy] = [to.x - b.x, to.y - b.y];
      const d = Math.hypot(dx, dy);
      b.v = Math.min(CHASE.v, b.v + CHASE.more);
      if (loki) loki.state.soon = d / Math.max(4, b.v);
      if (d > b.v) return void ((b.x += (dx / d) * b.v), (b.y += (dy / d) * b.v));
      Object.assign(b, { x: to.x, y: to.y, stop: t });
      if (loki) loki.state.soon = 1;
      return;
    }
    // There is a curtain, and it sways.
    const s = t - b.stop;
    if (s < CHASE.stops) {
      const back = Math.min(1, s / 8);
      b.x = at.x - 8 - back * 7;
      b.y = at.y - 22 - Math.sin(s * 0.42) * 1.5 - back * 2;
      return;
    }
    const q = (s - CHASE.stops) / 26;
    const [x0, y0] = [at.x - 15, at.y - 24];
    const seat = { x: chair.x + SEAT.x, y: chair.y - SEAT.y };
    b.x = x0 + (seat.x - x0) * smooth(q);
    b.y = y0 + (seat.y - y0) * smooth(q) - Math.sin(Math.min(1, q) * Math.PI) * 10;
    if (q >= 1) Object.assign(b, { mode: "chair", x: seat.x, y: seat.y, since: t, dir: chair.faces });
  };
  /** In a chair somebody has left. Not long: he has somebody to find. */
  const chaired = (p: Play) => {
    const k = t - b.since;
    if (k < 60) o.hush(0.25);
    // The rune is taken, and he has something to say yet: he says it from here.
    if (k < CHASE.sits || (p.runeAt !== null && o.says?.due)) return;
    if (p.runeAt !== null) return void leave();
    fly(p, def!.perches.length - 1);
  };
  const flying = (p: Play) => {
    const k = t - b.since;
    if (k < 8) return;
    const to = perch(p, b.i);
    b.v = Math.min(b.slow ? SLOW : him.x > b.x - 30 ? HASTE : PACE, b.v + 0.5);
    // He has not done talking: he flies beside him.
    if (mutters() && b.x > him.x + 44) b.v = Math.min(b.v, Math.max(0.9, p.body.vx));
    const left = to.x - b.x;
    const wide = Math.max(view.w, 200);
    // Out of sight the rest of the way takes no time.
    if (Math.abs(b.x - him.x) > wide && Math.abs(to.x - him.x) > wide) return landed(p);
    if (Math.abs(left) <= b.v) return landed(p);
    b.x += Math.sign(left) * b.v;
    b.dir = left < 0 ? -1 : 1;
    const gone = Math.abs(b.x - b.from.x);
    const cruise = Math.min(b.from.y, to.y) - Math.min(34, 8 + Math.abs(to.x - b.from.x) * 0.1);
    const rest = Math.abs(to.x - b.x);
    const half = Math.min(64, Math.abs(to.x - b.from.x) / 2);
    b.y = gone < half ? b.from.y + (cruise - b.from.y) * smooth(gone / half) : rest < half ? to.y + (cruise - to.y) * smooth(rest / half) : cruise;
  };

  /** Up there, his back to all of it. He looks out over the town; now and then over his shoulder, whether they are done. */
  const asideAs = (age: number, blink: boolean): Sit => {
    const k = (age + ASIDE.first) % ASIDE.round;
    return k < ASIDE.back ? (blink ? "tallshut" : "tall") : k < ASIDE.turns ? "backdry" : k < ASIDE.huffs ? "huffaway" : "dry";
  };
  const sitting = (p: Play) => {
    if (t < b.sunk) return;
    const q = def!.perches[b.i];
    if (q.aside) {
      const at = perch(p, b.i);
      Object.assign(b, { x: at.x, px: at.x });
      if (!p.boss || q.aside.over(p.boss.state)) return go(p);
      // Whichever way it comes: when it has gone by under him he turns round, and has his back to it again.
      const from = b.x - q.aside.where(p.boss.state);
      if (Math.abs(from) > 24) b.dir = from < 0 ? -1 : 1;
      return;
    }
    if (q.ends) {
      // Out the way he wants to go; and down at whoever stands at his own door.
      const down = p.runeAt !== null && t - p.runeAt >= AT_THE_DOOR.looks;
      b.dir = down ? (him.x < b.x ? -1 : 1) : q.ends;
      if (b.act !== (down ? "gaze" : "still")) begin(down ? "gaze" : "still");
      return;
    }
    const due = !!q.talk && has();
    // Heard out, he bears no grudge.
    if (!says()?.due) snubs = 0;
    const pass = him.x - b.x;
    // One of the loud ones, on its back: he looks at it, and thinks his own.
    if (!once.crow && !def!.quiet && called < 0 && seen(b.x) && p.enemies.some((e) => e.def.look === "crow" && e.beatenAt !== null && t - e.beatenAt >= 0 && t - e.beatenAt < 3 && Math.abs(e.x - b.x) < 150 && seen(e.x) && ((b.dir = e.x < b.x ? -1 : 1), true))) {
      once.crow = true;
      begin("crow");
    }
    // Whoever only runs by, he follows when he has done looking.
    if ((b.act === "crow" || b.act === "stare" || b.act === "off") && called < 0 && pass < 260) return ways(p, due);
    if (called >= 0) {
      // His call is a name, and whoever stands there gets the rest of it.
      if (due && says()!.calls && t - called >= CALL.goes && says()!.ready && by(p)) return (called = -1), speak();
      // Whoever has run on is not called back: he has called, and goes after; where something answers, when it has, which is heard further on too.
      if (def!.wrong || pass < 84 || t - called < (def!.answers ? ANSWERS[2] + 10 : kin() ? KIN.till : CALL.hears)) return calling();
      called = -1;
      if (due) snubs++;
      return go(p);
    }
    // The flag goes up under him: when it is up, he calls.
    if (q.flag === call() && q.flag !== undefined) {
      const up = p.raisedAt[q.flag];
      if (up !== null && t - up >= HOIST_STEPS + 4 && t - up < 400 && !done.has(up)) {
        done.add(up);
        called = t;
        heard = b.i;
        return;
      }
      if (up === null || !done.has(up)) {
        // Who came over the flag, thrown by the drum, and stands by him all the same, has not been called to: he is told from the first line.
        if (due && up === null && pass > 8) {
          if (says()!.left && spoke) (spoken = b.i), (spoke = false);
          else if (says()!.ready && by(p)) return speak();
        }
        // Where he is answered with the wrong word he calls also to the back of one who runs.
        if (pass > (def!.wrong ? 260 : 90)) go(p);
        return ways(p, due);
      }
    }
    if (p.runeAt !== null) {
      if (def!.perches[b.i + 1]?.ends) go(p);
      else if (!unsaid()) leave();
      return;
    }
    // From here he can see the balcony, and there is somebody on it.
    const loki = q.waits && !once.chased ? o.loki?.() : null;
    if (loki && loki.state.a < loki.gone && pass < 170) {
      if (loki.state.vis > 0) return void ((b.dir = 1), b.act !== "still" && begin("still"));
      return ways(p, false);
    }
    if (Math.abs(pass) > 120) spoken = -1;
    if (q.slips && him.still === 0 && pass + p.body.vx * 10 > -12) return go(p);
    if (due) {
      // Left while he spoke, he has his answer, and goes ahead to where he may be heard.
      const cut = says()!.left && spoken !== b.i && spoke;
      if (cut) (spoken = b.i), (spoke = false);
      if ((pass > (q.stays ? GONE : q.far ?? PAST) || cut) && b.i < def!.perches.length - 1) {
        // (Where he is quiet he is not put out either: nothing says that there was something to hear.)
        if (!def!.quiet) snubs++;
        return go(p);
      }
      if (says()!.into && near(p)) return;
      // What is said here or not at all reaches also whoever runs by (order 159, ADR 0166): as he passes the fire, his feet on the ground.
      if (def!.here && q.talk && pass > 8 && him.goes > 0 && says()!.ready && by(p, 0)) return speak();
      if (says()!.ready && by(p) && t - b.since > 20) return speak();
      return ways(p, true);
    }
    // In the bath he goes on when he has been seen, and has never been in the water; or when whoever saw it is well on his way.
    if (q.bathes && (b.act !== "caught" || t - b.actAt < BATH.never) && pass < GONE) return bathing(pass);
    if (b.i < def!.perches.length - 1 && pass > (q.stays ? GONE : -NEAR) && t - b.since > 24) return go(p);
    ways(p, false);
  };
  /**
   * What he says into the feather he says at the viking's belt (order 155): to whoever stands still by him he goes the last of the way, in short hops, and
   * it is quiet round them from the first of them. True while he is on his way.
   */
  const near = (p: Play) => {
    const at = perch(p, b.i).y;
    if (him.still < HOPS.after || !says()!.ready || Math.abs(him.y - at) > 2 || !by(p, HOPS.after)) return false;
    o.hush(0.25);
    const left = Math.abs(him.x - b.x) - HOPS.to;
    b.dir = him.x < b.x ? -1 : 1;
    if (b.act !== "still") begin("still");
    const k = (him.still - HOPS.after) % HOPS.steps;
    if (left <= 0.5 && k === 0) return (b.y = at), false;
    if (left > 0.5) b.x += b.dir * Math.min(left, HOPS.v);
    b.y = at - (view.reduced ? 0 : Math.round(Math.sin((k / HOPS.steps) * Math.PI) * 3));
    return true;
  };
  const bathing = (pass: number) => {
    if (b.act === "caught") return;
    if (b.act !== "bath") begin("bath");
    const k = (t - b.actAt) % BATH.round;
    if (pass > -BATH.near && Math.abs(him.y - b.y) < 90) return void (begin("caught"), (b.dir = pass < 0 ? -1 : 1));
    if (seen(b.x) && k > BATH.dips && k < BATH.splashes && k % 23 === 0) o.sound(SPLASH, b.x);
  };
  const done = new Set<number>();
  const go = (p: Play) => {
    if (b.i >= def!.perches.length - 1) return;
    fly(p, Math.max(b.i + 1, ahead(p, b.i + 1)));
  };
  /** Away over the edge of the picture, toward the next station. */
  const leave = () => Object.assign(b, { mode: "gone", since: t, v: 0, dir: 1 });
  const speak = (atEnd?: () => void) => {
    const what = (atEnd ? o.says : says())!;
    const from = what.calls && heard === b.i && b.mode === "sit" ? 1 : 0;
    // Where he has been answered with the wrong word it is said once more first, whoever has run however far since: then he has something to say no to, and says it.
    if (def!.wrong) hears(true);
    else o.sound(what.into ? LOW : what.calls && !from ? CRY : CROAK, b.x);
    b.dir = him.x < b.x ? -1 : 1;
    spoke = true;
    bent = !!what.into;
    what.begin({ left: him.x < b.x, from, atEnd, turns: def!.wrong ? () => o.sound(CROAK, b.x) : what.into ? () => (bent && o.sound(CROAK, b.x), (bent = false)) : undefined });
  };

  const ways = (p: Play, due: boolean) => {
    // What goes on round him comes before what he was at.
    for (const e of p.enemies) {
      if (!e.act || !e.alive || t - e.act.at > 2 || Math.abs(e.x - b.x) > 170) continue;
      if ((e.act.as === "cry" || e.act.as === "dive") && b.act !== "flat") begin("flat");
      else if (e.act.as === "rise" && b.act !== "after") (begin("after"), (b.dir = e.x < b.x ? -1 : 1));
    }
    const near = Math.abs(him.x - b.x) < 90 && Math.abs(him.y - b.y) < 80;
    const age = t - b.actAt;
    // By a fire he looks into it, and at nobody but while he has something to say.
    const into = def!.perches[b.i].stays;
    // What goes on here he looks on at, and not as he looked at his brother; when it comes up he makes himself small.
    const big = p.boss && def!.perches[b.i].watches?.(p.boss.state);
    if (big) {
      if (big.up && !rose) begin("flat");
      else if (b.act !== "flat" && b.act !== "still" && b.act !== "tilt") begin("still");
      rose = big.up;
      b.dir = big.x < b.x ? -1 : 1;
      if (t - b.actAt >= LONG[b.act]) begin(b.act === "still" ? "tilt" : "still");
      return;
    }
    rose = false;
    if (into) {
      const to = due && near ? "still" : "gaze";
      if (b.act !== to) begin(to);
      b.dir = to === "gaze" ? into : him.x < b.x ? -1 : 1;
      return;
    }
    if (b.act === "stare") {
      // Whoever comes near sees that he looks at something, and then that he does not.
      if ((age > 40 && Math.abs(him.x - b.x) < 44) || (him.still > 70 && near)) begin("off");
      return;
    }
    if (b.act !== "flat" && b.act !== "after" && b.act !== "off" && b.act !== "crow" && b.act !== "shake") {
      // He looks at whoever comes; and when he is looked at for a while, somewhere else. Not when he has something to say.
      if (due && near && b.act !== "still" && b.act !== "tilt" && b.act !== "huff") begin("still");
      else if (!due && near && him.still > 24 && b.act !== "back" && age > 20) begin("back");
    }
    const out = def!.perches[b.i].out;
    if (due && out) b.dir = out;
    else if (b.act === "still" || b.act === "tilt" || b.act === "huff") b.dir = def!.perches[b.i].stares ? (-def!.perches[b.i].stares! as 1 | -1) : him.x < b.x ? -1 : 1;
    if (b.act === "hop" && !view.reduced) {
      const q = perch(p, b.i);
      const side = b.n % 2 ? 1 : -1;
      if (age < 10) b.x = Math.max(q.x - 5, Math.min(q.x + 5, b.x + side * 0.6));
      b.y = q.y - (age < 10 ? Math.round(Math.sin((age / 10) * Math.PI) * 3) : 0);
    }
    if (t - b.actAt >= LONG[b.act] + (b.act === "still" ? Math.floor(hash(b.n, b.i) * 60) : 0)) next(p);
  };

  /** Which drawing: what he is at, and how put out he is. */
  const posed = (): Frame => {
    const age = t - b.actAt;
    const blink = (t + b.i * 31) % 127 < 4;
    if (b.mode === "sit" && def!.perches[b.i].aside) return SIT[asideAs(t - b.since, blink)];
    if (b.mode === "sit" && def!.perches[b.i].ends && b.act !== "gaze") return SIT[blink ? "tallshut" : "tall"];
    if (b.mode === "chair") {
      const k = t - b.since;
      // The curtain; what is on the seat; the curtain again; and then nothing.
      return SIT[k < 26 || (k > 74 && k < 104) ? "smallup" : blink ? "smallshut" : k < 130 ? "small" : "smalldry"];
    }
    const name = ((): Sit => {
      if (t < b.sunk) return "sunk";
      if (called >= 0 && def!.answers) {
        const a = t - called;
        if (a >= HOPES.from) return a < HOPES.till ? "hopes" : a < HOPES.till + 22 ? "tall" : a < HOPES.gives ? "level" : "sunk";
      }
      const loki = def!.perches[b.i].waits && !once.chased ? o.loki?.() : null;
      if (loki && loki.state.vis > 0 && loki.state.a < loki.gone) return "tall";
      if (called >= 0) {
        const a = t - called;
        // (Up, at his own brother's voice; and then down, for that is where it came from.)
        if (a >= KIN.says && a < KIN.till && kin()) return a < KIN.looks ? "tall" : blink ? "shut" : "down";
        return a < CALL.open ? "tall" : a < CALL.shut ? "call" : a < CALL.hears ? "tall" : a < CALL.gives ? "talltilt" : a < CALL.gives + 20 ? "tallfront" : blink ? "shut" : "level";
      }
      const near = Math.abs(him.x - b.x) < 100;
      const due = !!def!.perches[b.i].talk && has();
      switch (b.act) {
        case "still":
          if (due && near && !def!.perches[b.i].out) return him.still > 14 ? (blink ? "tallshut" : him.still > 26 ? "talltilt" : "tall") : snubs > 1 ? "huff" : blink ? "shut" : snubs ? "dry" : "level";
          return snubs > 1 ? (blink ? "huffshut" : "huff") : blink ? "shut" : snubs ? "dry" : near ? "level" : age % 160 < 100 ? "level" : "dry";
        case "tilt":
          return "tilt";
        case "preen":
          return age < 8 || age > 84 ? "back" : Math.floor(age / 11) % 2 ? "preen" : "preen2";
        case "hop":
          return "level";
        case "down":
          return "down";
        case "front":
          return blink ? "shut" : "front";
        case "coin":
          // At a skilling, too long; and then as if he had not.
          return age < 88 ? "down" : age < 96 ? "level" : "backdry";
        case "back":
          return snubs ? "backdry" : "back";
        case "flat":
          return age < 26 ? "flat" : "flatup";
        case "after":
          return "up";
        case "shake":
          return Math.floor(age / 3) % 2 ? "huff" : "huffshut";
        case "stare":
          return blink ? "leanshut" : "lean";
        case "gaze":
          return blink ? "shut" : "down";
        case "bath": {
          const k = age % BATH.round;
          if (k >= BATH.shakes) return blink ? "tallshut" : "tall";
          return k < BATH.dips || view.reduced ? "dips" : k >= BATH.splashes ? "huffshut" : Math.floor(k / 4) % 2 ? "splash" : "splash2";
        }
        case "caught":
          // Seen. And he has never been in the water, and looks at something else.
          return age < BATH.caught ? "wet" : blink ? "tallshut" : "talldry";
        case "off":
          return age < 34 ? "backdry" : "back";
        case "crow":
          // His head from the one side to the other and back, twice, by the front.
          return age < 40 ? "lean" : age < 84 ? NO[Math.floor(((age - 40) % 22) / 2)] : "dry";
        case "huff":
          return snubs > 1 ? (age < 50 ? "huffaway" : "huffback") : age < 50 ? "backdry" : "dry";
      }
    })();
    return SIT[name];
  };

  return {
    /** A scene begins. */
    visit(p: Play) {
      const about = o.about?.(p.def.id) ?? true;
      def = (about && p.def.ravens) || null;
      done.clear();
      snubs = 0;
      spoken = -1;
      spoke = false;
      heard = -1;
      Object.assign(once, { stared: false, crow: false, chased: false, fooled: false });
      if (!def) return;
      t = p.t;
      lives = p.lives;
      p.raisedAt.forEach((at) => at !== null && done.add(at));
      him.x = p.body.x + PLAYER.w / 2;
      him.y = p.body.y + PLAYER.h;
      place(p);
      if (about === "given") b.mode = "given";
    },
    step(p: Play) {
      if (!def) return;
      const [x, y] = [p.body.x + PLAYER.w / 2, p.body.y + PLAYER.h];
      const back = p.t < t || p.lives < lives || Math.abs(x - him.x) > 90;
      him.still = Math.abs(x - him.x) < 0.05 && Math.abs(y - him.y) < 0.05 && p.body.onGround ? him.still + 1 : 0;
      him.goes = x - him.x;
      him.x = x;
      him.y = y;
      t = p.t;
      lives = p.lives;
      // (The door is to his left. The rules are done with him by then.)
      if (def.perches.at(-1)?.ends && p.runeAt !== null && t - p.runeAt >= AT_THE_DOOR.turns) p.body.facing = -1;
      b.px = b.x;
      b.py = b.y;
      // Somebody else has him till the level begins again (order 153).
      if (b.mode === "given") return;
      if (back) return place(p);
      if (def.loki && !once.chased && b.mode !== "gone") {
        const l = o.loki?.();
        if (l && l.state.a >= CHASE.off && l.state.a < l.gone) chase();
      }
      if (b.mode === "away") {
        // He lands where the viking was going to sit.
        if (him.x > b.x - 118) {
          const to = perch(p, b.i);
          Object.assign(b, { x: to.x + 120, y: to.y - 74, px: to.x + 120, py: to.y - 74 });
          fly(p, b.i);
          b.since = t - 8;
          b.v = PACE;
        }
      } else if (b.mode === "chase") chasing(o.loki?.() ?? null);
      else if (b.mode === "chair") chaired(p);
      else if (b.mode === "fooled") fooled(p);
      else if (b.mode === "fly") flying(p);
      else if (b.mode === "gone") {
        b.v = Math.min(3.4, b.v + 0.15);
        b.x += b.v;
        b.y -= b.v * 0.45;
      } else sitting(p);
      if (def.mutters) muttering();
    },
    /** The rune is his and its flight is over: what has not been said is said now, and then `then` is run. False when there is nothing to say. */
    atEnd(then: () => void): boolean {
      if (!def || def.here || (b.mode !== "sit" && b.mode !== "chair") || !has(o.says) || !o.says!.ready) return false;
      speak(() => {
        leave();
        then();
      });
      return true;
    },
    /** What happens once (order 153, `once.ts`) has him from here on: where he was, and here he does nothing more. */
    give() {
      const at = { x: b.x, y: b.y, sits: b.mode === "sit" };
      b.mode = "given";
      called = -1;
      return at;
    },
    /** And back again (order 154): he sits in place `i`, or where he would if the level began where the viking is. */
    take(p: Play, i?: number) {
      if (!def || b.mode !== "given") return;
      t = p.t;
      if (i === undefined) place(p);
      else sit(p, i);
    },
    /** From his call till he flies on, and while they talk, nobody else has the words. */
    get speaks() {
      return !!def && (called >= 0 || !!o.says?.open || !!says()?.open || b.mode === "chase" || b.mode === "chair" || b.mode === "fooled" || mutters());
    },
    /** Where he is while he calls and listens, for a viking who has gone a little past him and stopped: the view looks back that far (order 151). */
    get looked(): number | null {
      return def && (called >= 0 || b.mode === "fooled") && him.still > 6 && him.x > b.x && him.x - b.x < 96 ? b.x : null;
    },
    /** The flag whose top he sits on: its tick waits for him to go. */
    get onFlag(): number | null {
      return def && (b.mode === "sit" || b.mode === "fooled" || (b.mode === "fly" && b.slow)) ? def.perches[b.i].flag ?? null : null;
    },
    /** How much higher a label over the viking's head goes, whose top is at (x, y), so that it is not on top of him. */
    lifts: (x: number, y: number) => (def && b.mode === "sit" && Math.abs(b.x - x) < 44 && Math.abs(b.y - y) < 24 ? Math.max(0, Math.round(y - b.y + 28)) : 0),
    /** Whoever has the rune, at the last of his places: he looks at the door, and then up (order 160). */
    at(p: Play): Frame | null {
      if (!def || p.runeAt === null || !def.perches.at(-1)?.ends) return null;
      const k = t - p.runeAt;
      return k < AT_THE_DOOR.turns ? null : k < AT_THE_DOOR.turns + 2 ? MOTION.turn : k < AT_THE_DOOR.looks ? null : LOOKS_UP;
    },
    /** Behind the lane: the mast, and him on it while he is out of it. */
    behind(p: Play) {
      const i = def?.perches.findIndex((q) => q.aside) ?? -1;
      if (i < 0) return;
      const at = perch(p, i);
      const [x, y] = [Math.round(at.x), Math.round(at.y)];
      if (x < view.camX - 24 || x > view.camX + view.w + 24) return;
      // The mast of a tram's wire: the post, its arm, and snow on it.
      const foot = def!.perches[i].aside!.foot;
      R(x - 1, y, 3, foot - y, MAST.dark);
      R(x - 1, y, 1, foot - y, MAST.lit);
      R(x - 9, y + 9, 19, 2, MAST.dark);
      R(x - 9, y + 8, 19, 1, MAST.snow);
      R(x - 2, y, 5, 1, MAST.snow);
      for (const dx of [-8, 8]) R(x + dx, y + 11, 1, 3, MAST.dark);
      if (b.i !== i || b.mode !== "sit") return;
      b.pose = posed();
      outlined(() => paint(b.pose, x - MID, y - FEET, b.dir, WIDE), b, ROLES.calm);
    },
    draw(p: Play, alpha: number) {
      if (!def || (b.mode === "sit" && def.perches[b.i].aside)) return;
      const c = def.chair;
      if (c && Math.max(c.x, c.stage ?? 0) + CHAIR.w > view.camX && c.x - CHAIR.w < view.camX + view.w) (c.stage !== undefined && drawStage(c.stage, c.y), drawChair(c.x, c.y, c.faces));
      if (def.sock && Math.abs(def.sock.x - view.camX - view.w / 2) < view.w / 2 + 30) sock.draw(def.sock.x, def.sock.y, p.t, !!o.says?.open);
      below();
      if (b.mode === "away" || b.mode === "given") return;
      const f = view.reduced ? 1 : alpha;
      const x = Math.round(b.px + (b.x - b.px) * f);
      const y = Math.round(b.py + (b.y - b.py) * f);
      // (His call is seen at the edge towards him by whoever has run on: order 159, ADR 0165.)
      if (x < view.camX - 40 || x > view.camX + view.w + 40) return word(x, y);
      saying(x, y);
      if (b.mode === "sit" || b.mode === "chair") {
        // «Jeg bar ham.»: he looks into the fire here too.
        const { stays, out } = def.perches[b.i];
        const into = says()?.rests && !out ? stays : undefined;
        if (into) b.dir = into;
        // Out over the town, till he turns to whoever stands there.
        else if (out && says()?.open) b.dir = says()!.away ? out : him.x < b.x ? -1 : 1;
        // (Over the board on the bench he says it to the board: order 155.)
        b.pose = into ? SIT.down : bent && o.says?.open ? SIT.lean : o.says?.open && typeof def!.perches[b.i].talk === "string" ? SIT.down : posed();
        const shakes = b.act === "shake" && b.mode === "sit" && called < 0 && !view.reduced ? t - b.actAt : -1;
        outlined(() => paint(b.pose, x - MID, y - FEET, shakes >= 0 && Math.floor(shakes / 3) % 2 ? (-b.dir as 1 | -1) : b.dir, WIDE), b, ROLES.calm);
        if (shakes > 2) for (let i = 0; i < 6; i++) {
          // What was in his feathers, off him to both sides.
          const [s, k] = [i % 2 ? 1 : -1, shakes - 2 - i * 2];
          if (k > 0 && k < 16) R(x + s * Math.round(5 + k * (0.7 + (i % 3) * 0.25)), y - 13 - Math.round(k * 0.7 - k * k * 0.07) - (i % 3), 1, 1, "#cfe0ea");
        }
        if (def.perches[b.i].bathes) waters(x, y);
        word(x, y);
        return;
      }
      if (b.mode === "chase") {
        const k = t - b.since;
        const s = b.stop < 0 ? -1 : t - b.stop;
        const f = k < 4 ? CROUCH : s < 0 ? FLY[Math.floor(k / 3) % 4] : s < CHASE.stops || s > CHASE.stops + 18 ? (Math.floor(s / 5) % 2 && !view.reduced ? FLY[0] : LAND) : FLY[Math.floor(s / 4) % 4];
        return void outlined(() => (k < 4 ? paint(f, x - MID, y - FEET, 1, WIDE) : paint(f, x - AIR_MID[0], y - 6 - AIR_MID[1], 1, 2 * AIR_MID[0] + 1)), b, ROLES.calm);
      }
      const k = t - b.since;
      if (b.mode === "fooled") {
        // Beating all he can; then his wings are out, his feet before him, and he hangs there.
        const hangs = k >= FOOLED.stops - FOOLED.off;
        const f = k < 3 ? CROUCH : !hangs ? FLY[Math.floor(k / 3) % 4] : view.reduced || Math.floor(k / 7) % 3 ? LAND : FLY[0];
        return void outlined(() => (k < 3 || f === LAND ? paint(f, x - MID, y - FEET, b.dir, WIDE) : paint(f, x - AIR_MID[0], y - 6 - AIR_MID[1], b.dir, 2 * AIR_MID[0] + 1)), b, ROLES.calm);
      }
      const rest = Math.abs(perch(p, b.i).x - b.x);
      if (b.mode === "fly" && k < 8) return void outlined(() => paint(CROUCH, x - MID, y - FEET, b.dir, WIDE), b, ROLES.calm);
      if (b.mode === "fly" && rest < 16) return void outlined(() => paint(LAND, x - MID, y - FEET, b.dir, WIDE), b, ROLES.calm);
      // Four beats and a glide; on his way up he beats all the time.
      const beat = Math.floor(k / 5) % 7;
      const fr = view.reduced ? FLY[1] : b.y < b.py - 0.3 || beat < 4 ? FLY[beat % 4] : FLY[1];
      outlined(() => paint(fr, x - AIR_MID[0], y - 6 - AIR_MID[1], b.dir, 2 * AIR_MID[0] + 1), b, ROLES.calm);
    },
    /** For the tests, and `?debug`. */
    get state() {
      return { mode: b.mode, i: b.i, x: b.x, y: b.y, act: b.act, called, below: deep.at < 0 ? null : deep.x, snubs, dir: b.dir, still: him.still, frame: b.pose.name };
    }
  };

  /** The water he stands in, over his feet, and what flies as he bathes; and when he has been seen at it, one drop, off the end of his bill. */
  function waters(x: number, y: number) {
    const [age, bath] = [t - b.actAt, b.act === "bath"];
    const wide = bath && !view.reduced ? 11 + (Math.floor(age / 8) % 3) : 10;
    for (const [dx, dy, w] of [[-wide, -1, 5], [-5, 0, 11], [wide - 4, -1, 5], [-wide - 3, 1, 4], [wide, 1, 4]] as const) R(x + dx, y + dy, w, 1, dy ? "#9cc7de" : "#e4f2f7");
    if (bath && !view.reduced) {
      const k = (age % BATH.round) - BATH.dips;
      for (let i = 0; i < 18; i++) {
        const [s, a] = [i % 2 ? 1 : -1, k - (i * 5) % 36];
        if (k > 0 && a > 0 && a < 20) R(x + s * Math.round(5 + a * (0.5 + (i % 4) * 0.22)), y - 8 - Math.round(a * (1.5 + (i % 3) * 0.3) - a * a * 0.085), i % 3 ? 1 : 2, i % 3 === 1 ? 1 : 2, i % 3 ? "#bfe0ee" : "#ffffff");
      }
    }
    const a = age - BATH.caught - 14;
    if (b.act === "caught" && a >= 0 && a < 22) R(x + b.dir * 11, y - 15 + (view.reduced ? 0 : a < 8 ? 0 : Math.round((a - 8) * (a - 8) * 0.08)), 1, 2, "#e4f2f7");
  }

  /** What he is in the middle of, by his bill, or over him where he flies; all of it in the picture. */
  function saying(x: number, y: number) {
    if (!mutters() || !mut.of) return;
    const { w, h, runs } = mut.of;
    const { dx, dy } = beside(x, y, w, h, b.mode === "sit", b.dir, { x: view.camX, y: view.camY, w: view.w }, view.dpr / view.k);
    // From his bill to over his back it goes by itself, not at once.
    const first = mut.x < -1e8 || view.reduced;
    mut.x = first ? dx : mut.x + Math.max(-4, Math.min(4, dx - mut.x));
    mut.y = first ? dy : mut.y + Math.max(-3, Math.min(3, dy - mut.y));
    const wx = Math.round(Math.max(view.camX + 3, Math.min(view.camX + view.w - w - 3, x + mut.x)));
    const wy = Math.round(y + mut.y);
    const gone = Math.floor((1 - Math.min(1, (mut.till - t) / 14)) * w);
    const left = runs.filter(([cx, , n]) => cx + n > gone).map(([cx, cy, n]) => [wx + Math.max(cx, gone), wy + cy, n - Math.max(0, gone - cx)] as const);
    for (const [cx, cy, n] of left) R(cx - 1, cy - 1, n + 2, 3, WORD.dark);
    // (By light, or the night makes them as dark as all else.)
    for (const [cx, cy, n] of left) (R(cx, cy, n, 1, WORD.ink), light(cx, cy, n, 1, "window", WORD.ink));
  }

  /** «Hviðuðr!», from far down in the water: first what rises from somebody who draws his breath there, and then it is there, letter by letter, and hops, pleased with itself. */
  function below() {
    if (deep.at < 0) return;
    const a = t - deep.at;
    const at = def!.below!;
    if (a < -KIN.breath || a >= KIN.stands) return;
    const w = Math.max(...BELOW.map(([cx, , n]) => cx + n)) + 1;
    const x = Math.round(Math.max(view.camX + 4 + w / 2, Math.min(view.camX + view.w - w / 2 - 4, deep.x)));
    if (!view.reduced) for (let i = 0; i < 7; i++) {
      const k = a + KIN.breath - i * 5;
      if (k > 0 && k < 30) R(x + ((i * 11) % 23) - 11 + (Math.floor((k + i * 3) / 7) % 2), at.y + 24 - Math.round(k * (0.9 + (i % 3) * 0.2)), i % 3 ? 1 : 2, i % 3 ? 1 : 2, "#d8f0f6");
    }
    if (a < 0) return;
    const wx = x - Math.round(w / 2);
    const wy = at.y + (view.reduced ? 0 : Math.round(12 * (1 - Math.min(1, a / 16)) ** 2));
    const from = a > KIN.stands - 14 ? Math.floor(((a - KIN.stands + 14) / 14) * w) : 0;
    const to = view.reduced ? w : 4 + a * 4;
    const left = BELOW.filter(([cx, , n]) => cx + n > from && cx < to).map(([cx, cy, n]) => [wx + Math.max(cx, from), wy + cy - (view.reduced || a > 50 ? 0 : Math.round(Math.max(0, Math.sin((a - cx / 4) * 0.5)) * 2)), n - Math.max(0, from - cx)] as const);
    for (const [cx, cy, n] of left) (R(cx - 1, cy, n + 2, 1, WORD.dark), R(cx, cy - 1, n, 3, WORD.dark));
    for (const [cx, cy, n] of left) (R(cx, cy, n, 1, WORD.ink), light(cx, cy, n, 1, "window", WORD.ink));
  }

  /** «Vindr!», small, by his bill: there as he calls, and gone while he listens. */
  function word(x: number, y: number) {
    if (called < 0) return;
    const a = t - called;
    if (a < CALL.open || a >= CALL.hears) return;
    const up = view.reduced ? 0 : a < CALL.open + 4 ? 1 : 0;
    const out = x < view.camX ? -1 : x > view.camX + view.w ? 1 : 0;
    const wx = calledAt(x, b.dir, view.camX, view.w) - out * 5;
    const wy = y - 30 + up;
    // It goes from the end it began at.
    const from = a > CALL.shut + 4 && !out ? Math.floor(((a - CALL.shut - 4) / (CALL.hears - CALL.shut - 4)) * WORD.w) : 0;
    const left = CALLED.filter(([cx, , n]) => cx + n > from).map(([cx, cy, n]) => [wx + Math.max(cx, from), wy + cy, n - Math.max(0, from - cx)] as [number, number, number]);
    // He who says it is out there: at the edge, a small mark toward him, or it is the viking who seems to say it.
    if (out) for (let i = 0; i < 5; i++) left.push([out < 0 ? view.camX + 3 + Math.abs(2 - i) : view.camX + view.w - 6, wy + 1 + i, 3 - Math.abs(2 - i)]);
    for (const [cx, cy, n] of left) (R(cx - 1, cy, n + 2, 1, WORD.dark), R(cx, cy - 1, n, 3, WORD.dark));
    for (const [cx, cy, n] of left) (R(cx, cy, n, 1, WORD.ink), light(cx, cy, n, 1, "window", WORD.ink));
  }
}
export type Raven = ReturnType<typeof createRaven>;
