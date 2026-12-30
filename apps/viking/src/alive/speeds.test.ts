import { describe, expect, test } from "bun:test";
import { BUILT } from "../levels/index";
import { AT, SEEN } from "./speedcount";

// Order 103 (V5.1-3, ADR 0085): the distinct speeds that carry something on the screen in every level and the encore, on its side
// (844 x 390) and upright (390 x 844), counted along its scripted route at `AT` places (`alive/speedcount.ts`: a canvas with nothing on
// the screen does not count, a receding plane is one speed, the kit's own sky is not counted, the tall sky's speeds are upright). The
// table is printed; each level is held at its count: a level may gain speeds, never lose them.

type Seen = { anywhere: (number | string)[]; most: (number | string)[]; sky: (number | string)[]; places: number; seen: [number | string, number][] };

/**
 * Each level's count anywhere along its route and across most of it (half its places or more), on its side and upright: what it may not
 * fall under. Order 103's after (its before: `tools/review/o103/speeds-before.md`).
 */
// Order 130 (ADR 0109): drawn closer upright, three of these are one or two lower than order 103 left them, the view showing less at once:
// Slottet's across most of it 20 before, Akerselva's anywhere 22, Ekeberg's across most of it 19.
// Order 148: Rådhuset's across most of it on its side 11 before. He no longer stands in the towers, where the layer at 0.4 is in view (with
// 24 places it is 11, before and after).
const HELD: Record<string, { side: number; upright: number; mostSide: number; mostUpright: number }> = {
  langkaia: { side: 12, upright: 31, mostSide: 11, mostUpright: 30 },
  akershus: { side: 13, upright: 23, mostSide: 7, mostUpright: 19 },
  radhuset: { side: 12, upright: 20, mostSide: 10, mostUpright: 20 },
  slottet: { side: 12, upright: 23, mostSide: 11, mostUpright: 19 },
  holmenkollen: { side: 11, upright: 28, mostSide: 9, mostUpright: 28 },
  akerselva: { side: 12, upright: 20, mostSide: 10, mostUpright: 19 },
  nordmarka: { side: 10, upright: 31, mostSide: 9, mostUpright: 28 },
  stortinget: { side: 11, upright: 11, mostSide: 7, mostUpright: 9 },
  ekeberg: { side: 11, upright: 19, mostSide: 10, mostUpright: 18 },
  nabolaget: { side: 10, upright: 29, mostSide: 10, mostUpright: 28 },
  bygdoy: { side: 11, upright: 25, mostSide: 11, mostUpright: 23 },
  vigelandsparken: { side: 11, upright: 24, mostSide: 11, mostUpright: 24 },
  korketrekkeren: { side: 11, upright: 25, mostSide: 11, mostUpright: 25 },
  ostensjovannet: { side: 11, upright: 34, mostSide: 11, mostUpright: 34 },
  bjorvika: { side: 11, upright: 25, mostSide: 9, mostUpright: 25 },
  gamlebyen: { side: 11, upright: 32, mostSide: 9, mostUpright: 30 },
  encore: { side: 10, upright: 24, mostSide: 10, mostUpright: 21 },
};

// Order 148: one fewer than in the table. Nothing in Slottet is changed: the route goes on from the second dig sooner, so the places fall
// elsewhere and none of them is by the one thing in front that goes at 1.75 (with 36 places instead of `AT` it is 23, before and after).
HELD.slottet.upright = 22;

async function measured(ids: string[]): Promise<Map<string, { side: Seen; upright: Seen }>> {
  const out = new Map<string, { side: Seen; upright: Seen }>();
  const queue = [...ids];
  const n = Math.min(4, navigator.hardwareConcurrency || 4, queue.length);
  await Promise.all(
    Array.from({ length: n }, async () => {
      const w = new Worker(new URL("./speeds.worker.ts", import.meta.url).href);
      try {
        for (let id = queue.shift(); id; id = queue.shift()) {
          const got = await new Promise<{ id: string; side: Seen; upright: Seen }>((done, fail) => {
            w.onmessage = (e) => done(e.data);
            w.onerror = (e) => fail(e);
            w.postMessage({ id });
          });
          out.set(id, got);
        }
      } finally {
        w.terminate();
      }
    })
  );
  return out;
}

const name = (k: number | string) => (typeof k === "number" ? String(k) : k.replace(/^plane ([0-9.]+) .*/, "plane@$1"));

describe("the speeds (order 103, V5.1-3)", () => {
  test("every level and the encore keeps the distinct speeds it carries on the screen, on its side and upright", async () => {
    const ids = [...BUILT.map((s) => s.id), "encore"];
    const got = await measured(ids);
    const table: string[] = [];
    const wrong: string[] = [];
    for (const id of ids) {
      const g = got.get(id)!;
      const upSky = g.upright.anywhere.filter((k) => g.upright.sky.includes(k) && !g.side.anywhere.includes(k)).length;
      table.push(
        `${id}: on its side ${g.side.anywhere.length} (most of it ${g.side.most.length}: ${g.side.most.map(name).join(", ")}${g.side.anywhere.length > g.side.most.length ? `; seldom ${g.side.anywhere.filter((k) => !g.side.most.includes(k)).map(name).join(", ")}` : ""}); upright ${g.upright.anywhere.length} (most of it ${g.upright.most.length}; the tall sky's own ${upSky})`
      );
      const held = HELD[id];
      if (!held) continue;
      if (g.side.anywhere.length < held.side) wrong.push(`${id}: on its side ${g.side.anywhere.length} speeds, fewer than the ${held.side} held`);
      if (g.upright.anywhere.length < held.upright) wrong.push(`${id}: upright ${g.upright.anywhere.length} speeds, fewer than the ${held.upright} held`);
      if (g.side.most.length < held.mostSide) wrong.push(`${id}: on its side ${g.side.most.length} speeds across most of it, fewer than the ${held.mostSide} held`);
      if (g.upright.most.length < held.mostUpright) wrong.push(`${id}: upright ${g.upright.most.length} speeds across most of it, fewer than the ${held.mostUpright} held`);
    }
    console.log(`The speeds that carry something on the screen (${AT} places along each route, ${SEEN} pixels or more seen):\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
  }, 300_000);
});
