import { describe, expect, test } from "bun:test";
import { CLASSIC, PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { target, view } from "@larshansen/pixelkit/paint";
import { placeBody } from "@larshansen/pixelkit/physics";
import { ICE } from "@larshansen/pixelkit/surface";
import { ALL_FRAMES, BREATH_AFTER, GOLD_POMPOM, HIM, HIM_INK, LAND, LEAN_STRIDE, LEAST_STEPS, MARGIN, MOTION, MOTION94, MOTION_FRAMES, SHEET, STRIDE, belt, dressed, motionFrame, outOfWalls, pompomInk, quilled, stirsAt, strideFrame, worn, type Motion } from "./him";
import { dressed as kitDressed } from "@larshansen/pixelkit/him";
import { shadowOn } from "./shadows";
import { pixels, type Frame } from "./frames";
import { createFeel, strideSteps } from "../render/feel";
import { newPlay, stepPlay, type Play, type PlayIntent } from "../game/play";
import { SHIELD_RULES, drawShieldOn, shieldDrawn } from "../game/shield";
import type { LevelDef } from "../levels/types";

// Order 73: him in motion. His frames for the states the kit's sheet had none for (a lean into the snappy body's run, a skid, a stretch
// going up, the fall with arms and cape up, the feather's jump, a landing at a run that never holds his feet, the dash low and long, a
// crouch on the inrun), and when each shows, held with both bodies on a made-up level through the real rules and feel's real answers,
// as the page draws him (`feel.pose`). `apps/viking/tools/review/o73/` has the strips and the numbers.

const IDLE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const I = (o: Partial<PlayIntent>): PlayIntent => ({ ...IDLE, ...o });

// A floor at row 14 across 240 columns; a step two tiles high (cols 60 to 69) to run off; a tower six tiles high (cols 100 to 104);
// ice from col 200.
const ROWS = Array.from({ length: 16 }, (_, r) =>
  Array.from({ length: 240 }, (_, c) => (r >= 14 || (r >= 12 && c >= 60 && c < 70) || (r >= 8 && c >= 100 && c < 105) ? "#" : r === 13 && c === 10 ? "S" : ".")).join("")
);
const FLAT: LevelDef = {
  id: "test",
  rune: 0,
  name: "Test",
  landmark: { nb: "", en: "" },
  place: { nb: "", en: "" },
  sky: "day",
  map: ROWS,
  legend: { solid: "#", oneWay: "_", water: "~" },
  ramps: [],
  carriers: [],
  timed: [],
  cannons: [],
  signs: [],
  doors: [],
  surfaceAt: (x: number) => (x >= 200 * TILE ? ICE : null),
  art: { back() {}, ground: () => ({ top: "", dot: "", fill: "" }), ledges: {} }
} as unknown as LevelDef;

interface Step {
  f: Frame;
  x: number;
  y: number;
  vx: number;
  vy: number;
  g: boolean;
}
/** Steps a play with feel's answers attached as the page attaches them, and the frame the page would draw after each step. */
function steps(p: Play, n: number, keys: (i: number, p: Play) => PlayIntent): Step[] {
  const feel = createFeel({ sfx: { voice: () => undefined } });
  feel.reset(p);
  const state = { walk: 0, stride: 0 };
  const out: Step[] = [];
  for (let i = 0; i < n; i++) {
    feel.before(p, i + 1);
    const ev = stepPlay(p, keys(i, p));
    strideSteps(state, p.body, { play: () => undefined });
    feel.react(p, ev);
    feel.step(p, i + 1);
    out.push({ f: feel.pose(p, p.body, state.walk), x: p.body.x, y: p.body.y, vx: p.body.vx, vy: p.body.vy, g: p.body.onGround });
  }
  return out;
}
const on = (feel: Feel, x: number, bottom = 14 * TILE, o: Record<string, unknown> = {}) => {
  const p = newPlay(FLAT, { feel, shield: SHIELD_RULES, ...o });
  placeBody(p.body, x, bottom);
  return p;
};
const BODIES = [CLASSIC, SNAPPY];
const isRun = (f: Frame) => HIM.run.includes(f) || MOTION.lean.includes(f) || MOTION.lean4.includes(f);
const isDip = (f: Frame) => [MOTION.dip, MOTION.dipDeep, MOTION.leanDip, MOTION.leanDipDeep].some((t) => t.includes(f));
const STANDS = [HIM.stand, HIM.breath, HIM.blink, HIM.breathBlink];
/** Order 94's drawing off (`?debug&motion=0`) for one call. */
const withOld = <T>(f: () => T): T => {
  MOTION94.on = false;
  try {
    return f();
  } finally {
    MOTION94.on = true;
  }
};
/** The middle of his near (or far) boot on the ground's row in a frame, or null with it off the ground. */
const foot = (f: Frame, near: boolean) => {
  const xs: number[] = [];
  pixels(f, 1, PLAYER.w, (c, r, colour) => {
    if (r === PLAYER.h - 1 && (near ? colour === HIM_INK.K || colour === HIM_INK.L : colour === HIM_INK.k)) xs.push(c);
  });
  return xs.length ? (Math.min(...xs) + Math.max(...xs)) / 2 : null;
};
const withReduced = <T>(f: () => T): T => {
  const was = view.reduced;
  view.reduced = true;
  try {
    return f();
  } finally {
    view.reduced = was;
  }
};

describe("his frames in motion (order 73)", () => {
  test(`every frame stays in the room the page keeps round his box (${MARGIN} pixels), in his colours, his feet on the ground where he stands`, () => {
    const out: string[] = [];
    for (const f of MOTION_FRAMES) if (f.x0 < -MARGIN || f.y0 < -MARGIN || f.x1 > PLAYER.w + MARGIN || f.y1 > PLAYER.h + MARGIN) out.push(`${f.name}: ${f.x0},${f.y0} to ${f.x1},${f.y1}`);
    expect(out).toEqual([]);
    const colours = new Set(Object.values(HIM_INK));
    for (const f of MOTION_FRAMES) for (const c of f.ink) expect(colours.has(c)).toBe(true);
    for (const f of [...MOTION.lean, ...MOTION.lean4, ...MOTION.leanDip, ...MOTION.leanDipDeep, MOTION.turn, MOTION.skid, MOTION.skidBack, ...MOTION.dip, ...MOTION.dipDeep, MOTION.dashLow, MOTION.crouch]) expect(f.y1).toBe(PLAYER.h);
  });

  test(`order 73's lean (the run of four, kept for ?debug&motion=0) leans on the kit's own legs: a planted foot goes back ${STRIDE} pixels a frame, as in the classic run`, () => {
    for (const near of [true, false])
      for (let k = 0; k < 4; k++) {
        expect(foot(MOTION.lean4[k], near)).toBe(foot(HIM.run[k], near));
        expect(foot(MOTION.dip[k], near)).toBe(foot(HIM.run[k], near));
      }
    // The frame turns over every STRIDE pixels he walks himself, from the stride he sets off in.
    expect([0, 2.9, 3, 5.9, 6, 9, 12].map(strideFrame)).toEqual([0, 0, 1, 1, 2, 3, 0]);
  });

  test("from rest his first step is a running pose, a stride: the snappy body leans from it, the classic body runs as it did", () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 12, (i) => (i < 2 ? IDLE : I({ right: true })));
      expect(s[2].f).toBe(feel === SNAPPY ? MOTION.lean[0] : HIM.run[0]);
      if (feel === SNAPPY) expect(withOld(() => steps(on(feel, 20 * TILE + 5), 12, (i) => (i < 2 ? IDLE : I({ right: true }))))[2].f).toBe(MOTION.lean4[0]);
      expect(s.slice(2).every((x) => (feel === SNAPPY ? MOTION.lean : HIM.run).includes(x.f))).toBe(true);
    }
  });

  test(`a stop at a run: his stride on the step he slows, a skid from the next, ${LEAST_STEPS} steps or more, no legs running; then he stands. A tap is no stop`, () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 50, (i) => (i < 24 ? I({ right: true }) : IDLE));
      // The classic body's both feet down; the snappy body's eight hold the frame he was in (order 94: 0.6 px, his feet stay).
      expect(s[24].f).toBe(feel === SNAPPY ? s[23].f : HIM.run[0]);
      expect(s[25].f).toBe(MOTION.skid);
      let n = 0;
      while (s[25 + n].f === MOTION.skid) n++;
      expect(n).toBeGreaterThanOrEqual(LEAST_STEPS);
      for (let i = 25; i < s.length; i++) expect(isRun(s[i].f)).toBe(false);
      expect(STANDS).toContain(s[25 + n].f);
      // The key let go for one step and pressed again: no skid, his run goes on.
      const tap = steps(on(feel, 20 * TILE + 5), 40, (i) => (i === 24 ? IDLE : I({ right: true })));
      expect(tap.some((x) => x.f === MOTION.skid)).toBe(false);
    }
  });

  test(`a turn at a run skids from the step he turns until he goes the new way (${LEAST_STEPS} steps at least): no legs running backwards, no standing in the middle`, () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 60, (i) => (i < 24 ? I({ right: true }) : I({ left: true })));
      expect(s[24].f).toBe(MOTION.skidBack);
      for (let i = 24; i < 60; i++) {
        if (isRun(s[i].f)) expect(s[i].vx).toBeLessThan(0);
        expect([...STANDS, MOTION.turn]).not.toContain(s[i].f);
      }
      expect(s.slice(24, 24 + LEAST_STEPS).every((x) => x.f === MOTION.skidBack)).toBe(true);
    }
  });

  test("the jump: the take-off (order 94), stretched going up, the kit's rise and top, then falling arms and cape up, each pose at the same heights with either body", () => {
    const heights = BODIES.map((feel) => {
      const s = steps(on(feel, 20 * TILE + 5), 80, (i) => (i < 16 ? I({ right: true }) : I({ right: true, jumpPressed: i === 16, jumpHeld: true })));
      const air = s.filter((x) => !x.g);
      const ground = 14 * TILE - PLAYER.h;
      const where = (f: Frame) => air.filter((x) => x.f === f).map((x) => ground - x.y);
      // The step before the press is his run's: no pose before the press is taken.
      expect(isRun(s[15].f)).toBe(true);
      return { stretch: where(MOTION.stretch), rise: where(HIM.rise), top: where(HIM.apex), fall: where(MOTION.fallUp), order: [...new Set(air.map((x) => x.f))], last: air.at(-1)! };
    });
    for (const h of heights) expect(h.order).toEqual([MOTION.takeoff, MOTION.stretch, HIM.rise, HIM.apex, MOTION.fallUp]);
    // Where each pose begins and ends, in pixels over the ground: the same with both bodies, to two pixels. The fall ends on the ground
    // with both: its lowest is his last step in the air, somewhere within that step's fall of the ground (order 89: the hang at the top
    // of the snappy body's jump moved its steps, so that one came down 1.2 px over the ground where the classic body's comes 4.7 px over).
    const [c, s] = heights;
    for (const k of ["stretch", "rise", "top", "fall"] as const) {
      if (k !== "fall") expect(Math.abs(Math.min(...c[k]) - Math.min(...s[k]))).toBeLessThanOrEqual(2.5);
      expect(Math.abs(Math.max(...c[k]) - Math.max(...s[k]))).toBeLessThanOrEqual(2.5);
    }
    for (const h of [c, s]) expect(Math.min(...h.fall)).toBeLessThan(h.last.vy);
  });

  test("the short hop shows no landing; a fall off an edge has no top of a jump, and lands", () => {
    for (const feel of BODIES) {
      const hop = steps(on(feel, 20 * TILE + 5), 46, (i) => (i < 16 ? I({ right: true }) : I({ right: true, jumpPressed: i === 16, jumpHeld: i === 16 })));
      expect(hop.some((x) => x.f === HIM.land || x.f === HIM.landDeep || isDip(x.f))).toBe(false);
      expect(hop.filter((x) => x.f === MOTION.stretch).length).toBeGreaterThanOrEqual(LEAST_STEPS);
      const edge = steps(on(feel, 66 * TILE, 12 * TILE), 60, () => I({ right: true }));
      expect(edge.some((x) => !x.g && x.f === HIM.apex)).toBe(false);
      expect(edge.some((x) => !x.g && x.f === MOTION.fallUp)).toBe(true);
    }
  });

  test(`a landing at a run never holds his feet: a dip on the run's own legs, over in ${LAND.least}+ px drops only, within a tile`, () => {
    for (const feel of BODIES)
      for (const [x, bottom] of [
        [20 * TILE + 5, 14 * TILE],
        [101 * TILE, 8 * TILE]
      ]) {
        const s = steps(on(feel, x, bottom), 120, (i) => I({ right: true, jumpPressed: bottom === 14 * TILE && i === 16, jumpHeld: true }));
        const land = s.findIndex((x, i) => i > 0 && x.g && !s[i - 1].g);
        expect(land).toBeGreaterThan(0);
        // Every frame he is drawn in on the ground after it is a run's or a dip's: his legs go by the ground he covers.
        for (let i = land; i < s.length; i++) expect(isRun(s[i].f) || isDip(s[i].f)).toBe(true);
        let n = 0;
        while (isDip(s[land + n].f)) n++;
        expect(n).toBeGreaterThan(0);
        expect(s[land + n].x - s[land].x).toBeLessThan(TILE);
      }
  });

  test("the dash is low and long on every step of it, on the ground and in the air, and leaves no landing behind it on flat ground", () => {
    for (const feel of BODIES) {
      const ground = steps(on(feel, 20 * TILE + 5, 14 * TILE, { pole: true }), 40, (i) => I({ right: true, dash: i === 12 }));
      const dashing = ground.filter((x) => x.f === MOTION.dashLow).length;
      expect(dashing).toBeGreaterThanOrEqual(feel.dash.steps);
      expect(ground.some((x) => x.f === HIM.land || x.f === HIM.landDeep || isDip(x.f) || x.f === HIM.apex)).toBe(false);
      const air = steps(on(feel, 20 * TILE + 5, 14 * TILE, { pole: true }), 70, (i) => I({ right: true, jumpPressed: i === 10, jumpHeld: i >= 10 && i < 40, dash: i === 18 }));
      expect(air.filter((x) => !x.g && x.f === MOTION.dashLow).length).toBeGreaterThanOrEqual(Math.floor(feel.dash.steps));
    }
  });

  test("the feather's jump has its own pose, arms spread, as it rises", () => {
    for (const feel of BODIES) {
      let second = -1;
      const s = steps(on(feel, 20 * TILE + 5, 14 * TILE, { feather: true }), 100, (i, p) => {
        if (i === 16) return I({ right: true, jumpPressed: true, jumpHeld: true });
        if (i > 16 && second < 0 && p.body.vy >= 0) return (second = i), I({ right: true, jumpPressed: true, jumpHeld: true });
        return I({ right: true, jumpHeld: i >= 16 });
      });
      expect(s[second].f).toBe(MOTION.feather);
      expect(s.filter((x) => x.f === MOTION.feather).length).toBeGreaterThanOrEqual(LEAST_STEPS);
    }
  });

  test("on ice a stop at a run is a slide on his heels until he stands, with either body", () => {
    for (const feel of BODIES) {
      let on_ = -1;
      const s = steps(on(feel, 196 * TILE), 160, (i, p) => {
        if (on_ < 0 && p.body.x > 200 * TILE + 8) on_ = i;
        return on_ < 0 || i < on_ + 4 ? I({ right: true }) : IDLE;
      });
      const slid = s.filter((x, i) => i > on_ + 4 && x.g && Math.abs(x.vx) > 0.2);
      expect(slid.length).toBeGreaterThan(0);
      expect(slid.every((x) => x.f === MOTION.skid)).toBe(true);
    }
  });

  test("with reduced motion every pose stays (the skid, the lean, the dash, the fall), but no stretch going up and no squash or dip landing", () =>
    withReduced(() => {
      for (const feel of BODIES) {
        const s = steps(on(feel, 20 * TILE + 5), 120, (i) => (i < 16 ? I({ right: true }) : i < 60 ? I({ right: true, jumpPressed: i === 16, jumpHeld: true }) : IDLE));
        expect(s.some((x) => x.f === MOTION.stretch || x.f === MOTION.takeoff || isDip(x.f) || x.f === HIM.land || x.f === HIM.landDeep)).toBe(false);
        expect(s.some((x) => x.f === MOTION.fallUp)).toBe(true);
        expect(s.some((x) => x.f === MOTION.skid)).toBe(true);
        if (feel === SNAPPY) expect(s.some((x) => MOTION.lean.includes(x.f))).toBe(true);
      }
    }));

  test("no state draws him in more than 12 rectangles more than before order 73 (by day, after dusk with his rim, blinking pale)", () => {
    const cost = (f: Frame) => {
      const at = new Set<number>();
      pixels(f, 1, PLAYER.w, (c, r) => at.add((r + 8) * 64 + c + 8));
      let rim = 0;
      for (let r = 0; r < 40; r++)
        for (let c = 0; c < 40; c++) {
          const k = r * 64 + c;
          if (!at.has(k) && (at.has(k - 1) || at.has(k + 1) || at.has(k - 64) || at.has(k + 64))) rim++;
        }
      const runs = f.runs.length / 4;
      return [runs, runs + rim, runs + at.size];
    };
    const was: [Frame, Frame][] = [
      ...[0, 1, 2, 3].map((k) => [HIM.run[k], MOTION.lean4[k]] as [Frame, Frame]),
      [HIM.run[2], MOTION.skid],
      [HIM.run[1], MOTION.skidBack],
      [HIM.rise, MOTION.stretch],
      [HIM.fall, MOTION.fallUp],
      [HIM.rise, MOTION.feather],
      ...MOTION.dip.map((f) => [HIM.land, f] as [Frame, Frame]),
      ...MOTION.dipDeep.map((f) => [HIM.landDeep, f] as [Frame, Frame]),
      [HIM.dash, MOTION.dashLow],
      [HIM.run[0], MOTION.crouch],
      // Order 94's: each of the eight against the kit's run in that part of the stride, the take-off against the rise, the turn against
      // the stand, a landing at a run against the squash.
      ...MOTION.lean.map((f, k) => [HIM.run[k >> 1], f] as [Frame, Frame]),
      [HIM.rise, MOTION.takeoff],
      [HIM.stand, MOTION.turn],
      ...MOTION.leanDip.map((f) => [HIM.land, f] as [Frame, Frame]),
      ...MOTION.leanDipDeep.map((f) => [HIM.landDeep, f] as [Frame, Frame])
    ];
    for (const [a, b] of was) {
      const [x, y] = [cost(a), cost(b)];
      for (let k = 0; k < 3; k++) expect(y[k] - x[k]).toBeLessThanOrEqual(12);
    }
  });
});

describe("him, walked with the snappy body (order 74)", () => {
  const WHITE = HIM_INK.W;
  test("with the gold feather the pompom is gold and the knit keeps its white, in every frame of both tables and every phase", () => {
    for (const f of [...ALL_FRAMES, ...MOTION_FRAMES])
      for (const phase of ["day", "evening", "twilight", "night"]) {
        const plain = dressed(f, phase, false);
        const gilt = dressed(f, phase, false, GOLD_POMPOM);
        const top = pompomInk(f);
        // The pompom is one pixel on his helmet, the knit a zigzag across his yoke under his face (two pixels to six): each its own ink.
        let pompom = 0;
        let knit = 0;
        for (let i = 0; i < f.runs.length; i += 4) {
          if (f.ink[f.runs[i + 3]] !== WHITE) continue;
          if (f.runs[i + 3] === top) pompom += f.runs[i + 2];
          else knit += f.runs[i + 2];
        }
        expect({ name: f.name, pompom }).toEqual({ name: f.name, pompom: 1 });
        expect(knit, f.name).toBeGreaterThanOrEqual(2);
        gilt.ink.forEach((c, i) => {
          if (f.ink[i] === WHITE) expect(c, `${f.name} ${phase}`).toBe(i === top ? dressed(f, phase, false, GOLD_POMPOM).ink[top] : plain.ink[i]);
        });
        expect(gilt.ink[top], f.name).not.toBe(plain.ink[top]);
        // Without the feather, the kit's own look, as before.
        expect(plain).toBe(kitDressed(f, phase, false));
      }
  });

  test("what of him reaches out of his box into a wall is not drawn: dropping down by a wall, the cape stops at it", () => {
    // His back to the tower's right wall (cols 100 to 104, from row 8 down), in the air beside it, falling straight down.
    const solid = (x: number, y: number) => {
      const c = Math.floor(x / TILE);
      const r = Math.floor(y / TILE);
      return r >= 14 || (c >= 100 && c < 105 && r >= 8);
    };
    for (const feel of BODIES) {
      const p = on(feel, 105 * TILE + PLAYER.w / 2 + 0.3, 6 * TILE);
      p.body.onGround = false;
      let reached = 0;
      for (const s of steps(p, 40, () => IDLE)) {
        if (s.g) break;
        const ox = Math.round(s.x);
        const oy = Math.round(s.y);
        const inWall = (f: Frame) => {
          let n = 0;
          pixels(f, 1, PLAYER.w, (c, r) => void (solid(ox + c, oy + r) && n++));
          return n;
        };
        reached += inWall(s.f);
        const drawn = outOfWalls(s.f, 1, ox, oy, solid);
        expect(inWall(drawn), s.f.name).toBe(0);
        // Nothing else of him is lost: every pixel not in the wall is drawn.
        let kept = 0;
        pixels(s.f, 1, PLAYER.w, (c, r) => void (!solid(ox + c, oy + r) && kept++));
        let left = 0;
        pixels(drawn, 1, PLAYER.w, () => void left++);
        expect(left).toBe(kept);
      }
      // The fall's cape and arm did reach into it (order 73's poses stream out of his box): the test is not empty.
      expect(reached, feel.name).toBeGreaterThan(0);
    }
    // Facing left, the frame mirrored about his box, the same.
    const f = MOTION.fallUp;
    const right = (x: number) => x >= 20;
    const drawn = outOfWalls(f, -1, 10, 0, (x) => right(x));
    pixels(drawn, -1, PLAYER.w, (c) => expect(right(10 + c)).toBe(false));
    expect(outOfWalls(f, 1, 50, 0, () => false)).toBe(f);
  });
});

describe("his shadow at a ledge's edge (order 74)", () => {
  test("on the ground with his middle past a ledge's edge, his shadow is on the ledge under his feet, cut at the edge; elsewhere under his middle", () => {
    // Running right off the two-tile step (cols 60 to 69, its top at 192), with either body.
    for (const feel of BODIES) {
      const p = on(feel, 66 * TILE, 12 * TILE);
      const edge = 70 * TILE;
      let cut = 0;
      const feelOf = createFeel({ sfx: { voice: () => undefined } });
      feelOf.reset(p);
      for (let s = 1; s <= 120; s++) {
        feelOf.before(p, s);
        feelOf.react(p, stepPlay(p, I({ right: true })));
        feelOf.step(p, s);
        const b = p.body;
        const on = shadowOn(p, b, 1);
        const past = b.onGround && b.y + PLAYER.h === 12 * TILE && b.x + PLAYER.w / 2 > edge;
        if (past) {
          cut++;
          expect(on).toEqual({ y: 12 * TILE, x0: Math.floor(b.x), x1: edge });
        } else expect(on, `${feel.name} step ${s}`).toBeNull();
      }
      // The steps to the edge with his middle over the drop: one or two at a run (the classic body's 1.6 px a step, the snappy body's 2).
      expect(cut, feel.name).toBeGreaterThan(0);
    }
  });
});

describe("what the walk left (order 75)", () => {
  test("a landing is the squash or the dip, picked on its own step by his speed across: standing, the squash and then his run, never the dip after it", () => {
    for (const feel of BODIES) {
      // Dropped straight down beside the tower onto the floor (eight tiles: a deep landing), standing; he walks on the step after.
      const p = on(feel, 110 * TILE, 6 * TILE);
      p.body.onGround = false;
      let landed = -1;
      const s = steps(p, 140, (i, q) => {
        if (landed < 0 && q.body.onGround && i > 0) landed = i;
        return landed >= 0 && i > landed ? I({ right: true }) : IDLE;
      });
      const land = s.findIndex((x, i) => i > 0 && x.g && !s[i - 1].g);
      expect(land, feel.name).toBeGreaterThan(0);
      expect(s[land].f, feel.name).toBe(HIM.landDeep);
      // He walks on: the squash goes at once (it stands his feet still) and no dip comes after it, with either body.
      const after = s.slice(land + 1, land + 12);
      expect(after.some((x) => Math.abs(x.vx) > 0.2), feel.name).toBe(true);
      for (const x of after) expect(isDip(x.f), `${feel.name} ${x.f.name}`).toBe(false);
      expect(after.filter((x) => Math.abs(x.vx) > 0.2).every((x) => isRun(x.f)), feel.name).toBe(true);
      // Landing at a run off the tower's edge: the dip, never the squash.
      const run = steps(on(feel, 101 * TILE, 8 * TILE), 120, () => I({ right: true }));
      const at = run.findIndex((x, i) => i > 0 && x.g && !run[i - 1].g);
      expect(isDip(run[at].f), feel.name).toBe(true);
      expect(run.slice(at).some((x) => x.f === HIM.land || x.f === HIM.landDeep), feel.name).toBe(false);
    }
  });

  test("the shield he carries is not drawn into a wall: dropping down by one with it on his back, it stops at the wall as his cape does", () => {
    const drawn: [number, number][] = [];
    const record = {
      fillStyle: "",
      fillRect: (x: number, y: number, w: number, h: number) => {
        for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) drawn.push([x + i, y + j]);
      },
      drawImage: () => {
        throw new Error("the shield copied whole where it is drawn pixel by pixel here");
      }
    };
    const was = { camX: view.camX, camY: view.camY };
    target(record as unknown as CanvasRenderingContext2D);
    Object.assign(view, { camX: 0, camY: 0 });
    const tower = (x: number, y: number) => Math.floor(x / TILE) >= 100 && Math.floor(x / TILE) < 105 && y >= 8 * TILE;
    try {
      for (const feel of BODIES) {
        // His back to the tower's right wall, the shield on it, falling straight down beside it.
        const p = on(feel, 105 * TILE + PLAYER.w / 2 + 0.3, 6 * TILE, { hasShield: true });
        p.body.onGround = false;
        let reached = 0;
        let steps_ = 0;
        for (let i = 0; i < 40 && !p.body.onGround; i++) {
          stepPlay(p, IDLE);
          const b = p.body;
          const outOfBox = ([x, y]: [number, number]) => (x < Math.round(b.x) || x >= Math.round(b.x) + PLAYER.w || y < Math.round(b.y)) && y < Math.round(b.y) + PLAYER.h;
          drawn.length = 0;
          drawShieldOn(b, b.facing as 1 | -1, shieldDrawn(0, false), false);
          const before = drawn.filter((q) => outOfBox(q) && tower(...q)).length;
          const all = drawn.length;
          drawn.length = 0;
          drawShieldOn(b, b.facing as 1 | -1, shieldDrawn(0, false), false, p.map);
          expect(drawn.filter((q) => outOfBox(q) && tower(...q)).length, `${feel.name} step ${i}`).toBe(0);
          // Nothing else of it is lost.
          expect(drawn.length).toBe(all - before);
          reached += before;
          steps_++;
        }
        // It did reach into the wall before (four pixels out of his box, behind his shoulder): the test is not empty.
        expect(reached, feel.name).toBeGreaterThan(0);
        expect(steps_).toBeGreaterThan(5);
      }
      // Raised in front of him against the wall, the same; and on open ground it is drawn as it always was, its foot a pixel into the
      // ground under his feet.
      const p = on(CLASSIC, 100 * TILE - PLAYER.w / 2 - 0.3, 14 * TILE, { hasShield: true });
      drawn.length = 0;
      drawShieldOn(p.body, 1, 1, false, p.map);
      expect(drawn.some(([x, y]) => x >= 100 * TILE && y < 14 * TILE && y >= 8 * TILE)).toBe(false);
      const open = on(CLASSIC, 30 * TILE, 14 * TILE, { hasShield: true });
      for (const up of [0, 0.5, 1]) {
        drawn.length = 0;
        drawShieldOn(open.body, 1, up, false);
        const plain = drawn.map((q) => q.join()).join(" ");
        drawn.length = 0;
        drawShieldOn(open.body, 1, up, false, open.map);
        expect(drawn.map((q) => q.join()).join(" ")).toBe(plain);
      }
    } finally {
      Object.assign(view, was);
    }
  });
});

// Order 94: the hero in motion (ADR 0076). The snappy body's run of eight, its frame by the ground he covers so a planted foot holds;
// the take-off, the standing turn, the breath after a moment standing; all of it off with `?debug&motion=0` (`MOTION94`).
describe("the hero in motion (order 94)", () => {
  test(`the eight: each foot on the ground four frames in turn, going back ${LEAN_STRIDE} pixels a frame, the other off it; a landing at a run on the same feet`, () => {
    for (let k = 0; k < 8; k++) {
      const planted = k < 4;
      expect(foot(MOTION.lean[k], planted)).toBe(7.5 - LEAN_STRIDE * (k % 4));
      expect(foot(MOTION.lean[k], !planted)).toBeNull();
      for (const t of [MOTION.leanDip, MOTION.leanDipDeep]) for (const near of [true, false]) expect(foot(t[k], near)).toBe(foot(MOTION.lean[k], near));
    }
  });

  test("a planted foot never slides at the snappy body's run (flat, either way, landing at a run): within 0.6 px the step he sets off or lets go", () => {
    const worst = (s: Step[]) => {
      let full = 0;
      let any = 0;
      for (let i = 1; i < s.length; i++) {
        const [a, b] = [s[i - 1], s[i]];
        if (!a.g || !b.g || !MOTION.lean.concat(MOTION.leanDip, MOTION.leanDipDeep).includes(a.f) || !MOTION.lean.concat(MOTION.leanDip, MOTION.leanDipDeep).includes(b.f)) continue;
        const dir = Math.sign(b.vx || a.vx);
        for (const near of [true, false]) {
          const [fa, fb] = [foot(a.f, near), foot(b.f, near)];
          if (fa === null || fb === null) continue;
          const slide = Math.abs(b.x + dir * fb - (a.x + dir * fa));
          any = Math.max(any, slide);
          if (Math.abs(a.vx) === SNAPPY.move.run && Math.abs(b.vx) === SNAPPY.move.run) full = Math.max(full, slide);
        }
      }
      return [full, any];
    };
    const right = steps(on(SNAPPY, 20 * TILE + 5), 60, (i) => (i < 2 ? IDLE : I({ right: true })));
    const left = steps(on(SNAPPY, 50 * TILE + 5), 60, (i) => (i < 2 ? IDLE : I({ left: true })));
    const tapped = steps(on(SNAPPY, 20 * TILE + 5), 60, (i) => (i % 3 === 2 ? IDLE : I({ right: true })));
    const landing = steps(on(SNAPPY, 101 * TILE, 8 * TILE), 80, () => I({ right: true }));
    for (const s of [right, left, landing]) expect(worst(s)[0]).toBeLessThanOrEqual(0.5);
    for (const s of [right, left, tapped, landing]) expect(worst(s)[1]).toBeLessThanOrEqual(0.6 + 1e-9);
    // The classic body keeps the kit's four, as it ran.
    expect(steps(on(CLASSIC, 20 * TILE + 5), 30, () => I({ right: true })).filter((x) => x.g && x.vx > 0).every((x) => HIM.run.includes(x.f))).toBe(true);
  });

  test("the take-off shows the step his own jump takes him up, never before the press; not on the feather's jump in the air, not with reduced motion", () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 40, (i) => (i < 16 ? I({ right: true }) : I({ right: true, jumpPressed: i === 16, jumpHeld: true })));
      expect(s.findIndex((x) => x.f === MOTION.takeoff)).toBe(16);
      expect(s.filter((x) => x.f === MOTION.takeoff).length).toBe(1);
      expect(s[17].f).toBe(MOTION.stretch);
      // Standing, too.
      const still = steps(on(feel, 20 * TILE + 5), 30, (i) => I({ jumpPressed: i === 10, jumpHeld: i >= 10 }));
      expect(still[10].f).toBe(MOTION.takeoff);
      expect(withReduced(() => steps(on(feel, 20 * TILE + 5), 30, (i) => I({ jumpPressed: i === 10, jumpHeld: i >= 10 })))[10].f).toBe(HIM.rise);
      expect(withOld(() => steps(on(feel, 20 * TILE + 5), 30, (i) => I({ jumpPressed: i === 10, jumpHeld: i >= 10 })))[10].f).toBe(MOTION.stretch);
    }
  });

  test("a turn from a stand is a step half round, then the new way's stand; setting off the other way from a stand too; at a run the skid", () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 20, (i) => (i === 10 ? I({ left: true }) : IDLE));
      expect(s[10].f).toBe(MOTION.turn);
      expect(s.filter((x) => x.f === MOTION.turn).length).toBe(1);
      expect(STANDS).toContain(s[11].f);
      const off = steps(on(feel, 20 * TILE + 5), 20, (i) => (i < 10 ? IDLE : I({ left: true })));
      expect(off[10].f).toBe(MOTION.turn);
      expect(isRun(off[11].f)).toBe(true);
      expect(withOld(() => steps(on(feel, 20 * TILE + 5), 20, (i) => (i === 10 ? I({ left: true }) : IDLE)))[10].f).not.toBe(MOTION.turn);
    }
  });

  test(`his breath and blink come after ${BREATH_AFTER} steps standing, not from the step he stops; by the clock with the switch off`, () => {
    for (const feel of BODIES) {
      const s = steps(on(feel, 20 * TILE + 5), 400, (i) => (i < 20 ? I({ right: true }) : IDLE));
      // From the step he is still (his skid's pose may last a step or two more): no breath and no blink for a moment.
      const still = s.findIndex((x, i) => i > 20 && x.vx === 0);
      expect(s.slice(still, still + BREATH_AFTER - 1).some((x) => x.f === HIM.breath || x.f === HIM.blink || x.f === HIM.breathBlink)).toBe(false);
      expect(s.slice(still + BREATH_AFTER).some((x) => x.f === HIM.breath)).toBe(true);
      expect(s.slice(still + BREATH_AFTER).some((x) => x.f === HIM.blink || x.f === HIM.breathBlink)).toBe(true);
      // The switch off: by the clock from the step he stands, as before.
      const old = withOld(() => steps(on(feel, 20 * TILE + 5), 120, () => IDLE));
      expect(old.slice(0, BREATH_AFTER).some((x) => x.f === HIM.breath)).toBe(true);
    }
  });

  /** Standing still on plain ground, nothing going on. */
  const base: Motion = { t: 0, walking: false, landed: 99, deep: false, dashing: false, shield: false, seated: false, slope: 0, thrown: false, entering: false, reduced: false, run: SNAPPY.move.run, pace: 1.25, own: 0, grip: 1, trod: 0, skid: "", drop: 0, rose: false, feather: 99, dashEnd: 99, jumped: 99, braking: false, walked: true, across: false, leg: -1, turned: 99, stood: 200, threat: false };

  test("he looks up at the sky he won (order 137) standing still, and never on his way: not at a run, behind the shield, hurt or seated", () => {
    const p = on(BODIES[0], 20 * TILE + 5);
    steps(p, 40, () => IDLE);
    const at = (o: Partial<Motion>) => motionFrame(p.body, { ...base, ...o, gaze: true });
    expect([at({ t: 0 }), at({ t: 30 })]).toEqual([MOTION.lookUp, MOTION.lookUpBreath]);
    for (const o of [{ walking: true, own: 2 }, { shield: true }, { thrown: true }, { dashing: true }, { seated: true }]) expect([MOTION.lookUp, MOTION.lookUpBreath]).not.toContain(at(o));
  });

  test("standing with something that hurts near him (`threatNear`), he holds his breath and does not blink, the whole clock round", () => {
    const p = on(SNAPPY, 20 * TILE + 5);
    const round = (o: Partial<Motion>) => new Set(Array.from({ length: 360 }, (_, t) => motionFrame(p.body, { ...base, ...o, t })));
    expect(round({})).toEqual(new Set([HIM.stand, HIM.breath, HIM.blink, HIM.breathBlink]));
    expect(round({ threat: true })).toEqual(new Set([HIM.stand]));
    expect(round({ stood: BREATH_AFTER - 1 })).toEqual(new Set([HIM.stand]));
  });
});

describe("the feather in his belt (order 154)", () => {
  const all = Object.values(SHEET).flat();
  const has = (f: Frame) => {
    const at: string[] = [];
    pixels(f, 1, PLAYER.w, (c, r, ink) => at.push(`${c} ${r} ${ink}`));
    return at;
  };
  test("sits by his buckle in every pose, the same five pixels, and his own are as they were", () => {
    const from = new Set<string>();
    let bare = 0;
    for (const f of all) {
      const q = quilled(f);
      const own = f.runs.length;
      if (q === f) {
        bare++;
        continue;
      }
      expect([...q.runs.slice(0, own)], f.name).toEqual([...f.runs]);
      const mine = [...q.runs.slice(own)];
      expect(mine.length, f.name).toBe(5 * 4);
      for (let i = 0; i < mine.length; i += 4) {
        expect(mine[i], f.name).toBeGreaterThanOrEqual(-MARGIN);
        expect(mine[i + 1], f.name).toBeLessThan(PLAYER.h);
      }
      from.add(Array.from({ length: 5 }, (_, k) => `${mine[k * 4] - mine[0]},${mine[k * 4 + 1] - mine[1]}`).join(" "));
      expect(quilled(f)).toBe(q);
    }
    // One shape, and it does not stir. Without it: his helmet on its way off him, four quarters of it, and flat on his back, for he lies on it.
    expect(from.size).toBe(1);
    expect(bare).toBe(5);
  });
  test("stirs when it is over (order 157), a breath now and then, in every pose and inside the same room; never before, and not with less motion", () => {
    const shape = (f: Frame, how: 0 | 1 | 2) => {
      const mine = [...quilled(f, how).runs.slice(f.runs.length)];
      for (let i = 0; i < mine.length; i += 4) expect(mine[i], f.name).toBeGreaterThanOrEqual(-MARGIN);
      return mine.join();
    };
    for (const f of all) if (quilled(f) !== f) expect(new Set([0, 1, 2].map((how) => shape(f, how as 0))).size).toBe(3);
    const seen = () => Array.from({ length: 2400 }, (_, t) => stirsAt(t));
    expect(new Set(seen())).toEqual(new Set([0]));
    belt.stirs = true;
    const still = seen().filter((k) => !k).length / 2400;
    expect(new Set(seen()).size).toBe(3);
    expect(still).toBeGreaterThan(0.6);
    view.reduced = true;
    expect(new Set(seen())).toEqual(new Set([0]));
    view.reduced = belt.stirs = false;
  });
  test("is not there but for whoever has been told of Ekeberg", () => {
    expect(belt.feather).toBe(false);
    expect(worn(HIM.stand)).toBe(HIM.stand);
    belt.feather = true;
    expect(has(worn(HIM.stand)).length).toBe(has(HIM.stand).length + 5);
    belt.feather = false;
  });
});
