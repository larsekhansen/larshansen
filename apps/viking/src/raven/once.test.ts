import { afterAll, beforeEach, describe, expect, test } from "bun:test";
import { PLAYER } from "@larshansen/pixelkit/config";
import { view } from "@larshansen/pixelkit/paint";
import { SNAPPY } from "@larshansen/pixelkit/snappy";
import { belt } from "../alive/him";
import { newPlay, stepPlay, type Play } from "../game/play";
import { EKEBERG, ONCE } from "../levels/ekeberg";
import { EKEBERG as PAGE } from "../page/page";
import { OVER_LEVEL } from "../page/turns";
import { CALLS, createOnce } from "./once";
import { GRACE } from "./takes";

// The right word comes back, once (order 153, ADR 0143): he calls, is answered and is gone, whether the viking runs or stands; and it is only laid over the level.

const HANDS = { left: false, right: false, jumpHeld: false, jumpPressed: false } as Parameters<typeof stepPlay>[1];
const RUNS = { ...HANDS, right: true };
const was = { ...view };
beforeEach(() => void Object.assign(view, { w: 181, h: 391, reduced: false }));
const page = (globalThis as { document?: unknown }).document;
afterAll(() => (ONCE.stop(null), (belt.feather = false), ((globalThis as { document?: unknown }).document = page), void Object.assign(view, was)));

/** The scene over the level, with a page that only counts, from where he stands at `x`. */
function laid(o: { x?: number; ready?: boolean; still?: boolean; p?: Play } = {}) {
  ONCE.stop(null);
  const p = o.p ?? newPlay(EKEBERG, { feel: SNAPPY, pole: true });
  if (!o.p) Object.assign(p.body, { x: (o.x ?? 3150) - PLAYER.w / 2, y: ONCE.floor - PLAYER.h, vx: 0, vy: 0, onGround: true }), Object.assign(p.lastGround, { x: o.x ?? 3150, bottom: ONCE.floor });
  const said: string[] = [];
  const heard: number[] = [];
  const mutes: boolean[] = [];
  let [at, told] = [-1, 0];
  const over = {
    ready: o.ready ?? true,
    get open() { return at >= 0; },
    get at() { return Math.max(0, at); },
    look() {}, begin() { at = 0; }, press() { if (++at >= OVER_LEVEL.length) { once.closing(); at = -1; } else once.turned(at); }, step: () => at >= 0, held: () => ({ left: false, right: false }), leave() { at = -1; }
  };
  const once = createOnce({ sound: (parts) => void heard.push(parts.length), hush() {}, mute: (on) => void mutes.push(on), say: (t) => void said.push(t), lang: () => "en", over, told: () => void told++, still: o.still });
  once.visit(p);
  const step = (hands = HANDS) => {
    if (over.open) return;
    stepPlay(p, hands);
    once.step(p, () => ({ x: p.flags[ONCE.flag].x + 1, y: p.flags[ONCE.flag].bottom - 32 }));
    view.camX = p.body.x - 18;
  };
  /** Till it is so, or `most` steps have gone: how many went. */
  const till = (f: () => boolean, hands = HANDS, most = 1200) => {
    let n = 0;
    while (n < most && !f()) (step(hands), n++);
    return n;
  };
  return { p, once, over, step, till, said, heard, mutes, told: () => told, him: () => p.body.x + PLAYER.w / 2 };
}

describe("he calls, and is answered", () => {
  test("from the flag till the word has gone nobody else has the words: the view's sign, ten steps on, shows no dots and says nothing in between (order 154's review)", () => {
    const s = laid();
    expect(s.once.speaks).toBe(false);
    s.till(() => s.p.raisedAt[ONCE.flag] !== null, RUNS);
    s.till(() => s.him() >= 212 * 16 + 4, RUNS);
    const silent: string[] = [];
    while (s.once.state.word < 0 || s.p.t - s.once.state.word < 90) s.step(), s.once.speaks || silent.push(s.once.state.phase);
    expect(silent).toEqual([]);
    s.till(() => !s.once.speaks);
    expect(s.p.t - s.once.state.word).toBeLessThan(240);
  });
  test("one who runs on: ahead of him, in the picture, after Loki; the word; and he is off before it is over, past him, to the chair", () => {
    const s = laid();
    s.till(() => s.once.state.phase === "calls", RUNS);
    expect(s.p.t - s.p.raisedAt[ONCE.flag]!).toBeGreaterThanOrEqual(ONCE.after);
    const ahead = s.once.state.bird.x - s.him();
    expect(ahead).toBeGreaterThan(50);
    expect(ahead).toBeLessThan(130);
    s.till(() => s.once.state.word >= 0, RUNS);
    expect(s.said).toEqual(["The raven: Vindr.", "From far out, in the wind, somebody answers: Váfuðr."]);
    s.till(() => s.once.state.phase === "out", RUNS);
    expect(s.p.t - s.once.state.word).toBe(CALLS.off - CALLS.hears);
    s.till(() => s.once.state.bird.how === "down", RUNS);
    // The chair is before him two thirds of a second at least, upright and at a run, before the page is.
    let seen = 0;
    s.till(() => (s.over.open || void (view.camX + view.w > ONCE.chair + 12 && seen++), s.over.open), RUNS);
    expect(seen).toBeGreaterThanOrEqual(40);
    expect(s.over.open).toBe(true);
    expect(s.p.hearts).toBe(3);
  });
  test("one who stands: from the flag, and past him", () => {
    const s = laid();
    s.till(() => s.p.raisedAt[ONCE.flag] !== null, RUNS);
    s.till(() => s.once.state.phase === "calls");
    expect(Math.abs(s.once.state.bird.x - s.p.flags[ONCE.flag].x)).toBeLessThan(4);
    s.till(() => s.once.state.phase === "out");
    s.till(() => s.once.state.bird.x > s.him() + 60);
    expect(s.once.state.bird.how).toBe("off");
    // He goes when he will: nothing happens till then, and nothing is lost.
    s.till(() => false, HANDS, 900);
    expect(s.over.open).toBe(false);
    s.till(() => s.over.open, RUNS);
    expect(s.over.open).toBe(true);
    expect(s.once.state.again).toBeGreaterThan(0);
  });
  test("one who stops, wherever it is: he is called within six seconds, for the view looks to where the raven sits", () => {
    const flag = newPlay(EKEBERG).flags[ONCE.flag].x;
    for (const w of [181, 216, 433])
      for (let x = flag; x < ONCE.chair - 80; x += 13) {
        const s = laid();
        Object.assign(view, { w });
        const looks = () => {
          const [left, at] = [s.him() - w * 0.23, s.once.looked];
          view.camX = left - (at === null ? 0 : at < s.him() ? Math.max(0, Math.min(60, left + 20 - at)) : -Math.max(0, Math.min(60, at + 20 - left - w)));
        };
        while (s.him() < x) (s.step(RUNS), looks());
        let n = 0;
        while (n < 500 && s.once.state.calls < 0) (s.step(), looks(), n++);
        expect([x, s.once.state.calls >= 0 && n < 360]).toEqual([x, true]);
      }
  });
  test("a lost life, or a run kept past the flag: he calls again, whole", () => {
    const s = laid();
    s.till(() => s.once.state.phase === "out", RUNS);
    s.p.lives--;
    Object.assign(s.p.body, { x: s.p.flags[ONCE.flag].x, vx: 0, vy: 0 });
    s.step();
    expect(s.once.state.phase).toBe("flag");
    s.till(() => s.once.state.word >= 0);
    expect(s.said.length).toBe(4);
    const kept = newPlay(EKEBERG, { feel: SNAPPY });
    Object.assign(kept.body, { x: 3520, y: ONCE.floor - PLAYER.h, onGround: true });
    kept.raisedAt.fill(-1);
    const k = laid({ p: kept });
    expect(k.till(() => k.once.state.word >= 0)).toBeLessThan(140);
  });
  test("whoever dashes out is called as soon as the scream is over, and has the word before he has the chair", () => {
    for (const every of [50, 40, 30]) {
      const s = laid({ x: 3150 });
      let [n, up, dashed] = [0, 0, 0];
      while (n < 900 && !s.over.open) (s.step({ ...RUNS, dash: n % every === 0 } as typeof RUNS), n++, s.p.dash && dashed++, s.once.state.word >= 0 && !s.over.open && up++, s.once.state.phase === "calls" && expect(s.p.t - s.p.raisedAt[ONCE.flag]!).toBeGreaterThanOrEqual(96));
      expect(s.over.open).toBe(true);
      expect(dashed).toBeGreaterThan(20);
      expect(up).toBeGreaterThanOrEqual(30);
    }
  });
  test("whoever dashes and jumps the whole way out gets the page all the same, and does not get past it", () => {
    const s = laid({ x: 3200 });
    let n = 0;
    while (n < 900 && !s.over.open) (s.step({ ...RUNS, jumpHeld: n % 30 < 18, jumpPressed: n % 30 === 0, dash: n % 45 === 0 } as typeof RUNS), n++);
    expect(s.over.open).toBe(true);
    expect(s.p.runeAt).toBeNull();
  });
});

describe("and it is only laid over the level", () => {
  test("nobody to meet and nothing to take out there, and every count and list as it was", () => {
    const plain = newPlay(EKEBERG, { feel: SNAPPY });
    const s = laid({ x: 100 });
    expect([s.p.skilling.length, s.p.enemies.length, s.p.enemies.map((e) => e.alive)]).toEqual([plain.skilling.length, plain.enemies.length, plain.enemies.map((e) => e.alive)]);
    expect(s.p.skilling.map((q) => q.at)).toEqual(plain.skilling.map((q) => q.at));
    // Before it: to the pixel.
    s.p.skilling.forEach((q, i) => plain.skilling[i].box.x < ONCE.bare && expect(q.box).toEqual(plain.skilling[i].box));
    s.p.enemies.forEach((e, i) => plain.enemies[i].home < ONCE.bare && expect([e.x, e.home]).toEqual([plain.enemies[i].x, plain.enemies[i].home]));
    const r = laid();
    r.till(() => r.over.open, RUNS);
    expect(r.p.skilling.filter((q) => q.at !== null && q.box.x > ONCE.bare)).toEqual([]);
  });
  test("the page never came: all of it back where it was, the level as ever, and it is still to be told", () => {
    const plain = newPlay(EKEBERG, { feel: SNAPPY });
    const s = laid({ ready: false });
    s.till(() => s.once.state.phase === "none", RUNS);
    expect(s.once.state.phase).toBe("none");
    expect(s.p.skilling.filter((q) => q.at === null).every((q) => plain.skilling.some((r) => r.box.x === q.box.x && r.box.y === q.box.y))).toBe(true);
    expect(s.p.enemies.map((e) => e.home)).toEqual(plain.enemies.map((e) => e.home));
    expect([s.told(), s.said.length, ONCE.still]).toEqual([0, 0, null]);
  });
  test("nothing sounds from the hand on; he stands where the last picture leaves him, and the clock stood", () => {
    const s = laid();
    s.till(() => s.over.open, RUNS);
    const t = s.p.t;
    const hand = OVER_LEVEL.indexOf("hand");
    const input = { pressed: () => false, clear() {} };
    for (let k = 0; k < 200; k++) s.once.wait(input);
    expect(s.heard.length).toBeGreaterThan(10);
    for (let k = 0; k < hand; k++) s.over.press();
    expect(s.mutes).toEqual([true]);
    const n = s.heard.length;
    for (let k = 0; k < 400; k++) s.once.wait(input);
    for (let k = hand; k < OVER_LEVEL.length; k++) s.over.press();
    expect(s.over.open).toBe(false);
    expect([s.him(), s.p.body.y + PLAYER.h, s.p.body.vx, s.p.body.vy, s.p.body.facing, s.p.t]).toEqual([ONCE.stands, ONCE.floor, 0, 0, 1, t]);
    expect(s.once.still).toBe(true);
    s.till(() => false, HANDS, 1200);
    expect(s.heard.length).toBe(n);
    expect(s.him()).toBe(ONCE.stands);
    expect(s.mutes).toEqual([true, false]);
    // No wind comes, though its leaves do.
    s.till(() => s.p.runeAt !== null, { ...RUNS, jumpHeld: true }, 0);
    expect(ONCE.still).not.toBeNull();
  });
  test("whoever jumped clean over the flag: Loki is gone from his roof all the same when the pictures are over", () => {
    const s = laid({ x: 3700 });
    s.till(() => s.over.open, RUNS);
    expect(s.p.raisedAt[ONCE.flag]).toBe(null);
    for (let i = 0; i < OVER_LEVEL.length; i++) s.over.press();
    expect(s.once.state.phase).toBe("after");
    expect(s.p.t - s.p.raisedAt[ONCE.flag]!).toBeGreaterThan(ONCE.after);
  });
  test("it is told when he takes the rune, and not before; and the level begun again has it from the beginning", () => {
    const s = laid({ still: true });
    expect([s.told(), s.once.still]).toEqual([0, true]);
    s.p.runeAt = s.p.t;
    s.step();
    s.step();
    expect(s.told()).toBe(1);
    const again = laid();
    expect(ONCE.still).toBeNull();
    expect(again.once.still).toBe(false);
  });
  test("its pictures are the page's, but the first, which is another place, and the last", () => {
    const all = PAGE.map((q) => q.id);
    expect(OVER_LEVEL as readonly string[]).toEqual(all.slice(all.indexOf(OVER_LEVEL[0]), all.indexOf(OVER_LEVEL.at(-1)!) + 1));
  });
});

describe("he takes the feather (order 160)", () => {
  /** The rune taken and the card up, its button pressed: he is to stay, and `gone` is the map. */
  const taken = () => {
    const card = { hidden: false, classList: { remove() {} } };
    (globalThis as { document?: unknown }).document = { getElementById: () => card };
    belt.feather = false;
    const s = laid({ still: true });
    s.p.runeAt = s.p.t;
    for (let i = 0; i < 300; i++) s.step();
    const o = { gone: 0 };
    const then = () => void o.gone++;
    return { ...s, card, o, then };
  };
  /** As the page steps it when the level is over: nobody's hands. */
  const on = (s: ReturnType<typeof taken>, most = 600) => {
    let n = 0;
    while (n < most && !s.o.gone) s.once.step(s.p, () => ({ x: 0, y: 0 })), n++;
    return n;
  };
  test("when the card goes he goes back to it, has it, and then the map comes, once; in about two seconds and a half", () => {
    const s = taken();
    const said = s.said.length;
    expect(s.once.stays!(s.then)).toBe(true);
    expect(s.card.hidden).toBe(true);
    const n = on(s);
    expect(s.o.gone).toBe(1);
    expect(belt.feather).toBe(true);
    expect(Math.abs(s.him() - ONCE.feather)).toBeLessThan(6);
    expect(n).toBeLessThan(260);
    // Nobody has said a word, and the map is not asked for again.
    expect(s.said.length).toBe(said);
    expect(s.once.stays!(s.then)).toBe(false);
  });
  test("a press passes it, and he has it all the same; the press that took the card away does not", () => {
    const s = taken();
    s.once.stays!(s.then);
    for (let i = 0; i < GRACE - 2; i++) s.once.step(s.p, () => ({ x: 0, y: 0 }));
    expect(s.once.stays!(s.then)).toBe(true);
    for (let i = 0; i < 12; i++) s.once.step(s.p, () => ({ x: 0, y: 0 }));
    expect(belt.feather).toBe(false);
    expect(s.once.stays!(s.then)).toBe(false);
    expect(belt.feather).toBe(true);
    expect(s.once.pose).toBeNull();
  });
  test("whoever has not heard it there has nothing to take, and it lies where it lay while the rune is taken", () => {
    const s = laid();
    expect(s.once.stays!(() => {})).toBe(false);
    const t = taken();
    expect((t.once.state as unknown as { takes: { n: number } }).takes.n).toBe(-1);
    expect(t.once.pose).toBeNull();
  });
});
