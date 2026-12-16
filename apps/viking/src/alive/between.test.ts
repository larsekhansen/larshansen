import { describe, expect, test } from "bun:test";
import { view } from "@larshansen/pixelkit/paint";
import { newPlay } from "../game/play";
import { BUILT, loadLevel } from "../levels/index";
import { LANGKAIA_BETWEEN, betweenPlaced, type BetweenPiece } from "./between";

// Order 103 (ADR 0085): the layer between the mid-ground and the lane (`alive/between.ts`). Every level and the encore names its own
// things; none of them pops: a piece wholly in view keeps how much of it shows within half of itself from one 6 px step of the view to
// the next (it sinks behind the street where it comes near a pit, water or a ledge's paint, as the mid-ground's pieces do: order 86).

describe("the layer between (order 103)", () => {
  test("every level and the encore names the things that stand close behind him", async () => {
    const none: string[] = [];
    for (const id of [...BUILT.map((s) => s.id), "encore"]) {
      const def = await loadLevel(id);
      const b = def.art.between ?? (id === "langkaia" ? LANGKAIA_BETWEEN : undefined);
      if (!b || !b.kinds.length) none.push(id);
    }
    expect(none).toEqual([]);
  });

  test("no piece of it pops: wholly in view, it never shows half of itself more or less from one 6 px step of the view to the next", async () => {
    const was = { ...view };
    const pops: string[] = [];
    let seen = 0;
    try {
      for (const id of [...BUILT.map((s) => s.id), "encore"]) {
        const def = await loadLevel(id);
        const b = def.art.between ?? (id === "langkaia" ? LANGKAIA_BETWEEN : undefined);
        if (!b) continue;
        const map = newPlay(def, {}).map;
        for (const w of [240, 420]) {
          Object.assign(view, { w, h: 200, reduced: false });
          let last = new Map<BetweenPiece, { x: number; shown: number }>();
          for (let cx = 0; cx < map.width - w; cx += 6) {
            Object.assign(view, { camX: cx, camXf: cx });
            const now = new Map(betweenPlaced(def, b, map).map((q) => [q.p, { x: q.x, shown: Math.max(0, q.p.h + 2 - q.sunk) / (q.p.h + 2) }]));
            for (const [p, a] of last) {
              if (a.x < 4 || a.x + p.w > w - 4) continue;
              const n = now.get(p);
              seen++;
              if (Math.abs((n?.shown ?? 0) - a.shown) >= 0.5) pops.push(`${id}: a ${p.kind} at ${w} across, the view at ${cx}, ${a.shown.toFixed(2)} to ${n ? n.shown.toFixed(2) : "gone"} shown`);
            }
            last = now;
          }
        }
      }
    } finally {
      Object.assign(view, was);
    }
    console.log(`The layer between: ${seen} pieces followed from step to step, ${pops.length} popped`);
    expect(seen).toBeGreaterThan(1000);
    expect(pops).toEqual([]);
  }, 120_000);
});
