import { afterEach, describe, expect, test } from "bun:test";
import { ctx, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, LAMP, ROLES } from "@larshansen/pixelkit/palette";
import type { Enemy, Shot } from "../game/enemies";
import type { Play } from "../game/play";
import { noPage } from "../render/sprite";
import { STRUCK_STEPS, shotsOf, struck } from "../render/dusk";
import { DEATH, drawBreak, squashed, struckOf, type Broken, type Shape } from "./death";
import { BLOW99, TURN, clock, noteTurns, parts } from "./parts";
import { ENCORE } from "../levels/encore";
import { SINK99 } from "../levels/gamlebyen";
import type { Loki } from "../game/loki";
import { WHITE } from "@larshansen/pixelkit/palette";
import { createTroll, type Troll } from "../game/troll";
import { createPlough, type Plough } from "../game/plough";
import { NORDMARKA, TROLL_DEF } from "../levels/nordmarka";
import { NABOLAGET, PLOUGH_DEF } from "../levels/nabolaget";
import { GAMLEBYEN } from "../levels/gamlebyen";
import { SERPENT_STEPS, createSerpent, headBox, neckX, serpentBoss, serpentHurts, stepSerpent, type Serpent } from "../game/serpent";
import { ballArt, RULES, SERPENT_DEF } from "../levels/gamlebyen";
import { PLAYER } from "@larshansen/pixelkit/config";
import { AKERSELVA } from "../levels/akerselva";
import { leap, type EnemyDef } from "../game/enemies";
import { glam } from "./glamour";
import type { View } from "../levels/types";
import { FOREST } from "@larshansen/pixelkit/palette";
import * as WINTER from "@larshansen/pixelkit/swatches/winter";
import * as G from "@larshansen/pixelkit/swatches/ruins";

// Order 76: them in motion. A beaten enemy goes out its kind's own way in the hit's two steps, in the calm outline; an enemy turning
// is drawn narrowed for two steps, its old facing then its new; a thrown thing that strikes him is drawn on the hit's steps. Drawing
// only, and nothing new moves with reduced motion (`apps/viking/tools/review/o76/after.md`).

type Rect = { x: number; y: number; w: number; h: number; c: string };
/** What a drawing paints, and the rims it asked `outlined` for (no page: `noPage.outline` is told). */
function drawn(draw: () => void): { rects: Rect[]; rims: string[] } {
  const rects: Rect[] = [];
  const rims: string[] = [];
  const rec = { fillStyle: "", globalAlpha: 1, fillRect: (x: number, y: number, w: number, h: number) => void rects.push({ x, y, w, h, c: rec.fillStyle }) };
  const was = ctx();
  const outline = noPage.outline;
  // With no page (another file's stand-in document put aside for the while), `outlined` hands each shape and its rim to `noPage`.
  const g = globalThis as Record<string, unknown>;
  const doc = g.document;
  delete g.document;
  noPage.outline = (d, rim) => (rims.push(rim), d());
  target(rec as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    target(was);
    noPage.outline = outline;
    if (doc !== undefined) g.document = doc;
  }
  return { rects, rims };
}
const extent = (rs: Rect[]) => ({ x0: Math.min(...rs.map((r) => r.x)), x1: Math.max(...rs.map((r) => r.x + r.w)), y0: Math.min(...rs.map((r) => r.y)), y1: Math.max(...rs.map((r) => r.y + r.h)) });

/** A body 10 wide and 8 tall, its feet at y 100: rows of one colour. */
const BODY: Shape = { r: Array.from({ length: 8 }, (_, i) => [0, 92 + i, 10, 1]).flat(), c: Array(8).fill("#884466") };
const broken = (struck: Broken["struck"]): Broken => ({ glammed: BODY, natural: [BODY, BODY], marks: null, leave: "run", away: 1, struck });

afterEach(() => {
  view.reduced = false;
  BLOW99.on = true;
});

describe("a stomp the kind's own (order 76)", () => {
  test("squashed, its feet where they were: a pixel lower on the step he lands, three fifths of its height on the next, wider", () => {
    const first = extent(drawn(() => drawBreak(broken("body"), 0, false)).rects);
    const next = extent(drawn(() => drawBreak(broken("body"), 1, false)).rects);
    expect([first.y0, first.y1]).toEqual([93, 100]);
    expect([next.y0, next.y1]).toEqual([95, 100]);
    expect(next.x1 - next.x0).toBeGreaterThan(10);
  });

  test("its hit's two steps are in the calm outline (they had none), with reduced motion too", () => {
    for (const age of [0, 1]) expect(drawn(() => drawBreak(broken("body"), age, false)).rims).toEqual([ROLES.calm]);
    expect(drawn(() => drawBreak(broken("body"), 0, true)).rims).toEqual([ROLES.calm]);
    expect(DEATH.fold).toBe(2);
  });

  test("a bird loses five feathers, gone by step 24; a machine is dented, its wheels as they were, its bits gone by step 20; none with reduced motion", () => {
    const loose = (b: Broken, age: number, reduced = false) => drawn(() => drawBreak(b, age, reduced)).rects.filter((r) => r.w * r.h <= 2 && r.y < 92).length;
    expect(loose(broken("bird"), 6)).toBe(5);
    expect(loose(broken("bird"), 24)).toBe(0);
    expect(loose(broken("bird"), 6, true)).toBe(0);
    expect(loose(broken("machine"), 6)).toBe(3);
    expect(loose(broken("machine"), 20)).toBe(0);
    // The dent: its top half pressed down, the middle third deeper; its bottom half as it was.
    const dent = squashed(BODY, 0.6, "machine");
    const rows = (x: number) => dent.r.filter((_, i) => i % 4 === 0).map((_, k) => dent.r.slice(k * 4, k * 4 + 4)).filter(([rx, , w]) => rx <= x && x < rx + w).map(([, y]) => y);
    expect(Math.min(...rows(5))).toBe(Math.min(...rows(0)) + 1);
    expect(Math.max(...rows(0))).toBe(99);
    expect(struckOf("pigeon")).toBe("bird");
    expect(struckOf("scooter")).toBe("machine");
    expect(struckOf("fox")).toBe("body");
  });
});

describe("a turn (order 76)", () => {
  const enemy = (): Enemy => ({ def: { kind: "walker", look: "rat", c: 0, r: 0 }, home: 100, x: 100, y: 100, prevY: 100, dir: 1, w: 10, h: 8, alive: true, beatenAt: null, thrownAt: -999 });
  const width = (e: Enemy) => {
    const { rects } = drawn(() => parts(e, 12, true)(0, -4, 12, 4, "#000000"));
    return extent(rects);
  };
  test("narrowed on the step its facing changes and the next, about its middle; as before from the third, and with reduced motion", () => {
    const e = enemy();
    noteTurns([e], 10);
    clock.t = 11;
    expect(width(e).x1 - width(e).x0).toBe(12);
    e.dir = -1;
    noteTurns([e], 11);
    const at = (t: number) => ((clock.t = t), width(e));
    expect(TURN).toEqual([0.6, 0.6]);
    expect(at(11).x1 - at(11).x0).toBeLessThan(10);
    expect(at(12).x1 - at(12).x0).toBeLessThan(10);
    expect(at(13).x1 - at(13).x0).toBe(12);
    view.reduced = true;
    expect(at(11).x1 - at(11).x0).toBe(12);
  });
  test("a look drawn face on turns in a step, as before", () => {
    const e = { ...enemy(), def: { kind: "flyer" as const, look: "owl", c: 0, r: 0 } };
    noteTurns([e], 10);
    e.dir = -1;
    noteTurns([e], 11);
    clock.t = 11;
    expect(width(e).x1 - width(e).x0).toBe(12);
  });
});

describe("what struck him (order 76)", () => {
  test("is drawn on the hit's step and the two after, then gone", () => {
    const shot: Shot = { x: 10, y: 10, vx: 1, vy: 0, born: 0, by: 0 };
    const p = { t: 50, shots: [] as Shot[] } as unknown as Play;
    struck.s = shot;
    struck.at = 50;
    expect(STRUCK_STEPS).toBe(3);
    const seen = [50, 51, 52, 53].map((t) => ((p.t = t), shotsOf(p).length));
    struck.s = null;
    expect(seen).toEqual([1, 1, 1, 0]);
  });
});

describe("the bosses' loose ends (order 95)", () => {
  const at = (t: number) => ({ t, sky: { phase: "day" } }) as unknown as View;
  test("the troll's club turns to stone with it and stays in its hand (#162): the step it is stone, as much club, all of it stone", () => {
    const club = new Set<string>([FOREST.club]);
    const stone = (t: Troll) => drawn(() => NORDMARKA.art.troll!(t, at(1080))).rects;
    const t = Object.assign(createTroll(TROLL_DEF), { phase: "hit" as const, x: 3400, dir: 1 as const, hits: TROLL_DEF.dawn.length, since: 1000 });
    // The last hit of the dawn, a step before it is stone; and the next step, stone.
    const hit = drawn(() => NORDMARKA.art.troll!(t, at(1079))).rects;
    const end = stone(Object.assign(t, { phase: "stone" as const, since: 1080 }));
    // Where its club hangs at its front (right of its middle, from 12 px over the floor down): the same pixels, in the stone's tones.
    const fl = TROLL_DEF.floor;
    const where = (r: Rect) => r.x >= t.x + 9 && r.x < t.x + 18 && r.y >= fl - 12 && r.y < fl + 4;
    const area = (rs: Rect[]) => rs.filter(where).reduce((a, r) => a + r.w * r.h, 0);
    expect(area(end)).toBeGreaterThanOrEqual(area(hit) * 0.8);
    expect(hit.filter(where).some((r) => club.has(r.c))).toBe(false);
    expect(end.filter(where).some((r) => club.has(r.c))).toBe(false);
    // Earlier in the fight its club is wood.
    const walking = drawn(() => NORDMARKA.art.troll!(Object.assign(createTroll(TROLL_DEF), { phase: "walk" as const, x: 3400, dir: 1 as const, hits: 1 }), at(500))).rects;
    expect(walking.some((r) => club.has(r.c))).toBe(true);
  });

  test("the beaten serpent's gold bursts from its head, where it lay (#161): within its head's box, not its top 60 px over it", () => {
    const boss = serpentBoss(SERPENT_DEF);
    const s = Object.assign(boss.create(), { phase: "beaten" as const, at: 1 });
    const end = boss.end!(s);
    const h = headBox(s);
    expect(end.x).toBeGreaterThanOrEqual(h.x);
    expect(end.x).toBeLessThanOrEqual(h.x + h.w);
    expect(end.y).toBeGreaterThanOrEqual(h.y);
    expect(end.y).toBeLessThanOrEqual(h.y + h.h);
    expect(boss.top(s).y + 6).toBeLessThan(h.y - 30);
  });

  test(`its spit is drawn where it struck him on the step it struck and the ${STRUCK_STEPS - 1} after, as anything else thrown (#163)`, () => {
    const s = createSerpent(SERPENT_DEF);
    // Him standing on the quay where the ball meets him.
    const him = { x: 396 - PLAYER.w / 2, y: SERPENT_DEF.floor - PLAYER.h, vx: 0, vy: 0, facing: 1, onGround: true } as never as Parameters<typeof serpentHurts>[2];
    Object.assign(s, { phase: "spit", since: 0, ball: { x: 400, y: SERPENT_DEF.floor - 7, vx: -2, back: false } });
    const balls: number[] = [];
    for (let t = 100; t < 106; t++) {
      if (t > 100) stepSerpent(s, t, him as never);
      if (t === 100) expect(serpentHurts(s, t, him as never)).not.toBeNull();
      // The level's rules note it on the step it bursts; drawn or not, every step.
      RULES.after?.({ boss: { state: s }, t } as never);
      balls.push(drawn(() => ballArt(s, t)).rims.length);
    }
    expect(balls).toEqual([1, 1, 1, 0, 0, 0]);
  });
});

describe("the bosses' own turns (order 77)", () => {
  const at = (t: number) => ({ t, sky: { phase: "day" } }) as unknown as View;
  /** Drawn at step t: its rectangles' keys (to compare two drawings) and where a colour is, left and right of its middle. */
  const look = (draw: (v: View) => void, t: number) => {
    const { rects } = drawn(() => draw(at(t)));
    return { keys: rects.map((r) => `${r.x},${r.y},${r.w},${r.h},${r.c}`).sort().join(";"), rects };
  };
  const side = (rects: Rect[], c: string, mid: number) => {
    const xs = rects.filter((r) => r.c === c).map((r) => r.x + r.w / 2 - mid);
    return xs.length ? Math.sign(xs.reduce((a, b) => a + b, 0)) : 0;
  };
  const troll = (): Troll => Object.assign(createTroll(TROLL_DEF), { phase: "walk" as const, x: 3400, dir: -1 as const, hits: 1 });
  const plough = (): Plough => Object.assign(createPlough(PLOUGH_DEF), { phase: "drive" as const, x: 3000, dir: -1 as const, hits: 1 });
  const drawTroll = (t: Troll) => (v: View) => NORDMARKA.art.troll!(t, v);
  const drawPlough = (p: Plough) => (v: View) => NABOLAGET.art.boss!(p, v);

  for (const [name, make, draw, lead, follow] of [
    ["the troll: its head leads (its nose), its body follows (its club)", troll, drawTroll, FOREST.trollNose, FOREST.club],
    ["the plough: its blade leads, its cab follows (its glass)", plough, drawPlough, WINTER.blade, WINTER.cab]
  ] as const) {
    test(`${name}; as before but on the turn's two steps, and in a step with reduced motion`, () => {
      const it = (make as () => Troll & Plough)();
      const paint = (draw as (b: Troll & Plough) => (v: View) => void)(it);
      noteTurns([], 100, it);
      const before = look(paint, 100);
      it.dir = 1;
      noteTurns([], 101, it);
      const [a, b, c] = [101, 102, 103].map((t) => look(paint, t));
      // A mirror of it that never turned is what it is from the third step.
      const still = (make as () => Troll & Plough)();
      still.dir = 1;
      expect(c.keys).toBe(look((draw as (b: Troll & Plough) => (v: View) => void)(still), 103).keys);
      expect(a.keys).not.toBe(c.keys);
      expect(b.keys).not.toBe(c.keys);
      expect(before.keys).not.toBe(a.keys);
      const mid = Math.round(it.x);
      // On the first step what leads already faces the new way (right of its middle) and what follows the old (left); on the second both the new.
      expect([side(a.rects, lead, mid), side(a.rects, follow, mid)]).toEqual(name.startsWith("the troll") ? [1, -1] : [-1, 1]);
      expect(side(b.rects, lead, mid)).toBe(1);
      view.reduced = true;
      expect(look(paint, 101).keys).toBe(look(paint, 103).keys);
    });
  }
});

describe("the serpent, hit and beaten (order 77)", () => {
  const at = (t: number) => ({ t, sky: { phase: "day" } }) as unknown as View;
  const serpent = (o: Partial<Serpent>): Serpent => Object.assign(GAMLEBYEN.boss!.create() as Serpent, { dir: -1, hits: 3, ...o });
  const look = (s: Serpent, t: number) => drawn(() => GAMLEBYEN.art.boss!(s, at(t)));
  const keys = (d: { rects: Rect[] }) => d.rects.map((r) => `${r.x},${r.y},${r.w},${r.h},${r.c}`).join(";");

  test("its tail along the quay is drawn over its neck (it struck him from behind it, unseen); its fin in the water under it, as before", () => {
    const s = serpent({ phase: "lash", since: 0, hits: 1 });
    s.tail = { x: neckX(s) - 6, dir: -1, at: 0, hit: false, said: false };
    expect(look(s, SERPENT_STEPS.tailWarn + 1).rims).toEqual([ROLES.calm, ENEMY.warning]);
    expect(look(s, 1).rims).toEqual([ROLES.calm]);
  });

  test("beaten, it sinks as its words say: as it reeled on the step, lower and back after, gone in its dive's steps, foam until 60; gone in a step with reduced motion (order 99: with `?debug&blow=0`)", () => {
    BLOW99.on = false;
    const reel = look(serpent({ phase: "reel", since: 0 }), 40);
    const sunk = (age: number) => look(serpent({ phase: "beaten", since: 1000 }), 1000 + age);
    expect(keys(sunk(0))).toBe(keys(reel));
    const top = (age: number) => extent(sunk(age).rects.filter((r) => r.c !== G.foam)).y0;
    expect(top(20)).toBeGreaterThan(top(0));
    expect(sunk(20).rims).toEqual([ROLES.calm]);
    expect(sunk(SERPENT_STEPS.dive).rims).toEqual([]);
    expect(sunk(SERPENT_STEPS.dive).rects.length).toBeGreaterThan(0);
    expect(sunk(60).rects).toEqual([]);
    view.reduced = true;
    expect(sunk(0).rects).toEqual([]);
  });
});

describe("the salmon's stomp (order 77)", () => {
  test("its dive goes under its water: nothing of it drawn at or below the water's top; with no water, as before", () => {
    const dive = (under?: number) => ({ ...broken("body"), leave: "dive" as const, under });
    const low = (b: Broken, age: number) => {
      const { rects } = drawn(() => drawBreak(b, age, false));
      return rects.length ? extent(rects).y1 : null;
    };
    expect(low(dive(96), 6)).toBe(96);
    expect(low(dive(96), 30)).toBeNull();
    expect(low(dive(), 30)).toBeGreaterThan(100);
    expect(low(dive(96), 0)).toBe(100);
  });

  test("order 115 (#164): its outline is cut at the water's top too, as the page draws it (a rim two pixels round): nothing of it under", () => {
    const dive = (under?: number) => ({ ...broken("body"), leave: "dive" as const, under });
    // The page's outline stood in for: the shape, then a rim two pixels round it; a context that honours a clip's rectangle.
    const lowest = (b: Broken, age: number) => {
      const rects: Rect[] = [];
      let floor = Infinity;
      let asked = Infinity;
      const kept: number[] = [];
      const rec = {
        fillStyle: "",
        globalAlpha: 1,
        fillRect: (x: number, y: number, w: number, h: number) => void (Math.min(h, floor - y) > 0 && rects.push({ x, y, w, h: Math.min(h, floor - y), c: rec.fillStyle })),
        save: () => void kept.push(floor),
        restore: () => void (floor = kept.pop()!),
        beginPath: () => undefined,
        rect: (_x: number, y: number, _w: number, h: number) => void (asked = y + h),
        clip: () => void (floor = Math.min(floor, asked))
      };
      const was = ctx();
      const outline = noPage.outline;
      const g = globalThis as Record<string, unknown>;
      const doc = g.document;
      const camY = view.camY;
      delete g.document;
      view.camY = 0;
      noPage.outline = (d) => {
        const n = rects.length;
        d();
        if (rects.length === n) return;
        const e = extent(rects.slice(n));
        rec.fillRect(e.x0 - 2, e.y0 - 2, e.x1 - e.x0 + 4, e.y1 - e.y0 + 4);
      };
      target(rec as unknown as CanvasRenderingContext2D);
      try {
        drawBreak(b, age, false);
      } finally {
        target(was);
        noPage.outline = outline;
        view.camY = camY;
        if (doc !== undefined) g.document = doc;
      }
      return rects.length ? extent(rects).y1 : null;
    };
    // Going under (from the hit's two steps on): nothing at or below the water's top, its rim neither; with no water, as before.
    expect(lowest(dive(96), 6)).not.toBeNull();
    for (const age of [DEATH.fold, 6, 10, 14]) expect(lowest(dive(96), age) ?? 0).toBeLessThanOrEqual(96);
    expect(lowest(dive(), 6)!).toBeGreaterThan(96);
  });

  test("stomped, its natural self is drawn nose down (it went back tail first); alive, as before", () => {
    const def: EnemyDef = { kind: "jumper", look: "salmon", c: 5, r: 11, rise: 56, period: 283 };
    const e: Enemy = { def, home: 88, x: 88, y: 0, prevY: 0, dir: 1, w: 10, h: 12, alive: true, beatenAt: null, thrownAt: -999 };
    const t = 10;
    e.y = (def.r + 1) * 16 - leap(e, t).up;
    const nose = () => {
      const pale = drawn(() => AKERSELVA.art.enemy!(e, { t, sky: { phase: "day" } } as unknown as View)).rects.filter((r) => r.c === ENEMY.pale);
      return pale.reduce((a, r) => a + r.y, 0) / pale.length - (e.y - e.h / 2);
    };
    glam.mode = "bare";
    try {
      expect(nose()).toBeLessThan(0);
      e.beatenAt = 5;
      expect(nose()).toBeGreaterThan(0);
    } finally {
      glam.mode = "glam";
    }
  });
});


describe("the blow that lands (order 99)", () => {
  const at = (t: number) => ({ t, sky: { phase: "day" }, him: { x: 0, y: 0 } }) as unknown as View;
  const keys = (d: { rects: Rect[] }) => d.rects.map((r) => `${r.x},${r.y},${r.w},${r.h},${r.c}`).sort().join(";");
  type Boss = { name: string; make: (o: object) => unknown; draw: (b: unknown, v: View) => void; blow: object };
  const BOSSES: Boss[] = [
    { name: "the troll", make: (o) => Object.assign(createTroll(TROLL_DEF), { x: 3400, dir: -1 }, o), draw: (b, v) => NORDMARKA.art.troll!(b as Troll, v), blow: { phase: "hit", hits: 1 } },
    { name: "the plough", make: (o) => Object.assign(createPlough(PLOUGH_DEF), { x: 3000, dir: -1 }, o), draw: (b, v) => NABOLAGET.art.boss!(b, v), blow: { phase: "hit", hits: 1 } },
    { name: "the serpent", make: (o) => Object.assign(GAMLEBYEN.boss!.create() as Serpent, { dir: -1 }, o), draw: (b, v) => GAMLEBYEN.art.boss!(b, v), blow: { phase: "reel", hits: 1 } },
    { name: "Loki", make: (o) => Object.assign(ENCORE.boss!.create() as Loki, { dir: -1 }, o), draw: (b, v) => ENCORE.art.boss!(b, v), blow: { phase: "reel", hits: 1 } }
  ];
  /** It `age` steps into a phase begun at step 1000. */
  const look = (b: Boss, o: object, age: number) => drawn(() => b.draw(b.make({ since: 1000, ...o }), at(1000 + age)));
  const distinct = (b: Boss, o: object, ages: number[]) => new Set(ages.map((a) => keys(look(b, o, a)))).size;
  const whites = (d: { rects: Rect[] }) => d.rects.filter((r) => r.c === WHITE).length;

  for (const b of BOSSES) {
    test(`${b.name}: a hit reaction of its own (struck, recoil, stagger, then itself), its flash no white; the switch off, as before`, () => {
      expect(distinct(b, b.blow, [0, 4, 12, 45])).toBeGreaterThanOrEqual(3);
      expect(whites(look(b, b.blow, 0))).toBeLessThanOrEqual(whites(look(b, b.blow, 45)));
      // Itself again after the beat (Loki once the piece of his glamour that flew off has gone).
      const [p, q] = b.name === "Loki" ? [72, 79] : b.name === "the troll" ? [45, 70] : [45, 49];
      expect(keys(look(b, b.blow, p))).toBe(keys(look(b, b.blow, q)));
    });
    test(`${b.name}: with motion its body swings over the recoil's steps; with reduced motion it holds still and keeps its flash`, () => {
      expect(distinct(b, b.blow, [4, 5, 6, 7])).toBeGreaterThan(1);
      view.reduced = true;
      expect(distinct(b, b.blow, [4, 5, 6, 7])).toBe(1);
      expect(keys(look(b, b.blow, 0))).not.toBe(keys(look(b, b.blow, 4)));
    });
  }

  test("outside a blow and an end, each boss is drawn as order 98 drew it (its fight's other phases, the switch on and off)", () => {
    const PHASES: Record<string, string[]> = {
      "the troll": ["asleep", "waking", "walk", "windup", "stuck", "retreat"],
      "the plough": ["parked", "waking", "drive", "windup", "charge", "stuck", "turn", "retreat", "rest"],
      "the serpent": ["asleep", "ring", "rise", "rear", "spit", "watch", "duck", "dazed", "lash", "dive", "rest"],
      Loki: ["asleep", "waking", "strut", "club", "slam", "rev", "charge", "ring", "bite", "pose", "leave"]
    };
    for (const b of BOSSES)
      for (const phase of PHASES[b.name])
        for (const age of [0, 7, 30, 61]) {
          BLOW99.on = true;
          const on = keys(look(b, { phase, hits: 1 }, age));
          BLOW99.on = false;
          expect([b.name, phase, age, on]).toEqual([b.name, phase, age, keys(look(b, { phase, hits: 1 }, age))]);
        }
    BLOW99.on = true;
  });

  test("the plough in its fight has its lights as order 98 drew them: its stripe, its stage lights, its headlights, its beacons on their beat", () => {
    const plough = BOSSES[1];
    for (const phase of ["drive", "windup", "stuck", "retreat"]) {
      const frames = [0, 6, 12, 18, 24, 30].map((a) => look(plough, { phase, hits: 1 }, a).rects);
      const has = (c: string) => frames.some((rs) => rs.some((r) => r.c === c));
      for (const c of [ENEMY.hotPink, ENEMY.lime, ENEMY.magenta, LAMP]) expect([phase, c, has(c)]).toEqual([phase, c, true]);
      expect([phase, has(WINTER.beacon) || has(ROLES.now)]).toEqual([phase, true]);
    }
  });

  test("each boss's end: six or more frames of its own, then it settles as it always ended", () => {
    const [troll, plough, serpent, loki] = BOSSES;
    expect(distinct(troll, { phase: "hit", hits: 3 }, [0, 6, 12, 20, 30, 42, 52, 60, 66, 76])).toBeGreaterThanOrEqual(6);
    expect(keys(look(troll, { phase: "stone", hits: 3 }, 0))).toBe(keys(look(troll, { phase: "stone", hits: 3 }, 400)));
    expect(distinct(plough, { phase: "beaten", hits: 3 }, [0, 8, 14, 20, 30, 38, 48, 60, 68, 74])).toBeGreaterThanOrEqual(6);
    expect(keys(look(plough, { phase: "beaten", hits: 3 }, 74))).toBe(keys(look(plough, { phase: "beaten", hits: 3 }, 400)));
    expect(distinct(serpent, { phase: "beaten", hits: 3 }, Object.values(SINK99).map((a) => a + 1))).toBeGreaterThanOrEqual(6);
    expect(look(serpent, { phase: "beaten", hits: 3 }, SINK99.still).rects).toEqual([]);
    expect(distinct(loki, { phase: "plain", hits: 3 }, [0, 20, 40, 90, 105, 130])).toBeGreaterThanOrEqual(6);
    // The switch off: the troll all stone on its last blow's first step, the plough dark at once, as order 98 left them.
    BLOW99.on = false;
    expect(keys(look(troll, { phase: "hit", hits: 3 }, 1))).toBe(keys(look(troll, { phase: "hit", hits: 3 }, 66)));
    expect(keys(look(plough, { phase: "beaten", hits: 3 }, 0))).toBe(keys(look(plough, { phase: "beaten", hits: 3 }, 400)));
  });
});
