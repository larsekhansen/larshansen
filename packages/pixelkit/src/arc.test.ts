import { describe, expect, test } from "bun:test";
import { CLASSIC, PLAYER, TILE, type Feel } from "./config";
import { bounce, createBody, dashStep, launch, stepBody, type Body, type Intent, type World } from "./physics";
import { RULES, SNAPPY, without } from "./snappy";

// Order 89 (ADR 0071): the arc in the hand. Four rules a player never notices, only misses, in the snappy body alone: a corner
// forgiven (a head that clips a ceiling's corner, a dash that clips one at its feet or head), a ledge reached a pixel or two short,
// a hang at the top of a held jump, and the world's throws on his own clock. Each is held here both ways: helped where it must be,
// and not where it must not be. The classic body has none of them.

const keys = (o: Partial<Intent> = {}): Intent => ({ left: false, right: false, jumpHeld: false, jumpPressed: false, ...o });
/** The snappy body as it was before order 89, and with one rule alone on. */
const BEFORE = without(SNAPPY, RULES);
const only = (rule: (typeof RULES)[number]) => without(SNAPPY, RULES.filter((r) => r !== rule));

/** A world from rows of text: `#` solid, `=` a one-way ledge, anything else air; below the last row, solid ground. */
function grid(rows: string[]): World {
  const at = (c: number, r: number) => (r >= rows.length ? "#" : rows[r]?.[c] ?? ".");
  return { width: 40 * TILE, isSolid: (c, r) => at(c, r) === "#", isOneWay: (c, r) => at(c, r) === "=", rampAt: () => null };
}
/** A body of `feel` with its top left at (x, y), in the air, at (vx, vy), its feet a tile higher earlier in this flight (`peak`), or `peak`. */
function at(feel: Feel, x: number, y: number, vx = 0, vy = 0, peak = y - TILE): Body {
  const b = createBody(0, 0, feel);
  Object.assign(b, { x, y, vx, vy, onGround: false }, feel.ledge || feel.corner ? { peak } : {});
  return b;
}
const rows = (n: number, fill: (r: number) => string) => Array.from({ length: n }, (_, r) => fill(r));

describe("the classic body has none of order 89's rules", () => {
  test("CLASSIC carries no corner, ledge, apex or clock (nor their code), and the snappy body with all four off is its numbers alone", () => {
    for (const k of [...RULES, "assist"]) expect(k in CLASSIC).toBe(false);
    expect(SNAPPY).toMatchObject({ corner: 4, ledge: 3, apex: { gravity: 0.5 }, clock: 1.25 });
    expect(SNAPPY.apex!.below).toBeCloseTo((40 / 900) * 60 * 0.26 * 1.25 * 1.25, 12);
    // The lifts' code (`assist`) stays with the body, used only where `corner` or `ledge` is set.
    expect(Object.keys(BEFORE).sort()).toEqual(["assist", "dash", "jump", "launch", "move", "name"]);
    expect(BEFORE.move).toBe(SNAPPY.move);
  });
});

describe("the corner forgives: a head bump (G05)", () => {
  // A ceiling one tile wide, six tiles over the floor at row 20; he jumps straight up beside it, his head under its corner by d px.
  const ceiling = (col: number) => grid(rows(20, (r) => (r === 17 ? ".".repeat(col) + "#" : "")));
  /** Jumps straight up from standing at x and says how high his head went and where he ended across. */
  function rise(feel: Feel, world: World, x: number) {
    const b = createBody(0, 20 * TILE, feel);
    b.x = x;
    let top = b.y;
    for (let i = 0; i < 40; i++) {
      stepBody(b, keys({ jumpHeld: true, jumpPressed: i === 0 }), world);
      top = Math.min(top, b.y);
    }
    return { top, x: b.x };
  }
  const under = 18 * TILE; // the ceiling's underside
  test("his right side under a ceiling's left corner by 1 to 4 px: slid left clear of it, and the rise goes on past it", () => {
    for (let d = 1; d <= 4; d++) {
      const r = rise(SNAPPY, ceiling(6), 6 * TILE - PLAYER.w + d);
      expect(r.x).toBe(6 * TILE - PLAYER.w);
      expect(r.top).toBeLessThan(under - 20);
    }
  });
  test("his left side under a ceiling's right corner by 1 to 4 px: slid right", () => {
    for (let d = 1; d <= 4; d++) {
      const r = rise(SNAPPY, ceiling(4), 5 * TILE - d);
      expect(r.x).toBe(5 * TILE);
      expect(r.top).toBeLessThan(under - 20);
    }
  });
  test("not helped: 5 px under the corner, a ceiling over both of his columns, the classic body, or the rule off", () => {
    expect(rise(SNAPPY, ceiling(6), 6 * TILE - PLAYER.w + 5).top).toBe(under);
    const wide = grid(rows(20, (r) => (r === 17 ? "#".repeat(20) : "")));
    for (let d = 1; d <= 4; d++) expect(rise(SNAPPY, wide, 6 * TILE - PLAYER.w + d).top).toBe(under);
    for (const f of [CLASSIC, BEFORE, without(SNAPPY, ["corner"])]) expect(rise(f, ceiling(6), 6 * TILE - PLAYER.w + 2).top).toBe(under);
  });
  test("a one-way ledge overhead is no ceiling, with the rule or without: he rises through it the same", () => {
    const ledge = grid(rows(20, (r) => (r === 17 ? "......=" : "")));
    expect(rise(SNAPPY, ledge, 6 * TILE - PLAYER.w + 2)).toEqual(rise(only("apex"), ledge, 6 * TILE - PLAYER.w + 2));
  });
  test("only while rising: falling past a corner he is not slid (a ceiling's corner is no help on the way down)", () => {
    const w = ceiling(6);
    const b = at(SNAPPY, 6 * TILE - PLAYER.w + 2, under + 1, 0, 2);
    stepBody(b, keys(), w);
    expect(b.x).toBe(6 * TILE - PLAYER.w + 2);
  });
});

describe("the corner forgives: a dash (G05)", () => {
  /** Dashes right from x with his feet at `feet` for the dash's steps; where he ends. */
  function dash(feel: Feel, world: World, x: number, feet: number, peak?: number) {
    const b = at(feel, x, feet - PLAYER.h, 0, 0, peak === undefined ? undefined : peak - PLAYER.h);
    let went = true;
    for (let i = 0; i < feel.dash.steps && went; i++) went = dashStep(b, 1, feel.dash.speed, world);
    return { x: b.x, feet: b.y + PLAYER.h, went };
  }
  const step = grid(rows(20, (r) => (r === 19 ? ".".repeat(10) + "#".repeat(10) : ""))); // a step a tile high from column 10, its top at y 304
  const shelf = grid(rows(20, (r) => (r === 19 ? ".".repeat(10) + "=".repeat(10) : "")));
  const lintel = grid(rows(20, (r) => (r === 17 ? ".".repeat(10) + "#".repeat(10) : ""))); // its underside at y 288
  test("his feet 1 to 4 px under a step's or a ledge's top: lifted onto it, and the dash goes its whole way", () => {
    for (const w of [step, shelf])
      for (let d = 1; d <= 4; d++) {
        const r = dash(SNAPPY, w, 140, 304 + d);
        expect(r).toEqual({ x: 140 + 48, feet: 304, went: true });
      }
  });
  test("his head 1 to 4 px into a lintel's corner: dropped under it, and on", () => {
    for (let d = 1; d <= 4; d++) {
      const r = dash(SNAPPY, lintel, 140, 288 - d + PLAYER.h);
      expect(r).toEqual({ x: 140 + 48, feet: 288 + PLAYER.h, went: true });
    }
  });
  test("not helped: 5 px, a step with no room over it, the classic body, the rule off", () => {
    expect(dash(SNAPPY, step, 140, 309).went).toBe(false);
    expect(dash(SNAPPY, shelf, 140, 309)).toEqual({ x: 188, feet: 309, went: true }); // through the ledge, level, as before
    expect(dash(SNAPPY, lintel, 140, 288 - 5 + PLAYER.h).went).toBe(false);
    const roofed = grid(rows(20, (r) => (r === 19 ? ".".repeat(10) + "#".repeat(10) : r === 18 ? ".".repeat(10) + "#" : "")));
    expect(dash(SNAPPY, roofed, 140, 306).went).toBe(false);
    for (const f of [CLASSIC, BEFORE, without(SNAPPY, ["corner"])]) expect(dash(f, step, 140, 306).went).toBe(false);
  });
  test("not lifted over a top his feet have not been as high as since he left the ground (the dash at the top of a jump just short of a ledge)", () => {
    for (const w of [step, shelf]) expect(dash(SNAPPY, w, 140, 306, 304.5)).toMatchObject({ feet: 306 });
    expect(dash(SNAPPY, step, 140, 306, 304)).toEqual({ x: 188, feet: 304, went: true });
  });
});

describe("a ledge reached a pixel or two short (G05, P3.8-1)", () => {
  // A ledge from column 10, its top at y 304, over a pit (nothing under the left); he falls past its edge moving toward it.
  const pillar = grid([...rows(19, () => ""), ...rows(11, () => ".".repeat(10) + "###")]);
  const plank = grid(rows(30, (r) => (r === 19 ? ".".repeat(10) + "===" : r < 29 ? "" : "#".repeat(40))));
  /** Starts with his right side a pixel short of column 10, his feet d px under the ledge's top, falling and moving right. */
  function fall(feel: Feel, world: World, d: number, o: { vx?: number; vy?: number; right?: boolean; x?: number; peak?: number } = {}) {
    const b = at(feel, o.x ?? 10 * TILE - PLAYER.w - 1, 304 + d - PLAYER.h, o.vx ?? 2, o.vy ?? 0.5, o.peak === undefined ? undefined : o.peak - PLAYER.h);
    for (let i = 0; i < 6; i++) stepBody(b, keys({ right: o.right ?? true }), world);
    return { feet: b.y + PLAYER.h, onGround: b.onGround };
  }
  test("his feet 1 to 3 px under a ledge's top, solid or one-way, moving toward it: put on it", () => {
    for (const w of [pillar, plank]) for (let d = 1; d <= 3; d++) expect(fall(SNAPPY, w, d)).toEqual({ feet: 304, onGround: true });
  });
  test("not helped: 4 px under, rising, not moving toward it, the classic body, the rule off", () => {
    for (const w of [pillar, plank]) {
      expect(fall(SNAPPY, w, 4).feet).toBeGreaterThan(304);
      expect(fall(SNAPPY, w, 2, { vx: 0, right: false }).feet).toBeGreaterThan(304);
      for (const f of [CLASSIC, BEFORE, without(SNAPPY, ["ledge"])]) expect(fall(f, w, 2).feet).toBeGreaterThan(304);
    }
    // Rising past the corner, he is not put on it (he rises on and lands on it from above by his own jump, or not).
    const b = at(SNAPPY, 10 * TILE - PLAYER.w - 1, 306 - PLAYER.h, 2, -1.5);
    stepBody(b, keys({ right: true }), pillar);
    expect(b.y + PLAYER.h).toBeLessThan(306);
    expect(b.x).toBe(10 * TILE - PLAYER.w);
  });
  test("not helped when his feet have not been as high as its top since he left the ground: never higher than his jump went", () => {
    for (const w of [pillar, plank]) expect(fall(SNAPPY, w, 2, { peak: 304.5 }).feet).toBeGreaterThan(304);
    for (const w of [pillar, plank]) expect(fall(SNAPPY, w, 2, { peak: 304 })).toEqual({ feet: 304, onGround: true });
  });
  test("a one-way ledge from below is no ledge to him: in it already, crossing into its next column, he falls through", () => {
    const r = fall(SNAPPY, plank, 2, { x: 11 * TILE - PLAYER.w - 1 });
    expect(r.feet).toBeGreaterThan(304);
  });
  test("no room over the ledge (a ceiling on it): not put on it", () => {
    const roofed = grid([...rows(18, () => ""), ".".repeat(10) + "###", ...rows(11, () => ".".repeat(10) + "###")].map((s, r) => (r === 18 ? ".".repeat(10) + "#" : s)));
    expect(fall(SNAPPY, roofed, 2).feet).toBeGreaterThan(304);
  });
});

describe("never into something that hurts (a hazard, live or resting)", () => {
  /** The world with a hazard box (px) that the rules must keep him out of. */
  const hurting = (w: World, h: { x: number; y: number; w: number; h: number }): World => ({ ...w, hazards: [h] });
  test("a head bump is not slid into spikes beside the ceiling's corner; without them it is", () => {
    const ceiling = grid(rows(20, (r) => (r === 17 ? "......#" : "")));
    const spikes = hurting(ceiling, { x: 6 * TILE - PLAYER.w - 2, y: 18 * TILE, w: 4, h: 2 * TILE }); // a strip under the ceiling, just left of him
    const start = 6 * TILE - PLAYER.w + 2;
    const rise = (w: World) => {
      const b = createBody(0, 20 * TILE, SNAPPY);
      b.x = start;
      for (let i = 0; i < 40; i++) stepBody(b, keys({ jumpHeld: true, jumpPressed: i === 0 }), w);
      return b.x;
    };
    expect(rise(ceiling)).toBe(6 * TILE - PLAYER.w);
    expect(rise(spikes)).toBe(start);
  });
  test("not put on a ledge, nor lifted onto a step by a dash, where rebar stands on its top", () => {
    const pillar = grid([...rows(19, () => ""), ...rows(11, () => ".".repeat(10) + "###")]);
    const rebar = hurting(pillar, { x: 10 * TILE, y: 19 * TILE - 6, w: 6, h: 6 });
    const fall = (w: World) => {
      const b = at(SNAPPY, 10 * TILE - PLAYER.w - 1, 306 - PLAYER.h, 2, 0.5);
      for (let i = 0; i < 6; i++) stepBody(b, keys({ right: true }), w);
      return b.y + PLAYER.h;
    };
    expect(fall(pillar)).toBe(304);
    expect(fall(rebar)).toBeGreaterThan(304);
    const step = grid(rows(20, (r) => (r === 19 ? ".".repeat(10) + "#".repeat(10) : "")));
    const dash = (w: World) => {
      const b = at(SNAPPY, 140, 306 - PLAYER.h);
      for (let i = 0; i < SNAPPY.dash.steps; i++) dashStep(b, 1, SNAPPY.dash.speed, w);
      return b.y + PLAYER.h;
    };
    expect(dash(step)).toBe(304);
    expect(dash(hurting(step, { x: 10 * TILE, y: 19 * TILE - 6, w: 6, h: 6 }))).toBe(306);
  });
});

describe("three tiles up stays out of a jump's reach (ADR 0003), with every rule on", () => {
  // A ledge three tiles over the floor from column 12 (a solid block, and a one-way plank); he runs at it from standing anywhere from
  // ten tiles back, jumps at every step of the run-up and holds toward it; with the pole, dashes toward it at every step in the air.
  const block = grid([...rows(17, () => ""), ...rows(3, () => ".".repeat(12) + "#".repeat(8))]);
  const plank = grid(rows(20, (r) => (r === 17 ? ".".repeat(12) + "=".repeat(8) : "")));
  const top = 17 * TILE;
  /** Whether any run-up, jump (and dash at `dashAt` steps into the air) ends with his feet on the ledge's top. */
  function reaches(feel: Feel, world: World, dashAt: number | null) {
    for (let start = 2 * TILE; start < 12 * TILE - PLAYER.w; start += 3)
      for (let press = 0; press < 40; press++) {
        const b = createBody(start, 20 * TILE, feel);
        let dash = 0;
        for (let i = 0; i < 160; i++) {
          if (dashAt !== null && i === press + 1 + dashAt) dash = feel.dash.steps;
          if (dash > 0) dashStep(b, 1, feel.dash.speed, world), dash--, dash === 0 && (b.vx = feel.move.run);
          else stepBody(b, keys({ right: true, jumpHeld: true, jumpPressed: i === press }), world);
          if (b.onGround && b.y + PLAYER.h <= top + 0.01) return true;
          if (i > press + 2 && b.onGround) break;
        }
      }
    return false;
  }
  test("a full jump, held and run at it from anywhere, never ends on a ledge three tiles up, solid or one-way", () => {
    for (const w of [block, plank]) expect(reaches(SNAPPY, w, null)).toBe(false);
  });
  test("nor with a dash at any step of the jump (the pole's)", () => {
    for (const w of [block, plank]) for (let d = 0; d < 34; d += 1) expect({ d, on: reaches(SNAPPY, w, d) }).toEqual({ d, on: false });
  });
});

describe("a hang at the top (G06)", () => {
  const FLOOR = 20 * TILE;
  const flat = grid(rows(20, () => ""));
  function arc(feel: Feel, o: { run?: boolean; hold?: number } = {}) {
    const b = createBody(100, FLOOR, feel);
    if (o.run) b.vx = feel.move.run;
    const x0 = b.x;
    const ys: number[] = [];
    for (let i = 0; i < 200; i++) {
      stepBody(b, keys({ right: !!o.run, jumpHeld: i < (o.hold ?? 60), jumpPressed: i === 0 }), flat);
      ys.push(b.y);
      if (i > 0 && b.onGround) break;
    }
    const top = Math.min(...ys);
    return { height: FLOOR - PLAYER.h - top, far: b.x - x0, steps: ys.length, nearTop: ys.filter((y) => y - top <= 4).length };
  }
  test("held, he rises no more than a pixel or two higher than before (46.1 px, 45.0 before) and spends 3 more steps within 4 px of the top", () => {
    const [was, now] = [BEFORE, SNAPPY].map((f) => arc(f));
    expect(now.height - was.height).toBeGreaterThan(0);
    expect(now.height - was.height).toBeLessThanOrEqual(2);
    expect([was.height, now.height]).toEqual([45, 46.125]);
    expect([was.nearTop, now.nearTop]).toEqual([8, 11]);
    expect([was.steps, now.steps]).toEqual([27, 32]);
    expect([arc(BEFORE, { run: true }).far, arc(SNAPPY, { run: true }).far]).toEqual([54, 64]);
  });
  test("let go early, the short hop keeps its cut (0.45) and is the same hop as before, step for step", () => {
    for (const hold of [1, 3, 6]) expect(arc(SNAPPY, { hold })).toEqual(arc(BEFORE, { hold }));
  });
  test("not in a throw, not walking off an edge with the jump held, not on the classic body", () => {
    for (const throwIt of [(b: Body) => bounce(b, 7), (b: Body) => launch(b, 4, -6)]) {
      const path = (f: Feel) => {
        const b = createBody(100, FLOOR, f);
        throwIt(b);
        const out: number[] = [];
        for (let i = 0; i < 80 && (i === 0 || !b.onGround); i++) stepBody(b, keys({ jumpHeld: true }), flat), out.push(b.x, b.y);
        return out;
      };
      expect(path(only("apex"))).toEqual(path(BEFORE));
    }
    const edge = grid([...rows(19, () => ""), "#".repeat(10)]);
    const off = (f: Feel) => {
      const b = createBody(10 * TILE - 6, 19 * TILE, f);
      const out: number[] = [];
      for (let i = 0; i < 30; i++) stepBody(b, keys({ right: true, jumpHeld: true }), edge), out.push(b.x, b.y);
      return out;
    };
    expect(off(only("apex"))).toEqual(off(BEFORE));
    expect(arc(CLASSIC)).toMatchObject({ height: expect.closeTo(45.6, 9), steps: 34, nearTop: 10 });
  });
});

describe("one clock for every flight (G07)", () => {
  const FLOOR = 30 * TILE;
  const flat = grid(rows(30, () => ""));
  const sky = grid([]);
  sky.isSolid = () => false;
  /** The flight's path, his feet's middle every step from the throw: in the open air down to 20 px under where it began (the arc itself, cut there), and over a floor to its landing. */
  function flight(feel: Feel, throwIt: (b: Body) => void, k: Partial<Intent> = {}) {
    const go = (world: World, done: (b: Body, n: number) => boolean) => {
      const b = createBody(400, FLOOR, feel);
      throwIt(b);
      const pts: [number, number][] = [[b.x + PLAYER.w / 2, b.y + PLAYER.h]];
      let n = 0;
      while (n < 400 && !done(b, n)) stepBody(b, keys(k), world), pts.push([b.x + PLAYER.w / 2, b.y + PLAYER.h]), n++;
      return { pts, n };
    };
    const air = go(sky, (b) => b.y + PLAYER.h > FLOOR + 20).pts;
    const [p, q] = air.slice(-2);
    const t = (FLOOR + 20 - p[1]) / (q[1] - p[1]);
    air[air.length - 1] = [p[0] + t * (q[0] - p[0]), FLOOR + 20];
    const landed = go(flat, (b, n) => n > 0 && b.onGround);
    return { arc: air, steps: landed.n, land: landed.pts.at(-1)![0], last: Math.abs(landed.pts.at(-1)![0] - landed.pts.at(-2)![0]) };
  }
  /** The farthest any point of one path lies from the other path (its segments), both ways: how far apart they are in space. */
  function apart(a: [number, number][], b: [number, number][]) {
    const to = (p: [number, number], q: [number, number][]) => {
      let best = Infinity;
      for (let i = 1; i < q.length; i++) {
        const [x1, y1] = q[i - 1];
        const [x2, y2] = q[i];
        const L = (x2 - x1) ** 2 + (y2 - y1) ** 2;
        const t = L ? Math.max(0, Math.min(1, ((p[0] - x1) * (x2 - x1) + (p[1] - y1) * (y2 - y1)) / L)) : 0;
        best = Math.min(best, Math.hypot(p[0] - x1 - t * (x2 - x1), p[1] - y1 - t * (y2 - y1)));
      }
      return best;
    };
    return Math.max(...a.map((p) => to(p, b)), ...b.map((p) => to(p, a)));
  }
  const THROWS: [string, (b: Body) => void][] = [
    ["a cannon (4 across, 6 up)", (b) => launch(b, 4, -6)],
    ["a cannon the other way, higher", (b) => launch(b, -3, -7)],
    ["a drum (7 up)", (b) => launch(b, 0, -7)],
    ["a sheep (a bounce of 7)", (b) => bounce(b, 7)],
    ["a stomp, held (6)", (b) => bounce(b, 6)],
    ["a stomp, let go (4.2)", (b) => bounce(b, 4.2)],
    ["a hit's knock (1.8 across, 3.2 up)", (b) => launch(b, -1.8, -3.2)],
    ["a spiky thing landed on (1.8, 4.2)", (b) => launch(b, 1.8, -4.2)],
    ["a bounce at a full run", (b) => ((b.vx = b.feel?.move.run ?? 1.6), bounce(b, 7))]
  ];
  test("every kind of throw flies the same arc in space (sampled by distance: within a pixel, 0.56 px at most) in about 1/K of the steps", () => {
    for (const [name, throwIt] of THROWS) {
      const k = name.includes("full run") ? { right: true } : {};
      const was = flight(BEFORE, throwIt, k);
      const now = flight(SNAPPY, throwIt, k);
      // In the air every step lies on the other's arc. The landing step stands on the floor wherever that step's travel across ends,
      // so where he lands is the same up to one step's travel across (a cannon's 4 px a step before, 5 now), as it always was.
      expect({ name, apart: apart(was.arc, now.arc) < 1 }).toEqual({ name, apart: true });
      expect({ name, landed: Math.abs(was.land - now.land) <= Math.max(was.last, now.last) + 1e-9 }).toEqual({ name, landed: true });
      expect(Math.abs(now.steps - was.steps / 1.25)).toBeLessThanOrEqual(1.5);
    }
  });
  test("a throw leaned on, with it or against it, flies as it did in space (the lean K² times a step)", () => {
    const LEANED: [string, (b: Body) => void, Partial<Intent>][] = [
      ["a cannon leaned against", (b) => launch(b, 4, -6), { left: true }],
      ["a cannon leaned with", (b) => launch(b, 4, -6), { right: true }],
      ["a cannon the other way, leaned against", (b) => launch(b, -3, -7), { right: true }],
      ["a hit's knock leaned against", (b) => launch(b, -1.8, -3.2), { right: true }],
      ["a spiky thing landed on, leaned against", (b) => launch(b, 1.8, -4.2), { left: true }]
    ];
    for (const [name, throwIt, k] of LEANED) {
      const was = flight(BEFORE, throwIt, k);
      const now = flight(SNAPPY, throwIt, k);
      expect({ name, apart: apart(was.arc, now.arc) < 1.5 }).toEqual({ name, apart: true });
      expect({ name, landed: Math.abs(was.land - now.land) <= Math.max(was.last, now.last) + 1 }).toEqual({ name, landed: true });
    }
  });
  test("the flight is his own: drawn and steered at his pace (`thrown` is \"own\"); the classic body's throws are as they were", () => {
    const b = createBody(400, FLOOR, SNAPPY);
    launch(b, 4, -6);
    // K times the world's speeds, less (K - 1) / 2K of a step's gravity up (0.0406 px a step): the steps then trace the old arc.
    expect([b.vx, b.vy, b.thrown]).toEqual([5, -7.5 - 0.25 * SNAPPY.jump.gravityUp / 2.5, "own"]);
    bounce(b, 7);
    expect([b.vy, b.thrown]).toEqual([-8.75 - 0.25 * SNAPPY.jump.gravityUp / 2.5, "own"]);
    const c = createBody(400, FLOOR, CLASSIC);
    launch(c, 4, -6);
    expect([c.vx, c.vy, c.thrown]).toEqual([4, -6, true]);
    const off = createBody(400, FLOOR, without(SNAPPY, ["clock"]));
    bounce(off, 7);
    expect([off.vy, off.thrown]).toEqual([-7, true]);
  });
  test("where the world holds his speed (a jump off the inrun's ground, the lip) the flight stays on the world's clock", () => {
    const inrun = (f: Feel) => {
      const b = createBody(200, FLOOR, f);
      b.vx = 3.8;
      const out: number[] = [];
      for (let i = 0; i < 80 && (i === 0 || !b.onGround); i++) {
        stepBody(b, keys({ jumpHeld: true, jumpPressed: i === 0 }), flat, undefined, i === 0 ? { surfaceAt: () => ({ grip: 0, belt: 4.5, cap: 3.8 }) } : undefined);
        out.push(b.x, b.y);
      }
      return { out, thrown: b.thrown };
    };
    expect(inrun(SNAPPY).out).toEqual(inrun(BEFORE).out);
  });
});
