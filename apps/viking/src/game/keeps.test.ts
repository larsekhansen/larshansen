import { expect, test } from "bun:test";
import { carrierAt, carrierPeriod, carrierShown, rides } from "@larshansen/pixelkit/carrier";
import { CLASSIC, PLAYER, TILE, type Feel } from "@larshansen/pixelkit/config";
import { keep } from "@larshansen/pixelkit/keep";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { ORDER, loadLevel } from "../levels/index";
import type { LevelDef } from "../levels/types";
import { his, newPlay, stepPlay } from "./play";

// A jump keeps the speed of what it left (order 148, ADR 0129; the kit's `keep.test.ts` has the rule itself). What Lars said yes to: he jumps
// on the ferry and lands on the ferry. Here with the levels' own rides, both of his bodies, and the presses of somebody who has never seen
// the game: straight up, short or whole, from the middle of whatever is moving under him.

const NONE = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const BODIES: [string, Feel | undefined][] = [
  ["classic", undefined],
  ["snappy", SNAPPY]
];

test("both of his bodies have it, by the one line where a play is made; the kit's own numbers have it not", async () => {
  const def = await loadLevel("radhuset");
  for (const [, feel] of BODIES) expect(newPlay(def, { feel }).body.feel?.keep).toBe(keep);
  expect([CLASSIC.keep, SNAPPY.keep]).toEqual([undefined, undefined]);
  // The rest of a body is what it was, and one body is one thing however often it is asked for.
  expect({ ...his(SNAPPY), keep: undefined }).toEqual({ ...SNAPPY, keep: undefined });
  expect(his(SNAPPY)).toBe(his(SNAPPY));
  expect(his(his(SNAPPY))).toBe(his(SNAPPY));
});

/** Straight up from the middle of each ride that goes sideways, at up to `n` moments of its round. */
function jumps(def: LevelDef, feel: Feel | undefined, held: number, n = 24) {
  const bare = { ...def, enemies: [], cannons: [], hazards: [], zones: [], grounds: undefined };
  const out = { on: 0, higher: 0, past: [] as string[] };
  def.carriers.forEach((d, i) => {
    const round = carrierPeriod(d);
    for (let t = 600; t < 600 + round; t += Math.max(1, Math.ceil(round / n))) {
      const at = (k: number) => (carrierShown(d, k) ? carrierAt(d, k) : null);
      const [was, c, on] = [at(t - 12), at(t), at(t + 45)];
      // It goes sideways all the while, half a pixel a step at least, and no other way,
      if (!was || !c || !on || Math.abs(c.x - was.x) < 6 || Math.abs(on.x - c.x) < 22 || Math.sign(on.x - c.x) !== Math.sign(c.x - was.x) || Math.abs(on.y - was.y) > 4) continue;
      // and nothing he would fly into is over it on the way (the mouth of a tunnel).
      const cols = [Math.min(c.x, on.x) + d.w / 2 - PLAYER.w, Math.max(c.x, on.x) + d.w / 2 + PLAYER.w].map((x) => Math.floor(x / TILE));
      const rows = [c.y - 64, c.y - 2].map((y) => Math.floor(y / TILE));
      const map = newPlay(bare).map;
      let free = true;
      for (let q = cols[0]; q <= cols[1]; q++) for (let r = rows[0]; r <= rows[1]; r++) free &&= !map.isSolid(q, r);
      if (!free) continue;
      const p = newPlay(bare, { pole: true, feel });
      p.t = t - 12;
      Object.assign(p.body, { x: was.x + d.w / 2 - PLAYER.w / 2, y: was.y - PLAYER.h, onGround: true });
      for (let k = 0; k < 12; k++) stepPlay(p, NONE);
      // Something stood in his way (a wall it goes by), or it met another like it and he stands on both: not a jump from this one.
      const under = def.carriers.filter((q) => rides(q, p.t, p.body));
      if (!p.body.onGround || under.length !== 1 || under[0] !== d || Math.abs(p.body.x - (at(p.t)!.x + d.w / 2 - PLAYER.w / 2)) > 2) continue;
      let up = true;
      for (let k = 0; k < 90 && (up || !p.body.onGround); k++) {
        stepPlay(p, { ...NONE, jumpHeld: k < held, jumpPressed: k === 0 });
        up = k < 3;
        if (p.hurt) break;
      }
      if (rides(d, p.t, p.body)) out.on++;
      else if (p.body.onGround && p.body.y + PLAYER.h < c.y - 4) out.higher++;
      else out.past.push(`${def.id} ride ${i} at ${t}: ${Math.round(p.body.x - (at(p.t)?.x ?? 0))} of ${d.w}`);
    }
  });
  return out;
}

for (const [name, feel] of BODIES)
  test(`${name}: straight up off anything that goes sideways, in every level, he comes down on it`, async () => {
    const met: string[] = [];
    const past: string[] = [];
    for (const id of [...ORDER, "encore"]) {
      const def = await loadLevel(id);
      const [short, whole] = [4, 40].map((held) => jumps(def, feel, held));
      if (short.on) met.push(id);
      past.push(...short.past, ...whole.past);
      if (process.env.TELL && short.on) console.log(name, id, "short", short.on, short.higher, short.past.length, "whole", whole.on, whole.higher, whole.past.length);
    }
    expect(past).toEqual([]);
    // Every level that has such a ride was jumped in.
    expect(met).toEqual(["langkaia", "radhuset", "slottet", "holmenkollen", "akerselva", "nordmarka", "stortinget", "ekeberg", "nabolaget", "bygdoy", "bjorvika"]);
  }, 30_000);
