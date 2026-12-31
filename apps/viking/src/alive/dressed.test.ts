import { beforeAll, beforeEach, describe, expect, test } from "bun:test";
import { readFileSync, readdirSync } from "node:fs";
import { pathPeriod } from "@larshansen/pixelkit/carrier";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { lights, target, view } from "@larshansen/pixelkit/paint";
import { ROLES, STAND } from "@larshansen/pixelkit/palette";
import type { Stage } from "@larshansen/pixelkit/stage";
import type { Move } from "../game/bot";
import { BUILT, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import { T2 } from "../levels/akerselva";
import { RAFT } from "../levels/bygdoy";
import { RIDE, trackY } from "../levels/korketrekkeren";
import { streetY } from "../levels/slottet";
import type { LevelDef, View } from "../levels/types";
import { heLooks } from "../levels/vigelandsparkenHis";
import { levelMap, newPlay } from "../game/play";
import { deltaE, type Rgb } from "../render/fields";
import { quality } from "../view";
import { DRESSED, FADE, LEAD, PLAIN, drawGlitter, drawRing, drawWorn, farWorn, flagOf, flagsAt, forget, runeUp, since, wornIn, type Worn } from "./dressed";
import { PLACES, invasion } from "./invasion";
import { jumpsOf } from "./invasioncheck";
import { billOf, signOf, standOf } from "./plain";
import { ring } from "./ring";
import { WARDROBE } from "./wardrobe";

// Order 129 (ADR 0107): he has dressed the city up, and each flag takes it off the stretch behind it. What holds: every flag of the
// dressed levels (Slottet too since order 131) has a piece he sees coming and still sees as he touches it, upright and on its side; it is plain, and stays so, long after; with
// reduced motion nothing falls; no piece wears a colour that means something else; and nothing here touches what can hurt him.

const LEVELS = ["langkaia", "akershus", "radhuset", "slottet", "holmenkollen", "akerselva", "stortinget", "nabolaget", "ekeberg", "nordmarka", "bygdoy", "vigelandsparken", "korketrekkeren", "ostensjovannet", "bjorvika", "gamlebyen"] as const;
/** An upright phone (order 129's 216 art pixels) and the same one on its side: the view, and where a flag stands in it as he touches it. */
const SCREENS = { upright: { w: 217, h: 481, at: 52 }, side: { w: 481, h: 217, at: 184 } } as const;
/** The same phone in a level drawn closer (order 130): the edge ahead where it was, what is missing missing behind him. A level drawn closer holds at both. */
const CLOSER = { closer: { w: 181, h: 401, at: 16 } } as const;
/**
 * A flag he never touches at a full run: the ledge at the clock tower's foot, four tiles long with the wall at its end, which he comes to by a
 * hop from the bells. On the route the closer view has him 52 px in there.
 */
const HOPPED: Record<string, number> = { "radhuset 5 closer": 52 };
/**
 * Down Korketrekkeren he rides, at a step and a half a step by its flags, in a level whose view is its own (order 140): what stands on the near slope is
 * measured on the phones as they show it.
 */
const RIDDEN: Record<string, { pace: number; screens: Record<string, { w: number; h: number; at: number }> }> = { korketrekkeren: { pace: 1.5, screens: { upright: { w: 235, h: 508, at: 36 }, side: { w: 423, h: 196, at: 78 } } } };
/** What hangs on something he rides. */
const RIDES = new Set(["sail with his face"]);
/** What the story has hung up (order 151): it is to be read from the bells beside it, it hangs still, and its top is a tile under the ledge he comes to. */
const READ = new Set(["poster"]);
/** Pieces as wide as a building: their near side is where they begin, not beside their middle. */
const DRAWN_WIDE = new Set(["himself in snow", "his name on a banner", "a row of him to bowl at", "his loudspeaker", "his hot tub", "his string of lamps", "the tape at his finish", "dome", "chorus", "washing", "hat", "bolt", "gown", "flaps", "map", "mirror", "the first roof", "the snow by the slot", "two birches hand in hand", "string of lamps", "house full of lamps", "a tall one with an accordion", "a tree with recorders", "three horns"]);
/**
 * Seen for less than a second before its flag, upright: the red house's window, the first thing past Kruttverket, on which there may be nothing of his
 * (order 136). What that flag lets go of is over him in the sky all the way (`Art.overhead`); this is its echo.
 */
const ECHO = new Set(["nabolaget 5 the window upright"]);
/**
 * Seen for two thirds of a second at a flat run, upright: the harp is behind the wall he climbs to its flag (on the route he has it before him all
 * the way up), and the Monolith stands where it stands. The park is full of his band; none of them comes as news (order 139).
 */
const FAR_ON = new Set(["vigelandsparken 5 a harp", "vigelandsparken 7 a tower of loudspeakers"]);
/** Vigelandsparken's ground: the park's walk, the two walls he climbs over, the Monolith's plateau, its step and the wheel's plinth. */
const parkY = (x: number) => (x > 2144 && x < 2208 ? 272 : x > 2464 && x < 2544 ? 272 : x > 2912 && x < 3392 ? 192 : x > 3392 && x < 3520 ? 256 : x > 3776 ? 256 : 320);
/** Its figures stand where the park's figures always stood, on the bridge's rail and on plinths: it is their own feet that count, not the stone's. */
const ON_ITS_STONE = 14;
const defs = new Map<string, LevelDef>();
beforeAll(async () => {
  for (const st of BUILT) defs.set(st.id, await loadLevel(st.id));
});

type Call = string;
/** A canvas that keeps what is filled on it, clip and see-through and all. */
function canvas() {
  const calls: Call[] = [];
  const st: unknown[][] = [];
  let clip = "";
  const g = {
    globalAlpha: 1, fillStyle: "", strokeStyle: "", lineWidth: 1, globalCompositeOperation: "source-over",
    save: () => void st.push([clip, g.globalAlpha]),
    restore: () => void ([clip, g.globalAlpha] = st.pop() as [string, number]),
    beginPath() {}, arc() {}, clip() {}, setTransform() {}, translate() {}, scale() {},
    rect: (...a: number[]) => void (clip = a.join(",")),
    stroke: () => void calls.push(`ring ${g.strokeStyle}`),
    fillRect: (...a: number[]) => void calls.push(`${g.fillStyle} ${g.globalAlpha.toFixed(2)} ${a.join(",")}${clip && ` in ${clip}`}`),
    drawImage() {}
  };
  return { g: g as unknown as CanvasRenderingContext2D, calls };
}
function look(over: Partial<typeof view> = {}) {
  Object.assign(view, { w: 217, h: 481, camX: 0, camY: 0, camXf: over.camX ?? 0, camYf: over.camY ?? 0, k: 1, dpr: 1, reduced: false }, over);
}
/** What one of his pieces draws at an age. */
function drawn(w: Worn, age: number, t: number, x = 1000, y = 1000): Call[] {
  look({ w: 4000, h: 4000 });
  const c = canvas();
  target(c.g);
  w.draw(x, y, age, t, { x: 0, y: 0 });
  return c.calls;
}
const flagsOf = (def: LevelDef) => newPlay(def).flags;
/** What the flags take off. (What stands past the last is the rune's: Loki on his balcony, `show/balcony.test.ts`.) */
const pieces = (def: LevelDef) => wornIn(def).filter((w) => w.flag < flagsOf(def).length);
/** How far a piece reaches as it stands there, his: how far left of its own place, and its foot's row. */
function reach(w: Worn): { left: number; foot: number; top: number } {
  let [left, foot, top] = [0, -1e9, 1e9];
  const y = typeof w.y === "number" ? w.y : 1000;
  for (const c of drawn(w, -1, 100, w.x, y)) {
    // (A mist's colour has spaces of its own in it.)
    const [cx, cy, , h] = c.replace(/^rgba\([^)]*\)/, "mist").split(" ")[2].split(",").map(Number);
    left = Math.min(left, cx - w.x);
    foot = Math.max(foot, cy + h);
    top = Math.min(top, cy);
  }
  return { left, foot, top };
}
/** The page's view of a level, as far as this asks, with these flags raised at these steps. */
const seen = (def: LevelDef, t: number, raised: (number | null)[]): View => ({ t, him: { x: 0, y: 0 }, sky: { phase: "day" }, flags: flagsOf(def).map((f, i) => ({ ...f, raisedAt: raised[i] ?? null })) }) as unknown as View;

/** All that is drawn of a flag's ring: its two parts and the glitter. */
const ringOn = (g: CanvasRenderingContext2D) => (drawRing(1, g), drawRing(2, g), drawGlitter());

describe("he has dressed the city up (order 129)", () => {
  // (The park's band knows where he was last, order 139: another test file may have left him there. Nobody has come yet.)
  beforeEach(() => heLooks({ him: { x: -1e6, y: 0 }, facing: 1, t: -1 } as unknown as View));

  test("every flag of the dressed levels takes something off, and no two neighbours the same", () => {
    for (const id of LEVELS) {
      const def = defs.get(id)!;
      const list = pieces(def);
      const by = flagsOf(def).map((_f, i) => list.filter((w) => w.flag === i).map((w) => w.name));
      expect(by.every((n) => n.length > 0), `${id}: ${JSON.stringify(by)}`).toBe(true);
      for (let i = 1; i < by.length; i++) for (const n of by[i]) expect(by[i - 1], `${id}: flags ${i} and ${i + 1}`).not.toContain(n);
    }
  });

  test("each is in view as he touches its flag, upright and on its side, and has been for a second and more at a walk", () => {
    const said: string[] = [];
    const bad: string[] = [];
    for (const id of LEVELS) {
      const def = defs.get(id)!;
      const flags = flagsOf(def);
      // (Those on the way between two flags, order 137, are behind him by then: each flag has one of its own besides, and it is measured.)
      expect(new Set(pieces(def).filter((w) => !w.way).map((w) => w.flag)).size, id).toBe(flags.length);
      for (const w of pieces(def).filter((q) => !q.way))
        for (const [name, s] of Object.entries(RIDDEN[id]?.screens ?? { ...SCREENS, ...(def.closer ? CLOSER : {}) })) {
          const cam = flags[w.flag].x - (HOPPED[`${id} ${w.flag + 1} ${name}`] ?? s.at);
          const mid = cam + s.w / 2;
          // The middle of what is to be seen, on the screen: a near thing's place lags the view's middle.
          const across = w.name === "towers" ? 30 : (w.dx ?? 0);
          const x = (w.at === 1 ? w.x - cam : s.w / 2 + (w.x - mid) * w.at) + across;
          // Steps since its near side came into the view, at two pixels a step: what hangs out to its left counts (the ends of a headband).
          const steps = (s.w - (x + Math.min(-16, DRAWN_WIDE.has(w.name) ? reach(w).left : 0))) / ((RIDDEN[id]?.pace ?? 2) * w.at);
          said.push(`${id} ${w.flag + 1} ${w.name} ${name}: at ${Math.round(x)} of ${s.w}, in view ${(steps / 60).toFixed(1)} s`);
          if (x < 12 || x > s.w - 24 || steps < (ECHO.has(`${id} ${w.flag + 1} ${w.name} ${name}`) && def.art.overhead ? 20 : FAR_ON.has(`${id} ${w.flag + 1} ${w.name}`) ? 40 : 60)) bad.push(said[said.length - 1]);
        }
    }
    console.log(`As he touches each flag:\n  ${said.join("\n  ")}`);
    expect(bad).toEqual([]);
  });

  test("on the lane, none is within three tiles of a jump, a pit, a door or a sign he must read", async () => {
    const bad: string[] = [];
    for (const id of LEVELS) {
      const def = defs.get(id)!;
      const near = await jumpsOf(def, (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`]);
      const flags = flagsOf(def).map((f) => f.x);
      // Water with a deck over it is no jump: he walks there (the saunas' jetties).
      const map = levelMap(def);
      const decked = (n: number) => {
        const c = Math.floor(n / TILE);
        if (n !== c * TILE + TILE / 2) return false;
        for (let r = 0; r < map.rows && !map.isWater(c, r); r++) if (map.isSolid(c, r) || map.isOneWay(c, r)) return true;
        return false;
      };
      // What hangs two tiles and more over the street all along (on a roof, on a theatre's columns) is not on the lane: he passes under it.
      const street = (x: number) => (id === "slottet" ? streetY(x) : id === "akerselva" ? T2 * TILE : id === "stortinget" ? (x < 3648 ? 288 : 256) : id === "nordmarka" ? (x > 736 && x < 928 ? 256 : 288) : id === "bygdoy" ? (x > 1424 && x < 1568 ? 176 : x > 2960 && x < 3200 ? 224 : 304) : id === "vigelandsparken" ? parkY(x) : -1e9);
      // (What rides is where the raft's own sail is, over the raft he rides: the order says so, 137.)
      // (Down Korketrekkeren nothing of his is on the run at all: it stands on the near slope, the whole of it under the run's edge, order 140.)
      const high = (w: Worn) => (id === "korketrekkeren" ? reach(w).top > trackY(Math.min(w.x + w.half, RIDE.to - 1))! : false) || RIDES.has(w.name) || READ.has(w.name) || (id === "vigelandsparken" ? (w.y as number) <= street(w.x) - ON_ITS_STONE : reach(w).foot <= street(w.x) - 2 * TILE);
      const xs = [...pieces(def).filter((w) => w.at === 1 && !w.light && !high(w)).map((w) => ({ n: w.name, x: w.x })), ...PLACES[id].filter((p) => p.dressed).map((p) => ({ n: `${p.kind}, moved`, x: p.dressed!.c * TILE + TILE / 2 }))];
      // The flag itself is no jump: what it takes off stands by it.
      for (const p of xs) for (const n of near) if (Math.abs(n - p.x) < 3 * TILE && !decked(n) && !flags.some((f) => Math.abs(f + 4 - n) <= TILE)) bad.push(`${id}: the ${p.n} at ${p.x} is ${Math.round(Math.abs(n - p.x))} px from ${Math.round(n)}`);
    }
    expect(bad).toEqual([]);
  }, 60_000);

  test("a flag raised takes off its own stretch and those behind it, by its ring; the ones ahead stay his", () => {
    const def = defs.get("langkaia")!;
    look();
    forget();
    const flags = flagsOf(def);
    flagsAt(def, seen(def, 1000, []));
    expect(since(0, flags[0].x, 200)).toBe(-1);
    flagsAt(def, seen(def, 1000, [null, 1000]));
    // The ring sets out: near the flag it is there at once, far from it later; the flag before is taken with it, the one after not.
    expect(since(1, flags[1].x + 4, flags[1].bottom - 30)).toBe(0);
    expect(since(1, flags[1].x + 150, flags[1].bottom - 30)).toBe(-1);
    flagsAt(def, seen(def, 1100, [null, 1000]));
    expect(since(1, flags[1].x + 150, flags[1].bottom - 30)).toBeGreaterThan(60);
    expect(since(0, flags[0].x, 200)).toBeGreaterThan(0);
    expect(since(2, flags[2].x, 200)).toBe(-1);
    // What stands past the last flag is the rune's.
    const past = flagOf(flags.at(-1)!.x + 400);
    flagsAt(def, seen(def, 9000, flags.map(() => 1000)));
    expect(past).toBe(flags.length);
    expect(since(past, 5000, 200)).toBe(-1);
    runeUp(8000, 5000, 200);
    expect(since(past, 5000, 200)).toBeGreaterThan(0);
    forget();
    // Switched off (`&undressed`), no flag takes anything.
    DRESSED.on = false;
    expect(since(0, flags[0].x, 200)).toBe(-1);
    DRESSED.on = true;
  });

  test("once it is off it is plain and stays so: at its end each draws what it draws a run later, and a kept run's first frame", () => {
    const bad: string[] = [];
    for (const id of LEVELS) {
      const def = defs.get(id)!;
      for (const w of pieces(def)) {
        const plain = drawn(w, PLAIN, 5000);
        for (const age of [w.ends, w.ends + 300, 999]) if (drawn(w, age, 5000).join("|") !== plain.join("|")) bad.push(`${id}: the ${w.name} at ${age}`);
        if (drawn(w, -1, 5000).join("|") === plain.join("|")) bad.push(`${id}: the ${w.name} is the same with his things and without`);
      }
      // A kept run comes back with its flags raised long ago (`takeUp`, -999): far enough back for every piece, wherever its ring had to run.
      look();
      flagsAt(def, seen(def, 0, flagsOf(def).map(() => -999)));
      for (const w of pieces(def)) expect(since(w.flag, w.x, 200), `${id}: the ${w.name}`).toBeGreaterThan(w.ends);
      const c = canvas();
      target(c.g);
      ringOn(c.g);
      expect(c.calls, id).toEqual([]);
      forget();
    }
    expect(bad).toEqual([]);
  }, 30_000);

  test("while one comes off the far layers are drawn anew, and a level left in the middle of it lets go of them", () => {
    const def = defs.get("akershus")!;
    const last = flagsOf(def).length - 1;
    const raised: (number | null)[] = [];
    raised[last] = 1000;
    look({ camX: flagsOf(def)[last].x - 52 });
    const c = canvas();
    target(c.g);
    const stage = { pass() {}, depth: () => c.g } as unknown as Stage;
    farWorn(stage, def, seen(def, 900, []));
    expect(quality.show).toBeUndefined();
    farWorn(stage, def, seen(def, 1040, raised));
    expect(quality.show).toBe(true);
    forget();
    expect(quality.show).toBeUndefined();
    // Loki's own hold (order 128) is not this one's to let go.
    quality.show = true;
    forget();
    expect(quality.show).toBe(true);
    delete quality.show;
    // Stayed for: it lets go by itself once the last is still.
    farWorn(stage, def, seen(def, 1040, raised));
    farWorn(stage, def, seen(def, 1000 + 2000, raised));
    expect(quality.show).toBeUndefined();
    forget();
    look();
  });

  test("with reduced motion there is no ring, nothing moves while it is his or plain, and it fades from the one to the other in half a second", () => {
    for (const id of LEVELS) {
      const def = defs.get(id)!;
      const flags = flagsOf(def);
      for (const w of pieces(def)) {
        const at = (t: number) => {
          const raised: (number | null)[] = [];
          raised[w.flag] = 1000;
          look({ reduced: true, camX: flags[w.flag].x - 52, camY: 0 });
          flagsAt(def, seen(def, t, raised));
          const c = canvas();
          target(c.g);
          drawWorn(def, w.at, t, w.late, w.dark, w.shines);
          ringOn(c.g);
          return c.calls;
        };
        expect(at(900).length, `${id}: the ${w.name} is in view with reduced motion`).toBeGreaterThan(0);
        // One that rides goes with its raft, whatever the motion: looked at where the raft is again at the same place.
        const [before, after] = RIDES.has(w.name) ? [900 - pathPeriod(RAFT), 1000 + FADE + 9 * pathPeriod(RAFT)] : [963, 4000];
        expect(at(900), `${id}: the ${w.name}, his`).toEqual(at(before));
        expect(at(1000 + FADE), `${id}: the ${w.name}, plain`).toEqual(at(after));
        const half = at(1000 + FADE / 2);
        expect(half.some((c) => c.includes(" 0.50 ")), `${id}: the ${w.name}, half way`).toBe(true);
        expect([...at(900), ...half, ...at(4000)].filter((c) => c.startsWith("ring"))).toEqual([]);
        forget();
      }
    }
    look();
  }, 60_000);

  test("the first visit's calm quay is calm: before Loki's ring has passed, none of it is there (order 128)", () => {
    const def = defs.get("langkaia")!;
    look();
    flagsAt(def, seen(def, 10, []));
    const was = ring.calm;
    ring.calm = () => true;
    try {
      for (const w of pieces(def)) expect(since(w.flag, w.x, 200)).toBe(PLAIN);
    } finally {
      ring.calm = was;
      forget();
    }
    expect(since(0, 0, 0)).toBe(-1);
  });

  test("no piece, his or plain, wears a colour that means something else: the red that hurts, the violet that says now, the ledges' yellow, the doors' cyan", () => {
    const rgb = (c: string): Rgb => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)) as Rgb;
    const kept: Record<string, readonly string[]> = { "what hurts": [ROLES.hurt.edge], now: [ROLES.now], use: [ROLES.use], "a ledge's top": [STAND.top], calm: [ROLES.calm] };
    const used = new Map<string, string>();
    // The kit's own lamp glass (ADR 0044; named in `render/lights.test.ts`): small, on a post, never a top edge.
    const LAMP_GLASS = "#ffd36b";
    const note = (who: string, calls: Call[]) => {
      for (const c of calls) if (/^#[0-9a-f]{6} /i.test(c) && !used.has(c.slice(0, 7))) used.set(c.slice(0, 7), who);
    };
    for (const id of LEVELS) for (const w of pieces(defs.get(id)!)) for (const age of [-1, 4, 12, 20, 30, 40, 55, 70, 90, 120, PLAIN]) note(`${id}'s ${w.name}`, drawn(w, age, 100));
    for (const f of [...Object.keys(PLACES).flatMap((id) => [billOf(id), standOf(id), signOf(id)])]) for (const c of f.ink) if (c) used.set(c, f.name);
    const bad: string[] = [];
    for (const [c, who] of used) if (c !== LAMP_GLASS) for (const [role, cs] of Object.entries(kept)) for (const r of cs) if (/^#/.test(r) && deltaE(rgb(c), rgb(r)) < 10) bad.push(`${who}: ${c} is ${deltaE(rgb(c), rgb(r)).toFixed(1)} from ${role} (${r})`);
    expect(bad).toEqual([]);
  }, 30_000);

  test("after dark nothing of his glows but a lamp or a tube, and the towers', the houses' and the lamps' own light is back", () => {
    const by = new Map<string, string[]>();
    for (const id of LEVELS)
      for (const w of pieces(defs.get(id)!))
        for (const [when, age] of [["his", -1], ["plain", PLAIN]] as const) {
          lights.length = 0;
          drawn(w, age, 100);
          if (lights.length) by.set(`${when}: ${w.name}`, [...new Set(lights.map((l) => `${l.kind} ${l.color ?? ""}`.trim()))]);
        }
    lights.length = 0;
    // (The string of lamps the snowball takes along burns on in the heap: they are his, and nobody has pulled the plug.)
    const BULBS = ["#ff2d95", "#c8ff2a", "#ff7a1a", "#f07ccb", "#9ae62a"].map((c) => `lamp ${c}`);
    // His boa's lamp burns pink; the crane's cab and the ship's ports are lit whoever has them; plain, a lamp is a lamp, the lighthouse has its light, the clock its lamp. His raft has footlights (order 141).
    expect(Object.fromEntries(by)).toEqual({ "his: his string of lamps": BULBS, "plain: the heap of him": BULBS, "his: boa": ["lamp", "window #ff2d95"], "plain: boa": ["lamp", "window"], "his: crane": ["window"], "plain: crane": ["window"], "plain: lighthouse": ["lamp"], "plain: tongue": ["lamp"], "his: flaps": ["soft"], "plain: flaps": ["soft"], "his: tee": ["soft"], "plain: tee": ["soft"], "his: map": ["soft"], "plain: map": ["soft"], "his: mirror": ["lamp"], "plain: mirror": ["lamp"], "plain: towers": ["window"], "plain: two lamps that scream": ["lamp"], "his: ship": ["window"], "plain: ship": ["window"], "his: himself": ["window #ffe9b0"] });
  });

  test("only scenery changes back: nothing that draws an enemy, a hazard or a ledge asks a flag what it has taken off", () => {
    const at = new URL("../", import.meta.url);
    const who: string[] = [];
    for (const dir of ["alive", "game", "levels", "render", "show", "boss", "kart"]) {
      let files: string[] = [];
      try {
        files = readdirSync(new URL(`${dir}/`, at));
      } catch {
        continue;
      }
      for (const f of files) if (f.endsWith(".ts") && !f.endsWith(".test.ts") && /from "(\.\/|\.\.\/alive\/)dressed"/.test(readFileSync(new URL(`${dir}/${f}`, at), "utf8"))) who.push(`${dir}/${f}`);
    }
    // (Two ask only whether he has the place at all, and no flag anything: the mid-ground, for the stretches it keeps free, and the lake, for the straws in its gulls' nests: order 141.)
    for (const f of ["alive/midground.ts", "levels/ostensjovannet.ts"]) expect(/import (.*) from "[^"]*\/dressed"/.exec(readFileSync(new URL(f, at), "utf8"))?.[1], f).toBe("{ DRESSED }");
    // (What the dark of Nordmarka has of its own comes back flag by flag, in a file with nothing else in it: order 137.)
    expect(who.sort()).toEqual(["alive/invasion.ts", "alive/midground.ts", "alive/plain.ts", "alive/wardrobe.ts", "levels/bjorvikaHis.ts", "levels/bygdoyHis.ts", "levels/gamlebyenHis.ts", "levels/korketrekkerenHis.ts", "levels/nordmarkaHis.ts", "levels/ostensjovannet.ts", "levels/types.ts", "levels/vigelandsparkenHis.ts", "render/feel.ts"]);
  });
});

describe("what stood there before (order 129): every piece in all sixteen levels", () => {
  test("each has its ordinary self, which stays, and is another picture than his", () => {
    const bad: string[] = [];
    for (const st of BUILT) {
      const def = defs.get(st.id)!;
      for (const p of PLACES[st.id]) {
        const x = (p.dressed ?? p).c * TILE;
        const pic = (t: number, raised: (number | null)[]) => {
          look({ camX: x - 100, camY: p.r * TILE - 300 });
          flagsAt(def, seen(def, t, raised));
          if (raised.length) runeUp(100, x, p.r * TILE);
          const c = canvas();
          target(c.g);
          invasion(st.id, 5000);
          forget();
          return c.calls;
        };
        const all = flagsOf(def).map(() => 100);
        const his = pic(5000, []);
        const plain = pic(5000, all);
        if (!his.length || !plain.length || his.join() === plain.join()) bad.push(`${st.id}: the ${p.kind} at column ${p.c}`);
        if (pic(9000, all).join() !== plain.join()) bad.push(`${st.id}: the ${p.kind} at column ${p.c} does not stay plain`);
      }
    }
    look();
    lights.length = 0;
    expect(bad).toEqual([]);
  });

  test("a kit for any level: every piece of it says how long it takes, and makes its pictures ahead", () => {
    for (const k of ["BOA", "BOOTS", "BOLLARD", "TIGHTS", "DYNA"] as const) expect((WARDROBE as unknown as Record<string, number>)[`${k}_ENDS`], k).toBeGreaterThan(60);
    expect(LEAD).toBeGreaterThan(PLAYER.w);
    for (const id of LEVELS) for (const w of pieces(defs.get(id)!)) if (w.name !== "boa") expect(w.ahead?.length, `${id}'s ${w.name}`).toBeGreaterThan(0);
  });
});
