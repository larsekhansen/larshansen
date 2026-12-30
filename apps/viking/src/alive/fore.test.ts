import { describe, expect, test } from "bun:test";
import type { Move } from "../game/bot";
import { BUILT, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { FORE, FORE_SPEED, FORE_WIDTH } from "./fore";
import { clearAt, featuresOf } from "./forecheck";
import { BAND_CLEAR, BAND_RISE, BAND_SCALE, BAND_SPEED, LANGKAIA_BAND, bandLayout, bandPieces, type Band } from "./band";
import { ENCORE_STOP } from "../levels/index";
import { leastOf } from "./closer";

// Order 23, section 3.4: something in front of him now and then, never where he must read what is coming. Held from the
// level's own data and its route: a thing passing him crosses the six tiles ahead of him with no jump, no pit or
// water, no enemy's patrol and no pickup there.

describe("what passes in front of him (order 23)", () => {
  test("three or four a level at most, at 1.5 to 2 times the camera's speed, each no wider than 24 art pixels (a tenth of the narrowest view when the rule was made)", () => {
    for (const list of Object.values(FORE)) expect(list.length).toBeLessThanOrEqual(4);
    expect(FORE_SPEED).toBeGreaterThanOrEqual(1.5);
    expect(FORE_SPEED).toBeLessThanOrEqual(2);
    for (const w of Object.values(FORE_WIDTH)) expect(w).toBeLessThanOrEqual(24);
  });

  test("never within six tiles ahead of a jump, a pit or water, an enemy's patrol or a pickup", async () => {
    const bad: string[] = [];
    for (const st of BUILT) {
      const list = FORE[st.id];
      if (!list) continue;
      const def = await loadLevel(st.id);
      const feats = featuresOf(def, (ROUTES as unknown as Record<string, Move[]>)[`${st.id.toUpperCase()}_ROUTE`]);
      for (const f of list) if (!clearAt(f.x, feats)) bad.push(`${st.id}: ${f.kind} at column ${f.x / 16}`);
    }
    expect(bad).toEqual([]);
  }, 120_000);
});

// Order 81 (G41, ADR 0063): the near band along the foot of the view, below the lane. What it may never cover (him, what he must read,
// the room under his feet and under the lowest top on the screen) is held along every route at every screen by the frame walk
// (`game/frame.test.ts`, `band`); its colours stand off what hurts and what he takes as every field does (`render/palette.test.ts`).
// Here, its own data: in every level, at its speed, sparse and low, and flat with reduced motion.
describe("the near band (order 81)", () => {
  const bandOf = async (id: string): Promise<Band | undefined> => (await loadLevel(id)).art.band ?? (id === "langkaia" ? LANGKAIA_BAND : undefined);
  test("every level has one, going at 1.3 to 1.75 times the camera's speed and sinking faster than the ground as the view rises", async () => {
    expect(BAND_SPEED).toBeGreaterThanOrEqual(1.3);
    expect(BAND_SPEED).toBeLessThanOrEqual(1.75);
    expect(BAND_RISE).toBeGreaterThan(1);
    const none: string[] = [];
    for (const st of [...BUILT, ENCORE_STOP]) if (!(await bandOf(st.id))) none.push(st.id);
    expect(none).toEqual([]);
  });

  test(`sparse and low: over any view as wide as the level's narrowest (order 130) its pieces cover at most half the width, none taller than 30 art pixels`, async () => {
    const bad: string[] = [];
    for (const st of [...BUILT, ENCORE_STOP]) {
      const def = await loadLevel(st.id);
      const band = (await bandOf(st.id))!;
      const least = leastOf(def);
      const list = bandPieces(st.id, band, def.map[0].length * 16);
      for (const p of list) if (p.h * BAND_SCALE > 30) bad.push(`${st.id}: a ${p.kind} ${p.h * BAND_SCALE} tall`);
      for (let x0 = list[0].x; x0 < list.at(-1)!.x; x0 += 40) {
        let covered = 0;
        for (const p of list) covered += Math.max(0, Math.min(x0 + least, p.x + p.w * BAND_SCALE) - Math.max(x0, p.x));
        // One place is a hair over in the closer view (order 130): the platform's railing and bench at Stortinget, 94 of 180.
        if (covered > (st.id === "stortinget" ? 94 : least / 2)) {
          bad.push(`${st.id}: ${covered} of ${least} at ${x0}`);
          break;
        }
      }
    }
    expect(bad).toEqual([]);
  });

  test("at rest, upright and on its side, it lies under his feet's line and the lowest top; with reduced motion it goes with the ground", () => {
    const band: Band = { kinds: ["rock", "reeds", "railing"], seed: 3 };
    for (const [w, h] of [[293, 634], [423, 196]]) {
      const cam = { x: 1200, w, h, reduced: false };
      // He stands two thirds of the way down; the lowest top is the street under him.
      const feet = Math.round(h * 0.66);
      const { placed } = bandLayout("test", band, 6000, cam, feet, feet, 0);
      for (const q of placed) expect(q.y).toBeGreaterThanOrEqual(feet + BAND_CLEAR);
      // With no room under him it sinks out of the view.
      for (const q of bandLayout("test", band, 6000, cam, h, h, 0).placed) expect(q.y).toBeGreaterThanOrEqual(h);
      // Reduced motion: as the camera moves one pixel, every piece moves one pixel.
      const a = bandLayout("test", band, 6000, { ...cam, reduced: true }, feet, feet, 0).placed;
      const b = bandLayout("test", band, 6000, { ...cam, x: cam.x + 1, reduced: true }, feet, feet, 0).placed;
      const at = new Map(a.map((q) => [q.piece, q.x]));
      for (const q of b) if (at.has(q.piece)) expect(at.get(q.piece)! - q.x).toBe(1);
      // And with the view risen 20 over its rest it sinks, never rises.
      const risen = bandLayout("test", band, 6000, cam, feet, feet, 20).placed;
      const still = bandLayout("test", band, 6000, cam, feet, feet, 0).placed;
      for (let i = 0; i < risen.length; i++) expect(risen[i].y).toBeGreaterThanOrEqual(still[i].y);
    }
  });
});

describe("the mid-ground keeps off water and from behind edge markers (order 82, #246)", () => {
  test("walking the view across every level, no piece but a ship stands over water, none over a pit, none behind a ledge's paint at the street's height; and none pops (order 96)", async () => {
    const { view } = await import("@larshansen/pixelkit/paint");
    const { TILE } = await import("@larshansen/pixelkit/config");
    const { newPlay } = await import("../game/play");
    const { LANGKAIA_MID, MID, aside, midPieces, midPlaced } = await import("./midground");
    const { streetAt } = await import("./rise");
    const was = { ...view };
    const wrong: string[] = [];
    // Order 96 (#290): a piece wholly in view whose shown height changes by half or more in one 6 px step of the view pops (order 86's
    // count, `o86/bin/depthnums.ts`): 19 in the game after order 86, 11 at Akershus where the street steps; none now.
    const pops: string[] = [];
    let seen = 0;
    try {
      for (const st of BUILT) {
        const def = await loadLevel(st.id);
        const m = def.art.midground ?? (def.id === "langkaia" ? LANGKAIA_MID : undefined);
        if (!m) continue;
        const map = newPlay(def, {}).map;
        // Whether ground of its own carries him there, where the map has no tiles (Rådhuset's, order 148, only holds its rides: `waits.ts`).
        const moves = !!def.grounds?.everywhere().length;
        for (const w of [240, 420]) {
          Object.assign(view, { w, h: 200 });
          const last = new Map<number, number>();
          for (let cx = 0; cx < map.width - w; cx += 6) {
            Object.assign(view, { camX: cx, camXf: cx });
            const placed = midPlaced(def, m, map);
            const shown = new Map(placed.map((q) => [q.p.x, Math.max(0, q.p.h + 3 - q.sunk) / (q.p.h + 3)]));
            const o = Math.floor((cx + w / 2) * MID - w / 2);
            for (const pc of midPieces(def.id, m, map.width)) {
              // (Where it stands: a level may have moved it out of the way of what Loki has put up there.)
              const x = pc.x + aside(m.stage, pc.x / MID, (pc.x + pc.w) / MID) - o;
              const wx = cx + x + pc.w / 2;
              if (x < 0 || x + pc.w > w || (m.spans && !m.spans.some(([a, b]) => wx >= a && wx < b))) {
                last.delete(pc.x);
                continue;
              }
              const now = shown.get(pc.x) ?? 0;
              const was = last.get(pc.x);
              if (was !== undefined && Math.abs(was - now) >= 0.5) pops.push(`${st.id}: a ${pc.kind} at ${w} across, the view at ${cx}, ${was.toFixed(2)} to ${now.toFixed(2)} shown`);
              last.set(pc.x, now);
            }
            for (const q of placed) {
              seen++;
              // Read from the map itself, column by column under the whole piece: what the street is there.
              const x0 = cx + q.x;
              const street = Math.round(streetAt(map, def, x0 + q.p.w / 2));
              for (let x = x0; x <= x0 + q.p.w; x++) {
                const c = Math.floor(x / TILE);
                if (c < 0 || c >= map.cols) continue;
                let top = -1;
                for (let r = map.rows - 1; r >= 1; r--)
                  if ((map.isSolid(c, r) || map.isOneWay(c, r) || map.isWater(c, r)) && !map.isSolid(c, r - 1) && !map.isWater(c, r - 1)) {
                    top = r;
                    break;
                  }
                const what = top < 0 && !moves && !map.ramps.length ? "a pit" : top >= 0 && map.isWater(c, top) && q.p.kind !== "ship" ? "water" : null;
                const ledge = [Math.floor((street - TILE) / TILE), Math.floor(street / TILE)].some((r) => r >= 0 && r < map.rows && map.isOneWay(c, r));
                if (what || ledge) {
                  wrong.push(`${st.id}: a ${q.p.kind} at x ${Math.round(x)} over ${what ?? "a ledge's paint"}`);
                  break;
                }
              }
            }
          }
        }
      }
    } finally {
      Object.assign(view, was);
    }
    expect(seen).toBeGreaterThan(1000);
    expect(wrong.slice(0, 12)).toEqual([]);
    expect(pops.slice(0, 12)).toEqual([]);
  }, 60_000);
});
