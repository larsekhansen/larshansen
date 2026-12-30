import { afterAll, beforeAll, describe, expect, test } from "bun:test";
import { carrierAt, carrierPeriod } from "@larshansen/pixelkit/carrier";
import { CLASSIC, PLAYER, TILE } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { COIN, ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { autopilot } from "../game/bot";
import { enemyBox } from "../game/enemies";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { LevelDef } from "../levels/types";
import { deltaE, parseColour } from "../render/fields";
import { gapOf } from "./answers";
import { CHIMES, LASTS, LEAST, NOTES, REPLY, SOUNDS, allChimes, answered, boxOf, chimes, chimesOf, cordAt, leanAt, resetChimes, stepChimes, type Row } from "./chimes";

// What he may play with (order 134, ADR 0113). Held here: nothing of it touches the play; every thing is met without being asked for a jump
// on what moves sideways, and where a jump rings it a jump straight up brings him back down where he stood, in both bodies, with no enemy in
// its way at any time; each keeps its distance from what he uses, reads and takes; and its colours belong to nothing else.

const PLACES = ["radhuset", "holmenkollen", "akerselva", "stortinget"];
const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const defs = new Map<string, LevelDef>();
const was = { ...view };
beforeAll(async () => {
  for (const id of PLACES) defs.set(id, await loadLevel(id));
});
afterAll(() => {
  Object.assign(view, was);
  CHIMES.on = true;
  for (const id of PLACES) resetChimes(id);
});

type Box = { x: number; y: number; w: number; h: number };
const meets = (a: Box, b: Box) => a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
const bodyOf = (p: Play): Box => ({ x: p.body.x, y: p.body.y, w: PLAYER.w, h: PLAYER.h });
const every = () => PLACES.flatMap((id) => chimesOf(id).map((r): [string, Row] => [id, r]));
const fresh = (id: string, classic = false) => {
  const p = newPlay(defs.get(id)!, { feel: classic ? CLASSIC : SNAPPY, shield: SHIELD_RULES, pole: defs.get(id)!.rune > 4 });
  stepPlay(p, { ...NONE, right: true });
  return p;
};
const whole = (p: Play) => Object.assign(p, { hearts: 3, lives: 3, hurt: false, safeUntil: 0 });
const stand = (p: Play, x: number, feet: number) => Object.assign(p.body, { x, y: feet - PLAYER.h, vx: 0, vy: 0, onGround: true });

/** What a thing must keep two tiles from: what he uses and reads, and what he takes but for the coins. */
function kept(p: Play): [string, Box][] {
  const out: [string, Box][] = [];
  for (const f of p.flags) out.push(["a flag", { x: f.x - 2, y: f.bottom - 34, w: 18, h: 34 }]);
  for (const b of p.benches) out.push(["a bench", { x: b.x - 12, y: b.bottom - 15, w: 24, h: 15 }]);
  for (const c of p.cannons) out.push(["a cannon", c]);
  for (const c of p.drums) out.push(["a drum", c]);
  for (const [n, b] of [["the rune", p.rune], ["the bracteate", p.bracteate], ["the cheese", p.cheese?.box], ["the gift", p.gift]] as const) if (b) out.push([n, b]);
  p.def.map.forEach((row, r) => {
    for (let c = 0; c < row.length; c++)
      if (row[c] === "i") out.push(["a sign", { x: c * TILE, y: r * TILE, w: TILE, h: TILE }]);
      else if (p.def.doors?.some((d) => d.tile === row[c])) out.push(["a door", { x: c * TILE, y: (r - 1) * TILE, w: TILE, h: 2 * TILE }]);
  });
  return out;
}

/** Where every enemy and all it throws has been in half a minute, he standing at a place: a box each tile and more it moved. */
function haunts(id: string, x: number, feet: number, steps = 1800): Box[] {
  const p = fresh(id);
  const seen = new Map<string, Box>();
  for (let i = 0; i < steps; i++) {
    whole(p);
    stand(p, x, feet);
    stepPlay(p, NONE);
    for (const b of [...p.enemies.map((e) => enemyBox(e, p.t)), ...p.shots.map((s) => ({ x: s.x - 3, y: s.y - 3, w: 6, h: 6 }))])
      if (b) seen.set(`${b.x >> 2},${b.y >> 2}`, { x: b.x, y: b.y, w: b.w, h: b.h });
  }
  return [...seen.values()];
}

/** The things of a row that he meets as he stands on a ride, and the coins he takes: the step of each; and whether it cost him anything. */
function ridden(id: string, r: Row, k: number, off: number, classic = false) {
  const d = defs.get(id)!.carriers[k];
  const p = fresh(id, classic);
  const first = Math.min(...r.things.map((_, i) => boxOf(r, i).x));
  const end = Math.max(...r.things.map((_, i) => boxOf(r, i).x));
  // From the step the ride is on its way to the row, he not yet at it, or stands at its start.
  const at = (t: number) => carrierAt(d, t);
  let t0 = 1;
  const T = carrierPeriod(d);
  while (t0 < 2 * T && !(at(t0) && at(t0 + 1) && at(t0 + 1)!.x >= at(t0)!.x && at(t0)!.x + PLAYER.w + off <= first && at(t0)!.x + PLAYER.w + off > first - 3 * TILE && !(d.kind === "path" && at(t0)!.y !== at(t0 + 60)?.y))) t0++;
  if (t0 >= 2 * T) for (t0 = 1; t0 < 2 * T && !(at(t0) && at(t0 + 1)!.x > at(t0)!.x && at(t0 - 1)?.x === at(t0)!.x); ) t0++;
  p.t = t0;
  const c = at(t0)!;
  stand(p, c.x + off, c.y);
  whole(p);
  p.lastGround = { x: c.x + off, bottom: c.y };
  const rung: { i: number; t: number }[] = [];
  const coins: number[] = [];
  const jumped = p.body.x;
  // Two rounds: where the two chairs pass each other the kit hands him from the one to the other, and he goes back the way he came first.
  for (let n = 0; n < 2 * T && p.body.x < end + 2; n++) {
    const e = stepPlay(p, NONE);
    if (e.coin !== null) coins.push(p.t);
    r.things.forEach((_, i) => {
      if (!rung.some((x) => x.i === i) && meets(bodyOf(p), boxOf(r, i))) rung.push({ i, t: p.t });
    });
    // The ride is over: it goes under, or away.
    if (p.hearts < 3 || at(p.t + 1)?.y !== c.y) break;
  }
  return { rung, coins, hurt: p.hearts < 3 || p.hurt, from: jumped, p };
}

/** What a jump straight up from standing does, at `x` on `feet`: what of the row it meets, and whether it brings him back unhurt. */
function straightUp(p: Play, r: Row, held: number) {
  const q = { ...p, body: { ...p.body }, enemies: [], skilling: [], run: { ...p.run }, raisedAt: [...p.raisedAt], checkpoints: { ...p.checkpoints }, shots: [], hearts: 3, hurt: false } as Play;
  const x = q.body.x;
  const swept: Box = { ...bodyOf(q) };
  const met = new Set<number>();
  let i = 0;
  do {
    stepPlay(q, { ...NONE, jumpHeld: i < held, jumpPressed: i === 0 });
    const b = bodyOf(q);
    const bottom = Math.max(swept.y + swept.h, b.y + b.h);
    swept.y = Math.min(swept.y, b.y);
    swept.h = bottom - swept.y;
    r.things.forEach((_, k) => meets(b, boxOf(r, k)) && met.add(k));
  } while ((!q.body.onGround || i < 2) && i++ < 90);
  return { met, swept, back: q.body.onGround && Math.abs(q.body.x - x) < 0.01 && q.hearts === 3 && !q.hurt, feet: q.body.y + PLAYER.h, t: q.t };
}

/** Why a row may not hang as it does, or nothing. The whole proof of a place in one, so that a test can move a thing and see it fail. */
function wrong(id: string, r: Row): string[] {
  const def = defs.get(id)!;
  const out: string[] = [];
  const p0 = fresh(id);
  r.things.forEach((t, i) => {
    const b = boxOf(r, i);
    const name = `${r.name}, ${t.note} at ${t.x}`;
    for (const [n, k] of kept(p0)) if (gapOf(b, k) < 2 * TILE) out.push(`${name}: ${gapOf(b, k).toFixed(0)} px from ${n}`);
    // Nine pixels from a coin: nearer, the contrast measure sees it behind the coin (`o134/after.md`). A cord may go by six under one.
    for (const s of p0.skilling) {
      if (r.kind !== "ride" || s.box.x + s.box.w <= r.cord.x0 || s.box.x >= r.cord.x1) continue;
      const y = cordAt(r.cord, s.box.x + 4);
      if (y > s.box.y - 9 && y < s.box.y + s.box.h + 6) out.push(`${r.name}: its cord by the coin at ${s.box.x}`);
    }
    for (const s of p0.skilling) if (gapOf(b, s.box) < 9) out.push(`${name}: ${gapOf(b, s.box).toFixed(0)} px from a coin`);
    if (def.arena && b.x + b.w > def.arena.x0 && b.x < def.arena.x1) out.push(`${name}: in the arena`);
  });
  if (r.kind === "ride") {
    const span = def.carriers[r.by[0]].w;
    // Standing on it, front, middle and back: nothing hurts him, and what is still before him he meets without a jump.
    for (const k of r.by)
      for (const off of [0, (span - PLAYER.w) >> 1, span - PLAYER.w]) {
        const { rung, coins, hurt, from } = ridden(id, r, k, off);
        if (hurt) out.push(`${r.name}: hurt, standing ${off} px in on carrier ${k}`);
        r.things.forEach((t, i) => {
          if (boxOf(r, i).x + boxOf(r, i).w > from && !rung.some((x) => x.i === i)) out.push(`${r.name}, ${t.note} at ${t.x}: not met standing ${off} px in on carrier ${k}`);
        });
        for (const x of rung) if (coins.includes(x.t)) out.push(`${r.name}, ${r.things[x.i].note}: in the same step as a coin, ${off} px in on carrier ${k}`);
      }
    // No enemy comes where he stands as he meets one.
    const c = r.things.map((_, i) => boxOf(r, i));
    const y = carrierAt(def.carriers[r.by[0]], 200)?.y ?? r.things[0].y + 20;
    const feet = Math.max(y, ...c.map((b) => b.y + 8));
    const bad = haunts(id, c[0].x, feet).filter((e) => c.some((b) => meets(e, { x: b.x - PLAYER.w, y: feet - PLAYER.h, w: b.w + 2 * PLAYER.w, h: PLAYER.h - 2 })));
    if (bad.length) out.push(`${r.name}: an enemy where he stands, at ${bad[0].x | 0}, ${bad[0].y | 0}`);
    return out;
  }
  // A hop or a lift: from every place he can stand and jump to one, in both bodies, a tap and a whole jump.
  const met = new Set<number>();
  const x0 = Math.min(...r.things.map((_, i) => boxOf(r, i).x)) - PLAYER.w + 1;
  const x1 = Math.max(...r.things.map((_, i) => boxOf(r, i).x + boxOf(r, i).w)) - 1;
  const low = Math.max(...r.things.map((_, i) => boxOf(r, i).y));
  const swept: Box[] = [];
  let tried = 0;
  for (const classic of [false, true]) {
    const p = fresh(id, classic);
    const spots: { x: number; feet: number; t: number }[] = [];
    if (r.kind === "hop") {
      for (let x = x0; x <= x1; x += 2) {
        // The first floor under the lowest of them, where his feet have the whole of it under them.
        let row = Math.floor(low / TILE);
        while (row < p.map.rows && !p.map.isSolid(Math.floor((x + PLAYER.w / 2) / TILE), row)) row++;
        spots.push({ x, feet: row * TILE, t: 100 });
      }
    } else {
      const d = def.carriers[r.by[0]];
      const from = carrierAt(d, 1)!.x;
      for (let t = 1; t < carrierPeriod(d); t += 7) for (const x of [from, from + ((d.w - PLAYER.w) >> 1), from + d.w - PLAYER.w]) spots.push({ x, feet: carrierAt(d, t)!.y, t });
    }
    for (const s of spots)
      // A tap in the classic body from a lift that rises 2 px a step sinks through its floor (the kit's one-way landing: he is under the top
      // before he falls), with these things or without: found by this test, a rule of the kit, not mended here (`o134/after.md`).
      for (const held of classic && r.kind === "lift" ? [40] : [40, 1]) {
        whole(p);
        p.t = s.t;
        stand(p, s.x, s.feet);
        // Rides that wait for him (Rådhuset's, order 148) go by where he is: each jump from where they stand of themselves, and with him known aboard.
        if (p.grounds && r.kind === "lift") {
          p.grounds.state = p.grounds.rules.create();
          stepPlay(p, NONE);
        }
        const j = straightUp(p, r, held);
        if (!j.met.size) continue;
        tried++;
        swept.push(j.swept);
        for (const k of j.met) met.add(k);
        const floor = r.kind === "lift" ? carrierAt(def.carriers[r.by[0]], j.t)!.y : s.feet;
        if (!j.back || Math.abs(j.feet - floor) > 0.5) out.push(`${r.name}: a jump from ${s.x}, ${s.feet} (${classic ? "classic" : "snappy"}, held ${held}) does not bring him back`);
      }
  }
  r.things.forEach((t, i) => met.has(i) || out.push(`${r.name}, ${t.note} at ${t.x}: no jump straight up reaches it (${tried} tried)`));
  const near = haunts(id, r.kind === "lift" ? 60 : (x0 + x1) / 2, 0, 1800);
  for (const e of near) if (swept.some((s) => meets(e, s))) return [...out, `${r.name}: an enemy in the way of a jump, at ${e.x | 0}, ${e.y | 0}`];
  return out;
}

describe("what he may play with (order 134)", () => {
  test("every place: safe to reach in both bodies, no jump asked for on what moves sideways, clear of what he uses and takes", () => {
    let things = 0;
    for (const [id, r] of every()) {
      expect(wrong(id, r), `${id}: ${r.name}`).toEqual([]);
      things += r.things.length;
    }
    expect(every().length).toBe(10);
    expect(things).toBe(43);
    // Three of the largest lit at once are far under ADR 0098's flash limit (1,376 art px).
    expect(3 * Math.max(...every().flatMap(([, r]) => r.things.map((_, i) => boxOf(r, i).w * boxOf(r, i).h)))).toBeLessThan(1376 / 4);
  }, 30_000);

  test("and the proof fails where it should: a thing moved over the water, out of his reach, onto a coin, to a flag", () => {
    const moved = (r: Row, i: number, dx: number, dy: number): Row => ({ ...r, name: `${r.name}, moved`, things: r.things.map((t, k) => (k === i ? { ...t, x: t.x + dx, y: t.y + dy } : t)) });
    const named = (id: string, name: string) => chimesOf(id).find((r) => r.name === name)!;
    const chair = named("holmenkollen", "the chairlift's bells");
    const bank = named("akerselva", "the bank's bobbins");
    // Up on the wire, as the order first had them: a jump would be asked for.
    expect(wrong("holmenkollen", moved(chair, 3, 0, -12)).join()).toContain("not met standing");
    expect(wrong("holmenkollen", moved(chair, 1, 12, 8)).join()).toContain("from a coin");
    expect(wrong("holmenkollen", moved(chair, 0, -45, 0)).join()).toContain("from a flag");
    // Off the bank's edge: over the pool.
    expect(wrong("akerselva", moved(bank, 1, 26, 0)).join()).toMatch(/does not bring him back|no jump straight up/);
    expect(wrong("akerselva", moved(bank, 2, 0, -20)).join()).toContain("no jump straight up");
  }, 30_000);

  test("each hangs from its cord, and the deeper its note the larger it is", () => {
    for (const [id, r] of every()) {
      r.things.forEach((t, i) => {
        const b = boxOf(r, i);
        expect(b.x >= r.cord.x0 && b.x + b.w <= r.cord.x1, `${id}, ${t.note} at ${t.x}: along its cord`).toBe(true);
        if (r.kind !== "lift") expect(t.y - cordAt(r.cord, t.x), `${id}, ${t.note} at ${t.x}: under its cord`).toBeGreaterThanOrEqual(0);
      });
      const sizes = r.things.map((t, i) => ({ hz: NOTES[t.note], area: boxOf(r, i).w * boxOf(r, i).h })).sort((a, b) => a.hz - b.hz);
      for (let i = 1; i < sizes.length; i++) if (sizes[i].hz > sizes[i - 1].hz) expect(sizes[i].area, `${id}: ${r.name}`).toBeLessThan(sizes[i - 1].area);
      for (const n of r.tune) expect(n.i).toBeLessThan(r.things.length);
      expect(Math.max(...r.tune.map((n) => n.beat)) * r.beat).toBeLessThan(260);
    }
  });

  test("its colours are nobody else's: not a coin's, the paint's, a warning's, the use mark's, nor neon", () => {
    const rgb = (c: string) => parseColour(c)!.rgb;
    const roles: [string, string][] = [
      ...[COIN.gold, COIN.goldDark, ...(Object.values(COIN) as unknown[]).filter((c): c is string => typeof c === "string")].map((c): [string, string] => ["a coin", c]),
      ["the paint", STAND.top],
      ["the warning", ENEMY.red],
      ...[ENEMY.plum, ENEMY.orange, ENEMY.poison, ENEMY.pink].map((c): [string, string] => ["an enemy", c]),
      ["the use mark", ROLES.use]
    ];
    let least = Infinity;
    for (const l of new Set(every().map(([, r]) => r.look)))
      for (const c of new Set([...Object.values(l.ink), ...Object.values(l.lit), l.cord]))
        for (const [n, o] of roles) {
          // The coin's own dark line and pale glint are every drawing's.
          if (n === "a coin" && (deltaE(rgb(o), rgb("#ffffff")) < 25 || deltaE(rgb(o), rgb("#141018")) < 30)) continue;
          const e = deltaE(rgb(c), rgb(o));
          least = Math.min(least, e);
          expect(e, `${l.name}'s ${c} near ${n} (${o})`).toBeGreaterThanOrEqual(12);
        }
    expect(least).toBeLessThan(60);
  });

  test("the play is not touched: every level's route is the same with them and without", () => {
    for (const id of PLACES) {
      const run = (on: boolean) => {
        CHIMES.on = on;
        const p = newPlay(defs.get(id)!, { feel: SNAPPY, shield: SHIELD_RULES, pole: defs.get(id)!.rune > 4 });
        const own = (ROUTES as unknown as { SNAPPY_OWN: Record<string, never> }).SNAPPY_OWN[id] ?? (ROUTES as unknown as Record<string, never>)[`${id.toUpperCase()}_ROUTE`];
        const keys = autopilot(own);
        const kept: string[] = [];
        let rung = 0;
        for (let i = 0; i < 3600 && p.runeAt === null; i++) {
          stepPlay(p, keys(p) ?? NONE);
          stepChimes(p, () => rung++, () => true);
          if (i % 40 === 0) kept.push(JSON.stringify([p.t, p.body, p.enemies.map((e) => [e.x, e.y]), p.purse, p.hearts, p.run]));
        }
        return { kept, rung };
      };
      const on = run(true);
      const off = run(false);
      CHIMES.on = true;
      expect(on.kept).toEqual(off.kept);
      expect(on.kept.length, id).toBeGreaterThan(30);
      expect(off.rung).toBe(0);
      // The first is where he passes anyway: along the route each level is proved with, he has rung some.
      expect(on.rung, `${id}: rung along the route`).toBeGreaterThanOrEqual(4);
    }
  });
});

describe("how it answers (order 134)", () => {
  const LOOK = { name: "a test's", ink: { d: "#000000" }, lit: { d: "#ffffff" }, rows: { D5: ["ddd", "ddd"], A5: ["d", "d"] }, cord: "#000000", ring: "#ffffff" } as const;
  const ROW: Row = { name: "a test's row", kind: "ride", by: [], sound: "cowbell", look: LOOK, things: [{ x: 100, y: 90, note: "D5" }, { x: 130, y: 90, note: "A5" }], cord: { x0: 80, x1: 160, y: 80, sag: 0, ink: "#000000" }, tune: [{ i: 0, beat: 0 }, { i: 1, beat: 1 }], beat: 20 };
  /** He goes from 80 along the row at `v` a step: `own`, by his feet, or carried. */
  const go = (xs: readonly number[], own: number, free = () => true) => {
    chimes("a test", [ROW]);
    resetChimes("a test");
    const heard: { t: number; what: string; db: number }[] = [];
    xs.forEach((x, t) =>
      stepChimes({ def: { id: "a test" }, t, body: { x, y: 84, vx: own, vy: 0, onGround: true }, loaded: null, run: { state: "running" } } as unknown as Play, (parts, _x, db) => {
        for (const [n, s] of Object.entries(SOUNDS.cowbell)) for (const [k, l] of Object.entries(s)) if (l === parts) heard.push({ t, what: `${n} ${k}`, db });
      }, free)
    );
    (allChimes() as Map<string, unknown>).delete("a test");
    return heard;
  };
  const walk = (v: number, from = 80, n = 300) => Array.from({ length: n }, (_, t) => Math.min(150, from + t * v));

  test("in the step he comes to it, once, and harder by his own feet than carried", () => {
    const own = go(walk(2), 2);
    // His right edge is at 90 + 2t: at the first's left edge (99) after five steps.
    expect(own[0]).toEqual({ t: 5, what: "D5 rung", db: 0 });
    expect(own.filter((h) => h.what === "D5 rung").length).toBe(1);
    const carried = go(walk(1), 0);
    expect(carried.map((h) => h.what)).toEqual(["D5 brushed", "A5 brushed"]);
    // Standing in one is one touch, and going to and fro at its edge is no rattle.
    expect(go(Array.from({ length: 200 }, () => 95), 0).length).toBeLessThanOrEqual(1);
    const edge = go(Array.from({ length: 60 }, (_, t) => (t % 2 ? 90 : 89)), 0);
    expect(edge.length).toBeLessThanOrEqual(1);
    // Soon again it is quieter.
    const again = go([...Array.from({ length: 10 }, (_, t) => 80 + 2 * t), ...Array.from({ length: 12 }, (_, t) => 98 - 2 * t), ...Array.from({ length: 12 }, (_, t) => 76 + 2 * t)], 2).filter((h) => h.what === "D5 rung");
    expect(again.length).toBe(2);
    expect(again[1].t - again[0].t).toBeGreaterThan(LEAST);
    expect(again[1].db).toBeLessThanOrEqual(again[0].db - 4);
  });

  test("the place answers a phrase he had a hand in, once a visit, and not over a stinger", () => {
    const far = (h: { what: string }[]) => h.filter((x) => x.what.endsWith("far")).map((x) => x.what);
    expect(far(go(walk(2), 2))).toEqual(["D5 far", "A5 far"]);
    expect(far(go(walk(1), 0))).toEqual([]);
    expect(far(go(walk(2), 2, () => false))).toEqual([]);
    const there = walk(2, 80, 60);
    const twice = [...there, ...Array.from({ length: 120 }, () => 150), ...[...there].reverse(), ...there, ...Array.from({ length: 200 }, () => 150)];
    expect(far(go(twice, 2))).toEqual(["D5 far", "A5 far"]);
    const h = go(walk(2), 2);
    expect(h.find((x) => x.what === "D5 far")!.t - h.find((x) => x.what === "A5 rung")!.t).toBe(REPLY.wait);
  });

  test("what carried him shows the answer, and nothing else does", () => {
    chimes("a test", [ROW]);
    resetChimes("a test");
    const xs = walk(2, 80, 200);
    let began = -1;
    xs.forEach((x, t) =>
      stepChimes({ def: { id: "a test" }, t, body: { x, y: 84, vx: 2, vy: 0, onGround: true }, loaded: null, run: { state: "running" } } as unknown as Play, (parts) => {
        if (began < 0 && parts === SOUNDS.cowbell.D5.far) began = t;
      }, () => true)
    );
    // His feet are at 98, and he stands at 150 by then.
    const at = (x: number, y: number) => () => ({ x, y });
    expect(began).toBeGreaterThan(0);
    expect(answered("a test", began + 7, 64, at(120, 98))?.age).toBe(7);
    expect(answered("a test", began - 1, 64, at(120, 98))).toBeNull();
    expect(answered("a test", began + REPLY.shown + 1, 64, at(120, 98))).toBeNull();
    expect(answered("a test", began + 7, 64, at(200, 98))).toBeNull();
    expect(answered("a test", began + 7, 64, at(120, 50))).toBeNull();
    CHIMES.on = false;
    expect(answered("a test", began + 7, 64, at(120, 98))).toBeNull();
    CHIMES.on = true;
    (allChimes() as Map<string, unknown>).delete("a test");
  });

  test("it hangs aside at once; with reduced motion one change and back", () => {
    view.reduced = false;
    expect(Math.abs(leanAt(0, 1.9, 1, 7))).toBeGreaterThanOrEqual(2);
    expect(leanAt(0, 4, 1, 7)).toBe(4);
    expect(leanAt(LASTS.swing, 4, 1, 7)).toBe(0);
    view.reduced = true;
    const seen = Array.from({ length: LASTS.swing }, (_, a) => leanAt(a, 4, -1, 7));
    view.reduced = was.reduced;
    expect(seen.filter((l, i) => i && l !== seen[i - 1]).length).toBe(1);
    expect(seen[0]).toBe(-1);
  });
});
