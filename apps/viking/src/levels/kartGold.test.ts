import { afterAll, describe, expect, test } from "bun:test";
import { target, view } from "@larshansen/pixelkit/paint";
import { fresh, type Progress } from "../game/progress";
import "../alive/things";
import { ORDER } from "./index";
import { LINE_Y, STATIONS, kartDef, stationX } from "./kart";
import { goldOver, kartArt } from "./kartArt";
import { GOLD_AT, before, gold, landed } from "./kartGold";
import type { View } from "./types";

// Order 144 (ADR 0124): the map shows where the gold is, by the stations he has cleared and by no others; and what he brings back falls
// into its empty place while he looks, once.

const was = { ...view };
afterAll(() => void Object.assign(view, was));
type Px = { x: number; y: number; w: number; h: number; c: string };

/** What the map draws at step `t` within the gold's place at each station: by station, the colours of it. */
function look(p: Progress, t: number, camX = 0, reduced = false): Set<string>[] {
  Object.assign(view, { w: camX ? 235 : 1700, h: 300, camX, camY: 0, camXf: camX, camYf: 0, k: 1, dpr: 1, reduced });
  const got: Px[] = [];
  const g = {
    globalAlpha: 1, fillStyle: "", strokeStyle: "", lineWidth: 1, globalCompositeOperation: "source-over",
    save() {}, restore() {}, beginPath() {}, arc() {}, clip() {}, rect() {}, stroke() {}, fill() {}, moveTo() {}, lineTo() {}, closePath() {}, drawImage() {},
    fillRect: (x: number, y: number, w: number, h: number) => void got.push({ x: x + view.camX, y: y + view.camY, w, h, c: String(g.fillStyle) })
  };
  target(g as unknown as CanvasRenderingContext2D);
  const v = { t, alpha: 1, now: new Date("2026-06-10T12:00:00Z"), him: { x: 0, y: 0 }, sky: { phase: "day", snow: 0 }, doors: new Map(), flags: [], enemies: [], troll: null, flourish: null, cleared: p.cleared } as unknown as View;
  kartDef(p, kartArt).art.back!(v);
  return STATIONS.map((_, i) => {
    const [x, y] = [stationX(i) + GOLD_AT.x, LINE_Y + GOLD_AT.y - goldOver(i)];
    return new Set(got.filter((r) => r.w <= 8 && r.h <= 8 && r.x >= x && r.x + r.w <= x + 12 && r.y >= y && r.y + r.h <= y + 12).map((r) => r.c));
  });
}
const kind = (s: Set<string>): string => (s.has("#dbb775") || [...s].some((c) => /^#c8902a/i.test(c)) ? "gold" : [...s].some((c) => c.startsWith("rgba(31, 26, 23")) ? "empty" : "nothing");
const has = (cleared: string[], bracteates: string[]): Progress => ({ ...fresh(), cleared, bracteates });

describe("the map shows where the gold is", () => {
  test("by every cleared station the gold or its empty place, and nothing by one not cleared, though he took its gold", () => {
    before([...ORDER]);
    const p = has(ORDER.slice(0, 5), [ORDER[0], ORDER[3], ORDER[5]]);
    expect(look(p, 100).map(kind)).toEqual(["gold", "empty", "empty", "gold", "empty", ...ORDER.slice(5).map(() => "nothing")]);
    expect(look(has([], []), 100).map(kind)).toEqual(ORDER.map(() => "nothing"));
    expect(look(has([...ORDER], [...ORDER]), 100).map(kind)).toEqual(ORDER.map(() => "gold"));
  });

  test("every one found is a sight of its own: the string they hang on, beads at both sides of each loop", () => {
    const beads = (bracteates: string[]) => {
      const got: string[] = [];
      target({ globalAlpha: 1, fillStyle: "", fillRect(_x: number, y: number, w: number) { if (y < LINE_Y + GOLD_AT.y - 2 && w === 2) got.push(String((this as { fillStyle: string }).fillStyle)); } } as unknown as CanvasRenderingContext2D);
      Object.assign(view, { w: 1700, h: 300, camX: 0, camY: 0, reduced: true });
      gold(4, stationX(4), LINE_Y, 100, bracteates, "rgba(31, 26, 23, 0.5)", "rgba(220, 228, 255, 0.45)");
      return got.length;
    };
    expect([beads([...ORDER]), beads(ORDER.slice(0, 15))]).toEqual([4, 0]);
  });
});

describe("what he brings back falls into its place", () => {
  test("once, while he looks, with its small sound as it lands", async () => {
    // A map of its own, which has not been seen.
    const own = await import(`./kartGold?fresh=${Date.now()}`).catch(() => null);
    const m = (own ?? (await import("./kartGold"))) as typeof import("./kartGold");
    const id = ORDER[2];
    m.before([ORDER[0]]);
    const p = [ORDER[0], id];
    const seen: string[] = [];
    const sounds: number[] = [];
    const frame = (t: number) => {
      const got: string[] = [];
      Object.assign(view, { w: 235, h: 300, camX: stationX(2) - 100, camY: 0, camXf: 0, camYf: 0, k: 1, dpr: 1, reduced: false });
      const g = { globalAlpha: 1, fillStyle: "", fillRect: (_x: number, y: number) => void (y >= LINE_Y + GOLD_AT.y && got.push(String(g.fillStyle))) };
      target(g as unknown as CanvasRenderingContext2D);
      m.gold(2, stationX(2), LINE_Y, t, p, "rgba(31, 26, 23, 0.5)", "rgba(220, 228, 255, 0.45)");
      const at = m.landed(t, stationX);
      if (at !== null) sounds.push(t);
      return got.some((c) => c.startsWith("rgba(31")) ? "empty" : "gold";
    };
    for (let t = 0; t < 200; t++) seen.push(frame(t));
    const first = seen.indexOf("gold");
    expect([seen.slice(0, first).every((s) => s === "empty"), seen.slice(first).every((s) => s === "gold"), sounds]).toEqual([true, true, [first]]);
    expect(first).toBeGreaterThan(40);
    expect(first).toBeLessThan(120);
    // Come back to the map: it hangs there, still and quiet.
    expect([0, 1, 60, 76].map(frame)).toEqual(["gold", "gold", "gold", "gold"]);
    expect(sounds.length).toBe(1);
  });

  test("nothing falls that he had when he came", () => {
    expect(landed(76, stationX)).toBeNull();
  });
});
