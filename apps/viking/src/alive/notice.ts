import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { WINDUP, enemyBox, untilThrow, windingUp, type Enemy } from "../game/enemies";
import type { Play } from "../game/play";
import { clock, moving, step4, turnAge } from "./parts";
import { frame, type Frame, type Piece } from "./frames";

// They have seen him (order 132, ADR 0111). Every enemy shows that he is there, each in its own way, by drawing alone: what it shows and
// what it does are two things. Four moments:
//
//   start    he comes near: once, as it first sees him, a start of its own (the pigeon's neck goes long)
//   look     its head comes up and stays on him: before it, over it, behind its back as he goes by, whichever way it walks
//   flinch   one beside it is stomped: feathers or fur on end, one start and a settling, and its feet hurry for a moment (never its speed)
//   pleased  it has hit him: a second of being pleased with itself
//
// The rules never read any of it. `noteNotice` reads the play after each step of the rules (feel's `step`, beside `noteTurns`) and keeps
// what each enemy has noticed here; the drawing asks `noticeOf`. While a thrower winds up or a jumper gathers itself or leaps, and while a
// thing is calm (stone, a swan at peace), nothing of this is shown: those are what he reads to live (ADR 0098). With reduced motion only
// the look is.

/**
 * `?debug&unseen` (order 132): off, nobody has noticed him, every enemy drawn as before. Read here and not in `debug.ts`, which comes after a
 * stepped page's steps: one beaten in them is drawn from the last shape it had, and that must be the old one too.
 */
export const NOTICE = { on: typeof location === "undefined" || !/[?&]debug\b/.test(location.search) || !/[?&]unseen\b/.test(location.search) };

/** How near he is seen, across and up or down, and how far he must be to be lost again (art px); after how long away it starts anew (steps). */
export const SEES = { x: 6.5 * TILE, y: 6 * TILE, lose: 9 * TILE, forget: 300 };
/** How long each moment lasts, in steps; `hurry`: how long its feet hurry after a flinch. */
export const LASTS = { start: 22, flinch: 26, hurry: 56, pleased: 64 };
/** Two starts are never nearer in time than this (steps): never a crowd act. */
export const APART = 9;
/** One beside it: as near as this to the one he stomped (art px). */
export const BESIDE = { x: 7 * TILE, y: 6 * TILE };

export type Show = "start" | "look" | "flinch" | "pleased";
/** Where he is, seen from it: level with it, up (45 degrees or so), right over it, down, or right under it. */
export type Way = "level" | "up" | "over" | "down" | "under";

export interface Notice {
  show: Show;
  /** Steps since the moment began. */
  age: number;
  /** He is behind it, as it is drawn facing now. */
  back: boolean;
  way: Way;
  /** Its feet hurry. */
  hurry: boolean;
}

interface Mind {
  /** Which side he is on, and how high, as its head has come round to him; the step its head last moved. */
  side: 1 | -1;
  way: Way;
  turnedAt: number;
  /** It sees him now; since when; the step he was last within sight. */
  sees: boolean;
  last: number;
  /** The step of its start, its flinch and its being pleased. */
  start: number;
  flinch: number;
  pleased: number;
}

const minds = new WeakMap<Enemy, Mind>();
const NEVER = -9999;
/** The last start's step, the step last read, where he was on it, and what was in the air: to tell who hit him. */
const was = { t: NEVER, start: NEVER, x: 0, y: 0, safe: 0, shots: [] as { x: number; y: number; by: number }[] };

/** What he reads to live is on: a wind-up, a jumper's ripple or leap; or it is no danger just now (calm, beaten). Nothing is shown then. */
export function busy(e: Enemy, t: number): boolean {
  if (!e.alive || e.calm) return true;
  if (e.def.kind === "thrower") return windingUp(e, t) || untilThrow(e, t) === 0;
  if (e.def.kind === "jumper") return true;
  return false;
}

/** Where he is, seen from it: a little of the way it already looks is kept, so its head does not go to and fro at a border. */
function wayTo(dx: number, dy: number, now: Way): Way {
  const a = Math.abs(dx);
  const up = -dy;
  if (a < (now === "over" || now === "under" ? 12 : 9)) {
    if (up > 14) return "over";
    if (up < -14) return "under";
  }
  if (up > a * (now === "up" || now === "over" ? 0.45 : 0.6) && up > 10) return "up";
  if (up < -a * (now === "down" || now === "under" ? 0.45 : 0.6) && up < -10) return "down";
  return "level";
}

/** The least steps between two moves of its head: a head turns, it does not flicker. */
const HEAD = 6;

/** After each step of the rules: who has seen him, who flinches, who is pleased. Reads the play, writes nothing of it. */
export function noteNotice(p: Play) {
  if (!NOTICE.on || !p.enemies.length) return;
  const t = p.t;
  if (t === was.t) return;
  const fresh = t < was.t || t - was.t > 1;
  if (fresh) (was.start = NEVER), (was.shots.length = 0);
  const hx = p.body.x + PLAYER.w / 2;
  const hy = p.body.y + PLAYER.h / 3;
  // A heart lost on this step (his moment of safety is new): by whom.
  const by = !fresh && p.safeUntil > was.safe && p.safeUntil > t && p.hurt ? whoHit(p) : null;
  let stomped: Enemy | null = null;
  for (const e of p.enemies) {
    if (e.beatenAt === t) stomped = e;
    if (!e.alive) continue;
    const dx = hx - e.x;
    let m = minds.get(e);
    // What he reads to live breaks a moment off, and it does not come back.
    const at = busy(e, t);
    if (at && m) m.start = m.flinch = m.pleased = NEVER;
    if (!m && Math.abs(dx) > SEES.lose) continue;
    const dy = hy - (e.y - e.h * 0.8);
    const near = Math.abs(dx) <= SEES.x && Math.abs(dy) <= SEES.y;
    if (!m) {
      if (!near) continue;
      minds.set(e, (m = { side: dx < 0 ? -1 : 1, way: wayTo(dx, dy, "level"), turnedAt: t, sees: false, last: NEVER, start: NEVER, flinch: NEVER, pleased: NEVER }));
    }
    if (near && !m.sees && !at) {
      // Once, as it first sees him, a start; a thrower only with time for it before it winds up. Never two in the same moment: the next waits.
      const first = t - m.last > SEES.forget;
      const room = e.def.kind !== "thrower" || untilThrow(e, t) > WINDUP + LASTS.start + 8;
      if (!first || !room) m.sees = true;
      else if (t - was.start >= APART) (m.sees = true), (m.start = was.start = t);
    }
    if (m.sees && (Math.abs(dx) > SEES.lose || Math.abs(dy) > SEES.lose)) m.sees = false;
    if (!m.sees) continue;
    m.last = t;
    if (t - m.turnedAt < HEAD) continue;
    const side = dx > 3 ? 1 : dx < -3 ? -1 : m.side;
    const way = wayTo(dx, dy, m.way);
    if (side !== m.side || way !== m.way) (m.side = side), (m.way = way), (m.turnedAt = t);
  }
  if (by) {
    const m = minds.get(by);
    if (m) (m.pleased = t + 6), (m.sees = true), (m.last = t);
  }
  if (stomped) startle(p, stomped, t);
  was.t = t;
  was.x = p.body.x;
  was.y = p.body.y;
  was.safe = p.safeUntil;
  was.shots.length = 0;
  for (const s of p.shots) if (s.spent === undefined) was.shots.push({ x: s.x + s.vx, y: s.y + s.vy, by: s.by });
}

/** The ones beside one he has just stomped, the nearest first and never two in a step: each starts a little after the one before it. */
function startle(p: Play, at: Enemy, t: number) {
  const beside = p.enemies.filter((e) => e.alive && !busy(e, t) && minds.has(e) && Math.abs(e.x - at.x) <= BESIDE.x && Math.abs(e.y - at.y) <= BESIDE.y);
  beside.sort((a, b) => Math.abs(a.x - at.x) - Math.abs(b.x - at.x));
  beside.forEach((e, i) => {
    const m = minds.get(e)!;
    m.flinch = t + 3 + i * 5;
    m.sees = true;
    m.last = t;
  });
}

/** Who took the heart: the one whose box he was in, where he was a step ago or is now; else who threw what is gone from the air by him. */
function whoHit(p: Play): Enemy | null {
  let best: Enemy | null = null;
  let least = Infinity;
  for (const [x, y] of [[was.x, was.y], [p.body.x, p.body.y]])
    for (const e of p.enemies) {
      const box = enemyBox(e, p.t);
      if (!box || box.x > x + PLAYER.w + 3 || box.x + box.w < x - 3 || box.y > y + PLAYER.h + 3 || box.y + box.h < y - 3) continue;
      const d = Math.abs(e.x - x - PLAYER.w / 2) + Math.abs(e.y - e.h / 2 - y - PLAYER.h / 2);
      if (d < least) (least = d), (best = e);
    }
  if (best) return best;
  for (const s of was.shots) {
    if (p.shots.some((o) => o.by === s.by && Math.abs(o.x - s.x) < 6 && Math.abs(o.y - s.y) < 6)) continue;
    const d = Math.abs(s.x - was.x - PLAYER.w / 2) + Math.abs(s.y - was.y - PLAYER.h / 2);
    if (d < 32 && d < least) (least = d), (best = p.enemies[s.by] ?? null);
  }
  return best;
}

/** For the sheets and the tests: every enemy shows this, whatever it has noticed; null: as it has. */
export const posed: { as: Notice | null } = { as: null };

/** What an enemy shows of him at step `t`, or null: nothing (it has not seen him, or it is busy with what he reads to live). */
export function noticeOf(e: Enemy, t: number): Notice | null {
  if (posed.as) return posed.as;
  const m = minds.get(e);
  if (!m || !NOTICE.on || busy(e, t)) return null;
  // On the first step of a turn it is drawn facing as before (`parts`), so what is behind it is too.
  const dir = turnAge(e) === 0 && !view.reduced ? -e.dir : e.dir;
  const back = m.side !== dir;
  const hurry = !view.reduced && t >= m.flinch && t - m.flinch < LASTS.hurry;
  if (!view.reduced)
    for (const show of ["flinch", "pleased", "start"] as const) {
      const age = t - m[show];
      if (age >= 0 && age < LASTS[show]) return { show, age, back, way: m.way, hurry };
    }
  return m.sees ? { show: "look", age: t - m.turnedAt, back, way: m.way, hurry } : null;
}

// --- How a look shows it -----------------------------------------------------------------------------------------------------

/** The upper part of a drawing in a pose: its pieces, or for one whose body moves with its cycle (a bird on the wing), its pieces at each step of it. */
export type Upper = readonly Piece[] | ((k: number) => readonly Piece[]);

/**
 * A look's four moments as drawings. Each pose is all of it but what its cycle moves (`legs`: standing, 0, then the cycle's four), which
 * goes on under every pose. What it has not is left out: with no `back` it does not look round, with no `start` it has none.
 */
export interface Poses {
  /**
   * The letter of the neon it glows in after dark (order 50), where a pose has another neon commonest than the look it is of: its glow must not
   * change colour because it turned its head.
   */
  glow?: string;
  legs(k: number, pose: keyof Poses): readonly Piece[];
  /** Looking ahead of it; up at him; right up as he goes over; down; right down. */
  level: Upper;
  up?: Upper;
  over?: Upper;
  down?: Upper;
  under?: Upper;
  /** The same over its back. */
  back?: Upper;
  backUp?: Upper;
  backDown?: Upper;
  /** Its start: the start itself, then its coming down from it; and with him behind it. */
  start?: readonly Upper[];
  startBack?: readonly Upper[];
  /** One start and a settling. */
  flinch?: readonly Upper[];
  /** Two poses, turn about. */
  pleased?: readonly Upper[];
}

/** How long the first of a moment's drawings is held, in steps; what it is pleased in goes turn about at this pace. */
const FIRST = { start: 13, startBack: 13, flinch: 11, pleased: 16 };

/** Which of its drawings a look shows for a notice: the pose's name and which of its drawings. */
export function poseOf(p: Poses, n: Notice): [keyof Poses, number] {
  if (n.show !== "look") {
    const named = n.show === "start" && n.back && p.startBack ? "startBack" : n.show;
    const s = p[named];
    if (s?.length) return [named, n.show === "pleased" ? Math.floor(n.age / FIRST.pleased) % s.length : n.age < FIRST[n.show] ? 0 : Math.min(1, s.length - 1)];
  }
  const first = (...names: (keyof Poses)[]): [keyof Poses, number] => [names.find((k) => p[k]) ?? "level", 0];
  if (n.way === "over") return first("over", "up");
  if (n.way === "under") return first("under", "down");
  if (n.back) return n.way === "up" ? first("backUp", "back") : n.way === "down" ? first("backDown", "back") : first("back");
  return n.way === "up" ? first("up") : n.way === "down" ? first("down") : first("level");
}

/** A piece whose rows may be written as far as they reach (a pose's rows seldom end alike); `glam`: a glam mark. */
export function part(rows: readonly string[], dx = 0, dy = 0, glam = false): Piece {
  const w = Math.max(...rows.map((r) => r.length));
  return [rows.map((r) => r.padEnd(w, ".")), dx, dy, glam];
}

/** The neon a pose glows in after dark, where its look names one (`Poses.glow`); `drawFoe` asks. */
export const poseGlow = new WeakMap<Frame, string>();
const made = new WeakMap<Poses, Map<string, Frame>>();
/** A pose over a step of its cycle, made once. `ink`: its letters' colours. */
export function poseFrame(p: Poses, pose: keyof Poses, i: number, k: number, ink: Record<string, string>, name: string): Frame {
  let of = made.get(p);
  if (!of) made.set(p, (of = new Map()));
  const key = `${pose}${i}/${k}`;
  let f = of.get(key);
  if (!f) {
    const up = (pose in FIRST ? (p[pose] as readonly Upper[])[i] : p[pose]) as Upper;
    f = frame(`${name}, ${pose}${i || ""}${k ? `, ${k}` : ""}`, ink, ...(typeof up === "function" ? up(k) : up), ...p.legs(k, pose));
    of.set(key, f);
    if (p.glow) poseGlow.set(f, ink[p.glow]);
  }
  return f;
}

/** The step of its cycle an enemy's legs are at under a pose: 0 standing, 1 to 4 going; hurried, by the clock and twice as fast. */
export function legsOf(e: Enemy, hurry: boolean): number {
  if (!moving(e)) return 0;
  const own = clock.t + (e.def.offset ?? 0) + (e.def.phase ?? 0);
  if (e.def.kind === "flyer") return 1 + (Math.floor(own / (hurry ? 3 : 6)) % 4);
  return 1 + (hurry ? Math.floor(own / 3) % 4 : step4(e));
}

/** The frame an enemy shows for what it has noticed, or null: as it is drawn anyway. */
export function seenFrame(e: Enemy, t: number, p: Poses | undefined, ink: Record<string, string>, name = e.def.drawAs ?? e.def.look): Frame | null {
  const n = p && noticeOf(e, t);
  if (!n) return null;
  const [pose, i] = poseOf(p, n);
  return poseFrame(p, pose, i, legsOf(e, n.hurry), ink, name);
}
