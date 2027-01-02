import { carrierAt } from "@larshansen/pixelkit/carrier";
import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { POLE } from "@larshansen/pixelkit/checkpoint";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { WATCHED, view } from "@larshansen/pixelkit/paint";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, loadLevel } from "../levels/index";
import * as R from "../levels/routes";
import type { LevelDef } from "../levels/types";
import { ALL, FEET, SIT } from "./frames";
import { drawDent } from "../alive/dent";
import { AT, begin as balconyAgain, state as balcony, step as onBalcony } from "../show/balcony";
import { serpentAwake, type Serpent } from "../game/serpent";
import { MUTTER, SIGN, WORD, beside, calledAt, muttered } from "./word";
import { ANSWERS, BY, CALL, BATH, FOOLED, GONE, CHASE, HOPES, KIN, STANDS, createRaven, type Loki } from "./raven";

// The raven who comes along (order 150, ADR 0136): he is ahead, he is somebody, and he is never in the way.

const STILL = { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1];
const was = { ...view };
let def: LevelDef;
/** Where he is (order 151). */
const HAUNTS = ["langkaia", "nabolaget", "akershus", "radhuset", "slottet", "nordmarka", "stortinget", "holmenkollen", "akerselva", "ekeberg", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"] as const;
/** Where he has stopped calling (order 155). */
const LINE2: readonly string[] = ["bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"];
const defs = new Map<string, LevelDef>();
beforeAll(async () => {
  for (const id of HAUNTS) defs.set(id, await loadLevel(id));
  def = defs.get("langkaia")!;
  Object.assign(view, { w: 181, h: 391, reduced: false });
});
afterAll(() => void Object.assign(view, was));

const pilot = (id = "langkaia") => autopilot((R as unknown as { SNAPPY_OWN: Record<string, Move[]> }).SNAPPY_OWN[id] ?? (R as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
const kept = (p: Play) => JSON.stringify([p.t, p.body, p.enemies, p.shots, p.run, p.hearts, p.raisedAt, p.skilling, p.safeUntil]);

/** A raven with something to say or not, and what is heard of him. */
function company(due: boolean, calls = false, loki: (() => Loki | null) | undefined = undefined) {
  const heard: { n: number; x: number }[] = [];
  let hushed = 0;
  const says = {
    calls, due, ready: true, open: false, left: false, begun: [] as { i: number; atEnd?: () => void; turns?: () => void }[], begin(at: { left: boolean; atEnd?: () => void; turns?: () => void }) { this.begun.push({ i: raven.state.i, atEnd: at.atEnd, turns: at.turns }); this.due = false; } };
  const raven = createRaven({ sound: (parts, x) => void heard.push({ n: parts.length, x }), hush: () => void hushed++, says, loki });
  return { raven, says, heard, hushes: () => hushed };
}
/** The level by its route, with what is asked of him each step. */
function along(due: boolean, each: (p: Play, c: ReturnType<typeof company>) => void, id = "langkaia") {
  const p = newPlay(defs.get(id)!, { feel: SNAPPY, pole: true, ...(LINE2.includes(id) && { shield: SHIELD_RULES, hasShield: defs.get(id)!.rune > 10 }) });
  const c = company(due, id === "slottet");
  c.raven.visit(p);
  const go = pilot(id);
  for (let n = 0; n < 12000 && p.runeAt === null && p.run.state !== "over"; n++) {
    stepPlay(p, go(p) ?? STILL);
    c.raven.step(p);
    each(p, c);
  }
  return { p, c };
}

describe("his places", () => {
  test("the levels that have him, and no other", async () => {
    const has: string[] = [];
    for (const st of BUILT) if ((await loadLevel(st.id)).ravens) has.push(st.id);
    expect(has.sort()).toEqual([...HAUNTS].sort());
  });
  for (const id of HAUNTS) test(`${id}: five to seven (four at the least on line 2), one after another`, () => {
    const def = defs.get(id)!;
    const p = newPlay(def);
    const xs = def.ravens!.perches.map((q) => (q.flag === undefined ? q.x : p.flags[q.flag].x));
    expect(xs.length).toBeGreaterThanOrEqual(def.ravens!.quiet ? 4 : 5);
    expect(xs.length).toBeLessThanOrEqual(7);
    expect(xs).toEqual([...xs].sort((a, b) => a - b));
    // He calls from the first flag; at Rådhuset from the one under the towers, where something answers.
    // Holmenkollen has no call (order 152): he has just had an answer, and there is nobody. Nor Ekeberg (order 153): there it is at the last flag, once (`once.ts`). Nor Gamle Oslo after it (order 154). Nor any of line 2 (order 155).
    expect(!!def.ravens!.quiet).toBe(LINE2.includes(id));
    expect(def.ravens!.call).toBe(["holmenkollen", "ekeberg", "nabolaget", ...LINE2].includes(id) ? undefined : id === "radhuset" ? 3 : 0);
    if (def.ravens!.call !== undefined) expect(def.ravens!.perches.some((q) => q.flag === def.ravens!.call)).toBe(true);
    // Never on a flag an enemy crow flies at.
    for (const q of def.ravens!.perches) if (q.flag !== undefined) for (const e of p.enemies) if (e.def.look === "crow") expect(Math.abs(e.home - p.flags[q.flag].x)).toBeGreaterThan(80);
  });

  for (const id of HAUNTS) test(`${id}: none where he can stand, and none that hides an edge, something to take, or an enemy's ground`, () => {
    const def = defs.get(id)!;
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
      // Nothing to stand on in all of him: no top runs through him, and none begins or ends behind him. (The middle of a wall is no top.)
      for (let c = Math.floor(box.x0 / TILE); c <= Math.floor(box.x1 / TILE); c++)
        for (let r = Math.floor(box.y0 / TILE); r <= Math.floor((box.y1 - 1) / TILE); r++) if ((p.map.isSolid(c, r) && !p.map.isSolid(c, r - 1)) || p.map.isOneWay(c, r)) wrong.push(`${i}: ground at ${c},${r}`);
    });
    expect(wrong).toEqual([]);
  });
});

describe("he comes along", () => {
  for (const id of HAUNTS) test(`${id}: along the route he is never behind him for long, touches nothing of the play, and gets to the last place`, () => {
    const def = defs.get(id)!;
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
      // (Where he looks at something a little too long, he does: `stares`.)
      behind = s.mode === "sit" && s.act !== "off" && back > 8 && def.ravens!.perches[s.i].flag !== def.ravens!.call && !def.ravens!.perches[s.i].bathes && s.i < def.ravens!.perches.length - 1 ? behind + 1 : 0;
      if (behind > most) (most = behind), (where = `place ${s.i} at step ${p.t}, ${Math.round(back)} px, ${s.act}`);
    }, id);
    expect(p.runeAt).not.toBeNull();
    expect([...seen].sort()).toContain(def.ravens!.perches.length - 1);
    expect(seen.size).toBeGreaterThanOrEqual(id === "langkaia" ? 6 : 5);
    expect(most < 40 ? "" : `${most} steps, ${where}`).toBe("");
    // The rune is his: he is off, over the edge of the picture; but from the roof of the viking's own house, where he waits (order 160).
    for (let i = 0; i < 200; i++) (stepPlay(p, STILL), c.raven.step(p));
    expect(c.raven.state.mode).toBe(def.ravens!.perches.at(-1)!.ends ? "sit" : "gone");
    if (!def.ravens!.perches.at(-1)!.ends) expect(c.raven.state.x).toBeGreaterThan(((q) => (q.flag === undefined ? q.x : p.flags[q.flag].x))(def.ravens!.perches.at(-1)!) + 100);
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
  test("and sees at the edge of the picture where it came from (order 159)", () => {
    const [camX, w] = [1000, 181];
    for (const dir of [1, -1] as const) {
      expect(calledAt(700, dir, camX, w)).toBe(camX + 5);
      expect(calledAt(1700, dir, camX, w)).toBe(camX + w - WORD.w - 5);
    }
    // With him in it, by his bill as ever.
    expect([calledAt(1080, 1, camX, w), calledAt(1080, -1, camX, w)]).toEqual([1092, 1080 - 12 - WORD.w]);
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

describe("what he finds (order 151)", () => {
  /** Stood in a level at (x, foot), with him there. */
  const at = (id: string, x: number, foot: number, due = false, loki?: () => Loki | null) => {
    const p = newPlay(defs.get(id)!, { feel: SNAPPY });
    p.enemies.length = 0;
    Object.assign(p.body, { x: x - PLAYER.w / 2, y: foot - PLAYER.h, vx: 0, vy: 0, onGround: true });
    const c = company(due, id === "slottet", loki);
    c.raven.visit(p);
    const run = (n: number, each?: (k: number) => void, hold = true) => {
      for (let k = 0; k < n; k++) {
        const [x, y] = [p.body.x, p.body.y];
        stepPlay(p, STILL);
        if (hold) Object.assign(p.body, { x, y, vx: 0, vy: 0, onGround: true });
        Object.assign(p.lastGround, { x: p.body.x + PLAYER.w / 2, bottom: p.body.y + PLAYER.h });
        c.raven.step(p);
        each?.(k);
      }
    };
    return { p, c, run };
  };

  /** He is drawn, for the name of his drawing. */
  const drawn = (p: Play, c: ReturnType<typeof company>) => {
    Object.assign(view, { camX: Math.round(c.raven.state.x) - 90, camY: Math.round(c.raven.state.y) - 200 });
    const fill = WATCHED.fill;
    WATCHED.fill = () => true;
    c.raven.draw(p, 1);
    WATCHED.fill = fill;
  };

  test("Akershus: he looks at what is in the wall till somebody comes near, then somewhere else, and never at it again", () => {
    const { p, c, run } = at("akershus", 300, 560);
    const q = defs.get("akershus")!.ravens!.perches[0] as { x: number; stares: 1 };
    run(120);
    expect(c.raven.state).toMatchObject({ i: 0, act: "stare", dir: q.stares });
    for (let x = p.body.x; x < q.x - 30; x += 2) (Object.assign(p.body, { x, y: 520 }), run(1));
    expect(c.raven.state).toMatchObject({ act: "off", dir: q.stares });
    const after = new Set<number>();
    run(500, () => c.raven.state.act !== "off" && c.raven.state.mode === "sit" && c.raven.state.i === 0 && after.add(c.raven.state.dir));
    expect([...after]).not.toContain(q.stares);
    // Heard from: nothing.
    expect(c.heard.length).toBe(0);
    expect(drawDent.length).toBe(2);
  });

  test("Akershus: a crow that is landed on: he leans in, looks, and shakes his head, once a level; and at no pigeon", () => {
    for (const look of ["crow", "pigeon"]) {
      const p = newPlay(defs.get("akershus")!, { feel: SNAPPY });
      const c = company(false);
      const roof = defs.get("akershus")!.ravens!.perches[2] as { x: number; y: number };
      Object.assign(p.body, { x: roof.x - 90, y: 352 - PLAYER.h, onGround: true });
      c.raven.visit(p);
      expect(c.raven.state.i).toBe(2);
      Object.assign(view, { camX: roof.x - 120, camY: roof.y - 200 });
      const two = p.enemies.filter((e) => e.def.look === "crow").slice(0, 2);
      const poses = new Set<string>();
      let times = 0;
      for (let n = 1; n < 700; n++) {
        const before = c.raven.state.act;
        for (const [k, e] of two.entries()) if (n === 40 + k * 300) Object.assign(e, { def: { ...e.def, look }, alive: false, beatenAt: p.t, x: roof.x - 60, y: roof.y + 40 });
        p.t++;
        c.raven.step(p);
        if (c.raven.state.act === "crow") {
          if (before !== "crow") times++;
          drawn(p, c);
          poses.add(c.raven.state.frame);
        }
      }
      expect(times).toBe(look === "crow" ? 1 : 0);
      if (look === "crow") expect([...poses]).toEqual(expect.arrayContaining([SIT.lean.name, SIT.no.name, SIT.no2.name]));
    }
  });

  test("he shakes himself where it rains and nowhere else, looked at or not, a short while and with seconds between", () => {
    for (const [id, away] of [["radhuset", 40], ["radhuset", 170], ["akershus", 40]] as const) {
      const p = newPlay(defs.get(id)!, { feel: SNAPPY });
      const c = company(false);
      const f = p.flags[0];
      Object.assign(p.body, { x: f.x - away, y: f.bottom - PLAYER.h, onGround: true });
      c.raven.visit(p);
      let [times, steps, last] = [0, 0, "still"];
      for (let n = 0; n < 1800; n++) {
        p.t++;
        c.raven.step(p);
        const act = c.raven.state.act;
        if (act === "shake") (steps++, (times += last === "shake" ? 0 : 1));
        last = act;
      }
      if (id === "akershus") expect(times).toBe(0);
      else (expect(times, `${away}`).toBeGreaterThan(1), expect(times, `${away}`).toBeLessThan(11), expect(steps / times).toBeLessThan(32));
    }
  });

  test("and what he does once a level is not spent where nobody sees it", () => {
    const p = newPlay(defs.get("akershus")!, { feel: SNAPPY });
    const c = company(false);
    const roof = defs.get("akershus")!.ravens!.perches[2] as { x: number; y: number };
    Object.assign(p.body, { x: roof.x - 110, y: 352 - PLAYER.h, onGround: true });
    c.raven.visit(p);
    const e = p.enemies.find((q) => q.def.look === "crow")!;
    for (const [camX, act] of [[roof.x - 192, false], [roof.x - 120, true]] as const) {
      Object.assign(view, { camX, camY: roof.y - 200 });
      Object.assign(e, { alive: false, beatenAt: p.t + 1, x: roof.x - 60, y: roof.y + 40 });
      let did = false;
      for (let n = 0; n < 60; n++) (p.t++, c.raven.step(p), (did ||= c.raven.state.act === "crow"));
      expect(did).toBe(act);
    }
  });

  test("Rådhuset: the bells answer, a few soft strokes; he looks up, and then he has seen what it was", () => {
    const f = newPlay(defs.get("radhuset")!).flags[3];
    const { p, c, run } = at("radhuset", f.x, f.bottom);
    const heard: number[] = [];
    const frames: string[] = [];
    let called = -1;
    run(420, () => {
      if (c.raven.state.called >= 0) called = c.raven.state.called;
      if (called < 0) return;
      if (c.heard.length > heard.length) heard.push(p.t - called);
      drawn(p, c);
      if (frames.at(-1) !== c.raven.state.frame && c.raven.state.called >= 0) frames.push(c.raven.state.frame);
    });
    expect(heard).toEqual([CALL.open, ...ANSWERS]);
    // The bells first, in the silence he has made; then he hopes.
    expect(ANSWERS[0]).toBeGreaterThan(CALL.hears);
    expect(HOPES.from).toBeGreaterThan(ANSWERS[0]);
    expect(frames.indexOf(SIT.hopes.name)).toBeGreaterThan(0);
    expect(frames.at(-1)).toBe(SIT.sunk.name);
  });

  test("Rådhuset: whoever runs on hears them too, near him, and he is by the next flag in time", () => {
    const rung: { n: number; off: number }[] = [];
    let [called, was, at4] = [-1, 0, null as number | null];
    along(false, (p, c) => {
      if (c.raven.state.called >= 0) called = c.raven.state.called;
      if (called >= 0 && c.heard.length > was && p.t - called > CALL.open) rung.push({ n: p.t - called, off: Math.abs(c.heard.at(-1)!.x - p.body.x) });
      was = c.heard.length;
      if (p.raisedAt[4] === p.t) at4 = p.flags[4].x - c.raven.state.x;
    }, "radhuset");
    expect(rung.slice(0, 3).map((r) => r.n)).toEqual([...ANSWERS]);
    for (const r of rung.slice(0, 3)) expect(r.off).toBeLessThan(120);
    expect(at4).toBeLessThan(200);
  });

  test("Slottet: his call is the first line; whoever stands by him gets the rest of it after a second, and elsewhere he gets all of it", () => {
    const f = newPlay(defs.get("slottet")!).flags[0];
    const from: (number | undefined)[] = [];
    const listen = (o: ReturnType<typeof at>) => {
      const was = o.c.says.begin;
      o.c.says.begin = function (a: { left: boolean; from?: number }) {
        from.push(a.from);
        was.call(this, a);
      };
    };
    const a = at("slottet", f.x, f.bottom, true);
    a.p.body.x += 26;
    listen(a);
    a.p.raisedAt[0] = a.p.t + 1;
    let called = -1;
    let began = -1;
    a.run(400, () => {
      if (a.c.raven.state.called >= 0) called = a.c.raven.state.called;
      if (began < 0 && from.length) began = a.p.t;
    });
    expect(from).toEqual([1]);
    expect(began - called).toBe(CALL.goes);
    expect(CALL.goes - CALL.hears).toBeGreaterThanOrEqual(60);
    const bench = defs.get("slottet")!.ravens!.perches[1] as { x: number };
    const b = at("slottet", bench.x - 30, 400, true);
    listen(b);
    b.run(200);
    expect(from).toEqual([1, 0]);
    // Thrown over the flag by the drum, and standing by him: the flag is not up, and he is told all the same. One who has not come to it yet is not.
    for (const [dx, told] of [[26, true], [-24, false]] as const) {
      const c = at("slottet", f.x - 24, f.bottom, true);
      c.p.body.x += dx + 24;
      from.length = 0;
      listen(c);
      c.run(300);
      expect(c.p.raisedAt[0]).toBeNull();
      expect(from).toEqual(told ? [0] : []);
    }
  });

  test("Slottet: nobody is spoken to where a banner comes for him before it is said, and a step aside he is; no other place of his has any such", () => {
    const f = newPlay(defs.get("slottet")!).flags[0];
    for (const [dx, told] of [[-6, false], [0, false], [8, false], [20, true], [36, true]] as const) {
      const c = at("slottet", f.x - 24, f.bottom, true);
      c.p.body.x += dx + 24;
      c.p.raisedAt[0] = c.p.t + 1;
      let began = 0;
      const was = c.c.says.begin;
      c.c.says.begin = function (a: { left: boolean; from?: number }) {
        began++;
        was.call(this, a);
      };
      let called = false;
      c.run(700, () => (called ||= c.c.raven.state.called >= 0));
      expect(called).toBe(true);
      expect([dx, began > 0]).toEqual([dx, told]);
    }
    for (const def of defs.values()) {
      const p = newPlay(def);
      for (const q of def.ravens?.perches ?? []) {
        if (!q.talk || (def.id === "slottet" && q.flag === 0)) continue;
        const [x, y] = q.flag !== undefined ? [p.flags[q.flag].x, p.flags[q.flag].bottom] : [q.x, q.y];
        const lanes = def.carriers.filter((d) => {
          for (let k = 0; k < 4000; k += 4) {
            const c = carrierAt(d, k);
            if (x + 5 > c.x && x - 5 < c.x + d.w && c.y <= y + 41 && c.y > y - 20) return true;
          }
          return false;
        });
        expect([def.id, x, lanes.length]).toEqual([def.id, x, 0]);
      }
    }
  });

  test("Nordmarka: by the fire he looks into it, and at the viking only while he has something to say; he is not the first to go, and it is not said at the rune", () => {
    const def = defs.get("nordmarka")!;
    const i = def.ravens!.perches.findIndex((q) => q.stays);
    const q = def.ravens!.perches[i] as { x: number; y: number; stays: 1 };
    for (const dx of [-34, 11, 30]) {
      const { p, c, run } = at("nordmarka", q.x + dx, 288, true);
      expect(c.raven.state).toMatchObject({ i, act: "gaze" });
      const acts = new Set<string>();
      run(STANDS - 2, (k) => k > 1 && acts.add(c.raven.state.act));
      expect([...acts]).toEqual(["still"]);
      run(8);
      expect(c.says.begun.map((b) => b.i)).toEqual([i]);
      // Told. He sits, and looks where he looked, however long; also while the viking gets up and stands about.
      acts.clear();
      run(1500, (k) => (k > 1 && acts.add(`${c.raven.state.mode} ${c.raven.state.i} ${c.raven.state.act} ${c.raven.state.dir}`), k === 700 && (p.body.x = q.x + 40)));
      expect([...acts]).toEqual([`sit ${i} gaze 1`]);
      expect(c.heard.length).toBe(1);
      p.body.x = q.x + GONE + 2;
      run(4);
      expect(c.raven.state.i).toBe(i + 1);
    }
    // Whoever runs is told it as he passes (order 159, ADR 0166), and the run is the same run. At the rune there is no fire: what is left by then he keeps.
    const { p: ran, c } = along(true, () => {}, "nordmarka");
    expect(c.says.begun.map((b) => b.i)).toEqual([i]);
    expect(kept(ran)).toBe(kept(along(false, () => {}, "nordmarka").p));
    c.says.due = true;
    expect(c.raven.atEnd(() => {})).toBe(false);
    // Begun again at the bench there after a lost life, he is by the fire, and not past the troll.
    const b = newPlay(def).benches.at(-1)!;
    expect(at("nordmarka", b.x, b.bottom).c.raven.state.i).toBe(i);
  });

  test("Akerselva: he bathes till he is seen at it; then he is wet, and then he has never been in the water, and goes", () => {
    const def = defs.get("akerselva")!;
    const at = def.ravens!.perches.findIndex((q) => q.bathes);
    const acts: string[] = [];
    let [near, flew] = [0, 0];
    along(false, (p, { raven }) => {
      const s = raven.state;
      if (s.i !== at || s.mode !== "sit") return void (s.i === at + 1 && !flew && (flew = p.t));
      if (s.act !== acts.at(-1)) acts.push(s.act);
      if (s.act === "caught" && !near) near = p.t;
    }, "akerselva");
    expect(acts.filter((a) => a !== "still")).toEqual(["bath", "caught"]);
    expect(flew - near).toBe(BATH.never);
    // A newcomer could not tell what it was in the water while his head was always under it: he sits up, his head clear, a good part of each round.
    expect((BATH.round - BATH.shakes) / BATH.round).toBeGreaterThan(0.4);
  });

  test("Stortinget: something answers, and he is in the air before it is over; then he stops there, goes back, and says what it was", () => {
    const def = defs.get("stortinget")!;
    const f = newPlay(def).flags[0];
    const { p, c, run } = at("stortinget", f.x + 12, f.bottom, true);
    // Before he has called there is nothing to say no to.
    run(300);
    expect(c.says.begun.length + c.heard.length).toBe(0);
    p.raisedAt[0] = p.t + 1;
    const film: { t: number; mode: string; x: number; y: number }[] = [];
    let [called, answered, landed, said] = [-1, -1, -1, -1];
    let before = 0;
    run(700, () => {
      const s = c.raven.state;
      if (said < 0 && c.says.begun.length) said = p.t;
      // Which way he is turned the step before he goes back; and the flag's tick is away till he has done with it.
      if (s.mode === "fooled") before = s.dir;
      if (called >= 0 && said < 0) expect(c.raven.onFlag).toBe(0);
      if (s.called >= 0) called = s.called;
      if (answered < 0 && called >= 0 && p.t === called + FOOLED.hears) (answered = p.t), expect(c.heard.length).toBe(2);
      if (landed < 0 && answered > 0 && s.mode === "sit" && film.some((q) => q.mode === "fooled")) landed = p.t;
      film.push({ t: p.t - called, mode: s.mode, x: s.x, y: s.y });
      if (s.mode === "fooled") expect(c.raven.speaks).toBe(true);
    });
    const off = film.filter((q) => q.mode === "fooled");
    expect(off[0].t).toBe(FOOLED.off);
    // The word is two syllables, and over a little after half a second.
    expect(FOOLED.off - FOOLED.hears).toBeLessThan(21);
    // He stops short of it, and hangs where he is most of a second.
    const hangs = off.filter((q) => q.t > FOOLED.stops + 6);
    expect(hangs.length).toBeGreaterThan(40);
    expect(Math.max(...hangs.map((q) => q.x)) - Math.min(...hangs.map((q) => q.x))).toBeLessThan(1);
    expect(hangs[0].x - f.x).toBeGreaterThan(34);
    expect(def.ravens!.wrong!.x - hangs[0].x).toBeGreaterThan(24);
    expect(landed).toBeGreaterThan(0);
    expect(before).toBe(-1);
    // His head is down first, and then he says so.
    expect(said - landed).toBeGreaterThanOrEqual(FOOLED.sunk);
    expect(c.says.begun.map((b) => b.i)).toEqual([1]);
    // The loudspeaker says it again as the talk opens, from where it hangs; and he croaks when it is his turn.
    const n = c.heard.length;
    expect(c.heard[n - 1].x).toBe(def.ravens!.wrong!.x + 4);
    c.says.begun[0].turns!();
    expect(c.heard.length).toBe(n + 1);
    expect(c.heard[n].x).toBe(c.raven.state.x);
  });
  test("Stortinget: whoever runs on hears the call, the answer and the wings, and has him ahead again; and what is said at the rune is said only to one who heard it", () => {
    let modes = "";
    let from = -1;
    const { c } = along(true, (_, { raven, heard, says }) => {
      if (!modes.endsWith(raven.state.mode)) modes += ` ${raven.state.mode}`;
      if (from < 0 && says.begun.length) from = Math.abs(heard[heard.length - 1].x - raven.state.x);
    }, "stortinget");
    expect(modes).toContain("fooled fly sit");
    expect(c.heard.length).toBeGreaterThan(6);
    // He is told where one waits for the train, on the ledge by the board.
    expect(c.says.begun.map((b) => b.i)).toEqual([3]);
    // It is a good while since the word was heard by then, and a line that answers nothing is no answer: it is heard once more as they begin, from one that hangs near by.
    expect(from).toBeGreaterThan(20);
    expect(from).toBeLessThan(200);
    // A newcomer had heard the answer from the roof of the train and got nothing at the rune: the raven had gone from his last place while it flew.
    const { p: q, c: e } = along(true, (_, c) => void (c.says.ready = false), "stortinget");
    expect(q.runeAt).not.toBeNull();
    for (let k = 0; k < 200; k++) (stepPlay(q, STILL), e.raven.step(q));
    expect(e.raven.state).toMatchObject({ mode: "sit", i: defs.get("stortinget")!.ravens!.perches.length - 1 });
    e.says.ready = true;
    let map = 0;
    const quiet = e.heard.length;
    expect(e.raven.atEnd(() => void map++)).toBe(true);
    // At the rune too the word comes with it.
    expect(e.heard.length).toBe(quiet + 1);
    expect([e.says.begun.length, map]).toEqual([1, 0]);
    e.says.begun[0].atEnd!();
    expect(map).toBe(1);
    expect(e.raven.state.mode).toBe("gone");
    const { c: d } = at("stortinget", 4320, 256, true);
    expect(d.raven.atEnd(() => {})).toBe(false);
  });

  /** To the balcony by the route, the show's clock run as the level draws it. */
  const chased = (due: boolean, runs = true) => {
    balconyAgain();
    const l: Loki = { state: balcony, gone: AT.gone };
    const p = newPlay(defs.get("slottet")!, { feel: SNAPPY });
    const c = company(due, true, () => l);
    c.raven.visit(p);
    const go = pilot("slottet");
    const film: { t: number; mode: string; x: number; y: number; a: number; me: number; my: number; rune: boolean }[] = [];
    let after = 0;
    for (let n = 0; n < 6000 && after < 420; n++) {
      const waits = !runs && p.body.x > 3500 && c.raven.state.mode !== "sit" && balcony.a < AT.still;
      stepPlay(p, waits ? STILL : go(p) ?? STILL);
      c.raven.step(p);
      // The camera runs ahead of him (`AHEAD` in the balcony's own test).
      if (p.runeAt === null) onBalcony(p.t, 3651 < p.body.x + 160, { x: p.body.x + 5, y: p.body.y }, 3645, 192);
      else after++;
      const s = c.raven.state;
      film.push({ t: p.t, mode: s.mode, x: s.x, y: s.y, a: balcony.a, me: p.body.x + 5, my: p.body.y + PLAYER.h, rune: p.runeAt !== null });
    }
    return { p, c, film };
  };
  test("Slottet: he flies at Loki, and Loki is gone when he comes; there is a chair, and he sits down in it; then he flies on", () => {
    const { film } = chased(false);
    const first = film.findIndex((f) => f.mode === "chase");
    expect(first).toBeGreaterThan(0);
    // Loki was seen, and stood there yet.
    expect(film[first].a).toBeGreaterThanOrEqual(CHASE.off);
    expect(film[first].a).toBeLessThan(AT.stuck);
    const def = defs.get("slottet")!;
    const there = film.findIndex((f) => f.mode === "chase" && Math.abs(f.x - def.ravens!.loki!.x) < 20);
    expect(film[there].a).toBeGreaterThanOrEqual(AT.gone - 8);
    const fast = Math.max(...film.slice(first, there).map((f, i, l) => (i ? Math.hypot(f.x - l[i - 1].x, f.y - l[i - 1].y) : 0)));
    expect(fast).toBeGreaterThan(5);
    const chair = film.filter((f) => f.mode === "chair");
    expect(chair.length).toBeGreaterThanOrEqual(CHASE.sits);
    expect(Math.abs(chair[0].x - def.ravens!.chair!.x)).toBeLessThan(4);
    expect(film.at(-1)!.mode).toBe("gone");
    // Once.
    expect(film.filter((f, i) => f.mode === "chase" && film[i - 1].mode !== "chase").length).toBe(1);
    // Never over the viking on the way there.
    const over = film.filter((f) => f.mode === "chase" && Math.abs(f.x - f.me) < 12 && f.y > f.my - 26 && f.y - 14 < f.my);
    expect(over.map((f) => `${f.t}: ${Math.round(f.x)},${Math.round(f.y)} on ${Math.round(f.me)},${Math.round(f.my)}`)).toEqual([]);
  });
  test("Slottet: what is not said by then is said at the rune, from the chair too; nobody is on the balcony, and he goes on as ever", () => {
    const { c } = chased(true);
    if (!c.says.begun.length) {
      expect(["sit", "chair"]).toContain(c.raven.state.mode);
      let card = 0;
      expect(c.raven.atEnd(() => void card++)).toBe(true);
      c.says.begun[0].atEnd!();
      expect(card).toBe(1);
      expect(c.raven.state.mode).toBe("gone");
    }
    const { film } = (() => {
      balconyAgain();
      balcony.a = AT.still;
      const p = newPlay(defs.get("slottet")!, { feel: SNAPPY });
      const c = company(false, true, () => ({ state: balcony, gone: AT.gone }));
      c.raven.visit(p);
      const go = pilot("slottet");
      const film: string[] = [];
      for (let n = 0; n < 6000 && p.runeAt === null; n++) (stepPlay(p, go(p) ?? STILL), c.raven.step(p), film.push(c.raven.state.mode));
      return { film };
    })();
    expect(film).not.toContain("chase");
    expect(film.at(-2)).toBe("sit");
  });
});

describe("line 2 (order 155)", () => {
  /** Somebody who comes to `from` and then stands at `x`, his feet on `y`: after how many steps the raven speaks; 0, if he has not in five seconds. */
  const stands = (id: string, from: number, x: number, y: number) => {
    const p = newPlay(defs.get(id)!, { feel: SNAPPY, pole: true, shield: SHIELD_RULES, hasShield: true });
    const at = (to: number) => (Object.assign(p.body, { x: to - PLAYER.w / 2, y: y - PLAYER.h, vx: 0, vy: 0, onGround: true }), (p.lastGround = { x: p.body.x, bottom: y }));
    const c = company(true);
    at(from);
    c.raven.visit(p);
    const step = () => (stepPlay(p, STILL), c.raven.step(p));
    for (let n = 0; n < 30; n++) (at(from + (n % 2)), step());
    at(x);
    for (let n = 1; n <= 300; n++) if ((step(), c.says.begun.length)) return n;
    return 0;
  };
  test("by the ship whoever comes up on deck has hardly to stop, and a little past him is near enough; from the floor under it he is not heard", () => {
    for (const x of [2748, 2762, 2800, 2850]) (expect(stands("bygdoy", 2760, x, 224)).toBeGreaterThan(10), expect(stands("bygdoy", 2760, x, 224)).toBeLessThan(20));
    expect(stands("bygdoy", 2700, 2748, 304)).toBe(0);
  });
  test("in Vigelandsparken he speaks from the bronze tree to whoever is by the bench, on either side of it", () => {
    for (const x of [1802, 1834, 1860]) expect(stands("vigelandsparken", 1770, x, 320)).toBeGreaterThanOrEqual(STANDS - 2);
  });
  test("on the hut's roof in Bjørvika he looks out over the town, also at whoever comes; and turns round when he does (order 156)", () => {
    const d = defs.get("bjorvika")!;
    const i = d.ravens!.perches.findIndex((q) => q.talk);
    const q = d.ravens!.perches[i] as { x: number; y: number; out: number };
    const p = newPlay(d, { feel: SNAPPY, at: { x: q.x - 60, y: 10 * TILE - PLAYER.h } } as never);
    let away = true;
    const says = { calls: false, due: true, ready: true, open: false, left: false, get away() { return away; }, begin() { this.open = true; } };
    const raven = createRaven({ sound: () => {}, hush: () => {}, says });
    Object.assign(p.body, { x: q.x - 60, y: 10 * TILE - PLAYER.h });
    raven.visit(p);
    for (let k = 0; k < 120 && !says.open; k++) {
      stepPlay(p, STILL);
      if (k < 20) p.body.x = q.x - 60 + k * 2;
      raven.step(p);
      if (!says.open) expect([raven.state.i, raven.state.dir]).toEqual([i, q.out]);
    }
    expect(says.open).toBe(true);
  });
  /** Gamlebyen from its first step, by `keys`, with what he is in the middle of saying not yet said. */
  const comesOut = (keys: (p: Play) => Parameters<typeof stepPlay>[1], n: number) => {
    const p = newPlay(defs.get("gamlebyen")!, { feel: SNAPPY, pole: true });
    Object.assign(view, { w: 216, camX: 0 });
    const at = { told: -1, shown: 0, near: 0, out: 0 };
    const raven = createRaven({ sound: () => {}, hush: () => {}, mutters: () => (at.told < 0 ? "nb" : null), muttered: () => void (at.told = p.t) });
    raven.visit(p);
    for (let k = 0; k < n; k++) {
      stepPlay(p, keys(p));
      view.camX = Math.max(0, p.body.x - 90);
      raven.step(p);
      if (!raven.speaks) continue;
      at.shown++;
      if (Math.abs(raven.state.x - p.body.x) < 130) at.near++;
      if (raven.state.x > view.camX + view.w + 4) at.out++;
    }
    return at;
  };
  test("out of the T-bane in Gamlebyen he is in the middle of a sentence: whoever runs has him beside him till it can have been read, and whoever stands has it longer; it is said once (order 156)", () => {
    const go = pilot("gamlebyen");
    const runs = comesOut((p) => go(p) ?? STILL, 700);
    expect(runs.shown).toBe(MUTTER.stays);
    expect([runs.told > 0, runs.out]).toEqual([true, 0]);
    expect(runs.near).toBeGreaterThan(MUTTER.stays - 12);
    const stands = comesOut(() => STILL, 900);
    expect(stands.shown).toBeGreaterThan(MUTTER.stays);
    expect(stands.shown).toBeLessThanOrEqual(MUTTER.most);
    for (const lang of ["nb", "en"] as const) expect(muttered(lang).w).toBeLessThan(90);
  });
  test("what he is in the middle of never stands behind the level's name on a phone on its side: where it would he has it at his back, under the name; else by his bill, and over him where he flies (order 156)", () => {
    for (const lang of ["nb", "en"] as const) {
      const { w, h } = muttered(lang);
      for (const [wide, css, low] of [[320, 320 / 780, true], [180, 0.5, false]] as const)
        for (const sits of [true, false]) for (const dir of [1, -1] as const) for (let x = 0; x < wide; x += 3) for (let y = low ? 45 : 110; y < 160; y += 5) {
          const { dx, dy } = beside(x, y, w, h, sits, dir, { x: 0, y: 0, w: wide }, css);
          const [half, foot] = [SIGN.half * css, SIGN.foot * css];
          const under = x + dx < wide / 2 + half && x + dx + w > wide / 2 - half && y + dy < foot;
          expect(under, `${lang} at ${x}, ${y}`).toBe(false);
          if (!low) expect(dy).toBe(-24 - h);
        }
    }
  });
  test("by the serpent he sits on the dragon's head, looks the way it is, and makes himself small when it comes up; once it is beaten he is as ever (order 156)", () => {
    let small = 0;
    let wrong = 0;
    let steps = 0;
    const last = defs.get("gamlebyen")!.ravens!.perches.length - 1;
    along(false, (p, { raven }) => {
      const s = p.boss!.state as Serpent;
      if (raven.state.i !== last || raven.state.mode !== "sit" || !serpentAwake(s)) return;
      steps++;
      if (raven.state.act === "flat") small++;
      if (raven.state.dir !== -1) wrong++;
    }, "gamlebyen");
    expect(steps).toBeGreaterThan(200);
    expect(small).toBeGreaterThan(20);
    expect(wrong).toBe(0);
  });
  test("whoever comes running has the sledge to himself", () => {
    const p = newPlay(defs.get("korketrekkeren")!, { feel: SNAPPY, pole: true, shield: SHIELD_RULES, hasShield: true });
    Object.assign(p.body, { x: 440, y: 192 - PLAYER.h, onGround: true });
    const c = company(true);
    c.raven.visit(p);
    let on = 0;
    for (let n = 0; n < 200; n++) {
      stepPlay(p, { ...STILL, right: n > 20 });
      c.raven.step(p);
      const { mode, x, i } = c.raven.state;
      if (i === 1 && mode === "sit") (on++, expect(Math.abs(p.body.x + PLAYER.w / 2 - x)).toBeGreaterThan(8));
    }
    expect(on).toBeGreaterThan(0);
    expect(c.says.begun.length).toBe(0);
  });
});

describe("what stands over the viking", () => {
  test("the bench's label goes over him while he sits on it, and nowhere else is it moved", () => {
    let on = 0;
    along(true, (p, c) => {
      const [x, y] = [p.body.x + PLAYER.w / 2, p.body.y];
      const up = c.raven.lifts(x, y);
      const { mode, x: hx, y: hy } = c.raven.state;
      const beside = mode === "sit" && Math.abs(hx - x) < 44 && Math.abs(hy - y) < 24;
      if (!beside) return expect(up).toBe(0);
      on++;
      // The label's foot is four pixels over what it is given, and he is some twenty-six high.
      expect(y - up).toBeLessThanOrEqual(hy - 26);
    }, "slottet");
    expect(on).toBeGreaterThan(20);
  });
});

describe("his drawings", () => {
  test("all stand on the same feet, and are larger than a crow", () => {
    for (const f of Object.values(SIT)) (expect(f.y1).toBe(FEET), expect(f.x0).toBeGreaterThanOrEqual(-2), expect(f.x1).toBeLessThanOrEqual(21));
    expect(SIT.level.y1 - SIT.level.y0).toBeGreaterThan(15);
    expect(new Set(ALL.map((f) => f.name)).size).toBe(ALL.length);
  });
});

describe("the second telling (order 158)", () => {
  /** Langkaia's first flag, by the route: what is heard of him, and what he looks like, from the call on. */
  const flag = (kin: boolean, stops: boolean) => {
    const p = newPlay(defs.get("langkaia")!, { feel: SNAPPY, pole: true });
    const heard: [number, number][] = [];
    const looks: string[] = [];
    /** How far from the viking it comes up, while it stands there. */
    const off: number[] = [];
    let since = -1;
    const raven = createRaven({ sound: (parts) => void heard.push([p.t - since, parts.length]), hush: () => {}, kin: () => kin });
    raven.visit(p);
    const go = pilot();
    const fill = WATCHED.fill;
    WATCHED.fill = () => true;
    for (let n = 0; n < 4000 && p.runeAt === null && (since < 0 || p.t - since < 400); n++) {
      stepPlay(p, stops && since >= 0 ? STILL : (go(p) ?? STILL));
      raven.step(p);
      if (since < 0 && raven.state.called >= 0) (since = raven.state.called), heard.splice(0);
      Object.assign(view, { camX: p.body.x - 90, camY: p.body.y - 200 });
      raven.draw(p, 1);
      if (raven.state.below !== null && p.t - since >= KIN.says && p.t - since < KIN.says + 60) off.push(Math.abs(raven.state.below - p.body.x));
      if (since >= 0) looks[p.t - since] = raven.state.mode === "sit" ? raven.state.frame : raven.state.mode;
    }
    WATCHED.fill = fill;
    return { heard, looks, off, state: raven.state };
  };
  test("somebody answers him, and he looks down where it came from, and goes on as he always does", () => {
    for (const stops of [true, false]) {
      const [one, two] = [flag(false, stops), flag(true, stops)];
      const at = (f: typeof one) => f.heard.map(([k]) => k);
      expect(at(one)).not.toContain(KIN.says);
      expect(at(two).filter((k) => k === KIN.says)).toHaveLength(1);
      // It comes up by whoever walks there: a newcomer who ran had it behind them, and wrote that nobody answered.
      expect(one.off).toEqual([]);
      expect(two.off).toHaveLength(60);
      expect(Math.max(...two.off)).toBeLessThan(100);
      // (Who has run on does not see him.)
      if (stops) expect(two.looks.slice(KIN.looks, KIN.till - 1).every((n) => n === SIT.down.name || n === SIT.shut.name)).toBe(true);
      if (stops) expect([two.looks.slice(0, KIN.says), two.looks.slice(KIN.till)]).toEqual([one.looks.slice(0, KIN.says), one.looks.slice(KIN.till)]);
      // (Whoever runs on hears it too: he has not gone before it is said. And then he comes after, and is ahead again.)
      expect(two.state.i).toBe(one.state.i);
    }
  });
  test("in no other level, whoever asks", () => {
    expect([...defs.values()].filter((d) => d.ravens?.below).map((d) => d.id)).toEqual(["langkaia"]);
  });
});
