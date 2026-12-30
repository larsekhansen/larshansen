import { describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { placeBody } from "@larshansen/pixelkit/physics";
import type { PlayIntent } from "./play";
import { bossAwake, newPlay, stepPlay, type Play } from "./play";
import { loadLevel } from "../levels/index";
import { BANK, PLOUGH, PLOUGH_STEPS, bankAt, type Plough } from "./plough";
import { ANSWERED } from "./unanswered";

// The plough's brøytekant (order 149, ADR 0135): its last round only, at one who stands in the street before its blade; its place settled and shadowed
// a second before it lands; it hurts only as it comes down; a bank to stand on, a tile high, which the next charge goes through.

const def = await loadLevel("nabolaget");
const D = (await import("../levels/nabolaget")).PLOUGH_DEF;
const last = D.rounds[2];
const NONE: PlayIntent = { left: false, right: false, jumpHeld: false, jumpPressed: false };
const plough = (p: Play) => p.boss!.state as Plough;
const cx = (p: Play) => p.body.x + PLAYER.w / 2;

/** The last round, the plough charging, a little way from the end of its stretch; he stands at x in the street. */
function round(x: number, hits = 2, bottom = D.floor): Play {
  const p = newPlay(def, { pole: true });
  placeBody(p.body, x, bottom);
  p.lastGround = { x, bottom };
  Object.assign(plough(p), { phase: "charge", x: last.x0 + 40, dir: -1, hits, since: p.t });
  return p;
}
/** Plays it on with the keys he holds; every step's word from the plough. */
function play(p: Play, steps: number, keys: (p: Play, s: number) => Partial<PlayIntent> = () => ({}), see?: (p: Play, s: number) => void) {
  const evs: [string, number][] = [];
  let hurts = 0;
  for (let s = 1; s <= steps; s++) {
    const ev = stepPlay(p, { ...NONE, ...keys(p, s) });
    if (ev.boss) evs.push([ev.boss, s]);
    if (ev.hurt) hurts++;
    see?.(p, s);
  }
  return { evs, hurts, at: (n: string) => evs.find((e) => e[0] === n)?.[1] ?? NaN };
}
const near = last.x0 - 46 - 30;

describe("the bank the plough leaves him", () => {
  test("in its last round, at one who stands before it: the blade comes up, tips, throws; the shadow lies there a second before the snow; standing still it does not touch him", () => {
    const p = round(near);
    const places = new Set<number>();
    const got = play(p, 170, undefined, (q) => plough(q).snow && places.add(plough(q).snow!.x));
    expect(got.at("tip") - got.at("slam")).toBe(BANK.back);
    expect(got.at("bank") - got.at("tip")).toBeGreaterThanOrEqual(60);
    expect(places.size).toBe(1);
    expect(got.hurts).toBe(0);
    const [x] = places;
    // In front of him, and in the plough's own stretch, so that it comes through it again.
    expect(x - near).toBeGreaterThan(BANK.w / 2);
    expect(x + BANK.w / 2).toBeGreaterThan(last.x0 - PLOUGH.w / 2 - 14);
    // The round says that it went by with no hit, as ever.
    expect(got.evs.map((e) => e[0])).toContain("miss3");
  });
  test("not in the rounds before, not at one on the terrace or far off, not with the word off", () => {
    for (const [x, hits, bottom] of [[near, 1, D.floor], [173 * TILE, 2, D.floor - 3 * TILE], [near - 8 * TILE, 2, D.floor]] as const) expect(play(round(x, hits, bottom), 200).evs.map((e) => e[0])).not.toContain("tip");
    ANSWERED.on = false;
    try {
      const p = round(near);
      expect(play(p, 60).evs.map((e) => e[0])).toEqual(["slam", "miss3"]);
    } finally {
      ANSWERED.on = true;
    }
  });
  test("it hurts who stands where it comes down, only as it comes down; then it holds him up, a tile high, and he walks off it either way", () => {
    const p = round(near);
    // Under it as it falls.
    const under = play(p, 200, (q) => (plough(q).snow && !bankAt(plough(q), q.t)?.lies && cx(q) < plough(q).snow!.x - 2 ? { right: true } : {}));
    expect(under.hurts).toBe(1);
    // Up onto it when it lies.
    const q = round(near);
    play(q, 130);
    expect(bankAt(plough(q), q.t)?.lies).toBe(true);
    let up = 0;
    play(q, 40, (r, s) => ({ right: cx(r) < plough(r).snow!.x - 2, jumpHeld: true, jumpPressed: s === 1 }), (r) => r.body.onGround && Math.abs(r.body.y + PLAYER.h - (D.floor - BANK.h)) < 0.5 && up++);
    expect(up).toBeGreaterThan(3);
  });
  test("the next charge goes through it; one at a time, and not again for ten seconds", () => {
    const p = round(near);
    let most = 0;
    const got = play(p, 900, (q) => (plough(q).phase === "windup" || plough(q).phase === "charge" ? { left: cx(q) > near - 20 } : {}), (q) => (most = Math.max(most, plough(q).snow ? 1 : 0)));
    expect(got.at("through")).toBeGreaterThan(got.at("bank") + PLOUGH_STEPS.windup);
    expect(got.at("through")).toBeLessThan(got.at("bank") + 200);
    const tips = got.evs.filter((e) => e[0] === "tip").map((e) => e[1]);
    for (let i = 1; i < tips.length; i++) expect(tips[i] - tips[i - 1]).toBeGreaterThan(BANK.rest);
  });
  test("nobody is shut in between the bank and the plough: from right before its blade he gets out over the bank, in the second it revs", () => {
    const p = round(near);
    play(p, 60);
    // He has walked in under the blade.
    placeBody(p.body, plough(p).x - PLOUGH.w / 2 - 14, D.floor);
    const got = play(p, 230, (q) => ({ left: true, jumpHeld: true, jumpPressed: q.body.onGround && plough(q).snow !== null && Math.abs(cx(q) - plough(q).snow!.x) < 40 }));
    expect(got.hurts).toBe(0);
    expect(cx(p)).toBeLessThan(last.x0 - PLOUGH.w / 2);
  });
  test("a second way onto the cab, and no easier than the tram: off the bank as it comes; standing there while it revs it is out of reach", () => {
    const hitFrom = (press: number, body: "stands" | "runs") => {
      const p = round(near);
      play(p, 130);
      placeBody(p.body, plough(p).snow!.x - (body === "runs" ? BANK.w / 2 : 0), D.floor - BANK.h);
      const start = p.t;
      play(p, 160, (q) => ({ right: q.t - start >= press, jumpHeld: true, jumpPressed: q.t - start === press + (body === "runs" ? 8 : 0) }));
      return { hits: plough(p).hits, hurt: p.hearts < 3 };
    };
    const tries = Array.from({ length: 110 }, (_, k) => k);
    for (const body of ["stands", "runs"] as const) {
      const got = tries.map((k) => hitFrom(k, body));
      const won = tries.filter((k) => got[k].hits === 3);
      // Six tenths of a second about the charge itself. Too soon (while it revs), and he lands before its blade; too late, and the bank goes from
      // under him, and the plough stops short of him.
      expect(won.length).toBeGreaterThan(12);
      expect(won.length).toBeLessThan(45);
      expect(won[0]).toBeGreaterThan(30);
      expect(got.slice(0, won[0]).every((g) => g.hurt)).toBe(true);
      expect(got.slice(won.at(-1)! + 1).some((g) => g.hurt || g.hits === 3)).toBe(false);
    }
  });
  test("a life lost takes the bank with it; and a copied run goes the same", () => {
    const p = round(near);
    play(p, 140);
    p.boss!.rules.reset(p.boss!.state, p.t);
    expect(plough(p).snow).toBeNull();
    const a = round(near);
    play(a, 90);
    const b: Play = { ...a, body: { ...a.body }, run: { ...a.run }, enemies: a.enemies.map((e) => ({ ...e })), shots: [], boss: { ...a.boss!, state: { ...plough(a) } } } as Play;
    const trail = (q: Play) => {
      const out: unknown[] = [];
      play(q, 150, () => ({}), (r) => out.push([plough(r).x, plough(r).phase, bankAt(plough(r), r.t)?.x, r.body.x]));
      return out;
    };
    expect(trail(b)).toEqual(trail(a));
    expect(bossAwake(a)).toBe(true);
  });
});
