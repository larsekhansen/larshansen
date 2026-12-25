import { afterAll, describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { BUILT } from "../levels/index";
import { bannerAlpha } from "./banner";
import { runeFlight } from "./dusk";
import { target } from "@larshansen/pixelkit/paint";
import { LOKI_STEPS, closing, type Loki } from "../game/loki";
import { newPlay } from "../game/play";
import { PLOUGH_STEPS, catching, type Plough } from "../game/plough";
import { loadLevel } from "../levels/index";
import { ploughWarns } from "../levels/nabolaget";
import type { Boss, View } from "../levels/types";
import { skyOf } from "./fields";
import { warns as lokiWarns } from "./loki";
import { H, W, comesBack, recorder, withView, type ReducedJob } from "./reduced.walk";
import { workerPool } from "./workers";
// With reduced motion nothing flashes (order 30, debt 5; order 31, item 4).
//
// 1. Every drawing path, watched with the clock running and the world held (order 31): what a level draws behind and in front
//    of the lane, across the whole level (the sky, the far layers, the street's backdrop and every prop in it, the invaders'
//    scenery, the water, the tiles, what is in front, the night), and every thing in it alone (each carrier, ledge on a beat,
//    cannon, drum, flag, bench, sheep, skilling, cheese, every enemy of every kind as the scripted route finds it, what is
//    thrown, what hurts and is not an enemy, the bracteate, the rune, the standing tops), and the line map with no runes and
//    with every rune. Each is drawn into a recording canvas at several steps of the clock, and every call it makes is kept
//    (its colour, its alpha, its place; a copy by which kept piece it copies): with reduced motion the recordings must be
//    identical where the world is identical. This replaces order 30's search of the source for two blink idioms, which a
//    blink written any other way passed: here nothing is read, everything is drawn.
//    - What a level draws across itself must be identical at every step, but what is named below with why: the world's own
//      motion where its drawing reads the clock (a wheel turning with its buckets, a gust's leaves with its beat, a board
//      counting down to the next train). Nothing named comes back to a recording it left within 24 steps.
//    - A thing held as the route leaves it may change as the clock runs (an idle: a breath, a blink of the eyes; the world
//      under it: a ledge's phase), but it never comes back to a recording it left within 24 steps: anything that turns on and
//      off two and a half times a second or faster does (its colour comes and goes); an idle of a second or slower turns at
//      most once. Where the world it reads moves (a carrier the kit draws, a ledge going through its beat) the window is one
//      in which it stands still.
// 2. Every boss at each of its moves, its age in the move held (order 30): no colour's area comes and goes back.
// 3. The ledges on a beat through their warning, and the map's mirror balls and the encore's stop: each colour the same area
//    at every step (order 30).
// 4. The cards (order 31): the only motion a card has is CSS, and every animation in the page's styles is on a class the page
//    sets only without reduced motion.
// 5. What moves by the clock (order 32): every jumper in its leap (and until order 36 every carrier the kit drew, which no
//    level does any more: a level's own carriers are part 1's),
//    each recorded relative to where it is: at a place it is drawn one way (a leap's own named cycle, as many as its frames), and
//    a drawing it left never comes back elsewhere. (A level's own carriers take their place from the page, so part 1 draws them
//    held where they are with the clock running, whether they stand or move.)
// 6. What `render/feel.ts` draws (order 32): him, the answers to what just happened, the marks of things to use, the shadows,
//    the world held a moment along every route and just after anything happens, the clock running: it never comes back.
// 7. What `main.ts` drew itself until order 33 moved it where a test can reach it: after dusk what moves, what he takes, what hurts
//    and what he stands on keeping their light (`afterDark`, `render/dusk.ts`), along every route at night, the world held and the
//    clock running: it never comes back; the rune's flight to the header (`runeFlight`): one movement, never coming back (it still
//    flies with reduced motion: a question for Lars); the banner's fade (`bannerAlpha`): with reduced motion there and then gone.
//    Not drawn here: the maze.
// 8. What answers him (order 54, `alive/answers.ts`): every answer of every level, its cause staged (he comes by, walks through it,
//    lands by it, and goes), recorded every step with reduced motion: a branch's flakes, a bank's powder, a tuft's bend, a ring on the
//    water and a rope's swing are not drawn at all (each the same at every step); a flock is drawn once in the air, gone a second later
//    and back at once long after (order 55), no more than those three changes, long apart; water birds are off at once and back at once
//    (order 55); a crowd's flag is up at once and down at once a second later (order 55); a print appears and stays. None comes back to a
//    drawing it left within 24 steps.
//
// Since order 68 every part that draws a scene is drawn in workers (`reduced.worker.ts`, its drawing in `reduced.walk.ts`), four side by
// side, a scene's part a job: on the suite's thread the walk through stand-in canvases left every file after it slower. What each part
// draws and records, and what this file asserts, are as they were. The rune's flight (a recording of one small shape) is still drawn here.

const SRC = resolve(dirname(import.meta.path), "..");

/**
 * What a level draws across itself that changes as the clock runs with reduced motion, and why: the world's own motion, where
 * the drawing reads the clock for it. A level and a path (`sky`, `far`, `mid`, `near`, `back`, `invasion`, `water`, `tiles`,
 * `front`, `night`).
 */
const MOVES: { level: string; path: string; why: string }[] = [
  { level: "akerselva", path: "back", why: "the water wheel turns with its buckets, which are carriers on its orbit (the world)" },
  { level: "ekeberg", path: "back", why: "a gust's leaves come with its beat (its warning and its push), held in place" },
  { level: "stortinget", path: "front", why: "the platform board counts down to the next train (the timetable)" },
  { level: "bygdoy", path: "front", why: "the rocking decks tilt on their beat (ground he stands on); the balsa bundles sink as the play has it" },
  { level: "vigelandsparken", path: "back", why: "the loose slab over the broken span drops and comes back on the Angry Boy's beat (a ledge on a beat)" },
  { level: "vigelandsparken", path: "front", why: "the same slab's shadow" },
  { level: "korketrekkeren", path: "front", why: "the crossing's barrier comes down on its beat, its lights lit and still while it warns" },
  { level: "bjorvika", path: "back", why: "the welder's sparks come with their beat, held in place, and their light with them" },
  { level: "bjorvika", path: "front", why: "a gust's dust comes with its beat, held in place" }
];


/** Every scene to watch: the sixteen, the encore, and the line map with no runes, with every rune, and on the days it keeps (order 127). */
const SCENES = [...BUILT.map((s) => s.id), "encore", "kart", "kart (every rune)", "kart on the new year", "kart on 17 May"];
const LEVELS = SCENES.filter((n) => !n.startsWith("kart"));
/** The workers, kept for this file's tests (each loads the game once) and ended after them. */
const POOL = workerPool(new URL("./reduced.worker.ts", import.meta.url).href);
afterAll(() => POOL.close());
/** One part of a test for every scene it names, drawn in the workers: what each gives back, in the scenes' order. */
const drawn = <R>(jobs: ReducedJob[]) => POOL.run<ReducedJob, R>(jobs);

describe("with reduced motion nothing flashes (orders 30 and 31)", () => {
  test("every level's scenery and every prop in it, across the whole level, draws the same at every step of the clock but the world's own motion named here, which never comes back within 24 steps", async () => {
    const changed = new Map<string, { at: string; back: boolean }>();
    for (const got of await drawn<[string, { at: string; back: boolean }][]>(SCENES.map((name) => ({ part: "scenery", name })))) for (const [k, c] of got) changed.set(k, c);
    const named = (k: string) => MOVES.find((m) => k === `${m.level} ${m.path}`);
    console.log(`What changes as the clock runs with reduced motion: ${[...changed].map(([k, c]) => `${k} (first at ${c.at}${c.back ? ", comes back" : ""})`).join("; ") || "nothing"}`);
    expect([...changed.keys()].filter((k) => !named(k))).toEqual([]);
    expect([...changed].filter(([, c]) => c.back).map(([k]) => k)).toEqual([]);
    // And every name still names something.
    expect(MOVES.filter((m) => !changed.has(`${m.level} ${m.path}`)).map((m) => `${m.level} ${m.path}`)).toEqual([]);
  }, 300_000);

  test("every thing in every level, held as the scripted route finds it every five seconds (carriers, ledges, cannons, drums, flags, benches, sheep, skilling, cheese, every enemy, what is thrown, what hurts, the bracteate, the rune, the paint), never comes back within 24 steps of the clock", async () => {
    const found: string[] = [];
    for (const got of await drawn<string[]>(LEVELS.map((name) => ({ part: "things", name })))) found.push(...got);
    expect(found).toEqual([]);
  }, 300_000);

  test("every moving thing in every level (every jumper in its leap), drawn as the route finds it every five seconds: its drawing at a place never depends on the clock otherwise", async () => {
    const found: string[] = [];
    for (const got of await drawn<string[]>(LEVELS.map((name) => ({ part: "movers", name })))) found.push(...got);
    expect(found).toEqual([]);
  }, 300_000);

  test("what feel draws (him, the answers to what just happened, the marks of things to use, the shadows), the world held a moment along every route and a second after anything happens, never comes back within 24 steps", async () => {
    const found: string[] = [];
    for (const got of await drawn<string[]>(LEVELS.map((name) => ({ part: "felt", name })))) found.push(...got);
    expect(found).toEqual([]);
  }, 300_000);

  test("after dusk, what keeps its light (main.ts's afterDark until order 33), held along every route at night, never comes back within 24 steps", async () => {
    const found: string[] = [];
    for (const got of await drawn<string[]>(LEVELS.map((name) => ({ part: "dusk", name })))) found.push(...got);
    expect(found).toEqual([]);
  }, 300_000);

  test("the rune's flight to the header is one movement, never coming back (it still flies with reduced motion: a question for Lars); the banner is there and then gone", () => {
    const prints = withView(true, () =>
      Array.from({ length: 51 }, (_, k) => {
        const rec = recorder(W, H);
        runeFlight(rec.ctx, k / 50, { x: 40, y: 150 }, { x: 300, y: 10 }, 3, 2);
        return rec.done();
      })
    );
    expect(comesBack(prints)).toBe(false);
    expect(new Set(prints).size).toBeGreaterThan(40);
    withView(true, () => {
      const seen = Array.from({ length: 300 }, (_, age) => bannerAlpha(age));
      expect([...new Set(seen)].sort()).toEqual([0, 1]);
      expect(seen.findIndex((a) => a === 0)).toBe(150);
      expect(seen.slice(150).every((a) => a === 0)).toBe(true);
    });
    // Without reduced motion it fades, and never comes back either.
    withView(false, () => {
      const seen = Array.from({ length: 300 }, (_, age) => bannerAlpha(age));
      expect(seen.every((a, k) => k === 0 || a <= seen[k - 1])).toBe(true);
    });
  });

  test("the cards: every animation and transition in the page's styles is on a class the page sets only without reduced motion", () => {
    const css = ["styles.css", "../../../packages/pixelkit/src/chrome.css"].map((f) => readFileSync(resolve(SRC, f), "utf8")).join("\n");
    const main = readFileSync(resolve(SRC, "main.ts"), "utf8");
    /** A selector with motion, and the line of the page that sets its class, which must not set it with reduced motion. */
    const HELD: { selector: string; set: RegExp }[] = [{ selector: ".card.auto .primary::after", set: /finishEl\.classList\.toggle\("auto", [^;]*&& !view\.reduced\)/ }];
    const moving: string[] = [];
    for (const m of css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/([^{}]+)\{([^{}]*)\}/g))
      if (/(^|;)\s*(animation|transition)(-[a-z-]+)?\s*:/.test(m[2]) && !/(animation|transition)[a-z-]*\s*:\s*none/.test(m[2])) moving.push(m[1].trim());
    expect(moving.filter((sel) => !HELD.some((h) => h.selector === sel))).toEqual([]);
    for (const h of HELD) expect(main).toMatch(h.set);
  });

  test("every boss, held at each of its moves (its tell, its hit, its daze or pose), draws the same at every step of the clock", async () => {
    const got = await drawn<string[]>([...["nordmarka", "nabolaget", "gamlebyen", "encore"].map((name) => ({ part: "boss" as const, name, reduced: true })), { part: "boss", name: "nabolaget", reduced: false }]);
    const found = got.slice(0, 4).flat();
    expect(found).toEqual([]);
    // Without reduced motion the plough's beacons flash: the test sees it.
    expect(got[4].length).toBeGreaterThan(0);
  }, 120_000);

  test("every jumper's tell is seen with reduced motion (order 39): a still mark at every step of the tell and at no other, drawn the same at every step", async () => {
    // With reduced motion the salmon's water and the track rat's ballast were not drawn at all (orders 23 to 38): their tell was a
    // movement, held still at nothing. Each jumper's beat is drawn step by step where it waits (under its water, or on its post),
    // recorded as in a browser: the step before its tell is one drawing, every step of the tell one other, which is drawn at no
    // other step of the beat.
    const found: string[] = [];
    const seen: string[] = [];
    let moving = 0;
    for (const got of await drawn<{ found: string[]; seen: string[]; moving: number }>(BUILT.map((st) => ({ part: "tells", name: st.id })))) {
      found.push(...got.found);
      seen.push(...got.seen);
      moving += got.moving;
    }
    expect(found).toEqual([]);
    expect(seen.length).toBeGreaterThanOrEqual(8);
    expect(moving).toBe(seen.length);
  }, 60_000);

  test("what answers him (order 54), its cause staged with reduced motion, is still or changes once, and never comes back within 24 steps", async () => {
    const found: string[] = [];
    let staged = 0;
    for (const got of await drawn<{ found: string[]; staged: number }>(BUILT.map((st) => ({ part: "answers", name: st.id })))) {
      found.push(...got.found);
      staged += got.staged;
    }
    expect(found).toEqual([]);
    expect(staged).toBeGreaterThan(40);
  }, 60_000);

  test("every ledge on a beat, through its warning, draws the same at every step of the clock", async () => {
    const found: string[] = [];
    for (const got of await drawn<string[]>(BUILT.map((st) => ({ part: "ledges", name: st.id })))) found.push(...got);
    expect(found).toEqual([]);
  }, 60_000);

  test("the map: its mirror balls, the encore's stop, the longship and the lanterns hold still", async () => {
    const [found] = await drawn<string[]>([{ part: "map" }]);
    expect(found).toEqual([]);
  }, 60_000);
});

describe("order 118 (ADR 0098): a boss's opening closing has a still warning", () => {
  /** The boss drawn alone at clock t, the camera on it, recorded; the view as the page's for its level. */
  async function staged(id: string, set: Record<string, unknown>) {
    const def = await loadLevel(id);
    const p = newPlay(def, { pole: true, shield: undefined as never, hasShield: true });
    const boss = def.boss as Boss<{ x: number; since: number; def: { floor: number } }>;
    const s = Object.assign(boss.create(), set, { since: 1000 });
    const v = (t: number) => ({ sky: skyOf(def, "day"), t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x: s.x + 80, y: s.def.floor - 7 }, flourish: null, facing: -1, troll: null, flags: [], enemies: p.enemies, boss: s, cleared: [], runeAt: null, grounds: p.grounds?.state ?? null }) as unknown as View;
    const at = { x: Math.round(s.x) - W / 2, y: s.def.floor - H + 20, w: W, h: H };
    const print = (t: number) => withView(true, () => {
      const rec = recorder(W, H);
      target(rec.ctx);
      def.art.boss?.(s, v(t));
      return rec.done();
    }, at);
    return { s, print };
  }
  test("Loki's pose and reel: the warning red steady from its first step with reduced motion; the pose's stars go out once, never back", async () => {
    for (const [phase, length] of [["pose", LOKI_STEPS.pose], ["reel", LOKI_STEPS.reel]] as const) {
      const { s, print } = await staged("encore", { phase, hits: phase === "reel" ? 1 : 0, round: 1, x: 0 });
      Object.assign(s, { x: ((s as unknown as Loki).def.x0 + (s as unknown as Loki).def.x1) / 2 });
      const first = Array.from({ length }, (_, k) => 1000 + k).find((t) => closing(s as unknown as Loki, t) > 0)!;
      const red: boolean[] = [];
      withView(true, () => { for (let t = first; t < 1000 + length; t++) red.push(lokiWarns(s as unknown as Loki, t)); });
      expect({ phase, steady: red.every(Boolean), before: withView(true, () => lokiWarns(s as unknown as Loki, first - 1)) }).toEqual({ phase, steady: true, before: false });
      const prints = Array.from({ length: 1000 + length - first }, (_, k) => print(first + k));
      expect({ phase, comesBack: comesBack(prints) }).toEqual({ phase, comesBack: false });
      if (phase === "pose") expect({ phase, seen: print(first - 1) !== print(first) }).toEqual({ phase, seen: true });
    }
  }, 60_000);
  test("the plough stuck: the warning red steady with reduced motion, its smoke held, seen and never coming back", async () => {
    for (const [phase, length] of [["stuck", PLOUGH_STEPS.stuck], ["rest", PLOUGH_STEPS.rest]] as const) {
      const { s, print } = await staged("nabolaget", { phase, x: 2600, dir: -1 });
      const first = Array.from({ length }, (_, k) => 1000 + k).find((t) => catching(s as unknown as Plough, t) > 0)!;
      const red: boolean[] = [];
      withView(true, () => { for (let t = first; t < 1000 + length; t++) red.push(ploughWarns(s as unknown as Plough, t)); });
      expect({ phase, steady: red.every(Boolean), before: withView(true, () => ploughWarns(s as unknown as Plough, first - 1)) }).toEqual({ phase, steady: true, before: false });
      const prints = Array.from({ length: 1000 + length - first }, (_, k) => print(first + k));
      expect({ phase, comesBack: comesBack(prints), seen: print(first - 1) !== print(first) }).toEqual({ phase, comesBack: false, seen: true });
    }
  }, 60_000);
});
