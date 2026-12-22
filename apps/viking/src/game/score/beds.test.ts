import { describe, expect, test } from "bun:test";
import type { Layer, Sfx } from "@larshansen/pixelkit/sfx";
import { ITEMS } from "../../listen";
import { AT_HOUR, BEDS, HOURS, SNOWED, bedId, bedLoop, bedOf, heardIn, weatherOf, type BedKind } from "./beds";
import { TURN, heard, type Heard, type Seen } from "./heard";

// Order 119 (#218, ADR 0099): a bed by the hour and the weather.
const KINDS = Object.keys(BEDS) as BedKind[];
const loudness = (id: string) => {
  const b = bedOf(id);
  return b.floors.reduce((s, f) => s + f[3], 0) + b.events.reduce((s, [, parts]) => s + parts.reduce((t, p) => t + (p[0] === "t" ? p[5] : p[4]), 0), 0) / b.cycle;
};
const pitch = (id: string) => bedOf(id).floors.reduce((s, f) => s + f[1], 0);

describe("a bed by the hour and the weather (order 119)", () => {
  test("as written where it was written: every kind by day, clear (the forest at night), is the bed itself", () => {
    for (const k of KINDS.filter((k) => k !== "forest")) expect(bedOf(bedId(k, { hour: "day" }))).toBe(BEDS[k]);
    expect(bedOf(bedId("forest", { hour: "night" }))).toBe(BEDS.forest);
    for (const k of KINDS.filter((k) => k !== "forest")) expect(bedId(k, { hour: "day", snow: false })).toBe(k);
    expect(bedId("forest", { hour: "night" })).toBe("forest");
    expect(bedId("forest", { hour: "twilight" })).toBe("forest");
    expect(bedId("harbour")).toBe("harbour");
    expect(bedId("tunnel", { hour: "night", snow: true, rain: true })).toBe("tunnel");
    expect(bedId("snow", { hour: "day", snow: true })).toBe("snow");
    expect(weatherOf("harbour@night+snow")).toEqual({ kind: "harbour", w: { hour: "night", snow: true, rain: false } });
  });

  test("nothing in any of them can be taken for something in the game: only floors, swells, bursts, short chirps and a hoot", () => {
    for (const k of KINDS)
      for (const w of heardIn(k)) {
        const b = bedOf(bedId(k, w));
        expect(b.floors.length).toBeLessThanOrEqual(2);
        for (const [t, parts] of b.events) {
          expect(t).toBeGreaterThanOrEqual(0);
          expect(t).toBeLessThan(b.cycle);
          for (const p of parts) {
            expect(["s", "n", "t", "h"]).toContain(p[0]);
            // A bird is a short sine chirp, high: no bell (a struck note that rings), no gull's call, no swan's honk (square).
            if (p[0] === "t") expect([p[1], p[4] <= 0.2, Math.min(p[2], p[3]) >= 2000]).toEqual(["sine", true, true]);
            if (p[0] === "h") expect([p[1], p[2] < 500]).toEqual(["sine", true]);
          }
        }
        // Every event ends inside the cycle (the seam is only the floor).
        const l = bedLoop(b);
        expect(l.loop).toBe(BEDS[k].cycle);
      }
  });

  test("at night quieter, darker and sparser, its day birds gone; at dusk between; in snow muffled; the river's water kept", () => {
    for (const k of KINDS.filter((k) => k !== "tunnel" && k !== "forest")) {
      const [day, dusk, night] = (["day", "evening", "night"] as const).map((hour) => bedId(k, { hour }));
      expect(loudness(night)).toBeLessThan(loudness(dusk));
      expect(loudness(dusk)).toBeLessThan(loudness(day));
      expect(pitch(night)).toBeLessThan(pitch(dusk));
      expect(pitch(dusk)).toBeLessThan(pitch(day));
      const birds = (id: string) => bedOf(id).events.filter(([, ps]) => ps.every((p) => p[0] === "t")).length;
      expect(birds(night)).toBe(0);
      expect(birds(dusk)).toBeLessThanOrEqual(birds(day));
      if (k === "river") expect(bedOf(night).events.length).toBe(BEDS.river.events.length);
      else expect(bedOf(night).events.length).toBeLessThan(BEDS[k].events.length);
    }
    // The forest: its owl only after dark; by day birds and no owl.
    const owl = (id: string) => bedOf(id).events.some(([, ps]) => ps.some((p) => p[0] === "h"));
    expect([owl(bedId("forest", { hour: "day" })), owl(bedId("forest", { hour: "evening" })), owl("forest")]).toEqual([false, false, true]);
    // The park by night: an owl in its trees.
    expect(owl(bedId("park", { hour: "night" }))).toBe(true);
    // Snow: every filter lower, softer.
    for (const k of ["harbour", "street", "forest", "river", "park", "lake"] as BedKind[]) {
      const id = bedId(k, { hour: "night", snow: true });
      expect(pitch(id)).toBeCloseTo(pitch(bedId(k, { hour: "night" })) * SNOWED.dark, 6);
      expect(loudness(id)).toBeLessThan(loudness(bedId(k, { hour: "night" })));
    }
    // Rain far off: a hiss in place of the harbour's highest floor.
    expect(bedOf(bedId("harbour", { hour: "day", rain: true })).floors.map((f) => f[1])).toEqual([420, 5200]);
    // The tunnel hears no hour.
    for (const h of HOURS) expect(AT_HOUR.tunnel[h]).toEqual(AT_HOUR.tunnel.day);
  });

  test("the listening page offers every bed at every hour and weather it can be played in, in both languages", () => {
    const ids = ITEMS.map((i) => i.id);
    for (const k of KINDS) for (const w of heardIn(k)) expect(ids).toContain(`bed-${bedId(k, w)}`);
    expect(new Set(ids).size).toBe(ids.length);
  });

  test("the bed follows the hour while he plays: the new one comes in over TURN from the old one's place, the old goes down over the same", () => {
    const made: (Layer & { ended: boolean; moves: [number, number | undefined][]; notes: number })[] = [];
    const bus = {
      now: 1 as number | null,
      ducks: true,
      layer(level: number) {
        let at = level;
        const l = {
          ended: false,
          moves: [] as [number, number | undefined][],
          notes: 0,
          play: () => void l.notes++,
          floor: () => undefined,
          fade: (to: number, secs?: number) => void (l.moves.push([to, secs]), (at = to)),
          end: (secs?: number) => void (l.moves.push([0, secs]), (l.ended = true), (at = 0)),
          get level() {
            return at;
          }
        };
        made.push(l);
        return l;
      }
    };
    const sfx = { muted: false, bus, play: () => undefined, voice: () => undefined, toggleMute: () => false } as unknown as Sfx;
    const sky = { phase: "day", snow: false };
    const lvl: Heard = { def: { id: "langkaia", bed: "harbour" }, play: { lives: 3, body: { x: 0 } }, map: false, skies: { sky } };
    const playing: Seen = { mode: "play", finished: false, card: null };
    for (let t = 1; t < 5; t += 1 / 30) ((bus.now = t), heard(sfx, lvl, playing));
    const first = made.length;
    sky.phase = "night";
    for (let t = 5; t < 12; t += 1 / 30) ((bus.now = t), heard(sfx, lvl, playing));
    // One new layer (the night's bed), and the day's ended over TURN.
    const ended = made.filter((l) => l.ended);
    expect(made.length).toBe(first + 1);
    expect(ended.length).toBe(1);
    expect(ended[0].moves.at(-1)).toEqual([0, TURN]);
    expect(made.at(-1)!.moves[0]).toEqual([1, TURN]);
    expect(made.at(-1)!.notes).toBeGreaterThan(0);
  });
});
