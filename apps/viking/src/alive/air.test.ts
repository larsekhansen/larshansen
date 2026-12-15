import { describe, expect, test } from "bun:test";
import { ROLES, STAND } from "@larshansen/pixelkit/palette";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import { TILE } from "@larshansen/pixelkit/config";
import { ORDER, loadLevel } from "../levels/index";
import { newPlay } from "../game/play";
import { airFaults } from "../game/framewalk";
import { recorder } from "../render/reduced.walk";
import { airOf } from "../render/haze";
import { horizonColor, snowfall } from "@larshansen/pixelkit/sky";
import { seeded } from "@larshansen/pixelkit/paint";
import { hashed } from "./seeds";
import { LANGKAIA_AIR, airColours, drawAirBack, drawAirFar, drawAirMid, moteKinds, motes, nearColour, nearMotes, snowOff, type Air } from "./air";
import { LANGKAIA_MID } from "./midground";
import { deltaE, parseColour, tinted } from "../render/fields";

const rgb = (c: string) => parseColour(c)!.rgb;

// Order 86 (ADR 0068): the air that moves. Every level has some, at more than one depth; never a role's colour; still with reduced
// motion; sparse; and never over what he must read (the frame walk's `airFaults` holds it along every route, `game/frame.test.ts`).

const LEVELS = [...ORDER, "encore"];
const airIn = (def: Awaited<ReturnType<typeof loadLevel>>): Air | undefined => def.art.air ?? (def.id === "langkaia" ? LANGKAIA_AIR : undefined);
const PHASES = ["day", "evening", "twilight", "night"] as const;

describe("the air that moves (order 86)", () => {
  test("every level has its own, at two depths or more", async () => {
    const seeds = new Set<number>();
    for (const id of LEVELS) {
      const def = await loadLevel(id);
      const air = airIn(def);
      expect(air, id).toBeDefined();
      const depths = [air!.far?.length, air!.mid?.length, air!.back, air!.near, def.sky === "winter" || def.sky === "winterday" ? "snow" : undefined].filter(Boolean);
      expect(depths.length, id).toBeGreaterThanOrEqual(2);
      seeds.add(air!.seed);
    }
    expect(seeds.size).toBe(LEVELS.length);
  });

  test("never a role's colour, by day or after dark", async () => {
    // What the roles are (ADR 0039): the warning red, the calm pale blue, what he takes, what he uses, his own; and the paint's yellow.
    // As the fields are held (`render/palette.test.ts`): his tunic by day, the rest under every sky; with the warning red and the paint.
    const roles: [string, readonly string[], readonly string[]][] = [
      ["him", [ROLES.him.tunic, ROLES.him.tunicLit, ROLES.him.tunicShade], ["day"]],
      ["take", [ROLES.take.copper, ROLES.take.gold, ROLES.take.goldDark], PHASES],
      ["now", ROLES.COLOURS.now, PHASES],
      ["use", ROLES.COLOURS.use, PHASES],
      ["calm", ROLES.COLOURS.calm, PHASES],
      ["hurt", [ROLES.hurt.edge], PHASES],
      ["stand here", [STAND.top], PHASES]
    ];
    const near: string[] = [];
    for (const id of LEVELS) {
      const def = await loadLevel(id);
      const air = airIn(def)!;
      for (const phase of PHASES) {
        const a = airOf(def, phase);
        // The near motes are drawn on the band's canvas, as they are; what is drawn in a pass is tinted with it after dusk.
        if (air.near) near.push(`${id} ${phase} near ${nearColour(air.near, phase, a)}`);
        for (const c of airColours(air, a)) {
          const t = tinted(rgb(c), phase);
          near.push(`${id} ${phase} ${c} #${t.map((v) => Math.round(v).toString(16).padStart(2, "0")).join("")}`);
        }
      }
    }
    const close: string[] = [];
    for (const line of near) {
      const c = line.split(" ").pop()!;
      const phase = line.split(" ")[1];
      for (const [role, colours, phases] of roles) {
        if (!phases.includes(phase)) continue;
        const d = Math.min(...colours.map((o) => deltaE(rgb(c), rgb(o))));
        if (d < 10) close.push(`${line}: ${d.toFixed(1)} from ${role}`);
      }
    }
    expect(close).toEqual([]);
  });

  test("sparse: a few motes a view, the near ones fewest", () => {
    for (const [kind, m] of Object.entries(moteKinds())) {
      expect(m.near, kind).toBeLessThanOrEqual(4);
      expect(m.near, kind).toBeLessThan(m.n);
      expect(m.n, kind).toBeLessThanOrEqual(16);
    }
  });

  test("with reduced motion what drifts stands still and nothing flies or falls", async () => {
    const was = { ...view };
    try {
      for (const id of LEVELS) {
        const def = await loadLevel(id);
        const air = airIn(def)!;
        const p = newPlay(def, {});
        const m = def.art.midground ?? (id === "langkaia" ? LANGKAIA_MID : undefined);
        const y = p.map.height - 4 * TILE - 120;
        const draw = (t: number, reduced: boolean) => {
          Object.assign(view, { w: 423, h: 196, k: 1, reduced, camX: 900, camXf: 900, camY: y, camYf: y });
          const rec = recorder(423, 196);
          target(rec.ctx);
          drawAirFar(def, air, p.map, t, airOf(def, "day"));
          drawAirMid(def, air, m, p.map, t, airOf(def, "day"));
          drawAirBack(air, t);
          lights.length = 0;
          return rec.done();
        };
        expect(draw(600, true), id).toEqual(draw(900, true));
        expect(motes("dust", air.seed, 600, 1.5, 2, 4, 0, "#808080")).toHaveLength(0);
        p.t = 600;
        expect(nearMotes(air, p, "day", "#ffffff")).toHaveLength(0);
        // And without it, it moves (the check above can fail).
        if (air.back || air.mid || air.far) expect(draw(600, false), id).not.toEqual(draw(900, false));
      }
    } finally {
      Object.assign(view, was);
    }
  });

  test("the walk's check finds a mote over what he must read when nothing is kept off (a planted fault)", async () => {
    const def = await loadLevel("akershus");
    const air = airIn(def)!;
    const p = newPlay(def, {});
    let found = 0;
    for (let t = 0; t < 600 && !found; t += 7) {
      p.t = t;
      const s = { name: "plant", view: { w: 423, h: 196 }, cam: { x: Math.max(0, p.body.x - 150), y: p.body.y - 120 } } as never;
      found += airFaults(s, p, air, true).length;
      expect(airFaults(s, p, air)).toEqual([]);
    }
    expect(found).toBeGreaterThan(0);
  });

  test("order 96 (#289): the walk's check finds a flake of the kit's snow over what he must read when nothing is kept off, and none as the page keeps it off", async () => {
    for (const id of ["holmenkollen", "nabolaget"]) {
      const def = await loadLevel(id);
      const p = newPlay(def, {});
      let found = 0;
      let kept = 0;
      let all = 0;
      for (let t = 0; t < 600; t += 7) {
        p.t = t;
        const s = { name: "plant", view: { w: 235, h: 508 }, cam: { x: Math.max(0, p.body.x - 100), y: p.body.y - 330 } } as never;
        found += airFaults(s, p, undefined, true, true).length;
        expect(airFaults(s, p, undefined, false, true), id).toEqual([]);
        const was = { ...view };
        Object.assign(view, { w: 235, h: 508, camX: Math.max(0, p.body.x - 100), camXf: Math.max(0, p.body.x - 100), camY: p.body.y - 330, reduced: false });
        const flakes = snowfall({ snow: true } as Parameters<typeof snowfall>[0], t);
        all += flakes.length;
        kept += snowOff(flakes, p).length;
        Object.assign(view, was);
      }
      expect(found, id).toBeGreaterThan(0);
      // Thinned only round what he reads: most of the snow still falls (the stretch he reads is a fifth of an upright view or less).
      expect(kept / all, id).toBeGreaterThan(0.7);
    }
  });

  test("#254: until a place's own sky can be drawn (feel's file), the haze goes toward the kit's horizon", async () => {
    const def = await loadLevel("akershus");
    expect(def.looks?.day?.low).toBeDefined();
    expect(airOf(def, "day")).toBe(def.looks!.day!.low);
    expect(airOf(def, "day", false)).toBe(horizonColor("day"));
  });

  test("#253: hashed seeds give first numbers spread over the whole range, where near seeds give near ones", () => {
    const first = (seed: number) => seeded(seed)();
    const near = Array.from({ length: 50 }, (_, k) => first(31 + k * 7));
    const hash = Array.from({ length: 50 }, (_, k) => first(hashed(31, k)));
    // The kit's for near small seeds: all under a hundredth. Hashed: spread, a fifth or more of them in each half.
    expect(Math.max(...near)).toBeLessThan(0.01);
    expect(hash.filter((v) => v < 0.5).length).toBeGreaterThanOrEqual(10);
    expect(hash.filter((v) => v >= 0.5).length).toBeGreaterThanOrEqual(10);
  });
});
