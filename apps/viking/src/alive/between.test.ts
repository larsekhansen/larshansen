import { describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { newPlay } from "../game/play";
import { BUILT, loadLevel } from "../levels/index";
import { LANGKAIA_BETWEEN, betweenPlaced, drawBetween, type BetweenPiece } from "./between";
import { deckAt, openAt, streetAt, surfaceAt } from "./rise";
import { UNDER_DECK } from "./midground";

/** A canvas that keeps only which pixels are covered, with rectangular clips (the layer cuts a piece at the street's line by one). */
function covered(w: number, h: number) {
  const al = new Uint8Array(w * h);
  let clip = { x0: 0, y0: 0, x1: w, y1: h };
  let path: typeof clip | null = null;
  const stack: (typeof clip)[] = [];
  const ctx = {
    globalAlpha: 1,
    globalCompositeOperation: "source-over",
    fillStyle: "#000",
    canvas: { width: w, height: h },
    save: () => void stack.push({ ...clip }),
    restore: () => void (clip = stack.pop() ?? { x0: 0, y0: 0, x1: w, y1: h }),
    beginPath: () => void (path = null),
    rect: (x: number, y: number, rw: number, rh: number) => void (path = { x0: x, y0: y, x1: x + rw, y1: y + rh }),
    clip: () => {
      if (path) clip = { x0: Math.max(clip.x0, path.x0), y0: Math.max(clip.y0, path.y0), x1: Math.min(clip.x1, path.x1), y1: Math.min(clip.y1, path.y1) };
    },
    fillRect(x: number, y: number, rw: number, rh: number) {
      const x0 = Math.max(clip.x0, Math.round(x));
      const x1 = Math.min(clip.x1, Math.round(x + rw));
      const y0 = Math.max(clip.y0, Math.round(y));
      const y1 = Math.min(clip.y1, Math.round(y + rh));
      for (let yy = y0; yy < y1; yy++) for (let xx = x0; xx < x1; xx++) al[yy * w + xx] = 1;
    }
  };
  return { ctx: new Proxy(ctx, { get: (o, k) => (k in o ? o[k as keyof typeof o] : () => undefined) }) as unknown as CanvasRenderingContext2D, al };
}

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

  // Order 104 (#367 item 3, ADR 0086): on Gamlebyen's quay of planks a lamp post and a tree's trunk showed their foot through the gap
  // under the deck, standing in the water. Where the street is a deck over water or a gap (or a pit), nothing of the layer is drawn below
  // the deck's own planks (`UNDER_DECK` under the street's line; a deck is five rows): a piece behind one is cut there.
  test("nothing of it shows through a gap under the street: no pixel under the deck's planks where the lane's ground is not solid (order 104)", async () => {
    const was = { ...view };
    const through: string[] = [];
    let looked = 0;
    try {
      for (const id of [...BUILT.map((s) => s.id), "encore"]) {
        const def = await loadLevel(id);
        const b = def.art.between ?? (id === "langkaia" ? LANGKAIA_BETWEEN : undefined);
        if (!b) continue;
        const map = newPlay(def, {}).map;
        const w = 420;
        const h = 200;
        let seen = 0;
        for (let cx = 0; cx < map.width - w; cx += 8) {
          const cy = Math.round(streetAt(map, def, cx + w / 2) - 130);
          Object.assign(view, { w, h, reduced: false, camX: cx, camXf: cx, camY: cy, camYf: cy });
          const c = covered(w, h);
          target(c.ctx);
          drawBetween(def, b, map, "night");
          for (let x = 0; x < w; x++) {
            const wx = cx + x;
            if (!deckAt(map, def, wx) && !openAt(map, def, wx)) continue;
            looked++;
            // The deck's own top where it is higher than the street's eased line (beside a lower quay or the water).
            const top = deckAt(map, def, wx) ? Math.min(Math.round(streetAt(map, def, wx)), surfaceAt(map, def, wx)) : Math.round(streetAt(map, def, wx));
            const line = top - cy + UNDER_DECK - 1;
            let n = 0;
            for (let y = Math.max(0, line + 1); y < h; y++) n += c.al[y * w + x];
            if (n && seen++ < 3) through.push(`${id}: ${n} px under the line at x ${wx}, the view at ${cx}`);
          }
        }
      }
    } finally {
      Object.assign(view, was);
    }
    console.log(`The layer between over decks, gaps and pits: ${looked} columns looked at, ${through.length} showing through`);
    expect(looked).toBeGreaterThan(1000);
    expect(through).toEqual([]);
  }, 120_000);
});

