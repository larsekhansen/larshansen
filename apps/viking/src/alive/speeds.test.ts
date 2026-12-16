import { describe, expect, test } from "bun:test";
import { BUILT } from "../levels/index";
import { AT, SEEN } from "./speedcount";

// Order 103 (V5.1-3, ADR 0085): the distinct speeds that carry something on the screen in every level and the encore, on its side
// (844 x 390) and upright (390 x 844), counted along its scripted route at `AT` places (`alive/speedcount.ts`: a canvas with nothing on
// the screen does not count, a receding plane is one speed, the kit's own sky is not counted, the tall sky's speeds are upright). The
// table is printed; each level is held at its count: a level may gain speeds, never lose them.

type Seen = { anywhere: (number | string)[]; most: (number | string)[]; sky: (number | string)[]; places: number; seen: [number | string, number][] };

/** Each level's count (anywhere along its route), on its side and upright: what it may not fall under. Order 103's before. */
const HELD: Record<string, { side: number; upright: number }> = {
  langkaia: { side: 10, upright: 29 },
  akershus: { side: 10, upright: 20 },
  radhuset: { side: 10, upright: 18 },
  slottet: { side: 10, upright: 21 },
  holmenkollen: { side: 8, upright: 25 },
  akerselva: { side: 10, upright: 20 },
  nordmarka: { side: 8, upright: 29 },
  stortinget: { side: 8, upright: 8 },
  ekeberg: { side: 9, upright: 17 },
  nabolaget: { side: 8, upright: 27 },
  bygdoy: { side: 9, upright: 23 },
  vigelandsparken: { side: 9, upright: 22 },
  korketrekkeren: { side: 9, upright: 23 },
  ostensjovannet: { side: 9, upright: 32 },
  bjorvika: { side: 9, upright: 23 },
  gamlebyen: { side: 8, upright: 29 },
  encore: { side: 8, upright: 22 },
};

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
    }
    console.log(`The speeds that carry something on the screen (${AT} places along each route, ${SEEN} pixels or more seen):\n  ${table.join("\n  ")}`);
    expect(wrong).toEqual([]);
  }, 300_000);
});
