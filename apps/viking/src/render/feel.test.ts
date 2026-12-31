import { describe, expect, test } from "bun:test";
import { skyFor } from "@larshansen/pixelkit/oslo";
import { target, view } from "@larshansen/pixelkit/paint";
import { createBody, placeBody, stepBody } from "@larshansen/pixelkit/physics";
import { carrierPeriod } from "@larshansen/pixelkit/carrier";
import { INK } from "@larshansen/pixelkit/palette";
import { bubbleEdge } from "@larshansen/pixelkit/text";
import type { Voice } from "@larshansen/pixelkit/sfx";
import { WINDUP, untilThrow, type Enemy } from "../game/enemies";
import { newPlay, stepPlay, type Play, type PlayIntent } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { autopilot, type Move } from "../game/bot";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { LevelDef, View } from "../levels/types";
import { BLIPS, EFFORT, FALL_VOICED, HIS_VOICE, HOLD, HOLDS, PARTICLES, SFX_OPTS, SHAKES, SOUND_OF, TAKES, THROAT, UNDER, VARIED, VOICES, blipTake, blipsOf, createFeel, particlesAlive, pools, resting, shakeAt, strideSteps } from "./feel";
import { LEAST_STEPS, MOTION94 } from "../alive/him";
import { CLASSIC } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { afterStep } from "@larshansen/pixelkit/scene";
import { drawEnemy } from "./pickups";

// Order 19 (ADR 0040): every event answers at once, where it happened, with a sound, and a still answer
// under reduced motion; and the answers are pictures and sounds only. These hold what can be held without
// a browser: that the rules step exactly as they do without the answers (the hold after a hit included),
// that what is in the air stays within its forty, that every event has a sound of its own and the near
// ones are told apart, that what is about to happen shows it first, in its outline.

const IDLE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const RIGHT: PlayIntent = { ...IDLE, right: true };
const routeOf = (id: string) => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });

/** A feel with no page: its sounds are counted, nothing is drawn. */
function quiet() {
  const heard: Voice[][] = [];
  const feel = createFeel({ sfx: { voice: (v) => void heard.push([...v]) } });
  return { feel, heard };
}

test("a count that changed in one level is its own size in the next (order 152): the page's steps begin again with every scene", async () => {
  const el = () => ({ style: { transform: "", filter: "", color: "" } }) as unknown as HTMLElement;
  const [lives, coins] = [el(), el()];
  const feel = createFeel({ sfx: { voice: () => {} }, hearts: [], lives, coins });
  const p = newPlay(await loadLevel("langkaia"));
  feel.reset(p);
  p.skilling[0].box.x = p.body.x;
  p.skilling[0].box.y = p.body.y;
  p.hearts = 1;
  let steps = 4000;
  const step = (q: Play) => {
    feel.before(q, steps);
    feel.react(q, stepPlay(q, IDLE));
    feel.step(q, steps);
    // (As on the map: what a level draws ahead of itself there needs a page.)
    feel.hud(q, true);
    steps++;
  };
  step(p);
  expect(coins.style.transform).toMatch(/^scale\(1\.[1-4]/);
  p.body.y = 9000;
  for (let k = 0; k < 4 && !lives.style.transform; k++) step(p);
  expect(lives.style.transform).toMatch(/^scale\(1\.[1-4]/);
  const q = newPlay(await loadLevel("akershus"));
  feel.reset(q);
  steps = 0;
  for (let k = 0; k < 40; k++) (step(q), expect([lives.style.transform, coins.style.transform]).toEqual(["", ""]));
});

/** What the rules hold, to compare two plays step by step. */
const state = (p: Play) => JSON.stringify([p.t, p.body, p.hearts, p.lives, p.enemies.map((e) => [e.x, e.y, e.alive]), p.shots, p.skilling.map((s) => s.at), p.raisedAt, p.run]);

/** Langkaia with pigeons that fly from nobody (order 149): one who runs into them is hit. */
async function bold() {
  const def = await loadLevel("langkaia");
  return { ...def, enemies: def.enemies?.map((e) => ({ ...e, answers: undefined })) };
}

describe("the answers are pictures and sounds only", () => {
  test(`a hit asks the page to stop the game ${HOLD} steps (order 78), and the answers leave the rules as they were: the same play, step for step`, async () => {
    const def = await bold();
    const plain = newPlay(def, {});
    const felt = newPlay(def, {});
    for (const p of [plain, felt]) placeBody(p.body, 700, 256);
    const { feel, heard } = quiet();
    feel.reset(felt);
    let held = 0;
    let hits = 0;
    // As the page runs: a step of the rules, the answers around it, then the stop they ask for (the page's loop gives the game no
    // step for it: here, the steps simply are not taken, and the rules are the same step for step).
    for (let s = 1; s <= 400; s++) {
      stepPlay(plain, RIGHT);
      feel.before(felt, s);
      const ev = stepPlay(felt, RIGHT);
      feel.react(felt, ev);
      feel.step(felt, s);
      const stop = feel.stop();
      // A hit that is not a fall into water (that has its splash and no hold).
      if (ev.hurt && !ev.splash) {
        hits++;
        expect(stop).toBe(HOLD);
      }
      held += stop;
      expect(feel.stop()).toBe(0);
      expect(state(felt)).toBe(state(plain));
    }
    expect(hits).toBeGreaterThan(0);
    expect(held).toBe(hits * HOLD);
    expect(heard.length).toBeGreaterThan(0);
  });

  test("every level's scripted route, with the answers attached, clears exactly as it does without them", async () => {
    for (const st of BUILT) {
      const def = await loadLevel(st.id);
      const runs = [newPlay(def, optsFor(def)), newPlay(def, optsFor(def))];
      const pilots = runs.map(() => autopilot(routeOf(st.id)));
      const { feel } = quiet();
      feel.reset(runs[1]);
      for (let s = 1; s < 60 * 400 && runs[0].runeAt === null; s++) {
        const k0 = pilots[0](runs[0]);
        const k1 = pilots[1](runs[1]);
        if (!k0 || !k1) break;
        stepPlay(runs[0], k0);
        feel.before(runs[1], s);
        feel.react(runs[1], stepPlay(runs[1], k1));
        feel.step(runs[1], s);
      }
      expect(runs[0].runeAt, st.id).not.toBeNull();
      expect(state(runs[1]), st.id).toBe(state(runs[0]));
    }
    // Sixteen routes twice over: 5 to 7 s alone on the Pi, more with the reach searches' workers busy on every core
    // (the whole suite), where the default 5 s timed out (order 21).
  }, 60_000);

  test(`at most ${PARTICLES} particles are alive, from pools made once`, async () => {
    const def = await loadLevel("slottet");
    const p = newPlay(def, {});
    const { feel } = quiet();
    feel.reset(p);
    const arrays = [pools.px, pools.py, pools.plife, pools.pcol];
    const ev = stepPlay(p, IDLE);
    // Everything at once, many times over: a hit, a stomp, a dud, a block, a splash, the rune and its fireworks.
    for (let s = 0; s < 50; s++) {
      feel.before(p, s);
      feel.react(p, { ...ev, hurt: true, stomp: 0, dud: true, blocked: true, splash: true, rune: true, zap: true });
      expect(particlesAlive()).toBeLessThanOrEqual(PARTICLES);
    }
    expect(particlesAlive()).toBe(PARTICLES);
    expect([pools.px, pools.py, pools.plife, pools.pcol]).toEqual(arrays);
    for (const a of arrays) expect(a.length).toBe(PARTICLES);
  });

  test("a stomp stops the game a little less than a hit (order 78); both at once, the longer", async () => {
    const def = await loadLevel("slottet");
    const p = newPlay(def, {});
    const { feel } = quiet();
    feel.reset(p);
    const ev = stepPlay(p, IDLE);
    feel.before(p, 1);
    feel.react(p, { ...ev, stomp: 0 });
    expect(feel.stop()).toBe(HOLDS.stomp);
    expect(HOLDS.stomp).toBeGreaterThanOrEqual(2);
    expect(HOLDS.stomp).toBeLessThanOrEqual(3);
    feel.react(p, { ...ev, stomp: 0, hurt: true });
    expect(feel.stop()).toBe(HOLDS.hit);
    expect(HOLDS.hit).toBe(4);
    feel.react(p, ev);
    expect(feel.stop()).toBe(0);
  });

  test("with reduced motion: the hold stays, no shake, nothing flying; a hit still answers with a still ring", async () => {
    const def = await bold();
    const p = newPlay(def, {});
    placeBody(p.body, 700, 256);
    const { feel } = quiet();
    feel.reset(p);
    view.reduced = true;
    try {
      let hit = -1;
      for (let s = 1; s < 200 && hit < 0; s++) {
        feel.before(p, s);
        const ev = stepPlay(p, RIGHT);
        feel.react(p, ev);
        if (ev.hurt) hit = s;
      }
      expect(hit).toBeGreaterThan(0);
      // The stop stays with reduced motion (order 78: a stillness, not a motion); the jolt does not.
      expect(feel.stop()).toBe(HOLD);
      expect(feel.nudge(hit + 1)).toBeNull();
      expect(particlesAlive()).toBe(0);
      // The ring: drawn into a recorder, it has its twelve points.
      const drawn: string[] = [];
      target({ set fillStyle(c: string) { drawn.push(c); }, fillRect() {} } as unknown as CanvasRenderingContext2D);
      feel.at(hit + 10);
      feel.world(p, p.t);
      expect(drawn.length).toBeGreaterThanOrEqual(12);
    } finally {
      view.reduced = false;
    }
  });
});

describe("the shake (order 94, G19)", () => {
  test("each blow's shake starts at its amplitude and decays to nothing within its steps, swinging back once", () => {
    const plot = (k: keyof typeof SHAKES) => Array.from({ length: SHAKES[k].steps + 2 }, (_, i) => shakeAt(SHAKES[k].amp, SHAKES[k].steps, i));
    expect(plot("stomp")).toEqual([2, 1, 0, -1, -1, -1, 0, 0, 0, 0]);
    expect(plot("land")).toEqual([1, 1, 0, 0, 0, 0, 0, 0]);
    expect(plot("hurt")).toEqual([2, 1, 0, -1, -1, -1, 0, 0, 0, 0]);
    expect(plot("slam")).toEqual([3, 2, 0, -1, -2, -1, 0, 1, 1, 0, 0, 0]);
    for (const { steps } of Object.values(SHAKES)) expect(steps >= 6 && steps <= 10).toBe(true);
  });

  test("a stomp knocks the picture down (the camera up) and settles; a smaller blow inside it is not added; the switch off, the old offset", async () => {
    const def = await loadLevel("slottet");
    const p = newPlay(def, {});
    const { feel } = quiet();
    feel.reset(p);
    const ev = stepPlay(p, IDLE);
    feel.before(p, 100);
    feel.react(p, { ...ev, stomp: 0 });
    const ys = Array.from({ length: 10 }, (_, k) => feel.nudge(100 + k)?.y ?? 0);
    expect(ys).toEqual([-2, -1, 0, 1, 1, 1, 0, 0, 0, 0]);
    expect(Array.from({ length: 10 }, (_, k) => feel.nudge(100 + k)?.x ?? 0).every((x) => x === 0)).toBe(true);
    // A second stomp two steps on takes over (2 is more than what is left), never more than the larger: 2 at most.
    feel.before(p, 102);
    feel.react(p, { ...ev, stomp: 0 });
    expect(Math.max(...Array.from({ length: 12 }, (_, k) => Math.abs(feel.nudge(100 + k)?.y ?? 0)))).toBe(2);
    expect(feel.nudge(102)?.y).toBe(-2);
    // The switch off: the old fixed offset, the camera 2 down for 6 steps.
    MOTION94.on = false;
    try {
      feel.before(p, 200);
      feel.react(p, { ...ev, stomp: 0 });
      expect(Array.from({ length: 7 }, (_, k) => feel.nudge(200 + k)?.y ?? 0)).toEqual([2, 2, 2, 2, 2, 2, 0]);
    } finally {
      MOTION94.on = true;
    }
  });

  test("a hit knocks the picture the way it knocks him, away from what struck him", async () => {
    const def = await bold();
    const p = newPlay(def, {});
    placeBody(p.body, 700, 256);
    const { feel } = quiet();
    feel.reset(p);
    let hit = -1;
    for (let s = 1; s < 200 && hit < 0; s++) {
      feel.before(p, s);
      const ev = stepPlay(p, RIGHT);
      feel.react(p, ev);
      if (ev.hurt) hit = s;
    }
    expect(hit).toBeGreaterThan(0);
    const knock = Math.sign(p.body.vx);
    expect(knock).not.toBe(0);
    // The camera against the knock, the picture with it; then it swings back and settles.
    expect(feel.nudge(hit)).toEqual({ x: -2 * knock, y: 0 });
    expect(feel.nudge(hit + SHAKES.hurt.steps)).toBeNull();
  });
});

describe("every event has a sound, and neighbours are told apart", () => {
  test("Bjørvika's hooks sound as a lift does: a clunk coming in to each landing, the ding-dong as it turns there", async () => {
    const def = await loadLevel("bjorvika");
    const p = newPlay(def, optsFor(def));
    const i = def.landings![0];
    const hook = def.carriers[i] as { from: { x: number; y: number }; period: number };
    placeBody(p.body, hook.from.x + 40, hook.from.y - 40);
    const heard: Voice[][] = [];
    const feel = createFeel({ sfx: { voice: (v) => void heard.push([...v]) } });
    feel.reset(p);
    const count = (name: "arrive" | "leave") => heard.filter((v) => JSON.stringify(v) === JSON.stringify(VOICES[name])).length;
    for (let s = 1; s <= hook.period; s++) {
      p.t = s;
      feel.step(p, s);
    }
    expect(count("arrive")).toBe(2);
    expect(count("leave")).toBe(2);
  });

  // Order 71 (order 70 found it): the clunk asked whether the carrier's drawn place, in whole pixels, stood still since the step
  // before. A log drifting at 0.45 px a step stands still in that rounding every second or third step, so by Akerselva's logs it
  // sounded about 33 times a second, and a raft bobs while it waits. Now it is asked of the timetable: once an arrival.
  test("a slow carrier clunks once as it comes to rest at a stop, and its ding-dong once before it goes on; a raft's deck and roof are one", async () => {
    for (const [id, stops, parts] of [["akerselva", 1, 1], ["langkaia", 2, 2]] as const) {
      const def = await loadLevel(id);
      const at = def.carriers.findIndex((d) => d.kind === "path" && !!d.stops?.length && d.speed < 1 && (id !== "langkaia" || !!d.bob));
      // Langkaia's drifting raft: its deck and its cabin's roof, two carriers that stop and go together.
      const together = def.carriers.slice(at, at + parts);
      const slow = together[0] as Extract<LevelDef["carriers"][number], { kind: "path" }>;
      const p = newPlay({ ...def, carriers: together }, optsFor(def));
      const x = (Math.min(...slow.points.map((q) => q.x)) + Math.max(...slow.points.map((q) => q.x))) / 2 + slow.w / 2;
      placeBody(p.body, x, slow.points[1].y - 4);
      const heard: Voice[][] = [];
      const feel = createFeel({ sfx: { voice: (v) => void heard.push([...v]) } });
      feel.reset(p);
      const count = (name: "arrive" | "leave") => heard.filter((v) => JSON.stringify(v) === JSON.stringify(VOICES[name])).length;
      const period = carrierPeriod(slow);
      for (let s = 1; s <= 2 * period; s++) {
        p.t = s;
        feel.step(p, s);
      }
      expect({ id, arrive: count("arrive"), leave: count("leave") }).toEqual({ id, arrive: 2 * stops, leave: 2 * stops });
    }
  });

  test("turning between two statues makes one sound, not two", async () => {
    const def = await loadLevel("vigelandsparken");
    const p = newPlay(def, optsFor(def));
    const [a, b] = p.enemies.filter((e) => e.def.look === "statue");
    Object.assign(view, { camX: Math.min(a.x, b.x) - 40, camY: Math.min(a.y, b.y) - 100, w: 400, h: 300 });
    const heard: Voice[][] = [];
    const feel = createFeel({ sfx: { voice: (v) => void heard.push([...v]) } });
    feel.reset(p);
    a.calm = true;
    b.calm = false;
    feel.step(p, 1);
    heard.length = 0;
    a.calm = false;
    b.calm = true;
    feel.step(p, 2);
    // The grind of the one that wakes, and the glamour's sting as it turns on him (order 27).
    expect(heard.length).toBe(2);
    expect(heard[0]).toEqual([...VOICES.wake]);
    expect(heard[1]).toEqual([...VOICES.neon]);
  });

  const KIT = ["coin", "life", "gold", "fanfare", "flag", "bench", "pickup", "over", "door", "hiss", "stomp", "hurt"];

  test("every event in the table has a sound: one of the page's own, or one of the kit's", () => {
    expect(Object.keys(SOUND_OF).length).toBeGreaterThanOrEqual(38);
    for (const [event, sound] of Object.entries(SOUND_OF)) {
      if (sound.startsWith("kit:")) expect(KIT, event).toContain(sound.slice(4));
      else expect(VOICES[sound as keyof typeof VOICES]?.length ?? 0, event).toBeGreaterThan(0);
    }
  });

  test("the page's own sounds are all different", () => {
    const seen = new Map<string, string>();
    for (const [name, v] of Object.entries(VOICES)) {
      const key = JSON.stringify(v);
      expect(seen.get(key), `${name} sounds as ${seen.get(key)}`).toBeUndefined();
      seen.set(key, name);
    }
  });

  /** A sound as an ear tells it: its register, whether it falls or climbs, whether there is noise in it, how long it is. */
  const ear = (v: readonly Voice[]) => {
    const tones = v.filter((p) => p[0] === "t") as readonly (readonly ["t", OscillatorType, number, number, number, number, number?])[];
    const f0 = tones.length ? tones[0][2] : 0;
    const f1 = tones.length ? tones[0][3] : 0;
    const register = f0 === 0 ? "none" : f0 < 300 ? "low" : f0 < 1000 ? "mid" : "high";
    const way = f1 < f0 * 0.8 ? "falls" : f1 > f0 * 1.2 ? "climbs" : "level";
    const noise = v.some((p) => p[0] === "n");
    const long = Math.max(...v.map((p) => (p[0] === "t" ? p[4] + (p[6] ?? 0) : p[3] + (p[5] ?? 0))));
    return { register, way, noise, long: long > 0.15 };
  };

  test("a hit, a stomp, a block and a dud stomp: no two alike in register, direction and noise", () => {
    const four = ["hurt", "stomp", "block", "dud"] as const;
    for (let i = 0; i < four.length; i++)
      for (let j = i + 1; j < four.length; j++) {
        const a = ear(VOICES[four[i]]);
        const b = ear(VOICES[four[j]]);
        const differ = (a.register !== b.register ? 1 : 0) + (a.way !== b.way ? 1 : 0) + (a.noise !== b.noise ? 1 : 0) + (a.long !== b.long ? 1 : 0);
        expect(differ, `${four[i]} / ${four[j]}`).toBeGreaterThanOrEqual(2);
      }
  });
});

describe("what is about to happen is seen before it happens", () => {
  /** The pixels a drawing covers, drawn into a recorder. */
  const cover = (draw: () => void) => {
    const px = new Set<string>();
    target({ fillStyle: "", fillRect(x: number, y: number, w: number, h: number) { for (let i = 0; i < w; i++) for (let j = 0; j < h; j++) px.add(`${x + i},${y + j}`); } } as unknown as CanvasRenderingContext2D);
    Object.assign(view, { camX: 0, camY: 0 });
    draw();
    return px;
  };
  const differ = (a: Set<string>, b: Set<string>) => [...a].filter((k) => !b.has(k)).length + [...b].filter((k) => !a.has(k)).length;
  const viewAt = (p: Play, t: number): View => ({ sky: skyFor(new Date(2026, 5, 15, 12), "day"), t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: 0, y: 0 }, flourish: null, facing: 1, troll: null, flags: [], enemies: p.enemies, boss: null, cleared: [], runeAt: null, grounds: p.grounds?.state ?? null });
  const look = (def: LevelDef, p: Play, e: Enemy, t: number) => cover(() => void (def.art.enemy?.(e, viewAt(p, t)) || drawEnemy(e, t)));
  /** How many pixels of outline a pose must change by: a sixth of a thrower's body of about a hundred and ten. */
  const POSE = 18;

  /** With reduced motion as without (order 39: a tell that is only a movement shows nothing to those who asked for less motion). */
  const bothWays = async (check: (how: string) => Promise<void>) => {
    for (const reduced of [false, true]) {
      view.reduced = reduced;
      try {
        await check(reduced ? " with reduced motion" : "");
      } finally {
        view.reduced = false;
      }
    }
  };

  test(`every thrower winds up for ${WINDUP} steps (0.4 s is the least) in a pose ${POSE} or more pixels unlike its rest, with reduced motion too`, () => bothWays(async (how) => {
    expect(WINDUP).toBeGreaterThanOrEqual(24);
    const seen: string[] = [];
    for (const st of BUILT) {
      const def = await loadLevel(st.id);
      const p = newPlay(def, {});
      for (const e of p.enemies) {
        if (e.def.kind !== "thrower" || seen.includes(`${st.id} ${e.def.look}`)) continue;
        seen.push(`${st.id} ${e.def.look}`);
        const at = (n: number) => Array.from({ length: 1000 }, (_, t) => t).find((t) => untilThrow(e, t) === n)!;
        const d = differ(look(def, p, e, at(WINDUP + 30)), look(def, p, e, at(WINDUP - 20)));
        expect(d, `${st.id}'s ${e.def.look}${how}`).toBeGreaterThanOrEqual(POSE);
      }
    }
    expect(seen.length).toBeGreaterThanOrEqual(11);
  }));

  test(`a statue that walks, a guard that wakes and a swan that turns on him change outline by ${POSE} pixels or more, with reduced motion too`, () => bothWays(async (how) => {
    const cases: [string, string, (e: Enemy) => void, (e: Enemy) => void][] = [
      ["vigelandsparken", "statue", (e) => void (e.calm = true), (e) => void (e.calm = false)],
      ["vigelandsparken", "bronze", (e) => void (e.calm = true), (e) => void (e.calm = false)],
      ["gamlebyen", "guard", (e) => Object.assign(e, { calm: true, n: 0 }), (e) => Object.assign(e, { calm: false, n: 5 })],
      ["ostensjovannet", "swan", (e) => Object.assign(e, { calm: true, n: 0 }), (e) => Object.assign(e, { calm: true, n: 200 })]
    ];
    for (const [id, kind, still, turned] of cases) {
      const def = await loadLevel(id);
      const p = newPlay(def, {});
      const e = p.enemies.find((x) => x.def.look === kind)!;
      still(e);
      const a = look(def, p, e, 10);
      turned(e);
      const b = look(def, p, e, 10);
      expect(differ(a, b), `${id}'s ${kind}${how}`).toBeGreaterThanOrEqual(POSE);
    }
  }));

  test(`a sledger about to set off leans into a pose ${POSE} or more pixels unlike its rest, with reduced motion too`, () => bothWays(async (how) => {
    const def = await loadLevel("korketrekkeren");
    const p = newPlay(def, optsFor(def));
    for (const e of p.enemies.filter((x) => x.def.look === "sledger")) {
      const start = e.home - (e.def.range ?? 0) * 16;
      const at = (him: number) => cover(() => void def.art.enemy?.(e, { ...viewAt(p, 10), him: { x: him, y: 0 } }));
      // Far off it sits; four tiles before he sets it going (ten tiles), it leans forward and digs in.
      expect(differ(at(start - 20 * 16), at(start - 12 * 16)), `the sledger at ${e.def.c}${how}`).toBeGreaterThanOrEqual(POSE);
      expect(differ(at(start - 20 * 16), at(start - 15 * 16)), `the sledger at ${e.def.c}${how}`).toBe(0);
    }
  }));

  test("a pad, a bundle and the stone that sinks tremble for half a second before they go under him", async () => {
    for (const [id, x] of [["ostensjovannet", 712], ["bygdoy", 2112]] as const) {
      const def = await loadLevel(id);
      const p = newPlay(def, optsFor(def));
      placeBody(p.body, x, 200);
      p.body.onGround = false;
      let soonFrom = -1;
      let sankAt = -1;
      for (let s = 0; s < 300 && sankAt < 0; s++) {
        stepPlay(p, IDLE);
        const stands = def.grounds!.stands!(p.grounds!.state, p.t);
        if (soonFrom < 0 && stands.some((st) => st.soon)) soonFrom = p.t;
        const pads = (p.grounds!.state as { pads: { sinkAt: number | null }[] }).pads;
        if (pads.some((q) => q.sinkAt !== null)) sankAt = p.t;
      }
      expect(sankAt, id).toBeGreaterThan(0);
      expect(sankAt - soonFrom, id).toBeGreaterThanOrEqual(24);
    }
  });
});

// Order 42: the page's speech bubbles have a thin line of the game's dark round them (on white snow or a cloud a bubble had no edge),
// set by feel's file on the kit's bubble, which has none unless a page asks (the front page never does). How it stands against every
// ground: `render/palette.test.ts`.
describe("a bubble's edge (order 42)", () => {
  test("feel's file gives the page's bubbles a line in the ink", () => {
    expect(bubbleEdge.color).toBe(INK);
  });
});

// Order 72: what answers him keeps his pace (`apps/viking/tools/review/o72/answers.md`). With the classic body nothing here changes.
describe("what answers him keeps the snappy body's pace (order 72)", () => {
  const BODIES = [CLASSIC, SNAPPY];
  /** Langkaia's quay at x 700, a body standing there, and a feel listening. */
  const onQuay = async (feel: typeof SNAPPY, extra: Record<string, unknown> = {}) => {
    const def = await loadLevel("langkaia");
    const p = newPlay(def, { feel, ...extra });
    placeBody(p.body, 700, 256);
    const q = quiet();
    q.feel.reset(p);
    let s = 0;
    const go = (intent: PlayIntent) => {
      q.feel.before(p, ++s);
      const ev = stepPlay(p, intent);
      q.feel.react(p, ev);
      q.feel.step(p, s);
      return ev;
    };
    return { p, ...q, go };
  };

  test("footsteps by his stride: with the classic body at a full run on the very steps the kit's count gives; with the snappy body every 22.4 px", () => {
    // A long flat floor, the kit's own body and step: a walk from rest, a hop, and a run on from where he lands.
    const flat = { width: 40000, isSolid: (_c: number, r: number) => r >= 40, isOneWay: () => false, rampAt: () => null };
    for (const feel of BODIES) {
      const b = createBody(20000, 40 * 16, feel);
      const at: Record<string, number[]> = { kit: [], stride: [] };
      const state = { kit: { moved: false, walk: 0 }, stride: { moved: false, walk: 0, stride: 0 } };
      for (let n = 1; n <= 300; n++) {
        const intent = { ...RIGHT, jumpPressed: n === 150, jumpHeld: n >= 150 && n < 160 };
        const r = stepBody(b, intent, flat);
        for (const how of ["kit", "stride"] as const) afterStep(state[how] as never, b, intent, r, { play: (name: string) => name === "step" && at[how].push(n) } as never, how === "stride" ? (strideSteps as never) : undefined);
      }
      expect(b.vx).toBeCloseTo(feel.move.run, 9);
      if (feel === CLASSIC) expect(at.stride).toEqual(at.kit);
      else {
        // The first as the kit's, seven steps into a walk; then one every 22.4 px (11.2 of its steps at 2.0 px a step).
        expect(at.stride[0]).toBe(7);
        const gaps = at.stride.slice(1).map((n, i) => n - at.stride[i]).filter((g) => g < 20);
        expect(new Set(gaps)).toEqual(new Set([11, 12]));
      }
    }
  });

  test("a turn at a run: with the snappy body a small puff of dust at his heel on the step he turns, none with the classic body or with reduced motion", async () => {
    for (const feel of BODIES)
      for (const reduced of [false, true]) {
        view.reduced = reduced;
        try {
          const { go } = await onQuay(feel);
          for (let i = 0; i < 10; i++) go(RIGHT);
          for (let i = 0; i < 40; i++) go(IDLE);
          for (let i = 0; i < 10; i++) go(RIGHT);
          const before = particlesAlive();
          go({ ...IDLE, left: true });
          expect({ body: feel.name, reduced, puff: particlesAlive() - before }).toEqual({ body: feel.name, reduced, puff: feel === SNAPPY && !reduced ? 3 : 0 });
        } finally {
          view.reduced = false;
        }
      }
  });

  test("the dash: its streak for every step of it, each mark 12 steps (the snappy body's, a fifth fewer: 10), and the snappy body's rush its own", async () => {
    for (const feel of BODIES) {
      const { p, heard, go } = await onQuay(feel, { pole: true });
      for (let i = 0; i < 10; i++) go(IDLE);
      heard.length = 0;
      const marks: number[] = [];
      let steps = 0;
      const ev = go({ ...IDLE, right: true, dash: true });
      expect(ev.dash).toBe(true);
      while (p.dash) {
        marks.push(Math.max(...pools.plife));
        go({ ...IDLE, right: true });
        steps++;
      }
      // (A mark is a step old when the step's frame is drawn.)
      expect({ body: feel.name, steps, mark: marks[0] + 1 }).toEqual({ body: feel.name, steps: feel.dash.steps - 1, mark: feel === SNAPPY ? 10 : 12 });
      // The classic body's rush is the kit's, which the page plays (`main.ts`); the snappy body's is feel's, a fifth shorter.
      const quick = heard.filter((v) => JSON.stringify(v) === JSON.stringify(VOICES.quickDash)).length;
      expect({ body: feel.name, quick }).toEqual({ body: feel.name, quick: feel === SNAPPY ? 1 : 0 });
    }
    expect(VOICES.quickDash[0][3]).toBeCloseTo(0.14 / 1.25, 9);
  });

  test("a landing sounds and kicks up dust from about the same drop with either body (12 px, the snappy body's 10), though it comes down faster", async () => {
    const least: number[] = [];
    for (const feel of BODIES) {
      let found = -1;
      for (let h = 1; h <= 20 && found < 0; h++) {
        const { p, heard, go } = await onQuay(feel);
        p.body.y -= h;
        p.body.onGround = false;
        p.body.coyote = 0;
        for (let i = 0; i < 40; i++) go(IDLE);
        if (heard.some((v) => JSON.stringify(v) === JSON.stringify(VOICES.land))) found = h;
      }
      least.push(found);
    }
    // The classic body's least drop is as it was, 12 px. The snappy body's is 10: it falls in fewer, longer steps and lands at the same
    // speed from any drop of 10 to 13 px, so 10 is as near as its steps allow; asked the classic body's speed at landing, it was 7.
    expect(least).toEqual([12, 10]);
  });

  test("a lift's or a train's stripe flashes by its timetable: only while it stands at a stop and sets off within 40 steps, never while it moves", async () => {
    let flashes = 0;
    for (const id of ["akerselva", "langkaia", "radhuset", "stortinget", "bygdoy"]) {
      const def = await loadLevel(id);
      const { feel } = quiet();
      for (const d of def.carriers) {
        if (!(d.kind === "lift" || (d.kind === "path" && d.stops?.length))) continue;
        for (let t = 0; t < 2 * carrierPeriod(d); t++) {
          const on = feel.leaving(d, t);
          if (on) flashes++;
          if (on) expect(resting(d, t) && !resting(d, t + 40)).toBe(true);
          view.reduced = true;
          expect(feel.leaving(d, t)).toBe(resting(d, t) && !resting(d, t + 40));
          view.reduced = false;
        }
      }
    }
    expect(flashes).toBeGreaterThan(100);
  });
});

// Order 73, item 3: footsteps sound by his own walking. None while he sits on Korketrekkeren's sledge or slides down Holmenkollen's
// inrun (where his keys have no grip, or he is carried), with either body; on a belt, by what he walks on it. The rest as order 72 left it.
describe("footsteps by his own walking (order 73)", () => {
  const ownRoute = (id: string, feel: typeof SNAPPY) => (feel === SNAPPY ? ROUTES.SNAPPY_OWN[id] : undefined) ?? routeOf(id);
  /** A level's scripted route with feel's answers and the page's footsteps: each footstep, with whether he rode, slid, stood on a belt. */
  async function walk(id: string, feel: typeof SNAPPY) {
    const def = await loadLevel(id);
    const p = newPlay(def, { feel, ...optsFor(def) });
    const pilot = autopilot(ownRoute(id, feel));
    const { feel: fe } = quiet();
    fe.reset(p);
    const state = { moved: false, walk: 0, stride: 0 };
    const steps: { riding: boolean; grip: number | null; belt: number; vx: number }[] = [];
    for (let s = 1; s < 60 * 400 && p.runeAt === null; s++) {
      const keys = pilot(p);
      if (!keys) break;
      fe.before(p, s);
      const ev = stepPlay(p, keys);
      fe.react(p, ev);
      fe.step(p, s);
      const b = p.body;
      const sf = b.onGround && def.surfaceAt ? def.surfaceAt(b.x + 5, b.y + 14, p.t) : null;
      afterStep(state as never, b, keys, ev.step, { play: (n: string) => n === "step" && steps.push({ riding: p.riding, grip: sf?.grip ?? null, belt: sf?.belt ?? 0, vx: b.vx }) } as never, strideSteps as never);
    }
    return steps;
  }

  test("none on the sledge or the inrun, with either body; the route's other footsteps go on", async () => {
    for (const feel of [CLASSIC, SNAPPY]) {
      const sledge = await walk("korketrekkeren", feel);
      expect(sledge.filter((f) => f.riding)).toEqual([]);
      expect(sledge.length).toBeGreaterThan(0);
      const inrun = await walk("holmenkollen", feel);
      expect(inrun.filter((f) => f.grip === 0)).toEqual([]);
      expect(inrun.length).toBeGreaterThan(10);
    }
  });

  test("standing on a belt he makes none: his own speed over it is what he walks", async () => {
    const { feel } = quiet();
    const def = await loadLevel("stortinget");
    // The walkway (its belt -0.5 px a step), standing on it with no key: carried, his feet still. A step's settling first.
    for (const body of [CLASSIC, SNAPPY]) {
      const p = newPlay(def, { feel: body, ...optsFor(def) });
      placeBody(p.body, 148 * 16, 0);
      for (let y = 0; y < def.map.length * 16 && !def.surfaceAt!(p.body.x + 5, y, 0); y++) p.body.y = y - 14;
      // (No rat comes along the walkway to knock him off it.)
      p.enemies.length = 0;
      feel.reset(p);
      const state = { moved: false, walk: 0, stride: 0 };
      const heard: number[] = [];
      const frames = new Set<string>();
      let carried = 0;
      for (let s = 1; s <= 120; s++) {
        feel.before(p, s);
        const ev = stepPlay(p, IDLE);
        feel.react(p, ev);
        feel.step(p, s);
        afterStep(state as never, p.body, IDLE, ev.step, { play: (n: string) => n === "step" && heard.push(s) } as never, strideSteps as never);
        const sf = p.body.onGround ? def.surfaceAt!(p.body.x + 5, p.body.y + 14, p.t) : null;
        if (s > 30 && sf?.belt && Math.abs(p.body.vx - sf.belt) < 1e-9) carried++;
        if (s > 30) frames.add(feel.pose(p, p.body, 0).name);
      }
      expect(carried).toBeGreaterThanOrEqual(80);
      expect(heard.filter((s) => s > 30)).toEqual([]);
      // Order 95 (#332): carried with his feet still, he stands, so he breathes (its turn is sixty steps: some of it in ninety); before,
      // his speed with the belt's counted, he never did.
      if (body === SNAPPY) expect(frames.has("breath")).toBe(true);
    }
  });
});

describe("the snappy game walked (order 74)", () => {
  const ownRoute = (id: string, feel: typeof SNAPPY) => (feel === SNAPPY ? ROUTES.SNAPPY_OWN[id] : undefined) ?? routeOf(id);
  /** A level's route with feel attached as the page attaches it: each step's frame, whether he rode, and the voices asked. */
  async function walk(id: string, feel: typeof SNAPPY) {
    const def = await loadLevel(id);
    const p = newPlay(def, { feel, ...optsFor(def) });
    const pilot = autopilot(ownRoute(id, feel));
    let voices: string[] = [];
    const names = new Map<unknown, string>(Object.entries(VOICES).map(([n, v]) => [v, n]));
    const fe = createFeel({ sfx: { voice: (v) => void voices.push(names.get(v) ?? "parts") } });
    fe.reset(p);
    const out: { pose: string; riding: boolean; voices: string[]; s: number }[] = [];
    for (let s = 1; s < 60 * 400 && p.runeAt === null; s++) {
      const keys = pilot(p);
      if (!keys) break;
      voices = [];
      fe.before(p, s);
      fe.react(p, stepPlay(p, keys));
      fe.step(p, s);
      out.push({ s, pose: fe.pose(p, p.riding ? { ...p.body, y: p.body.y + 3 } : p.body, 0).name, riding: p.riding, voices });
    }
    return out;
  }

  test(`the sledge's lean is held: a lean changes only after the slope has been another for ${LEAST_STEPS} steps, with either body`, async () => {
    for (const feel of [CLASSIC, SNAPPY]) {
      const steps = await walk("korketrekkeren", feel);
      const ride = steps.filter((r) => r.riding);
      expect(ride.length, feel.name).toBeGreaterThan(500);
      // Every run of one lean while he rides, but the last (cut by his getting off), lasts LEAST_STEPS steps or more.
      const runs: number[] = [];
      for (let i = 0; i < ride.length; ) {
        let k = i;
        while (k < ride.length && ride[k].pose === ride[i].pose && ride[k].s - ride[i].s === k - i) k++;
        if (k < ride.length) runs.push(k - i);
        i = k;
      }
      expect(runs.length, feel.name).toBeGreaterThan(3);
      expect(runs.filter((n) => n < LEAST_STEPS), feel.name).toEqual([]);
    }
  });

  test("two of Bjørvika's hooks turning at their landings in step ding-dong once, and clunk once: no voice twice on one step of its route", async () => {
    // (Order 74 found it along every route with `tools/hear.ts`: the hooks the only voice asked twice on one step.)
    for (const feel of [CLASSIC, SNAPPY]) {
      const steps = await walk("bjorvika", feel);
      const twice = steps.filter((r) => new Set(r.voices).size < r.voices.length).map((r) => `${r.s}: ${r.voices.join(" ")}`);
      expect(twice, feel.name).toEqual([]);
      expect(steps.filter((r) => r.voices.includes("leave")).length, feel.name).toBeGreaterThan(10);
    }
  }, 20_000);
});

describe("his voice, the talk blips and the interface (order 107, ADR 0089)", () => {

  test("each of his sounds comes in takes that differ in pitch and length, all of his one throat, and all vary", () => {
    for (const k of ["effort", "grunt", "oof", "sigh"] as const) {
      const takes = TAKES[k].map((n) => VOICES[n] as readonly Voice[]);
      expect(takes.length).toBeGreaterThanOrEqual(2);
      const pitch = (v: readonly Voice[]) => (v.find((p) => p[0] === "t") as readonly ["t", OscillatorType, number, ...unknown[]])[2];
      const length = (v: readonly Voice[]) => Math.max(...v.map((p) => (p[0] === "t" ? p[4] + (p[6] ?? 0) : p[3] + (p[5] ?? 0))));
      expect(new Set(takes.map(pitch)).size, k).toBe(takes.length);
      expect(new Set(takes.map(length)).size, k).toBe(takes.length);
      for (const v of takes) {
        // His throat: every tone a sine at a harmonic of one fundamental, the strongest within a sixth of a formant.
        const tones = v.filter((p) => p[0] === "t") as readonly (readonly ["t", OscillatorType, number, number, number, number, number?])[];
        expect(tones.every((p) => p[1] === "sine")).toBe(true);
        for (const [hz] of THROAT) expect(tones.some((p) => Math.abs(p[2] / hz - 1) < 0.17)).toBe(true);
      }
    }
    for (const n of [...HIS_VOICE, ...UNDER]) expect(VARIED.has(n)).toBe(true);
  });

  test("their ranks in the cap: his voice the world's, the blips and the interface the music's, below his own events and a boss's", () => {
    const rank = SFX_OPTS.rank as Map<readonly Voice[], number>;
    for (const n of HIS_VOICE) expect(rank.get(VOICES[n])).toBe(3);
    for (const n of UNDER) expect(rank.get(VOICES[n])).toBe(2);
    for (const n of ["hurt", "stomp", "bossHit", "growl"] as const) expect(rank.get(VOICES[n])).toBeUndefined();
    // None ducks the music: they are under its duck.
    for (const n of [...HIS_VOICE, ...UNDER]) {
      expect((SFX_OPTS.duck as Set<unknown>).has(VOICES[n])).toBe(false);
      expect(((SFX_OPTS as { depth?: Map<unknown, number> }).depth ?? new Map()).has(VOICES[n])).toBe(false);
    }
  });

  test("few: an effort at most once in five seconds, a landing voiced only from a great height, three to five blips a line", () => {
    expect(EFFORT.gap).toBeGreaterThanOrEqual(60);
    expect(EFFORT.held).toBeGreaterThan(4);
    expect(FALL_VOICED).toBeGreaterThan(3 * 16);
    expect(blipsOf("Hi")).toBe(BLIPS.least);
    expect(blipsOf("x".repeat(400))).toBe(BLIPS.most);
    expect([blipTake("Good", 0), blipTake("Oslo", 0)]).toEqual([1, 0]);
  });

  /** A feel whose voices are written down by name, and a step's events with nothing in them but what is asked. */
  const heard = () => {
    const names = new Map<unknown, string>(Object.entries(VOICES).map(([n, v]) => [v, n]));
    const calls: string[] = [];
    const fe = createFeel({ sfx: { voice: (v: readonly Voice[]) => void calls.push(names.get(v) ?? "?"), play: () => undefined } });
    return { fe, calls };
  };
  const blank = (def: LevelDef) => {
    const e = stepPlay(newPlay(def, {}), IDLE);
    return (over: Record<string, unknown> = {}) => ({ ...e, step: { ...e.step, jumped: false, landed: 0 }, ...over }) as ReturnType<typeof stepPlay>;
  };

  test("a lost life sighs and a hurt grunts, in turn through their takes; the classic body the same", async () => {
    const def = await loadLevel("langkaia");
    const ev = blank(def);
    for (const feel of [CLASSIC, SNAPPY]) {
      const { fe, calls } = heard();
      const p = newPlay(def, { feel });
      fe.reset(p);
      for (const over of [{ hurt: true }, { hurt: true }, { hurt: true, lifeLost: true }]) {
        p.t++;
        fe.react(p, ev(over));
      }
      expect(calls.filter((n) => /grunt|sigh/.test(n))).toEqual(["grunt1", "grunt2", "sigh1"]);
    }
  });

  test("an effort on a jump still held after ten steps, not on a hop let go, and not again within five seconds", async () => {
    const def = await loadLevel("langkaia");
    const ev = blank(def);
    const { fe, calls } = heard();
    const p = newPlay(def, {});
    fe.reset(p);
    const jump = (held: boolean) => {
      p.t++;
      fe.react(p, ev({ step: { ...ev().step, jumped: true } }));
      for (let k = 0; k < EFFORT.held; k++) {
        p.t++;
        p.body.vy = -2;
        p.body.cutReady = held;
        fe.react(p, ev());
      }
      p.t += 30;
    };
    const efforts = () => calls.filter((n) => n.startsWith("effort"));
    jump(false);
    expect(efforts()).toEqual([]);
    jump(true);
    jump(true);
    expect(efforts()).toEqual(["effort1"]);
    p.t += EFFORT.gap;
    jump(true);
    expect(efforts()).toEqual(["effort1", "effort2"]);
  });

  test("Loki's lines come with his blips, three to five, and the narrator's hints with none", async () => {
    const def = await loadLevel("encore");
    expect(def.spoken?.who).toBe("loki");
    const ev = blank(def);
    const { fe, calls } = heard();
    const p = newPlay(def, {});
    fe.reset(p);
    const say = (key: string) => {
      const from = calls.length;
      p.t++;
      fe.react(p, ev({ boss: key }));
      for (let k = 0; k < 120; k++) (p.t++, fe.react(p, ev()));
      return calls.slice(from).filter((n) => n.startsWith("blip"));
    };
    for (const key of def.spoken!.keys) {
      const blips = say(key);
      expect(blips.length, key).toBe(blipsOf(def.bossWords![key].en));
      expect(blips.every((n) => n.startsWith("blipLoki"))).toBe(true);
    }
    // Every line he says in his own voice (his face in the talk panel) has them, but the shouts, which his band plays as its tune.
    const { SAID } = await import("../levels/encore");
    expect([...def.spoken!.keys].sort()).toEqual(Object.keys(SAID).filter((k) => !k.startsWith("shout")).sort());
    for (const key of Object.keys(def.bossWords!).filter((k) => !(k in SAID))) expect(say(key), key).toEqual([]);
  });

  test("the interface: a press clicks, keys moving between a card's buttons tick, the pause sounds coming and going, the listening page and the pad none", () => {
    const g = globalThis as unknown as Record<string, unknown>;
    const saved = { document: g.document, MutationObserver: g.MutationObserver, now: performance.now };
    const on = new Map<string, (e: unknown) => void>();
    const card = { hidden: true, classes: new Set<string>(), classList: { contains: (c: string) => card.classes.has(c) } };
    // Every watcher of the card hears its changes (since order 113 a pad's pause watches it too, `alive/padpause.ts`).
    const watchers: (() => void)[] = [];
    const changed = () => watchers.forEach((f) => f());
    let clock = 0;
    g.document = { addEventListener: (k: string, f: (e: unknown) => void) => on.set(k, f), getElementById: (id: string) => (id === "finish" ? card : null) };
    g.MutationObserver = class {
      constructor(f: () => void) {
        watchers.push(f);
      }
      observe() {}
    };
    performance.now = () => (clock += 100);
    try {
      const { calls } = heard();
      const el = (tag: string, quiet = false) => ({ tagName: tag, closest: (q: string) => (q === "button" ? (tag === "BUTTON" ? el(tag, quiet) : null) : quiet ? {} : null) });
      on.get("click")!({ target: el("BUTTON") });
      on.get("click")!({ target: el("CANVAS") });
      on.get("click")!({ target: el("BUTTON", true) });
      on.get("keydown")!({});
      on.get("focusin")!({ target: el("BUTTON"), relatedTarget: el("BUTTON") });
      on.get("focusin")!({ target: el("BUTTON"), relatedTarget: null });
      on.get("pointerdown")!({});
      on.get("focusin")!({ target: el("BUTTON"), relatedTarget: el("BUTTON") });
      card.hidden = false;
      card.classes.add("paused");
      changed();
      changed();
      card.hidden = true;
      changed();
      expect(calls).toEqual(["press", "move", "press", "press"]);
    } finally {
      Object.assign(g, { document: saved.document, MutationObserver: saved.MutationObserver });
      performance.now = saved.now;
    }
  });
});
