import { afterAll, describe, expect, test } from "bun:test";
import { BUILT } from "../levels/index";
import { LETTERS, NONE, notched, shotOf, buttons } from "../game/framewalk";
import { newPlay } from "../game/play";
import { loadLevel } from "../levels/index";
import { READ_AT, standing, type Told } from "../game/readwalk";
import { NAME, LINGERS, TIME, blockAt, homeOf, reader, stayOf, wholeOf, type Ask, type Place, type Room, type Sign } from "./read";
import { typeAt } from "./readtype";
import { workerPool } from "./workers";

// A sign's words where he can read them as he plays (order 135, ADR 0114). Along every level's route, with both bodies, in both languages,
// on the page's own camera at phones both ways up and a desktop (`game/readwalk.ts`): the words of every sign lie over neither him, an
// enemy, something thrown, a thing to take, a coin within six tiles of him nor a ledge he can land on next, at any step; every sign is
// said, and stands until it could have been read; it stands still where it stands. What is known to be short is named below, with why.
// `READ=1` asks both bodies at all thirteen screens and prints the table; `PLANT=deaf` lets the words stand whatever comes to them: the test must fail.

const every = !!process.env.READ;
// Two workers: on the Pi three and four were no quicker.
const pool = workerPool(new URL("../game/read.worker.ts", import.meta.url).href, 2);
afterAll(() => pool.close());
/** Every level's walk with both bodies, the longest first. */
let walks: Promise<Map<string, Told[]>> | null = null;
const LONG = ["akerselva", "langkaia", "stortinget", "bygdoy", "slottet", "nabolaget", "holmenkollen", "gamlebyen"];
const walked = () =>
  (walks ??= (async () => {
    const ids = [...LONG, ...BUILT.map((b) => b.id).filter((id) => !LONG.includes(id))];
    const jobs = ids.flatMap((id) => [true, false].map((snappy) => ({ id, snappy, all: every })));
    const out = await pool.run<(typeof jobs)[number], Told[]>(jobs);
    const by = new Map<string, Told[]>();
    jobs.forEach((j, i) => by.set(j.id, [...(by.get(j.id) ?? []), ...out[i].map((t) => ({ ...t, body: j.snappy ? "snappy" : "classic" }))]));
    return by;
  })());

/** Signs a runner may not get to read whole, by level and number, and why. Nothing else. */
const SHORT: Record<string, string> = {
  "nabolaget 2": "the boss wakes as he passes it, and speaks",
  "gamlebyen 3": "the boss wakes as he passes it, and speaks; the words come back once after it",
  "korketrekkeren 2": "the sledge is over the line and the level is cleared a second after he comes to it",
  "akerselva 0": "at 360 x 640, which has least sky, he climbs the bank through both places: a sixth of a second short",
  // In the system's font (`?type=system`, which no visitor is given; `TYPE=system` here), a plate a line and the widest font: taller blocks.
  ...(LETTERS
    ? {}
    : {
        "langkaia 2": "three plates between the thumbs on an iPhone on its side reach the rafts he hops, all the way over",
        "nabolaget 0": "at 360 x 640 its roofs, as Akerselva's bank",
        "nabolaget 1": "the plough's man speaks half a second before its time is out",
        "nabolaget 3": "the plough's man speaks a third of a second before its time is out"
      })
};
/** Signs that only tell, and are cut short by one that warns of what comes next (order 137), on some screen. A new one is a decision. */
const WARNED = new Set(["stortinget 0", "bygdoy 1"]);
/** Where a ledge he lands on within a jump's time lay behind them for a few steps: the pole throws him further than any rule here knows. */
const LANDS: Record<string, number> = { "slottet 2": 6 };
/** Coins more than six tiles from him that may have lain behind one sign's words, at most, along a route. */
const FAR_COINS = 8;

describe("a sign's words are read as he runs, and lie over nothing he needs", () => {
  for (const st of BUILT)
    test(
      st.id,
      async () => {
        const told = (await walked()).get(st.id)!;
        const name = (t: Told) => `${t.level} ${t.sign}, ${t.screen}, ${t.lang}`;
        const all = (await loadLevel(st.id)).signs;
        const signs = all.length;
        expect(new Set(told.map((t) => t.sign)).size).toBe(signs);
        const over: string[] = [];
        const short: string[] = [];
        for (const t of told) {
          const key = `${t.level} ${t.sign}`;
          for (const [what, n] of Object.entries(t.over)) if (!(what === "his next landing" && n <= (LANDS[key] ?? 0))) over.push(`${name(t)}: over ${what}, ${n} steps`);
          // One that keeps quiet (order 150) says nothing to somebody who runs by, and if the route stops at it all it has to say.
          if (all[t.sign].quiet && t.from < 0) continue;
          // Cut by a sign that warns (order 137): up as long as any must be, and only one that tells.
          if (t.end === "warning" && t.up >= TIME.least && WARNED.has(key)) continue;
          // One that keeps quiet, and he stands at the next already (order 151): it only told, and he has gone on.
          if (t.end === "next" && t.up >= TIME.least && all[t.sign].quiet) continue;
          if ((t.from < 0 || t.up < t.whole) && !SHORT[key]) short.push(`${name(t)}: ${t.up} of ${t.whole} steps (${t.end})`);
        }
        expect(over).toEqual([]);
        expect(short).toEqual([]);
        expect(told.filter((t) => t.jumps).map(name)).toEqual([]);
        expect(Math.max(...told.map((t) => t.coins))).toBeLessThanOrEqual(FAR_COINS);
        // Each comes up at once, or waits for the place's name, or for the sign before it to have been read.
        if (every) for (const t of told) console.log([t.level, t.sign, t.screen, t.lang, (t as Told & { body: string }).body, t.place, t.from - t.at, t.up, t.whole, t.end, t.moved ? "moved" : "", t.away, t.times, t.coins].join("\t"));
      },
      180_000
    );

  test("standing at any sign, every screen: whole on the screen, off its safe sides, under the bar, clear of the pad; and clear of what he needs there", async () => {
    for (const st of BUILT) expect({ id: st.id, ...(await standing(st.id)) }).toEqual({ id: st.id, off: [], none: [] });
  }, 60_000);
});

const roomOf = async (w: number, h: number, dpr: number, keys = false, safe = NONE): Promise<{ r: Room; type: ReturnType<typeof typeAt> }> => {
  const s = Object.assign(shotOf(w, h, dpr, "", safe, false), { keys });
  const p = newPlay(await loadLevel("langkaia"));
  return { r: { w, h, left: safe.left, right: safe.right, bar: s.bar * s.unit, unit: s.unit, pad: buttons(s, p).map((b) => ({ x0: b.x, y0: b.y, x1: b.x + b.w, y1: b.y + b.h })) }, type: typeAt(s.unit, dpr, true) };
};

describe("the two places", () => {
  test("the sky on every phone held upright, a tablet and a desktop; the foot, between the thumbs, on a phone on its side", async () => {
    const homes: Record<string, Place> = {};
    for (const q of READ_AT) {
      const { r, type } = await roomOf(q.w, q.h, q.dpr, q.keys, q.safe);
      homes[q.name] = homeOf(r, type);
    }
    expect(Object.entries(homes).filter(([, h]) => h === "foot").map(([n]) => n)).toEqual(READ_AT.filter((q) => q.name.endsWith("side")).map((q) => q.name));
  });

  test("on its side the words stand between the pad's columns, low enough to be under him", async () => {
    const { r, type } = await roomOf(844, 390, 3, false, notched(844, 390));
    const { box } = blockAt("foot", ["The Opera, seen from behind.", "The same roof as on the front page. Walk down."], r, type);
    for (const b of r.pad) expect(box.x1 <= b.x0 || box.x0 >= b.x1).toBe(true);
    expect(box.y1).toBeLessThanOrEqual(390 - 21);
    expect(box.y0).toBeGreaterThan(300);
  });
});

describe("whose words are up", () => {
  const sign = (i: number, n = 40): Sign => ({ i, lines: ["x".repeat(n)] });
  /** A reader asked step by step: `set` changes what it is asked with from there on. */
  const asked = () => {
    const by = reader();
    const q: Ask = { at: null, steps: 0, cut: false, wait: false, still: false, home: "sky", met: () => false };
    return {
      by,
      run(n: number, set: Partial<Ask> = {}) {
        Object.assign(q, set);
        let up = null as ReturnType<typeof by.step>;
        for (let i = 0; i < n; i++) (q.steps++, (up = by.step(q)));
        return up;
      }
    };
  };

  test("the time: a second to look up and fifteen letters a second; with another waiting, seventeen, and never under a second and a half", () => {
    expect(stayOf(["a".repeat(30), "b".repeat(29)])).toBe(60 + 4 * 60);
    expect(60 / TIME.each).toBe(15);
    expect(60 / TIME.soon).toBeCloseTo(17.1, 1);
    expect(wholeOf(["a".repeat(60)])).toBe(210);
    expect(wholeOf(["Hi"])).toBe(90);
    expect(NAME.least).toBeGreaterThanOrEqual(60);
  });

  test("one sign at a time: the next waits until the one before could have been read, and is not forgotten", () => {
    const a = asked();
    expect(a.run(1, { at: sign(0) })?.sign.i).toBe(0);
    a.run(10, { at: null });
    // He is past the next one after ten steps: the first stays up until it could have been read.
    expect(a.run(10, { at: sign(1) })?.sign.i).toBe(0);
    expect(a.run(wholeOf(sign(0).lines) - 22, { at: null })?.sign.i).toBe(0);
    expect(a.run(20)?.sign.i).toBe(1);
    expect(a.run(stayOf(sign(1).lines) + 5)).toBeNull();
  });

  test("a sign that warns waits a second and a half for one that only tells, not until it is read; and never for less, nor cuts another that warns", () => {
    const warns = (i: number): Sign => ({ ...sign(i, 60), warns: true });
    const a = asked();
    a.run(20, { at: sign(0, 60) });
    expect(a.run(TIME.least - 21, { at: warns(1) })?.sign.i).toBe(0);
    expect(a.run(12, { at: null })?.sign.i).toBe(1);
    // Two that warn wait for each other, as two that tell do; and what waits is not pushed out by one that only tells.
    const b = asked();
    b.run(20, { at: warns(0) });
    b.run(10, { at: warns(1) });
    b.run(10, { at: sign(2) });
    expect(b.run(wholeOf(warns(0).lines) - 41, { at: null })?.sign.i).toBe(0);
    expect(b.run(14)?.sign.i).toBe(1);
    // One that tells never cuts a warning short.
    const c = asked();
    c.run(20, { at: warns(0) });
    expect(c.run(TIME.least, { at: sign(1) })?.sign.i).toBe(0);
  });

  test("the signs that warn, of all there are", async () => {
    const all: string[] = [];
    let n = 0;
    for (const st of BUILT) (await loadLevel(st.id)).signs.forEach((s, i) => (n++, s.warns && all.push(`${st.id} ${i} ${s.label.en}`)));
    expect(all).toEqual(["langkaia 2 The saunas", "akershus 1 The moat", "akershus 2 The saluting battery", "radhuset 0 The roof", "nordmarka 2 The clearing", "stortinget 1 Live rail", "ekeberg 1 The wind", "bygdoy 2 Kon-Tiki", "korketrekkeren 1 The sledge"]);
    expect(n).toBe(58);
  });

  test("a quiet sign says nothing to whoever runs by; it speaks to one who stands by it half a second, or is carried past it standing, and has done once he goes", () => {
    const quiet = (i: number): Sign => ({ ...sign(i, 60), quiet: true });
    const a = asked();
    expect(a.run(200, { at: quiet(0) })).toBeNull();
    expect(a.run(200, { at: null })).toBeNull();
    // Stopping for a breath is not reading either.
    expect(a.run(LINGERS - 4, { at: quiet(0), still: true })).toBeNull();
    expect(a.run(200, { still: false })).toBeNull();
    // Half a second is.
    expect(a.run(LINGERS + 1, { still: true })?.sign.i).toBe(0);
    // It stands while he stands there; and when he goes, not much longer than any must.
    expect(a.run(600)?.sign.i).toBe(0);
    expect(a.run(1, { at: null, still: false })).toBeNull();
    a.run(LINGERS + 2, { at: quiet(0), still: true });
    expect(a.run(TIME.least - 6, { at: null, still: false })?.sign.i).toBe(0);
    expect(a.run(6)).toBeNull();
    // Another sign neither waits for one that has said nothing nor is pushed out by it.
    const b = asked();
    b.run(20, { at: quiet(0) });
    expect(b.run(1, { at: sign(1) })?.sign.i).toBe(1);
    expect(b.run(20, { at: quiet(2) })?.sign.i).toBe(1);
    expect(b.by.next).toBeNull();
  });

  test("the signs that keep quiet, of all there are: none that warns, and none a level cannot do without", async () => {
    const all: string[] = [];
    for (const st of BUILT)
      (await loadLevel(st.id)).signs.forEach((s, i) => {
        if (s.quiet) all.push(`${st.id} ${i} ${s.label.en}`);
        expect(s.quiet && s.warns).toBeFalsy();
      });
    expect(all).toEqual(["langkaia 0 The Opera", "langkaia 1 The quay", "langkaia 3 The longship", "akershus 0 The gate", "akershus 3 The keep", "radhuset 2 The carillon", "radhuset 3 The lift", "slottet 1 Spikersuppa", "slottet 3 The palace", "holmenkollen 1 The steps", "akerselva 0 Akerselva", "akerselva 3 Aamodt bru", "nordmarka 1 Ullevålseter", "stortinget 0 Stortinget", "ekeberg 2 Skulpturparken", "ekeberg 3 The view", "nabolaget 1 Vålerenga kirke", "nabolaget 2 Kruttverket", "bygdoy 0 Bygdøy", "bygdoy 1 Fram", "vigelandsparken 0 Vigelandsparken", "vigelandsparken 1 The Angry Boy", "korketrekkeren 2 Midtstuen", "ostensjovannet 0 Østensjøvannet", "bjorvika 0 Bjørvika", "gamlebyen 0 Gamlebyen", "gamlebyen 2 The water mirror"]);
  });

  test("standing still a second at the next one brings its words at once", () => {
    const a = asked();
    a.run(1, { at: sign(0, 200) });
    a.run(5, { at: null });
    expect(a.run(75, { at: sign(1), still: true })?.sign.i).toBe(1);
  });

  test("it waits for the place's name; what a boss cuts off comes back once, when the boss has spoken", () => {
    const a = asked();
    expect(a.run(80, { at: sign(0), wait: true })).toBeNull();
    a.run(20, { at: null });
    expect(a.run(1, { wait: false })?.sign.i).toBe(0);
    expect(a.run(180, { cut: true })).toBeNull();
    expect(a.run(1, { cut: false })?.sign.i).toBe(0);
    a.run(1, { cut: true });
    expect(a.run(30, { cut: false })).toBeNull();
  });

  test("a sign that could not speak within eleven seconds of his passing it is let be", () => {
    const a = asked();
    a.run(5, { at: sign(0), met: () => true });
    expect(a.run(700, { at: null })).toBeNull();
    expect(a.run(5, { met: () => false })).toBeNull();
  });

  test("where something he needs comes to them they go to the other place, once; then out of its way, and back; only the time they are seen counts", () => {
    const a = asked();
    let sky = false;
    let foot = false;
    const met = (p: Place) => (p === "sky" ? sky : foot);
    expect(a.run(10, { at: sign(0), met })?.place).toBe("sky");
    sky = true;
    expect(a.run(1, { at: null })?.place).toBe("foot");
    foot = true;
    expect(a.run(1)).toBeNull();
    sky = false;
    expect(a.run(50)).toBeNull();
    foot = false;
    const up = a.run(20);
    expect(up?.place).toBe("foot");
    expect(up!.seen).toBeLessThan(22);
    // On a phone on its side the sky is none: out of the way at once.
    const b = asked();
    expect(b.run(10, { at: sign(0), met, home: "foot" })?.place).toBe("foot");
    foot = true;
    expect(b.run(1)).toBeNull();
  });
});
