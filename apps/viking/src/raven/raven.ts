import { PLAYER } from "@larshansen/pixelkit/config";
import { POLE, HOIST_STEPS } from "@larshansen/pixelkit/checkpoint";
import type { Frame } from "@larshansen/pixelkit/frames";
import { paint } from "@larshansen/pixelkit/frames";
import { R, view } from "@larshansen/pixelkit/paint";
import { ROLES } from "@larshansen/pixelkit/palette";
import type { Voice } from "@larshansen/pixelkit/sfx";
import type { Play } from "../game/play";
import type { Ravens } from "../levels/types";
import { outlined } from "../render/sprite";
import { AIR_MID, CROUCH, FEET, FLY, LAND, MID, SIT, WIDE, type Sit } from "./frames";
import { CALLED, WORD } from "./word";

// The raven who comes along (order 150, ADR 0136). He is there before the viking, sees him and flies on ahead. He reads the play and never writes to
// it: nothing he does can be felt, he hurts nobody, and nobody can stand on him or take him. Everything he does goes by the level's own steps, never
// by lot, so the same run has the same raven.
//
// Where he sits is the level's (`Ravens` in `levels/types.ts`); what he does there is here, the same in every level.

/** The steps of his call at the first flag, from when the flag is up: his bill open, shut, and what he listens for, and that he looks at the viking. */
export const CALL = { open: 8, shut: 46, hears: 62, gives: 152, end: 196 } as const;
/** How near the viking may come, in pixels, before he goes on ahead; and how far past him he lets him get while he has something to say. */
export const NEAR = 46;
export const PAST = 34;
/** Steps the viking has stood still by him before he speaks: a breath before a jump is shorter. */
export const STANDS = 40;
/** How near, across and up or down, is by him. */
export const BY = { x: 46, y: 44 } as const;
/** How fast he flies, pixels a step; and when he has the viking to overtake. */
const PACE = 3.2;
const HASTE = 4.6;

/** His voice: low and dry, two knocks of it. And the call, which is meant to carry. */
export const CROAK: readonly Voice[] = [
  ["t", "sawtooth", 138, 104, 0.1, 0.05], ["n", 760, 420, 0.1, 0.05], ["t", "square", 69, 58, 0.09, 0.03],
  ["t", "sawtooth", 122, 92, 0.15, 0.045, 0.15], ["n", 640, 340, 0.14, 0.045, 0.15], ["t", "square", 61, 50, 0.13, 0.03, 0.15]
];
export const CRY: readonly Voice[] = [
  ["t", "sawtooth", 262, 330, 0.13, 0.055], ["t", "square", 131, 165, 0.13, 0.03], ["n", 1500, 1000, 0.13, 0.05],
  ["t", "sawtooth", 370, 233, 0.36, 0.065, 0.15], ["t", "square", 185, 116, 0.36, 0.035, 0.15], ["n", 1700, 700, 0.34, 0.06, 0.15]
];

/** What says the talk (`talk.ts`), as the raven sees it. */
export interface Says {
  /** It has something to say here that has not been said. */
  readonly due: boolean;
  /** Its first faces are painted. */
  readonly ready: boolean;
  readonly open: boolean;
  /** The last time he heard some of it and went. */
  readonly left: boolean;
  begin(at: { left: boolean; atEnd?: () => void }): void;
}

type Mode = "away" | "sit" | "fly" | "gone";
type Act = "still" | "tilt" | "preen" | "hop" | "down" | "front" | "coin" | "back" | "flat" | "after" | "huff";
const LONG: Record<Act, number> = { still: 84, tilt: 58, preen: 96, hop: 14, down: 54, front: 46, coin: 118, back: 52, flat: 44, after: 64, huff: 90 };
const ROUND: readonly Act[] = ["tilt", "preen", "hop", "down", "front", "back"];

const hash = (n: number, k: number) => {
  const v = Math.sin(n * 127.1 + k * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const smooth = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t));

export function createRaven(o: { sound(parts: readonly Voice[], x: number): void; hush(secs: number): void; /** Somebody else has the words. */ taken?(): boolean; says?: Says | null }) {
  let def: Ravens | null = null;
  const him = { x: 0, y: 0, still: 0, was: 0 };
  const b = { mode: "away" as Mode, i: 0, x: 0, y: 0, px: 0, py: 0, dir: -1 as 1 | -1, since: 0, act: "still" as Act, actAt: 0, n: 0, last: "still" as Act, v: 0, from: { x: 0, y: 0 }, pose: SIT.level as Frame };
  /** The step the call began, or -1; how often he has been run past with it unsaid. */
  let called = -1;
  let snubs = 0;
  /** The place where he was left talking: he does not begin again there while the viking is about. */
  let spoken = -1;
  let spoke = false;
  let t = 0;
  let lives = 0;

  const perch = (p: Play, i: number) => {
    const q = def!.perches[i];
    if (q.flag === undefined) return { x: q.x, y: q.y };
    const f = p.flags[q.flag];
    return { x: f.x + 1, y: f.bottom - POLE.h };
  };
  /** The first place that is still ahead of him. */
  const ahead = (p: Play, from = 0) => {
    const n = def!.perches.length;
    for (let i = from; i < n; i++) if (perch(p, i).x > him.x - 12) return i;
    return n - 1;
  };
  const sit = (p: Play, i: number) => {
    const at = perch(p, i);
    Object.assign(b, { mode: "sit", i, x: at.x, y: at.y, px: at.x, py: at.y, since: t, act: "still", actAt: t, dir: him.x < at.x ? -1 : 1 });
  };
  /** Begun, or begun again after a lost life: he is where the viking has yet to come. */
  const place = (p: Play) => {
    called = -1;
    const i = ahead(p);
    sit(p, i);
    if (def!.perches[i].lands && him.x < b.x - 130) b.mode = "away";
  };
  const fly = (p: Play, i: number) => {
    Object.assign(b, { mode: "fly", i, since: t, v: 0, from: { x: b.x, y: b.y } });
    b.dir = perch(p, i).x < b.x ? -1 : 1;
  };
  const begin = (act: Act) => {
    if (b.act !== "still") b.last = b.act;
    b.act = act;
    b.actAt = t;
  };
  /** The untaken skilling he can see from here. */
  const coin = (p: Play) => p.skilling.find((s) => s.at === null && Math.abs(s.box.x - b.x) < 64 && s.box.y > b.y - 30 && s.box.y < b.y + 60);
  const next = (p: Play) => {
    if (b.act !== "still") return begin("still");
    b.n++;
    const list = ROUND.filter((a) => a !== b.last && (a !== "hop" || def!.perches[b.i].room));
    if (b.last !== "coin" && b.n % 3 === 1 && coin(p)) return begin("coin");
    begin(snubs && b.n % 2 ? "huff" : list[Math.floor(hash(b.n, b.i + 3) * list.length)]);
  };

  /** Whether the viking stands by him, on ground that does not move, with nothing on its way at him. */
  const by = (p: Play) => {
    if (o.taken?.() || spoken === b.i || him.still < STANDS || Math.abs(him.x - b.x) > BY.x || Math.abs(him.y - b.y) > BY.y + 20 || him.y < b.y - BY.y) return false;
    if (Math.abs(p.lastGround.x - him.x) > 1 || Math.abs(p.lastGround.bottom - him.y) > 1 || p.t < p.safeUntil || p.hearts <= 0 || p.runeAt !== null) return false;
    for (const e of p.enemies) {
      if (!e.alive || e.calm || e.shy) continue;
      const [dx, dy] = [Math.abs(e.x - him.x), Math.abs(e.y - him.y)];
      const comes = e.act && (e.act.as === "dive" || e.act.as === "cross" || e.act.as === "bolt" || e.act.as === "climb");
      if (dx < (comes ? 150 : 52) && dy < (comes ? 150 : 52)) return false;
    }
    return !p.shots.some((s) => s.spent === undefined && Math.abs(s.x - him.x) < 130);
  };

  /** The call: only the raven, the word, and then nothing. */
  const calling = () => {
    const a = t - called;
    if (a === CALL.open) o.sound(CRY, b.x);
    // The music and the place's own sounds go down with the call, and stay down while he listens.
    if (a >= CALL.open && a < CALL.gives) o.hush(0.25);
    if (a >= CALL.end) {
      called = -1;
      begin("still");
    }
  };

  const landed = (p: Play) => {
    const at = perch(p, b.i);
    Object.assign(b, { mode: "sit", x: at.x, y: at.y, since: t, dir: him.x < at.x ? -1 : 1 });
    begin("still");
  };
  const flying = (p: Play) => {
    const k = t - b.since;
    if (k < 8) return;
    const to = perch(p, b.i);
    b.v = Math.min(him.x > b.x - 30 ? HASTE : PACE, b.v + 0.5);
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

  const sitting = (p: Play) => {
    const q = def!.perches[b.i];
    const due = !!q.talk && !!o.says?.due;
    // Heard out, he bears no grudge.
    if (!o.says?.due) snubs = 0;
    const pass = him.x - b.x;
    if (called >= 0) {
      // Whoever has run on is not called back: he has called, and goes after.
      if (pass < 84 || t - called < CALL.hears) return calling();
      called = -1;
      if (due) snubs++;
      return go(p);
    }
    // The flag goes up under him: when it is up, he calls.
    if (q.flag === def!.call && q.flag !== undefined) {
      const up = p.raisedAt[q.flag];
      if (up !== null && t - up >= HOIST_STEPS + 4 && t - up < 400 && !done.has(up)) {
        done.add(up);
        called = t;
        return;
      }
      if (up === null || !done.has(up)) {
        if (pass > 90) go(p);
        return ways(p, due);
      }
    }
    if (p.runeAt !== null) {
      if (!due) leave();
      return;
    }
    if (Math.abs(pass) > 120) spoken = -1;
    if (due) {
      // Left while he spoke, he has his answer, and goes ahead to where he may be heard.
      const cut = o.says!.left && spoken !== b.i && spoke;
      if (cut) (spoken = b.i), (spoke = false);
      if ((pass > PAST || cut) && b.i < def!.perches.length - 1) {
        snubs++;
        return go(p);
      }
      if (o.says!.ready && by(p) && t - b.since > 20) return speak();
      return ways(p, true);
    }
    if (b.i < def!.perches.length - 1 && pass > -NEAR && t - b.since > 24) return go(p);
    ways(p, false);
  };
  const done = new Set<number>();
  const go = (p: Play) => {
    if (b.i >= def!.perches.length - 1) return;
    fly(p, Math.max(b.i + 1, ahead(p, b.i + 1)));
  };
  /** Away over the edge of the picture, toward the next station. */
  const leave = () => Object.assign(b, { mode: "gone", since: t, v: 0, dir: 1 });
  const speak = (atEnd?: () => void) => {
    o.sound(CROAK, b.x);
    b.dir = him.x < b.x ? -1 : 1;
    spoke = true;
    o.says!.begin({ left: him.x < b.x, atEnd });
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
    if (b.act !== "flat" && b.act !== "after") {
      // He looks at whoever comes; and when he is looked at for a while, somewhere else. Not when he has something to say.
      if (due && near && b.act !== "still" && b.act !== "tilt" && b.act !== "huff") begin("still");
      else if (!due && near && him.still > 24 && b.act !== "back" && age > 20) begin("back");
    }
    if (b.act === "still" || b.act === "tilt" || b.act === "huff") b.dir = him.x < b.x ? -1 : 1;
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
    const name = ((): Sit => {
      if (called >= 0) {
        const a = t - called;
        return a < CALL.open ? "tall" : a < CALL.shut ? "call" : a < CALL.hears ? "tall" : a < CALL.gives ? "talltilt" : a < CALL.gives + 20 ? "tallfront" : blink ? "shut" : "level";
      }
      const near = Math.abs(him.x - b.x) < 100;
      const due = !!def!.perches[b.i].talk && !!o.says?.due;
      switch (b.act) {
        case "still":
          if (due && near) return him.still > 14 ? (blink ? "tallshut" : him.still > 26 ? "talltilt" : "tall") : snubs > 1 ? "huff" : blink ? "shut" : snubs ? "dry" : "level";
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
        case "huff":
          return snubs > 1 ? (age < 50 ? "huffaway" : "huffback") : age < 50 ? "backdry" : "dry";
      }
    })();
    return SIT[name];
  };

  return {
    /** A scene begins. */
    visit(p: Play) {
      def = p.def.ravens ?? null;
      done.clear();
      snubs = 0;
      spoken = -1;
      spoke = false;
      if (!def) return;
      t = p.t;
      lives = p.lives;
      p.raisedAt.forEach((at) => at !== null && done.add(at));
      him.x = p.body.x + PLAYER.w / 2;
      him.y = p.body.y + PLAYER.h;
      place(p);
    },
    step(p: Play) {
      if (!def) return;
      const [x, y] = [p.body.x + PLAYER.w / 2, p.body.y + PLAYER.h];
      const back = p.t < t || p.lives < lives || Math.abs(x - him.x) > 90;
      him.still = Math.abs(x - him.x) < 0.05 && Math.abs(y - him.y) < 0.05 && p.body.onGround ? him.still + 1 : 0;
      him.x = x;
      him.y = y;
      t = p.t;
      lives = p.lives;
      b.px = b.x;
      b.py = b.y;
      if (back) return place(p);
      if (b.mode === "away") {
        // He lands where the viking was going to sit.
        if (him.x > b.x - 118) {
          const to = perch(p, b.i);
          Object.assign(b, { x: to.x + 120, y: to.y - 74, px: to.x + 120, py: to.y - 74 });
          fly(p, b.i);
          b.since = t - 8;
          b.v = PACE;
        }
      } else if (b.mode === "fly") flying(p);
      else if (b.mode === "gone") {
        b.v = Math.min(3.4, b.v + 0.15);
        b.x += b.v;
        b.y -= b.v * 0.45;
      } else sitting(p);
    },
    /** The rune is his and its flight is over: what has not been said is said now, and then `then` is run. False when there is nothing to say. */
    atEnd(then: () => void): boolean {
      if (!def || b.mode !== "sit" || !o.says?.due || !o.says.ready) return false;
      speak(() => {
        leave();
        then();
      });
      return true;
    },
    /** From his call till he flies on, and while they talk, nobody else has the words. */
    get speaks() {
      return !!def && (called >= 0 || !!o.says?.open);
    },
    /** The flag whose top he sits on: its tick waits for him to go. */
    get onFlag(): number | null {
      return def && b.mode === "sit" ? def.perches[b.i].flag ?? null : null;
    },
    draw(p: Play, alpha: number) {
      if (!def || b.mode === "away") return;
      const f = view.reduced ? 1 : alpha;
      const x = Math.round(b.px + (b.x - b.px) * f);
      const y = Math.round(b.py + (b.y - b.py) * f);
      if (x < view.camX - 40 || x > view.camX + view.w + 40) return;
      if (b.mode === "sit") {
        b.pose = posed();
        outlined(() => paint(b.pose, x - MID, y - FEET, b.dir, WIDE), b, ROLES.calm);
        word(x, y);
        return;
      }
      const k = t - b.since;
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
      return { mode: b.mode, i: b.i, x: b.x, y: b.y, act: b.act, called, snubs, dir: b.dir, still: him.still, frame: b.pose.name };
    }
  };

  /** «Vindr!», small, by his bill: there as he calls, and gone while he listens. */
  function word(x: number, y: number) {
    if (called < 0) return;
    const a = t - called;
    if (a < CALL.open || a >= CALL.hears) return;
    const up = view.reduced ? 0 : a < CALL.open + 4 ? 1 : 0;
    const wx = b.dir > 0 ? x + 12 : x - 12 - WORD.w;
    const wy = y - 30 + up;
    // It goes from the end it began at.
    const from = a > CALL.shut + 4 ? Math.floor(((a - CALL.shut - 4) / (CALL.hears - CALL.shut - 4)) * WORD.w) : 0;
    const left = CALLED.filter(([cx, , n]) => cx + n > from).map(([cx, cy, n]) => [wx + Math.max(cx, from), wy + cy, n - Math.max(0, from - cx)] as const);
    for (const [cx, cy, n] of left) (R(cx - 1, cy, n + 2, 1, WORD.dark), R(cx, cy - 1, n, 3, WORD.dark));
    for (const [cx, cy, n] of left) R(cx, cy, n, 1, WORD.ink);
  }
}
export type Raven = ReturnType<typeof createRaven>;
