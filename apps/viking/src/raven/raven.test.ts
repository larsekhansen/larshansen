import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { POLE } from "@larshansen/pixelkit/checkpoint";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { BUILT, loadLevel } from "../levels/index";
import * as R from "../levels/routes";
import type { LevelDef } from "../levels/types";
import { ALL, FEET, SIT } from "./frames";
import { BY, CALL, STANDS, createRaven } from "./raven";

// The raven who comes along (order 150, ADR 0136): he is ahead, he is somebody, and he is never in the way.

const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1];
const was = { ...view };
let def: LevelDef;
beforeAll(async () => {
  def = await loadLevel("langkaia");
  Object.assign(view, { w: 181, h: 391, reduced: false });
});
afterAll(() => void Object.assign(view, was));

const pilot = () => autopilot((R as unknown as { SNAPPY_OWN: Record<string, Move[]> }).SNAPPY_OWN.langkaia ?? (R as unknown as Record<string, Move[]>).LANGKAIA_ROUTE);
const kept = (p: Play) => JSON.stringify([p.t, p.body, p.enemies, p.shots, p.run, p.hearts, p.raisedAt, p.skilling, p.safeUntil]);

/** A raven with something to say or not, and what is heard of him. */
function company(due: boolean) {
  const heard: { n: number; x: number }[] = [];
  let hushed = 0;
  const says = {
    calls: false, due, ready: true, open: false, left: false, begun: [] as { i: number; atEnd?: () => void }[], begin(at: { left: boolean; atEnd?: () => void }) { this.begun.push({ i: raven.state.i, atEnd: at.atEnd }); this.due = false; } };
  const raven = createRaven({ sound: (parts, x) => void heard.push({ n: parts.length, x }), hush: () => void hushed++, says });
  return { raven, says, heard, hushes: () => hushed };
}
/** The level by its route, with what is asked of him each step. */
function along(due: boolean, each: (p: Play, c: ReturnType<typeof company>) => void) {
  const p = newPlay(def, { feel: SNAPPY });
  const c = company(due);
  c.raven.visit(p);
  const go = pilot();
  for (let n = 0; n < 6000 && p.runeAt === null && p.run.state !== "over"; n++) {
    stepPlay(p, go(p) ?? STILL);
    c.raven.step(p);
    each(p, c);
  }
  return { p, c };
}

describe("his places", () => {
  test("five to seven, one after another, in the one level that has him", async () => {
    for (const st of BUILT) {
      const d = await loadLevel(st.id);
      if (st.id !== "langkaia") expect(d.ravens).toBeUndefined();
    }
    const p = newPlay(def);
    const xs = def.ravens!.perches.map((q) => (q.flag === undefined ? q.x : p.flags[q.flag].x));
    expect(xs.length).toBeGreaterThanOrEqual(5);
    expect(xs.length).toBeLessThanOrEqual(7);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    expect(def.ravens!.perches[def.ravens!.call!].flag ?? def.ravens!.call).toBe(0);
  });

  test("none where he can stand, and none that hides an edge, something to take, or an enemy's ground", () => {
    const p = newPlay(def);
    const wrong: string[] = [];
    def.ravens!.perches.forEach((q, i) => {
      const x = q.flag === undefined ? q.x : p.flags[q.flag].x + 1;
      const y = q.flag === undefined ? q.y : p.flags[q.flag].bottom - POLE.h;
      const box = { x0: x - 11, x1: x + 12, y0: y - FEET - 4, y1: y };
      const meets = (bx: number, by: number, w: number, h: number) => bx < box.x1 && bx + w > box.x0 && by < box.y1 && by + h > box.y0;
      p.skilling.forEach((s) => meets(s.box.x, s.box.y, s.box.w, s.box.h) && wrong.push(`${i}: a skilling at ${s.box.x},${s.box.y}`));
      for (const b of [p.rune, p.bracteate, p.cheese?.box]) if (b && meets(b.x, b.y, b.w, b.h)) wrong.push(`${i}: the rune, the bracteate or the cheese`);
      for (const e of p.enemies) if (!e.def.kind.startsWith("fl") && meets(e.home - e.w / 2, e.y - e.h, e.w, e.h)) wrong.push(`${i}: an enemy`);
      // Nothing to stand on in all of him: no top runs through him, and none begins or ends behind him.
      for (let c = Math.floor(box.x0 / TILE); c <= Math.floor(box.x1 / TILE); c++)
        for (let r = Math.floor(box.y0 / TILE); r <= Math.floor((box.y1 - 1) / TILE); r++) if (p.map.isSolid(c, r) || p.map.isOneWay(c, r)) wrong.push(`${i}: ground at ${c},${r}`);
    });
    expect(wrong).toEqual([]);
  });
});

describe("he comes along", () => {
  test("along the route he is never behind him for long, touches nothing of the play, and gets to the last place", () => {
    let behind = 0;
    let most = 0;
    let where = "";
    const seen = new Set<number>();
    const { c, p } = along(false, (p, { raven }) => {
      const before = kept(p);
      raven.step({ ...p, t: p.t } as Play);
      expect(kept(p)).toBe(before);
      const s = raven.state;
      if (s.mode === "sit") seen.add(s.i);
      const back = p.body.x + PLAYER.w / 2 - s.x;
      behind = s.mode === "sit" && back > 8 && s.i !== def.ravens!.call! + 1 && s.i < def.ravens!.perches.length - 1 ? behind + 1 : 0;
      if (behind > most) (most = behind), (where = `place ${s.i} at step ${p.t}, ${Math.round(back)} px`);
    });
    expect(p.runeAt).not.toBeNull();
    expect([...seen].sort()).toContain(def.ravens!.perches.length - 1);
    expect(seen.size).toBeGreaterThanOrEqual(6);
    expect(most < 40 ? "" : `${most} steps, ${where}`).toBe("");
    // The rune is his: he is off, over the edge of the picture.
    for (let i = 0; i < 200; i++) (stepPlay(p, STILL), c.raven.step(p));
    expect(c.raven.state.mode).toBe("gone");
    expect(c.raven.state.x).toBeGreaterThan(def.ravens!.perches.at(-1)!.flag === undefined ? 3500 : 0);
  });

  test("the same run has the same raven", () => {
    const film = () => {
      const out: string[] = [];
      along(true, (_, { raven }) => out.push(JSON.stringify(raven.state)));
      return out.join("\n");
    };
    expect(film()).toBe(film());
  });

  test("a lost life, and he is where the viking has yet to come", () => {
    const { p, c } = along(false, () => {});
    p.runeAt = null;
    p.lives--;
    Object.assign(p.body, { x: p.flags[1].x, y: p.flags[1].bottom - PLAYER.h, vx: 0, vy: 0 });
    c.raven.step(p);
    expect(c.raven.state.mode).toBe("sit");
    expect(c.raven.state.x).toBeGreaterThan(p.body.x - 12);
  });

  test("left alone with him he does one thing and then another, never the same twice running", () => {
    const p = newPlay(def, { feel: SNAPPY });
    const c = company(false);
    Object.assign(p.body, { x: 640 });
    c.raven.visit(p);
    const acts: string[] = [];
    for (let i = 0; i < 9000; i++) {
      stepPlay(p, STILL);
      p.body.x = 780;
      c.raven.step(p);
      const a = c.raven.state;
      if (a.mode === "sit" && a.act !== "still" && a.act !== acts.at(-1)?.split(" ")[0]) acts.push(a.act);
    }
    expect(new Set(acts).size).toBeGreaterThanOrEqual(5);
    acts.forEach((a, i) => i && expect(a).not.toBe(acts[i - 1]));
  });
});

describe("he has something to say", () => {
  const by = (dx: number) => {
    const p = newPlay(def, { feel: SNAPPY });
    p.enemies.length = 0;
    const q = def.ravens!.perches[0] as { x: number };
    Object.assign(p.body, { x: q.x + dx - PLAYER.w / 2, y: 16 * TILE - PLAYER.h, onGround: true });
    const c = company(true);
    c.raven.visit(p);
    return { p, c };
  };
  test("he begins when the viking has stood by him two thirds of a second, and not before", () => {
    const { p, c } = by(-30);
    let at = 0;
    for (let n = 1; n < 200 && !at; n++) {
      stepPlay(p, STILL);
      c.raven.step(p);
      if (c.says.begun.length) at = n;
    }
    expect(at).toBeGreaterThanOrEqual(STANDS);
    expect(at).toBeLessThan(STANDS + 6);
    expect(c.heard.length).toBe(1);
  });
  test("not to one who stands further off, nor with something on its way at him, nor while what he says is not painted", () => {
    const quiet = (change: (o: ReturnType<typeof by>) => void, dx = -30) => {
      const o = by(dx);
      change(o);
      for (let n = 0; n < 300; n++) (stepPlay(o.p, STILL), change(o), o.c.raven.step(o.p));
      return o.c.says.begun.length;
    };
    expect(quiet(() => {}, -BY.x - 12)).toBe(0);
    expect(quiet(({ p }) => void (p.shots = [{ x: p.body.x + 60, y: p.body.y, vx: -0.01, vy: 0, born: p.t, by: 0, flat: true }]))).toBe(0);
    expect(quiet(({ c }) => void (c.says.ready = false))).toBe(0);
    expect(quiet(() => {})).toBe(1);
  });
  test("whoever runs past is not stopped: by the route he is let go each time, sits a little more put out, and gets to say it at the rune", () => {
    const poses = new Set<string>();
    const { c } = along(true, (_, { raven }) => {
      if (raven.state.snubs > 1 && raven.state.mode === "sit") poses.add(raven.state.act);
    });
    if (c.says.begun.length === 0) {
      expect(c.raven.state.snubs).toBeGreaterThanOrEqual(2);
      expect(poses).toContain("huff");
      let card = 0;
      expect(c.raven.atEnd(() => void card++)).toBe(true);
      expect(card).toBe(0);
      c.says.begun[0].atEnd!();
      expect(card).toBe(1);
    } else expect(c.says.begun[0].i).toBeGreaterThan(1); // the route waits for the raft at the pier's end, and there he has him
  });
  test("left while he spoke, he does not begin again there: he flies ahead, and tries at the next place; left before a word was read, he waits", () => {
    for (const left of [true, false]) {
      const o = by(-30);
      for (let n = 0; n < 120 && !o.c.says.begun.length; n++) (stepPlay(o.p, STILL), o.c.raven.step(o.p));
      expect(o.c.says.begun.length).toBe(1);
      const from = o.c.raven.state.i;
      Object.assign(o.c.says, { due: true, left });
      for (let n = 0; n < 200; n++) (stepPlay(o.p, STILL), o.c.raven.step(o.p));
      if (left) {
        expect(o.c.says.begun.length).toBe(1);
        expect(o.c.raven.state.i).toBe(from + 1);
        expect(o.c.raven.state.snubs).toBe(1);
      } else {
        expect(o.c.says.begun.map((b) => b.i)).toEqual([from, from]);
        expect(o.c.raven.state.snubs).toBe(0);
      }
    }
  });
  test("heard out, he is not put out any more", () => {
    const o = by(-30);
    for (let n = 0; n < 120 && !o.c.says.begun.length; n++) (stepPlay(o.p, STILL), o.c.raven.step(o.p));
    Object.assign(o.c.says, { due: true, left: true });
    for (let n = 0; n < 200; n++) (stepPlay(o.p, STILL), o.c.raven.step(o.p));
    expect(o.c.raven.state.snubs).toBe(1);
    Object.assign(o.c.says, { due: false, left: false });
    for (let n = 0; n < 5; n++) (stepPlay(o.p, STILL), o.c.raven.step(o.p));
    expect(o.c.raven.state.snubs).toBe(0);
  });
  test("with nothing to say he does not hold the card", () => {
    expect(company(false).raven.atEnd(() => {})).toBe(false);
  });
});

describe("he calls from the first flag", () => {
  /** To the first flag by the route, and there he stands (`stays`), or runs on. */
  const raise = (stays: boolean, each: (p: Play, c: ReturnType<typeof company>) => void) => {
    const p = newPlay(def, { feel: SNAPPY });
    const c = company(false);
    c.raven.visit(p);
    const go = pilot();
    for (let n = 0; n < 1100; n++) {
      stepPlay(p, stays && p.raisedAt[0] !== null ? STILL : go(p) ?? STILL);
      c.raven.step(p);
      each(p, c);
    }
    return c;
  };
  test("once it is up; then a second and a half in which nothing of his is heard, the sounds stay down, and he does not move", () => {
    const calls: number[] = [];
    let up = -1;
    let after = 0;
    let down = 0;
    const frames = new Set<string>();
    raise(true, (p, { raven, heard, hushes }) => {
      const s = raven.state;
      if (up < 0 && p.raisedAt[0] !== null) up = p.t;
      if (s.called < 0) return;
      if (!calls.includes(s.called)) calls.push(s.called);
      expect(s.i).toBe(def.ravens!.call! + 1);
      const a = p.t - s.called;
      expect(raven.speaks).toBe(true);
      if (a < CALL.hears || a >= CALL.gives) return void (down = hushes());
      after++;
      expect(heard.length).toBe(1);
      expect(hushes()).toBe(++down);
      frames.add(`${s.x},${s.y},${s.act}`);
    });
    expect(calls.length).toBe(1);
    expect(calls[0] - up).toBeGreaterThan(30);
    expect(calls[0] - up).toBeLessThan(80);
    expect(after).toBe(90);
    expect(frames.size).toBe(1);
  });
  test("whoever runs on hears it behind him, once, and has him ahead again at the next place", () => {
    let heard = 0;
    const seen: number[] = [];
    raise(false, (_, c) => {
      heard = c.heard.length;
      if (c.raven.state.mode === "sit" && seen.at(-1) !== c.raven.state.i) seen.push(c.raven.state.i);
    });
    expect(heard).toBe(1);
    expect(seen.slice(0, 3)).toEqual([0, 1, 2]);
  });
});

describe("his drawings", () => {
  test("all stand on the same feet, and are larger than a crow", () => {
    for (const f of Object.values(SIT)) (expect(f.y1).toBe(FEET), expect(f.x0).toBeGreaterThanOrEqual(-2), expect(f.x1).toBeLessThanOrEqual(21));
    expect(SIT.level.y1 - SIT.level.y0).toBeGreaterThan(15);
    expect(new Set(ALL.map((f) => f.name)).size).toBe(ALL.length);
  });
});
