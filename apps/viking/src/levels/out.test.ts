import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { expect, test } from "bun:test";
import type { Move } from "../game/bot";
import { newPlay, stepPlay } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { AKERSHUS } from "./akershus";
import { ORDER, loadLevel } from "./index";
import * as R from "./routes";
import { SLOTTET } from "./slottet";
import type { LevelDef } from "./types";
import { wander, ways } from "./ways";

// Whoever falls in gets out again (order 151). The chamber under Karl Johan had a ledge with the street right over it: of a hundred and fifty who ran and
// jumped about down there without a plan ninety-eight were there yet after twenty seconds, and one who played it thought that Jump had stopped working.

const rnd = (s: number) => () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;

/** Steps till one who has no plan stands on the street again, or `most`. */
function outIn(seed: number, most: number) {
  const r = rnd(seed * 7919 + 13);
  const p = newPlay(SLOTTET);
  Object.assign(p.body, { x: 2100 + r() * 112, y: 418, vx: 0, vy: 0, onGround: true });
  let [dir, turns, holds, gap] = [0, 0, 0, 20];
  for (let i = 0; i < most; i++) {
    if (--turns <= 0) {
      const q = r();
      dir = q < 0.42 ? 1 : q < 0.84 ? -1 : 0;
      turns = 12 + r() * 50;
    }
    const press = holds <= 0 && --gap <= 0;
    if (holds > 0) holds--;
    else if (press) (holds = 8 + r() * 26), (gap = 6 + r() * 40);
    stepPlay(p, { left: dir < 0, right: dir > 0, jumpHeld: holds > 0, jumpPressed: press });
    if (p.body.onGround && p.body.y + 14 <= 369) return i;
  }
  return most;
}

test("whoever falls into the chamber under Karl Johan and jumps about without a plan is soon out of it", () => {
  const most = 1200;
  const all = Array.from({ length: 40 }, (_, k) => outIn(k, most)).sort((a, b) => a - b);
  expect(all.filter((n) => n === most).length).toBeLessThanOrEqual(1);
  expect(all[20]).toBeLessThan(6 * 60);
});

// Every level (order 152, ADR 0142). `tools/review/ways.ts` has been through them all, and from every place he can come to more than half of those who have no plan are
// away in twenty seconds. That takes nearly four minutes, so it is asked again only of a level whose map is another than it was then. When you have changed a map and
// this is slow, or fails: run the tool on it, look at what it tells, and put the map's new number here.
const ASKED: Record<string, string> = {
  langkaia: "5zrkjn",
  akershus: "s3jvki",
  radhuset: "ba0bn7",
  slottet: "7nfmo2",
  holmenkollen: "1gd5k6n",
  akerselva: "j14cgu",
  nordmarka: "11g22h6",
  stortinget: "stk50y",
  ekeberg: "1w1txk0",
  nabolaget: "d5n8ft",
  bygdoy: "1n8hjn",
  vigelandsparken: "4dz22d",
  korketrekkeren: "nz84va",
  ostensjovannet: "1m9d671",
  bjorvika: "15e0g25",
  gamlebyen: "bsh857",
  encore: "eqlden"
};
const numberOf = (def: LevelDef) => Bun.hash.crc32(JSON.stringify([def.map, def.ramps ?? [], def.legend])).toString(36);
const POLE = 5;

for (const id of [...ORDER, "encore"])
  test(`${id}: wherever he falls in, he gets out`, async () => {
    const def = await loadLevel(id);
    if (ASKED[id] === numberOf(def)) return;
    const own = (R as unknown as { SNAPPY_OWN: Record<string, Move[]> }).SNAPPY_OWN[id] ?? (R as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];
    const last = def.id === "encore";
    const w = ways(() => newPlay(def, { feel: SNAPPY, pole: last || def.rune > POLE, shield: SHIELD_RULES, hasShield: last || def.rune > 10 }), own, true);
    expect(w.guide.run.state).toBe("done");
    expect(w.doubts.filter((q) => q.away < 0.5)).toEqual([]);
    throw new Error(`${id} has another map than when ways.ts went through it. Nothing is wrong with it: put "${numberOf(def)}" in ASKED`);
  }, 60_000);

test("and it would be told: the chamber at Slottet and the well at Akershus as they were", () => {
  const as = (def: LevelDef, rows: [number, number, string][]) => {
    const map = [...def.map];
    for (const [r, c, s] of rows) map[r] = map[r].slice(0, c) + s + map[r].slice(c + s.length);
    return { ...def, map };
  };
  const from = (def: LevelDef, c: number, r: number) => () => {
    const p = newPlay(def, { feel: SNAPPY });
    Object.assign(p.body, { x: c * 16, y: r * 16 - 14, vx: 0, vy: 0, onGround: true });
    return p;
  };
  const chamber = (def: LevelDef) => wander(from(def, 136, 27), (p) => p.body.y + 14 <= 369);
  const well = (def: LevelDef) => wander(from(def, 66, 38), (p) => p.body.y + 14 <= 561, 60);
  expect(chamber(SLOTTET)).toBeGreaterThan(0.9);
  expect(chamber(as(SLOTTET, [[23, 134, ".."], [25, 136, ".."]]))).toBeLessThan(0.6);
  expect(well(AKERSHUS)).toBeGreaterThan(0.55);
  expect(well(as(AKERSHUS, [[37, 66, "."], [37, 69, "."]]))).toBeLessThan(0.45);
});
