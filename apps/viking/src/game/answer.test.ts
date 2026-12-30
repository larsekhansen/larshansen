import { describe, expect, test } from "bun:test";
import { PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import { placeBody } from "@larshansen/pixelkit/physics";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { AKERSHUS } from "../levels/akershus";
import { LANGKAIA } from "../levels/langkaia";
import type { LevelDef } from "../levels/types";
import { GUARD_STANDS, GULL_DIVES, PIGEON_FLIES, TELL, beat, bolts, dives, flies, stands } from "./answer";
import type { Enemy } from "./enemies";
import { newPlay, stepPlay, type Play, type PlayIntent } from "./play";
import { signsOf } from "./framewalk";
import { ANSWERED } from "./unanswered";

// They answer him (order 149, ADR 0134): what each does because he is there, and the rules that hold for all of them: warned, seldom, one at a
// time, the same each time, on its own ground, and no place to rest made dangerous.

const NONE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const RIGHT: PlayIntent = { ...NONE, right: true };
const LEFT: PlayIntent = { ...NONE, left: true };
const BODIES: [string, Feel | undefined][] = [["classic", undefined], ["snappy", SNAPPY]];
const LEVELS = [LANGKAIA, AKERSHUS].map((def) => ({ ...def, enemies: def.enemies! }));

const made = (def: LevelDef, feel?: Feel) => newPlay(def, { feel });
const put = (p: Play, x: number, bottom: number) => placeBody(p.body, x, bottom);
const cx = (p: Play) => p.body.x + PLAYER.w / 2;
/** Every enemy that answers him, with its level and its place in the list. */
const all = LEVELS.flatMap((def) => def.enemies.flatMap((e, i) => (e.answers ? [{ def, i, e, name: `${def.id} ${i}, ${e.look} at ${e.c}` }] : [])));
const those = (rule: unknown) => all.filter((a) => a.e.answers === rule);
/** A play with only one of its enemies in it, and that one. */
function alone(a: (typeof all)[number], feel?: Feel): [Play, Enemy] {
  const p = made(a.def, feel);
  p.enemies.forEach((e, i) => i !== a.i && (e.alive = false));
  return [p, p.enemies[a.i]];
}
/** Whether he can stand at x with his feet at `bottom`: ground under his middle and room for him. */
function standsAt(p: Play, x: number, bottom: number): boolean {
  const c = Math.floor(x / TILE);
  const r = Math.round(bottom / TILE);
  return (p.map.isSolid(c, r) || p.map.isOneWay(c, r)) && !p.map.isSolid(c, r - 1) && !p.map.isWater(c, r - 1);
}
/** As far from an enemy as `most` px to one side as he can stand on the ground it stands on, unbroken between them. */
function before(p: Play, e: Enemy, side: 1 | -1, most: number): number {
  let d = 0;
  while (d < most && standsAt(p, e.x + side * (d + 8), e.y)) d += 8;
  return e.x + side * d;
}
function off<T>(run: () => T): T {
  ANSWERED.on = false;
  try {
    return run();
  } finally {
    ANSWERED.on = true;
  }
}

describe("who answers him", () => {
  test("the pigeons, the gulls over a quay, the rats and three guards of Langkaia and Akershus; no crow", () => {
    expect(those(flies).map((a) => a.e.look)).toEqual(Array(4).fill("pigeon"));
    expect(those(dives).map((a) => a.e.look)).toEqual(Array(2).fill("gull"));
    expect(those(bolts).map((a) => a.e.look)).toEqual(Array(3).fill("rat"));
    expect(those(stands).map((a) => a.e.look)).toEqual(Array(3).fill("guard"));
    expect(LEVELS.flatMap((d) => d.enemies).filter((e) => e.look === "crow" && e.answers)).toEqual([]);
  });

  test("turned off (`?debug&unanswered`), each goes as one without the word, to the step", () => {
    for (const def of LEVELS) {
      const bare: LevelDef = { ...def, enemies: def.enemies.map(({ answers: _, ...e }) => e) };
      const track = (d: LevelDef) => {
        const p = made(d, SNAPPY);
        const seen: string[] = [];
        for (let i = 0; i < 1500; i++) {
          stepPlay(p, i % 90 < 70 ? RIGHT : { ...RIGHT, jumpHeld: true, jumpPressed: i % 90 === 70 });
          seen.push(p.enemies.map((e) => `${e.x},${e.y},${e.dir},${e.alive}`).join(" ") + ` ${p.body.x},${p.body.y},${p.hearts}`);
        }
        return seen;
      };
      expect(off(() => track(def))).toEqual(track(bare));
    }
  });
});

describe("warned, seldom, on its own ground", () => {
  /** Him standing here and there about it, and going by it, for twenty seconds: `see` looks at each step. */
  function about(a: (typeof all)[number], feel: Feel | undefined, see: (p: Play, e: Enemy, was: Enemy) => void) {
    const [q] = alone(a);
    const floor = (a.e.r + 1) * TILE;
    const spots: [number, number, PlayIntent][] = [];
    for (let dx = -8; dx <= 8; dx += 2.5)
      for (let down = 0; down <= 6; down++) {
        const x = a.e.c * TILE + TILE / 2 + dx * TILE;
        const bottom = floor + down * TILE;
        if ((down === 0 || a.e.kind === "flyer") && standsAt(q, x, bottom)) for (const k of [NONE, dx < 0 ? RIGHT : LEFT]) spots.push([x, bottom, k]);
      }
    expect(spots.length).toBeGreaterThan(4);
    for (const [x, bottom, k] of spots) {
      const [p, e] = alone(a, feel);
      put(p, x, bottom);
      p.safeUntil = Infinity;
      for (let i = 0; i < 900; i++) {
        const was = { ...e };
        stepPlay(p, k === NONE || i % 200 > 120 ? NONE : k);
        see(p, e, was);
        if (!e.alive) break;
      }
    }
  }

  for (const [body, feel] of BODIES)
    test(`${body}: what it does begins with a tell in which it does not move; only what flees is quicker`, () => {
      for (const a of all) {
        const least = a.e.answers === flies ? PIGEON_FLIES.duck : a.e.answers === bolts ? 20 : TELL;
        let began = -1;
        let short = "";
        about(a, feel, (p, e, was) => {
          if (e.act && !was.act) began = p.t;
          if (e.act?.at === began && began >= 0 && (e.x !== was.x || (e.y !== was.y && was.act))) short ||= `${a.name} moves in its tell`;
          if (e.act && was.act && e.act.at !== was.act.at && was.act.at === began && p.t - began < least) short ||= `${a.name}: a tell of ${p.t - began} steps`;
        });
        expect(short).toBe("");
        expect(began).toBeGreaterThan(0);
      }
    }, 60_000);

  test("it stays inside its range, on its ground and out of walls; a dive ends over ground and comes back to its line", () => {
    for (const a of all) {
      const range = (a.e.range ?? 0) * TILE;
      const wrong = new Set<string>();
      about(a, SNAPPY, (p, e) => {
        const as = e.act?.as;
        const reach = a.e.answers === dives && as ? range + GULL_DIVES.reach + GULL_DIVES.on : range;
        if (Math.abs(e.x - e.home) > reach + 0.01) wrong.add(`${a.name} ${Math.round(e.x - e.home)} from home as it does ${as}`);
        const c = Math.floor(e.x / TILE);
        if (p.map.isSolid(c, Math.floor((e.y - 1) / TILE))) wrong.add(`${a.name} in a wall at ${Math.round(e.x)} as it does ${as}`);
        if (a.e.kind === "walker" && !["rise", "hover", "cross", "fall"].includes(as ?? "") && !standsAt(p, e.x, e.y)) wrong.add(`${a.name} stands on nothing at ${Math.round(e.x)} as it does ${as}`);
        if (as === "climb" && e.act!.at === p.t && !standsAt(p, e.x, e.y + 2)) wrong.add(`${a.name} dives at no ground, ${Math.round(e.x)}, ${e.y}`);
      });
      expect([...wrong]).toEqual([]);
    }
  }, 60_000);

  test("after it, some seconds of being what it was; and never two dives at once", () => {
    for (const a of all.filter((a) => a.e.answers !== flies)) {
      let ended = -Infinity;
      let soonest = Infinity;
      about(a, SNAPPY, (p, e, was) => {
        if (p.t < 3) ended = -Infinity;
        if (!e.act && was.act) ended = p.t;
        if (e.act && !was.act) soonest = Math.min(soonest, p.t - ended);
      });
      expect(soonest).toBeGreaterThanOrEqual(120);
    }
    const p = made({ ...LANGKAIA, enemies: [0, 1, 2].map((k) => ({ ...LANGKAIA.enemies![7], c: 181 + k })) }, SNAPPY);
    p.safeUntil = Infinity;
    put(p, 179 * TILE, 256);
    let dived = 0;
    for (let i = 0; i < 2000; i++) {
      stepPlay(p, NONE);
      const at = p.enemies.filter((e) => e.act).length;
      expect(at).toBeLessThanOrEqual(1);
      dived += p.enemies.filter((e) => e.act?.as === "dive" && e.act.at === p.t).length;
    }
    expect(dived).toBeGreaterThan(2);
  }, 60_000);

  test("nothing is drawn by lot, and a copied run does not change the run it is a copy of", () => {
    for (const a of all) {
      const go = (copies: boolean) => {
        const [p, e] = alone(a, SNAPPY);
        put(p, a.e.kind === "flyer" ? e.x - 2.5 * TILE : before(p, e, -1, 3.5 * TILE), a.e.kind === "flyer" ? 256 : e.y);
        p.safeUntil = Infinity;
        const seen: string[] = [];
        for (let i = 0; i < 600; i++) {
          if (copies && i % 10 === 0) {
            const q: Play = { ...p, body: { ...p.body }, enemies: p.enemies.map((o) => ({ ...o })), shots: [], run: { ...p.run } };
            for (let k = 0; k < 60; k++) q.enemies[a.i].def.answers!(q.enemies[a.i], q.enemies, q.map, q.t + k, { ...q.body, x: q.body.x + k });
          }
          stepPlay(p, i % 240 < 20 ? RIGHT : NONE);
          seen.push(`${e.x},${e.y},${e.act?.as},${e.alive}`);
        }
        return seen;
      };
      const once = go(false);
      expect(once.some((s) => !s.includes("undefined"))).toBe(true);
      expect(go(true)).toEqual(once);
    }
  });
});

describe("what was safe to stand on stays safe", () => {
  /** The places he rests at: the start, the flags, the benches and the signs, where he is put back and where he reads. */
  function rests(p: Play): { name: string; x: number; bottom: number }[] {
    const signs = signsOf(p).map((s) => ({ name: `sign ${s.i}`, x: s.x, bottom: s.bottom }));
    return [{ name: "the start", x: p.start.x + PLAYER.w / 2, bottom: p.start.bottom }, ...p.flags.map((f, i) => ({ name: `flag ${i}`, x: f.x, bottom: f.bottom })), ...p.benches.map((b, i) => ({ name: `bench ${i}`, x: b.x, bottom: b.bottom })), ...signs];
  }
  for (const def of LEVELS)
    for (const [body, feel] of BODIES)
      test(`${def.id}, ${body}: at the start, a flag, a bench or a sign, half a minute without a heart lost`, () => {
        for (const s of rests(made(def, feel)))
          for (const dx of [-6, 0, 6]) {
            const p = made(def, feel);
            put(p, s.x + dx, s.bottom);
            for (let i = 0; i < 1800; i++) stepPlay(p, NONE);
            expect(`${s.name}: ${p.hearts}`).toBe(`${s.name}: 3`);
          }
      });

  test("along both levels, wherever he could stand a while he still can, but under a gull that dives", () => {
    const worse: string[] = [];
    for (const def of LEVELS) {
      const q = made(def, SNAPPY);
      const gulls = def.enemies.filter((e) => e.answers === dives).map((e) => ({ x: e.c * TILE + TILE / 2, reach: (e.range ?? 0) * TILE + GULL_DIVES.reach }));
      for (const e of def.enemies) {
        if (!e.answers) continue;
        for (let x = (e.c - 10) * TILE; x <= (e.c + 10) * TILE; x += 8)
          for (let r = e.r - 6; r <= e.r + 7; r++) {
            if (!standsAt(q, x, r * TILE)) continue;
            const hearts = () => {
              const p = made(def, SNAPPY);
              put(p, x, r * TILE);
              for (let i = 0; i < 900 && p.hearts === 3; i++) stepPlay(p, NONE);
              return p.hearts;
            };
            if (hearts() < off(hearts) && !gulls.some((g) => Math.abs(g.x - x) <= g.reach + PLAYER.w)) worse.push(`${def.id} ${e.look} at ${e.c}: ${x}, ${r * TILE}`);
          }
      }
    }
    expect(worse).toEqual([]);
  }, 120_000);
});

describe("the pigeon", () => {
  const [pier] = those(flies).filter((a) => a.e.c === 107);
  /** He goes at it from six tiles off with `keys`; what became of it and of him. */
  function meet(feel: Feel | undefined, keys: (i: number, p: Play, e: Enemy) => PlayIntent, steps = 240) {
    const [p, e] = alone(pier, feel);
    put(p, e.x - 6 * TILE, e.y);
    const did = new Set<string>();
    for (let i = 0; i < steps; i++) {
      stepPlay(p, keys(i, p, e));
      if (e.act) did.add(e.act.as);
    }
    return { p, e, did };
  }
  for (const [body, feel] of BODIES) {
    test(`${body}: it does not care who walks, and flies from who runs, over his head, and hurts nobody at it`, () => {
      // A few steps at a time, up to three tiles from it.
      const slow = meet(feel, (i, p, e) => (i % 30 < 6 && e.x - cx(p) > 2 * TILE ? RIGHT : NONE));
      expect([...slow.did]).toEqual([]);
      const run = meet(feel, () => RIGHT, 100);
      expect([...run.did].slice(0, 2)).toEqual(["duck", "rise"]);
      expect(run.p.hearts).toBe(3);
      expect(run.e.alive).toBe(true);
    });

    test(`${body}: it comes down again on its own ground, clear of him wherever he has stopped, and is dangerous again only then`, () => {
      for (let stop = 30; stop < 110; stop += 4) {
        const { p, e } = meet(feel, (i) => (i < stop ? RIGHT : NONE), 700);
        expect(e.y).toBe((pier.e.r + 1) * TILE);
        expect(!!e.act).toBe(false);
        // What hurts him after it is its walk, as ever: never its landing.
        if (p.hearts < 3) expect(Math.abs(e.x - e.home)).toBeLessThanOrEqual(2 * TILE);
      }
    });

    test(`${body}: a leap from farther off, or a jump from right beside it, still lands on it`, () => {
      const leapt = meet(feel, (_i, p, e) => ({ ...RIGHT, jumpHeld: true, jumpPressed: p.body.onGround && e.x - cx(p) < 3.1 * TILE }), 400);
      expect(leapt.e.alive).toBe(false);
      const crept = meet(feel, (i, p, e) => {
        const dx = e.x - cx(p);
        if (!p.body.onGround) return { left: dx < p.body.vx * 4 - 2, right: dx > p.body.vx * 4 + 2, jumpHeld: true, jumpPressed: false };
        if (dx > 34) return i % 24 < 5 ? RIGHT : NONE;
        return { ...RIGHT, jumpHeld: true, jumpPressed: true };
      }, 900);
      expect(crept.e.alive).toBe(false);
    });
  }
});

describe("the gull", () => {
  test("it dives where he was when it cried: who goes on is not there, who stands still is", () => {
    for (const [, feel] of BODIES)
      for (const a of those(dives)) {
        const x = a.e.c * TILE - 2.5 * TILE;
        const at = (keys: (since: number) => PlayIntent) => {
          const [p, e] = alone(a, feel);
          put(p, x, 256);
          let cried = -1;
          for (let i = 0; i < 160; i++) {
            if (e.act?.as === "cry" && cried < 0) cried = p.t;
            stepPlay(p, cried < 0 ? NONE : keys(p.t - cried));
          }
          expect(cried).toBeGreaterThan(0);
          return p.hearts;
        };
        expect(at(() => NONE)).toBe(2);
        // Half a second's run to either side, begun any time in the first half of its cry, is enough.
        for (const when of [0, 12, 24]) for (const k of [LEFT, RIGHT]) expect(`${when}: ${at((s) => (s >= when && s < when + 32 ? k : NONE))}`).toBe(`${when}: 3`);
      }
  });
});

describe("the guard", () => {
  test("he comes to the end of his beat and stands there while he is near, and goes back to his beat after", () => {
    for (const a of those(stands)) {
      const [p, e] = alone(a, SNAPPY);
      const [lo, hi] = beat(e, p.map);
      for (const side of [-1, 1] as const) {
        const x = before(p, e, side, 5 * TILE);
        // Not from inside his beat.
        if ((x - (side < 0 ? lo : hi)) * side < TILE) continue;
        put(p, x, e.y);
        for (let i = 0; i < 400; i++) stepPlay(p, NONE);
        expect([a.name, e.act?.as, Math.round(e.x)]).toEqual([a.name, "stand", Math.round(side < 0 ? lo : hi)]);
        // Far off: at ease, and no more of it for some seconds.
        for (let i = 0; i < 20 + GUARD_STANDS.rest; i++) {
          put(p, e.x + side * 12 * TILE, TILE);
          stepPlay(p, NONE);
        }
        expect(e.act).toBeUndefined();
      }
    }
  });

  test("nobody ends standing before one for ever: from beside him, one jump is past him, whichever body", () => {
    for (const [body, feel] of BODIES)
      for (const a of those(stands)) {
        let met = 0;
        for (const side of [-1, 1] as const) {
          const [p, e] = alone(a, feel);
          put(p, before(p, e, side, 4.5 * TILE), e.y);
          for (let i = 0; i < 300; i++) stepPlay(p, NONE);
          if (e.act?.as !== "stand") continue;
          met++;
          const go = side < 0 ? RIGHT : LEFT;
          let past = false;
          for (let i = 0; i < 240 && !past; i++) {
            stepPlay(p, { ...go, jumpHeld: true, jumpPressed: p.body.onGround && Math.abs(e.x - cx(p)) < 2 * TILE });
            past = !e.alive || (cx(p) - e.x) * side < -TILE;
          }
          expect(`${body} ${a.name}: ${past}, ${p.hearts}`).toBe(`${body} ${a.name}: true, 3`);
        }
        expect(met).toBeGreaterThan(0);
      }
  });
});
