import { PLAYER } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { quality } from "../view";
import type { Stage } from "@larshansen/pixelkit/stage";
import type { Play } from "../game/play";
import { PIGEON } from "./foes";
import { stamp, type Frame } from "./frames";
import { NATURAL } from "./natural";
import { ring } from "./ring";

// The glamour starts at the quay (order 128, ADR 0106): the first time anyone comes to Langkaia it is the quay of any day, until Loki comes
// on across the water, strikes one pose, and his glamour runs out along the quay as a ring, the rune's daylight turned round. Then he sees
// the viking, blows him a kiss and is gone, and the level is as it always was. Once per browser, as the gifts (ADR 0091); drawing and sound
// only: nothing is held, and the ring is always far ahead of him, so whatever can hurt him looks it before he can reach it.
//
// Here is what the first picture needs (the calm quay) and the show's clock; what is drawn of the show, and Loki, is `show/quay.ts`, a file
// of its own asked for after the level's first picture. If it has not come in time the glamour is simply on, as on every other visit.

/** Where it is remembered as seen. */
export const QUAY_KEY = "viking.quay";
/** The show starts at his first step or jump, or after this many steps without one; its file is waited for this much longer, no more. */
export const IDLE = 90;
export const PATIENCE = 20;

/** The show by its age in steps. Loki comes up behind the tower as the billboard's tubes come on, turns and sways, spins, and strikes his pose. */
export const AT = { tube: 8, up: 30, spin: 54, pose: 64, ring: 68, sees: 118, joy: 136, kiss: 160, blown: 168, puff: 200, snatch: 232, end: 300, out: 340 } as const;
/** With reduced motion: the glamour fades in over a second, he stands there, and fades. */
export const STILL_AT = { on: 60, going: 200, end: 260 } as const;

/** How far the ring has run, `age` steps after it set off: from him, slowly enough to be seen, then away. */
export const ringAt = (age: number) => (age < 0 ? 0 : 16 + 2.6 * age + 0.07 * age * age);

/** What `show/quay.ts` gives. */
export interface Show {
  /** After a picture of the level: the next of his is made. */
  ahead(): void;
  /** On the near layer's canvas, behind the street: Loki on the tower, the towers' lights. */
  far(stage: Stage, age: number, side: number): void;
  /** Over the street, after the night's tint: the ring, what it lights as it passes, the pigeons, the kiss, the glitter. */
  over(age: number, p: Play, side: number): void;
}

/** Seen on this page, where nothing can be kept (exported for the tests). */
export const seen = { it: false };
function shown(): boolean {
  if (seen.it) return true;
  try {
    return localStorage.getItem(QUAY_KEY) === "1";
  } catch {
    return true;
  }
}
function remember() {
  seen.it = true;
  try {
    localStorage.setItem(QUAY_KEY, "1");
  } catch {
    // for this visit only
  }
}

/** Whether this page shows it: once per browser; under `?debug` only with `&glamour`, and then whatever was seen before, not remembered. */
function wanted(): { now: boolean; asked: boolean } {
  if (typeof location === "undefined") return { now: false, asked: false };
  const q = new URLSearchParams(location.search);
  const asked = q.has("debug") && (q.has("glamour") || q.has("new"));
  return { now: asked || (!q.has("debug") && !shown()), asked };
}

/** The pigeons on the billboard's top (their left, and which way each faces): any quay's. The first two are in view upright before he moves. */
export const PERCHED = [
  { x: 203, facing: 1, letter: 0 },
  { x: 219, facing: -1, letter: 1 },
  { x: 231, facing: 1, letter: 3 }
] as const;
/** A frame in another ramp, and turned. */
export function inked(f: Frame, ink: Record<string, string>): Frame {
  return { ...f, ink: f.ink.map((c) => ink[c] ?? c) };
}
export function turnedRound(f: Frame, w: number): Frame {
  const runs = Int16Array.from(f.runs);
  for (let i = 0; i < runs.length; i += 4) runs[i] = w - f.runs[i] - f.runs[i + 2];
  return { ...f, runs, x0: w - f.x1, x1: w - f.x0 };
}
let grey: Frame[][] | null = null;

export function createQuay(voice: (name: "stab" | "piece", x?: number) => void, load: () => Promise<Show>) {
  let show: Show | null = null;
  let loading: Promise<void> | null = null;
  let asked = false;
  let drawn = false;
  /** The step of his first press, and the step the show began. */
  let pressed = -1;
  let since = -1;
  let side = -1;
  let t = 0;
  const off = () => {
    ring.on = false;
    ring.tubes = 9;
    ring.fade = 1;
    delete quality.show;
  };
  const age = () => (since < 0 ? -1 : t - since);
  const ready = () =>
    (loading ??= load().then(
      (s) => void (show = s),
      () => void (loading = null)
    ));
  return {
    /** A scene begins: the calm quay, if it is Langkaia's start, and it is the first time (or asked for). */
    visit(p: Play) {
      off();
      pressed = since = -1;
      drawn = false;
      side = -1;
      t = p.t;
      const w = p.def.id === "langkaia" ? wanted() : null;
      if (!w?.now || p.t > 0 || p.body.x > 160) return;
      asked = w.asked;
      Object.assign(ring, { on: true, x: 0, y: 0, r: 0, tubes: 0, fade: 0 });
    },
    /** The place's name waits until he has gone (a cold open, then the title), and so do a sign's words, which on a phone on its side lay over him (main.ts). */
    holds: () => ring.on && !view.reduced && (since < 0 || age() < AT.snatch + 20),
    /** After a picture of it: the show's file asked for; and once it is here, his pictures made one at a time. */
    drawn() {
      if (!ring.on) return;
      if (show) show.ahead();
      else void ready();
    },
    /** `?debug&glamour` on a stepped page: the show's file, then the picture again. */
    ready,
    step(p: Play) {
      if (!ring.on) return;
      // Begun again, after a lost life: it is not shown twice.
      if (p.t < t) return off();
      t = p.t;
      if (since < 0) {
        if (pressed < 0 && (p.body.vx !== 0 || !p.body.onGround)) pressed = t;
        const due = pressed < 0 ? IDLE : Math.min(pressed, IDLE);
        if (t < due) return;
        if (!show && !asked) {
          if (t >= due + PATIENCE) off();
          return;
        }
        since = t;
        if (!asked) remember();
        quality.show = true;
      }
      const a = age();
      if (view.reduced) {
        // The glamour comes on everywhere at once, gently; nothing he can meet is near him.
        ring.r = 1e6;
        ring.tubes = 9;
        ring.fade = Math.min(1, a / STILL_AT.on);
        if (a === STILL_AT.on) voice("stab");
        if (a >= STILL_AT.end) off();
        return;
      }
      ring.fade = 1;
      ring.tubes = Math.floor(a / AT.tube) + 1;
      if (a === AT.pose) voice("stab");
      if (a === AT.puff) voice("piece");
      // Where he stands on the screen: the camera is about here for the viking, and the tower in its layer.
      const him = p.body.x + PLAYER.w / 2;
      const cam = Math.max(0, him + 22 - view.w / 2);
      const at = TOWER.x * NEAR - ((cam + view.w / 2) * NEAR - view.w / 2) + cam;
      if (!drawn) Object.assign(ring, { x: at, y: 124 });
      ring.r = ringAt(a - AT.ring);
      // He looks to the side the viking is on.
      if (Math.abs(him - at) > 12) side = Math.sign(him - at);
      if (a >= AT.out) off();
    },
    /** Behind the lane: the pigeons on the billboard, before the ring reaches them. */
    back(t: number) {
      if (!ring.on || view.reduced || !ring.calm(PERCHED[0].x, 166)) return;
      grey ??= [1, -1].map((f) => PIGEON.idle.map((fr) => (f > 0 ? inked(fr.bare ?? fr, NATURAL.pigeon.ink) : turnedRound(inked(fr.bare ?? fr, NATURAL.pigeon.ink), PIGEON.w))));
      const a = age();
      PERCHED.forEach((q, i) => {
        if (!ring.calm(q.x + 6, 166)) return;
        // Pecking now and then, each in its own time; up a little as the tube under it comes on.
        const start = a - (q.letter * AT.tube);
        const hop = start >= 0 && start < 10 ? Math.round(Math.sin((start / 10) * Math.PI) * 4) : 0;
        const peck = a < 0 && (t + i * 37) % 80 < 14;
        stamp(grey![q.facing > 0 ? 0 : 1][peck ? 1 : 0], q.x, 172 - PIGEON.h - hop);
      });
    },
    far(stage: Stage) {
      if (since < 0 || !ring.on || !show) return;
      show.far(stage, age(), side);
      drawn = true;
    },
    over(p: Play) {
      if (since >= 0 && ring.on) show?.over(age(), p, side);
    }
  };
}

/** The tower across the water he stands on (MUNCH, `near` in `levels/langkaia.ts`): where its layer has it, the middle of its top, how wide. */
export const TOWER = { x: 300, top: 158, dx: 3, half: 9 } as const;
export const NEAR = 0.4;
