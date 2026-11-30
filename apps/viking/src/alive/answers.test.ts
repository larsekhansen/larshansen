import { afterAll, describe, expect, test } from "bun:test";
import { PLAYER, TILE } from "@larshansen/pixelkit/config";
import { ctx, lights, target, view } from "@larshansen/pixelkit/paint";
import { ENEMY, ROLES, STAND } from "@larshansen/pixelkit/palette";
import { skyFor, type Phase } from "@larshansen/pixelkit/oslo";
import { autopilot, type Move } from "../game/bot";
import { newPlay, stepPlay, type Play } from "../game/play";
import { SHIELD_RULES } from "../game/shield";
import { BUILT, ORDER, loadLevel } from "../levels/index";
import * as ROUTES from "../levels/routes";
import type { LevelDef, View } from "../levels/types";
import { ANY_METHOD, deltaE, levelPaint, parseColour, skyOf, tinted, type Rgb } from "../render/fields";
import { FLIGHT_STEPS, BACK_STEPS, RING_STEPS, SWING_STEPS, AWAY_STEPS, answersOf, drawAnswers, forgetAnswers, resetAnswers, stepAnswers, type Answer } from "./answers";

// What answers him (order 54, `alive/answers.ts`). For every answer of every level:
// 1. it fires on its cause (he comes by, walks through it, lands by it) and on nothing else, and it stops (comes to rest, or its
//    flakes, birds, rings or swing are gone) once he has gone;
// 2. a run of the level's scripted route with every answer stepped and drawn each step plays exactly as a run without them, step
//    for step (an answer reads the play and never writes it), and nothing they do draws a random number;
// 3. its colours keep off the warning red, the paint, what he takes, what he uses, the bosses' violet, the calm pale and his own, by
//    day and under every sky's tint, and off the glamour's neons (ADR 0044, 0050).
// With reduced motion each is held by `render/reduced.test.ts` (part 8): still, or a single change of state, never flickering.

/** The levels that have answers, and none other (Langkaia is the first script's level: what it draws costs every visitor). */
const WITH = ["akershus", "radhuset", "holmenkollen", "nordmarka", "bygdoy", "vigelandsparken", "korketrekkeren", "gamlebyen"];

const optsFor = (def: LevelDef) => ({ pole: ORDER.indexOf(def.id) > ORDER.indexOf("holmenkollen"), shield: SHIELD_RULES, hasShield: def.rune > 10 });
const routeOf = (id: string): Move[] => (ROUTES as unknown as Record<string, Move[]>)[`${id.toUpperCase()}_ROUTE`];

/** A play stood where an answer's cause is: his middle at x, his feet at y; on the ground or not. The rules are not stepped. */
function standAt(p: Play, x: number, feet: number, ground: boolean, t: number) {
  p.t = t;
  p.body.x = x - PLAYER.w / 2;
  p.body.y = feet - PLAYER.h;
  p.body.onGround = ground;
  stepAnswers(p);
}

/** Where an answer's cause is: a place on its ground he walks through, and whether he must land there (a ring on the water). */
function causeOf(a: Answer, p: Play): { x: number; feet: number; land: boolean } {
  if (a.kind === "shed") return { x: a.x + a.w / 2, feet: a.kick > 0 ? a.y + 3 : a.ground, land: false };
  if (a.kind === "flock") return { x: a.at[0].x, feet: a.at[0].y, land: false };
  if (a.kind === "stems") return { x: a.at[0].x, feet: a.at[0].y, land: false };
  if (a.kind === "ripple") return { x: a.spans[0].x0 - 4, feet: a.spans[0].y, land: true };
  if (a.kind === "rope") return { x: (a.spans[0].x0 + a.spans[0].x1) / 2, feet: a.spans[0].y + 12, land: false };
  // Prints: the first column of the stretch whose ground takes a print, its top.
  for (let c = Math.floor(a.x0 / TILE); c < Math.floor(a.x1 / TILE); c++)
    for (let r = 1; r < p.map.rows; r++) if (a.on.includes(p.map.tileAt(c, r)) && p.map.tileAt(c, r - 1) === ".") return { x: c * TILE + 8, feet: r * TILE, land: false };
  throw new Error(`${a.name}: no ground that takes a print`);
}

/** What an answer remembers, as one string: whether it has fired and how. */
const memory = (a: Answer): string =>
  a.kind === "shed" ? String(a.at) : a.kind === "flock" ? String(a.lifted) : a.kind === "stems" ? Array.from(a.lean).join() : a.kind === "prints" ? `${a.n}` : a.kind === "ripple" ? Array.from(a.at).join() : Array.from(a.at).join();
/** At rest at step t: nothing falling, the flock sitting, every stem upright, no ring spreading, no rope swinging (prints stay: that is their answer). */
const atRest = (a: Answer, t: number) =>
  a.kind === "shed"
    ? a.at < 0 || t - a.at >= a.life
    : a.kind === "flock"
      ? a.lifted < 0
      : a.kind === "stems"
        ? a.lean.every((l) => l === 0) && a.speed.every((s) => s === 0)
        : a.kind === "prints"
          ? true
          : a.at.every((at) => at < 0 || t - at >= (a.kind === "ripple" ? RING_STEPS : SWING_STEPS));

/** A recorder of what a drawing does: every rectangle and copy, with its colour; a stand-in canvas that draws nothing. */
function recording(draw: () => void): string {
  const calls: string[] = [];
  let style = "";
  const base: Record<string, unknown> = {
    globalAlpha: 1,
    get fillStyle() {
      return style;
    },
    set fillStyle(v: string) {
      style = v;
    },
    fillRect: (x: number, y: number, w: number, h: number) => calls.push(`r${x},${y},${w},${h},${style}`),
    drawImage: (_c: unknown, x: number, y: number) => calls.push(`d${x},${y}`)
  };
  Object.setPrototypeOf(base, ANY_METHOD);
  const was = ctx();
  target(base as unknown as CanvasRenderingContext2D);
  try {
    draw();
  } finally {
    target(was);
    lights.length = 0;
  }
  return calls.join(";");
}
/** Every colour a drawing paints (where there is no page a piece is drawn as rectangles, so its colours show). */
function colours(draw: () => void): Set<string> {
  const out = new Set<string>();
  for (const c of recording(draw).split(";")) {
    const m = /^r[-\d.]+,[-\d.]+,[-\d.]+,[-\d.]+,(.+)$/.exec(c);
    if (m) out.add(m[1]);
  }
  return out;
}

/** A view of the place, the camera on (x, y), the clock at t. */
function viewAt(def: LevelDef, x: number, y: number, t: number): View {
  Object.assign(view, { w: 320, h: 200, k: 1, camX: Math.round(x - 160), camXf: Math.round(x - 160), camY: Math.round(y - 120), camYf: Math.round(y - 120) });
  return { sky: skyOf(def, "day"), t, alpha: 1, doors: new Map(), now: new Date(2026, 5, 15, 12), him: { x, y }, flourish: null, facing: 1, troll: null, flags: [], enemies: [], boss: null, cleared: [], runeAt: null, grounds: null };
}

const levels: { def: LevelDef; p: Play }[] = [];
async function every() {
  if (!levels.length) for (const id of WITH) {
    const def = await loadLevel(id);
    levels.push({ def, p: newPlay(def, optsFor(def)) });
  }
  return levels;
}

const was = { ...view };
afterAll(() => {
  // Every answer at rest again, and the view as it was: the next file draws as it would have.
  forgetAnswers();
  Object.assign(view, was);
});

describe("what answers him (order 54)", () => {
  test("the levels that have answers are these, and every answer has a name; Langkaia has none", async () => {
    for (const st of BUILT) await loadLevel(st.id);
    const have = BUILT.map((s) => s.id).filter((id) => answersOf(id).length);
    expect(have.sort()).toEqual([...WITH].sort());
    expect(answersOf("langkaia")).toEqual([]);
    for (const id of WITH) for (const a of answersOf(id)) expect(a.name.length).toBeGreaterThan(5);
  });

  test("each fires on its cause and not before it, and stops once he has gone", async () => {
    const found: string[] = [];
    for (const { def, p } of await every())
      for (const a of answersOf(def.id)) {
        resetAnswers(def.id);
        const c = causeOf(a, p);
        let t = 10;
        // Far away a while: nothing fires.
        for (let k = 0; k < 40; k++) standAt(p, c.x - 2000, c.feet, true, t++);
        if (!atRest(a, t) || memory(a) !== memory((resetAnswers(def.id), a))) found.push(`${def.id}: ${a.name} fired with him far away`);
        const before = memory(a);
        let fired = false;
        const at = (x: number, feet: number, ground: boolean) => {
          standAt(p, x, feet, ground, t++);
          fired ||= memory(a) !== before;
        };
        // He comes by: walking through its place on its ground, a step and a half a step; or a hop that lands by it.
        if (c.land) {
          for (let k = 0; k < 10; k++) at(c.x - 30 + k * 3, c.feet - 8, false);
          at(c.x, c.feet, true);
        } else for (let x = c.x - 80; x <= c.x + 80; x += 1.5) at(x, c.feet, true);
        if (!fired) found.push(`${def.id}: ${a.name} did not fire on its cause`);
        // Gone, long enough for all of it to be over: it is at rest, and draws as at rest (its flakes, rings and birds gone or home).
        const prints = memory(a);
        for (let k = 0; k < Math.max(FLIGHT_STEPS + BACK_STEPS, RING_STEPS, SWING_STEPS, AWAY_STEPS) + 360; k++) standAt(p, c.x - 2000, c.feet, true, t++);
        if (!atRest(a, t)) found.push(`${def.id}: ${a.name} did not stop`);
        if (a.kind === "prints" && memory(a) !== prints) found.push(`${def.id}: ${a.name} went on printing with him gone`);
        const v = viewAt(def, c.x, c.feet, t);
        const now = recording(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")));
        if (a.kind !== "prints") {
          resetAnswers(def.id);
          const rest = recording(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")));
          if (now !== rest) found.push(`${def.id}: ${a.name} draws otherwise than at rest after it stopped`);
        }
      }
    expect(found).toEqual([]);
  }, 60_000);

  test("a run of each level's route with every answer stepped and drawn plays as a run without them, step for step, and they draw no random number", async () => {
    const found: string[] = [];
    const random = Math.random;
    let drawn = 0;
    try {
      for (const { def } of await every()) {
        const run = (answers: boolean) => {
          const p = newPlay(def, optsFor(def));
          const pilot = autopilot(routeOf(def.id));
          const prints: string[] = [];
          if (answers) resetAnswers(def.id);
          for (let s = 0; s < 60 * 300 && p.runeAt === null; s++) {
            const keys = pilot(p);
            if (!keys) break;
            const ev = stepPlay(p, keys);
            if (answers) {
              Math.random = () => {
                drawn++;
                return random();
              };
              stepAnswers(p);
              const v = viewAt(def, p.body.x + 5, p.body.y + 7, p.t);
              recording(() => (drawAnswers(answersOf(def.id), v, "back"), drawAnswers(answersOf(def.id), v, "front")));
              Math.random = random;
            }
            const b = p.body;
            prints.push(`${p.t}|${b.x}|${b.y}|${b.vx}|${b.vy}|${b.onGround}|${p.hearts}|${p.lives}|${p.found}|${JSON.stringify(ev)}|${p.sheep.map((sh) => `${sh.x},${sh.bottom},${sh.dir},${sh.grazing}`).join()}|${p.enemies.map((e) => `${e.x},${e.y},${e.alive}`).join()}`);
          }
          return prints;
        };
        const without = run(false);
        const withThem = run(true);
        if (without.length !== withThem.length || without.some((x, i) => x !== withThem[i])) found.push(`${def.id}: the run differs at step ${without.findIndex((x, i) => x !== withThem[i])}`);
      }
    } finally {
      Math.random = random;
    }
    expect(found).toEqual([]);
    expect(drawn).toBe(0);
  }, 120_000);

  test("their colours keep off every role's by day, off the warning red, the paint and what he takes under the level's own sky too, and off the glamour's neons (off his and the calm pale only where the place does not already paint them: snow off a spruce is the snow's own)", async () => {
    const roles: [string, string][] = [["the warning red", ENEMY.warning], ["the paint", STAND.top], ...["him", "take", "now", "use", "calm"].flatMap((r) => ROLES.COLOURS[r].map((c) => [r, c] as [string, string]))];
    /** After dusk what must still stand out from anything harmless: what hurts, where he stands, what he takes (his rim tells him apart, ADR 0040). */
    const dusk = new Set(["the warning red", "the paint", "take"]);
    const found: string[] = [];
    let checked = 0;
    for (const { def, p } of await every()) {
      const painted = levelPaint(def, "day");
      // By day, and under the level's own sky where it has one pinned (a level pinned to the day is never seen at night: lessons, order 39).
      const pinned = def.sky === "winterday" ? "day" : def.sky ? skyFor(new Date(2026, 0, 15, 12), def.sky).phase : null;
      const phases: Phase[] = pinned ? [...new Set<Phase>(["day", pinned])] : ["day", "evening", "twilight", "night"];
      const own = new Set<string>([...painted.sky.keys(), ...painted.far.keys(), ...painted.mid.keys(), ...painted.near.keys(), ...painted.lane.keys(), ...painted.ground.keys()]);
      for (const a of answersOf(def.id)) {
        resetAnswers(def.id);
        const c = causeOf(a, p);
        let t = 10;
        // Drawn at rest, and every few steps while it answers, so every colour it uses is drawn.
        const inks = new Set<string>();
        const draw = () => {
          const v = viewAt(def, c.x, c.feet, t);
          for (const k of colours(() => (drawAnswers([a], v, "back"), drawAnswers([a], v, "front")))) inks.add(k);
        };
        draw();
        if (c.land) {
          for (let k = 0; k < 10; k++) standAt(p, c.x - 30 + k * 3, c.feet - 8, false, t++);
          standAt(p, c.x, c.feet, true, t++);
        }
        for (let x = c.x - 80; x <= c.x + 80; x += 1.5) {
          standAt(p, x, c.feet, true, t++);
          if (t % 3 === 0) draw();
        }
        for (let k = 0; k < 60; k++) standAt(p, c.x, c.feet, true, t++), draw();
        for (const ink of inks) {
          const rgb = parseColour(ink)?.rgb as Rgb | undefined;
          if (!rgb) continue;
          checked++;
          const hex = "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
          for (const phase of phases)
            for (const [role, rc] of roles) {
              if (phase !== "day" && !dusk.has(role)) continue;
              // The place's own colour (its snow, its bog) is held off his and the calm pale as the place is, by the palette test;
              // never off the warning red, the paint or what he takes.
              if (own.has(hex) && !dusk.has(role)) continue;
              const d = deltaE(tinted(rgb, phase), tinted(parseColour(rc)!.rgb, phase));
              if (d < 10) found.push(`${def.id}: ${a.name}'s ${ink} is ${d.toFixed(1)} from ${role} ${rc} (${phase})`);
            }
          for (const n of ROLES.glamour) {
            const d = deltaE(rgb, parseColour(n)!.rgb);
            if (d < 8) found.push(`${def.id}: ${a.name}'s ${ink} is ${d.toFixed(1)} from the glamour's ${n}`);
          }
        }
      }
    }
    expect([...new Set(found)]).toEqual([]);
    expect(checked).toBeGreaterThan(60);
  }, 60_000);
});
