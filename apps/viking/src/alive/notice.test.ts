import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { view } from "@larshansen/pixelkit/paint";
import { ENEMY } from "@larshansen/pixelkit/palette";
import { autopilot } from "../game/bot";
import { untilThrow, windingUp, type Enemy } from "../game/enemies";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, loadLevel } from "../levels/index";
import * as R from "../levels/routes";
import { census, type Drawn } from "./census";
import { FOE_INK, SEEING, foeFrame } from "./foes";
import { pixels, type Frame } from "./frames";
import { LEANS, NEON_A, commonest } from "./glamour";
import { APART, LASTS, NOTICE, busy, noteNotice, noticeOf, poseFrame, poseOf, posed, type Notice, type Poses, type Show, type Way } from "./notice";
import { clock, noteTurns } from "./parts";

// They have seen him (order 132, ADR 0111): what an enemy shows of him and what it does are two things. Held here: nothing of it is drawn
// while what he reads to live is on, the play is not touched, no drawing reaches further out of its box than the look's own frames did,
// a start is no wind-up, none comes with another, and with reduced motion only the head turns.

const JUST = (show: Show, age = 0, back = false, way: Way = "level"): Notice => ({ show, age, back, way, hurry: false });
/** Every moment a look can show, by name. */
const MOMENTS: [string, Notice][] = [
  ...(["level", "up", "over", "down", "under"] as Way[]).map((w): [string, Notice] => [`looking ${w}`, JUST("look", 0, false, w)]),
  ...(["level", "up", "down"] as Way[]).map((w): [string, Notice] => [`looking back, ${w}`, JUST("look", 0, true, w)]),
  ["starting", JUST("start")],
  ["after its start", JUST("start", LASTS.start - 1)],
  ["starting, he behind it", JUST("start", 0, true)],
  ["flinching", JUST("flinch")],
  ["settling", JUST("flinch", LASTS.flinch - 1)],
  ["pleased", JUST("pleased")],
  ["pleased, the other way", JUST("pleased", 17)]
];
/** Every drawing of every look that has them: its name, the moment and the frame. */
const drawings = () =>
  Object.entries(SEEING).flatMap(([name, l]) =>
    MOMENTS.flatMap(([what, n]) => [0, 1, 2, 3, 4].map((k) => ({ name, what, l, k, f: poseFrame(l.seen!, ...poseOf(l.seen!, n), k, l.ink ?? FOE_INK, name) })))
  );

const route = (id: string) => autopilot((R as Record<string, unknown> as { SNAPPY_OWN: Record<string, never> }).SNAPPY_OWN[id] ?? (R as unknown as Record<string, never>)[`${id.toUpperCase()}_ROUTE`]);
const fresh = async (id: string) => {
  const def = await loadLevel(id);
  return newPlay(def, { feel: SNAPPY, shield: SHIELD_RULES, hasShield: def.rune > 10 });
};
/** What the rules keep, as text: to see that nothing of it has been written. */
const kept = (p: Play) => JSON.stringify([p.t, p.body, p.enemies, p.shots, p.run, p.safeUntil, p.hurt]);

const was = { ...view };
beforeAll(async () => {
  for (const st of BUILT) await loadLevel(st.id);
});
afterAll(() => {
  Object.assign(view, was);
  posed.as = null;
  NOTICE.on = true;
});

describe("what an enemy shows of him (order 132)", () => {
  const met: Record<string, number> = {};
  test("along every level's route: nothing while a wind-up, a throw or a jumper is on or the thing is calm, no two starts within nine steps, and the play untouched", async () => {
    view.reduced = false;
    const wrong: string[] = [];
    for (const st of BUILT) {
      const p = await fresh(st.id);
      const pilot = route(st.id);
      let started = -999;
      const starting = new Set<Enemy>();
      for (let n = 0; n < 6000 && p.run.state !== "done" && p.run.state !== "over"; n++) {
        const i = pilot(p);
        if (!i && n > 0) break;
        stepPlay(p, i as never);
        clock.t = p.t;
        noteTurns(p.enemies, p.t);
        const before = n % 40 === 0 || p.enemies.some((e) => e.beatenAt === p.t) ? kept(p) : null;
        noteNotice(p);
        if (before !== null && kept(p) !== before) wrong.push(`${st.id}, step ${p.t}: the play was written to`);
        for (const e of p.enemies) {
          const s = noticeOf(e, p.t);
          if (!s) continue;
          met[s.show === "look" ? (s.back ? "behind" : s.way) : s.show] ??= 0;
          met[s.show === "look" ? (s.back ? "behind" : s.way) : s.show]++;
          const tells = !e.alive || e.calm || e.def.kind === "jumper" || (e.def.kind === "thrower" && (windingUp(e, p.t) || untilThrow(e, p.t) === 0));
          if (tells) wrong.push(`${st.id}, step ${p.t}: ${e.def.look} shows ${s.show} while what he reads to live is on`);
          if (s.show === "start" && s.age === 0 && !starting.has(e)) {
            starting.add(e);
            if (p.t - started < APART) wrong.push(`${st.id}, step ${p.t}: a start ${p.t - started} steps after another`);
            started = p.t;
          }
        }
      }
    }
    expect(wrong.slice(0, 12)).toEqual([]);
    for (const what of ["start", "flinch", "behind", "level", "up", "over", "down"]) expect({ what, met: (met[what] ?? 0) > 20 }).toEqual({ what, met: true });
  }, 60_000);

  test("a thrower's wind-up is drawn as it was, whatever it has noticed", async () => {
    const p = await fresh("radhuset");
    const wrong: string[] = [];
    for (const e of p.enemies.filter((e) => e.def.kind === "thrower"))
      for (let t = 0; t < 400; t++) {
        if (!busy(e, t)) continue;
        const l = Object.values(SEEING).find((l) => l.windup && l.w === 12);
        if (l && windingUp(e, t) && foeFrame(e, t, l) !== l.windup) wrong.push(`${e.def.look} at ${t}`);
        if (noticeOf(e, t)) wrong.push(`${e.def.look} shows something at ${t}`);
      }
    expect(wrong).toEqual([]);
  });

  test("it has hit him: the one that did is pleased for a second, and no other", async () => {
    const p = await fresh("langkaia");
    const e = p.enemies.find((e) => e.def.look === "pigeon")!;
    noteNotice(p);
    for (let n = 0; n < 200 && !p.hurt; n++) {
      p.body.x = e.x - 6;
      p.body.y = e.y - PLAYER.h;
      p.body.vy = 0;
      stepPlay(p, { left: false, right: false, jump: false, jumpPressed: false } as never);
      noteNotice(p);
    }
    expect(p.hurt).toBe(true);
    const shows = (at: number) => p.enemies.filter((o) => noticeOf(o, at)?.show === "pleased").map((o) => p.enemies.indexOf(o));
    expect(shows(p.t + 10)).toEqual([p.enemies.indexOf(e)]);
    expect(shows(p.t + 6 + LASTS.pleased)).toEqual([]);
  });

  test("with reduced motion only the look is shown, and its feet do not hurry; switched off (`&unseen`), nothing is", async () => {
    for (const on of [true, false]) {
      view.reduced = on;
      NOTICE.on = on;
      const p = await fresh("slottet");
      const pilot = route("slottet");
      const shown = new Set<string>();
      for (let n = 0; n < 1500; n++) {
        stepPlay(p, pilot(p) as never);
        noteNotice(p);
        for (const e of p.enemies) {
          const s = noticeOf(e, p.t);
          if (s) shown.add(s.show + (s.hurry ? ", hurrying" : ""));
        }
      }
      expect([...shown]).toEqual(on ? ["look"] : []);
    }
    view.reduced = false;
    NOTICE.on = true;
  });
});

describe("how it is drawn (order 132)", () => {
  test("no drawing reaches further out of its box than the look's own frames did, each stands where they stand, and each has a natural self and its glam", () => {
    const wrong: string[] = [];
    for (const { name, what, l, k, f } of drawings()) {
      const own = [...l.idle, ...l.move];
      const x0 = Math.min(...own.map((o) => o.x0));
      const x1 = Math.max(...own.map((o) => o.x1));
      const y0 = Math.min(0, ...own.map((o) => o.y0));
      const y1 = Math.max(...own.map((o) => o.y1));
      if (f.x0 < x0 || f.x1 > x1 || f.y0 < y0 || f.y1 > y1) wrong.push(`${name}, ${what}, ${k}: ${[f.x0, f.y0, f.x1, f.y1]} of ${[x0, y0, x1, y1]}`);
      if (l.above === undefined && f.y1 < Math.min(...own.map((o) => o.y1))) wrong.push(`${name}, ${what}, ${k}: its feet are off the ground`);
      if (!f.bare || !f.marks) wrong.push(`${name}, ${what}, ${k}: ${f.bare ? "no glam" : "no natural self"}`);
    }
    expect(wrong).toEqual([]);
  }, 30_000);

  test("every one that looks at him has an eye that shines after dark, as it had: what the dark hides of it is less, not more", () => {
    const wrong = drawings()
      .filter(({ what, f }) => /look|start/.test(what) && !f.ink.includes(ENEMY.eye))
      .map(({ name, what, k }) => `${name}, ${what}, ${k}`);
    expect(wrong).toEqual([]);
  });

  /** The pixels two drawings do not share, whatever their colours. */
  const apart = (a: Frame, b: Frame) => {
    const cells = (f: Frame) => {
      const s = new Set<string>();
      pixels(f, 1, 0, (c, r) => s.add(`${c},${r}`));
      return s;
    };
    const [x, y] = [cells(a), cells(b)];
    return [...x].filter((c) => !y.has(c)).length + [...y].filter((c) => !x.has(c)).length;
  };
  test("a start never looks like a throw's beginning: its outline is nearer the one standing still than the wind-up, and twenty pixels or more off the wind-up", () => {
    const wrong: string[] = [];
    let n = 0;
    for (const [name, l] of Object.entries(SEEING)) {
      if (!l.windup) continue;
      n++;
      for (const pose of ["start", "flinch", "pleased"] as const)
        l.seen![pose]?.forEach((_, i) => {
          const f = poseFrame(l.seen!, pose, i, 0, l.ink ?? FOE_INK, name);
          const [still, windup] = [apart(f, l.idle[0]), apart(f, l.windup!)];
          if (windup < 20 || windup <= still) wrong.push(`${name}, ${pose} ${i}: ${still} off still, ${windup} off its wind-up`);
        });
    }
    expect(n).toBeGreaterThan(2);
    expect(wrong).toEqual([]);
  });

  test("nothing shivers: a moment's drawings change no oftener than every ten steps, a start's and a flinch's once", () => {
    const wrong: string[] = [];
    for (const [name, l] of Object.entries(SEEING))
      for (const show of ["start", "flinch", "pleased"] as const) {
        const p = l.seen as Poses;
        let at = -99;
        let changes = 0;
        for (let age = 1; age < LASTS[show]; age++) {
          if (poseOf(p, JUST(show, age)).join() === poseOf(p, JUST(show, age - 1)).join()) continue;
          if (age - at < 10) wrong.push(`${name}, ${show}: ${age - at} steps apart`);
          at = age;
          changes++;
        }
        if (show !== "pleased" && changes > 1) wrong.push(`${name}, ${show}: ${changes} changes`);
      }
    expect(wrong).toEqual([]);
  });

  test("after dark each glows in its look's own neon in every pose, in every level it is met in (order 50)", async () => {
    const hue = (d: Drawn, level: string) => {
      if (d.glow) return d.glow;
      const area = new Map<string, number>();
      for (const r of d.rects) if (!r.plain) area.set(r.c, (area.get(r.c) ?? 0) + r.w * r.h);
      return commonest(area, LEANS[level]?.[NEON_A] ?? NEON_A);
    };
    const own = await census(true);
    const wrong: string[] = [];
    for (const [what, n] of MOMENTS) {
      posed.as = n;
      const now = await census(true);
      posed.as = null;
      for (const [key, l] of Object.entries(now)) {
        const as = new Set([...own[key].idle, ...own[key].move].map((d) => hue(d, l.level)));
        for (const d of [...l.idle, ...l.move]) if (!as.has(hue(d, l.level))) wrong.push(`${key}, ${what}: ${hue(d, l.level)}, not ${[...as]}`);
      }
    }
    expect([...new Set(wrong)]).toEqual([]);
  }, 60_000);
});
